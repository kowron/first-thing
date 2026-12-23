/* Atlas tętnic 3D – silnik. three.js (MIT). Ciało: BodyParts3D, © The Database Center for Life Science, CC BY 4.0 */
var Atlas3D=(()=>{var Ao=Object.defineProperty;var ad=Object.getOwnPropertyDescriptor;var od=Object.getOwnPropertyNames;var ld=Object.prototype.hasOwnProperty;var cd=(s,t)=>{for(var e in t)Ao(s,e,{get:t[e],enumerable:!0})},hd=(s,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of od(t))!ld.call(s,n)&&n!==e&&Ao(s,n,{get:()=>t[n],enumerable:!(i=ad(t,n))||i.enumerable});return s};var ud=s=>hd(Ao({},"__esModule",{value:!0}),s);var Jx={};cd(Jx,{OKOLICE:()=>hc,otworz:()=>$x,rozkodujDane:()=>tr});var qc=0,il=1,jc=2;var Ds=1,Kc=2,rs=3,Fe=0,Oe=1,ke=2,zn=0,as=1,nl=2,sl=3,rl=4,dn=5;var Mi=100,Yc=101,Zc=102,$c=103,oa=104,la=200,oi=201,Jc=202,Qc=203,os=204,kn=205,th=206,eh=207,ih=208,nh=209,sh=210,rh=211,ah=212,oh=213,lh=214,Pr=0,Ir=1,Lr=2,ji=3,Dr=4,Nr=5,Zn=6,Ur=7,al=0,ch=1,hh=2,Ui=0,ol=1,ll=2,cl=3,hl=4,ul=5,dl=6,Ns=7;var fl=300,Zi=301,fn=302,Us=303,Fs=304,$n=1e3,Ci=1001,Fr=1002,re=1003,ca=1004;var pl=1005;var ze=1006,uh=1007;var $i=1008;var Ze=1009,ml=1010,gl=1011,ls=1012,ha=1013,bi=1014,Xe=1015,$e=1016,ua=1017,da=1018,Rn=1020,xl=35902,yl=35899,_l=1021,vl=1022,Re=1023,Ii=1026,Fi=1027,wl=1028,fa=1029,pi=1030,pa=1031;var ma=1033,Os=33776,Bs=33777,Gs=33778,Vs=33779,ga=35840,xa=35841,ya=35842,_a=35843,va=36196,wa=37492,Ma=37496,ba=37488,Sa=37489,Hs=37490,Ta=37491,Aa=37808,Ea=37809,za=37810,ka=37811,Ra=37812,Ca=37813,Pa=37814,Ia=37815,La=37816,Da=37817,Na=37818,Ua=37819,Fa=37820,Oa=37821,Ba=36492,Ga=36494,Va=36495,Ha=36283,Wa=36284,Ws=36285,Xa=36286;var _s=2300,Or=2301,Rr=2302,Zo=2303,$o=2400,Jo=2401,Qo=2402;var dh=3200;var Ml=0,fh=1,Ji="",si="srgb",vs="srgb-linear",ws="linear",fe="srgb";var Cr=7680;var ph=519,mh=512,gh=513,xh=514,bl=515,yh=516,_h=517,Sl=518,Tl=519,vh=35044,qa=35048;var Se="300 es",ui=2e3,Ms=2001;function dd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var fd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fd.Float16Array=Float16Array);function pd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function bs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wh(){let s=bs("canvas");return s.style.display="block",s}var Mc={},Jn=null;function Al(...s){let t="THREE."+s.shift();Jn?Jn("log",t,...s):console.log(t,...s)}function Mh(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function qt(...s){s=Mh(s);let t="THREE."+s.shift();if(Jn)Jn("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ht(...s){s=Mh(s);let t="THREE."+s.shift();if(Jn)Jn("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Pi(...s){let t=s.join(" ");t in Mc||(Mc[t]=!0,qt(...s))}function bh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Sh={[Pr]:Pr,[Lr]:Zn,[Dr]:Dr,[ji]:Nr,[Ir]:Ir,[Zn]:Lr,[Ur]:Ur,[Nr]:ji},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eo=Math.PI/180,Br=180/Math.PI;function Xs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function se(s,t,e){return Math.max(t,Math.min(e,s))}function md(s,t){return(s%t+t)%t}function zo(s,t,e){return(1-e)*s+e*t}function ja(s){return Math.pow(2,Math.floor(Math.log2(s)))}function El(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=El(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function xd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=El(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Pl=class Pl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pl.prototype.isVector2=!0;var Gt=Pl,Di=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=r[a+0],m=r[a+1],d=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==m||h!==d){let g=l*u+c*m+h*d+f*x;g<0&&(u=-u,m=-m,d=-d,x=-x,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),A=Math.sin(_);p=Math.sin(p*_)/A,o=Math.sin(o*_)/A,l=l*p+u*o,c=c*p+m*o,h=h*p+d*o,f=f*p+x*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+d*o,f=f*p+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=r[a],u=r[a+1],m=r[a+2],d=r[a+3];return t[e]=o*d+h*f+l*m-c*u,t[e+1]=l*d+h*u+c*f-o*m,t[e+2]=c*d+h*m+o*u-l*f,t[e+3]=h*d-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(r/2),u=l(i/2),m=l(n/2),d=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f-u*m*d;break;case"YXZ":this._x=u*h*f+c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f+u*m*d;break;case"ZXY":this._x=u*h*f-c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f-u*m*d;break;case"ZYX":this._x=u*h*f-c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f+u*m*d;break;case"YZX":this._x=u*h*f+c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f-u*m*d;break;case"XZY":this._x=u*h*f-c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f+u*m*d;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-n)*m}else if(i>o&&i>f){let m=2*Math.sqrt(1+i-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(n+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-i-f);this._w=(r-c)/m,this._x=(n+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-i-o);this._w=(a-n)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Il=class Il{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=n+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Il.prototype.isVector3=!0;var X=Il,ko=new X,bc=new Di,Ll=class Ll{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],m=i[5],d=i[8],x=n[0],g=n[3],p=n[6],_=n[1],A=n[4],w=n[7],v=n[2],M=n[5],y=n[8];return r[0]=a*x+o*_+l*v,r[3]=a*g+o*A+l*M,r[6]=a*p+o*w+l*y,r[1]=c*x+h*_+f*v,r[4]=c*g+h*A+f*M,r[7]=c*p+h*w+f*y,r[2]=u*x+m*_+d*v,r[5]=u*g+m*A+d*M,r[8]=u*p+m*w+d*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,d=e*f+i*u+n*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=f*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=m*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ro.makeScale(t,e)),this}rotate(t){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ro.makeRotation(-t)),this}translate(t,e){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ll.prototype.isMatrix3=!0;var Yt=Ll,Ro=new Yt,Sc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){let s={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(n.r=qi(n.r),n.g=qi(n.g),n.b=qi(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(n.r=Yn(n.r),n.g=Yn(n.g),n.b=Yn(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ji?ws:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[vs]:{primaries:t,whitePoint:i,transfer:ws,toXYZ:Sc,fromXYZ:Tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:Sc,fromXYZ:Tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),s}var ne=yd();function qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Nn,Gr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Nn===void 0&&(Nn=bs("canvas")),Nn.width=t.width,Nn.height=t.height;let n=Nn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Nn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qi(e[i]/255)*255):e[i]=qi(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_d=0,Qn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Co(n[a].image)):r.push(Co(n[a]))}else r=Co(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Co(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var vd=0,Po=new X,Je=class s extends Li{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ci,n=Ci,r=ze,a=$i,o=Re,l=Ze,c=s.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Xs(),this.name="",this.source=new Qn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Fr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Fr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=fl;Je.DEFAULT_ANISOTROPY=1;var Dl=class Dl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],d=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,w=(m+1)/2,v=(p+1)/2,M=(h+u)/4,y=(f+x)/4,b=(d+g)/4;return A>w&&A>v?A<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(A),n=M/i,r=y/i):w>v?w<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(w),i=M/n,r=b/n):v<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(v),i=y/r,n=b/r),this.set(i,n,r,e),this}let _=Math.sqrt((g-d)*(g-d)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dl.prototype.isVector4=!0;var ue=Dl,Vr=class extends Li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Qn(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends Vr{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ss=class extends Je{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=re,this.minFilter=re,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ts=class extends Je{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=re,this.minFilter=re,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var aa=class aa{constructor(t,e,i,n,r,a,o,l,c,h,f,u,m,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,f,u,m,d,x,g)}set(t,e,i,n,r,a,o,l,c,h,f,u,m,d,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=d,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new aa().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Un.setFromMatrixColumn(t,0).length(),r=1/Un.setFromMatrixColumn(t,1).length(),a=1/Un.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,d=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+d*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=d+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,d=c*h,x=c*f;e[0]=u+x*o,e[4]=d*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-d,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,d=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=d+m*o,e[1]=m+d*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*f,d=o*h,x=o*f;e[0]=l*h,e[4]=d*c-m,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=m*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=d*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+d,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,m=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=m*f-d,e[2]=d*f-m,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wd,t,Md)}lookAt(t,e,i){let n=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),nn.crossVectors(i,ii),nn.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),nn.crossVectors(i,ii)),nn.normalize(),rr.crossVectors(ii,nn),n[0]=nn.x,n[4]=rr.x,n[8]=ii.x,n[1]=nn.y,n[5]=rr.y,n[9]=ii.y,n[2]=nn.z,n[6]=rr.z,n[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],m=i[13],d=i[2],x=i[6],g=i[10],p=i[14],_=i[3],A=i[7],w=i[11],v=i[15],M=n[0],y=n[4],b=n[8],z=n[12],S=n[1],k=n[5],R=n[9],I=n[13],B=n[2],U=n[6],H=n[10],F=n[14],P=n[3],L=n[7],D=n[11],V=n[15];return r[0]=a*M+o*S+l*B+c*P,r[4]=a*y+o*k+l*U+c*L,r[8]=a*b+o*R+l*H+c*D,r[12]=a*z+o*I+l*F+c*V,r[1]=h*M+f*S+u*B+m*P,r[5]=h*y+f*k+u*U+m*L,r[9]=h*b+f*R+u*H+m*D,r[13]=h*z+f*I+u*F+m*V,r[2]=d*M+x*S+g*B+p*P,r[6]=d*y+x*k+g*U+p*L,r[10]=d*b+x*R+g*H+p*D,r[14]=d*z+x*I+g*F+p*V,r[3]=_*M+A*S+w*B+v*P,r[7]=_*y+A*k+w*U+v*L,r[11]=_*b+A*R+w*H+v*D,r[15]=_*z+A*I+w*F+v*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],d=t[3],x=t[7],g=t[11],p=t[15],_=l*m-c*u,A=o*m-c*f,w=o*u-l*f,v=a*m-c*h,M=a*u-l*h,y=a*f-o*h;return e*(x*_-g*A+p*w)-i*(d*_-g*v+p*M)+n*(d*A-x*v+p*y)-r*(d*w-x*M+g*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],d=t[12],x=t[13],g=t[14],p=t[15],_=e*o-i*a,A=e*l-n*a,w=e*c-r*a,v=i*l-n*o,M=i*c-r*o,y=n*c-r*l,b=h*x-f*d,z=h*g-u*d,S=h*p-m*d,k=f*g-u*x,R=f*p-m*x,I=u*p-m*g,B=_*I-A*R+w*k+v*S-M*z+y*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/B;return t[0]=(o*I-l*R+c*k)*U,t[1]=(n*R-i*I-r*k)*U,t[2]=(x*y-g*M+p*v)*U,t[3]=(u*M-f*y-m*v)*U,t[4]=(l*S-a*I-c*z)*U,t[5]=(e*I-n*S+r*z)*U,t[6]=(g*w-d*y-p*A)*U,t[7]=(h*y-u*w+m*A)*U,t[8]=(a*R-o*S+c*b)*U,t[9]=(i*S-e*R-r*b)*U,t[10]=(d*M-x*w+p*_)*U,t[11]=(f*w-h*M-m*_)*U,t[12]=(o*z-a*k-l*b)*U,t[13]=(e*k-i*z+n*b)*U,t[14]=(x*A-d*v-g*_)*U,t[15]=(h*v-f*A+u*_)*U,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,d=r*f,x=a*h,g=a*f,p=o*f,_=l*c,A=l*h,w=l*f,v=i.x,M=i.y,y=i.z;return n[0]=(1-(x+p))*v,n[1]=(m+w)*v,n[2]=(d-A)*v,n[3]=0,n[4]=(m-w)*M,n[5]=(1-(u+p))*M,n[6]=(g+_)*M,n[7]=0,n[8]=(d+A)*y,n[9]=(g-_)*y,n[10]=(1-(u+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Un.set(n[0],n[1],n[2]).length(),o=Un.set(n[4],n[5],n[6]).length(),l=Un.set(n[8],n[9],n[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,h=1/o,f=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=f,xi.elements[9]*=f,xi.elements[10]*=f,e.setFromRotationMatrix(xi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=ui,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-n),u=(e+t)/(e-t),m=(i+n)/(i-n),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===ui)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ms)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=ui,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),m=-(i+n)/(i-n),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===ui)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ms)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};aa.prototype.isMatrix4=!0;var ve=aa,Un=new X,xi=new ve,wd=new X(0,0,0),Md=new X(1,1,1),nn=new X,rr=new X,ii=new X,Ac=new ve,Ec=new Di,on=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bd=0,zc=new X,Fn=new Di,Gi=new ve,ar=new X,ms=new X,Sd=new X,Td=new Di,kc=new X(1,0,0),Rc=new X(0,1,0),Cc=new X(0,0,1),Pc={type:"added"},Ad={type:"removed"},On={type:"childadded",child:null},Io={type:"childremoved",child:null},Lo=!0,Do=!0,Ni=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new X,e=new on,i=new Di,n=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ve},normalMatrix:{value:new Yt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Lo,this.matrixWorldAutoUpdate=Do,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fn.setFromAxisAngle(t,e),this.quaternion.multiply(Fn),this}rotateOnWorldAxis(t,e){return Fn.setFromAxisAngle(t,e),this.quaternion.premultiply(Fn),this}rotateX(t){return this.rotateOnAxis(kc,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return zc.copy(t).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kc,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ar.copy(t):ar.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(ms,ar,this.up):Gi.lookAt(ar,ms,this.up),this.quaternion.setFromRotationMatrix(Gi),n&&(Gi.extractRotation(n.matrixWorld),Fn.setFromRotationMatrix(Gi),this.quaternion.premultiply(Fn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pc),On.child=t,this.dispatchEvent(On),On.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ad),Io.child=t,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pc),On.child=t,this.dispatchEvent(On),On.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,Sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Td,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),d.length>0&&(i.nodes=d)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Do}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Do=t}};Ni.DEFAULT_UP=new X(0,1,0);var Tn=class extends Ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ed={type:"move"},es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,d=.005;c.inputState.pinching&&u>m+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Tn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},vn={h:0,s:0,l:0};function No(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ne.workingColorSpace){if(t=md(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=No(a,r,t+1/3),this.g=No(a,r,t),this.b=No(a,r,t-1/3)}return ne.colorSpaceToWorking(this,n),this}setStyle(t,e=si){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let i=Th[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return ne.workingToColorSpace(We.copy(this),t),Math.round(se(We.r*255,0,255))*65536+Math.round(se(We.g*255,0,255))*256+Math.round(se(We.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(We.copy(this),e);let i=We.r,n=We.g,r=We.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-r)/f+(n<r?6:0);break;case n:l=(r-i)/f+2;break;case r:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=si){ne.workingToColorSpace(We.copy(this),t);let e=We.r,i=We.g,n=We.b;return t!==si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(vn),yi.s===0&&(yi.h=vn.h),vn.s===0&&(vn.h=yi.h);let i=zo(yi.h,vn.h,e),n=zo(yi.s,vn.s,e),r=zo(yi.l,vn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Qt;Qt.NAMES=Th;var be=class extends Ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new X,Vi=new X,Uo=new X,Hi=new X,Bn=new X,Gn=new X,Ic=new X,Fo=new X,Oo=new X,Bo=new X,Go=new ue,Vo=new ue,Ho=new ue,As=class s{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),_i.subVectors(t,e),n.cross(_i);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){_i.subVectors(n,e),Vi.subVectors(i,e),Uo.subVectors(t,e);let a=_i.dot(_i),o=_i.dot(Vi),l=_i.dot(Uo),c=Vi.dot(Vi),h=Vi.dot(Uo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,d=(a*h-o*l)*u;return r.set(1-m-d,d,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Go.setScalar(0),Vo.setScalar(0),Ho.setScalar(0),Go.fromBufferAttribute(t,e),Vo.fromBufferAttribute(t,i),Ho.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Go,r.x),a.addScaledVector(Vo,r.y),a.addScaledVector(Ho,r.z),a}static isFrontFacing(t,e,i,n){return _i.subVectors(i,e),Vi.subVectors(t,e),_i.cross(Vi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),_i.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Bn.subVectors(n,i),Gn.subVectors(r,i),Fo.subVectors(t,i);let l=Bn.dot(Fo),c=Gn.dot(Fo);if(l<=0&&c<=0)return e.copy(i);Oo.subVectors(t,n);let h=Bn.dot(Oo),f=Gn.dot(Oo);if(h>=0&&f<=h)return e.copy(n);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Bn,a);Bo.subVectors(t,r);let m=Bn.dot(Bo),d=Gn.dot(Bo);if(d>=0&&m<=d)return e.copy(r);let x=m*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(i).addScaledVector(Gn,o);let g=h*d-m*f;if(g<=0&&f-h>=0&&m-d>=0)return Ic.subVectors(r,n),o=(f-h)/(f-h+(m-d)),e.copy(n).addScaledVector(Ic,o);let p=1/(g+x+u);return a=x*p,o=u*p,e.copy(i).addScaledVector(Bn,a).addScaledVector(Gn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ln=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),or.copy(i.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(gs),lr.subVectors(this.max,gs),Vn.subVectors(t.a,gs),Hn.subVectors(t.b,gs),Wn.subVectors(t.c,gs),!Wo(zd,Vn,Hn,Wn,lr)))return!1;sn.subVectors(Hn,Vn),rn.subVectors(Wn,Hn),wn.subVectors(Vn,Wn);let e=[0,-sn.z,sn.y,0,-rn.z,rn.y,0,-wn.z,wn.y,sn.z,0,-sn.x,rn.z,0,-rn.x,wn.z,0,-wn.x,-sn.y,sn.x,0,-rn.y,rn.x,0,-wn.y,wn.x,0];return Wo(e,Vn,Hn,Wn,lr)?(cr.crossVectors(sn,rn),e=[cr.x,cr.y,cr.z],Wo(e,Vn,Hn,Wn,lr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new X,new X,new X,new X,new X,new X,new X,new X],vi=new X,or=new ln,Vn=new X,Hn=new X,Wn=new X,sn=new X,rn=new X,wn=new X,gs=new X,lr=new X,cr=new X,Mn=new X,zd=[1,0,0,0,1,0,0,0,1];function Wo(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Mn.fromArray(s,r);let o=n.x*Math.abs(Mn.x)+n.y*Math.abs(Mn.y)+n.z*Math.abs(Mn.z),l=t.dot(Mn),c=e.dot(Mn),h=i.dot(Mn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ee=new X,hr=new Gt,kd=0,ae=class extends Li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vh,this.updateRanges=[],this.gpuType=Xe,this.version=0,this._normalizationScale=t!==void 0?El(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)hr.fromBufferAttribute(this,e),hr.applyMatrix3(t),this.setXY(e,hr.x,hr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xd(t,this.array)}};var Es=class extends ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zs=class extends ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var di=class extends ae{constructor(t,e,i){super(new Float32Array(t),e,i)}},Rd=new ln,xs=new X,Xo=new X,ri=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Rd.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);let e=xs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(xs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(Xo)),this.expandByPoint(xs.copy(t.center).sub(Xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cd=0,hi=new ve,qo=new Ni,Xn=new X,ni=new ln,ys=new ln,ki=new X,ur=new X,dr=new X,ge=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dd(t)?zs:Es)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,i){return hi.makeTranslation(t,e,i),this.applyMatrix4(hi),this}scale(t,e,i){return hi.makeScale(t,e,i),this.applyMatrix4(hi),this}lookAt(t){return qo.lookAt(t),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xn).negate(),this.translate(Xn.x,Xn.y,Xn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new di(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(ur.addVectors(this.boundingBox.min,ni.min),dr.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(ur),this.boundingBox.expandByPoint(dr)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(ur.addVectors(ni.min,ys.min),dr.addVectors(ni.max,ys.max),ni.expandByPoint(ur),ni.expandByPoint(dr)):(ni.expandByPoint(ys.min),ni.expandByPoint(ys.max))}ni.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)ki.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ki));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ki.fromBufferAttribute(o,c),l&&(Xn.fromBufferAttribute(t,c),ki.add(Xn)),n=Math.max(n,i.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ae(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new X,l[z]=new X;let h=new X,f=new X,u=new X,m=new Gt,d=new Gt,x=new Gt,g=new X,p=new X;function _(z,S,k){c[z]=c[S]=c[k]=1,h.fromBufferAttribute(i,z),f.fromBufferAttribute(i,S),u.fromBufferAttribute(i,k),m.fromBufferAttribute(r,z),d.fromBufferAttribute(r,S),x.fromBufferAttribute(r,k),f.sub(h),u.sub(h),d.sub(m),x.sub(m);let R=1/(d.x*x.y-x.x*d.y);isFinite(R)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(R),p.copy(u).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(R),o[z].add(g),o[S].add(g),o[k].add(g),l[z].add(p),l[S].add(p),l[k].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let z=0,S=A.length;z<S;++z){let k=A[z],R=k.start,I=k.count;for(let B=R,U=Math.min(t.count,R+I);B<U;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let w=new X,v=new X,M=new X,y=new X;function b(z){M.fromBufferAttribute(n,z),y.copy(M);let S=o[z];w.copy(S),w.sub(M.multiplyScalar(M.dot(S))).normalize(),w.lengthSq()===0&&(Math.abs(y.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(y,w).normalize()),v.crossVectors(y,S);let R=v.dot(l[z])<0?-1:1;a.setXYZW(z,w.x,w.y,w.z,R)}for(let z=0,S=i.count;z<S;++z)c[z]&&b(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let n=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let u=0,m=t.count;u<m;u+=3){let d=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,d=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*h;for(let p=0;p<h;p++)u[d++]=c[m++]}return new ae(u,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jo=new X,Pd=new X,Id=new Yt,wi=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=jo.subVectors(i,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(jo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Id.getNormalMatrix(t),n=this.coplanarPoint(jo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ld=0,An=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=as,this.side=Fe,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=os,this.blendDst=kn,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xi=new X,Ko=new X,fr=new X,pr=new X,Hr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ko.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),pr.copy(this.origin).sub(Ko);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fr),o=pr.dot(this.direction),l=-pr.dot(fr),c=pr.lengthSq(),h=Math.abs(1-a*a),f,u,m,d;if(h>0)if(f=a*l-o,u=a*o-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let x=1/h;f*=x,u*=x,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Ko).addScaledVector(fr,u),m}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let i=Xi.dot(this.direction),n=Xi.dot(Xi)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,d=e.x-a.x,x=e.y-a.y,g=e.z-a.z,p=i.x-a.x,_=i.y-a.y,A=i.z-a.z,w=Math.abs(l),v=Math.abs(c),M=Math.abs(h),y,b,z,S,k,R,I,B,U,H,F,P;if(w>=v&&w>=M?(z=l,R=f,U=d,P=p,l>=0?(y=c,b=h,S=u,k=m,I=x,B=g,H=_,F=A):(y=h,b=c,S=m,k=u,I=g,B=x,H=A,F=_)):v>=M?(z=c,R=u,U=x,P=_,c>=0?(y=h,b=l,S=m,k=f,I=g,B=d,H=A,F=p):(y=l,b=h,S=f,k=m,I=d,B=g,H=p,F=A)):(z=h,R=m,U=g,P=A,h>=0?(y=l,b=c,S=f,k=u,I=d,B=x,H=p,F=_):(y=c,b=l,S=u,k=f,I=x,B=d,H=_,F=p)),z===0)return null;let L=y/z,D=b/z,V=1/z,K=S-L*R,ot=k-D*R,W=I-L*U,st=B-D*U,at=H-L*P,ut=F-D*P,Z=at*st-ut*W,ct=K*ut-ot*at,Dt=W*ot-st*K;if(n){if(Z<0||ct<0||Dt<0)return null}else if((Z<0||ct<0||Dt<0)&&(Z>0||ct>0||Dt>0))return null;let j=Z+ct+Dt;if(j===0)return null;let Q=V*(Z*R+ct*U+Dt*P);return(j>0?Q<0:Q>0)?null:this.at(Q/j,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wr=class extends An{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lc=new ve,bn=new Hr,mr=new ri,Dc=new X,gr=new X,xr=new X,yr=new X,Nc=new X,Uc=new X,Fc=new X,_r=new Gt,vr=new Gt,wr=new Gt,Yo=new ue,Mr=new ue,Oc=new X,br=new X,pe=class extends Ni{constructor(t=new ge,e=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Mr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Yo.fromBufferAttribute(a[c],e),o?Mr.addScaledVector(Yo,f):Mr.addScaledVector(Yo.sub(i),f))}i.add(Mr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mr.copy(i.boundingSphere),mr.applyMatrix4(r),bn.copy(t.ray).recast(t.near),!(mr.containsPoint(bn.origin)===!1&&(bn.intersectSphere(mr,Dc)===null||bn.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),bn.copy(t.ray).applyMatrix4(Lc),!(i.boundingBox!==null&&bn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=u.length;d<x;d++){let g=u[d],p=a[g.materialIndex],_=Math.max(g.start,m.start),A=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let w=_,v=A;w<v;w+=3){let M=o.getX(w),y=o.getX(w+1),b=o.getX(w+2);n=Sr(this,p,t,i,c,h,f,M,y,b),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let d=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let g=d,p=x;g<p;g+=3){let _=o.getX(g),A=o.getX(g+1),w=o.getX(g+2);n=Sr(this,a,t,i,c,h,f,_,A,w),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=u.length;d<x;d++){let g=u[d],p=a[g.materialIndex],_=Math.max(g.start,m.start),A=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let w=_,v=A;w<v;w+=3){let M=w,y=w+1,b=w+2;n=Sr(this,p,t,i,c,h,f,M,y,b),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let d=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=d,p=x;g<p;g+=3){let _=g,A=g+1,w=g+2;n=Sr(this,a,t,i,c,h,f,_,A,w),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Dd(s,t,e,i,n,r,a,o){let l;if(t.side===Oe?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Fe,o),l===null)return null;br.copy(o),br.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(br);return c<e.near||c>e.far?null:{distance:c,point:br.clone(),object:s}}function Sr(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,gr),s.getVertexAttribute("position",l,xr),s.getVertexAttribute("position",c,yr);let h=Dd(s,t,e,i,gr,xr,yr,Oc);if(h){let f=new X;As.getBarycoord(Oc,gr,xr,yr,f),n&&(s.getVertexAttribute("uv",o,_r),s.getVertexAttribute("uv",l,vr),s.getVertexAttribute("uv",c,wr),h.uv=new Gt().addScaledVector(_r,f.x).addScaledVector(vr,f.y).addScaledVector(wr,f.z)),r&&(s.getVertexAttribute("uv1",o,_r),s.getVertexAttribute("uv1",l,vr),s.getVertexAttribute("uv1",c,wr),h.uv1=new Gt().addScaledVector(_r,f.x).addScaledVector(vr,f.y).addScaledVector(wr,f.z)),a&&(s.getVertexAttribute("normal",o,Nc),s.getVertexAttribute("normal",l,Uc),s.getVertexAttribute("normal",c,Fc),h.normal=new X().addScaledVector(Nc,f.x).addScaledVector(Uc,f.y).addScaledVector(Fc,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new X,materialIndex:0};As.getNormal(gr,xr,yr,u.normal),h.face=u,h.barycoord=f}return h}var Qe=class extends Je{constructor(t=null,e=1,i=1,n,r,a,o,l,c=re,h=re,f,u){super(null,a,o,l,c,h,n,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=class extends ae{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Sn=new ri,Nd=new Gt(.5,.5),Tr=new X,Ki=class{constructor(t=new wi,e=new wi,i=new wi,n=new wi,r=new wi,a=new wi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ui,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],d=r[8],x=r[9],g=r[10],p=r[11],_=r[12],A=r[13],w=r[14],v=r[15];if(n[0].setComponents(c-a,m-h,p-d,v-_).normalize(),n[1].setComponents(c+a,m+h,p+d,v+_).normalize(),n[2].setComponents(c+o,m+f,p+x,v+A).normalize(),n[3].setComponents(c-o,m-f,p-x,v-A).normalize(),i)n[4].setComponents(l,u,g,w).normalize(),n[5].setComponents(c-l,m-u,p-g,v-w).normalize();else if(n[4].setComponents(c-l,m-u,p-g,v-w).normalize(),e===ui)n[5].setComponents(c+l,m+u,p+g,v+w).normalize();else if(e===Ms)n[5].setComponents(l,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sn)}intersectsSprite(t){Sn.center.set(0,0,0);let e=Nd.distanceTo(t.center);return Sn.radius=.7071067811865476+e,Sn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Tr.x=n.normal.x>0?t.max.x:t.min.x,Tr.y=n.normal.y>0?t.max.y:t.min.y,Tr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bc=new ve,Xr=class s{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ki),i[n].setFromProjectionMatrix(Bc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ki),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ks=class extends Je{constructor(t=[],e=Zi,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Yi=class extends Je{constructor(t,e,i=bi,n,r,a,o=re,l=re,c,h=Ii,f=1){if(h!==Ii&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rs=class extends Yi{constructor(t,e=bi,i=Zi,n,r,a=re,o=re,l,c=Ii){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cs=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ns=class s extends ge{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,n,a,2),d("x","z","y",1,-1,t,i,-e,n,a,3),d("x","y","z",1,-1,t,e,i,n,r,4),d("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new di(c,3)),this.setAttribute("normal",new di(h,3)),this.setAttribute("uv",new di(f,2));function d(x,g,p,_,A,w,v,M,y,b,z){let S=w/y,k=v/b,R=w/2,I=v/2,B=M/2,U=y+1,H=b+1,F=0,P=0,L=new X;for(let D=0;D<H;D++){let V=D*k-I;for(let K=0;K<U;K++){let ot=K*S-R;L[x]=ot*_,L[g]=V*A,L[p]=B,c.push(L.x,L.y,L.z),L[x]=0,L[g]=0,L[p]=M>0?1:-1,h.push(L.x,L.y,L.z),f.push(K/y),f.push(1-D/b),F+=1}}for(let D=0;D<b;D++)for(let V=0;V<y;V++){let K=u+V+U*D,ot=u+V+U*(D+1),W=u+(V+1)+U*(D+1),st=u+(V+1)+U*D;l.push(K,ot,st),l.push(ot,W,st),P+=6}o.addGroup(m,P,z),m+=P,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var En=class s extends ge{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,u=e/l,m=[],d=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*u-a;for(let A=0;A<c;A++){let w=A*f-r;d.push(w,-_,0),x.push(0,0,1),g.push(A/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let A=_+c*p,w=_+c*(p+1),v=_+1+c*(p+1),M=_+1+c*p;m.push(A,w,M),m.push(w,v,M)}this.setIndex(m),this.setAttribute("position",new di(d,3)),this.setAttribute("normal",new di(x,3)),this.setAttribute("uv",new di(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Cn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Gc(n))n.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Gc(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function qe(s){let t={};for(let e=0;e<s.length;e++){let i=Cn(s[e]);for(let n in i)t[n]=i[n]}return t}function Gc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ud(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zl(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Ah={clone:Cn,merge:qe},Fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends An{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fd,this.fragmentShader=Od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cn(t.uniforms),this.uniformsGroups=Ud(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Gt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new X().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ue().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},we=class extends fi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qr=class extends An{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jr=class extends An{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ar(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var cn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kr=class extends cn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$o,endingEnd:$o}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jo:r=t,o=2*e-i;break;case Qo:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jo:a=t,l=2*i-e;break;case Qo:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,d=(i-e)/(n-e),x=d*d,g=x*d,p=-u*g+2*u*x-u*d,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*d+1,A=(-1-m)*g+(1.5+m)*x+.5*d,w=m*g-m*x;for(let v=0;v!==o;++v)r[v]=p*a[h+v]+_*a[c+v]+A*a[l+v]+w*a[f+v];return r}},Yr=class extends cn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Zr=class extends cn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},$r=class extends cn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(i-e)/(n-e),x=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*d;return r}let u=o*2,m=t-1;for(let d=0;d!==o;++d){let x=a[c+d],g=a[l+d],p=m*u+d*2,_=f[p],A=f[p+1],w=t*u+d*2,v=h[w],M=h[w+1],y=Gd(i,e,_,v,n);r[d]=Eh(y,x,A,M,g)}return r}};function Eh(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Bd(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Gd(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Eh(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Bd(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ai=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qn(e,this.TimeBufferType),this.values=qn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qn(t.times,Array),values:qn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Ar(t.settings)&&(i.settings={inTangents:qn(t.settings.inTangents,Array),outTangents:qn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $r(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _s:e=this.InterpolantFactoryMethodDiscrete;break;case Or:e=this.InterpolantFactoryMethodLinear;break;case Rr:e=this.InterpolantFactoryMethodSmooth;break;case Zo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _s;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Rr;case this.InterpolantFactoryMethodBezier:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Ar(this.settings)&&(Vc(this.settings.inTangents,t),Vc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Ar(this.settings)&&(Hc(this.settings.inTangents,t),Hc(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&pd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Rr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let f=o*i,u=f-i,m=f+i;for(let d=0;d!==i;++d){let x=e[f+d];if(x!==e[u+d]||x!==e[m+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let m=0;m!==i;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Ar(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Vc(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Hc(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Or;var hn=class extends ai{constructor(t,e,i){super(t,e,i)}};hn.prototype.ValueTypeName="bool";hn.prototype.ValueBufferType=Array;hn.prototype.DefaultInterpolation=_s;hn.prototype.InterpolantFactoryMethodLinear=void 0;hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Jr.prototype.ValueTypeName="color";var Qr=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Qr.prototype.ValueTypeName="number";var ta=class extends cn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Di.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ps=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ta(this.times,this.values,this.getValueSize(),t)}};Ps.prototype.ValueTypeName="quaternion";Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var un=class extends ai{constructor(t,e,i){super(t,e,i)}};un.prototype.ValueTypeName="string";un.prototype.ValueBufferType=Array;un.prototype.DefaultInterpolation=_s;un.prototype.InterpolantFactoryMethodLinear=void 0;un.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};ea.prototype.ValueTypeName="vector";var ia=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],d=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zh=new ia,na=class{constructor(t){this.manager=t!==void 0?t:zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};na.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=new X,zr=new Di,Ri=new X,Is=class extends Ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Er,zr,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,zr,Ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Er,zr,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,zr,Ri.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},an=new X,Wc=new Gt,Xc=new Gt,Ye=class extends Is{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){an.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(an.x,an.y).multiplyScalar(-t/an.z),an.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(an.x,an.y).multiplyScalar(-t/an.z)}getViewSize(t,e){return this.getViewBounds(t,Wc,Xc),e.subVectors(Xc,Wc)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Eo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var sa=class extends Is{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ls=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var jn=-90,Kn=1,ss=class extends Ni{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ye(jn,Kn,t,e);n.layers=this.layers,this.add(n);let r=new Ye(jn,Kn,t,e);r.layers=this.layers,this.add(r);let a=new Ye(jn,Kn,t,e);a.layers=this.layers,this.add(a);let o=new Ye(jn,Kn,t,e);o.layers=this.layers,this.add(o);let l=new Ye(jn,Kn,t,e);l.layers=this.layers,this.add(l);let c=new Ye(jn,Kn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ms)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},ra=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kl="\\[\\]\\.:\\/",Vd=new RegExp("["+kl+"]","g"),Rl="[^"+kl+"]",Hd="[^"+kl.replace("\\.","")+"]",Wd=/((?:WC+[\/:])*)/.source.replace("WC",Rl),Xd=/(WCOD+)?/.source.replace("WCOD",Hd),qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),Kd=new RegExp("^"+Wd+Xd+qd+jd+"$"),Yd=["material","materials","bones","map"],kr=["__proto__","constructor","prototype"],tl=class{constructor(t,e,i){let n=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vd,"")}static parseTrackName(t){let e=Kd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Yd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(kr.includes(i)||kr.includes(e.objectIndex)||kr.includes(n)||kr.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=tl;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ty=new Float32Array(1);var Nl=class Nl{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Nl.prototype.isMatrix2=!0;var el=Nl;function Cl(s,t,e,i){let n=Zd(i);switch(e){case _l:return s*t;case wl:return s*t/n.components*n.byteLength;case fa:return s*t/n.components*n.byteLength;case pi:return s*t*2/n.components*n.byteLength;case pa:return s*t*2/n.components*n.byteLength;case vl:return s*t*3/n.components*n.byteLength;case Re:return s*t*4/n.components*n.byteLength;case ma:return s*t*4/n.components*n.byteLength;case Os:case Bs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Gs:case Vs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xa:case _a:return Math.max(s,16)*Math.max(t,8)/4;case ga:case ya:return Math.max(s,8)*Math.max(t,8)/2;case va:case wa:case ba:case Sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Hs:case Ta:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case La:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Da:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Na:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ba:case Ga:case Va:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ha:case Wa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ws:case Xa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zd(s){switch(s){case Ze:case ml:return{byteLength:1,components:1};case ls:case gl:case $e:return{byteLength:2,components:1};case ua:case da:return{byteLength:2,components:4};case bi:case ha:case Xe:return{byteLength:4,components:1};case xl:case yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zh(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Jd(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=s.createBuffer();s.bindBuffer(c,m),s.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(n);let m=0;for(let d=1;d<u.length;d++){let x=u[m],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++m,u[m]=g)}u.length=m+1;for(let d=0,x=u.length;d<x;d++){let g=u[d];s.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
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
#endif`,ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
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
#endif`,of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lf=`#ifdef USE_BATCHING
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
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ff=`#ifdef USE_IRIDESCENCE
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
#endif`,pf=`#ifdef USE_BUMPMAP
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bf=`#define PI 3.141592653589793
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
} // validated`,Sf=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Of=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bf=`#ifdef USE_GRADIENTMAP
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
}`,Gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xf=`#ifdef USE_ANISOTROPY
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zf=`PhysicalMaterial material;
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
#endif`,$f=`uniform sampler2D dfgLUT;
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
}`,Jf=`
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cp=`#if defined( USE_POINTS_UV )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fp=`#if defined( USE_MORPHCOLORS )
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
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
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
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fp=`float getShadowMask() {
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
}`,Op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform float backgroundBlurriness;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,lm=`#define DISTANCE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define LAMBERT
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
}`,xm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,wm=`#define PHONG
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
}`,Mm=`#define PHONG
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
}`,bm=`#define STANDARD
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
}`,Sm=`#define STANDARD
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
}`,Tm=`#define TOON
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
}`,Am=`#define TOON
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
}`,Em=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Rm=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Qd,alphahash_pars_fragment:tf,alphamap_fragment:ef,alphamap_pars_fragment:nf,alphatest_fragment:sf,alphatest_pars_fragment:rf,aomap_fragment:af,aomap_pars_fragment:of,batching_pars_vertex:lf,batching_vertex:cf,begin_vertex:hf,beginnormal_vertex:uf,bsdfs:df,iridescence_fragment:ff,bumpmap_pars_fragment:pf,clipping_planes_fragment:mf,clipping_planes_pars_fragment:gf,clipping_planes_pars_vertex:xf,clipping_planes_vertex:yf,color_fragment:_f,color_pars_fragment:vf,color_pars_vertex:wf,color_vertex:Mf,common:bf,defaultnormal_vertex:Sf,displacementmap_pars_vertex:Tf,displacementmap_vertex:Af,emissivemap_fragment:Ef,emissivemap_pars_fragment:zf,colorspace_fragment:kf,colorspace_pars_fragment:Rf,envmap_fragment:Cf,envmap_common_pars_fragment:Pf,envmap_pars_fragment:If,envmap_pars_vertex:Lf,envmap_physical_pars_fragment:Xf,envmap_vertex:Df,fog_vertex:Nf,fog_pars_vertex:Uf,fog_fragment:Ff,fog_pars_fragment:Of,gradientmap_pars_fragment:Bf,lightmap_pars_fragment:Gf,lights_lambert_fragment:Vf,lights_lambert_pars_fragment:Hf,lights_pars_begin:Wf,lights_toon_fragment:qf,lights_toon_pars_fragment:jf,lights_phong_fragment:Kf,lights_phong_pars_fragment:Yf,lights_physical_fragment:Zf,lights_physical_pars_fragment:$f,lights_fragment_begin:Jf,lights_fragment_maps:Qf,lights_fragment_end:tp,lightprobes_pars_fragment:ep,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:np,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:rp,map_fragment:ap,map_pars_fragment:op,map_particle_fragment:lp,map_particle_pars_fragment:cp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:up,morphinstance_vertex:dp,morphcolor_vertex:fp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:xp,normal_fragment_maps:yp,normal_pars_fragment:_p,normal_pars_vertex:vp,normal_vertex:wp,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:Sp,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ap,opaque_fragment:Ep,packing:zp,premultiplied_alpha_fragment:kp,project_vertex:Rp,dithering_fragment:Cp,dithering_pars_fragment:Pp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Dp,shadowmap_pars_vertex:Np,shadowmap_vertex:Up,shadowmask_pars_fragment:Fp,skinbase_vertex:Op,skinning_pars_vertex:Bp,skinning_vertex:Gp,skinnormal_vertex:Vp,specularmap_fragment:Hp,specularmap_pars_fragment:Wp,tonemapping_fragment:Xp,tonemapping_pars_fragment:qp,transmission_fragment:jp,transmission_pars_fragment:Kp,uv_pars_fragment:Yp,uv_pars_vertex:Zp,uv_vertex:$p,worldpos_vertex:Jp,background_vert:Qp,background_frag:tm,backgroundCube_vert:em,backgroundCube_frag:im,cube_vert:nm,cube_frag:sm,depth_vert:rm,depth_frag:am,distance_vert:om,distance_frag:lm,equirect_vert:cm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:dm,meshbasic_vert:fm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:xm,meshmatcap_frag:ym,meshnormal_vert:_m,meshnormal_frag:vm,meshphong_vert:wm,meshphong_frag:Mm,meshphysical_vert:bm,meshphysical_frag:Sm,meshtoon_vert:Tm,meshtoon_frag:Am,points_vert:Em,points_frag:zm,shadow_vert:km,shadow_frag:Rm,sprite_vert:Cm,sprite_frag:Pm},Ks=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ks(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ns(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Cn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Oe,blending:zn});r.uniforms.tEquirect.value=e;let a=new pe(n,r),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=ze),new ss(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Za=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ss(1,10,null),this._boxMesh=new pe(new ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Zi||t.mapping===fn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $a(s,t,e){return new Ks(s,{minFilter:$i,generateMipmaps:t,type:$e,colorSpace:vs,depthBuffer:e})}function hs(s,t,e){return new fi({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Oe,blending:zn,depthTest:!1,depthWrite:!1})}function kh(s){return hs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rh(s){return hs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Im=256,Ch=256,Lm=512,Ol=class{constructor(t){this._cubeMapGenerator=new Za(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(ja(6/r),16),Im),o=Math.min(2*a,Ch),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=$a(a,!1,!1),i.texture.minFilter=ze);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Dm());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Zi||t.mapping===fn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ja(n),Ch),Lm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$a(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Dm(){return hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Bi={basic:{uniforms:qe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:qe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:qe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:qe([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:qe([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:qe([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:qe([At.points,At.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:qe([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:qe([At.common,At.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:qe([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:qe([At.sprite,At.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:qe([At.common,At.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:qe([At.lights,At.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Bi.physical={uniforms:qe([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Ka={r:0,b:0,g:0},Nm=new ve,$h=new Yt;$h.set(-1,0,0,0,1,0,0,0,1);function Um(s,t,e,i,n,r){let a=new Qt(0),o=n===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,d=null;function x(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=M.mapping;(y===Zi||y===fn||y===Us||y===Fs)&&v.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(v):M=t.get(M)}return M}function g(v){let M=v.background,y=m.get(v);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},m.set(v,y));let b=v.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==b){let z=M.image;if(!(z&&(M.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;d===null&&(d=new Ol(s)),y.renderTarget=d.fromTexture(M,b,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function p(v){let M=!1,y=x(v);y===null?A(a,o):y&&y.isColor&&(A(y,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(v,M){let y=x(M);y&&y.isCubeTexture?(c===void 0&&(c=new pe(new ns(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Cn(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,z,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($h),c.material.toneMapped=ne.getTransfer(y.colorSpace)!==fe,(h!==y||f!==y.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new pe(new En(2,2),new fi({name:"BackgroundMaterial",uniforms:Cn(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ne.getTransfer(y.colorSpace)!==fe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function A(v,M){v.getRGB(Ka,zl(s)),e.buffers.color.setClear(Ka.r,Ka.g,Ka.b,M,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,A(a,o)},render:p,addToRenderList:_,dispose:w}}function Fm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(k,R,I,B,U){let H=!1,F=f(k,B,I,R);r!==F&&(r=F,c(r.object)),H=m(k,B,I,U),H&&d(k,B,I,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,w(k,R,I,B),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(k){return s.bindVertexArray(k)}function h(k){return s.deleteVertexArray(k)}function f(k,R,I,B){let U=B.wireframe===!0,H=i[R.id];H===void 0&&(H={},i[R.id]=H);let F=k.isInstancedMesh===!0?k.id:0,P=H[F];P===void 0&&(P={},H[F]=P);let L=P[I.id];L===void 0&&(L={},P[I.id]=L);let D=L[U];return D===void 0&&(D=u(l()),L[U]=D),D}function u(k){let R=[],I=[],B=[];for(let U=0;U<e;U++)R[U]=0,I[U]=0,B[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:B,object:k,attributes:{},index:null}}function m(k,R,I,B){let U=r.attributes,H=R.attributes,F=0,P=I.getAttributes();for(let L in P)if(P[L].location>=0){let V=U[L],K=H[L];if(K===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&(K=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&(K=k.instanceColor)),V===void 0||V.attribute!==K||K&&V.data!==K.data)return!0;F++}return r.attributesNum!==F||r.index!==B}function d(k,R,I,B){let U={},H=R.attributes,F=0,P=I.getAttributes();for(let L in P)if(P[L].location>=0){let V=H[L];V===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&(V=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&(V=k.instanceColor));let K={};K.attribute=V,V&&V.data&&(K.data=V.data),U[L]=K,F++}r.attributes=U,r.attributesNum=F,r.index=B}function x(){let k=r.newAttributes;for(let R=0,I=k.length;R<I;R++)k[R]=0}function g(k){p(k,0)}function p(k,R){let I=r.newAttributes,B=r.enabledAttributes,U=r.attributeDivisors;I[k]=1,B[k]===0&&(s.enableVertexAttribArray(k),B[k]=1),U[k]!==R&&(s.vertexAttribDivisor(k,R),U[k]=R)}function _(){let k=r.newAttributes,R=r.enabledAttributes;for(let I=0,B=R.length;I<B;I++)R[I]!==k[I]&&(s.disableVertexAttribArray(I),R[I]=0)}function A(k,R,I,B,U,H,F){F===!0?s.vertexAttribIPointer(k,R,I,U,H):s.vertexAttribPointer(k,R,I,B,U,H)}function w(k,R,I,B){x();let U=B.attributes,H=I.getAttributes(),F=R.defaultAttributeValues;for(let P in H){let L=H[P];if(L.location>=0){let D=U[P];if(D===void 0&&(P==="instanceMatrix"&&k.instanceMatrix&&(D=k.instanceMatrix),P==="instanceColor"&&k.instanceColor&&(D=k.instanceColor)),D!==void 0){let V=D.normalized,K=D.itemSize,ot=t.get(D);if(ot===void 0)continue;let W=ot.buffer,st=ot.type,at=ot.bytesPerElement,ut=st===s.INT||st===s.UNSIGNED_INT||D.gpuType===ha;if(D.isInterleavedBufferAttribute){let Z=D.data,ct=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Dt=D.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let j=0;j<L.locationSize;j++)p(L.location+j,Z.meshPerAttribute);k.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let j=0;j<L.locationSize;j++)g(L.location+j);s.bindBuffer(s.ARRAY_BUFFER,W);for(let j=0;j<L.locationSize;j++)A(L.location+j,K/L.locationSize,st,V,ct*at,(Dt+K/L.locationSize*j)*at,ut)}else{if(D.isInstancedBufferAttribute){for(let Z=0;Z<L.locationSize;Z++)p(L.location+Z,D.meshPerAttribute);k.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let Z=0;Z<L.locationSize;Z++)g(L.location+Z);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Z=0;Z<L.locationSize;Z++)A(L.location+Z,K/L.locationSize,st,V,K*at,K/L.locationSize*Z*at,ut)}}else if(F!==void 0){let V=F[P];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(L.location,V);break;case 3:s.vertexAttrib3fv(L.location,V);break;case 4:s.vertexAttrib4fv(L.location,V);break;default:s.vertexAttrib1fv(L.location,V)}}}}_()}function v(){z();for(let k in i){let R=i[k];for(let I in R){let B=R[I];for(let U in B){let H=B[U];for(let F in H)h(H[F].object),delete H[F];delete B[U]}}delete i[k]}}function M(k){if(i[k.id]===void 0)return;let R=i[k.id];for(let I in R){let B=R[I];for(let U in B){let H=B[U];for(let F in H)h(H[F].object),delete H[F];delete B[U]}}delete i[k.id]}function y(k){for(let R in i){let I=i[R];for(let B in I){let U=I[B];if(U[k.id]===void 0)continue;let H=U[k.id];for(let F in H)h(H[F].object),delete H[F];delete U[k.id]}}}function b(k){for(let R in i){let I=i[R],B=k.isInstancedMesh===!0?k.id:0,U=I[B];if(U!==void 0){for(let H in U){let F=U[H];for(let P in F)h(F[P].object),delete F[P];delete U[H]}delete I[B],Object.keys(I).length===0&&delete i[R]}}}function z(){S(),a=!0,r!==n&&(r=n,c(r.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:z,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Om(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==Re&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===$e&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Ze&&y!==Xe&&!b&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:w,maxSamples:v,samples:M}}function Gm(s){let t=this,e=null,i=0,n=!1,r=!1,a=new wi,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||n;return n=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let d=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=s.get(f);if(!n||d===null||d.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,A=_*4,w=p.clippingState||null;l.value=w,w=h(d,u,A,m);for(let v=0;v!==A;++v)w[v]=e[v];p.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,m,d){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let p=m+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,w=m;A!==x;++A,w+=4)a.copy(f[A]).applyMatrix4(_,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Ph=256,Vm=3,Hm=20,Jh=256,Qh=16,Wm=3,Xm=new X,qm=new Qt,Ja=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Za(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Xm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(qm));let g=new ss(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ph,ja(t))}_fromTexture(t,e){t.mapping===Zi||t.mapping===fn?this._setSize(t.image.length===0?Ph:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=$a(t,!1,!1),i=Math.log2(t)-Vm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$a(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jm(),this._integrationMaterial=Km());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qh);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Wm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Jh*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ym());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function jm(){return hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jh}u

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
	`)}function Km(){return hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qh}},`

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
	`)}function Ym(){return hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hm}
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
	`)}function Zm(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Us||m===Fs)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let x=new Ks(d.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,d=m===Us||m===Fs,x=m===Zi||m===fn;if(d||x){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Ja(s)),g=d?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return d&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Ja(s)),g=d?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,m){return m===Us?u.mapping=Zi:m===Fs&&(u.mapping=fn),u}function l(u){let m=0,d=6;for(let x=0;x<d;x++)u[x]!==void 0&&m++;return m===d}function c(u){let m=u.target;m.removeEventListener("dispose",c);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function $m(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Pi("WebGLRenderer: "+i+" extension not supported."),n}}}function Jm(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(d=>delete n[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete n[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function f(d){let x=d.index,g=d.attributes.position,p=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,A=g.count>=65535?zs:Es,w=new A(Math.ceil(_/3)*6,1),v=w.array;if(x!==null){let y=x.array;p=x.version;for(let b=0,z=0;b<_;b+=3){let S=y[b+0],k=y[b+1],R=y[b+2];v[z++]=S,v[z++]=k,v[z++]=k,v[z++]=R,v[z++]=R,v[z++]=S}}else{p=g.version;for(let y=0,b=0;y<_;y+=3){let z=y+0,S=y+1,k=y+2;v[b++]=z,v[b++]=S,v[b++]=S,v[b++]=k,v[b++]=k,v[b++]=z}}w.version=p;let M=r.get(d);M&&t.remove(M),r.set(d,w)}function u(d){let x=r.get(d);if(x){let g=d.index;g!==null&&x.version<g.version&&f(d)}else f(d);return r.get(d)}function m(){for(let d in n){let x=n[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Qm(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,m){m!==0&&(s.drawElementsInstanced(i,u,r,f*a,m),e.update(u,i,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let x=0;for(let g=0;g<m;g++)x+=u[g];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function e0(s,t,e){let i=new WeakMap,n=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let z=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;m===!0&&(A=1),d===!0&&(A=2),x===!0&&(A=3);let w=o.attributes.position.count*A,v=1;w>t.maxTextureSize&&(v=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let M=new Float32Array(w*v*4*f),y=new Ss(M,w,v,f);y.type=Xe,y.needsUpdate=!0;let b=A*4;for(let S=0;S<f;S++){let k=g[S],R=p[S],I=_[S],B=w*v*4*S;for(let U=0;U<k.count;U++){let H=U*b;m===!0&&(n.fromBufferAttribute(k,U),M[B+H+0]=n.x,M[B+H+1]=n.y,M[B+H+2]=n.z,M[B+H+3]=0),d===!0&&(n.fromBufferAttribute(R,U),M[B+H+4]=n.x,M[B+H+5]=n.y,M[B+H+6]=n.z,M[B+H+7]=0),x===!0&&(n.fromBufferAttribute(I,U),M[B+H+8]=n.x,M[B+H+9]=n.y,M[B+H+10]=n.z,M[B+H+11]=I.itemSize===4?n.w:1)}}u={count:f,texture:y,size:new Gt(w,v)},i.set(o,u),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let d=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function i0(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var n0={[ol]:"LINEAR_TONE_MAPPING",[ll]:"REINHARD_TONE_MAPPING",[cl]:"CINEON_TONE_MAPPING",[hl]:"ACES_FILMIC_TONE_MAPPING",[dl]:"AGX_TONE_MAPPING",[Ns]:"NEUTRAL_TONE_MAPPING",[ul]:"CUSTOM_TONE_MAPPING"};function s0(s,t,e,i,n,r){let a=new Ie(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ge;h.setAttribute("position",new di([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new di([0,2,0,0,2,0],2));let f=new we({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pe(h,f),m=new sa(-1,1,1,-1,0,1),d=null,x=null,g=!1,p,_=null,A=[],w=!1,v=performance.now();this.setSize=function(M,y){a.setSize(M,y),o!==null&&o.setSize(M,y),l!==null&&l.setSize(M,y);for(let b=0;b<A.length;b++){let z=A[b];z.setSize&&z.setSize(M,y)}},this.setEffects=function(M){A=M,w=A.length>0&&A[0].isRenderPass===!0;let y=a.width,b=a.height;A.length>0&&o===null&&(o=new Ie(y,b,{type:$e,depthBuffer:!1,stencilBuffer:!1}),l=new Ie(y,b,{type:$e,depthBuffer:!1,stencilBuffer:!1}));let z=n===!0&&A.some(S=>S.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&c===null&&(c=new Yi(y,b),r===!0&&(c.format=Fi,c.type=Rn)),a.dispose(),a.depthTexture=z?c:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let S=0;S<A.length;S++){let k=A[S];k.setSize&&k.setSize(y,b),z&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(M,y){if(g||M.toneMapping===Ui&&A.length===0)return!1;if(_=y,y!==null){let b=y.width,z=y.height;(a.width!==b||a.height!==z)&&this.setSize(b,z)}return w===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=Ui,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=p,g=!0;let y=performance.now(),b=(y-v)/1e3;v=y;let z=a,S=o;for(let k=0;k<A.length;k++){let R=A[k];R.enabled!==!1&&(R.render(M,S,z,b),R.needsSwap!==!1&&(z=S,S=S===o?l:o))}if(d!==M.outputColorSpace||x!==M.toneMapping){d=M.outputColorSpace,x=M.toneMapping,f.defines={},ne.getTransfer(d)===fe&&(f.defines.SRGB_TRANSFER="");let k=n0[x];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=z.texture,M.setRenderTarget(_),M.render(u,m),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var tu=new Je,eu=new Yi(1,1),iu=new Rs(1),nu=new Ss,su=new ts,ru=new ks,Ih=[],Lh=[],Dh=new Float32Array(16),Nh=new Float32Array(9),Uh=new Float32Array(4);function us(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Ih[n];if(r===void 0&&(r=new Float32Array(n),Ih[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function to(s,t){let e=Lh[t];e===void 0&&(e=new Int32Array(t),Lh[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function r0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function a0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),De(e,t)}}function o0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),De(e,t)}}function l0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),De(e,t)}}function c0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Uh.set(i),s.uniformMatrix2fv(this.addr,!1,Uh),De(e,i)}}function h0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Nh.set(i),s.uniformMatrix3fv(this.addr,!1,Nh),De(e,i)}}function u0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Dh.set(i),s.uniformMatrix4fv(this.addr,!1,Dh),De(e,i)}}function d0(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function f0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),De(e,t)}}function p0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),De(e,t)}}function m0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),De(e,t)}}function g0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function x0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),De(e,t)}}function y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),De(e,t)}}function _0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),De(e,t)}}function eo(s){return s.version===0&&(s.compareFunction=Tl,s.needsUpdate=!0),s}function v0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=eo(eu):r=tu,e.setTexture2D(t||r,n)}function w0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||su,n)}function M0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=eo(iu):r=ru,e.setTextureCube(t||r,n)}function b0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||nu,n)}function S0(s){switch(s){case 5126:return r0;case 35664:return a0;case 35665:return o0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return y0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return b0}}function T0(s,t){s.uniform1fv(this.addr,t)}function A0(s,t){let e=us(t,this.size,2);s.uniform2fv(this.addr,e)}function E0(s,t){let e=us(t,this.size,3);s.uniform3fv(this.addr,e)}function z0(s,t){let e=us(t,this.size,4);s.uniform4fv(this.addr,e)}function k0(s,t){let e=us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function R0(s,t){let e=us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function C0(s,t){let e=us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function P0(s,t){s.uniform1iv(this.addr,t)}function I0(s,t){s.uniform2iv(this.addr,t)}function L0(s,t){s.uniform3iv(this.addr,t)}function D0(s,t){s.uniform4iv(this.addr,t)}function N0(s,t){s.uniform1uiv(this.addr,t)}function U0(s,t){s.uniform2uiv(this.addr,t)}function F0(s,t){s.uniform3uiv(this.addr,t)}function O0(s,t){s.uniform4uiv(this.addr,t)}function B0(s,t,e){let i=this.cache,n=t.length,r=to(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),De(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=eo(eu):a=tu;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function G0(s,t,e){let i=this.cache,n=t.length,r=to(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||su,r[a])}function V0(s,t,e){let i=this.cache,n=t.length,r=to(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),De(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=eo(iu):a=ru;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function H0(s,t,e){let i=this.cache,n=t.length,r=to(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||nu,r[a])}function W0(s){switch(s){case 5126:return T0;case 35664:return A0;case 35665:return E0;case 35666:return z0;case 35674:return k0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return P0;case 35667:case 35671:return I0;case 35668:case 35672:return L0;case 35669:case 35673:return D0;case 5125:return N0;case 36294:return U0;case 36295:return F0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return H0}}var Bl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=S0(e.type)}},Gl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W0(e.type)}},Vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Ul=/(\w+)(\])?(\[|\.)?/g;function Fh(s,t){s.seq.push(t),s.map[t.id]=t}function X0(s,t,e){let i=s.name,n=i.length;for(Ul.lastIndex=0;;){let r=Ul.exec(i),a=Ul.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Fh(e,c===void 0?new Bl(o,s,t):new Gl(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Vl(o),Fh(e,f)),e=f}}}var cs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);X0(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Oh(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var q0=37297,j0=0;function K0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Bh=new Yt;function Y0(s){ne._getMatrix(Bh,ne.workingColorSpace,s);let t=`mat3( ${Bh.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case ws:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Gh(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+K0(s.getShaderSource(t),o)}else return r}function Z0(s,t){let e=Y0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $0={[ol]:"Linear",[ll]:"Reinhard",[cl]:"Cineon",[hl]:"ACESFilmic",[dl]:"AgX",[Ns]:"Neutral",[ul]:"Custom"};function J0(s,t){let e=$0[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ya=new X;function Q0(){ne.getLuminanceCoefficients(Ya);let s=Ya.x.toFixed(4),t=Ya.y.toFixed(4),e=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function eg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ig(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function js(s){return s!==""}function Vh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(s){return s.replace(ng,sg)}function sg(s,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hl(e)}var rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(s){return s.replace(rg,ag)}function ag(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Xh(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var og={[Ds]:"SHADOWMAP_TYPE_PCF",[rs]:"SHADOWMAP_TYPE_VSM"};function lg(s){return og[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cg={[fn]:"ENVMAP_MODE_REFRACTION"};function hg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":cg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ug={[al]:"ENVMAP_BLENDING_MULTIPLY",[ch]:"ENVMAP_BLENDING_MIX",[hh]:"ENVMAP_BLENDING_ADD"};function dg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ug[s.combine]||"ENVMAP_BLENDING_NONE"}function fg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=lg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hg(e),f=dg(e),u=tg(e),m=eg(r),d=n.createProgram(),x,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(js).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(js).join(`
`),g.length>0&&(g+=`
`)):(x=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),g=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ui?J0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Z0("linearToOutputTexel",e.outputColorSpace),Q0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),a=Hl(a),a=Vh(a,e),a=Hh(a,e),o=Hl(o),o=Vh(o,e),o=Hh(o,e),a=Wh(a),o=Wh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Se?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Se?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+x+a,A=p+g+o,w=Oh(n,n.VERTEX_SHADER,_),v=Oh(n,n.FRAGMENT_SHADER,A);n.attachShader(d,w),n.attachShader(d,v),e.index0AttributeName!==void 0?n.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(d,0,"position"),n.linkProgram(d);function M(S){if(s.debug.checkShaderErrors){let k=n.getProgramInfoLog(d)||"",R=n.getShaderInfoLog(w)||"",I=n.getShaderInfoLog(v)||"",B=k.trim(),U=R.trim(),H=I.trim(),F=!0,P=!0;if(n.getProgramParameter(d,n.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,d,w,v);else{let L=Gh(n,w,"vertex"),D=Gh(n,v,"fragment");Ht("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(d,n.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+B+`
`+L+`
`+D)}else B!==""?qt("WebGLProgram: Program Info Log:",B):(U===""||H==="")&&(P=!1);P&&(S.diagnostics={runnable:F,programLog:B,vertexShader:{log:U,prefix:x},fragmentShader:{log:H,prefix:g}})}n.deleteShader(w),n.deleteShader(v),y=new cs(n,d),b=ig(n,d)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=n.getProgramParameter(d,q0)),z},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j0++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=w,this.fragmentShader=v,this}var pg=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xl(t),e.set(t,i)),i}},Xl=class{constructor(t){this.id=pg++,this.code=t,this.usedTimes=0}};function mg(s){return s===pi||s===Hs||s===Ws}function gg(s,t,e,i,n,r){let a=new Ts,o=new Wl,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,b,z,S,k,R){let I=S.fog,B=k.geometry,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?S.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,F=t.get(y.envMap||U,H),P=u[y.type],L=i.precision;y.precision!==null&&(L=i.getMaxPrecision(y.precision),L!==y.precision&&qt("WebGLProgram.getParameters:",y.precision,"not supported, using",L,"instead."));let D=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,V=D!==void 0?D.length:0,K=0;B.morphAttributes.position!==void 0&&(K=1),B.morphAttributes.normal!==void 0&&(K=2),B.morphAttributes.color!==void 0&&(K=3);let ot,W,st,at;if(P){let Tt=Bi[P];ot=Tt.vertexShader,W=Tt.fragmentShader}else{ot=y.vertexShader,W=y.fragmentShader;let Tt=o.getVertexShaderStage(y),$t=o.getFragmentShaderStage(y);o.update(y,Tt,$t),st=Tt.id,at=$t.id}let ut=s.getRenderTarget(),Z=s.state.buffers.depth.getReversed(),ct=k.isInstancedMesh===!0,Dt=k.isBatchedMesh===!0,j=!!y.map,Q=!!y.matcap,ht=!!F,gt=ht&&F.isPMREMTexture===!0,Ct=!!y.aoMap,yt=!!y.lightMap,Kt=!!y.bumpMap&&y.wireframe===!1,Ot=!!y.normalMap,oe=!!y.displacementMap,ce=!!y.emissiveMap,Te=!!y.metalnessMap,je=!!y.roughnessMap,Et=y.anisotropy>0,O=y.clearcoat>0,jt=y.diffuseRoughness>0,Wt=y.dispersion>0,kt=y.retroreflectivity>0,ft=y.iridescence>0,ee=y.sheen>0,Rt=y.transmission>0,Ft=Et&&!!y.anisotropyMap,C=O&&!!y.clearcoatMap,T=O&&!!y.clearcoatNormalMap,q=O&&!!y.clearcoatRoughnessMap,et=jt&&!!y.diffuseRoughnessMap,tt=ft&&!!y.iridescenceMap,dt=ft&&!!y.iridescenceThicknessMap,lt=ee&&!!y.sheenColorMap,it=ee&&!!y.sheenRoughnessMap,rt=!!y.specularMap,_t=!!y.specularColorMap,Pt=!!y.specularIntensityMap,N=Rt&&!!y.transmissionMap,nt=Rt&&!!y.thicknessMap,pt=!!y.gradientMap,xt=!!y.alphaMap,Mt=y.alphaTest>0,St=!!y.alphaHash,Vt=!!y.extensions,mt=Ui;y.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(mt=s.toneMapping);let Zt=gt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ut={shaderID:P,shaderType:y.type,shaderName:y.name,vertexShader:ot,fragmentShader:W,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:at,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:L,batching:Dt,batchingColor:Dt&&k._colorsTexture!==null,instancing:ct,instancingColor:ct&&k.instanceColor!==null,instancingMorph:ct&&k.morphTexture!==null,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:j,matcap:Q,envMap:ht,envMapMode:ht&&F.mapping,envMapPMREM:gt,envMapMaxLod:gt?Zt.length-1:null,envMapSize:gt?Zt[0].width:null,aoMap:Ct,lightMap:yt,bumpMap:Kt,normalMap:Ot,displacementMap:oe,emissiveMap:ce,normalMapObjectSpace:Ot&&y.normalMapType===fh,normalMapTangentSpace:Ot&&y.normalMapType===Ml,packedNormalMap:Ot&&y.normalMapType===Ml&&mg(y.normalMap.format),metalnessMap:Te,roughnessMap:je,anisotropy:Et,anisotropyMap:Ft,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:jt,diffuseRoughnessMap:et,dispersion:Wt,retroreflection:kt,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:dt,sheen:ee,sheenColorMap:lt,sheenRoughnessMap:it,specularMap:rt,specularColorMap:_t,specularIntensityMap:Pt,transmission:Rt,transmissionMap:N,thicknessMap:nt,gradientMap:pt,opaque:y.transparent===!1&&y.blending===as&&y.alphaToCoverage===!1,alphaMap:xt,alphaTest:Mt,alphaHash:St,combine:y.combine,mapUv:j&&m(y.map.channel),aoMapUv:Ct&&m(y.aoMap.channel),lightMapUv:yt&&m(y.lightMap.channel),bumpMapUv:Kt&&m(y.bumpMap.channel),normalMapUv:Ot&&m(y.normalMap.channel),displacementMapUv:oe&&m(y.displacementMap.channel),emissiveMapUv:ce&&m(y.emissiveMap.channel),metalnessMapUv:Te&&m(y.metalnessMap.channel),roughnessMapUv:je&&m(y.roughnessMap.channel),anisotropyMapUv:Ft&&m(y.anisotropyMap.channel),clearcoatMapUv:C&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:it&&m(y.sheenRoughnessMap.channel),specularMapUv:rt&&m(y.specularMap.channel),specularColorMapUv:_t&&m(y.specularColorMap.channel),specularIntensityMapUv:Pt&&m(y.specularIntensityMap.channel),transmissionMapUv:N&&m(y.transmissionMap.channel),thicknessMapUv:nt&&m(y.thicknessMap.channel),alphaMapUv:xt&&m(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ot||Et),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(j||xt),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&Ot===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Z,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:K,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:mt,decodeVideoTexture:j&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===fe,decodeVideoTextureEmissive:ce&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===fe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ke,flipSided:y.side===Oe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Vt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&y.extensions.multiDraw===!0||Dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)b.push(z),b.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(g(b,y),p(b,y)),b.push(y.customProgramCacheKey),b.join()}function g(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function p(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let b=u[y.type],z;if(b){let S=Bi[b];z=Ah.clone(S.uniforms)}else z=y.uniforms;return z}function A(y,b){let z=h.get(b);return z!==void 0?++z.usedTimes:(z=new fg(s,b,y,n),c.push(z),h.set(b,z)),z}function w(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function v(y){o.remove(y)}function M(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:v,programs:c,dispose:M}}function xg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function yg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function qh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function jh(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,d,x,g,p){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:m,material:d,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},s[t]=_):(_.id=u.id,_.object=u,_.geometry=m,_.material=d,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=g,_.group=p),t++,_}function l(u,m,d,x,g,p,_){_.reversedDepth===!0&&(g=-g);let A=o(u,m,d,x,g,p);d.transmission>0?i.push(A):d.transparent===!0?n.push(A):e.push(A)}function c(u,m,d,x,g,p){let _=o(u,m,d,x,g,p);d.transmission>0?i.unshift(_):d.transparent===!0?n.unshift(_):e.unshift(_)}function h(u,m){e.length>1&&e.sort(u||yg),i.length>1&&i.sort(m||qh),n.length>1&&n.sort(m||qh)}function f(){for(let u=t,m=s.length;u<m;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:f,sort:h}}function _g(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new jh,s.set(i,[a])):n>=r.length?(a=new jh,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function vg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Qt};break;case"SpotLight":e={position:new X,direction:new X,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new X,halfWidth:new X,halfHeight:new X};break}return s[t.id]=e,e}}}function wg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Mg=0;function bg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Sg(s){let t=new vg,e=wg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new X,r=new ve,a=new ve;function o(c){let h=0,f=0,u=0,m=0,d=0,x=0,g=0,p=0,_=0,A=0,w=0,v=0,M=0,y=0,b=0,z=0;c.sort(bg);for(let k=0,R=c.length;k<R;k++){let I=c[k],B=I.color,U=I.intensity,H=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===pi?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*U,f+=B.g*U,u+=B.b*U;else if(I.isSunLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let L=I.shadow,D=e.get(I);D.shadowIntensity=L.intensity,D.shadowBias=L.bias,D.shadowNormalBias=L.normalBias,D.shadowRadius=L.radius,D.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[d]=D,i.sunShadowMap[d]=F;let V=L.getViewportCount();for(let K=0;K<V;K++)i.sunShadowMatrix[x+K]=L.getMatrix(K),i.sunShadowCascade[x+K]=L._cascadeData[K];x+=V,d++}i.sun[m]=P,m++}else if(I.isDirectionalLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let L=I.shadow,D=e.get(I);D.shadowIntensity=L.intensity,D.shadowBias=L.bias,D.shadowNormalBias=L.normalBias,D.shadowRadius=L.radius,D.shadowMapSize=L.mapSize,i.directionalShadow[g]=D,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=I.shadow.matrix,v++}i.directional[g]=P,g++}else if(I.isSpotLight){let P=t.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(B).multiplyScalar(U),P.distance=H,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,i.spot[_]=P;let L=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,L.updateMatrices(I),I.castShadow&&z++),i.spotLightMatrix[_]=L.matrix,I.castShadow){let D=e.get(I);D.shadowIntensity=L.intensity,D.shadowBias=L.bias,D.shadowNormalBias=L.normalBias,D.shadowRadius=L.radius,D.shadowMapSize=L.mapSize,i.spotShadow[_]=D,i.spotShadowMap[_]=F,y++}_++}else if(I.isRectAreaLight){let P=t.get(I);P.color.copy(B).multiplyScalar(U),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),i.rectArea[A]=P,A++}else if(I.isPointLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let L=I.shadow,D=e.get(I);D.shadowIntensity=L.intensity,D.shadowBias=L.bias,D.shadowNormalBias=L.normalBias,D.shadowRadius=L.radius,D.shadowMapSize=L.mapSize,D.shadowCameraNear=L.camera.near,D.shadowCameraFar=L.camera.far,i.pointShadow[p]=D,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=I.shadow.matrix,M++}i.point[p]=P,p++}else if(I.isHemisphereLight){let P=t.get(I);P.skyColor.copy(I.color).multiplyScalar(U),P.groundColor.copy(I.groundColor).multiplyScalar(U),i.hemi[w]=P,w++}}A>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let S=i.hash;(S.sunLength!==m||S.directionalLength!==g||S.pointLength!==p||S.spotLength!==_||S.rectAreaLength!==A||S.hemiLength!==w||S.numSunShadows!==d||S.numDirectionalShadows!==v||S.numPointShadows!==M||S.numSpotShadows!==y||S.numSpotMaps!==b)&&(i.sun.length=m,i.directional.length=g,i.spot.length=_,i.rectArea.length=A,i.point.length=p,i.hemi.length=w,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-z,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=z,S.sunLength=m,S.directionalLength=g,S.pointLength=p,S.spotLength=_,S.rectAreaLength=A,S.hemiLength=w,S.numSunShadows=d,S.numDirectionalShadows=v,S.numPointShadows=M,S.numSpotShadows=y,S.numSpotMaps=b,i.version=Mg++)}function l(c,h){let f=0,u=0,m=0,d=0,x=0,g=0,p=h.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let w=c[_];if(w.isSunLight){let v=i.sun[f];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(p),f++}else if(w.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(p),u++}else if(w.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(p),d++}else if(w.isRectAreaLight){let v=i.rectArea[x];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let v=i.point[m];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),m++}else if(w.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function Kh(s){let t=new Sg(s),e=[],i=[],n=[];function r(f){h.camera=f,e.length=0,i.length=0,n.length=0}function a(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Tg(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Kh(s),t.set(n,[o])):r>=a.length?(o=new Kh(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eg=`uniform sampler2D shadow_pass;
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
}`,zg=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],kg=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Yh=new ve,qs=new X,Fl=new X;function Rg(s,t,e){let i=new Ki,n=new Gt,r=new Gt,a=new ue,o=new qr,l=new jr,c={},h=e.maxTextureSize,f={[Fe]:Oe,[Oe]:Fe,[ke]:ke},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Ag,fragmentShader:Eg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let d=new ge;d.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pe(d,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let p=this.type;this.render=function(M,y,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Kc&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let z=s.getRenderTarget(),S=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),R=s.state;R.setBlending(zn),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=p!==this.type;I&&y.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(U=>U.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,U=M.length;B<U;B++){let H=M[B],F=H.shadow;if(F===void 0){qt("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);let P=F.getFrameExtents();n.multiply(P),r.copy(F.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/P.x),n.x=r.x*P.x,F.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/P.y),n.y=r.y*P.y,F.mapSize.y=r.y));let L=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=L,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===rs){if(H.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ie(n.x,n.y,{format:pi,type:$e,minFilter:ze,magFilter:ze,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new Yi(n.x,n.y,Xe),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=Ii,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=re,F.map.depthTexture.magFilter=re}else H.isPointLight?(F.map=new Ks(n.x),F.map.depthTexture=new Rs(n.x,bi)):(F.map=new Ie(n.x,n.y),F.map.depthTexture=new Yi(n.x,n.y,bi)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=Ii,this.type===Ds?(F.map.depthTexture.compareFunction=L?Sl:bl,F.map.depthTexture.minFilter=ze,F.map.depthTexture.magFilter=ze):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=re,F.map.depthTexture.magFilter=re);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==n.x||F.map.height!==n.y)&&F.map.setSize(n.x,n.y);let D=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,b);let V=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let K=0;K<D;K++){let ot=F.getCamera(K);if(H.isPointLight){let W=F.camera,st=F.matrix,at=H.distance||W.far;at!==W.far&&(W.far=at,W.updateProjectionMatrix()),qs.setFromMatrixPosition(H.matrixWorld),W.position.copy(qs),Fl.copy(W.position),Fl.add(zg[K]),W.up.copy(kg[K]),W.lookAt(Fl),W.updateMatrixWorld(),st.makeTranslation(-qs.x,-qs.y,-qs.z),Yh.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Yh,W.coordinateSystem,W.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,K),s.clear();else{K===0&&(s.setRenderTarget(F.map),s.clear());let W=F.getViewport(K);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),R.viewport(a)}i=F.getFrustum(K),w(y,b,ot,H,V,this.type)}F.isPointLightShadow!==!0&&this.type===rs&&_(F,b),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(z,S,k)};function _(M,y){let b=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ie(n.x,n.y,{format:pi,type:$e}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(y,null,b,u,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(y,null,b,m,x,null)}function A(M,y,b,z){let S=null,k=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)S=k;else if(S=b.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let R=S.uuid,I=y.uuid,B=c[R];B===void 0&&(B={},c[R]=B);let U=B[I];U===void 0&&(U=S.clone(),B[I]=U,y.addEventListener("dispose",v)),S=U}if(S.visible=y.visible,S.wireframe=y.wireframe,z===rs?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:f[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=s.properties.get(S);R.light=b}return S}function w(M,y,b,z,S,k){if(M.visible===!1)return;if(M.layers.test(S)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===rs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let B=t.update(M),U=M.material;if(Array.isArray(U)){let H=B.groups;for(let F=0,P=H.length;F<P;F++){let L=H[F],D=U[L.materialIndex];if(D&&D.visible){let V=A(M,D,z,k);M.onBeforeShadow(s,M,y,b,B,V,L),s.renderBufferDirect(b,null,B,V,M,L),M.onAfterShadow(s,M,y,b,B,V,L)}}}else if(U.visible){let H=A(M,U,z,k);M.onBeforeShadow(s,M,y,b,B,H,null),s.renderBufferDirect(b,null,B,H,M,null),M.onAfterShadow(s,M,y,b,B,H,null)}}let I=M.children;for(let B=0,U=I.length;B<U;B++)w(I[B],y,b,z,S,k)}function v(M){M.target.removeEventListener("dispose",v);for(let b in c){let z=c[b],S=M.target.uuid;S in z&&(z[S].dispose(),delete z[S])}}}function Cg(s,t){function e(){let N=!1,nt=new ue,pt=null,xt=new ue(0,0,0,0);return{setMask:function(Mt){pt!==Mt&&!N&&(s.colorMask(Mt,Mt,Mt,Mt),pt=Mt)},setLocked:function(Mt){N=Mt},setClear:function(Mt,St,Vt,mt,Zt){Zt===!0&&(Mt*=mt,St*=mt,Vt*=mt),nt.set(Mt,St,Vt,mt),xt.equals(nt)===!1&&(s.clearColor(Mt,St,Vt,mt),xt.copy(nt))},reset:function(){N=!1,pt=null,xt.set(-1,0,0,0)}}}function i(){let N=!1,nt=!1,pt=null,xt=null,Mt=null;return{setReversed:function(St){if(nt!==St){let Vt=t.get("EXT_clip_control");St?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),nt=St;let mt=Mt;Mt=null,this.setClear(mt)}},getReversed:function(){return nt},setTest:function(St){St?Z(s.DEPTH_TEST):ct(s.DEPTH_TEST)},setMask:function(St){pt!==St&&!N&&(s.depthMask(St),pt=St)},setFunc:function(St){if(nt&&(St=Sh[St]),xt!==St){switch(St){case Pr:s.depthFunc(s.NEVER);break;case Ir:s.depthFunc(s.ALWAYS);break;case Lr:s.depthFunc(s.LESS);break;case ji:s.depthFunc(s.LEQUAL);break;case Dr:s.depthFunc(s.EQUAL);break;case Nr:s.depthFunc(s.GEQUAL);break;case Zn:s.depthFunc(s.GREATER);break;case Ur:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xt=St}},setLocked:function(St){N=St},setClear:function(St){Mt!==St&&(Mt=St,nt&&(St=1-St),s.clearDepth(St))},reset:function(){N=!1,pt=null,xt=null,Mt=null,nt=!1}}}function n(){let N=!1,nt=null,pt=null,xt=null,Mt=null,St=null,Vt=null,mt=null,Zt=null;return{setTest:function(Ut){N||(Ut?Z(s.STENCIL_TEST):ct(s.STENCIL_TEST))},setMask:function(Ut){nt!==Ut&&!N&&(s.stencilMask(Ut),nt=Ut)},setFunc:function(Ut,Tt,$t){(pt!==Ut||xt!==Tt||Mt!==$t)&&(s.stencilFunc(Ut,Tt,$t),pt=Ut,xt=Tt,Mt=$t)},setOp:function(Ut,Tt,$t){(St!==Ut||Vt!==Tt||mt!==$t)&&(s.stencilOp(Ut,Tt,$t),St=Ut,Vt=Tt,mt=$t)},setLocked:function(Ut){N=Ut},setClear:function(Ut){Zt!==Ut&&(s.clearStencil(Ut),Zt=Ut)},reset:function(){N=!1,nt=null,pt=null,xt=null,Mt=null,St=null,Vt=null,mt=null,Zt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,d=[],x=null,g=!1,p=null,_=null,A=null,w=null,v=null,M=null,y=null,b=new Qt(0,0,0),z=0,S=!1,k=null,R=null,I=null,B=null,U=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,P=0,L=s.getParameter(s.VERSION);L.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(L)[1]),F=P>=1):L.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),F=P>=2);let D=null,V={},K=s.getParameter(s.SCISSOR_BOX),ot=s.getParameter(s.VIEWPORT),W=new ue().fromArray(K),st=new ue().fromArray(ot);function at(N,nt,pt,xt){let Mt=new Uint8Array(4),St=s.createTexture();s.bindTexture(N,St),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<pt;Vt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,xt,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(nt+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return St}let ut={};ut[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(s.DEPTH_TEST),a.setFunc(ji),Ot(!1),oe(il),Z(s.CULL_FACE),yt(zn);function Z(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function ct(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Dt(N,nt){return N===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===nt&&u[s.READ_FRAMEBUFFER]===nt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,nt),u[s.DRAW_FRAMEBUFFER]=nt,u[s.READ_FRAMEBUFFER]=nt,!0):u[N]===nt?!1:(s.bindFramebuffer(N,nt),u[N]=nt,!0)}function j(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),u[N]||null}function Q(N,nt){let pt=d,xt=!1;if(N){pt=m.get(nt),pt===void 0&&(pt=[],m.set(nt,pt));let Mt=N.textures;if(pt.length!==Mt.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let St=0,Vt=Mt.length;St<Vt;St++)pt[St]=s.COLOR_ATTACHMENT0+St;pt.length=Mt.length,xt=!0}}else pt[0]!==s.BACK&&(pt[0]=s.BACK,xt=!0);xt&&s.drawBuffers(pt)}function ht(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let gt={[Mi]:s.FUNC_ADD,[Yc]:s.FUNC_SUBTRACT,[Zc]:s.FUNC_REVERSE_SUBTRACT};gt[$c]=s.MIN,gt[oa]=s.MAX;let Ct={[la]:s.ZERO,[oi]:s.ONE,[Jc]:s.SRC_COLOR,[os]:s.SRC_ALPHA,[sh]:s.SRC_ALPHA_SATURATE,[ih]:s.DST_COLOR,[th]:s.DST_ALPHA,[Qc]:s.ONE_MINUS_SRC_COLOR,[kn]:s.ONE_MINUS_SRC_ALPHA,[nh]:s.ONE_MINUS_DST_COLOR,[eh]:s.ONE_MINUS_DST_ALPHA,[rh]:s.CONSTANT_COLOR,[ah]:s.ONE_MINUS_CONSTANT_COLOR,[oh]:s.CONSTANT_ALPHA,[lh]:s.ONE_MINUS_CONSTANT_ALPHA};function yt(N,nt,pt,xt,Mt,St,Vt,mt,Zt,Ut){if(N===zn){g===!0&&(ct(s.BLEND),g=!1);return}if(g===!1&&(Z(s.BLEND),g=!0),N!==dn){if(N!==p||Ut!==S){if((_!==Mi||v!==Mi)&&(s.blendEquation(s.FUNC_ADD),_=Mi,v=Mi),Ut)switch(N){case as:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nl:s.blendFunc(s.ONE,s.ONE);break;case sl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ht("WebGLState: Invalid blending: ",N);break}else switch(N){case as:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sl:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",N);break}A=null,w=null,M=null,y=null,b.set(0,0,0),z=0,p=N,S=Ut}return}Mt=Mt||nt,St=St||pt,Vt=Vt||xt,(nt!==_||Mt!==v)&&(s.blendEquationSeparate(gt[nt],gt[Mt]),_=nt,v=Mt),(pt!==A||xt!==w||St!==M||Vt!==y)&&(s.blendFuncSeparate(Ct[pt],Ct[xt],Ct[St],Ct[Vt]),A=pt,w=xt,M=St,y=Vt),(mt.equals(b)===!1||Zt!==z)&&(s.blendColor(mt.r,mt.g,mt.b,Zt),b.copy(mt),z=Zt),p=N,S=!1}function Kt(N,nt){N.side===ke?ct(s.CULL_FACE):Z(s.CULL_FACE);let pt=N.side===Oe;nt&&(pt=!pt),Ot(pt),N.blending===as&&N.transparent===!1?yt(zn):yt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;o.setTest(xt),xt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Te(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(N){k!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),k=N)}function oe(N){N!==qc?(Z(s.CULL_FACE),N!==R&&(N===il?s.cullFace(s.BACK):N===jc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ct(s.CULL_FACE),R=N}function ce(N){N!==I&&(F&&s.lineWidth(N),I=N)}function Te(N,nt,pt){N?(Z(s.POLYGON_OFFSET_FILL),(B!==nt||U!==pt)&&(B=nt,U=pt,a.getReversed()&&(nt=-nt,pt=-pt),s.polygonOffset(nt,pt))):ct(s.POLYGON_OFFSET_FILL)}function je(N){N?Z(s.SCISSOR_TEST):ct(s.SCISSOR_TEST)}function Et(N){N===void 0&&(N=s.TEXTURE0+H-1),D!==N&&(s.activeTexture(N),D=N)}function O(N,nt,pt){pt===void 0&&(D===null?pt=s.TEXTURE0+H-1:pt=D);let xt=V[pt];xt===void 0&&(xt={type:void 0,texture:void 0},V[pt]=xt),(xt.type!==N||xt.texture!==nt)&&(D!==pt&&(s.activeTexture(pt),D=pt),s.bindTexture(N,nt||ut[N]),xt.type=N,xt.texture=nt)}function jt(){let N=V[D];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Wt(){try{s.compressedTexImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function kt(){try{s.compressedTexImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function ft(){try{s.texSubImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function ee(){try{s.texSubImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function Rt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function Ft(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function C(){try{s.texStorage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function T(){try{s.texStorage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function q(){try{s.texImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function et(){try{s.texImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function tt(N){return f[N]!==void 0?f[N]:s.getParameter(N)}function dt(N,nt){f[N]!==nt&&(s.pixelStorei(N,nt),f[N]=nt)}function lt(N){W.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),W.copy(N))}function it(N){st.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),st.copy(N))}function rt(N,nt){let pt=c.get(nt);pt===void 0&&(pt=new WeakMap,c.set(nt,pt));let xt=pt.get(N);xt===void 0&&(xt=s.getUniformBlockIndex(nt,N.name),s.uniformBlockBinding(nt,xt,xt),pt.set(N,xt))}function _t(N,nt,pt){let Mt=c.get(nt).get(N);l[Mt]!==pt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Mt,pt),l[Mt]=pt)}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},D=null,V={},u={},l={},m=new WeakMap,d=[],x=null,g=!1,p=null,_=null,A=null,w=null,v=null,M=null,y=null,b=new Qt(0,0,0),z=0,S=!1,k=null,R=null,I=null,B=null,U=null,W.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:ct,bindFramebuffer:Dt,getBoundFramebuffer:j,drawBuffers:Q,useProgram:ht,setBlending:yt,setMaterial:Kt,setFlipSided:Ot,setCullFace:oe,setLineWidth:ce,setPolygonOffset:Te,setScissorTest:je,activeTexture:Et,bindTexture:O,unbindTexture:jt,compressedTexImage2D:Wt,compressedTexImage3D:kt,texImage2D:q,texImage3D:et,pixelStorei:dt,getParameter:tt,updateUBOMapping:rt,uniformBlockBinding:_t,texStorage2D:C,texStorage3D:T,texSubImage2D:ft,texSubImage3D:ee,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ft,scissor:lt,viewport:it,reset:Pt}}function Pg(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,f=new Set,u,m=new WeakMap,d=new Set,x=new FinalizationRegistry(C=>d.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,T){return g?new OffscreenCanvas(C,T):bs("canvas")}function _(C,T,q){let et=1,tt=Ft(C);if((tt.width>q||tt.height>q)&&(et=q/Math.max(tt.width,tt.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(et*tt.width),lt=Math.floor(et*tt.height);u===void 0&&(u=p(dt,lt));let it=T?p(dt,lt):u;return it.width=dt,it.height=lt,it.getContext("2d").drawImage(C,0,0,dt,lt),qt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+dt+"x"+lt+")."),it}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function A(C){return C.type===Xe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function w(C){s.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(C,T,q,et,tt,dt=!1){if(C!==null){if(s[C]!==void 0)return s[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let lt;et&&(lt=t.get("EXT_texture_norm16"),lt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=T;if(T===s.RED&&(q===s.FLOAT&&(it=s.R32F),q===s.HALF_FLOAT&&(it=s.R16F),q===s.UNSIGNED_BYTE&&(it=s.R8),q===s.UNSIGNED_SHORT&&lt&&(it=lt.R16_EXT),q===s.SHORT&&lt&&(it=lt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(it=s.R8UI),q===s.UNSIGNED_SHORT&&(it=s.R16UI),q===s.UNSIGNED_INT&&(it=s.R32UI),q===s.BYTE&&(it=s.R8I),q===s.SHORT&&(it=s.R16I),q===s.INT&&(it=s.R32I)),T===s.RG&&(q===s.FLOAT&&(it=s.RG32F),q===s.HALF_FLOAT&&(it=s.RG16F),q===s.UNSIGNED_BYTE&&(it=s.RG8),q===s.UNSIGNED_SHORT&&lt&&(it=lt.RG16_EXT),q===s.SHORT&&lt&&(it=lt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(it=s.RG8UI),q===s.UNSIGNED_SHORT&&(it=s.RG16UI),q===s.UNSIGNED_INT&&(it=s.RG32UI),q===s.BYTE&&(it=s.RG8I),q===s.SHORT&&(it=s.RG16I),q===s.INT&&(it=s.RG32I)),T===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(it=s.RGB8UI),q===s.UNSIGNED_SHORT&&(it=s.RGB16UI),q===s.UNSIGNED_INT&&(it=s.RGB32UI),q===s.BYTE&&(it=s.RGB8I),q===s.SHORT&&(it=s.RGB16I),q===s.INT&&(it=s.RGB32I)),T===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),q===s.UNSIGNED_INT&&(it=s.RGBA32UI),q===s.BYTE&&(it=s.RGBA8I),q===s.SHORT&&(it=s.RGBA16I),q===s.INT&&(it=s.RGBA32I)),T===s.RGB&&(q===s.UNSIGNED_SHORT&&lt&&(it=lt.RGB16_EXT),q===s.SHORT&&lt&&(it=lt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),T===s.RGBA){let rt=dt?ws:ne.getTransfer(tt);q===s.FLOAT&&(it=s.RGBA32F),q===s.HALF_FLOAT&&(it=s.RGBA16F),q===s.UNSIGNED_BYTE&&(it=rt===fe?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&lt&&(it=lt.RGBA16_EXT),q===s.SHORT&&lt&&(it=lt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(C,T){let q;return C?T===null||T===bi||T===Rn?q=s.DEPTH24_STENCIL8:T===Xe?q=s.DEPTH32F_STENCIL8:T===ls&&(q=s.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bi||T===Rn?q=s.DEPTH_COMPONENT24:T===Xe?q=s.DEPTH_COMPONENT32F:T===ls&&(q=s.DEPTH_COMPONENT16),q}function b(C,T){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==re&&C.minFilter!==ze?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function z(C){let T=new WeakRef(C);i.get(C).__ref=T,d.add(T),x.register(C,T,T)}function S(C){let T=i.get(C).__ref;T!==void 0&&(d.delete(T),x.unregister(T))}function k(C){I(C.target)}function R(C){B(C.target)}function I(C){C.removeEventListener("dispose",k),S(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function B(C){C.removeEventListener("dispose",R),S(C),P(C)}function U(){for(let C of d){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):I(T))}d.clear(),f.clear()}function H(C){let T=i.get(C);if(T.__webglInit===void 0)return;let q=C.source,et=m.get(q);if(et){let tt=et[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&F(C),Object.keys(et).length===0&&m.delete(q)}i.remove(C)}function F(C){let T=i.get(C);s.deleteTexture(T.__webglTexture);let q=C.source,et=m.get(q);delete et[T.__cacheKey],a.memory.textures--}function P(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&I(q),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let dt=0;dt<T.__webglFramebuffer[tt].length;dt++)s.deleteFramebuffer(T.__webglFramebuffer[tt][dt]);else s.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)s.deleteFramebuffer(T.__webglFramebuffer[tt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=C.textures;for(let tt=0,dt=et.length;tt<dt;tt++){let lt=i.get(et[tt]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(et[tt])}i.remove(C)}let L=0;function D(){L=0}function V(){return L}function K(C){L=C}function ot(){let C=L;return C>=n.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),L+=1,C}function W(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function st(C,T){let q=i.get(C);if(C.isVideoTexture&&ee(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let et=C.image;if(et===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(q,C,T);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+T)}function at(C,T){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){yt(q,C,T);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+T)}function ut(C,T){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){yt(q,C,T);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+T)}function Z(C,T){let q=i.get(C);if(C.version>0&&q.__version!==C.version){Kt(q,C,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+T)}let ct={[$n]:s.REPEAT,[Ci]:s.CLAMP_TO_EDGE,[Fr]:s.MIRRORED_REPEAT},Dt={[re]:s.NEAREST,[ca]:s.NEAREST_MIPMAP_NEAREST,[pl]:s.NEAREST_MIPMAP_LINEAR,[ze]:s.LINEAR,[uh]:s.LINEAR_MIPMAP_NEAREST,[$i]:s.LINEAR_MIPMAP_LINEAR},j={[mh]:s.NEVER,[Tl]:s.ALWAYS,[gh]:s.LESS,[bl]:s.LEQUAL,[xh]:s.EQUAL,[Sl]:s.GEQUAL,[yh]:s.GREATER,[_h]:s.NOTEQUAL};function Q(C,T){let q=T.magFilter,et=T.minFilter;if(T.type===Xe&&T.format!==Ii&&T.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((q!==re||et!==re&&et!==ca)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=re,et=et!==re&&et!==ze&&T.mipmaps.length>0?ca:re),s.texParameteri(C,s.TEXTURE_WRAP_S,ct[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ct[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ct[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Dt[q]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Dt[et]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,j[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===re||T.minFilter!==pl&&T.minFilter!==$i||T.type===Xe&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ht(C,T){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",k),z(T));let et=T.source,tt=m.get(et);tt===void 0&&(tt={},m.set(et,tt));let dt=W(T);if(dt!==C.__cacheKey){tt[dt]===void 0&&(tt[dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),tt[dt].usedTimes++;let lt=tt[C.__cacheKey];lt!==void 0&&(tt[C.__cacheKey].usedTimes--,lt.usedTimes===0&&F(T)),C.__cacheKey=dt,C.__webglTexture=tt[dt].texture}return q}function gt(C,T,q){return Math.floor(Math.floor(C/q)/T)}function Ct(C,T,q,et){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,q,et,T.data);else{dt.sort((Pt,N)=>Pt.start-N.start);let lt=0;for(let Pt=1;Pt<dt.length;Pt++){let N=dt[lt],nt=dt[Pt],pt=N.start+N.count,xt=gt(nt.start,T.width,4),Mt=gt(N.start,T.width,4);nt.start<=pt+1&&xt===Mt&&gt(nt.start+nt.count-1,T.width,4)===xt?N.count=Math.max(N.count,nt.start+nt.count-N.start):(++lt,dt[lt]=nt)}dt.length=lt+1;let it=e.getParameter(s.UNPACK_ROW_LENGTH),rt=e.getParameter(s.UNPACK_SKIP_PIXELS),_t=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Pt=0,N=dt.length;Pt<N;Pt++){let nt=dt[Pt],pt=Math.floor(nt.start/4),xt=Math.ceil(nt.count/4),Mt=pt%T.width,St=Math.floor(pt/T.width),Vt=xt,mt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,St),e.texSubImage2D(s.TEXTURE_2D,0,Mt,St,Vt,mt,q,et,T.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,it),e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t)}}function yt(C,T,q){let et=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=s.TEXTURE_3D);let tt=ht(C,T),dt=T.source;e.bindTexture(et,C.__webglTexture,s.TEXTURE0+q);let lt=i.get(dt);if(dt.version!==lt.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let mt=ne.getPrimaries(ne.workingColorSpace),Zt=T.colorSpace===Ji?null:ne.getPrimaries(T.colorSpace),Ut=T.colorSpace===Ji||mt===Zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let rt=_(T.image,!1,n.maxTextureSize);rt=Rt(T,rt);let _t=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type),N=M(T.internalFormat,_t,Pt,T.normalized,T.colorSpace,T.isVideoTexture);Q(et,T);let nt,pt=T.mipmaps,xt=T.isVideoTexture!==!0,Mt=lt.__version===void 0||tt===!0,St=dt.dataReady,Vt=b(T,rt);if(T.isDepthTexture)N=y(T.format===Fi,T.type),Mt&&(xt?e.texStorage2D(s.TEXTURE_2D,1,N,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,N,rt.width,rt.height,0,_t,Pt,null));else if(T.isDataTexture)if(pt.length>0){xt&&Mt&&e.texStorage2D(s.TEXTURE_2D,Vt,N,pt[0].width,pt[0].height);for(let mt=0,Zt=pt.length;mt<Zt;mt++)nt=pt[mt],xt?St&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,nt.width,nt.height,_t,Pt,nt.data):e.texImage2D(s.TEXTURE_2D,mt,N,nt.width,nt.height,0,_t,Pt,nt.data);T.generateMipmaps=!1}else xt?(Mt&&e.texStorage2D(s.TEXTURE_2D,Vt,N,rt.width,rt.height),St&&Ct(T,rt,_t,Pt)):e.texImage2D(s.TEXTURE_2D,0,N,rt.width,rt.height,0,_t,Pt,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xt&&Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,N,pt[0].width,pt[0].height,rt.depth);for(let mt=0,Zt=pt.length;mt<Zt;mt++)if(nt=pt[mt],T.format!==Re)if(_t!==null)if(xt){if(St)if(T.layerUpdates.size>0){let Ut=Cl(nt.width,nt.height,T.format,T.type);for(let Tt of T.layerUpdates){let $t=nt.data.subarray(Tt*Ut/nt.data.BYTES_PER_ELEMENT,(Tt+1)*Ut/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,Tt,nt.width,nt.height,1,_t,$t)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,rt.depth,_t,nt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,mt,N,nt.width,nt.height,rt.depth,0,nt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?St&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,rt.depth,_t,Pt,nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,mt,N,nt.width,nt.height,rt.depth,0,_t,Pt,nt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{xt&&Mt&&e.texStorage2D(s.TEXTURE_2D,Vt,N,pt[0].width,pt[0].height);for(let mt=0,Zt=pt.length;mt<Zt;mt++)nt=pt[mt],T.format!==Re?_t!==null?xt?St&&e.compressedTexSubImage2D(s.TEXTURE_2D,mt,0,0,nt.width,nt.height,_t,nt.data):e.compressedTexImage2D(s.TEXTURE_2D,mt,N,nt.width,nt.height,0,nt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?St&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,nt.width,nt.height,_t,Pt,nt.data):e.texImage2D(s.TEXTURE_2D,mt,N,nt.width,nt.height,0,_t,Pt,nt.data)}else if(T.isDataArrayTexture)if(xt){if(Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,N,rt.width,rt.height,rt.depth),St)if(T.layerUpdates.size>0){let mt=Cl(rt.width,rt.height,T.format,T.type);for(let Zt of T.layerUpdates){let Ut=rt.data.subarray(Zt*mt/rt.data.BYTES_PER_ELEMENT,(Zt+1)*mt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Zt,rt.width,rt.height,1,_t,Pt,Ut)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,_t,Pt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,rt.width,rt.height,rt.depth,0,_t,Pt,rt.data);else if(T.isData3DTexture)xt?(Mt&&e.texStorage3D(s.TEXTURE_3D,Vt,N,rt.width,rt.height,rt.depth),St&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,_t,Pt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,N,rt.width,rt.height,rt.depth,0,_t,Pt,rt.data);else if(T.isFramebufferTexture){if(Mt)if(xt)e.texStorage2D(s.TEXTURE_2D,Vt,N,rt.width,rt.height);else{let mt=rt.width,Zt=rt.height;for(let Ut=0;Ut<Vt;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,N,mt,Zt,0,_t,Pt,null),mt>>=1,Zt>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let mt=s.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==mt){mt.appendChild(rt),f.add(T),mt.onpaint=$t=>{let Ae=$t.changedElements;for(let mi of f)Ae.includes(mi.image)&&(mi.needsUpdate=!0)},mt.requestPaint();return}let Zt;try{Zt=mt.getElementImageDefaultSize(rt)}catch($t){if($t.name!=="InvalidStateError")throw $t;mt.requestPaint();return}let Ut=Math.ceil(Zt.width),Tt=Math.ceil(Zt.height);if(Ut===0||Tt===0)return;(Mt||C.__width!==Ut||C.__height!==Tt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ut,Tt,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Ut,C.__height=Tt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,rt,{width:Ut,height:Tt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(xt&&Mt){let mt=Ft(pt[0]);e.texStorage2D(s.TEXTURE_2D,Vt,N,mt.width,mt.height)}for(let mt=0,Zt=pt.length;mt<Zt;mt++)nt=pt[mt],xt?St&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,_t,Pt,nt):e.texImage2D(s.TEXTURE_2D,mt,N,_t,Pt,nt);T.generateMipmaps=!1}else if(xt){if(Mt){let mt=Ft(rt);e.texStorage2D(s.TEXTURE_2D,Vt,N,mt.width,mt.height)}St&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Pt,rt)}else e.texImage2D(s.TEXTURE_2D,0,N,_t,Pt,rt);A(T)&&T.mipmapsAutoUpdate===!0&&w(et),lt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Kt(C,T,q){if(T.image.length!==6)return;let et=ht(C,T),tt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+q);let dt=i.get(tt);if(tt.version!==dt.__version||et===!0){e.activeTexture(s.TEXTURE0+q);let lt=ne.getPrimaries(ne.workingColorSpace),it=T.colorSpace===Ji?null:ne.getPrimaries(T.colorSpace),rt=T.colorSpace===Ji||lt===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,Pt=T.image[0]&&T.image[0].isDataTexture,N=[];for(let Tt=0;Tt<6;Tt++)!_t&&!Pt?N[Tt]=_(T.image[Tt],!0,n.maxCubemapSize):N[Tt]=Pt?T.image[Tt].image:T.image[Tt],N[Tt]=Rt(T,N[Tt]);let nt=N[0],pt=r.convert(T.format,T.colorSpace),xt=r.convert(T.type),Mt=M(T.internalFormat,pt,xt,T.normalized,T.colorSpace),St=T.isVideoTexture!==!0,Vt=dt.__version===void 0||et===!0,mt=tt.dataReady,Zt=b(T,nt);Q(s.TEXTURE_CUBE_MAP,T);let Ut;if(T.isDepthTexture){if(Mt=y(T.format===Fi,T.type),Vt)if(St)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Mt,nt.width,nt.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,nt.width,nt.height,0,pt,xt,null)}else if(_t){St&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Zt,Mt,nt.width,nt.height);for(let Tt=0;Tt<6;Tt++){Ut=N[Tt].mipmaps;for(let $t=0;$t<Ut.length;$t++){let Ae=Ut[$t];T.format!==Re?pt!==null?St?mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,0,0,Ae.width,Ae.height,pt,Ae.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,Mt,Ae.width,Ae.height,0,Ae.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,0,0,Ae.width,Ae.height,pt,xt,Ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,Mt,Ae.width,Ae.height,0,pt,xt,Ae.data)}}}else{if(Ut=T.mipmaps,St&&Vt){Ut.length>0&&Zt++;let Tt=Ft(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Zt,Mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Pt){St?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,N[Tt].width,N[Tt].height,pt,xt,N[Tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,N[Tt].width,N[Tt].height,0,pt,xt,N[Tt].data);for(let $t=0;$t<Ut.length;$t++){let mi=Ut[$t].image[Tt].image;St?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,0,0,mi.width,mi.height,pt,xt,mi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,Mt,mi.width,mi.height,0,pt,xt,mi.data)}}else{St?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,pt,xt,N[Tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,pt,xt,N[Tt]);for(let $t=0;$t<Ut.length;$t++){let Ae=Ut[$t];St?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,0,0,pt,xt,Ae.image[Tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,Mt,pt,xt,Ae.image[Tt])}}}A(T)&&T.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),dt.__version=tt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ot(C,T,q,et,tt,dt){let lt=r.convert(q.format,q.colorSpace),it=r.convert(q.type),rt=M(q.internalFormat,lt,it,q.normalized,q.colorSpace),_t=i.get(T),Pt=i.get(q);if(Pt.__renderTarget=T,!_t.__hasExternalTextures){let N=Math.max(1,T.width>>dt),nt=Math.max(1,T.height>>dt);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,dt,rt,N,nt,T.depth,0,lt,it,null):e.texImage2D(tt,dt,rt,N,nt,0,lt,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ft(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,tt,Pt.__webglTexture,0,kt(T)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,tt,Pt.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(C,T,q){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let et=T.depthTexture,tt=et&&et.isDepthTexture?et.type:null,dt=y(T.stencilBuffer,tt),lt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,kt(T),dt,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,kt(T),dt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,dt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,C)}else{let et=T.textures;for(let tt=0;tt<et.length;tt++){let dt=et[tt],lt=r.convert(dt.format,dt.colorSpace),it=r.convert(dt.type),rt=M(dt.internalFormat,lt,it,dt.normalized,dt.colorSpace);ft(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,kt(T),rt,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,kt(T),rt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,rt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ce(C,T,q){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(T.depthTexture);tt.__renderTarget=T;let dt=et?T.depthTexture.image[0]:T.depthTexture.image;(!tt.__webglTexture||dt.width!==T.width||dt.height!==T.height)&&(dt.width=T.width,dt.height=T.height,T.depthTexture.needsUpdate=!0),et?Z(T.depthTexture,0):st(T.depthTexture,0);let lt=tt.__webglTexture,it=kt(T),rt=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,_t=T.depthTexture.format===Fi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ii)ft(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,rt,lt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,_t,rt,lt,0);else if(T.depthTexture.format===Fi)ft(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,rt,lt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,_t,rt,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(C){let T=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",tt)};et.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=et}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let et=0;et<6;et++)ce(T.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?ce(T.__webglFramebuffer[0],C,0):ce(T.__webglFramebuffer,C,0);else if(q){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=s.createRenderbuffer(),oe(T.__webglDepthbuffer[et],C,!1);else{let tt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),oe(T.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function je(C,T,q){let et=i.get(C);T!==void 0&&Ot(et.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Te(C)}function Et(C){let T=C.texture,q=i.get(C),et=i.get(T);C.addEventListener("dispose",R),z(C);let tt=C.textures,dt=C.isWebGLCubeRenderTarget===!0,lt=tt.length>1;if(lt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=T.version,a.memory.textures++),dt){q.__webglFramebuffer=[];for(let it=0;it<6;it++)if(T.mipmaps.length>0){q.__webglFramebuffer[it]=[];for(let rt=0;rt<T.mipmaps.length;rt++)q.__webglFramebuffer[it][rt]=s.createFramebuffer()}else q.__webglFramebuffer[it]=s.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let it=0;it<T.mipmaps.length;it++)q.__webglFramebuffer[it]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(lt)for(let it=0,rt=tt.length;it<rt;it++){let _t=i.get(tt[it]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&ft(C)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let it=0;it<tt.length;it++){let rt=tt[it];q.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[it]);let _t=r.convert(rt.format,rt.colorSpace),Pt=r.convert(rt.type),N=M(rt.internalFormat,_t,Pt,rt.normalized,rt.colorSpace,C.isXRRenderTarget===!0),nt=kt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,N,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,q.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),oe(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),Q(s.TEXTURE_CUBE_MAP,T);for(let it=0;it<6;it++)if(T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)Ot(q.__webglFramebuffer[it][rt],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,rt);else Ot(q.__webglFramebuffer[it],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);A(T)?w(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let it=0,rt=tt.length;it<rt;it++){let _t=tt[it],Pt=i.get(_t),N=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,Pt.__webglTexture),Q(N,_t),Ot(q.__webglFramebuffer,C,_t,s.COLOR_ATTACHMENT0+it,N,0),A(_t)&&w(N)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,et.__webglTexture),Q(it,T),T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)Ot(q.__webglFramebuffer[rt],C,T,s.COLOR_ATTACHMENT0,it,rt);else Ot(q.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,it,0);A(T)?w(it):T.mipmaps.length>0&&s.texParameteri(it,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Te(C)}function O(C){let T=C.textures;for(let q=0,et=T.length;q<et;q++){let tt=T[q];if(A(tt)&&tt.mipmapsAutoUpdate===!0){let dt=v(C),lt=i.get(tt).__webglTexture;e.bindTexture(dt,lt),w(dt),e.unbindTexture()}}}let jt=[];function Wt(C){if(C.samples>0){if(ft(C)===!1){let T=C.textures,q=C.width,et=C.height,tt=s.COLOR_BUFFER_BIT,dt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=i.get(C),it=T.length>1;if(it)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,lt.__webglColorRenderbuffer[_t]);let Pt=i.get(T[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pt,0)}s.blitFramebuffer(0,0,q,et,0,0,q,et,tt,s.NEAREST),l===!0&&(jt.length=0,jt.push(s.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&jt.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,lt.__webglColorRenderbuffer[_t]);let Pt=i.get(T[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,Pt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function kt(C){return Math.min(n.maxSamples,C.samples)}function ft(C){let T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ee(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Rt(C,T){let q=C.colorSpace,et=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==vs&&q!==Ji&&(ne.getTransfer(q)===fe?(et!==Re||tt!==Ze)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",q)),T}function Ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ot,this.resetTextureUnits=D,this.getTextureUnits=V,this.setTextureUnits=K,this.setTexture2D=st,this.setTexture2DArray=at,this.setTexture3D=ut,this.setTextureCube=Z,this.rebindTextures=je,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=ft,this.dispose=U}function Ig(s,t){function e(i,n=Ji){let r,a=ne.getTransfer(n);if(i===Ze)return s.UNSIGNED_BYTE;if(i===ua)return s.UNSIGNED_SHORT_4_4_4_4;if(i===da)return s.UNSIGNED_SHORT_5_5_5_1;if(i===xl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===yl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===ml)return s.BYTE;if(i===gl)return s.SHORT;if(i===ls)return s.UNSIGNED_SHORT;if(i===ha)return s.INT;if(i===bi)return s.UNSIGNED_INT;if(i===Xe)return s.FLOAT;if(i===$e)return s.HALF_FLOAT;if(i===_l)return s.ALPHA;if(i===vl)return s.RGB;if(i===Re)return s.RGBA;if(i===Ii)return s.DEPTH_COMPONENT;if(i===Fi)return s.DEPTH_STENCIL;if(i===wl)return s.RED;if(i===fa)return s.RED_INTEGER;if(i===pi)return s.RG;if(i===pa)return s.RG_INTEGER;if(i===ma)return s.RGBA_INTEGER;if(i===Os||i===Bs||i===Gs||i===Vs)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Os)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Os)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ga||i===xa||i===ya||i===_a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===va||i===wa||i===Ma||i===ba||i===Sa||i===Hs||i===Ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===va||i===wa)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ma)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ba)return r.COMPRESSED_R11_EAC;if(i===Sa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Hs)return r.COMPRESSED_RG11_EAC;if(i===Ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Aa||i===Ea||i===za||i===ka||i===Ra||i===Ca||i===Pa||i===Ia||i===La||i===Da||i===Na||i===Ua||i===Fa||i===Oa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Aa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ea)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===za)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ka)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ra)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ca)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ia)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===La)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Da)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Na)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ua)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ba||i===Ga||i===Va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ba)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ha||i===Wa||i===Ws||i===Xa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ha)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ws)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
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

}`,ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Cs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fi({vertexShader:Lg,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends Li{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,d=null,x=typeof XRWebGLBinding<"u",g=new ql,p={},_=e.getContextAttributes(),A=null,w=null,v=[],M=[],y=new Gt,b=null,z=null,S=new Ye;S.viewport=new ue;let k=new Ye;k.viewport=new ue;let R=[S,k],I=new ra,B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let st=v[W];return st===void 0&&(st=new es,v[W]=st),st.getTargetRaySpace()},this.getControllerGrip=function(W){let st=v[W];return st===void 0&&(st=new es,v[W]=st),st.getGripSpace()},this.getHand=function(W){let st=v[W];return st===void 0&&(st=new es,v[W]=st),st.getHandSpace()};function H(W){let st=M.indexOf(W.inputSource);if(st===-1)return;let at=v[st];at!==void 0&&(at.update(W.inputSource,W.frame,c||a),at.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",F),n.removeEventListener("inputsourceschange",P);for(let W=0;W<v.length;W++){let st=M[W];st!==null&&(M[W]=null,v[W].disconnect(st))}B=null,U=null,g.reset();for(let W in p)delete p[W];if(t.setRenderTarget(A),m=null,u=null,f=null,n=null,w=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),z!==null){let W=z.camera;W.fov=z.fov,W.zoom=z.zoom,W.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return d},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(A=t.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",F),n.addEventListener("inputsourceschange",P),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,ut=null,Z=null;_.depth&&(Z=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=_.stencil?Fi:Ii,ut=_.stencil?Rn:bi);let ct={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ct),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Ie(u.textureWidth,u.textureHeight,{format:Re,type:Ze,depthTexture:new Yi(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let at={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(n,e,at),n.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Ie(m.framebufferWidth,m.framebufferHeight,{format:Re,type:Ze,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ot.setContext(n),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(W){for(let st=0;st<W.removed.length;st++){let at=W.removed[st],ut=M.indexOf(at);ut>=0&&(M[ut]=null,v[ut].disconnect(at))}for(let st=0;st<W.added.length;st++){let at=W.added[st],ut=M.indexOf(at);if(ut===-1){for(let ct=0;ct<v.length;ct++)if(ct>=M.length){M.push(at),ut=ct;break}else if(M[ct]===null){M[ct]=at,ut=ct;break}if(ut===-1)break}let Z=v[ut];Z&&Z.connect(at)}}function L(W,st){st===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(st.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;let st=W.near,at=W.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(at=g.depthFar)),I.near=k.near=S.near=st,I.far=k.far=S.far=at,(B!==I.near||U!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,U=I.far),I.layers.mask=W.layers.mask|6,S.layers.mask=I.layers.mask&-5,k.layers.mask=I.layers.mask&-3;let ut=W.parent,Z=I.cameras;L(I,ut);for(let ct=0;ct<Z.length;ct++)L(Z[ct],ut);I.projectionMatrix.copy(S.projectionMatrix),I.projectionMatrixInverse.copy(S.projectionMatrixInverse),z===null&&W.isPerspectiveCamera&&(z={camera:W,fov:W.fov,zoom:W.zoom}),D(W,I,ut)};function D(W,st,at){at===null?W.matrix.copy(st.matrixWorld):(W.matrix.copy(at.matrixWorld),W.matrix.invert(),W.matrix.multiply(st.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(st.projectionMatrix),W.projectionMatrixInverse.copy(st.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Br*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(W){return p[W]};let V=null;function K(W,st){if(h=st.getViewerPose(c||a),d=st,h!==null){let at=h.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let ut=!1;at.length!==I.cameras.length&&(I.cameras.length=0,ut=!0);for(let j=0;j<at.length;j++){let Q=at[j],ht=null;if(m!==null)ht=m.getViewport(Q);else{let Ct=f.getViewSubImage(u,Q);ht=Ct.viewport,j===0&&(t.setRenderTargetTextures(w,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(w))}let gt=R[j];gt===void 0&&(gt=new Ye,gt.layers.enable(j),gt.viewport=new ue,R[j]=gt),gt.matrix.fromArray(Q.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Q.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(ht.x,ht.y,ht.width,ht.height),j===0&&(I.matrix.copy(gt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ut===!0&&I.cameras.push(gt)}let Z=n.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let j=f.getDepthInformation(at[0]);j&&j.isValid&&j.texture&&g.init(j,n.renderState)}if(Z&&Z.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let j=0;j<at.length;j++){let Q=at[j].camera;if(Q){let ht=p[Q];ht||(ht=new Cs,p[Q]=ht);let gt=f.getCameraImage(Q);ht.sourceTexture=gt}}}}for(let at=0;at<v.length;at++){let ut=M[at],Z=v[at];ut!==null&&Z!==void 0&&Z.update(ut,st,c||a)}V&&V(W,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),d=null}let ot=new Zh;ot.setAnimationLoop(K),this.setAnimationLoop=function(W){V=W},this.dispose=function(){}}},Ng=new ve,au=new Yt;au.set(-1,0,0,0,1,0,0,0,1);function Ug(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,zl(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,_,A,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&m(g,p,w)):p.isMeshMatcapMaterial?(r(g,p),d(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,A):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Oe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Oe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),A=_.envMap,w=_.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(au),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=A*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Fg(s,t,e,i){let n={},r={};function a(_,A){let w=A.program;i.uniformBlockBinding(_,w,n[_.id])}function o(_,A){let w=n[_.id];w===void 0&&(d(_),w=l(_),n[_.id]=w,_.addEventListener("dispose",g));let v=A.program;i.updateUBOMapping(_,v);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let A=s.createBuffer(),w=_.__size,v=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,w,v),s.bindBuffer(s.UNIFORM_BUFFER,null),A}function c(_){let A=n[_.id],w=_.uniforms,v=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let M=0,y=w.length;M<y;M++){let b=w[M];if(Array.isArray(b))for(let z=0,S=b.length;z<S;z++)h(b[z],M,z,v);else h(b,M,0,v)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,A,w,v){if(u(_,A,w,v)===!0){let M=_.__offset,y=_.value;if(Array.isArray(y)){let b=0;for(let z=0;z<y.length;z++){let S=y[z],k=x(S,!0);f(S,_.__data,b),b+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,_.__data)}}function f(_,A,w){typeof _=="number"||typeof _=="boolean"?A[w]=_:_.isMatrix3?(A[w]=_.elements[0],A[w+1]=_.elements[1],A[w+2]=_.elements[2],A[w+3]=0,A[w+4]=_.elements[3],A[w+5]=_.elements[4],A[w+6]=_.elements[5],A[w+7]=0,A[w+8]=_.elements[6],A[w+9]=_.elements[7],A[w+10]=_.elements[8],A[w+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-w),w):_.toArray(A,w)}function u(_,A,w,v){let M=_.value,y=A+"_"+w;if(Array.isArray(M)){v[y]===void 0&&(v[y]=[]);let b=v[y],z=!1;for(let S=0;S<M.length;S++)m(M[S],b,S)===!0&&(z=!0);return z}return m(M,v,y)}function m(_,A,w){if(A[w]===void 0)return typeof _=="number"||typeof _=="boolean"?A[w]=_:ArrayBuffer.isView(_)?A[w]=_.slice():A[w]=_.clone(),!0;{let v=A[w];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return A[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(v.equals(_)===!1)return v.copy(_),!0}}return!1}function d(_){let A=_.uniforms,w=0,v=16;for(let y=0,b=A.length;y<b;y++){let z=Array.isArray(A[y])?A[y]:[A[y]];for(let S=0,k=z.length;S<k;S++){let R=z[S],I=Array.isArray(R.value)?R.value:[R.value],B=Array.isArray(A[y])||Array.isArray(R.value),U=w;for(let F=0,P=I.length;F<P;F++){let L=I[F],D=x(L,B),V=w%v,K=V%D.boundary,ot=V+K;w+=K,ot!==0&&v-ot<D.storage&&(w+=v-ot),F===0&&(U=w),w+=D.storage}let H=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new H((w-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let M=w%v;return M>0&&(w+=v-M),_.__size=w,_.__cache={},this}function x(_,A){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(_){let A=_.target;A.removeEventListener("dispose",g),s.deleteBuffer(n[A.id]),delete n[A.id],delete r[A.id]}function p(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:p}}var Og=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function Bg(){return Oi===null&&(Oi=new Qe(Og,16,16,pi,$e),Oi.name="DFG_LUT",Oi.minFilter=ze,Oi.magFilter=ze,Oi.wrapS=Ci,Oi.wrapT=Ci,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Qa=class{constructor(t={}){let{canvas:e=wh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Ze}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let x=m,g=new Set([ma,pa,fa]),p=new Set([Ze,bi,ls,Rn,ua,da]),_=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,M=null,y=[],b=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,k=!1,R=null,I=null,B=null,U=null;this._outputColorSpace=si;let H=0,F=0,P=null,L=-1,D=null,V=new ue,K=new ue,ot=null,W=new Qt(0),st=0,at=e.width,ut=e.height,Z=1,ct=null,Dt=null,j=new ue(0,0,at,ut),Q=new ue(0,0,at,ut),ht=!1,gt=new Ki,Ct=new Xr,yt=!1,Kt=!1,Ot=new ve,oe=new X,ce=new ue,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Et(){return P===null?Z:1}let O=i;function jt(E,G){return e.getContext(E,G)}let Wt,kt,ft,ee,Rt,Ft,C,T,q,et,tt,dt,lt,it,rt,_t,Pt,N,nt,pt,xt,Mt,St;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),O===null){let G="webgl2";if(O=jt(G,E),O===null)throw jt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(E){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Ht("WebGLRenderer: "+E.message),E}function Vt(){Wt=new $m(O),Wt.init(),xt=new Ig(O,Wt),kt=new Bm(O,Wt,t,xt),ft=new Cg(O,Wt),kt.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),I=O.createFramebuffer(),B=O.createFramebuffer(),U=O.createFramebuffer(),ee=new t0(O),Rt=new xg,Ft=new Pg(O,Wt,ft,Rt,kt,xt,ee),C=new Zm(S),T=new Jd(O),Mt=new Fm(O,T),q=new Jm(O,T,ee,Mt),et=new i0(O,q,T,Mt,ee),N=new e0(O,kt,Ft),rt=new Gm(Rt),tt=new gg(S,C,Wt,kt,Mt,rt),dt=new Ug(S,Rt),lt=new _g,it=new Tg(Wt),Pt=new Um(S,C,ft,et,d,l),_t=new Rg(S,et,kt),St=new Fg(O,ee,kt,ft),nt=new Om(O,Wt,ee),pt=new Qm(O,Wt,ee),ee.programs=tt.programs,S.capabilities=kt,S.extensions=Wt,S.properties=Rt,S.renderLists=lt,S.shadowMap=_t,S.state=ft,S.info=ee}x!==Ze&&(z=new s0(x,e.width,e.height,o,n,r));let mt=new jl(S,O);this.xr=mt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Wt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Wt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(E){E===void 0||E===Z||(Z=E,this.setSize(at,ut,!1))},this.getSize=function(E){return E.set(at,ut)},this.setSize=function(E,G,J=!0){if(mt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=E,ut=G,e.width=Math.floor(E*Z),e.height=Math.floor(G*Z),J===!0&&(e.style.width=E+"px",e.style.height=G+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(at*Z,ut*Z).floor()},this.setDrawingBufferSize=function(E,G,J){at=E,ut=G,Z=J,e.width=Math.floor(E*J),e.height=Math.floor(G*J),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(x===Ze){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(V)},this.getViewport=function(E){return E.copy(j)},this.setViewport=function(E,G,J,Y){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,G,J,Y),ft.viewport(V.copy(j).multiplyScalar(Et()).round())},this.getScissor=function(E){return E.copy(Q)},this.setScissor=function(E,G,J,Y){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,G,J,Y),ft.scissor(K.copy(Q).multiplyScalar(Et()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(E){ft.setScissorTest(ht=E)},this.setOpaqueSort=function(E){ct=E},this.setTransparentSort=function(E){Dt=E},this.getClearColor=function(E){return E.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,J=!0){let Y=0;if(E){let $=!1;if(P!==null){let vt=P.texture.format;$=g.has(vt)}if($){let vt=P.texture.type,It=p.has(vt),wt=Pt.getClearColor(),zt=Pt.getClearAlpha(),Bt=wt.r,Xt=wt.g,ie=wt.b;It?(_[0]=Bt,_[1]=Xt,_[2]=ie,_[3]=zt,O.clearBufferuiv(O.COLOR,0,_)):(A[0]=Bt,A[1]=Xt,A[2]=ie,A[3]=zt,O.clearBufferiv(O.COLOR,0,A))}else Y|=O.COLOR_BUFFER_BIT}G&&(Y|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),R=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),z!==null&&z.dispose(),Pt.dispose(),lt.dispose(),it.dispose(),Ft.dispose(),Rt.dispose(),C.dispose(),et.dispose(),q.dispose(),Mt.dispose(),St.dispose(),tt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",dc),mt.removeEventListener("sessionend",fc),xn.stop()};function Zt(E){E.preventDefault(),Al("WebGLRenderer: Context Lost."),k=!0}function Ut(){Al("WebGLRenderer: Context Restored."),k=!1;let E=ee.autoReset,G=_t.enabled,J=_t.autoUpdate,Y=_t.needsUpdate,$=_t.type;Vt(),ee.autoReset=E,_t.enabled=G,_t.autoUpdate=J,_t.needsUpdate=Y,_t.type=$}function Tt(E){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $t(E){let G=E.target;G.removeEventListener("dispose",$t),Ae(G)}function Ae(E){mi(E),Rt.remove(E)}function mi(E){let G=Rt.get(E).programs;G!==void 0&&(G.forEach(function(J){tt.releaseProgram(J)}),(E.isShaderMaterial||E.isNodeMaterial)&&tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,J,Y,$,vt){G===null&&(G=Te);let It=$.isMesh&&$.matrixWorld.determinantAffine()<0,wt=nd(E,G,J,Y,$);ft.setMaterial(Y,It);let zt=J.index,Bt=1;if(Y.wireframe===!0){if(zt=q.getWireframeAttribute(J),zt===void 0)return;Bt=2}let Xt=J.drawRange,ie=J.attributes.position,Nt=Xt.start*Bt,te=(Xt.start+Xt.count)*Bt;vt!==null&&(Nt=Math.max(Nt,vt.start*Bt),te=Math.min(te,(vt.start+vt.count)*Bt)),zt!==null?(Nt=Math.max(Nt,0),te=Math.min(te,zt.count)):ie!=null&&(Nt=Math.max(Nt,0),te=Math.min(te,ie.count));let Me=te-Nt;if(Me<0||Me===1/0)return;Mt.setup($,Y,wt,J,zt);let xe,me=nt;if(zt!==null&&(xe=T.get(zt),me=pt,me.setIndex(xe)),$.isMesh)Y.wireframe===!0?(ft.setLineWidth(Y.wireframeLinewidth*Et()),me.setMode(O.LINES)):me.setMode(O.TRIANGLES);else if($.isLine){let Ge=Y.linewidth;Ge===void 0&&(Ge=1),ft.setLineWidth(Ge*Et()),$.isLineSegments?me.setMode(O.LINES):$.isLineLoop?me.setMode(O.LINE_LOOP):me.setMode(O.LINE_STRIP)}else $.isPoints?me.setMode(O.POINTS):$.isSprite&&me.setMode(O.TRIANGLES);if($.isBatchedMesh)if(Wt.get("WEBGL_multi_draw"))me.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ge=$._multiDrawStarts,Lt=$._multiDrawCounts,Ke=$._multiDrawCount,he=zt?T.get(zt).bytesPerElement:1,yn=Rt.get(Y).currentProgram.getUniforms();for(let Ve=0;Ve<Ke;Ve++)yn.setValue(O,"_gl_DrawID",Ve),me.render(Ge[Ve]/he,Lt[Ve])}else if($.isInstancedMesh)me.renderInstances(Nt,Me,$.count);else if(J.isInstancedBufferGeometry){let Ge=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Lt=Math.min(J.instanceCount,Ge);me.renderInstances(Nt,Me,Lt)}else me.render(Nt,Me)};function uc(E,G,J,Y){R!==null&&E.isNodeMaterial&&R.setObject(Y,E),yt===!0&&rt.setState(E,J,!1),E.transparent===!0&&E.side===ke&&E.forceSinglePass===!1?(E.side=Oe,E.needsUpdate=!0,ps(E,G,Y),E.side=Fe,E.needsUpdate=!0,ps(E,G,Y),E.side=ke):ps(E,G,Y)}this.compile=function(E,G,J=null){J===null&&(J=E),R!==null&&R.renderStart(E,G,J),M=it.get(J),M.init(G),b.push(M),J.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),E!==J&&E.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),Kt=this.localClippingEnabled,yt=rt.init(this.clippingPlanes,Kt),yt===!0&&rt.setGlobalState(this.clippingPlanes,G),R!==null&&_t.render(M.state.shadowsArray,J,G);let Y=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let vt=$.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){let wt=vt[It];uc(wt,J,G,$),Y.add(wt)}else uc(vt,J,G,$),Y.add(vt)}),M=b.pop(),R!==null&&R.renderEnd(),Y},this.compileAsync=function(E,G,J=null){let Y=this.compile(E,G,J);return new Promise($=>{function vt(){if(Y.forEach(function(It){let zt=Rt.get(It).currentProgram;(zt===void 0||zt.isReady())&&Y.delete(It)}),Y.size===0){$(E);return}setTimeout(vt,10)}Wt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let So=null;function ed(E){So&&So(E)}function dc(){xn.stop()}function fc(){xn.start()}let xn=new Zh;xn.setAnimationLoop(ed),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(E){So=E,mt.setAnimationLoop(E),E===null?xn.stop():xn.start()},mt.addEventListener("sessionstart",dc),mt.addEventListener("sessionend",fc),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;R!==null&&R.renderStart(E,G);let J=mt.enabled===!0&&mt.isPresenting===!0,Y=z!==null&&(P===null||J)&&z.begin(S,P);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(G),G=mt.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,G,P),M=it.get(E,b.length),M.init(G),M.state.textureUnits=Ft.getTextureUnits(),b.push(M),Ot.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Ct.setFromArrayCamera(G):gt.setFromProjectionMatrix(Ot,ui,G.reversedDepth),Kt=this.localClippingEnabled,yt=rt.init(this.clippingPlanes,Kt),v=lt.get(E,y.length),v.init(),y.push(v),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let It=S.xr.getDepthSensingMesh();It!==null&&To(It,G,-1/0,S.sortObjects)}To(E,G,0,S.sortObjects),v.finish(),R!==null&&R.updateLights(M.state.lightsArray),S.sortObjects===!0&&v.sort(ct,Dt),je=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,je&&Pt.addToRenderList(v,E),this.info.autoReset===!0&&this.info.reset(),yt===!0&&rt.beginShadows();let $=M.state.shadowsArray;if(_t.render($,E,G),yt===!0&&rt.endShadows(),(Y&&z.hasRenderPass())===!1){let It=v.opaque,wt=v.transmissive;if(M.setupLights(),G.isArrayCamera){let zt=G.cameras;if(wt.length>0)for(let Bt=0,Xt=zt.length;Bt<Xt;Bt++){let ie=zt[Bt];mc(It,wt,E,ie)}je&&Pt.render(E);for(let Bt=0,Xt=zt.length;Bt<Xt;Bt++){let ie=zt[Bt];pc(v,E,ie,ie.viewport)}}else wt.length>0&&mc(It,wt,E,G),je&&Pt.render(E),pc(v,E,G)}P!==null&&F===0&&(Ft.updateMultisampleRenderTarget(P),Ft.updateRenderTargetMipmap(P)),Y&&z.end(S),E.isScene===!0&&E.onAfterRender(S,E,G),Mt.resetDefaultState(),L=-1,D=null,b.pop(),b.length>0?(M=b[b.length-1],Ft.setTextureUnits(M.state.textureUnits),yt===!0&&rt.setGlobalState(S.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?v=y[y.length-1]:v=null,R!==null&&R.renderEnd()};function To(E,G,J,Y){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let It=G.isArrayCamera?Ct:gt;if(!E.frustumCulled||E.intersectsFrustum(It)){Y&&ce.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ot);let wt=et.update(E),zt=E.material;zt.visible&&v.push(E,wt,zt,J,ce.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let It=G.isArrayCamera?Ct:gt;if(!E.frustumCulled||E.intersectsFrustum(It)){let wt=et.update(E),zt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ce.copy(E.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ce.copy(wt.boundingSphere.center)),ce.applyMatrix4(E.matrixWorld).applyMatrix4(Ot)),Array.isArray(zt)){let Bt=wt.groups;for(let Xt=0,ie=Bt.length;Xt<ie;Xt++){let Nt=Bt[Xt],te=zt[Nt.materialIndex];te&&te.visible&&v.push(E,wt,te,J,ce.z,Nt,G)}}else zt.visible&&v.push(E,wt,zt,J,ce.z,null,G)}}}let vt=E.children;for(let It=0,wt=vt.length;It<wt;It++)To(vt[It],G,J,Y)}function pc(E,G,J,Y){let{opaque:$,transmissive:vt,transparent:It}=E;M.setupLightsView(J),yt===!0&&rt.setGlobalState(S.clippingPlanes,J),Y&&ft.viewport(V.copy(Y)),$.length>0&&nr($,G,J),vt.length>0&&nr(vt,G,J),It.length>0&&nr(It,G,J),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function mc(E,G,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Nt=Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new Ie(1,1,{generateMipmaps:!0,type:Nt?$e:Ze,minFilter:$i,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let vt=M.state.transmissionRenderTarget[Y.id],It=Y.viewport||V;vt.setSize(It.z*S.transmissionResolutionScale,It.w*S.transmissionResolutionScale);let wt=S.getRenderTarget(),zt=S.getActiveCubeFace(),Bt=S.getActiveMipmapLevel();S.setRenderTarget(vt),S.getClearColor(W),st=S.getClearAlpha(),st<1&&S.setClearColor(16777215,.5),S.clear(),je&&Pt.render(J);let Xt=S.toneMapping;S.toneMapping=Ui;let ie=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),yt===!0&&rt.setGlobalState(S.clippingPlanes,Y),nr(E,J,Y),Ft.updateMultisampleRenderTarget(vt),Ft.updateRenderTargetMipmap(vt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let te=0,Me=G.length;te<Me;te++){let xe=G[te],{object:me,geometry:Ge,material:Lt,group:Ke}=xe;if(Lt.side===ke&&me.layers.test(Y.layers)){let he=Lt.side;Lt.side=Oe,Lt.needsUpdate=!0,gc(me,J,Y,Ge,Lt,Ke),Lt.side=he,Lt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Ft.updateMultisampleRenderTarget(vt),Ft.updateRenderTargetMipmap(vt))}S.setRenderTarget(wt,zt,Bt),S.setClearColor(W,st),ie!==void 0&&(Y.viewport=ie),S.toneMapping=Xt}function nr(E,G,J){let Y=G.isScene===!0?G.overrideMaterial:null;for(let $=0,vt=E.length;$<vt;$++){let It=E[$],{object:wt,geometry:zt,group:Bt}=It,Xt=It.material;Xt.allowOverride===!0&&Y!==null&&(Xt=Y),wt.layers.test(J.layers)&&gc(wt,G,J,zt,Xt,Bt)}}function gc(E,G,J,Y,$,vt){R!==null&&$.isNodeMaterial&&R.setObject(E,$),E.onBeforeRender(S,G,J,Y,$,vt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(S,G,J,Y,E,vt),$.transparent===!0&&$.side===ke&&$.forceSinglePass===!1?($.side=Oe,$.needsUpdate=!0,S.renderBufferDirect(J,G,Y,$,E,vt),$.side=Fe,$.needsUpdate=!0,S.renderBufferDirect(J,G,Y,$,E,vt),$.side=ke):S.renderBufferDirect(J,G,Y,$,E,vt),E.onAfterRender(S,G,J,Y,$,vt)}function xc(E){let G=0;for(let J of E)J.texture!==null&&G++;return G}function ps(E,G,J){G.isScene!==!0&&(G=Te);let Y=Rt.get(E),$=M.state.lights,vt=M.state.shadowsArray,It=$.state.version,wt=tt.getParameters(E,$.state,vt,G,J,M.state.lightProbeGridArray),zt=tt.getProgramCacheKey(wt),Bt=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let Xt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=C.get(E.envMap||Y.environment,Xt),Y.envMapRotation=Y.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",$t),Bt=new Map,Y.programs=Bt,Y.programVariants=new Map);let ie=Bt.get(zt);if(ie!==void 0){if(Y.currentProgram===ie&&Y.lightsStateVersion===It)return _c(E,wt),ie}else wt.uniforms=tt.getUniforms(E),R!==null&&E.isNodeMaterial&&R.build(E,J,wt),E.onBeforeCompile(wt,S),ie=tt.acquireProgram(wt,zt),Bt.set(zt,ie),Y.uniforms=wt.uniforms;let Nt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=rt.uniform),_c(E,wt),Y.needsLights=rd(E),Y.lightsStateVersion=It,Y.needsLights&&(Nt.ambientLightColor.value=$.state.ambient,Nt.sunLights.value=$.state.sun,Nt.sunLightShadows.value=$.state.sunShadow,Nt.directionalLights.value=$.state.directional,Nt.directionalLightShadows.value=$.state.directionalShadow,Nt.spotLights.value=$.state.spot,Nt.spotLightShadows.value=$.state.spotShadow,Nt.rectAreaLights.value=$.state.rectArea,Nt.ltc_1.value=$.state.rectAreaLTC1,Nt.ltc_2.value=$.state.rectAreaLTC2,Nt.pointLights.value=$.state.point,Nt.pointLightShadows.value=$.state.pointShadow,Nt.hemisphereLights.value=$.state.hemi,Nt.sunShadowMatrix.value=$.state.sunShadowMatrix,Nt.sunShadowCascade.value=$.state.sunShadowCascade,Nt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Nt.spotLightMatrix.value=$.state.spotLightMatrix,Nt.spotLightMap.value=$.state.spotLightMap,Nt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=xc(M.state.lightProbeGridArray),Y.currentProgram=ie,Y.uniformsList=null,ie}function id(E,G,J,Y,$){let vt=Rt.get(E),It=vt.currentProgram.id+","+Y+","+$,wt=vt.programVariants.get(It);return wt===void 0?(wt=ps(E,G,J),vt.programVariants.set(It,wt)):(vt.currentProgram=wt,vt.uniformsList=null,vt.outputColorSpace=Y,vt.toneMapping=$),wt}function yc(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=cs.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function _c(E,G){let J=Rt.get(E);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function nd(E,G,J,Y,$){G.isScene!==!0&&(G=Te),Ft.resetTextureUnits();let vt=G.fog,It=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,wt=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ne.workingColorSpace,zt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Bt=C.get(Y.envMap||It,zt),Xt=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ie=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Nt=!!J.morphAttributes.position,te=!!J.morphAttributes.normal,Me=!!J.morphAttributes.color,xe=Ui;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xe=S.toneMapping);let me=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ge=me!==void 0?me.length:0,Lt=Rt.get(Y),Ke=M.state.lights;if(yt===!0&&(Kt===!0||E!==D)){let ye=E===D&&Y.id===L;rt.setState(Y,E,ye)}let he=!1,yn=!1;Y.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Ke.state.version||$.isBatchedMesh&&Lt.batching===!1||!$.isBatchedMesh&&Lt.batching===!0||$.isBatchedMesh&&Lt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Lt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Lt.instancing===!1||!$.isInstancedMesh&&Lt.instancing===!0||$.isSkinnedMesh&&Lt.skinning===!1||!$.isSkinnedMesh&&Lt.skinning===!0||$.isInstancedMesh&&Lt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Lt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Lt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Lt.instancingMorph===!1&&$.morphTexture!==null||Lt.envMap!==Bt||Y.fog===!0&&Lt.fog!==vt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==Xt||Lt.vertexTangents!==ie||Lt.morphTargets!==Nt||Lt.morphNormals!==te||Lt.morphColors!==Me||Lt.morphTargetsCount!==Ge||Lt.numLightProbeGrids!==xc(M.state.lightProbeGridArray)?he=!0:(Lt.outputColorSpace!==wt||Lt.toneMapping!==xe)&&(yn=!0):(he=!0,Lt.__version=Y.version);let Ve=Lt.currentProgram;(he===!0||yn===!0)&&(Ve=yn===!0?id(Y,G,$,wt,xe):ps(Y,G,$),R&&Y.isNodeMaterial&&R.onUpdateProgram(Y,Ve,Lt));let sr=!1,en=!1,_n=!1,le=Ve.getUniforms(),Ue=Lt.uniforms;if(ft.useProgram(Ve.program)&&(sr=!0,en=!0,_n=!0),Y.id!==L&&(L=Y.id,en=!0),sr||D!==E){ft.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),le.setValue(O,"projectionMatrix",E.projectionMatrix),le.setValue(O,"viewMatrix",E.matrixWorldInverse);let Pe=le.map.cameraPosition;Pe!==void 0&&Pe.setValue(O,oe.setFromMatrixPosition(E.matrixWorld)),kt.logarithmicDepthBuffer&&le.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&le.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),D!==E&&(D=E,en=!0,_n=!0)}if(Lt.needsLights&&(Ke.state.sunShadowMap.length>0&&le.setValue(O,"sunShadowMap",Ke.state.sunShadowMap,Ft),Ke.state.directionalShadowMap.length>0&&le.setValue(O,"directionalShadowMap",Ke.state.directionalShadowMap,Ft),Ke.state.spotShadowMap.length>0&&le.setValue(O,"spotShadowMap",Ke.state.spotShadowMap,Ft),Ke.state.pointShadowMap.length>0&&le.setValue(O,"pointShadowMap",Ke.state.pointShadowMap,Ft)),$.isSkinnedMesh){le.setOptional(O,$,"bindMatrix"),le.setOptional(O,$,"bindMatrixInverse");let ye=$.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),le.setValue(O,"boneTexture",ye.boneTexture,Ft))}$.isBatchedMesh&&(le.setOptional(O,$,"batchingTexture"),le.setValue(O,"batchingTexture",$._matricesTexture,Ft),le.setOptional(O,$,"batchingIdTexture"),le.setValue(O,"batchingIdTexture",$._indirectTexture,Ft),le.setOptional(O,$,"batchingColorTexture"),$._colorsTexture!==null&&le.setValue(O,"batchingColorTexture",$._colorsTexture,Ft));let gi=J.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&N.update($,J,Ve),(en||Lt.receiveShadow!==$.receiveShadow)&&(Lt.receiveShadow=$.receiveShadow,le.setValue(O,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(Ue.envMapIntensity.value=G.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=Bg()),en){if(le.setValue(O,"toneMappingExposure",S.toneMappingExposure),Lt.needsLights&&sd(Ue,_n),vt&&Y.fog===!0&&dt.refreshFogUniforms(Ue,vt),dt.refreshMaterialUniforms(Ue,Y,Z,ut,M.state.transmissionRenderTarget[E.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let ye=w,Pe=0;for(let zi of M.state.lightProbeGridArray)zi.texture!==null&&(ye.textures[Pe]=zi.texture,ye.min[Pe]=zi.boundingBox.min,ye.max[Pe]=zi.boundingBox.max,ye.resolution[Pe]=zi.resolution,ye.intensity[Pe]=zi.intensity,Pe++);for(let zi in ye)ye[zi].length=Pe;Ue.probesSH.value=ye.textures,Ue.probesMin.value=ye.min,Ue.probesMax.value=ye.max,Ue.probesResolution.value=ye.resolution,Ue.probesIntensity.value=ye.intensity}cs.upload(O,yc(Lt),Ue,Ft)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(cs.upload(O,yc(Lt),Ue,Ft),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&le.setValue(O,"center",$.center),le.setValue(O,"modelViewMatrix",$.modelViewMatrix),le.setValue(O,"normalMatrix",$.normalMatrix),le.setValue(O,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let ye=Y.uniformsGroups;for(let Pe=0,zi=ye.length;Pe<zi;Pe++){let wc=ye[Pe];St.update(wc,Ve),St.bind(wc,Ve)}}return Ve}function sd(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function rd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,G,J){let Y=Rt.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Rt.get(E.texture).__webglTexture=G,Rt.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let J=Rt.get(E);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,J=0){P=E,H=G,F=J;let Y=null,$=!1,vt=!1;if(E){let wt=Rt.get(E);if(wt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(O.FRAMEBUFFER,wt.__webglFramebuffer),V.copy(E.viewport),K.copy(E.scissor),ot=E.scissorTest,ft.viewport(V),ft.scissor(K),ft.setScissorTest(ot),L=-1;return}else if(wt.__webglFramebuffer===void 0)Ft.setupRenderTarget(E);else if(wt.__hasExternalTextures)Ft.rebindTextures(E,Rt.get(E.texture).__webglTexture,Rt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xt=E.depthTexture;if(wt.__boundDepthTexture!==Xt){if(Xt!==null&&Rt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(E)}}let zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(vt=!0);let Bt=Rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[G])?Y=Bt[G][J]:Y=Bt[G],$=!0):E.samples>0&&Ft.useMultisampledRTT(E)===!1?Y=Rt.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?Y=Bt[J]:Y=Bt,V.copy(E.viewport),K.copy(E.scissor),ot=E.scissorTest}else V.copy(j).multiplyScalar(Z).round(),K.copy(Q).multiplyScalar(Z).round(),ot=ht;if(J!==0&&(Y=I),ft.bindFramebuffer(O.FRAMEBUFFER,Y)&&ft.drawBuffers(E,Y),ft.viewport(V),ft.scissor(K),ft.setScissorTest(ot),$){let wt=Rt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,wt.__webglTexture,J)}else if(vt){let wt=G;for(let zt=0;zt<E.textures.length;zt++){let Bt=Rt.get(E.textures[zt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+zt,Bt.__webglTexture,J,wt)}}else if(E!==null&&J!==0){let wt=Rt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wt.__webglTexture,J)}L=-1};function vc(E){let G=Rt.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=kt.textureFormatReadable(E.format),G.__typeReadable=kt.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,J,Y,$,vt,It,wt=0){if(!(E&&E.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(zt=zt[It]),Array.isArray(zt)&&(zt=zt[0]),zt){let Bt=ft.getBoundFramebuffer(O.READ_FRAMEBUFFER);ft.bindFramebuffer(O.READ_FRAMEBUFFER,zt);try{let Xt=E.textures[wt],ie=Xt.format,Nt=Xt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+wt);let te=vc(Xt);if(te.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-Y&&J>=0&&J<=E.height-$&&O.readPixels(G,J,Y,$,xt.convert(ie),xt.convert(Nt),vt)}finally{ft.bindFramebuffer(O.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,G,J,Y,$,vt,It,wt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(zt=zt[It]),Array.isArray(zt)&&(zt=zt[0]),zt)if(G>=0&&G<=E.width-Y&&J>=0&&J<=E.height-$){let Bt=ft.getBoundFramebuffer(O.READ_FRAMEBUFFER);ft.bindFramebuffer(O.READ_FRAMEBUFFER,zt);let Xt=E.textures[wt],ie=Xt.format,Nt=Xt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+wt);let te=vc(Xt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Me),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),O.readPixels(G,J,Y,$,xt.convert(ie),xt.convert(Nt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(O.READ_FRAMEBUFFER,Bt);let xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await bh(O,xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Me),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Me),O.deleteSync(xe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,J=0){let Y=Math.pow(2,-J),$=Math.floor(E.image.width*Y),vt=Math.floor(E.image.height*Y),It=G!==null?G.x:0,wt=G!==null?G.y:0;Ft.setTexture2D(E,0),ft.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,It,wt,$,vt),ft.unbindTexture()},this.copyTextureToTexture=function(E,G,J=null,Y=null,$=0,vt=0){let It,wt,zt,Bt,Xt,ie,Nt,te,Me,xe=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(J!==null)It=J.max.x-J.min.x,wt=J.max.y-J.min.y,zt=J.isBox3?J.max.z-J.min.z:1,Bt=J.min.x,Xt=J.min.y,ie=J.isBox3?J.min.z:0;else{let le=Math.pow(2,-$);It=Math.floor(E.width*le),wt=Math.floor(E.height*le),E.isDataArrayTexture?zt=xe.depth:E.isData3DTexture?zt=Math.floor(xe.depth*le):zt=1,Bt=0,Xt=0,ie=0}Y!==null?(Nt=Y.x,te=Y.y,Me=Y.z):(Nt=0,te=0,Me=0);let me=xt.convert(G.format),Ge=xt.convert(G.type),Lt;G.isData3DTexture?(Ft.setTexture3D(G,0),Lt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ft.setTexture2DArray(G,0),Lt=O.TEXTURE_2D_ARRAY):(Ft.setTexture2D(G,0),Lt=O.TEXTURE_2D),ft.activeTexture(O.TEXTURE0),ft.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),ft.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ft.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let Ke=ft.getParameter(O.UNPACK_ROW_LENGTH),he=ft.getParameter(O.UNPACK_IMAGE_HEIGHT),yn=ft.getParameter(O.UNPACK_SKIP_PIXELS),Ve=ft.getParameter(O.UNPACK_SKIP_ROWS),sr=ft.getParameter(O.UNPACK_SKIP_IMAGES);ft.pixelStorei(O.UNPACK_ROW_LENGTH,xe.width),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xe.height),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,Bt),ft.pixelStorei(O.UNPACK_SKIP_ROWS,Xt),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,ie);let en=E.isDataArrayTexture||E.isData3DTexture,_n=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let le=Rt.get(E),Ue=Rt.get(G),gi=Rt.get(le.__renderTarget),ye=Rt.get(Ue.__renderTarget);ft.bindFramebuffer(O.READ_FRAMEBUFFER,gi.__webglFramebuffer),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Pe=0;Pe<zt;Pe++)en&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.get(E).__webglTexture,$,ie+Pe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.get(G).__webglTexture,vt,Me+Pe)),O.blitFramebuffer(Bt,Xt,Bt+It,Xt+wt,Nt,te,Nt+It,te+wt,O.DEPTH_BUFFER_BIT,O.NEAREST);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||Rt.has(E)){let le=Rt.get(E),Ue=Rt.get(G);ft.bindFramebuffer(O.READ_FRAMEBUFFER,B),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let gi=0;gi<zt;gi++)en?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,le.__webglTexture,$,ie+gi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,le.__webglTexture,$),_n?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.__webglTexture,vt,Me+gi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ue.__webglTexture,vt),$!==0?O.blitFramebuffer(Bt,Xt,Bt+It,Xt+wt,Nt,te,Nt+It,te+wt,O.COLOR_BUFFER_BIT,O.NEAREST):_n?O.copyTexSubImage3D(Lt,vt,Nt,te,Me+gi,Bt,Xt,It,wt):O.copyTexSubImage2D(Lt,vt,Nt,te,Bt,Xt,It,wt);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _n?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Lt,vt,Nt,te,Me,It,wt,zt,me,Ge,xe.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Lt,vt,Nt,te,Me,xe.width,xe.height,zt,me,xe.data):O.texSubImage3D(Lt,vt,Nt,te,Me,It,wt,zt,me,Ge,xe):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,vt,Nt,te,It,wt,me,Ge,xe.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,vt,Nt,te,xe.width,xe.height,me,xe.data):O.texSubImage2D(O.TEXTURE_2D,vt,Nt,te,It,wt,me,Ge,xe);ft.pixelStorei(O.UNPACK_ROW_LENGTH,Ke),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,he),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,yn),ft.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,sr),vt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&O.generateMipmap(Lt),ft.unbindTexture()},this.initRenderTarget=function(E){Rt.get(E).__webglFramebuffer===void 0&&Ft.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ft.setTextureCube(E,0):E.isData3DTexture?Ft.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ft.setTexture2DArray(E,0):Ft.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){H=0,F=0,P=null,ft.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Gg=new Set(`aorta-wstepujaca luk-aorty aorta-piersiowa aorta-brzuszna pien-ramienno-glowowy t-szyjna-wspolna t-szyjna-wspolna-prawa t-szyjna-zewnetrzna t-szyjna-wewnetrzna t-twarzowa t-skroniowa-powierzchowna t-kregowa
 t-podobojczykowa t-podobojczykowa-prawa t-pachowa t-ramienna t-gleboka-ramienia t-promieniowa t-lokciowa luk-dloniowy-powierzchowny tt-dloniowe-wspolne-palcow
 pien-trzewny t-sledzionowa t-watrobowa-wspolna t-krezkowa-gorna t-krezkowa-dolna t-nerkowa t-biodrowa-wspolna t-biodrowa-zewnetrzna t-biodrowa-wewnetrzna
 t-udowa t-gleboka-uda t-podkolanowa t-piszczelowa-przednia t-piszczelowa-tylna t-strzalkowa t-grzbietowa-stopy
 z-glowna-gorna z-glowna-dolna z-ramienno-glowowa-prawa z-ramienno-glowowa-lewa z-szyjna-wewnetrzna z-szyjna-wewnetrzna-prawa z-szyjna-zewnetrzna z-podobojczykowa z-podobojczykowa-prawa z-pachowa z-ramienne z-odpromieniowa z-odlokciowa z-posrodkowa-lokcia z-promieniowe z-lokciowe
 z-nieparzysta z-nieparzysta-krotka z-wrotna z-krezkowa-gorna z-krezkowa-dolna z-sledzionowa z-watrobowe z-nerkowa-prawa z-nerkowa-lewa z-biodrowa-wspolna z-biodrowa-wspolna-prawa z-biodrowa-zewnetrzna z-biodrowa-wewnetrzna
 z-udowa z-gleboka-uda z-podkolanowa z-odpiszczelowa z-odstrzalkowa z-piszczelowe-przednie z-piszczelowe-tylne z-luk-grzbietowy-stopy z-luk-grzbietowy-srodrecza z-twarzowa z-zazuchwowa z-zatoka-esowata z-zatoka-poprzeczna z-splyw-zatok z-zatoka-strzalkowa-gorna
 o-tchawica o-oskrzele-glowne-prawe o-oskrzele-glowne-lewe`.split(/\s+/)),Vg="aorta-brzuszna t-udowa t-ramienna t-szyjna-wspolna t-szyjna-wspolna-prawa t-podobojczykowa t-podobojczykowa-prawa aorta-piersiowa luk-aorty t-promieniowa t-lokciowa t-pachowa t-podkolanowa t-piszczelowa-tylna t-piszczelowa-przednia t-biodrowa-wspolna t-biodrowa-zewnetrzna t-nerkowa t-krezkowa-gorna pien-ramienno-glowowy t-szyjna-zewnetrzna t-gleboka-uda t-biodrowa-wewnetrzna t-strzalkowa pien-trzewny t-krezkowa-dolna t-grzbietowa-stopy t-gleboka-ramienia".split(/\s+/),Hg="z-glowna-dolna z-udowa z-odpiszczelowa z-odpromieniowa z-szyjna-wewnetrzna z-glowna-gorna z-odlokciowa z-podobojczykowa z-wrotna z-pachowa z-ramienno-glowowa-lewa z-podkolanowa z-odstrzalkowa z-biodrowa-wspolna z-biodrowa-zewnetrzna z-nerkowa-lewa z-ramienno-glowowa-prawa z-krezkowa-gorna z-szyjna-zewnetrzna z-nieparzysta z-posrodkowa-lokcia z-ramienne z-piszczelowe-tylne z-piszczelowe-przednie z-zatoka-strzalkowa-gorna z-gleboka-uda z-sledzionowa z-watrobowe z-biodrowa-wewnetrzna z-krezkowa-dolna z-luk-grzbietowy-stopy z-twarzowa".split(/\s+/),Wg="o-tchawica o-plat-gorny-p o-plat-gorny-l o-plat-dolny-p o-plat-dolny-l o-plat-srodkowy o-oskrzele-glowne-prawe o-oskrzele-glowne-lewe o-krtan o-chrzastka-tarczowata o-nos-zewnetrzny o-jama-nosowa o-gardlo o-zatoka-czolowa o-zatoka-szczekowa o-chrzastka-pierscieniowata o-oplucna-scienna o-przepona".split(/\s+/),Xg=/^(pien-plucny|tt?-plucn|z-plucn|zz-plucn)/,qg=/^z-wrotna/,jg=/^z-wrotna--g-/,Kg=/^(splot|sploty|sieć|żylny splot|zatoki międzyjamiste)/,Yg=/^(z-(watrobowe|jadrowa|krezkowa-dolna|twarzowa|zazuchwowa|gleboka-uda|piszczelowe|strzalkowe|posrodkowa|nieparzysta|biodrowa-wewnetrzna|posladkowe|zatoka|splyw|luk-|promieniowe|lokciowe)|t-(jadrowa|nasieniowodu|zaslonowa|sromowa|posladkowa|skroniowa-powierzchowna|twarzowa|gleboka-ramienia|krezkowa-dolna|strzalkowa)|pien-trzewny$)/,Zg=[[0,0],[0,0],[1.3,2.4],[2.2,5],[4.2,11]],io=(s,t,e)=>Math.min(e,Math.max(t,s)),Kl={t:8,z:9,l:10,n:11,linia:12,otwor:13},$g=[0,0,1.22,2.1,3.7];function Jg(s){let t=s.n||[0,-1,0],e=Math.hypot(...t)||1,i=t.map(h=>h/e),n=Math.abs(i[2])<.9?[i[1],-i[0],0]:[0,i[2],-i[1]],r=Math.hypot(...n),a=n.map(h=>h/r),o=[i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0]],l=s.r||1.6,c=[];for(let h=0;h<=28;h++){let f=h/28*2*Math.PI+.001*h;for(let u=0;u<3;u++)c.push(20*(s.x[u]+l*(Math.cos(f)*a[u]+Math.sin(f)*o[u])))}return{i:s.i,s:s.s,cz:s.cz,os:c,r:[50*Math.max(.16,Math.min(.42,l*.16))],p:s.p||3,widok:s.widok,lt:s.lt,rb:s.rb,pier:1,sro:s.x,R:l}}function ou(s,t){(s.b||s.pk)&&(s={...s,e:[...s.e,...(s.pk||[]).map(Jg),...(s.b||[]).map(d=>({...d,br:d,os:[0,0,0],r:[1]}))]});let e=t||{},i=d=>{for(let x=d,g=0;x&&g<14;g++){if(x==="o-naczynia-plucne"||x==="o-korzen-pluca")return!0;x=e[x]&&e[x].od}return!1},n=d=>{for(let x=d,g=0;x&&g<30;g++){if(qg.test(x))return!0;x=e[x]&&e[x].od}return!1},r=s.e.map((d,x)=>{let g=d.os.length/3,p=new Float32Array(d.os.length),_=new Float32Array(g),A=new Float32Array(g),w=d.r.length;for(let M=0;M<p.length;M++)p[M]=d.os[M]/20;for(let M=0;M<g;M++)_[M]=Math.max(.2,(w===g?d.r[M]:d.r[Math.min(w-1,Math.round(M*(w-1)/Math.max(1,g-1)))])/50);for(let M=1;M<g;M++)A[M]=A[M-1]+Math.hypot(p[3*M]-p[3*M-3],p[3*M+1]-p[3*M-2],p[3*M+2]-p[3*M-1]);let v=0;for(let M of _)v+=M;return{nr:x,id:d.i,str:d.s||"S",cz:d.cz||0,rod:d.od?d.od[0]:-1,ul:d.od?d.od[1]:0,n:g,P:p,r:_,s:A,dl:A[g-1]||.01,rs:v/g,dz:[],p:d.p||0,widok:d.widok||null,plec:d.plec||null,wk:!!d.w_kosci,okol:(e[d.i]||{}).r||null,splot:Kg.test((e[d.i]||{}).n||""),wst:jg.test(d.i),kol:typeof d.kol=="string"?Kl[i(d.i)&&{t:"z",z:"t"}[d.kol]||d.kol]||0:d.l?Kl.linia:d.pier?Kl.otwor:d.kol||0,br:d.br||null,lt:!!d.lt,lin:!!d.l,pier:!!d.pier,sro:d.sro||null,R:d.R||0,rb:-1,bry:[],ciag:!1,kon:A[g-1]||.01,m0:0,m1:0,gl:0}});if(s.b){let d=r.length-s.b.length;for(let x of r){let g=s.e[x.nr],p=x.br?g.rod:g.rb;p!=null&&r[d+p]&&d+p!==x.nr&&(x.rb=d+p,r[x.rb].bry.push(x.nr)),x.br&&(x.rod=-1,x.pusta=!0,x.n=0)}}for(let d of r)d.rod>=0&&(r[d.rod]&&d.rod!==d.nr?r[d.rod].dz.push(d.nr):d.rod=-1);let a=[],o=new Uint8Array(r.length),l=(d,x)=>{if(o[d])return;o[d]=1;let g=r[d];g.gl=x,a.push(d),g.dz.sort((p,_)=>r[p].ul-r[_].ul);for(let p of g.dz)l(p,x+1)};for(let d of r)d.rod<0&&l(d.nr,0);for(let d of r)o[d.nr]||(d.rod=-1,l(d.nr,0));for(let d of a){let x=r[d],g=x.rod>=0?r[x.rod]:null;Xg.test(x.id)?x.kol=1:n(x.id)?x.kol=2:g&&g.kol&&(x.kol=g.kol);let p=e[x.id]&&e[x.id].u;g&&x.ul>.965&&(p==="dalej"||x.r[0]>g.r[g.n-1]*.8)&&(g.ciag=!0,g.kon=Math.max(x.ul*g.dl,.5)),x.p===1&&(x.id==="t-jadrowa"||x.id==="t-jajnikowa")&&(x.p=2),x.p||(x.p=Gg.has(x.id)?1:0),x.p===1&&Yg.test(x.id)&&(x.p=2);let _=1.3*Math.pow(2.05/x.rs,1.25)*io(Math.pow(80/x.dl,.22),.8,1.3);x.p?_=x.p===1?0:io(_,...Zg[Math.min(4,x.p)]):(_=io(_,1.35,11),x.p=_<2.2?2:_<4.4?3:4),_>1&&(_=_<3.2?1+(_-1)*.72:_-.616),(x.br||x.lin||x.pier||x.kol>7&&x.kol<12)&&(_=$g[Math.min(4,x.p||2)],x.p||(x.p=2)),x.p===1&&g&&g.m0>0&&(_=g.m0,x.p=Math.max(2,g.p)),g&&_>0&&(_*=1+.12*x.ul,_=Math.max(_,g.m0>0?g.m0*Math.pow(g.m1/g.m0,.35+.55*x.ul):0)),x.d0=g?g.d0+x.ul*g.dl:0,x.m0=_,x.m1=_*1.42,x.l0=_>0?Math.log(_):-99,x.lk=1/Math.log(1.42);let A=[1e9,1e9,1e9],w=[-1e9,-1e9,-1e9];for(let v=0;v<x.P.length;v++){let M=v%3;x.P[v]<A[M]&&(A[M]=x.P[v]),x.P[v]>w[M]&&(w[M]=x.P[v])}x.b=[(A[0]+w[0])/2,(A[1]+w[1])/2,(A[2]+w[2])/2,Math.hypot(w[0]-A[0],w[1]-A[1],w[2]-A[2])/2+x.r[0]]}if(s.b){let d=new Set(s.wym||[]),x=/^(linia|linia-or|brzeg|kat|otwor|bruzda|obszar|warstwa|powierzchnia|czesc|naczynia|tetnica|zyla|nerw|gruczoly)$/;for(let g of r){let p=e[g.id]||{},_=0;for(let A=p.od;A&&e[A]&&_<9;A=e[A].od)_++;g.wag=(d.has(g.id)?14:0)+[0,12,8,3,0][g.p]-(x.test(p.typ)?8:0)-(g.lt?5:0)-Math.max(0,_-3)*2}}let c=new Map;for(let d of r)c.has(d.id)||c.set(d.id,[]),c.get(d.id).push(d.nr);let h=d=>(c.get(d)||[]).reduce((x,g)=>x<0||r[g].dl>r[x].dl?g:x,-1),f=(c.get("z-wrotna")||[]).find(d=>!r[d].cz),u=h("z-watrobowe"),m=null;if(f!=null&&u>=0){let d=h("z-wrotna--g-prawa"),x=h("z-wrotna--g-lewa");m={wrotna:f,zyla:u,gal:[d,x].filter(_=>_>=0),miazsz:46};let g=r[u].d0+r[u].dl+m.miazsz,p=g+(d>=0?r[d].dl:0)-r[f].d0;m.srodek=r[u].d0+r[u].dl+m.miazsz/2;for(let _ of r)_.kol===2&&(_.d0+=p)}return{E:r,D:e,poId:c,kolej:a,wrotny:m,odd:!!(s.b||s.pk),sceny:s.sc||{},paczki:s.paczki||[],dz:Qg(e),glowne:new Map([...Wg.map((d,x)=>[d,46-x]),...Vg.map((d,x)=>[d,46-x]),...Hg.map((d,x)=>[d,46-x])])}}var Qg=s=>{let t=new Map;for(let e in s){let i=s[e].od;i&&(t.has(i)||t.set(i,[]),t.get(i).push(e))}return t};function Ys(s,t,e=[],i=0){for(let n of s.dz.get(t)||[])s.poId.has(n)?e.push(...s.poId.get(n)):i<12&&Ys(s,n,e,i+1);return e}function lu(s,t,e,i){let[n,r]=t.w,a=Math.max(1,Math.floor(r/420)),o=[];for(let m=n;m<n+r;m+=a)o.push(m);let l=new Float32Array(o.length).fill(1e9),c=[],h=Math.min(18,Math.max(5,Math.round(4+t.b[3]/4))),f=0,u=-1;for(let m=0;m<o.length;m++){let d=3*o[m],x=Math.hypot(e[d]-t.b[0],e[d+1]-t.b[1],e[d+2]-t.b[2]);(u<0||x<u)&&(u=x,f=m)}for(let m=0;m<h&&m<o.length;m++){let d=3*o[f];c.push(o[f]);let x=-1;for(let g=0;g<o.length;g++){let p=3*o[g],_=Math.hypot(e[p]-e[d],e[p+1]-e[d+1],e[p+2]-e[d+2]);_<l[g]&&(l[g]=_),l[g]>x&&(x=l[g],f=g)}}s.n=c.length,s.P=new Float32Array(3*s.n),s.N=new Float32Array(3*s.n),c.forEach((m,d)=>{for(let x=0;x<3;x++)s.P[3*d+x]=e[3*m+x],s.N[3*d+x]=i?i[i.length/e.length*3*m+x]:0}),s.r=new Float32Array(s.n).fill(.4),s.s=Float32Array.from({length:s.n},(m,d)=>d),s.dl=Math.max(.01,s.n-1),s.kon=s.dl,s.b=t.b.slice(),s.pusta=!1,s.rs=1}var Qi={"kolo-tetnicze-mozgu":{nry:["t-laczaca-przednia","t-laczaca-tylna","t-przednia-mozgu","t-tylna-mozgu"],gal:["t-podstawna","t-szyjna-wewnetrzna","t-srodkowa-mozgu"],widok:[0,-66],cel:[0,-100,1493],mm:[104,92]}},tx=/^z-(sploty-kregowe|splot-(podstawny|odbytniczy|pecherzowy|sterczowy|maciczny|pochwowy|krzyzowy|tarczowy)|zatoki-miedzyjamiste|trzonow-kregow)/;function Si(s,t,e,i){if(s.odd&&!s.poId.has(t)){let a=Ys(s,t),o=c=>a.filter(h=>s.E[h].str===c);return a.length?{str:o("L").length&&o("P").length||o("S").length?"S":o("L").length?"L":"P",nry:a,grupa:!0}:{str:e||"S",nry:[]}}let n=(Qi[t]?Qi[t].nry:[t]).flatMap(a=>(s.poId.get(a)||[]).filter(o=>!Qi[t]||!s.E[o].cz)).filter(a=>!s.E[a].plec||!i||s.E[a].plec===i),r=a=>n.filter(o=>s.E[o].str===a);if(!n.length)return{str:e||"S",nry:[]};if(Qi[t]||tx.test(t)||r("S").length)return{str:"S",nry:n};for(let a of[e,"S","L","P"])if(a){let o=r(a);if(o.length)return{str:a,nry:o}}return{str:"S",nry:n}}function Zs(s,t){if(s.wrotny&&s.E[t].kol===2){let a=s.wrotny,o=Zs(s,a.zyla),l=t,c=s.E[t].dl,h=[];for(;l>=0&&h.length<30&&s.E[l].kol===2;){h.unshift({nr:l,od:s.E[l].d0,do:c});let f=s.E[l];c=f.rod>=0?f.ul*s.E[f.rod].dl:0,l=f.rod}for(let f of a.gal)f!==t&&o.push({nr:f,od:s.E[f].d0,do:s.E[f].dl,bok:!0});return o.push(...h),o.razem=s.E[t].d0+s.E[t].dl,o.wrotna=!0,o}let e=[],i=t,n=s.E[t].dl;for(;i>=0&&e.length<40;){e.unshift({nr:i,od:0,do:n});let a=s.E[i];n=a.rod>=0?a.ul*s.E[a.rod].dl:0,i=a.rod}let r=0;for(let a of e)a.od=r,r+=a.do;return e.razem=r,e}function Ce(s,t,e){let i=0,n=s.n-1;for(t=io(t,0,s.dl);n-i>1;){let l=i+n>>1;s.s[l]<=t?i=l:n=l}let r=(t-s.s[i])/Math.max(1e-6,s.s[n]-s.s[i]),a=3*i,o=3*n;return e[0]=s.P[a]+(s.P[o]-s.P[a])*r,e[1]=s.P[a+1]+(s.P[o+1]-s.P[a+1])*r,e[2]=s.P[a+2]+(s.P[o+2]-s.P[a+2])*r,e[3]=s.r[i]+(s.r[n]-s.r[i])*r,e}var no={noc:{tloA:"#33241f",tloB:"#0d090a",podloga:"#e8b48c",podlogaMoc:.16,cien:.75,zywy:"#e0232c",gleb:"#7d0a14",obrys:"#1d0204",polysk:1,tlum:"#6b3a37",tlumMoc:.8,tlumA:.4,duch:"#8f1720",duchJ:"#ff9f8a",duchT:"#d9464a",duchMoc:.74,zloto:"#ffcf6b",poswiata:"#ff5a3c",poswiataMoc:.75,skora:"#f0b394",skoraMoc:.62,wlos:"rgba(255,226,206,.62)",wlosT:"rgba(12,7,7,.55)",kropka:"#ffe9d8"},dzien:{tloA:"#fffaf0",tloB:"#ecdcc0",podloga:"#7b5a3f",podlogaMoc:.2,cien:.32,zywy:"#cf1f2a",gleb:"#86101b",obrys:"#4a0a10",polysk:.8,tlum:"#d9a99c",tlumMoc:.78,tlumA:.5,duch:"#a01f2a",duchJ:"#ffcdbb",duchT:"#c93841",duchMoc:.74,zloto:"#f0a019",poswiata:"#ff8a4a",poswiataMoc:.6,skora:"#c98a6a",skoraMoc:.55,wlos:"rgba(91,68,53,.75)",wlosT:"rgba(255,250,240,.8)",kropka:"#5b2a25"}},Yl={noc:{zywy2:"#5a63c8",gleb2:"#1f2160",duch2:"#a9b0ff",tlum2:"#3b3b5e",zywy3:"#1f9aa6",gleb3:"#07404e",duch3:"#8fe6ea",tlum3:"#2b4a4f"},dzien:{zywy2:"#4a53b4",gleb2:"#232766",duch2:"#7f87dc",tlum2:"#b3b2cc",zywy3:"#0f7f8c",gleb3:"#0a4753",duch3:"#8ed3d6",tlum3:"#a9c6c8"}},cu={t:{noc:Yl.noc,dzien:Yl.dzien},z:{noc:{zywy:"#3a6fd6",gleb:"#10265f",obrys:"#040919",polysk:.92,tlum:"#32405c",duch:"#24468f",duchJ:"#a9c8ff",duchT:"#4f7fd8",poswiata:"#4f8dff",zywy2:"#e0232c",gleb2:"#7d0a14",duch2:"#ff9f8a",tlum2:"#6b3a37"},dzien:{zywy:"#2a5ab8",gleb:"#122a58",obrys:"#0a1733",polysk:.72,tlum:"#a9b6cf",duch:"#27478c",duchJ:"#bcd2f7",duchT:"#4470bd",poswiata:"#5b93f0",zywy2:"#cf1f2a",gleb2:"#86101b",duch2:"#ffcdbb",tlum2:"#d9a99c"}},o:{noc:{zywy:"#e8c9a8",gleb:"#8a5a3c",obrys:"#20120a",tlum:"#5f4c3d",duch:"#8a6a4e",duchJ:"#ffe7c8",duchT:"#d8b48c",poswiata:"#ffd9a0",zywy2:"#8fc7c4",gleb2:"#2f5f60",duch2:"#c8f0ec",tlum2:"#47605f",fala:"#bfe9ff",dod:["#e0343a","#4a7be0","#63b56b","#f0c94a","#ffdf9a","#7fe0e6"]},dzien:{zywy:"#efcfa6",gleb:"#b98455",obrys:"#6b4526",tlum:"#dcc8b0",duch:"#7a5a40",duchJ:"#f3dcc0",duchT:"#a87c56",poswiata:"#e8b070",zywy2:"#4f9a98",gleb2:"#24595a",duch2:"#9ad4d0",tlum2:"#b9d0ce",fala:"#5fb4d8",dod:["#cf1f2a","#2a5ab8","#3d8f4a","#c99a12","#8a4a12","#0f7f8c"]}}},mn={chrzastka:["#a9cfd6","#8fbcc6",4],miesien:["#9c4a42","#a8544a",3],wiezadlo:["#d9ccb0","#c9b894",3],blona:["#d8c3a6","#cbb18e",4],kosc:["#e2d3b4","#d8c6a2",4],sluzowka:["#d98c84","#d4827a",0],oplucna:["#86c5d8","#5aa6c0",0],wezel:["#7fb872","#5f9e55",1],obszar:["#ffc35a","#e79a1c",4],jama:["#6fd0dc","#2f9fb4",0],przewod:["#6fd0dc","#2f9fb4",0],zatoka:["#b79ae6","#8a68c8",0],jama2:["#e0ab6c","#cf8f3e",0],gruczol:["#d8b070","#c0924c",1],droga:["#e8c9a8","#c79a72",0],szklo:["#cfe0e6","#9fb8c2",0],plat1:["#e89a8c","#e0877a",0],plat2:["#f0c27a","#e6ad55",0],plat3:["#c98fd0","#b574c0",0],plat4:["#8fc4e8","#66a8d8",0],plat5:["#92d0a0","#68b87c",0],segment1:["#e8877c","#dc6f64",0],segment2:["#f0b46a","#e49c42",0],segment3:["#e8d877","#d2be4a",0],segment4:["#a8d67a","#86bd52",0],segment5:["#6fcf9f","#46b37e",0],segment6:["#62c8d2","#3aa9b6",0],segment7:["#7aaef0","#5590dc",0],segment8:["#a596ee","#8573d8",0],segment9:["#d68fe0","#bf70cc",0],segment10:["#ee92b4","#dc7098",0]},hu={blona:[.8,1],sluzowka:[1,1],oplucna:[.16,.5],obszar:[0,1],jama:[.45,.85],przewod:[.45,.85],zatoka:[.62,.9],szklo:[.12,.4]},so=(s,t)=>({...no[s],...Yl[s],...(cu[t]||cu.t)[s]}),uu=`
.a3d{position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;cursor:grab;outline:0}
.a3d.ciag,.a3d.ciag *{cursor:grabbing!important}.a3d.nad{cursor:pointer}
.a3d>canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block}.a3d>.a3d-linie{pointer-events:none}
.a3d-nap{position:absolute;inset:0;overflow:hidden;pointer-events:none;contain:strict}
.a3d-n{position:absolute;left:0;top:0;opacity:0;will-change:transform,opacity;font-size:12.5px;line-height:1.16;font-weight:580;letter-spacing:.002em;padding:3px 5px;max-width:144px;width:max-content;box-sizing:border-box;text-wrap:balance;cursor:pointer;border-radius:7px;visibility:hidden;transition:color .4s,background-color .4s}@media (max-width:1000px){.a3d-n{font-size:12px;max-width:130px}}
.a3d-n.w{opacity:1;pointer-events:auto;visibility:visible}.a3d-n.znika{visibility:visible}.a3d-n.pr{text-align:right}
.a3d.noc .a3d-n{color:#fbeadd;text-shadow:0 0 2px #120a0a,0 0 4px #120a0a,0 0 7px #120a0a,0 1px 10px #120a0a}.a3d.dzien .a3d-n{color:#6f1720;text-shadow:0 0 2px #fffaf0,0 0 4px #fffaf0,0 0 7px #fffaf0,0 0 9px #fffaf0}
.a3d.noc .a3d-n.tlo:not(.akt){background:#1c1210c4;text-shadow:none;box-shadow:0 0 0 1px #ffe2bd14}.a3d.dzien .a3d-n.tlo:not(.akt){background:#fffaf0d9;text-shadow:none;box-shadow:0 0 0 1px #7a563a1f}
.a3d-n.m2{font-weight:500}.a3d-n.tl{opacity:.0}.a3d.noc .a3d-n.rodz{color:#ffd9a0}.a3d.dzien .a3d-n.rodz{color:#8a5a12}
.a3d.noc .a3d-n.akt{background:#b3202b;color:#fff6ee;text-shadow:none;box-shadow:0 2px 14px #0008;padding:4px 9px;font-size:14px}.a3d.dzien .a3d-n.akt{background:#a81f2b;color:#fffaf0;text-shadow:none;box-shadow:0 2px 10px #4a221233;padding:4px 9px;font-size:14px}
.a3d-n.num,.a3d-n.zak{min-width:24px;padding:0 6px;height:24px;line-height:22px;border-radius:12px;text-align:center;text-shadow:none!important;font-size:12.5px;font-weight:700}
.a3d.noc .a3d-n.num:not(.akt){background:#1d1212e6;border:1.5px solid #e2646a;color:#ffe4d6}.a3d.dzien .a3d-n.num:not(.akt){background:#fffaf0;border:1.5px solid #9d2c37;color:#7c1a23}
.a3d-n.zak{height:26px;line-height:25px;min-width:26px;border-radius:13px;font-size:15px;background:#a81f2b!important;color:#fffaf0!important}
.a3d-roz .a3d-n{font-size:14px;max-width:170px}
.a3d-lupa{position:absolute;left:0;top:0;width:148px;z-index:5;pointer-events:none;text-align:center;animation:a3d-lu .14s ease-out}.a3d-lupa canvas{display:block;width:148px;height:148px;border-radius:50%;box-shadow:0 0 0 3px #fff3e2,0 8px 30px #000a;background:#1d1311}.a3d.dzien .a3d-lupa canvas{box-shadow:0 0 0 3px #fffaf0,0 6px 26px #4a221255}.a3d-lupa b{position:relative;display:inline-block;margin:-15px -40px 0;max-width:228px;padding:6px 12px;border-radius:12px;font-size:14px;line-height:1.2;font-weight:650;background:#2b1a17;color:#d9c3b4;box-shadow:0 2px 12px #0007}.a3d-lupa.jest b{background:#fff3e2;color:#33241b}@keyframes a3d-lu{from{opacity:0;scale:.8}}
@media (hover:hover){.a3d-n:hover{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}.a3d-n.num:hover,.a3d-n.zak:hover{text-decoration:none}}
.a3d-dym{position:absolute;left:0;top:0;pointer-events:none;opacity:0;transition:opacity .12s;font-size:12.5px;font-weight:600;padding:5px 10px;border-radius:8px;white-space:nowrap;background:#2b1a17f2;color:#ffeede;box-shadow:0 3px 16px #0006}.a3d-dym.w{opacity:1}.a3d.dzien .a3d-dym{background:#3d2b20f2;color:#fffaf0}
@media (max-width:719px){.a3d-roz .a3d-n{font-size:12px;max-width:118px}.a3d-n{font-size:10.8px;font-weight:550;max-width:104px;padding:2px 4px}.a3d.noc .a3d-n.akt,.a3d.dzien .a3d-n.akt{font-size:11.5px;padding:3px 7px}}
.a3d.uz.noc .a3d-n{color:#e6eefc;text-shadow:0 0 2px #0b0d14,0 0 4px #0b0d14,0 0 7px #0b0d14,0 1px 10px #0b0d14}.a3d.uz.dzien .a3d-n{color:#1c3f7d}
.a3d.uz.noc .a3d-n.akt{background:#2456b4;color:#f4f8ff}.a3d.uz.dzien .a3d-n.akt{background:#1f4c9c;color:#fffaf0}
.a3d.uz.noc .a3d-n.num:not(.akt){background:#0f1626e6;border-color:#6d97e6;color:#e2ecff}.a3d.uz.dzien .a3d-n.num:not(.akt){border-color:#2f61bd;color:#1c3f7d}
.a3d.uz .a3d-n.zak{background:#2456b4!important}
.a3d.uo.noc .a3d-n{color:#f6ecdd;text-shadow:0 0 2px #100c0a,0 0 4px #100c0a,0 0 7px #100c0a,0 1px 10px #100c0a}.a3d.uo.dzien .a3d-n{color:#5a3412}
.a3d.uo.noc .a3d-n.rodz{color:#9fdbe4}.a3d.uo.dzien .a3d-n.rodz{color:#0d6473}
.a3d.uo.noc .a3d-n.akt{background:#1c7482;color:#f3fcff}.a3d.uo.dzien .a3d-n.akt{background:#14606d;color:#fffaf0}
.a3d.uo.noc .a3d-n.num:not(.akt){background:#12191be6;border-color:#6fb9c4;color:#e3f6f8}.a3d.uo.dzien .a3d-n.num:not(.akt){border-color:#1d7f8e;color:#0d5663}
.a3d.uo .a3d-n.zak{background:#1c7482!important}
@media (prefers-reduced-motion:reduce){.a3d-n,.a3d-dym{transition:none}}`,ti=s=>{let t=parseInt(s.slice(1,7),16);return[t>>16&255,t>>8&255,t&255].map(e=>(e/=255,e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)))};var ex=s=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s);let t=atob(s),e=new Uint8Array(t.length);for(let i=0;i<e.length;i++)e[i]=t.charCodeAt(i);return e},fu=async s=>{let t=ex(s);return typeof DecompressionStream>"u"?ix(t):new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},Zl=s=>fu(s);function ix(s){let t=10,e=0,i=0,n=new Uint8Array(s[s.length-4]|s[s.length-3]<<8|s[s.length-2]<<16|s[s.length-1]<<24>>>0),r=0,a=m=>{for(;e<m;)i|=s[t++]<<e,e+=8;let d=i&(1<<m)-1;return i>>>=m,e-=m,d},o=m=>{let d=new Uint16Array(16),x=new Uint16Array(16),g=new Uint16Array(m.length);for(let p of m)d[p]++;d[0]=0;for(let p=1;p<16;p++)x[p]=x[p-1]+d[p-1];return m.forEach((p,_)=>{p&&(g[x[p]++]=_)}),{c:d,s:g}},l=m=>{let d=0,x=0,g=0;for(let p=1;p<16;p++){d|=a(1);let _=m.c[p];if(d-_<x)return m.s[g+d-x];g+=_,x=x+_<<1,d<<=1}throw Error("gzip")},c=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],h=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],f=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],u=m=>m<2?0:(m>>1)-1;for(let m=0;!m;){m=a(1);let d=a(2);if(!d){e=i=0;let p=s[t]|s[t+1]<<8;t+=4,n.set(s.subarray(t,t+p),r),r+=p,t+=p;continue}let x,g;if(d===1)x=o(Array.from({length:288},(p,_)=>_<144?8:_<256?9:_<280?7:8)),g=o(Array(30).fill(5));else{let p=a(5)+257,_=a(5)+1,A=a(4)+4,w=Array(19).fill(0),v=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];for(let b=0;b<A;b++)w[v[b]]=a(3);let M=o(w),y=[];for(;y.length<p+_;){let b=l(M);if(b<16)y.push(b);else{let z=b===16?y[y.length-1]:0,S=b===16?3+a(2):b===17?3+a(3):11+a(7);for(;S--;)y.push(z)}}x=o(y.slice(0,p)),g=o(y.slice(p))}for(;;){let p=l(x);if(p<256)n[r++]=p;else{if(p===256)break;{let _=c[p-257]+a(h[p-257]),A=l(g),w=f[A]+a(u(A));for(;_--;)n[r]=n[r-w],r++}}}}return n}var nx=()=>new Promise(s=>setTimeout(s));function sx(s,t,e,i,n,r,a){a.fill(0,e*3,(e+i)*3);for(let o=n;o<r;o+=3){let l=t[o]*3,c=t[o+1]*3,h=t[o+2]*3,f=s[l],u=s[l+1],m=s[l+2],d=s[c]-f,x=s[c+1]-u,g=s[c+2]-m,p=s[h]-f,_=s[h+1]-u,A=s[h+2]-m,w=x*A-g*_,v=g*p-d*A,M=d*_-x*p;a[l]+=w,a[l+1]+=v,a[l+2]+=M,a[c]+=w,a[c+1]+=v,a[c+2]+=M,a[h]+=w,a[h+1]+=v,a[h+2]+=M}for(let o=e*3,l=(e+i)*3;o<l;o+=3){let c=Math.hypot(a[o],a[o+1],a[o+2]);c>1e-12?(a[o]/=c,a[o+1]/=c,a[o+2]/=c):(a[o]=a[o+1]=0,a[o+2]=1)}}function rx(s,t,e,i){let n=e>=0?1:-1,r=-1/(n+e),a=s*t*r;i[0]=1+n*s*s*r,i[1]=n*a,i[2]=-n*s,i[3]=a,i[4]=n+t*t*r,i[5]=-t}var du=1/100;async function $s(s,{plynnie:t=!0}={}){let e={};await Promise.all(Object.keys(s.s).map(async Z=>{e[Z]=await fu(s.s[Z])}));let i=0,n=0;for(let Z of s.ob){let ct=Z.l==null?1:2;i+=Z.nv*ct,n+=Z.nt*ct}let r=new Float32Array(i*3),a=new Float32Array(i*3),o=new Uint8Array(i),l=new Uint8Array(i),c=new Uint8Array(i),h=s.wl?new Uint8Array(i*4):null,f=new Uint16Array(i),u=new Uint32Array(n*3),m=[],{sy:d,od:x,pl:g,ph:p,no:_}=e,A=0,w=0,v=0,M=0,y=0,b=0,z=0,S=0,k=0,R=0,I=performance.now(),B=()=>{v||(w=d[A++],v=3);let Z=w%5;return w=(w-Z)/5,v--,Z},U=()=>{let Z=0,ct=1,Dt;do Dt=x[M++],Z+=(Dt&127)*ct,ct*=128;while(Dt&128);return Z},H=Math.max(...s.ob.map(Z=>Z.nv)),F=Math.max(...s.ob.map(Z=>Z.nt)),P=new Int32Array(H*3),L=new Float64Array(6),D=new Int32Array(F*3+9),V=new Int32Array(F*3+9),K=new Int32Array(F*3+9),ot=new Int32Array(F*3+9),W=new Int32Array(F*3+9),st=new Uint8Array(F*3+9),at=new Int32Array(F*3+9),ut=[e.a0,e.a1,e.a2,e.w0,e.w1,e.w2,e.w3];for(let Z of s.ob){let ct=k,Dt=R,j=!!Z.w,Q=m.length,ht=0,gt=0,Ct=0,yt=0,Kt=(Et,O,jt)=>{let Wt=ht++,kt=Wt*3,ft=Et*3,ee=O*3,Rt=jt*3,Ft=y*3;y++;for(let et=0;et<3;et++){let tt=g[Ft+et]|p[Ft+et]<<8,dt=tt>>>1^-(tt&1);P[kt+et]=dt+(jt>=0?P[ft+et]+P[ee+et]-P[Rt+et]:Et>=0?P[ft+et]:0)}let C=ct+Wt,T=(et,tt,dt)=>jt>=0?et[(ct+Et)*tt+dt]+et[(ct+O)*tt+dt]+1>>1:Et>=0?et[(ct+Et)*tt+dt]:128,q=(et,tt,dt)=>{let lt=et[tt];return dt+(lt>>>1^-(lt&1))&255};if(o[C]=q(ut[0],z,T(o,1,0)),l[C]=q(ut[1],z,T(l,1,0)),c[C]=q(ut[2],z,T(c,1,0)),z++,j){for(let et=0;et<4;et++)h[C*4+et]=q(ut[3+et],S,T(h,4,et));S++}return Wt},Ot=(Et,O,jt)=>{u[R++]=ct+Et,u[R++]=ct+O,u[R++]=ct+jt,gt++},oe=(Et,O,jt)=>(D[Ct]=Et,V[Ct]=O,K[Ct]=jt,st[Ct]=1,Ct++),ce=Et=>{st[Et]=0,ot[W[Et]]=ot[Et],W[ot[Et]]=W[Et]},Te=Et=>{let O=W[Et];if(O!==Et&&D[O]===V[Et]&&V[O]===D[Et]){ce(O),ce(Et);return}O=ot[Et],O!==Et&&D[O]===V[Et]&&V[O]===D[Et]&&(ce(O),ce(Et))};for(;gt<Z.nt;){let Et=[0,0,0];for(let kt=0;kt<3;kt++){let ft=U();Et[kt]=ft?ht-ft:Kt(ht-1,-1,-1)}Ot(Et[0],Et[1],Et[2]);let O=oe(Et[0],Et[1],Et[2]),jt=oe(Et[1],Et[2],Et[0]),Wt=oe(Et[2],Et[0],Et[1]);for(ot[O]=jt,ot[jt]=Wt,ot[Wt]=O,W[O]=Wt,W[jt]=O,W[Wt]=jt,yt=0,at[yt++]=O,at[yt++]=jt,at[yt++]=Wt;yt;){let kt=at[--yt];if(!st[kt])continue;let ft=B(),ee=D[kt],Rt=V[kt];if(ft===0){ce(kt);continue}if(ft===2){let tt=ot[kt],dt=V[tt];Ot(Rt,ee,dt),ce(tt);let lt=oe(ee,dt,Rt);ot[lt]=ot[kt],W[lt]=W[kt],ot[W[kt]]=lt,W[ot[kt]]=lt,ot[lt]===kt&&(ot[lt]=lt),W[lt]===kt&&(W[lt]=lt),st[kt]=0,Te(lt),st[lt]&&(at[yt++]=lt);continue}if(ft===3){let tt=W[kt],dt=D[tt];Ot(Rt,ee,dt),ce(tt);let lt=oe(dt,Rt,ee);ot[lt]=ot[kt],W[lt]=W[kt],ot[W[kt]]=lt,W[ot[kt]]=lt,ot[lt]===kt&&(ot[lt]=lt),W[lt]===kt&&(W[lt]=lt),st[kt]=0,Te(lt),st[lt]&&(at[yt++]=lt);continue}let Ft=ft===1?Kt(ee,Rt,K[kt]):ht-U();Ot(Rt,ee,Ft);let C=oe(ee,Ft,Rt),T=oe(Ft,Rt,ee),q=W[kt],et=ot[kt];ot[C]=T,W[T]=C,q===kt?(ot[T]=C,W[C]=T):(W[C]=q,ot[q]=C,ot[T]=et,W[et]=T),st[kt]=0,ft===4&&(Te(C),st[T]&&Te(T)),st[C]&&(at[yt++]=C),st[T]&&(at[yt++]=T)}}for(let Et=0,O=ct*3;Et<ht*3;Et+=3,O+=3)r[O]=Z.q[0]+P[Et]*Z.q[3],r[O+1]=Z.q[1]+P[Et+1]*Z.q[3],r[O+2]=Z.q[2]+P[Et+2]*Z.q[3];sx(r,u,ct,ht,Dt,R,a);for(let Et=ct*3,O=(ct+ht)*3;Et<O;Et+=3,b+=2){let jt=_[b],Wt=_[b+1];if(!jt&&!Wt)continue;let kt=(jt>>>1^-(jt&1))*du,ft=(Wt>>>1^-(Wt&1))*du,ee=a[Et],Rt=a[Et+1],Ft=a[Et+2],C=Math.sqrt(Math.max(0,1-kt*kt-ft*ft));rx(ee,Rt,Ft,L);let T=L[0]*kt+L[3]*ft+ee*C,q=L[1]*kt+L[4]*ft+Rt*C,et=L[2]*kt+L[5]*ft+Ft*C,tt=Math.hypot(T,q,et)||1;a[Et]=T/tt,a[Et+1]=q/tt,a[Et+2]=et/tt}f.fill(Q,ct,ct+ht),k+=ht;let je=(Et,O,jt,Wt)=>{let kt=[1e9,1e9,1e9],ft=[-1e9,-1e9,-1e9],ee=0;for(let dt=O*3;dt<(O+ht)*3;dt+=3)for(let lt=0;lt<3;lt++){let it=r[dt+lt];it<kt[lt]&&(kt[lt]=it),it>ft[lt]&&(ft[lt]=it)}let Rt=kt.map((dt,lt)=>(dt+ft[lt])/2);for(let dt=O*3;dt<(O+ht)*3;dt+=3)ee=Math.max(ee,Math.hypot(r[dt]-Rt[0],r[dt+1]-Rt[1],r[dt+2]-Rt[2]));let{id:Ft,n:C,la:T,g:q,mat:et,gleb:tt}=Z;m.push({id:Ft,n:C,la:T,g:q,mat:et,gleb:tt,str:Et,...Z.d,t:[jt,Z.nt*3],w:[O,ht],b:[...Rt,ee],...Wt?{lustro:!0}:{}})};if(je(Z.str||"S",ct,Dt),Z.l!=null){let Et=k-ct,O=R;for(let jt=ct*3,Wt=k*3,kt=k*3;jt<kt;jt+=3,Wt+=3)r[Wt]=Z.l-r[jt],r[Wt+1]=r[jt+1],r[Wt+2]=r[jt+2],a[Wt]=-a[jt],a[Wt+1]=a[jt+1],a[Wt+2]=a[jt+2];o.copyWithin(k,ct,ct+ht),l.copyWithin(k,ct,ct+ht),c.copyWithin(k,ct,ct+ht),h&&h.copyWithin(k*4,ct*4,(ct+ht)*4),f.fill(Q+1,k,k+ht);for(let jt=Dt;jt<O;jt+=3)u[R++]=u[jt]+Et,u[R++]=u[jt+2]+Et,u[R++]=u[jt+1]+Et;k+=ht,je("P",k-ht,O,1)}t&&performance.now()-I>9&&(await nx(),I=performance.now())}return{pak:s.pak,n:i,poz:r,nor:a,ao:o,go:l,kr:c,wl:h,nr:f,idx:u,obiekty:m}}function Ql(s,t){let e=new s.BufferGeometry,i=t.n,n=new Int16Array(i*4),r=new Uint8Array(i*4),a=new Uint16Array(i*2);for(let c=0;c<i;c++)n[c*4]=t.nor[c*3]*32767,n[c*4+1]=t.nor[c*3+1]*32767,n[c*4+2]=t.nor[c*3+2]*32767,r[c*4]=t.ao[c],r[c*4+1]=t.go[c],r[c*4+2]=t.kr[c],a[c*2]=t.nr[c];e.setAttribute("position",new s.BufferAttribute(t.poz,3)),e.setAttribute("normal",new s.BufferAttribute(n,4,!0)),e.setAttribute("aSw",new s.BufferAttribute(r,4,!0)),e.setAttribute("aNr",new s.BufferAttribute(a,2)),t.wl&&e.setAttribute("aWl",new s.BufferAttribute(t.wl,4,!0)),e.setIndex(new s.BufferAttribute(t.idx,1));let o=[];for(let c of t.obiekty)o[o.length-1]!==c.mat&&(o.push(c.mat),e.addGroup(c.t[0],0,o.length-1)),e.groups[e.groups.length-1].count+=c.t[1];e.userData.maty=o;let l=0;for(let c of t.obiekty)l=Math.max(l,Math.hypot(c.b[0],c.b[1],c.b[2]-780)+c.b[3]);return e.boundingSphere=new s.Sphere(new s.Vector3(0,0,780),l),e}function ax(s,t=64){let e=new Uint8Array(t*t*t*4),i=(d,x,g,p)=>{let _=Math.imul(d,374761393)^Math.imul(x,668265263)^Math.imul(g,873357470)^Math.imul(p,1103515245);return _=Math.imul(_^_>>>13,1274126177),((_^_>>>16)>>>0)/4294967296},n=(d,x)=>{let g=new Float32Array(d*d*d);for(let v=0;v<g.length;v++)g[v]=i(v%d,(v/d|0)%d,v/d/d|0,x);let p=t/d,_=v=>v*v*v*(v*(v*6-15)+10),A=new Float32Array(t*t*t),w=0;for(let v=0;v<t;v++){let M=v/p|0,y=_(v/p-M),b=(M+1)%d;for(let z=0;z<t;z++){let S=z/p|0,k=_(z/p-S),R=(S+1)%d;for(let I=0;I<t;I++){let B=I/p|0,U=_(I/p-B),H=(B+1)%d,F=(ot,W)=>{let st=g[B+ot*d+W*d*d];return st+(g[H+ot*d+W*d*d]-st)*U},P=F(S,M),L=F(R,M),D=F(S,b),V=F(R,b),K=P+(L-P)*k;A[w++]=K+(D+(V-D)*k-K)*y}}}return A},r=n(4,1),a=n(8,2),o=n(16,3),l=n(32,4),c=8,h=t/c,f=new Float32Array(c*c*c*3);for(let d=0;d<c*c*c;d++)for(let x=0;x<3;x++)f[d*3+x]=.04+.92*i(d%c,(d/c|0)%c,d/c/c|0,9+x);let u=0;for(let d=0;d<t;d++)for(let x=0;x<t;x++)for(let g=0;g<t;g++,u++){let p=(g+.5)/h,_=(x+.5)/h,A=(d+.5)/h,w=p|0,v=_|0,M=A|0,y=9,b=9;for(let z=-1;z<2;z++)for(let S=-1;S<2;S++)for(let k=-1;k<2;k++){let R=((w+k+c)%c+(v+S+c)%c*c+(M+z+c)%c*c*c)*3,I=w+k+f[R]-p,B=v+S+f[R+1]-_,U=M+z+f[R+2]-A,H=I*I+B*B+U*U;H<y?(b=y,y=H):H<b&&(b=H)}e[u*4]=255*(r[u]*.55+a[u]*.3+o[u]*.15),e[u*4+1]=255*(o[u]*.5+l[u]*.5),e[u*4+2]=255*Math.min(1,Math.sqrt(y)),e[u*4+3]=255*Math.min(1,(Math.sqrt(b)-Math.sqrt(y))*1.6)}let m=new s.Data3DTexture(e,t,t,t);return m.format=s.RGBAFormat,m.type=s.UnsignedByteType,m.wrapS=m.wrapT=m.wrapR=s.RepeatWrapping,m.magFilter=s.LinearFilter,m.minFilter=s.LinearMipmapLinearFilter,m.generateMipmaps=!0,m.needsUpdate=!0,m}var pu={noc:{klucz:[1,.925,.82],sila:1.22,wyp:[.62,.7,.82],silaW:.085,tyl:[1,.7,.48],silaT:.62,niebo:[1,.92,.84],silaN:.34,ziemia:[.55,.3,.2],silaZ:.1,mgla:[.03,.021,.018],skora:[1,.7,.52],skoraSila:1.35},dzien:{klucz:[1,.96,.89],sila:1.02,wyp:[.75,.83,.95],silaW:.17,tyl:[1,.93,.84],silaT:.1,niebo:[1,.985,.96],silaN:.52,ziemia:[.86,.66,.52],silaZ:.2,mgla:[.9,.855,.77],skora:[.72,.43,.3],skoraSila:.8}},mu=`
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
}`,ox=`
in vec4 aSw; in vec2 aNr;
#ifdef WLOKNA
in vec4 aWl; out vec4 vWl;
#endif
uniform highp sampler2D tStan;
out vec3 vPk, vPs, vN; out vec3 vSw; flat out vec4 vSt; flat out vec4 vKo; out float vGl; flat out vec3 vWi; flat out float vNt;
void main(){
  int nr = int(aNr.x + .5); vSt = texelFetch(tStan, ivec2(nr, 0), 0); vKo = texelFetch(tStan, ivec2(nr, 1), 0); vGl = vSt.w * 255. / 60.; vec4 wi = texelFetch(tStan, ivec2(nr, 2), 0); vWi = vec3(wi.x * 255., wi.y * 1020., wi.z * 7.); vNt = wi.w;
  vec4 p = modelMatrix * vec4(position, 1.); vPs = p.xyz; p = viewMatrix * p; vPk = p.xyz; vN = normalMatrix * normal; vSw = vec3(aSw.xy, (aSw.z * 255. - 128.) / 124.);
  #ifdef WLOKNA
  vWl = vec4(aWl.x, aWl.yz * 2. - 1., aWl.w);
  #endif
  gl_Position = projectionMatrix * p; if (vSt.x < .004) gl_Position = vec4(3., 3., 3., 1.);
}`,lx=`
precision highp float; precision highp sampler3D;
uniform sampler3D tSzum; uniform float uKrycie; uniform vec3 uMglaK; uniform vec2 uMgla; uniform vec4 uBarwa, uBarwa2;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; flat in vec3 vWi; flat in float vNt; /* vNt: 1 = narz\u0105d, kt\xF3rego soczewka nie wycina (serce, nerki, m\xF3zg) */
#ifdef WLOKNA
in vec4 vWl;
#endif
layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${mu}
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
}`,cx=s=>{let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return[16,8,0].map(e=>t((s>>e&255)/255))},bt=s=>`vec3(${cx(s).map(t=>t.toFixed(4)).join(",")})`,Jl={kosc:{frag:`
    vec4 a = sz(P * .0085), b = sz(P * .041 + a.r * .15); float por = sz(P * .5).g;
    alb = mix(${bt(15261128)}, ${bt(14403750)}, smoothstep(.34, .70, a.r) * .85); alb = mix(alb, ${bt(15854300)}, smoothstep(.52, .72, b.r) * .30); alb *= .94 + .12 * b.g;
    alb *= 1. + .22 * max(kr, 0.) - .16 * smoothstep(.55, .78, por) * bl; float zag = clamp((1. - ao) * 1.15 - kr * .30, 0., 1.); alb = mix(alb, ${bt(8145448)}, smoothstep(.12, .95, zag) * .88); alb *= mix(1., .78, smoothstep(.1, -.8, kr));
    N = relief(N, szg(P * .8).g * .045 + b.g * .09, bl * .6); r = .50 + .14 * b.r; f0 = .040; pod = ${bt(11027231)} * alb * .42; owin = .14;`},zab:{frag:`alb = mix(${bt(15986401)}, ${bt(14468241)}, smoothstep(.08, .7, 1. - ao)); alb *= 1. + .08 * kr; r = .24; f0 = .06; owin = .28; pod = ${bt(14723192)} * .10;`},chrzastka:{frag:`float a = sz(P * .02).r; alb = mix(${bt(13686223)}, ${bt(14867659)}, a); alb = mix(alb, ${bt(8810588)}, (1. - ao) * .6); r = .38; f0 = .045; owin = .30; pod = ${bt(13216140)} * .08;`},miesien:{wlokna:!0,frag:`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .046, vWl.x * vWi.y * .0022 + vWi.z)), d = sz(vec3(vWl.yz * vWi.x * .15, vWl.x * vWi.y * .005 + vWi.z)); float peczek = smoothstep(.32, .68, w.r), wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.3, mm)), wlo2 = mix(.5, d.g, bl);
    alb = mix(${bt(6957866)}, ${bt(9654345)}, peczek * .55 + .45 * wlo); alb *= .80 + .26 * wlo + .16 * wlo2; alb = mix(alb, ${bt(12488576)}, (1. - smoothstep(.0, .04, abs(w.r - .5))) * .11 * (1. - smoothstep(.5, 1.6, mm)));
    float sc = smoothstep(.30, .70, vWl.w + (wlo - .5) * .40 + (w.r - .5) * .60); vec3 sci = mix(${bt(11313551)}, ${bt(14472389)}, wlo * .6 + .4 * wlo2); alb = mix(alb, sci, sc);
    ao = ao * mix(1., ao, .55); float zag = clamp((1. - ao) * 1.15 - kr * .25, 0., 1.); alb = mix(alb, alb * ${bt(9195592)}, smoothstep(.12, 1., zag)); alb *= 1. + .16 * kr;
    N = relief(N, w.r * .65 + wlo * .14 + wlo2 * .04, .50 * (1. - smoothstep(.5, 1.8, mm)) * (1. - sc * .6)); r = mix(.50, .36, sc); f0 = .042; pod = mix(${bt(11550762)} * .10, ${bt(13212272)} * .10, sc); owin = .15;`},sciegno:{wlokna:!0,frag:`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .046, vWl.x * vWi.y * .0022 + vWi.z)), d = sz(vec3(vWl.yz * vWi.x * .15, vWl.x * vWi.y * .005 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.4, mm)), wlo2 = mix(.5, d.g, bl);
    alb = mix(${bt(10721930)}, ${bt(14538440)}, w.r * .45 + wlo * .38 + wlo2 * .17); ao *= mix(1., ao, .4); alb = mix(alb, ${bt(8017988)}, clamp((1. - ao) * .7, 0., 1.)); N = relief(N, w.r * .45 + wlo * .16, .4 * (1. - smoothstep(.5, 1.8, mm))); r = .36; f0 = .048; pod = ${bt(13212272)} * .08; owin = .20;`},blona:{przezr:!0,dwustronny:!0,frag:`
    vec4 w = sz(P * vec3(.05, .05, .012)), d = sz(P * vec3(.16, .16, .03)); alb = mix(${bt(14727590)}, ${bt(15983315)}, w.g * .6 + d.g * .4 * bl); r = .32; f0 = .05; owin = .4; alfa *= .50 + .35 * pow(1. - abs(dot(N, V)), 1.5) + .12 * (w.g - .5);`},serce:{wlokna:!0,frag:`
    vec4 a = sz(P * .02), w = szg(vec3(vWl.yz * vWi.x * .050, vWl.x * vWi.y * .0040 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.2, mm)); alb = mix(${bt(7023144)}, ${bt(9982026)}, w.r * .55 + a.r * .25 + wlo * .20); alb *= .86 + .28 * wlo;
    vec4 g = sz(P * .034 + a.gba * .05); float tl = smoothstep(.40, .86, vWl.w * .95 + (a.r - .5) * .60 + (g.r - .5) * .35 + (1. - ao) * .25 - kr * .20), zr = smoothstep(.0, .5, g.b); vec3 tlu = mix(${bt(14200950)}, ${bt(15718828)}, g.r * .55 + g.g * .45); tlu *= .90 + .12 * zr; alb = mix(alb, tlu, tl * .74);
    alb = mix(alb, alb * ${bt(10115664)}, smoothstep(.2, 1., 1. - ao)); alb *= 1. + .12 * kr; N = relief(N, mix(w.r * .35 + wlo * .10, g.b * .55 + g.r * .5, tl), .50 * (1. - smoothstep(.3, 1.2, mm))); r = mix(.34, .30, tl); f0 = .05; pod = mix(${bt(11546654)} * .09, ${bt(14721104)} * .12, tl); owin = .16;`},krezka:{przezr:!0,dwustronny:!0,frag:`vec4 w = sz(P * .03); alb = mix(${bt(14925734)}, ${bt(15982790)}, w.r); r = .36; f0 = .05; owin = .4; alfa *= .10 + .42 * pow(1. - abs(dot(N, V)), 2.) + .10 * smoothstep(.5, .75, w.r);`},naczynie:{frag:`vec4 a = sz(P * .05); alb = mix(${bt(6184838)}, ${bt(8158112)}, a.r); alb = mix(alb, ${bt(3089208)}, (1. - ao) * .6); N = relief(N, sz(P * .16).g * .12, bl * .5); r = .30; f0 = .05; pod = ${bt(9058912)} * .10; owin = .18;`},zyla:{frag:`vec4 a = sz(P * .05); alb = mix(${bt(4611206)}, ${bt(6717608)}, a.r); alb = mix(alb, ${bt(1844280)}, (1. - ao) * .6); N = relief(N, sz(P * .16).g * .12, bl * .5); r = .30; f0 = .05; pod = ${bt(5913200)} * .08; owin = .18;`},pluco:{frag:`
    vec4 a = sz(P * .012), k = sz(P * .021 + a.rgb * .05), m = sz(P * .062); alb = mix(${bt(12615800)}, ${bt(14528420)}, a.r * .6 + m.b * .55); float ln = (1. - smoothstep(.02, .16, k.a)) * .55 + (1. - smoothstep(.02, .22, m.a)) * .30 * (1. - smoothstep(.6, 2., mm)); alb = mix(alb, ${bt(5124152)}, ln * (.35 + .5 * a.g)); alb = mix(alb, ${bt(7221036)}, smoothstep(.2, 1., 1. - ao) * .8); alb *= 1. + .10 * kr;
    N = relief(N, m.b * .9 + k.b * .8, .35 * (1. - smoothstep(.8, 2.6, mm))); r = .42; f0 = .05; pod = ${bt(13652026)} * .13; owin = .24;`},narzad:{frag:`
    int od = int(vKo.w * 255. + .5); vec3 bz = pow(vKo.rgb, vec3(2.2)); vec4 a = sz(P * .014), b = sz(P * .05); alb = bz * (.82 + .36 * a.r) * (.90 + .20 * b.g); float h = b.r * .5; r = .30 + .10 * a.g; f0 = .055;
    if (od == 1) { float z1 = 1. - smoothstep(.35, 1.1, mm); vec4 k = szg(P * .036 + sz(P * .016 + .3).rgb * .14); float kb = mix(.5, smoothstep(.1, .85, k.b), z1); alb *= .86 + .22 * (1. - kb); h = -kb * .45; r = .36; }                       /* gruczo\u0142: zraziki */
    else if (od == 2) { vec4 k = sz(vec3(P.xy * .035, P.z * .035) + a.rgb * .12); float zy = 1. - smoothstep(.0, .05, abs(k.r - .5)); alb = mix(alb, ${bt(11547948)}, zy * .30 * bl); h += k.g * .3; r = .28; }                /* jelito: naczy\u0144ka */
    else if (od == 3) { vec4 k = sz(P * vec3(.10, .10, .022)); alb *= .86 + .26 * k.g; h = k.g * .5; r = .33; }                                                             /* \u015Bciana mi\u0119\u015Bniowa */
    else if (od == 4) { alb *= .93 + .14 * sz(P * .3).g; r = .38; }
    alb = mix(alb, alb * alb * 1.1 + ${bt(2755594)} * .35, smoothstep(.12, 1., 1. - ao) * .85); alb *= 1. + .14 * kr; N = relief(N, h, .36 * (1. - smoothstep(.25, 1.1, mm))); pod = alb * vec3(.45, .17, .12) * .45; owin = .18;`},mozg:{frag:`
    vec4 a = sz(P * .02), b = sz(P * .07); alb = mix(${bt(13870228)}, ${bt(15124662)}, a.r * .7 + b.g * .3); float br = clamp((1. - ao) * 1.35 - kr * .45, 0., 1.); alb = mix(alb, ${bt(8272436)}, smoothstep(.15, 1., br) * .9); float zy = 1. - smoothstep(.0, .035, abs(sz(P * .045 + 3.).r - .5)); alb = mix(alb, ${bt(10893876)}, zy * .22 * bl); alb *= 1. + .12 * max(kr, 0.);
    N = relief(N, b.g * .22, .4 * bl); r = .26 + .1 * a.g; f0 = .06; pod = ${bt(14703176)} * .12; owin = .22;`},istota:{frag:`vec4 a = sz(P * .03), b = sz(P * .10); alb = mix(${bt(14468786)}, ${bt(15721170)}, a.r * .7 + b.g * .3); alb = mix(alb, ${bt(9329228)}, smoothstep(.1, 1., 1. - ao) * .8); alb *= 1. + .12 * kr; N = relief(N, b.g * .2, .35 * bl); r = .32; f0 = .055; pod = ${bt(14711384)} * .10; owin = .24;`},mozdzek:{frag:`vec4 a = sz(P * .03); vec2 q = vec2(length(vec2(vPs.y + 82., vPs.z - 1482.)), atan(vPs.z - 1482., vPs.y + 82.)); float fo = sin((q.y * 46. + vPs.x * .012 + a.r * 2.2) + q.x * .25), li = smoothstep(-.2, -.95, fo) * (1. - smoothstep(.35, 1.4, mm)); alb = mix(${bt(12947072)}, ${bt(14529442)}, a.r); alb = mix(alb, ${bt(7615534)}, clamp(smoothstep(.12, 1., 1. - ao + max(-kr, 0.) * .5) * .85 + li * .45, 0., 1.)); alb *= 1. + .14 * max(kr, 0.); N = relief(N, fo * .22, .5 * (1. - smoothstep(.35, 1.4, mm))); r = .30; f0 = .055; pod = ${bt(14703176)} * .11; owin = .22;`},oko:{frag:`
    int od = int(vKo.w * 255. + .5); vec3 bz = pow(vKo.rgb, vec3(2.2)); vec4 a = sz(P * .12); alb = bz * (.93 + .14 * a.r); r = .12; f0 = .08; owin = .3; if (od == 1) { alb = mix(alb, ${bt(12076604)}, (1. - smoothstep(0., .03, abs(a.r - .5))) * .22 * bl); } if (od == 2) { alb *= .55 + .9 * sz(P * .45).g; r = .3; }`},rogowka:{przezr:!0,frag:"alb = vec3(.02); r = .06; f0 = .10; owin = .1; alfa *= .10 + .9 * pow(1. - abs(dot(N, V)), 3.) + 1.2 * pow(max(dot(N, normalize(uKlucz + V)), 0.), 180.);"},przepona:{wlokna:!0,dwustronny:!0,frag:`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .05, vWl.x * vWi.y * .0030 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.4, 1.6, mm)); vec2 q = (vPs.xy - vec2(0., -112.)) / vec2(74., 40.); float srod = 1. - smoothstep(.55, 1.05, length(q) + (wlo - .5) * .3); srod *= smoothstep(1118., 1150., vPs.z); alb = mix(mix(${bt(7221036)}, ${bt(9851466)}, w.r * .6 + wlo * .4), mix(${bt(11313551)}, ${bt(14472389)}, w.r), srod); ao *= mix(1., ao, .4); alb *= mix(1., .7, smoothstep(.2, 1., 1. - ao)); N = relief(N, w.r * .5, .4 * (1. - smoothstep(.5, 1.8, mm))); r = .44; pod = ${bt(11550762)} * .10; owin = .2;`},ucho:{frag:`vec4 a = sz(P * .03); alb = mix(${bt(13209464)}, ${bt(14528666)}, a.r); alb = mix(alb, ${bt(8010286)}, clamp((1. - ao) * .9, 0., 1.)); r = .48; f0 = .04; pod = ${bt(13649194)} * .20; owin = .3;`},dziaslo:{frag:`vec4 a = sz(P * .08); alb = mix(${bt(12946048)}, ${bt(14528678)}, a.r); alb = mix(alb, ${bt(9062978)}, (1. - ao) * .6); r = .24; f0 = .055; pod = ${bt(13647914)} * .12; owin = .22;`},skora:{przezr:!0,frag:""}};Jl.skora.caly=`
precision highp float; uniform float uKrycie; uniform vec3 uSkora; uniform float uSkoraSila, uJasne;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${mu}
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
}`;var $l={watroba:[8276032,0],"pecherzyk-zolciowy":[7306821,0],zoladek:[13208188,3],sledziona:[7620170,0],nerka:[9853520,0],"pecherz-moczowy":[13081222,3],nadnercze:[13673038,1],trzustka:[14530460,1],dwunastnica:[13339252,2],"jelito-czcze":[13866629,2],"jelito-krete":[13671052,2],katnica:[12619386,2],okreznica:[12487800,2],odbytnica:[12354676,3],"wyrostek-robaczkowy":[13340800,2],"wiezadla-macicy":[13803660,3],przelyk:[12615794,3],gruczol:[13803648,1],tarczyca:[12087910,1],"slinianka-przyuszna":[14532526,1],"slinianka-podzuchwowa":[14266518,1],"slinianka-podjezykowa":[14266518,1],grasica:[14201996,1],jezyk:[12607578,4],macica:[13866120,3],"szyjka-macicy":[14264218,3],jajnik:[15259332,1],jajowod:[14391948,0],pochwa:[13667972,3],jadro:[14467240,0],najadrze:[13539972,1],prostata:[12747372,1],"pecherzyk-nasienny":[13672576,1],nasieniowod:[14204836,0],moczowod:[13804686,0],cewka:[13209472,0],pracie:[11832454,3],twardowka:[14538442,1],teczowka:[8018488,2],naczyniowka:[788488,0],soczewka:[1182730,0],"nerw-wzrokowy":[15260084,0],"gruczol-lzowy":[13214356,1],przysadka:[13208184,0],szyszynka:[12091504,0]},hx=s=>$l[s]||$l[Object.keys($l).find(t=>s.startsWith(t))]||[12619904,0],ux=null;function Js(s,{motyw:t="noc",wstawki:e={},tekstura:i,przezroczyste:n=!1}={}){let r=l=>new s.Vector3(...l),a={uKlucz:{value:r([-.46,.62,.64]).normalize()},uKluczK:{value:r([1,1,1])},uWyp:{value:r([.85,.05,.5]).normalize()},uWypK:{value:r([0,0,0])},uTylK:{value:r([0,0,0])},uNiebo:{value:r([0,0,0])},uZiemia:{value:r([0,0,0])},uMglaK:{value:r([0,0,0])},uMgla:{value:new s.Vector2(0,0)},uSkora:{value:r([1,.7,.5])},uSkoraSila:{value:1},uJasne:{value:0},tSzum:{value:i||(ux||=ax(s))}},o={wspolne:a,zrobione:new Map,nazwaMotywu:t};return o.motyw=(l,c=l,h=0)=>{let f=pu[l],u=pu[c],m=(d,x,g)=>d.value.fromArray(f[x].map((p,_)=>p*(g?f[g]:1)*(1-h)+u[x][_]*(g?u[g]:1)*h));m(a.uKluczK,"klucz","sila"),m(a.uWypK,"wyp","silaW"),m(a.uTylK,"tyl","silaT"),m(a.uNiebo,"niebo","silaN"),m(a.uZiemia,"ziemia","silaZ"),m(a.uMglaK,"mgla"),m(a.uSkora,"skora"),a.uSkoraSila.value=f.skoraSila*(1-h)+u.skoraSila*h,a.uJasne.value=(l==="dzien")*(1-h)+(c==="dzien")*h,o.nazwaMotywu=h<.5?l:c},o.motyw(t),o.material=(l,c)=>{let h=Jl[l]||Jl.narzad,f=!!h.wlokna,u=(h.caly||lx).replace("/*MATERIAL*/",h.frag||"").replace("/*WSTAWKA_FRAG*/",e.frag||"").replace("/*WSTAWKA_ALFA*/",e.alfa||""),m=new s.ShaderMaterial({glslVersion:s.GLSL3,vertexShader:ox,fragmentShader:u.replace(/^\s*precision highp float;/m,""),uniforms:{...a,tStan:{value:c},uKrycie:{value:1},...e.uniformy||{}},defines:f?{WLOKNA:1}:{},transparent:n||!!h.przezr,depthWrite:!n&&!h.przezr,side:h.dwustronny?s.DoubleSide:s.FrontSide});return m.name=l,m.toneMapped=!0,m},o.stan=l=>{if(l._stan)return l._stan;let c=l.obiekty.length,h=new Uint8Array(c*12);l.obiekty.forEach((u,m)=>{h[m*4]=255,h[m*4+3]=u.gleb*60;let d=hx(u.id);h[(2*c+m)*4]=Math.min(255,u.sz||20),h[(2*c+m)*4+1]=Math.min(255,(u.dl||100)/4),h[(2*c+m)*4+2]=m*73&255,h[(c+m)*4]=d[0]>>16,h[(c+m)*4+1]=d[0]>>8&255,h[(c+m)*4+2]=d[0]&255,h[(c+m)*4+3]=d[1]});let f=new s.DataTexture(h,c,3,s.RGBAFormat,s.UnsignedByteType);return f.minFilter=f.magFilter=s.NearestFilter,f.generateMipmaps=!1,f.unpackAlignment=1,f.needsUpdate=!0,l._stan={tekstura:f,dane:h,ustaw(u,{alfa:m,ton:d,blask:x,nt:g}){g!=null&&(h[(2*c+u)*4+3]=g?255:0),m!=null&&(h[u*4]=Math.round(m*255)),d!=null&&(h[u*4+1]=Math.round(d*255)),x!=null&&(h[u*4+2]=Math.round(x*255))},odswiez(){f.needsUpdate=!0}}},o.lista=l=>{let c=o.stan(l).tekstura,h=[];for(let f of l.obiekty)h[h.length-1]!==f.mat&&h.push(f.mat);return h.map(f=>o.material(f,c))},o}var Qs={Mesh:pe,BufferGeometry:ge,BufferAttribute:ae,Sphere:ri,Vector3:X,Data3DTexture:ts,RGBAFormat:Re,UnsignedByteType:Ze,RepeatWrapping:$n,LinearFilter:ze,LinearMipmapLinearFilter:$i,Vector2:Gt,ShaderMaterial:fi,GLSL3:Se,DoubleSide:ke,FrontSide:Fe,DataTexture:Qe,NearestFilter:re};async function tr(s){if(!s||!s.z)return s;let t=await Zl(s.z),e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),n=4+e,r=()=>{let h=0,f=1,u;do u=t[n++],h+=(u&127)*f,f*=128;while(u>127);return h%2?-(h+1)/2:h/2},a=i.map(h=>{let{n:f,nr:u,...m}=h,d=new Int32Array(3*f),x=new Array(u||f);for(let p=0;p<3;p++){let _=0,A=0;for(let w=0;w<f;w++){let v=r()+(w>1?2*_-A:_);A=_,_=v,d[3*w+p]=v}}let g=0;for(let p=0;p<x.length;p++)x[p]=g+=r();return{...m,os:d,r:x}}),{z:o,n:l,...c}=s;return{...c,v:1,e:a}}var gu=-9e3,tc=220,ao="uniform highp sampler2D uSoczT;uniform vec2 uSoczE;uniform float uSoczD,uSoczM,uSzklo;",ec="uniform vec4 uTnK;uniform float uTnM;",oo="float soczewka(vec3 pk){if(uSoczM<.001)return 1.;vec2 c=texture(uSoczT,gl_FragCoord.xy/uSoczE).rg;if(c.g<-8000.)return 1.;float d=-pk.z-uSoczD;return smoothstep(0.,1.,clamp((d-c.r)/max(c.g-c.r,.5),0.,1.));}",ro=class{constructor(){this.rt=new Ie(4,4,{format:pi,type:$e,minFilter:ze,magFilter:ze,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});let t=this.geo=new Ls;t.setAttribute("position",new ae(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]),this.a=new is(new Float32Array(4*tc),4),this.b=new is(new Float32Array(4*tc),4),this.a.setUsage(qa),this.b.setUsage(qa),t.setAttribute("iA",this.a),t.setAttribute("iB",this.b),t.instanceCount=0,this.mat=new we({glslVersion:Se,uniforms:{uPx:{value:1},uE:{value:new Gt},uD:{value:0}},depthTest:!1,depthWrite:!1,transparent:!0,blending:dn,blendEquation:oa,blendSrc:oi,blendDst:oi,vertexShader:"precision highp float;in vec3 position;in vec4 iA;in vec4 iB;uniform mat4 viewMatrix,projectionMatrix;uniform float uPx;uniform vec2 uE;uniform float uD;out vec2 vU;flat out vec4 vQ;void main(){vec4 c=viewMatrix*vec4(iA.xyz,1.);float d=-c.z;vec4 p=projectionMatrix*c;p.xy+=position.xy*iA.w*2./uE*p.w;gl_Position=p;vU=position.xy;vQ=vec4(d-uD,iB.x,iA.w*d/uPx,iB.y);}",fragmentShader:"precision highp float;in vec2 vU;flat in vec4 vQ;out vec4 w;float ciecie(float f){float b=smoothstep(.58,1.,f);return vQ.x-vQ.y-.95*vQ.z*f-1500.*b*b*b-(1.-vQ.w)*1500.;}void main(){float f=length(vU);if(f>=1.||vQ.w<=0.)discard;w=vec4(ciecie(f)-1.,ciecie(max(0.,f-.22))+2.5,0.,1.);}"});let e=this.siatka=new pe(t,this.mat);e.frustumCulled=!1,this.scena=new be,this.scena.add(e),this.scena.matrixWorldAutoUpdate=!1,this.u={uSoczT:{value:this.rt.texture},uSoczE:{value:new Gt(1,1)},uSoczD:{value:0},uSoczM:{value:0},uSzklo:{value:.3},uTnK:{value:new ue(0,0,0,1)},uTnM:{value:0},uPrzT:{value:null}}}rozmiar(t,e,i){this.rt.setSize(Math.max(8,Math.ceil(t/4)),Math.max(8,Math.ceil(e/4))),this.W=t,this.H=e,this.u.uSoczE.value.set(t*i,e*i)}ustaw(t){this.lista=t;let e=0,i=Math.min(tc,t.length);for(let n=0;n<i;n++){let r=t[n];this.a.setXYZW(n,r.x,r.y,r.z,r.R),this.b.setXYZW(n,r.zapas,r.sila,0,0),r.sila>e&&(e=r.sila)}this.geo.instanceCount=i,this.a.needsUpdate=this.b.needsUpdate=!0,this.sila=i?e:0}rysuj(t,e){let i=this.u;if(i.uSoczD.value=e.D,i.uSoczM.value=this.sila,this.sila<.001)return;this.mat.uniforms.uPx.value=e.f,this.mat.uniforms.uE.value.set(e.W,e.H),this.mat.uniforms.uD.value=e.D;let n=t.getClearColor(new Qt),r=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,1);let a=t.getContext();if(this.ok===void 0&&(this.ok=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),!this.ok){t.setRenderTarget(null),t.setClearColor(n,r),this.sila=i.uSoczM.value=0;return}t.state.buffers.color.setMask(!0),a.clearBufferfv(a.COLOR,0,[gu,gu,0,1]),t.render(this.scena,e.kam),t.setRenderTarget(null),t.setClearColor(n,r)}zwolnij(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose()}};var Pn=1024,dx=`precision highp float;precision highp int;
in vec3 aS;in vec4 aR;in vec4 aK;in vec4 aT;
#ifdef MORF
in vec3 aS2,aK2,aT2,aR2,aO1,aO2;uniform float uMorf,uMs,uDpr;uniform vec3 uMr,uMu,uMf,uMc;
#endif
uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uStan;uniform float uPx,uGrub,uObrys,uNad;uniform vec2 uEkr;
out vec3 vN;out vec3 vT;out vec3 vP;out vec3 vR;flat out vec4 vA;flat out vec4 vB;
void main(){int nr=int(aR.w+.5);ivec2 q=ivec2(2*(nr/${Pn}),nr%${Pn});vec4 a=texelFetch(uStan,q,0),b=texelFetch(uStan,q+ivec2(1,0),0);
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
 vec3 p=S+K*(rp/px);vec4 e=viewMatrix*vec4(p,1.);vP=e.xyz;if(b.z>11.5)e.xyz*=1.-2.2/max(9.,length(e.xyz));vN=mat3(viewMatrix)*K;vT=mat3(viewMatrix)*Tn;vR=vec3(max(rp,.001),s,px);vA=a;vB=b;
 gl_Position=projectionMatrix*e;if(g<=.0005)gl_Position=vec4(2.,2.,2.,1.);}`,ic=`precision highp float;precision highp int;in vec3 vN;in vec3 vT;in vec3 vP;in vec3 vR;flat in vec4 vA;flat in vec4 vB;out vec4 wy;
uniform vec3 uZywy,uGleb,uObrysK,uTlum,uDuch,uDuchJ,uDuchT,uZloto,uPosw,uZywy2,uGleb2,uDuch2,uTlum2,uZywy3,uGleb3,uDuch3,uTlum3;uniform float uTlumM,uDuchM,uPoswM,uObrys,uImp,uImpM,uPolysk,uMgla,uKier;
vec3 odc(vec3 a,vec3 b,vec3 c){float k=mod(vB.z,4.);return k>1.5?c:mix(a,b,k);}
uniform vec3 uKX[6],uImpK;uniform vec2 uImpS;uniform vec4 uTnK;uniform float uTnM;
vec3 kX(){return uKX[int(clamp(vB.z-7.5,0.,5.))];}
vec3 oZ(){return vB.z>7.5?kX():odc(uZywy,uZywy2,uZywy3);}vec3 oG(){return vB.z>7.5?kX()*.30:odc(uGleb,uGleb2,uGleb3);}vec3 oT(){return vB.z>7.5?mix(kX(),uTlum,.55):odc(uTlum,uTlum2,uTlum3);}
vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
float bok(out vec3 N,out vec3 V){if(uTnM>.5&&dot(vP,uTnK.xyz)+uTnK.w<0.)discard;N=normalize(vN);V=normalize(-vP);vec3 t=normalize(vT);vec3 w=V-t*dot(V,t);float l=length(w);float c=l>.02?dot(N,w/l):1.;c=mix(1.,c,smoothstep(.05,.3,l));return sqrt(max(0.,1.-c*c));}
float impuls(){if(vB.y<0.||uImpM<=0.)return 0.;float s=vR.y;if(s>vB.y+2.)return 0.;float d=(vB.x+(vB.z>3.5&&vB.z<7.5?-s:s)-uImp)*uKier;return uImpM*(d>0.?exp(-d*d/uImpS.x):exp(-d*d/uImpS.y));}`,xu=ic+`
#ifdef TLUM
${ao}uniform float uTlumA;${oo}
#endif
void main(){vec3 N,V;float x=bok(N,V);float R=max(vR.x,.6),ob=uObrys/R,aa=.75/R;float k=smoothstep(1.-ob-aa,1.-ob+aa,x)*smoothstep(1.,2.2,R);
 float prz=vA.y,wyr=vA.z,naj=vA.w;
 vec3 L=normalize(vec3(-.46,.66,.62)),L2=normalize(vec3(.8,-.15,.35)),H=normalize(L+V),Rf=reflect(-V,N);
 float d=clamp((dot(N,L)+.42)/1.42,0.,1.),d2=clamp(dot(N,L2)*.5+.5,0.,1.),fr=pow(1.-max(dot(N,V),0.),3.);
 vec3 zy=oZ(),gl=oG(),tk=oT();
 vec3 c=mix(gl*.55,zy,smoothstep(.05,.95,d))*(.62+.55*d)+gl*.25*d2;                         // mi\u0105\u017Csz: ciemny, nasycony cie\u0144 i \u017Cywe \u015Bwiat\u0142o
 float sp=pow(max(dot(N,H),0.),70.)*.95+pow(max(dot(N,H),0.),16.)*.20,okno=smoothstep(.50,.62,Rf.y)*smoothstep(.93,.80,Rf.y)*smoothstep(-.6,.1,-Rf.x+.25)*.20;
 c+=vec3(1.,.90,.84)*(sp+okno)*uPolysk*smoothstep(1.2,4.,R);c+=zy*fr*.25;
 c=mix(c,zy*1.02,smoothstep(3.2,1.1,R)*.72);                                                 // cienkie na ekranie: czysty kolor zamiast cieniowania
 float im=impuls();
 vec3 tl=mix(tk*(.55+.6*d),tk,smoothstep(3.,1.2,R));c=mix(c,tl,prz*uTlumM);
 c=mix(c,c*1.18+zy*.22,wyr*.7);c=mix(c,uZloto*(.75+.5*d),vB.w*.82);c+=uZloto*(naj*.22);c=mix(c,uImpK*1.5+.25,clamp(im,0.,1.)*.92);
 vec3 o=mix(uObrysK,tk*.35,prz*.5);c=mix(c,o,k*(1.-.35*im));
 float al=1.;
#ifdef TLUM
 al=mix(1.,uTlumA,clamp(prz*2.-1.,0.,1.))*mix(.16,1.,soczewka(vP))*(1.-.45*pow(max(1.-x,0.),2.)*smoothstep(3.,9.,R));   // niezwi\u0105zane naczynia: p\xF3\u0142przezroczyste, przed ogl\u0105dan\u0105 t\u0119tnic\u0105 prawie znikaj\u0105
#endif
 wy=vec4(sr(c),al);}`,fx=ic+`
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float R=max(vR.x,.6);
 float okr=13./vR.z,lg=log2(okr),f=fract(lg),o1=exp2(floor(lg)),q1=abs(fract(vR.y/o1)-.5)*2.,q2=abs(fract(vR.y/(o1*2.))-.5)*2.;float w=.5*vR.z*o1;   // kreski sta\u0142ej wielko\u015Bci na ekranie, p\u0142ynnie przechodz\u0105ce przy zoomie
 float k1=clamp((q1-.36)*w+.5,0.,1.),k2=clamp((q2-.36)*w*2.+.5,0.,1.),kr=mix(k1,k2,f);
 float im=impuls(),prz=vA.y,wyr=max(vA.z,max(vB.w,vA.w));float gr=1.35*uObrys/R,br=smoothstep(1.-gr*1.5,1.-gr*.9,x);br=mix(br,1.,smoothstep(3.4,1.8,R));   // brzegi kreskowane jak w podr\u0119czniku, \u015Brodek ledwie zabarwiony
 float al=uDuchM*mix(1.,.16,prz)*mix(1.,1.35,wyr)*max(br*mix(mix(.22,.60,smoothstep(2.6,5.5,R/uObrys)),1.,kr),mix(.34,.24,smoothstep(3.,16.,R/uObrys))-.2*prz);
 vec3 c=mix(uDuch,mix(uDuchT,uDuchJ,smoothstep(2.6,5.5,R/uObrys)),br*kr);if(vB.z>7.5)c=mix(kX(),vec3(1.),.22)*mix(.45,1.,br*kr);else if(vB.z>.5&&vB.z<3.5||vB.z>4.5)c=odc(uDuch2,uDuch2,uDuch3)*mix(.45,1.,br*kr);c=mix(c,oT(),prz*.7);c=mix(c,oZ(),wyr*.35);c=mix(c,uZloto,vB.w*.8);c=mix(c,uImpK,im);al*=mix(mix(.42,1.,smoothstep(.9,3.2,R/uObrys)),1.,wyr);al=max(al,im*.85);
 float mc=smoothstep(.34,.6,vA.z);if(mc>0.){vec3 zy=oZ(),gg=oG();float dd=clamp((dot(N,normalize(vec3(-.46,.66,.62)))+.42)/1.42,0.,1.);vec3 cp=mix(gg*.8,zy,smoothstep(.05,.9,dd))*(.74+.42*dd);cp=mix(cp,uObrysK,smoothstep(1.-1.6*uObrys/R,1.-.7*uObrys/R,x)*smoothstep(1.,2.4,R)*.75);cp=mix(cp,uImpK*1.4,clamp(im,0.,1.)*.9);c=mix(c,cp,mc);al=mix(al,.74,mc);}       // wybrana t\u0119tnica z ga\u0142\u0119ziami: ca\u0142e naczynie prze\u015Bwituje przez ko\u015B\u0107, bez kresek i bez wycinania dziury
 wy=vec4(sr(c),clamp(al,0.,1.)*uMgla);}`,px=ic+`
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float g=1.-x;float w=max(vA.z*.55,max(vA.w,vB.w*.9));float a=uPoswM*w*g*g*(.55+.45*g);vec3 c=mix(uPosw,uZloto,max(vB.w,vA.w*.45));wy=vec4(sr(c)*a,a*.35);}`;function co(s,t){let e=new Float32Array(3*t),i=new Float32Array(3*t),n=new Float32Array(3*t),r=0,a=0,o=0;for(let l=0;l<t;l++){let c=3*Math.max(0,l-1),h=3*Math.min(t-1,l+1),f=3*l,u=s[h]-s[c],m=s[h+1]-s[c+1],d=s[h+2]-s[c+2],x=Math.hypot(u,m,d)||1;u/=x,m/=x,d/=x,l||(Math.abs(d)<.9?(r=m,a=-u,o=0):(r=0,a=d,o=-m));let g=r*u+a*m+o*d;r-=g*u,a-=g*m,o-=g*d,x=Math.hypot(r,a,o),x<1e-4&&(r=m,a=-u,o=.001,x=Math.hypot(r,a,o)||1),r/=x,a/=x,o/=x,e[f]=u,e[f+1]=m,e[f+2]=d,i[f]=r,i[f+1]=a,i[f+2]=o,n[f]=m*o-d*a,n[f+1]=d*r-u*o,n[f+2]=u*a-m*r}return{Tn:e,Nn:i,Bn:n}}function mx(s){let t=Array.from(s.P),e=Array.from(s.r),i=Array.from(s.s);if(s.kon<s.dl-.01){let c=1;for(;c<i.length-1&&i[c]<s.kon;)c++;let h=(s.kon-i[c-1])/Math.max(1e-6,i[c]-i[c-1]);for(let f=0;f<3;f++)t[3*c+f]=t[3*c-3+f]+(t[3*c+f]-t[3*c-3+f])*h;e[c]=e[c-1]+(e[c]-e[c-1])*h,i[c]=s.kon,t.length=3*c+3,e.length=i.length=c+1}for(let c=0;c<2;c++){let h=i.length,f=new Float32Array(h);if(h<3)break;for(let g=1;g<h-1;g++){let p=3*g-3,_=3*g,A=3*g+3,w=t[_]-t[p],v=t[_+1]-t[p+1],M=t[_+2]-t[p+2],y=t[A]-t[_],b=t[A+1]-t[_+1],z=t[A+2]-t[_+2];f[g]=Math.acos(Math.max(-1,Math.min(1,(w*y+v*b+M*z)/(Math.hypot(w,v,M)*Math.hypot(y,b,z)||1))))}let u=[],m=[],d=[],x=0;for(let g=0;g<h;g++)if(u.push(t[3*g],t[3*g+1],t[3*g+2]),m.push(e[g]),d.push(i[g]),g<h-1&&Math.max(f[g],f[g+1])>.2&&i[g+1]-i[g]>.45*e[g]+.2){let p=3*Math.max(0,g-1),_=3*g,A=_+3,w=3*Math.min(h-1,g+2);for(let v=0;v<3;v++){let M=g?t[p+v]:2*t[_+v]-t[A+v],y=g<h-2?t[w+v]:2*t[A+v]-t[_+v];u.push((-M+9*t[_+v]+9*t[A+v]-y)/16)}m.push((e[g]+e[g+1])/2),d.push((i[g]+i[g+1])/2),x++}if(t=u,e=m,i=d,!x)break}let n=i.length,r=[0],a=0;for(let c=1;c<n-1;c++){let h=i[c+1]-i[a]>Math.max(7,e[c]*2)||c<=1||c>=n-2;if(!h){let f=3*a,u=3*(c+1),m=t[u]-t[f],d=t[u+1]-t[f+1],x=t[u+2]-t[f+2],g=m*m+d*d+x*x||1,p=.02+e[c]*.045;for(let _=a+1;_<=c&&!h;_++){let A=3*_,w=t[A]-t[f],v=t[A+1]-t[f+1],M=t[A+2]-t[f+2],y=(w*m+v*d+M*x)/g;(Math.hypot(w-y*m,v-y*d,M-y*x)>p||Math.abs(e[_]-(e[a]+(e[c+1]-e[a])*y))>.09*e[_]+.03)&&(h=!0)}}h&&(r.push(c),a=c)}r.push(n-1);let o=r.length,l={n:o,P:new Float32Array(3*o),r:new Float32Array(o),s:new Float32Array(o)};if(r.forEach((c,h)=>{l.P.set([t[3*c],t[3*c+1],t[3*c+2]],3*h),l.r[h]=e[c],l.s[h]=i[c]}),s.ciag&&o>1){let c=3*o-6,h=3*o-3,f=Math.hypot(l.P[h]-l.P[c],l.P[h+1]-l.P[c+1],l.P[h+2]-l.P[c+2])||1,u=.5*l.r[o-1]/f;for(let m=0;m<3;m++)l.P[h+m]+=(l.P[h+m]-l.P[c+m])*u;l.r[o-1]*=.985}return l}var yu=s=>s>6?20:s>2.6?16:s>1.2?12:10;function gx(s,t,e=s){let i=s.rod>=0?t[s.rod]:null,n=Float32Array.from(e.r);if(!i)return n;let r=Math.min(i.n-1,Math.round(s.ul*(i.n-1))),a=i.r[r];if(s.r[0]<a*.92&&s.ul<.985)for(let o=0;o<e.n;o++)n[o]*=1+.55*Math.exp(-Math.max(0,e.s[o]-a*.85)/(.95*s.r[0]+.25));return n}var lo=class{constructor(t,e){this.A=t,this.socz=e;let i=t.E,n=i.length;this.N=n;let r=Math.max(1,Math.ceil(n/Pn));this.tab=new Float32Array(2*r*Pn*4),this.kol=r,this.tex=new Qe(this.tab,2*r,Pn,Re,Xe),this.tex.magFilter=this.tex.minFilter=re,this.tex.needsUpdate=!0;for(let b=0;b<n;b++)this.ust(b,1,1,-1),this.ust(b,1,2,i[b].kol+(i[b].wst?4:0));let a=b=>b.m0<=1?0:b.m0<2?1:b.m0<3.4?2:b.m0<6?3:4,o=b=>Math.floor(b.b[2]/260)*16+(b.b[0]<-150?0:b.b[0]>150?2:1),l=i.filter(b=>!b.br).map(b=>b.nr).sort((b,z)=>a(i[b])-a(i[z])||o(i[b])-o(i[z])||b-z),c=i.map(b=>b.br?null:mx(b)),h=0,f=0,u=0;for(let b of i){if(b.br)continue;let z=yu(b.rs),S=c[b.nr].n;h+=(z+1)*S,f+=6*z*(S-1),u+=3*z*Math.ceil((S-1)/2)}let m=new Float32Array(3*h),d=new Float32Array(4*h),x=new Int8Array(4*h),g=new Int8Array(4*h),p=new Uint32Array(f+u),_=0,A=0,w=f;this.kaw=[];let v=null;for(let b of l){let z=i[b],S=c[b],k=S.n,R=yu(z.rs),{Tn:I,Nn:B,Bn:U}=co(S.P,k),H=gx(z,i,S),F=_,P=a(z)*1e4+o(z);(!v||v.key!==P||A-v.start>9e4)&&(v={key:P,start:A,count:0,ls:w,lc:0,rm:0,m0:1e9,nry:[],b:null,poz:a(z)},this.kaw.push(v));for(let L=0;L<k;L++){let D=L,V=3*D;for(let K=0;K<=R;K++){let ot=K/R*2*Math.PI,W=Math.cos(ot),st=Math.sin(ot),at=3*_,ut=4*_;m[at]=S.P[V],m[at+1]=S.P[V+1],m[at+2]=S.P[V+2],d[ut]=H[D],d[ut+1]=S.s[D],d[ut+2]=z.kon,d[ut+3]=b;for(let Z=0;Z<3;Z++)x[ut+Z]=Math.round(127*(W*B[V+Z]+st*U[V+Z])),g[ut+Z]=Math.round(127*I[V+Z]);g[ut+3]=z.ciag?127:0,_++}}for(let L=0;L<k-1;L++)for(let D=0;D<R;D++){let V=F+L*(R+1)+D,K=V+R+1;p[A++]=V,p[A++]=V+1,p[A++]=K,p[A++]=V+1,p[A++]=K+1,p[A++]=K}for(let L=0;L<k-1;L+=2){let D=Math.min(k-1,L+2);for(let V=0;V<R;V+=2){let K=F+L*(R+1)+V,ot=F+D*(R+1)+V;p[w++]=K,p[w++]=K+2,p[w++]=ot,p[w++]=K+2,p[w++]=ot+2,p[w++]=ot}}v.lc=w-v.ls,v.rm=Math.max(v.rm,z.r[0]),v.count=A-v.start,v.m0=Math.min(v.m0,z.m0),v.nry.push(b),v.b=v.b?xx(v.b,z.b):z.b.slice(),z.trk=[A-6*R*(k-1),6*R*(k-1)]}this.nv=h,this.nt=f/3,this.pier=c.reduce((b,z)=>b+(z?z.n:0),0);let M=this.geo=new ge;M.setAttribute("aS",new ae(m,3)),M.setAttribute("aR",new ae(d,4)),M.setAttribute("aK",new ae(x,4,!0)),M.setAttribute("aT",new ae(g,4,!0)),M.setIndex(new ae(p,1)),this.u={uStan:{value:this.tex},uPx:{value:1},uGrub:{value:1},uObrys:{value:1},uEkr:{value:new Gt(1,1)},uZywy:{value:new X},uGleb:{value:new X},uObrysK:{value:new X},uTlum:{value:new X},uDuch:{value:new X},uDuchJ:{value:new X},uDuchT:{value:new X},uZloto:{value:new X},uPosw:{value:new X},uZywy2:{value:new X},uGleb2:{value:new X},uDuch2:{value:new X},uTlum2:{value:new X},uZywy3:{value:new X},uGleb3:{value:new X},uDuch3:{value:new X},uTlum3:{value:new X},uKier:{value:1},uKX:{value:Array.from({length:6},()=>new X(1,1,1))},uImpK:{value:new X},uImpS:{value:new Gt(160,9e3)},uTnK:this.socz.u.uTnK,uTnM:this.socz.u.uTnM,uTlumM:{value:.8},uTlumA:{value:.4},uDuchM:{value:.6},uPoswM:{value:.7},uPolysk:{value:1},uImp:{value:0},uImpM:{value:0},uMgla:{value:1}},this.mat=this.material("rury",{PELNE:1}),this.matT=this.material("tlum",{TLUM:1}),this.matD=this.material("duch"),this.matP=this.material("poswiata");let y=b=>{let z=new ge;for(let k in M.attributes)z.setAttribute(k,M.attributes[k]);z.setIndex(M.index);let S=new pe(z,[b]);return S.frustumCulled=!1,S.matrixAutoUpdate=!1,S};this.rury=y(this.mat),this.tlum=y(this.matT),this.duch=y(this.matD),this.posw=y(this.matP)}material(t,e={},i={}){let n={glslVersion:Se,vertexShader:dx,uniforms:{...this.u,...i,uNad:{value:t==="poswiata"?13:0}},defines:{...e,...t==="poswiata"?{TYLKO_WYR:1}:{}}};if(t==="rury")return new we({...n,fragmentShader:xu,side:Fe});let r={blending:dn,blendEquation:Mi,blendSrcAlpha:la,blendDstAlpha:oi,transparent:!0,depthWrite:!1};return t==="tlum"?(Object.assign(n.uniforms,this.socz.u,{uTlumA:this.u.uTlumA}),new we({...n,...r,blendSrc:os,blendDst:kn,fragmentShader:xu,side:Fe})):t==="duch"?new we({...n,...r,blendSrc:os,blendDst:kn,fragmentShader:fx,depthFunc:Zn,side:Fe}):new we({...n,...r,blendSrc:oi,blendDst:kn,fragmentShader:px,depthTest:!1,side:Fe})}motyw(t,e=t,i=0){let n=this.u,r=(o,l)=>{let c=ti(t[l]),h=ti(e[l]);o.value.set(...c.map((f,u)=>f+(h[u]-f)*i))},a=(o,l)=>{o.value=t[l]+(e[l]-t[l])*i};r(n.uZywy,"zywy"),r(n.uGleb,"gleb"),r(n.uObrysK,"obrys"),r(n.uTlum,"tlum"),r(n.uDuch,"duch"),r(n.uDuchJ,"duchJ"),r(n.uDuchT,"duchT"),r(n.uZloto,"zloto"),r(n.uImpK,t.fala&&e.fala?"fala":"zloto"),t.dod&&e.dod&&t.dod.forEach((o,l)=>{let c=ti(o),h=ti(e.dod[l]);n.uKX.value[l].set(...c.map((f,u)=>f+(h[u]-f)*i))}),r(n.uPosw,"poswiata"),r(n.uZywy2,"zywy2"),r(n.uGleb2,"gleb2"),r(n.uDuch2,"duch2"),r(n.uTlum2,"tlum2"),r(n.uZywy3,"zywy3"),r(n.uGleb3,"gleb3"),r(n.uDuch3,"duch3"),r(n.uTlum3,"tlum3"),a(n.uTlumM,"tlumMoc"),a(n.uTlumA,"tlumA"),a(n.uDuchM,"duchMoc"),a(n.uPoswM,"poswiataMoc"),a(n.uPolysk,"polysk")}poz(t,e,i){return(t%Pn*2*this.kol+2*Math.floor(t/Pn)+e)*4+i}ust(t,e,i,n){this.tab[this.poz(t,e,i)]=n}wyslij(){this.tex.needsUpdate=!0}odsiej(t,e,i,n,r=1e9){let a=[],o=[],l=!1,c=new ri;for(let h of this.kaw){let f=!1,u=!1;for(let p of h.nry)e[p]>5e-4&&(f=!0,n[p]>.5&&(l=!0),i[p]&&(u=!0));if(!f||(c.center.set(h.b[0],h.b[1],h.b[2]),c.radius=h.b[3]+12,!t.intersectsSphere(c)))continue;let m=a[a.length-1],d=h.rm*r<4.2,x=d?h.ls:h.start,g=d?h.lc:h.count;if(m&&m.start+m.count===x?m.count+=g:a.push({start:x,count:g,materialIndex:0}),u)for(let p of h.nry)i[p]&&o.push({start:this.A.E[p].trk[0],count:this.A.E[p].trk[1],materialIndex:0})}this.rury.geometry.groups=a,this.tlum.geometry.groups=a,this.tlum.visible=l&&a.length>0,this.duch.geometry.groups=a,this.posw.geometry.groups=o,this.rury.visible=this.duch.visible=a.length>0,this.posw.visible=o.length>0}zwolnij(){for(let t of[this.rury,this.tlum,this.duch,this.posw])t.geometry.dispose();this.geo.dispose(),this.tex.dispose();for(let t of[this.mat,this.matT,this.matD,this.matP])t.dispose()}};function xx(s,t){let e=t[0]-s[0],i=t[1]-s[1],n=t[2]-s[2],r=Math.hypot(e,i,n);if(r+t[3]<=s[3])return s;if(r+s[3]<=t[3])return t.slice();let a=(r+s[3]+t[3])/2,o=(a-s[3])/r;return[s[0]+e*o,s[1]+i*o,s[2]+n*o,a]}var _u=4200,yx=1150,ho=Math.PI/180,Ne=(s,t,e)=>Math.min(e,Math.max(t,s)),vu=(s,t,e)=>{let i=Ne((e-s)/(t-s),0,1);return i*i*(3-2*i)},In=[0,-92,782],_x=1735,vx=930,wu=[[-430,430],[-240,110],[-75,1640]],wx=[[1650,0,-92,88],[1450,0,-92,98],[1370,0,-85,110],[1310,0,-92,185],[1150,0,-100,180],[900,0,-100,185],[780,0,-100,175]],Mu=[[1310,160,-84,75],[1200,172,-81,70],[1150,187,-79,66],[1050,210,-70,62],[950,230,-91,60],[850,247,-111,60],[750,266,-138,62],[650,280,-182,66],[590,286,-192,60]],bu=[[900,74,-140,100],[780,74,-120,100],[660,90,-102,92],[540,82,-86,80],[420,72,-80,72],[300,77,-62,70],[180,86,-68,66],[60,86,-73,74],[0,88,-95,110],[-75,98,-140,130]],Mx=[[wx,1,92],[Mu,1,50],[Mu,-1,50],[bu,1,64],[bu,-1,64]],bx=(s,t,e)=>{let i=s.length-1;e=Ne(e,s[i][0],s[0][0]);let n=0;for(;n<i-1&&e<s[n+1][0];)n++;let r=s[n],a=s[n+1],o=(r[0]-e)/(r[0]-a[0]);return[(r[1]+(a[1]-r[1])*o)*t,r[2]+(a[2]-r[2])*o,e,r[3]+(a[3]-r[3])*o]},Su=s=>{let t=null;for(let[e,i,n]of Mx){let r=bx(e,i,s[2]),a=Math.hypot(s[0]-r[0],s[1]-r[1],s[2]-r[2]),o=a-r[3];(!t||o<t.d)&&(t={d:o,l:a,o:r,R:n})}return t},gn=()=>({az:0,el:0,x:0,y:0,s:0}),uo=class{constructor(t,e){this.el=t,this.hak=e,this.kam=new Ye(24,1,10,9e3),this.kam.matrixAutoUpdate=!1,this.kam.up.set(0,0,1),this.az=0,this.elw=0,this.cel=In.slice(),this.W=this.H=1,this.mar={lewy:0,prawy:0,gora:0,dol:0},this.marC={...this.mar},this.marB={...this.mar},this.lnS=0,this.lnC=null,this.kot=null,this.v=gn(),this.mag=null,this.stuk=null,this.lot=null,this.pal=new Map,this.R=[1,0,0],this.U=[0,0,1],this.F=[0,1,0],this.P=[0,-_u,800],this.bezRuchu=!1,this.gestem=!1,this.licz(),this.nasl=[];let i=(r,a,o)=>{t.addEventListener(r,a,o),this.nasl.push(()=>t.removeEventListener(r,a,o))};i("pointerdown",r=>this.dol(r)),i("pointermove",r=>this.rusz(r)),i("pointerup",r=>this.gora(r)),i("pointercancel",r=>this.gora(r,!0)),i("lostpointercapture",r=>this.pal.has(r.pointerId)&&this.gora(r,!0)),i("pointerleave",()=>this.hak.najazd(null)),i("wheel",r=>this.kolko(r),{passive:!1}),i("contextmenu",r=>r.preventDefault()),i("dblclick",r=>r.preventDefault());for(let r of["gesturestart","gesturechange"])i(r,a=>a.preventDefault(),{passive:!1});i("touchstart",r=>{r.cancelable&&r.preventDefault();let a=document.activeElement;a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.type!=="range"&&a.blur()},{passive:!1});let n=()=>{document.hidden&&this.zgub()};document.addEventListener("visibilitychange",n),this.nasl.push(()=>document.removeEventListener("visibilitychange",n))}get skala(){return Math.exp(this.lnS)}get m(){return this.skala/this.calosc()}calosc(t=this.marB){return Math.max(.05,Math.min((this.H-t.gora-t.dol)*.93/_x,(this.W-t.lewy-t.prawy)*.94/vx))}srodekEkranu(){let t=this.mar;return[(t.lewy+this.W-t.prawy)/2,(t.gora+this.H-t.dol)/2]}wolne(t=this.marC){return[Math.max(60,this.W-t.lewy-t.prawy),Math.max(60,this.H-t.gora-t.dol)]}odleglosc(t=this.skala){return Math.hypot(_u*this.calosc()/t,yx)}licz(){let t=this.az*ho,e=this.elw*ho,i=Math.cos(t),n=Math.sin(t),r=Math.cos(e),a=Math.sin(e),o=this.skala,l=this.D=this.odleglosc(o),c=this.f=o*l,h=this.cel;this.R=[i,n,0],this.U=[-n*a,i*a,r],this.F=[-n*r,i*r,-a];let{R:f,U:u,F:m}=this;this.P=[h[0]-m[0]*l,h[1]-m[1]*l,h[2]-m[2]*l],[this.cx,this.cy]=this.srodekEkranu();let d=this.kam,x=Math.max(20,l-1900),g=l+2300;this.near=x,this.far=g,d.matrix.set(f[0],u[0],-m[0],this.P[0],f[1],u[1],-m[1],this.P[1],f[2],u[2],-m[2],this.P[2],0,0,0,1),d.matrixWorld.copy(d.matrix),d.matrixWorldInverse.copy(d.matrix).invert(),d.position.set(...this.P),d.matrixWorldNeedsUpdate=!1,d.projectionMatrix.set(2*c/this.W,0,1-2*this.cx/this.W,0,0,2*c/this.H,2*this.cy/this.H-1,0,0,0,-(g+x)/(g-x),-2*g*x/(g-x),0,0,-1,0),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}rzut(t,e,i,n){let{P:r,R:a,U:o,F:l}=this,c=t-r[0],h=e-r[1],f=i-r[2],u=c*l[0]+h*l[1]+f*l[2],m=this.f/Math.max(1,u);return n[0]=this.cx+(c*a[0]+h*a[1])*m,n[1]=this.cy-(c*o[0]+h*o[1]+f*o[2])*m,n[2]=u,n}zEkranu(t,e,i){let{P:n,R:r,U:a,F:o}=this,l=(t-this.cx)/this.f*i,c=-(e-this.cy)/this.f*i;return[0,1,2].map(h=>n[h]+r[h]*l+a[h]*c+o[h]*i)}glebokosc(t){let{P:e,F:i}=this;return(t[0]-e[0])*i[0]+(t[1]-e[1])*i[1]+(t[2]-e[2])*i[2]}przypnij(t,e,i,n){this.licz();let{R:r,U:a,F:o}=this,l=this.D+n,c=(e-this.cx)/this.f*l,h=-(i-this.cy)/this.f*l;for(let f=0;f<3;f++)this.cel[f]=t[f]-r[f]*c-a[f]*h-o[f]*n;this.licz()}granice(){let t=this.calosc();return[Math.log(Math.min(t,this.calosc(this.marC))*.82),Math.log(Math.max(t*14,Math.min(t*75,42)))]}poz(t){let e=this.el.getBoundingClientRect();return[(t.clientX-e.left)*(this.W/(e.width||1)),(t.clientY-e.top)*(this.H/(e.height||1))]}zgub(t){let e=0;for(let[i,n]of[...this.pal])if(!t||n.typ===t){this.pal.delete(i),e++;try{this.el.releasePointerCapture(i)}catch{}}e&&(clearTimeout(this.tPrz),this.tryb==="lupa"&&this.hak.lupa(null),this.pal.size||(this.tryb=this.dwa=this.dwaT=this.z1=null,this.v=gn(),this.el.classList.remove("ciag")),this.hak.zadanie())}dol(t){if(t.pointerType==="mouse"&&t.button>2)return;let e=this.poz(t),i=t.pointerType==="touch",n=this.stuk;if((i?t.isPrimary:t.pointerType==="pen")&&this.zgub("touch"),this.pal.size>=2||i&&[...this.pal.values()].some(u=>u.typ==="pen"))return;let r={x:e[0],y:e[1],x0:e[0],y0:e[1],t0:t.timeStamp,typ:t.pointerType,prz:t.button===1||t.button===2||t.shiftKey,cel:t.target,wyc:null};this.pal.set(t.pointerId,r);try{this.el.setPointerCapture(t.pointerId)}catch{}let a=(u,m)=>u&&t.timeStamp-u.t<m&&Math.hypot(u.p[0]-e[0],u.p[1]-e[1])<46,o=this.pal.size===1,l=o&&i&&a(n,340),c=o&&i&&!l&&a(this.ostSt,520),h=this.v;n&&!l&&(clearTimeout(n.tim),this.stuk=null,n.wyk());let f=!!this.lot;if(c||this.przerwij(),o&&(r.stop=c?"pozne":Math.abs(h.az)+Math.abs(h.el)>.03||Math.abs(h.x)+Math.abs(h.y)>.12||this.mag&&this.mag.az!=null&&Math.abs(this.mag.az-this.az)>8?"rozped":f?"lot":null),this.v=gn(),this.vw=0,this.mag=null,this.tOst=t.timeStamp,clearTimeout(this.tPrz),o){if(this.ruszone=!1,this.kotOb=null,this.tryb=null,this.dwaT=null,this.pocz={az:this.az,el:this.elw,cel:this.cel.slice()},l){clearTimeout(n.tim),this.stuk=null,this.tryb="zoom1";let u=this.hak.punktPod(e[0],e[1]);this.z1={p:u,sx:e[0],sy:e[1],dl:this.glebokosc(u)-this.D,y:e[1],ln:this.lnS,rusz:!1}}else if(i&&this.hak.lupa&&!r.stop){let u=t.pointerId;this.tPrz=setTimeout(()=>{this.tPrz=setTimeout(()=>{if(this.pal.size===1&&this.pal.has(u)&&!this.ruszone&&!this.tryb&&this.hak.lupa([r.x,r.y])!==!1){this.tryb="lupa",this.tLup=performance.now();try{navigator.vibrate&&navigator.vibrate(8)}catch{}}},40)},430)}}else{this.tryb==="lupa"&&this.hak.lupa(null);let[u,m]=[...this.pal.values()],d=this.ruszone,x=this.pocz;d&&!this.tryb&&!u.wyc&&u.typ==="touch"&&x&&t.timeStamp-u.t0<240&&Math.hypot(u.x-u.x0,u.y-u.y0)<44&&(this.az=x.az,this.elw=x.el,this.cel=x.cel.slice(),this.licz(),d=!1),this.tryb="dwa",this.dwa=null;for(let g of[u,m])g.wyc=null,g.x0=g.x,g.y0=g.y;this.dwaT={t0:Math.min(u.t0,m.t0),ruch:d,x:(u.x+m.x)/2,y:(u.y+m.y)/2,r:Math.hypot(u.x-m.x,u.y-m.y),k:Math.atan2(m.y-u.y,m.x-u.x)}}}ster(t,e,i){this.sx=t,this.sy=e,this.kotOb=null,this.kat=this.czulosc(i),this.vw=0,this.v=gn()}rusz(t){let e=this.poz(t),i=this.pal.get(t.pointerId);if(!i){t.pointerType!=="touch"&&!this.pal.size&&this.hak.najazd(e,t);return}if(i.typ==="mouse"&&t.isTrusted&&!t.buttons){this.gora(t,!0);return}if(this.tryb==="lupa")if(Math.hypot(e[0]-i.x0,e[1]-i.y0)>(t.timeStamp-i.t0<430?8:18)&&(t.timeStamp-i.t0<430||performance.now()-this.tLup<200))this.tryb=null,this.hak.lupa(null);else{i.x=e[0],i.y=e[1],this.hak.lupa(e);return}if(this.tryb==="dwa"&&this.pal.size===2){i.x=e[0],i.y=e[1];let h=this.dwaT,[f,u]=[...this.pal.values()];if(!h.ruch){let m=(f.x+u.x)/2,d=(f.y+u.y)/2,x=Math.hypot(f.x-u.x,f.y-u.y);if(Math.hypot(m-h.x,d-h.y)<6&&Math.abs(x-h.r)<8&&Math.hypot(f.x-f.x0,f.y-f.y0)<10&&Math.hypot(u.x-u.x0,u.y-u.y0)<10)return;h.ruch=!0,this.ruszone||(this.ruszone=!0,this.hak.poczatek()),this.el.classList.add("ciag")}this.lot&&this.przerwij(),this.gestem=!0,this.paT=t.timeStamp,this.hak.wlasny(),this.hak.zadanie();return}if(i.wyc){let h=i.wyc;if(t.timeStamp-h.t<150||Math.hypot(e[0]-h.x,e[1]-h.y)<26)return;this.ster(e[0]-h.x,e[1]-h.y,i.typ==="touch"),i.wyc=null,i.x=i.x0=e[0],i.y=i.y0=e[1],this.tryb=null,this.tOst=t.timeStamp,this.lnC=null;return}if(this.tryb==="zoom1"){this.zoomJednym(e,i,t.timeStamp);return}let n=i.typ==="touch";if(!this.ruszone&&Math.hypot(e[0]-i.x0,e[1]-i.y0)<(n?8:4))return;if(this.lot&&this.przerwij(),!this.ruszone){clearTimeout(this.tPrz),this.ruszone=!0,this.ster(e[0]-i.x0,e[1]-i.y0,n),i.x=e[0],i.y=e[1],this.el.classList.add("ciag"),this.hak.najazd(null),this.hak.poczatek(),this.gestem=!0,this.tOst=t.timeStamp;return}let r=e[0]-i.x,a=e[1]-i.y;i.x=e[0],i.y=e[1];let o=Math.max(4,t.timeStamp-this.tOst);if(this.tOst=t.timeStamp,this.gestem=!0,i.prz){this.hak.wlasny(),this.przesun(r,a),this.pred(o,0,0,r,a),this.hak.zadanie();return}if(n){let h=Math.exp(-Math.hypot(r,a)/45),f=this.sx=this.sx*h+r,u=this.sy=this.sy*h+a,m=Math.hypot(f,u)||1;r*=vu(.1,.3,Math.abs(f)/m),a*=vu(.1,.3,Math.abs(u)/m)}let l=-r*this.kat[0],c=a*this.kat[1];(l||c)&&this.obrot(l,c),this.pred(o,l,c,0,0),this.hak.zadanie()}czulosc(t){let e=Math.min(this.W,this.H),i=Ne(205/e,.2,.5),n=Ne(57.3/(this.skala*(t&&this.m>1.6?Su(this.cel).R:92)),t?Math.min(i,95/e):.09,i);return[n,t?Math.max(n,Math.min(i,Ne(125/e,.2,.32))):n]}zoomJednym(t,e,i){this.kotP=null;let n=this.z1,r=t[1]-n.y;if(e.x=t[0],e.y=t[1],!n.rusz){if(Math.abs(r)<7)return;n.rusz=!0,n.y=t[1],this.ruszone=!0,this.hak.poczatek(),this.hak.wlasny(),this.tOst=i;return}let[a,o]=this.granice(),l=n.ln+r*.0078;l>o&&(l=o+(l-o)*.2),l<a&&(l=a+(l-a)*.2);let c=l-this.lnS;this.lnS=l,n.dl*=Math.min(1,Math.exp(-Math.abs(c)*1.2)),this.przypnij(n.p,n.sx,n.sy,n.dl),this.gestem=!0,this.tOst=i,this.hak.zadanie()}pred(t,e,i,n,r,a=0){let o=1-Math.exp(-t/38),l=this.vw=(this.vw||0)*(1-o)+o,c=o/l,h=this.v;h.az+=(e/t-h.az)*c,h.el+=(i/t-h.el)*c,h.x+=(n/t-h.x)*c,h.y+=(r/t-h.y)*c,h.s+=(a/t-h.s)*c}palce(t=this.paT){if(this.paT=null,t==null||this.pal.size<2)return;this.kotP=null;let[e,i]=[...this.pal.values()],n=(e.x+i.x)/2,r=(e.y+i.y)/2,a=Math.max(20,Math.hypot(e.x-i.x,e.y-i.y)),o=Math.atan2(i.y-e.y,i.x-e.x),l=this.dwa;if(!l){let x=this.hak.punktPod(n,r);this.dwa={mx:n,my:r,r:a,k:o,p:x,dl:this.glebokosc(x)-this.D,sk:this.dwaT?Math.atan2(Math.sin(o-this.dwaT.k),Math.cos(o-this.dwaT.k)):0,sr:0,kreci:!1},this.tOst=t,this.vw=0;return}let c=o-l.k;c>Math.PI&&(c-=2*Math.PI),c<-Math.PI&&(c+=2*Math.PI);let[h,f]=this.granice(),u=Math.log(a/l.r),m=u*(e.typ==="touch"?1.25:1);(this.lnS<h&&m<0||this.lnS>f&&m>0)&&(m*=.25),l.sk+=c,l.sr+=u,!l.kreci&&Math.abs(l.sk)>(Math.abs(this.elw)>40?.26:.34)&&Math.abs(l.sr)<.3&&(l.kreci=!0),this.lnS+=m,l.dl*=Math.min(1,Math.exp(-Math.abs(m)*1.2)),l.kreci&&(this.az+=this.elw<-5?-c/ho:c/ho);let d=Math.max(4,t-this.tOst);this.tOst=t,this.pred(d,0,0,n-l.mx,r-l.my,m),this.przypnij(l.p,n,r,l.dl),l.mx=n,l.my=r,l.r=a,l.k=o,this.lnC=null}gora(t,e){let i=this.pal.get(t.pointerId);if(!i)return;this.paT!=null&&this.palce(),this.pal.delete(t.pointerId),clearTimeout(this.tPrz);try{this.el.releasePointerCapture(t.pointerId)}catch{}let n=t.timeStamp;if(this.tryb==="lupa"){this.tryb=null,this.hak.lupa(null,!e),this.hak.zadanie();return}if(this.pal.size){let a=[...this.pal.values()][0],o=this.dwa;if(a.wyc={t:n,x:a.x,y:a.y},o&&n-this.tOst<70&&!this.bezRuchu&&Math.abs(this.v.s)>7e-4){let[l,c]=this.granice();this.lnC=Ne(this.lnS+Ne(this.v.s*120,-.38,.38),Math.min(l,this.lnS),Math.max(c,this.lnS)),this.kot={p:o.p,sx:o.mx,sy:o.my,dl:o.dl,t:performance.now()},this.v.x=this.v.y=0}this.dwa=null,this.kotOb=null,this.hak.zadanie();return}this.el.classList.remove("ciag"),this.dwa=null;let r=this.tryb;this.tryb=null,(n-this.tOst>90||this.bezRuchu||e)&&(this.v=gn());{let a=this.v;a.az=Ne(a.az,-.32,.32),a.el=Ne(a.el,-.12,.12),a.x=Ne(a.x,-2.2,2.2),a.y=Ne(a.y,-2.2,2.2)}if(r==="dwa"){let a=this.dwaT;this.dwaT=null,a&&!a.ruch&&!e&&n-a.t0<380&&this.hak.oddal&&this.hak.oddal([a.x,a.y]),this.hak.zadanie();return}if(r==="zoom1"){let a=this.z1;this.z1=null,this.v=gn(),!a.rusz&&!e&&this.hak.klik([i.x0,i.y0],i.typ,!0,i.cel),this.hak.zadanie();return}if(this.ruszone&&i.typ==="touch"&&!i.prz&&this.magnes(),!this.ruszone&&!e&&n-i.t0<650&&i.stop!=="rozped"&&i.stop!=="pozne"){this.v=gn();let a=[i.x0,i.y0];if(i.typ==="touch"){let o=i.cel&&i.cel.closest&&i.cel.closest(".a3d-n"),l=()=>this.hak.klik(a,i.typ,!1,i.cel,i.stop==="lot");if(this.ostSt={t:n,p:a},o)l();else{this.hak.nacisk&&this.hak.nacisk(a);let c=this.stuk={t:n,p:a,wyk:l,tim:setTimeout(()=>{c.tim=setTimeout(()=>{this.stuk===c&&(this.stuk=null),l()},30)},255)}}}else{let o=this.ostKlik,l=o&&n-o.t<340&&Math.hypot(o.p[0]-a[0],o.p[1]-a[1])<26;this.ostKlik=l?null:{t:n,p:a},t.button!==2&&this.hak.klik(a,i.typ,l,i.cel)}}this.hak.zadanie()}magnes(){if(this.bezRuchu||this.m>1.7)return;let t=this.v,e=290,i=this.az+t.az*e,n=Math.round(i/90)*90,r=n-i,a=this.elw+t.el*e,o={};Math.abs(r)<(Math.abs(t.az)>.02?12:5)&&(o.az=n,o.ta=Math.abs(t.az)>.01&&(n-this.az)/t.az>0?Ne((n-this.az)/t.az,170,430):190,t.az=0),Math.abs(a)<6&&Math.abs(this.elw)>.05&&(o.el=0,o.te=230,t.el=0),(o.az!=null||o.el!=null)&&(this.mag=o)}krokMagnesu(t){let e=this.mag,i=0,n=0;if(e.az!=null){let r=e.az-this.az;i=Math.abs(r)<.06?r:r*(1-Math.exp(-t/e.ta)),i===r&&(e.az=null)}if(e.el!=null){let r=e.el-this.elw;n=Math.abs(r)<.06?r:r*(1-Math.exp(-t/e.te)),n===r&&(e.el=null)}(i||n)&&this.obrot(i,n),e.az==null&&e.el==null&&(this.mag=null,this.az=((this.az+180)%360+360)%360-180)}krec(t,e,i=16){this.lot&&this.przerwij(),i>200&&(this.vw=0,this.kotOb=null,i=16),this.mag=null;let n=.62;this.obrot(-t*n,e*n),this.pred(Math.max(4,i),-t*n,e*n,0,0),this.gestem=!0,this.hak.zadanie()}pusc(){let t=this.v;t.az=Ne(t.az,-.32,.32),t.el=0,this.magnes(),this.hak.zadanie()}kolko(t){this.kotP=null,t.preventDefault();let e=this.poz(t),i=t.deltaY*(t.deltaMode===1?32:t.deltaMode===2?400:1);i=Ne(i,-240,240)*(t.ctrlKey?.0085:.00165),this.lot&&this.przerwij(),this.hak.wlasny();let[n,r]=this.granice(),a=this.kot,o=performance.now();if(this.lnC=Ne((this.lnC??this.lnS)-i,n,r),this.mag=null,this.v.x=this.v.y=0,!a||o-a.t>420||Math.hypot(a.sx-e[0],a.sy-e[1])>10){let l=this.hak.punktPod(e[0],e[1]);this.kot={p:l,sx:e[0],sy:e[1],dl:this.glebokosc(l)-this.D,t:o}}else a.t=o;this.gestem=!0,this.bezRuchu&&(this.krok(1e4),this.skok=!0),this.hak.zadanie()}przesun(t,e){this.kotP=null;let i=this.skala,{R:n,U:r}=this;for(let a=0;a<3;a++)this.cel[a]-=(n[a]*t-r[a]*e)/i;this.licz()}obrot(t,e){if(!this.kotOb){let r=this.kotP||(this.kotP=this.hak.osObrotu()),a=this.rzut(r[0],r[1],r[2],[]);this.kotOb={p:r,sx:a[0],sy:a[1],dl:this.glebokosc(r)-this.D}}let i=this.elw+e;i>78&&(i=this.elw+e*Math.max(0,(90-this.elw)/24)),i<-78&&(i=this.elw+e*Math.max(0,(90+this.elw)/24)),this.elw=Ne(i,-88,88),this.az=this.az+t;let n=this.kotOb;n.dl*=Math.exp(-(Math.abs(t)+Math.abs(e))/14),this.przypnij(n.p,n.sx,n.sy,n.dl)}przerwij(){let t=this.lot;this.lot=null,this.lnC=null,this.kot=null,t&&t.ok(!1)}lec(t,e){let i={az:this.az,el:this.elw,cel:this.cel.slice(),w:1/this.skala},n=t.az==null?0:((t.az-i.az+540)%360+360)%360-180,r={az:i.az+n,el:t.el??i.el,cel:t.cel||i.cel,w:1/(t.skala||this.skala)};if(this.przerwij(),this.v=gn(),this.mag=null,this.kotOb=this.kotP=null,this.bezRuchu||e===0)return this.az=r.az,this.elw=r.el,this.cel=r.cel.slice(),this.lnS=-Math.log(r.w),this.skok=!0,this.licz(),this.hak.zadanie(),Promise.resolve(!0);let a=Math.hypot(...r.cel.map((x,g)=>x-i.cel[g]))*.001,o=i.w,l=r.w,c=1.25,h=c*c,f=h*h,u,m;if(a<1e-4)u=Math.log(l/o)/c,m=x=>[x,o*Math.exp(c*x*u)];else{let x=(l*l-o*o+f*a*a)/(2*o*h*a),g=(l*l-o*o-f*a*a)/(2*l*h*a),p=Math.log(Math.sqrt(x*x+1)-x);u=(Math.log(Math.sqrt(g*g+1)-g)-p)/c,m=A=>{let w=A*u;return[o/(h*a)*(Math.cosh(p)*Math.tanh(c*w+p)-Math.sinh(p)),o*Math.cosh(p)/Math.cosh(c*w+p)]}}let d=e||Ne(520+330*Math.abs(u)+3.2*Math.abs(n),620,1900);return new Promise(x=>{this.lot={A:i,b:r,f:m,t:0,T:d,ok:x},this.hak.zadanie()})}krok(t){let e=!!this.skok;this.skok=!1,this.paT!=null&&this.palce();let i=this.mar,n=this.marC;for(let r in n)if(i[r]!==n[r]){let a=this.bezRuchu?1:1-Math.exp(-t/110);i[r]+=(n[r]-i[r])*a,Math.abs(n[r]-i[r])<.3&&(i[r]=n[r]),e=!0}if(this.lot){let r=this.lot;r.t=Math.min(1,r.t+t/r.T);let a=r.t,o=a<.5?8*a*a*a*a:1-Math.pow(-2*a+2,4)/2,l=.35*(a*a*(3-2*a))+.65*o,[c,h]=r.f(l);this.az=r.A.az+(r.b.az-r.A.az)*l,this.elw=r.A.el+(r.b.el-r.A.el)*l;for(let f=0;f<3;f++)this.cel[f]=r.A.cel[f]+(r.b.cel[f]-r.A.cel[f])*c;this.lnS=-Math.log(h),e=!0,r.t>=1&&(this.az=((r.b.az+180)%360+360)%360-180,this.elw=r.b.el,this.cel=r.b.cel.slice(),this.lnS=-Math.log(r.b.w),this.lot=null,r.ok(!0))}else{if(this.lnC!=null){let r=this.lnC-this.lnS,a=1-Math.exp(-t/62),o=this.kot,l=r*a;Math.abs(r)<.0012&&(l=r,this.lnC=null),this.lnS+=l,o&&(o.dl*=Math.exp(-Math.abs(l)*1.3),this.przypnij(o.p,o.sx,o.sy,o.dl)),e=!0}if(!this.pal.size){let r=this.v,a=Math.exp(-t/290);Math.abs(r.az)+Math.abs(r.el)>.0035?(this.obrot(r.az*t,r.el*t),e=!0):r.az=r.el=0,Math.abs(r.x)+Math.abs(r.y)>.012?(this.przesun(r.x*t,r.y*t),e=!0):r.x=r.y=0,this.mag&&(this.krokMagnesu(t),e=!0),r.az*=a,r.el*=a,r.x*=a,r.y*=a;let[o,l]=this.granice();if(this.lnC==null){let h=Math.log(Math.min(this.calosc(),this.calosc(this.marC))),f=this.lnS<h?h:this.lnS>l?l:null;if(f!=null){let u=1-Math.exp(-t/90);this.lnS+=(f-this.lnS)*u,Math.abs(f-this.lnS)<.001?this.lnS=f:e=!0}}let c=Ne((this.skala/Math.min(this.calosc(),this.calosc(this.marC))-1.02)/1.1,0,1);for(let h=0;h<3;h++){let f=In[h]+(wu[h][0]-In[h])*c,u=In[h]+(wu[h][1]-In[h])*c,m=this.cel[h],d=Ne(m,f,u);if(Math.abs(d-m)>.05){let x=1-Math.exp(-t/150);this.cel[h]+=(d-m)*x,Math.abs(d-this.cel[h])<.3&&(this.cel[h]=d),e=!0}}if(this.m>1.7){let h=Su(this.cel),f=h.d-Math.min(...this.wolne(this.marB))/this.skala*.25;if(f>.3){let u=Math.min(1,f/h.l)*(this.bezRuchu?1:1-Math.exp(-t/150));for(let m=0;m<3;m++)this.cel[m]+=(h.o[m]-this.cel[m])*u;e=!0}}}}return this.licz(),e}wRuchu(){return!!this.lot||!!this.mag||this.lnC!=null||this.pal.size&&this.ruszone||Math.abs(this.v.az)+Math.abs(this.v.el)+Math.abs(this.v.x)+Math.abs(this.v.y)>.004}rozmiar(t,e){let i=this.m,n=this.W<=1;this.W=Math.max(1,t),this.H=Math.max(1,e),n||!isFinite(i)||i<=0?(this.lnS=Math.log(this.calosc()),this.cel=In.slice()):this.lnS=Math.log(i*this.calosc()),this.licz()}margines(t,e,i,n){let r=this.m,a=this.calosc();if(Object.assign(this.marC,t),Object.assign(this.marB,n||t),i){this.przerwij();let o=this.cel.slice(),l=this.cx,c=this.cy;Object.assign(this.mar,this.marC),this.przypnij(o,l,c,0),this.kotOb=null,this.dwa=null,this.skok=!0}else(e||this.bezRuchu)&&Object.assign(this.mar,this.marC);r<1.12&&!this.lot&&Math.abs(this.calosc()/a-1)>1e-4&&(this.lnC=Math.log(this.calosc()*Math.max(1,r))),this.hak.zadanie()}zwolnij(){clearTimeout(this.tPrz),this.stuk&&clearTimeout(this.stuk.tim);for(let t of this.nasl)t()}},fo={cel:In};var nc={noc:["#e6d3ab","#9cc8d2","#8f3f38","#d9b3a2","#a56a5e","#7e5648","#2c140e"],dzien:["#f0e0bd","#9fcbd4","#b0554b","#ecc9b8","#d2907f","#dcb298","#5b2a1c"]},Tu={noc:"#cf7f75",dzien:"#e6a096"},Au={noc:"#cfc09c",dzien:"#ddcfab"},Eu={noc:"#7fcbe0",dzien:"#8fd0e2"},zu=16,Sx=/^o-jama-(oplucnej|srodpiersiowa)/,ds=s=>{let t=s.bar;return s.id==="o-jama-oplucnej"?[3,64]:s.odd&&Sx.test(s.id)?null:t==="jama"||t==="przewod"||t==="zatoka"?[3,8]:s.g==="skora"?[3,1]:s.odd&&s.lt?null:s.odd?t==="kosc"?[0,1]:t==="chrzastka"?[1,1]:t==="miesien"?[2,1]:t==="sluzowka"?[0,64,1]:/^plat[1-5]$/.test(t)?[1,8*+t[4]]:t==="wiezadlo"||t==="blona"?[1,64,1]:t==="wezel"||t==="gruczol"?[2,64,1]:null:s.g==="kosc"?[0,1]:s.g==="chrzastka"?[1,1]:s.g==="miesien"||s.g==="sciegno"?[2,1]:s.g==="mozg"?[2,8]:s.g==="narzad"||s.g==="zenskie"?[2,64]:null};function ku(s,t){if(t.zamk!=null)return t.zamk;let e=s.idx,i=s.poz,n=new Map;if(!e)return t.zamk=!1;let r=l=>Math.round(i[3*l]*50)+"_"+Math.round(i[3*l+1]*50)+"_"+Math.round(i[3*l+2]*50),a=0;for(let l=t.t[0];l<t.t[0]+t.t[1];l+=3){let c=[r(e[l]),r(e[l+1]),r(e[l+2])];for(let h=0;h<3;h++){let f=c[h],u=c[(h+1)%3];if(f===u)continue;a++;let m=f<u?f+"|"+u:u+"|"+f;n.set(m,(n.get(m)||0)+1)}}let o=0;for(let l of n.values())l===1&&o++;return t.zamk=o<a*.004}var Ru="int kl(vec2 p){vec4 q=texture(uT,p/uE);float pa=q.a;if(pa>160.)return 7;bool wo=pa>32.;if(wo)pa-=64.;if(q.r>32.){if(mod(q.r+.5,64.)>1.)return 0;if(mod(q.g+.5,8.)>1.)return 1;if(mod(q.b+.5,8.)>1.)return 2;return q.g>56.?14:8;}if(pa>4.)return -1;if(q.r>.5)return 0;float g=q.g;bool wz=g>56.;if(wz)g-=64.;float pl=floor(g/8.+.25);if(g-8.*pl>.5)return 1;if(wz)return 14;if(pl>.5)return 8+int(min(pl,5.));float b=floor(q.b+.5);if(b>32.)return 4;if(b>4.)return 3;if(b>.5)return 2;if(wo)return 15;return pa>.5?5:-1;}",Cu="precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;uniform vec3 uS,uA,uB;out vec3 vS,vPk;void main(){vS=uS+uA*position.x+uB*position.y;vec4 c=viewMatrix*vec4(vS,1.);vPk=c.xyz;gl_Position=projectionMatrix*c;}";function Tx(s,t,e){let i=c=>Math.round(t[3*c]*20)+"_"+Math.round(t[3*c+1]*20)+"_"+Math.round(t[3*c+2]*20),n=new Map,r=s.obiekty.findIndex(c=>c.g==="skora"&&!c.plec);if(r<0)return null;for(let c of s.obiekty)if(c.g==="skora"&&c.plec!=="k")for(let h=c.t[0];h<c.t[0]+c.t[1];h+=3)for(let f=0;f<3;f++){let u=e[h+f],m=e[h+(f+1)%3],d=i(u),x=i(m);if(d===x)continue;let g=x+"|"+d,p=n.get(g);if(p&&p.length)p.pop();else{let _=d+"|"+x;n.has(_)||n.set(_,[]),n.get(_).push([u,m,d,x])}}let a=new Map,o=0;for(let c of n.values())for(let h of c)a.has(h[2])||a.set(h[2],[]),a.get(h[2]).push(h),o++;if(!o||o>6e3)return null;let l=[];for(;a.size;){let[c,h]=a.entries().next().value,f=[],u=c;for(let d=0;d<4e3;d++){let x=a.get(u);if(!x)break;let g=x.pop();if(x.length||a.delete(u),f.push(g),u=g[3],u===c)break}if(f.length<3)continue;let m=[0,1,2].map(d=>f.reduce((x,g)=>x+t[3*g[0]+d],0)/f.length);for(let[d,x]of f)l.push(t[3*x],t[3*x+1],t[3*x+2],t[3*d],t[3*d+1],t[3*d+2],...m)}return l.length?{nr:r,poz:new Float32Array(l)}:null}var po=class{constructor(t){this.u={uTnK:t.u.uTnK,uTnM:t.u.uTnM},this.rt=new Ie(4,4,{format:Re,type:$e,minFilter:re,magFilter:re,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),this.mat=new we({glslVersion:Se,side:ke,depthTest:!1,depthWrite:!1,transparent:!0,blending:dn,blendEquation:Mi,blendSrc:oi,blendDst:oi,blendSrcAlpha:oi,blendDstAlpha:oi,uniforms:{...this.u,uKl:{value:null}},vertexShader:"precision highp float;in vec3 position;in float aNr;uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uKl;out vec3 vPk;flat out vec4 vK;void main(){vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vec4 q=texelFetch(uKl,ivec2(int(aNr+.5),0),0)*255.;float w=floor(q.y+.5),k=floor(q.x+.5);vK=vec4(k==0.?w:0.,k==1.?w:0.,k==2.?w:0.,k==3.?w:0.);gl_Position=q.z<128.?vec4(2.,2.,2.,1.):projectionMatrix*c;}",fragmentShader:"precision highp float;in vec3 vPk;flat in vec4 vK;out vec4 w;uniform vec4 uTnK;void main(){if(dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;w=gl_FrontFacing?-vK:vK;}"}),this.uW={uTnK:this.u.uTnK,uTnM:this.u.uTnM,uKl:{value:null},uJ:{value:new X},uC:{value:new X}},this.matW=new we({glslVersion:Se,side:Oe,uniforms:this.uW,vertexShader:"precision highp float;in vec3 position;in vec4 normal;in float aNr;uniform mat4 viewMatrix,projectionMatrix;out vec3 vPk,vN,vS;void main(){vS=position;vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vN=mat3(viewMatrix)*normal.xyz;c.xyz*=1.+.9/max(1.,length(c.xyz));gl_Position=projectionMatrix*c;}",fragmentShader:"precision highp float;in vec3 vPk,vN,vS;out vec4 w;uniform vec4 uTnK;uniform float uTnM;uniform vec3 uJ,uC;vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}void main(){if(uTnM<.5||dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;vec3 N=-normalize(vN),V=normalize(-vPk);float d=clamp((dot(N,normalize(vec3(-.46,.62,.64)))+.45)/1.45,0.,1.),g=dot(vPk,uTnK.xyz)+uTnK.w;vec3 c=mix(uC,uJ,smoothstep(.0,.95,d))*(.55+.6*d)*mix(1.,.42,smoothstep(2.,26.,g));c+=vec3(1.,.9,.85)*pow(max(dot(N,normalize(normalize(vec3(-.46,.62,.64))+V)),0.),40.)*.16;w=vec4(sr(c),1.);}"}),this.scW=new be,this.scW.matrixWorldAutoUpdate=!1,this.scena=new be,this.scena.matrixWorldAutoUpdate=!1,this.siat=[];let e=new ge;e.setAttribute("position",new ae(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let i=()=>({value:new X});this.uP={uT:{value:this.rt.texture},uE:{value:new Gt(1,1)},uS:i(),uA:i(),uB:i(),uK:{value:Array.from({length:zu},()=>new X)},uSila:{value:1},uGr:{value:1.3}},this.matP=new we({glslVersion:Se,side:ke,uniforms:this.uP,vertexShader:Cu,fragmentShader:`precision highp float;precision highp int;in vec3 vS;out vec4 w;uniform sampler2D uT;uniform vec2 uE;uniform vec3 uK[${zu}];uniform float uSila,uGr;
vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
float h(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
${Ru}
void main(){vec2 p=gl_FragCoord.xy;int k=kl(p);if(k<0)discard;vec3 c=uK[k];float por=n3(vS*1.5),gr=n3(vS*.35);
 if(k==0){float g=n3(vS*2.1);c*=.84+.28*gr;c=mix(c,c*vec3(.70,.48,.38),smoothstep(.56,.74,g)*.75);}                              /* istota g\u0105bczasta */
 else if(k==5){c*=.88+.20*gr;c=mix(c,c*vec3(1.06,.92,.80),smoothstep(.45,.75,por)*.6);}else if(k==2){c*=.84+.30*n3(vec3(vS.x*.6,vS.y*.6,vS.z*2.6));}else if(k>8&&k<14){float g=n3(vS*1.15),d=n3(vS*.42+7.);c*=.80+.26*g+.10*gr;c=mix(c,c*.52,smoothstep(.70,.80,d)*.55);}      /* mi\u0105\u017Csz p\u0142uca */
 else c*=.90+.18*gr;
 float r=uGr;bool br=false,op=k==15;for(int i=0;i<8;i++){float a=float(i)*.7854;int j=kl(p+vec2(cos(a),sin(a))*r);if(j!=k)br=true;if(j==15)op=true;}if(br)c=mix(c,op?uK[15]*vec3(.10,.22,.34):uK[6],op?.86:.72);       /* brzeg jamy op\u0142ucnej: blaszki op\u0142ucnej granatow\u0105 lini\u0105 */
 w=vec4(sr(c*uSila),1.);}`});let n=this.plat=new pe(e,this.matP);n.frustumCulled=!1,n.matrixAutoUpdate=!1,this.scP=new be,this.scP.matrixWorldAutoUpdate=!1,this.scP.add(n)}glebia(t,e,i,n,r){if(!this.matZ){let a=this.uP;this.uZ={uT:a.uT,uE:a.uE,uS:a.uS,uA:a.uA,uB:a.uB,uZ:{value:new Gt(1,2)},uM:{value:new Gt(1,1)}},this.matZ=new we({glslVersion:Se,side:ke,uniforms:this.uZ,vertexShader:Cu,fragmentShader:`precision highp float;precision highp int;in vec3 vS,vPk;out vec4 w;uniform sampler2D uT;uniform vec2 uE,uZ,uM;${Ru}void main(){if(kl(gl_FragCoord.xy*uM)<0)discard;float z=clamp((-vPk.z-uZ.x)/(uZ.y-uZ.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e-=e.yzz*vec3(1./255.,1./255.,0.);w=vec4(e,1.);}`})}this.uZ.uZ.value.set(i[0],i[1]),this.uZ.uM.value.set(this.rt.width/n,this.rt.height/r),this.plat.material=this.matZ,t.render(this.scP,e.kam),this.plat.material=this.matP}dodaj(t,e,i){let n=t.d.obiekty.length,r=new Uint8Array(4*n);t.d.obiekty.forEach((c,h)=>{let f=ds(c);f&&(r[4*h]=f[0],r[4*h+1]=f[1]),r[4*h+3]=255});let a=new Qe(r,n,1,Re);a.unpackAlignment=1,a.needsUpdate=!0,t.klT=a,t.klD=r;let o=new ge;o.setAttribute("position",e.attributes.position),o.setAttribute("aNr",new ae(i,1)),o.setIndex(e.index);let l=new pe(o,[this.mat]);if(l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.onBeforeRender=()=>{this.mat.uniforms.uKl.value=a,this.mat.uniformsNeedUpdate=!0},this.scena.add(l),t.siP=l,t.d.obiekty.some(c=>c.g==="skora")&&(t.latyF=()=>{let c=Tx(t.d,e.attributes.position.array,e.index.array);if(c){let h=new ge;h.setAttribute("position",new ae(c.poz,3)),h.setAttribute("aNr",new ae(new i.constructor(c.poz.length/3).fill(c.nr),1));let f=new pe(h,this.mat);f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.onBeforeRender=l.onBeforeRender,l.add(f)}}),t.d.obiekty.some(c=>c.odd&&ds(c)&&ds(c)[1]===8)){let c=new ge;for(let f of["position","normal"])c.setAttribute(f,e.attributes[f]);c.setAttribute("aNr",o.attributes.aNr),c.setIndex(e.index),c.groups=[];let h=new pe(c,[this.matW]);h.frustumCulled=!1,h.matrixAutoUpdate=!1,this.scW.add(h),t.siW=h}this.siat.push(t)}wybrane(t,e){let i=new Set;for(let{p:n,i:r}of this.wyb||[]){let a=n.d.obiekty[r],o=ds(a)||[0,0];n.klD[4*r]=o[0],n.klD[4*r+1]=o[2]&&a.zamk===!1?0:o[1],i.add(n)}this.wyb=t.filter(({p:n,i:r})=>{let a=n.d.obiekty[r],o=ds(a);return!(o&&o[1]===8)&&ku(n,a)});for(let{p:n,i:r}of this.wyb)n.klD[4*r]=3,n.klD[4*r+1]=200,i.add(n);for(let n of i)n.klT.needsUpdate=!0;e&&this.uP.uK.value[7].set(...ti(e))}motyw(t,e,i){let n=nc[t]||nc.noc,r=nc[e]||n,a=t==="dzien"?["#e79a90","#8e4640"]:["#cf7a70","#4a1c1a"];this.uW.uJ.value.set(...ti(a[0])),this.uW.uC.value.set(...ti(a[1]));let o=(h,f,u,m=1)=>{let d=ti(f),x=ti(u);this.uP.uK.value[h].set(...d.map((g,p)=>(g+(x[p]-g)*i)*m))},l=h=>h==="dzien"?1:0,c=h=>h==="dzien"?"dzien":"noc";n.forEach((h,f)=>o(f,h,r[f])),o(8,Tu[c(t)],Tu[c(e)]),o(14,Au[c(t)],Au[c(e)]),o(15,Eu[c(t)],Eu[c(e)]);for(let h=1;h<6;h++)o(8+h,mn["plat"+h][l(t)],mn["plat"+h][l(e)],.78)}licz(t,e,i,n,r,a){let o=Math.floor(n*a),l=Math.floor(r*a);(this.rt.width!==o||this.rt.height!==l)&&this.rt.setSize(o,l),this.uP.uE.value.set(o,l),this.uP.uGr.value=1.25*a;for(let w of this.siat){if(w.latyF){let y=w.latyF;w.latyF=null,y()}let v=!1,M=[];for(let y=0;y<w.d.obiekty.length;y++){let b=w.d.obiekty[y],z=w.kula[y];b.odd&&b.zamk==null&&w.klD[4*y+1]&&w.alfa[y]>.02&&(ds(b)||[])[2]&&!ku(w,b)&&(w.klD[4*y+1]=0,v=!0);let S=w.klD[4*y+1]&&(w.sk[y]||Math.abs(i[0]*z[0]+i[1]*z[1]+i[2]*z[2]+i[3])<z[3])&&(w.sk[y]?b.plec!=="k":w.alfa[y]>=.35||b.odd&&w.klD[4*y]===3&&(w.klD[4*y+1]!==64||this.worek))?255:0;if(w.klD[4*y+2]!==S&&(w.klD[4*y+2]=S,v=!0),S){let k=M[M.length-1];k&&k.start+k.count===b.t[0]?k.count+=b.t[1]:M.push({start:b.t[0],count:b.t[1],materialIndex:0})}}if(v&&(w.klT.needsUpdate=!0),w.siP.geometry.groups=M,w.siP.visible=M.length>0&&w.gotowe,w.siW){let y=[];w.d.obiekty.forEach((b,z)=>{if(!(this.bezScian&&this.bezScian.test(b.id))&&w.klD[4*z+1]===8&&w.klD[4*z]===3&&i[0]*w.kula[z][0]+i[1]*w.kula[z][1]+i[2]*w.kula[z][2]+i[3]>-w.kula[z][3]){let S=y[y.length-1];S&&S.start+S.count===b.t[0]?S.count+=b.t[1]:y.push({start:b.t[0],count:b.t[1],materialIndex:0})}}),w.siW.geometry.groups=y,w.siW.visible=y.length>0&&w.gotowe}}let c=i,h=e.cel,f=c[0]*h[0]+c[1]*h[1]+c[2]*h[2]+c[3],u=h.map((w,v)=>w-c[v]*f),m=Math.abs(c[2])<.9?[c[1],-c[0],0]:[0,c[2],-c[1]],d=Math.hypot(...m),x=m.map(w=>w/d),g=[c[1]*x[2]-c[2]*x[1],c[2]*x[0]-c[0]*x[2],c[0]*x[1]-c[1]*x[0]],p=620;this.uP.uS.value.set(...u),this.uP.uA.value.set(...x.map(w=>w*p)),this.uP.uB.value.set(...g.map(w=>w*p));let _=t.getClearColor(new Qt),A=t.getClearAlpha();if(t.setRenderTarget(this.rt),this.ok===void 0){let w=t.getContext();this.ok=w.checkFramebufferStatus(w.FRAMEBUFFER)===w.FRAMEBUFFER_COMPLETE}return this.ok&&(t.setClearColor(0,0),t.clear(),t.render(this.scena,e.kam)),t.setRenderTarget(null),t.setClearColor(_,A),this.ok}zwolnij(){this.rt.dispose(),this.matW.dispose(),this.mat.dispose(),this.matP.dispose(),this.matZ&&this.matZ.dispose(),this.plat.geometry.dispose();for(let t of this.siat)t.klT.dispose()}};var Ou=".996",mo=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),Ax=[[/^(macica|jajnik|jajowod|szyjka-mac)/,1],[/serc|przedsion|komory|pien-pluc|nerka/,1],[/^pluc/,.06],[/krezk|wiezadlo-szer|siec/,.035],[/watrob/,.17],[/zolad/,.2],[/jelit/,.1],[/okrezn|tasm|wyrost/,.16],[/grasic/,.1],[/sledz|trzust|dwunast|pecherz|przelyk|odbyt/,.3],[/nadnercz|jadro|najadrz|jajnik|macic|przewod|moczow|nasien|prostat/,.55],[/praci|cewk|pochw|jajowod/,.34]],Pu=/^(jadro|najadrze|pracie|prostata|pecherzyk-nas|nasieniowod|cewka-moczowa|moszna)/,ei=/^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka|zeby|chrzastka-nos|malzowina-uszna)/,Ti=/^(kreg-c|krazki-sz|zuchwa|kosc-gnykowa|chrzastka-(tarcz|pierszcz|piersc|nalewk)|tchawica|krtan)/,li=/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz|obojczyk)/,Bu=/^(kreg|krazki)/,ci=/^(serc|komory|przedsion|pien-pluc|pluc|watrob|zolad|sledz|jelit|okrezn|krezk|dwunast|trzust|nerka|nadner|przelyk|grasic|pecherz|tasmy|odbyt|wyrost|przewod|moczow|zyla)/,go=/^(zolad|jelit|okrezn|krezk|tasmy|watrob|pecherzyk|wyrost)/,Be=/^(kosc-(ramienna|promieniowa|lokciowa|lodeczkowata|ksiezycowata|trojgraniasta|grochowata|czworoboczna|glowkowata|haczykowata|srodrecza)|paliczek-reki)/,ac=Object.assign(/^(zakret|plat|placik|wyspa|istota-biala|cialo-modz|wzgorze|jadro|skorupa|galka|torebka|hipokamp|splot|podwzg|skrzyz|szyszynka)/,{mozg:!0}),Ex=[[/^t-gorna-mozdzku$/,[[/^namiot/,0],["M",1],[ac,.05],[ei,.045],[Ti,.06],["U",["kg","klatka","brzuch","miednica","kd"]],[/./,0]]],[/^t-(przednia|tylna)-mozgu$|^t-laczaca-przednia$/,[[/^namiot/,0],["M",1],["!mozg",0],[ei,.05],[Ti,.35]]],[/^t-(srodkowa-mozgu|naczyniowkowa)$/,[[/^namiot/,0],["M",1],[ei,.05]]],[/^(t-podstawna|t-laczaca-tylna|t-(gorna|dolna-przednia|dolna-tylna)-mozdzku|t-blednika|gg-do-mostu|kolo-tetnicze-mozgu)$/,[[/^namiot/,0],["M",1],[ei,.045],[Ti,.06],["U",["kg","klatka","brzuch","miednica","kd"]],[/./,0]]],[/^(t-rdzeniowa|gg-rdzeniowe|g-rdzeniowa)/,[["M",1],[ei,.05],[Bu,.1],[Ti,.05],[li,.06],[ci,0]]],[/^t-oczna$|srodkowa-siatkowki|^t-lzowa|rzeskowe|nadoczodolowa|^t-sitowa|powiekowe|nadbloczkowa|grzbietowa-nosa|oponowa-przednia|^gg-miesniowe$/,[["S",0],["T",.12],["!oko",0],["M",0],[/^(kosc-(czolowa|jarzmowa|nosowa|lzowa|ciemieniowa)|malzowina|zeby|zuchwa)/,.06],[/^(szczeka|kosc-(sitowa|klinowa|skroniowa|potyliczna|podniebienna)|lemiesz|malzowina)/,.07]]],[/^g-(miedzykomorowa-tylna|okalajaca)$/,[["T",.15],["P",["pien-plucny","luk-aorty"]],["U",["brzuch","miednica","kd","kg","glowa"]],["M",0],[/^(komory|przedsion|zyla-glowna)/,1],[/^(kreg|krazki|zebro|lopatka)/,.04],[/./,0]]],[/wiencowa|miedzykomorowa|^aorta-wstepujaca$|^pien-plucny$/,[["T",.22],["P",["pien-plucny"]],[li,.05],[/^(watrob|zolad)/,.05]]],[/^t-plucna/,[["T",.3],[li,.05],[/^(komory|przedsion)/,.22],[/^pluc/,.12]]],[/^aorta-piersiowa|^gg-(przelykowe|oskrzelowe|srodpiersiowe|osierdziowe)$|miedzyzebrow|podzebrow|przeponowe-gorne|grzbietowa$/,[[/^(serc|komory|przedsion|pien-pluc|zyla-glowna-g)/,.05]]],[/^luk-aorty$|^pien-ramienno/,[[/^(rekojesc|trzon-mostka|chrzastka-zebrowa-[123]$|obojczyk)/,.07]]],[/macicz|jajnik|pecherzow|pepkow|odbytnicza-srodkowa/,[["T",.5],["U",["kg"]],[Be,0],[/^(kosc-krzyzowa|krazki-ledz|odbytn|okrezn|jelit)/,.09]]],[/^(aorta-brzuszna|tt-ledzwiowe|t-krzyzowa|t-nadnerczowa|t-nerkowa|t-jadrowa)/,[["U",["kg"]],[Be,0],[go,.04]]]],sc=/^kosc-(czolowa|ciemieniowa)/,Iu=/^kosc-(skroniowa|klinowa|potyliczna|sitowa)/,er=/^(szczeka|zeby|zuchwa|kosc-(jarzmowa|nosowa|lzowa|podniebienna)|malzowina|lemiesz|chrzastki?-nos)/,Lu=/^(blona-przedr|dloniowy|dwuglowy-ram|glistowate-reki|kruczo|lokciowy|miedzykostne-(dlon|grzbietowe-reki)|nadgrzeb|naramienny|nawrotny|obly|odwodziciel-(dlugi|krotki)-kciuka|odwodziciel-palca-malego$|odwracacz|podgrzeb|podlopat|prostownik-(dlugi-kciuka|krotki-kciuka|lokciowy|palca|palcow|promien|wskaz)|przeciwst|przywodziciel-kciuka|ramienn|ramienno|troczek|trojglowy|zginacz-(dlugi-kciuka|gleboki|krotki-kciuka|krotki-palca-malego$|lokciowy|powierz|promien)|piersiowy)/,Du=/^(blizniaczy|brzuchaty|czworoboczny-(podeszwy|uda)|dwuglowy-uda|glistowate-stopy|gruszk|grzebien|krawiec|miedzykostne-(grzbietowe-stopy|podesz)|naprezacz-pow|obszerny|odwodziciel-(palca-malego-stopy|palucha)|pasmo|piszczelowy|plaszcz|podeszwowy|podkolanowy|polblon|polsci|posladkowy|prostownik-(dlugi|krotki)-(palcow|palucha)|prosty-uda|przywodziciel-(dlugi|krotki|najm|palucha|wielki)|sciegno-piet|smukly|strzalkowy|zaslaniacz|zginacz-(dlugi-palcow|dlugi-palucha|krotki-palca-malego-stopy|krotki-palcow|krotki-palucha)|wiezadlo-pach)/,zx=/^(mostkowo-obojczyk|mostkowo-gnyk|mostkowo-tarcz|lopatkowo-gnyk|tarczowo-gnyk|dwubrzusc|zuchwowo-gnyk|rylcowo-gnyk|zwacz|czworoboczny-zst|pochyly|dzwigacz-lop|platowaty-glowy|polkolcowy-glowy|slinianka-podz|chrzastka-(tarcz|piers)|pierscienno)/,kx=/^(zwacz|policzk|skroniowy|chrzastki-nosa|dwubrzusc|mostkowo-obojczyk|zuchwowo-gnyk)/,rc=/^(piersiowy-wiekszy|skosny-zewn|prosty-brzucha|zebaty-przedni|kresa|wiezadlo-pach|najszerszy|naramienny)/,Rx=[[/^z-(zatoka-strzalkowa-gorna|gorne-zyly-mozgu|srodkowa-powierzchowna-mozgu|splyw-zatok)$/,[["K",215],[/^namiot/,0],["M",1],[ei,.05],[er,.05],[Ti,.06]]],[/^z-(zatoka-(strzalkowa-dolna|prosta)|wielka-mozgu|gorne-mozdzku)$/,[["V",[84,6]],["K",200],[/^namiot/,.35],["M",1],["mozgL",0],[ac,1],[ei,.05],[er,.05],[Ti,.06]]],[/^z-wypustowa-(sutkowa|klykciowa)/,[["K",175],["S",0],["M",0],[sc,.045],[Iu,1],[er,.1],[Ti,.1]]],[/^z-(zatok(?!a-wienc)|splot-podstawny|blednika|splot-(otworu-owal|t-szyjnej|kanalu-podj)|kanalika-slimaka)/,[["V",[180,60]],["K",172],["S",0],["M",0],["U",["kg","klatka","brzuch","miednica","kd"]],[sc,.045],[Iu,1],[er,.1],[Ti,.1],[/./,.03]]],[/^z-(\w+-)+srodkoscia$|^z-wypustowa/,[["K",200],["M",0],[ei,.3]]],[/^z-(oczna-dolna|srodkowa-siatkowki)/,[["V",[70,14]],["K",92],["S",0],["T",.14],["!oko",0],["M",0],["U",["kg","klatka","brzuch","miednica","kd"]],[/^(prosty-boczny-oka|gruczol-lzowy|twardowka|naczyniowka)/,.22],[/^(rogowka|teczowka|soczewka|prosty-|skosny-|dzwigacz-powieki|nerw-wzrokowy|pierscien-sc)/,1],[/^kosc-(czolowa|jarzmowa|skroniowa|ciemieniowa)/,.05],[/^(szczeka|kosc-(klinowa|sitowa|lzowa|nosowa))/,.8],[/./,.03]]],[/^z-(oczna|sitowe|lzowa|nosowo-czolowa)/,[["V",[180,66]],["K",104],["S",0],["T",.14],["!oko",0],["M",0],["U",["kg","klatka","brzuch","miednica","kd"]],[/^(prosty-gorny-oka|skosny-gorny-oka|dzwigacz-powieki)/,.2],[/^(twardowka|rogowka|teczowka|naczyniowka|soczewka|prosty-|skosny-|gruczol-lzowy|nerw-wzrokowy|pierscien-sc)/,1],[sc,.04],[/^(szczeka|kosc-(jarzmowa|klinowa|sitowa|lzowa|nosowa))/,1],[/^kosc-(skroniowa|potyliczna)/,.35],[/./,.03]]],[/^z-(sploty-kregowe-wewn|trzonow-kregow|rdzeniowe|gg-rdzeniowe|miedzykregowe)/,[["T",.3],["M",1],["U",["kg","kd","brzuch","miednica"]],[ac,0],[/^(mozdzek|most|srodmozg|namiot)/,0],[ei,.05],[Bu,.16],[Ti,.08],[li,.05],[/^(lopatka|kosc-miedn)/,.08],[Be,.1],[ci,0]]],[/^z-(sploty-kregowe-zewn|splot-podpotyliczny|kregowa|szyjna-gleboka)/,[[/^(tchaw|krtan|chrzastka-(tarcz|piers)|przelyk)/,.1],[ci,0]]],[/^z-(zatoka-wienc|srodkowa-serca|mala-serca|tylna-komory|skosna-przed)/,[["T",.12],["U",["brzuch","miednica","kd","kg","glowa"]],["M",0],[/^(komory|przedsion|pien-pluc)/,1],[/^(kreg|krazki|zebro|lopatka)/,.04],[/./,0]]],[/^z-(wielka-serca|brzezna-lewa|przednie-serca|najmniejsze-serca)/,[["T",.16],[li,.05],[/^(komory|przedsion|pien-pluc)/,1],[/^(watrob|zolad|pluc)/,.03]]],[/^z-plucna/,[["T",.22],["P",["z-plucna-gorna-prawa","z-plucna-dolna-prawa","z-plucna-gorna-lewa","z-plucna-dolna-lewa"]],["U",["kg","brzuch","miednica","kd"]],["K",250],["M",0],[li,.05],[/^(kreg|krazki|lopatka)/,.05],[Be,0],[/^(watrob|zolad|sledz|jelit|okrezn|krezk|dwunast|trzust|nerka|nadner|pecherz|tasmy|przelyk|przewod|moczow|odbyt|wyrost|nasien|prostat|praci|jadro|najadrz|cewk)/,0],[/^komory/,.35],[/^przedsion/,1],[/^pluc/,.22]]],[/^z-(nieparzysta|ledzwiowa-wst|miedzyzebrow|podzebrow|przelykowe|oskrzelowe|osierdziowe|srodpiersiowe|nk--)/,[[/^(komory|przedsion|pien-pluc)/,.05],[go,.04],[/^przepona/,.1]]],[/^z-(glowna-gorna|ramienno-glowowa|grasicze|rg--|tchawicze|tarczowe-najn|osierdziowo)/,[[/^(rekojesc|trzon-mostka|chrzastka-zebrowa-[123]$|obojczyk)/,.07]]],[/^z-(piersiowe-wewn|nabrzuszne-gorne|miesniowo-przep)/,[[/^(komory|przedsion|pien-pluc)/,.25]]],[/^z-(wrotna|krezkowa-(gorna|dolna)|sledzionowa)$/,[["Z",["z-wrotna--g-prawa","z-watrobowe"]],["T",.45],["P",["z-watrobowe","z-glowna-dolna"]],["U",["kg","kd","miednica"]],[Be,0],[/^watrob/,1.9],[/^(nerka|nadner)/,.35],[li,.1],[/^(serc|komory|przedsion)/,.6]]],[/^z-(wrotna|krezkowa|sledzionowa|zoladk|przedodzw|pecherzykowa|tdg|trzustkowo|km-g|sl--|jelita|kretniczo|wyrostka|okreznicza|esicze|odbytnicza-gorna)/,[["T",.45],["P",["z-watrobowe","z-glowna-dolna"]],["U",["kg","kd","miednica"]],[Be,0],[/^watrob/,1.9],[/^(nerka|nadner)/,.35],[li,.1],[/^(serc|komory|przedsion)/,.6]]],[/^z-przypepkowe/,[["W",[[rc,.28]]],["T",.45],[/^watrob/,.8]]],[/^z-watrobowe/,[["U",["kg"]],[Be,0],[/^watrob/,.62],[/^(zolad|jelit|okrezn|krezk|tasmy)/,.1],[li,.12]]],[/^z-(maciczne|splot-(macicz|pochw|pecherz|stercz|odbytn|krzyz)|pecherzowe|odbytnicze-(srod|dolne)|krzyzow)/,[["T",.5],["U",["kg"]],[Be,0],[/^(kosc-krzyzowa|krazki-ledz|okrezn|jelit)/,.1]]],[/^z-(jadrowa|splot-wicio)/,[["U",["kg"]],[Be,0],[go,.04]]],[/^z-(glowna-dolna|ledzwiowe|nerkowa|nadnerczowa|przeponowe)/,[["U",["kg"]],[Be,0],[go,.04]]],[/^z-(odpromieniowa|posrodkowa|odlokciowa|luk-grzbietowy-srodrecza|siec-grzbietowa-reki|grzbietowe-(srodrecza|palcow-reki)|miedzyglowowe-reki)/,[["W",[[Lu,1]]],["T",.4],[ci,0]]],[/^z-(odpiszczelowa|odstrzalkowa|udowo-podkol|brzezna|siec-piet|luk-grzbietowy-stopy|grzbietowe-(srodstopia|palcow-stopy)|miedzyglowowe-stopy)/,[["W",[[Du,1]]],["T",.4],["U",["kg"]],[Be,0],[ci,0]]],[/^z-(nabrzuszna-powierz|okalajaca-biodro-pow|sromowe-zewn|grzbietowe-powierz)/,[["W",[[rc,1],[Du,1]]],["T",.5],["U",["kg"]],[Be,0]]],[/^z-(piersiowo-nabrz|zebrowo-pach|splot-otoczki|piersiowa-boczna)/,[["W",[[rc,1],[Lu,.5]]],["T",.4]]],[/^z-(szyjna-(zewn|przed)|luk-zylny-szyi|uszna-tylna|potyliczna|nadlopatkowa|poprzeczne-szyi)/,[["W",[[zx,1]]],["T",.4]]],[/^z-(twarzowa|katowa|powiekowe|nosowe|wargowe|podbrodkowa|nadocz|nadblo|skroniowe-pow|skroniowa-sr|poprzeczna-tw|przeduszne|przyusznicze|gleboka-twarzy|zazuchwowa|podniebienna-z)/,[["W",[[kx,1]]],["T",.4]]]],Nu={kg:[["T",.5],[ci,0]],kd:[["T",.5],["U",["kg"]],[Be,0],[ci,0]],miednica:[["T",.6],["U",["kg"]],[Be,0]],brzuch:[["U",["kg"]],[Be,0]]},Cx=s=>(s.g==="kosc"||s.g==="chrzastka")&&s.mat!=="zab"&&!ei.test(s.id)&&!Ti.test(s.id),Px=[[/^z-(wrotna|watrobowe|przypep)/,/watrob/],[/^z-(tdg|trzustkowo|km-g|sl--)/,/trzust|dwunast/],[/^z-(zoladkowo-siec|zoladkowa|przedodzw)/,/zolad/],[/^z-splot-tarcz|^z-tarczow/,/tarczyc/],[/^z-splot-stercz/,/prostat/],[/^z-splot-pecherz/,/pecherz-m/],[/^z-splot-macicz|^z-maciczne/,/macic|jajowod/],[/^z-splot-pochw/,/pochw/],[/^z-splot-wicio/,/jadro|najadrz|jajnik/],[/sledzion|zoladkowe-krot/,/sledz/],[/watrobow/,/watrob/],[/pecherzykow/,/pecherzyk-z/],[/zoladkow/,/zolad/],[/trzustk|zoladkowo-dwun/,/trzust|dwunast/],[/krezkowa-gorna|jelita/,/jelit/],[/okrez|krezkowa-dolna|esicz/,/okrezn/],[/wyrostk/,/wyrost/],[/odbytn/,/odbyt/],[/nadnercz/,/nadnercz/],[/nerkow/,/nerka/],[/jadrow|dzwigacz/,/jadro|najadrz|jajnik/],[/^t-pecherzowa|gg-pecherz|pepkow/,/pecherz-m/],[/nasieniow|macicz/,/nasien|macic|jajowod/],[/pracia|cewk/,/praci|cewk/],[/tarczow/,/tarczyc/],[/przelyk/,/przelyk/],[/oskrzel/,/pluc|oskrz|tchaw/],[/grasic/,/grasic/],[/przepon/,/przepon/],[/^t-jezyk|grzbietowe-jez|gleboka-jez|podjezyk/,/jezyk|podjezyk/],[/krtan/,/krtan/]],Ix=/^(komory|przedsion|pien-pluc|nerka|macica|szyjka-mac|jajnik|jajowod)/,Lx=[[/^(tarczyca|grasica|przelyk)/,.05],[/^jezyk/,.3],[/^(slinianka|gruczol)/,.1],[/^pluc/,.3],[/^(tchaw|krta|oskrz|nalewk|naglosn)/,1],[/serc|przedsion|komory|pien-pluc/,.1],[/^watrob/,.05],[/./,.03]],Dx=s=>{if(s.g==="mozg"||s.g==="oko")return 1;for(let[t,e]of Ax)if(t.test(s.id))return e;return .5},Nx=[[/^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka|zeby|zuchwa)/,.13],[/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,.085],[/^(obojczyk|kosc-gnykowa)/,.3],[/^lopatka/,.22],[/^(kreg-c|krazki-sz)/,.3],[/^(kreg-th|krazki-pier)/,.38],[/^(kreg-l|krazki-l|kosc-krzyz)/,.34],[/^kosc-miedn/,.26],[/./,.3]],Ux={nos:[[["M",1],[/^(zuchwa|zeby)/,1],[/^kreg-c/,1],[/^krazki-sz/,1],[ei,1],[/^(kosc-gnykowa|jezyk)/,1],[li,.1],[ci,0]],[["M",0],[ei,.1],[er,.1],[Ti,.06],[li,.06],[ci,0],[/^(tarczyca|jezyk|slinian)/,0]]],krtan:[[["M",0],[/^(kosc-gnykowa|kreg-c|krazki-sz|jezyk|zuchwa)/,1],[ei,.12],[/^zeby/,.5],[li,.06],[/^tarczyca/,1],[ci,0]],[["M",0],[/^kosc-gnykowa/,.55],[/^(kreg-c|krazki-sz)/,.1],[ei,.05],[/^(zuchwa|zeby)/,.05],[li,.06],[ci,0],[/^(tarczyca|jezyk|slinian)/,0]]],klatka:[[["M",0],[/^(kreg|krazki|zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,1],[/^(serc|komory|przedsion|pien-pluc|przelyk)/,1],[/^przepona/,1],[/^(watrob|zolad|sledz)/,1],[Be,0],[ci,0],[/^(tarczyca|jezyk|slinian)/,0]],[["M",0],[/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,.055],[/^(kreg|krazki)/,.22],[/^(lopatka|obojczyk)/,.06],[Be,0],[/^(serc|komory|przedsion)/,.09],[ci,0],[/^(tarczyca|jezyk|slinian)/,0]]]},Uu=ao+ec+"uniform highp sampler2D uPrzT;"+oo,Gu="if(uTnM>.5&&(vNt<.6||vNt>.7)&&dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;if(uTnM>.5&&vNt<.5){float ho=textureLod(uPrzT,gl_FragCoord.xy/uSoczE,0.).a;if(ho>4.&&ho<32.)discard;}",Fx="if(uTnM>.5&&dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;{float soB=uSkK.y*vSt.x;if(soB>.004){kolor=mix(kolor,oswietl(vec3(.60,.33,.235)*mix(.72,1.,vSw.x),N,V,vSw.x,vSw.y,.52,.035,vec3(.42,.07,.03),.30),min(1.,soB*1.6));alfa=max(alfa*uSkK.x,soB);}else alfa*=uSkK.x;}if(alfa<.004)discard;",Ox="alfa=1.;",Bx=`if(!gl_FrontFacing)discard;${Gu}float soT0=vNt>.5?1.:soczewka(vPk);if(vSt.x*soT0<${Ou})discard;`,Gx=Gu+`float soT=vNt>.5?1.:soczewka(vPk);if(vSt.x<.99)soT=mix(.40,1.,soT);if(vSt.x*soT>=${Ou}||vSt.x<.004)discard;`,Fu=(s,t)=>(s.fragmentShader=s.fragmentShader.replace("void main(){","void main(){"+t),s),Vx="float soW=alfa*(vSt.x>.99?mix(.17,1.,soT):soT);{float soF=1.-abs(dot(normalize(N),normalize(vPk)));float soG=uSzklo*(.05+.95*soF*soF*soF)*min(1.,alfa*3.);alfa=max(soW,max(soG*(1.-soW),0.));}if(alfa<.012)discard;",xo=class{constructor(t,e){this.socz=t,this.pelne=new be,this.szklo=new be,this.skora=new be,this.gleb=new be;for(let n of[this.pelne,this.szklo,this.skora,this.gleb])n.matrixWorldAutoUpdate=!1;let i=n=>({uniformy:t.u,frag:Uu,alfa:n});this.M1=Js(Qs,{motyw:e,wstawki:i(Ox)}),this.M2=Js(Qs,{motyw:e,wstawki:i(Vx),przezroczyste:!0,tekstura:this.M1.wspolne&&this.M1.wspolne.tSzum&&this.M1.wspolne.tSzum.value}),this.uSk={value:new Gt(1,0)},this.M3=Js(Qs,{motyw:e,wstawki:{uniformy:{uSkK:this.uSk,uTnK:t.u.uTnK,uTnM:t.u.uTnM},frag:"uniform vec2 uSkK;"+ec,alfa:Fx},tekstura:this.M1.wspolne&&this.M1.wspolne.tSzum&&this.M1.wspolne.tSzum.value}),this.prz=new po(t),t.u.uPrzT.value=this.prz.rt.texture,this.prz.motyw(e,e,0),this.paczki=[],this.war={skora:1,miesnie:1,kosci:1,narzady:1,zyly:0},this.gl=.75,this.plec="m",this.mSk=1,this.aSk=-1,this.trojkaty=0,this.zenskie=new Set,this.matG=new we({glslVersion:Se,uniforms:{...t.u,uAl:{value:null},uZ:{value:new Gt(1,2)}},side:ke,vertexShader:"precision highp float;in vec3 position;in float aNr;uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uAl;out vec3 vPk;out float vA;out float vT;void main(){vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vec2 q=texelFetch(uAl,ivec2(int(aNr+.5),0),0).rg;vA=q.x;vT=q.y;gl_Position=vA<.6?vec4(2.,2.,2.,1.):projectionMatrix*c;}",fragmentShader:`precision highp float;in vec3 vPk;in float vA;in float vT;out vec4 w;uniform vec2 uZ;${Uu}void main(){if(vT<.5&&soczewka(vPk)<.5)discard;if(uTnM>.5&&(vT<.6||vT>.7)&&dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;float z=clamp((-vPk.z-uZ.x)/(uZ.y-uZ.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e-=e.yzz*vec3(1./255.,1./255.,0.);w=vec4(e,1.);}`})}dodajOdd(t,e,i){let n=a=>({chrzastka:"chrzastka",miesien:"miesien",kosc:"kosc",wiezadlo:"wiezadlo",sciegno:"wiezadlo",blona:"blona",przewod:"jama",jama:"jama",obszar:"obszar",gruczol:"gruczol",pluco:"plat1"})[a]||"sluzowka";for(let a of t.obiekty){a.odd=!0,a.wpis=i.has(a.id+"|"+a.str),a.bar=i.get(a.id+"|"+a.str)||n(a.mat),mn[a.bar]||(a.bar="sluzowka"),a.id==="o-jama-srodpiersiowa-tylna"&&(a.bar="jama2"),a.mat==="gruczol"&&a.bar==="sluzowka"&&(a.bar="gruczol");let o=t.wl&&a.mat==="miesien";a.mat=a.bar==="kosc"?"kosc":a.bar==="miesien"&&o?"miesien":"narzad",a.krO=0}let r=this.dodaj(t,e);return r.odd=!0,r.poz=r.d.geo.attributes.position.array,r.idx=r.d.geo.index.array,this.barwyO(...this.mO||["noc","noc",0]),r}barwyO(t,e=t,i=0){let n=!this.mO||(this.mO[2]<.5?this.mO[0]:this.mO[1])!==(i<.5?t:e);this.mO=i<.5?[t,e,i]:[e,e,0],n&&this.ukl==="o"&&this.przelicz(),this.prz.motyw(t,e,i);let r=o=>o==="noc"?0:1,a=o=>[1,3,5].map(l=>parseInt(o.slice(l,l+2),16));for(let o of this.paczki)if(o.d.obiekty[0]&&o.d.obiekty[0].odd){let l=o.s1.dane,c=o.d.obiekty.length;o.d.obiekty.forEach((h,f)=>{let u=mn[h.bar],m=a(u[r(t)]),d=a(u[r(e)]),x=4*(c+f);for(let g=0;g<3;g++)l[x+g]=Math.round(m[g]+(d[g]-m[g])*i);l[x+3]=u[2]}),o.s1.odswiez()}}celO(t,e,i,n=0){let r=t.d.obiekty[e];r.krO!==i&&(r.krO=i,t.cel[e]=this.waga(r),this.zmiana=!0),r.blO!==n&&(r.blO=n,t.s1.ustaw(e,{blask:n}),t.s1.odswiez(),this.zmiana=!0)}scenaO(t,e,i,n){if(t!==(this.scK||null)){if(this.scK=t,this.scNr=(this.scNr||0)+1,this.mozg=!1,this.tlumK=1,this.bezSocz=!0,this.szkloPod=!1,this.tloN=this.bezOk=this.kadrZ=this.widokSc=null,this.kadrMin=0,this.sc=null,t){let r=!!(e&&e.tnij),a=l=>new RegExp("^("+[].concat(l).map(c=>String(c).replace(/[^\w-]/g,"")).join("|")+")"),o=[];e&&e.ukryj&&e.ukryj.length&&o.push([a(e.ukryj),0]),e&&e.szklo&&e.szklo.length&&o.push([a(e.szklo),.09]),o.push(...Ux[n==="nos"||n==="krtan"?n:"klatka"][r?0:1]),this.sc={reg:o,str:i||"S",W:null,tnie:r},this.mozg=o.some(l=>l[0]==="M"&&l[1]),e&&e.mm&&(this.kadrMin=e.mm),e&&e.widok&&(this.widokSc=[e.widok[0],e.widok[1]])}this.przelicz()}}dodaj(t,e){let i=t.geo=Ql(Qs,t);{let _=i.attributes.aSw;if(_){for(let A of t.obiekty)if(A.id==="skora-krocze"&&A.plec==="k")for(let w=A.w[0];w<A.w[0]+A.w[1];w++)_.array[4*w]+=(236-_.array[4*w])*.85,_.array[4*w+1]+=(150-_.array[4*w+1])*.6,_.array[4*w+2]=128}}let n=i.userData.maty,r=new Set(t.obiekty.filter(_=>_.g==="skora").map(_=>_.mat)),a=(_,A,w)=>{let v=new ge;for(let y in _.attributes)v.setAttribute(y,_.attributes[y]);v.setIndex(_.index),v.groups=w,v.boundingSphere=new ri(new X(0,-90,780),1400);let M=new pe(v,A);return M.frustumCulled=!1,M.matrixAutoUpdate=!1,M},o=i.groups.map(_=>({..._})),l=this.M1.lista(t),c=this.M2.lista(t);for(let _ of l)Fu(_,Bx),_.side===Fe&&(_.fragmentShader=_.fragmentShader.replace("if(!gl_FrontFacing)discard;",""));for(let _ of c)Fu(_,Gx),_.transparent=!0,_.depthWrite=!1,_.side=Fe;let h={d:t,nazwa:e,wiek:0,s1:this.M1.stan(t),s2:this.M2.stan(t),alfa:new Float32Array(t.obiekty.length).fill(-1),cel:new Float32Array(t.obiekty.length),kula:t.obiekty.map(_=>_.b),mi:t.obiekty.map(_=>n.indexOf(_.mat)),sk:t.obiekty.map(_=>_.g==="skora")};h.siat=a(i,l,[]),this.pelne.add(h.siat);let f=o.filter(_=>r.has(n[_.materialIndex]));if(f.length){let _=this.M3.lista(t);for(let A of f){let w=_[A.materialIndex];w.polygonOffset=!0}this.matSk=f.map(A=>_[A.materialIndex]),this.M3.stan(t),h.s3=this.M3.stan(t),h.sko=a(i,_,f),this.skora.add(h.sko),h.sko0=a(i,_,f),h.sko0.renderOrder=-1,h.sko0.onBeforeRender=(A,w,v,M,y)=>{y.colorWrite=!1,y.depthWrite=!0},h.sko.onBeforeRender=(A,w,v,M,y)=>{y.colorWrite=!0,y.depthWrite=!1,y.depthFunc=ji},this.skora.add(h.sko0),this.sko0=h.sko0;for(let A of f){let w=_[A.materialIndex];w.transparent=!0,w.depthWrite=!1}}let u=(_,A,w,v,M)=>{M.colorWrite=!1,M.depthWrite=!0},m=(_,A,w,v,M)=>{M.colorWrite=!0,M.depthWrite=!1,M.depthFunc=ji};h.sz=[0,1,2,3,4].map(_=>{let A=a(i,c,[]);return A.renderOrder=_+1,A.onBeforeRender=_===0||_===2?u:m,this.szklo.add(A),A});let d=t.obiekty.map(_=>_.odd||_.g==="mozg"||_.g==="oko"||Ix.test(_.id)),x=h.al=new Qe(new Uint8Array(2*t.obiekty.length),t.obiekty.length,1,pi);x.unpackAlignment=1,h.nt=d,d.forEach((_,A)=>{x.image.data[2*A+1]=_?255:0,h.s1.ustaw(A,{nt:_}),h.s2.ustaw(A,{nt:_})}),h.s1.odswiez(),h.s2.odswiez(),x.needsUpdate=!0;let g=new ge;g.setAttribute("position",i.attributes.position),g.setAttribute("aNr",new ae(t.nr,1)),g.setIndex(i.index),g.groups=[];let p=new pe(g,[this.matG]);p.frustumCulled=!1,p.matrixAutoUpdate=!1,p.onBeforeRender=()=>{this.matG.uniforms.uAl.value=x,this.matG.uniformsNeedUpdate=!0},this.gleb.add(p),h.sg=p,this.prz.dodaj(h,i,t.nr),this.trojkaty+=t.idx.length/3;for(let _ of t.obiekty)_.plec==="k"&&this.zenskie.add(_.id);return this.paczki.push(h),this.kc&&(this.kc=!1,this.kosciCale(!0)),t.poz=t.nor=t.ao=null,this.przelicz(),h}uklad(t,e,i){this.ukl=t,this.bezPnia=!!e,this.bezZgg=!!i;for(let n of this.paczki)for(let r of n.d.obiekty)r.kr=void 0;this.przelicz()}waga(t){if(t.odd)return this.ukl==="o"?t.krO:0;if(this.ukl==="o"&&this.sc&&this.sc.tnie&&t.g!=="skora"){let n=this.zasada(t);if(n!=null)return this.wylaczony(t)?0:n>=.35?Math.min(1,n):Math.min(n,this.waga0(t))}let e=this.waga0(t);if(this.ukl==="o"&&e&&(this.sc?this.zasada(t):null)==null&&(t.g==="kosc"||t.g==="chrzastka")){let r=Nx.find(([a])=>a.test(t.id));r&&(e*=Math.min(1,r[1]*(this.mO&&this.mO[2]<.5&&this.mO[0]==="dzien"?1.7:1)))}if(this.sc&&this.sc.W&&(t.g==="miesien"||t.g==="sciegno"||t.g==="chrzastka"&&t.gleb<2)&&e<1&&this.gl<=.97){for(let[n,r]of this.sc.W)if(n.test(t.id)){e=Math.max(e,r);break}}if(!this.sc||!e)return e;let i=this.zasada(t);return i==="w"?Math.max(e,.5):i==null?e:e*i}zasada(t){if(t.mnN===this.scNr)return t.mn;t.mnN=this.scNr;let{reg:e,str:i}=this.sc,n=null;for(let[r,a]of e)if(!(r==="T"||r==="S"||r==="P"||r==="U"||r==="W"||r==="K"||r==="Z"||r==="V")){if(r==="!oko"){if(t.g==="oko"&&t.str!=="S"&&i!=="S"&&t.str!==i){n=a;break}continue}if(r==="M")t.g==="mozg"&&(n=a);else if(r==="mozgL"){if(t.g==="mozg"&&t.str==="L"){n=a;break}}else if(r==="!mozg"){if(t.g==="mozg"&&t.str!=="S"&&i!=="S"&&t.str!==i){n=a;break}}else if((r.mozg?t.g==="mozg":t.g!=="mozg"||t.id[0]==="n")&&r.test(t.id)){n=a;break}}return t.mn=n}wylaczony(t){let e=this.plec==="k";return!!(this.dubO&&this.ukl==="o"&&this.dubO.test(t.id)||this.bezPnia&&t.id==="pien-plucny"||this.bezZgg&&t.id==="zyla-glowna-gorna"||t.plec&&t.plec!==this.plec||e&&t.plec!=="k"&&t.g!=="zenskie"&&(this.zenskie.has(t.id)||Pu.test(t.id))||!e&&t.g==="zenskie")}waga0(t){if(this.dubO&&this.ukl==="o"&&this.dubO.test(t.id)||this.bezPnia&&t.id==="pien-plucny"||this.bezZgg&&t.id==="zyla-glowna-gorna")return 0;let e=this.gl,i=this.war,n=1-mo(.27,.48,e),r=1-mo(.52,.73,e),a=1-mo(.77,.98,e),o=this.plec==="k";if(t.plec&&t.plec!==this.plec||o&&t.plec!=="k"&&t.g!=="zenskie"&&(this.zenskie.has(t.id)||Pu.test(t.id)))return 0;switch(t.g){case"skora":return i.skora;case"miesien":case"sciegno":return(t.gleb>1?r:n)*i.miesnie;case"chrzastka":if(t.gleb<2)return n*i.miesnie;case"kosc":return a*i.kosci;case"oko":return Math.min(1,i.narzady)*a*(this.oczy||i.narzady>1?1:1-mo(.04,.22,e));case"zyla":return a*(i.zyly||0);case"zenskie":if(this.plec!=="k")return 0;default:{let l=t.kr;if(l==null){let h=this.ukl==="o"&&Lx.find(([f])=>f.test(t.id));l=t.kr=h?h[1]:Dx(t)}let c=i.narzady;return l<.5&&this.wazny&&this.wazny.test(t.id)&&(l=.5),a*(c<=1?c*l:l+(Math.min(2,c)-1)*(1-l))}}}scena(t,e,i){let n=t&&((/^z-/.test(t)?Rx:Ex).find(([u])=>u.test(t))||Nu[i]&&[null,Nu[i]]),r=n?t+e:null;if(r===(this.scK||null))return;this.scK=r,this.scNr=(this.scNr||0)+1;{let u=n&&n[1].find(m=>m[0]==="W");this.sc=n?{reg:n[1],str:e,W:u?u[1]:null}:null}this.mozg=!!(n&&n[1].some(u=>u[0]==="M"));let a=n&&n[1].find(u=>u[0]==="T");this.tlumK=a?a[1]:1,this.bezSocz=!!(n&&n[1].some(u=>u[0]==="S")),this.szkloPod=!!(n&&n[1].some(u=>u[0].test&&u[1]>1.5));let o=n&&n[1].find(u=>u[0]==="P");this.tloN=o?o[1]:null;let l=n&&n[1].find(u=>u[0]==="U");this.bezOk=l?l[1]:null;let c=n&&n[1].find(u=>u[0]==="K");this.kadrMin=c?c[1]:0;let h=n&&n[1].find(u=>u[0]==="Z");this.kadrZ=h?h[1]:null;let f=n&&n[1].find(u=>u[0]==="V");this.widokSc=f?[e==="P"&&f[1][0]%180?-f[1][0]:f[1][0],f[1][1]]:null,this.przelicz()}blask(t,e=0){if(!t){if(!this.bly)return;for(let[i,n]of this.bly.values())i.s1.ustaw(n,{blask:0}),i.s2.ustaw(n,{blask:0,alfa:Math.max(0,i.alfa[n])}),i.s1.odswiez(),i.s2.odswiez();this.bly=null;return}this.bly||(this.bly=new Map);for(let i of this.paczki){let n=!1;i.d.obiekty.forEach((r,a)=>{if(!t.test(r.id))return;let o=i.nazwa+a;if(!this.bly.has(o)&&e<.01)return;this.bly.set(o,[i,a]);let l=Math.max(0,i.alfa[a]);i.s1.ustaw(a,{blask:e}),i.s2.ustaw(a,l>.02&&l<.95?{blask:e,alfa:Math.min(.92,l+.42*e)}:{blask:e}),n=!0}),n&&(i.s1.odswiez(),i.s2.odswiez())}}kosciCale(t){if(t!==!!this.kc){this.kc=t;for(let e of this.paczki)e.d.obiekty.forEach((i,n)=>{Cx(i)&&(e.al.image.data[2*n+1]=t?255:0,e.s1.ustaw(n,{nt:t}),e.s2.ustaw(n,{nt:t}))}),e.s1.odswiez(),e.s2.odswiez(),e.al.needsUpdate=!0}}narzadDla(t){let e=t&&Px.find(([n])=>n.test(t)),i=e?e[1]:null;i!==(this.wazny||null)&&(this.wazny=i,this.przelicz())}przelicz(){for(let t of this.paczki)t.d.obiekty.forEach((e,i)=>{t.cel[i]=this.waga(e)});this.zmiana=!0}krok(t,e){if(!this.zmiana)return!1;let i=e?1:1-Math.exp(-t/95),n=!1;for(let r of this.paczki){let a=!1;if(r.gotowe)r.wiek+=t;else if(!e){n=!0;continue}for(let o=0;o<r.cel.length;o++){let l=r.alfa[o],c=r.cel[o];l!==c&&(l<0&&(l=0),l+=(c-l)*(r.wiek<900?Math.min(i,t/420):i),Math.abs(c-l)<.004?l=c:n=!0,r.alfa[o]=l,a=!0,r.s1.ustaw(o,{alfa:l}),r.s2.ustaw(o,{alfa:l}),r.s3&&r.s3.ustaw(o,{alfa:l}),r.al.image.data[2*o]=Math.round(l*255))}a&&(r.s1.odswiez(),r.s2.odswiez(),r.s3&&r.s3.odswiez(),r.al.needsUpdate=!0)}return this.zmiana=n,!0}odsiej(t,e){let i=this.socz.lista,n=[],r=[],a=i.length>40?Math.ceil(i.length/40):1;if(this.socz.sila>.002)for(let h=0;h<i.length;h+=a){let f=i[h];f.sila<.002||(t.rzut(f.x,f.y,f.z,r),n.push([r[0],r[1],f.R+(a>1?f.R*.5:0),r[2]+4]))}let o=new ri,l=this.socz.sila>.002||this.waga({g:"kosc"})<.996,c=0;for(let h of this.paczki){if(!h.gotowe){h.siat.visible=h.sg.visible=!1;for(let d of h.sz)d.visible=!1;h.sko&&(h.sko.visible=!1);continue}h.sko&&(h.sko.visible=!0);let f=[[],[],[]],u=[],m=0;for(let d=0;d<h.alfa.length;d++){let x=h.alfa[d];if(x<.004||h.sk[d])continue;let g=h.kula[d],p=h.d.obiekty[d];o.center.set(g[0],g[1],g[2]),o.radius=g[3];let _=e.intersectsSphere(o);if(x>=.996&&_&&(l||this.mozg||p.g!=="mozg")){let y=u[u.length-1],b=y?p.t[0]-y.start-y.count:0;y&&b>=0&&b<=m&&y.materialIndex===h.mi[d]?y.count=p.t[0]+p.t[1]-y.start:u.push({start:p.t[0],count:p.t[1],materialIndex:h.mi[d]})}if(!_)continue;let A=x<.996;if(!A&&n.length){t.rzut(g[0],g[1],g[2],r);let y=g[3]*t.f/Math.max(1,r[2]),b=r[2]-g[3];for(let z of n)if(b<z[3]&&Math.hypot(r[0]-z[0],r[1]-z[1])<y+z[2]){A=!0;break}}if(!A)continue;let w=p,v=f[x<.06?2:x<.25?1:0],M=v[v.length-1];M&&M.start+M.count===w.t[0]&&M.materialIndex===h.mi[d]?M.count+=w.t[1]:v.push({start:w.t[0],count:w.t[1],materialIndex:h.mi[d]})}h.siat.geometry.groups=u,h.siat.visible=u.length>0,h.sg.geometry.groups=u.map(d=>({start:d.start,count:d.count,materialIndex:0})),h.sg.visible=u.length>0,h.sz.forEach((d,x)=>{let g=f[x>>1];d.geometry.groups=g,d.visible=g.length>0,c+=g.length})}if(this.jestSzklo=c>0,this.sko0){this.sko0.visible=this.uSk.value.y>.004;let h=t.near,f=t.far,u=-6*h*f/((f-h)*t.D*t.D)*16777216;for(let m of this.matSk)m.polygonOffsetUnits=this.sko0.visible?u:0,m.polygonOffsetFactor=0}}motyw(...t){this.barwyO(...t),this.M1.motyw(...t),this.M2.motyw(...t),this.M3.motyw(...t)}zwolnij(){for(let t of[this.pelne,this.szklo,this.skora,this.gleb])t.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material)for(let i of[].concat(e.material))i.dispose()});this.prz.zwolnij();for(let t of this.paczki)t.al.dispose(),t.d.geo.dispose();this.matG.dispose()}};var yo=class{constructor(){this.rt=new Ie(4,4,{minFilter:re,magFilter:re,depthBuffer:!0,generateMipmaps:!1}),this.w=this.h=0,this.nr=0}rozmiar(t,e){let i=Math.min(1,300/Math.max(t,e));this.w=Math.max(8,Math.round(t*i)),this.h=Math.max(8,Math.round(e*i)),this.rt.setSize(this.w,this.h),this.buf=new Uint8Array(this.w*this.h*4),this.jest=!1}async licz(t,e,i,n){let r=++this.nr,a=[Math.max(i.near,i.D-1300),i.D+1300],o=n.u.uSoczE.value.clone();e.matG.uniforms.uZ.value.set(a[0],a[1]),n.u.uSoczE.value.set(this.w,this.h);let l=t.getClearColor(new Qt),c=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(),t.render(e.gleb,i.kam),n.u.uTnM.value>.5&&e.prz.ok&&e.prz.glebia(t,i,a,this.w,this.h),t.setRenderTarget(null),t.setClearColor(l,c),n.u.uSoczE.value.copy(o);let h=new Uint8Array(this.buf.length);try{await t.readRenderTargetPixelsAsync(this.rt,0,0,this.w,this.h,h)}catch{return!1}return r!==this.nr?!1:(this.buf=h,this.z=a,this.W=i.W,this.H=i.H,this.jest=!0,!0)}w_(t,e){if(!this.jest)return 1/0;let i=Math.floor(t/this.W*this.w),n=this.h-1-Math.floor(e/this.H*this.h);if(i<0||n<0||i>=this.w||n>=this.h)return 1/0;let r=(n*this.w+i)*4,a=this.buf;return a[r+3]?this.z[0]+(a[r]/255+a[r+1]/65025+a[r+2]/16581375)*(this.z[1]-this.z[0]):1/0}zwolnij(){this.rt.dispose()}};var Hx="vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}",_o=class{constructor(){this.scena=new be,this.scena.matrixWorldAutoUpdate=!1;let t=this.u={uA:{value:new X},uB:{value:new X},uS:{value:new ue(.5,.5,1,1)},uP:{value:new X},uPm:{value:.2},uC:{value:.5},uZ:{value:1},uPc:{value:0}},e=new ge;e.setAttribute("position",new ae(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m1=new we({glslVersion:Se,uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;in vec2 v;out vec4 w;uniform vec3 uA,uB;uniform vec4 uS;uniform float uPc;${Hx}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=(v-uS.xy)*uS.zw;float r=length(d*vec2(1.,.82));float k=exp(-r*r*2.1);vec3 c=mix(uB,uA,k);c*=1.-uPc;w=vec4(sr(c)+(h(gl_FragCoord.xy)-.5)/200.,1.);}`});let i=new pe(e,this.m1);i.frustumCulled=!1,i.renderOrder=0;let n=new En(1700,1700);this.m2=new we({glslVersion:Se,uniforms:t,transparent:!0,depthWrite:!1,depthTest:!1,side:ke,vertexShader:"precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(position.x,position.y-70.,-80.,1.);}",fragmentShader:"precision highp float;in vec2 v;out vec4 w;uniform vec3 uP;uniform float uPm,uC,uZ,uPc;void main(){float r=length(v);vec2 q=vec2((abs(v.x)-92.)/72.,(v.y+36.)/150.);float ci=uC*(.72*exp(-dot(q,q)*1.35)+.42*exp(-r*r/68000.));float a=atan(v.y,v.x)*57.29578;float px=fwidth(r)+.001;float ob=smoothstep(1.6*px+.8,0.,abs(r-372.))+.5*smoothstep(1.3*px+.5,0.,abs(r-404.));float k=abs(fract(a/10.+.5)-.5)*10.*r/57.3,k9=abs(fract(a/90.+.5)-.5)*90.*r/57.3;float kr=smoothstep(px*1.2+.7,0.,k)*step(380.,r)*step(r,397.)*.75+smoothstep(px*1.4+1.5,0.,k9)*step(380.,r)*step(r,424.);float po=.10*exp(-r*r/210000.);float al=uPm*(ob+kr)+po*uPm*2.;al*=uZ;ci*=uZ;float A=al+ci*(1.-al);w=vec4(uP*al/max(A,1e-4),A*(1.-uPc));}"});let r=this.pod=new pe(n,this.m2);r.frustumCulled=!1,r.renderOrder=1;for(let a of[i,r])a.matrixAutoUpdate=!1,this.scena.add(a)}motyw(t,e=t,i=0){let n=(a,o=l=>l)=>{let l=ti(t[a]),c=ti(e[a]);return l.map((h,f)=>o(h+(c[f]-h)*i))},r=a=>t[a]+(e[a]-t[a])*i;this.u.uA.value.set(...n("tloA")),this.u.uB.value.set(...n("tloB")),this.u.uP.value.set(...n("podloga",a=>Math.pow(a,1/2.2))),this.u.uPm.value=r("podlogaMoc")*3.2,this.u.uC.value=r("cien")}ustaw(t){let e=t.m,i=Math.min(1,Math.max(0,(3-e)/1.4));this.u.uZ.value=i*i*(3-2*i),this.pod.visible=i>.01&&t.elw>-8;let n=Math.max(t.W,t.H)/Math.min(t.W,t.H);this.u.uS.value.set(t.cx/t.W,1-t.cy/t.H+.04,t.W>t.H?1.25*n*.72:1.25,t.W>t.H?1.25*.9:1*n*.72)}zwolnij(){this.m1.dispose(),this.m2.dispose(),this.scena.traverse(t=>t.geometry&&t.geometry.dispose())}};var Wx=/^gg?\. (prawa|lewa|głęboka|powierzchowna|przednia|tylna|środkowa|górna|dolna|wstępująca|zstępująca|uszna)$/,Xx=/^(część|brzeg|kąt|płytka|łuk|podstawa|powierzchnia|szczyt|róg|odnoga|gałąź|koniec|naczynia)( |$)/,tn=(s,t,e)=>Math.min(e,Math.max(t,s)),vo=class{constructor(t,e){this.S=e,this.el=document.createElement("div"),this.el.className="a3d-nap",this.pl=document.createElement("canvas"),this.pl.className="a3d-linie",this.c=this.pl.getContext("2d"),t.append(this.pl,this.el),this.m=new Map,this.tryb=!0,this.zak=null,this.t=1e9,this.o=[0,0,0],this.q=[0,0,0,0],this.lista=[],this.pusto=!0}rozmiar(t,e,i){this.mas=null,this.W=t,this.H=e,this.d=Math.min(i,2.5),this.pl.width=Math.round(t*this.d),this.pl.height=Math.round(e*this.d),this.t=1e9}wyczysc(){for(let t of this.m.values())t.e.remove();this.m.clear(),this.lista.length=0,this.zestaw=null,this.gen=null,this.kx={},this.t=1e9}odswiez(){for(let t of this.m.values())t.tekst=null;this.t=1e9}tresc(t,e=t.st){let i=this.S,n=!!(this.zak&&this.zak(t.id,t.str)),r=this.tryb==="numerki",a=n?"?":r?String(i.numer(t.id,t.str)):oc(i.nazwa(t.id,t.str)),o="a3d-n"+(n?" zak":r?" num":"")+(t.akt?" akt":"")+(t.rodz?" rodz":"")+(t.p>2&&!t.akt?" m2":"")+(e<0?" pr":"")+(t.tlo&&!r&&!n?" tlo":"");if(a!==t.tekst&&(t.e.textContent=a,t.tekst=a,t.w=0),o!==t.kl){let l=t.wid_;t.e.className=o+(l?" w":""),(!t.kl||Vu(o)!==Vu(t.kl))&&(t.w=0),t.kl=o}}mierz(t){if(!t.length)return;for(let i of t)i.e.style.width="";let e=t.map(i=>{let n=document.createRange();return n.selectNodeContents(i.e),[n.getBoundingClientRect().width,i.e.offsetWidth,i.e.offsetHeight,i.e.classList.contains("num")||i.e.classList.contains("zak")?0:parseFloat(getComputedStyle(i.e).paddingLeft)||0]});t.forEach((i,n)=>{let[r,a,o,l]=e[n];i.h=o,i.w=l?Math.min(a,Math.ceil(r+2*l+1)):a,i.w<a&&(i.e.style.width=i.w+"px")})}zaslonki(){let{S:t,o:e,q:i}=this,{A:n,K:r,wz:a}=t,o=5,l=this.zx=Math.ceil(this.W/o),c=Math.ceil(this.H/o),h=l*c;(!this.zg||this.zg.length!==h)&&(this.zg=new Float32Array(h),this.zi=new Int32Array(h));let f=this.zg.fill(1e9),u=this.zi;for(let m of n.E){let d=m.nr,x=a[d];if(m.br||x<.5||t.przyg[d]>.5||t.ukryte(d)||(r.rzut(m.b[0],m.b[1],m.b[2],e),e[2]<r.near))continue;let g=r.f/e[2],p=m.r[0]*g,_=m.b[3]*g;if(p<2.4||e[0]+_<0||e[0]-_>this.W||e[1]+_<0||e[1]-_>this.H)continue;let A=m.dl*Math.min(1,x),w=Math.min(300,Math.ceil(A*g/Math.max(4,p*1.1)));for(let v=0;v<=w;v++){if(Ce(m,A*v/w,i),r.rzut(i[0],i[1],i[2],e),e[2]<r.near)continue;let M=Math.min(60,i[3]*r.f/e[2])*.9,y=Math.max(0,Math.floor((e[0]-M)/o)),b=Math.min(l-1,Math.floor((e[0]+M)/o)),z=Math.max(0,Math.floor((e[1]-M)/o)),S=Math.min(c-1,Math.floor((e[1]+M)/o));for(let k=z;k<=S;k++)for(let R=y;R<=b;R++){let I=k*l+R;e[2]<f[I]&&(f[I]=e[2],u[I]=d)}}}}bok(t,e,i,n,r){let a=this.S.K,o=Math.min(3,t.dl*.1),l=this.o2||(this.o2=[0,0,0]),c=this.q2||(this.q2=[0,0,0,0]);Ce(t,Math.max(0,e-o),c),a.rzut(c[0],c[1],c[2],l);let h=l[0],f=l[1];Ce(t,Math.min(t.dl,e+o),c),a.rzut(c[0],c[1],c[2],l);let u=l[0]-h,m=l[1]-f,d=Math.hypot(u,m)||1,x=i*n[3]*a.f/Math.max(1,r[2]);return r[0]-=m/d*x,r[1]+=u/d*x,r}podInnym(t,e,i,n,r){let a=Math.floor(e/5)*this.zx+Math.floor(t/5);if(!(this.zg[a]<i-Math.max(.8,n*.6)))return!1;let l=this.S.A.E[this.zi[a]];return l.id!==r.id&&l.rod!==r.nr&&r.rod!==l.nr}kandydaci(){let{S:t,o:e,q:i}=this,{A:n,K:r,wz:a}=t,o=this.W,l=this.H,c=r.marC,h=c.lewy+6,f=o-c.prawy-6,u=c.gora+8,m=l-c.dol-8,[d,x]=r.srodekEkranu(),g=this.R=new Map,p=Math.hypot(f-h,m-u)/2,_=t.okol?0:tn((1.75-r.m)/.5,0,1),A=13+36*tn((r.m-1.9)/2.2,0,1);t.A.odd&&t.punktyCiecia(t.tnO&&t.tnO.cel&&t.tnO.t>.98?t.tnO.v:null),this.zaslonki();for(let v of n.E){let M=v.nr;if(a[M]<.72||t.ukryte(M))continue;let y=t.priorytet(M);if(y<0||n.odd&&!t.wyb&&t.okO==="srodpiersie"&&!t.rozw&&/^o-plat-/.test(v.id))continue;let b=v.id+"|"+v.str,z=g.get(b);if(z||g.set(b,z={kl:b,id:v.id,str:v.str,p:v.p,dl:0,prio:y,pkt:[],st:0}),y>z.prio&&(z.prio=y),v.br&&!t.rola[M]&&!t.zlC[M]&&t.najN!==M&&v.pk.d.obiekty[v.ob].krO<.04&&!t.scOk)continue;if(v.br||v.pier){let R=v.pier?1:v.n;z.dl+=2*v.b[3]*r.skala;let I=0,B=v.pier?Math.max(1,Math.floor(v.n/6)):1;for(let U=0;U<v.n;U+=B){if(r.rzut(v.P[3*U],v.P[3*U+1],v.P[3*U+2],e),e[0]<=h||e[0]>=f||e[1]<=u||e[1]>=m||e[2]<r.near||t.poCieciu(v.P[3*U],v.P[3*U+1],v.P[3*U+2]))continue;I++;let H=(v.br?t.zaslonB(v,U,e):t.zaslon(e,1))||this.przykryte(e[0],e[1]);r.rzut(v.b[0],v.b[1],v.b[2],this.o3||(this.o3=[0,0,0]));let F=Math.min(1,Math.hypot(e[0]-this.o3[0],e[1]-this.o3[1])/Math.max(8,v.b[3]*r.skala)),P=!!v.nPrz&&U>=v.nPrz;P&&!H&&(z.prz=!0),z.pkt.push({n:M,s:v.pier?v.s[U]:U,f:P?.5:.5+(v.br?.34*Math.abs(F-.45):0)+(v.nPrz?.3:0),x:e[0],y:e[1],h:H,v:!1,b:0})}continue}let S=tn(Math.round(v.dl*r.skala/34),2,9),k=null;for(let R=0;R<=S;R++){let I=.12+.78*R/S,B=I*v.dl;Ce(v,B,i),r.rzut(i[0],i[1],i[2],e);let U=e[0]>h&&e[0]<f&&e[1]>u&&e[1]<m&&e[2]>r.near;if(k&&(U||k.w)&&(z.dl+=Math.hypot(e[0]-k.x,e[1]-k.y)),k={x:e[0],y:e[1],w:U},U){let H=t.zaslon(e,i[3])||this.przykryte(e[0],e[1])||t.A.odd&&t.poCieciu(i[0],i[1],i[2]),F=this.podInnym(e[0],e[1],e[2],i[3],v),P=0,L=e[0],D=e[1];if(F&&!H&&i[3]*r.f/e[2]>4)for(let V of[.62,-.62]){let K=this.bok(v,B,V,i,[e[0],e[1],e[2]]);if(!this.podInnym(K[0],K[1],e[2],i[3],v)){F=!1,P=V,L=K[0],D=K[1];break}}z.pkt.push({n:M,s:B,f:I,x:L,y:D,h:H,v:F,b:P})}}}let w=[];for(let v of g.values()){if(!v.pkt.length)continue;let M=this.m.get(v.kl),y=null,b=0;for(let z of v.pkt){z.h||b++;let S=(z.h?26:z.v?23:0)+Math.abs(z.f-.52)*26-tn(Math.abs(z.x-d)*.02,0,12);M&&M.a>.02&&M.n===z.n&&(S+=Math.min(30,Math.abs(M.s-z.s)*r.skala*.1)-16);let k=Math.min(z.x-h,f-z.x,z.y-u,m-z.y);k<40&&(S+=(40-k)*.5),(!y||S<y.c)&&(y={c:S,p:z})}v.k=y.p,v.wid=v.prz?1:b/v.pkt.length,!(t.A.odd&&!b&&v.prio<900)&&(v.dl<15&&v.prio<400||(v.wart=v.prio-(v.prio<400&&Wx.test((t.A.D[v.id]||{}).n||"")?26:t.A.odd&&!t.wyb&&Xx.test((t.A.D[v.id]||{}).n||"")?24:0)+(_&&t.wyb==null?_*(t.A.glowne.get(v.id)||((t.A.D[v.id]||{}).w||0)*9-24):0)+(t.okol&&!t.wyb&&!_?(t.A.D[v.id]||{}).r===t.okol?15:-14-34*tn((Math.hypot(v.k.x-d,v.k.y-x)/p-.25)*2.5,0,1):0)+Math.min(34,v.dl*.085)+A*(1-Math.min(1,Math.hypot(v.k.x-d,v.k.y-x)/p))-(1-v.wid)*24*(1-.8*_)+(M&&M.cel?15:0),v.prio<400&&v.wid<.12&&(v.wart-=30*(1-.8*_)),w.push(v)))}return w.filter(v=>v.wart>0).sort((v,M)=>M.wart-v.wart)}maska(){let t=performance.now();if(this.mas&&t-this.tm<500)return;this.tm=t;let e=this.S.el.getBoundingClientRect(),i=this.W<720?17:30,n=Math.ceil(this.W/i),r=Math.ceil(this.H/i),a=new Uint8Array(n*r),o=0;for(let c=0;c<r;c++)for(let h=0;h<n;h++){let f=document.elementFromPoint(e.left+Math.min(this.W-1,(h+.5)*i),e.top+Math.min(this.H-1,(c+.5)*i));f&&!this.S.el.contains(f)&&!f.contains(this.S.el)&&(a[c*n+h]=1,o++)}for(let c of this.S.o.omijaj?this.S.o.omijaj():[]){let h=c&&c.getBoundingClientRect();if(!(!h||!h.width||getComputedStyle(c).opacity<.3))for(let f=Math.max(0,Math.floor((h.top-e.top-4)/i));f<r&&f*i<h.bottom-e.top+4;f++)for(let u=Math.max(0,Math.floor((h.left-e.left-4)/i));u<n&&u*i<h.right-e.left+4;u++)a[f*n+u]||(a[f*n+u]=1,o++)}let l=o;for(let c=0;c<a.length;c++)a[c]&&(l=l*31+c>>>0);this.masSk=l,this.mas={k:i,nx:n,ny:r,M:a,ile:o}}kropka(t,e,i){let n=null;for(let r of this.lista){let a=Math.hypot(r.x-t,r.y-e);a<i&&(!n||a<n.d)&&(n={d:a,id:r.id,str:r.str})}return n}przykryte(t,e){let i=this.mas;return!!(i&&i.ile)&&i.M[Math.floor(e/i.k)*i.nx+Math.floor(t/i.k)]===1}uloz(){for(let t of this.kroki());}kroki(){return this.krokiKolumn()}nowy(t){let e=this.m.get(t.kl);if(!e){let i=document.createElement("div");i.className="a3d-n",i.dataset.id=t.id,i.dataset.str=t.str,this.el.append(i),e={kl:null,klucz:t.kl,id:t.id,str:t.str,e:i,a:0,cel:0,ox:0,oy:0,cx:0,cy:0,st:0,w:0,h:0,tekst:null},this.m.set(t.kl,e)}return t.l=e,e.p=t.p,e.akt=t.prio>=1e3,e.rodz=t.prio>=380&&t.prio<400,e}pas(t,e,i,n){let r=this.mas;if(!r||!r.ile)return[i,n];let a=Math.max(0,Math.floor(t/r.k)),o=Math.min(r.nx-1,Math.floor(e/r.k)),l=null,c=i,h=f=>{(!l||f-c>l[1]-l[0])&&(l=[c,f])};for(let f=Math.floor(i/r.k);f<r.ny&&f*r.k<n;f++){let u=!1;for(let m=a;m<=o&&!u;m++)u=r.M[f*r.nx+m]===1;u&&(f*r.k>c&&h(f*r.k),c=(f+1)*r.k)}return n>c&&h(n),l||[i,n]}prawyBrzeg(t,e,i){let n=this.mas;if(!n||!n.ile||this.W<640||this.W>1e3)return t;let r=t;for(let a=Math.floor(e/n.k);a<n.ny&&a*n.k<i;a++)for(let o=Math.max(0,Math.floor((t-96)/n.k));o<n.nx&&o*n.k<t;o++)n.M[a*n.nx+o]&&o*n.k<r&&(r=o*n.k);return r<t?r-6:t}*krokiKolumn(){let{S:t}=this,e=t.K,i=e.marC,n=this.W,r=n<720,a=i.lewy+(r?5:12),o=i.gora+(r?6:12),l=this.H-i.dol-(r?6:12),c=this.prawyBrzeg(n-i.prawy-(r?5:12),o,l),[h]=e.srodekEkranu(),f=this.tryb==="numerki",u=f?r?25:27:r?27:31,d=!(t.rozkl&&t.rozkl.cel)&&!t.wejscie&&(this.tryb||t.wyb)?this.kandydaci():[],x=new Set;yield;let g=f?tn(Math.floor((l-o)/(u*1.12)),4,r?9:n<1e3?14:18):tn(Math.floor((l-o)/(u*(r?1.55:1.4))),3,this.zak?r?8:12:r?t.wyb||e.m<1.5?3:4:n<1e3?6:(t.wyb,8)),p={1:[],[-1]:[]},_=this.R,A=new Set,w=[],v={},M=e.m>1.9&&!t.wyb,[,y]=e.srodekEkranu(),b=0,z=0;for(let P of[1,-1]){let L=this.kx&&this.kx[P];v[P]=L==null?[o,l]:this.pas(P>0?L:L-96,P>0?L+96:L,o,l)}let S=P=>Math.max(3,Math.min(g,Math.floor((v[P][1]-v[P][0])/(u*(f?1.12:r?1.45:1.55)))));for(let P of d){if(!this.tryb&&P.prio<1e3)break;let L=t.A.odd,D=P.prio>=(L?900:400);if(A.has(P.id)||t.okol&&!D&&(t.A.D[P.id]||{}).r!==t.okol&&++b>2||!D&&p[1].length>=S(1)&&p[-1].length>=S(-1))continue;let V=null,K=P.prio<1e3&&P.str!=="S"?_.get(P.id+"|"+(P.str==="L"?"P":"L")):null,ot=ut=>{let Z=this.m.get(ut.kl);return Z&&Z.cel?Z:null},W=ot(P)||K&&ot(K),st=()=>{V=null;for(let ut of K&&K.pkt.length&&K.wart>0?[P,K]:[P])for(let Z of[1,-1]){let ct=p[Z];if(ct.length>=S(Z)+(D?r?1:2:0))continue;let Dt=ot(ut),j=(W&&!Dt?16:0)+(Dt&&Dt.st===Z?-17:Dt?8:0)+Math.max(0,ct.length-p[-Z].length)*5.5+(P.wart-ut.wart)*.3;for(let Q of ut.pkt){if(Q.nie&&!D)continue;let ht=(h-Q.x)*Z,gt=j+(Q.szk||0)+(Q.h||Q.nie?L?90:34:Q.v?30:0)+Math.abs(Q.f-.5)*20+(e.m>1.45&&!t.wyb?Math.abs(Q.x-h)/(c-a)*40:0)+(ht>0?6+ht*.2:0);Dt&&Dt.st===Z&&Dt.n===Q.n&&(gt+=Math.min(26,Math.abs(Dt.s-Q.s)*e.skala*.09)-9);for(let yt of ct){let Kt=Math.abs(yt.p.y-Q.y);Kt<u&&(gt+=11*(1-Kt/u)+(Math.hypot(yt.p.x-Q.x,Kt)<13?9:0))}let Ct=Math.min(Q.y-o,l-Q.y,Q.x-a,c-Q.x);Ct<34&&(gt+=(34-Ct)*.6),M&&(gt+=Math.max(0,Math.hypot((Q.x-h)/(c-a)*2,(Q.y-y)/(l-o)*2)-.5)*420);{let[yt,Kt]=v[Z];gt+=Math.max(0,yt+10-Q.y,Q.y-Kt+10)*.22}(!V||gt<V.c)&&(V={c:gt,q:ut,p:Q,st:Z})}}};if(st(),L&&!e.wRuchu()){for(let ut=0;ut<40&&V&&!V.p.ok&&!V.p.nie;ut++){let Z=t.A.E[V.p.n],ct=V.p.h?0:t.odkryty(Z,V.p.s);if(ct===2||ct&&V.p.szk){V.p.ok=1;break}ct?V.p.szk=26:V.p.nie=1,st(),V&&V.p.szk&&(V.p.ok=1)}V&&!V.p.ok&&!D&&(V=null)}if(!V||!D&&V.c>54+P.wart*.5||L&&t.wyb&&P.prio<300&&++z>(r?2:n<1e3?3:5))continue;A.add(P.id);let at={w:V.q,p:V.p,st:V.st,prio:P.prio,wart:P.wart};V.q.prio=Math.max(V.q.prio,P.prio),p[V.st].push(at),w.push(at)}yield;for(let P of w)P.l=this.nowy(P.w),P.l.stN=P.st,this.tresc(P.l,P.st);this.mierz(w.map(P=>P.l).filter(P=>!P.w)),yield;let k=1e9,R=-1e9;for(let P of w)for(let L of P.w.pkt)L.x<k&&(k=L.x),L.x>R&&(R=L.x);if(e.m<1.9){let P=e.az*Math.PI/180,L=e.rzut(0,-92,e.cel[2],this.o),D=(Math.abs(Math.cos(P))*318+Math.abs(Math.sin(P))*130)*e.skala;k=Math.min(k,L[0]-D),R=Math.max(R,L[0]+D)}let I=r?8:e.m<1.9?20:38,B=this.kx||(this.kx={}),U=w.length>0;for(let P of[1,-1]){let L=p[P];if(!L.length)continue;let D=Math.max(...L.map(ot=>ot.l.w)),V=P>0?Math.min(c-D,Math.max(R+I,h+30)):Math.max(a+D,Math.min(k-I,h-30)),K=B[P];K!=null&&Math.abs(K-V)<20&&(P>0?K+D<=c:K-D>=a)&&(V=K),B[P]=V}let H=P=>{let L=p[P];if(!L.length)return;let D=B[P],V=Math.max(...L.map(st=>st.l.w)),[K,ot]=this.pas(P>0?D:D-V+22,P>0?D+V-22:D,o,l),W=L.reduce((st,at)=>st+at.l.h+5,-5);for(;W>ot-K&&L.length>1;){let st=-1;if(L.forEach((at,ut)=>{at.prio<1e3&&(st<0||at.wart<L[st].wart)&&(st=ut)}),st<0)break;W-=L[st].l.h+5,L[st].won=!0,L.splice(st,1)}if(L.length){Hu(L,K,ot);for(let st=0;st<40;st++){let at=!1;for(let ut=0;ut<L.length-1&&!at;ut++)for(let Z=ut+1;Z<L.length&&!at;Z++){let ct=L[ut],Dt=L[Z];Wu(ct.p.x,ct.p.y,D-P*12,ct.y,Dt.p.x,Dt.p.y,D-P*12,Dt.y)&&(L[ut]=Dt,L[Z]=ct,at=!0)}if(!at)break;Hu(L,K,ot)}}};for(let P of[1,-1])p[P].sort((L,D)=>L.p.y-D.p.y);U&&(H(1),H(-1));for(let P=0;P<6;P++){let L=null;for(let K of p[1])for(let ot of p[-1])!L&&Wu(K.p.x,K.p.y,B[1]-12,K.y,ot.p.x,ot.p.y,B[-1]+12,ot.y)&&(L=[K,ot]);if(!L)break;let[D,V]=L;p[1][p[1].indexOf(D)]=V,p[-1][p[-1].indexOf(V)]=D,D.st=-1,V.st=1;for(let K of L)K.l.stN=K.st,this.tresc(K.l,K.st);for(let K of[1,-1]){p[K].sort((W,st)=>W.p.y-st.p.y);let ot=Math.max(...p[K].map(W=>W.l.w));B[K]=K>0?Math.min(c-ot,B[K]):Math.max(a+ot,B[K]),H(K)}}yield;for(let P of[1,-1])for(let L of p[P]){let D=L.l,V=L.p,K=B[P],ot=L.y;x.add(D);let W=t.G;if(W.jest&&!e.wRuchu()&&(D.tlo=t.C.szkloPod&&t.mNazwa==="dzien"||[.12,.5,.88].some(st=>W.w_(P>0?K+D.w*st:K-D.w*st,ot)<1e8)),(D.st!==P||D.n!==V.n)&&D.a>.05&&!e.bezRuchu){D.cel=0,D.zmien={st:P,nx:K,ny:ot,n:V.n,s:V.s,b:V.b||0};continue}D.a<.05&&(D.ox=K,D.oy=ot,D.s=V.s),D.zmien=null,D.st=P,D.cx=K,D.cy=ot,D.n=V.n,D.sc=V.s,D.b=V.b||0,D.cel=1,this.tresc(D)}for(let P of this.m.values())x.has(P)||(P.cel=0,P.zmien=null);let F=[...x].map(P=>P.klucz).sort().join();F!==this.zestaw&&(this.zestaw=F,t.zmianaListy())}klatka(t,e){let{S:i,o:n,q:r,c:a,d:o}=this,l=i.K,c=i.A.E,h=i.mot,f=!1;if(this.t+=t,this.t>(e?this.co||130:20)&&(e||this.trzeba)&&(!this.gen||!e)&&(this.t=0,this.trzeba=e,e||this.maska(),this.gen=this.kroki(),this.cz=0),this.gen){let d=performance.now(),x;do x=this.gen.next();while(!x.done&&(!e||performance.now()-d<2.5));this.cz+=performance.now()-d,x.done?(this.gen=null,this.co=tn(14*this.cz,130,480)):f=!0}a.setTransform(o,0,0,o,0,0),this.pusto||a.clearRect(0,0,this.W,this.H),this.pusto=!0;let u=l.bezRuchu?1:1-Math.exp(-t/85),m=l.bezRuchu?1:1-Math.exp(-t/80);this.lista.length=0,a.lineCap="round";for(let d of this.m.values()){let x=d.cel-d.a;if(Math.abs(x)>.01?(d.a+=x*m,f=!0):d.a=d.cel,d.a<.012&&!d.cel)if(d.a=0,d.zmien){let M=d.zmien;d.zmien=null,Object.assign(d,{st:M.st,ox:M.nx,oy:M.ny,cx:M.nx,cy:M.ny,n:M.n,s:M.s,sc:M.s,b:M.b,cel:1}),this.tresc(d),d.w||this.mierz([d]),f=!0}else{d.wid_&&(d.e.classList.remove("w"),d.e.style.opacity=0,d.wid_=!1);continue}if(d.n==null)continue;let g=c[d.n];d.sc!=null&&Math.abs(d.sc-d.s)>.05&&(d.s+=(d.sc-d.s)*u,f=!0),Math.abs(d.cx-d.ox)+Math.abs(d.cy-d.oy)>.3?(d.ox+=(d.cx-d.ox)*u,d.oy+=(d.cy-d.oy)*u,f=!0):(d.ox=d.cx,d.oy=d.cy),Ce(g,d.s,r),l.rzut(r[0],r[1],r[2],n),d.b&&this.bok(g,d.s,d.b,r,n);let p=d.st>0?d.ox:d.ox-d.w,_=d.oy-d.h/2;!e&&!f&&(p=Math.round(p),_=Math.round(_)),d.wid_||(d.e.classList.add("w"),d.wid_=!0),d.e.style.opacity=d.a.toFixed(3),d.e.style.transform=`translate3d(${p.toFixed(1)}px,${_.toFixed(1)}px,0)`;let A=d.st>0?p+(d.akt||d.tlo?0:3):p+d.w-(d.akt||d.tlo?0:3),w=_+d.h/2,v=A-d.st*Math.min(14,Math.abs(A-n[0])*.3);this.pusto=!1,a.globalAlpha=d.a,a.beginPath(),a.moveTo(n[0],n[1]),a.lineTo(v,w),a.lineTo(A,w),a.strokeStyle=h.wlosT,a.lineWidth=3,a.stroke(),a.strokeStyle=d.akt?h.zloto:h.wlos,a.lineWidth=d.akt?1.5:1,a.stroke(),a.beginPath(),a.arc(n[0],n[1],d.akt?3.4:2.3,0,7),a.fillStyle=d.akt?h.zloto:h.kropka,a.strokeStyle=h.wlosT,a.lineWidth=1.5,a.stroke(),a.fill(),d.cel&&this.lista.push({id:d.id,str:d.str,x:Math.round(n[0]),y:Math.round(n[1]),nr:this.tryb==="numerki"?i.numer(d.id,d.str):void 0})}return a.globalAlpha=1,f||this.trzeba}zwolnij(){this.el.remove(),this.pl.remove()}},Vu=s=>s.replace(/ (pr|rodz|tlo)(?= |$)/g,"");function Hu(s,t,e){let i=s.length,n=[0],r=5;for(let h=1;h<i;h++)n[h]=n[h-1]+(s[h-1].l.h+s[h].l.h)/2+r;let a=[];for(let h=0;h<i;h++){let f={s:s[h].p.y-n[h],n:1};for(;a.length&&a[a.length-1].s/a[a.length-1].n>f.s/f.n;){let u=a.pop();f={s:u.s+f.s,n:u.n+f.n}}a.push(f)}let o=t+s[0].l.h/2,l=e-s[i-1].l.h/2-n[i-1],c=0;for(let h of a)for(let f=0;f<h.n;f++,c++)s[c].y=tn(h.s/h.n,o,Math.max(o,l))+n[c]}var oc=s=>String(s).replace(/(^|\s)(tt?|żż?|gg?|mm?|nn?|r|a|aa|rr|vv?)\. /g,"$1$2.\xA0");function Wu(s,t,e,i,n,r,a,o){let l=(c,h,f,u,m,d)=>(f-c)*(d-h)-(u-h)*(m-c);return l(s,t,e,i,n,r)*l(s,t,e,i,a,o)<0&&l(n,r,a,o,s,t)*l(n,r,a,o,e,i)<0}function lc(s,t,e,i,n){let r=i.str==="P"&&(s.poId.get(i.id)||[]).map(x=>s.E[x]).find(x=>x.str==="L"&&x.widok),a=i.widok;if(r&&(!a||a[0]===r.widok[0]&&a[1]===r.widok[1]))return[-r.widok[0],r.widok[1]];if(a)return[a[0],a[1]];let o=e.length,l=[0,0,0];for(let x of e)for(let g=0;g<3;g++)l[g]+=x[g]/o;let c=null,h=l[2]>1400,f=h?-80:l[2]<800?-55:-90,u=l[0],m=l[1]-f,d=Math.hypot(u,m)||1;for(let x=-180;x<180;x+=15)for(let g of[0,12,-10,28]){let p=x*Math.PI/180,_=g*Math.PI/180,A=[Math.sin(p)*Math.cos(_),-Math.cos(p)*Math.cos(_),Math.sin(_)],w=[Math.cos(p),Math.sin(p),0],v=[-Math.sin(p)*Math.sin(_),Math.cos(p)*Math.sin(_),Math.cos(_)],M=0,y=0,b=0;for(let I of e){let B=I[0]-l[0],U=I[1]-l[1],H=I[2]-l[2];M+=(B*w[0]+U*w[1])**2,y+=(B*v[0]+U*v[1]+H*v[2])**2,b+=(B*A[0]+U*A[1]+H*A[2])**2}let z=Math.sqrt((M+y)/Math.max(1e-6,M+y+b)),S=(A[0]*u+A[1]*m)/d*Math.min(1,d/(h?45:55)),k=x;for(;k-n>180;)k-=360;for(;k-n<-180;)k+=360;let R=z*1.5+S*.85+Math.cos(p)*.42-Math.abs(g)*.006+(x%90===0?.05:0)-Math.abs(k-n)*6e-4;(!c||R>c[0])&&(c=[R,x,g])}return[c[1],c[2]]}var Ai=(s,t,e)=>Math.min(e,Math.max(t,s)),Xu=(s,t,e)=>(e=Ai((e-s)/(t-s),0,1),e*e*(3-2*e)),Ln=16,qx=1250,ir=class{constructor(t,e,i){this.S=t,this.opc=i||{},this.t=0,this.cel=1,this.wyb=e,this.naj=-1;let n=t.A.E,r=this.X=n[e.gl],a=t.K;this.uklad(r,n,a);let o=this.czesci,l=o.map(S=>Ai(Math.ceil((S.b-S.a)/3),14,90)),c=0,h=0;l.forEach(S=>{c+=(Ln+1)*S,h+=6*Ln*(S-1)});let f=S=>new Float32Array(S*c),u={aS:f(3),aS2:f(3),aR:f(4),aR2:f(3),aK:f(3),aK2:f(3),aT:f(3),aT2:f(3),aO1:f(3),aO2:f(3)},m=new Uint32Array(h),d=0,x=0,g=[0,0,0,0],{R:p,U:_,F:A}=a,w=(S,k,R)=>[S*p[0]+k*p[1]+R*p[2],S*_[0]+k*_[1]+R*_[2],S*A[0]+k*A[1]+R*A[2]];o.forEach((S,k)=>{let R=l[k],I=n[S.n],B=new Float32Array(3*R),U=new Float32Array(3*R),H=d,F=qu(S.K,R);for(let at=0;at<R;at++)Ce(I,S.a+(S.b-S.a)*at/(R-1),g),B.set([g[0],g[1],g[2]],3*at),U.set([F[at][0],F[at][1],S.z||0],3*at);let P=co(B,R),L=co(U,R),D=S.b-S.a,V=0,K=0;for(let at=0;at<R;at++){let ut=3*at,Z=w(P.Nn[ut],P.Nn[ut+1],P.Nn[ut+2]);for(let ct=0;ct<3;ct++)V+=Z[ct]*L.Nn[ut+ct],K-=Z[ct]*L.Bn[ut+ct]}let ot=Math.atan2(K,V),W=Math.cos(ot),st=Math.sin(ot);for(let at=0;at<R;at++){let ut=3*at,Z=at/(R-1);Ce(I,S.a+D*Z,g);let ct=S.r*(1-(1-S.kon)*Z)*(1+(S.lej||0)*Math.exp(-Math.max(0,Z*S.dlPx-(S.rod||0))/(S.r*1.1+1)));for(let Dt=0;Dt<=Ln;Dt++){let j=Dt/Ln*2*Math.PI,Q=Math.cos(j),ht=Math.sin(j),gt=3*d,Ct=4*d;for(let yt=0;yt<3;yt++){let Kt=L.Nn[ut+yt],Ot=-L.Bn[ut+yt],oe=Kt*W+Ot*st,ce=Ot*W-Kt*st;u.aS[gt+yt]=B[ut+yt],u.aS2[gt+yt]=U[ut+yt],u.aK[gt+yt]=Q*P.Nn[ut+yt]+ht*P.Bn[ut+yt],u.aK2[gt+yt]=Q*oe+ht*ce,u.aT[gt+yt]=P.Tn[ut+yt],u.aT2[gt+yt]=L.Tn[ut+yt],u.aO1[gt+yt]=B[yt],u.aO2[gt+yt]=U[yt]}u.aR[Ct]=g[3],u.aR[Ct+1]=Z*S.dlPx,u.aR[Ct+2]=S.dlPx,u.aR[Ct+3]=k,u.aR2[gt]=ct,u.aR2[gt+1]=S.zw,u.aR2[gt+2]=S.kap||0,d++}}for(let at=0;at<R-1;at++)for(let ut=0;ut<Ln;ut++){let Z=H+at*(Ln+1)+ut,ct=Z+Ln+1;m[x++]=Z,m[x++]=Z+1,m[x++]=ct,m[x++]=Z+1,m[x++]=ct+1,m[x++]=ct}});let v=this.geo=new ge;for(let S in u)v.setAttribute(S,new ae(u[S],S==="aR"?4:3));v.setIndex(new ae(m,1));let M=1024;this.st=new Float32Array(2*M*4),this.tex=new Qe(this.st,2,M,Re,Xe),this.tex.magFilter=this.tex.minFilter=re,o.forEach((S,k)=>{this.st[8*k]=1,this.st[8*k+1]=S.tlo?.75:0,this.st[8*k+2]=S.pien?.5:0,this.st[8*k+4]=S.imp0,this.st[8*k+5]=S.tlo?-1:S.dlPx,this.st[8*k+6]=n[S.n].kol+(n[S.n].wst?4:0)}),this.tex.needsUpdate=!0,this.u={uMorf:{value:0},uMr:{value:new X},uMu:{value:new X},uMf:{value:new X},uMc:{value:new X},uMs:{value:1},uDpr:{value:1},uStan:{value:this.tex},uImp:{value:0},uImpM:{value:0}},this.mat=t.rury.material("rury",{MORF:1},this.u);let y=new pe(v,this.mat);y.frustumCulled=!1,y.matrixAutoUpdate=!1,this.sc=new be,this.sc.matrixWorldAutoUpdate=!1,this.sc.add(y);let b=new ge;b.setAttribute("position",new ae(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.uZ={uC:{value:new X},uA:{value:0},uS:{value:new ue}},this.mz=new we({glslVersion:Se,uniforms:this.uZ,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;in vec2 v;out vec4 w;uniform vec3 uC;uniform float uA;uniform vec4 uS;void main(){vec2 d=(v-uS.xy)*uS.zw;w=vec4(uC,uA*(.80+.17*exp(-dot(d,d)*2.2)));}"});let z=new pe(b,this.mz);z.frustumCulled=!1,z.matrixAutoUpdate=!1,this.sz=new be,this.sz.matrixWorldAutoUpdate=!1,this.sz.add(z),this.g3=b,this.el=document.createElement("div"),this.el.className="a3d-nap a3d-roz",t.el.append(this.el),this.podpisz()}uklad(t,e,i){let n=this.S,[r,a]=i.wolne(),o=r<620,l=[0,0,0],c=[0,0,0,0],h=(j,Q)=>(Ce(j,Q,c),i.rzut(c[0],c[1],c[2],l),[l[0],-l[1]]),f=h(t,0),u=h(t,t.dl),m=this.opc.strony||{},d=this.kier=this.opc.kier?-Math.sign(this.opc.kier):u[1]>f[1]+Math.abs(u[0]-f[0])*.2?1:-1,x=n.wyb.gal.map(j=>e[j]).filter(j=>j.rod===t.nr||n.wyb.nry.includes(j.rod)).sort((j,Q)=>j.ul-Q.ul),g=j=>j.ul>.955||n.A.D[j.id]&&n.A.D[j.id].u==="dalej"&&j.ul>.8,p=x.filter(g),_=x.filter(j=>!g(j)),A=new Set,w=o?32:40,v=0,M=j=>{if(m[j.id])return m[j.id];let Q=e[j.rod],ht=h(Q,Math.max(0,j.ul-.06)*Q.dl),gt=h(Q,Math.min(1,j.ul+.06)*Q.dl),Ct=h(j,0),yt=h(j,Math.min(j.dl,Math.max(12,j.dl*.35))),Kt=gt[0]-ht[0],Ot=gt[1]-ht[1],oe=(yt[0]-Ct[0])*Ot-(yt[1]-Ct[1])*Kt,ce=Math.hypot(Kt,Ot)*Math.hypot(yt[0]-Ct[0],yt[1]-Ct[1])||1;return oe/ce*d},y=0,b=_.map(j=>{let Q=M(j),ht=!A.has(j.id+j.str);A.add(j.id+j.str);let gt=Math.abs(Q)<.16?y>0?-1:1:Math.sign(Q);return y+=gt,ht&&v++,{e:j,s:gt,pod:ht}}),z=Ai(210+w*Math.max(3,v)*.9,280,a*(p.length?.68:.78)),S=b.map(j=>j.e.ul*z),k=(j,Q)=>j.s===Q.s?Q.pod&&j.pod?w:Q.pod?w*.72:13:9;if((()=>{for(let j=0;j<b.length;j++)for(let Q=0;Q<j;Q++)S[j]=Math.max(S[j],S[Q]+k(b[Q],b[j])*(j-Q===1||b[Q].s===b[j].s?1:0))})(),b.length&&S[b.length-1]>z*.95){let j=S[b.length-1];if(j<=a*.7)z=j/.93;else{z=Math.max(z,a*.7),S[b.length-1]=z*.95;for(let ht=b.length-2;ht>=0;ht--){let gt=S[ht];for(let Ct=ht+1;Ct<b.length;Ct++)(b[Ct].s===b[ht].s||Ct===ht+1)&&(gt=Math.min(gt,S[Ct]-k(b[ht],b[Ct])));S[ht]=gt}let Q=Math.min(...S);if(Q<14)for(let ht=0;ht<S.length;ht++)S[ht]=14+(S[ht]-Q)*(z*.95-14)/Math.max(1,z*.95-Q)}}let I=Ai(5.5+t.r[0]*1.6,7.5,o?12:16),B=I/Math.max(.4,t.r[0]),U=-d*z/2-d*(p.length?22:0),H=j=>Ai(j.r[0]*B,2.1,I*.86),F=Math.max(1,...b.map(j=>j.e.dl)),P=Math.min(o?74:230,r*.19),L=o?34:78,D=this.czesci=[],V=this.nap=[],K=0,ot=b.length+p.length+1;D.push({n:t.nr,a:0,b:t.dl,K:[[0,U],[0,U+d*z*.33],[0,U+d*z*.66],[0,U+d*z]],r:I,kon:Ai(t.r[t.n-1]/t.r[0],.55,1),zw:0,pien:!0,kap:p.length?1:0,imp0:0,dlPx:z,z:0}),b.forEach((j,Q)=>{let ht=j.e,gt=H(ht),Ct=L+(P-L)*Math.sqrt(ht.dl/F),yt=U+d*S[Q],Kt=d*(o?11:20),Ot=j.s,oe=[[0,yt-Kt*.4],[Ot*Ct*.34,yt-Kt*.1],[Ot*Ct*.55,yt+Kt],[Ot*Ct,yt+Kt]];D.push({n:ht.nr,a:0,b:ht.dl,K:oe,r:gt,kon:.5,zw:++K/ot,imp0:S[Q],dlPx:Ct*1.12,z:0,lej:.5,rod:I}),j.pod&&V.push({id:ht.id,str:ht.str,x:Ot*(Ct+7),y:yt+Kt,s:Ot,zw:K/ot})});let W=p.length===1?p[0]:p.length===2&&!p.some(j=>(n.A.D[j.id]||{}).u==="dalej")?null:p.slice().sort((j,Q)=>((n.A.D[Q.id]||{}).u==="dalej")-((n.A.D[j.id]||{}).u==="dalej")||Q.r[0]-j.r[0])[0],st={},at=[1,-1].map(j=>W?p.filter(Q=>Q!==W&&(Math.sign(M(Q))||1)===j).length:0),ut=at[0]>at[1]?-1:1,Z=Math.min(...at),ct=0;if(p.forEach(j=>{let Q=Math.min(I,H(j)),ht=U+d*z,gt=j===W,Ct=gt?0:Math.sign(M(j))||1;W||(Ct=ct&&!(m[j.id]&&p.length===2&&m[p[0].id]!==m[p[1].id])?-ct:Ct,ct=Ct);let yt=gt?0:st[Ct]=(st[Ct]||0)+1,Kt=gt?Math.max(o?54:84,Z>1?(o?20:26)+Z*w:0):o?50:92,Ot=Ct*Kt,oe=d*(gt?Kt:W?(o?14:20)+(yt-1)*w:Kt*.74),ce=gt?[[0,ht],[0,ht+oe*.33],[0,ht+oe*.66],[0,ht+oe]]:[[0,ht-d*(W?8:2)],[Ot*.1,ht+oe*.42],[Ot*.66,ht+oe*(W?1:.6)],[Ot,ht+oe]],Te=!A.has(j.id+j.str);A.add(j.id+j.str),D.push({n:j.nr,a:0,b:Math.min(j.dl,Math.max(20,t.dl*.5)),K:ce,r:Q,kon:.82,zw:++K/ot,imp0:z,dlPx:Kt*1.15,z:0}),Te&&V.push({id:j.id,str:j.str,x:gt?ut*(14+Q):Ot+Ct*9,y:ht+oe*(gt?Z?1:.62:1),s:gt?ut:Ct,zw:K/ot})}),t.rod>=0){let j=e[t.rod],Q=Math.min(j.dl*.5,26+t.dl*.1),ht=Ai(t.ul*j.dl-Q,0,j.dl),gt=Ai(t.ul*j.dl+Q,0,j.dl),Ct=Ai(j.r[0]*B,I*1.08,I*1.7),yt=o?62:92;if(gt-ht>2&&!(t.ul>.95&&!n.A.E[t.rod].dz.some(Ot=>Ot!==t.nr&&e[Ot].ul>.95))){let Ot=h(j,gt)[0]-h(j,ht)[0]>=0?1:-1;D.push({n:t.rod,a:ht,b:gt,K:[[-Ot*yt,U-d*3],[-Ot*yt*.33,U],[Ot*yt*.33,U],[Ot*yt,U-d*3]],r:Ct,kon:.96,zw:0,tlo:!0,kap:2,imp0:0,dlPx:2*yt,z:6}),V.push({id:j.id,str:j.str,x:(v&&b[0].s>0?-1:1)*(yt+8),y:U-d*3,s:v&&b[0].s>0?-1:1,zw:0,rodz:!0})}}V.unshift({id:t.id,str:t.str,x:I+12,y:0,s:1,zw:0,akt:!0,wolne:!0}),this.h=z,this.rX=I,this.zbior=new Set(D.filter(j=>!j.tlo).map(j=>j.n)),this.dalej=Math.max(1,...D.map(j=>j.imp0+j.dlPx));let Dt=[];for(let j of[1,-1]){let Q=[0,...b.map((ht,gt)=>ht.s===j?S[gt]:null).filter(ht=>ht!=null),z];for(let ht=1;ht<Q.length;ht++)Dt.push({s:j,d:Q[ht]-Q[ht-1]+(j>0?3:0),y:(Q[ht]+Q[ht-1])/2})}Dt.sort((j,Q)=>Q.d-j.d),Dt[0]&&(V[0].s=Dt[0].s,V[0].x=Dt[0].s*(I+12),V[0].y=U+d*Dt[0].y,V[0].ciasno=Dt[0].d<30)}podpisz(){let t=this.S;this.el.textContent="";for(let e of this.nap){let i=document.createElement("div"),n=t.napisy.zak&&t.napisy.zak(e.id,e.str),r=t.napisy.tryb==="numerki";i.className="a3d-n w"+(e.akt?" akt":"")+(e.rodz?" rodz":"")+(e.s<0?" pr":"")+(n?" zak":r?" num":""),i.dataset.id=e.id,i.dataset.str=e.str,i.textContent=n?"?":r?t.numer(e.id,e.str):oc(t.nazwa(e.id,e.str)),i.style.opacity=0,this.el.append(i),e.e=i,e.w=0}t.napisy.mierz(this.nap)}ukryte(t){return this.zbior.has(t)}srodek(){let t=this.S.K;return[t.cx,t.cy]}traf(t,e,i){if(this.t<.9)return null;let[n,r]=this.srodek(),a=null;return this.czesci.forEach((o,l)=>{let c=o.L||(o.L=qu(o.K,24));for(let h of c){let f=Math.hypot(n+h[0]-t,r-h[1]-e)-o.r;f<i&&(!a||f<a.d)&&(a={d:f,k:l,n:o.n})}}),a}najedz(t){t!==this.naj&&(this.naj>=0&&(this.st[8*this.naj+3]=0),this.naj=t,t>=0&&(this.st[8*t+3]=1),this.tex.needsUpdate=!0,this.S.brud=!0,this.S.zadanie())}krok(t){let e=this.S,i=e.bez,n=!1,r=this.cel;if(this.t!==r&&(this.t=i?r:Ai(this.t+(r?1:-1)*t/qx,0,1),n=!0,this.t===1&&(this.ti=0)),this.ti!=null&&this.t===1&&!i){this.ti+=t;let a=this.ti/1500,o=Math.floor(a);o<2?(this.u.uImp.value=e.ukl==="z"?this.dalej+30-(a-o)*(this.dalej+400):-30+(a-o)*(this.dalej+260),this.u.uImpM.value=Xu(0,.05,a-o),n=!0):(this.ti=null,this.u.uImpM.value=0,n=!0)}return r===0&&(this.u.uImpM.value=0),this.t===0&&r===0?(e.rozkladKoniec(),!0):n}rysuj(t){let{S:e,u:i}=this,n=e.K,[r,a]=this.srodek(),o=n.skala,l=e.mot,c=this.t,h=c*c*(3-2*c);i.uMorf.value=h,i.uMr.value.set(...n.R),i.uMu.value.set(...n.U),i.uMf.value.set(...n.F),i.uMc.value.set(...n.zEkranu(r,a,n.D)),i.uMs.value=1/o,i.uDpr.value=e.dpr;let f=e.mNazwa==="noc"?l.tloB:l.tloA,u=[1,3,5].map(m=>parseInt(f.slice(m,m+2),16)/255);this.uZ.uC.value.set(...u),this.uZ.uA.value=h,this.uZ.uS.value.set(r/n.W,1-a/n.H,1.6*n.W/Math.max(n.W,n.H),1.6*n.H/Math.max(n.W,n.H)),t.render(this.sz,n.kam),t.clearDepth(),t.render(this.sc,n.kam);for(let m of this.nap){let d=Xu(.8,1,Ai(c*1.35-m.zw*.35,0,1)),x=r+m.x-(m.s<0?m.w:0),g=a-m.y-m.h/2;m.e.style.opacity=d.toFixed(3),m.e.style.pointerEvents=d>.5?"auto":"none",m.e.style.transform=`translate3d(${Math.round(x)}px,${Math.round(g+(1-d)*8)}px,0)`}}zwolnij(){this.geo.dispose(),this.g3.dispose(),this.mat.dispose(),this.mz.dispose(),this.tex.dispose(),this.el.remove()}};function qu([s,t,e,i],n){let a=[],o=[0];for(let h=0;h<=60;h++){let f=h/60,u=1-f,m=[u*u*u,3*u*u*f,3*u*f*f,f*f*f];a.push([0,1].map(d=>s[d]*m[0]+t[d]*m[1]+e[d]*m[2]+i[d]*m[3])),h&&o.push(o[h-1]+Math.hypot(a[h][0]-a[h-1][0],a[h][1]-a[h-1][1]))}let l=[],c=1;for(let h=0;h<n;h++){let f=o[60]*h/(n-1);for(;c<60&&o[c]<f;)c++;let u=(f-o[c-1])/Math.max(1e-6,o[c]-o[c-1]);l.push([a[c-1][0]+(a[c][0]-a[c-1][0])*u,a[c-1][1]+(a[c][1]-a[c-1][1])*u])}return l}var Dn=(s,t,e)=>Math.min(e,Math.max(t,s)),ju=(s,t,e)=>(e=Dn((e-s)/(t-s),0,1),e*e*(3-2*e)),Zu={"o-plat-gorny-p":"o-op-gorne-prawe","o-plat-srodkowy":"o-op-srodkowe","o-plat-dolny-p":"o-op-dolne-prawe","o-plat-gorny-l":"o-op-gorne-lewe","o-plat-dolny-l":"o-op-dolne-lewe","o-pluco-prawe":"o-oskrzele-glowne-prawe","o-pluco-lewe":"o-oskrzele-glowne-lewe"},jx=Object.fromEntries(Object.entries(Zu).map(([s,t])=>[t,s])),Kx=s=>{let t=/^o-s(\d+)-([pl])$/.exec(s);if(t)return"o-os"+t[1]+"-"+t[2];let e=/^o-os(\d+)-([pl])$/.exec(s);return e?"o-s"+e[1]+"-"+e[2]:Zu[s]||jx[s]||null},Yx={nos:"o-jama-nosowa"},Ku=s=>new RegExp("^("+s.map(t=>String(t).replace(/[^\w-]/g,"")).join("|")+")$"),Yu=/^(jama|przewod|zatoka)$/,Zx=/^o-chrzastka-(tarczowata|naglosniowa)$/,wo=s=>/^(plat|segment)/.test(s),$u={async wczytajOdd(){if(!this.A.odd||!this.adresC)return;let s=this.A;if(s.wczytane){this.dubO();return}s.wczytane=!0,this.dubO();let t=new Map;for(let n of s.E)n.br&&t.set(n.br.ob+"|"+n.str,n.br.bar);let e=s.paczki.slice(),i=()=>{let n=this.czekaO,r=null;if(n){let a=Si(s,n[0],(n[1]||{}).str,this.pl).nry.find(o=>s.E[o].br&&s.E[o].pusta);a!=null&&(r=s.E[a].br.pak)}return r||(r={nos:"odd-glowa",krtan:"odd-krtan"}[this.okolicaO()]||"odd-klatka"),e.splice(Math.max(0,e.indexOf(r)),1)[0]};for(;e.length;){let n=i();if(this.koniec)return;try{let r=await this.plik(this.adresC,n+".json");if(this.koniec)return;let a=await Ju(r);if(this.koniec)return;let o=a.poz,l=a.nor,c=new Set(s.E.filter(u=>u.br&&u.lt).map(u=>u.br.ob+"|"+u.str));for(let u of a.obiekty)u.lt=c.has(u.id+"|"+u.str);let h=this.C.dodajOdd(a,n,t),f=new Map;a.obiekty.forEach((u,m)=>f.set(u.id+"|"+u.str,m));for(let u of s.E)if(u.br&&u.br.pak===n){let m=f.get(u.br.ob+"|"+u.str);if(m==null)continue;lu(u,a.obiekty[m],o,l),u.pk=h,u.ob=m}if(await this.skompiluj(h),this.A===s){if(this.rosnie=!0,this.gotGl=!1,this.napisy.trzeba=!0,this.brud=!0,this.mOst=null,this.zadanie(),this.czekaO){let[u,m]=this.czekaO;Si(s,u,m.str,this.pl).nry.every(d=>!s.E[d].pusta)&&(this.czekaO=null,this.wyb=null,this.wybierz(u,m))}this.na.gotowe&&this.na.gotowe(n)}}catch(r){this.blad(Object.assign(r,{kod:r.kod||"dane"}))}}},dubO(){let s=e=>this.A.poId.has(e),t=[];this.A.odd&&(s("o-plat-gorny-p")&&t.push("pluc"),s("o-tchawica")&&t.push("tchawica"),s("o-chrzastka-tarczowata")&&t.push("chrzastka-tarcz","chrzastka-piers","chrzastki-nalew","naglosnia","blona-tarcz","pierscienno-tarcz"),s("o-chrzastka-przegrody-nosa")&&t.push("chrzastki-nosa"),s("o-malzowina-dolna")&&t.push("malzowina-dolna"),s("o-lemiesz")&&t.push("lemiesz"),this.C.dubO=t.length?new RegExp("^("+t.join("|")+")"):null,this.C.przelicz())},okolicaO(){let s=this.okol;if(s&&s!=="calosc")return s;if(this.K.m<1.7)return"calosc";let t=this.K.cel[2];return t>1445?"nos":t>1378?"krtan":"pluca"},widacO(s){if(this.rozw&&!this.wyb)return!s.lt;if(s.lt||s.pier||s.kol>7&&s.kol<12)return!1;let t=this.A.D[s.id]||{},e=this.okO,i=t.r===e;if(s.lin)return!this.wyb&&e==="oplucna"&&i&&t.typ!=="linia-or";if(!s.br)return this.wyb||!this.okol||!/^(oplucna|srodpiersie)$/.test(e)||!/^o-(os\d|op-|oskrzel(iki|a-seg))/.test(s.id);let n=s.br.bar;return this.wyb?n!=="jama"&&n!=="przewod"&&n!=="oplucna"&&n!=="wezel":n==="oplucna"?e==="oplucna":(n==="blona"||n==="wiezadlo")&&!/^(nos|krtan)$/.test(t.r)?e==="tchawica"&&/obraczkowe/.test(s.id):n==="jama"||n==="przewod"?/gardla$/.test(s.id)||this.scOk&&t.r==="nos"&&s.p<3||i&&e==="srodpiersie":n==="wezel"?i&&e==="srodpiersie":!0},kryciaO(){let{A:s,K:t,rola:e}=this,i=t.m,n=!!this.wyb,r=s.segm??(s.segm=s.E.some(x=>x.br&&/^segment/.test(x.br.bar))),a=Math.min(...t.wolne())/t.skala,o=!n&&this.okol&&/^(oplucna|srodpiersie)$/.test(this.okO)?1:0,l=(1-ju(205,275,a))*(1-o),c=1-ju(85,165,a),h=n&&(s.D[this.wyb.id]||{}).r,f=n&&this.wyb.str,u=n&&this.wyb.grupa&&this.wyb.nry.some(x=>s.E[x].br&&!s.E[x].lt),m=n&&h==="pluca"&&!this.wyb.nry.some(x=>s.E[x].br&&wo(s.E[x].br.bar))&&!this.wyb.nry.some(x=>!s.E[x].br&&!s.E[x].lin&&s.E[x].kol<8),d=n&&this.wyb.nry.some(x=>{let g=s.E[x];return!g.br||!/^(chrzastka|plat|segment|oplucna)/.test(g.br.bar)});for(let x of s.E){if(!x.br||x.pusta)continue;let g=x.nr,p=e[g],_=x.br.bar,A=this.najN===g||this.najZ&&this.najZ.has(g),w=this.zlC[g],v=hu[_]||[1,1],M=v[0],y=0;if(wo(_)){let z=_[0]==="p";M=z?r?.52*(1-l):.52*(1-.6*l):.3*l*(1-.55*c),o&&(M=z?this.okO==="oplucna"?.34:.16:0),n&&(M=p===5?z?.46:.52:p===4?.32:p===8?.3:p===3||p===9?.13:z&&m&&(f==="S"||x.str===f)?.24:.045)}else n&&(M=p===5?v[1]:p===4||p===3?x.lt?0:v[0]:p===9?x.lt?0:Math.min(v[0],this.scT?1:.55):p===8?v[0]*.5:this.scT&&!x.lt?v[0]>=1?1:v[0]*.3:v[0]>=1?.1:.03);n&&!p&&_==="chrzastka"&&d&&h==="krtan"&&(s.D[x.id]||{}).r===h&&(M=this.scT?1:Zx.test(x.id)?.26:1),x.lt&&!(p===5&&!u||A||w)&&(M=0),this.scT&&p!==5&&Yu.test(_)&&(M=0),this.scU&&this.scU.test(x.id)&&(p!==5||this.scWl)&&(M=0),this.scP&&this.scP.has(x.br.ob)&&(M=Math.max(M,v[0])),(A||w)&&(M=Math.max(M,wo(_)?.5:x.lt?.9:Math.min(1,v[1])),y=.34),p===5&&(y=wo(_)?.1:.2),this.wzC[g]<.5&&!A&&!w&&(M=0),this.C.celO(x.pk,x.ob,+M.toFixed(3),y)}for(let x of this.C.paczki)x.odd&&x.d.obiekty.forEach((g,p)=>{g.wpis||this.C.celO(x,p,this.scP&&this.scP.has(g.id)?1:0)})},promien(s,t,e,i){let n=s.pk,r=n.d.obiekty[s.ob],a=r.b,o=a[0]-t[0],l=a[1]-t[1],c=a[2]-t[2],h=o*e[0]+l*e[1]+c*e[2];if(o*o+l*l+c*c-h*h>a[3]*a[3]*1.02)return null;let f=n.poz,u=n.idx,m=t[0],d=t[1],x=t[2],g=e[0],p=e[1],_=e[2],A=1e9,w=!1;for(let v=r.t[0],M=r.t[0]+r.t[1];v<M;v+=3){let y=3*u[v],b=3*u[v+1],z=3*u[v+2],S=f[b]-f[y],k=f[b+1]-f[y+1],R=f[b+2]-f[y+2],I=f[z]-f[y],B=f[z+1]-f[y+1],U=f[z+2]-f[y+2],H=p*U-_*B,F=_*I-g*U,P=g*B-p*I,L=S*H+k*F+R*P;if(L<1e-9&&L>-1e-9)continue;let D=1/L,V=m-f[y],K=d-f[y+1],ot=x-f[y+2],W=D*(V*H+K*F+ot*P);if(W<0||W>1)continue;let st=K*R-ot*k,at=ot*S-V*R,ut=V*k-K*S,Z=D*(g*st+p*at+_*ut);if(Z<0||W+Z>1)continue;let ct=D*(I*st+B*at+U*ut);ct<1||ct>=A||i&&(m+g*ct)*i[0]+(d+p*ct)*i[1]+(x+_*ct)*i[2]+i[3]<0||(A=ct,w=L<0)}return A<1e8?{t:A,wy:w}:null},odkryty(s,t){let e=this.K.P,i=Ce(s,t,[0,0,0,0]),n=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],r=Math.hypot(...n);for(let h=0;h<3;h++)n[h]/=r;let a=this.tnO&&this.tnO.t>.5?this.tnO.v:null,o=h=>h[0]*a[0]+h[1]*a[1]+h[2]*a[2],l=a?-(o(e)+a[3])/(o(n)||1e-9):0,c=2;for(let h of this.A.E){if(!h.br||h.pusta||h.lt)continue;let f=h.pk.d.obiekty[h.ob].krO;if(f<.12||f<.6&&(h===s||c<2))continue;let u=this.promien(h,e,n,a);if(u&&(a&&u.wy?l:u.t)<r-(h===s?Math.max(1.4,s.b[3]*.06):h.nr===s.rb?1.6:s.br&&!s.lt?.2:1.2)){if(f>=.6)return 0;c=1}}return c},punktyCiecia(s){let t=s?s.map(l=>l.toFixed(2)).join()+(this.wyb?this.wyb.id+this.wyb.str:""):"";if(t===(this.pcK||""))return;this.pcK=t;let e=this.A.E;for(let l of e)l.baza&&(Object.assign(l,l.baza),l.baza=null);if(!s)return;let i=Math.abs(s[2])<.9?[s[1],-s[0],0]:[0,s[2],-s[1]],n=Math.hypot(...i),r=i.map(l=>l/n),a=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],o=(l,c)=>l[0]*c[0]+l[1]*c[1]+l[2]*c[2];for(let l of e){if(!l.br||l.pusta||l.lt&&this.rola[l.nr]!==5&&this.rola[l.nr]!==9)continue;let c=l.pk.d.obiekty[l.ob],h=c.b;if(Math.abs(o(h,s)+s[3])>=h[3]||c.krO<.3&&!this.rola[l.nr]&&!(this.scOk&&this.widacO(l)))continue;let f=l.pk.poz,u=l.pk.idx,m=[],d=1e9,x=-1e9,g=1e9,p=-1e9;for(let z=c.t[0];z<c.t[0]+c.t[1];z+=3){let S=3*u[z],k=3*u[z+1],R=3*u[z+2],I=[f[S]*s[0]+f[S+1]*s[1]+f[S+2]*s[2]+s[3],f[k]*s[0]+f[k+1]*s[1]+f[k+2]*s[2]+s[3],f[R]*s[0]+f[R+1]*s[1]+f[R+2]*s[2]+s[3]];if(I[0]<0==I[1]<0&&I[1]<0==I[2]<0)continue;let B=[S,k,R].map(H=>[f[H],f[H+1],f[H+2]]),U=[];for(let H=0;H<3;H++){let F=(H+1)%3;if(I[H]<0!=I[F]<0){let P=I[H]/(I[H]-I[F]),L=[0,1,2].map(D=>B[H][D]+(B[F][D]-B[H][D])*P);U.push([o(L,r),o(L,a)])}}if(U.length===2){m.push([...U[0],...U[1]]);for(let[H,F]of U)d=Math.min(d,H),x=Math.max(x,H),g=Math.min(g,F),p=Math.max(p,F)}}if(m.length<4)continue;let _=m.length>160?11:14,A=[];for(let z=1;z<_;z++)for(let S=1;S<_;S++){let k=d+(x-d)*(z+.13)/_,R=g+(p-g)*(S+.17)/_,I=0,B=1e9;for(let[U,H,F,P]of m){H>R!=P>R&&k<(F-U)*(R-H)/(P-H)+U&&(I^=1);let L=F-U,D=P-H,V=L*L+D*D,K=V>1e-9?Dn(((k-U)*L+(R-H)*D)/V,0,1):0,ot=Math.hypot(U+L*K-k,H+D*K-R);ot<B&&(B=ot)}I&&A.push([B,k,R])}if(!A.length){let z=m[m.length>>1];A.push([0,(z[0]+z[2])/2,(z[1]+z[3])/2])}A.sort((z,S)=>S[0]-z[0]);let w=Math.hypot(x-d,p-g),v=[A[0]];for(let z of A)v.length<3&&z[0]>A[0][0]*.45&&v.every(S=>Math.hypot(S[1]-z[1],S[2]-z[2])>w*.28)&&v.push(z);l.baza={P:l.P,N:l.N,r:l.r,s:l.s,n:l.n,dl:l.dl,kon:l.kon,nPrz:0};let M=l.n+v.length,y=new Float32Array(3*M),b=new Float32Array(3*M);y.set(l.P),b.set(l.N),v.forEach(([,z,S],k)=>{for(let R=0;R<3;R++)y[3*(l.n+k)+R]=r[R]*z+a[R]*S-s[R]*s[3],b[3*(l.n+k)+R]=-s[R]}),l.nPrz=l.n,l.P=y,l.N=b,l.n=M,l.r=new Float32Array(M).fill(.4),l.s=Float32Array.from({length:M},(z,S)=>S),l.dl=l.kon=M-1}},trafBryle(s,t){let{A:e,K:i}=this,n=i.P,r=i.zEkranu(s,t,1e3),a=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],o=Math.hypot(...a);for(let p=0;p<3;p++)a[p]/=o;let l=this.tnO&&this.tnO.t>.5?this.tnO.v:null,c=[];for(let p of e.E){if(!p.br||p.pusta||this.wz[p.nr]<.5)continue;let _=p.pk,A=_.d.obiekty[p.ob],w=A.krO;if(w<.04&&!((p.lt||Yu.test(p.br.bar))&&(this.rola[p.nr]||this.scOk)))continue;let v=A.b,M=v[0]-n[0],y=v[1]-n[1],b=v[2]-n[2],z=M*a[0]+y*a[1]+b*a[2];if(M*M+y*y+b*b-z*z>v[3]*v[3]*1.02)continue;let S=_.poz,k=_.idx,R=1e9;for(let I=A.t[0],B=A.t[0]+A.t[1];I<B;I+=3){let U=3*k[I],H=3*k[I+1],F=3*k[I+2],P=S[H]-S[U],L=S[H+1]-S[U+1],D=S[H+2]-S[U+2],V=S[F]-S[U],K=S[F+1]-S[U+1],ot=S[F+2]-S[U+2],W=a[1]*ot-a[2]*K,st=a[2]*V-a[0]*ot,at=a[0]*K-a[1]*V,ut=P*W+L*st+D*at;if(ut<1e-9&&ut>-1e-9)continue;let Z=1/ut,ct=n[0]-S[U],Dt=n[1]-S[U+1],j=n[2]-S[U+2],Q=Z*(ct*W+Dt*st+j*at);if(Q<0||Q>1)continue;let ht=Dt*D-j*L,gt=j*P-ct*D,Ct=ct*L-Dt*P,yt=Z*(a[0]*ht+a[1]*gt+a[2]*Ct);if(yt<0||Q+yt>1)continue;let Kt=Z*(V*ht+K*gt+ot*Ct);Kt<1||Kt>=R||l&&(n[0]+a[0]*Kt)*l[0]+(n[1]+a[1]*Kt)*l[1]+(n[2]+a[2]*Kt)*l[2]+l[3]<0||(R=Kt)}R<1e8&&c.push({e:p,t:R,kr:w})}if(!c.length)return null;c.sort((p,_)=>p.t-_.t);let h=c.find(p=>p.kr>=.6&&!p.e.lt),f=h?h.t:1e9,u=c.filter(p=>p.e.lt&&p.t<Math.min(f,c[0].t+60)+1.6).sort((p,_)=>p.e.b[3]-_.e.b[3])[0],m=u||h||c.find(p=>p.kr>=.04)||c[0],d=[n[0]+a[0]*m.t,n[1]+a[1]*m.t,n[2]+a[2]*m.t],x=0,g=1e9;for(let p=0;p<m.e.n;p++){let _=Math.hypot(m.e.P[3*p]-d[0],m.e.P[3*p+1]-d[1],m.e.P[3*p+2]-d[2]);_<g&&(g=_,x=p)}return{n:m.e.nr,s:x,d:0,z:i.glebokosc(d),zasl:!1,pt:d,szklo:m.kr<.6&&!m.e.lt}},wybierzO(s,{str:t,lot:e=!0,miejsce:i}={}){let{A:n}=this,r=n.E,a=Si(n,s,t,this.pl);if(!a.nry.length)return!1;if(this.wyb&&this.wyb.id===s&&this.wyb.str===a.str&&!this.czekaO)return e&&this.lotDoO(this.wyb.nry,this.wyb.gal,void 0,i),this.zadanie(),!0;this.wyb&&this.wyb.id!==s&&!this.wyb.zbior&&(this.wyb=null);let o=a.nry.filter(k=>!r[k].pusta);if(o.length<a.nry.length){if(this.czekaO=[s,{str:t,lot:e,miejsce:i}],!o.length)return!0}else this.czekaO=null;let l=new Set(o),c=k=>a.str==="S"||r[k].str===a.str||r[k].str==="S",h=k=>r[k].kol>7&&r[k].kol<12,f=(a.grupa?[]:(n.dz.get((n.D[s]||{}).od)||[]).flatMap(k=>n.poId.get(k)||[])).filter(k=>!l.has(k)&&c(k)&&(h(o[0]??k)||!h(k))),u=Ys(n,s).filter(k=>!l.has(k)&&c(k));if(a.grupa)for(let k of o)for(let R of Ys(n,r[k].id))!l.has(R)&&!r[R].lt&&c(R)&&u.push(R);this.rola.fill(0);for(let k of f)this.rola[k]=9;for(let k of u)this.rola[k]=4;for(let k of[...o,...u,...f])for(let R=r[k].rb,I=0;R>=0&&I<6;R=r[R].rb,I++)(!this.rola[R]||this.rola[R]===9)&&(this.rola[R]=3);let m=Kx(s),d=m?(n.poId.get(m)||[]).filter(k=>!r[k].pusta):[];for(let k of d)this.rola[k]=r[k].br?8:4;for(let k of o)this.rola[k]=5;let x=k=>!r[k].br&&!r[k].lin&&!r[k].pier&&r[k].kol<8,g=o.filter(x),p=(g.length?g:d.filter(x)).reduce((k,R)=>k<0||r[R].cz<r[k].cz||r[R].cz===r[k].cz&&r[R].gl<r[k].gl?R:k,-1);this.drogaZero();let _=[],A=0,w=new Set;if(p>=0){_=Zs(n,p);for(let R of _)this.rola[R.nr]||(this.rola[R.nr]=R.nr===r[p].rod?3:2);let k=[...g.length?g:d.filter(x)];for(;k.length;){let R=k.pop();w.has(R)||(w.add(R),this.rola[R]||(this.rola[R]=4),k.push(...r[R].dz))}for(let R of _)this.rury.ust(R.nr,1,0,R.od),this.rury.ust(R.nr,1,1,R.do),A=Math.max(A,R.od+R.do);for(let R of w)_.some(I=>I.nr===R&&R!==p)||(this.rury.ust(R,1,0,r[R].d0),this.rury.ust(R,1,1,r[R].dl),A=Math.max(A,r[R].d0+r[R].dl))}else for(let k of o)if(r[k].rod>=0)for(let R=r[k].rod,I=0;R>=0&&I<40;R=r[R].rod,I++)this.rola[R]||(this.rola[R]=2);this.rury.wyslij();let v=o.reduce((k,R)=>r[R].b[3]>r[k].b[3]?R:k,o[0]),M=[0,1,2].map(k=>o.reduce((R,I)=>R+r[I].b[k],0)/o.length),y=null,b=null;for(let k=s,R=0;k&&R<14;k=(n.D[k]||{}).od,R++)if(n.sceny[k]){y=n.sceny[k],b=k;break}if(!y&&a.grupa){let k=new Map,R=0;for(let B of o)for(let U=r[B].id,H=0;U&&U!==s&&H<14;U=(n.D[U]||{}).od,H++){let F=n.sceny[U]&&n.sceny[U].tnij;if(n.sceny[U]){if(F){let P=F.join();k.set(P,(k.get(P)||0)+1)}break}}for(let B of o)R++;let I=[...k].sort((B,U)=>U[1]-B[1])[0];I&&I[1]>R*.42&&(y={tnij:I[0].split(",").map(Number)})}let z=(n.D[s]||{}).r,S=y;y&&y.tnij&&a.str==="P"&&b&&Math.abs(y.tnij[0])>.5&&!y.obie&&(S={...y,tnij:[-y.tnij[0],y.tnij[1],y.tnij[2],y.tnij[3]-(z==="nos"||z==="krtan"?1.3*y.tnij[0]:0)],widok:y.widok&&[-y.widok[0],y.widok[1]]}),this.C.scenaO("o:"+z+":"+(b||"")+":"+a.str+(y?"":s),S,a.str,z),this.scOk=null,this.scU=S&&S.ukryj&&S.ukryj.length?Ku(S.ukryj):null,this.scWl=a.grupa&&b===s,this.scWs=b===s,this.scP=S&&S.pokaz?new Set(S.pokaz):null;{let k=o.filter(I=>r[I].br&&!r[I].pusta&&!(this.scWl&&this.scU&&this.scU.test(r[I].id))).map(I=>({p:r[I].pk,i:r[I].ob})),R=k.length?mn[k[0].p.d.obiekty[k[0].i].bar]:null;this.C.prz.bezScian=this.scU,this.C.prz.worek=!!(S&&S.tnij)&&!/^(nos|krtan|tchawica)$/.test(z)&&!(this.scU&&this.scU.test("o-plat-gorny-p")),this.C.prz.wybrane(S&&S.tnij?k:[],R&&R[this.mNazwa==="dzien"?1:0])}return this.tnij(S&&S.tnij?S.tnij:null),this.wyb={id:s,str:a.str,nry:o,gal:u,gl:v,droga:_,srodek:M,zbior:l,grupa:!!a.grupa},this.imp=this.bez||p<0?null:{t:e?-250:0,T:Dn(1500+A*2.2,1900,3e3),razy:4,dl:A,oddech:!0,blysk:null},this.skalaCel=null,e&&this.lotDoO(o,u,void 0,i),this.korytarz(),this.napisy.trzeba=!0,this.mOst=null,this.gotGl=!1,this.zadanie(),!0},scenaOkolicy(s){let t=this.A.odd&&!this.wyb&&!this.napisy.zak&&Yx[s]||null;if((this.scOk||null)===t)return!!t;let e=t&&this.A.sceny[t];return t&&!(e&&e.tnij)?!1:(this.scOk=t,this.mOst=null,this.gotGl=!1,this.napisy.trzeba=!0,t?(this.C.scenaO("ok:"+t,e,"S",(this.A.D[t]||{}).r),this.scU=e.ukryj&&e.ukryj.length?Ku(e.ukryj):null,this.scWl=!0,this.scP=e.pokaz?new Set(e.pokaz):null,this.C.prz.bezScian=this.scU,this.C.prz.wybrane([],null),this.tnij(e.tnij),!0):(this.wyb||(this.tnij(null),this.scU=this.scP=null,this.C.scenaO(null)),!1))},lotDoO(s,t,e,i){let n=this.A.E,r=this.K,a=[],o=[0,0,0],l=[0,0,0,0],c=(P,L)=>{let D=n[P];if(!D.pusta)if(D.br){for(let V=0;V<D.n;V++)if(a.push([D.P[3*V],D.P[3*V+1],D.P[3*V+2],L]),L===1&&D.lt)for(let K=0;K<3;K++)o[K]+=D.N[3*V+K]}else{let V=Math.max(2,Math.min(24,Math.ceil(D.dl/8)));for(let K=0;K<=V;K++)Ce(D,D.dl*K/V,l),a.push([l[0],l[1],l[2],L])}};if(i){let P=this.scT,L=r.F;if((!P||-(L[0]*P[0]+L[1]*P[1]+L[2]*P[2])>-.12)&&(c(i.n,1),a.length))return this.kadrDotyk(a,i)}for(let P of s)c(P,1);if(!a.length)return;let h=0;{let P=[0,1,2].map(L=>a.reduce((D,V)=>D+V[L],0)/a.length);for(let L of a)h=Math.max(h,Math.hypot(L[0]-P[0],L[1]-P[1],L[2]-P[2]))}if(h<60)for(let P of t)n[P].b[3]<Math.max(30,h*2.4)&&c(P,.6);let f=n[s.find(P=>n[P].widok)??s[0]],u=Math.hypot(...o),m=this.C.widokSc&&(this.scWs||!f.widok),d=m?this.C.widokSc:null;if(!d&&f.widok){let P=f.str==="P"&&(this.A.poId.get(f.id)||[]).map(L=>n[L]).find(L=>L.str==="L"&&L.widok);d=P&&P.widok[0]===f.widok[0]&&P.widok[1]===f.widok[1]?[-f.widok[0],f.widok[1]]:f.widok}if(!d&&u>.25*a.length&&(d=[Math.atan2(o[0],-o[1])*57.3,Dn(Math.asin(o[2]/u)*57.3*.8,-50,60)]),!d){let P=[0,1,2].map(L=>a.reduce((D,V)=>D+V[L],0)/a.length);d=[Math.abs(P[0])>12?Dn(P[0]*1.1,-45,45):24,8]}if(this.scT&&!m){let P=this.scT,L=d[0]*Math.PI/180,D=d[1]*Math.PI/180;-(Math.sin(L)*Math.cos(D)*P[0]-Math.cos(L)*Math.cos(D)*P[1]+Math.sin(D)*P[2])<.45&&(d=Math.abs(P[2])>.7?[0,P[2]<0?78:-70]:[Math.atan2(-P[0],P[1])*57.2958,4])}let[x,g]=r.wolne(),p=d[0]*Math.PI/180,_=d[1]*Math.PI/180,A=[Math.cos(p),Math.sin(p),0],w=[-Math.sin(p)*Math.sin(_),Math.cos(p)*Math.sin(_),Math.cos(_)],v=[-Math.sin(p)*Math.cos(_),Math.cos(p)*Math.cos(_),-Math.sin(_)],M=(P,L)=>P[0]*L[0]+P[1]*L[1]+P[2]*L[2],y=1e9,b=-1e9,z=1e9,S=-1e9,k=0;for(let P of a){let L=M(P,A),D=M(P,w);y=Math.min(y,L),b=Math.max(b,L),z=Math.min(z,D),S=Math.max(S,D),k+=M(P,v)/a.length}let R=(y+b)/2,I=(z+S)/2,B=[0,1,2].map(P=>A[P]*R+w[P]*I+v[P]*k),U=r.calosc(),H=this.C.kadrMin||Math.max(44,Math.min(96,h*3.4)),F=Dn(Math.min(x*.56/Math.max(6,b-y),g*.6/Math.max(6,S-z),Math.min(x,g*1.15)/H),U*1.02,26);return this.skalaCel=F,r.lec({az:d[0],el:d[1],cel:B,skala:F},e)},tnij(s){let t=this.tnO,e=t&&s&&t.v.every((i,n)=>Math.abs(i-s[n])<.001);this.scT=s?s.slice():null,s&&!e?this.tnO={v:s.slice(),t:this.bez?1:0,cel:1}:t&&(t.cel=s?1:0),this.zadanie()},krokCiecia(s){let t=this.tnO;return t?t.t===t.cel?(t.cel||(this.tnO=null,this.socz.u.uTnM.value=0,this.brud=!0),!1):(t.t=this.bez?t.cel:Dn(t.t+(t.cel?s/760:-s/380),0,1),!0):!1},ustawCiecie(){let s=this.tnO,t=this.socz.u;if(!s||s.t<=0)return t.uTnM.value=0,!1;let e=this.K,i=s.t*s.t*(3-2*s.t),n=s.v,r=n[3]+(1-i)*105,a=o=>n[0]*o[0]+n[1]*o[1]+n[2]*o[2];return t.uTnM.value=1,t.uTnK.value.set(a(e.R),a(e.U),-a(e.F),a(e.P)+r),this.C.prz.licz(this.R,e,[n[0],n[1],n[2],r],e.W,e.H,this.dpr)},zaslonB(s,t,e){let i=this.K.F,n=s.N;return s.br&&!s.pier&&n[3*t]*i[0]+n[3*t+1]*i[1]+n[3*t+2]*i[2]>.15?!0:this.poCieciu(s.P[3*t],s.P[3*t+1],s.P[3*t+2])||this.G.w_(e[0],e[1])<e[2]-1.6-Math.min(4,s.b[3]*.05)},poCieciu(s,t,e){let i=this.tnO&&this.tnO.cel&&this.tnO.v;return!!i&&s*i[0]+t*i[1]+e*i[2]+i[3]<-.3}},Ju=null,Qu=s=>{Ju=s};var de=(s,t,e)=>Math.min(e,Math.max(t,s)),Ei=(s,t,e)=>(e=de((e-s)/(t-s),0,1),e*e*(3-2*e)),cc=(s,t,e,i)=>{let n=1e9,r=-1e9,a=1e9,o=-1e9;for(let l of s){let c=l[0]-i[0],h=l[1]-i[1],f=l[2]-i[2],u=c*t[0]+h*t[1]+f*t[2],m=-(c*e[0]+h*e[1]+f*e[2]);u<n&&(n=u),u>r&&(r=u),m<a&&(a=m),m>o&&(o=m)}return[n,r,a,o]},Mo=(s,t,e,i,n,r)=>{let a=de(s,-r*i,r*i),o=a+t*n,l=a+e*n,c=.45*i;return l-o<=2*c&&(l>c?a-=l-c:o<-c&&(a-=o+c)),de(a,-.36*i,.36*i)};Qu($s);var hc={nos:[[0,-146,1499],-90,0,122,112],krtan:[[0,-107,1408],32,6,96,96],tchawica:[[2,-95,1318],0,3,190,230],pluca:[[2,-110,1228],0,3,330,330],oplucna:[[2,-110,1210],0,3,360,370],srodpiersie:[[2,-98,1240],70,4,236,270],calosc:null,glowa:[[4,-88,1492],32,4,330,400],kg:[[285,-78,1050],14,4,420,860],klatka:[[4,-168,1228],0,3,420,420],brzuch:[[0,-72,1020],0,3,360,380],miednica:[[0,-122,848],0,6,350,300],kd:[[105,-70,395],16,4,380,960]},td=(s,t)=>{let e=so(s,t);return t==="t"?{...e,tlum:s==="noc"?"#d85a4e":"#d0665b",tlumMoc:.92}:t==="z"?{...e,tlum:s==="noc"?"#4a6fb8":"#6f8fc9",tlumMoc:.92}:e},bo=async s=>{let t=await fetch(s);if(!t.ok)throw Object.assign(new Error("Nie uda\u0142o si\u0119 wczyta\u0107: "+s),{kod:"dane"});return t.json()},fs=class{constructor(t,e,i){if(this.el=t,this.o=e,this.na=e.na||{},this.bez=matchMedia("(prefers-reduced-motion: reduce)").matches,t.classList.add("a3d"),!document.getElementById("a3d-css")){let r=document.createElement("style");r.id="a3d-css",r.textContent=uu,document.head.append(r)}let n;try{n=this.R=new Qa({antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(r){throw Object.assign(new Error("Ta przegl\u0105darka nie potrafi pokaza\u0107 modelu 3D (brak WebGL 2)."),{kod:"brak-webgl",powod:r})}n.autoClear=!1,n.toneMapping=Ns,n.info.autoReset=!1,t.prepend(n.domElement),this.socz=new ro,this.zas=new Map,this.wstaw(i,e.drzewo,e.uklad||"t"),this.nazwaF=e.nazwa||(r=>this.A.D[r]&&this.A.D[r].n||r),this.numF=e.numer||null,this.K=new uo(t,{zadanie:()=>this.zadanie(),klik:(r,a,o,l,c)=>this.klik(r,a,o,l,c),najazd:(r,a)=>this.najazdNa(r,a),poczatek:()=>{this.oglPocz=!0,this.na.ruch&&this.na.ruch()},nacisk:r=>{let a=this.traf(r[0],r[1],22);a&&this.ustNaj(a.n,null)},oddal:()=>{let r=this.K,a=r.skala/2.3;r.lec(a<r.calosc()*1.12?{cel:fo.cel,skala:r.calosc()}:{skala:a},460)},lupa:(r,a)=>this.lupa(r,a),wlasny:()=>{this.okol=null},punktPod:(r,a)=>this.punktPod(r,a),osObrotu:()=>this.osObrotu()}),this.K.bezRuchu=this.bez,this.tlo=new _o,this.C=new xo(this.socz,e.motyw||"noc"),this.G=new yo,this.napisy=new vo(t,this),this.dym=document.createElement("div"),this.dym.className="a3d-dym",t.append(this.dym),this.C.uklad(this.ukl,this.A.poId.has("pien-plucny"),this.A.poId.has("z-glowna-gorna")),this.rozw=!1,this.pl=e.plec||"m",this.C.plec=this.pl,this.diskS=0,this.brud=!0,this.klatek=0,this.jakosc=0,this.czasy=[],this.fr=new Ki,this.mx=new ve,this.oN=null,this.ost3=[0,0,0],this.ustMotyw(e.motyw||"noc"),this.rozmiar(),this.progi(!0),n.domElement.addEventListener("webglcontextlost",this.fUtr=r=>{r.preventDefault(),this.utr=!0,clearTimeout(this.tUtr),this.tUtr=setTimeout(()=>this.utr&&this.blad(Object.assign(new Error("Karta graficzna przerwa\u0142a rysowanie modelu 3D."),{kod:"utrata"})),2500)}),n.domElement.addEventListener("webglcontextrestored",this.fWr=()=>{this.utr=!1,clearTimeout(this.tUtr),this.rozmiar(),this.rury.wyslij(),this.zadanie()}),typeof ResizeObserver=="function"&&(this.ob=new ResizeObserver(()=>this.rozmiar()),this.ob.observe(t)),this.fWid=()=>{document.hidden||this.zadanie()},document.addEventListener("visibilitychange",this.fWid),e.stan?this.ustaw(e.stan):e.wejscie!==!1&&!this.bez&&(this.wejscie={t:0},this.K.az=-34,this.K.lnS-=.1,this.K.licz()),this.zadanie()}zbuduj(t,e,i){let n=performance.now(),r=ou(e,i),a=new lo(r,this.socz),o=c=>{let h=new be;return h.matrixWorldAutoUpdate=!1,h.add(c),h},l={A:r,rury:a,s:[a.rury,a.tlum,a.duch,a.posw].map(o),ms:Math.round(performance.now()-n)};return this.zas.set(t,l),l}wstaw(t,e,i){let n=this.zas.get(i)||this.zbuduj(i,t,e);this.ukl=i,this.el.classList.toggle("uz",i==="z"),this.el.classList.toggle("uo",i==="o"),this.czekaO=null,this.scT=this.scU=this.scP=this.scOk=null,this.tnO&&(this.tnO.cel=0),n.rury.u.uImpS.value.set(...i==="o"?[900,7e3]:[160,9e3]),this.A=n.A,this.rury=n.rury,n.rury.u.uKier.value=i==="z"?-1:1,[this.sR,this.sT,this.sD,this.sP]=n.s,this.czasBud=n.ms;let r=this.N=this.A.E.length;for(let a of["wz","wzC","przyg","wyr","naj","zlo"])this[a]=new Float32Array(r);for(let a of["rola","zlC","wyrJest"])this[a]=new Uint8Array(r);for(let a=0;a<r;a++){for(let o=0;o<4;o++)this.rury.ust(a,0,o,0);this.rury.ust(a,1,1,-1),this.rury.ust(a,1,3,0)}this.rury.wyslij(),this.numery=new Map,[...this.A.poId.keys()].forEach((a,o)=>this.numery.set(a,o+1)),this.wyb=null,this.krazki=[],this.imp=null,this.najN=-1,this.najZ=null,this.najK="",this.wzS=null,this.lup&&this.lupa(null)}async uklad(t,e={}){if(!t||t===this.ukl)return this.ukl;let i=this.uNr=(this.uNr||0)+1,n=null;return!this.zas.has(t)&&(n=await e.dane,typeof n=="string"&&(n=await bo(n)),n=await tr(n),!n||!Array.isArray(n.e))||this.koniec||i!==this.uNr||(n&&this.zbuduj(t,n,e.drzewo),this.rozkl&&this.rozkladKoniec(),this.scOk&&this.scenaOkolicy(null),this.wyb&&this.wybierz(null),this.podswietl(null),this.obok(null),this.koniecWejscia(),!this.bez&&this.klatek&&await new Promise(r=>{this.wejscie={t:0,T:460,kier:-1,ok:r},this.napisy.trzeba=!0,this.zadanie()}),this.koniec||i!==this.uNr)?!1:(e.nazwa&&(this.nazwaF=e.nazwa),e.numer&&(this.numF=e.numer),this.wejscie=null,this.wejF=null,this.napisy.wyczysc(),this.wstaw(n,e.drzewo,t),this.C.uklad(t,this.A.poId.has("pien-plucny"),this.A.poId.has("z-glowna-gorna")),this.C.oczy=!1,this.A.odd&&this.wczytajOdd(),this.barwy(this.mNazwa,this.mNazwa,0),this.progi(this.bez),this.bez||(this.wejscie={t:0,T:1500}),this.mOst=null,this.gotGl=!1,this.napisy.trzeba=!0,this.brud=!0,this.zadanie(),t)}krokWejscia(t){let e=this.wejscie;if(!e||e.stoi)return!1;if(e.kier===-1){e.t+=t;let a=Math.min(1,e.t/e.T);return this.wejF=Math.pow(1-a,1.5)*1900,a>=1&&(e.stoi=!0,e.ok()),!0}if(this.wyb||this.K.pal.size&&!e.T)return this.koniecWejscia();!e.t&&!e.T&&this.K.lec({az:0,el:0,cel:fo.cel,skala:this.K.calosc()},2300),e.t+=t;let i=e.T||2300,n=Math.min(1,e.t/i),r=(1-Math.pow(1-n,1.7))*1900;return n>=1?this.koniecWejscia():(this.wejF=r,!0)}koniecWejscia(){return this.wejscie&&(this.wejscie.ok&&this.wejscie.ok(),this.wejscie=null,this.wejF=null,this.rosnie=!0,this.napisy.trzeba=!0,this.brud=!0),!0}blad(t){this.na.blad?this.na.blad(t):console.error(t)}nazwa(t,e){return this.nazwaF(t,e)}numer(t,e){return this.numF?this.numF(t,e):this.numery.get(t)}async wczytajCialo(t){if(!t)return;t=t.replace(/\/?$/,"/");let e;try{e=await this.plik(t,"spis.json")}catch(o){this.blad(o);return}let i=e.paczki||e,n=(Array.isArray(i)?i:Object.entries(i).map(([o,l])=>({...l,n:o}))).map(o=>typeof o=="string"?{n:o}:o);this.adresC=t;let r=o=>o.n||o.nazwa||"";this.odloz=n.filter(o=>r(o)==="zyly").map(o=>({...o,adres:t}));let a=n.filter(o=>r(o)!=="zyly"&&!/^odd-/.test(r(o)));this.A.odd?(await this.wczytajPaczki(a.slice(0,1),t),this.wczytajOdd(),await this.wczytajPaczki(a.slice(1),t)):await this.wczytajPaczki(a,t)}async plik(t,e){let i=this.o.wstepne&&this.o.wstepne[e];if(i){this.o.wstepne[e]=null;try{return await i}catch{}}return bo(t+e)}async wczytajPaczki(t,e){let i=this.C.paczki.length?1:0,n=i;for(let r of t){if(this.koniec)return;let a=r.n||r.nazwa||r.id||r.pak||r.plik;try{let o=await this.plik(e,r.plik||a+".json");if(this.koniec)return;let l=await $s(o);if(this.koniec)return;let c=this.C.dodaj(l,a);if(await this.skompiluj(c),this.koniec)return;!i&&this.bez&&this.C.krok(0,!0),i++,this.brud=!0,this.gotGl=!1,this.zadanie(),this.wyb&&this.C.przelicz(),this.na.gotowe&&this.na.gotowe(a,i-n,t.length)}catch(o){this.blad(Object.assign(o,{kod:o.kod||"dane"}))}await new Promise(o=>setTimeout(o,30))}}async skompiluj(t){let{R:e,C:i,K:n}=this;try{e.compileAsync&&await Promise.race([Promise.all([e.compileAsync(i.pelne,n.kam),e.compileAsync(i.szklo,n.kam),e.compileAsync(i.skora,n.kam)]),new Promise(r=>setTimeout(r,4e3))])}catch{}t.gotowe=!0,i.zmiana=!0,this.brud=!0}rozmiar(){if(this.koniec)return;let t=this.el.clientWidth||1,e=this.el.clientHeight||1,i=Math.min(window.devicePixelRatio||1,2);t===this.K.W&&e===this.K.H&&i===this.dprM||(this.dprM=i,this.K.rozmiar(t,e),this.R.setPixelRatio(i),this.R.setSize(t,e,!1),this.dpr=i,this.socz.rozmiar(t,e,i),this.G.rozmiar(t,e),this.napisy.rozmiar(t,e,i),this.napisy.trzeba=!0,this.brud=!0,this.gotGl=!1,this.odnowR(),this.zadanie())}ustDpr(t){Math.abs(t-this.dpr)<.01||(this.dpr=t,this.R.setPixelRatio(t),this.socz.u.uSoczE.value.set(Math.floor(this.K.W*t),Math.floor(this.K.H*t)),this.brud=!0)}ustMotyw(t){let e=this.mNazwa,i=no[t]?t:"noc";this.mNazwa=i,this.mot=no[i],this.el.classList.toggle("noc",i==="noc"),this.el.classList.toggle("dzien",i==="dzien"),this.mPrz=e&&e!==i&&!this.bez&&this.klatek?{a:e,b:i,t:0}:null,this.barwy(this.mPrz?e:i,i,0),this.napisy.trzeba=!0,this.zadanie()}barwy(t,e,i){let n=so(t,this.ukl),r=so(e,this.ukl);if(this.rury.motyw(n,r,i),this.ob2){let o=this.ob2.k;this.ob2.z.rury.motyw(td(t,o),td(e,o),i)}this.tlo.motyw(n,r,i),this.C.motyw(t,e,i);let a=o=>o==="noc"?.34:.42;this.socz.u.uSzklo.value=a(t)+(a(e)-a(t))*i,this.brud=!0}krokMotywu(t){let e=this.mPrz;return e?(e.t=Math.min(1,e.t+t/420),e.t>=1?(this.mPrz=null,this.barwy(e.b,e.b,0)):this.barwy(e.a,e.b,Ei(0,1,e.t)),!0):!1}odsun(t,e){let i=this.K,{E:n,kolej:r}=t,a=i.cel,[o,l]=i.wolne(i.marB),c=i.skala/(Math.min(o,l)/2),h=t.ods||(t.ods=new Float32Array(n.length)),f=Math.log(e==="z"?1.3:e==="t"?1.08:1)+Math.log(de(.4/i.calosc(),1,1.16));this.celO=[a[0],a[1],a[2]],h.fill(9);for(let u=r.length-1;u>=0;u--){let m=r[u],d=n[m],x=Math.max(0,Math.hypot(d.b[0]-a[0],d.b[1]-a[1],d.b[2]-a[2])-d.b[3]*.45)*c,g=Math.min(h[m],f+de((x-.62)*.8,0,.95));h[m]=g,d.rod>=0&&g<h[d.rod]&&(h[d.rod]=g)}return h}odjechal(){let t=this.celO,e=this.K.cel;return!t||Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])*this.K.skala>22}progi(t){this.scOk&&!this.wyb&&this.K.m<1.5&&!this.K.lot&&this.scenaOkolicy(null),this.A.odd&&(this.okO=this.okolicaO());let{E:e,kolej:i}=this.A,n=Math.log(Math.max(.01,this.K.m)),r=this.wyb&&!this.rozw?.95:0,a=this.wyb&&!this.rozw?this.C.bezOk:null,o=this.odsun(this.A,this.ukl),l=this.wyb&&this.wzS;for(let c of i){let h=e[c],f=this.rola[c],u=this.rozw||h.m0<=0||f||this.zlC[c]?1:de((n-r-o[c]-h.l0)*h.lk,0,1);if(this.A.odd&&(!f&&!this.zlC[c]&&this.najN!==c&&!this.widacO(h)||this.scU&&!this.zlC[c]&&(f!==5||this.scWl)&&this.scU.test(h.id))&&(u=0),h.pusta&&(u=0),h.plec&&h.plec!==this.pl&&(u=0),a&&(!f||f===2)&&a.includes(h.okol)&&(u=0),l&&u<l[c]&&(u=Math.max(u,Math.min(l[c],n>=this.lmS-.03?1:de((n-o[c]-h.l0)*h.lk,0,1)))),u>0&&h.rod>=0&&!(h.m0<=0)){let m=this.wz[h.rod];!t&&m<h.ul-.015&&(u=0)}this.wzC[c]=u,t&&(this.wz[c]=u,this.rury.ust(c,0,0,u*u*(3-2*u)))}t&&this.rury.wyslij(),this.A.odd&&this.kryciaO()}krokStanu(t){let e=this.N,i=this.rury,n=this.rozkl?this.rozkl.zbior:null,r=this.bez,a=r?1:1-Math.exp(-t/135),o=r?1:1-Math.exp(-t/105),l=t/430,c=!!this.wyb,h=this.wejscie?this.wejF||0:null,f=!1;for(let u=0;u<e;u++){let m=this.wzC[u],d=this.wz[u];if(h!=null){let v=this.A.E[u];m=Math.min(m,de((h-v.d0)/v.dl,0,1)),d=m,this.wz[u]!==d&&(this.wz[u]=d,i.ust(u,0,0,d),f=!0)}if(d!==m){let v=(m-d)*a;r||(v=de(v,-l,l)),d+=v,Math.abs(m-d)<.002&&(d=m),this.wz[u]=d,i.ust(u,0,0,n&&n.has(u)?0:d*d*(3-2*d)),f=!0}let x=this.rola[u],g=Math.fround(c&&(x<4||x>=7)&&!this.zlC[u]?x===7?.74:x===3?.3:x===2?.12:this.najN===u?.45:1:0),p=Math.fround(x===5?1:x===4?.5:x===6?.3:x===2?.22:0),_=this.zlC[u],A=this.najN===u||this.najZ&&this.najZ.has(u)?1:0,w=this.przyg[u];w!==g&&(w+=(g-w)*o,Math.abs(g-w)<.01&&(w=g),this.przyg[u]=w,i.ust(u,0,1,w),f=!0),w=this.wyr[u],w!==p&&(w+=(p-w)*o,Math.abs(p-w)<.01&&(w=p),this.wyr[u]=w,i.ust(u,0,2,w),f=!0),w=this.naj[u],w!==A&&(w+=(A-w)*(r?1:1-Math.exp(-t/60)),Math.abs(A-w)<.01&&(w=A),this.naj[u]=w,i.ust(u,0,3,w),f=!0),w=this.zlo[u],w!==_&&(w+=(_-w)*o,Math.abs(_-w)<.01&&(w=_),this.zlo[u]=w,i.ust(u,1,3,w),f=!0),this.wyrJest[u]=this.wyr[u]>.3||this.naj[u]>.02||this.zlo[u]>.02?1:0}return f&&i.wyslij(),f}krokImpulsu(t){let e=this.imp,i=this.rury.u;if(!e)return i.uImpM.value=0,this.C.blask(null),!1;e.t+=t;let n=e.t/e.T,r=Math.floor(n);if(r>=e.razy)return this.imp=null,i.uImpM.value=0,this.C.blask(null),!0;let a=i.uKier.value<0;if(i.uImp.value=a?e.dl+60-(n-r)*(e.dl+420):-60+(n-r)*(e.dl+420),i.uImpM.value=Ei(0,.06,n-r)*(r===e.razy-1?1-.3*(n-r):1),e.oddech){let o=r%2,l=n-r,c=.5-.5*Math.cos(Math.PI*l);return i.uImp.value=-160+(o?1-c:c)*(e.dl+320),i.uImpM.value=.38*Ei(0,.12,l)*(1-Ei(.86,1,l))*(r>=2?.72:1),!0}if(e.blysk)for(let[o,l,c]of e.blysk){let h=(i.uImp.value-l)/c;this.C.blask(o,i.uImpM.value*(h>0===a?Math.exp(-h*h):Math.exp(-h*h*.16)))}return!0}ukryte(t){return!!(this.rozkl&&this.rozkl.ukryte(t))}priorytet(t){let e=this.A.E[t],i=this.rola[t];if(this.A.odd){let n=e.wag||0;return this.wyb?i===5?this.wyb.grupa?(this.wyb.nry.length>12?360:640)+n:1e3:this.zlC[t]||this.najN===t?700:i===4?520+n-(e.kol>7&&e.kol<12?60:0):i===3?390:i===9?this.napisy.zak?-1:240+n:-1:this.zlC[t]?700:[0,62,46,32,20][e.p]-(e.kol>7?14:0)+(e.br&&!e.lt?6:0)+n*.7}return this.wyb?i===5?1e3:this.zlC[t]||this.najN===t?700:i===4?520-e.ul*20:i===3?390:i===6?this.napisy.zak?-1:300:i===7?200:-1:this.zlC[t]?700:[0,62,46,32,20][e.p]}zaslon(t,e){return this.G.w_(t[0],t[1])<t[2]-e-3.5}krokSoczewki(t){let e=this.K,[i,n]=e.wolne(),r=Math.min(i,n),a=this.bez,o=[],l=!1;{let m=this.C.uSk.value;m.x=1-.86*Ei(1.5,4.2,e.m),m.y=.93*(1-Ei(.02,.25,this.C.gl))*(1-.25*Ei(2,5,e.m))}{let m=this.krazki.some(d=>d.sila>.01);this.C.kosciCale(this.wyb?!!this.C.kc||this.diskS<.04:m&&!!this.C.kc)}let c=Ei(1.75,3.3,e.m)*(this.wyb||this.C.kc?0:1)*(this.ognT?1:0)*(this.A.odd?0:1)*(this.C.gl>.97?0:1)*(this.rozkl?0:1),h=c-this.diskS;Math.abs(h)>.002?(this.diskS+=h*(a?1:1-Math.exp(-t/160)),l=!0):this.diskS=c,this.diskS>.01&&o.push({x:e.cel[0],y:e.cel[1],z:e.cel[2],R:r*(.3+.05*Ei(3,9,e.m)),zapas:7/Math.max(1,e.m*.35)+1.5,sila:this.diskS});let f=e.skala,u=9+27*f;for(let m of this.krazki){let d=(this.wyb&&!this.C.kc?0:m.cel)-m.sila;this.wyb&&!this.C.kc&&(l=!0),Math.abs(d)>.003?(m.sila+=a?d:de(d*(1-Math.exp(-t/190)),-t/260,t/520),l=!0):m.sila=m.cel;let x=m.sila*m.sila*(3-2*m.sila);for(let g of m.L)o.push({x:g.x,y:g.y,z:g.z,zapas:g.zapas,R:Math.min(g.R0,u)+g.r*1.25*f,sila:x})}return this.krazki=this.krazki.filter(m=>m.cel||m.sila>.004),this.socz.ustaw(o),l}korytarz(){for(let l of this.krazki)l.cel=0;if(!this.wyb||this.C.bezSocz||this.A.odd)return;let t=[],e=[0,0,0,0],i=this.K,n=this.A.E,r=Math.max(.2,this.skalaCel||i.skala),a=(l,c,h,f)=>{let u=n[l],m=Math.max(3,(h-c)/60,f/3/r);for(let d=c;d<=h+.01;d+=m)Ce(u,d,e),t.push({x:e[0],y:e[1],z:e[2],R0:f,r:e[3],zapas:e[3]+1.6})},o=de(Math.min(...i.wolne())*.085,30,74);for(let l of this.wyb.nry)a(l,0,n[l].dl,o);for(let l of this.wyb.gal)a(l,0,Math.min(n[l].dl,Math.max(30,n[l].dl*.55)),o*.62);for(;t.length>190;)for(let l=t.length-1;l>0;l-=2)t.splice(l,1);this.krazki.push({sila:0,cel:1,L:t})}traf(t,e,i,n){let r=this.K,a=this.A.E,o=this.oT||(this.oT=[0,0,0]),l=null,c=-1e9;for(let h of a){let f=h.nr,u=this.wz[f];if(u<.25||h.br||this.ukryte(f))continue;r.rzut(h.b[0],h.b[1],h.b[2],o);let m=r.f/Math.max(1,o[2]);if(o[2]<r.near||Math.hypot(o[0]-t,o[1]-e)>h.b[3]*m*1.05+i+6)continue;let d=0,x=0,g=0,p=1e9,_=0,A=0,w=0,v=h.dl*u;for(let z=0;z<h.n&&!(h.s[z]>v&&z);z++){if(r.rzut(h.P[3*z],h.P[3*z+1],h.P[3*z+2],o),z){let S=o[0]-d,k=o[1]-x,R=S*S+k*k,I=R>1e-6?de(((t-d)*S+(e-x)*k)/R,0,1):0,B=Math.hypot(d+S*I-t,x+k*I-e),U=g+(o[2]-g)*I,H=Math.max(1.2,h.r[z]*r.f/Math.max(1,U));B-H<p&&(p=B-H,_=h.s[z-1]+(h.s[z]-h.s[z-1])*I,A=U,w=h.r[z])}d=o[0],x=o[1],g=o[2]}if(p>i)continue;let M=Math.max(0,p),y=this.zaslon([t,e,A],w),b=-M*1.6-(y?7:0)-A*.02*(n||1)-(this.wyb&&this.przyg[f]>.6?6:0)+(h.rs<1.2?1.2:0);b>c&&(c=b,l={n:f,s:_,d:M,z:A,zasl:y})}if(this.A.odd&&!this.rozkl){let h=this.trafBryle(t,e);if(h&&(!l||!(l.d<=Math.min(5,i)&&(h.szklo||l.z<h.z+2.5)&&!(this.wyb&&this.rola[h.n]&&!this.rola[l.n]))))return h}return l}punktPod(t,e){let i=this.K,n=this.traf(t,e,26);if(this.ognT=!!n,n)return i.zEkranu(t,e,n.z);let r=this.gotGl?this.G.w_(t,e):1/0;return isFinite(r)||(r=i.D),i.m<1.6&&(r=i.D+(r-i.D)*Ei(1,1.6,i.m)),i.zEkranu(t,e,r)}osObrotu(){let t=this.K,e=[0,-92,t.cel[2]];if(t.m<1.35)return e;let[i,n]=t.srodekEkranu(),r=null,a=[0,0,0];if(this.wyb){let c=Math.min(...t.wolne())*.38;for(let h of this.wyb.nry){let f=this.A.E[h];for(let u=0;u<f.n;u+=2){t.rzut(f.P[3*u],f.P[3*u+1],f.P[3*u+2],a);let m=Math.hypot(a[0]-i,a[1]-n);m<c&&(c=m,r=[f.P[3*u],f.P[3*u+1],f.P[3*u+2]])}}}if(!r){let l=this.traf(i,n,Math.min(...t.wolne())*.13);this.ognT=!!l,l&&(Ce(this.A.E[l.n],l.s,this.q4||(this.q4=[0,0,0,0])),r=this.q4.slice(0,3))}if(!r){let l=this.gotGl?this.G.w_(i,n):1/0;r=isFinite(l)?t.zEkranu(i,n,l+12):t.cel.slice()}let o=Ei(1.35,2.2,t.m);return r.map((l,c)=>e[c]+(l-e[c])*o)}klik(t,e,i,n,r){e==="touch"&&this.najN>=0&&this.ustNaj(-1);let a=n&&n.closest&&n.closest(".a3d-n"),o=null,l=null,c=null,h=!a&&!this.rozkl?this.napisy.kropka(t[0],t[1],e==="touch"?14:7):null;if(a)o=a.dataset.id,l=a.dataset.str;else if(h)o=h.id,l=h.str;else if(c=this.rozkl?this.rozkl.traf(t[0],t[1],e==="touch"?18:8):this.traf(t[0],t[1],e==="touch"?22:8),c){let f=this.A.E[c.n];o=f.id,l=f.str}if(clearTimeout(this.tKlik),i){let f=this.punktPod(t[0],t[1]);this.K.lec({cel:f,skala:Math.min(Math.exp(this.K.granice()[1]),this.K.skala*2.4)},620);return}if(!o&&this.rozkl&&this.rozkl.cel){this.rozklad(null);return}if(o){if(this.na.wybor&&this.na.wybor(o,l,a?"podpis":"cialo")===!1)return;this.wybierz(o,{str:l,miejsce:this.miejsce(c,o,l)})}else{if(e==="touch"&&this.wyb&&!this.rozkl&&(r||this.traf(t[0],t[1],38)))return;this.tKlik=setTimeout(()=>{this.koniec||this.na.wybor&&this.na.wybor(null,null,"tlo")===!1||this.wybierz(null)},e==="touch"?0:330)}}miejsce(t,e,i){let n=t&&t.n,r=t&&t.s;if(!t){let l=this.napisy.m.get(e+"|"+i);if(!l||l.n==null)return null;n=l.n,r=l.s}let a=this.A.E[n];if(!a||a.pusta)return null;if(a.br){let l=3*de(Math.round(r||0),0,a.n-1);return{n,p:t&&t.pt?t.pt.slice():[a.P[l],a.P[l+1],a.P[l+2]],r:0}}if(!a.r||!(a.dl>0))return null;let o=[0,0,0,0];return Ce(a,de(r||0,0,a.dl),o),{n,p:o.slice(0,3),r:o[3]}}lupa(t,e){let i=this.lup;if(!t){if(!i)return;if(this.lup=null,i.e.remove(),this.ustNaj(-1),e&&i.n>=0){let m=this.A.E[i.n];if(this.na.wybor&&this.na.wybor(m.id,m.str,"lupa")===!1)return;this.wybierz(m.id,{str:m.str,miejsce:this.miejsce(i.t,m.id,m.str)})}return}if(this.rozkl||this.wejscie)return!1;if(!i){let m=document.createElement("div"),d=document.createElement("canvas"),x=document.createElement("b");m.className="a3d-lupa",m.append(d,x),this.el.append(m);let g=148,p=Math.min(3,window.devicePixelRatio||1);d.width=d.height=Math.round(g*p),i=this.lup={e:m,c:d,b:x,S:g,d:p,n:-1,x:0,y:0,k:2.3},this.dym.classList.remove("w")}i.x=t[0],i.y=t[1];let n=i.t=this.traf(t[0],t[1],13),r=n?n.n:-1;if(r!==i.n||!i.b.textContent){i.n=r,this.ustNaj(r,null);let m=r>=0?this.A.E[r]:null;i.b.textContent=m?this.napisy.zak&&this.napisy.zak(m.id,m.str)?"?":this.nazwa(m.id,m.str):"przesu\u0144 palec na naczynie",i.e.classList.toggle("jest",!!m)}let{W:a,H:o}=this.K,l=i.S,c=i.b.offsetWidth,h=t[1]-l-62>4,f=de(t[0]-l/2,6,a-l-6),u=h?t[1]-l-62:de(t[1]-l/2,6,o-l-40);return i.e.style.transform=`translate(${h?f:t[0]<a/2?Math.min(a-l-6,t[0]+58):Math.max(6,t[0]-l-58)}px,${u}px)`,this.brud=!0,this.zadanie(),!0}rysujLupe(){let t=this.lup,e=t.c.getContext("2d"),i=this.R.domElement,n=i.width/this.K.W,r=t.S/t.k,a=t.c.width;e.fillStyle=this.mNazwa==="dzien"?"#f6ecdd":"#1d1311",e.fillRect(0,0,a,a),e.imageSmoothingQuality="high",e.drawImage(i,(t.x-r/2)*n,(t.y-r/2)*n,r*n,r*n,0,0,a,a),e.strokeStyle=this.mNazwa==="dzien"?"#3d2b20":"#fff3e2",e.lineWidth=1.5*t.d,e.beginPath(),e.arc(a/2,a/2,7*t.d,0,7),e.stroke()}najazdNa(t,e){if(!t){this.ustNaj(-1),this.rozkl&&this.rozkl.najedz(-1);return}if(this.K.wRuchu())return;if(this.rozkl){let r=this.rozkl.traf(t[0],t[1],7);this.rozkl.najedz(r?r.k:-1),this.ustNaj(r?r.n:-1,null);return}let i=e&&e.target&&e.target.closest&&e.target.closest(".a3d-n"),n=-1;if(i){let r=Si(this.A,i.dataset.id,i.dataset.str,this.pl);n=r.nry.length?r.nry[0]:-1}else{let r=this.napisy.kropka(t[0],t[1],7),a=r&&Si(this.A,r.id,r.str,this.pl),o=a&&a.nry.length?{n:a.nry[0]}:this.traf(t[0],t[1],7);n=o?o.n:-1}this.ustNaj(n,i?null:t)}ustNaj(t,e){if(t!==this.najN){this.najN=t,this.A.odd&&(this.rosnie=!0);let i=t>=0?this.A.E[t]:null;this.najZ=i?new Set(Si(this.A,i.id,i.str,this.pl).nry):null,this.el.classList.toggle("nad",t>=0);let n=i?i.id+"|"+i.str:"";n!==this.najK&&(this.najK=n,this.na.najazd&&this.na.najazd(i?i.id:null,i?i.str:null)),this.zadanie()}if(t>=0&&e){let i=this.A.E[t],n=this.napisy.m.get(i.id+"|"+i.str),r=this.napisy.zak&&this.napisy.zak(i.id,i.str);if(n&&n.cel&&this.napisy.tryb===!0)this.dym.classList.remove("w");else{this.dym.textContent=r?"?":this.nazwa(i.id,i.str),this.dym.classList.add("w");let a=this.dym.offsetWidth;this.dym.style.transform=`translate(${de(e[0]+14,4,this.K.W-a-6)}px,${de(e[1]-34,4,this.K.H-34)}px)`}}else this.dym.classList.remove("w")}kadruj(t,e,i){let n=this.K,r=this.A.E,a=[0,0,0,0],o=[0,0,0],l=[],c=i&&!r[i.n].splot?[i.n]:t;n.licz(),n.kotP=null;let h=(Q,ht)=>{let gt=r[Q],Ct=Math.max(2,Math.min(40,Math.ceil(ht/6)));for(let yt=0;yt<=Ct;yt++)Ce(gt,ht*yt/Ct,a),l.push([a[0],a[1],a[2],1])},f=0;for(let Q of c)h(Q,r[Q].dl),f=Math.max(f,r[Q].dl);let u=l.length;for(let Q of e)(c.includes(r[Q].rod)||!i)&&h(Q,Math.min(r[Q].dl,de(f*.12,4,22)));if(i)return this.kadrDotyk(l,i);let[m,d]=n.wolne(),x=Math.min(m,d),g=n.marC,p=(g.lewy+n.W-g.prawy)/2,_=(g.gora+n.H-g.dol)/2,A=Math.exp(n.granice()[1]),w=[0,0,0];for(let Q=0;Q<u;Q++)for(let ht=0;ht<3;ht++)w[ht]+=l[Q][ht]/u;n.rzut(w[0],w[1],w[2],o);let v=n.f/Math.max(1,o[2]),M=o[0]-p,y=o[1]-_,[b,z,S,k]=cc(l,n.R,n.U,w),R=Math.max(4,z-b,k-S),I=2*Math.max(.12,...t.map(Q=>r[Q].r[r[Q].r.length>>1])),[B,U]=this.C.widokSc||lc(this.A,t,l,r[t[0]],n.az),H=(Q,ht)=>[-Math.sin(Q)*Math.cos(ht),Math.cos(Q)*Math.cos(ht),-Math.sin(ht)],F=Math.PI/180,P=H(B*F,U*F),L=P[0]*n.F[0]+P[1]*n.F[1]+P[2]*n.F[2],D=0;for(let Q=0;Q<u;Q++)n.rzut(l[Q][0],l[Q][1],l[Q][2],o),Math.abs(o[0]-p)<m*.5&&Math.abs(o[1]-_)<d*.5&&D++;if(!n.lot&&D>=u*.85&&L>.4&&R*v<=.98*Math.max(m,d)&&(R*v>=.4*x||I*v>=7.5)&&I*v>=2)return this.posun(Mo(M,b,z,m,v,.3)-M,Mo(y,S,k,d,v,.3)-y,v);let V=B*F,K=U*F,ot=[Math.cos(V),Math.sin(V),0],W=[-Math.sin(V)*Math.sin(K),Math.cos(V)*Math.sin(K),Math.cos(K)],[st,at,ut,Z]=cc(l,ot,W,w),ct=de(Math.min(.74*m/Math.max(6,at-st),.74*d/Math.max(6,Z-ut),46/I),Math.min(n.calosc(),n.calosc(g)),A),Dt=(st+at)/2,j=(ut+Z)/2;return this.skalaCel=ct,n.lec({az:B,el:U,cel:[0,1,2].map(Q=>w[Q]+ot[Q]*Dt-W[Q]*j),skala:ct})}posun(t,e,i){let{R:n,U:r,cel:a,skala:o}=this.K,l=Math.hypot(t,e);return this.skalaCel=o,l<2?Promise.resolve(!0):this.K.lec({cel:a.map((c,h)=>c-(n[h]*t-r[h]*e)/i),skala:o},de(260+l*1.1,300,620))}kadrDotyk(t,e){let i=this.K,[n,r]=i.wolne(),a=Math.min(n,r),o=i.marC,l=e.p,c=[0,0,0];i.licz(),i.kotP=null,i.rzut(l[0],l[1],l[2],c);let h=c[0]-(o.lewy+i.W-o.prawy)/2,f=c[1]-(o.gora+i.H-o.dol)/2,u=i.f/Math.max(1,c[2]),{R:m,U:d}=i,[x,g,p,_]=cc(t,m,d,l),A=Math.max(4,g-x,_-p),w=e.r?2*Math.max(.12,e.r):0;if(w?(A*u>=.45*a||w*u>=7.5)&&w*u>=2.2:A*u>=.32*a)return this.posun(Mo(h,x,g,n,u,.25)-h,Mo(f,p,_,r,u,.25)-f,u);let v=this.skalaCel=Math.min(Math.max(i.skala,u,w?Math.min(.64*a/A,de(10+w,12,26)/w):.64*a/A,w?3.2/w:0),Math.max(Math.exp(i.granice()[1]),i.skala)),M=(z,S,k)=>{let R=(S-z)*v<=.9*k?.3:.2;return de(-(z+S)/2*v,-R*k,R*k)},y=M(x,g,n),b=M(p,_,r);return i.lec({cel:l.map((z,S)=>z-m[S]*y/v+d[S]*b/v),skala:v})}wybierz(t,{str:e,lot:i=!0,miejsce:n}={}){if(clearTimeout(this.tKlik),this.okol=null,t==null)return this.wzS=null,this.czekaO=null,this.A.odd&&(this.tnij(null),this.scU=this.scP=this.scOk=null,this.C.scenaO(null),this.mOst=null),this.wyb&&(this.rozkl&&this.rozklad(null),this.wyb=null,this.oczy(null),this.rola.fill(0),this.imp=null,this.drogaZero(),this.korytarz(),this.napisy.trzeba=!0,this.zadanie()),!0;if(this.A.odd)return this.wybierzO(t,{str:e,lot:i,miejsce:n});let r=Si(this.A,t,e,this.pl);if(!r.nry.length)return!1;if(this.wyb&&this.wyb.id===t&&this.wyb.str===r.str)return i&&this.kadruj(r.nry,this.wyb.gal,n),this.zadanie(),!0;this.rozkl&&this.rozklad(null);let a=this.A.E,o=new Set(r.nry),l=Qi[t]?Qi[t].gal.flatMap(p=>(this.A.poId.get(p)||[]).filter(_=>!a[_].cz)):[];if(!Qi[t])for(let p of r.nry)for(let _ of a[p].dz)!o.has(_)&&(!a[_].plec||a[_].plec===this.pl)&&l.push(_);let c=l.slice();for(let p=0;p<l.length&&l.length<900;p++)for(let _ of a[l[p]].dz)a[_].id===a[l[p]].id&&(a[_].p<=3||a[_].splot)&&!o.has(_)&&(!a[_].plec||a[_].plec===this.pl)&&l.push(_);this.wzS||(this.wzS=this.wzC.slice(),this.lmS=Math.log(Math.max(.01,this.K.m))),this.oczy(t,r.str),this.rola.fill(0);for(let p of l)if(a[p].ciag)for(let _ of a[p].dz)a[_].ul>.94&&!o.has(_)&&(!a[_].plec||a[_].plec===this.pl)&&(this.rola[_]=6);let h=r.nry.reduce((p,_)=>a[_].cz<a[p].cz?_:p,r.nry[0]),f=Zs(this.A,h);for(let p of f)this.rola[p.nr]=2;a[h].rod>=0&&(this.rola[a[h].rod]=3);for(let p of l)this.rola[p]=4;for(let p of r.nry)this.rola[p]=5;for(let p of[...r.nry,...l])for(let _=a[p].rod,A=0;_>=0&&A<40&&!this.rola[_];_=a[_].rod,A++)this.rola[_]=8;for(let p of this.C.tloN||[])for(let _ of this.A.poId.get(p)||[])(!this.rola[_]||this.rola[_]===8)&&(this.rola[_]=7);let u=[0,0,0,0];Ce(a[h],a[h].dl*.45,u),this.wyb={id:t,str:r.str,nry:r.nry,gal:l,gl:h,droga:f,srodek:n?n.p:u.slice(0,3)},this.drogaZero();let m=0;for(let p of f)this.rury.ust(p.nr,1,0,p.od),this.rury.ust(p.nr,1,1,p.do),m=p.od+p.do;let d=f[f.length-1].od,x=this.ukl==="z";for(let p of r.nry)p!==h&&(this.rury.ust(p,1,0,x?a[p].d0:d),x&&(m=Math.max(m,a[p].d0+a[p].dl)),this.rury.ust(p,1,1,a[p].dl));let g=m;for(let p of l)this.rury.ust(p,1,0,a[p].d0),this.rury.ust(p,1,1,a[p].dl),g=Math.max(g,a[p].d0+Math.min(a[p].dl,150));if(this.rury.wyslij(),this.imp=this.bez?null:{t:i?-350:0,T:de(900+g*1.15,1300,x?3e3:2600),razy:3,dl:g,blysk:x?this.blyski(f,t):null},this.skalaCel=null,i){let p=!n&&Qi[t];if(p){let[_,A]=this.K.wolne();this.skalaCel=Math.min(_*.8/p.mm[0],A*.8/p.mm[1]),this.K.lec({az:p.widok[0],el:p.widok[1],cel:p.cel,skala:this.skalaCel})}else this.kadruj(r.nry,c,n)}return this.korytarz(),this.napisy.trzeba=!0,this.zadanie(),!0}blyski(t,e){let i=[[/^z-plucn/.test(e)?/^przedsionek-lewy/:/^przedsionek-prawy/,0,46]];return t.wrotna&&i.push([/^watroba/,this.A.wrotny.srodek,80]),i}oczy(t,e){if(this.A.odd)return;let i=!1;for(let n=t,r=0;n&&r<20;r++){if(/^(t-oczna|z-oczna-(gorna|dolna)|z-srodkowa-siatkowki)$/.test(n)){i=!0;break}n=this.A.D[n]&&this.A.D[n].od}this.C.narzadDla(t),this.C.scena(t,e||"S",t&&(this.A.D[t]||{}).r),i!==!!this.C.oczy&&(this.C.oczy=i,this.C.przelicz(),this.gotGl=!1)}drogaZero(){for(let t=0;t<this.N;t++)this.rury.ust(t,1,1,-1);this.rury.wyslij()}lotDo(t,e,i,n){let r=this.A.E,a=this.K,[o,l]=a.wolne(),c=[],h=[0,0,0,0],f=(F,P,L,D)=>{let V=r[F],K=Math.max(2,Math.min(24,Math.ceil((L-P)/8)));for(let ot=0;ot<=K;ot++)Ce(V,P+(L-P)*ot/K,h),c.push([h[0],h[1],h[2],D])},u=0;for(let F of t)f(F,0,r[F].dl,1),u=Math.max(u,r[F].dl);for(let F of e)f(F,0,Math.min(r[F].dl,Math.max(18,u*.3,u<70?Math.min(110,r[F].dl*.7):0)),.7);for(let F of this.C.kadrZ||[])for(let P of this.A.poId.get(F)||[])f(P,0,r[P].dl,.4);let m=r[t[0]],[d,x]=this.C.widokSc||lc(this.A,t,c,m,a.az),g=d*Math.PI/180,p=x*Math.PI/180,_=[Math.cos(g),Math.sin(g),0],A=[-Math.sin(g)*Math.sin(p),Math.cos(g)*Math.sin(p),Math.cos(p)],w=[-Math.sin(g)*Math.cos(p),Math.cos(g)*Math.cos(p),-Math.sin(p)],v=(F,P)=>F[0]*P[0]+F[1]*P[1]+F[2]*P[2],M=1e9,y=-1e9,b=1e9,z=-1e9,S=0;for(let F of c){let P=v(F,_),L=v(F,A);M=Math.min(M,P),y=Math.max(y,P),b=Math.min(b,L),z=Math.max(z,L),S+=v(F,w)/c.length}let k=(M+y)/2,R=(b+z)/2,I=[0,1,2].map(F=>_[F]*k+A[F]*R+w[F]*S),B=a.calosc(),U=Math.max(...t.map(F=>r[F].r[0])),H=de(Math.min(o*.6/Math.max(14,y-M),l*.66/Math.max(14,z-b),44/U,Math.min(o,l)/(62+1.15*Math.max(y-M,z-b)),this.C.kadrMin?Math.min(o,l*1.15)/this.C.kadrMin:1e9),B*1.02,Math.min(B*34,26));return this.skalaCel=H,a.lec({az:d,el:x,cel:I,skala:H},n)}lec(t,{czas:e,str:i}={}){if(this.koniecWejscia(),this.ognT=["klatka","brzuch","miednica"].includes(t),this.okol=typeof t=="string"&&hc[t]?t:null,this.A.odd&&(this.mOst=null,this.scenaOkolicy(this.okol)),this.napisy.trzeba=!0,t==="calosc"||t==null)return this.K.lec({az:Math.abs(((this.K.az+180)%360+360)%360-180)<60?0:this.K.az,el:0,cel:fo.cel,skala:this.K.calosc()},e);let n=typeof t=="string"&&hc[t];if(n){let[a,o]=this.K.wolne(),l=Math.min(a*.86/n[3],o*.88/n[4]);return this.K.lec({cel:n[0],az:n[1],el:n[2],skala:Math.max(l,this.K.calosc())},e)}let r=[].concat(t).flatMap(a=>Si(this.A,a,i,this.pl).nry);return r.length?this.A.odd?(this.lotDoO(r,[],e),Promise.resolve(!0)):this.lotDo(r,[],null,e):Promise.resolve(!1)}widok(t,{czas:e}={}){this.koniecWejscia();let i={przod:[0,0],tyl:[180,0],lewy:[90,0],prawy:[-90,0],gora:[null,80],dol:[null,-70]}[t];if(i)return this.K.lec({az:i[0]==null?this.K.az:i[0],el:i[1]},e??700)}obroc(t,e=0){this.koniecWejscia();let i=this.K,n=i.lot?i.lot.b:{az:i.az,el:i.elw,cel:i.cel,w:1/i.skala};return i.lec({az:n.az+t,el:de(n.el+e,-88,88),cel:n.cel.slice(),skala:1/n.w},420)}przybliz(t){this.koniecWejscia();let e=this.K,i=e.lot?e.lot.b:{az:e.az,el:e.elw,cel:e.cel,w:1/e.skala},[n,r]=e.granice();return e.lec({az:i.az,el:i.el,cel:i.cel.slice(),skala:de(t/i.w,Math.max(Math.exp(n),e.calosc()),Math.exp(r))},380)}warstwy(t){if(t){if(t.zyly>0&&this.odloz&&this.odloz.length){let e=this.odloz;this.odloz=null,this.wczytajPaczki(e,e[0].adres)}Object.assign(this.C.war,t),this.C.przelicz(),this.gotGl=!1,this.zadanie()}return{...this.C.war}}glebokosc(t){return t!=null&&(this.C.gl=de(t,0,1),this.C.przelicz(),this.gotGl=!1,this.zadanie()),this.C.gl}podswietl(t,{str:e}={}){this.zlC.fill(0);for(let i of t||[])for(let n of Si(this.A,i,e||this.wyb&&this.wyb.str,this.pl).nry)this.zlC[n]=1;this.rosnie=!0,this.napisy.trzeba=!0,this.zadanie()}podpisy(t=!0){this.napisy.tryb=t,this.napisy.odswiez(),this.napisy.trzeba=!0,this.zadanie()}zakryj(t){this.napisy.zak=t||null,this.napisy.odswiez(),this.napisy.trzeba=!0,this.zadanie()}rozwin(t=!0){this.rozw=!!t,this.zadanie()}async obok(t,e={}){if(!t||t===this.ukl)return this.ob2&&(this.ob2.cel=0,this.zadanie()),this.obNr=(this.obNr||0)+1,null;let i=this.obNr=(this.obNr||0)+1;if(this.ob2&&this.ob2.k===t)return this.ob2.cel=1,this.zadanie(),t;if(!this.zas.has(t)){let a=await e.dane;if(typeof a=="string"&&(a=await bo(a)),a=await tr(a),this.koniec||i!==this.obNr||!a||!Array.isArray(a.e))return null;this.zbuduj(t,a,e.drzewo)}let n=this.zas.get(t),r=n.A.E.length;for(let a=0;a<r;a++){for(let o of[0,2,3])n.rury.ust(a,0,o,0);n.rury.ust(a,0,1,1),n.rury.ust(a,1,1,-1),n.rury.ust(a,1,3,0)}return n.rury.wyslij(),this.ob2={k:t,z:n,wz:new Float32Array(r),jeden:new Float32Array(r).fill(1),zero:new Uint8Array(r),t:0,cel:1},this.barwy(this.mNazwa,this.mNazwa,0),this.zadanie(),t}krokObok(t){let e=this.ob2;if(!e)return!1;let i=!1,n=this.bez;if(e.t!==e.cel&&(e.t=n?e.cel:de(e.t+(e.cel?t/420:-t/300),0,1),i=!0,!e.t&&!e.cel))return this.ob2=null,this.brud=!0,!0;let{E:r,kolej:a}=e.z.A,o=Math.log(Math.max(.01,this.K.m)),l=n?1:1-Math.exp(-t/140),c=this.odsun(e.z.A,e.k),h=!1;for(let f of a){let u=r[f],m=u.m0<=0?1:de((o-.28-c[f]-u.l0)*u.lk,0,1);(u.plec&&u.plec!==this.pl||u.rod>=0&&m&&e.wz[u.rod]<u.ul-.02)&&(m=0),m=Math.fround(m);let d=e.wz[f];d!==m&&(d+=(m-d)*l,Math.abs(m-d)<.004&&(d=m),e.wz[f]=d,e.z.rury.ust(f,0,0,d*d*(3-2*d)),h=!0)}return h&&e.z.rury.wyslij(),i||h}plec(t){if(t){let e=t!==this.pl&&this.wyb?this.wyb:null;this.pl=t,this.C.plec=t,e&&(this.wyb=null,this.rozkl&&this.rozkladKoniec(),this.wybierz(e.id,{str:e.str})||this.wybierz(null)),this.C.przelicz(),this.gotGl=!1,this.napisy.trzeba=!0,this.zadanie()}return this.pl}motyw(t){return t&&t!==this.mNazwa&&this.ustMotyw(t),this.mNazwa}krec(t,e,i){this.koniecWejscia(),this.okol=null,this.K.krec(t,e,i)}pusc(){this.K.pusc()}margines(t,e,i){this.K.margines(t,!1,e,i),this.napisy.trzeba=!0,this.odnowR(),this.zadanie()}widoczne(){return this.napisy.lista.map(t=>({...t}))}zmianaListy(){this.listaZm=!0}kam(){let t=this.K;return{az:+(((t.az+180)%360+360)%360-180).toFixed(2),el:+t.elw.toFixed(2),skala:+t.skala.toFixed(4),powiekszenie:+t.m.toFixed(3),srodek:t.cel.map(e=>+e.toFixed(1)),okolica:this.okol||null,w_ruchu:t.wRuchu()}}stan(){return{uklad:this.ukl,kamera:this.kam(),wybor:this.wyb?{id:this.wyb.id,str:this.wyb.str}:null,warstwy:{...this.C.war},glebokosc:this.C.gl,plec:this.pl,motyw:this.mNazwa,rozklad:!!(this.rozkl&&this.rozkl.cel),rozwin:this.rozw,podpisy:this.napisy.tryb,...this.kam()}}ustaw(t){if(!t)return;this.koniecWejscia(),t.motyw&&this.motyw(t.motyw),t.plec&&this.plec(t.plec),t.warstwy&&this.warstwy(t.warstwy),t.glebokosc!=null&&this.glebokosc(t.glebokosc),t.rozwin!=null&&this.rozwin(t.rozwin),t.podpisy!=null&&this.podpisy(t.podpisy),t.kamera&&(this.okol=null),t.wybor!==void 0&&this.wybierz(t.wybor&&t.wybor.id,{str:t.wybor&&t.wybor.str,lot:!1});let e=t.kamera;e&&this.K.lec({az:e.az,el:e.el,cel:e.srodek,skala:de((e.powiekszenie||1)*this.K.calosc(),...this.K.granice().map(Math.exp))},0),this.zadanie()}rozklad(t,e){if(t==null||t===!1)return this.rozkl&&this.rozkl.cel&&(this.rozkl.cel=0,this.rozkl.najedz(-1),this.wyb&&this.korytarz(),this.zglosR(!1),this.zadanie()),!0;if(this.A.odd&&!(this.A.poId.get(typeof t=="string"?t:(this.wyb||{}).id)||[]).some(i=>!this.A.E[i].br&&!this.A.E[i].lin&&!this.A.E[i].pier&&this.A.E[i].dz.length)||typeof t=="string"&&!(this.wyb&&this.wyb.id===t)&&!this.wybierz(t)||!this.wyb)return!1;if(this.rozkl){if(this.rozkl.wyb===this.wyb)return this.rozkl.cel=1,this.zglosR(!0),this.zadanie(),!0;this.rozkladKoniec()}this.opcR=e,this.rozkl=new ir(this,this.wyb,e);for(let i of this.rozkl.zbior)this.rury.ust(i,0,0,0);this.rury.wyslij();for(let i of this.krazki)i.cel=0;return this.imp=null,this.napisy.trzeba=!0,this.brud=!0,this.zglosR(!0),this.zadanie(),!0}zglosR(t){this.na.rozklad&&this.na.rozklad(t)}odnowR(){let t=this.rozkl;if(!t||!t.cel||t.wyb!==this.wyb)return;let e=t.t;t.zwolnij(),this.rozkl=new ir(this,this.wyb,this.opcR),this.rozkl.t=e;for(let i of this.rozkl.zbior)this.rury.ust(i,0,0,0);this.rury.wyslij(),this.brud=!0}rozkladKoniec(){let t=this.rozkl;if(this.rozkl=null,!!t){for(let e of t.zbior){let i=this.wz[e];this.rury.ust(e,0,0,i*i*(3-2*i))}this.rury.wyslij(),t.zwolnij(),this.napisy.trzeba=!0,this.brud=!0,this.zadanie()}}spij(t){this.sen=!!t,this.sen?(cancelAnimationFrame(this.raf),this.raf=0):(this.oN=null,this.brud=!0,this.zadanie())}zadanie(){this.praca=!0,!(this.raf||this.koniec||this.utr||this.sen)&&(this.raf=requestAnimationFrame(t=>this.klatka(t)))}klatka(t){if(this.raf=0,this.koniec||this.utr)return;let e=this.oN==null,i=e?16:Math.max(1,t-this.oN);this.oN=t;let n=Math.min(i,500),r=this.K;this.praca=!1;let a=this.krokWejscia(n)|this.krokMotywu(n),o=r.krok(n)|(r.pal.size&&r.gestem?1:0),l=r.m;(l!==this.mOst||this.odjechal()||this.rozw!==this.rwO||this.wyb!==this.wyO||this.pl!==this.plO||this.rosnie)&&(this.mOst=l,this.rwO=this.rozw,this.wyO=this.wyb,this.plO=this.pl,this.progi());let c=this.krokStanu(n);this.rosnie=c;let h=this.C.krok(n,this.bez),f=this.krokSoczewki(n)|this.krokCiecia(n),u=this.krokImpulsu(n)|this.krokObok(n),m=this.rozkl?this.rozkl.krok(n):!1,d=!!(o||c||h||f||u||m||a);(d||this.brud)&&(d&&e&&this.dprR&&this.ustDpr(Math.min(this.dprM,this.dprR)),d&&!e&&this.pomiar(i),this.rysuj()),(o||c||h||f)&&(this.gotGl=!1);let x=this.napisy.klatka(n,!!(o||c));this.listaZm&&(this.listaZm=!1,this.na.widoczne&&this.na.widoczne(this.widoczne())),this.na.kamera&&(o||!this.kamD)&&(this.kamD=!o,this.na.kamera(this.kam())),r.gestem=!1,d||x||this.praca?this.zadanie():this.cisza()}cisza(){this.na.kamera&&!this.kamD&&(this.kamD=!0,this.na.kamera(this.kam())),this.dpr!==this.dprM&&(this.ustDpr(this.dprM),this.rysuj()),this.czasy.length=0,this.oN=null,clearTimeout(this.tMas),this.tMas=setTimeout(()=>{if(this.koniec||this.raf||this.utr)return;let t=this.napisy,e=t.masSk;t.mas=null,t.maska(),t.masSk!==e&&(t.trzeba=!0,t.t=1e9,this.zadanie())},640),!this.gotGl&&!this.glT&&(this.glT=setTimeout(async()=>{if(this.glT=0,this.koniec||this.utr||this.raf)return;let t=await this.G.licz(this.R,this.C,this.K,this.socz);this.koniec||!t||this.raf||(this.gotGl=!0,this.napisy.trzeba=!0,this.napisy.t=1e9,this.zadanie())},40))}pomiar(t){let e=this.czasy;if(e.push(t),e.length<9)return;e.sort((n,r)=>n-r);let i=e[4];e.length=0,i>26&&this.dpr>.62?(this.dprR=Math.max(.6,this.dpr*(i>55?.62:.82)),this.ustDpr(this.dprR)):i<13&&this.dprR&&this.dprR<this.dprM&&(this.dprR=Math.min(this.dprM,this.dprR*1.12))}rysuj(){let{R:t,K:e,rury:i,C:n,socz:r}=this,a=i.u,o=this.dpr,l=e.W;this.brud=!1,this.klatek++,t.info.reset();{let f=this.mot.tlumA*(this.C.tlumK??1);this.tA=this.bez||this.tA==null?f:this.tA+(f-this.tA)*.12,a.uTlumA.value=this.tA}a.uPx.value=e.f*o,a.uGrub.value=(l<720?.95:1.1)*o,a.uObrys.value=(l<720?.85:.9)*o,i.matP.uniforms.uNad.value=11*o,a.uEkr.value.set(l*o,e.H*o),this.fr.setFromProjectionMatrix(this.mx.multiplyMatrices(e.kam.projectionMatrix,e.kam.matrixWorldInverse)),i.odsiej(this.fr,this.wz,this.wyrJest,this.przyg,e.skala*o*1.25),r.rysuj(t,e),n.odsiej(e,this.fr);let c=this.ustawCiecie();this.tlo.ustaw(e);let h=this.ob2&&this.ob2.t>.004&&!(this.rozkl&&this.rozkl.t>.9)?this.ob2:null;if(h){let f=h.z.rury.u;f.uPx.value=a.uPx.value,f.uGrub.value=a.uGrub.value,f.uObrys.value=a.uObrys.value,f.uEkr.value.copy(a.uEkr.value),f.uImpM.value=0,f.uTlumA.value=(this.wyb?.3:.56)*h.t,h.z.rury.odsiej(this.fr,h.wz,h.zero,h.jeden,e.skala*o*1.25)}t.clear(),t.render(this.tlo.scena,e.kam),t.render(n.pelne,e.kam),c&&(t.render(n.prz.scW,e.kam),t.render(n.prz.scP,e.kam)),h&&h.z.rury.tlum.visible&&t.render(h.z.s[1],e.kam),t.render(this.sD,e.kam),i.posw.visible&&t.render(this.sP,e.kam),t.render(this.sR,e.kam),i.tlum.visible&&t.render(this.sT,e.kam),n.jestSzklo&&t.render(n.szklo,e.kam),t.render(n.skora,e.kam),this.rozkl&&this.rozkl.rysuj(t),this.lup&&this.rysujLupe()}diag(){return{klatki:this.klatek,trojkaty:this.R.info.render.triangles,wywolania:this.R.info.render.calls,dpr:this.dpr,egz:this.N,rury:this.rury.nt,pierscieni:this.rury.pier,budowa_ms:this.czasBud,wierzch:this.rury.nv,cialo:this.C.trojkaty,praca:!!(this.raf||this.glT||this.laduje),wyrosle:this.wz.reduce((t,e)=>t+(e>.5),0)}}zamknij(){if(this.koniec)return;this.koniec=!0,cancelAnimationFrame(this.raf),this.rozkl&&(this.rozkl.zwolnij(),this.rozkl=null),clearTimeout(this.glT),clearTimeout(this.tMas),clearTimeout(this.tKlik),clearTimeout(this.tUtr),this.ob&&this.ob.disconnect(),document.removeEventListener("visibilitychange",this.fWid);let t=this.R.domElement;t.removeEventListener("webglcontextlost",this.fUtr),t.removeEventListener("webglcontextrestored",this.fWr),this.K.zwolnij();for(let e of this.zas.values())e.rury.zwolnij();this.socz.zwolnij(),this.C.zwolnij(),this.G.zwolnij(),this.tlo.zwolnij(),this.napisy.zwolnij(),this.dym.remove(),this.R.dispose(),this.R.forceContextLoss(),t.remove(),this.el.classList.remove("a3d","noc","dzien","nad","ciag")}};Object.assign(fs.prototype,$u);fs.prototype.le\u0107=fs.prototype.lec;async function $x(s,t={}){let e=t.na||{};try{let i=await tr(typeof t.dane=="string"?await bo(t.dane):t.dane);if(!i||!Array.isArray(i.e))throw Object.assign(new Error("Brak danych naczy\u0144."),{kod:"dane"});let n=new fs(s,t,i);return n.laduje=!!t.cialo,n.wczytajCialo(t.cialo).finally(()=>{n.laduje=!1}),n}catch(i){throw e.blad&&e.blad(i),i}}return ud(Jx);})();
