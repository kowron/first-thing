/* Atlas tętnic 3D – silnik. three.js (MIT). Ciało: BodyParts3D, © The Database Center for Life Science, CC BY 4.0 */
var Atlas3D=(()=>{var ho=Object.defineProperty;var _u=Object.getOwnPropertyDescriptor;var yu=Object.getOwnPropertyNames;var vu=Object.prototype.hasOwnProperty;var Mu=(s,t)=>{for(var e in t)ho(s,e,{get:t[e],enumerable:!0})},Su=(s,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of yu(t))!vu.call(s,n)&&n!==e&&ho(s,n,{get:()=>t[n],enumerable:!(i=_u(t,n))||i.enumerable});return s};var bu=s=>Su(ho({},"__esModule",{value:!0}),s);var Vg={};Mu(Vg,{OKOLICE:()=>Yl,otworz:()=>Gg,rozkodujDane:()=>Za});var Pc=0,Go=1,zc=2;var Ts=1,Ic=2,Zn=3,Pe=0,Ye=1,Fe=2,_n=0,jn=1,Vo=2,Ho=3,Wo=4,$n=5;var Vi=100,Lc=101,Dc=102,Nc=103,$r=104,Jr=200,rn=201,kc=202,Uc=203,Jn=204,yn=205,Fc=206,Oc=207,Bc=208,Gc=209,Vc=210,Hc=211,Wc=212,Xc=213,qc=214,Sr=0,br=1,wr=2,Oi=3,Ar=4,Tr=5,Bn=6,Er=7,Xo=0,Yc=1,Kc=2,Ci=0,qo=1,Yo=2,Ko=3,Zo=4,jo=5,$o=6,Es=7;var Jo=300,Hi=301,an=302,Rs=303,Cs=304,Gn=1e3,bi=1001,Rr=1002,re=1003,Qr=1004;var Qo=1005;var be=1006,Zc=1007;var Wi=1008;var Ke=1009,tl=1010,el=1011,Qn=1012,ta=1013,xi=1014,Oe=1015,ii=1016,ea=1017,ia=1018,vn=1020,il=35902,nl=35899,sl=1021,rl=1022,Le=1023,Ai=1026,Pi=1027,al=1028,na=1029,li=1030,sa=1031;var ra=1033,Ps=33776,zs=33777,Is=33778,Ls=33779,aa=35840,oa=35841,la=35842,ca=35843,ha=36196,ua=37492,da=37496,fa=37488,pa=37489,Ds=37490,ma=37491,ga=37808,xa=37809,_a=37810,ya=37811,va=37812,Ma=37813,Sa=37814,ba=37815,wa=37816,Aa=37817,Ta=37818,Ea=37819,Ra=37820,Ca=37821,Pa=36492,za=36494,Ia=36495,La=36283,Da=36284,Ns=36285,Na=36286;var hs=2300,Cr=2301,vr=2302,No=2303,ko=2400,Uo=2401,Fo=2402;var jc=3200;var ol=0,$c=1,Xi="",Qe="srgb",us="srgb-linear",ds="linear",oe="srgb";var Mr=7680;var Jc=519,Qc=512,th=513,eh=514,ll=515,ih=516,nh=517,cl=518,hl=519,sh=35044,ka=35048;var Be="300 es",si=2e3,fs=2001;function wu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Au={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Au.Float16Array=Float16Array);function Tu(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rh(){let s=ps("canvas");return s.style.display="block",s}var ac={},Vn=null;function ul(...s){let t="THREE."+s.shift();Vn?Vn("log",t,...s):console.log(t,...s)}function ah(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Wt(...s){s=ah(s);let t="THREE."+s.shift();if(Vn)Vn("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=ah(s);let t="THREE."+s.shift();if(Vn)Vn("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function wi(...s){let t=s.join(" ");t in ac||(ac[t]=!0,Wt(...s))}function oh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var lh={[Sr]:Sr,[wr]:Bn,[Ar]:Ar,[Oi]:Tr,[br]:br,[Bn]:wr,[Er]:Er,[Tr]:Oi},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,Pr=180/Math.PI;function ks(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[s&255]+ke[s>>8&255]+ke[s>>16&255]+ke[s>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function Eu(s,t){return(s%t+t)%t}function fo(s,t,e){return(1-e)*s+e*t}function Ua(s){return Math.pow(2,Math.floor(Math.log2(s)))}function dl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ru(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Cu(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var xl=class xl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xl.prototype.isVector2=!0;var Yt=xl,Ei=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=r[a+0],m=r[a+1],d=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==m||h!==d){let p=l*u+c*m+h*d+f*_;p<0&&(u=-u,m=-m,d=-d,_=-_,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);g=Math.sin(g*v)/T,o=Math.sin(o*v)/T,l=l*g+u*o,c=c*g+m*o,h=h*g+d*o,f=f*g+_*o}else{l=l*g+u*o,c=c*g+m*o,h=h*g+d*o,f=f*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=r[a],u=r[a+1],m=r[a+2],d=r[a+3];return t[e]=o*d+h*f+l*m-c*u,t[e+1]=l*d+h*u+c*f-o*m,t[e+2]=c*d+h*m+o*u-l*f,t[e+3]=h*d-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(r/2),u=l(i/2),m=l(n/2),d=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f-u*m*d;break;case"YXZ":this._x=u*h*f+c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f+u*m*d;break;case"ZXY":this._x=u*h*f-c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f-u*m*d;break;case"ZYX":this._x=u*h*f-c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f+u*m*d;break;case"YZX":this._x=u*h*f+c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f-u*m*d;break;case"XZY":this._x=u*h*f-c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f+u*m*d;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-n)*m}else if(i>o&&i>f){let m=2*Math.sqrt(1+i-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(n+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-i-f);this._w=(r-c)/m,this._x=(n+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-i-o);this._w=(a-n)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_l=class _l{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=n+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_l.prototype.isVector3=!0;var X=_l,po=new X,oc=new Ei,yl=class yl{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],m=i[5],d=i[8],_=n[0],p=n[3],g=n[6],v=n[1],T=n[4],M=n[7],w=n[2],A=n[5],x=n[8];return r[0]=a*_+o*v+l*w,r[3]=a*p+o*T+l*A,r[6]=a*g+o*M+l*x,r[1]=c*_+h*v+f*w,r[4]=c*p+h*T+f*A,r[7]=c*g+h*M+f*x,r[2]=u*_+m*v+d*w,r[5]=u*p+m*T+d*A,r[8]=u*g+m*M+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,d=e*f+i*u+n*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=f*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=u*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-o*e)*_,t[6]=m*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mo.makeScale(t,e)),this}rotate(t){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mo.makeRotation(-t)),this}translate(t,e){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yl.prototype.isMatrix3=!0;var qt=yl,mo=new qt,lc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pu(){let s={enabled:!0,workingColorSpace:us,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(n.r=Fi(n.r),n.g=Fi(n.g),n.b=Fi(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(n.r=On(n.r),n.g=On(n.g),n.b=On(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xi?ds:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[us]:{primaries:t,whitePoint:i,transfer:ds,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),s}var ee=Pu();function Fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function On(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Tn,zr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Tn===void 0&&(Tn=ps("canvas")),Tn.width=t.width,Tn.height=t.height;let n=Tn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Tn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ps("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fi(e[i]/255)*255):e[i]=Fi(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zu=0,Hn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(go(n[a].image)):r.push(go(n[a]))}else r=go(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function go(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Iu=0,xo=new X,je=class s extends Ti{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=bi,n=bi,r=be,a=Wi,o=Le,l=Ke,c=s.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=ks(),this.name="",this.source=new Hn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xo).x}get height(){return this.source.getSize(xo).y}get depth(){return this.source.getSize(xo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gn:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Rr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gn:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Rr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Jo;je.DEFAULT_ANISOTROPY=1;var vl=class vl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],d=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(d+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(m+1)/2,w=(g+1)/2,A=(h+u)/4,x=(f+_)/4,y=(d+p)/4;return T>M&&T>w?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=A/i,r=x/i):M>w?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=A/n,r=y/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=x/r,n=y/r),this.set(i,n,r,e),this}let v=Math.sqrt((p-d)*(p-d)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-d)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vl.prototype.isVector4=!0;var ce=vl,Ir=class extends Ti{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Hn(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends Ir{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ms=class extends je{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=re,this.minFilter=re,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wn=class extends je{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=re,this.minFilter=re,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var jr=class jr{constructor(t,e,i,n,r,a,o,l,c,h,f,u,m,d,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,f,u,m,d,_,p)}set(t,e,i,n,r,a,o,l,c,h,f,u,m,d,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=m,g[7]=d,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jr().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/En.setFromMatrixColumn(t,0).length(),r=1/En.setFromMatrixColumn(t,1).length(),a=1/En.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,d=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+d*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=d+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,d=c*h,_=c*f;e[0]=u+_*o,e[4]=d*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-d,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,d=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=d+m*o,e[1]=m+d*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*f,d=o*h,_=o*f;e[0]=l*h,e[4]=d*c-m,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=m*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,d=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=d*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+d,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,m=a*c,d=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=m*f-d,e[2]=d*f-m,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lu,t,Du)}lookAt(t,e,i){let n=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Zi.crossVectors(i,$e),Zi.lengthSq()===0&&(Math.abs(i.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Zi.crossVectors(i,$e)),Zi.normalize(),Zs.crossVectors($e,Zi),n[0]=Zi.x,n[4]=Zs.x,n[8]=$e.x,n[1]=Zi.y,n[5]=Zs.y,n[9]=$e.y,n[2]=Zi.z,n[6]=Zs.z,n[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],m=i[13],d=i[2],_=i[6],p=i[10],g=i[14],v=i[3],T=i[7],M=i[11],w=i[15],A=n[0],x=n[4],y=n[8],R=n[12],E=n[1],P=n[5],F=n[9],L=n[13],G=n[2],I=n[6],B=n[10],z=n[14],V=n[3],U=n[7],q=n[11],et=n[15];return r[0]=a*A+o*E+l*G+c*V,r[4]=a*x+o*P+l*I+c*U,r[8]=a*y+o*F+l*B+c*q,r[12]=a*R+o*L+l*z+c*et,r[1]=h*A+f*E+u*G+m*V,r[5]=h*x+f*P+u*I+m*U,r[9]=h*y+f*F+u*B+m*q,r[13]=h*R+f*L+u*z+m*et,r[2]=d*A+_*E+p*G+g*V,r[6]=d*x+_*P+p*I+g*U,r[10]=d*y+_*F+p*B+g*q,r[14]=d*R+_*L+p*z+g*et,r[3]=v*A+T*E+M*G+w*V,r[7]=v*x+T*P+M*I+w*U,r[11]=v*y+T*F+M*B+w*q,r[15]=v*R+T*L+M*z+w*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],d=t[3],_=t[7],p=t[11],g=t[15],v=l*m-c*u,T=o*m-c*f,M=o*u-l*f,w=a*m-c*h,A=a*u-l*h,x=a*f-o*h;return e*(_*v-p*T+g*M)-i*(d*v-p*w+g*A)+n*(d*T-_*w+g*x)-r*(d*M-_*A+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],d=t[12],_=t[13],p=t[14],g=t[15],v=e*o-i*a,T=e*l-n*a,M=e*c-r*a,w=i*l-n*o,A=i*c-r*o,x=n*c-r*l,y=h*_-f*d,R=h*p-u*d,E=h*g-m*d,P=f*p-u*_,F=f*g-m*_,L=u*g-m*p,G=v*L-T*F+M*P+w*E-A*R+x*y;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/G;return t[0]=(o*L-l*F+c*P)*I,t[1]=(n*F-i*L-r*P)*I,t[2]=(_*x-p*A+g*w)*I,t[3]=(u*A-f*x-m*w)*I,t[4]=(l*E-a*L-c*R)*I,t[5]=(e*L-n*E+r*R)*I,t[6]=(p*M-d*x-g*T)*I,t[7]=(h*x-u*M+m*T)*I,t[8]=(a*F-o*E+c*y)*I,t[9]=(i*E-e*F-r*y)*I,t[10]=(d*A-_*M+g*v)*I,t[11]=(f*M-h*A-m*v)*I,t[12]=(o*R-a*P-l*y)*I,t[13]=(e*P-i*R+n*y)*I,t[14]=(_*T-d*w-p*v)*I,t[15]=(h*w-f*T+u*v)*I,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,d=r*f,_=a*h,p=a*f,g=o*f,v=l*c,T=l*h,M=l*f,w=i.x,A=i.y,x=i.z;return n[0]=(1-(_+g))*w,n[1]=(m+M)*w,n[2]=(d-T)*w,n[3]=0,n[4]=(m-M)*A,n[5]=(1-(u+g))*A,n[6]=(p+v)*A,n[7]=0,n[8]=(d+T)*x,n[9]=(p-v)*x,n[10]=(1-(u+_))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=En.set(n[0],n[1],n[2]).length(),o=En.set(n[4],n[5],n[6]).length(),l=En.set(n[8],n[9],n[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,f=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,e.setFromRotationMatrix(di),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=si,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-n),u=(e+t)/(e-t),m=(i+n)/(i-n),d,_;if(l)d=r/(a-r),_=a*r/(a-r);else if(o===si)d=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===fs)d=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=si,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),m=-(i+n)/(i-n),d,_;if(l)d=1/(a-r),_=a/(a-r);else if(o===si)d=-2/(a-r),_=-(a+r)/(a-r);else if(o===fs)d=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};jr.prototype.isMatrix4=!0;var ge=jr,En=new X,di=new ge,Lu=new X(0,0,0),Du=new X(1,1,1),Zi=new X,Zs=new X,$e=new X,hc=new ge,uc=new Ei,Qi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uc.setFromEuler(this),this.setFromQuaternion(uc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nu=0,dc=new X,Rn=new Ei,Li=new ge,js=new X,as=new X,ku=new X,Uu=new Ei,fc=new X(1,0,0),pc=new X(0,1,0),mc=new X(0,0,1),gc={type:"added"},Fu={type:"removed"},Cn={type:"childadded",child:null},_o={type:"childremoved",child:null},yo=!0,vo=!0,Ri=class s extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new X,e=new Qi,i=new Ei,n=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ge},normalMatrix:{value:new qt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=yo,this.matrixWorldAutoUpdate=vo,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.multiply(Rn),this}rotateOnWorldAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.premultiply(Rn),this}rotateX(t){return this.rotateOnAxis(fc,t)}rotateY(t){return this.rotateOnAxis(pc,t)}rotateZ(t){return this.rotateOnAxis(mc,t)}translateOnAxis(t,e){return dc.copy(t).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fc,t)}translateY(t){return this.translateOnAxis(pc,t)}translateZ(t){return this.translateOnAxis(mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?js.copy(t):js.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(as,js,this.up):Li.lookAt(js,as,this.up),this.quaternion.setFromRotationMatrix(Li),n&&(Li.extractRotation(n.matrixWorld),Rn.setFromRotationMatrix(Li),this.quaternion.premultiply(Rn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gc),Cn.child=t,this.dispatchEvent(Cn),Cn.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fu),_o.child=t,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gc),Cn.child=t,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Uu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),d.length>0&&(i.nodes=d)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vo=t}};Ri.DEFAULT_UP=new X(0,1,0);var mn=class extends Ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ou={type:"move"},Xn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,d=.005;c.inputState.pinching&&u>m+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ou)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},hn={h:0,s:0,l:0};function Mo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ee.workingColorSpace){if(t=Eu(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Mo(a,r,t+1/3),this.g=Mo(a,r,t),this.b=Mo(a,r,t-1/3)}return ee.colorSpaceToWorking(this,n),this}setStyle(t,e=Qe){function i(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let i=ch[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return ee.workingToColorSpace(Ue.copy(this),t),Math.round(ie(Ue.r*255,0,255))*65536+Math.round(ie(Ue.g*255,0,255))*256+Math.round(ie(Ue.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ue.copy(this),e);let i=Ue.r,n=Ue.g,r=Ue.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-r)/f+(n<r?6:0);break;case n:l=(r-i)/f+2;break;case r:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Qe){ee.workingToColorSpace(Ue.copy(this),t);let e=Ue.r,i=Ue.g,n=Ue.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(hn),fi.s===0&&(fi.h=hn.h),hn.s===0&&(hn.h=fi.h);let i=fo(fi.h,hn.h,e),n=fo(fi.s,hn.s,e),r=fo(fi.l,hn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new Qt;Qt.NAMES=ch;var Ie=class extends Ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pi=new X,Di=new X,So=new X,Ni=new X,Pn=new X,zn=new X,xc=new X,bo=new X,wo=new X,Ao=new X,To=new ce,Eo=new ce,Ro=new ce,xs=class s{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),pi.subVectors(t,e),n.cross(pi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){pi.subVectors(n,e),Di.subVectors(i,e),So.subVectors(t,e);let a=pi.dot(pi),o=pi.dot(Di),l=pi.dot(So),c=Di.dot(Di),h=Di.dot(So),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,d=(a*h-o*l)*u;return r.set(1-m-d,d,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return To.setScalar(0),Eo.setScalar(0),Ro.setScalar(0),To.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,i),Ro.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(To,r.x),a.addScaledVector(Eo,r.y),a.addScaledVector(Ro,r.z),a}static isFrontFacing(t,e,i,n){return pi.subVectors(i,e),Di.subVectors(t,e),pi.cross(Di).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),pi.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Pn.subVectors(n,i),zn.subVectors(r,i),bo.subVectors(t,i);let l=Pn.dot(bo),c=zn.dot(bo);if(l<=0&&c<=0)return e.copy(i);wo.subVectors(t,n);let h=Pn.dot(wo),f=zn.dot(wo);if(h>=0&&f<=h)return e.copy(n);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Pn,a);Ao.subVectors(t,r);let m=Pn.dot(Ao),d=zn.dot(Ao);if(d>=0&&m<=d)return e.copy(r);let _=m*c-l*d;if(_<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(i).addScaledVector(zn,o);let p=h*d-m*f;if(p<=0&&f-h>=0&&m-d>=0)return xc.subVectors(r,n),o=(f-h)/(f-h+(m-d)),e.copy(n).addScaledVector(xc,o);let g=1/(p+_+u);return a=_*g,o=u*g,e.copy(i).addScaledVector(Pn,a).addScaledVector(zn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$s.copy(i.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(os),Js.subVectors(this.max,os),In.subVectors(t.a,os),Ln.subVectors(t.b,os),Dn.subVectors(t.c,os),!Co(Bu,In,Ln,Dn,Js)))return!1;ji.subVectors(Ln,In),$i.subVectors(Dn,Ln),un.subVectors(In,Dn);let e=[0,-ji.z,ji.y,0,-$i.z,$i.y,0,-un.z,un.y,ji.z,0,-ji.x,$i.z,0,-$i.x,un.z,0,-un.x,-ji.y,ji.x,0,-$i.y,$i.x,0,-un.y,un.x,0];return Co(e,In,Ln,Dn,Js)?(Qs.crossVectors(ji,$i),e=[Qs.x,Qs.y,Qs.z],Co(e,In,Ln,Dn,Js)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new X,new X,new X,new X,new X,new X,new X,new X],mi=new X,$s=new tn,In=new X,Ln=new X,Dn=new X,ji=new X,$i=new X,un=new X,os=new X,Js=new X,Qs=new X,dn=new X,Bu=[1,0,0,0,1,0,0,0,1];function Co(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){dn.fromArray(s,r);let o=n.x*Math.abs(dn.x)+n.y*Math.abs(dn.y)+n.z*Math.abs(dn.z),l=t.dot(dn),c=e.dot(dn),h=i.dot(dn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Se=new X,tr=new Yt,Gu=0,le=class extends Ti{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sh,this.updateRanges=[],this.gpuType=Oe,this.version=0,this._normalizationScale=t!==void 0?dl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ru(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cu(t,this.array)}};var _s=class extends le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ys=class extends le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ri=class extends le{constructor(t,e,i){super(new Float32Array(t),e,i)}},Vu=new tn,ls=new X,Po=new X,ti=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vu.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);let e=ls.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ls,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(Po)),this.expandByPoint(ls.copy(t.center).sub(Po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hu=0,ni=new ge,zo=new Ri,Nn=new X,Je=new tn,cs=new tn,Mi=new X,er=new X,ir=new X,ye=class s extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?ys:_s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,i){return ni.makeTranslation(t,e,i),this.applyMatrix4(ni),this}scale(t,e,i){return ni.makeScale(t,e,i),this.applyMatrix4(ni),this}lookAt(t){return zo.lookAt(t),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nn).negate(),this.translate(Nn.x,Nn.y,Nn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ri(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(er.addVectors(this.boundingBox.min,Je.min),ir.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(er),this.boundingBox.expandByPoint(ir)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(er.addVectors(Je.min,cs.min),ir.addVectors(Je.max,cs.max),Je.expandByPoint(er),Je.expandByPoint(ir)):(Je.expandByPoint(cs.min),Je.expandByPoint(cs.max))}Je.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Mi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mi.fromBufferAttribute(o,c),l&&(Nn.fromBufferAttribute(t,c),Mi.add(Nn)),n=Math.max(n,i.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new X,l[R]=new X;let h=new X,f=new X,u=new X,m=new Yt,d=new Yt,_=new Yt,p=new X,g=new X;function v(R,E,P){c[R]=c[E]=c[P]=1,h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,E),u.fromBufferAttribute(i,P),m.fromBufferAttribute(r,R),d.fromBufferAttribute(r,E),_.fromBufferAttribute(r,P),f.sub(h),u.sub(h),d.sub(m),_.sub(m);let F=1/(d.x*_.y-_.x*d.y);isFinite(F)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(F),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-_.x).multiplyScalar(F),o[R].add(p),o[E].add(p),o[P].add(p),l[R].add(g),l[E].add(g),l[P].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,E=T.length;R<E;++R){let P=T[R],F=P.start,L=P.count;for(let G=F,I=Math.min(t.count,F+L);G<I;G+=3)v(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let M=new X,w=new X,A=new X,x=new X;function y(R){A.fromBufferAttribute(n,R),x.copy(A);let E=o[R];M.copy(E),M.sub(A.multiplyScalar(A.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),w.crossVectors(x,E);let F=w.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,F)}for(let R=0,E=i.count;R<E;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let n=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let u=0,m=t.count;u<m;u+=3){let d=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);n.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,d=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let g=0;g<h;g++)u[d++]=c[m++]}return new le(u,h,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Io=new X,Wu=new X,Xu=new qt,gi=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Io.subVectors(i,e).cross(Wu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Io),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Xu.getNormalMatrix(t),n=this.coplanarPoint(Io).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qu=0,gn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=jn,this.side=Pe,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jn,this.blendDst=yn,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new gi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new X,Lo=new X,nr=new X,sr=new X,Lr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Lo.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),sr.copy(this.origin).sub(Lo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(nr),o=sr.dot(this.direction),l=-sr.dot(nr),c=sr.lengthSq(),h=Math.abs(1-a*a),f,u,m,d;if(h>0)if(f=a*l-o,u=a*o-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let _=1/h;f*=_,u*=_,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Lo).addScaledVector(nr,u),m}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let i=Ui.dot(this.direction),n=Ui.dot(Ui)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,d=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=i.x-a.x,v=i.y-a.y,T=i.z-a.z,M=Math.abs(l),w=Math.abs(c),A=Math.abs(h),x,y,R,E,P,F,L,G,I,B,z,V;if(M>=w&&M>=A?(R=l,F=f,I=d,V=g,l>=0?(x=c,y=h,E=u,P=m,L=_,G=p,B=v,z=T):(x=h,y=c,E=m,P=u,L=p,G=_,B=T,z=v)):w>=A?(R=c,F=u,I=_,V=v,c>=0?(x=h,y=l,E=m,P=f,L=p,G=d,B=T,z=g):(x=l,y=h,E=f,P=m,L=d,G=p,B=g,z=T)):(R=h,F=m,I=p,V=T,h>=0?(x=l,y=c,E=f,P=u,L=d,G=_,B=g,z=v):(x=c,y=l,E=u,P=f,L=_,G=d,B=v,z=g)),R===0)return null;let U=x/R,q=y/R,et=1/R,it=E-U*F,lt=P-q*F,H=L-U*I,at=G-q*I,nt=B-U*V,ot=z-q*V,N=nt*at-ot*H,j=it*ot-lt*nt,pt=H*lt-at*it;if(n){if(N<0||j<0||pt<0)return null}else if((N<0||j<0||pt<0)&&(N>0||j>0||pt>0))return null;let mt=N+j+pt;if(mt===0)return null;let Tt=et*(N*F+j*I+pt*V);return(mt>0?Tt<0:Tt>0)?null:this.at(Tt/mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dr=class extends gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_c=new ge,fn=new Lr,rr=new ti,yc=new X,ar=new X,or=new X,lr=new X,vc=new X,Mc=new X,Sc=new X,cr=new Yt,hr=new Yt,ur=new Yt,Do=new ce,dr=new ce,bc=new X,fr=new X,me=class extends Ri{constructor(t=new ye,e=new Dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){dr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Do.fromBufferAttribute(a[c],e),o?dr.addScaledVector(Do,f):dr.addScaledVector(Do.sub(i),f))}i.add(dr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rr.copy(i.boundingSphere),rr.applyMatrix4(r),fn.copy(t.ray).recast(t.near),!(rr.containsPoint(fn.origin)===!1&&(fn.intersectSphere(rr,yc)===null||fn.origin.distanceToSquared(yc)>(t.far-t.near)**2))&&(_c.copy(r).invert(),fn.copy(t.ray).applyMatrix4(_c),!(i.boundingBox!==null&&fn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let p=u[d],g=a[p.materialIndex],v=Math.max(p.start,m.start),T=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=v,w=T;M<w;M+=3){let A=o.getX(M),x=o.getX(M+1),y=o.getX(M+2);n=pr(this,g,t,i,c,h,f,A,x,y),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let d=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=d,g=_;p<g;p+=3){let v=o.getX(p),T=o.getX(p+1),M=o.getX(p+2);n=pr(this,a,t,i,c,h,f,v,T,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let p=u[d],g=a[p.materialIndex],v=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=v,w=T;M<w;M+=3){let A=M,x=M+1,y=M+2;n=pr(this,g,t,i,c,h,f,A,x,y),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let d=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=d,g=_;p<g;p+=3){let v=p,T=p+1,M=p+2;n=pr(this,a,t,i,c,h,f,v,T,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Yu(s,t,e,i,n,r,a,o){let l;if(t.side===Ye?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Pe,o),l===null)return null;fr.copy(o),fr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fr);return c<e.near||c>e.far?null:{distance:c,point:fr.clone(),object:s}}function pr(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,ar),s.getVertexAttribute("position",l,or),s.getVertexAttribute("position",c,lr);let h=Yu(s,t,e,i,ar,or,lr,bc);if(h){let f=new X;xs.getBarycoord(bc,ar,or,lr,f),n&&(s.getVertexAttribute("uv",o,cr),s.getVertexAttribute("uv",l,hr),s.getVertexAttribute("uv",c,ur),h.uv=new Yt().addScaledVector(cr,f.x).addScaledVector(hr,f.y).addScaledVector(ur,f.z)),r&&(s.getVertexAttribute("uv1",o,cr),s.getVertexAttribute("uv1",l,hr),s.getVertexAttribute("uv1",c,ur),h.uv1=new Yt().addScaledVector(cr,f.x).addScaledVector(hr,f.y).addScaledVector(ur,f.z)),a&&(s.getVertexAttribute("normal",o,vc),s.getVertexAttribute("normal",l,Mc),s.getVertexAttribute("normal",c,Sc),h.normal=new X().addScaledVector(vc,f.x).addScaledVector(Mc,f.y).addScaledVector(Sc,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new X,materialIndex:0};xs.getNormal(ar,or,lr,u.normal),h.face=u,h.barycoord=f}return h}var ai=class extends je{constructor(t=null,e=1,i=1,n,r,a,o,l,c=re,h=re,f,u){super(null,a,o,l,c,h,n,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class extends le{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var pn=new ti,Ku=new Yt(.5,.5),mr=new X,Bi=class{constructor(t=new gi,e=new gi,i=new gi,n=new gi,r=new gi,a=new gi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],d=r[8],_=r[9],p=r[10],g=r[11],v=r[12],T=r[13],M=r[14],w=r[15];if(n[0].setComponents(c-a,m-h,g-d,w-v).normalize(),n[1].setComponents(c+a,m+h,g+d,w+v).normalize(),n[2].setComponents(c+o,m+f,g+_,w+T).normalize(),n[3].setComponents(c-o,m-f,g-_,w-T).normalize(),i)n[4].setComponents(l,u,p,M).normalize(),n[5].setComponents(c-l,m-u,g-p,w-M).normalize();else if(n[4].setComponents(c-l,m-u,g-p,w-M).normalize(),e===si)n[5].setComponents(c+l,m+u,g+p,w+M).normalize();else if(e===fs)n[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pn)}intersectsSprite(t){pn.center.set(0,0,0);let e=Ku.distanceTo(t.center);return pn.radius=.7071067811865476+e,pn.applyMatrix4(t.matrixWorld),this.intersectsSphere(pn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(mr.x=n.normal.x>0?t.max.x:t.min.x,mr.y=n.normal.y>0?t.max.y:t.min.y,mr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wc=new ge,Nr=class s{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];wc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Bi),i[n].setFromProjectionMatrix(wc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Bi),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var vs=class extends je{constructor(t=[],e=Hi,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Gi=class extends je{constructor(t,e,i=xi,n,r,a,o=re,l=re,c,h=Ai,f=1){if(h!==Ai&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ms=class extends Gi{constructor(t,e=xi,i=Hi,n,r,a=re,o=re,l,c=Ai){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ss=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yn=class s extends ye{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,n,a,2),d("x","z","y",1,-1,t,i,-e,n,a,3),d("x","y","z",1,-1,t,e,i,n,r,4),d("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ri(c,3)),this.setAttribute("normal",new ri(h,3)),this.setAttribute("uv",new ri(f,2));function d(_,p,g,v,T,M,w,A,x,y,R){let E=M/x,P=w/y,F=M/2,L=w/2,G=A/2,I=x+1,B=y+1,z=0,V=0,U=new X;for(let q=0;q<B;q++){let et=q*P-L;for(let it=0;it<I;it++){let lt=it*E-F;U[_]=lt*v,U[p]=et*T,U[g]=G,c.push(U.x,U.y,U.z),U[_]=0,U[p]=0,U[g]=A>0?1:-1,h.push(U.x,U.y,U.z),f.push(it/x),f.push(1-q/y),z+=1}}for(let q=0;q<y;q++)for(let et=0;et<x;et++){let it=u+et+I*q,lt=u+et+I*(q+1),H=u+(et+1)+I*(q+1),at=u+(et+1)+I*q;l.push(it,lt,at),l.push(lt,H,at),V+=6}o.addGroup(m,V,R),m+=V,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var xn=class s extends ye{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,u=e/l,m=[],d=[],_=[],p=[];for(let g=0;g<h;g++){let v=g*u-a;for(let T=0;T<c;T++){let M=T*f-r;d.push(M,-v,0),_.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let T=v+c*g,M=v+c*(g+1),w=v+1+c*(g+1),A=v+1+c*g;m.push(T,M,A),m.push(M,w,A)}this.setIndex(m),this.setAttribute("position",new ri(d,3)),this.setAttribute("normal",new ri(_,3)),this.setAttribute("uv",new ri(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Mn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Ac(n))n.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Ac(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ge(s){let t={};for(let e=0;e<s.length;e++){let i=Mn(s[e]);for(let n in i)t[n]=i[n]}return t}function Ac(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Zu(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fl(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var hh={clone:Mn,merge:Ge},ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ju,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mn(t.uniforms),this.uniformsGroups=Zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Yt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new X().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ce().fromArray(n.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ce=class extends oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var kr=class extends gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ur=class extends gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function gr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var en=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fr=class extends en{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ko,endingEnd:ko}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uo:r=t,o=2*e-i;break;case Fo:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uo:a=t,l=2*i-e;break;case Fo:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,d=(i-e)/(n-e),_=d*d,p=_*d,g=-u*p+2*u*_-u*d,v=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*d+1,T=(-1-m)*p+(1.5+m)*_+.5*d,M=m*p-m*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+T*a[l+w]+M*a[f+w];return r}},Or=class extends en{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Br=class extends en{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Gr=class extends en{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(i-e)/(n-e),_=1-d;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*d;return r}let u=o*2,m=t-1;for(let d=0;d!==o;++d){let _=a[c+d],p=a[l+d],g=m*u+d*2,v=f[g],T=f[g+1],M=t*u+d*2,w=h[M],A=h[M+1],x=Qu(i,e,v,w,n);r[d]=uh(x,_,T,A,p)}return r}};function uh(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Ju(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Qu(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=uh(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Ju(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ei=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kn(e,this.TimeBufferType),this.values=kn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:kn(t.times,Array),values:kn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),gr(t.settings)&&(i.settings={inTangents:kn(t.settings.inTangents,Array),outTangents:kn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Or(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case hs:e=this.InterpolantFactoryMethodDiscrete;break;case Cr:e=this.InterpolantFactoryMethodLinear;break;case vr:e=this.InterpolantFactoryMethodSmooth;break;case No:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return vr;case this.InterpolantFactoryMethodBezier:return No}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;gr(this.settings)&&(Tc(this.settings.inTangents,t),Tc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;gr(this.settings)&&(Ec(this.settings.inTangents,t),Ec(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Tu(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===vr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let f=o*i,u=f-i,m=f+i;for(let d=0;d!==i;++d){let _=e[f+d];if(_!==e[u+d]||_!==e[m+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let m=0;m!==i;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,gr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tc(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Ec(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Cr;var nn=class extends ei{constructor(t,e,i){super(t,e,i)}};nn.prototype.ValueTypeName="bool";nn.prototype.ValueBufferType=Array;nn.prototype.DefaultInterpolation=hs;nn.prototype.InterpolantFactoryMethodLinear=void 0;nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends ei{constructor(t,e,i,n){super(t,e,i,n)}};Vr.prototype.ValueTypeName="color";var Hr=class extends ei{constructor(t,e,i,n){super(t,e,i,n)}};Hr.prototype.ValueTypeName="number";var Wr=class extends en{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},bs=class extends ei{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Wr(this.times,this.values,this.getValueSize(),t)}};bs.prototype.ValueTypeName="quaternion";bs.prototype.InterpolantFactoryMethodSmooth=void 0;var sn=class extends ei{constructor(t,e,i){super(t,e,i)}};sn.prototype.ValueTypeName="string";sn.prototype.ValueBufferType=Array;sn.prototype.DefaultInterpolation=hs;sn.prototype.InterpolantFactoryMethodLinear=void 0;sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends ei{constructor(t,e,i,n){super(t,e,i,n)}};Xr.prototype.ValueTypeName="vector";var qr=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],d=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dh=new qr,Yr=class{constructor(t){this.manager=t!==void 0?t:dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=new X,_r=new Ei,Si=new X,ws=class extends Ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xr,_r,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,_r,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(xr,_r,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,_r,Si.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Ji=new X,Rc=new Yt,Cc=new Yt,qe=class extends ws{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Rc,Cc),e.subVectors(Cc,Rc)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kr=class extends ws{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var As=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Un=-90,Fn=1,Kn=class extends Ri{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new qe(Un,Fn,t,e);n.layers=this.layers,this.add(n);let r=new qe(Un,Fn,t,e);r.layers=this.layers,this.add(r);let a=new qe(Un,Fn,t,e);a.layers=this.layers,this.add(a);let o=new qe(Un,Fn,t,e);o.layers=this.layers,this.add(o);let l=new qe(Un,Fn,t,e);l.layers=this.layers,this.add(l);let c=new qe(Un,Fn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Zr=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var pl="\\[\\]\\.:\\/",td=new RegExp("["+pl+"]","g"),ml="[^"+pl+"]",ed="[^"+pl.replace("\\.","")+"]",id=/((?:WC+[\/:])*)/.source.replace("WC",ml),nd=/(WCOD+)?/.source.replace("WCOD",ed),sd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ml),rd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ml),ad=new RegExp("^"+id+nd+sd+rd+"$"),od=["material","materials","bones","map"],yr=["__proto__","constructor","prototype"],Oo=class{constructor(t,e,i){let n=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(td,"")}static parseTrackName(t){let e=ad.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);od.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(yr.includes(i)||yr.includes(e.objectIndex)||yr.includes(n)||yr.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Oo;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wg=new Float32Array(1);var Ml=class Ml{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Ml.prototype.isMatrix2=!0;var Bo=Ml;function gl(s,t,e,i){let n=ld(i);switch(e){case sl:return s*t;case al:return s*t/n.components*n.byteLength;case na:return s*t/n.components*n.byteLength;case li:return s*t*2/n.components*n.byteLength;case sa:return s*t*2/n.components*n.byteLength;case rl:return s*t*3/n.components*n.byteLength;case Le:return s*t*4/n.components*n.byteLength;case ra:return s*t*4/n.components*n.byteLength;case Ps:case zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Is:case Ls:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oa:case ca:return Math.max(s,16)*Math.max(t,8)/4;case aa:case la:return Math.max(s,8)*Math.max(t,8)/2;case ha:case ua:case fa:case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case da:case Ds:case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case _a:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case va:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Pa:case za:case Ia:return Math.ceil(s/4)*Math.ceil(t/4)*16;case La:case Da:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ns:case Na:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ld(s){switch(s){case Ke:case tl:return{byteLength:1,components:1};case Qn:case el:case ii:return{byteLength:2,components:1};case ea:case ia:return{byteLength:2,components:4};case xi:case ta:case Oe:return{byteLength:4,components:1};case il:case nl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dh(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function hd(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=s.createBuffer();s.bindBuffer(c,m),s.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(n);let m=0;for(let d=1;d<u.length;d++){let _=u[m],p=u[d];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++m,u[m]=p)}u.length=m+1;for(let d=0,_=u.length;d<_;d++){let p=u[d];s.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xd=`#ifdef USE_AOMAP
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
#endif`,_d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
#endif`,vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dd=`#define PI 3.141592653589793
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
} // validated`,Nd=`vec3 transformedNormal = objectNormal;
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
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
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
}`,Jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ef=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nf=`#ifdef USE_ANISOTROPY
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
#endif`,sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lf=`PhysicalMaterial material;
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
#endif`,cf=`uniform sampler2D dfgLUT;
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
}`,hf=`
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ff=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mf=`#if defined( USE_POINTS_UV )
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
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Af=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`#ifdef USE_MORPHTARGETS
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
#endif`,Rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Df=`#ifdef USE_NORMALMAP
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
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jf=`float getShadowMask() {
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
}`,$f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform float backgroundBlurriness;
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,_p=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,vp=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ep=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,zp=`#define NORMAL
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
}`,Ip=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Np=`#define STANDARD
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
}`,kp=`#define STANDARD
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
}`,Up=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Vp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:ud,alphahash_pars_fragment:dd,alphamap_fragment:fd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:xd,aomap_pars_fragment:_d,batching_pars_vertex:yd,batching_vertex:vd,begin_vertex:Md,beginnormal_vertex:Sd,bsdfs:bd,iridescence_fragment:wd,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Td,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Rd,clipping_planes_vertex:Cd,color_fragment:Pd,color_pars_fragment:zd,color_pars_vertex:Id,color_vertex:Ld,common:Dd,defaultnormal_vertex:Nd,displacementmap_pars_vertex:kd,displacementmap_vertex:Ud,emissivemap_fragment:Fd,emissivemap_pars_fragment:Od,colorspace_fragment:Bd,colorspace_pars_fragment:Gd,envmap_fragment:Vd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Wd,envmap_pars_vertex:Xd,envmap_physical_pars_fragment:nf,envmap_vertex:qd,fog_vertex:Yd,fog_pars_vertex:Kd,fog_fragment:Zd,fog_pars_fragment:jd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:Jd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:tf,lights_pars_begin:ef,lights_toon_fragment:sf,lights_toon_pars_fragment:rf,lights_phong_fragment:af,lights_phong_pars_fragment:of,lights_physical_fragment:lf,lights_physical_pars_fragment:cf,lights_fragment_begin:hf,lights_fragment_maps:uf,lights_fragment_end:df,lightprobes_pars_fragment:ff,logdepthbuf_fragment:pf,logdepthbuf_pars_fragment:mf,logdepthbuf_pars_vertex:gf,logdepthbuf_vertex:xf,map_fragment:_f,map_pars_fragment:yf,map_particle_fragment:vf,map_particle_pars_fragment:Mf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:bf,morphinstance_vertex:wf,morphcolor_vertex:Af,morphnormal_vertex:Tf,morphtarget_pars_vertex:Ef,morphtarget_vertex:Rf,normal_fragment_begin:Cf,normal_fragment_maps:Pf,normal_pars_fragment:zf,normal_pars_vertex:If,normal_vertex:Lf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:kf,clearcoat_pars_fragment:Uf,iridescence_pars_fragment:Ff,opaque_fragment:Of,packing:Bf,premultiplied_alpha_fragment:Gf,project_vertex:Vf,dithering_fragment:Hf,dithering_pars_fragment:Wf,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:qf,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:Kf,shadowmap_vertex:Zf,shadowmask_pars_fragment:jf,skinbase_vertex:$f,skinning_pars_vertex:Jf,skinning_vertex:Qf,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:ip,tonemapping_fragment:np,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:ap,uv_pars_fragment:op,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:up,background_frag:dp,backgroundCube_vert:fp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:xp,depth_frag:_p,distance_vert:yp,distance_frag:vp,equirect_vert:Mp,equirect_frag:Sp,linedashed_vert:bp,linedashed_frag:wp,meshbasic_vert:Ap,meshbasic_frag:Tp,meshlambert_vert:Ep,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Pp,meshnormal_vert:zp,meshnormal_frag:Ip,meshphong_vert:Lp,meshphong_frag:Dp,meshphysical_vert:Np,meshphysical_frag:kp,meshtoon_vert:Up,meshtoon_frag:Fp,points_vert:Op,points_frag:Bp,shadow_vert:Gp,shadow_frag:Vp,sprite_vert:Hp,sprite_frag:Wp},Os=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new vs(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Yn(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Mn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:_n});r.uniforms.tEquirect.value=e;let a=new me(n,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=be),new Kn(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Ba=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Kn(1,10,null),this._boxMesh=new me(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Hi||t.mapping===an?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ga(s,t,e){return new Os(s,{minFilter:Wi,generateMipmaps:t,type:ii,colorSpace:us,depthBuffer:e})}function es(s,t,e){return new oi({name:s,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Ye,blending:_n,depthTest:!1,depthWrite:!1})}function fh(s){return es(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ph(s){return es(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xp=256,mh=256,qp=512,wl=class{constructor(t){this._cubeMapGenerator=new Ba(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Ua(6/r),16),Xp),o=Math.min(2*a,mh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ga(a,!1,!1),i.texture.minFilter=be);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Yp());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Hi||t.mapping===an?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ua(n),mh),qp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ga(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Yp(){return es("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Ii={basic:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ge([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ge([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ge([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ge([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ge([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ge([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ge([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ge([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Ge([bt.common,bt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Ge([bt.lights,bt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Ii.physical={uniforms:Ge([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Fa={r:0,b:0,g:0},Kp=new ge,Nh=new qt;Nh.set(-1,0,0,0,1,0,0,0,1);function Zp(s,t,e,i,n,r){let a=new Qt(0),o=n===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,d=null;function _(w){let A=w.isScene===!0?w.background:null;if(A&&A.isTexture){let x=A.mapping;(x===Hi||x===an||x===Rs||x===Cs)&&w.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=p(w):A=t.get(A)}return A}function p(w){let A=w.background,x=m.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(w,x));let y=w.backgroundBlurriness;if(x.texture!==A||x.version!==A.pmremVersion||x.blurriness!==y){let R=A.image;if(!(R&&(A.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;d===null&&(d=new wl(s)),x.renderTarget=d.fromTexture(A,y,x.renderTarget),x.texture!==A&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),A.addEventListener("dispose",x.onTextureDispose),x.texture=A),x.version=A.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(w){let A=!1,x=_(w);x===null?T(a,o):x&&x.isColor&&(T(x,1),A=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,A){let x=_(A);x&&x.isCubeTexture?(c===void 0&&(c=new me(new Yn(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Mn(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nh),c.material.toneMapped=ee.getTransfer(x.colorSpace)!==oe,(h!==x||f!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new me(new xn(2,2),new oi({name:"BackgroundMaterial",uniforms:Mn(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ee.getTransfer(x.colorSpace)!==oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,A){w.getRGB(Fa,fl(s)),e.buffers.color.setClear(Fa.r,Fa.g,Fa.b,A,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(w,A=1){a.set(w),o=A,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:g,addToRenderList:v,dispose:M}}function jp(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(P,F,L,G,I){let B=!1,z=f(P,G,L,F);r!==z&&(r=z,c(r.object)),B=m(P,G,L,I),B&&d(P,G,L,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(P,F,L,G),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function f(P,F,L,G){let I=G.wireframe===!0,B=i[F.id];B===void 0&&(B={},i[F.id]=B);let z=P.isInstancedMesh===!0?P.id:0,V=B[z];V===void 0&&(V={},B[z]=V);let U=V[L.id];U===void 0&&(U={},V[L.id]=U);let q=U[I];return q===void 0&&(q=u(l()),U[I]=q),q}function u(P){let F=[],L=[],G=[];for(let I=0;I<e;I++)F[I]=0,L[I]=0,G[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:G,object:P,attributes:{},index:null}}function m(P,F,L,G){let I=r.attributes,B=F.attributes,z=0,V=L.getAttributes();for(let U in V)if(V[U].location>=0){let et=I[U],it=B[U];if(it===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(it=P.instanceColor)),et===void 0||et.attribute!==it||it&&et.data!==it.data)return!0;z++}return r.attributesNum!==z||r.index!==G}function d(P,F,L,G){let I={},B=F.attributes,z=0,V=L.getAttributes();for(let U in V)if(V[U].location>=0){let et=B[U];et===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(et=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(et=P.instanceColor));let it={};it.attribute=et,et&&et.data&&(it.data=et.data),I[U]=it,z++}r.attributes=I,r.attributesNum=z,r.index=G}function _(){let P=r.newAttributes;for(let F=0,L=P.length;F<L;F++)P[F]=0}function p(P){g(P,0)}function g(P,F){let L=r.newAttributes,G=r.enabledAttributes,I=r.attributeDivisors;L[P]=1,G[P]===0&&(s.enableVertexAttribArray(P),G[P]=1),I[P]!==F&&(s.vertexAttribDivisor(P,F),I[P]=F)}function v(){let P=r.newAttributes,F=r.enabledAttributes;for(let L=0,G=F.length;L<G;L++)F[L]!==P[L]&&(s.disableVertexAttribArray(L),F[L]=0)}function T(P,F,L,G,I,B,z){z===!0?s.vertexAttribIPointer(P,F,L,I,B):s.vertexAttribPointer(P,F,L,G,I,B)}function M(P,F,L,G){_();let I=G.attributes,B=L.getAttributes(),z=F.defaultAttributeValues;for(let V in B){let U=B[V];if(U.location>=0){let q=I[V];if(q===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let et=q.normalized,it=q.itemSize,lt=t.get(q);if(lt===void 0)continue;let H=lt.buffer,at=lt.type,nt=lt.bytesPerElement,ot=at===s.INT||at===s.UNSIGNED_INT||q.gpuType===ta;if(q.isInterleavedBufferAttribute){let N=q.data,j=N.isInterleavedBuffer===!0?N.stride:N.itemSize,pt=q.offset;if(N.isInstancedInterleavedBuffer||N.isInstancedBufferAttribute){for(let mt=0;mt<U.locationSize;mt++)g(U.location+mt,N.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let mt=0;mt<U.locationSize;mt++)p(U.location+mt);s.bindBuffer(s.ARRAY_BUFFER,H);for(let mt=0;mt<U.locationSize;mt++)T(U.location+mt,it/U.locationSize,at,et,j*nt,(pt+it/U.locationSize*mt)*nt,ot)}else{if(q.isInstancedBufferAttribute){for(let N=0;N<U.locationSize;N++)g(U.location+N,q.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let N=0;N<U.locationSize;N++)p(U.location+N);s.bindBuffer(s.ARRAY_BUFFER,H);for(let N=0;N<U.locationSize;N++)T(U.location+N,it/U.locationSize,at,et,it*nt,it/U.locationSize*N*nt,ot)}}else if(z!==void 0){let et=z[V];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(U.location,et);break;case 3:s.vertexAttrib3fv(U.location,et);break;case 4:s.vertexAttrib4fv(U.location,et);break;default:s.vertexAttrib1fv(U.location,et)}}}}v()}function w(){R();for(let P in i){let F=i[P];for(let L in F){let G=F[L];for(let I in G){let B=G[I];for(let z in B)h(B[z].object),delete B[z];delete G[I]}}delete i[P]}}function A(P){if(i[P.id]===void 0)return;let F=i[P.id];for(let L in F){let G=F[L];for(let I in G){let B=G[I];for(let z in B)h(B[z].object),delete B[z];delete G[I]}}delete i[P.id]}function x(P){for(let F in i){let L=i[F];for(let G in L){let I=L[G];if(I[P.id]===void 0)continue;let B=I[P.id];for(let z in B)h(B[z].object),delete B[z];delete I[P.id]}}}function y(P){for(let F in i){let L=i[F],G=P.isInstancedMesh===!0?P.id:0,I=L[G];if(I!==void 0){for(let B in I){let z=I[B];for(let V in z)h(z[V].object),delete z[V];delete I[B]}delete L[G],Object.keys(L).length===0&&delete i[F]}}}function R(){E(),a=!0,r!==n&&(r=n,c(r.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function $p(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jp(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Le&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ke&&x!==Oe&&!y&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:w,samples:A}}function Qp(s){let t=this,e=null,i=0,n=!1,r=!1,a=new gi,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||n;return n=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let d=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=s.get(f);if(!n||d===null||d.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,T=v*4,M=g.clippingState||null;l.value=M,M=h(d,u,T,m);for(let w=0;w!==T;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,m,d){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,d!==!0||p===null){let g=m+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,M=m;T!==_;++T,M+=4)a.copy(f[T]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var gh=256,tm=3,em=20,kh=256,Uh=16,im=3,nm=new X,sm=new Qt,Va=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ba(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=nm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(sm));let p=new Kn(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gh,Ua(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===an?this._setSize(t.image.length===0?gh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ga(t,!1,!1),i=Math.log2(t)-tm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ga(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rm(),this._integrationMaterial=am());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uh);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-im)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(kh*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=om());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function rm(){return es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kh}u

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
	`)}function am(){return es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uh}},`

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
	`)}function om(){return es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${em}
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
	`)}function lm(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Rs||m===Cs)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let _=new Os(d.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,d=m===Rs||m===Cs,_=m===Hi||m===an;if(d||_){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Va(s)),p=d?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return d&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Va(s)),p=d?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===Rs?u.mapping=Hi:m===Cs&&(u.mapping=an),u}function l(u){let m=0,d=6;for(let _=0;_<d;_++)u[_]!==void 0&&m++;return m===d}function c(u){let m=u.target;m.removeEventListener("dispose",c);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function cm(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&wi("WebGLRenderer: "+i+" extension not supported."),n}}}function hm(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(d=>delete n[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete n[d.id],a.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let p in _)t.update(_[p],s.ARRAY_BUFFER)}function f(d){let _=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,T=p.count>=65535?ys:_s,M=new T(Math.ceil(v/3)*6,1),w=M.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,R=0;y<v;y+=3){let E=x[y+0],P=x[y+1],F=x[y+2];w[R++]=E,w[R++]=P,w[R++]=P,w[R++]=F,w[R++]=F,w[R++]=E}}else{g=p.version;for(let x=0,y=0;x<v;x+=3){let R=x+0,E=x+1,P=x+2;w[y++]=R,w[y++]=E,w[y++]=E,w[y++]=P,w[y++]=P,w[y++]=R}}M.version=g;let A=r.get(d);A&&t.remove(A),r.set(d,M)}function u(d){let _=r.get(d);if(_){let p=d.index;p!==null&&_.version<p.version&&f(d)}else f(d);return r.get(d)}function m(){for(let d in n){let _=n[d].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function um(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,m){m!==0&&(s.drawElementsInstanced(i,u,r,f*a,m),e.update(u,i,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let _=0;for(let p=0;p<m;p++)_+=u[p];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function fm(s,t,e){let i=new WeakMap,n=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let R=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;m===!0&&(T=1),d===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*w*4*f),x=new ms(A,M,w,f);x.type=Oe,x.needsUpdate=!0;let y=T*4;for(let E=0;E<f;E++){let P=p[E],F=g[E],L=v[E],G=M*w*4*E;for(let I=0;I<P.count;I++){let B=I*y;m===!0&&(n.fromBufferAttribute(P,I),A[G+B+0]=n.x,A[G+B+1]=n.y,A[G+B+2]=n.z,A[G+B+3]=0),d===!0&&(n.fromBufferAttribute(F,I),A[G+B+4]=n.x,A[G+B+5]=n.y,A[G+B+6]=n.z,A[G+B+7]=0),_===!0&&(n.fromBufferAttribute(L,I),A[G+B+8]=n.x,A[G+B+9]=n.y,A[G+B+10]=n.z,A[G+B+11]=L.itemSize===4?n.w:1)}}u={count:f,texture:x,size:new Yt(M,w)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let d=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function pm(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var mm={[qo]:"LINEAR_TONE_MAPPING",[Yo]:"REINHARD_TONE_MAPPING",[Ko]:"CINEON_TONE_MAPPING",[Zo]:"ACES_FILMIC_TONE_MAPPING",[$o]:"AGX_TONE_MAPPING",[Es]:"NEUTRAL_TONE_MAPPING",[jo]:"CUSTOM_TONE_MAPPING"};function gm(s,t,e,i,n,r){let a=new ze(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new ri([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ri([0,2,0,0,2,0],2));let f=new Ce({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new me(h,f),m=new Kr(-1,1,1,-1,0,1),d=null,_=null,p=!1,g,v=null,T=[],M=!1,w=performance.now();this.setSize=function(A,x){a.setSize(A,x),o!==null&&o.setSize(A,x),l!==null&&l.setSize(A,x);for(let y=0;y<T.length;y++){let R=T[y];R.setSize&&R.setSize(A,x)}},this.setEffects=function(A){T=A,M=T.length>0&&T[0].isRenderPass===!0;let x=a.width,y=a.height;T.length>0&&o===null&&(o=new ze(x,y,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new ze(x,y,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let R=n===!0&&T.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Gi(x,y),r===!0&&(c.format=Pi,c.type=vn)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<T.length;E++){let P=T[E];P.setSize&&P.setSize(x,y),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(A,x){if(p||A.toneMapping===Ci&&T.length===0)return!1;if(v=x,x!==null){let y=x.width,R=x.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return M===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=Ci,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=g,p=!0;let x=performance.now(),y=(x-w)/1e3;w=x;let R=a,E=o;for(let P=0;P<T.length;P++){let F=T[P];F.enabled!==!1&&(F.render(A,E,R,y),F.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(d!==A.outputColorSpace||_!==A.toneMapping){d=A.outputColorSpace,_=A.toneMapping,f.defines={},ee.getTransfer(d)===oe&&(f.defines.SRGB_TRANSFER="");let P=mm[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,A.setRenderTarget(v),A.render(u,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Fh=new je,Oh=new Gi(1,1),Bh=new Ms(1),Gh=new ms,Vh=new Wn,Hh=new vs,xh=[],_h=[],yh=new Float32Array(16),vh=new Float32Array(9),Mh=new Float32Array(4);function is(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=xh[n];if(r===void 0&&(r=new Float32Array(n),xh[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ae(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Te(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Wa(s,t){let e=_h[t];e===void 0&&(e=new Int32Array(t),_h[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function xm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function _m(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2fv(this.addr,t),Te(e,t)}}function ym(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;s.uniform3fv(this.addr,t),Te(e,t)}}function vm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4fv(this.addr,t),Te(e,t)}}function Mm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ae(e,i))return;Mh.set(i),s.uniformMatrix2fv(this.addr,!1,Mh),Te(e,i)}}function Sm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ae(e,i))return;vh.set(i),s.uniformMatrix3fv(this.addr,!1,vh),Te(e,i)}}function bm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ae(e,i))return;yh.set(i),s.uniformMatrix4fv(this.addr,!1,yh),Te(e,i)}}function wm(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Am(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2iv(this.addr,t),Te(e,t)}}function Tm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3iv(this.addr,t),Te(e,t)}}function Em(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4iv(this.addr,t),Te(e,t)}}function Rm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Cm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2uiv(this.addr,t),Te(e,t)}}function Pm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3uiv(this.addr,t),Te(e,t)}}function zm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4uiv(this.addr,t),Te(e,t)}}function Xa(s){return s.version===0&&(s.compareFunction=hl,s.needsUpdate=!0),s}function Im(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Xa(Oh):r=Fh,e.setTexture2D(t||r,n)}function Lm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Vh,n)}function Dm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Xa(Bh):r=Hh,e.setTextureCube(t||r,n)}function Nm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Gh,n)}function km(s){switch(s){case 5126:return xm;case 35664:return _m;case 35665:return ym;case 35666:return vm;case 35674:return Mm;case 35675:return Sm;case 35676:return bm;case 5124:case 35670:return wm;case 35667:case 35671:return Am;case 35668:case 35672:return Tm;case 35669:case 35673:return Em;case 5125:return Rm;case 36294:return Cm;case 36295:return Pm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Nm}}function Um(s,t){s.uniform1fv(this.addr,t)}function Fm(s,t){let e=is(t,this.size,2);s.uniform2fv(this.addr,e)}function Om(s,t){let e=is(t,this.size,3);s.uniform3fv(this.addr,e)}function Bm(s,t){let e=is(t,this.size,4);s.uniform4fv(this.addr,e)}function Gm(s,t){let e=is(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Vm(s,t){let e=is(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Hm(s,t){let e=is(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Wm(s,t){s.uniform1iv(this.addr,t)}function Xm(s,t){s.uniform2iv(this.addr,t)}function qm(s,t){s.uniform3iv(this.addr,t)}function Ym(s,t){s.uniform4iv(this.addr,t)}function Km(s,t){s.uniform1uiv(this.addr,t)}function Zm(s,t){s.uniform2uiv(this.addr,t)}function jm(s,t){s.uniform3uiv(this.addr,t)}function $m(s,t){s.uniform4uiv(this.addr,t)}function Jm(s,t,e){let i=this.cache,n=t.length,r=Wa(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Te(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Xa(Oh):a=Fh;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Qm(s,t,e){let i=this.cache,n=t.length,r=Wa(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Vh,r[a])}function t0(s,t,e){let i=this.cache,n=t.length,r=Wa(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Te(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Xa(Bh):a=Hh;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function e0(s,t,e){let i=this.cache,n=t.length,r=Wa(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Gh,r[a])}function i0(s){switch(s){case 5126:return Um;case 35664:return Fm;case 35665:return Om;case 35666:return Bm;case 35674:return Gm;case 35675:return Vm;case 35676:return Hm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return Km;case 36294:return Zm;case 36295:return jm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return e0}}var Al=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=km(e.type)}},Tl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i0(e.type)}},El=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Sl=/(\w+)(\])?(\[|\.)?/g;function Sh(s,t){s.seq.push(t),s.map[t.id]=t}function n0(s,t,e){let i=s.name,n=i.length;for(Sl.lastIndex=0;;){let r=Sl.exec(i),a=Sl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Sh(e,c===void 0?new Al(o,s,t):new Tl(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new El(o),Sh(e,f)),e=f}}}var ts=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);n0(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function bh(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var s0=37297,r0=0;function a0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var wh=new qt;function o0(s){ee._getMatrix(wh,ee.workingColorSpace,s);let t=`mat3( ${wh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case ds:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ah(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+a0(s.getShaderSource(t),o)}else return r}function l0(s,t){let e=o0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c0={[qo]:"Linear",[Yo]:"Reinhard",[Ko]:"Cineon",[Zo]:"ACESFilmic",[$o]:"AgX",[Es]:"Neutral",[jo]:"Custom"};function h0(s,t){let e=c0[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oa=new X;function u0(){ee.getLuminanceCoefficients(Oa);let s=Oa.x.toFixed(4),t=Oa.y.toFixed(4),e=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function f0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function p0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Fs(s){return s!==""}function Th(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(s){return s.replace(m0,g0)}function g0(s,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rl(e)}var x0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(s){return s.replace(x0,_0)}function _0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Ch(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var y0={[Ts]:"SHADOWMAP_TYPE_PCF",[Zn]:"SHADOWMAP_TYPE_VSM"};function v0(s){return y0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M0={[an]:"ENVMAP_MODE_REFRACTION"};function S0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":M0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b0={[Xo]:"ENVMAP_BLENDING_MULTIPLY",[Yc]:"ENVMAP_BLENDING_MIX",[Kc]:"ENVMAP_BLENDING_ADD"};function w0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":b0[s.combine]||"ENVMAP_BLENDING_NONE"}function A0(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=v0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S0(e),f=w0(e),u=d0(e),m=f0(r),d=n.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fs).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fs).join(`
`),p.length>0&&(p+=`
`)):(_=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ci?h0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,l0("linearToOutputTexel",e.outputColorSpace),u0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),a=Rl(a),a=Th(a,e),a=Eh(a,e),o=Rl(o),o=Th(o,e),o=Eh(o,e),a=Rh(a),o=Rh(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Be?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Be?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+_+a,T=g+p+o,M=bh(n,n.VERTEX_SHADER,v),w=bh(n,n.FRAGMENT_SHADER,T);n.attachShader(d,M),n.attachShader(d,w),e.index0AttributeName!==void 0?n.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(d,0,"position"),n.linkProgram(d);function A(E){if(s.debug.checkShaderErrors){let P=n.getProgramInfoLog(d)||"",F=n.getShaderInfoLog(M)||"",L=n.getShaderInfoLog(w)||"",G=P.trim(),I=F.trim(),B=L.trim(),z=!0,V=!0;if(n.getProgramParameter(d,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,d,M,w);else{let U=Ah(n,M,"vertex"),q=Ah(n,w,"fragment");Gt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(d,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+G+`
`+U+`
`+q)}else G!==""?Wt("WebGLProgram: Program Info Log:",G):(I===""||B==="")&&(V=!1);V&&(E.diagnostics={runnable:z,programLog:G,vertexShader:{log:I,prefix:_},fragmentShader:{log:B,prefix:p}})}n.deleteShader(M),n.deleteShader(w),x=new ts(n,d),y=p0(n,d)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(d,s0)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r0++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=w,this}var T0=0,Cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pl(t),e.set(t,i)),i}},Pl=class{constructor(t){this.id=T0++,this.code=t,this.usedTimes=0}};function E0(s){return s===li||s===Ds||s===Ns}function R0(s,t,e,i,n,r){let a=new gs,o=new Cl,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,y,R,E,P,F){let L=E.fog,G=P.geometry,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||I,B),V=u[x.type],U=i.precision;x.precision!==null&&(U=i.getMaxPrecision(x.precision),U!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,et=q!==void 0?q.length:0,it=0;G.morphAttributes.position!==void 0&&(it=1),G.morphAttributes.normal!==void 0&&(it=2),G.morphAttributes.color!==void 0&&(it=3);let lt,H,at,nt;if(V){let St=Ii[V];lt=St.vertexShader,H=St.fragmentShader}else{lt=x.vertexShader,H=x.fragmentShader;let St=o.getVertexShaderStage(x),Zt=o.getFragmentShaderStage(x);o.update(x,St,Zt),at=St.id,nt=Zt.id}let ot=s.getRenderTarget(),N=s.state.buffers.depth.getReversed(),j=P.isInstancedMesh===!0,pt=P.isBatchedMesh===!0,mt=!!x.map,Tt=!!x.matcap,Ct=!!z,Pt=Ct&&z.isPMREMTexture===!0,Ot=!!x.aoMap,zt=!!x.lightMap,xe=!!x.bumpMap&&x.wireframe===!1,ne=!!x.normalMap,ve=!!x.displacementMap,he=!!x.emissiveMap,Ee=!!x.metalnessMap,We=!!x.roughnessMap,wt=x.anisotropy>0,k=x.clearcoat>0,Xt=x.diffuseRoughness>0,Vt=x.dispersion>0,Et=x.retroreflectivity>0,ht=x.iridescence>0,Jt=x.sheen>0,Rt=x.transmission>0,Ut=wt&&!!x.anisotropyMap,C=k&&!!x.clearcoatMap,S=k&&!!x.clearcoatNormalMap,W=k&&!!x.clearcoatRoughnessMap,J=Xt&&!!x.diffuseRoughnessMap,$=ht&&!!x.iridescenceMap,ct=ht&&!!x.iridescenceThicknessMap,rt=Jt&&!!x.sheenColorMap,Q=Jt&&!!x.sheenRoughnessMap,st=!!x.specularMap,gt=!!x.specularColorMap,It=!!x.specularIntensityMap,D=Rt&&!!x.transmissionMap,tt=Rt&&!!x.thicknessMap,ut=!!x.gradientMap,ft=!!x.alphaMap,yt=x.alphaTest>0,Mt=!!x.alphaHash,Bt=!!x.extensions,dt=Ci;x.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(dt=s.toneMapping);let Kt=Pt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,kt={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:lt,fragmentShader:H,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:nt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:pt,batchingColor:pt&&P._colorsTexture!==null,instancing:j,instancingColor:j&&P.instanceColor!==null,instancingMorph:j&&P.morphTexture!==null,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:mt,matcap:Tt,envMap:Ct,envMapMode:Ct&&z.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?Kt.length-1:null,envMapSize:Pt?Kt[0].width:null,aoMap:Ot,lightMap:zt,bumpMap:xe,normalMap:ne,displacementMap:ve,emissiveMap:he,normalMapObjectSpace:ne&&x.normalMapType===$c,normalMapTangentSpace:ne&&x.normalMapType===ol,packedNormalMap:ne&&x.normalMapType===ol&&E0(x.normalMap.format),metalnessMap:Ee,roughnessMap:We,anisotropy:wt,anisotropyMap:Ut,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Xt,diffuseRoughnessMap:J,dispersion:Vt,retroreflection:Et,iridescence:ht,iridescenceMap:$,iridescenceThicknessMap:ct,sheen:Jt,sheenColorMap:rt,sheenRoughnessMap:Q,specularMap:st,specularColorMap:gt,specularIntensityMap:It,transmission:Rt,transmissionMap:D,thicknessMap:tt,gradientMap:ut,opaque:x.transparent===!1&&x.blending===jn&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:yt,alphaHash:Mt,combine:x.combine,mapUv:mt&&m(x.map.channel),aoMapUv:Ot&&m(x.aoMap.channel),lightMapUv:zt&&m(x.lightMap.channel),bumpMapUv:xe&&m(x.bumpMap.channel),normalMapUv:ne&&m(x.normalMap.channel),displacementMapUv:ve&&m(x.displacementMap.channel),emissiveMapUv:he&&m(x.emissiveMap.channel),metalnessMapUv:Ee&&m(x.metalnessMap.channel),roughnessMapUv:We&&m(x.roughnessMap.channel),anisotropyMapUv:Ut&&m(x.anisotropyMap.channel),clearcoatMapUv:C&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(x.sheenRoughnessMap.channel),specularMapUv:st&&m(x.specularMap.channel),specularColorMapUv:gt&&m(x.specularColorMap.channel),specularIntensityMapUv:It&&m(x.specularIntensityMap.channel),transmissionMapUv:D&&m(x.transmissionMap.channel),thicknessMapUv:tt&&m(x.thicknessMap.channel),alphaMapUv:ft&&m(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ne||wt),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!G.attributes.uv&&(mt||ft),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&ne===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:N,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:it,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:mt&&x.map.isVideoTexture===!0&&ee.getTransfer(x.map.colorSpace)===oe,decodeVideoTextureEmissive:he&&x.emissiveMap.isVideoTexture===!0&&ee.getTransfer(x.emissiveMap.colorSpace)===oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fe,flipSided:x.side===Ye,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)y.push(R),y.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function p(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=u[x.type],R;if(y){let E=Ii[y];R=hh.clone(E.uniforms)}else R=x.uniforms;return R}function T(x,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new A0(s,y,x,n),c.push(R),h.set(y,R)),R}function M(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function A(){o.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:A}}function C0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function P0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ph(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zh(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,d,_,p,g){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:m,material:d,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:g},s[t]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=d,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=p,v.group=g),t++,v}function l(u,m,d,_,p,g,v){v.reversedDepth===!0&&(p=-p);let T=o(u,m,d,_,p,g);d.transmission>0?i.push(T):d.transparent===!0?n.push(T):e.push(T)}function c(u,m,d,_,p,g){let v=o(u,m,d,_,p,g);d.transmission>0?i.unshift(v):d.transparent===!0?n.unshift(v):e.unshift(v)}function h(u,m){e.length>1&&e.sort(u||P0),i.length>1&&i.sort(m||Ph),n.length>1&&n.sort(m||Ph)}function f(){for(let u=t,m=s.length;u<m;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:f,sort:h}}function z0(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new zh,s.set(i,[a])):n>=r.length?(a=new zh,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function I0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Qt};break;case"SpotLight":e={position:new X,direction:new X,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new X,halfWidth:new X,halfHeight:new X};break}return s[t.id]=e,e}}}function L0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var D0=0;function N0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function k0(s){let t=new I0,e=L0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new X,r=new ge,a=new ge;function o(c){let h=0,f=0,u=0,m=0,d=0,_=0,p=0,g=0,v=0,T=0,M=0,w=0,A=0,x=0,y=0,R=0;c.sort(N0);for(let P=0,F=c.length;P<F;P++){let L=c[P],G=L.color,I=L.intensity,B=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===li?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*I,f+=G.g*I,u+=G.b*I;else if(L.isSunLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,q=e.get(L);q.shadowIntensity=U.intensity,q.shadowBias=U.bias,q.shadowNormalBias=U.normalBias,q.shadowRadius=U.radius,q.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[d]=q,i.sunShadowMap[d]=z;let et=U.getViewportCount();for(let it=0;it<et;it++)i.sunShadowMatrix[_+it]=U.getMatrix(it),i.sunShadowCascade[_+it]=U._cascadeData[it];_+=et,d++}i.sun[m]=V,m++}else if(L.isDirectionalLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,q=e.get(L);q.shadowIntensity=U.intensity,q.shadowBias=U.bias,q.shadowNormalBias=U.normalBias,q.shadowRadius=U.radius,q.shadowMapSize=U.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=L.shadow.matrix,w++}i.directional[p]=V,p++}else if(L.isSpotLight){let V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(G).multiplyScalar(I),V.distance=B,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[v]=V;let U=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,U.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[v]=U.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=U.intensity,q.shadowBias=U.bias,q.shadowNormalBias=U.normalBias,q.shadowRadius=U.radius,q.shadowMapSize=U.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=z,x++}v++}else if(L.isRectAreaLight){let V=t.get(L);V.color.copy(G).multiplyScalar(I),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=V,T++}else if(L.isPointLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let U=L.shadow,q=e.get(L);q.shadowIntensity=U.intensity,q.shadowBias=U.bias,q.shadowNormalBias=U.normalBias,q.shadowRadius=U.radius,q.shadowMapSize=U.mapSize,q.shadowCameraNear=U.camera.near,q.shadowCameraFar=U.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,A++}i.point[g]=V,g++}else if(L.isHemisphereLight){let V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(I),V.groundColor.copy(L.groundColor).multiplyScalar(I),i.hemi[M]=V,M++}}T>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let E=i.hash;(E.sunLength!==m||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==T||E.hemiLength!==M||E.numSunShadows!==d||E.numDirectionalShadows!==w||E.numPointShadows!==A||E.numSpotShadows!==x||E.numSpotMaps!==y)&&(i.sun.length=m,i.directional.length=p,i.spot.length=v,i.rectArea.length=T,i.point.length=g,i.hemi.length=M,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,E.sunLength=m,E.directionalLength=p,E.pointLength=g,E.spotLength=v,E.rectAreaLength=T,E.hemiLength=M,E.numSunShadows=d,E.numDirectionalShadows=w,E.numPointShadows=A,E.numSpotShadows=x,E.numSpotMaps=y,i.version=D0++)}function l(c,h){let f=0,u=0,m=0,d=0,_=0,p=0,g=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let M=c[v];if(M.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),u++}else if(M.isSpotLight){let w=i.spot[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let w=i.point[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),m++}else if(M.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Ih(s){let t=new k0(s),e=[],i=[],n=[];function r(f){h.camera=f,e.length=0,i.length=0,n.length=0}function a(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function U0(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Ih(s),t.set(n,[o])):r>=a.length?(o=new Ih(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var F0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O0=`uniform sampler2D shadow_pass;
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
}`,B0=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],G0=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Lh=new ge,Us=new X,bl=new X;function V0(s,t,e){let i=new Bi,n=new Yt,r=new Yt,a=new ce,o=new kr,l=new Ur,c={},h=e.maxTextureSize,f={[Pe]:Ye,[Ye]:Pe,[Fe]:Fe},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:F0,fragmentShader:O0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let d=new ye;d.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new me(d,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let g=this.type;this.render=function(A,x,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===Ic&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let R=s.getRenderTarget(),E=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),F=s.state;F.setBlending(_n),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(I=>I.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,I=A.length;G<I;G++){let B=A[G],z=B.shadow;if(z===void 0){Wt("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let V=z.getFrameExtents();n.multiply(V),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/V.x),n.x=r.x*V.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/V.y),n.y=r.y*V.y,z.mapSize.y=r.y));let U=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=U,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Zn){if(B.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ze(n.x,n.y,{format:li,type:ii,minFilter:be,magFilter:be,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Gi(n.x,n.y,Oe),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Ai,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=re,z.map.depthTexture.magFilter=re}else B.isPointLight?(z.map=new Os(n.x),z.map.depthTexture=new Ms(n.x,xi)):(z.map=new ze(n.x,n.y),z.map.depthTexture=new Gi(n.x,n.y,xi)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Ai,this.type===Ts?(z.map.depthTexture.compareFunction=U?cl:ll,z.map.depthTexture.minFilter=be,z.map.depthTexture.magFilter=be):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=re,z.map.depthTexture.magFilter=re);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,y);let et=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let it=0;it<q;it++){let lt=z.getCamera(it);if(B.isPointLight){let H=z.camera,at=z.matrix,nt=B.distance||H.far;nt!==H.far&&(H.far=nt,H.updateProjectionMatrix()),Us.setFromMatrixPosition(B.matrixWorld),H.position.copy(Us),bl.copy(H.position),bl.add(B0[it]),H.up.copy(G0[it]),H.lookAt(bl),H.updateMatrixWorld(),at.makeTranslation(-Us.x,-Us.y,-Us.z),Lh.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Lh,H.coordinateSystem,H.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,it),s.clear();else{it===0&&(s.setRenderTarget(z.map),s.clear());let H=z.getViewport(it);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),F.viewport(a)}i=z.getFrustum(it),M(x,y,lt,B,et,this.type)}z.isPointLightShadow!==!0&&this.type===Zn&&v(z,y),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(R,E,P)};function v(A,x){let y=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new ze(n.x,n.y,{format:li,type:ii}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(x,null,y,u,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(x,null,y,m,_,null)}function T(A,x,y,R){let E=null,P=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)E=P;else if(E=y.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=E.uuid,L=x.uuid,G=c[F];G===void 0&&(G={},c[F]=G);let I=G[L];I===void 0&&(I=E.clone(),G[L]=I,x.addEventListener("dispose",w)),E=I}if(E.visible=x.visible,E.wireframe=x.wireframe,R===Zn?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=s.properties.get(E);F.light=y}return E}function M(A,x,y,R,E,P){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===Zn)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let G=t.update(A),I=A.material;if(Array.isArray(I)){let B=G.groups;for(let z=0,V=B.length;z<V;z++){let U=B[z],q=I[U.materialIndex];if(q&&q.visible){let et=T(A,q,R,P);A.onBeforeShadow(s,A,x,y,G,et,U),s.renderBufferDirect(y,null,G,et,A,U),A.onAfterShadow(s,A,x,y,G,et,U)}}}else if(I.visible){let B=T(A,I,R,P);A.onBeforeShadow(s,A,x,y,G,B,null),s.renderBufferDirect(y,null,G,B,A,null),A.onAfterShadow(s,A,x,y,G,B,null)}}let L=A.children;for(let G=0,I=L.length;G<I;G++)M(L[G],x,y,R,E,P)}function w(A){A.target.removeEventListener("dispose",w);for(let y in c){let R=c[y],E=A.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function H0(s,t){function e(){let D=!1,tt=new ce,ut=null,ft=new ce(0,0,0,0);return{setMask:function(yt){ut!==yt&&!D&&(s.colorMask(yt,yt,yt,yt),ut=yt)},setLocked:function(yt){D=yt},setClear:function(yt,Mt,Bt,dt,Kt){Kt===!0&&(yt*=dt,Mt*=dt,Bt*=dt),tt.set(yt,Mt,Bt,dt),ft.equals(tt)===!1&&(s.clearColor(yt,Mt,Bt,dt),ft.copy(tt))},reset:function(){D=!1,ut=null,ft.set(-1,0,0,0)}}}function i(){let D=!1,tt=!1,ut=null,ft=null,yt=null;return{setReversed:function(Mt){if(tt!==Mt){let Bt=t.get("EXT_clip_control");Mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),tt=Mt;let dt=yt;yt=null,this.setClear(dt)}},getReversed:function(){return tt},setTest:function(Mt){Mt?N(s.DEPTH_TEST):j(s.DEPTH_TEST)},setMask:function(Mt){ut!==Mt&&!D&&(s.depthMask(Mt),ut=Mt)},setFunc:function(Mt){if(tt&&(Mt=lh[Mt]),ft!==Mt){switch(Mt){case Sr:s.depthFunc(s.NEVER);break;case br:s.depthFunc(s.ALWAYS);break;case wr:s.depthFunc(s.LESS);break;case Oi:s.depthFunc(s.LEQUAL);break;case Ar:s.depthFunc(s.EQUAL);break;case Tr:s.depthFunc(s.GEQUAL);break;case Bn:s.depthFunc(s.GREATER);break;case Er:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=Mt}},setLocked:function(Mt){D=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,tt&&(Mt=1-Mt),s.clearDepth(Mt))},reset:function(){D=!1,ut=null,ft=null,yt=null,tt=!1}}}function n(){let D=!1,tt=null,ut=null,ft=null,yt=null,Mt=null,Bt=null,dt=null,Kt=null;return{setTest:function(kt){D||(kt?N(s.STENCIL_TEST):j(s.STENCIL_TEST))},setMask:function(kt){tt!==kt&&!D&&(s.stencilMask(kt),tt=kt)},setFunc:function(kt,St,Zt){(ut!==kt||ft!==St||yt!==Zt)&&(s.stencilFunc(kt,St,Zt),ut=kt,ft=St,yt=Zt)},setOp:function(kt,St,Zt){(Mt!==kt||Bt!==St||dt!==Zt)&&(s.stencilOp(kt,St,Zt),Mt=kt,Bt=St,dt=Zt)},setLocked:function(kt){D=kt},setClear:function(kt){Kt!==kt&&(s.clearStencil(kt),Kt=kt)},reset:function(){D=!1,tt=null,ut=null,ft=null,yt=null,Mt=null,Bt=null,dt=null,Kt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,d=[],_=null,p=!1,g=null,v=null,T=null,M=null,w=null,A=null,x=null,y=new Qt(0,0,0),R=0,E=!1,P=null,F=null,L=null,G=null,I=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,V=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=V>=2);let q=null,et={},it=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),H=new ce().fromArray(it),at=new ce().fromArray(lt);function nt(D,tt,ut,ft){let yt=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(D,Mt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<ut;Bt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(tt+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return Mt}let ot={};ot[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),N(s.DEPTH_TEST),a.setFunc(Oi),ne(!1),ve(Go),N(s.CULL_FACE),zt(_n);function N(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function j(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function pt(D,tt){return D===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===tt&&u[s.READ_FRAMEBUFFER]===tt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,tt),u[s.DRAW_FRAMEBUFFER]=tt,u[s.READ_FRAMEBUFFER]=tt,!0):u[D]===tt?!1:(s.bindFramebuffer(D,tt),u[D]=tt,!0)}function mt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),u[D]||null}function Tt(D,tt){let ut=d,ft=!1;if(D){ut=m.get(tt),ut===void 0&&(ut=[],m.set(tt,ut));let yt=D.textures;if(ut.length!==yt.length||ut[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,Bt=yt.length;Mt<Bt;Mt++)ut[Mt]=s.COLOR_ATTACHMENT0+Mt;ut.length=yt.length,ft=!0}}else ut[0]!==s.BACK&&(ut[0]=s.BACK,ft=!0);ft&&s.drawBuffers(ut)}function Ct(D){return _!==D?(s.useProgram(D),_=D,!0):!1}let Pt={[Vi]:s.FUNC_ADD,[Lc]:s.FUNC_SUBTRACT,[Dc]:s.FUNC_REVERSE_SUBTRACT};Pt[Nc]=s.MIN,Pt[$r]=s.MAX;let Ot={[Jr]:s.ZERO,[rn]:s.ONE,[kc]:s.SRC_COLOR,[Jn]:s.SRC_ALPHA,[Vc]:s.SRC_ALPHA_SATURATE,[Bc]:s.DST_COLOR,[Fc]:s.DST_ALPHA,[Uc]:s.ONE_MINUS_SRC_COLOR,[yn]:s.ONE_MINUS_SRC_ALPHA,[Gc]:s.ONE_MINUS_DST_COLOR,[Oc]:s.ONE_MINUS_DST_ALPHA,[Hc]:s.CONSTANT_COLOR,[Wc]:s.ONE_MINUS_CONSTANT_COLOR,[Xc]:s.CONSTANT_ALPHA,[qc]:s.ONE_MINUS_CONSTANT_ALPHA};function zt(D,tt,ut,ft,yt,Mt,Bt,dt,Kt,kt){if(D===_n){p===!0&&(j(s.BLEND),p=!1);return}if(p===!1&&(N(s.BLEND),p=!0),D!==$n){if(D!==g||kt!==E){if((v!==Vi||w!==Vi)&&(s.blendEquation(s.FUNC_ADD),v=Vi,w=Vi),kt)switch(D){case jn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vo:s.blendFunc(s.ONE,s.ONE);break;case Ho:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",D);break}else switch(D){case jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ho:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wo:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",D);break}T=null,M=null,A=null,x=null,y.set(0,0,0),R=0,g=D,E=kt}return}yt=yt||tt,Mt=Mt||ut,Bt=Bt||ft,(tt!==v||yt!==w)&&(s.blendEquationSeparate(Pt[tt],Pt[yt]),v=tt,w=yt),(ut!==T||ft!==M||Mt!==A||Bt!==x)&&(s.blendFuncSeparate(Ot[ut],Ot[ft],Ot[Mt],Ot[Bt]),T=ut,M=ft,A=Mt,x=Bt),(dt.equals(y)===!1||Kt!==R)&&(s.blendColor(dt.r,dt.g,dt.b,Kt),y.copy(dt),R=Kt),g=D,E=!1}function xe(D,tt){D.side===Fe?j(s.CULL_FACE):N(s.CULL_FACE);let ut=D.side===Ye;tt&&(ut=!ut),ne(ut),D.blending===jn&&D.transparent===!1?zt(_n):zt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ft=D.stencilWrite;o.setTest(ft),ft&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ee(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?N(s.SAMPLE_ALPHA_TO_COVERAGE):j(s.SAMPLE_ALPHA_TO_COVERAGE)}function ne(D){P!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),P=D)}function ve(D){D!==Pc?(N(s.CULL_FACE),D!==F&&(D===Go?s.cullFace(s.BACK):D===zc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):j(s.CULL_FACE),F=D}function he(D){D!==L&&(z&&s.lineWidth(D),L=D)}function Ee(D,tt,ut){D?(N(s.POLYGON_OFFSET_FILL),(G!==tt||I!==ut)&&(G=tt,I=ut,a.getReversed()&&(tt=-tt,ut=-ut),s.polygonOffset(tt,ut))):j(s.POLYGON_OFFSET_FILL)}function We(D){D?N(s.SCISSOR_TEST):j(s.SCISSOR_TEST)}function wt(D){D===void 0&&(D=s.TEXTURE0+B-1),q!==D&&(s.activeTexture(D),q=D)}function k(D,tt,ut){ut===void 0&&(q===null?ut=s.TEXTURE0+B-1:ut=q);let ft=et[ut];ft===void 0&&(ft={type:void 0,texture:void 0},et[ut]=ft),(ft.type!==D||ft.texture!==tt)&&(q!==ut&&(s.activeTexture(ut),q=ut),s.bindTexture(D,tt||ot[D]),ft.type=D,ft.texture=tt)}function Xt(){let D=et[q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Vt(){try{s.compressedTexImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Et(){try{s.compressedTexImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function ht(){try{s.texSubImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Jt(){try{s.texSubImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Rt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function C(){try{s.texStorage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function S(){try{s.texStorage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function W(){try{s.texImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function J(){try{s.texImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function $(D){return f[D]!==void 0?f[D]:s.getParameter(D)}function ct(D,tt){f[D]!==tt&&(s.pixelStorei(D,tt),f[D]=tt)}function rt(D){H.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),H.copy(D))}function Q(D){at.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),at.copy(D))}function st(D,tt){let ut=c.get(tt);ut===void 0&&(ut=new WeakMap,c.set(tt,ut));let ft=ut.get(D);ft===void 0&&(ft=s.getUniformBlockIndex(tt,D.name),s.uniformBlockBinding(tt,ft,ft),ut.set(D,ft))}function gt(D,tt,ut){let yt=c.get(tt).get(D);l[yt]!==ut&&(s.bindBufferBase(s.UNIFORM_BUFFER,yt,ut),l[yt]=ut)}function It(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,et={},u={},l={},m=new WeakMap,d=[],_=null,p=!1,g=null,v=null,T=null,M=null,w=null,A=null,x=null,y=new Qt(0,0,0),R=0,E=!1,P=null,F=null,L=null,G=null,I=null,H.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:N,disable:j,bindFramebuffer:pt,getBoundFramebuffer:mt,drawBuffers:Tt,useProgram:Ct,setBlending:zt,setMaterial:xe,setFlipSided:ne,setCullFace:ve,setLineWidth:he,setPolygonOffset:Ee,setScissorTest:We,activeTexture:wt,bindTexture:k,unbindTexture:Xt,compressedTexImage2D:Vt,compressedTexImage3D:Et,texImage2D:W,texImage3D:J,pixelStorei:ct,getParameter:$,updateUBOMapping:st,uniformBlockBinding:gt,texStorage2D:C,texStorage3D:S,texSubImage2D:ht,texSubImage3D:Jt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ut,scissor:rt,viewport:Q,reset:It}}function W0(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,f=new Set,u,m=new WeakMap,d=new Set,_=new FinalizationRegistry(C=>d.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return p?new OffscreenCanvas(C,S):ps("canvas")}function v(C,S,W){let J=1,$=Ut(C);if(($.width>W||$.height>W)&&(J=W/Math.max($.width,$.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(J*$.width),rt=Math.floor(J*$.height);u===void 0&&(u=g(ct,rt));let Q=S?g(ct,rt):u;return Q.width=ct,Q.height=rt,Q.getContext("2d").drawImage(C,0,0,ct,rt),Wt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ct+"x"+rt+")."),Q}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function T(C){return C.type===Oe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){s.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(C,S,W,J,$,ct=!1){if(C!==null){if(s[C]!==void 0)return s[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let rt;J&&(rt=t.get("EXT_texture_norm16"),rt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===s.RED&&(W===s.FLOAT&&(Q=s.R32F),W===s.HALF_FLOAT&&(Q=s.R16F),W===s.UNSIGNED_BYTE&&(Q=s.R8),W===s.UNSIGNED_SHORT&&rt&&(Q=rt.R16_EXT),W===s.SHORT&&rt&&(Q=rt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(Q=s.R8UI),W===s.UNSIGNED_SHORT&&(Q=s.R16UI),W===s.UNSIGNED_INT&&(Q=s.R32UI),W===s.BYTE&&(Q=s.R8I),W===s.SHORT&&(Q=s.R16I),W===s.INT&&(Q=s.R32I)),S===s.RG&&(W===s.FLOAT&&(Q=s.RG32F),W===s.HALF_FLOAT&&(Q=s.RG16F),W===s.UNSIGNED_BYTE&&(Q=s.RG8),W===s.UNSIGNED_SHORT&&rt&&(Q=rt.RG16_EXT),W===s.SHORT&&rt&&(Q=rt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(Q=s.RG8UI),W===s.UNSIGNED_SHORT&&(Q=s.RG16UI),W===s.UNSIGNED_INT&&(Q=s.RG32UI),W===s.BYTE&&(Q=s.RG8I),W===s.SHORT&&(Q=s.RG16I),W===s.INT&&(Q=s.RG32I)),S===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),W===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),W===s.UNSIGNED_INT&&(Q=s.RGB32UI),W===s.BYTE&&(Q=s.RGB8I),W===s.SHORT&&(Q=s.RGB16I),W===s.INT&&(Q=s.RGB32I)),S===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),W===s.UNSIGNED_INT&&(Q=s.RGBA32UI),W===s.BYTE&&(Q=s.RGBA8I),W===s.SHORT&&(Q=s.RGBA16I),W===s.INT&&(Q=s.RGBA32I)),S===s.RGB&&(W===s.UNSIGNED_SHORT&&rt&&(Q=rt.RGB16_EXT),W===s.SHORT&&rt&&(Q=rt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),S===s.RGBA){let st=ct?ds:ee.getTransfer($);W===s.FLOAT&&(Q=s.RGBA32F),W===s.HALF_FLOAT&&(Q=s.RGBA16F),W===s.UNSIGNED_BYTE&&(Q=st===oe?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&rt&&(Q=rt.RGBA16_EXT),W===s.SHORT&&rt&&(Q=rt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(C,S){let W;return C?S===null||S===xi||S===vn?W=s.DEPTH24_STENCIL8:S===Oe?W=s.DEPTH32F_STENCIL8:S===Qn&&(W=s.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xi||S===vn?W=s.DEPTH_COMPONENT24:S===Oe?W=s.DEPTH_COMPONENT32F:S===Qn&&(W=s.DEPTH_COMPONENT16),W}function y(C,S){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==re&&C.minFilter!==be?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function R(C){let S=new WeakRef(C);i.get(C).__ref=S,d.add(S),_.register(C,S,S)}function E(C){let S=i.get(C).__ref;S!==void 0&&(d.delete(S),_.unregister(S))}function P(C){L(C.target)}function F(C){G(C.target)}function L(C){C.removeEventListener("dispose",P),E(C),B(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function G(C){C.removeEventListener("dispose",F),E(C),V(C)}function I(){for(let C of d){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?G(S):L(S))}d.clear(),f.clear()}function B(C){let S=i.get(C);if(S.__webglInit===void 0)return;let W=C.source,J=m.get(W);if(J){let $=J[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&z(C),Object.keys(J).length===0&&m.delete(W)}i.remove(C)}function z(C){let S=i.get(C);s.deleteTexture(S.__webglTexture);let W=C.source,J=m.get(W);delete J[S.__cacheKey],a.memory.textures--}function V(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&L(W),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let ct=0;ct<S.__webglFramebuffer[$].length;ct++)s.deleteFramebuffer(S.__webglFramebuffer[$][ct]);else s.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)s.deleteFramebuffer(S.__webglFramebuffer[$]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let J=C.textures;for(let $=0,ct=J.length;$<ct;$++){let rt=i.get(J[$]);rt.__webglTexture&&(s.deleteTexture(rt.__webglTexture),a.memory.textures--),i.remove(J[$])}i.remove(C)}let U=0;function q(){U=0}function et(){return U}function it(C){U=C}function lt(){let C=U;return C>=n.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),U+=1,C}function H(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function at(C,S){let W=i.get(C);if(C.isVideoTexture&&Jt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let J=C.image;if(J===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(W,C,S);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+S)}function nt(C,S){let W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){zt(W,C,S);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+S)}function ot(C,S){let W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){zt(W,C,S);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+S)}function N(C,S){let W=i.get(C);if(C.version>0&&W.__version!==C.version){xe(W,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+S)}let j={[Gn]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[Rr]:s.MIRRORED_REPEAT},pt={[re]:s.NEAREST,[Qr]:s.NEAREST_MIPMAP_NEAREST,[Qo]:s.NEAREST_MIPMAP_LINEAR,[be]:s.LINEAR,[Zc]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},mt={[Qc]:s.NEVER,[hl]:s.ALWAYS,[th]:s.LESS,[ll]:s.LEQUAL,[eh]:s.EQUAL,[cl]:s.GEQUAL,[ih]:s.GREATER,[nh]:s.NOTEQUAL};function Tt(C,S){let W=S.magFilter,J=S.minFilter;if(S.type===Oe&&S.format!==Ai&&S.format!==Pi&&t.has("OES_texture_float_linear")===!1&&((W!==re||J!==re&&J!==Qr)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=re,J=J!==re&&J!==be&&S.mipmaps.length>0?Qr:re),s.texParameteri(C,s.TEXTURE_WRAP_S,j[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,j[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,j[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,pt[W]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,pt[J]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===re||S.minFilter!==Qo&&S.minFilter!==Wi||S.type===Oe&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ct(C,S){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",P),R(S));let J=S.source,$=m.get(J);$===void 0&&($={},m.set(J,$));let ct=H(S);if(ct!==C.__cacheKey){$[ct]===void 0&&($[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),$[ct].usedTimes++;let rt=$[C.__cacheKey];rt!==void 0&&($[C.__cacheKey].usedTimes--,rt.usedTimes===0&&z(S)),C.__cacheKey=ct,C.__webglTexture=$[ct].texture}return W}function Pt(C,S,W){return Math.floor(Math.floor(C/W)/S)}function Ot(C,S,W,J){let ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,W,J,S.data);else{ct.sort((It,D)=>It.start-D.start);let rt=0;for(let It=1;It<ct.length;It++){let D=ct[rt],tt=ct[It],ut=D.start+D.count,ft=Pt(tt.start,S.width,4),yt=Pt(D.start,S.width,4);tt.start<=ut+1&&ft===yt&&Pt(tt.start+tt.count-1,S.width,4)===ft?D.count=Math.max(D.count,tt.start+tt.count-D.start):(++rt,ct[rt]=tt)}ct.length=rt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let It=0,D=ct.length;It<D;It++){let tt=ct[It],ut=Math.floor(tt.start/4),ft=Math.ceil(tt.count/4),yt=ut%S.width,Mt=Math.floor(ut/S.width),Bt=ft,dt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(s.TEXTURE_2D,0,yt,Mt,Bt,dt,W,J,S.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function zt(C,S,W){let J=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=s.TEXTURE_3D);let $=Ct(C,S),ct=S.source;e.bindTexture(J,C.__webglTexture,s.TEXTURE0+W);let rt=i.get(ct);if(ct.version!==rt.__version||$===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let dt=ee.getPrimaries(ee.workingColorSpace),Kt=S.colorSpace===Xi?null:ee.getPrimaries(S.colorSpace),kt=S.colorSpace===Xi||dt===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let st=v(S.image,!1,n.maxTextureSize);st=Rt(S,st);let gt=r.convert(S.format,S.colorSpace),It=r.convert(S.type),D=A(S.internalFormat,gt,It,S.normalized,S.colorSpace,S.isVideoTexture);Tt(J,S);let tt,ut=S.mipmaps,ft=S.isVideoTexture!==!0,yt=rt.__version===void 0||$===!0,Mt=ct.dataReady,Bt=y(S,st);if(S.isDepthTexture)D=x(S.format===Pi,S.type),yt&&(ft?e.texStorage2D(s.TEXTURE_2D,1,D,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,D,st.width,st.height,0,gt,It,null));else if(S.isDataTexture)if(ut.length>0){ft&&yt&&e.texStorage2D(s.TEXTURE_2D,Bt,D,ut[0].width,ut[0].height);for(let dt=0,Kt=ut.length;dt<Kt;dt++)tt=ut[dt],ft?Mt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,tt.width,tt.height,gt,It,tt.data):e.texImage2D(s.TEXTURE_2D,dt,D,tt.width,tt.height,0,gt,It,tt.data);S.generateMipmaps=!1}else ft?(yt&&e.texStorage2D(s.TEXTURE_2D,Bt,D,st.width,st.height),Mt&&Ot(S,st,gt,It)):e.texImage2D(s.TEXTURE_2D,0,D,st.width,st.height,0,gt,It,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ft&&yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,D,ut[0].width,ut[0].height,st.depth);for(let dt=0,Kt=ut.length;dt<Kt;dt++)if(tt=ut[dt],S.format!==Le)if(gt!==null)if(ft){if(Mt)if(S.layerUpdates.size>0){let kt=gl(tt.width,tt.height,S.format,S.type);for(let St of S.layerUpdates){let Zt=tt.data.subarray(St*kt/tt.data.BYTES_PER_ELEMENT,(St+1)*kt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,St,tt.width,tt.height,1,gt,Zt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,st.depth,gt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,dt,D,tt.width,tt.height,st.depth,0,tt.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,st.depth,gt,It,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,dt,D,tt.width,tt.height,st.depth,0,gt,It,tt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ft&&yt&&e.texStorage2D(s.TEXTURE_2D,Bt,D,ut[0].width,ut[0].height);for(let dt=0,Kt=ut.length;dt<Kt;dt++)tt=ut[dt],S.format!==Le?gt!==null?ft?Mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,dt,0,0,tt.width,tt.height,gt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,dt,D,tt.width,tt.height,0,tt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Mt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,tt.width,tt.height,gt,It,tt.data):e.texImage2D(s.TEXTURE_2D,dt,D,tt.width,tt.height,0,gt,It,tt.data)}else if(S.isDataArrayTexture)if(ft){if(yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,D,st.width,st.height,st.depth),Mt)if(S.layerUpdates.size>0){let dt=gl(st.width,st.height,S.format,S.type);for(let Kt of S.layerUpdates){let kt=st.data.subarray(Kt*dt/st.data.BYTES_PER_ELEMENT,(Kt+1)*dt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Kt,st.width,st.height,1,gt,It,kt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,gt,It,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,st.width,st.height,st.depth,0,gt,It,st.data);else if(S.isData3DTexture)ft?(yt&&e.texStorage3D(s.TEXTURE_3D,Bt,D,st.width,st.height,st.depth),Mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,gt,It,st.data)):e.texImage3D(s.TEXTURE_3D,0,D,st.width,st.height,st.depth,0,gt,It,st.data);else if(S.isFramebufferTexture){if(yt)if(ft)e.texStorage2D(s.TEXTURE_2D,Bt,D,st.width,st.height);else{let dt=st.width,Kt=st.height;for(let kt=0;kt<Bt;kt++)e.texImage2D(s.TEXTURE_2D,kt,D,dt,Kt,0,gt,It,null),dt>>=1,Kt>>=1}}else if(S.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let dt=s.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==dt){dt.appendChild(st),f.add(S),dt.onpaint=Zt=>{let Me=Zt.changedElements;for(let hi of f)Me.includes(hi.image)&&(hi.needsUpdate=!0)},dt.requestPaint();return}let Kt;try{Kt=dt.getElementImageDefaultSize(st)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;dt.requestPaint();return}let kt=Math.ceil(Kt.width),St=Math.ceil(Kt.height);if(kt===0||St===0)return;(yt||C.__width!==kt||C.__height!==St)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,kt,St,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=kt,C.__height=St),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,st,{width:kt,height:St}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ft&&yt){let dt=Ut(ut[0]);e.texStorage2D(s.TEXTURE_2D,Bt,D,dt.width,dt.height)}for(let dt=0,Kt=ut.length;dt<Kt;dt++)tt=ut[dt],ft?Mt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,gt,It,tt):e.texImage2D(s.TEXTURE_2D,dt,D,gt,It,tt);S.generateMipmaps=!1}else if(ft){if(yt){let dt=Ut(st);e.texStorage2D(s.TEXTURE_2D,Bt,D,dt.width,dt.height)}Mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,It,st)}else e.texImage2D(s.TEXTURE_2D,0,D,gt,It,st);T(S)&&S.mipmapsAutoUpdate===!0&&M(J),rt.__version=ct.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function xe(C,S,W){if(S.image.length!==6)return;let J=Ct(C,S),$=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+W);let ct=i.get($);if($.version!==ct.__version||J===!0){e.activeTexture(s.TEXTURE0+W);let rt=ee.getPrimaries(ee.workingColorSpace),Q=S.colorSpace===Xi?null:ee.getPrimaries(S.colorSpace),st=S.colorSpace===Xi||rt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let gt=S.isCompressedTexture||S.image[0].isCompressedTexture,It=S.image[0]&&S.image[0].isDataTexture,D=[];for(let St=0;St<6;St++)!gt&&!It?D[St]=v(S.image[St],!0,n.maxCubemapSize):D[St]=It?S.image[St].image:S.image[St],D[St]=Rt(S,D[St]);let tt=D[0],ut=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),yt=A(S.internalFormat,ut,ft,S.normalized,S.colorSpace),Mt=S.isVideoTexture!==!0,Bt=ct.__version===void 0||J===!0,dt=$.dataReady,Kt=y(S,tt);Tt(s.TEXTURE_CUBE_MAP,S);let kt;if(S.isDepthTexture){if(yt=x(S.format===Pi,S.type),Bt)if(Mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,yt,tt.width,tt.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,tt.width,tt.height,0,ut,ft,null)}else if(gt){Mt&&Bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,yt,tt.width,tt.height);for(let St=0;St<6;St++){kt=D[St].mipmaps;for(let Zt=0;Zt<kt.length;Zt++){let Me=kt[Zt];S.format!==Le?ut!==null?Mt?dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,0,0,Me.width,Me.height,ut,Me.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,yt,Me.width,Me.height,0,Me.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,0,0,Me.width,Me.height,ut,ft,Me.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,yt,Me.width,Me.height,0,ut,ft,Me.data)}}}else{if(kt=S.mipmaps,Mt&&Bt){kt.length>0&&Kt++;let St=Ut(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,yt,St.width,St.height)}for(let St=0;St<6;St++)if(It){Mt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,D[St].width,D[St].height,ut,ft,D[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,D[St].width,D[St].height,0,ut,ft,D[St].data);for(let Zt=0;Zt<kt.length;Zt++){let hi=kt[Zt].image[St].image;Mt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,0,0,hi.width,hi.height,ut,ft,hi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,yt,hi.width,hi.height,0,ut,ft,hi.data)}}else{Mt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ut,ft,D[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,ut,ft,D[St]);for(let Zt=0;Zt<kt.length;Zt++){let Me=kt[Zt];Mt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,0,0,ut,ft,Me.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,yt,ut,ft,Me.image[St])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ct.__version=$.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ne(C,S,W,J,$,ct){let rt=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),st=A(W.internalFormat,rt,Q,W.normalized,W.colorSpace),gt=i.get(S),It=i.get(W);if(It.__renderTarget=S,!gt.__hasExternalTextures){let D=Math.max(1,S.width>>ct),tt=Math.max(1,S.height>>ct);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?e.texImage3D($,ct,st,D,tt,S.depth,0,rt,Q,null):e.texImage2D($,ct,st,D,tt,0,rt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ht(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,$,It.__webglTexture,0,Et(S)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,$,It.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(C,S,W){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){let J=S.depthTexture,$=J&&J.isDepthTexture?J.type:null,ct=x(S.stencilBuffer,$),rt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ht(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(S),ct,S.width,S.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(S),ct,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ct,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,C)}else{let J=S.textures;for(let $=0;$<J.length;$++){let ct=J[$],rt=r.convert(ct.format,ct.colorSpace),Q=r.convert(ct.type),st=A(ct.internalFormat,rt,Q,ct.normalized,ct.colorSpace);ht(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(S),st,S.width,S.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(S),st,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,st,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function he(C,S,W){let J=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(S.depthTexture);$.__renderTarget=S;let ct=J?S.depthTexture.image[0]:S.depthTexture.image;(!$.__webglTexture||ct.width!==S.width||ct.height!==S.height)&&(ct.width=S.width,ct.height=S.height,S.depthTexture.needsUpdate=!0),J?N(S.depthTexture,0):at(S.depthTexture,0);let rt=$.__webglTexture,Q=Et(S),st=J?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,gt=S.depthTexture.format===Pi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ai)ht(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,st,rt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,gt,st,rt,0);else if(S.depthTexture.format===Pi)ht(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,st,rt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,gt,st,rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(C){let S=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",$)};J.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=J}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let J=0;J<6;J++)he(S.__webglFramebuffer[J],C,J);else C.texture.mipmaps.length>0?he(S.__webglFramebuffer[0],C,0):he(S.__webglFramebuffer,C,0);else if(W){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=s.createRenderbuffer(),ve(S.__webglDepthbuffer[J],C,!1);else{let $=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,ct)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ve(S.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function We(C,S,W){let J=i.get(C);S!==void 0&&ne(J.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Ee(C)}function wt(C){let S=C.texture,W=i.get(C),J=i.get(S);C.addEventListener("dispose",F),R(C);let $=C.textures,ct=C.isWebGLCubeRenderTarget===!0,rt=$.length>1;if(rt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=S.version,a.memory.textures++),ct){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let st=0;st<S.mipmaps.length;st++)W.__webglFramebuffer[Q][st]=s.createFramebuffer()}else W.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)W.__webglFramebuffer[Q]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(rt)for(let Q=0,st=$.length;Q<st;Q++){let gt=i.get($[Q]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&ht(C)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<$.length;Q++){let st=$[Q];W.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let gt=r.convert(st.format,st.colorSpace),It=r.convert(st.type),D=A(st.internalFormat,gt,It,st.normalized,st.colorSpace,C.isXRRenderTarget===!0),tt=Et(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,D,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),ve(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Tt(s.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)ne(W.__webglFramebuffer[Q][st],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,st);else ne(W.__webglFramebuffer[Q],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(S)?M(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(rt){for(let Q=0,st=$.length;Q<st;Q++){let gt=$[Q],It=i.get(gt),D=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,It.__webglTexture),Tt(D,gt),ne(W.__webglFramebuffer,C,gt,s.COLOR_ATTACHMENT0+Q,D,0),T(gt)&&M(D)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,J.__webglTexture),Tt(Q,S),S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)ne(W.__webglFramebuffer[st],C,S,s.COLOR_ATTACHMENT0,Q,st);else ne(W.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,Q,0);T(S)?M(Q):S.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ee(C)}function k(C){let S=C.textures;for(let W=0,J=S.length;W<J;W++){let $=S[W];if(T($)&&$.mipmapsAutoUpdate===!0){let ct=w(C),rt=i.get($).__webglTexture;e.bindTexture(ct,rt),M(ct),e.unbindTexture()}}}let Xt=[];function Vt(C){if(C.samples>0){if(ht(C)===!1){let S=C.textures,W=C.width,J=C.height,$=s.COLOR_BUFFER_BIT,ct=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=i.get(C),Q=S.length>1;if(Q)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,rt.__webglColorRenderbuffer[gt]);let It=i.get(S[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,It,0)}s.blitFramebuffer(0,0,W,J,0,0,W,J,$,s.NEAREST),l===!0&&(Xt.length=0,Xt.push(s.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Xt.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,rt.__webglColorRenderbuffer[gt]);let It=i.get(S[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,It,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Et(C){return Math.min(n.maxSamples,C.samples)}function ht(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Jt(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Rt(C,S){let W=C.colorSpace,J=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==us&&W!==Xi&&(ee.getTransfer(W)===oe?(J!==Le||$!==Ke)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",W)),S}function Ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=q,this.getTextureUnits=et,this.setTextureUnits=it,this.setTexture2D=at,this.setTexture2DArray=nt,this.setTexture3D=ot,this.setTextureCube=N,this.rebindTextures=We,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ht,this.dispose=I}function X0(s,t){function e(i,n=Xi){let r,a=ee.getTransfer(n);if(i===Ke)return s.UNSIGNED_BYTE;if(i===ea)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ia)return s.UNSIGNED_SHORT_5_5_5_1;if(i===il)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===nl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===tl)return s.BYTE;if(i===el)return s.SHORT;if(i===Qn)return s.UNSIGNED_SHORT;if(i===ta)return s.INT;if(i===xi)return s.UNSIGNED_INT;if(i===Oe)return s.FLOAT;if(i===ii)return s.HALF_FLOAT;if(i===sl)return s.ALPHA;if(i===rl)return s.RGB;if(i===Le)return s.RGBA;if(i===Ai)return s.DEPTH_COMPONENT;if(i===Pi)return s.DEPTH_STENCIL;if(i===al)return s.RED;if(i===na)return s.RED_INTEGER;if(i===li)return s.RG;if(i===sa)return s.RG_INTEGER;if(i===ra)return s.RGBA_INTEGER;if(i===Ps||i===zs||i===Is||i===Ls)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ps)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ps)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Is)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ls)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===aa||i===oa||i===la||i===ca)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ha||i===ua||i===da||i===fa||i===pa||i===Ds||i===ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ha||i===ua)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===da)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fa)return r.COMPRESSED_R11_EAC;if(i===pa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ds)return r.COMPRESSED_RG11_EAC;if(i===ma)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ga||i===xa||i===_a||i===ya||i===va||i===Ma||i===Sa||i===ba||i===wa||i===Aa||i===Ta||i===Ea||i===Ra||i===Ca)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ga)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_a)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ya)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===va)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ma)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ba)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Aa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ta)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ea)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ra)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ca)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pa||i===za||i===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Pa)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===La||i===Da||i===Ns||i===Na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===La)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ns)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y0=`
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

}`,zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ss(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new oi({vertexShader:q0,fragmentShader:Y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Il=class extends Ti{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,d=null,_=typeof XRWebGLBinding<"u",p=new zl,g={},v=e.getContextAttributes(),T=null,M=null,w=[],A=[],x=new Yt,y=null,R=null,E=new qe;E.viewport=new ce;let P=new qe;P.viewport=new ce;let F=[E,P],L=new Zr,G=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let at=w[H];return at===void 0&&(at=new Xn,w[H]=at),at.getTargetRaySpace()},this.getControllerGrip=function(H){let at=w[H];return at===void 0&&(at=new Xn,w[H]=at),at.getGripSpace()},this.getHand=function(H){let at=w[H];return at===void 0&&(at=new Xn,w[H]=at),at.getHandSpace()};function B(H){let at=A.indexOf(H.inputSource);if(at===-1)return;let nt=w[at];nt!==void 0&&(nt.update(H.inputSource,H.frame,c||a),nt.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",V);for(let H=0;H<w.length;H++){let at=A[H];at!==null&&(A[H]=null,w[H].disconnect(at))}G=null,I=null,p.reset();for(let H in g)delete g[H];if(t.setRenderTarget(T),m=null,u=null,f=null,n=null,M=null,lt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),R!==null){let H=R.camera;H.fov=R.fov,H.zoom=R.zoom,H.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return d},this.getSession=function(){return n},this.setSession=async function(H){if(n=H,n!==null){if(T=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",z),n.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ot=null,N=null;v.depth&&(N=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?Pi:Ai,ot=v.stencil?vn:xi);let j={colorFormat:e.RGBA8,depthFormat:N,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(j),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ze(u.textureWidth,u.textureHeight,{format:Le,type:Ke,depthTexture:new Gi(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(n,e,nt),n.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ze(m.framebufferWidth,m.framebufferHeight,{format:Le,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),lt.setContext(n),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(H){for(let at=0;at<H.removed.length;at++){let nt=H.removed[at],ot=A.indexOf(nt);ot>=0&&(A[ot]=null,w[ot].disconnect(nt))}for(let at=0;at<H.added.length;at++){let nt=H.added[at],ot=A.indexOf(nt);if(ot===-1){for(let j=0;j<w.length;j++)if(j>=A.length){A.push(nt),ot=j;break}else if(A[j]===null){A[j]=nt,ot=j;break}if(ot===-1)break}let N=w[ot];N&&N.connect(nt)}}function U(H,at){at===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(at.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(n===null)return;let at=H.near,nt=H.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(nt=p.depthFar)),L.near=P.near=E.near=at,L.far=P.far=E.far=nt,(G!==L.near||I!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,I=L.far),L.layers.mask=H.layers.mask|6,E.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let ot=H.parent,N=L.cameras;U(L,ot);for(let j=0;j<N.length;j++)U(N[j],ot);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&H.isPerspectiveCamera&&(R={camera:H,fov:H.fov,zoom:H.zoom}),q(H,L,ot)};function q(H,at,nt){nt===null?H.matrix.copy(at.matrixWorld):(H.matrix.copy(nt.matrixWorld),H.matrix.invert(),H.matrix.multiply(at.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(at.projectionMatrix),H.projectionMatrixInverse.copy(at.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Pr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(H){return g[H]};let et=null;function it(H,at){if(h=at.getViewerPose(c||a),d=at,h!==null){let nt=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let ot=!1;nt.length!==L.cameras.length&&(L.cameras.length=0,ot=!0);for(let mt=0;mt<nt.length;mt++){let Tt=nt[mt],Ct=null;if(m!==null)Ct=m.getViewport(Tt);else{let Ot=f.getViewSubImage(u,Tt);Ct=Ot.viewport,mt===0&&(t.setRenderTargetTextures(M,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(M))}let Pt=F[mt];Pt===void 0&&(Pt=new qe,Pt.layers.enable(mt),Pt.viewport=new ce,F[mt]=Pt),Pt.matrix.fromArray(Tt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Tt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),mt===0&&(L.matrix.copy(Pt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ot===!0&&L.cameras.push(Pt)}let N=n.enabledFeatures;if(N&&N.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let mt=f.getDepthInformation(nt[0]);mt&&mt.isValid&&mt.texture&&p.init(mt,n.renderState)}if(N&&N.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let mt=0;mt<nt.length;mt++){let Tt=nt[mt].camera;if(Tt){let Ct=g[Tt];Ct||(Ct=new Ss,g[Tt]=Ct);let Pt=f.getCameraImage(Tt);Ct.sourceTexture=Pt}}}}for(let nt=0;nt<w.length;nt++){let ot=A[nt],N=w[nt];ot!==null&&N!==void 0&&N.update(ot,at,c||a)}et&&et(H,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),d=null}let lt=new Dh;lt.setAnimationLoop(it),this.setAnimationLoop=function(H){et=H},this.dispose=function(){}}},K0=new ge,Wh=new qt;Wh.set(-1,0,0,0,1,0,0,0,1);function Z0(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,fl(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,v,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&m(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ye&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ye&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),T=v.envMap,M=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(K0.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wh),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=T*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function j0(s,t,e,i){let n={},r={};function a(v,T){let M=T.program;i.uniformBlockBinding(v,M,n[v.id])}function o(v,T){let M=n[v.id];M===void 0&&(d(v),M=l(v),n[v.id]=M,v.addEventListener("dispose",p));let w=T.program;i.updateUBOMapping(v,w);let A=t.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let T=s.createBuffer(),M=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(v){let T=n[v.id],M=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let A=0,x=M.length;A<x;A++){let y=M[A];if(Array.isArray(y))for(let R=0,E=y.length;R<E;R++)h(y[R],A,R,w);else h(y,A,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,T,M,w){if(u(v,T,M,w)===!0){let A=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let R=0;R<x.length;R++){let E=x[R],P=_(E,!0);f(E,v.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,v.__data)}}function f(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function u(v,T,M,w){let A=v.value,x=T+"_"+M;if(Array.isArray(A)){w[x]===void 0&&(w[x]=[]);let y=w[x],R=!1;for(let E=0;E<A.length;E++)m(A[E],y,E)===!0&&(R=!0);return R}return m(A,w,x)}function m(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{let w=T[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function d(v){let T=v.uniforms,M=0,w=16;for(let x=0,y=T.length;x<y;x++){let R=Array.isArray(T[x])?T[x]:[T[x]];for(let E=0,P=R.length;E<P;E++){let F=R[E],L=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(T[x])||Array.isArray(F.value),I=M;for(let z=0,V=L.length;z<V;z++){let U=L[z],q=_(U,G),et=M%w,it=et%q.boundary,lt=et+it;M+=it,lt!==0&&w-lt<q.storage&&(M+=w-lt),z===0&&(I=M),M+=q.storage}let B=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new B((M-I)/Float32Array.BYTES_PER_ELEMENT),F.__offset=I}}let A=M%w;return A>0&&(M+=w-A),v.__size=M,v.__cache={},this}function _(v,T){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let T=v.target;T.removeEventListener("dispose",p),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function g(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:g}}var $0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function J0(){return zi===null&&(zi=new ai($0,16,16,li,ii),zi.name="DFG_LUT",zi.minFilter=be,zi.magFilter=be,zi.wrapS=bi,zi.wrapT=bi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Ha=class{constructor(t={}){let{canvas:e=rh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Ke}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let _=m,p=new Set([ra,sa,na]),g=new Set([Ke,xi,Qn,vn,ea,ia]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,A=null,x=[],y=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,F=null,L=null,G=null,I=null;this._outputColorSpace=Qe;let B=0,z=0,V=null,U=-1,q=null,et=new ce,it=new ce,lt=null,H=new Qt(0),at=0,nt=e.width,ot=e.height,N=1,j=null,pt=null,mt=new ce(0,0,nt,ot),Tt=new ce(0,0,nt,ot),Ct=!1,Pt=new Bi,Ot=new Nr,zt=!1,xe=!1,ne=new ge,ve=new X,he=new ce,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function wt(){return V===null?N:1}let k=i;function Xt(b,O){return e.getContext(b,O)}let Vt,Et,ht,Jt,Rt,Ut,C,S,W,J,$,ct,rt,Q,st,gt,It,D,tt,ut,ft,yt,Mt;try{let b={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",St,!1),k===null){let O="webgl2";if(k=Xt(O,b),k===null)throw Xt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(b){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Gt("WebGLRenderer: "+b.message),b}function Bt(){Vt=new cm(k),Vt.init(),ft=new X0(k,Vt),Et=new Jp(k,Vt,t,ft),ht=new H0(k,Vt),Et.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),L=k.createFramebuffer(),G=k.createFramebuffer(),I=k.createFramebuffer(),Jt=new dm(k),Rt=new C0,Ut=new W0(k,Vt,ht,Rt,Et,ft,Jt),C=new lm(E),S=new hd(k),yt=new jp(k,S),W=new hm(k,S,Jt,yt),J=new pm(k,W,S,yt,Jt),D=new fm(k,Et,Ut),st=new Qp(Rt),$=new R0(E,C,Vt,Et,yt,st),ct=new Z0(E,Rt),rt=new z0,Q=new U0(Vt),It=new Zp(E,C,ht,J,d,l),gt=new V0(E,J,Et),Mt=new j0(k,Jt,Et,ht),tt=new $p(k,Vt,Jt),ut=new um(k,Vt,Jt),Jt.programs=$.programs,E.capabilities=Et,E.extensions=Vt,E.properties=Rt,E.renderLists=rt,E.shadowMap=gt,E.state=ht,E.info=Jt}_!==Ke&&(R=new gm(_,e.width,e.height,o,n,r));let dt=new Il(E,k);this.xr=dt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=Vt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Vt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(b){b===void 0||b===N||(N=b,this.setSize(nt,ot,!1))},this.getSize=function(b){return b.set(nt,ot)},this.setSize=function(b,O,Z=!0){if(dt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=b,ot=O,e.width=Math.floor(b*N),e.height=Math.floor(O*N),Z===!0&&(e.style.width=b+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(nt*N,ot*N).floor()},this.setDrawingBufferSize=function(b,O,Z){nt=b,ot=O,N=Z,e.width=Math.floor(b*Z),e.height=Math.floor(O*Z),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(_===Ke){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(et)},this.getViewport=function(b){return b.copy(mt)},this.setViewport=function(b,O,Z,Y){b.isVector4?mt.set(b.x,b.y,b.z,b.w):mt.set(b,O,Z,Y),ht.viewport(et.copy(mt).multiplyScalar(wt()).round())},this.getScissor=function(b){return b.copy(Tt)},this.setScissor=function(b,O,Z,Y){b.isVector4?Tt.set(b.x,b.y,b.z,b.w):Tt.set(b,O,Z,Y),ht.scissor(it.copy(Tt).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(b){ht.setScissorTest(Ct=b)},this.setOpaqueSort=function(b){j=b},this.setTransparentSort=function(b){pt=b},this.getClearColor=function(b){return b.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,Z=!0){let Y=0;if(b){let K=!1;if(V!==null){let xt=V.texture.format;K=p.has(xt)}if(K){let xt=V.texture.type,Lt=g.has(xt),_t=It.getClearColor(),At=It.getClearAlpha(),Ft=_t.r,Ht=_t.g,te=_t.b;Lt?(v[0]=Ft,v[1]=Ht,v[2]=te,v[3]=At,k.clearBufferuiv(k.COLOR,0,v)):(T[0]=Ft,T[1]=Ht,T[2]=te,T[3]=At,k.clearBufferiv(k.COLOR,0,T))}else Y|=k.COLOR_BUFFER_BIT}O&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),R!==null&&R.dispose(),It.dispose(),rt.dispose(),Q.dispose(),Ut.dispose(),Rt.dispose(),C.dispose(),J.dispose(),W.dispose(),yt.dispose(),Mt.dispose(),$.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",jl),dt.removeEventListener("sessionend",$l),on.stop()};function Kt(b){b.preventDefault(),ul("WebGLRenderer: Context Lost."),P=!0}function kt(){ul("WebGLRenderer: Context Restored."),P=!1;let b=Jt.autoReset,O=gt.enabled,Z=gt.autoUpdate,Y=gt.needsUpdate,K=gt.type;Bt(),Jt.autoReset=b,gt.enabled=O,gt.autoUpdate=Z,gt.needsUpdate=Y,gt.type=K}function St(b){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Zt(b){let O=b.target;O.removeEventListener("dispose",Zt),Me(O)}function Me(b){hi(b),Rt.remove(b)}function hi(b){let O=Rt.get(b).programs;O!==void 0&&(O.forEach(function(Z){$.releaseProgram(Z)}),(b.isShaderMaterial||b.isNodeMaterial)&&$.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,Z,Y,K,xt){O===null&&(O=Ee);let Lt=K.isMesh&&K.matrixWorld.determinantAffine()<0,_t=mu(b,O,Z,Y,K);ht.setMaterial(Y,Lt);let At=Z.index,Ft=1;if(Y.wireframe===!0){if(At=W.getWireframeAttribute(Z),At===void 0)return;Ft=2}let Ht=Z.drawRange,te=Z.attributes.position,Nt=Ht.start*Ft,$t=(Ht.start+Ht.count)*Ft;xt!==null&&(Nt=Math.max(Nt,xt.start*Ft),$t=Math.min($t,(xt.start+xt.count)*Ft)),At!==null?(Nt=Math.max(Nt,0),$t=Math.min($t,At.count)):te!=null&&(Nt=Math.max(Nt,0),$t=Math.min($t,te.count));let _e=$t-Nt;if(_e<0||_e===1/0)return;yt.setup(K,Y,_t,Z,At);let de,ue=tt;if(At!==null&&(de=S.get(At),ue=ut,ue.setIndex(de)),K.isMesh)Y.wireframe===!0?(ht.setLineWidth(Y.wireframeLinewidth*wt()),ue.setMode(k.LINES)):ue.setMode(k.TRIANGLES);else if(K.isLine){let De=Y.linewidth;De===void 0&&(De=1),ht.setLineWidth(De*wt()),K.isLineSegments?ue.setMode(k.LINES):K.isLineLoop?ue.setMode(k.LINE_LOOP):ue.setMode(k.LINE_STRIP)}else K.isPoints?ue.setMode(k.POINTS):K.isSprite&&ue.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))ue.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let De=K._multiDrawStarts,Dt=K._multiDrawCounts,Xe=K._multiDrawCount,ae=At?S.get(At).bytesPerElement:1,ln=Rt.get(Y).currentProgram.getUniforms();for(let Ne=0;Ne<Xe;Ne++)ln.setValue(k,"_gl_DrawID",Ne),ue.render(De[Ne]/ae,Dt[Ne])}else if(K.isInstancedMesh)ue.renderInstances(Nt,_e,K.count);else if(Z.isInstancedBufferGeometry){let De=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Dt=Math.min(Z.instanceCount,De);ue.renderInstances(Nt,_e,Dt)}else ue.render(Nt,_e)};function Zl(b,O,Z,Y){F!==null&&b.isNodeMaterial&&F.setObject(Y,b),zt===!0&&st.setState(b,Z,!1),b.transparent===!0&&b.side===Fe&&b.forceSinglePass===!1?(b.side=Ye,b.needsUpdate=!0,rs(b,O,Y),b.side=Pe,b.needsUpdate=!0,rs(b,O,Y),b.side=Fe):rs(b,O,Y)}this.compile=function(b,O,Z=null){Z===null&&(Z=b),F!==null&&F.renderStart(b,O,Z),A=Q.get(Z),A.init(O),y.push(A),Z.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),b!==Z&&b.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),A.setupLights(),F!==null&&F.updateLights(A.state.lightsArray),xe=this.localClippingEnabled,zt=st.init(this.clippingPlanes,xe),zt===!0&&st.setGlobalState(this.clippingPlanes,O),F!==null&&gt.render(A.state.shadowsArray,Z,O);let Y=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let xt=K.material;if(xt)if(Array.isArray(xt))for(let Lt=0;Lt<xt.length;Lt++){let _t=xt[Lt];Zl(_t,Z,O,K),Y.add(_t)}else Zl(xt,Z,O,K),Y.add(xt)}),A=y.pop(),F!==null&&F.renderEnd(),Y},this.compileAsync=function(b,O,Z=null){let Y=this.compile(b,O,Z);return new Promise(K=>{function xt(){if(Y.forEach(function(Lt){let At=Rt.get(Lt).currentProgram;(At===void 0||At.isReady())&&Y.delete(Lt)}),Y.size===0){K(b);return}setTimeout(xt,10)}Vt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let lo=null;function fu(b){lo&&lo(b)}function jl(){on.stop()}function $l(){on.start()}let on=new Dh;on.setAnimationLoop(fu),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(b){lo=b,dt.setAnimationLoop(b),b===null?on.stop():on.start()},dt.addEventListener("sessionstart",jl),dt.addEventListener("sessionend",$l),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(b,O);let Z=dt.enabled===!0&&dt.isPresenting===!0,Y=R!==null&&(V===null||Z)&&R.begin(E,V);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(O),O=dt.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,O,V),A=Q.get(b,y.length),A.init(O),A.state.textureUnits=Ut.getTextureUnits(),y.push(A),ne.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ot.setFromArrayCamera(O):Pt.setFromProjectionMatrix(ne,si,O.reversedDepth),xe=this.localClippingEnabled,zt=st.init(this.clippingPlanes,xe),w=rt.get(b,x.length),w.init(),x.push(w),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Lt=E.xr.getDepthSensingMesh();Lt!==null&&co(Lt,O,-1/0,E.sortObjects)}co(b,O,0,E.sortObjects),w.finish(),F!==null&&F.updateLights(A.state.lightsArray),E.sortObjects===!0&&w.sort(j,pt),We=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,We&&It.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),zt===!0&&st.beginShadows();let K=A.state.shadowsArray;if(gt.render(K,b,O),zt===!0&&st.endShadows(),(Y&&R.hasRenderPass())===!1){let Lt=w.opaque,_t=w.transmissive;if(A.setupLights(),O.isArrayCamera){let At=O.cameras;if(_t.length>0)for(let Ft=0,Ht=At.length;Ft<Ht;Ft++){let te=At[Ft];Ql(Lt,_t,b,te)}We&&It.render(b);for(let Ft=0,Ht=At.length;Ft<Ht;Ft++){let te=At[Ft];Jl(w,b,te,te.viewport)}}else _t.length>0&&Ql(Lt,_t,b,O),We&&It.render(b),Jl(w,b,O)}V!==null&&z===0&&(Ut.updateMultisampleRenderTarget(V),Ut.updateRenderTargetMipmap(V)),Y&&R.end(E),b.isScene===!0&&b.onAfterRender(E,b,O),yt.resetDefaultState(),U=-1,q=null,y.pop(),y.length>0?(A=y[y.length-1],Ut.setTextureUnits(A.state.textureUnits),zt===!0&&st.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function co(b,O,Z,Y){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let Lt=O.isArrayCamera?Ot:Pt;if(!b.frustumCulled||b.intersectsFrustum(Lt)){Y&&he.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ne);let _t=J.update(b),At=b.material;At.visible&&w.push(b,_t,At,Z,he.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){let Lt=O.isArrayCamera?Ot:Pt;if(!b.frustumCulled||b.intersectsFrustum(Lt)){let _t=J.update(b),At=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),he.copy(b.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),he.copy(_t.boundingSphere.center)),he.applyMatrix4(b.matrixWorld).applyMatrix4(ne)),Array.isArray(At)){let Ft=_t.groups;for(let Ht=0,te=Ft.length;Ht<te;Ht++){let Nt=Ft[Ht],$t=At[Nt.materialIndex];$t&&$t.visible&&w.push(b,_t,$t,Z,he.z,Nt,O)}}else At.visible&&w.push(b,_t,At,Z,he.z,null,O)}}}let xt=b.children;for(let Lt=0,_t=xt.length;Lt<_t;Lt++)co(xt[Lt],O,Z,Y)}function Jl(b,O,Z,Y){let{opaque:K,transmissive:xt,transparent:Lt}=b;A.setupLightsView(Z),zt===!0&&st.setGlobalState(E.clippingPlanes,Z),Y&&ht.viewport(et.copy(Y)),K.length>0&&Ys(K,O,Z),xt.length>0&&Ys(xt,O,Z),Lt.length>0&&Ys(Lt,O,Z),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Ql(b,O,Z,Y){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Y.id]===void 0){let Nt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Y.id]=new ze(1,1,{generateMipmaps:!0,type:Nt?ii:Ke,minFilter:Wi,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let xt=A.state.transmissionRenderTarget[Y.id],Lt=Y.viewport||et;xt.setSize(Lt.z*E.transmissionResolutionScale,Lt.w*E.transmissionResolutionScale);let _t=E.getRenderTarget(),At=E.getActiveCubeFace(),Ft=E.getActiveMipmapLevel();E.setRenderTarget(xt),E.getClearColor(H),at=E.getClearAlpha(),at<1&&E.setClearColor(16777215,.5),E.clear(),We&&It.render(Z);let Ht=E.toneMapping;E.toneMapping=Ci;let te=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),A.setupLightsView(Y),zt===!0&&st.setGlobalState(E.clippingPlanes,Y),Ys(b,Z,Y),Ut.updateMultisampleRenderTarget(xt),Ut.updateRenderTargetMipmap(xt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let $t=0,_e=O.length;$t<_e;$t++){let de=O[$t],{object:ue,geometry:De,material:Dt,group:Xe}=de;if(Dt.side===Fe&&ue.layers.test(Y.layers)){let ae=Dt.side;Dt.side=Ye,Dt.needsUpdate=!0,tc(ue,Z,Y,De,Dt,Xe),Dt.side=ae,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Ut.updateMultisampleRenderTarget(xt),Ut.updateRenderTargetMipmap(xt))}E.setRenderTarget(_t,At,Ft),E.setClearColor(H,at),te!==void 0&&(Y.viewport=te),E.toneMapping=Ht}function Ys(b,O,Z){let Y=O.isScene===!0?O.overrideMaterial:null;for(let K=0,xt=b.length;K<xt;K++){let Lt=b[K],{object:_t,geometry:At,group:Ft}=Lt,Ht=Lt.material;Ht.allowOverride===!0&&Y!==null&&(Ht=Y),_t.layers.test(Z.layers)&&tc(_t,O,Z,At,Ht,Ft)}}function tc(b,O,Z,Y,K,xt){F!==null&&K.isNodeMaterial&&F.setObject(b,K),b.onBeforeRender(E,O,Z,Y,K,xt),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(E,O,Z,Y,b,xt),K.transparent===!0&&K.side===Fe&&K.forceSinglePass===!1?(K.side=Ye,K.needsUpdate=!0,E.renderBufferDirect(Z,O,Y,K,b,xt),K.side=Pe,K.needsUpdate=!0,E.renderBufferDirect(Z,O,Y,K,b,xt),K.side=Fe):E.renderBufferDirect(Z,O,Y,K,b,xt),b.onAfterRender(E,O,Z,Y,K,xt)}function ec(b){let O=0;for(let Z of b)Z.texture!==null&&O++;return O}function rs(b,O,Z){O.isScene!==!0&&(O=Ee);let Y=Rt.get(b),K=A.state.lights,xt=A.state.shadowsArray,Lt=K.state.version,_t=$.getParameters(b,K.state,xt,O,Z,A.state.lightProbeGridArray),At=$.getProgramCacheKey(_t),Ft=Y.programs;Y.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,Y.fog=O.fog;let Ht=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Y.envMap=C.get(b.envMap||Y.environment,Ht),Y.envMapRotation=Y.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Ft===void 0&&(b.addEventListener("dispose",Zt),Ft=new Map,Y.programs=Ft,Y.programVariants=new Map);let te=Ft.get(At);if(te!==void 0){if(Y.currentProgram===te&&Y.lightsStateVersion===Lt)return nc(b,_t),te}else _t.uniforms=$.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,Z,_t),b.onBeforeCompile(_t,E),te=$.acquireProgram(_t,At),Ft.set(At,te),Y.uniforms=_t.uniforms;let Nt=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Nt.clippingPlanes=st.uniform),nc(b,_t),Y.needsLights=xu(b),Y.lightsStateVersion=Lt,Y.needsLights&&(Nt.ambientLightColor.value=K.state.ambient,Nt.sunLights.value=K.state.sun,Nt.sunLightShadows.value=K.state.sunShadow,Nt.directionalLights.value=K.state.directional,Nt.directionalLightShadows.value=K.state.directionalShadow,Nt.spotLights.value=K.state.spot,Nt.spotLightShadows.value=K.state.spotShadow,Nt.rectAreaLights.value=K.state.rectArea,Nt.ltc_1.value=K.state.rectAreaLTC1,Nt.ltc_2.value=K.state.rectAreaLTC2,Nt.pointLights.value=K.state.point,Nt.pointLightShadows.value=K.state.pointShadow,Nt.hemisphereLights.value=K.state.hemi,Nt.sunShadowMatrix.value=K.state.sunShadowMatrix,Nt.sunShadowCascade.value=K.state.sunShadowCascade,Nt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Nt.spotLightMatrix.value=K.state.spotLightMatrix,Nt.spotLightMap.value=K.state.spotLightMap,Nt.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=ec(A.state.lightProbeGridArray),Y.currentProgram=te,Y.uniformsList=null,te}function pu(b,O,Z,Y,K){let xt=Rt.get(b),Lt=xt.currentProgram.id+","+Y+","+K,_t=xt.programVariants.get(Lt);return _t===void 0?(_t=rs(b,O,Z),xt.programVariants.set(Lt,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=Y,xt.toneMapping=K),_t}function ic(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=ts.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function nc(b,O){let Z=Rt.get(b);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function mu(b,O,Z,Y,K){O.isScene!==!0&&(O=Ee),Ut.resetTextureUnits();let xt=O.fog,Lt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?O.environment:null,_t=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ee.workingColorSpace,At=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ft=C.get(Y.envMap||Lt,At),Ht=Y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,te=!!Z.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Nt=!!Z.morphAttributes.position,$t=!!Z.morphAttributes.normal,_e=!!Z.morphAttributes.color,de=Ci;Y.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(de=E.toneMapping);let ue=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,De=ue!==void 0?ue.length:0,Dt=Rt.get(Y),Xe=A.state.lights;if(zt===!0&&(xe===!0||b!==q)){let fe=b===q&&Y.id===U;st.setState(Y,b,fe)}let ae=!1,ln=!1;Y.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Xe.state.version||K.isBatchedMesh&&Dt.batching===!1||!K.isBatchedMesh&&Dt.batching===!0||K.isBatchedMesh&&Dt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Dt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Dt.instancing===!1||!K.isInstancedMesh&&Dt.instancing===!0||K.isSkinnedMesh&&Dt.skinning===!1||!K.isSkinnedMesh&&Dt.skinning===!0||K.isInstancedMesh&&Dt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Dt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Dt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Dt.instancingMorph===!1&&K.morphTexture!==null||Dt.envMap!==Ft||Y.fog===!0&&Dt.fog!==xt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==st.numPlanes||Dt.numIntersection!==st.numIntersection)||Dt.vertexAlphas!==Ht||Dt.vertexTangents!==te||Dt.morphTargets!==Nt||Dt.morphNormals!==$t||Dt.morphColors!==_e||Dt.morphTargetsCount!==De||Dt.numLightProbeGrids!==ec(A.state.lightProbeGridArray)?ae=!0:(Dt.outputColorSpace!==_t||Dt.toneMapping!==de)&&(ln=!0):(ae=!0,Dt.__version=Y.version);let Ne=Dt.currentProgram;(ae===!0||ln===!0)&&(Ne=ln===!0?pu(Y,O,K,_t,de):rs(Y,O,K),F&&Y.isNodeMaterial&&F.onUpdateProgram(Y,Ne,Dt));let Ks=!1,Ki=!1,cn=!1,se=Ne.getUniforms(),Re=Dt.uniforms;if(ht.useProgram(Ne.program)&&(Ks=!0,Ki=!0,cn=!0),Y.id!==U&&(U=Y.id,Ki=!0),Ks||q!==b){ht.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),se.setValue(k,"projectionMatrix",b.projectionMatrix),se.setValue(k,"viewMatrix",b.matrixWorldInverse);let we=se.map.cameraPosition;we!==void 0&&we.setValue(k,ve.setFromMatrixPosition(b.matrixWorld)),Et.logarithmicDepthBuffer&&se.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&se.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),q!==b&&(q=b,Ki=!0,cn=!0)}if(Dt.needsLights&&(Xe.state.sunShadowMap.length>0&&se.setValue(k,"sunShadowMap",Xe.state.sunShadowMap,Ut),Xe.state.directionalShadowMap.length>0&&se.setValue(k,"directionalShadowMap",Xe.state.directionalShadowMap,Ut),Xe.state.spotShadowMap.length>0&&se.setValue(k,"spotShadowMap",Xe.state.spotShadowMap,Ut),Xe.state.pointShadowMap.length>0&&se.setValue(k,"pointShadowMap",Xe.state.pointShadowMap,Ut)),K.isSkinnedMesh){se.setOptional(k,K,"bindMatrix"),se.setOptional(k,K,"bindMatrixInverse");let fe=K.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),se.setValue(k,"boneTexture",fe.boneTexture,Ut))}K.isBatchedMesh&&(se.setOptional(k,K,"batchingTexture"),se.setValue(k,"batchingTexture",K._matricesTexture,Ut),se.setOptional(k,K,"batchingIdTexture"),se.setValue(k,"batchingIdTexture",K._indirectTexture,Ut),se.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&se.setValue(k,"batchingColorTexture",K._colorsTexture,Ut));let ui=Z.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&D.update(K,Z,Ne),(Ki||Dt.receiveShadow!==K.receiveShadow)&&(Dt.receiveShadow=K.receiveShadow,se.setValue(k,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&O.environment!==null&&(Re.envMapIntensity.value=O.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=J0()),Ki){if(se.setValue(k,"toneMappingExposure",E.toneMappingExposure),Dt.needsLights&&gu(Re,cn),xt&&Y.fog===!0&&ct.refreshFogUniforms(Re,xt),ct.refreshMaterialUniforms(Re,Y,N,ot,A.state.transmissionRenderTarget[b.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let fe=M,we=0;for(let vi of A.state.lightProbeGridArray)vi.texture!==null&&(fe.textures[we]=vi.texture,fe.min[we]=vi.boundingBox.min,fe.max[we]=vi.boundingBox.max,fe.resolution[we]=vi.resolution,fe.intensity[we]=vi.intensity,we++);for(let vi in fe)fe[vi].length=we;Re.probesSH.value=fe.textures,Re.probesMin.value=fe.min,Re.probesMax.value=fe.max,Re.probesResolution.value=fe.resolution,Re.probesIntensity.value=fe.intensity}ts.upload(k,ic(Dt),Re,Ut)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ts.upload(k,ic(Dt),Re,Ut),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&se.setValue(k,"center",K.center),se.setValue(k,"modelViewMatrix",K.modelViewMatrix),se.setValue(k,"normalMatrix",K.normalMatrix),se.setValue(k,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){let fe=Y.uniformsGroups;for(let we=0,vi=fe.length;we<vi;we++){let rc=fe[we];Mt.update(rc,Ne),Mt.bind(rc,Ne)}}return Ne}function gu(b,O){b.ambientLightColor.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function xu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(b,O,Z){let Y=Rt.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Rt.get(b.texture).__webglTexture=O,Rt.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Z,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let Z=Rt.get(b);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,Z=0){V=b,B=O,z=Z;let Y=null,K=!1,xt=!1;if(b){let _t=Rt.get(b);if(_t.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(k.FRAMEBUFFER,_t.__webglFramebuffer),et.copy(b.viewport),it.copy(b.scissor),lt=b.scissorTest,ht.viewport(et),ht.scissor(it),ht.setScissorTest(lt),U=-1;return}else if(_t.__webglFramebuffer===void 0)Ut.setupRenderTarget(b);else if(_t.__hasExternalTextures)Ut.rebindTextures(b,Rt.get(b.texture).__webglTexture,Rt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ht=b.depthTexture;if(_t.__boundDepthTexture!==Ht){if(Ht!==null&&Rt.has(Ht)&&(b.width!==Ht.image.width||b.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(b)}}let At=b.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(xt=!0);let Ft=Rt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?Y=Ft[O][Z]:Y=Ft[O],K=!0):b.samples>0&&Ut.useMultisampledRTT(b)===!1?Y=Rt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ft)?Y=Ft[Z]:Y=Ft,et.copy(b.viewport),it.copy(b.scissor),lt=b.scissorTest}else et.copy(mt).multiplyScalar(N).round(),it.copy(Tt).multiplyScalar(N).round(),lt=Ct;if(Z!==0&&(Y=L),ht.bindFramebuffer(k.FRAMEBUFFER,Y)&&ht.drawBuffers(b,Y),ht.viewport(et),ht.scissor(it),ht.setScissorTest(lt),K){let _t=Rt.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,_t.__webglTexture,Z)}else if(xt){let _t=O;for(let At=0;At<b.textures.length;At++){let Ft=Rt.get(b.textures[At]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+At,Ft.__webglTexture,Z,_t)}}else if(b!==null&&Z!==0){let _t=Rt.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_t.__webglTexture,Z)}U=-1};function sc(b){let O=Rt.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=Et.textureFormatReadable(b.format),O.__typeReadable=Et.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,Z,Y,K,xt,Lt,_t=0){if(!(b&&b.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Rt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At){let Ft=ht.getBoundFramebuffer(k.READ_FRAMEBUFFER);ht.bindFramebuffer(k.READ_FRAMEBUFFER,At);try{let Ht=b.textures[_t],te=Ht.format,Nt=Ht.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_t);let $t=sc(Ht);if($t.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-Y&&Z>=0&&Z<=b.height-K&&k.readPixels(O,Z,Y,K,ft.convert(te),ft.convert(Nt),xt)}finally{ht.bindFramebuffer(k.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(b,O,Z,Y,K,xt,Lt,_t=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Rt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At)if(O>=0&&O<=b.width-Y&&Z>=0&&Z<=b.height-K){let Ft=ht.getBoundFramebuffer(k.READ_FRAMEBUFFER);ht.bindFramebuffer(k.READ_FRAMEBUFFER,At);let Ht=b.textures[_t],te=Ht.format,Nt=Ht.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_t);let $t=sc(Ht);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,_e),k.bufferData(k.PIXEL_PACK_BUFFER,xt.byteLength,k.STREAM_READ),k.readPixels(O,Z,Y,K,ft.convert(te),ft.convert(Nt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(k.READ_FRAMEBUFFER,Ft);let de=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await oh(k,de,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,_e),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,xt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(_e),k.deleteSync(de),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,Z=0){let Y=Math.pow(2,-Z),K=Math.floor(b.image.width*Y),xt=Math.floor(b.image.height*Y),Lt=O!==null?O.x:0,_t=O!==null?O.y:0;Ut.setTexture2D(b,0),ht.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Lt,_t,K,xt),ht.unbindTexture()},this.copyTextureToTexture=function(b,O,Z=null,Y=null,K=0,xt=0){let Lt,_t,At,Ft,Ht,te,Nt,$t,_e,de=b.isCompressedTexture?b.mipmaps[xt]:b.image;if(Z!==null)Lt=Z.max.x-Z.min.x,_t=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,Ft=Z.min.x,Ht=Z.min.y,te=Z.isBox3?Z.min.z:0;else{let se=Math.pow(2,-K);Lt=Math.floor(b.width*se),_t=Math.floor(b.height*se),b.isDataArrayTexture?At=de.depth:b.isData3DTexture?At=Math.floor(de.depth*se):At=1,Ft=0,Ht=0,te=0}Y!==null?(Nt=Y.x,$t=Y.y,_e=Y.z):(Nt=0,$t=0,_e=0);let ue=ft.convert(O.format),De=ft.convert(O.type),Dt;O.isData3DTexture?(Ut.setTexture3D(O,0),Dt=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ut.setTexture2DArray(O,0),Dt=k.TEXTURE_2D_ARRAY):(Ut.setTexture2D(O,0),Dt=k.TEXTURE_2D),ht.activeTexture(k.TEXTURE0),ht.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),ht.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ht.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let Xe=ht.getParameter(k.UNPACK_ROW_LENGTH),ae=ht.getParameter(k.UNPACK_IMAGE_HEIGHT),ln=ht.getParameter(k.UNPACK_SKIP_PIXELS),Ne=ht.getParameter(k.UNPACK_SKIP_ROWS),Ks=ht.getParameter(k.UNPACK_SKIP_IMAGES);ht.pixelStorei(k.UNPACK_ROW_LENGTH,de.width),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,de.height),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,Ft),ht.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,te);let Ki=b.isDataArrayTexture||b.isData3DTexture,cn=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let se=Rt.get(b),Re=Rt.get(O),ui=Rt.get(se.__renderTarget),fe=Rt.get(Re.__renderTarget);ht.bindFramebuffer(k.READ_FRAMEBUFFER,ui.__webglFramebuffer),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let we=0;we<At;we++)Ki&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(b).__webglTexture,K,te+we),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(O).__webglTexture,xt,_e+we)),k.blitFramebuffer(Ft,Ht,Ft+Lt,Ht+_t,Nt,$t,Nt+Lt,$t+_t,k.DEPTH_BUFFER_BIT,k.NEAREST);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||b.isRenderTargetTexture||Rt.has(b)){let se=Rt.get(b),Re=Rt.get(O);ht.bindFramebuffer(k.READ_FRAMEBUFFER,G),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,I);for(let ui=0;ui<At;ui++)Ki?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,se.__webglTexture,K,te+ui):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,se.__webglTexture,K),cn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Re.__webglTexture,xt,_e+ui):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Re.__webglTexture,xt),K!==0?k.blitFramebuffer(Ft,Ht,Ft+Lt,Ht+_t,Nt,$t,Nt+Lt,$t+_t,k.COLOR_BUFFER_BIT,k.NEAREST):cn?k.copyTexSubImage3D(Dt,xt,Nt,$t,_e+ui,Ft,Ht,Lt,_t):k.copyTexSubImage2D(Dt,xt,Nt,$t,Ft,Ht,Lt,_t);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else cn?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(Dt,xt,Nt,$t,_e,Lt,_t,At,ue,De,de.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Dt,xt,Nt,$t,_e,de.width,de.height,At,ue,de.data):k.texSubImage3D(Dt,xt,Nt,$t,_e,Lt,_t,At,ue,De,de):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,xt,Nt,$t,Lt,_t,ue,De,de.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,xt,Nt,$t,de.width,de.height,ue,de.data):k.texSubImage2D(k.TEXTURE_2D,xt,Nt,$t,Lt,_t,ue,De,de);ht.pixelStorei(k.UNPACK_ROW_LENGTH,Xe),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ae),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,ln),ht.pixelStorei(k.UNPACK_SKIP_ROWS,Ne),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,Ks),xt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Dt),ht.unbindTexture()},this.initRenderTarget=function(b){Rt.get(b).__webglFramebuffer===void 0&&Ut.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ut.setTextureCube(b,0):b.isData3DTexture?Ut.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ut.setTexture2DArray(b,0):Ut.setTexture2D(b,0),ht.unbindTexture()},this.resetState=function(){B=0,z=0,V=null,ht.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Q0=new Set(`aorta-wstepujaca luk-aorty aorta-piersiowa aorta-brzuszna pien-ramienno-glowowy t-szyjna-wspolna t-szyjna-wspolna-prawa t-szyjna-zewnetrzna t-szyjna-wewnetrzna t-twarzowa t-skroniowa-powierzchowna t-kregowa
 t-podobojczykowa t-podobojczykowa-prawa t-pachowa t-ramienna t-gleboka-ramienia t-promieniowa t-lokciowa luk-dloniowy-powierzchowny tt-dloniowe-wspolne-palcow
 pien-trzewny t-sledzionowa t-watrobowa-wspolna t-krezkowa-gorna t-krezkowa-dolna t-nerkowa t-biodrowa-wspolna t-biodrowa-zewnetrzna t-biodrowa-wewnetrzna
 t-udowa t-gleboka-uda t-podkolanowa t-piszczelowa-przednia t-piszczelowa-tylna t-strzalkowa t-grzbietowa-stopy`.split(/\s+/)),tg="aorta-brzuszna t-udowa t-ramienna t-szyjna-wspolna t-szyjna-wspolna-prawa t-podobojczykowa t-podobojczykowa-prawa aorta-piersiowa luk-aorty t-promieniowa t-lokciowa t-pachowa t-podkolanowa t-piszczelowa-tylna t-piszczelowa-przednia t-biodrowa-wspolna t-biodrowa-zewnetrzna t-nerkowa t-krezkowa-gorna pien-ramienno-glowowy t-szyjna-zewnetrzna t-gleboka-uda t-biodrowa-wewnetrzna t-strzalkowa pien-trzewny t-krezkowa-dolna t-grzbietowa-stopy t-gleboka-ramienia".split(/\s+/),eg=/^(pien-plucny|tt?-plucn|z-plucn|zz-plucn)/,ig=[[0,0],[0,0],[1.3,2.4],[2.2,5],[4.2,11]],qa=(s,t,e)=>Math.min(e,Math.max(t,s));function Xh(s,t){let e=t||{},i=s.e.map((l,c)=>{let h=l.os.length/3,f=new Float32Array(l.os.length),u=new Float32Array(h),m=new Float32Array(h),d=l.r.length;for(let p=0;p<f.length;p++)f[p]=l.os[p]/20;for(let p=0;p<h;p++)u[p]=Math.max(.2,(d===h?l.r[p]:l.r[Math.min(d-1,Math.round(p*(d-1)/Math.max(1,h-1)))])/50);for(let p=1;p<h;p++)m[p]=m[p-1]+Math.hypot(f[3*p]-f[3*p-3],f[3*p+1]-f[3*p-2],f[3*p+2]-f[3*p-1]);let _=0;for(let p of u)_+=p;return{nr:c,id:l.i,str:l.s||"S",cz:l.cz||0,rod:l.od?l.od[0]:-1,ul:l.od?l.od[1]:0,n:h,P:f,r:u,s:m,dl:m[h-1]||.01,rs:_/h,dz:[],p:l.p||0,widok:l.widok||null,plec:l.plec||null,wk:!!l.w_kosci,okol:(e[l.i]||{}).r||null,kol:l.kol?1:0,ciag:!1,kon:m[h-1]||.01,m0:0,m1:0,gl:0}});for(let l of i)l.rod>=0&&(i[l.rod]&&l.rod!==l.nr?i[l.rod].dz.push(l.nr):l.rod=-1);let n=[],r=new Uint8Array(i.length),a=(l,c)=>{if(r[l])return;r[l]=1;let h=i[l];h.gl=c,n.push(l),h.dz.sort((f,u)=>i[f].ul-i[u].ul);for(let f of h.dz)a(f,c+1)};for(let l of i)l.rod<0&&a(l.nr,0);for(let l of i)r[l.nr]||(l.rod=-1,a(l.nr,0));for(let l of n){let c=i[l],h=c.rod>=0?i[c.rod]:null;(eg.test(c.id)||h&&h.kol)&&(c.kol=1);let f=e[c.id]&&e[c.id].u;h&&c.ul>.965&&(f==="dalej"||c.r[0]>h.r[h.n-1]*.8)&&(h.ciag=!0,h.kon=Math.max(c.ul*h.dl,.5)),c.p||(c.p=Q0.has(c.id)?1:0);let u=1.3*Math.pow(2.05/c.rs,1.25)*qa(Math.pow(80/c.dl,.22),.8,1.3);c.p?u=c.p===1?0:qa(u,...ig[Math.min(4,c.p)]):(u=qa(u,1.35,11),c.p=u<2.2?2:u<4.4?3:4),c.p===1&&h&&h.m0>0&&(u=h.m0,c.p=Math.max(2,h.p)),h&&u>0&&(u*=1+.12*c.ul,u=Math.max(u,h.m0>0?h.m0*Math.pow(h.m1/h.m0,.35+.55*c.ul):0)),c.d0=h?h.d0+c.ul*h.dl:0,c.m0=u,c.m1=u*1.42,c.l0=u>0?Math.log(u):-99,c.lk=1/Math.log(1.42);let m=[1e9,1e9,1e9],d=[-1e9,-1e9,-1e9];for(let _=0;_<c.P.length;_++){let p=_%3;c.P[_]<m[p]&&(m[p]=c.P[_]),c.P[_]>d[p]&&(d[p]=c.P[_])}c.b=[(m[0]+d[0])/2,(m[1]+d[1])/2,(m[2]+d[2])/2,Math.hypot(d[0]-m[0],d[1]-m[1],d[2]-m[2])/2+c.r[0]]}let o=new Map;for(let l of i)o.has(l.id)||o.set(l.id,[]),o.get(l.id).push(l.nr);return{E:i,D:e,poId:o,kolej:n,glowne:new Map(tg.map((l,c)=>[l,46-c]))}}var qi={"kolo-tetnicze-mozgu":{nry:["t-laczaca-przednia","t-laczaca-tylna","t-przednia-mozgu","t-tylna-mozgu"],gal:["t-podstawna","t-szyjna-wewnetrzna","t-srodkowa-mozgu"],widok:[0,-66],cel:[0,-100,1493],mm:[104,92]}};function ns(s,t,e,i){let n=(qi[t]?qi[t].nry:[t]).flatMap(a=>(s.poId.get(a)||[]).filter(o=>!qi[t]||!s.E[o].cz)).filter(a=>!s.E[a].plec||!i||s.E[a].plec===i),r=a=>n.filter(o=>s.E[o].str===a);if(!n.length)return{str:e||"S",nry:[]};if(qi[t]||r("S").length)return{str:"S",nry:n};for(let a of[e,"S","L","P"])if(a){let o=r(a);if(o.length)return{str:a,nry:o}}return{str:"S",nry:n}}function qh(s,t){let e=[],i=t,n=s.E[t].dl;for(;i>=0&&e.length<40;){e.unshift({nr:i,od:0,do:n});let a=s.E[i];n=a.rod>=0?a.ul*s.E[a.rod].dl:0,i=a.rod}let r=0;for(let a of e)a.od=r,r+=a.do;return e.razem=r,e}function ci(s,t,e){let i=0,n=s.n-1;for(t=qa(t,0,s.dl);n-i>1;){let l=i+n>>1;s.s[l]<=t?i=l:n=l}let r=(t-s.s[i])/Math.max(1e-6,s.s[n]-s.s[i]),a=3*i,o=3*n;return e[0]=s.P[a]+(s.P[o]-s.P[a])*r,e[1]=s.P[a+1]+(s.P[o+1]-s.P[a+1])*r,e[2]=s.P[a+2]+(s.P[o+2]-s.P[a+2])*r,e[3]=s.r[i]+(s.r[n]-s.r[i])*r,e}var Ya={noc:{tloA:"#33241f",tloB:"#0d090a",podloga:"#e8b48c",podlogaMoc:.16,cien:.75,zywy:"#e0232c",gleb:"#7d0a14",obrys:"#1d0204",polysk:1,tlum:"#6b3a37",tlumMoc:.8,tlumA:.4,duch:"#8f1720",duchJ:"#ff9f8a",duchT:"#d9464a",duchMoc:.74,zloto:"#ffcf6b",poswiata:"#ff5a3c",poswiataMoc:.75,skora:"#f0b394",skoraMoc:.62,wlos:"rgba(255,226,206,.62)",wlosT:"rgba(12,7,7,.55)",kropka:"#ffe9d8"},dzien:{tloA:"#fffaf0",tloB:"#ecdcc0",podloga:"#7b5a3f",podlogaMoc:.2,cien:.32,zywy:"#cf1f2a",gleb:"#86101b",obrys:"#4a0a10",polysk:.8,tlum:"#d9a99c",tlumMoc:.78,tlumA:.5,duch:"#a01f2a",duchJ:"#ffcdbb",duchT:"#c93841",duchMoc:.74,zloto:"#f0a019",poswiata:"#ff8a4a",poswiataMoc:.6,skora:"#c98a6a",skoraMoc:.55,wlos:"rgba(91,68,53,.75)",wlosT:"rgba(255,250,240,.8)",kropka:"#5b2a25"}},Ll={noc:{zywy2:"#5a63c8",gleb2:"#1f2160",duch2:"#a9b0ff",tlum2:"#3b3b5e"},dzien:{zywy2:"#4a53b4",gleb2:"#232766",duch2:"#7f87dc",tlum2:"#b3b2cc"}},Yh={t:{noc:Ll.noc,dzien:Ll.dzien},z:{noc:{zywy:"#3f74d8",gleb:"#122a66",obrys:"#050b1e",tlum:"#34425f",duch:"#24468f",duchJ:"#a9c8ff",duchT:"#4f7fd8",poswiata:"#4f8dff",zywy2:"#e0232c",gleb2:"#7d0a14",duch2:"#ff9f8a",tlum2:"#6b3a37"},dzien:{zywy:"#2f61bd",gleb:"#16305f",obrys:"#0c1a3a",tlum:"#a9b6cf",duch:"#27478c",duchJ:"#bcd2f7",duchT:"#4470bd",poswiata:"#5b93f0",zywy2:"#cf1f2a",gleb2:"#86101b",duch2:"#ffcdbb",tlum2:"#d9a99c"}},o:{noc:{zywy:"#e8c9a8",gleb:"#8a5a3c",obrys:"#20120a",tlum:"#5f4c3d",duch:"#8a6a4e",duchJ:"#ffe7c8",duchT:"#d8b48c",poswiata:"#ffd9a0",zywy2:"#8fc7c4",gleb2:"#2f5f60",duch2:"#c8f0ec",tlum2:"#47605f"},dzien:{zywy:"#c79a72",gleb:"#7a4d30",obrys:"#3f2616",tlum:"#dcc8b0",duch:"#7a5a40",duchJ:"#f3dcc0",duchT:"#a87c56",poswiata:"#e8b070",zywy2:"#4f9a98",gleb2:"#24595a",duch2:"#9ad4d0",tlum2:"#b9d0ce"}}},Dl=(s,t)=>({...Ya[s],...Ll[s],...(Yh[t]||Yh.t)[s]}),Kh=`
.a3d{position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;cursor:grab;outline:0}
.a3d.ciag,.a3d.ciag *{cursor:grabbing!important}.a3d.nad{cursor:pointer}
.a3d>canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block}.a3d>.a3d-linie{pointer-events:none}
.a3d-nap{position:absolute;inset:0;overflow:hidden;pointer-events:none;contain:strict}
.a3d-n{position:absolute;left:0;top:0;opacity:0;will-change:transform,opacity;font-size:13px;line-height:1.16;font-weight:600;letter-spacing:.002em;padding:3px 5px;max-width:150px;width:max-content;box-sizing:border-box;text-wrap:balance;cursor:pointer;border-radius:7px;visibility:hidden;transition:color .4s,background-color .4s}
.a3d-n.w{opacity:1;pointer-events:auto;visibility:visible}.a3d-n.znika{visibility:visible}.a3d-n.pr{text-align:right}
.a3d.noc .a3d-n{color:#fbeadd;text-shadow:0 0 2px #120a0a,0 0 4px #120a0a,0 0 7px #120a0a,0 1px 10px #120a0a}.a3d.dzien .a3d-n{color:#6f1720;text-shadow:0 0 2px #fffaf0,0 0 4px #fffaf0,0 0 7px #fffaf0,0 0 9px #fffaf0}
.a3d.noc .a3d-n.tlo:not(.akt){background:#1c1210c4;text-shadow:none;box-shadow:0 0 0 1px #ffe2bd14}.a3d.dzien .a3d-n.tlo:not(.akt){background:#fffaf0d9;text-shadow:none;box-shadow:0 0 0 1px #7a563a1f}
.a3d-n.m2{font-weight:500}.a3d-n.tl{opacity:.0}.a3d.noc .a3d-n.rodz{color:#ffd9a0}.a3d.dzien .a3d-n.rodz{color:#8a5a12}
.a3d.noc .a3d-n.akt{background:#b3202b;color:#fff6ee;text-shadow:none;box-shadow:0 2px 14px #0008;padding:4px 9px;font-size:14px}.a3d.dzien .a3d-n.akt{background:#a81f2b;color:#fffaf0;text-shadow:none;box-shadow:0 2px 10px #4a221233;padding:4px 9px;font-size:14px}
.a3d-n.num,.a3d-n.zak{min-width:24px;padding:0 6px;height:24px;line-height:22px;border-radius:12px;text-align:center;text-shadow:none!important;font-size:12.5px;font-weight:700}
.a3d.noc .a3d-n.num:not(.akt){background:#1d1212e6;border:1.5px solid #e2646a;color:#ffe4d6}.a3d.dzien .a3d-n.num:not(.akt){background:#fffaf0;border:1.5px solid #9d2c37;color:#7c1a23}
.a3d-n.zak{height:26px;line-height:25px;min-width:26px;border-radius:13px;font-size:15px;background:#a81f2b!important;color:#fffaf0!important}
.a3d-roz .a3d-n{font-size:14px;max-width:170px}
@media (hover:hover){.a3d-n:hover{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}.a3d-n.num:hover,.a3d-n.zak:hover{text-decoration:none}}
.a3d-dym{position:absolute;left:0;top:0;pointer-events:none;opacity:0;transition:opacity .12s;font-size:12.5px;font-weight:600;padding:5px 10px;border-radius:8px;white-space:nowrap;background:#2b1a17f2;color:#ffeede;box-shadow:0 3px 16px #0006}.a3d-dym.w{opacity:1}.a3d.dzien .a3d-dym{background:#3d2b20f2;color:#fffaf0}
@media (max-width:719px){.a3d-roz .a3d-n{font-size:12px;max-width:118px}.a3d-n{font-size:11.5px;max-width:122px;padding:3px 4px}.a3d.noc .a3d-n.akt,.a3d.dzien .a3d-n.akt{font-size:12.5px}}
@media (prefers-reduced-motion:reduce){.a3d-n,.a3d-dym{transition:none}}`,ss=s=>{let t=parseInt(s.slice(1,7),16);return[t>>16&255,t>>8&255,t&255].map(e=>(e/=255,e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)))};var ng=s=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s);let t=atob(s),e=new Uint8Array(t.length);for(let i=0;i<e.length;i++)e[i]=t.charCodeAt(i);return e},jh=async s=>{let t=ng(s);return typeof DecompressionStream>"u"?sg(t):new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},Nl=s=>jh(s);function sg(s){let t=10,e=0,i=0,n=new Uint8Array(s[s.length-4]|s[s.length-3]<<8|s[s.length-2]<<16|s[s.length-1]<<24>>>0),r=0,a=m=>{for(;e<m;)i|=s[t++]<<e,e+=8;let d=i&(1<<m)-1;return i>>>=m,e-=m,d},o=m=>{let d=new Uint16Array(16),_=new Uint16Array(16),p=new Uint16Array(m.length);for(let g of m)d[g]++;d[0]=0;for(let g=1;g<16;g++)_[g]=_[g-1]+d[g-1];return m.forEach((g,v)=>{g&&(p[_[g]++]=v)}),{c:d,s:p}},l=m=>{let d=0,_=0,p=0;for(let g=1;g<16;g++){d|=a(1);let v=m.c[g];if(d-v<_)return m.s[p+d-_];p+=v,_=_+v<<1,d<<=1}throw Error("gzip")},c=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],h=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],f=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],u=m=>m<2?0:(m>>1)-1;for(let m=0;!m;){m=a(1);let d=a(2);if(!d){e=i=0;let g=s[t]|s[t+1]<<8;t+=4,n.set(s.subarray(t,t+g),r),r+=g,t+=g;continue}let _,p;if(d===1)_=o(Array.from({length:288},(g,v)=>v<144?8:v<256?9:v<280?7:8)),p=o(Array(30).fill(5));else{let g=a(5)+257,v=a(5)+1,T=a(4)+4,M=Array(19).fill(0),w=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];for(let y=0;y<T;y++)M[w[y]]=a(3);let A=o(M),x=[];for(;x.length<g+v;){let y=l(A);if(y<16)x.push(y);else{let R=y===16?x[x.length-1]:0,E=y===16?3+a(2):y===17?3+a(3):11+a(7);for(;E--;)x.push(R)}}_=o(x.slice(0,g)),p=o(x.slice(g))}for(;;){let g=l(_);if(g<256)n[r++]=g;else{if(g===256)break;{let v=c[g-257]+a(h[g-257]),T=l(p),M=f[T]+a(u(T));for(;v--;)n[r]=n[r-M],r++}}}}return n}var rg=()=>new Promise(s=>setTimeout(s));function ag(s,t,e,i,n,r,a){a.fill(0,e*3,(e+i)*3);for(let o=n;o<r;o+=3){let l=t[o]*3,c=t[o+1]*3,h=t[o+2]*3,f=s[l],u=s[l+1],m=s[l+2],d=s[c]-f,_=s[c+1]-u,p=s[c+2]-m,g=s[h]-f,v=s[h+1]-u,T=s[h+2]-m,M=_*T-p*v,w=p*g-d*T,A=d*v-_*g;a[l]+=M,a[l+1]+=w,a[l+2]+=A,a[c]+=M,a[c+1]+=w,a[c+2]+=A,a[h]+=M,a[h+1]+=w,a[h+2]+=A}for(let o=e*3,l=(e+i)*3;o<l;o+=3){let c=Math.hypot(a[o],a[o+1],a[o+2]);c>1e-12?(a[o]/=c,a[o+1]/=c,a[o+2]/=c):(a[o]=a[o+1]=0,a[o+2]=1)}}function og(s,t,e,i){let n=e>=0?1:-1,r=-1/(n+e),a=s*t*r;i[0]=1+n*s*s*r,i[1]=n*a,i[2]=-n*s,i[3]=a,i[4]=n+t*t*r,i[5]=-t}var Zh=1/100;async function Ka(s,{plynnie:t=!0}={}){let e={};await Promise.all(Object.keys(s.s).map(async N=>{e[N]=await jh(s.s[N])}));let i=0,n=0;for(let N of s.ob){let j=N.l==null?1:2;i+=N.nv*j,n+=N.nt*j}let r=new Float32Array(i*3),a=new Float32Array(i*3),o=new Uint8Array(i),l=new Uint8Array(i),c=new Uint8Array(i),h=s.wl?new Uint8Array(i*4):null,f=new Uint16Array(i),u=new Uint32Array(n*3),m=[],{sy:d,od:_,pl:p,ph:g,no:v}=e,T=0,M=0,w=0,A=0,x=0,y=0,R=0,E=0,P=0,F=0,L=performance.now(),G=()=>{w||(M=d[T++],w=3);let N=M%5;return M=(M-N)/5,w--,N},I=()=>{let N=0,j=1,pt;do pt=_[A++],N+=(pt&127)*j,j*=128;while(pt&128);return N},B=Math.max(...s.ob.map(N=>N.nv)),z=Math.max(...s.ob.map(N=>N.nt)),V=new Int32Array(B*3),U=new Float64Array(6),q=new Int32Array(z*3+9),et=new Int32Array(z*3+9),it=new Int32Array(z*3+9),lt=new Int32Array(z*3+9),H=new Int32Array(z*3+9),at=new Uint8Array(z*3+9),nt=new Int32Array(z*3+9),ot=[e.a0,e.a1,e.a2,e.w0,e.w1,e.w2,e.w3];for(let N of s.ob){let j=P,pt=F,mt=!!N.w,Tt=m.length,Ct=0,Pt=0,Ot=0,zt=0,xe=(wt,k,Xt)=>{let Vt=Ct++,Et=Vt*3,ht=wt*3,Jt=k*3,Rt=Xt*3,Ut=x*3;x++;for(let J=0;J<3;J++){let $=p[Ut+J]|g[Ut+J]<<8,ct=$>>>1^-($&1);V[Et+J]=ct+(Xt>=0?V[ht+J]+V[Jt+J]-V[Rt+J]:wt>=0?V[ht+J]:0)}let C=j+Vt,S=(J,$,ct)=>Xt>=0?J[(j+wt)*$+ct]+J[(j+k)*$+ct]+1>>1:wt>=0?J[(j+wt)*$+ct]:128,W=(J,$,ct)=>{let rt=J[$];return ct+(rt>>>1^-(rt&1))&255};if(o[C]=W(ot[0],R,S(o,1,0)),l[C]=W(ot[1],R,S(l,1,0)),c[C]=W(ot[2],R,S(c,1,0)),R++,mt){for(let J=0;J<4;J++)h[C*4+J]=W(ot[3+J],E,S(h,4,J));E++}return Vt},ne=(wt,k,Xt)=>{u[F++]=j+wt,u[F++]=j+k,u[F++]=j+Xt,Pt++},ve=(wt,k,Xt)=>(q[Ot]=wt,et[Ot]=k,it[Ot]=Xt,at[Ot]=1,Ot++),he=wt=>{at[wt]=0,lt[H[wt]]=lt[wt],H[lt[wt]]=H[wt]},Ee=wt=>{let k=H[wt];if(k!==wt&&q[k]===et[wt]&&et[k]===q[wt]){he(k),he(wt);return}k=lt[wt],k!==wt&&q[k]===et[wt]&&et[k]===q[wt]&&(he(k),he(wt))};for(;Pt<N.nt;){let wt=[0,0,0];for(let Et=0;Et<3;Et++){let ht=I();wt[Et]=ht?Ct-ht:xe(Ct-1,-1,-1)}ne(wt[0],wt[1],wt[2]);let k=ve(wt[0],wt[1],wt[2]),Xt=ve(wt[1],wt[2],wt[0]),Vt=ve(wt[2],wt[0],wt[1]);for(lt[k]=Xt,lt[Xt]=Vt,lt[Vt]=k,H[k]=Vt,H[Xt]=k,H[Vt]=Xt,zt=0,nt[zt++]=k,nt[zt++]=Xt,nt[zt++]=Vt;zt;){let Et=nt[--zt];if(!at[Et])continue;let ht=G(),Jt=q[Et],Rt=et[Et];if(ht===0){he(Et);continue}if(ht===2){let $=lt[Et],ct=et[$];ne(Rt,Jt,ct),he($);let rt=ve(Jt,ct,Rt);lt[rt]=lt[Et],H[rt]=H[Et],lt[H[Et]]=rt,H[lt[Et]]=rt,lt[rt]===Et&&(lt[rt]=rt),H[rt]===Et&&(H[rt]=rt),at[Et]=0,Ee(rt),at[rt]&&(nt[zt++]=rt);continue}if(ht===3){let $=H[Et],ct=q[$];ne(Rt,Jt,ct),he($);let rt=ve(ct,Rt,Jt);lt[rt]=lt[Et],H[rt]=H[Et],lt[H[Et]]=rt,H[lt[Et]]=rt,lt[rt]===Et&&(lt[rt]=rt),H[rt]===Et&&(H[rt]=rt),at[Et]=0,Ee(rt),at[rt]&&(nt[zt++]=rt);continue}let Ut=ht===1?xe(Jt,Rt,it[Et]):Ct-I();ne(Rt,Jt,Ut);let C=ve(Jt,Ut,Rt),S=ve(Ut,Rt,Jt),W=H[Et],J=lt[Et];lt[C]=S,H[S]=C,W===Et?(lt[S]=C,H[C]=S):(H[C]=W,lt[W]=C,lt[S]=J,H[J]=S),at[Et]=0,ht===4&&(Ee(C),at[S]&&Ee(S)),at[C]&&(nt[zt++]=C),at[S]&&(nt[zt++]=S)}}for(let wt=0,k=j*3;wt<Ct*3;wt+=3,k+=3)r[k]=N.q[0]+V[wt]*N.q[3],r[k+1]=N.q[1]+V[wt+1]*N.q[3],r[k+2]=N.q[2]+V[wt+2]*N.q[3];ag(r,u,j,Ct,pt,F,a);for(let wt=j*3,k=(j+Ct)*3;wt<k;wt+=3,y+=2){let Xt=v[y],Vt=v[y+1];if(!Xt&&!Vt)continue;let Et=(Xt>>>1^-(Xt&1))*Zh,ht=(Vt>>>1^-(Vt&1))*Zh,Jt=a[wt],Rt=a[wt+1],Ut=a[wt+2],C=Math.sqrt(Math.max(0,1-Et*Et-ht*ht));og(Jt,Rt,Ut,U);let S=U[0]*Et+U[3]*ht+Jt*C,W=U[1]*Et+U[4]*ht+Rt*C,J=U[2]*Et+U[5]*ht+Ut*C,$=Math.hypot(S,W,J)||1;a[wt]=S/$,a[wt+1]=W/$,a[wt+2]=J/$}f.fill(Tt,j,j+Ct),P+=Ct;let We=(wt,k,Xt,Vt)=>{let Et=[1e9,1e9,1e9],ht=[-1e9,-1e9,-1e9],Jt=0;for(let ct=k*3;ct<(k+Ct)*3;ct+=3)for(let rt=0;rt<3;rt++){let Q=r[ct+rt];Q<Et[rt]&&(Et[rt]=Q),Q>ht[rt]&&(ht[rt]=Q)}let Rt=Et.map((ct,rt)=>(ct+ht[rt])/2);for(let ct=k*3;ct<(k+Ct)*3;ct+=3)Jt=Math.max(Jt,Math.hypot(r[ct]-Rt[0],r[ct+1]-Rt[1],r[ct+2]-Rt[2]));let{id:Ut,n:C,la:S,g:W,mat:J,gleb:$}=N;m.push({id:Ut,n:C,la:S,g:W,mat:J,gleb:$,str:wt,...N.d,t:[Xt,N.nt*3],w:[k,Ct],b:[...Rt,Jt],...Vt?{lustro:!0}:{}})};if(We(N.str||"S",j,pt),N.l!=null){let wt=P-j,k=F;for(let Xt=j*3,Vt=P*3,Et=P*3;Xt<Et;Xt+=3,Vt+=3)r[Vt]=N.l-r[Xt],r[Vt+1]=r[Xt+1],r[Vt+2]=r[Xt+2],a[Vt]=-a[Xt],a[Vt+1]=a[Xt+1],a[Vt+2]=a[Xt+2];o.copyWithin(P,j,j+Ct),l.copyWithin(P,j,j+Ct),c.copyWithin(P,j,j+Ct),h&&h.copyWithin(P*4,j*4,(j+Ct)*4),f.fill(Tt+1,P,P+Ct);for(let Xt=pt;Xt<k;Xt+=3)u[F++]=u[Xt]+wt,u[F++]=u[Xt+2]+wt,u[F++]=u[Xt+1]+wt;P+=Ct,We("P",P-Ct,k,1)}t&&performance.now()-L>9&&(await rg(),L=performance.now())}return{pak:s.pak,n:i,poz:r,nor:a,ao:o,go:l,kr:c,wl:h,nr:f,idx:u,obiekty:m}}function Fl(s,t){let e=new s.BufferGeometry,i=t.n,n=new Int16Array(i*4),r=new Uint8Array(i*4),a=new Uint16Array(i*2);for(let c=0;c<i;c++)n[c*4]=t.nor[c*3]*32767,n[c*4+1]=t.nor[c*3+1]*32767,n[c*4+2]=t.nor[c*3+2]*32767,r[c*4]=t.ao[c],r[c*4+1]=t.go[c],r[c*4+2]=t.kr[c],a[c*2]=t.nr[c];e.setAttribute("position",new s.BufferAttribute(t.poz,3)),e.setAttribute("normal",new s.BufferAttribute(n,4,!0)),e.setAttribute("aSw",new s.BufferAttribute(r,4,!0)),e.setAttribute("aNr",new s.BufferAttribute(a,2)),t.wl&&e.setAttribute("aWl",new s.BufferAttribute(t.wl,4,!0)),e.setIndex(new s.BufferAttribute(t.idx,1));let o=[];for(let c of t.obiekty)o[o.length-1]!==c.mat&&(o.push(c.mat),e.addGroup(c.t[0],0,o.length-1)),e.groups[e.groups.length-1].count+=c.t[1];e.userData.maty=o;let l=0;for(let c of t.obiekty)l=Math.max(l,Math.hypot(c.b[0],c.b[1],c.b[2]-780)+c.b[3]);return e.boundingSphere=new s.Sphere(new s.Vector3(0,0,780),l),e}function lg(s,t=64){let e=new Uint8Array(t*t*t*4),i=(d,_,p,g)=>{let v=Math.imul(d,374761393)^Math.imul(_,668265263)^Math.imul(p,873357470)^Math.imul(g,1103515245);return v=Math.imul(v^v>>>13,1274126177),((v^v>>>16)>>>0)/4294967296},n=(d,_)=>{let p=new Float32Array(d*d*d);for(let w=0;w<p.length;w++)p[w]=i(w%d,(w/d|0)%d,w/d/d|0,_);let g=t/d,v=w=>w*w*w*(w*(w*6-15)+10),T=new Float32Array(t*t*t),M=0;for(let w=0;w<t;w++){let A=w/g|0,x=v(w/g-A),y=(A+1)%d;for(let R=0;R<t;R++){let E=R/g|0,P=v(R/g-E),F=(E+1)%d;for(let L=0;L<t;L++){let G=L/g|0,I=v(L/g-G),B=(G+1)%d,z=(lt,H)=>{let at=p[G+lt*d+H*d*d];return at+(p[B+lt*d+H*d*d]-at)*I},V=z(E,A),U=z(F,A),q=z(E,y),et=z(F,y),it=V+(U-V)*P;T[M++]=it+(q+(et-q)*P-it)*x}}}return T},r=n(4,1),a=n(8,2),o=n(16,3),l=n(32,4),c=8,h=t/c,f=new Float32Array(c*c*c*3);for(let d=0;d<c*c*c;d++)for(let _=0;_<3;_++)f[d*3+_]=.04+.92*i(d%c,(d/c|0)%c,d/c/c|0,9+_);let u=0;for(let d=0;d<t;d++)for(let _=0;_<t;_++)for(let p=0;p<t;p++,u++){let g=(p+.5)/h,v=(_+.5)/h,T=(d+.5)/h,M=g|0,w=v|0,A=T|0,x=9,y=9;for(let R=-1;R<2;R++)for(let E=-1;E<2;E++)for(let P=-1;P<2;P++){let F=((M+P+c)%c+(w+E+c)%c*c+(A+R+c)%c*c*c)*3,L=M+P+f[F]-g,G=w+E+f[F+1]-v,I=A+R+f[F+2]-T,B=L*L+G*G+I*I;B<x?(y=x,x=B):B<y&&(y=B)}e[u*4]=255*(r[u]*.55+a[u]*.3+o[u]*.15),e[u*4+1]=255*(o[u]*.5+l[u]*.5),e[u*4+2]=255*Math.min(1,Math.sqrt(x)),e[u*4+3]=255*Math.min(1,(Math.sqrt(y)-Math.sqrt(x))*1.6)}let m=new s.Data3DTexture(e,t,t,t);return m.format=s.RGBAFormat,m.type=s.UnsignedByteType,m.wrapS=m.wrapT=m.wrapR=s.RepeatWrapping,m.magFilter=s.LinearFilter,m.minFilter=s.LinearMipmapLinearFilter,m.generateMipmaps=!0,m.needsUpdate=!0,m}var $h={noc:{klucz:[1,.925,.82],sila:1.22,wyp:[.62,.7,.82],silaW:.085,tyl:[1,.7,.48],silaT:.62,niebo:[1,.92,.84],silaN:.34,ziemia:[.55,.3,.2],silaZ:.1,mgla:[.03,.021,.018],skora:[1,.7,.52],skoraSila:1.35},dzien:{klucz:[1,.96,.89],sila:1.02,wyp:[.75,.83,.95],silaW:.17,tyl:[1,.93,.84],silaT:.1,niebo:[1,.985,.96],silaN:.52,ziemia:[.86,.66,.52],silaZ:.2,mgla:[.9,.855,.77],skora:[.72,.43,.3],skoraSila:.8}},Jh=`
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
}`,cg=`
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
}`,hg=`
precision highp float; precision highp sampler3D;
uniform sampler3D tSzum; uniform float uKrycie; uniform vec3 uMglaK; uniform vec2 uMgla; uniform vec4 uBarwa, uBarwa2;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; flat in vec3 vWi; flat in float vNt; /* vNt: 1 = narz\u0105d, kt\xF3rego soczewka nie wycina (serce, nerki, m\xF3zg) */
#ifdef WLOKNA
in vec4 vWl;
#endif
layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${Jh}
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
}`,ug=s=>{let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return[16,8,0].map(e=>t((s>>e&255)/255))},vt=s=>`vec3(${ug(s).map(t=>t.toFixed(4)).join(",")})`,Ul={kosc:{frag:`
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
    vec4 g = sz(P * .034 + a.gba * .05); float tl = smoothstep(.40, .86, vWl.w * .95 + (a.r - .5) * .60 + (g.r - .5) * .35 + (1. - ao) * .25 - kr * .20), zr = smoothstep(.0, .5, g.b); vec3 tlu = mix(${vt(14200950)}, ${vt(15718828)}, g.r * .55 + g.g * .45); tlu *= .90 + .12 * zr; alb = mix(alb, tlu, tl * .74);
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
    vec4 w = sz(vec3(vWl.yz * vWi.x * .05, vWl.x * vWi.y * .0030 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.4, 1.6, mm)); vec2 q = (vPs.xy - vec2(0., -112.)) / vec2(74., 40.); float srod = 1. - smoothstep(.55, 1.05, length(q) + (wlo - .5) * .3); srod *= smoothstep(1118., 1150., vPs.z); alb = mix(mix(${vt(7221036)}, ${vt(9851466)}, w.r * .6 + wlo * .4), mix(${vt(11313551)}, ${vt(14472389)}, w.r), srod); ao *= mix(1., ao, .4); alb *= mix(1., .7, smoothstep(.2, 1., 1. - ao)); N = relief(N, w.r * .5, .4 * (1. - smoothstep(.5, 1.8, mm))); r = .44; pod = ${vt(11550762)} * .10; owin = .2;`},ucho:{frag:`vec4 a = sz(P * .03); alb = mix(${vt(13209464)}, ${vt(14528666)}, a.r); alb = mix(alb, ${vt(8010286)}, clamp((1. - ao) * .9, 0., 1.)); r = .48; f0 = .04; pod = ${vt(13649194)} * .20; owin = .3;`},dziaslo:{frag:`vec4 a = sz(P * .08); alb = mix(${vt(12946048)}, ${vt(14528678)}, a.r); alb = mix(alb, ${vt(9062978)}, (1. - ao) * .6); r = .24; f0 = .055; pod = ${vt(13647914)} * .12; owin = .22;`},skora:{przezr:!0,frag:""}};Ul.skora.caly=`
precision highp float; uniform float uKrycie; uniform vec3 uSkora; uniform float uSkoraSila, uJasne;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${Jh}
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
}`;var kl={watroba:[8276032,0],"pecherzyk-zolciowy":[7306821,0],zoladek:[13208188,3],sledziona:[7620170,0],nerka:[9853520,0],"pecherz-moczowy":[13081222,3],nadnercze:[13673038,1],trzustka:[14530460,1],dwunastnica:[13339252,2],"jelito-czcze":[13866629,2],"jelito-krete":[13671052,2],katnica:[12619386,2],okreznica:[12487800,2],odbytnica:[12354676,3],"wyrostek-robaczkowy":[13340800,2],"wiezadla-macicy":[13803660,3],przelyk:[12615794,3],gruczol:[13803648,1],tarczyca:[12087910,1],"slinianka-przyuszna":[14532526,1],"slinianka-podzuchwowa":[14266518,1],"slinianka-podjezykowa":[14266518,1],grasica:[14201996,1],jezyk:[12607578,4],macica:[13866120,3],"szyjka-macicy":[14264218,3],jajnik:[15259332,1],jajowod:[14391948,0],pochwa:[13667972,3],jadro:[14467240,0],najadrze:[13539972,1],prostata:[12747372,1],"pecherzyk-nasienny":[13672576,1],nasieniowod:[14204836,0],moczowod:[13804686,0],cewka:[13209472,0],pracie:[11832454,3],twardowka:[14538442,1],teczowka:[8018488,2],naczyniowka:[788488,0],soczewka:[1182730,0],"nerw-wzrokowy":[15260084,0],"gruczol-lzowy":[13214356,1],przysadka:[13208184,0],szyszynka:[12091504,0]},dg=s=>kl[s]||kl[Object.keys(kl).find(t=>s.startsWith(t))]||[12619904,0],fg=null;function Bs(s,{motyw:t="noc",wstawki:e={},tekstura:i,przezroczyste:n=!1}={}){let r=l=>new s.Vector3(...l),a={uKlucz:{value:r([-.46,.62,.64]).normalize()},uKluczK:{value:r([1,1,1])},uWyp:{value:r([.85,.05,.5]).normalize()},uWypK:{value:r([0,0,0])},uTylK:{value:r([0,0,0])},uNiebo:{value:r([0,0,0])},uZiemia:{value:r([0,0,0])},uMglaK:{value:r([0,0,0])},uMgla:{value:new s.Vector2(0,0)},uSkora:{value:r([1,.7,.5])},uSkoraSila:{value:1},uJasne:{value:0},tSzum:{value:i||(fg||=lg(s))}},o={wspolne:a,zrobione:new Map,nazwaMotywu:t};return o.motyw=(l,c=l,h=0)=>{let f=$h[l],u=$h[c],m=(d,_,p)=>d.value.fromArray(f[_].map((g,v)=>g*(p?f[p]:1)*(1-h)+u[_][v]*(p?u[p]:1)*h));m(a.uKluczK,"klucz","sila"),m(a.uWypK,"wyp","silaW"),m(a.uTylK,"tyl","silaT"),m(a.uNiebo,"niebo","silaN"),m(a.uZiemia,"ziemia","silaZ"),m(a.uMglaK,"mgla"),m(a.uSkora,"skora"),a.uSkoraSila.value=f.skoraSila*(1-h)+u.skoraSila*h,a.uJasne.value=(l==="dzien")*(1-h)+(c==="dzien")*h,o.nazwaMotywu=h<.5?l:c},o.motyw(t),o.material=(l,c)=>{let h=Ul[l]||Ul.narzad,f=!!h.wlokna,u=(h.caly||hg).replace("/*MATERIAL*/",h.frag||"").replace("/*WSTAWKA_FRAG*/",e.frag||"").replace("/*WSTAWKA_ALFA*/",e.alfa||""),m=new s.ShaderMaterial({glslVersion:s.GLSL3,vertexShader:cg,fragmentShader:u.replace(/^\s*precision highp float;/m,""),uniforms:{...a,tStan:{value:c},uKrycie:{value:1},...e.uniformy||{}},defines:f?{WLOKNA:1}:{},transparent:n||!!h.przezr,depthWrite:!n&&!h.przezr,side:h.dwustronny?s.DoubleSide:s.FrontSide});return m.name=l,m.toneMapped=!0,m},o.stan=l=>{if(l._stan)return l._stan;let c=l.obiekty.length,h=new Uint8Array(c*12);l.obiekty.forEach((u,m)=>{h[m*4]=255,h[m*4+3]=u.gleb*60;let d=dg(u.id);h[(2*c+m)*4]=Math.min(255,u.sz||20),h[(2*c+m)*4+1]=Math.min(255,(u.dl||100)/4),h[(2*c+m)*4+2]=m*73&255,h[(c+m)*4]=d[0]>>16,h[(c+m)*4+1]=d[0]>>8&255,h[(c+m)*4+2]=d[0]&255,h[(c+m)*4+3]=d[1]});let f=new s.DataTexture(h,c,3,s.RGBAFormat,s.UnsignedByteType);return f.minFilter=f.magFilter=s.NearestFilter,f.generateMipmaps=!1,f.unpackAlignment=1,f.needsUpdate=!0,l._stan={tekstura:f,dane:h,ustaw(u,{alfa:m,ton:d,blask:_,nt:p}){p!=null&&(h[(2*c+u)*4+3]=p?255:0),m!=null&&(h[u*4]=Math.round(m*255)),d!=null&&(h[u*4+1]=Math.round(d*255)),_!=null&&(h[u*4+2]=Math.round(_*255))},odswiez(){f.needsUpdate=!0}}},o.lista=l=>{let c=o.stan(l).tekstura,h=[];for(let f of l.obiekty)h[h.length-1]!==f.mat&&h.push(f.mat);return h.map(f=>o.material(f,c))},o}var Gs={Mesh:me,BufferGeometry:ye,BufferAttribute:le,Sphere:ti,Vector3:X,Data3DTexture:Wn,RGBAFormat:Le,UnsignedByteType:Ke,RepeatWrapping:Gn,LinearFilter:be,LinearMipmapLinearFilter:Wi,Vector2:Yt,ShaderMaterial:oi,GLSL3:Be,DoubleSide:Fe,FrontSide:Pe,DataTexture:ai,NearestFilter:re};async function Za(s){if(!s||!s.z)return s;let t=await Nl(s.z),e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),n=4+e,r=()=>{let h=0,f=1,u;do u=t[n++],h+=(u&127)*f,f*=128;while(u>127);return h%2?-(h+1)/2:h/2},a=i.map(h=>{let{n:f,nr:u,...m}=h,d=new Int32Array(3*f),_=new Array(u||f);for(let g=0;g<3;g++){let v=0,T=0;for(let M=0;M<f;M++){let w=r()+(M>1?2*v-T:v);T=v,v=w,d[3*M+g]=w}}let p=0;for(let g=0;g<_.length;g++)_[g]=p+=r();return{...m,os:d,r:_}}),{z:o,n:l,...c}=s;return{...c,v:1,e:a}}var Qh=-9e3,Ol=220,$a="uniform highp sampler2D uSoczT;uniform vec2 uSoczE;uniform float uSoczD,uSoczM,uSzklo;",Ja="float soczewka(vec3 pk){if(uSoczM<.001)return 1.;vec2 c=texture(uSoczT,gl_FragCoord.xy/uSoczE).rg;if(c.g<-8000.)return 1.;float d=-pk.z-uSoczD;return smoothstep(0.,1.,clamp((d-c.r)/max(c.g-c.r,.5),0.,1.));}",ja=class{constructor(){this.rt=new ze(4,4,{format:li,type:ii,minFilter:be,magFilter:be,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});let t=this.geo=new As;t.setAttribute("position",new le(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]),this.a=new qn(new Float32Array(4*Ol),4),this.b=new qn(new Float32Array(4*Ol),4),this.a.setUsage(ka),this.b.setUsage(ka),t.setAttribute("iA",this.a),t.setAttribute("iB",this.b),t.instanceCount=0,this.mat=new Ce({glslVersion:Be,uniforms:{uPx:{value:1},uE:{value:new Yt},uD:{value:0}},depthTest:!1,depthWrite:!1,transparent:!0,blending:$n,blendEquation:$r,blendSrc:rn,blendDst:rn,vertexShader:"precision highp float;in vec3 position;in vec4 iA;in vec4 iB;uniform mat4 viewMatrix,projectionMatrix;uniform float uPx;uniform vec2 uE;uniform float uD;out vec2 vU;flat out vec4 vQ;void main(){vec4 c=viewMatrix*vec4(iA.xyz,1.);float d=-c.z;vec4 p=projectionMatrix*c;p.xy+=position.xy*iA.w*2./uE*p.w;gl_Position=p;vU=position.xy;vQ=vec4(d-uD,iB.x,iA.w*d/uPx,iB.y);}",fragmentShader:"precision highp float;in vec2 vU;flat in vec4 vQ;out vec4 w;float ciecie(float f){float b=smoothstep(.58,1.,f);return vQ.x-vQ.y-.95*vQ.z*f-1500.*b*b*b-(1.-vQ.w)*1500.;}void main(){float f=length(vU);if(f>=1.||vQ.w<=0.)discard;w=vec4(ciecie(f)-1.,ciecie(max(0.,f-.22))+2.5,0.,1.);}"});let e=this.siatka=new me(t,this.mat);e.frustumCulled=!1,this.scena=new Ie,this.scena.add(e),this.scena.matrixWorldAutoUpdate=!1,this.u={uSoczT:{value:this.rt.texture},uSoczE:{value:new Yt(1,1)},uSoczD:{value:0},uSoczM:{value:0},uSzklo:{value:.3}},this.lista=[],this.sila=0}rozmiar(t,e,i){this.rt.setSize(Math.max(8,Math.ceil(t/4)),Math.max(8,Math.ceil(e/4))),this.W=t,this.H=e,this.u.uSoczE.value.set(t*i,e*i)}ustaw(t){this.lista=t;let e=0,i=Math.min(Ol,t.length);for(let n=0;n<i;n++){let r=t[n];this.a.setXYZW(n,r.x,r.y,r.z,r.R),this.b.setXYZW(n,r.zapas,r.sila,0,0),r.sila>e&&(e=r.sila)}this.geo.instanceCount=i,this.a.needsUpdate=this.b.needsUpdate=!0,this.sila=i?e:0}rysuj(t,e){let i=this.u;if(i.uSoczD.value=e.D,i.uSoczM.value=this.sila,this.sila<.001)return;this.mat.uniforms.uPx.value=e.f,this.mat.uniforms.uE.value.set(e.W,e.H),this.mat.uniforms.uD.value=e.D;let n=t.getClearColor(new Qt),r=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,1);let a=t.getContext();if(this.ok===void 0&&(this.ok=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),!this.ok){t.setRenderTarget(null),t.setClearColor(n,r),this.sila=i.uSoczM.value=0;return}t.state.buffers.color.setMask(!0),a.clearBufferfv(a.COLOR,0,[Qh,Qh,0,1]),t.render(this.scena,e.kam),t.setRenderTarget(null),t.setClearColor(n,r)}zwolnij(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose()}};var bn=1024,pg=`precision highp float;precision highp int;
in vec3 aS;in vec4 aR;in vec4 aK;in vec4 aT;
#ifdef MORF
in vec3 aS2,aK2,aT2,aR2,aO1,aO2;uniform float uMorf,uMs,uDpr;uniform vec3 uMr,uMu,uMf,uMc;
#endif
uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uStan;uniform float uPx,uGrub,uObrys,uNad;uniform vec2 uEkr;
out vec3 vN;out vec3 vT;out vec3 vP;out vec3 vR;flat out vec4 vA;flat out vec4 vB;
void main(){int nr=int(aR.w+.5);ivec2 q=ivec2(2*(nr/${bn}),nr%${bn});vec4 a=texelFetch(uStan,q,0),b=texelFetch(uStan,q+ivec2(1,0),0);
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
 gl_Position=projectionMatrix*e;if(g<=.0005)gl_Position=vec4(2.,2.,2.,1.);}`,Bl=`precision highp float;precision highp int;in vec3 vN;in vec3 vT;in vec3 vP;in vec3 vR;flat in vec4 vA;flat in vec4 vB;out vec4 wy;
uniform vec3 uZywy,uGleb,uObrysK,uTlum,uDuch,uDuchJ,uDuchT,uZloto,uPosw,uZywy2,uGleb2,uDuch2,uTlum2;uniform float uTlumM,uDuchM,uPoswM,uObrys,uImp,uImpM,uPolysk,uMgla;
vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
float bok(out vec3 N,out vec3 V){N=normalize(vN);V=normalize(-vP);vec3 t=normalize(vT);vec3 w=V-t*dot(V,t);float l=length(w);float c=l>.02?dot(N,w/l):1.;c=mix(1.,c,smoothstep(.05,.3,l));return sqrt(max(0.,1.-c*c));}
float impuls(){if(vB.y<0.||uImpM<=0.)return 0.;float s=vR.y;if(s>vB.y+2.)return 0.;float d=vB.x+s-uImp;return uImpM*(d>0.?exp(-d*d/160.):exp(-d*d/9000.));}`,tu=Bl+`
#ifdef TLUM
${$a}uniform float uTlumA;${Ja}
#endif
void main(){vec3 N,V;float x=bok(N,V);float R=max(vR.x,.6),ob=uObrys/R,aa=.75/R;float k=smoothstep(1.-ob-aa,1.-ob+aa,x)*smoothstep(1.,2.2,R);
 float prz=vA.y,wyr=vA.z,naj=vA.w;
 vec3 L=normalize(vec3(-.46,.66,.62)),L2=normalize(vec3(.8,-.15,.35)),H=normalize(L+V),Rf=reflect(-V,N);
 float d=clamp((dot(N,L)+.42)/1.42,0.,1.),d2=clamp(dot(N,L2)*.5+.5,0.,1.),fr=pow(1.-max(dot(N,V),0.),3.);
 vec3 zy=mix(uZywy,uZywy2,vB.z),gl=mix(uGleb,uGleb2,vB.z),tk=mix(uTlum,uTlum2,vB.z);
 vec3 c=mix(gl*.55,zy,smoothstep(.05,.95,d))*(.62+.55*d)+gl*.25*d2;                         // mi\u0105\u017Csz: ciemny, nasycony cie\u0144 i \u017Cywe \u015Bwiat\u0142o
 float sp=pow(max(dot(N,H),0.),70.)*.95+pow(max(dot(N,H),0.),16.)*.20,okno=smoothstep(.50,.62,Rf.y)*smoothstep(.93,.80,Rf.y)*smoothstep(-.6,.1,-Rf.x+.25)*.20;
 c+=vec3(1.,.90,.84)*(sp+okno)*uPolysk*smoothstep(1.2,4.,R);c+=zy*fr*.25;
 c=mix(c,zy*1.02,smoothstep(3.2,1.1,R)*.72);                                                 // cienkie na ekranie: czysty kolor zamiast cieniowania
 float im=impuls();
 vec3 tl=mix(tk*(.55+.6*d),tk,smoothstep(3.,1.2,R));c=mix(c,tl,prz*uTlumM);
 c=mix(c,c*1.18+zy*.22,wyr*.7);c=mix(c,uZloto*(.75+.5*d),vB.w*.82);c+=uZloto*(naj*.22);c=mix(c,uZloto*1.5+.25,clamp(im,0.,1.)*.92);
 vec3 o=mix(uObrysK,tk*.35,prz*.5);c=mix(c,o,k*(1.-.35*im));
 float al=1.;
#ifdef TLUM
 al=mix(1.,uTlumA,clamp(prz*2.-1.,0.,1.))*mix(.16,1.,soczewka(vP))*(1.-.45*pow(max(1.-x,0.),2.)*smoothstep(3.,9.,R));   // niezwi\u0105zane naczynia: p\xF3\u0142przezroczyste, przed ogl\u0105dan\u0105 t\u0119tnic\u0105 prawie znikaj\u0105
#endif
 wy=vec4(sr(c),al);}`,mg=Bl+`
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float R=max(vR.x,.6);
 float okr=13./vR.z,lg=log2(okr),f=fract(lg),o1=exp2(floor(lg)),q1=abs(fract(vR.y/o1)-.5)*2.,q2=abs(fract(vR.y/(o1*2.))-.5)*2.;float w=.5*vR.z*o1;   // kreski sta\u0142ej wielko\u015Bci na ekranie, p\u0142ynnie przechodz\u0105ce przy zoomie
 float k1=clamp((q1-.36)*w+.5,0.,1.),k2=clamp((q2-.36)*w*2.+.5,0.,1.),kr=mix(k1,k2,f);
 float im=impuls(),prz=vA.y,wyr=max(vA.z,max(vB.w,vA.w));float gr=1.35*uObrys/R,br=smoothstep(1.-gr*1.5,1.-gr*.9,x);br=mix(br,1.,smoothstep(3.4,1.8,R));   // brzegi kreskowane jak w podr\u0119czniku, \u015Brodek ledwie zabarwiony
 float al=uDuchM*mix(1.,.16,prz)*mix(1.,1.35,wyr)*max(br*mix(mix(.22,.60,smoothstep(2.6,5.5,R/uObrys)),1.,kr),mix(.34,.24,smoothstep(3.,16.,R/uObrys))-.2*prz);
 vec3 c=mix(uDuch,mix(uDuchT,uDuchJ,smoothstep(2.6,5.5,R/uObrys)),br*kr);c=mix(c,uDuch2*mix(.45,1.,br*kr),vB.z);c=mix(c,mix(uTlum,uTlum2,vB.z),prz*.7);c=mix(c,mix(uZywy,uZywy2,vB.z),wyr*.35);c=mix(c,uZloto,max(im,vB.w*.8));al*=mix(mix(.42,1.,smoothstep(.9,3.2,R/uObrys)),1.,wyr);al=max(al,im*.85);
 float mc=smoothstep(.34,.6,vA.z);if(mc>0.){vec3 zy=mix(uZywy,uZywy2,vB.z),gg=mix(uGleb,uGleb2,vB.z);float dd=clamp((dot(N,normalize(vec3(-.46,.66,.62)))+.42)/1.42,0.,1.);vec3 cp=mix(gg*.8,zy,smoothstep(.05,.9,dd))*(.74+.42*dd);cp=mix(cp,uObrysK,smoothstep(1.-1.6*uObrys/R,1.-.7*uObrys/R,x)*smoothstep(1.,2.4,R)*.75);cp=mix(cp,uZloto*1.4,clamp(im,0.,1.)*.9);c=mix(c,cp,mc);al=mix(al,.74,mc);}       // wybrana t\u0119tnica z ga\u0142\u0119ziami: ca\u0142e naczynie prze\u015Bwituje przez ko\u015B\u0107, bez kresek i bez wycinania dziury
 wy=vec4(sr(c),clamp(al,0.,1.)*uMgla);}`,gg=Bl+`
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float g=1.-x;float w=max(vA.z*.55,max(vA.w,vB.w*.9));float a=uPoswM*w*g*g*(.55+.45*g);vec3 c=mix(uPosw,uZloto,max(vB.w,vA.w*.45));wy=vec4(sr(c)*a,a*.35);}`;function to(s,t){let e=new Float32Array(3*t),i=new Float32Array(3*t),n=new Float32Array(3*t),r=0,a=0,o=0;for(let l=0;l<t;l++){let c=3*Math.max(0,l-1),h=3*Math.min(t-1,l+1),f=3*l,u=s[h]-s[c],m=s[h+1]-s[c+1],d=s[h+2]-s[c+2],_=Math.hypot(u,m,d)||1;u/=_,m/=_,d/=_,l||(Math.abs(d)<.9?(r=m,a=-u,o=0):(r=0,a=d,o=-m));let p=r*u+a*m+o*d;r-=p*u,a-=p*m,o-=p*d,_=Math.hypot(r,a,o),_<1e-4&&(r=m,a=-u,o=.001,_=Math.hypot(r,a,o)||1),r/=_,a/=_,o/=_,e[f]=u,e[f+1]=m,e[f+2]=d,i[f]=r,i[f+1]=a,i[f+2]=o,n[f]=m*o-d*a,n[f+1]=d*r-u*o,n[f+2]=u*a-m*r}return{Tn:e,Nn:i,Bn:n}}function xg(s){let t=Array.from(s.P),e=Array.from(s.r),i=Array.from(s.s);if(s.kon<s.dl-.01){let c=1;for(;c<i.length-1&&i[c]<s.kon;)c++;let h=(s.kon-i[c-1])/Math.max(1e-6,i[c]-i[c-1]);for(let f=0;f<3;f++)t[3*c+f]=t[3*c-3+f]+(t[3*c+f]-t[3*c-3+f])*h;e[c]=e[c-1]+(e[c]-e[c-1])*h,i[c]=s.kon,t.length=3*c+3,e.length=i.length=c+1}for(let c=0;c<2;c++){let h=i.length,f=new Float32Array(h);if(h<3)break;for(let p=1;p<h-1;p++){let g=3*p-3,v=3*p,T=3*p+3,M=t[v]-t[g],w=t[v+1]-t[g+1],A=t[v+2]-t[g+2],x=t[T]-t[v],y=t[T+1]-t[v+1],R=t[T+2]-t[v+2];f[p]=Math.acos(Math.max(-1,Math.min(1,(M*x+w*y+A*R)/(Math.hypot(M,w,A)*Math.hypot(x,y,R)||1))))}let u=[],m=[],d=[],_=0;for(let p=0;p<h;p++)if(u.push(t[3*p],t[3*p+1],t[3*p+2]),m.push(e[p]),d.push(i[p]),p<h-1&&Math.max(f[p],f[p+1])>.2&&i[p+1]-i[p]>.45*e[p]+.2){let g=3*Math.max(0,p-1),v=3*p,T=v+3,M=3*Math.min(h-1,p+2);for(let w=0;w<3;w++){let A=p?t[g+w]:2*t[v+w]-t[T+w],x=p<h-2?t[M+w]:2*t[T+w]-t[v+w];u.push((-A+9*t[v+w]+9*t[T+w]-x)/16)}m.push((e[p]+e[p+1])/2),d.push((i[p]+i[p+1])/2),_++}if(t=u,e=m,i=d,!_)break}let n=i.length,r=[0],a=0;for(let c=1;c<n-1;c++){let h=i[c+1]-i[a]>Math.max(7,e[c]*2)||c<=1||c>=n-2;if(!h){let f=3*a,u=3*(c+1),m=t[u]-t[f],d=t[u+1]-t[f+1],_=t[u+2]-t[f+2],p=m*m+d*d+_*_||1,g=.02+e[c]*.045;for(let v=a+1;v<=c&&!h;v++){let T=3*v,M=t[T]-t[f],w=t[T+1]-t[f+1],A=t[T+2]-t[f+2],x=(M*m+w*d+A*_)/p;(Math.hypot(M-x*m,w-x*d,A-x*_)>g||Math.abs(e[v]-(e[a]+(e[c+1]-e[a])*x))>.09*e[v]+.03)&&(h=!0)}}h&&(r.push(c),a=c)}r.push(n-1);let o=r.length,l={n:o,P:new Float32Array(3*o),r:new Float32Array(o),s:new Float32Array(o)};if(r.forEach((c,h)=>{l.P.set([t[3*c],t[3*c+1],t[3*c+2]],3*h),l.r[h]=e[c],l.s[h]=i[c]}),s.ciag&&o>1){let c=3*o-6,h=3*o-3,f=Math.hypot(l.P[h]-l.P[c],l.P[h+1]-l.P[c+1],l.P[h+2]-l.P[c+2])||1,u=.5*l.r[o-1]/f;for(let m=0;m<3;m++)l.P[h+m]+=(l.P[h+m]-l.P[c+m])*u;l.r[o-1]*=.985}return l}var eu=s=>s>6?20:s>2.6?16:s>1.2?12:10;function _g(s,t,e=s){let i=s.rod>=0?t[s.rod]:null,n=Float32Array.from(e.r);if(!i)return n;let r=Math.min(i.n-1,Math.round(s.ul*(i.n-1))),a=i.r[r];if(s.r[0]<a*.92&&s.ul<.985)for(let o=0;o<e.n;o++)n[o]*=1+.55*Math.exp(-Math.max(0,e.s[o]-a*.85)/(.95*s.r[0]+.25));return n}var Qa=class{constructor(t,e){this.A=t,this.socz=e;let i=t.E,n=i.length;this.N=n;let r=Math.max(1,Math.ceil(n/bn));this.tab=new Float32Array(2*r*bn*4),this.kol=r,this.tex=new ai(this.tab,2*r,bn,Le,Oe),this.tex.magFilter=this.tex.minFilter=re,this.tex.needsUpdate=!0;for(let y=0;y<n;y++)this.ust(y,1,1,-1),this.ust(y,1,2,i[y].kol);let a=y=>y.m0<=1?0:y.m0<2?1:y.m0<3.4?2:y.m0<6?3:4,o=y=>Math.floor(y.b[2]/260)*16+(y.b[0]<-150?0:y.b[0]>150?2:1),l=i.map(y=>y.nr).sort((y,R)=>a(i[y])-a(i[R])||o(i[y])-o(i[R])||y-R),c=i.map(xg),h=0,f=0,u=0;for(let y of i){let R=eu(y.rs),E=c[y.nr].n;h+=(R+1)*E,f+=6*R*(E-1),u+=3*R*Math.ceil((E-1)/2)}let m=new Float32Array(3*h),d=new Float32Array(4*h),_=new Int8Array(4*h),p=new Int8Array(4*h),g=new Uint32Array(f+u),v=0,T=0,M=f;this.kaw=[];let w=null;for(let y of l){let R=i[y],E=c[y],P=E.n,F=eu(R.rs),{Tn:L,Nn:G,Bn:I}=to(E.P,P),B=_g(R,i,E),z=v,V=a(R)*1e4+o(R);(!w||w.key!==V||T-w.start>9e4)&&(w={key:V,start:T,count:0,ls:M,lc:0,rm:0,m0:1e9,nry:[],b:null,poz:a(R)},this.kaw.push(w));for(let U=0;U<P;U++){let q=U,et=3*q;for(let it=0;it<=F;it++){let lt=it/F*2*Math.PI,H=Math.cos(lt),at=Math.sin(lt),nt=3*v,ot=4*v;m[nt]=E.P[et],m[nt+1]=E.P[et+1],m[nt+2]=E.P[et+2],d[ot]=B[q],d[ot+1]=E.s[q],d[ot+2]=R.kon,d[ot+3]=y;for(let N=0;N<3;N++)_[ot+N]=Math.round(127*(H*G[et+N]+at*I[et+N])),p[ot+N]=Math.round(127*L[et+N]);p[ot+3]=R.ciag?127:0,v++}}for(let U=0;U<P-1;U++)for(let q=0;q<F;q++){let et=z+U*(F+1)+q,it=et+F+1;g[T++]=et,g[T++]=et+1,g[T++]=it,g[T++]=et+1,g[T++]=it+1,g[T++]=it}for(let U=0;U<P-1;U+=2){let q=Math.min(P-1,U+2);for(let et=0;et<F;et+=2){let it=z+U*(F+1)+et,lt=z+q*(F+1)+et;g[M++]=it,g[M++]=it+2,g[M++]=lt,g[M++]=it+2,g[M++]=lt+2,g[M++]=lt}}w.lc=M-w.ls,w.rm=Math.max(w.rm,R.r[0]),w.count=T-w.start,w.m0=Math.min(w.m0,R.m0),w.nry.push(y),w.b=w.b?yg(w.b,R.b):R.b.slice(),R.trk=[T-6*F*(P-1),6*F*(P-1)]}this.nv=h,this.nt=f/3,this.pier=c.reduce((y,R)=>y+R.n,0);let A=this.geo=new ye;A.setAttribute("aS",new le(m,3)),A.setAttribute("aR",new le(d,4)),A.setAttribute("aK",new le(_,4,!0)),A.setAttribute("aT",new le(p,4,!0)),A.setIndex(new le(g,1)),this.u={uStan:{value:this.tex},uPx:{value:1},uGrub:{value:1},uObrys:{value:1},uEkr:{value:new Yt(1,1)},uZywy:{value:new X},uGleb:{value:new X},uObrysK:{value:new X},uTlum:{value:new X},uDuch:{value:new X},uDuchJ:{value:new X},uDuchT:{value:new X},uZloto:{value:new X},uPosw:{value:new X},uZywy2:{value:new X},uGleb2:{value:new X},uDuch2:{value:new X},uTlum2:{value:new X},uTlumM:{value:.8},uTlumA:{value:.4},uDuchM:{value:.6},uPoswM:{value:.7},uPolysk:{value:1},uImp:{value:0},uImpM:{value:0},uMgla:{value:1}},this.mat=this.material("rury",{PELNE:1}),this.matT=this.material("tlum",{TLUM:1}),this.matD=this.material("duch"),this.matP=this.material("poswiata");let x=y=>{let R=new ye;for(let P in A.attributes)R.setAttribute(P,A.attributes[P]);R.setIndex(A.index);let E=new me(R,[y]);return E.frustumCulled=!1,E.matrixAutoUpdate=!1,E};this.rury=x(this.mat),this.tlum=x(this.matT),this.duch=x(this.matD),this.posw=x(this.matP)}material(t,e={},i={}){let n={glslVersion:Be,vertexShader:pg,uniforms:{...this.u,...i,uNad:{value:t==="poswiata"?13:0}},defines:{...e,...t==="poswiata"?{TYLKO_WYR:1}:{}}};if(t==="rury")return new Ce({...n,fragmentShader:tu,side:Pe});let r={blending:$n,blendEquation:Vi,blendSrcAlpha:Jr,blendDstAlpha:rn,transparent:!0,depthWrite:!1};return t==="tlum"?(Object.assign(n.uniforms,this.socz.u,{uTlumA:this.u.uTlumA}),new Ce({...n,...r,blendSrc:Jn,blendDst:yn,fragmentShader:tu,side:Pe})):t==="duch"?new Ce({...n,...r,blendSrc:Jn,blendDst:yn,fragmentShader:mg,depthFunc:Bn,side:Pe}):new Ce({...n,...r,blendSrc:rn,blendDst:yn,fragmentShader:gg,depthTest:!1,side:Pe})}motyw(t,e=t,i=0){let n=this.u,r=(o,l)=>{let c=ss(t[l]),h=ss(e[l]);o.value.set(...c.map((f,u)=>f+(h[u]-f)*i))},a=(o,l)=>{o.value=t[l]+(e[l]-t[l])*i};r(n.uZywy,"zywy"),r(n.uGleb,"gleb"),r(n.uObrysK,"obrys"),r(n.uTlum,"tlum"),r(n.uDuch,"duch"),r(n.uDuchJ,"duchJ"),r(n.uDuchT,"duchT"),r(n.uZloto,"zloto"),r(n.uPosw,"poswiata"),r(n.uZywy2,"zywy2"),r(n.uGleb2,"gleb2"),r(n.uDuch2,"duch2"),r(n.uTlum2,"tlum2"),a(n.uTlumM,"tlumMoc"),a(n.uTlumA,"tlumA"),a(n.uDuchM,"duchMoc"),a(n.uPoswM,"poswiataMoc"),a(n.uPolysk,"polysk")}poz(t,e,i){return(t%bn*2*this.kol+2*Math.floor(t/bn)+e)*4+i}ust(t,e,i,n){this.tab[this.poz(t,e,i)]=n}wyslij(){this.tex.needsUpdate=!0}odsiej(t,e,i,n,r=1e9){let a=[],o=[],l=!1,c=new ti;for(let h of this.kaw){let f=!1,u=!1;for(let g of h.nry)e[g]>5e-4&&(f=!0,n[g]>.5&&(l=!0),i[g]&&(u=!0));if(!f||(c.center.set(h.b[0],h.b[1],h.b[2]),c.radius=h.b[3]+12,!t.intersectsSphere(c)))continue;let m=a[a.length-1],d=h.rm*r<4.2,_=d?h.ls:h.start,p=d?h.lc:h.count;if(m&&m.start+m.count===_?m.count+=p:a.push({start:_,count:p,materialIndex:0}),u)for(let g of h.nry)i[g]&&o.push({start:this.A.E[g].trk[0],count:this.A.E[g].trk[1],materialIndex:0})}this.rury.geometry.groups=a,this.tlum.geometry.groups=a,this.tlum.visible=l&&a.length>0,this.duch.geometry.groups=a,this.posw.geometry.groups=o,this.rury.visible=this.duch.visible=a.length>0,this.posw.visible=o.length>0}zwolnij(){for(let t of[this.rury,this.tlum,this.duch,this.posw])t.geometry.dispose();this.geo.dispose(),this.tex.dispose();for(let t of[this.mat,this.matT,this.matD,this.matP])t.dispose()}};function yg(s,t){let e=t[0]-s[0],i=t[1]-s[1],n=t[2]-s[2],r=Math.hypot(e,i,n);if(r+t[3]<=s[3])return s;if(r+s[3]<=t[3])return t.slice();let a=(r+s[3]+t[3])/2,o=(a-s[3])/r;return[s[0]+e*o,s[1]+i*o,s[2]+n*o,a]}var iu=4200,vg=1150,Gl=Math.PI/180,_i=(s,t,e)=>Math.min(e,Math.max(t,s)),wn=[0,-92,782],Mg=1735,Sg=930,nu=[[-430,430],[-240,110],[-75,1640]],eo=class{constructor(t,e){this.el=t,this.hak=e,this.kam=new qe(24,1,10,9e3),this.kam.matrixAutoUpdate=!1,this.kam.up.set(0,0,1),this.az=0,this.elw=0,this.cel=wn.slice(),this.W=this.H=1,this.mar={lewy:0,prawy:0,gora:0,dol:0},this.marC={...this.mar},this.lnS=0,this.lnC=null,this.kot=null,this.v={az:0,el:0,x:0,y:0},this.lot=null,this.pal=new Map,this.R=[1,0,0],this.U=[0,0,1],this.F=[0,1,0],this.P=[0,-iu,800],this.bezRuchu=!1,this.gestem=!1,this.licz(),this.nasl=[];let i=(n,r,a)=>{t.addEventListener(n,r,a),this.nasl.push(()=>t.removeEventListener(n,r,a))};i("pointerdown",n=>this.dol(n)),i("pointermove",n=>this.rusz(n)),i("pointerup",n=>this.gora(n)),i("pointercancel",n=>this.gora(n,!0)),i("lostpointercapture",n=>this.pal.has(n.pointerId)&&this.gora(n,!0)),i("pointerleave",()=>this.hak.najazd(null)),i("wheel",n=>this.kolko(n),{passive:!1}),i("contextmenu",n=>n.preventDefault()),i("dblclick",n=>n.preventDefault()),i("gesturestart",n=>n.preventDefault())}get skala(){return Math.exp(this.lnS)}get m(){return this.skala/this.calosc()}calosc(){let t=this.marC;return Math.max(.05,Math.min((this.H-t.gora-t.dol)*.93/Mg,(this.W-t.lewy-t.prawy)*.94/Sg))}srodekEkranu(){let t=this.mar;return[(t.lewy+this.W-t.prawy)/2,(t.gora+this.H-t.dol)/2]}wolne(){let t=this.marC;return[Math.max(60,this.W-t.lewy-t.prawy),Math.max(60,this.H-t.gora-t.dol)]}odleglosc(t=this.skala){return Math.hypot(iu*this.calosc()/t,vg)}licz(){let t=this.az*Gl,e=this.elw*Gl,i=Math.cos(t),n=Math.sin(t),r=Math.cos(e),a=Math.sin(e),o=this.skala,l=this.D=this.odleglosc(o),c=this.f=o*l,h=this.cel;this.R=[i,n,0],this.U=[-n*a,i*a,r],this.F=[-n*r,i*r,-a];let{R:f,U:u,F:m}=this;this.P=[h[0]-m[0]*l,h[1]-m[1]*l,h[2]-m[2]*l],[this.cx,this.cy]=this.srodekEkranu();let d=this.kam,_=Math.max(20,l-1900),p=l+2300;this.near=_,this.far=p,d.matrix.set(f[0],u[0],-m[0],this.P[0],f[1],u[1],-m[1],this.P[1],f[2],u[2],-m[2],this.P[2],0,0,0,1),d.matrixWorld.copy(d.matrix),d.matrixWorldInverse.copy(d.matrix).invert(),d.position.set(...this.P),d.matrixWorldNeedsUpdate=!1,d.projectionMatrix.set(2*c/this.W,0,1-2*this.cx/this.W,0,0,2*c/this.H,2*this.cy/this.H-1,0,0,0,-(p+_)/(p-_),-2*p*_/(p-_),0,0,-1,0),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}rzut(t,e,i,n){let{P:r,R:a,U:o,F:l}=this,c=t-r[0],h=e-r[1],f=i-r[2],u=c*l[0]+h*l[1]+f*l[2],m=this.f/Math.max(1,u);return n[0]=this.cx+(c*a[0]+h*a[1])*m,n[1]=this.cy-(c*o[0]+h*o[1]+f*o[2])*m,n[2]=u,n}zEkranu(t,e,i){let{P:n,R:r,U:a,F:o}=this,l=(t-this.cx)/this.f*i,c=-(e-this.cy)/this.f*i;return[0,1,2].map(h=>n[h]+r[h]*l+a[h]*c+o[h]*i)}glebokosc(t){let{P:e,F:i}=this;return(t[0]-e[0])*i[0]+(t[1]-e[1])*i[1]+(t[2]-e[2])*i[2]}przypnij(t,e,i,n){this.licz();let{R:r,U:a,F:o}=this,l=this.D+n,c=(e-this.cx)/this.f*l,h=-(i-this.cy)/this.f*l;for(let f=0;f<3;f++)this.cel[f]=t[f]-r[f]*c-a[f]*h-o[f]*n;this.licz()}granice(){let t=this.calosc();return[Math.log(t*.82),Math.log(Math.max(t*14,Math.min(t*75,42)))]}poz(t){let e=this.el.getBoundingClientRect();return[(t.clientX-e.left)*(this.W/(e.width||1)),(t.clientY-e.top)*(this.H/(e.height||1))]}dol(t){if(t.pointerType==="mouse"&&t.button>2)return;let e=this.poz(t);this.pal.set(t.pointerId,{x:e[0],y:e[1],x0:e[0],y0:e[1],t0:t.timeStamp,typ:t.pointerType,prz:t.button===1||t.button===2||t.shiftKey,cel:t.target});try{this.el.setPointerCapture(t.pointerId)}catch{}this.przerwij(),this.v={az:0,el:0,x:0,y:0},this.pal.size===1?(this.ruszone=!1,this.kotOb=null):(this.ruszone=!0,this.dwa=null),this.tOst=t.timeStamp}rusz(t){let e=this.poz(t),i=this.pal.get(t.pointerId);if(!i){t.pointerType!=="touch"&&this.hak.najazd(e,t);return}let n=e[0]-i.x,r=e[1]-i.y;if(!this.ruszone&&Math.hypot(e[0]-i.x0,e[1]-i.y0)<(i.typ==="touch"?9:4))return;if(!this.ruszone){this.ruszone=!0,i.x=e[0],i.y=e[1],this.el.classList.add("ciag"),this.hak.najazd(null),this.hak.poczatek();return}i.x=e[0],i.y=e[1];let a=Math.max(4,t.timeStamp-this.tOst);if(this.gestem=!0,this.pal.size===1)if(this.tOst=t.timeStamp,i.prz)this.hak.wlasny(),this.przesun(n,r),this.pred(a,0,0,n,r);else{let o=this.czulosc();this.obrot(-n*o,r*o),this.pred(a,-n*o,r*o,0,0)}else this.pal.size===2&&(this.palce(t.timeStamp),this.hak.wlasny());this.hak.zadanie()}czulosc(){return _i(205/Math.min(this.W,this.H),.2,.52)}pred(t,e,i,n,r){let a=Math.min(1,t/45),o=this.v;o.az+=(e/t-o.az)*a,o.el+=(i/t-o.el)*a,o.x+=(n/t-o.x)*a,o.y+=(r/t-o.y)*a}palce(t){let[e,i]=[...this.pal.values()],n=(e.x+i.x)/2,r=(e.y+i.y)/2,a=Math.max(20,Math.hypot(e.x-i.x,e.y-i.y)),o=Math.atan2(i.y-e.y,i.x-e.x),l=this.dwa;if(!l){let d=this.hak.punktPod(n,r);this.dwa={mx:n,my:r,r:a,k:o,p:d,dl:this.glebokosc(d)-this.D};return}let c=o-l.k;c>Math.PI&&(c-=2*Math.PI),c<-Math.PI&&(c+=2*Math.PI);let[h,f]=this.granice(),u=Math.log(a/l.r);(this.lnS<h&&u<0||this.lnS>f&&u>0)&&(u*=.25),this.lnS+=u,l.dl*=Math.min(1,Math.exp(-Math.abs(u)*1.2)),this.az+=c/Gl*.9;let m=Math.max(4,t-this.tOst);this.tOst=t,this.pred(m,0,0,n-l.mx,r-l.my),this.przypnij(l.p,n,r,l.dl),l.mx=n,l.my=r,l.r=a,l.k=o,this.lnC=null}gora(t,e){let i=this.pal.get(t.pointerId);if(i){this.pal.delete(t.pointerId);try{this.el.releasePointerCapture(t.pointerId)}catch{}if(this.pal.size){this.dwa=null,this.kotOb=null;for(let n of this.pal.values())n.x0=n.x,n.y0=n.y;return}this.el.classList.remove("ciag"),this.dwa=null,(t.timeStamp-this.tOst>90||this.bezRuchu)&&(this.v={az:0,el:0,x:0,y:0});{let n=this.v;n.az=_i(n.az,-.2,.2),n.el=_i(n.el,-.12,.12),n.x=_i(n.x,-2.2,2.2),n.y=_i(n.y,-2.2,2.2)}if(!this.ruszone&&!e&&t.timeStamp-i.t0<650){this.v={az:0,el:0,x:0,y:0};let n=this.ostKlik,r=[i.x0,i.y0],a=n&&t.timeStamp-n.t<340&&Math.hypot(n.p[0]-r[0],n.p[1]-r[1])<26;this.ostKlik=a?null:{t:t.timeStamp,p:r},t.button!==2&&this.hak.klik(r,i.typ,a,i.cel)}this.hak.zadanie()}}kolko(t){t.preventDefault();let e=this.poz(t),i=t.deltaY*(t.deltaMode===1?32:t.deltaMode===2?400:1);i=_i(i,-240,240)*(t.ctrlKey?.0085:.00165),this.lot&&this.przerwij(),this.hak.wlasny();let[n,r]=this.granice(),a=this.kot,o=performance.now();if(this.lnC=_i((this.lnC??this.lnS)-i,n,r),this.v.x=this.v.y=0,!a||o-a.t>420||Math.hypot(a.sx-e[0],a.sy-e[1])>10){let l=this.hak.punktPod(e[0],e[1]);this.kot={p:l,sx:e[0],sy:e[1],dl:this.glebokosc(l)-this.D,t:o}}else a.t=o;this.gestem=!0,this.bezRuchu&&(this.krok(1e4),this.skok=!0),this.hak.zadanie()}przesun(t,e){let i=this.skala,{R:n,U:r}=this;for(let a=0;a<3;a++)this.cel[a]-=(n[a]*t-r[a]*e)/i;this.licz()}obrot(t,e){if(!this.kotOb){let r=this.hak.osObrotu(),a=this.rzut(r[0],r[1],r[2],[]);this.kotOb={p:r,sx:a[0],sy:a[1],dl:this.glebokosc(r)-this.D}}let i=this.elw+e;i>78&&(i=this.elw+e*Math.max(0,(90-this.elw)/24)),i<-78&&(i=this.elw+e*Math.max(0,(90+this.elw)/24)),this.elw=_i(i,-88,88),this.az=this.az+t;let n=this.kotOb;n.dl*=Math.exp(-(Math.abs(t)+Math.abs(e))/14),this.przypnij(n.p,n.sx,n.sy,n.dl)}przerwij(){let t=this.lot;this.lot=null,this.lnC=null,this.kot=null,t&&t.ok(!1)}lec(t,e){let i={az:this.az,el:this.elw,cel:this.cel.slice(),w:1/this.skala},n=t.az==null?0:((t.az-i.az+540)%360+360)%360-180,r={az:i.az+n,el:t.el??i.el,cel:t.cel||i.cel,w:1/(t.skala||this.skala)};if(this.przerwij(),this.v={az:0,el:0,x:0,y:0},this.kotOb=null,this.bezRuchu||e===0)return this.az=r.az,this.elw=r.el,this.cel=r.cel.slice(),this.lnS=-Math.log(r.w),this.skok=!0,this.licz(),this.hak.zadanie(),Promise.resolve(!0);let a=Math.hypot(...r.cel.map((_,p)=>_-i.cel[p]))*.001,o=i.w,l=r.w,c=1.25,h=c*c,f=h*h,u,m;if(a<1e-4)u=Math.log(l/o)/c,m=_=>[_,o*Math.exp(c*_*u)];else{let _=(l*l-o*o+f*a*a)/(2*o*h*a),p=(l*l-o*o-f*a*a)/(2*l*h*a),g=Math.log(Math.sqrt(_*_+1)-_);u=(Math.log(Math.sqrt(p*p+1)-p)-g)/c,m=T=>{let M=T*u;return[o/(h*a)*(Math.cosh(g)*Math.tanh(c*M+g)-Math.sinh(g)),o*Math.cosh(g)/Math.cosh(c*M+g)]}}let d=e||_i(520+330*Math.abs(u)+3.2*Math.abs(n),620,1900);return new Promise(_=>{this.lot={A:i,b:r,f:m,t:0,T:d,ok:_},this.hak.zadanie()})}krok(t){let e=!!this.skok;this.skok=!1;let i=this.mar,n=this.marC;for(let r in n)if(i[r]!==n[r]){let a=this.bezRuchu?1:1-Math.exp(-t/110);i[r]+=(n[r]-i[r])*a,Math.abs(n[r]-i[r])<.3&&(i[r]=n[r]),e=!0}if(this.lot){let r=this.lot;r.t=Math.min(1,r.t+t/r.T);let a=r.t,o=a<.5?8*a*a*a*a:1-Math.pow(-2*a+2,4)/2,l=.35*(a*a*(3-2*a))+.65*o,[c,h]=r.f(l);this.az=r.A.az+(r.b.az-r.A.az)*l,this.elw=r.A.el+(r.b.el-r.A.el)*l;for(let f=0;f<3;f++)this.cel[f]=r.A.cel[f]+(r.b.cel[f]-r.A.cel[f])*c;this.lnS=-Math.log(h),e=!0,r.t>=1&&(this.az=((r.b.az+180)%360+360)%360-180,this.elw=r.b.el,this.cel=r.b.cel.slice(),this.lnS=-Math.log(r.b.w),this.lot=null,r.ok(!0))}else{if(this.lnC!=null){let r=this.lnC-this.lnS,a=1-Math.exp(-t/62),o=this.kot,l=r*a;Math.abs(r)<.0012&&(l=r,this.lnC=null),this.lnS+=l,o&&(o.dl*=Math.exp(-Math.abs(l)*1.3),this.przypnij(o.p,o.sx,o.sy,o.dl)),e=!0}if(!this.pal.size){let r=this.v,a=Math.exp(-t/290);Math.abs(r.az)+Math.abs(r.el)>.0035?(this.obrot(r.az*t,r.el*t),e=!0):r.az=r.el=0,Math.abs(r.x)+Math.abs(r.y)>.012?(this.przesun(r.x*t,r.y*t),e=!0):r.x=r.y=0,r.az*=a,r.el*=a,r.x*=a,r.y*=a;let[o,l]=this.granice();if(this.lnC==null){let h=Math.log(this.calosc()),f=this.lnS<h?h:this.lnS>l?l:null;if(f!=null){let u=1-Math.exp(-t/90);this.lnS+=(f-this.lnS)*u,Math.abs(f-this.lnS)<.001?this.lnS=f:e=!0}}let c=_i((this.m-1.02)/1.1,0,1);for(let h=0;h<3;h++){let f=wn[h]+(nu[h][0]-wn[h])*c,u=wn[h]+(nu[h][1]-wn[h])*c,m=this.cel[h],d=_i(m,f,u);if(Math.abs(d-m)>.05){let _=1-Math.exp(-t/150);this.cel[h]+=(d-m)*_,Math.abs(d-this.cel[h])<.3&&(this.cel[h]=d),e=!0}}}}return this.licz(),e}wRuchu(){return!!this.lot||this.lnC!=null||this.pal.size&&this.ruszone||Math.abs(this.v.az)+Math.abs(this.v.el)+Math.abs(this.v.x)+Math.abs(this.v.y)>.004}rozmiar(t,e){let i=this.m,n=this.W<=1;this.W=Math.max(1,t),this.H=Math.max(1,e),n||!isFinite(i)||i<=0?(this.lnS=Math.log(this.calosc()),this.cel=wn.slice()):this.lnS=Math.log(i*this.calosc()),this.licz()}margines(t,e){let i=this.m;Object.assign(this.marC,t),(e||this.bezRuchu)&&Object.assign(this.mar,this.marC),i<1.12&&!this.lot?this.lnC=Math.log(this.calosc()*Math.max(1,i)):this.lot,this.hak.zadanie()}zwolnij(){for(let t of this.nasl)t()}},Vl={cel:wn};var ou=".996",io=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),bg=[[/^(macica|jajnik|jajowod|szyjka-mac)/,1],[/serc|przedsion|komory|pien-pluc|nerka/,1],[/^pluc/,.06],[/krezk|wiezadlo-szer|siec/,.035],[/watrob/,.17],[/zolad/,.2],[/jelit/,.1],[/okrezn|tasm|wyrost/,.16],[/grasic/,.1],[/sledz|trzust|dwunast|pecherz|przelyk|odbyt/,.3],[/nadnercz|jadro|najadrz|jajnik|macic|przewod|moczow|nasien|prostat/,.55],[/praci|cewk|pochw|jajowod/,.34]],wg=/^(jadro|najadrze|pracie|prostata|pecherzyk-nas|nasieniowod|cewka-moczowa|moszna)/,Vs=/^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka|zeby|chrzastka-nos|malzowina-uszna)/,no=/^(kreg-c|krazki-sz|zuchwa|kosc-gnykowa|chrzastka-(tarcz|pierszcz|piersc|nalewk)|tchawica|krtan)/,Hl=/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz|obojczyk)/,Ag=/^(kreg|krazki)/,Wl=/^(serc|komory|przedsion|pien-pluc|pluc|watrob|zolad|sledz|jelit|okrezn|krezk|dwunast|trzust|nerka|nadner|przelyk|grasic|pecherz|tasmy|odbyt|wyrost|przewod|moczow|zyla)/,Tg=/^(zolad|jelit|okrezn|krezk|tasmy|watrob|pecherzyk|wyrost)/,Hs=/^(kosc-(ramienna|promieniowa|lokciowa|lodeczkowata|ksiezycowata|trojgraniasta|grochowata|czworoboczna|glowkowata|haczykowata|srodrecza)|paliczek-reki)/,Eg=[[/^t-(przednia|tylna)-mozgu$|^t-laczaca-przednia$/,[[/^namiot/,0],["M",1],["!mozg",0],[Vs,.05],[no,.35]]],[/^t-(srodkowa-mozgu|naczyniowkowa)$/,[[/^namiot/,0],["M",1],[Vs,.05]]],[/^(t-podstawna|t-laczaca-tylna|t-(gorna|dolna-przednia|dolna-tylna)-mozdzku|t-blednika|gg-do-mostu|kolo-tetnicze-mozgu)$/,[[/^namiot/,0],["M",1],[Vs,.045],[no,.06],["U",["kg","klatka","brzuch","miednica","kd"]],[/./,0]]],[/^(t-rdzeniowa|gg-rdzeniowe|g-rdzeniowa)/,[["M",1],[Vs,.05],[Ag,.1],[no,.05],[Hl,.06],[Wl,0]]],[/^t-oczna$|srodkowa-siatkowki|^t-lzowa|rzeskowe|nadoczodolowa|^t-sitowa|powiekowe|nadbloczkowa|grzbietowa-nosa|oponowa-przednia|^gg-miesniowe$/,[["S",0],["T",.12],["!oko",0],["M",0],[/^(kosc-(czolowa|jarzmowa|nosowa|lzowa|ciemieniowa)|malzowina|zeby|zuchwa)/,.06],[/^(szczeka|kosc-(sitowa|klinowa|skroniowa|potyliczna|podniebienna)|lemiesz|malzowina)/,.07]]],[/wiencowa|miedzykomorowa|^g-okalajaca$|^aorta-wstepujaca$|^pien-plucny$/,[["T",.22],["P",["pien-plucny","t-plucna-prawa","t-plucna-lewa"]],[Hl,.05],[/^(watrob|zolad)/,.05]]],[/^t-plucna/,[["T",.3],[Hl,.05],[/^(komory|przedsion)/,.22],[/^pluc/,.12]]],[/^aorta-piersiowa|^gg-(przelykowe|oskrzelowe|srodpiersiowe|osierdziowe)$|miedzyzebrow|podzebrow|przeponowe-gorne|grzbietowa$/,[[/^(serc|komory|przedsion|pien-pluc|zyla-glowna-g)/,.05]]],[/^luk-aorty$|^pien-ramienno/,[[/^(rekojesc|trzon-mostka|chrzastka-zebrowa-[123]$|obojczyk)/,.07]]],[/macicz|jajnik|pecherzow|pepkow|odbytnicza-srodkowa/,[["T",.5],["U",["kg"]],[Hs,0],[/^(kosc-krzyzowa|krazki-ledz|odbytn|okrezn|jelit)/,.09]]],[/^(aorta-brzuszna|tt-ledzwiowe|t-krzyzowa|t-nadnerczowa|t-nerkowa|t-jadrowa)/,[["U",["kg"]],[Hs,0],[Tg,.04]]]],su={kg:[["T",.5],[Wl,0]],kd:[["T",.5],["U",["kg"]],[Hs,0],[Wl,0]],miednica:[["T",.6],["U",["kg"]],[Hs,0]],brzuch:[["U",["kg"]],[Hs,0]]},Rg=s=>(s.g==="kosc"||s.g==="chrzastka")&&s.mat!=="zab"&&!Vs.test(s.id)&&!no.test(s.id),Cg=[[/sledzion|zoladkowe-krot/,/sledz/],[/watrobow/,/watrob/],[/pecherzykow/,/pecherzyk-z/],[/zoladkow/,/zolad/],[/trzustk|zoladkowo-dwun/,/trzust|dwunast/],[/krezkowa-gorna|jelita/,/jelit/],[/okrez|krezkowa-dolna|esicz/,/okrezn/],[/wyrostk/,/wyrost/],[/odbytn/,/odbyt/],[/nadnercz/,/nadnercz/],[/nerkow/,/nerka/],[/jadrow|dzwigacz/,/jadro|najadrz|jajnik/],[/^t-pecherzowa|gg-pecherz|pepkow/,/pecherz-m/],[/nasieniow|macicz/,/nasien|macic|jajowod/],[/pracia|cewk/,/praci|cewk/],[/tarczow/,/tarczyc/],[/przelyk/,/przelyk/],[/oskrzel/,/pluc|oskrz|tchaw/],[/grasic/,/grasic/],[/przepon/,/przepon/],[/^t-jezyk|grzbietowe-jez|gleboka-jez|podjezyk/,/jezyk|podjezyk/],[/krtan/,/krtan/]],Pg=/^(komory|przedsion|pien-pluc|nerka|macica|szyjka-mac|jajnik|jajowod)/,zg=[[/^pluc/,.3],[/^(tchaw|krta|oskrz|nalewk|naglosn)/,1],[/serc|przedsion|komory|pien-pluc|nerka/,.1],[/krezk|jelit|okrezn|zolad|watrob|sledz|trzust|dwunast|pecherz/,.05]],Ig=s=>{if(s.g==="mozg"||s.g==="oko")return 1;for(let[t,e]of bg)if(t.test(s.id))return e;return .5},ru=$a+Ja,Lg="{float soB=uSkK.y*vSt.x;if(soB>.004){kolor=mix(kolor,oswietl(vec3(.60,.33,.235)*mix(.72,1.,vSw.x),N,V,vSw.x,vSw.y,.52,.035,vec3(.42,.07,.03),.30),min(1.,soB*1.6));alfa=max(alfa*uSkK.x,soB);}else alfa*=uSkK.x;}if(alfa<.004)discard;",Dg="alfa=1.;",Ng=`if(!gl_FrontFacing)discard;float soT0=vNt>.5?1.:soczewka(vPk);if(vSt.x*soT0<${ou})discard;`,kg=`float soT=vNt>.5?1.:soczewka(vPk);if(vSt.x<.99)soT=mix(.40,1.,soT);if(vSt.x*soT>=${ou}||vSt.x<.004)discard;`,au=(s,t)=>(s.fragmentShader=s.fragmentShader.replace("void main(){","void main(){"+t),s),Ug="float soW=alfa*(vSt.x>.99?mix(.17,1.,soT):soT);{float soF=1.-abs(dot(normalize(N),normalize(vPk)));float soG=uSzklo*(.05+.95*soF*soF*soF)*min(1.,alfa*3.);alfa=max(soW,max(soG*(1.-soW),0.));}if(alfa<.012)discard;",so=class{constructor(t,e){this.socz=t,this.pelne=new Ie,this.szklo=new Ie,this.skora=new Ie,this.gleb=new Ie;for(let n of[this.pelne,this.szklo,this.skora,this.gleb])n.matrixWorldAutoUpdate=!1;let i=n=>({uniformy:t.u,frag:ru,alfa:n});this.M1=Bs(Gs,{motyw:e,wstawki:i(Dg)}),this.M2=Bs(Gs,{motyw:e,wstawki:i(Ug),przezroczyste:!0,tekstura:this.M1.wspolne&&this.M1.wspolne.tSzum&&this.M1.wspolne.tSzum.value}),this.uSk={value:new Yt(1,0)},this.M3=Bs(Gs,{motyw:e,wstawki:{uniformy:{uSkK:this.uSk},frag:"uniform vec2 uSkK;",alfa:Lg},tekstura:this.M1.wspolne&&this.M1.wspolne.tSzum&&this.M1.wspolne.tSzum.value}),this.paczki=[],this.war={skora:1,miesnie:1,kosci:1,narzady:1,zyly:0},this.gl=.75,this.plec="m",this.mSk=1,this.aSk=-1,this.trojkaty=0,this.zenskie=new Set,this.matG=new Ce({glslVersion:Be,uniforms:{...t.u,uAl:{value:null},uZ:{value:new Yt(1,2)}},side:Fe,vertexShader:"precision highp float;in vec3 position;in float aNr;uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uAl;out vec3 vPk;out float vA;out float vT;void main(){vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vec2 q=texelFetch(uAl,ivec2(int(aNr+.5),0),0).rg;vA=q.x;vT=q.y;gl_Position=vA<.6?vec4(2.,2.,2.,1.):projectionMatrix*c;}",fragmentShader:`precision highp float;in vec3 vPk;in float vA;in float vT;out vec4 w;uniform vec2 uZ;${ru}void main(){if(vT<.5&&soczewka(vPk)<.5)discard;float z=clamp((-vPk.z-uZ.x)/(uZ.y-uZ.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e-=e.yzz*vec3(1./255.,1./255.,0.);w=vec4(e,1.);}`})}dodaj(t,e){let i=t.geo=Fl(Gs,t);{let v=i.attributes.aSw;if(v){for(let T of t.obiekty)if(T.id==="skora-krocze"&&T.plec==="k")for(let M=T.w[0];M<T.w[0]+T.w[1];M++)v.array[4*M]+=(236-v.array[4*M])*.85,v.array[4*M+1]+=(150-v.array[4*M+1])*.6,v.array[4*M+2]=128}}let n=i.userData.maty,r=new Set(t.obiekty.filter(v=>v.g==="skora").map(v=>v.mat)),a=(v,T,M)=>{let w=new ye;for(let x in v.attributes)w.setAttribute(x,v.attributes[x]);w.setIndex(v.index),w.groups=M,w.boundingSphere=new ti(new X(0,-90,780),1400);let A=new me(w,T);return A.frustumCulled=!1,A.matrixAutoUpdate=!1,A},o=i.groups.map(v=>({...v})),l=this.M1.lista(t),c=this.M2.lista(t);for(let v of l)au(v,Ng),v.side===Pe&&(v.fragmentShader=v.fragmentShader.replace("if(!gl_FrontFacing)discard;",""));for(let v of c)au(v,kg),v.transparent=!0,v.depthWrite=!1,v.side=Pe;let h={d:t,nazwa:e,wiek:0,s1:this.M1.stan(t),s2:this.M2.stan(t),alfa:new Float32Array(t.obiekty.length).fill(-1),cel:new Float32Array(t.obiekty.length),kula:t.obiekty.map(v=>v.b),mi:t.obiekty.map(v=>n.indexOf(v.mat)),sk:t.obiekty.map(v=>v.g==="skora")};h.siat=a(i,l,[]),this.pelne.add(h.siat);let f=o.filter(v=>r.has(n[v.materialIndex]));if(f.length){let v=this.M3.lista(t);for(let T of f){let M=v[T.materialIndex];M.polygonOffset=!0}this.matSk=f.map(T=>v[T.materialIndex]),this.M3.stan(t),h.s3=this.M3.stan(t),h.sko=a(i,v,f),this.skora.add(h.sko),h.sko0=a(i,v,f),h.sko0.renderOrder=-1,h.sko0.onBeforeRender=(T,M,w,A,x)=>{x.colorWrite=!1,x.depthWrite=!0},h.sko.onBeforeRender=(T,M,w,A,x)=>{x.colorWrite=!0,x.depthWrite=!1,x.depthFunc=Oi},this.skora.add(h.sko0),this.sko0=h.sko0;for(let T of f){let M=v[T.materialIndex];M.transparent=!0,M.depthWrite=!1}}let u=(v,T,M,w,A)=>{A.colorWrite=!1,A.depthWrite=!0},m=(v,T,M,w,A)=>{A.colorWrite=!0,A.depthWrite=!1,A.depthFunc=Oi};h.sz=[0,1,2,3,4].map(v=>{let T=a(i,c,[]);return T.renderOrder=v+1,T.onBeforeRender=v===0||v===2?u:m,this.szklo.add(T),T});let d=t.obiekty.map(v=>v.g==="mozg"||v.g==="oko"||Pg.test(v.id)),_=h.al=new ai(new Uint8Array(2*t.obiekty.length),t.obiekty.length,1,li);_.unpackAlignment=1,h.nt=d,d.forEach((v,T)=>{_.image.data[2*T+1]=v?255:0,h.s1.ustaw(T,{nt:v}),h.s2.ustaw(T,{nt:v})}),h.s1.odswiez(),h.s2.odswiez(),_.needsUpdate=!0;let p=new ye;p.setAttribute("position",i.attributes.position),p.setAttribute("aNr",new le(t.nr,1)),p.setIndex(i.index),p.groups=[];let g=new me(p,[this.matG]);g.frustumCulled=!1,g.matrixAutoUpdate=!1,g.onBeforeRender=()=>{this.matG.uniforms.uAl.value=_,this.matG.uniformsNeedUpdate=!0},this.gleb.add(g),h.sg=g,this.trojkaty+=t.idx.length/3;for(let v of t.obiekty)v.plec==="k"&&this.zenskie.add(v.id);return this.paczki.push(h),this.kc&&(this.kc=!1,this.kosciCale(!0)),t.poz=t.nor=t.ao=null,this.przelicz(),h}uklad(t,e){this.ukl=t,this.bezPnia=!!e;for(let i of this.paczki)for(let n of i.d.obiekty)n.kr=void 0;this.przelicz()}waga(t){let e=this.waga0(t);if(!this.sc||!e)return e;let i=this.zasada(t);return i==="w"?Math.max(e,.5):i==null?e:e*i}zasada(t){if(t.mnN===this.scNr)return t.mn;t.mnN=this.scNr;let{reg:e,str:i}=this.sc,n=null;for(let[r,a]of e)if(!(r==="T"||r==="S"||r==="P"||r==="U")){if(r==="!oko"){if(t.g==="oko"&&t.str!=="S"&&i!=="S"&&t.str!==i){n=a;break}continue}if(r==="M")t.g==="mozg"&&(n=a);else if(r==="!mozg"){if(t.g==="mozg"&&t.str!=="S"&&i!=="S"&&t.str!==i){n=a;break}}else if((t.g!=="mozg"||t.id[0]==="n")&&r.test(t.id)){n=a;break}}return t.mn=n}waga0(t){if(this.bezPnia&&t.id==="pien-plucny")return 0;let e=this.gl,i=this.war,n=1-io(.27,.48,e),r=1-io(.52,.73,e),a=1-io(.77,.98,e),o=this.plec==="k";if(t.plec&&t.plec!==this.plec||o&&t.plec!=="k"&&t.g!=="zenskie"&&(this.zenskie.has(t.id)||wg.test(t.id)))return 0;switch(t.g){case"skora":return i.skora;case"miesien":case"sciegno":return(t.gleb>1?r:n)*i.miesnie;case"chrzastka":if(t.gleb<2)return n*i.miesnie;case"kosc":return a*i.kosci;case"oko":return Math.min(1,i.narzady)*a*(this.oczy||i.narzady>1?1:1-io(.04,.22,e));case"zyla":return a*(i.zyly||0);case"zenskie":if(this.plec!=="k")return 0;default:{let l=t.kr;if(l==null){let h=this.ukl==="o"&&zg.find(([f])=>f.test(t.id));l=t.kr=h?h[1]:Ig(t)}let c=i.narzady;return l<.5&&this.wazny&&this.wazny.test(t.id)&&(l=.5),a*(c<=1?c*l:l+(Math.min(2,c)-1)*(1-l))}}}scena(t,e,i){let n=t&&(Eg.find(([c])=>c.test(t))||su[i]&&[null,su[i]]),r=n?t+e:null;if(r===(this.scK||null))return;this.scK=r,this.scNr=(this.scNr||0)+1,this.sc=n?{reg:n[1],str:e}:null,this.mozg=!!(n&&n[1].some(c=>c[0]==="M"));let a=n&&n[1].find(c=>c[0]==="T");this.tlumK=a?a[1]:1,this.bezSocz=!!(n&&n[1].some(c=>c[0]==="S"));let o=n&&n[1].find(c=>c[0]==="P");this.tloN=o?o[1]:null;let l=n&&n[1].find(c=>c[0]==="U");this.bezOk=l?l[1]:null,this.przelicz()}kosciCale(t){if(t!==!!this.kc){this.kc=t;for(let e of this.paczki)e.d.obiekty.forEach((i,n)=>{Rg(i)&&(e.al.image.data[2*n+1]=t?255:0,e.s1.ustaw(n,{nt:t}),e.s2.ustaw(n,{nt:t}))}),e.s1.odswiez(),e.s2.odswiez(),e.al.needsUpdate=!0}}narzadDla(t){let e=t&&Cg.find(([n])=>n.test(t)),i=e?e[1]:null;i!==(this.wazny||null)&&(this.wazny=i,this.przelicz())}przelicz(){for(let t of this.paczki)t.d.obiekty.forEach((e,i)=>{t.cel[i]=this.waga(e)});this.zmiana=!0}krok(t,e){if(!this.zmiana)return!1;let i=e?1:1-Math.exp(-t/95),n=!1;for(let r of this.paczki){let a=!1;if(r.gotowe)r.wiek+=t;else if(!e){n=!0;continue}for(let o=0;o<r.cel.length;o++){let l=r.alfa[o],c=r.cel[o];l!==c&&(l<0&&(l=0),l+=(c-l)*(r.wiek<900?Math.min(i,t/420):i),Math.abs(c-l)<.004?l=c:n=!0,r.alfa[o]=l,a=!0,r.s1.ustaw(o,{alfa:l}),r.s2.ustaw(o,{alfa:l}),r.s3&&r.s3.ustaw(o,{alfa:l}),r.al.image.data[2*o]=Math.round(l*255))}a&&(r.s1.odswiez(),r.s2.odswiez(),r.s3&&r.s3.odswiez(),r.al.needsUpdate=!0)}return this.zmiana=n,!0}odsiej(t,e){let i=this.socz.lista,n=[],r=[],a=i.length>40?Math.ceil(i.length/40):1;if(this.socz.sila>.002)for(let h=0;h<i.length;h+=a){let f=i[h];f.sila<.002||(t.rzut(f.x,f.y,f.z,r),n.push([r[0],r[1],f.R+(a>1?f.R*.5:0),r[2]+4]))}let o=new ti,l=this.socz.sila>.002||this.waga({g:"kosc"})<.996,c=0;for(let h of this.paczki){if(!h.gotowe){h.siat.visible=h.sg.visible=!1;for(let d of h.sz)d.visible=!1;h.sko&&(h.sko.visible=!1);continue}h.sko&&(h.sko.visible=!0);let f=[[],[],[]],u=[],m=0;for(let d=0;d<h.alfa.length;d++){let _=h.alfa[d];if(_<.004||h.sk[d])continue;let p=h.kula[d],g=h.d.obiekty[d];o.center.set(p[0],p[1],p[2]),o.radius=p[3];let v=e.intersectsSphere(o);if(_>=.996&&v&&(l||this.mozg||g.g!=="mozg")){let x=u[u.length-1],y=x?g.t[0]-x.start-x.count:0;x&&y>=0&&y<=m&&x.materialIndex===h.mi[d]?x.count=g.t[0]+g.t[1]-x.start:u.push({start:g.t[0],count:g.t[1],materialIndex:h.mi[d]})}if(!v)continue;let T=_<.996;if(!T&&n.length){t.rzut(p[0],p[1],p[2],r);let x=p[3]*t.f/Math.max(1,r[2]),y=r[2]-p[3];for(let R of n)if(y<R[3]&&Math.hypot(r[0]-R[0],r[1]-R[1])<x+R[2]){T=!0;break}}if(!T)continue;let M=g,w=f[_<.06?2:_<.25?1:0],A=w[w.length-1];A&&A.start+A.count===M.t[0]&&A.materialIndex===h.mi[d]?A.count+=M.t[1]:w.push({start:M.t[0],count:M.t[1],materialIndex:h.mi[d]})}h.siat.geometry.groups=u,h.siat.visible=u.length>0,h.sg.geometry.groups=u.map(d=>({start:d.start,count:d.count,materialIndex:0})),h.sg.visible=u.length>0,h.sz.forEach((d,_)=>{let p=f[_>>1];d.geometry.groups=p,d.visible=p.length>0,c+=p.length})}if(this.jestSzklo=c>0,this.sko0){this.sko0.visible=this.uSk.value.y>.004;let h=t.near,f=t.far,u=-6*h*f/((f-h)*t.D*t.D)*16777216;for(let m of this.matSk)m.polygonOffsetUnits=this.sko0.visible?u:0,m.polygonOffsetFactor=0}}motyw(...t){this.M1.motyw(...t),this.M2.motyw(...t),this.M3.motyw(...t)}zwolnij(){for(let t of[this.pelne,this.szklo,this.skora,this.gleb])t.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material)for(let i of[].concat(e.material))i.dispose()});for(let t of this.paczki)t.al.dispose(),t.d.geo.dispose();this.matG.dispose()}};var ro=class{constructor(){this.rt=new ze(4,4,{minFilter:re,magFilter:re,depthBuffer:!0,generateMipmaps:!1}),this.w=this.h=0,this.nr=0}rozmiar(t,e){let i=Math.min(1,300/Math.max(t,e));this.w=Math.max(8,Math.round(t*i)),this.h=Math.max(8,Math.round(e*i)),this.rt.setSize(this.w,this.h),this.buf=new Uint8Array(this.w*this.h*4),this.jest=!1}async licz(t,e,i,n){let r=++this.nr,a=[Math.max(i.near,i.D-1300),i.D+1300],o=n.u.uSoczE.value.clone();e.matG.uniforms.uZ.value.set(a[0],a[1]),n.u.uSoczE.value.set(this.w,this.h);let l=t.getClearColor(new Qt),c=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(),t.render(e.gleb,i.kam),t.setRenderTarget(null),t.setClearColor(l,c),n.u.uSoczE.value.copy(o);let h=new Uint8Array(this.buf.length);try{await t.readRenderTargetPixelsAsync(this.rt,0,0,this.w,this.h,h)}catch{return!1}return r!==this.nr?!1:(this.buf=h,this.z=a,this.W=i.W,this.H=i.H,this.jest=!0,!0)}w_(t,e){if(!this.jest)return 1/0;let i=Math.floor(t/this.W*this.w),n=this.h-1-Math.floor(e/this.H*this.h);if(i<0||n<0||i>=this.w||n>=this.h)return 1/0;let r=(n*this.w+i)*4,a=this.buf;return a[r+3]?this.z[0]+(a[r]/255+a[r+1]/65025+a[r+2]/16581375)*(this.z[1]-this.z[0]):1/0}zwolnij(){this.rt.dispose()}};var Fg="vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}",ao=class{constructor(){this.scena=new Ie,this.scena.matrixWorldAutoUpdate=!1;let t=this.u={uA:{value:new X},uB:{value:new X},uS:{value:new ce(.5,.5,1,1)},uP:{value:new X},uPm:{value:.2},uC:{value:.5},uZ:{value:1},uPc:{value:0}},e=new ye;e.setAttribute("position",new le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m1=new Ce({glslVersion:Be,uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;in vec2 v;out vec4 w;uniform vec3 uA,uB;uniform vec4 uS;uniform float uPc;${Fg}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=(v-uS.xy)*uS.zw;float r=length(d*vec2(1.,.82));float k=exp(-r*r*2.1);vec3 c=mix(uB,uA,k);c*=1.-uPc;w=vec4(sr(c)+(h(gl_FragCoord.xy)-.5)/200.,1.);}`});let i=new me(e,this.m1);i.frustumCulled=!1,i.renderOrder=0;let n=new xn(1700,1700);this.m2=new Ce({glslVersion:Be,uniforms:t,transparent:!0,depthWrite:!1,depthTest:!1,side:Fe,vertexShader:"precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(position.x,position.y-70.,-80.,1.);}",fragmentShader:"precision highp float;in vec2 v;out vec4 w;uniform vec3 uP;uniform float uPm,uC,uZ,uPc;void main(){float r=length(v);vec2 q=vec2((abs(v.x)-92.)/72.,(v.y+36.)/150.);float ci=uC*(.72*exp(-dot(q,q)*1.35)+.42*exp(-r*r/68000.));float a=atan(v.y,v.x)*57.29578;float px=fwidth(r)+.001;float ob=smoothstep(1.6*px+.8,0.,abs(r-372.))+.5*smoothstep(1.3*px+.5,0.,abs(r-404.));float k=abs(fract(a/10.+.5)-.5)*10.*r/57.3,k9=abs(fract(a/90.+.5)-.5)*90.*r/57.3;float kr=smoothstep(px*1.2+.7,0.,k)*step(380.,r)*step(r,397.)*.75+smoothstep(px*1.4+1.5,0.,k9)*step(380.,r)*step(r,424.);float po=.10*exp(-r*r/210000.);float al=uPm*(ob+kr)+po*uPm*2.;al*=uZ;ci*=uZ;float A=al+ci*(1.-al);w=vec4(uP*al/max(A,1e-4),A*(1.-uPc));}"});let r=this.pod=new me(n,this.m2);r.frustumCulled=!1,r.renderOrder=1;for(let a of[i,r])a.matrixAutoUpdate=!1,this.scena.add(a)}motyw(t,e=t,i=0){let n=(a,o=l=>l)=>{let l=ss(t[a]),c=ss(e[a]);return l.map((h,f)=>o(h+(c[f]-h)*i))},r=a=>t[a]+(e[a]-t[a])*i;this.u.uA.value.set(...n("tloA")),this.u.uB.value.set(...n("tloB")),this.u.uP.value.set(...n("podloga",a=>Math.pow(a,1/2.2))),this.u.uPm.value=r("podlogaMoc")*3.2,this.u.uC.value=r("cien")}ustaw(t){let e=t.m,i=Math.min(1,Math.max(0,(3-e)/1.4));this.u.uZ.value=i*i*(3-2*i),this.pod.visible=i>.01&&t.elw>-8;let n=Math.max(t.W,t.H)/Math.min(t.W,t.H);this.u.uS.value.set(t.cx/t.W,1-t.cy/t.H+.04,t.W>t.H?1.25*n*.72:1.25,t.W>t.H?1.25*.9:1*n*.72)}zwolnij(){this.m1.dispose(),this.m2.dispose(),this.scena.traverse(t=>t.geometry&&t.geometry.dispose())}};var Ve=11,He=(s,t,e)=>Math.min(e,Math.max(t,s)),Ws=[20,34,54,80,112,150,195,245,300],Og=[0,-15,15,-32,32,-52,52,-76,76,-104,104,-136,136].map(s=>[s,Math.abs(s)*.27]),oo=class{constructor(t,e){this.S=e,this.el=document.createElement("div"),this.el.className="a3d-nap",this.pl=document.createElement("canvas"),this.pl.className="a3d-linie",this.c=this.pl.getContext("2d"),t.append(this.pl,this.el),this.m=new Map,this.tryb=!0,this.zak=null,this.t=1e9,this.o=[0,0,0],this.q=[0,0,0,0],this.lista=[],this.pusto=!0}rozmiar(t,e,i){this.mas=null,this.W=t,this.H=e,this.d=Math.min(i,2.5),this.pl.width=Math.round(t*this.d),this.pl.height=Math.round(e*this.d),this.t=1e9}wyczysc(){for(let t of this.m.values())t.e.remove();this.m.clear(),this.lista.length=0,this.zestaw=null,this.gen=null,this.kx={},this.t=1e9}odswiez(){let t=this.tryb==="numerki";for(let e of this.m.values())e.tekst=null,!!e.kolumna===t&&(e.a=e.cel=0,e.st=0,e.zmien=null,e.kolumna=!t);this.t=1e9}tresc(t,e=t.st){let i=this.S,n=!!(this.zak&&this.zak(t.id,t.str)),r=this.tryb==="numerki",a=n?"?":r?String(i.numer(t.id,t.str)):ql(i.nazwa(t.id,t.str)),o="a3d-n"+(n?" zak":r?" num":"")+(t.akt?" akt":"")+(t.rodz?" rodz":"")+(t.p>2&&!t.akt?" m2":"")+(e<0?" pr":"")+(t.tlo&&!r&&!n?" tlo":"");if(a!==t.tekst&&(t.e.textContent=a,t.tekst=a,t.w=0),o!==t.kl){let l=t.wid_;t.e.className=o+(l?" w":""),(!t.kl||lu(o)!==lu(t.kl))&&(t.w=0),t.kl=o}}mierz(t){if(!t.length)return;for(let i of t)i.e.style.width="";let e=t.map(i=>{let n=document.createRange();return n.selectNodeContents(i.e),[n.getBoundingClientRect().width,i.e.offsetWidth,i.e.offsetHeight,i.e.classList.contains("num")||i.e.classList.contains("zak")?0:parseFloat(getComputedStyle(i.e).paddingLeft)||0]});t.forEach((i,n)=>{let[r,a,o,l]=e[n];i.h=o,i.w=l?Math.min(a,Math.ceil(r+2*l+1)):a,i.w<a&&(i.e.style.width=i.w+"px")})}kandydaci(t){let{S:e,o:i,q:n}=this,{A:r,K:a,wz:o}=e,l=this.W,c=this.H,h=a.marC,f=h.lewy+6,u=l-h.prawy-6,m=h.gora+8,d=c-h.dol-8,[_,p]=a.srodekEkranu(),g=this.R=new Map,v=Math.hypot(u-f,d-m)/2,T=e.okol?0:He((1.75-a.m)/.5,0,1),M=13+36*He((a.m-1.9)/2.2,0,1);for(let x of r.E){let y=x.nr;if(o[y]<.72||e.ukryte(y))continue;let R=e.priorytet(y);if(R<0)continue;let E=x.id+"|"+x.str,P=g.get(E);P||g.set(E,P={kl:E,id:x.id,str:x.str,p:x.p,dl:0,prio:R,pkt:[],st:0}),R>P.prio&&(P.prio=R);let F=He(Math.round(x.dl*a.skala/34),2,9),L=null;for(let G=0;G<=F;G++){let I=.12+.78*G/F,B=I*x.dl;ci(x,B,n),a.rzut(n[0],n[1],n[2],i);let z=i[0]>f&&i[0]<u&&i[1]>m&&i[1]<d&&i[2]>a.near;L&&(z||L.w)&&(P.dl+=Math.hypot(i[0]-L.x,i[1]-L.y)),L={x:i[0],y:i[1],w:z},z&&P.pkt.push({n:y,s:B,f:I,x:i[0],y:i[1],h:e.zaslon(i,n[3])||this.przykryte(i[0],i[1])})}}let w=[],A=a.m<2.2;for(let x of g.values()){if(!x.pkt.length)continue;let y=this.m.get(x.kl),R=null,E=0;for(let P of x.pkt){P.h||E++;let F=(P.h?26:0)+Math.abs(P.f-.52)*26-He(Math.abs(P.x-_)*.02,0,12);y&&y.a>.02&&y.n===P.n&&(F+=Math.min(30,Math.abs(y.s-P.s)*a.skala*.1)-16);let L=Math.min(P.x-f,u-P.x,P.y-m,d-P.y);L<40&&(F+=(40-L)*.5),(!R||F<R.c)&&(R={c:F,p:P})}x.k=R.p,x.wid=E/x.pkt.length,!(x.dl<15&&x.prio<400)&&(x.wart=x.prio+(T&&e.wyb==null?T*(e.A.glowne.get(x.id)||((e.A.D[x.id]||{}).w||0)*9-24):0)+(e.okol&&!e.wyb&&!T?(e.A.D[x.id]||{}).r===e.okol?15:-14-34*He((Math.hypot(x.k.x-_,x.k.y-p)/v-.25)*2.5,0,1):0)+Math.min(34,x.dl*.085)+M*(1-Math.min(1,Math.hypot(x.k.x-_,x.k.y-p)/v))-(1-x.wid)*24*(1-.8*T)+(y&&y.cel?15:0),x.prio<400&&x.wid<.12&&(x.wart-=30*(1-.8*T)),w.push(x))}if(!t){for(let x of w)if(x.str!=="S"&&x.prio<400){let y=g.get(x.id+"|"+(x.str==="L"?"P":"L"));y&&y.k&&y.pkt.length&&(y.wart>x.wart+(x.str==="L"?26:-14)||A&&x.str==="P")&&(x.wart=-1)}}return w.filter(x=>x.wart>0).sort((x,y)=>y.wart-x.wart)}maska(){let t=performance.now();if(this.mas&&t-this.tm<500)return;this.tm=t;let e=this.S.el.getBoundingClientRect(),i=this.W<720?17:30,n=Math.ceil(this.W/i),r=Math.ceil(this.H/i),a=new Uint8Array(n*r),o=0;for(let c=0;c<r;c++)for(let h=0;h<n;h++){let f=document.elementFromPoint(e.left+Math.min(this.W-1,(h+.5)*i),e.top+Math.min(this.H-1,(c+.5)*i));f&&!this.S.el.contains(f)&&!f.contains(this.S.el)&&(a[c*n+h]=1,o++)}for(let c of this.S.o.omijaj?this.S.o.omijaj():[]){let h=c&&c.getBoundingClientRect();if(!(!h||!h.width||getComputedStyle(c).opacity<.3))for(let f=Math.max(0,Math.floor((h.top-e.top-4)/i));f<r&&f*i<h.bottom-e.top+4;f++)for(let u=Math.max(0,Math.floor((h.left-e.left-4)/i));u<n&&u*i<h.right-e.left+4;u++)a[f*n+u]||(a[f*n+u]=1,o++)}let l=o;for(let c=0;c<a.length;c++)a[c]&&(l=l*31+c>>>0);this.masSk=l,this.mas={k:i,nx:n,ny:r,M:a,ile:o}}przykryte(t,e){let i=this.mas;return!!(i&&i.ile)&&i.M[Math.floor(e/i.k)*i.nx+Math.floor(t/i.k)]===1}siatka(){let{S:t,o:e}=this,{A:i,K:n,wz:r}=t,a=this.gw=Math.ceil(this.W/Ve)+1,o=this.gh=Math.ceil(this.H/Ve)+1,l=new Float32Array(a*o),c=t.G;for(let m of i.E){let d=m.nr;if(r[d]<.5||t.ukryte(d))continue;let _=t.przyg[d]>.5?.35:1.6,p=Math.max(1,Math.floor(9/(m.dl/m.n*n.skala+.01))),g=0,v=0,T=!1;for(let M=0;M<m.n;M+=p){if(n.rzut(m.P[3*M],m.P[3*M+1],m.P[3*M+2],e),T){let w=Math.hypot(e[0]-g,e[1]-v),A=Math.min(60,Math.ceil(w/9));for(let x=1;x<=A;x++){let y=Math.floor((g+(e[0]-g)*x/A)/Ve),R=Math.floor((v+(e[1]-v)*x/A)/Ve);y>=0&&R>=0&&y<a&&R<o&&(l[R*a+y]=Math.max(l[R*a+y],_))}}g=e[0],v=e[1],T=!0}}let h=c.jest&&n.m<2.4?.85*He(2.4-n.m,0,1):0;if(h)for(let m=0;m<o;m++)for(let d=0;d<a;d++)c.w_(d*Ve+4,m*Ve+4)<1e8&&(l[m*a+d]+=h);let f=this.mas;if(f&&f.ile)for(let m=0;m<o;m++)for(let d=0;d<a;d++)this.przykryte(d*Ve+Ve/2,m*Ve+Ve/2)&&(l[m*a+d]+=9);let u=new Float32Array((a+1)*(o+1));for(let m=0;m<o;m++){let d=0;for(let _=0;_<a;_++)d+=l[m*a+_],u[(m+1)*(a+1)+_+1]=u[m*(a+1)+_+1]+d}this.sat=u}suma(t,e,i,n){let r=this.gw+1,a=He(Math.floor(t/Ve),0,this.gw),o=He(Math.ceil((t+i)/Ve),0,this.gw),l=He(Math.floor(e/Ve),0,this.gh),c=He(Math.ceil((e+n)/Ve),0,this.gh),h=this.sat;return h[c*r+o]-h[l*r+o]-h[c*r+a]+h[l*r+a]}uloz(){for(let t of this.kroki());}kroki(){return this.tryb==="numerki"?this.krokiBlisko():this.krokiKolumn()}nowy(t){let e=this.m.get(t.kl);if(!e){let i=document.createElement("div");i.className="a3d-n",i.dataset.id=t.id,i.dataset.str=t.str,this.el.append(i),e={kl:null,klucz:t.kl,id:t.id,str:t.str,e:i,a:0,cel:0,ox:0,oy:0,cx:0,cy:0,st:0,w:0,h:0,tekst:null},this.m.set(t.kl,e)}return t.l=e,e.p=t.p,e.akt=t.prio>=1e3,e.rodz=t.prio>=380&&t.prio<400,e}pas(t,e,i,n){let r=this.mas;if(!r||!r.ile)return[i,n];let a=Math.max(0,Math.floor(t/r.k)),o=Math.min(r.nx-1,Math.floor(e/r.k)),l=null,c=i,h=f=>{(!l||f-c>l[1]-l[0])&&(l=[c,f])};for(let f=Math.floor(i/r.k);f<r.ny&&f*r.k<n;f++){let u=!1;for(let m=a;m<=o&&!u;m++)u=r.M[f*r.nx+m]===1;u&&(f*r.k>c&&h(f*r.k),c=(f+1)*r.k)}return n>c&&h(n),l||[i,n]}*krokiKolumn(){let{S:t}=this,e=t.K,i=e.marC,n=this.W,r=n<720,a=i.lewy+(r?5:12),o=n-i.prawy-(r?5:12),l=i.gora+(r?6:12),c=this.H-i.dol-(r?6:12),[h]=e.srodekEkranu(),f=r?27:31,m=!(t.rozkl&&t.rozkl.cel)&&!t.wejscie&&(this.tryb||t.wyb)?this.kandydaci(!0):[],d=new Set;yield;let _=He(Math.floor((c-l)/(f*(r?1.55:1.4))),3,r?8:t.wyb?14:12),p={1:[],[-1]:[]},g=this.R,v=new Set,T=[],M={},w=e.m>1.9&&!t.wyb,[,A]=e.srodekEkranu(),x=0;for(let I of[1,-1]){let B=this.kx&&this.kx[I];M[I]=B==null?[l,c]:this.pas(I>0?B:B-96,I>0?B+96:B,l,c)}for(let I of m){if(!this.tryb&&I.prio<1e3)break;let B=I.prio>=400;if(v.has(I.id)||t.okol&&!B&&(t.A.D[I.id]||{}).r!==t.okol&&++x>2||!B&&p[1].length>=_&&p[-1].length>=_)continue;let z=null,V=I.prio<1e3&&I.str!=="S"?g.get(I.id+"|"+(I.str==="L"?"P":"L")):null,U=it=>{let lt=this.m.get(it.kl);return lt&&lt.cel?lt:null},q=U(I)||V&&U(V);for(let it of V&&V.pkt.length&&V.wart>0?[I,V]:[I])for(let lt of[1,-1]){let H=p[lt];if(H.length>=_+(B?3:0))continue;let at=U(it),nt=(q&&!at?16:0)+(at&&at.st===lt?-17:at?8:0)+Math.max(0,H.length-p[-lt].length)*5.5+(I.wart-it.wart)*.3;for(let ot of it.pkt){let N=(h-ot.x)*lt,j=nt+(ot.h?24:0)+Math.abs(ot.f-.5)*20+(e.m>1.45&&!t.wyb?Math.abs(ot.x-h)/(o-a)*40:0)+(N>0?6+N*.2:0);at&&at.st===lt&&at.n===ot.n&&(j+=Math.min(26,Math.abs(at.s-ot.s)*e.skala*.09)-9);for(let mt of H){let Tt=Math.abs(mt.p.y-ot.y);Tt<f&&(j+=11*(1-Tt/f)+(Math.hypot(mt.p.x-ot.x,Tt)<13?9:0))}let pt=Math.min(ot.y-l,c-ot.y,ot.x-a,o-ot.x);pt<34&&(j+=(34-pt)*.6),w&&(j+=Math.max(0,Math.hypot((ot.x-h)/(o-a)*2,(ot.y-A)/(c-l)*2)-.5)*420);{let[mt,Tt]=M[lt];j+=Math.max(0,mt+10-ot.y,ot.y-Tt+10)*.22}(!z||j<z.c)&&(z={c:j,q:it,p:ot,st:lt})}}if(!z||!B&&z.c>54+I.wart*.5)continue;v.add(I.id);let et={w:z.q,p:z.p,st:z.st,prio:I.prio,wart:I.wart};z.q.prio=Math.max(z.q.prio,I.prio),p[z.st].push(et),T.push(et)}yield;for(let I of T)I.l=this.nowy(I.w),I.l.stN=I.st,this.tresc(I.l,I.st);this.mierz(T.map(I=>I.l).filter(I=>!I.w)),yield;let y=1e9,R=-1e9;for(let I of T)for(let B of I.w.pkt)B.x<y&&(y=B.x),B.x>R&&(R=B.x);if(e.m<1.9){let I=e.az*Math.PI/180,B=e.rzut(0,-92,e.cel[2],this.o),z=(Math.abs(Math.cos(I))*318+Math.abs(Math.sin(I))*130)*e.skala;y=Math.min(y,B[0]-z),R=Math.max(R,B[0]+z)}let E=r?8:e.m<1.9?20:38,P=this.kx||(this.kx={}),F=T.length>0;for(let I of[1,-1]){let B=p[I];if(!B.length)continue;let z=Math.max(...B.map(q=>q.l.w)),V=I>0?Math.min(o-z,Math.max(R+E,h+30)):Math.max(a+z,Math.min(y-E,h-30)),U=P[I];U!=null&&Math.abs(U-V)<20&&(I>0?U+z<=o:U-z>=a)&&(V=U),P[I]=V}let L=I=>{let B=p[I];if(!B.length)return;let z=P[I],V=Math.max(...B.map(it=>it.l.w)),[U,q]=this.pas(I>0?z:z-V,I>0?z+V:z,l,c),et=B.reduce((it,lt)=>it+lt.l.h+5,-5);for(;et>q-U&&B.length>1;){let it=-1;if(B.forEach((lt,H)=>{lt.prio<1e3&&(it<0||lt.wart<B[it].wart)&&(it=H)}),it<0)break;et-=B[it].l.h+5,B[it].won=!0,B.splice(it,1)}if(B.length){cu(B,U,q);for(let it=0;it<40;it++){let lt=!1;for(let H=0;H<B.length-1&&!lt;H++)for(let at=H+1;at<B.length&&!lt;at++){let nt=B[H],ot=B[at];Xl(nt.p.x,nt.p.y,z-I*12,nt.y,ot.p.x,ot.p.y,z-I*12,ot.y)&&(B[H]=ot,B[at]=nt,lt=!0)}if(!lt)break;cu(B,U,q)}}};for(let I of[1,-1])p[I].sort((B,z)=>B.p.y-z.p.y);F&&(L(1),L(-1));for(let I=0;I<6;I++){let B=null;for(let U of p[1])for(let q of p[-1])!B&&Xl(U.p.x,U.p.y,P[1]-12,U.y,q.p.x,q.p.y,P[-1]+12,q.y)&&(B=[U,q]);if(!B)break;let[z,V]=B;p[1][p[1].indexOf(z)]=V,p[-1][p[-1].indexOf(V)]=z,z.st=-1,V.st=1;for(let U of B)U.l.stN=U.st,this.tresc(U.l,U.st);for(let U of[1,-1]){p[U].sort((et,it)=>et.p.y-it.p.y);let q=Math.max(...p[U].map(et=>et.l.w));P[U]=U>0?Math.min(o-q,P[U]):Math.max(a+q,P[U]),L(U)}}yield;for(let I of[1,-1])for(let B of p[I]){let z=B.l,V=B.p,U=P[I],q=B.y;d.add(z),z.kolumna=!0;let et=t.G;if(et.jest&&!e.wRuchu()&&(z.tlo=[.12,.5,.88].some(it=>et.w_(I>0?U+z.w*it:U-z.w*it,q)<1e8)),(z.st!==I||z.n!==V.n)&&z.a>.05&&!e.bezRuchu){z.cel=0,z.zmien={st:I,nx:U,ny:q,n:V.n,s:V.s};continue}z.a<.05&&(z.ox=U,z.oy=q,z.s=V.s),z.zmien=null,z.st=I,z.cx=U,z.cy=q,z.n=V.n,z.sc=V.s,z.cel=1,this.tresc(z)}for(let I of this.m.values())d.has(I)||(I.cel=0,I.zmien=null);let G=[...d].map(I=>I.klucz).sort().join();G!==this.zestaw&&(this.zestaw=G,t.zmianaListy())}*krokiBlisko(){let{S:t}=this,e=t.K,i=e.marC,n=i.lewy+8,r=this.W-i.prawy-8,a=i.gora+8,o=this.H-i.dol-8,[l]=e.srodekEkranu(),c=Math.max(1,(r-n)*(o-a)),h=this.tryb?this.tryb==="numerki"?Math.round(He(c/15e3,12,60)):Math.round(He(c/5e4,7,24)):0,f=.09+.1*He((e.m-1.2)/1.4,0,1),u=!(t.rozkl&&t.rozkl.cel)&&!t.wejscie&&(this.tryb||t.wyb)?this.kandydaci():[],m=new Set,d=[],_=[];yield,this.siatka(),yield;for(let T of u){let M=this.nowy(T);M.kolumna=!1,(_.length<h*2.4||T.prio>=400)&&(_.push(T),this.tresc(M))}this.mierz(_.map(T=>T.l).filter(T=>!T.w));let p=0,g=0;yield;for(let T of _){if(++g%5===0&&(yield),p>=h&&T.prio<400)break;let M=T.l,w=T.k,A=Math.abs(w.x-l)<34&&M.st?M.st:w.x>=l?1:-1,x=M.w+4,y=M.h,R=null,E=this.tryb==="numerki"||M.e.classList.contains("zak");for(let G of[A,-A])for(let I=0;I<Ws.length+d.length;I++){let B;if(I<Ws.length)B=E?Ws[I]*.55:Ws[I];else{let U=d[I-Ws.length];if(U.st!==G||(B=G>0?U.x-w.x:w.x-(U.x+U.w),B<16||B>330))continue}let z=B*f+(G===A?0:T.str==="S"?14:70),V=G>0?w.x+B:w.x-B-x;if(!(V<n||V+x>r))for(let[U,q]of Og){if(R&&z+q-26>=R.c)break;let et=E?U*.8:U,it=w.y+et-y/2;if(it<a||it+y>o)continue;let lt=!1;for(let nt of d)if(V<nt.x+nt.w+7&&V+x+7>nt.x&&it<nt.y+nt.h+2&&it+y+2>nt.y){lt=!0;break}if(lt)continue;let H=z+q+this.suma(V-2,it-1,x+4,y+2)*(Ve*Ve*34/(x*y+400));if(R&&H-26>=R.c)continue;let at=G>0?V:V+x;for(let nt of d)Xl(w.x,w.y,at,it+y/2,nt.kx,nt.ky,nt.lx,nt.ly)&&(H+=24),nt.kx>V-5&&nt.kx<V+x+5&&nt.ky>it-3&&nt.ky<it+y+3&&(H+=14),nt.st===G&&Math.abs((G>0?V:V+x)-(G>0?nt.x:nt.x+nt.w))<2&&(H-=5);M.cel&&M.st===G&&(H-=Math.max(0,13-Math.hypot(G*B-M.cx,et-M.cy)*.5)),(!R||H<R.c)&&(R={c:H,st:G,dx:B,dy:et,x:V,y:it,lx:at})}}let P=T.prio>=400?1e9:17+T.wart*.42;if(!R||R.c>P)continue;p++,d.push({x:R.x,y:R.y,w:x,h:y,st:R.st,kx:w.x,ky:w.y,lx:R.lx,ly:R.y+y/2}),m.add(M);let F=R.st*R.dx,L=R.dy;if(M.st!==R.st&&M.a>.05&&!t.K.bezRuchu){M.cel=0,M.zmien={st:R.st,nx:F,ny:L,n:w.n,s:w.s};continue}if(M.a<.05&&(M.ox=F,M.oy=L,M.n=w.n,M.s=w.s),M.zmien=null,M.st=R.st,M.cx=F,M.cy=L,M.n!==w.n){if(M.a>.05){M.cel=0,M.zmien={st:R.st,nx:F,ny:L,n:w.n,s:w.s};continue}M.n=w.n,M.s=w.s}M.sc=w.s,M.cel=1,M.wid=T.wid,this.tresc(M)}for(let T of this.m.values())m.has(T)||(T.cel=0,T.zmien=null);let v=[...m].map(T=>T.klucz).sort().join();v!==this.zestaw&&(this.zestaw=v,t.zmianaListy())}klatka(t,e){let{S:i,o:n,q:r,c:a,d:o}=this,l=i.K,c=i.A.E,h=i.mot,f=!1;if(this.t+=t,this.t>(e?this.co||130:20)&&(e||this.trzeba)&&(!this.gen||!e)&&(this.t=0,this.trzeba=e,e||this.maska(),this.gen=this.kroki(),this.cz=0),this.gen){let d=performance.now(),_;do _=this.gen.next();while(!_.done&&(!e||performance.now()-d<2.5));this.cz+=performance.now()-d,_.done?(this.gen=null,this.co=He(14*this.cz,130,480)):f=!0}a.setTransform(o,0,0,o,0,0),this.pusto||a.clearRect(0,0,this.W,this.H),this.pusto=!0;let u=l.bezRuchu?1:1-Math.exp(-t/85),m=l.bezRuchu?1:1-Math.exp(-t/80);this.lista.length=0,a.lineCap="round";for(let d of this.m.values()){let _=d.cel-d.a;if(Math.abs(_)>.01?(d.a+=_*m,f=!0):d.a=d.cel,d.a<.012&&!d.cel)if(d.a=0,d.zmien){let y=d.zmien;d.zmien=null,Object.assign(d,{st:y.st,ox:y.nx,oy:y.ny,cx:y.nx,cy:y.ny,n:y.n,s:y.s,sc:y.s,cel:1}),this.tresc(d),d.w||this.mierz([d]),f=!0}else{d.wid_&&(d.e.classList.remove("w"),d.e.style.opacity=0,d.wid_=!1);continue}if(d.n==null)continue;let p=c[d.n];d.sc!=null&&Math.abs(d.sc-d.s)>.05&&(d.s+=(d.sc-d.s)*u,f=!0),Math.abs(d.cx-d.ox)+Math.abs(d.cy-d.oy)>.3?(d.ox+=(d.cx-d.ox)*u,d.oy+=(d.cy-d.oy)*u,f=!0):(d.ox=d.cx,d.oy=d.cy),ci(p,d.s,r),l.rzut(r[0],r[1],r[2],n);let g=d.kolumna?0:n[0],v=d.kolumna?0:n[1],T=d.st>0?g+d.ox:g+d.ox-d.w,M=v+d.oy-d.h/2;!e&&!f&&(T=Math.round(T),M=Math.round(M)),d.wid_||(d.e.classList.add("w"),d.wid_=!0),d.e.style.opacity=d.a.toFixed(3),d.e.style.transform=`translate3d(${T.toFixed(1)}px,${M.toFixed(1)}px,0)`;let w=d.st>0?T+(d.akt||d.tlo?0:3):T+d.w-(d.akt||d.tlo?0:3),A=M+d.h/2,x=w-d.st*Math.min(d.kolumna?14:9,Math.abs(w-n[0])*.3);this.pusto=!1,a.globalAlpha=d.a,a.beginPath(),a.moveTo(n[0],n[1]),a.lineTo(x,A),a.lineTo(w,A),a.strokeStyle=h.wlosT,a.lineWidth=3,a.stroke(),a.strokeStyle=d.akt?h.zloto:h.wlos,a.lineWidth=d.akt?1.5:1,a.stroke(),a.beginPath(),a.arc(n[0],n[1],d.akt?3.4:2.3,0,7),a.fillStyle=d.akt?h.zloto:h.kropka,a.strokeStyle=h.wlosT,a.lineWidth=1.5,a.stroke(),a.fill(),d.cel&&this.lista.push({id:d.id,str:d.str,x:Math.round(n[0]),y:Math.round(n[1]),nr:this.tryb==="numerki"?i.numer(d.id,d.str):void 0})}return a.globalAlpha=1,f||this.trzeba}zwolnij(){this.el.remove(),this.pl.remove()}},lu=s=>s.replace(/ (pr|rodz|tlo)(?= |$)/g,"");function cu(s,t,e){let i=s.length,n=[0],r=5;for(let h=1;h<i;h++)n[h]=n[h-1]+(s[h-1].l.h+s[h].l.h)/2+r;let a=[];for(let h=0;h<i;h++){let f={s:s[h].p.y-n[h],n:1};for(;a.length&&a[a.length-1].s/a[a.length-1].n>f.s/f.n;){let u=a.pop();f={s:u.s+f.s,n:u.n+f.n}}a.push(f)}let o=t+s[0].l.h/2,l=e-s[i-1].l.h/2-n[i-1],c=0;for(let h of a)for(let f=0;f<h.n;f++,c++)s[c].y=He(h.s/h.n,o,Math.max(o,l))+n[c]}var ql=s=>String(s).replace(/(^|\s)(tt?|gg?|mm?|nn?|r|a|aa|rr)\. /g,"$1$2.\xA0");function Xl(s,t,e,i,n,r,a,o){let l=(c,h,f,u,m,d)=>(f-c)*(d-h)-(u-h)*(m-c);return l(s,t,e,i,n,r)*l(s,t,e,i,a,o)<0&&l(n,r,a,o,s,t)*l(n,r,a,o,e,i)<0}function hu(s,t,e,i,n){let r=i.str==="P"&&(s.poId.get(i.id)||[]).map(_=>s.E[_]).find(_=>_.str==="L"&&_.widok),a=i.widok;if(r&&(!a||a[0]===r.widok[0]&&a[1]===r.widok[1]))return[-r.widok[0],r.widok[1]];if(a)return[a[0],a[1]];let o=e.length,l=[0,0,0];for(let _ of e)for(let p=0;p<3;p++)l[p]+=_[p]/o;let c=null,h=l[2]>1400,f=h?-80:l[2]<800?-55:-90,u=l[0],m=l[1]-f,d=Math.hypot(u,m)||1;for(let _=-180;_<180;_+=15)for(let p of[0,12,-10,28]){let g=_*Math.PI/180,v=p*Math.PI/180,T=[Math.sin(g)*Math.cos(v),-Math.cos(g)*Math.cos(v),Math.sin(v)],M=[Math.cos(g),Math.sin(g),0],w=[-Math.sin(g)*Math.sin(v),Math.cos(g)*Math.sin(v),Math.cos(v)],A=0,x=0,y=0;for(let L of e){let G=L[0]-l[0],I=L[1]-l[1],B=L[2]-l[2];A+=(G*M[0]+I*M[1])**2,x+=(G*w[0]+I*w[1]+B*w[2])**2,y+=(G*T[0]+I*T[1]+B*T[2])**2}let R=Math.sqrt((A+x)/Math.max(1e-6,A+x+y)),E=(T[0]*u+T[1]*m)/d*Math.min(1,d/(h?45:55)),P=_;for(;P-n>180;)P-=360;for(;P-n<-180;)P+=360;let F=R*1.5+E*.85+Math.cos(g)*.42-Math.abs(p)*.006+(_%90===0?.05:0)-Math.abs(P-n)*6e-4;(!c||F>c[0])&&(c=[F,_,p])}return[c[1],c[2]]}var yi=(s,t,e)=>Math.min(e,Math.max(t,s)),uu=(s,t,e)=>(e=yi((e-s)/(t-s),0,1),e*e*(3-2*e)),An=16,Bg=1250,Xs=class{constructor(t,e,i){this.S=t,this.opc=i||{},this.t=0,this.cel=1,this.wyb=e,this.naj=-1;let n=t.A.E,r=this.X=n[e.gl],a=t.K;this.uklad(r,n,a);let o=this.czesci,l=o.map(E=>yi(Math.ceil((E.b-E.a)/3),14,90)),c=0,h=0;l.forEach(E=>{c+=(An+1)*E,h+=6*An*(E-1)});let f=E=>new Float32Array(E*c),u={aS:f(3),aS2:f(3),aR:f(4),aR2:f(3),aK:f(3),aK2:f(3),aT:f(3),aT2:f(3),aO1:f(3),aO2:f(3)},m=new Uint32Array(h),d=0,_=0,p=[0,0,0,0],{R:g,U:v,F:T}=a,M=(E,P,F)=>[E*g[0]+P*g[1]+F*g[2],E*v[0]+P*v[1]+F*v[2],E*T[0]+P*T[1]+F*T[2]];o.forEach((E,P)=>{let F=l[P],L=n[E.n],G=new Float32Array(3*F),I=new Float32Array(3*F),B=d,z=du(E.K,F);for(let nt=0;nt<F;nt++)ci(L,E.a+(E.b-E.a)*nt/(F-1),p),G.set([p[0],p[1],p[2]],3*nt),I.set([z[nt][0],z[nt][1],E.z||0],3*nt);let V=to(G,F),U=to(I,F),q=E.b-E.a,et=0,it=0;for(let nt=0;nt<F;nt++){let ot=3*nt,N=M(V.Nn[ot],V.Nn[ot+1],V.Nn[ot+2]);for(let j=0;j<3;j++)et+=N[j]*U.Nn[ot+j],it-=N[j]*U.Bn[ot+j]}let lt=Math.atan2(it,et),H=Math.cos(lt),at=Math.sin(lt);for(let nt=0;nt<F;nt++){let ot=3*nt,N=nt/(F-1);ci(L,E.a+q*N,p);let j=E.r*(1-(1-E.kon)*N)*(1+(E.lej||0)*Math.exp(-Math.max(0,N*E.dlPx-(E.rod||0))/(E.r*1.1+1)));for(let pt=0;pt<=An;pt++){let mt=pt/An*2*Math.PI,Tt=Math.cos(mt),Ct=Math.sin(mt),Pt=3*d,Ot=4*d;for(let zt=0;zt<3;zt++){let xe=U.Nn[ot+zt],ne=-U.Bn[ot+zt],ve=xe*H+ne*at,he=ne*H-xe*at;u.aS[Pt+zt]=G[ot+zt],u.aS2[Pt+zt]=I[ot+zt],u.aK[Pt+zt]=Tt*V.Nn[ot+zt]+Ct*V.Bn[ot+zt],u.aK2[Pt+zt]=Tt*ve+Ct*he,u.aT[Pt+zt]=V.Tn[ot+zt],u.aT2[Pt+zt]=U.Tn[ot+zt],u.aO1[Pt+zt]=G[zt],u.aO2[Pt+zt]=I[zt]}u.aR[Ot]=p[3],u.aR[Ot+1]=N*E.dlPx,u.aR[Ot+2]=E.dlPx,u.aR[Ot+3]=P,u.aR2[Pt]=j,u.aR2[Pt+1]=E.zw,u.aR2[Pt+2]=E.kap||0,d++}}for(let nt=0;nt<F-1;nt++)for(let ot=0;ot<An;ot++){let N=B+nt*(An+1)+ot,j=N+An+1;m[_++]=N,m[_++]=N+1,m[_++]=j,m[_++]=N+1,m[_++]=j+1,m[_++]=j}});let w=this.geo=new ye;for(let E in u)w.setAttribute(E,new le(u[E],E==="aR"?4:3));w.setIndex(new le(m,1));let A=1024;this.st=new Float32Array(2*A*4),this.tex=new ai(this.st,2,A,Le,Oe),this.tex.magFilter=this.tex.minFilter=re,o.forEach((E,P)=>{this.st[8*P]=1,this.st[8*P+1]=E.tlo?.75:0,this.st[8*P+2]=E.pien?.5:0,this.st[8*P+4]=E.imp0,this.st[8*P+5]=E.tlo?-1:E.dlPx,this.st[8*P+6]=n[E.n].kol}),this.tex.needsUpdate=!0,this.u={uMorf:{value:0},uMr:{value:new X},uMu:{value:new X},uMf:{value:new X},uMc:{value:new X},uMs:{value:1},uDpr:{value:1},uStan:{value:this.tex},uImp:{value:0},uImpM:{value:0}},this.mat=t.rury.material("rury",{MORF:1},this.u);let x=new me(w,this.mat);x.frustumCulled=!1,x.matrixAutoUpdate=!1,this.sc=new Ie,this.sc.matrixWorldAutoUpdate=!1,this.sc.add(x);let y=new ye;y.setAttribute("position",new le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.uZ={uC:{value:new X},uA:{value:0},uS:{value:new ce}},this.mz=new Ce({glslVersion:Be,uniforms:this.uZ,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;in vec2 v;out vec4 w;uniform vec3 uC;uniform float uA;uniform vec4 uS;void main(){vec2 d=(v-uS.xy)*uS.zw;w=vec4(uC,uA*(.80+.17*exp(-dot(d,d)*2.2)));}"});let R=new me(y,this.mz);R.frustumCulled=!1,R.matrixAutoUpdate=!1,this.sz=new Ie,this.sz.matrixWorldAutoUpdate=!1,this.sz.add(R),this.g3=y,this.el=document.createElement("div"),this.el.className="a3d-nap a3d-roz",t.el.append(this.el),this.podpisz()}uklad(t,e,i){let n=this.S,[r,a]=i.wolne(),o=r<620,l=[0,0,0],c=[0,0,0,0],h=(N,j)=>(ci(N,j,c),i.rzut(c[0],c[1],c[2],l),[l[0],-l[1]]),f=h(t,0),u=h(t,t.dl),m=this.opc.strony||{},d=this.kier=this.opc.kier?-Math.sign(this.opc.kier):u[1]>f[1]+Math.abs(u[0]-f[0])*.2?1:-1,_=n.wyb.gal.map(N=>e[N]).filter(N=>N.rod===t.nr||n.wyb.nry.includes(N.rod)).sort((N,j)=>N.ul-j.ul),p=N=>N.ul>.955||n.A.D[N.id]&&n.A.D[N.id].u==="dalej"&&N.ul>.8,g=_.filter(p),v=_.filter(N=>!p(N)),T=new Set,M=o?32:40,w=0,A=N=>{if(m[N.id])return m[N.id];let j=e[N.rod],pt=h(j,Math.max(0,N.ul-.06)*j.dl),mt=h(j,Math.min(1,N.ul+.06)*j.dl),Tt=h(N,0),Ct=h(N,Math.min(N.dl,Math.max(12,N.dl*.35))),Pt=mt[0]-pt[0],Ot=mt[1]-pt[1],zt=(Ct[0]-Tt[0])*Ot-(Ct[1]-Tt[1])*Pt,xe=Math.hypot(Pt,Ot)*Math.hypot(Ct[0]-Tt[0],Ct[1]-Tt[1])||1;return zt/xe*d},x=0,y=v.map(N=>{let j=A(N),pt=!T.has(N.id+N.str);T.add(N.id+N.str);let mt=Math.abs(j)<.16?x>0?-1:1:Math.sign(j);return x+=mt,pt&&w++,{e:N,s:mt,pod:pt}}),R=yi(210+M*Math.max(3,w)*.9,280,a*(g.length?.68:.78)),E=y.map(N=>N.e.ul*R),P=(N,j)=>N.s===j.s?j.pod&&N.pod?M:j.pod?M*.72:13:9;if((()=>{for(let N=0;N<y.length;N++)for(let j=0;j<N;j++)E[N]=Math.max(E[N],E[j]+P(y[j],y[N])*(N-j===1||y[j].s===y[N].s?1:0))})(),y.length&&E[y.length-1]>R*.95){let N=E[y.length-1];if(N<=a*.7)R=N/.93;else{R=Math.max(R,a*.7),E[y.length-1]=R*.95;for(let pt=y.length-2;pt>=0;pt--){let mt=E[pt];for(let Tt=pt+1;Tt<y.length;Tt++)(y[Tt].s===y[pt].s||Tt===pt+1)&&(mt=Math.min(mt,E[Tt]-P(y[pt],y[Tt])));E[pt]=mt}let j=Math.min(...E);if(j<14)for(let pt=0;pt<E.length;pt++)E[pt]=14+(E[pt]-j)*(R*.95-14)/Math.max(1,R*.95-j)}}let L=yi(5.5+t.r[0]*1.6,7.5,o?12:16),G=L/Math.max(.4,t.r[0]),I=-d*R/2-d*(g.length?22:0),B=N=>yi(N.r[0]*G,2.1,L*.86),z=Math.max(1,...y.map(N=>N.e.dl)),V=Math.min(o?74:230,r*.19),U=o?34:78,q=this.czesci=[],et=this.nap=[],it=0,lt=y.length+g.length+1;q.push({n:t.nr,a:0,b:t.dl,K:[[0,I],[0,I+d*R*.33],[0,I+d*R*.66],[0,I+d*R]],r:L,kon:yi(t.r[t.n-1]/t.r[0],.55,1),zw:0,pien:!0,kap:g.length?1:0,imp0:0,dlPx:R,z:0}),y.forEach((N,j)=>{let pt=N.e,mt=B(pt),Tt=U+(V-U)*Math.sqrt(pt.dl/z),Ct=I+d*E[j],Pt=d*(o?11:20),Ot=N.s,zt=[[0,Ct-Pt*.4],[Ot*Tt*.34,Ct-Pt*.1],[Ot*Tt*.55,Ct+Pt],[Ot*Tt,Ct+Pt]];q.push({n:pt.nr,a:0,b:pt.dl,K:zt,r:mt,kon:.5,zw:++it/lt,imp0:E[j],dlPx:Tt*1.12,z:0,lej:.5,rod:L}),N.pod&&et.push({id:pt.id,str:pt.str,x:Ot*(Tt+7),y:Ct+Pt,s:Ot,zw:it/lt})});let H=g.length===1?g[0]:g.length===2&&!g.some(N=>(n.A.D[N.id]||{}).u==="dalej")?null:g.slice().sort((N,j)=>((n.A.D[j.id]||{}).u==="dalej")-((n.A.D[N.id]||{}).u==="dalej")||j.r[0]-N.r[0])[0],at={},nt=0;if(g.forEach(N=>{let j=Math.min(L,B(N)),pt=I+d*R,mt=N===H,Tt=mt?0:Math.sign(A(N))||1;H||(Tt=nt&&!(m[N.id]&&g.length===2&&m[g[0].id]!==m[g[1].id])?-nt:Tt,nt=Tt);let Ct=mt?0:at[Tt]=(at[Tt]||0)+1,Pt=mt?o?54:84:o?50:92,Ot=Tt*Pt,zt=d*(mt?Pt:H?(o?14:20)+(Ct-1)*M:Pt*.74),xe=mt?[[0,pt],[0,pt+zt*.33],[0,pt+zt*.66],[0,pt+zt]]:[[0,pt-d*(H?8:2)],[Ot*.1,pt+zt*.42],[Ot*.66,pt+zt*(H?1:.6)],[Ot,pt+zt]],ne=!T.has(N.id+N.str);T.add(N.id+N.str),q.push({n:N.nr,a:0,b:Math.min(N.dl,Math.max(20,t.dl*.5)),K:xe,r:j,kon:.82,zw:++it/lt,imp0:R,dlPx:Pt*1.15,z:0}),ne&&et.push({id:N.id,str:N.str,x:mt?14+j:Ot+Tt*9,y:pt+zt*(mt?g.length>2?1:.62:1),s:mt?1:Tt,zw:it/lt})}),t.rod>=0){let N=e[t.rod],j=Math.min(N.dl*.5,26+t.dl*.1),pt=yi(t.ul*N.dl-j,0,N.dl),mt=yi(t.ul*N.dl+j,0,N.dl),Tt=yi(N.r[0]*G,L*1.08,L*1.7),Ct=o?62:92;if(mt-pt>2&&!(t.ul>.95&&!n.A.E[t.rod].dz.some(Ot=>Ot!==t.nr&&e[Ot].ul>.95))){let Ot=h(N,mt)[0]-h(N,pt)[0]>=0?1:-1;q.push({n:t.rod,a:pt,b:mt,K:[[-Ot*Ct,I-d*3],[-Ot*Ct*.33,I],[Ot*Ct*.33,I],[Ot*Ct,I-d*3]],r:Tt,kon:.96,zw:0,tlo:!0,kap:2,imp0:0,dlPx:2*Ct,z:6}),et.push({id:N.id,str:N.str,x:(w&&y[0].s>0?-1:1)*(Ct+8),y:I-d*3,s:w&&y[0].s>0?-1:1,zw:0,rodz:!0})}}et.unshift({id:t.id,str:t.str,x:L+12,y:0,s:1,zw:0,akt:!0,wolne:!0}),this.h=R,this.rX=L,this.zbior=new Set(q.filter(N=>!N.tlo).map(N=>N.n)),this.dalej=Math.max(1,...q.map(N=>N.imp0+N.dlPx));let ot=[];for(let N of[1,-1]){let j=[0,...y.map((pt,mt)=>pt.s===N?E[mt]:null).filter(pt=>pt!=null),R];for(let pt=1;pt<j.length;pt++)ot.push({s:N,d:j[pt]-j[pt-1]+(N>0?3:0),y:(j[pt]+j[pt-1])/2})}ot.sort((N,j)=>j.d-N.d),ot[0]&&(et[0].s=ot[0].s,et[0].x=ot[0].s*(L+12),et[0].y=I+d*ot[0].y,et[0].ciasno=ot[0].d<30)}podpisz(){let t=this.S;this.el.textContent="";for(let e of this.nap){let i=document.createElement("div"),n=t.napisy.zak&&t.napisy.zak(e.id,e.str),r=t.napisy.tryb==="numerki";i.className="a3d-n w"+(e.akt?" akt":"")+(e.rodz?" rodz":"")+(e.s<0?" pr":"")+(n?" zak":r?" num":""),i.dataset.id=e.id,i.dataset.str=e.str,i.textContent=n?"?":r?t.numer(e.id,e.str):ql(t.nazwa(e.id,e.str)),i.style.opacity=0,this.el.append(i),e.e=i,e.w=0}t.napisy.mierz(this.nap)}ukryte(t){return this.zbior.has(t)}srodek(){let t=this.S.K;return[t.cx,t.cy]}traf(t,e,i){if(this.t<.9)return null;let[n,r]=this.srodek(),a=null;return this.czesci.forEach((o,l)=>{let c=o.L||(o.L=du(o.K,24));for(let h of c){let f=Math.hypot(n+h[0]-t,r-h[1]-e)-o.r;f<i&&(!a||f<a.d)&&(a={d:f,k:l,n:o.n})}}),a}najedz(t){t!==this.naj&&(this.naj>=0&&(this.st[8*this.naj+3]=0),this.naj=t,t>=0&&(this.st[8*t+3]=1),this.tex.needsUpdate=!0,this.S.brud=!0,this.S.zadanie())}krok(t){let e=this.S,i=e.bez,n=!1,r=this.cel;if(this.t!==r&&(this.t=i?r:yi(this.t+(r?1:-1)*t/Bg,0,1),n=!0,this.t===1&&(this.ti=0)),this.ti!=null&&this.t===1&&!i){this.ti+=t;let a=this.ti/1500,o=Math.floor(a);o<2?(this.u.uImp.value=-30+(a-o)*(this.dalej+260),this.u.uImpM.value=uu(0,.05,a-o),n=!0):(this.ti=null,this.u.uImpM.value=0,n=!0)}return r===0&&(this.u.uImpM.value=0),this.t===0&&r===0?(e.rozkladKoniec(),!0):n}rysuj(t){let{S:e,u:i}=this,n=e.K,[r,a]=this.srodek(),o=n.skala,l=e.mot,c=this.t,h=c*c*(3-2*c);i.uMorf.value=h,i.uMr.value.set(...n.R),i.uMu.value.set(...n.U),i.uMf.value.set(...n.F),i.uMc.value.set(...n.zEkranu(r,a,n.D)),i.uMs.value=1/o,i.uDpr.value=e.dpr;let f=e.mNazwa==="noc"?l.tloB:l.tloA,u=[1,3,5].map(m=>parseInt(f.slice(m,m+2),16)/255);this.uZ.uC.value.set(...u),this.uZ.uA.value=h,this.uZ.uS.value.set(r/n.W,1-a/n.H,1.6*n.W/Math.max(n.W,n.H),1.6*n.H/Math.max(n.W,n.H)),t.render(this.sz,n.kam),t.clearDepth(),t.render(this.sc,n.kam);for(let m of this.nap){let d=uu(.8,1,yi(c*1.35-m.zw*.35,0,1)),_=r+m.x-(m.s<0?m.w:0),p=a-m.y-m.h/2;m.e.style.opacity=d.toFixed(3),m.e.style.pointerEvents=d>.5?"auto":"none",m.e.style.transform=`translate3d(${Math.round(_)}px,${Math.round(p+(1-d)*8)}px,0)`}}zwolnij(){this.geo.dispose(),this.g3.dispose(),this.mat.dispose(),this.mz.dispose(),this.tex.dispose(),this.el.remove()}};function du([s,t,e,i],n){let a=[],o=[0];for(let h=0;h<=60;h++){let f=h/60,u=1-f,m=[u*u*u,3*u*u*f,3*u*f*f,f*f*f];a.push([0,1].map(d=>s[d]*m[0]+t[d]*m[1]+e[d]*m[2]+i[d]*m[3])),h&&o.push(o[h-1]+Math.hypot(a[h][0]-a[h-1][0],a[h][1]-a[h-1][1]))}let l=[],c=1;for(let h=0;h<n;h++){let f=o[60]*h/(n-1);for(;c<60&&o[c]<f;)c++;let u=(f-o[c-1])/Math.max(1e-6,o[c]-o[c-1]);l.push([a[c-1][0]+(a[c][0]-a[c-1][0])*u,a[c-1][1]+(a[c][1]-a[c-1][1])*u])}return l}var Ze=(s,t,e)=>Math.min(e,Math.max(t,s)),Yi=(s,t,e)=>(e=Ze((e-s)/(t-s),0,1),e*e*(3-2*e));var Yl={calosc:null,glowa:[[4,-88,1492],32,4,330,400],kg:[[285,-78,1050],14,4,420,860],klatka:[[4,-168,1228],0,3,420,420],brzuch:[[0,-72,1020],0,3,360,380],miednica:[[0,-122,848],0,6,350,300],kd:[[105,-70,395],16,4,380,960]},Kl=async s=>{let t=await fetch(s);if(!t.ok)throw Object.assign(new Error("Nie uda\u0142o si\u0119 wczyta\u0107: "+s),{kod:"dane"});return t.json()},qs=class{constructor(t,e,i){if(this.el=t,this.o=e,this.na=e.na||{},this.bez=matchMedia("(prefers-reduced-motion: reduce)").matches,t.classList.add("a3d"),!document.getElementById("a3d-css")){let r=document.createElement("style");r.id="a3d-css",r.textContent=Kh,document.head.append(r)}let n;try{n=this.R=new Ha({antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(r){throw Object.assign(new Error("Ta przegl\u0105darka nie potrafi pokaza\u0107 modelu 3D (brak WebGL 2)."),{kod:"brak-webgl",powod:r})}n.autoClear=!1,n.toneMapping=Es,n.info.autoReset=!1,t.prepend(n.domElement),this.socz=new ja,this.zas=new Map,this.wstaw(i,e.drzewo,e.uklad||"t"),this.nazwaF=e.nazwa||(r=>this.A.D[r]&&this.A.D[r].n||r),this.numF=e.numer||null,this.K=new eo(t,{zadanie:()=>this.zadanie(),klik:(r,a,o,l)=>this.klik(r,a,o,l),najazd:(r,a)=>this.najazdNa(r,a),poczatek:()=>{this.oglPocz=!0},wlasny:()=>{this.okol=null},punktPod:(r,a)=>this.punktPod(r,a),osObrotu:()=>this.osObrotu()}),this.K.bezRuchu=this.bez,this.tlo=new ao,this.C=new so(this.socz,e.motyw||"noc"),this.G=new ro,this.napisy=new oo(t,this),this.dym=document.createElement("div"),this.dym.className="a3d-dym",t.append(this.dym),this.C.uklad(this.ukl,this.A.poId.has("pien-plucny")),this.rozw=!1,this.pl=e.plec||"m",this.C.plec=this.pl,this.diskS=0,this.brud=!0,this.klatek=0,this.jakosc=0,this.czasy=[],this.fr=new Bi,this.mx=new ge,this.oN=null,this.ost3=[0,0,0],this.ustMotyw(e.motyw||"noc"),this.rozmiar(),this.progi(!0),n.domElement.addEventListener("webglcontextlost",this.fUtr=r=>{r.preventDefault(),this.utr=!0,clearTimeout(this.tUtr),this.tUtr=setTimeout(()=>this.utr&&this.blad(Object.assign(new Error("Karta graficzna przerwa\u0142a rysowanie modelu 3D."),{kod:"utrata"})),2500)}),n.domElement.addEventListener("webglcontextrestored",this.fWr=()=>{this.utr=!1,clearTimeout(this.tUtr),this.rozmiar(),this.rury.wyslij(),this.zadanie()}),typeof ResizeObserver=="function"&&(this.ob=new ResizeObserver(()=>this.rozmiar()),this.ob.observe(t)),this.fWid=()=>{document.hidden||this.zadanie()},document.addEventListener("visibilitychange",this.fWid),e.stan?this.ustaw(e.stan):e.wejscie!==!1&&!this.bez&&(this.wejscie={t:0},this.K.az=-34,this.K.lnS-=.1,this.K.licz()),this.zadanie()}wstaw(t,e,i){let n=this.zas.get(i);if(!n){let a=performance.now(),o=Xh(t,e),l=new Qa(o,this.socz),c=h=>{let f=new Ie;return f.matrixWorldAutoUpdate=!1,f.add(h),f};n={A:o,rury:l,s:[l.rury,l.tlum,l.duch,l.posw].map(c),ms:Math.round(performance.now()-a)},this.zas.set(i,n)}this.ukl=i,this.A=n.A,this.rury=n.rury,[this.sR,this.sT,this.sD,this.sP]=n.s,this.czasBud=n.ms;let r=this.N=this.A.E.length;for(let a of["wz","wzC","przyg","wyr","naj","zlo"])this[a]=new Float32Array(r);for(let a of["rola","zlC","wyrJest"])this[a]=new Uint8Array(r);for(let a=0;a<r;a++){for(let o=0;o<4;o++)this.rury.ust(a,0,o,0);this.rury.ust(a,1,1,-1),this.rury.ust(a,1,3,0)}this.rury.wyslij(),this.numery=new Map,[...this.A.poId.keys()].forEach((a,o)=>this.numery.set(a,o+1)),this.wyb=null,this.krazki=[],this.imp=null,this.najN=-1,this.najZ=null,this.najK=""}async uklad(t,e={}){if(!t||t===this.ukl)return this.ukl;let i=this.uNr=(this.uNr||0)+1,n=null;return!this.zas.has(t)&&(n=await e.dane,typeof n=="string"&&(n=await Kl(n)),n=await Za(n),!n||!Array.isArray(n.e))||this.koniec||i!==this.uNr||(this.rozkl&&this.rozkladKoniec(),this.wyb&&this.wybierz(null),this.podswietl(null),this.koniecWejscia(),!this.bez&&this.klatek&&await new Promise(r=>{this.wejscie={t:0,T:460,kier:-1,ok:r},this.napisy.trzeba=!0,this.zadanie()}),this.koniec||i!==this.uNr)?!1:(e.nazwa&&(this.nazwaF=e.nazwa),e.numer&&(this.numF=e.numer),this.wejscie=null,this.wejF=null,this.napisy.wyczysc(),this.wstaw(n,e.drzewo,t),this.C.uklad(t,this.A.poId.has("pien-plucny")),this.C.oczy=!1,this.barwy(this.mNazwa,this.mNazwa,0),this.progi(this.bez),this.bez||(this.wejscie={t:0,T:1500}),this.mOst=null,this.gotGl=!1,this.napisy.trzeba=!0,this.brud=!0,this.zadanie(),t)}krokWejscia(t){let e=this.wejscie;if(!e||e.stoi)return!1;if(e.kier===-1){e.t+=t;let a=Math.min(1,e.t/e.T);return this.wejF=Math.pow(1-a,1.5)*1900,a>=1&&(e.stoi=!0,e.ok()),!0}if(this.wyb||this.K.pal.size&&!e.T)return this.koniecWejscia();!e.t&&!e.T&&this.K.lec({az:0,el:0,cel:Vl.cel,skala:this.K.calosc()},2300),e.t+=t;let i=e.T||2300,n=Math.min(1,e.t/i),r=(1-Math.pow(1-n,1.7))*1900;return n>=1?this.koniecWejscia():(this.wejF=r,!0)}koniecWejscia(){return this.wejscie&&(this.wejscie.ok&&this.wejscie.ok(),this.wejscie=null,this.wejF=null,this.rosnie=!0,this.napisy.trzeba=!0,this.brud=!0),!0}blad(t){this.na.blad?this.na.blad(t):console.error(t)}nazwa(t,e){return this.nazwaF(t,e)}numer(t,e){return this.numF?this.numF(t,e):this.numery.get(t)}async wczytajCialo(t){if(!t)return;t=t.replace(/\/?$/,"/");let e;try{e=await this.plik(t,"spis.json")}catch(r){this.blad(r);return}let i=e.paczki||e,n=(Array.isArray(i)?i:Object.entries(i).map(([r,a])=>({...a,n:r}))).map(r=>typeof r=="string"?{n:r}:r);this.odloz=n.filter(r=>(r.n||r.nazwa)==="zyly").map(r=>({...r,adres:t})),await this.wczytajPaczki(n.filter(r=>(r.n||r.nazwa)!=="zyly"),t)}async plik(t,e){let i=this.o.wstepne&&this.o.wstepne[e];if(i){this.o.wstepne[e]=null;try{return await i}catch{}}return Kl(t+e)}async wczytajPaczki(t,e){let i=this.C.paczki.length?1:0,n=i;for(let r of t){if(this.koniec)return;let a=r.n||r.nazwa||r.id||r.pak||r.plik;try{let o=await this.plik(e,r.plik||a+".json");if(this.koniec)return;let l=await Ka(o);if(this.koniec)return;let c=this.C.dodaj(l,a);if(await this.skompiluj(c),this.koniec)return;!i&&this.bez&&this.C.krok(0,!0),i++,this.brud=!0,this.gotGl=!1,this.zadanie(),this.wyb&&this.C.przelicz(),this.na.gotowe&&this.na.gotowe(a,i-n,t.length)}catch(o){this.blad(Object.assign(o,{kod:o.kod||"dane"}))}await new Promise(o=>setTimeout(o,30))}}async skompiluj(t){let{R:e,C:i,K:n}=this;try{e.compileAsync&&await Promise.race([Promise.all([e.compileAsync(i.pelne,n.kam),e.compileAsync(i.szklo,n.kam),e.compileAsync(i.skora,n.kam)]),new Promise(r=>setTimeout(r,4e3))])}catch{}t.gotowe=!0,i.zmiana=!0,this.brud=!0}rozmiar(){if(this.koniec)return;let t=this.el.clientWidth||1,e=this.el.clientHeight||1,i=Math.min(window.devicePixelRatio||1,2);t===this.K.W&&e===this.K.H&&i===this.dprM||(this.dprM=i,this.K.rozmiar(t,e),this.R.setPixelRatio(i),this.R.setSize(t,e,!1),this.dpr=i,this.socz.rozmiar(t,e,i),this.G.rozmiar(t,e),this.napisy.rozmiar(t,e,i),this.napisy.trzeba=!0,this.brud=!0,this.gotGl=!1,this.odnowR(),this.zadanie())}ustDpr(t){Math.abs(t-this.dpr)<.01||(this.dpr=t,this.R.setPixelRatio(t),this.socz.u.uSoczE.value.set(Math.floor(this.K.W*t),Math.floor(this.K.H*t)),this.brud=!0)}ustMotyw(t){let e=this.mNazwa,i=Ya[t]?t:"noc";this.mNazwa=i,this.mot=Ya[i],this.el.classList.toggle("noc",i==="noc"),this.el.classList.toggle("dzien",i==="dzien"),this.mPrz=e&&e!==i&&!this.bez&&this.klatek?{a:e,b:i,t:0}:null,this.barwy(this.mPrz?e:i,i,0),this.napisy.trzeba=!0,this.zadanie()}barwy(t,e,i){let n=Dl(t,this.ukl),r=Dl(e,this.ukl);this.rury.motyw(n,r,i),this.tlo.motyw(n,r,i),this.C.motyw(t,e,i);let a=o=>o==="noc"?.34:.42;this.socz.u.uSzklo.value=a(t)+(a(e)-a(t))*i,this.brud=!0}krokMotywu(t){let e=this.mPrz;return e?(e.t=Math.min(1,e.t+t/420),e.t>=1?(this.mPrz=null,this.barwy(e.b,e.b,0)):this.barwy(e.a,e.b,Yi(0,1,e.t)),!0):!1}progi(t){let{E:e,kolej:i}=this.A,n=Math.log(Math.max(.01,this.K.m)),r=this.wyb&&!this.rozw?.95:0,a=this.wyb&&!this.rozw?this.C.bezOk:null;for(let o of i){let l=e[o],c=this.rola[o],h=this.rozw||l.m0<=0||c||this.zlC[o]?1:Ze((n-r-l.l0)*l.lk,0,1);if(l.plec&&l.plec!==this.pl&&(h=0),a&&(!c||c===2)&&a.includes(l.okol)&&(h=0),h>0&&l.rod>=0&&!(l.m0<=0)){let f=this.wz[l.rod];!t&&f<l.ul-.015&&(h=0)}this.wzC[o]=h,t&&(this.wz[o]=h,this.rury.ust(o,0,0,h*h*(3-2*h)))}t&&this.rury.wyslij()}krokStanu(t){let e=this.N,i=this.rury,n=this.rozkl?this.rozkl.zbior:null,r=this.bez,a=r?1:1-Math.exp(-t/135),o=r?1:1-Math.exp(-t/105),l=t/430,c=!!this.wyb,h=this.wejscie?this.wejF||0:null,f=!1;for(let u=0;u<e;u++){let m=this.wzC[u],d=this.wz[u];if(h!=null){let w=this.A.E[u];m=Math.min(m,Ze((h-w.d0)/w.dl,0,1)),d=m,this.wz[u]!==d&&(this.wz[u]=d,i.ust(u,0,0,d),f=!0)}if(d!==m){let w=(m-d)*a;r||(w=Ze(w,-l,l)),d+=w,Math.abs(m-d)<.002&&(d=m),this.wz[u]=d,i.ust(u,0,0,n&&n.has(u)?0:d*d*(3-2*d)),f=!0}let _=this.rola[u],p=Math.fround(c&&(_<4||_===7)&&!this.zlC[u]?_===7?.74:_===3?.3:_===2?.12:this.najN===u?.45:1:0),g=Math.fround(_===5?1:_===4?.5:_===6?.3:_===2?.22:0),v=this.zlC[u],T=this.najN===u||this.najZ&&this.najZ.has(u)?1:0,M=this.przyg[u];M!==p&&(M+=(p-M)*o,Math.abs(p-M)<.01&&(M=p),this.przyg[u]=M,i.ust(u,0,1,M),f=!0),M=this.wyr[u],M!==g&&(M+=(g-M)*o,Math.abs(g-M)<.01&&(M=g),this.wyr[u]=M,i.ust(u,0,2,M),f=!0),M=this.naj[u],M!==T&&(M+=(T-M)*(r?1:1-Math.exp(-t/60)),Math.abs(T-M)<.01&&(M=T),this.naj[u]=M,i.ust(u,0,3,M),f=!0),M=this.zlo[u],M!==v&&(M+=(v-M)*o,Math.abs(v-M)<.01&&(M=v),this.zlo[u]=M,i.ust(u,1,3,M),f=!0),this.wyrJest[u]=this.wyr[u]>.3||this.naj[u]>.02||this.zlo[u]>.02?1:0}return f&&i.wyslij(),f}krokImpulsu(t){let e=this.imp,i=this.rury.u;if(!e)return i.uImpM.value=0,!1;e.t+=t;let n=e.t/e.T,r=Math.floor(n);return r>=e.razy?(this.imp=null,i.uImpM.value=0,!0):(i.uImp.value=-60+(n-r)*(e.dl+420),i.uImpM.value=Yi(0,.06,n-r)*(r===e.razy-1?1-.3*(n-r):1),!0)}ukryte(t){return!!(this.rozkl&&this.rozkl.ukryte(t))}priorytet(t){let e=this.A.E[t],i=this.rola[t];return this.wyb?i===5?1e3:this.zlC[t]||this.najN===t?700:i===4?520-e.ul*20:i===3?390:i===6?300:i===7?200:-1:this.zlC[t]?700:[0,62,46,32,20][e.p]}zaslon(t,e){return this.G.w_(t[0],t[1])<t[2]-e-3.5}krokSoczewki(t){let e=this.K,[i,n]=e.wolne(),r=Math.min(i,n),a=this.bez,o=[],l=!1;{let m=this.C.uSk.value;m.x=1-.86*Yi(1.5,4.2,e.m),m.y=.93*(1-Yi(.02,.25,this.C.gl))*(1-.25*Yi(2,5,e.m))}{let m=this.krazki.some(d=>d.sila>.01);this.C.kosciCale(this.wyb?!!this.C.kc||this.diskS<.04:m&&!!this.C.kc)}let c=Yi(1.75,3.3,e.m)*(this.wyb||this.C.kc?0:1)*(this.ognT?1:0)*(this.C.gl>.97?0:1)*(this.rozkl?0:1),h=c-this.diskS;Math.abs(h)>.002?(this.diskS+=h*(a?1:1-Math.exp(-t/160)),l=!0):this.diskS=c,this.diskS>.01&&o.push({x:e.cel[0],y:e.cel[1],z:e.cel[2],R:r*(.3+.05*Yi(3,9,e.m)),zapas:7/Math.max(1,e.m*.35)+1.5,sila:this.diskS});let f=e.skala,u=9+27*f;for(let m of this.krazki){let d=(this.wyb&&!this.C.kc?0:m.cel)-m.sila;this.wyb&&!this.C.kc&&(l=!0),Math.abs(d)>.003?(m.sila+=a?d:Ze(d*(1-Math.exp(-t/190)),-t/260,t/520),l=!0):m.sila=m.cel;let _=m.sila*m.sila*(3-2*m.sila);for(let p of m.L)o.push({x:p.x,y:p.y,z:p.z,zapas:p.zapas,R:Math.min(p.R0,u)+p.r*1.25*f,sila:_})}return this.krazki=this.krazki.filter(m=>m.cel||m.sila>.004),this.socz.ustaw(o),l}korytarz(){for(let l of this.krazki)l.cel=0;if(!this.wyb||this.C.bezSocz)return;let t=[],e=[0,0,0,0],i=this.K,n=this.A.E,r=Math.max(.2,this.skalaCel||i.skala),a=(l,c,h,f)=>{let u=n[l],m=Math.max(3,(h-c)/60,f/3/r);for(let d=c;d<=h+.01;d+=m)ci(u,d,e),t.push({x:e[0],y:e[1],z:e[2],R0:f,r:e[3],zapas:e[3]+1.6})},o=Ze(Math.min(...i.wolne())*.085,30,74);for(let l of this.wyb.nry)a(l,0,n[l].dl,o);for(let l of this.wyb.gal)a(l,0,Math.min(n[l].dl,Math.max(30,n[l].dl*.55)),o*.62);for(;t.length>190;)for(let l=t.length-1;l>0;l-=2)t.splice(l,1);this.krazki.push({sila:0,cel:1,L:t})}traf(t,e,i,n){let r=this.K,a=this.A.E,o=this.oT||(this.oT=[0,0,0]),l=null,c=-1e9;for(let h of a){let f=h.nr,u=this.wz[f];if(u<.25||this.ukryte(f))continue;r.rzut(h.b[0],h.b[1],h.b[2],o);let m=r.f/Math.max(1,o[2]);if(o[2]<r.near||Math.hypot(o[0]-t,o[1]-e)>h.b[3]*m*1.05+i+6)continue;let d=0,_=0,p=0,g=1e9,v=0,T=0,M=0,w=h.dl*u;for(let R=0;R<h.n&&!(h.s[R]>w&&R);R++){if(r.rzut(h.P[3*R],h.P[3*R+1],h.P[3*R+2],o),R){let E=o[0]-d,P=o[1]-_,F=E*E+P*P,L=F>1e-6?Ze(((t-d)*E+(e-_)*P)/F,0,1):0,G=Math.hypot(d+E*L-t,_+P*L-e),I=p+(o[2]-p)*L,B=Math.max(1.2,h.r[R]*r.f/Math.max(1,I));G-B<g&&(g=G-B,v=h.s[R-1]+(h.s[R]-h.s[R-1])*L,T=I,M=h.r[R])}d=o[0],_=o[1],p=o[2]}if(g>i)continue;let A=Math.max(0,g),x=this.zaslon([t,e,T],M),y=-A*1.6-(x?7:0)-T*.02*(n||1)-(this.wyb&&this.przyg[f]>.6?6:0)+(h.rs<1.2?1.2:0);y>c&&(c=y,l={n:f,s:v,d:A,z:T,zasl:x})}return l}punktPod(t,e){let i=this.K,n=this.traf(t,e,26);if(this.ognT=!!n,n)return i.zEkranu(t,e,n.z);let r=this.gotGl?this.G.w_(t,e):1/0;return isFinite(r)||(r=i.D),i.m<1.6&&(r=i.D+(r-i.D)*Yi(1,1.6,i.m)),i.zEkranu(t,e,r)}osObrotu(){let t=this.K,e=[0,-92,t.cel[2]];if(t.m<1.35)return e;let[i,n]=t.srodekEkranu(),r=null,a=[0,0,0];if(this.wyb){let l=this.wyb.srodek;t.rzut(l[0],l[1],l[2],a),a[0]>0&&a[0]<t.W&&a[1]>0&&a[1]<t.H&&(r=l.slice())}if(!r){let l=this.traf(i,n,Math.min(...t.wolne())*.13);this.ognT=!!l,l&&(ci(this.A.E[l.n],l.s,this.q4||(this.q4=[0,0,0,0])),r=this.q4.slice(0,3))}if(!r){let l=this.gotGl?this.G.w_(i,n):1/0;r=isFinite(l)?t.zEkranu(i,n,l+12):t.cel.slice()}let o=Yi(1.35,2.2,t.m);return r.map((l,c)=>e[c]+(l-e[c])*o)}klik(t,e,i,n){let r=n&&n.closest&&n.closest(".a3d-n"),a=null,o=null,l=null;if(r)a=r.dataset.id,o=r.dataset.str;else if(l=this.rozkl?this.rozkl.traf(t[0],t[1],e==="touch"?18:8):this.traf(t[0],t[1],e==="touch"?22:8),l){let c=this.A.E[l.n];a=c.id,o=c.str}if(clearTimeout(this.tKlik),i){let c=this.punktPod(t[0],t[1]);this.K.lec({cel:c,skala:Math.min(Math.exp(this.K.granice()[1]),this.K.skala*2.4)},620);return}if(!a&&this.rozkl&&this.rozkl.cel){this.rozklad(null);return}if(a){if(this.na.wybor&&this.na.wybor(a,o,r?"podpis":"cialo")===!1)return;this.wybierz(a,{str:o})}else this.tKlik=setTimeout(()=>{this.koniec||this.na.wybor&&this.na.wybor(null,null,"tlo")===!1||this.wybierz(null)},330)}najazdNa(t,e){if(!t){this.ustNaj(-1),this.rozkl&&this.rozkl.najedz(-1);return}if(this.K.wRuchu())return;if(this.rozkl){let r=this.rozkl.traf(t[0],t[1],7);this.rozkl.najedz(r?r.k:-1),this.ustNaj(r?r.n:-1,null);return}let i=e&&e.target&&e.target.closest&&e.target.closest(".a3d-n"),n=-1;if(i){let r=ns(this.A,i.dataset.id,i.dataset.str,this.pl);n=r.nry.length?r.nry[0]:-1}else{let r=this.traf(t[0],t[1],7);n=r?r.n:-1}this.ustNaj(n,i?null:t)}ustNaj(t,e){if(t!==this.najN){this.najN=t;let i=t>=0?this.A.E[t]:null;this.najZ=i?new Set(ns(this.A,i.id,i.str,this.pl).nry):null,this.el.classList.toggle("nad",t>=0);let n=i?i.id+"|"+i.str:"";n!==this.najK&&(this.najK=n,this.na.najazd&&this.na.najazd(i?i.id:null,i?i.str:null)),this.zadanie()}if(t>=0&&e){let i=this.A.E[t],n=this.napisy.m.get(i.id+"|"+i.str),r=this.napisy.zak&&this.napisy.zak(i.id,i.str);if(n&&n.cel&&this.napisy.tryb===!0)this.dym.classList.remove("w");else{this.dym.textContent=r?"?":this.nazwa(i.id,i.str),this.dym.classList.add("w");let a=this.dym.offsetWidth;this.dym.style.transform=`translate(${Ze(e[0]+14,4,this.K.W-a-6)}px,${Ze(e[1]-34,4,this.K.H-34)}px)`}}else this.dym.classList.remove("w")}wybierz(t,{str:e,lot:i=!0}={}){if(clearTimeout(this.tKlik),this.okol=null,t==null)return this.wyb&&(this.rozkl&&this.rozklad(null),this.wyb=null,this.oczy(null),this.rola.fill(0),this.imp=null,this.drogaZero(),this.korytarz(),this.napisy.trzeba=!0,this.zadanie()),!0;let n=ns(this.A,t,e,this.pl);if(!n.nry.length)return!1;if(this.wyb&&this.wyb.id===t&&this.wyb.str===n.str)return this.zadanie(),!0;this.rozkl&&this.rozklad(null);let r=this.A.E,a=new Set(n.nry),o=qi[t]?qi[t].gal.flatMap(_=>(this.A.poId.get(_)||[]).filter(p=>!r[p].cz)):[];if(!qi[t])for(let _ of n.nry)for(let p of r[_].dz)!a.has(p)&&(!r[p].plec||r[p].plec===this.pl)&&o.push(p);let l=o.slice();for(let _=0;_<o.length&&o.length<900;_++)for(let p of r[o[_]].dz)r[p].id===r[o[_]].id&&r[p].p<=3&&!a.has(p)&&(!r[p].plec||r[p].plec===this.pl)&&o.push(p);this.oczy(t,n.str),this.rola.fill(0);for(let _ of o)if(r[_].ciag)for(let p of r[_].dz)r[p].ul>.94&&!a.has(p)&&(!r[p].plec||r[p].plec===this.pl)&&(this.rola[p]=6);let c=n.nry.reduce((_,p)=>r[p].cz<r[_].cz?p:_,n.nry[0]),h=qh(this.A,c);for(let _ of h)this.rola[_.nr]=2;r[c].rod>=0&&(this.rola[r[c].rod]=3);for(let _ of o)this.rola[_]=4;for(let _ of n.nry)this.rola[_]=5;for(let _ of this.C.tloN||[])for(let p of this.A.poId.get(_)||[])this.rola[p]||(this.rola[p]=7);let f=[0,0,0,0];ci(r[c],r[c].dl*.45,f),this.wyb={id:t,str:n.str,nry:n.nry,gal:o,gl:c,droga:h,srodek:f.slice(0,3)},this.drogaZero();let u=0;for(let _ of h)this.rury.ust(_.nr,1,0,_.od),this.rury.ust(_.nr,1,1,_.do),u=_.od+_.do;let m=h[h.length-1].od;for(let _ of n.nry)_!==c&&(this.rury.ust(_,1,0,m),this.rury.ust(_,1,1,r[_].dl));let d=u;for(let _ of o)this.rury.ust(_,1,0,r[_].d0),this.rury.ust(_,1,1,r[_].dl),d=Math.max(d,r[_].d0+Math.min(r[_].dl,150));if(this.rury.wyslij(),this.imp=this.bez?null:{t:i?-350:0,T:Ze(900+d*1.15,1300,2600),razy:3,dl:d},this.skalaCel=null,i){let _=qi[t];if(_){let[p,g]=this.K.wolne();this.skalaCel=Math.min(p*.8/_.mm[0],g*.8/_.mm[1]),this.K.lec({az:_.widok[0],el:_.widok[1],cel:_.cel,skala:this.skalaCel})}else this.lotDo(n.nry,l,h)}return this.korytarz(),this.napisy.trzeba=!0,this.zadanie(),!0}oczy(t,e){let i=!1;for(let n=t,r=0;n&&r<20;r++){if(n==="t-oczna"){i=!0;break}n=this.A.D[n]&&this.A.D[n].od}this.C.narzadDla(t),this.C.scena(t,e||"S",t&&(this.A.D[t]||{}).r),i!==!!this.C.oczy&&(this.C.oczy=i,this.C.przelicz(),this.gotGl=!1)}drogaZero(){for(let t=0;t<this.N;t++)this.rury.ust(t,1,1,-1);this.rury.wyslij()}lotDo(t,e,i,n){let r=this.A.E,a=this.K,[o,l]=a.wolne(),c=[],h=[0,0,0,0],f=(z,V,U,q)=>{let et=r[z],it=Math.max(2,Math.min(24,Math.ceil((U-V)/8)));for(let lt=0;lt<=it;lt++)ci(et,V+(U-V)*lt/it,h),c.push([h[0],h[1],h[2],q])},u=0;for(let z of t)f(z,0,r[z].dl,1),u=Math.max(u,r[z].dl);for(let z of e)f(z,0,Math.min(r[z].dl,Math.max(18,u*.3,u<70?Math.min(110,r[z].dl*.7):0)),.7);let m=r[t[0]],[d,_]=hu(this.A,t,c,m,a.az),p=d*Math.PI/180,g=_*Math.PI/180,v=[Math.cos(p),Math.sin(p),0],T=[-Math.sin(p)*Math.sin(g),Math.cos(p)*Math.sin(g),Math.cos(g)],M=[-Math.sin(p)*Math.cos(g),Math.cos(p)*Math.cos(g),-Math.sin(g)],w=(z,V)=>z[0]*V[0]+z[1]*V[1]+z[2]*V[2],A=1e9,x=-1e9,y=1e9,R=-1e9,E=0;for(let z of c){let V=w(z,v),U=w(z,T);A=Math.min(A,V),x=Math.max(x,V),y=Math.min(y,U),R=Math.max(R,U),E+=w(z,M)/c.length}let P=(A+x)/2,F=(y+R)/2,L=[0,1,2].map(z=>v[z]*P+T[z]*F+M[z]*E),G=a.calosc(),I=Math.max(...t.map(z=>r[z].r[0])),B=Ze(Math.min(o*.6/Math.max(14,x-A),l*.66/Math.max(14,R-y),44/I,Math.min(o,l)/(62+1.15*Math.max(x-A,R-y))),G*1.02,Math.min(G*34,26));return this.skalaCel=B,a.lec({az:d,el:_,cel:L,skala:B},n)}lec(t,{czas:e,str:i}={}){if(this.koniecWejscia(),this.ognT=["klatka","brzuch","miednica"].includes(t),this.okol=typeof t=="string"&&Yl[t]?t:null,this.napisy.trzeba=!0,t==="calosc"||t==null)return this.K.lec({az:Math.abs(((this.K.az+180)%360+360)%360-180)<60?0:this.K.az,el:0,cel:Vl.cel,skala:this.K.calosc()},e);let n=typeof t=="string"&&Yl[t];if(n){let[a,o]=this.K.wolne(),l=Math.min(a*.86/n[3],o*.88/n[4]);return this.K.lec({cel:n[0],az:n[1],el:n[2],skala:Math.max(l,this.K.calosc())},e)}let r=[].concat(t).flatMap(a=>ns(this.A,a,i,this.pl).nry);return r.length?this.lotDo(r,[],null,e):Promise.resolve(!1)}widok(t,{czas:e}={}){this.koniecWejscia();let i={przod:[0,0],tyl:[180,0],lewy:[90,0],prawy:[-90,0],gora:[null,80],dol:[null,-70]}[t];if(i)return this.K.lec({az:i[0]==null?this.K.az:i[0],el:i[1]},e??700)}obroc(t,e=0){this.koniecWejscia();let i=this.K,n=i.lot?i.lot.b:{az:i.az,el:i.elw,cel:i.cel,w:1/i.skala};return i.lec({az:n.az+t,el:Ze(n.el+e,-88,88),cel:n.cel.slice(),skala:1/n.w},420)}przybliz(t){this.koniecWejscia();let e=this.K,i=e.lot?e.lot.b:{az:e.az,el:e.elw,cel:e.cel,w:1/e.skala},[n,r]=e.granice();return e.lec({az:i.az,el:i.el,cel:i.cel.slice(),skala:Ze(t/i.w,Math.max(Math.exp(n),e.calosc()),Math.exp(r))},380)}warstwy(t){if(t){if(t.zyly>0&&this.odloz&&this.odloz.length){let e=this.odloz;this.odloz=null,this.wczytajPaczki(e,e[0].adres)}Object.assign(this.C.war,t),this.C.przelicz(),this.gotGl=!1,this.zadanie()}return{...this.C.war}}glebokosc(t){return t!=null&&(this.C.gl=Ze(t,0,1),this.C.przelicz(),this.gotGl=!1,this.zadanie()),this.C.gl}podswietl(t,{str:e}={}){this.zlC.fill(0);for(let i of t||[])for(let n of ns(this.A,i,e||this.wyb&&this.wyb.str,this.pl).nry)this.zlC[n]=1;this.rosnie=!0,this.napisy.trzeba=!0,this.zadanie()}podpisy(t=!0){this.napisy.tryb=t,this.napisy.odswiez(),this.napisy.trzeba=!0,this.zadanie()}zakryj(t){this.napisy.zak=t||null,this.napisy.odswiez(),this.napisy.trzeba=!0,this.zadanie()}rozwin(t=!0){this.rozw=!!t,this.zadanie()}plec(t){if(t){let e=t!==this.pl&&this.wyb?this.wyb:null;this.pl=t,this.C.plec=t,e&&(this.wyb=null,this.rozkl&&this.rozkladKoniec(),this.wybierz(e.id,{str:e.str})||this.wybierz(null)),this.C.przelicz(),this.gotGl=!1,this.napisy.trzeba=!0,this.zadanie()}return this.pl}motyw(t){return t&&t!==this.mNazwa&&this.ustMotyw(t),this.mNazwa}margines(t){this.K.margines(t),this.napisy.trzeba=!0,this.odnowR(),this.zadanie()}widoczne(){return this.napisy.lista.map(t=>({...t}))}zmianaListy(){this.listaZm=!0}kam(){let t=this.K;return{az:+(((t.az+180)%360+360)%360-180).toFixed(2),el:+t.elw.toFixed(2),skala:+t.skala.toFixed(4),powiekszenie:+t.m.toFixed(3),srodek:t.cel.map(e=>+e.toFixed(1)),okolica:this.okol||null,w_ruchu:t.wRuchu()}}stan(){return{uklad:this.ukl,kamera:this.kam(),wybor:this.wyb?{id:this.wyb.id,str:this.wyb.str}:null,warstwy:{...this.C.war},glebokosc:this.C.gl,plec:this.pl,motyw:this.mNazwa,rozklad:!!(this.rozkl&&this.rozkl.cel),rozwin:this.rozw,podpisy:this.napisy.tryb,...this.kam()}}ustaw(t){if(!t)return;this.koniecWejscia(),t.motyw&&this.motyw(t.motyw),t.plec&&this.plec(t.plec),t.warstwy&&this.warstwy(t.warstwy),t.glebokosc!=null&&this.glebokosc(t.glebokosc),t.rozwin!=null&&this.rozwin(t.rozwin),t.podpisy!=null&&this.podpisy(t.podpisy),t.kamera&&(this.okol=null),t.wybor!==void 0&&this.wybierz(t.wybor&&t.wybor.id,{str:t.wybor&&t.wybor.str,lot:!1});let e=t.kamera;e&&this.K.lec({az:e.az,el:e.el,cel:e.srodek,skala:Ze((e.powiekszenie||1)*this.K.calosc(),...this.K.granice().map(Math.exp))},0),this.zadanie()}rozklad(t,e){if(t==null||t===!1)return this.rozkl&&this.rozkl.cel&&(this.rozkl.cel=0,this.rozkl.najedz(-1),this.wyb&&this.korytarz(),this.zglosR(!1),this.zadanie()),!0;if(typeof t=="string"&&!(this.wyb&&this.wyb.id===t)&&!this.wybierz(t)||!this.wyb)return!1;if(this.rozkl){if(this.rozkl.wyb===this.wyb)return this.rozkl.cel=1,this.zglosR(!0),this.zadanie(),!0;this.rozkladKoniec()}this.opcR=e,this.rozkl=new Xs(this,this.wyb,e);for(let i of this.rozkl.zbior)this.rury.ust(i,0,0,0);this.rury.wyslij();for(let i of this.krazki)i.cel=0;return this.imp=null,this.napisy.trzeba=!0,this.brud=!0,this.zglosR(!0),this.zadanie(),!0}zglosR(t){this.na.rozklad&&this.na.rozklad(t)}odnowR(){let t=this.rozkl;if(!t||!t.cel||t.wyb!==this.wyb)return;let e=t.t;t.zwolnij(),this.rozkl=new Xs(this,this.wyb,this.opcR),this.rozkl.t=e;for(let i of this.rozkl.zbior)this.rury.ust(i,0,0,0);this.rury.wyslij(),this.brud=!0}rozkladKoniec(){let t=this.rozkl;if(this.rozkl=null,!!t){for(let e of t.zbior){let i=this.wz[e];this.rury.ust(e,0,0,i*i*(3-2*i))}this.rury.wyslij(),t.zwolnij(),this.napisy.trzeba=!0,this.brud=!0,this.zadanie()}}zadanie(){this.praca=!0,!(this.raf||this.koniec||this.utr)&&(this.raf=requestAnimationFrame(t=>this.klatka(t)))}klatka(t){if(this.raf=0,this.koniec||this.utr)return;let e=this.oN==null,i=e?16:Math.max(1,t-this.oN);this.oN=t;let n=Math.min(i,500),r=this.K;this.praca=!1;let a=this.krokWejscia(n)|this.krokMotywu(n),o=r.krok(n)|(r.pal.size&&r.gestem?1:0),l=r.m;(l!==this.mOst||this.rozw!==this.rwO||this.wyb!==this.wyO||this.pl!==this.plO||this.rosnie)&&(this.mOst=l,this.rwO=this.rozw,this.wyO=this.wyb,this.plO=this.pl,this.progi());let c=this.krokStanu(n);this.rosnie=c;let h=this.C.krok(n,this.bez),f=this.krokSoczewki(n),u=this.krokImpulsu(n),m=this.rozkl?this.rozkl.krok(n):!1,d=!!(o||c||h||f||u||m||a);(d||this.brud)&&(d&&e&&this.dprR&&this.ustDpr(Math.min(this.dprM,this.dprR)),d&&!e&&this.pomiar(i),this.rysuj()),(o||c||h||f)&&(this.gotGl=!1);let _=this.napisy.klatka(n,!!(o||c));this.listaZm&&(this.listaZm=!1,this.na.widoczne&&this.na.widoczne(this.widoczne())),this.na.kamera&&(o||!this.kamD)&&(this.kamD=!o,this.na.kamera(this.kam())),r.gestem=!1,d||_||this.praca?this.zadanie():this.cisza()}cisza(){this.na.kamera&&!this.kamD&&(this.kamD=!0,this.na.kamera(this.kam())),this.dpr!==this.dprM&&(this.ustDpr(this.dprM),this.rysuj()),this.czasy.length=0,this.oN=null,clearTimeout(this.tMas),this.tMas=setTimeout(()=>{if(this.koniec||this.raf||this.utr)return;let t=this.napisy,e=t.masSk;t.mas=null,t.maska(),t.masSk!==e&&(t.trzeba=!0,t.t=1e9,this.zadanie())},640),!this.gotGl&&!this.glT&&(this.glT=setTimeout(async()=>{if(this.glT=0,this.koniec||this.utr||this.raf)return;let t=await this.G.licz(this.R,this.C,this.K,this.socz);this.koniec||!t||this.raf||(this.gotGl=!0,this.napisy.trzeba=!0,this.napisy.t=1e9,this.zadanie())},40))}pomiar(t){let e=this.czasy;if(e.push(t),e.length<9)return;e.sort((n,r)=>n-r);let i=e[4];e.length=0,i>26&&this.dpr>.62?(this.dprR=Math.max(.6,this.dpr*(i>55?.62:.82)),this.ustDpr(this.dprR)):i<13&&this.dprR&&this.dprR<this.dprM&&(this.dprR=Math.min(this.dprM,this.dprR*1.12))}rysuj(){let{R:t,K:e,rury:i,C:n,socz:r}=this,a=i.u,o=this.dpr,l=e.W;this.brud=!1,this.klatek++,t.info.reset();{let c=this.mot.tlumA*(this.C.tlumK??1);this.tA=this.bez||this.tA==null?c:this.tA+(c-this.tA)*.12,a.uTlumA.value=this.tA}a.uPx.value=e.f*o,a.uGrub.value=(l<720?.95:1.1)*o,a.uObrys.value=(l<720?.85:.9)*o,i.matP.uniforms.uNad.value=11*o,a.uEkr.value.set(l*o,e.H*o),this.fr.setFromProjectionMatrix(this.mx.multiplyMatrices(e.kam.projectionMatrix,e.kam.matrixWorldInverse)),i.odsiej(this.fr,this.wz,this.wyrJest,this.przyg,e.skala*o*1.25),r.rysuj(t,e),n.odsiej(e,this.fr),this.tlo.ustaw(e),t.clear(),t.render(this.tlo.scena,e.kam),t.render(n.pelne,e.kam),t.render(this.sD,e.kam),i.posw.visible&&t.render(this.sP,e.kam),t.render(this.sR,e.kam),i.tlum.visible&&t.render(this.sT,e.kam),n.jestSzklo&&t.render(n.szklo,e.kam),t.render(n.skora,e.kam),this.rozkl&&this.rozkl.rysuj(t)}diag(){return{klatki:this.klatek,trojkaty:this.R.info.render.triangles,wywolania:this.R.info.render.calls,dpr:this.dpr,egz:this.N,rury:this.rury.nt,pierscieni:this.rury.pier,budowa_ms:this.czasBud,wierzch:this.rury.nv,cialo:this.C.trojkaty,praca:!!(this.raf||this.glT||this.laduje),wyrosle:this.wz.reduce((t,e)=>t+(e>.5),0)}}zamknij(){if(this.koniec)return;this.koniec=!0,cancelAnimationFrame(this.raf),this.rozkl&&(this.rozkl.zwolnij(),this.rozkl=null),clearTimeout(this.glT),clearTimeout(this.tMas),clearTimeout(this.tKlik),clearTimeout(this.tUtr),this.ob&&this.ob.disconnect(),document.removeEventListener("visibilitychange",this.fWid);let t=this.R.domElement;t.removeEventListener("webglcontextlost",this.fUtr),t.removeEventListener("webglcontextrestored",this.fWr),this.K.zwolnij();for(let e of this.zas.values())e.rury.zwolnij();this.socz.zwolnij(),this.C.zwolnij(),this.G.zwolnij(),this.tlo.zwolnij(),this.napisy.zwolnij(),this.dym.remove(),this.R.dispose(),this.R.forceContextLoss(),t.remove(),this.el.classList.remove("a3d","noc","dzien","nad","ciag")}};qs.prototype.le\u0107=qs.prototype.lec;async function Gg(s,t={}){let e=t.na||{};try{let i=await Za(typeof t.dane=="string"?await Kl(t.dane):t.dane);if(!i||!Array.isArray(i.e))throw Object.assign(new Error("Brak danych t\u0119tnic."),{kod:"dane"});let n=new qs(s,t,i);return n.laduje=!!t.cialo,n.wczytajCialo(t.cialo).finally(()=>{n.laduje=!1}),n}catch(i){throw e.blad&&e.blad(i),i}}return bu(Vg);})();
