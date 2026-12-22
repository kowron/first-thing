/* Atlas tętnic 3D – silnik. three.js (MIT). Ciało: BodyParts3D, © The Database Center for Life Science, CC BY 4.0 */
var Atlas3D=(()=>{var lo=Object.defineProperty;var gu=Object.getOwnPropertyDescriptor;var xu=Object.getOwnPropertyNames;var _u=Object.prototype.hasOwnProperty;var yu=(s,t)=>{for(var e in t)lo(s,e,{get:t[e],enumerable:!0})},vu=(s,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of xu(t))!_u.call(s,n)&&n!==e&&lo(s,n,{get:()=>t[n],enumerable:!(i=gu(t,n))||i.enumerable});return s};var Mu=s=>vu(lo({},"__esModule",{value:!0}),s);var Gg={};yu(Gg,{OKOLICE:()=>Wl,otworz:()=>Bg,rozkodujDane:()=>Za});var Ec=0,Oo=1,Rc=2;var Ts=1,Cc=2,Kn=3,Pe=0,Xe=1,Fe=2,xn=0,jn=1,Bo=2,Go=3,Vo=4,$n=5;var Bi=100,Pc=101,zc=102,Ic=103,jr=104,$r=200,sn=201,Lc=202,Dc=203,Jn=204,_n=205,Nc=206,kc=207,Uc=208,Fc=209,Oc=210,Bc=211,Gc=212,Vc=213,Hc=214,Mr=0,Sr=1,br=2,Ui=3,wr=4,Ar=5,Bn=6,Tr=7,Ho=0,Wc=1,Xc=2,Ei=0,Wo=1,Xo=2,qo=3,Yo=4,Zo=5,Ko=6,Es=7;var jo=300,Gi=301,rn=302,Rs=303,Cs=304,Gn=1e3,Mi=1001,Er=1002,re=1003,Jr=1004;var $o=1005;var be=1006,qc=1007;var Vi=1008;var qe=1009,Jo=1010,Qo=1011,Qn=1012,Qr=1013,mi=1014,Oe=1015,ti=1016,ta=1017,ea=1018,yn=1020,tl=35902,el=35899,il=1021,nl=1022,Le=1023,bi=1026,Ri=1027,sl=1028,ia=1029,ai=1030,na=1031;var sa=1033,Ps=33776,zs=33777,Is=33778,Ls=33779,ra=35840,aa=35841,oa=35842,la=35843,ca=36196,ha=37492,ua=37496,da=37488,fa=37489,Ds=37490,pa=37491,ma=37808,ga=37809,xa=37810,_a=37811,ya=37812,va=37813,Ma=37814,Sa=37815,ba=37816,wa=37817,Aa=37818,Ta=37819,Ea=37820,Ra=37821,Ca=36492,Pa=36494,za=36495,Ia=36283,La=36284,Ns=36285,Da=36286;var hs=2300,Rr=2301,yr=2302,Lo=2303,Do=2400,No=2401,ko=2402;var Yc=3200;var rl=0,Zc=1,Hi="",$e="srgb",us="srgb-linear",ds="linear",oe="srgb";var vr=7680;var Kc=519,jc=512,$c=513,Jc=514,al=515,Qc=516,th=517,ol=518,ll=519,eh=35044,Na=35048;var Be="300 es",ii=2e3,fs=2001;function Su(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var bu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bu.Float16Array=Float16Array);function wu(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ih(){let s=ps("canvas");return s.style.display="block",s}var nc={},Vn=null;function cl(...s){let t="THREE."+s.shift();Vn?Vn("log",t,...s):console.log(t,...s)}function nh(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Wt(...s){s=nh(s);let t="THREE."+s.shift();if(Vn)Vn("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=nh(s);let t="THREE."+s.shift();if(Vn)Vn("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Si(...s){let t=s.join(" ");t in nc||(nc[t]=!0,Wt(...s))}function sh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var rh={[Mr]:Mr,[br]:Bn,[wr]:wr,[Ui]:Ar,[Sr]:Sr,[Bn]:br,[Tr]:Tr,[Ar]:Ui},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var co=Math.PI/180,Cr=180/Math.PI;function ks(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[s&255]+ke[s>>8&255]+ke[s>>16&255]+ke[s>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function Au(s,t){return(s%t+t)%t}function ho(s,t,e){return(1-e)*s+e*t}function ka(s){return Math.pow(2,Math.floor(Math.log2(s)))}function hl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tu(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Eu(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ml=class ml{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ml.prototype.isVector2=!0;var Yt=ml,Ai=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],m=r[a+1],f=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==m||h!==f){let p=l*u+c*m+h*f+d*_;p<0&&(u=-u,m=-m,f=-f,_=-_,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);g=Math.sin(g*y)/E,o=Math.sin(o*y)/E,l=l*g+u*o,c=c*g+m*o,h=h*g+f*o,d=d*g+_*o}else{l=l*g+u*o,c=c*g+m*o,h=h*g+f*o,d=d*g+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],m=r[a+2],f=r[a+3];return t[e]=o*f+h*d+l*m-c*u,t[e+1]=l*f+h*u+c*d-o*m,t[e+2]=c*f+h*m+o*u-l*d,t[e+3]=h*f-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),m=l(n/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d-u*m*f;break;case"YXZ":this._x=u*h*d+c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d+u*m*f;break;case"ZXY":this._x=u*h*d-c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d-u*m*f;break;case"ZYX":this._x=u*h*d-c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d+u*m*f;break;case"YZX":this._x=u*h*d+c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d-u*m*f;break;case"XZY":this._x=u*h*d-c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d+u*m*f;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-n)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(n+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(n+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-n)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gl=class gl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return uo.copy(this).projectOnVector(t),this.sub(uo)}reflect(t){return this.sub(uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gl.prototype.isVector3=!0;var W=gl,uo=new W,sc=new Ai,xl=class xl{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],m=i[5],f=i[8],_=n[0],p=n[3],g=n[6],y=n[1],E=n[4],b=n[7],S=n[2],w=n[5],x=n[8];return r[0]=a*_+o*y+l*S,r[3]=a*p+o*E+l*w,r[6]=a*g+o*b+l*x,r[1]=c*_+h*y+d*S,r[4]=c*p+h*E+d*w,r[7]=c*g+h*b+d*x,r[2]=u*_+m*y+f*S,r[5]=u*p+m*E+f*w,r[8]=u*g+m*b+f*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,f=e*d+i*u+n*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return t[0]=d*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=u*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-o*e)*_,t[6]=m*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fo.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fo.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xl.prototype.isMatrix3=!0;var qt=xl,fo=new qt,rc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ru(){let s={enabled:!0,workingColorSpace:us,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(n.r=ki(n.r),n.g=ki(n.g),n.b=ki(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(n.r=On(n.r),n.g=On(n.g),n.b=On(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Hi?ds:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[us]:{primaries:t,whitePoint:i,transfer:ds,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),s}var ee=Ru();function ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function On(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Tn,Pr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Tn===void 0&&(Tn=ps("canvas")),Tn.width=t.width,Tn.height=t.height;let n=Tn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Tn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ps("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ki(e[i]/255)*255):e[i]=ki(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cu=0,Hn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(po(n[a].image)):r.push(po(n[a]))}else r=po(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function po(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Pu=0,mo=new W,Ze=class s extends wi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Mi,n=Mi,r=be,a=Vi,o=Le,l=qe,c=s.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=ks(),this.name="",this.source=new Hn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mo).x}get height(){return this.source.getSize(mo).y}get depth(){return this.source.getSize(mo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gn:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Er:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gn:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Er:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=jo;Ze.DEFAULT_ANISOTROPY=1;var _l=class _l{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],f=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(f-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(f+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(m+1)/2,S=(g+1)/2,w=(h+u)/4,x=(d+_)/4,M=(f+p)/4;return E>b&&E>S?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=w/i,r=x/i):b>S?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=w/n,r=M/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=x/r,n=M/r),this.set(i,n,r,e),this}let y=Math.sqrt((p-f)*(p-f)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-f)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_l.prototype.isVector4=!0;var ce=_l,zr=class extends wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Hn(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends zr{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ms=class extends Ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=re,this.minFilter=re,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wn=class extends Ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=re,this.minFilter=re,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kr=class Kr{constructor(t,e,i,n,r,a,o,l,c,h,d,u,m,f,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,m,f,_,p)}set(t,e,i,n,r,a,o,l,c,h,d,u,m,f,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=m,g[7]=f,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kr().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/En.setFromMatrixColumn(t,0).length(),r=1/En.setFromMatrixColumn(t,1).length(),a=1/En.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*d,f=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+f*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=f+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*d,f=c*h,_=c*d;e[0]=u+_*o,e[4]=f*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-f,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*d,f=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=f+m*o,e[1]=m+f*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*d,f=o*h,_=o*d;e[0]=l*h,e[4]=f*c-m,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=m*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,f=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=f*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+f,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,m=a*c,f=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=m*d-f,e[2]=f*d-m,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zu,t,Iu)}lookAt(t,e,i){let n=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Zi.crossVectors(i,Ke),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Zi.crossVectors(i,Ke)),Zi.normalize(),Zs.crossVectors(Ke,Zi),n[0]=Zi.x,n[4]=Zs.x,n[8]=Ke.x,n[1]=Zi.y,n[5]=Zs.y,n[9]=Ke.y,n[2]=Zi.z,n[6]=Zs.z,n[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],m=i[13],f=i[2],_=i[6],p=i[10],g=i[14],y=i[3],E=i[7],b=i[11],S=i[15],w=n[0],x=n[4],M=n[8],C=n[12],T=n[1],z=n[5],F=n[9],D=n[13],G=n[2],V=n[6],$=n[10],P=n[14],O=n[3],k=n[7],X=n[11],K=n[15];return r[0]=a*w+o*T+l*G+c*O,r[4]=a*x+o*z+l*V+c*k,r[8]=a*M+o*F+l*$+c*X,r[12]=a*C+o*D+l*P+c*K,r[1]=h*w+d*T+u*G+m*O,r[5]=h*x+d*z+u*V+m*k,r[9]=h*M+d*F+u*$+m*X,r[13]=h*C+d*D+u*P+m*K,r[2]=f*w+_*T+p*G+g*O,r[6]=f*x+_*z+p*V+g*k,r[10]=f*M+_*F+p*$+g*X,r[14]=f*C+_*D+p*P+g*K,r[3]=y*w+E*T+b*G+S*O,r[7]=y*x+E*z+b*V+S*k,r[11]=y*M+E*F+b*$+S*X,r[15]=y*C+E*D+b*P+S*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],f=t[3],_=t[7],p=t[11],g=t[15],y=l*m-c*u,E=o*m-c*d,b=o*u-l*d,S=a*m-c*h,w=a*u-l*h,x=a*d-o*h;return e*(_*y-p*E+g*b)-i*(f*y-p*S+g*w)+n*(f*E-_*S+g*x)-r*(f*b-_*w+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],f=t[12],_=t[13],p=t[14],g=t[15],y=e*o-i*a,E=e*l-n*a,b=e*c-r*a,S=i*l-n*o,w=i*c-r*o,x=n*c-r*l,M=h*_-d*f,C=h*p-u*f,T=h*g-m*f,z=d*p-u*_,F=d*g-m*_,D=u*g-m*p,G=y*D-E*F+b*z+S*T-w*C+x*M;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return t[0]=(o*D-l*F+c*z)*V,t[1]=(n*F-i*D-r*z)*V,t[2]=(_*x-p*w+g*S)*V,t[3]=(u*w-d*x-m*S)*V,t[4]=(l*T-a*D-c*C)*V,t[5]=(e*D-n*T+r*C)*V,t[6]=(p*b-f*x-g*E)*V,t[7]=(h*x-u*b+m*E)*V,t[8]=(a*F-o*T+c*M)*V,t[9]=(i*T-e*F-r*M)*V,t[10]=(f*w-_*b+g*y)*V,t[11]=(d*b-h*w-m*y)*V,t[12]=(o*C-a*z-l*M)*V,t[13]=(e*z-i*C+n*M)*V,t[14]=(_*E-f*S-p*y)*V,t[15]=(h*S-d*E+u*y)*V,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,f=r*d,_=a*h,p=a*d,g=o*d,y=l*c,E=l*h,b=l*d,S=i.x,w=i.y,x=i.z;return n[0]=(1-(_+g))*S,n[1]=(m+b)*S,n[2]=(f-E)*S,n[3]=0,n[4]=(m-b)*w,n[5]=(1-(u+g))*w,n[6]=(p+y)*w,n[7]=0,n[8]=(f+E)*x,n[9]=(p-y)*x,n[10]=(1-(u+_))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=En.set(n[0],n[1],n[2]).length(),o=En.set(n[4],n[5],n[6]).length(),l=En.set(n[8],n[9],n[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,h=1/o,d=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,e.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=ii,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),m=(i+n)/(i-n),f,_;if(l)f=r/(a-r),_=a*r/(a-r);else if(o===ii)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===fs)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=ii,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),m=-(i+n)/(i-n),f,_;if(l)f=1/(a-r),_=a/(a-r);else if(o===ii)f=-2/(a-r),_=-(a+r)/(a-r);else if(o===fs)f=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Kr.prototype.isMatrix4=!0;var ge=Kr,En=new W,hi=new ge,zu=new W(0,0,0),Iu=new W(1,1,1),Zi=new W,Zs=new W,Ke=new W,oc=new ge,lc=new Ai,Ji=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lc.setFromEuler(this),this.setFromQuaternion(lc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lu=0,cc=new W,Rn=new Ai,zi=new ge,Ks=new W,as=new W,Du=new W,Nu=new Ai,hc=new W(1,0,0),uc=new W(0,1,0),dc=new W(0,0,1),fc={type:"added"},ku={type:"removed"},Cn={type:"childadded",child:null},go={type:"childremoved",child:null},xo=!0,_o=!0,Ti=class s extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,e=new Ji,i=new Ai,n=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ge},normalMatrix:{value:new qt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=xo,this.matrixWorldAutoUpdate=_o,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.multiply(Rn),this}rotateOnWorldAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.premultiply(Rn),this}rotateX(t){return this.rotateOnAxis(hc,t)}rotateY(t){return this.rotateOnAxis(uc,t)}rotateZ(t){return this.rotateOnAxis(dc,t)}translateOnAxis(t,e){return cc.copy(t).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hc,t)}translateY(t){return this.translateOnAxis(uc,t)}translateZ(t){return this.translateOnAxis(dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ks.copy(t):Ks.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(as,Ks,this.up):zi.lookAt(Ks,as,this.up),this.quaternion.setFromRotationMatrix(zi),n&&(zi.extractRotation(n.matrixWorld),Rn.setFromRotationMatrix(zi),this.quaternion.premultiply(Rn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fc),Cn.child=t,this.dispatchEvent(Cn),Cn.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),go.child=t,this.dispatchEvent(go),go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fc),Cn.child=t,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,Du),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Nu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_o}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_o=t}};Ti.DEFAULT_UP=new W(0,1,0);var pn=class extends Ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uu={type:"move"},Xn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,f=.005;c.inputState.pinching&&u>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uu)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},cn={h:0,s:0,l:0};function yo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ee.workingColorSpace){if(t=Au(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yo(a,r,t+1/3),this.g=yo(a,r,t),this.b=yo(a,r,t-1/3)}return ee.colorSpaceToWorking(this,n),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=ah[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ee.workingToColorSpace(Ue.copy(this),t),Math.round(ie(Ue.r*255,0,255))*65536+Math.round(ie(Ue.g*255,0,255))*256+Math.round(ie(Ue.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ue.copy(this),e);let i=Ue.r,n=Ue.g,r=Ue.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=$e){ee.workingToColorSpace(Ue.copy(this),t);let e=Ue.r,i=Ue.g,n=Ue.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(cn),ui.s===0&&(ui.h=cn.h),cn.s===0&&(cn.h=ui.h);let i=ho(ui.h,cn.h,e),n=ho(ui.s,cn.s,e),r=ho(ui.l,cn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new Qt;Qt.NAMES=ah;var Ie=class extends Ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new W,Ii=new W,vo=new W,Li=new W,Pn=new W,zn=new W,pc=new W,Mo=new W,So=new W,bo=new W,wo=new ce,Ao=new ce,To=new ce,xs=class s{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),di.subVectors(t,e),n.cross(di);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){di.subVectors(n,e),Ii.subVectors(i,e),vo.subVectors(t,e);let a=di.dot(di),o=di.dot(Ii),l=di.dot(vo),c=Ii.dot(Ii),h=Ii.dot(vo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-m-f,f,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return wo.setScalar(0),Ao.setScalar(0),To.setScalar(0),wo.fromBufferAttribute(t,e),Ao.fromBufferAttribute(t,i),To.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(wo,r.x),a.addScaledVector(Ao,r.y),a.addScaledVector(To,r.z),a}static isFrontFacing(t,e,i,n){return di.subVectors(i,e),Ii.subVectors(t,e),di.cross(Ii).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),di.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Pn.subVectors(n,i),zn.subVectors(r,i),Mo.subVectors(t,i);let l=Pn.dot(Mo),c=zn.dot(Mo);if(l<=0&&c<=0)return e.copy(i);So.subVectors(t,n);let h=Pn.dot(So),d=zn.dot(So);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Pn,a);bo.subVectors(t,r);let m=Pn.dot(bo),f=zn.dot(bo);if(f>=0&&m<=f)return e.copy(r);let _=m*c-l*f;if(_<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(zn,o);let p=h*f-m*d;if(p<=0&&d-h>=0&&m-f>=0)return pc.subVectors(r,n),o=(d-h)/(d-h+(m-f)),e.copy(n).addScaledVector(pc,o);let g=1/(p+_+u);return a=_*g,o=u*g,e.copy(i).addScaledVector(Pn,a).addScaledVector(zn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),js.copy(i.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(os),$s.subVectors(this.max,os),In.subVectors(t.a,os),Ln.subVectors(t.b,os),Dn.subVectors(t.c,os),!Eo(Fu,In,Ln,Dn,$s)))return!1;Ki.subVectors(Ln,In),ji.subVectors(Dn,Ln),hn.subVectors(In,Dn);let e=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-hn.z,hn.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,hn.z,0,-hn.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-hn.y,hn.x,0];return Eo(e,In,Ln,Dn,$s)?(Js.crossVectors(Ki,ji),e=[Js.x,Js.y,Js.z],Eo(e,In,Ln,Dn,$s)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new W,new W,new W,new W,new W,new W,new W,new W],fi=new W,js=new Qi,In=new W,Ln=new W,Dn=new W,Ki=new W,ji=new W,hn=new W,os=new W,$s=new W,Js=new W,un=new W,Fu=[1,0,0,0,1,0,0,0,1];function Eo(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){un.fromArray(s,r);let o=n.x*Math.abs(un.x)+n.y*Math.abs(un.y)+n.z*Math.abs(un.z),l=t.dot(un),c=e.dot(un),h=i.dot(un);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Se=new W,Qs=new Yt,Ou=0,le=class extends wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ou++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=eh,this.updateRanges=[],this.gpuType=Oe,this.version=0,this._normalizationScale=t!==void 0?hl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qs.fromBufferAttribute(this,e),Qs.applyMatrix3(t),this.setXY(e,Qs.x,Qs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eu(t,this.array)}};var _s=class extends le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ys=class extends le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ni=class extends le{constructor(t,e,i){super(new Float32Array(t),e,i)}},Bu=new Qi,ls=new W,Ro=new W,Je=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bu.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);let e=ls.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ls,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(Ro)),this.expandByPoint(ls.copy(t.center).sub(Ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gu=0,ei=new ge,Co=new Ti,Nn=new W,je=new Qi,cs=new Qi,yi=new W,tr=new W,er=new W,ye=class s extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?ys:_s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,i){return ei.makeTranslation(t,e,i),this.applyMatrix4(ei),this}scale(t,e,i){return ei.makeScale(t,e,i),this.applyMatrix4(ei),this}lookAt(t){return Co.lookAt(t),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nn).negate(),this.translate(Nn.x,Nn.y,Nn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ni(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];je.setFromBufferAttribute(r),this.morphTargetsRelative?(tr.addVectors(this.boundingBox.min,je.min),er.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(tr),this.boundingBox.expandByPoint(er)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(tr.addVectors(je.min,cs.min),er.addVectors(je.max,cs.max),je.expandByPoint(tr),je.expandByPoint(er)):(je.expandByPoint(cs.min),je.expandByPoint(cs.max))}je.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)yi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(yi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yi.fromBufferAttribute(o,c),l&&(Nn.fromBufferAttribute(t,c),yi.add(Nn)),n=Math.max(n,i.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new W,l[C]=new W;let h=new W,d=new W,u=new W,m=new Yt,f=new Yt,_=new Yt,p=new W,g=new W;function y(C,T,z){c[C]=c[T]=c[z]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,T),u.fromBufferAttribute(i,z),m.fromBufferAttribute(r,C),f.fromBufferAttribute(r,T),_.fromBufferAttribute(r,z),d.sub(h),u.sub(h),f.sub(m),_.sub(m);let F=1/(f.x*_.y-_.x*f.y);isFinite(F)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(F),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-_.x).multiplyScalar(F),o[C].add(p),o[T].add(p),o[z].add(p),l[C].add(g),l[T].add(g),l[z].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,T=E.length;C<T;++C){let z=E[C],F=z.start,D=z.count;for(let G=F,V=Math.min(t.count,F+D);G<V;G+=3)y(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new W,S=new W,w=new W,x=new W;function M(C){w.fromBufferAttribute(n,C),x.copy(w);let T=o[C];b.copy(T),b.sub(w.multiplyScalar(w.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),S.crossVectors(x,T);let F=S.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,F)}for(let C=0,T=i.count;C<T;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let n=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,d=new W;if(t)for(let u=0,m=t.count;u<m;u+=3){let f=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yi.fromBufferAttribute(t,e),yi.normalize(),t.setXYZ(e,yi.x,yi.y,yi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),m=0,f=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let g=0;g<h;g++)u[f++]=c[m++]}return new le(u,h,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Po=new W,Vu=new W,Hu=new qt,pi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Po.subVectors(i,e).cross(Vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Po),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Hu.getNormalMatrix(t),n=this.coplanarPoint(Po).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wu=0,mn=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=jn,this.side=Pe,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jn,this.blendDst=_n,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ni=new W,zo=new W,ir=new W,nr=new W,Ir=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){zo.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(zo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ir),o=nr.dot(this.direction),l=-nr.dot(ir),c=nr.lengthSq(),h=Math.abs(1-a*a),d,u,m,f;if(h>0)if(d=a*l-o,u=a*o-l,f=r*h,d>=0)if(u>=-f)if(u<=f){let _=1/h;d*=_,u*=_,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(zo).addScaledVector(ir,u),m}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let i=Ni.dot(this.direction),n=Ni.dot(Ni)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,f=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=i.x-a.x,y=i.y-a.y,E=i.z-a.z,b=Math.abs(l),S=Math.abs(c),w=Math.abs(h),x,M,C,T,z,F,D,G,V,$,P,O;if(b>=S&&b>=w?(C=l,F=d,V=f,O=g,l>=0?(x=c,M=h,T=u,z=m,D=_,G=p,$=y,P=E):(x=h,M=c,T=m,z=u,D=p,G=_,$=E,P=y)):S>=w?(C=c,F=u,V=_,O=y,c>=0?(x=h,M=l,T=m,z=d,D=p,G=f,$=E,P=g):(x=l,M=h,T=d,z=m,D=f,G=p,$=g,P=E)):(C=h,F=m,V=p,O=E,h>=0?(x=l,M=c,T=d,z=u,D=f,G=_,$=g,P=y):(x=c,M=l,T=u,z=d,D=_,G=f,$=y,P=g)),C===0)return null;let k=x/C,X=M/C,K=1/C,rt=T-k*F,dt=z-X*F,B=D-k*V,st=G-X*V,at=$-k*O,lt=P-X*O,I=at*st-lt*B,Z=rt*lt-dt*at,mt=B*dt-st*rt;if(n){if(I<0||Z<0||mt<0)return null}else if((I<0||Z<0||mt<0)&&(I>0||Z>0||mt>0))return null;let ft=I+Z+mt;if(ft===0)return null;let Pt=K*(I*F+Z*V+mt*O);return(ft>0?Pt<0:Pt>0)?null:this.at(Pt/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lr=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mc=new ge,dn=new Ir,sr=new Je,gc=new W,rr=new W,ar=new W,or=new W,xc=new W,_c=new W,yc=new W,lr=new Yt,cr=new Yt,hr=new Yt,Io=new ce,ur=new ce,vc=new W,dr=new W,me=class extends Ti{constructor(t=new ye,e=new Lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ur.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Io.fromBufferAttribute(a[c],e),o?ur.addScaledVector(Io,d):ur.addScaledVector(Io.sub(i),d))}i.add(ur)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sr.copy(i.boundingSphere),sr.applyMatrix4(r),dn.copy(t.ray).recast(t.near),!(sr.containsPoint(dn.origin)===!1&&(dn.intersectSphere(sr,gc)===null||dn.origin.distanceToSquared(gc)>(t.far-t.near)**2))&&(mc.copy(r).invert(),dn.copy(t.ray).applyMatrix4(mc),!(i.boundingBox!==null&&dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,dn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,_=u.length;f<_;f++){let p=u[f],g=a[p.materialIndex],y=Math.max(p.start,m.start),E=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let b=y,S=E;b<S;b+=3){let w=o.getX(b),x=o.getX(b+1),M=o.getX(b+2);n=fr(this,g,t,i,c,h,d,w,x,M),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let f=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=f,g=_;p<g;p+=3){let y=o.getX(p),E=o.getX(p+1),b=o.getX(p+2);n=fr(this,a,t,i,c,h,d,y,E,b),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,_=u.length;f<_;f++){let p=u[f],g=a[p.materialIndex],y=Math.max(p.start,m.start),E=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=y,S=E;b<S;b+=3){let w=b,x=b+1,M=b+2;n=fr(this,g,t,i,c,h,d,w,x,M),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let f=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=f,g=_;p<g;p+=3){let y=p,E=p+1,b=p+2;n=fr(this,a,t,i,c,h,d,y,E,b),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Xu(s,t,e,i,n,r,a,o){let l;if(t.side===Xe?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Pe,o),l===null)return null;dr.copy(o),dr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:s}}function fr(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,rr),s.getVertexAttribute("position",l,ar),s.getVertexAttribute("position",c,or);let h=Xu(s,t,e,i,rr,ar,or,vc);if(h){let d=new W;xs.getBarycoord(vc,rr,ar,or,d),n&&(s.getVertexAttribute("uv",o,lr),s.getVertexAttribute("uv",l,cr),s.getVertexAttribute("uv",c,hr),h.uv=new Yt().addScaledVector(lr,d.x).addScaledVector(cr,d.y).addScaledVector(hr,d.z)),r&&(s.getVertexAttribute("uv1",o,lr),s.getVertexAttribute("uv1",l,cr),s.getVertexAttribute("uv1",c,hr),h.uv1=new Yt().addScaledVector(lr,d.x).addScaledVector(cr,d.y).addScaledVector(hr,d.z)),a&&(s.getVertexAttribute("normal",o,xc),s.getVertexAttribute("normal",l,_c),s.getVertexAttribute("normal",c,yc),h.normal=new W().addScaledVector(xc,d.x).addScaledVector(_c,d.y).addScaledVector(yc,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};xs.getNormal(rr,ar,or,u.normal),h.face=u,h.barycoord=d}return h}var si=class extends Ze{constructor(t=null,e=1,i=1,n,r,a,o,l,c=re,h=re,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class extends le{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var fn=new Je,qu=new Yt(.5,.5),pr=new W,Fi=class{constructor(t=new pi,e=new pi,i=new pi,n=new pi,r=new pi,a=new pi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],f=r[8],_=r[9],p=r[10],g=r[11],y=r[12],E=r[13],b=r[14],S=r[15];if(n[0].setComponents(c-a,m-h,g-f,S-y).normalize(),n[1].setComponents(c+a,m+h,g+f,S+y).normalize(),n[2].setComponents(c+o,m+d,g+_,S+E).normalize(),n[3].setComponents(c-o,m-d,g-_,S-E).normalize(),i)n[4].setComponents(l,u,p,b).normalize(),n[5].setComponents(c-l,m-u,g-p,S-b).normalize();else if(n[4].setComponents(c-l,m-u,g-p,S-b).normalize(),e===ii)n[5].setComponents(c+l,m+u,g+p,S+b).normalize();else if(e===fs)n[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fn)}intersectsSprite(t){fn.center.set(0,0,0);let e=qu.distanceTo(t.center);return fn.radius=.7071067811865476+e,fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(fn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(pr.x=n.normal.x>0?t.max.x:t.min.x,pr.y=n.normal.y>0?t.max.y:t.min.y,pr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mc=new ge,Dr=class s{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Fi),i[n].setFromProjectionMatrix(Mc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Fi),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var vs=class extends Ze{constructor(t=[],e=Gi,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Oi=class extends Ze{constructor(t,e,i=mi,n,r,a,o=re,l=re,c,h=bi,d=1){if(h!==bi&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ms=class extends Oi{constructor(t,e=mi,i=Gi,n,r,a=re,o=re,l,c=bi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ss=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yn=class s extends ye{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,m=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ni(c,3)),this.setAttribute("normal",new ni(h,3)),this.setAttribute("uv",new ni(d,2));function f(_,p,g,y,E,b,S,w,x,M,C){let T=b/x,z=S/M,F=b/2,D=S/2,G=w/2,V=x+1,$=M+1,P=0,O=0,k=new W;for(let X=0;X<$;X++){let K=X*z-D;for(let rt=0;rt<V;rt++){let dt=rt*T-F;k[_]=dt*y,k[p]=K*E,k[g]=G,c.push(k.x,k.y,k.z),k[_]=0,k[p]=0,k[g]=w>0?1:-1,h.push(k.x,k.y,k.z),d.push(rt/x),d.push(1-X/M),P+=1}}for(let X=0;X<M;X++)for(let K=0;K<x;K++){let rt=u+K+V*X,dt=u+K+V*(X+1),B=u+(K+1)+V*(X+1),st=u+(K+1)+V*X;l.push(rt,dt,st),l.push(dt,B,st),O+=6}o.addGroup(m,O,C),m+=O,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gn=class s extends ye{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,m=[],f=[],_=[],p=[];for(let g=0;g<h;g++){let y=g*u-a;for(let E=0;E<c;E++){let b=E*d-r;f.push(b,-y,0),_.push(0,0,1),p.push(E/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let E=y+c*g,b=y+c*(g+1),S=y+1+c*(g+1),w=y+1+c*g;m.push(E,b,w),m.push(b,S,w)}this.setIndex(m),this.setAttribute("position",new ni(f,3)),this.setAttribute("normal",new ni(_,3)),this.setAttribute("uv",new ni(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function vn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Sc(n))n.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Sc(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ge(s){let t={};for(let e=0;e<s.length;e++){let i=vn(s[e]);for(let n in i)t[n]=i[n]}return t}function Sc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Yu(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ul(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var oh={clone:vn,merge:Ge},Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=Ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vn(t.uniforms),this.uniformsGroups=Yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Yt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new W().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ce().fromArray(n.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ce=class extends ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Nr=class extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kr=class extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function mr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var tn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ur=class extends tn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Do,endingEnd:Do}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case No:r=t,o=2*e-i;break;case ko:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case No:a=t,l=2*i-e;break;case ko:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,f=(i-e)/(n-e),_=f*f,p=_*f,g=-u*p+2*u*_-u*f,y=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*f+1,E=(-1-m)*p+(1.5+m)*_+.5*f,b=m*p-m*_;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+y*a[c+S]+E*a[l+S]+b*a[d+S];return r}},Fr=class extends tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Or=class extends tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Br=class extends tn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(i-e)/(n-e),_=1-f;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*f;return r}let u=o*2,m=t-1;for(let f=0;f!==o;++f){let _=a[c+f],p=a[l+f],g=m*u+f*2,y=d[g],E=d[g+1],b=t*u+f*2,S=h[b],w=h[b+1],x=$u(i,e,y,S,n);r[f]=lh(x,_,E,w,p)}return r}};function lh(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function ju(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function $u(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=lh(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=ju(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qe=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kn(e,this.TimeBufferType),this.values=kn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:kn(t.times,Array),values:kn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),mr(t.settings)&&(i.settings={inTangents:kn(t.settings.inTangents,Array),outTangents:kn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Or(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Br(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case hs:e=this.InterpolantFactoryMethodDiscrete;break;case Rr:e=this.InterpolantFactoryMethodLinear;break;case yr:e=this.InterpolantFactoryMethodSmooth;break;case Lo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return yr;case this.InterpolantFactoryMethodBezier:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;mr(this.settings)&&(bc(this.settings.inTangents,t),bc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;mr(this.settings)&&(wc(this.settings.inTangents,t),wc(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&wu(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===yr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,m=d+i;for(let f=0;f!==i;++f){let _=e[d+f];if(_!==e[u+f]||_!==e[m+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let m=0;m!==i;++m)e[u+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,mr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bc(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function wc(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Qe.prototype.ValueTypeName="";Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=Rr;var en=class extends Qe{constructor(t,e,i){super(t,e,i)}};en.prototype.ValueTypeName="bool";en.prototype.ValueBufferType=Array;en.prototype.DefaultInterpolation=hs;en.prototype.InterpolantFactoryMethodLinear=void 0;en.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends Qe{constructor(t,e,i,n){super(t,e,i,n)}};Gr.prototype.ValueTypeName="color";var Vr=class extends Qe{constructor(t,e,i,n){super(t,e,i,n)}};Vr.prototype.ValueTypeName="number";var Hr=class extends tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},bs=class extends Qe{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Hr(this.times,this.values,this.getValueSize(),t)}};bs.prototype.ValueTypeName="quaternion";bs.prototype.InterpolantFactoryMethodSmooth=void 0;var nn=class extends Qe{constructor(t,e,i){super(t,e,i)}};nn.prototype.ValueTypeName="string";nn.prototype.ValueBufferType=Array;nn.prototype.DefaultInterpolation=hs;nn.prototype.InterpolantFactoryMethodLinear=void 0;nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends Qe{constructor(t,e,i,n){super(t,e,i,n)}};Wr.prototype.ValueTypeName="vector";var Xr=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],f=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ch=new Xr,qr=class{constructor(t){this.manager=t!==void 0?t:ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=new W,xr=new Ai,vi=new W,ws=class extends Ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gr,xr,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,xr,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(gr,xr,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,xr,vi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},$i=new W,Ac=new Yt,Tc=new Yt,We=class extends ws{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Ac,Tc),e.subVectors(Tc,Ac)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yr=class extends ws{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var As=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Un=-90,Fn=1,Zn=class extends Ti{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new We(Un,Fn,t,e);n.layers=this.layers,this.add(n);let r=new We(Un,Fn,t,e);r.layers=this.layers,this.add(r);let a=new We(Un,Fn,t,e);a.layers=this.layers,this.add(a);let o=new We(Un,Fn,t,e);o.layers=this.layers,this.add(o);let l=new We(Un,Fn,t,e);l.layers=this.layers,this.add(l);let c=new We(Un,Fn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Zr=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dl="\\[\\]\\.:\\/",Ju=new RegExp("["+dl+"]","g"),fl="[^"+dl+"]",Qu="[^"+dl.replace("\\.","")+"]",td=/((?:WC+[\/:])*)/.source.replace("WC",fl),ed=/(WCOD+)?/.source.replace("WCOD",Qu),id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),sd=new RegExp("^"+td+ed+id+nd+"$"),rd=["material","materials","bones","map"],_r=["__proto__","constructor","prototype"],Uo=class{constructor(t,e,i){let n=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ju,"")}static parseTrackName(t){let e=sd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);rd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(_r.includes(i)||_r.includes(e.objectIndex)||_r.includes(n)||_r.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Uo;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hg=new Float32Array(1);var yl=class yl{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};yl.prototype.isMatrix2=!0;var Fo=yl;function pl(s,t,e,i){let n=ad(i);switch(e){case il:return s*t;case sl:return s*t/n.components*n.byteLength;case ia:return s*t/n.components*n.byteLength;case ai:return s*t*2/n.components*n.byteLength;case na:return s*t*2/n.components*n.byteLength;case nl:return s*t*3/n.components*n.byteLength;case Le:return s*t*4/n.components*n.byteLength;case sa:return s*t*4/n.components*n.byteLength;case Ps:case zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Is:case Ls:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case aa:case la:return Math.max(s,16)*Math.max(t,8)/4;case ra:case oa:return Math.max(s,8)*Math.max(t,8)/2;case ca:case ha:case da:case fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ua:case Ds:case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ca:case Pa:case za:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ia:case La:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ns:case Da:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ad(s){switch(s){case qe:case Jo:return{byteLength:1,components:1};case Qn:case Qo:case ti:return{byteLength:2,components:1};case ta:case ea:return{byteLength:2,components:4};case mi:case Qr:case Oe:return{byteLength:4,components:1};case tl:case el:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zh(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ld(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,m=s.createBuffer();s.bindBuffer(c,m),s.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(n);let m=0;for(let f=1;f<u.length;f++){let _=u[m],p=u[f];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++m,u[m]=p)}u.length=m+1;for(let f=0,_=u.length;f<_;f++){let p=u[f];s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xd=`#ifdef USE_BATCHING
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
#endif`,_d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sd=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Id=`#define PI 3.141592653589793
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
} // validated`,Ld=`vec3 transformedNormal = objectNormal;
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
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tf=`#ifdef USE_ANISOTROPY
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
#endif`,ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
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
#endif`,of=`uniform sampler2D dfgLUT;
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
}`,lf=`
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yf=`#if defined( USE_POINTS_UV )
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
#endif`,vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bf=`#if defined( USE_MORPHCOLORS )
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
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,Tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,If=`#ifdef USE_NORMALMAP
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
#endif`,Lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Df=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Of=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zf=`float getShadowMask() {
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
}`,Kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,np=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform float backgroundBlurriness;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,xp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`uniform float scale;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,Ep=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,zp=`#define PHONG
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
}`,Ip=`#define PHONG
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
}`,Lp=`#define STANDARD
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
}`,Dp=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,kp=`#define TOON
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
}`,Up=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:xd,batching_vertex:_d,begin_vertex:yd,beginnormal_vertex:vd,bsdfs:Md,iridescence_fragment:Sd,bumpmap_pars_fragment:bd,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ed,color_fragment:Rd,color_pars_fragment:Cd,color_pars_vertex:Pd,color_vertex:zd,common:Id,defaultnormal_vertex:Ld,displacementmap_pars_vertex:Dd,displacementmap_vertex:Nd,emissivemap_fragment:kd,emissivemap_pars_fragment:Ud,colorspace_fragment:Fd,colorspace_pars_fragment:Od,envmap_fragment:Bd,envmap_common_pars_fragment:Gd,envmap_pars_fragment:Vd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:tf,envmap_vertex:Wd,fog_vertex:Xd,fog_pars_vertex:qd,fog_fragment:Yd,fog_pars_fragment:Zd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:jd,lights_lambert_fragment:$d,lights_lambert_pars_fragment:Jd,lights_pars_begin:Qd,lights_toon_fragment:ef,lights_toon_pars_fragment:nf,lights_phong_fragment:sf,lights_phong_pars_fragment:rf,lights_physical_fragment:af,lights_physical_pars_fragment:of,lights_fragment_begin:lf,lights_fragment_maps:cf,lights_fragment_end:hf,lightprobes_pars_fragment:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:xf,map_particle_fragment:_f,map_particle_pars_fragment:yf,metalnessmap_fragment:vf,metalnessmap_pars_fragment:Mf,morphinstance_vertex:Sf,morphcolor_vertex:bf,morphnormal_vertex:wf,morphtarget_pars_vertex:Af,morphtarget_vertex:Tf,normal_fragment_begin:Ef,normal_fragment_maps:Rf,normal_pars_fragment:Cf,normal_pars_vertex:Pf,normal_vertex:zf,normalmap_pars_fragment:If,clearcoat_normal_fragment_begin:Lf,clearcoat_normal_fragment_maps:Df,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:kf,opaque_fragment:Uf,packing:Ff,premultiplied_alpha_fragment:Of,project_vertex:Bf,dithering_fragment:Gf,dithering_pars_fragment:Vf,roughnessmap_fragment:Hf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:qf,shadowmap_vertex:Yf,shadowmask_pars_fragment:Zf,skinbase_vertex:Kf,skinning_pars_vertex:jf,skinning_vertex:$f,skinnormal_vertex:Jf,specularmap_fragment:Qf,specularmap_pars_fragment:tp,tonemapping_fragment:ep,tonemapping_pars_fragment:ip,transmission_fragment:np,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:ap,uv_vertex:op,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distance_vert:xp,distance_frag:_p,equirect_vert:yp,equirect_frag:vp,linedashed_vert:Mp,linedashed_frag:Sp,meshbasic_vert:bp,meshbasic_frag:wp,meshlambert_vert:Ap,meshlambert_frag:Tp,meshmatcap_vert:Ep,meshmatcap_frag:Rp,meshnormal_vert:Cp,meshnormal_frag:Pp,meshphong_vert:zp,meshphong_frag:Ip,meshphysical_vert:Lp,meshphysical_frag:Dp,meshtoon_vert:Np,meshtoon_frag:kp,points_vert:Up,points_frag:Fp,shadow_vert:Op,shadow_frag:Bp,sprite_vert:Gp,sprite_frag:Vp},Os=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new vs(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Yn(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:xn});r.uniforms.tEquirect.value=e;let a=new me(n,r),o=e.minFilter;return e.minFilter===Vi&&(e.minFilter=be),new Zn(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Oa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zn(1,10,null),this._boxMesh=new me(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Gi||t.mapping===rn?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ba(s,t,e){return new Os(s,{minFilter:Vi,generateMipmaps:t,type:ti,colorSpace:us,depthBuffer:e})}function es(s,t,e){return new ri({name:s,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Xe,blending:xn,depthTest:!1,depthWrite:!1})}function hh(s){return es(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uh(s){return es(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hp=256,dh=256,Wp=512,Sl=class{constructor(t){this._cubeMapGenerator=new Oa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(ka(6/r),16),Hp),o=Math.min(2*a,dh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ba(a,!1,!1),i.texture.minFilter=be);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xp());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Gi||t.mapping===rn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ka(n),dh),Wp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ba(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Xp(){return es("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Pi={basic:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ge([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ge([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ge([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ge([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ge([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ge([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ge([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ge([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Ge([bt.common,bt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Ge([bt.lights,bt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Pi.physical={uniforms:Ge([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Ua={r:0,b:0,g:0},qp=new ge,Ih=new qt;Ih.set(-1,0,0,0,1,0,0,0,1);function Yp(s,t,e,i,n,r){let a=new Qt(0),o=n===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,f=null;function _(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Gi||x===rn||x===Rs||x===Cs)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(S):w=t.get(w)}return w}function p(S){let w=S.background,x=m.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(S,x));let M=S.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==M){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;f===null&&(f=new Sl(s)),x.renderTarget=f.fromTexture(w,M,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(S){let w=!1,x=_(S);x===null?E(a,o):x&&x.isColor&&(E(x,1),w=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(S,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new me(new Yn(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:vn(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ih),c.material.toneMapped=ee.getTransfer(x.colorSpace)!==oe,(h!==x||d!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new me(new gn(2,2),new ri({name:"BackgroundMaterial",uniforms:vn(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ee.getTransfer(x.colorSpace)!==oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function E(S,w){S.getRGB(Ua,ul(s)),e.buffers.color.setClear(Ua.r,Ua.g,Ua.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,E(a,o)},render:g,addToRenderList:y,dispose:b}}function Zp(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(z,F,D,G,V){let $=!1,P=d(z,G,D,F);r!==P&&(r=P,c(r.object)),$=m(z,G,D,V),$&&f(z,G,D,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(z,F,D,G),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(z){return s.bindVertexArray(z)}function h(z){return s.deleteVertexArray(z)}function d(z,F,D,G){let V=G.wireframe===!0,$=i[F.id];$===void 0&&($={},i[F.id]=$);let P=z.isInstancedMesh===!0?z.id:0,O=$[P];O===void 0&&(O={},$[P]=O);let k=O[D.id];k===void 0&&(k={},O[D.id]=k);let X=k[V];return X===void 0&&(X=u(l()),k[V]=X),X}function u(z){let F=[],D=[],G=[];for(let V=0;V<e;V++)F[V]=0,D[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:G,object:z,attributes:{},index:null}}function m(z,F,D,G){let V=r.attributes,$=F.attributes,P=0,O=D.getAttributes();for(let k in O)if(O[k].location>=0){let K=V[k],rt=$[k];if(rt===void 0&&(k==="instanceMatrix"&&z.instanceMatrix&&(rt=z.instanceMatrix),k==="instanceColor"&&z.instanceColor&&(rt=z.instanceColor)),K===void 0||K.attribute!==rt||rt&&K.data!==rt.data)return!0;P++}return r.attributesNum!==P||r.index!==G}function f(z,F,D,G){let V={},$=F.attributes,P=0,O=D.getAttributes();for(let k in O)if(O[k].location>=0){let K=$[k];K===void 0&&(k==="instanceMatrix"&&z.instanceMatrix&&(K=z.instanceMatrix),k==="instanceColor"&&z.instanceColor&&(K=z.instanceColor));let rt={};rt.attribute=K,K&&K.data&&(rt.data=K.data),V[k]=rt,P++}r.attributes=V,r.attributesNum=P,r.index=G}function _(){let z=r.newAttributes;for(let F=0,D=z.length;F<D;F++)z[F]=0}function p(z){g(z,0)}function g(z,F){let D=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;D[z]=1,G[z]===0&&(s.enableVertexAttribArray(z),G[z]=1),V[z]!==F&&(s.vertexAttribDivisor(z,F),V[z]=F)}function y(){let z=r.newAttributes,F=r.enabledAttributes;for(let D=0,G=F.length;D<G;D++)F[D]!==z[D]&&(s.disableVertexAttribArray(D),F[D]=0)}function E(z,F,D,G,V,$,P){P===!0?s.vertexAttribIPointer(z,F,D,V,$):s.vertexAttribPointer(z,F,D,G,V,$)}function b(z,F,D,G){_();let V=G.attributes,$=D.getAttributes(),P=F.defaultAttributeValues;for(let O in $){let k=$[O];if(k.location>=0){let X=V[O];if(X===void 0&&(O==="instanceMatrix"&&z.instanceMatrix&&(X=z.instanceMatrix),O==="instanceColor"&&z.instanceColor&&(X=z.instanceColor)),X!==void 0){let K=X.normalized,rt=X.itemSize,dt=t.get(X);if(dt===void 0)continue;let B=dt.buffer,st=dt.type,at=dt.bytesPerElement,lt=st===s.INT||st===s.UNSIGNED_INT||X.gpuType===Qr;if(X.isInterleavedBufferAttribute){let I=X.data,Z=I.isInterleavedBuffer===!0?I.stride:I.itemSize,mt=X.offset;if(I.isInstancedInterleavedBuffer||I.isInstancedBufferAttribute){for(let ft=0;ft<k.locationSize;ft++)g(k.location+ft,I.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ft=0;ft<k.locationSize;ft++)p(k.location+ft);s.bindBuffer(s.ARRAY_BUFFER,B);for(let ft=0;ft<k.locationSize;ft++)E(k.location+ft,rt/k.locationSize,st,K,Z*at,(mt+rt/k.locationSize*ft)*at,lt)}else{if(X.isInstancedBufferAttribute){for(let I=0;I<k.locationSize;I++)g(k.location+I,X.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let I=0;I<k.locationSize;I++)p(k.location+I);s.bindBuffer(s.ARRAY_BUFFER,B);for(let I=0;I<k.locationSize;I++)E(k.location+I,rt/k.locationSize,st,K,rt*at,rt/k.locationSize*I*at,lt)}}else if(P!==void 0){let K=P[O];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(k.location,K);break;case 3:s.vertexAttrib3fv(k.location,K);break;case 4:s.vertexAttrib4fv(k.location,K);break;default:s.vertexAttrib1fv(k.location,K)}}}}y()}function S(){C();for(let z in i){let F=i[z];for(let D in F){let G=F[D];for(let V in G){let $=G[V];for(let P in $)h($[P].object),delete $[P];delete G[V]}}delete i[z]}}function w(z){if(i[z.id]===void 0)return;let F=i[z.id];for(let D in F){let G=F[D];for(let V in G){let $=G[V];for(let P in $)h($[P].object),delete $[P];delete G[V]}}delete i[z.id]}function x(z){for(let F in i){let D=i[F];for(let G in D){let V=D[G];if(V[z.id]===void 0)continue;let $=V[z.id];for(let P in $)h($[P].object),delete $[P];delete V[z.id]}}}function M(z){for(let F in i){let D=i[F],G=z.isInstancedMesh===!0?z.id:0,V=D[G];if(V!==void 0){for(let $ in V){let P=V[$];for(let O in P)h(P[O].object),delete P[O];delete V[$]}delete D[G],Object.keys(D).length===0&&delete i[F]}}}function C(){T(),a=!0,r!==n&&(r=n,c(r.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Kp(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jp(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Le&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==qe&&x!==Oe&&!M&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:b,maxSamples:S,samples:w}}function $p(s){let t=this,e=null,i=0,n=!1,r=!1,a=new pi,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||n;return n=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let f=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!n||f===null||f.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,E=y*4,b=g.clippingState||null;l.value=b,b=h(f,u,E,m);for(let S=0;S!==E;++S)b[S]=e[S];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,m,f){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,f!==!0||p===null){let g=m+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,b=m;E!==_;++E,b+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var fh=256,Jp=3,Qp=20,Lh=256,Dh=16,tm=3,em=new W,im=new Qt,Ga=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=em}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,f=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(im));let p=new Zn(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=f,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fh,ka(t))}_fromTexture(t,e){t.mapping===Gi||t.mapping===rn?this._setSize(t.image.length===0?fh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ba(t,!1,!1),i=Math.log2(t)-Jp;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ba(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nm(),this._integrationMaterial=sm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Dh);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-tm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Lh*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rm());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function nm(){return es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lh}u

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
	`)}function sm(){return es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dh}},`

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
	`)}function rm(){return es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qp}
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
	`)}function am(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Rs||m===Cs)if(t.has(u)){let f=t.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let _=new Os(f.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,f=m===Rs||m===Cs,_=m===Gi||m===rn;if(f||_){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ga(s)),p=f?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return f&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Ga(s)),p=f?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===Rs?u.mapping=Gi:m===Cs&&(u.mapping=rn),u}function l(u){let m=0,f=6;for(let _=0;_<f;_++)u[_]!==void 0&&m++;return m===f}function c(u){let m=u.target;m.removeEventListener("dispose",c);let f=t.get(m);f!==void 0&&(t.delete(m),f.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let f=e.get(m);f!==void 0&&(e.delete(m),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function om(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Si("WebGLRenderer: "+i+" extension not supported."),n}}}function lm(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let _=r.get(f);_&&(t.remove(_),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(f){let _=f.attributes;for(let p in _)t.update(_[p],s.ARRAY_BUFFER)}function d(f){let _=f.index,p=f.attributes.position,g=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,E=p.count>=65535?ys:_s,b=new E(Math.ceil(y/3)*6,1),S=b.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,C=0;M<y;M+=3){let T=x[M+0],z=x[M+1],F=x[M+2];S[C++]=T,S[C++]=z,S[C++]=z,S[C++]=F,S[C++]=F,S[C++]=T}}else{g=p.version;for(let x=0,M=0;x<y;x+=3){let C=x+0,T=x+1,z=x+2;S[M++]=C,S[M++]=T,S[M++]=T,S[M++]=z,S[M++]=z,S[M++]=C}}b.version=g;let w=r.get(f);w&&t.remove(w),r.set(f,b)}function u(f){let _=r.get(f);if(_){let p=f.index;p!==null&&_.version<p.version&&d(f)}else d(f);return r.get(f)}function m(){for(let f in n){let _=n[f].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function cm(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,m){m!==0&&(s.drawElementsInstanced(i,u,r,d*a,m),e.update(u,i,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let _=0;for(let p=0;p<m;p++)_+=u[p];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function um(s,t,e){let i=new WeakMap,n=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;m===!0&&(E=1),f===!0&&(E=2),_===!0&&(E=3);let b=o.attributes.position.count*E,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*S*4*d),x=new ms(w,b,S,d);x.type=Oe,x.needsUpdate=!0;let M=E*4;for(let T=0;T<d;T++){let z=p[T],F=g[T],D=y[T],G=b*S*4*T;for(let V=0;V<z.count;V++){let $=V*M;m===!0&&(n.fromBufferAttribute(z,V),w[G+$+0]=n.x,w[G+$+1]=n.y,w[G+$+2]=n.z,w[G+$+3]=0),f===!0&&(n.fromBufferAttribute(F,V),w[G+$+4]=n.x,w[G+$+5]=n.y,w[G+$+6]=n.z,w[G+$+7]=0),_===!0&&(n.fromBufferAttribute(D,V),w[G+$+8]=n.x,w[G+$+9]=n.y,w[G+$+10]=n.z,w[G+$+11]=D.itemSize===4?n.w:1)}}u={count:d,texture:x,size:new Yt(b,S)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let f=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function dm(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var fm={[Wo]:"LINEAR_TONE_MAPPING",[Xo]:"REINHARD_TONE_MAPPING",[qo]:"CINEON_TONE_MAPPING",[Yo]:"ACES_FILMIC_TONE_MAPPING",[Ko]:"AGX_TONE_MAPPING",[Es]:"NEUTRAL_TONE_MAPPING",[Zo]:"CUSTOM_TONE_MAPPING"};function pm(s,t,e,i,n,r){let a=new ze(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new ni([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ni([0,2,0,0,2,0],2));let d=new Ce({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new me(h,d),m=new Yr(-1,1,1,-1,0,1),f=null,_=null,p=!1,g,y=null,E=[],b=!1,S=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let M=0;M<E.length;M++){let C=E[M];C.setSize&&C.setSize(w,x)}},this.setEffects=function(w){E=w,b=E.length>0&&E[0].isRenderPass===!0;let x=a.width,M=a.height;E.length>0&&o===null&&(o=new ze(x,M,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new ze(x,M,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&E.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Oi(x,M),r===!0&&(c.format=Ri,c.type=yn)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<E.length;T++){let z=E[T];z.setSize&&z.setSize(x,M),C&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(w,x){if(p||w.toneMapping===Ei&&E.length===0)return!1;if(y=x,x!==null){let M=x.width,C=x.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return b===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Ei,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=g,p=!0;let x=performance.now(),M=(x-S)/1e3;S=x;let C=a,T=o;for(let z=0;z<E.length;z++){let F=E[z];F.enabled!==!1&&(F.render(w,T,C,M),F.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(f!==w.outputColorSpace||_!==w.toneMapping){f=w.outputColorSpace,_=w.toneMapping,d.defines={},ee.getTransfer(f)===oe&&(d.defines.SRGB_TRANSFER="");let z=fm[_];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(y),w.render(u,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Nh=new Ze,kh=new Oi(1,1),Uh=new Ms(1),Fh=new ms,Oh=new Wn,Bh=new vs,ph=[],mh=[],gh=new Float32Array(16),xh=new Float32Array(9),_h=new Float32Array(4);function is(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=ph[n];if(r===void 0&&(r=new Float32Array(n),ph[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ae(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Te(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ha(s,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function mm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function gm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2fv(this.addr,t),Te(e,t)}}function xm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;s.uniform3fv(this.addr,t),Te(e,t)}}function _m(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4fv(this.addr,t),Te(e,t)}}function ym(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ae(e,i))return;_h.set(i),s.uniformMatrix2fv(this.addr,!1,_h),Te(e,i)}}function vm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ae(e,i))return;xh.set(i),s.uniformMatrix3fv(this.addr,!1,xh),Te(e,i)}}function Mm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ae(e,i))return;gh.set(i),s.uniformMatrix4fv(this.addr,!1,gh),Te(e,i)}}function Sm(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function bm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2iv(this.addr,t),Te(e,t)}}function wm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3iv(this.addr,t),Te(e,t)}}function Am(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4iv(this.addr,t),Te(e,t)}}function Tm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Em(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2uiv(this.addr,t),Te(e,t)}}function Rm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3uiv(this.addr,t),Te(e,t)}}function Cm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4uiv(this.addr,t),Te(e,t)}}function Wa(s){return s.version===0&&(s.compareFunction=ll,s.needsUpdate=!0),s}function Pm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Wa(kh):r=Nh,e.setTexture2D(t||r,n)}function zm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Oh,n)}function Im(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Wa(Uh):r=Bh,e.setTextureCube(t||r,n)}function Lm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Fh,n)}function Dm(s){switch(s){case 5126:return mm;case 35664:return gm;case 35665:return xm;case 35666:return _m;case 35674:return ym;case 35675:return vm;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return bm;case 35668:case 35672:return wm;case 35669:case 35673:return Am;case 5125:return Tm;case 36294:return Em;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Lm}}function Nm(s,t){s.uniform1fv(this.addr,t)}function km(s,t){let e=is(t,this.size,2);s.uniform2fv(this.addr,e)}function Um(s,t){let e=is(t,this.size,3);s.uniform3fv(this.addr,e)}function Fm(s,t){let e=is(t,this.size,4);s.uniform4fv(this.addr,e)}function Om(s,t){let e=is(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Bm(s,t){let e=is(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Gm(s,t){let e=is(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Vm(s,t){s.uniform1iv(this.addr,t)}function Hm(s,t){s.uniform2iv(this.addr,t)}function Wm(s,t){s.uniform3iv(this.addr,t)}function Xm(s,t){s.uniform4iv(this.addr,t)}function qm(s,t){s.uniform1uiv(this.addr,t)}function Ym(s,t){s.uniform2uiv(this.addr,t)}function Zm(s,t){s.uniform3uiv(this.addr,t)}function Km(s,t){s.uniform4uiv(this.addr,t)}function jm(s,t,e){let i=this.cache,n=t.length,r=Ha(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Te(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Wa(kh):a=Nh;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function $m(s,t,e){let i=this.cache,n=t.length,r=Ha(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Oh,r[a])}function Jm(s,t,e){let i=this.cache,n=t.length,r=Ha(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Te(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Wa(Uh):a=Bh;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Qm(s,t,e){let i=this.cache,n=t.length,r=Ha(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Fh,r[a])}function t0(s){switch(s){case 5126:return Nm;case 35664:return km;case 35665:return Um;case 35666:return Fm;case 35674:return Om;case 35675:return Bm;case 35676:return Gm;case 5124:case 35670:return Vm;case 35667:case 35671:return Hm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return Zm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Qm}}var bl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Dm(e.type)}},wl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t0(e.type)}},Al=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},vl=/(\w+)(\])?(\[|\.)?/g;function yh(s,t){s.seq.push(t),s.map[t.id]=t}function e0(s,t,e){let i=s.name,n=i.length;for(vl.lastIndex=0;;){let r=vl.exec(i),a=vl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){yh(e,c===void 0?new bl(o,s,t):new wl(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Al(o),yh(e,d)),e=d}}}var ts=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);e0(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function vh(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var i0=37297,n0=0;function s0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Mh=new qt;function r0(s){ee._getMatrix(Mh,ee.workingColorSpace,s);let t=`mat3( ${Mh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case ds:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Sh(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+s0(s.getShaderSource(t),o)}else return r}function a0(s,t){let e=r0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o0={[Wo]:"Linear",[Xo]:"Reinhard",[qo]:"Cineon",[Yo]:"ACESFilmic",[Ko]:"AgX",[Es]:"Neutral",[Zo]:"Custom"};function l0(s,t){let e=o0[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fa=new W;function c0(){ee.getLuminanceCoefficients(Fa);let s=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function u0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function d0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Fs(s){return s!==""}function bh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(s){return s.replace(f0,p0)}function p0(s,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tl(e)}var m0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(s){return s.replace(m0,g0)}function g0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Th(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var x0={[Ts]:"SHADOWMAP_TYPE_PCF",[Kn]:"SHADOWMAP_TYPE_VSM"};function _0(s){return x0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y0={[rn]:"ENVMAP_MODE_REFRACTION"};function v0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":y0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M0={[Ho]:"ENVMAP_BLENDING_MULTIPLY",[Wc]:"ENVMAP_BLENDING_MIX",[Xc]:"ENVMAP_BLENDING_ADD"};function S0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":M0[s.combine]||"ENVMAP_BLENDING_NONE"}function b0(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v0(e),d=S0(e),u=h0(e),m=u0(r),f=n.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fs).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fs).join(`
`),p.length>0&&(p+=`
`)):(_=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?l0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,a0("linearToOutputTexel",e.outputColorSpace),c0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),a=Tl(a),a=bh(a,e),a=wh(a,e),o=Tl(o),o=bh(o,e),o=wh(o,e),a=Ah(a),o=Ah(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Be?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Be?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+_+a,E=g+p+o,b=vh(n,n.VERTEX_SHADER,y),S=vh(n,n.FRAGMENT_SHADER,E);n.attachShader(f,b),n.attachShader(f,S),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function w(T){if(s.debug.checkShaderErrors){let z=n.getProgramInfoLog(f)||"",F=n.getShaderInfoLog(b)||"",D=n.getShaderInfoLog(S)||"",G=z.trim(),V=F.trim(),$=D.trim(),P=!0,O=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,b,S);else{let k=Sh(n,b,"vertex"),X=Sh(n,S,"fragment");Gt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+G+`
`+k+`
`+X)}else G!==""?Wt("WebGLProgram: Program Info Log:",G):(V===""||$==="")&&(O=!1);O&&(T.diagnostics={runnable:P,programLog:G,vertexShader:{log:V,prefix:_},fragmentShader:{log:$,prefix:p}})}n.deleteShader(b),n.deleteShader(S),x=new ts(n,f),M=d0(n,f)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(f,i0)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n0++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=S,this}var w0=0,El=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Rl(t),e.set(t,i)),i}},Rl=class{constructor(t){this.id=w0++,this.code=t,this.usedTimes=0}};function A0(s){return s===ai||s===Ds||s===Ns}function T0(s,t,e,i,n,r){let a=new gs,o=new El,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,M,C,T,z,F){let D=T.fog,G=z.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=t.get(x.envMap||V,$),O=u[x.type],k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let X=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,K=X!==void 0?X.length:0,rt=0;G.morphAttributes.position!==void 0&&(rt=1),G.morphAttributes.normal!==void 0&&(rt=2),G.morphAttributes.color!==void 0&&(rt=3);let dt,B,st,at;if(O){let St=Pi[O];dt=St.vertexShader,B=St.fragmentShader}else{dt=x.vertexShader,B=x.fragmentShader;let St=o.getVertexShaderStage(x),Kt=o.getFragmentShaderStage(x);o.update(x,St,Kt),st=St.id,at=Kt.id}let lt=s.getRenderTarget(),I=s.state.buffers.depth.getReversed(),Z=z.isInstancedMesh===!0,mt=z.isBatchedMesh===!0,ft=!!x.map,Pt=!!x.matcap,Tt=!!P,Et=Tt&&P.isPMREMTexture===!0,Ot=!!x.aoMap,zt=!!x.lightMap,xe=!!x.bumpMap&&x.wireframe===!1,ne=!!x.normalMap,ve=!!x.displacementMap,he=!!x.emissiveMap,Ee=!!x.metalnessMap,Ve=!!x.roughnessMap,wt=x.anisotropy>0,N=x.clearcoat>0,Xt=x.diffuseRoughness>0,Vt=x.dispersion>0,Rt=x.retroreflectivity>0,ct=x.iridescence>0,Jt=x.sheen>0,Ct=x.transmission>0,Ut=wt&&!!x.anisotropyMap,R=N&&!!x.clearcoatMap,v=N&&!!x.clearcoatNormalMap,H=N&&!!x.clearcoatRoughnessMap,Q=Xt&&!!x.diffuseRoughnessMap,J=ct&&!!x.iridescenceMap,ot=ct&&!!x.iridescenceThicknessMap,nt=Jt&&!!x.sheenColorMap,tt=Jt&&!!x.sheenRoughnessMap,it=!!x.specularMap,gt=!!x.specularColorMap,It=!!x.specularIntensityMap,L=Ct&&!!x.transmissionMap,et=Ct&&!!x.thicknessMap,ht=!!x.gradientMap,pt=!!x.alphaMap,yt=x.alphaTest>0,Mt=!!x.alphaHash,Bt=!!x.extensions,ut=Ei;x.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ut=s.toneMapping);let Zt=Et?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,kt={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:B,defines:x.defines,customVertexShaderID:st,customFragmentShaderID:at,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:mt,batchingColor:mt&&z._colorsTexture!==null,instancing:Z,instancingColor:Z&&z.instanceColor!==null,instancingMorph:Z&&z.morphTexture!==null,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ft,matcap:Pt,envMap:Tt,envMapMode:Tt&&P.mapping,envMapPMREM:Et,envMapMaxLod:Et?Zt.length-1:null,envMapSize:Et?Zt[0].width:null,aoMap:Ot,lightMap:zt,bumpMap:xe,normalMap:ne,displacementMap:ve,emissiveMap:he,normalMapObjectSpace:ne&&x.normalMapType===Zc,normalMapTangentSpace:ne&&x.normalMapType===rl,packedNormalMap:ne&&x.normalMapType===rl&&A0(x.normalMap.format),metalnessMap:Ee,roughnessMap:Ve,anisotropy:wt,anisotropyMap:Ut,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:H,diffuseRoughness:Xt,diffuseRoughnessMap:Q,dispersion:Vt,retroreflection:Rt,iridescence:ct,iridescenceMap:J,iridescenceThicknessMap:ot,sheen:Jt,sheenColorMap:nt,sheenRoughnessMap:tt,specularMap:it,specularColorMap:gt,specularIntensityMap:It,transmission:Ct,transmissionMap:L,thicknessMap:et,gradientMap:ht,opaque:x.transparent===!1&&x.blending===jn&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:yt,alphaHash:Mt,combine:x.combine,mapUv:ft&&m(x.map.channel),aoMapUv:Ot&&m(x.aoMap.channel),lightMapUv:zt&&m(x.lightMap.channel),bumpMapUv:xe&&m(x.bumpMap.channel),normalMapUv:ne&&m(x.normalMap.channel),displacementMapUv:ve&&m(x.displacementMap.channel),emissiveMapUv:he&&m(x.emissiveMap.channel),metalnessMapUv:Ee&&m(x.metalnessMap.channel),roughnessMapUv:Ve&&m(x.roughnessMap.channel),anisotropyMapUv:Ut&&m(x.anisotropyMap.channel),clearcoatMapUv:R&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&m(x.sheenRoughnessMap.channel),specularMapUv:it&&m(x.specularMap.channel),specularColorMapUv:gt&&m(x.specularColorMap.channel),specularIntensityMapUv:It&&m(x.specularIntensityMap.channel),transmissionMapUv:L&&m(x.transmissionMap.channel),thicknessMapUv:et&&m(x.thicknessMap.channel),alphaMapUv:pt&&m(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ne||wt),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(ft||pt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&ne===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:I,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:rt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:ft&&x.map.isVideoTexture===!0&&ee.getTransfer(x.map.colorSpace)===oe,decodeVideoTextureEmissive:he&&x.emissiveMap.isVideoTexture===!0&&ee.getTransfer(x.emissiveMap.colorSpace)===oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fe,flipSided:x.side===Xe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=u[x.type],C;if(M){let T=Pi[M];C=oh.clone(T.uniforms)}else C=x.uniforms;return C}function E(x,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new b0(s,M,x,n),c.push(C),h.set(M,C)),C}function b(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function w(){o.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:w}}function E0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function R0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Eh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Rh(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,f,_,p,g){let y=s[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:f,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:g},s[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=f,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=g),t++,y}function l(u,m,f,_,p,g,y){y.reversedDepth===!0&&(p=-p);let E=o(u,m,f,_,p,g);f.transmission>0?i.push(E):f.transparent===!0?n.push(E):e.push(E)}function c(u,m,f,_,p,g){let y=o(u,m,f,_,p,g);f.transmission>0?i.unshift(y):f.transparent===!0?n.unshift(y):e.unshift(y)}function h(u,m){e.length>1&&e.sort(u||R0),i.length>1&&i.sort(m||Eh),n.length>1&&n.sort(m||Eh)}function d(){for(let u=t,m=s.length;u<m;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function C0(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Rh,s.set(i,[a])):n>=r.length?(a=new Rh,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function P0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Qt};break;case"SpotLight":e={position:new W,direction:new W,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=e,e}}}function z0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var I0=0;function L0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function D0(s){let t=new P0,e=z0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new W,r=new ge,a=new ge;function o(c){let h=0,d=0,u=0,m=0,f=0,_=0,p=0,g=0,y=0,E=0,b=0,S=0,w=0,x=0,M=0,C=0;c.sort(L0);for(let z=0,F=c.length;z<F;z++){let D=c[z],G=D.color,V=D.intensity,$=D.distance,P=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ai?P=D.shadow.map.texture:P=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*V,d+=G.g*V,u+=G.b*V;else if(D.isSunLight){let O=t.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let k=D.shadow,X=e.get(D);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[f]=X,i.sunShadowMap[f]=P;let K=k.getViewportCount();for(let rt=0;rt<K;rt++)i.sunShadowMatrix[_+rt]=k.getMatrix(rt),i.sunShadowCascade[_+rt]=k._cascadeData[rt];_+=K,f++}i.sun[m]=O,m++}else if(D.isDirectionalLight){let O=t.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let k=D.shadow,X=e.get(D);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=P,i.directionalShadowMatrix[p]=D.shadow.matrix,S++}i.directional[p]=O,p++}else if(D.isSpotLight){let O=t.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(G).multiplyScalar(V),O.distance=$,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,i.spot[y]=O;let k=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,k.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[y]=k.matrix,D.castShadow){let X=e.get(D);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,i.spotShadow[y]=X,i.spotShadowMap[y]=P,x++}y++}else if(D.isRectAreaLight){let O=t.get(D);O.color.copy(G).multiplyScalar(V),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=O,E++}else if(D.isPointLight){let O=t.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){let k=D.shadow,X=e.get(D);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=P,i.pointShadowMatrix[g]=D.shadow.matrix,w++}i.point[g]=O,g++}else if(D.isHemisphereLight){let O=t.get(D);O.skyColor.copy(D.color).multiplyScalar(V),O.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[b]=O,b++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let T=i.hash;(T.sunLength!==m||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==E||T.hemiLength!==b||T.numSunShadows!==f||T.numDirectionalShadows!==S||T.numPointShadows!==w||T.numSpotShadows!==x||T.numSpotMaps!==M)&&(i.sun.length=m,i.directional.length=p,i.spot.length=y,i.rectArea.length=E,i.point.length=g,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,T.sunLength=m,T.directionalLength=p,T.pointLength=g,T.spotLength=y,T.rectAreaLength=E,T.hemiLength=b,T.numSunShadows=f,T.numDirectionalShadows=S,T.numPointShadows=w,T.numSpotShadows=x,T.numSpotMaps=M,i.version=I0++)}function l(c,h){let d=0,u=0,m=0,f=0,_=0,p=0,g=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let b=c[y];if(b.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),u++}else if(b.isSpotLight){let S=i.spot[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let S=i.point[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),m++}else if(b.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Ch(s){let t=new D0(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function N0(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Ch(s),t.set(n,[o])):r>=a.length?(o=new Ch(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var k0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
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
}`,F0=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],O0=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Ph=new ge,Us=new W,Ml=new W;function B0(s,t,e){let i=new Fi,n=new Yt,r=new Yt,a=new ce,o=new Nr,l=new kr,c={},h=e.maxTextureSize,d={[Pe]:Xe,[Xe]:Pe,[Fe]:Fe},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:k0,fragmentShader:U0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let f=new ye;f.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new me(f,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let g=this.type;this.render=function(w,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Cc&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let C=s.getRenderTarget(),T=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),F=s.state;F.setBlending(xn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=w.length;G<V;G++){let $=w[G],P=$.shadow;if(P===void 0){Wt("WebGLShadowMap:",$,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;n.copy(P.mapSize);let O=P.getFrameExtents();n.multiply(O),r.copy(P.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/O.x),n.x=r.x*O.x,P.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/O.y),n.y=r.y*O.y,P.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(P.camera._reversedDepth=k,P.map===null||D===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Kn){if($.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new ze(n.x,n.y,{format:ai,type:ti,minFilter:be,magFilter:be,generateMipmaps:!1}),P.map.texture.name=$.name+".shadowMap",P.map.depthTexture=new Oi(n.x,n.y,Oe),P.map.depthTexture.name=$.name+".shadowMapDepth",P.map.depthTexture.format=bi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=re,P.map.depthTexture.magFilter=re}else $.isPointLight?(P.map=new Os(n.x),P.map.depthTexture=new Ms(n.x,mi)):(P.map=new ze(n.x,n.y),P.map.depthTexture=new Oi(n.x,n.y,mi)),P.map.depthTexture.name=$.name+".shadowMap",P.map.depthTexture.format=bi,this.type===Ts?(P.map.depthTexture.compareFunction=k?ol:al,P.map.depthTexture.minFilter=be,P.map.depthTexture.magFilter=be):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=re,P.map.depthTexture.magFilter=re);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==n.x||P.map.height!==n.y)&&P.map.setSize(n.x,n.y);let X=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();$.isPointLight!==!0&&P.updateMatrices($,M);let K=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:M.layers;for(let rt=0;rt<X;rt++){let dt=P.getCamera(rt);if($.isPointLight){let B=P.camera,st=P.matrix,at=$.distance||B.far;at!==B.far&&(B.far=at,B.updateProjectionMatrix()),Us.setFromMatrixPosition($.matrixWorld),B.position.copy(Us),Ml.copy(B.position),Ml.add(F0[rt]),B.up.copy(O0[rt]),B.lookAt(Ml),B.updateMatrixWorld(),st.makeTranslation(-Us.x,-Us.y,-Us.z),Ph.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Ph,B.coordinateSystem,B.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)s.setRenderTarget(P.map,rt),s.clear();else{rt===0&&(s.setRenderTarget(P.map),s.clear());let B=P.getViewport(rt);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),F.viewport(a)}i=P.getFrustum(rt),b(x,M,dt,$,K,this.type)}P.isPointLightShadow!==!0&&this.type===Kn&&y(P,M),P.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(C,T,z)};function y(w,x){let M=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new ze(n.x,n.y,{format:ai,type:ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,M,u,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,M,m,_,null)}function E(w,x,M,C){let T=null,z=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)T=z;else if(T=M.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=T.uuid,D=x.uuid,G=c[F];G===void 0&&(G={},c[F]=G);let V=G[D];V===void 0&&(V=T.clone(),G[D]=V,x.addEventListener("dispose",S)),T=V}if(T.visible=x.visible,T.wireframe=x.wireframe,C===Kn?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=s.properties.get(T);F.light=M}return T}function b(w,x,M,C,T,z){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===Kn)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let G=t.update(w),V=w.material;if(Array.isArray(V)){let $=G.groups;for(let P=0,O=$.length;P<O;P++){let k=$[P],X=V[k.materialIndex];if(X&&X.visible){let K=E(w,X,C,z);w.onBeforeShadow(s,w,x,M,G,K,k),s.renderBufferDirect(M,null,G,K,w,k),w.onAfterShadow(s,w,x,M,G,K,k)}}}else if(V.visible){let $=E(w,V,C,z);w.onBeforeShadow(s,w,x,M,G,$,null),s.renderBufferDirect(M,null,G,$,w,null),w.onAfterShadow(s,w,x,M,G,$,null)}}let D=w.children;for(let G=0,V=D.length;G<V;G++)b(D[G],x,M,C,T,z)}function S(w){w.target.removeEventListener("dispose",S);for(let M in c){let C=c[M],T=w.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function G0(s,t){function e(){let L=!1,et=new ce,ht=null,pt=new ce(0,0,0,0);return{setMask:function(yt){ht!==yt&&!L&&(s.colorMask(yt,yt,yt,yt),ht=yt)},setLocked:function(yt){L=yt},setClear:function(yt,Mt,Bt,ut,Zt){Zt===!0&&(yt*=ut,Mt*=ut,Bt*=ut),et.set(yt,Mt,Bt,ut),pt.equals(et)===!1&&(s.clearColor(yt,Mt,Bt,ut),pt.copy(et))},reset:function(){L=!1,ht=null,pt.set(-1,0,0,0)}}}function i(){let L=!1,et=!1,ht=null,pt=null,yt=null;return{setReversed:function(Mt){if(et!==Mt){let Bt=t.get("EXT_clip_control");Mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),et=Mt;let ut=yt;yt=null,this.setClear(ut)}},getReversed:function(){return et},setTest:function(Mt){Mt?I(s.DEPTH_TEST):Z(s.DEPTH_TEST)},setMask:function(Mt){ht!==Mt&&!L&&(s.depthMask(Mt),ht=Mt)},setFunc:function(Mt){if(et&&(Mt=rh[Mt]),pt!==Mt){switch(Mt){case Mr:s.depthFunc(s.NEVER);break;case Sr:s.depthFunc(s.ALWAYS);break;case br:s.depthFunc(s.LESS);break;case Ui:s.depthFunc(s.LEQUAL);break;case wr:s.depthFunc(s.EQUAL);break;case Ar:s.depthFunc(s.GEQUAL);break;case Bn:s.depthFunc(s.GREATER);break;case Tr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=Mt}},setLocked:function(Mt){L=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,et&&(Mt=1-Mt),s.clearDepth(Mt))},reset:function(){L=!1,ht=null,pt=null,yt=null,et=!1}}}function n(){let L=!1,et=null,ht=null,pt=null,yt=null,Mt=null,Bt=null,ut=null,Zt=null;return{setTest:function(kt){L||(kt?I(s.STENCIL_TEST):Z(s.STENCIL_TEST))},setMask:function(kt){et!==kt&&!L&&(s.stencilMask(kt),et=kt)},setFunc:function(kt,St,Kt){(ht!==kt||pt!==St||yt!==Kt)&&(s.stencilFunc(kt,St,Kt),ht=kt,pt=St,yt=Kt)},setOp:function(kt,St,Kt){(Mt!==kt||Bt!==St||ut!==Kt)&&(s.stencilOp(kt,St,Kt),Mt=kt,Bt=St,ut=Kt)},setLocked:function(kt){L=kt},setClear:function(kt){Zt!==kt&&(s.clearStencil(kt),Zt=kt)},reset:function(){L=!1,et=null,ht=null,pt=null,yt=null,Mt=null,Bt=null,ut=null,Zt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,f=[],_=null,p=!1,g=null,y=null,E=null,b=null,S=null,w=null,x=null,M=new Qt(0,0,0),C=0,T=!1,z=null,F=null,D=null,G=null,V=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),P=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),P=O>=2);let X=null,K={},rt=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),B=new ce().fromArray(rt),st=new ce().fromArray(dt);function at(L,et,ht,pt){let yt=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(L,Mt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<ht;Bt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(et+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return Mt}let lt={};lt[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),lt[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),lt[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),I(s.DEPTH_TEST),a.setFunc(Ui),ne(!1),ve(Oo),I(s.CULL_FACE),zt(xn);function I(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Z(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function mt(L,et){return L===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===et&&u[s.READ_FRAMEBUFFER]===et?!1:(s.bindFramebuffer(s.FRAMEBUFFER,et),u[s.DRAW_FRAMEBUFFER]=et,u[s.READ_FRAMEBUFFER]=et,!0):u[L]===et?!1:(s.bindFramebuffer(L,et),u[L]=et,!0)}function ft(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),u[L]||null}function Pt(L,et){let ht=f,pt=!1;if(L){ht=m.get(et),ht===void 0&&(ht=[],m.set(et,ht));let yt=L.textures;if(ht.length!==yt.length||ht[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,Bt=yt.length;Mt<Bt;Mt++)ht[Mt]=s.COLOR_ATTACHMENT0+Mt;ht.length=yt.length,pt=!0}}else ht[0]!==s.BACK&&(ht[0]=s.BACK,pt=!0);pt&&s.drawBuffers(ht)}function Tt(L){return _!==L?(s.useProgram(L),_=L,!0):!1}let Et={[Bi]:s.FUNC_ADD,[Pc]:s.FUNC_SUBTRACT,[zc]:s.FUNC_REVERSE_SUBTRACT};Et[Ic]=s.MIN,Et[jr]=s.MAX;let Ot={[$r]:s.ZERO,[sn]:s.ONE,[Lc]:s.SRC_COLOR,[Jn]:s.SRC_ALPHA,[Oc]:s.SRC_ALPHA_SATURATE,[Uc]:s.DST_COLOR,[Nc]:s.DST_ALPHA,[Dc]:s.ONE_MINUS_SRC_COLOR,[_n]:s.ONE_MINUS_SRC_ALPHA,[Fc]:s.ONE_MINUS_DST_COLOR,[kc]:s.ONE_MINUS_DST_ALPHA,[Bc]:s.CONSTANT_COLOR,[Gc]:s.ONE_MINUS_CONSTANT_COLOR,[Vc]:s.CONSTANT_ALPHA,[Hc]:s.ONE_MINUS_CONSTANT_ALPHA};function zt(L,et,ht,pt,yt,Mt,Bt,ut,Zt,kt){if(L===xn){p===!0&&(Z(s.BLEND),p=!1);return}if(p===!1&&(I(s.BLEND),p=!0),L!==$n){if(L!==g||kt!==T){if((y!==Bi||S!==Bi)&&(s.blendEquation(s.FUNC_ADD),y=Bi,S=Bi),kt)switch(L){case jn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bo:s.blendFunc(s.ONE,s.ONE);break;case Go:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",L);break}else switch(L){case jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Go:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vo:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",L);break}E=null,b=null,w=null,x=null,M.set(0,0,0),C=0,g=L,T=kt}return}yt=yt||et,Mt=Mt||ht,Bt=Bt||pt,(et!==y||yt!==S)&&(s.blendEquationSeparate(Et[et],Et[yt]),y=et,S=yt),(ht!==E||pt!==b||Mt!==w||Bt!==x)&&(s.blendFuncSeparate(Ot[ht],Ot[pt],Ot[Mt],Ot[Bt]),E=ht,b=pt,w=Mt,x=Bt),(ut.equals(M)===!1||Zt!==C)&&(s.blendColor(ut.r,ut.g,ut.b,Zt),M.copy(ut),C=Zt),g=L,T=!1}function xe(L,et){L.side===Fe?Z(s.CULL_FACE):I(s.CULL_FACE);let ht=L.side===Xe;et&&(ht=!ht),ne(ht),L.blending===jn&&L.transparent===!1?zt(xn):zt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let pt=L.stencilWrite;o.setTest(pt),pt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?I(s.SAMPLE_ALPHA_TO_COVERAGE):Z(s.SAMPLE_ALPHA_TO_COVERAGE)}function ne(L){z!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),z=L)}function ve(L){L!==Ec?(I(s.CULL_FACE),L!==F&&(L===Oo?s.cullFace(s.BACK):L===Rc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Z(s.CULL_FACE),F=L}function he(L){L!==D&&(P&&s.lineWidth(L),D=L)}function Ee(L,et,ht){L?(I(s.POLYGON_OFFSET_FILL),(G!==et||V!==ht)&&(G=et,V=ht,a.getReversed()&&(et=-et,ht=-ht),s.polygonOffset(et,ht))):Z(s.POLYGON_OFFSET_FILL)}function Ve(L){L?I(s.SCISSOR_TEST):Z(s.SCISSOR_TEST)}function wt(L){L===void 0&&(L=s.TEXTURE0+$-1),X!==L&&(s.activeTexture(L),X=L)}function N(L,et,ht){ht===void 0&&(X===null?ht=s.TEXTURE0+$-1:ht=X);let pt=K[ht];pt===void 0&&(pt={type:void 0,texture:void 0},K[ht]=pt),(pt.type!==L||pt.texture!==et)&&(X!==ht&&(s.activeTexture(ht),X=ht),s.bindTexture(L,et||lt[L]),pt.type=L,pt.texture=et)}function Xt(){let L=K[X];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Vt(){try{s.compressedTexImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Rt(){try{s.compressedTexImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function ct(){try{s.texSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Jt(){try{s.texSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Ct(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function R(){try{s.texStorage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function v(){try{s.texStorage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function H(){try{s.texImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Q(){try{s.texImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function J(L){return d[L]!==void 0?d[L]:s.getParameter(L)}function ot(L,et){d[L]!==et&&(s.pixelStorei(L,et),d[L]=et)}function nt(L){B.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),B.copy(L))}function tt(L){st.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),st.copy(L))}function it(L,et){let ht=c.get(et);ht===void 0&&(ht=new WeakMap,c.set(et,ht));let pt=ht.get(L);pt===void 0&&(pt=s.getUniformBlockIndex(et,L.name),s.uniformBlockBinding(et,pt,pt),ht.set(L,pt))}function gt(L,et,ht){let yt=c.get(et).get(L);l[yt]!==ht&&(s.bindBufferBase(s.UNIFORM_BUFFER,yt,ht),l[yt]=ht)}function It(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},X=null,K={},u={},l={},m=new WeakMap,f=[],_=null,p=!1,g=null,y=null,E=null,b=null,S=null,w=null,x=null,M=new Qt(0,0,0),C=0,T=!1,z=null,F=null,D=null,G=null,V=null,B.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:I,disable:Z,bindFramebuffer:mt,getBoundFramebuffer:ft,drawBuffers:Pt,useProgram:Tt,setBlending:zt,setMaterial:xe,setFlipSided:ne,setCullFace:ve,setLineWidth:he,setPolygonOffset:Ee,setScissorTest:Ve,activeTexture:wt,bindTexture:N,unbindTexture:Xt,compressedTexImage2D:Vt,compressedTexImage3D:Rt,texImage2D:H,texImage3D:Q,pixelStorei:ot,getParameter:J,updateUBOMapping:it,uniformBlockBinding:gt,texStorage2D:R,texStorage3D:v,texSubImage2D:ct,texSubImage3D:Jt,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ut,scissor:nt,viewport:tt,reset:It}}function V0(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,d=new Set,u,m=new WeakMap,f=new Set,_=new FinalizationRegistry(R=>f.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,v){return p?new OffscreenCanvas(R,v):ps("canvas")}function y(R,v,H){let Q=1,J=Ut(R);if((J.width>H||J.height>H)&&(Q=H/Math.max(J.width,J.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ot=Math.floor(Q*J.width),nt=Math.floor(Q*J.height);u===void 0&&(u=g(ot,nt));let tt=v?g(ot,nt):u;return tt.width=ot,tt.height=nt,tt.getContext("2d").drawImage(R,0,0,ot,nt),Wt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ot+"x"+nt+")."),tt}else return"data"in R&&Wt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function E(R){return R.type===Oe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){s.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(R,v,H,Q,J,ot=!1){if(R!==null){if(s[R]!==void 0)return s[R];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let nt;Q&&(nt=t.get("EXT_texture_norm16"),nt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=v;if(v===s.RED&&(H===s.FLOAT&&(tt=s.R32F),H===s.HALF_FLOAT&&(tt=s.R16F),H===s.UNSIGNED_BYTE&&(tt=s.R8),H===s.UNSIGNED_SHORT&&nt&&(tt=nt.R16_EXT),H===s.SHORT&&nt&&(tt=nt.R16_SNORM_EXT)),v===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(tt=s.R8UI),H===s.UNSIGNED_SHORT&&(tt=s.R16UI),H===s.UNSIGNED_INT&&(tt=s.R32UI),H===s.BYTE&&(tt=s.R8I),H===s.SHORT&&(tt=s.R16I),H===s.INT&&(tt=s.R32I)),v===s.RG&&(H===s.FLOAT&&(tt=s.RG32F),H===s.HALF_FLOAT&&(tt=s.RG16F),H===s.UNSIGNED_BYTE&&(tt=s.RG8),H===s.UNSIGNED_SHORT&&nt&&(tt=nt.RG16_EXT),H===s.SHORT&&nt&&(tt=nt.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(tt=s.RG8UI),H===s.UNSIGNED_SHORT&&(tt=s.RG16UI),H===s.UNSIGNED_INT&&(tt=s.RG32UI),H===s.BYTE&&(tt=s.RG8I),H===s.SHORT&&(tt=s.RG16I),H===s.INT&&(tt=s.RG32I)),v===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),H===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),H===s.UNSIGNED_INT&&(tt=s.RGB32UI),H===s.BYTE&&(tt=s.RGB8I),H===s.SHORT&&(tt=s.RGB16I),H===s.INT&&(tt=s.RGB32I)),v===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),H===s.UNSIGNED_INT&&(tt=s.RGBA32UI),H===s.BYTE&&(tt=s.RGBA8I),H===s.SHORT&&(tt=s.RGBA16I),H===s.INT&&(tt=s.RGBA32I)),v===s.RGB&&(H===s.UNSIGNED_SHORT&&nt&&(tt=nt.RGB16_EXT),H===s.SHORT&&nt&&(tt=nt.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),v===s.RGBA){let it=ot?ds:ee.getTransfer(J);H===s.FLOAT&&(tt=s.RGBA32F),H===s.HALF_FLOAT&&(tt=s.RGBA16F),H===s.UNSIGNED_BYTE&&(tt=it===oe?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&nt&&(tt=nt.RGBA16_EXT),H===s.SHORT&&nt&&(tt=nt.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(R,v){let H;return R?v===null||v===mi||v===yn?H=s.DEPTH24_STENCIL8:v===Oe?H=s.DEPTH32F_STENCIL8:v===Qn&&(H=s.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===mi||v===yn?H=s.DEPTH_COMPONENT24:v===Oe?H=s.DEPTH_COMPONENT32F:v===Qn&&(H=s.DEPTH_COMPONENT16),H}function M(R,v){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==re&&R.minFilter!==be?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function C(R){let v=new WeakRef(R);i.get(R).__ref=v,f.add(v),_.register(R,v,v)}function T(R){let v=i.get(R).__ref;v!==void 0&&(f.delete(v),_.unregister(v))}function z(R){D(R.target)}function F(R){G(R.target)}function D(R){R.removeEventListener("dispose",z),T(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function G(R){R.removeEventListener("dispose",F),T(R),O(R)}function V(){for(let R of f){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):D(v))}f.clear(),d.clear()}function $(R){let v=i.get(R);if(v.__webglInit===void 0)return;let H=R.source,Q=m.get(H);if(Q){let J=Q[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&P(R),Object.keys(Q).length===0&&m.delete(H)}i.remove(R)}function P(R){let v=i.get(R);s.deleteTexture(v.__webglTexture);let H=R.source,Q=m.get(H);delete Q[v.__cacheKey],a.memory.textures--}function O(R){let v=i.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&D(H),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let ot=0;ot<v.__webglFramebuffer[J].length;ot++)s.deleteFramebuffer(v.__webglFramebuffer[J][ot]);else s.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)s.deleteFramebuffer(v.__webglFramebuffer[J]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Q=R.textures;for(let J=0,ot=Q.length;J<ot;J++){let nt=i.get(Q[J]);nt.__webglTexture&&(s.deleteTexture(nt.__webglTexture),a.memory.textures--),i.remove(Q[J])}i.remove(R)}let k=0;function X(){k=0}function K(){return k}function rt(R){k=R}function dt(){let R=k;return R>=n.maxTextures&&Wt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,R}function B(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function st(R,v){let H=i.get(R);if(R.isVideoTexture&&Jt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let Q=R.image;if(Q===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(H,R,v);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+v)}function at(R,v){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){zt(H,R,v);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+v)}function lt(R,v){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){zt(H,R,v);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+v)}function I(R,v){let H=i.get(R);if(R.version>0&&H.__version!==R.version){xe(H,R,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+v)}let Z={[Gn]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[Er]:s.MIRRORED_REPEAT},mt={[re]:s.NEAREST,[Jr]:s.NEAREST_MIPMAP_NEAREST,[$o]:s.NEAREST_MIPMAP_LINEAR,[be]:s.LINEAR,[qc]:s.LINEAR_MIPMAP_NEAREST,[Vi]:s.LINEAR_MIPMAP_LINEAR},ft={[jc]:s.NEVER,[ll]:s.ALWAYS,[$c]:s.LESS,[al]:s.LEQUAL,[Jc]:s.EQUAL,[ol]:s.GEQUAL,[Qc]:s.GREATER,[th]:s.NOTEQUAL};function Pt(R,v){let H=v.magFilter,Q=v.minFilter;if(v.type===Oe&&v.format!==bi&&v.format!==Ri&&t.has("OES_texture_float_linear")===!1&&((H!==re||Q!==re&&Q!==Jr)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=re,Q=Q!==re&&Q!==be&&v.mipmaps.length>0?Jr:re),s.texParameteri(R,s.TEXTURE_WRAP_S,Z[v.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Z[v.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Z[v.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,mt[H]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,mt[Q]),v.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ft[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===re||v.minFilter!==$o&&v.minFilter!==Vi||v.type===Oe&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Tt(R,v){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",z),C(v));let Q=v.source,J=m.get(Q);J===void 0&&(J={},m.set(Q,J));let ot=B(v);if(ot!==R.__cacheKey){J[ot]===void 0&&(J[ot]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),J[ot].usedTimes++;let nt=J[R.__cacheKey];nt!==void 0&&(J[R.__cacheKey].usedTimes--,nt.usedTimes===0&&P(v)),R.__cacheKey=ot,R.__webglTexture=J[ot].texture}return H}function Et(R,v,H){return Math.floor(Math.floor(R/H)/v)}function Ot(R,v,H,Q){let ot=R.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,H,Q,v.data);else{ot.sort((It,L)=>It.start-L.start);let nt=0;for(let It=1;It<ot.length;It++){let L=ot[nt],et=ot[It],ht=L.start+L.count,pt=Et(et.start,v.width,4),yt=Et(L.start,v.width,4);et.start<=ht+1&&pt===yt&&Et(et.start+et.count-1,v.width,4)===pt?L.count=Math.max(L.count,et.start+et.count-L.start):(++nt,ot[nt]=et)}ot.length=nt+1;let tt=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let It=0,L=ot.length;It<L;It++){let et=ot[It],ht=Math.floor(et.start/4),pt=Math.ceil(et.count/4),yt=ht%v.width,Mt=Math.floor(ht/v.width),Bt=pt,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(s.TEXTURE_2D,0,yt,Mt,Bt,ut,H,Q,v.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function zt(R,v,H){let Q=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=s.TEXTURE_3D);let J=Tt(R,v),ot=v.source;e.bindTexture(Q,R.__webglTexture,s.TEXTURE0+H);let nt=i.get(ot);if(ot.version!==nt.__version||J===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ut=ee.getPrimaries(ee.workingColorSpace),Zt=v.colorSpace===Hi?null:ee.getPrimaries(v.colorSpace),kt=v.colorSpace===Hi||ut===Zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let it=y(v.image,!1,n.maxTextureSize);it=Ct(v,it);let gt=r.convert(v.format,v.colorSpace),It=r.convert(v.type),L=w(v.internalFormat,gt,It,v.normalized,v.colorSpace,v.isVideoTexture);Pt(Q,v);let et,ht=v.mipmaps,pt=v.isVideoTexture!==!0,yt=nt.__version===void 0||J===!0,Mt=ot.dataReady,Bt=M(v,it);if(v.isDepthTexture)L=x(v.format===Ri,v.type),yt&&(pt?e.texStorage2D(s.TEXTURE_2D,1,L,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,L,it.width,it.height,0,gt,It,null));else if(v.isDataTexture)if(ht.length>0){pt&&yt&&e.texStorage2D(s.TEXTURE_2D,Bt,L,ht[0].width,ht[0].height);for(let ut=0,Zt=ht.length;ut<Zt;ut++)et=ht[ut],pt?Mt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,gt,It,et.data):e.texImage2D(s.TEXTURE_2D,ut,L,et.width,et.height,0,gt,It,et.data);v.generateMipmaps=!1}else pt?(yt&&e.texStorage2D(s.TEXTURE_2D,Bt,L,it.width,it.height),Mt&&Ot(v,it,gt,It)):e.texImage2D(s.TEXTURE_2D,0,L,it.width,it.height,0,gt,It,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pt&&yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,L,ht[0].width,ht[0].height,it.depth);for(let ut=0,Zt=ht.length;ut<Zt;ut++)if(et=ht[ut],v.format!==Le)if(gt!==null)if(pt){if(Mt)if(v.layerUpdates.size>0){let kt=pl(et.width,et.height,v.format,v.type);for(let St of v.layerUpdates){let Kt=et.data.subarray(St*kt/et.data.BYTES_PER_ELEMENT,(St+1)*kt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,St,et.width,et.height,1,gt,Kt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,it.depth,gt,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,L,et.width,et.height,it.depth,0,et.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,it.depth,gt,It,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,L,et.width,et.height,it.depth,0,gt,It,et.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pt&&yt&&e.texStorage2D(s.TEXTURE_2D,Bt,L,ht[0].width,ht[0].height);for(let ut=0,Zt=ht.length;ut<Zt;ut++)et=ht[ut],v.format!==Le?gt!==null?pt?Mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,gt,et.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,L,et.width,et.height,0,et.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Mt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,gt,It,et.data):e.texImage2D(s.TEXTURE_2D,ut,L,et.width,et.height,0,gt,It,et.data)}else if(v.isDataArrayTexture)if(pt){if(yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,L,it.width,it.height,it.depth),Mt)if(v.layerUpdates.size>0){let ut=pl(it.width,it.height,v.format,v.type);for(let Zt of v.layerUpdates){let kt=it.data.subarray(Zt*ut/it.data.BYTES_PER_ELEMENT,(Zt+1)*ut/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Zt,it.width,it.height,1,gt,It,kt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,It,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,it.width,it.height,it.depth,0,gt,It,it.data);else if(v.isData3DTexture)pt?(yt&&e.texStorage3D(s.TEXTURE_3D,Bt,L,it.width,it.height,it.depth),Mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,It,it.data)):e.texImage3D(s.TEXTURE_3D,0,L,it.width,it.height,it.depth,0,gt,It,it.data);else if(v.isFramebufferTexture){if(yt)if(pt)e.texStorage2D(s.TEXTURE_2D,Bt,L,it.width,it.height);else{let ut=it.width,Zt=it.height;for(let kt=0;kt<Bt;kt++)e.texImage2D(s.TEXTURE_2D,kt,L,ut,Zt,0,gt,It,null),ut>>=1,Zt>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ut=s.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ut){ut.appendChild(it),d.add(v),ut.onpaint=Kt=>{let Me=Kt.changedElements;for(let li of d)Me.includes(li.image)&&(li.needsUpdate=!0)},ut.requestPaint();return}let Zt;try{Zt=ut.getElementImageDefaultSize(it)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;ut.requestPaint();return}let kt=Math.ceil(Zt.width),St=Math.ceil(Zt.height);if(kt===0||St===0)return;(yt||R.__width!==kt||R.__height!==St)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,kt,St,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=kt,R.__height=St),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,it,{width:kt,height:St}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ht.length>0){if(pt&&yt){let ut=Ut(ht[0]);e.texStorage2D(s.TEXTURE_2D,Bt,L,ut.width,ut.height)}for(let ut=0,Zt=ht.length;ut<Zt;ut++)et=ht[ut],pt?Mt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,gt,It,et):e.texImage2D(s.TEXTURE_2D,ut,L,gt,It,et);v.generateMipmaps=!1}else if(pt){if(yt){let ut=Ut(it);e.texStorage2D(s.TEXTURE_2D,Bt,L,ut.width,ut.height)}Mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,It,it)}else e.texImage2D(s.TEXTURE_2D,0,L,gt,It,it);E(v)&&v.mipmapsAutoUpdate===!0&&b(Q),nt.__version=ot.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function xe(R,v,H){if(v.image.length!==6)return;let Q=Tt(R,v),J=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+H);let ot=i.get(J);if(J.version!==ot.__version||Q===!0){e.activeTexture(s.TEXTURE0+H);let nt=ee.getPrimaries(ee.workingColorSpace),tt=v.colorSpace===Hi?null:ee.getPrimaries(v.colorSpace),it=v.colorSpace===Hi||nt===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let gt=v.isCompressedTexture||v.image[0].isCompressedTexture,It=v.image[0]&&v.image[0].isDataTexture,L=[];for(let St=0;St<6;St++)!gt&&!It?L[St]=y(v.image[St],!0,n.maxCubemapSize):L[St]=It?v.image[St].image:v.image[St],L[St]=Ct(v,L[St]);let et=L[0],ht=r.convert(v.format,v.colorSpace),pt=r.convert(v.type),yt=w(v.internalFormat,ht,pt,v.normalized,v.colorSpace),Mt=v.isVideoTexture!==!0,Bt=ot.__version===void 0||Q===!0,ut=J.dataReady,Zt=M(v,et);Pt(s.TEXTURE_CUBE_MAP,v);let kt;if(v.isDepthTexture){if(yt=x(v.format===Ri,v.type),Bt)if(Mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,yt,et.width,et.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,et.width,et.height,0,ht,pt,null)}else if(gt){Mt&&Bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Zt,yt,et.width,et.height);for(let St=0;St<6;St++){kt=L[St].mipmaps;for(let Kt=0;Kt<kt.length;Kt++){let Me=kt[Kt];v.format!==Le?ht!==null?Mt?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,Me.width,Me.height,ht,Me.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,yt,Me.width,Me.height,0,Me.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,Me.width,Me.height,ht,pt,Me.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,yt,Me.width,Me.height,0,ht,pt,Me.data)}}}else{if(kt=v.mipmaps,Mt&&Bt){kt.length>0&&Zt++;let St=Ut(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Zt,yt,St.width,St.height)}for(let St=0;St<6;St++)if(It){Mt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,L[St].width,L[St].height,ht,pt,L[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,L[St].width,L[St].height,0,ht,pt,L[St].data);for(let Kt=0;Kt<kt.length;Kt++){let li=kt[Kt].image[St].image;Mt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,li.width,li.height,ht,pt,li.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,yt,li.width,li.height,0,ht,pt,li.data)}}else{Mt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ht,pt,L[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,ht,pt,L[St]);for(let Kt=0;Kt<kt.length;Kt++){let Me=kt[Kt];Mt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,ht,pt,Me.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,yt,ht,pt,Me.image[St])}}}E(v)&&v.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ot.__version=J.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ne(R,v,H,Q,J,ot){let nt=r.convert(H.format,H.colorSpace),tt=r.convert(H.type),it=w(H.internalFormat,nt,tt,H.normalized,H.colorSpace),gt=i.get(v),It=i.get(H);if(It.__renderTarget=v,!gt.__hasExternalTextures){let L=Math.max(1,v.width>>ot),et=Math.max(1,v.height>>ot);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,ot,it,L,et,v.depth,0,nt,tt,null):e.texImage2D(J,ot,it,L,et,0,nt,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ct(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,J,It.__webglTexture,0,Rt(v)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,J,It.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(R,v,H){if(s.bindRenderbuffer(s.RENDERBUFFER,R),v.depthBuffer){let Q=v.depthTexture,J=Q&&Q.isDepthTexture?Q.type:null,ot=x(v.stencilBuffer,J),nt=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ct(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt(v),ot,v.width,v.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt(v),ot,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,ot,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,R)}else{let Q=v.textures;for(let J=0;J<Q.length;J++){let ot=Q[J],nt=r.convert(ot.format,ot.colorSpace),tt=r.convert(ot.type),it=w(ot.internalFormat,nt,tt,ot.normalized,ot.colorSpace);ct(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt(v),it,v.width,v.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt(v),it,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,it,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function he(R,v,H){let Q=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(v.depthTexture);J.__renderTarget=v;let ot=Q?v.depthTexture.image[0]:v.depthTexture.image;(!J.__webglTexture||ot.width!==v.width||ot.height!==v.height)&&(ot.width=v.width,ot.height=v.height,v.depthTexture.needsUpdate=!0),Q?I(v.depthTexture,0):st(v.depthTexture,0);let nt=J.__webglTexture,tt=Rt(v),it=Q?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,gt=v.depthTexture.format===Ri?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===bi)ct(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,it,nt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,gt,it,nt,0);else if(v.depthTexture.format===Ri)ct(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,it,nt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,gt,it,nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(R){let v=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",J)};Q.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=Q}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let Q=0;Q<6;Q++)he(v.__webglFramebuffer[Q],R,Q);else R.texture.mipmaps.length>0?he(v.__webglFramebuffer[0],R,0):he(v.__webglFramebuffer,R,0);else if(H){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=s.createRenderbuffer(),ve(v.__webglDepthbuffer[Q],R,!1);else{let J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ot)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),ve(v.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(R,v,H){let Q=i.get(R);v!==void 0&&ne(Q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ee(R)}function wt(R){let v=R.texture,H=i.get(R),Q=i.get(v);R.addEventListener("dispose",F),C(R);let J=R.textures,ot=R.isWebGLCubeRenderTarget===!0,nt=J.length>1;if(nt||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=v.version,a.memory.textures++),ot){H.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(v.mipmaps.length>0){H.__webglFramebuffer[tt]=[];for(let it=0;it<v.mipmaps.length;it++)H.__webglFramebuffer[tt][it]=s.createFramebuffer()}else H.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(v.mipmaps.length>0){H.__webglFramebuffer=[];for(let tt=0;tt<v.mipmaps.length;tt++)H.__webglFramebuffer[tt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(nt)for(let tt=0,it=J.length;tt<it;tt++){let gt=i.get(J[tt]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let tt=0;tt<J.length;tt++){let it=J[tt];H.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[tt]);let gt=r.convert(it.format,it.colorSpace),It=r.convert(it.type),L=w(it.internalFormat,gt,It,it.normalized,it.colorSpace,R.isXRRenderTarget===!0),et=Rt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,L,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,H.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ve(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),Pt(s.TEXTURE_CUBE_MAP,v);for(let tt=0;tt<6;tt++)if(v.mipmaps.length>0)for(let it=0;it<v.mipmaps.length;it++)ne(H.__webglFramebuffer[tt][it],R,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,it);else ne(H.__webglFramebuffer[tt],R,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);E(v)?b(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(nt){for(let tt=0,it=J.length;tt<it;tt++){let gt=J[tt],It=i.get(gt),L=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,It.__webglTexture),Pt(L,gt),ne(H.__webglFramebuffer,R,gt,s.COLOR_ATTACHMENT0+tt,L,0),E(gt)&&b(L)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,Q.__webglTexture),Pt(tt,v),v.mipmaps.length>0)for(let it=0;it<v.mipmaps.length;it++)ne(H.__webglFramebuffer[it],R,v,s.COLOR_ATTACHMENT0,tt,it);else ne(H.__webglFramebuffer,R,v,s.COLOR_ATTACHMENT0,tt,0);E(v)?b(tt):v.mipmaps.length>0&&s.texParameteri(tt,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ee(R)}function N(R){let v=R.textures;for(let H=0,Q=v.length;H<Q;H++){let J=v[H];if(E(J)&&J.mipmapsAutoUpdate===!0){let ot=S(R),nt=i.get(J).__webglTexture;e.bindTexture(ot,nt),b(ot),e.unbindTexture()}}}let Xt=[];function Vt(R){if(R.samples>0){if(ct(R)===!1){let v=R.textures,H=R.width,Q=R.height,J=s.COLOR_BUFFER_BIT,ot=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=i.get(R),tt=v.length>1;if(tt)for(let gt=0;gt<v.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let gt=0;gt<v.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,nt.__webglColorRenderbuffer[gt]);let It=i.get(v[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,It,0)}s.blitFramebuffer(0,0,H,Q,0,0,H,Q,J,s.NEAREST),l===!0&&(Xt.length=0,Xt.push(s.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xt.push(ot),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let gt=0;gt<v.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,nt.__webglColorRenderbuffer[gt]);let It=i.get(v[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,It,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function Rt(R){return Math.min(n.maxSamples,R.samples)}function ct(R){let v=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Jt(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Ct(R,v){let H=R.colorSpace,Q=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==us&&H!==Hi&&(ee.getTransfer(H)===oe?(Q!==Le||J!==qe)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",H)),v}function Ut(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=X,this.getTextureUnits=K,this.setTextureUnits=rt,this.setTexture2D=st,this.setTexture2DArray=at,this.setTexture3D=lt,this.setTextureCube=I,this.rebindTextures=Ve,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ct,this.dispose=V}function H0(s,t){function e(i,n=Hi){let r,a=ee.getTransfer(n);if(i===qe)return s.UNSIGNED_BYTE;if(i===ta)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ea)return s.UNSIGNED_SHORT_5_5_5_1;if(i===tl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===el)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jo)return s.BYTE;if(i===Qo)return s.SHORT;if(i===Qn)return s.UNSIGNED_SHORT;if(i===Qr)return s.INT;if(i===mi)return s.UNSIGNED_INT;if(i===Oe)return s.FLOAT;if(i===ti)return s.HALF_FLOAT;if(i===il)return s.ALPHA;if(i===nl)return s.RGB;if(i===Le)return s.RGBA;if(i===bi)return s.DEPTH_COMPONENT;if(i===Ri)return s.DEPTH_STENCIL;if(i===sl)return s.RED;if(i===ia)return s.RED_INTEGER;if(i===ai)return s.RG;if(i===na)return s.RG_INTEGER;if(i===sa)return s.RGBA_INTEGER;if(i===Ps||i===zs||i===Is||i===Ls)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ps)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ps)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Is)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ls)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ra||i===aa||i===oa||i===la)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===la)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ca||i===ha||i===ua||i===da||i===fa||i===Ds||i===pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ca||i===ha)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ua)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===da)return r.COMPRESSED_R11_EAC;if(i===fa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ds)return r.COMPRESSED_RG11_EAC;if(i===pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ma||i===ga||i===xa||i===_a||i===ya||i===va||i===Ma||i===Sa||i===ba||i===wa||i===Aa||i===Ta||i===Ea||i===Ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ma)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ga)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_a)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ya)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===va)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ma)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ba)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Aa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ta)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ea)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ra)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ca||i===Pa||i===za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ca)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ia||i===La||i===Ns||i===Da)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ns)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var W0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X0=`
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

}`,Cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ss(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ri({vertexShader:W0,fragmentShader:X0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends wi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,f=null,_=typeof XRWebGLBinding<"u",p=new Cl,g={},y=e.getContextAttributes(),E=null,b=null,S=[],w=[],x=new Yt,M=null,C=null,T=new We;T.viewport=new ce;let z=new We;z.viewport=new ce;let F=[T,z],D=new Zr,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let st=S[B];return st===void 0&&(st=new Xn,S[B]=st),st.getTargetRaySpace()},this.getControllerGrip=function(B){let st=S[B];return st===void 0&&(st=new Xn,S[B]=st),st.getGripSpace()},this.getHand=function(B){let st=S[B];return st===void 0&&(st=new Xn,S[B]=st),st.getHandSpace()};function $(B){let st=w.indexOf(B.inputSource);if(st===-1)return;let at=S[st];at!==void 0&&(at.update(B.inputSource,B.frame,c||a),at.dispatchEvent({type:B.type,data:B.inputSource}))}function P(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",P),n.removeEventListener("inputsourceschange",O);for(let B=0;B<S.length;B++){let st=w[B];st!==null&&(w[B]=null,S[B].disconnect(st))}G=null,V=null,p.reset();for(let B in g)delete g[B];if(t.setRenderTarget(E),m=null,u=null,d=null,n=null,b=null,dt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),C!==null){let B=C.camera;B.fov=C.fov,B.zoom=C.zoom,B.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(B){if(n=B,n!==null){if(E=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",P),n.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,lt=null,I=null;y.depth&&(I=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=y.stencil?Ri:bi,lt=y.stencil?yn:mi);let Z={colorFormat:e.RGBA8,depthFormat:I,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Z),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new ze(u.textureWidth,u.textureHeight,{format:Le,type:qe,depthTexture:new Oi(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let at={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(n,e,at),n.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new ze(m.framebufferWidth,m.framebufferHeight,{format:Le,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),dt.setContext(n),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(B){for(let st=0;st<B.removed.length;st++){let at=B.removed[st],lt=w.indexOf(at);lt>=0&&(w[lt]=null,S[lt].disconnect(at))}for(let st=0;st<B.added.length;st++){let at=B.added[st],lt=w.indexOf(at);if(lt===-1){for(let Z=0;Z<S.length;Z++)if(Z>=w.length){w.push(at),lt=Z;break}else if(w[Z]===null){w[Z]=at,lt=Z;break}if(lt===-1)break}let I=S[lt];I&&I.connect(at)}}function k(B,st){st===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(st.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(n===null)return;let st=B.near,at=B.far;p.texture!==null&&(p.depthNear>0&&(st=p.depthNear),p.depthFar>0&&(at=p.depthFar)),D.near=z.near=T.near=st,D.far=z.far=T.far=at,(G!==D.near||V!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,V=D.far),D.layers.mask=B.layers.mask|6,T.layers.mask=D.layers.mask&-5,z.layers.mask=D.layers.mask&-3;let lt=B.parent,I=D.cameras;k(D,lt);for(let Z=0;Z<I.length;Z++)k(I[Z],lt);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&B.isPerspectiveCamera&&(C={camera:B,fov:B.fov,zoom:B.zoom}),X(B,D,lt)};function X(B,st,at){at===null?B.matrix.copy(st.matrixWorld):(B.matrix.copy(at.matrixWorld),B.matrix.invert(),B.matrix.multiply(st.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(st.projectionMatrix),B.projectionMatrixInverse.copy(st.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Cr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(B){return g[B]};let K=null;function rt(B,st){if(h=st.getViewerPose(c||a),f=st,h!==null){let at=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let lt=!1;at.length!==D.cameras.length&&(D.cameras.length=0,lt=!0);for(let ft=0;ft<at.length;ft++){let Pt=at[ft],Tt=null;if(m!==null)Tt=m.getViewport(Pt);else{let Ot=d.getViewSubImage(u,Pt);Tt=Ot.viewport,ft===0&&(t.setRenderTargetTextures(b,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(b))}let Et=F[ft];Et===void 0&&(Et=new We,Et.layers.enable(ft),Et.viewport=new ce,F[ft]=Et),Et.matrix.fromArray(Pt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Pt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),ft===0&&(D.matrix.copy(Et.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),lt===!0&&D.cameras.push(Et)}let I=n.enabledFeatures;if(I&&I.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let ft=d.getDepthInformation(at[0]);ft&&ft.isValid&&ft.texture&&p.init(ft,n.renderState)}if(I&&I.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let ft=0;ft<at.length;ft++){let Pt=at[ft].camera;if(Pt){let Tt=g[Pt];Tt||(Tt=new Ss,g[Pt]=Tt);let Et=d.getCameraImage(Pt);Tt.sourceTexture=Et}}}}for(let at=0;at<S.length;at++){let lt=w[at],I=S[at];lt!==null&&I!==void 0&&I.update(lt,st,c||a)}K&&K(B,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),f=null}let dt=new zh;dt.setAnimationLoop(rt),this.setAnimationLoop=function(B){K=B},this.dispose=function(){}}},q0=new ge,Gh=new qt;Gh.set(-1,0,0,0,1,0,0,0,1);function Y0(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,ul(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,y,E,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&m(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),f(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Xe&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Xe&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),E=y.envMap,b=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(q0.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Gh),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=E*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xe&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Z0(s,t,e,i){let n={},r={};function a(y,E){let b=E.program;i.uniformBlockBinding(y,b,n[y.id])}function o(y,E){let b=n[y.id];b===void 0&&(f(y),b=l(y),n[y.id]=b,y.addEventListener("dispose",p));let S=E.program;i.updateUBOMapping(y,S);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let E=s.createBuffer(),b=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(y){let E=n[y.id],b=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let w=0,x=b.length;w<x;w++){let M=b[w];if(Array.isArray(M))for(let C=0,T=M.length;C<T;C++)h(M[C],w,C,S);else h(M,w,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,E,b,S){if(u(y,E,b,S)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let T=x[C],z=_(T,!0);d(T,y.__data,M),M+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,y.__data)}}function d(y,E,b){typeof y=="number"||typeof y=="boolean"?E[b]=y:y.isMatrix3?(E[b]=y.elements[0],E[b+1]=y.elements[1],E[b+2]=y.elements[2],E[b+3]=0,E[b+4]=y.elements[3],E[b+5]=y.elements[4],E[b+6]=y.elements[5],E[b+7]=0,E[b+8]=y.elements[6],E[b+9]=y.elements[7],E[b+10]=y.elements[8],E[b+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-b),b):y.toArray(E,b)}function u(y,E,b,S){let w=y.value,x=E+"_"+b;if(Array.isArray(w)){S[x]===void 0&&(S[x]=[]);let M=S[x],C=!1;for(let T=0;T<w.length;T++)m(w[T],M,T)===!0&&(C=!0);return C}return m(w,S,x)}function m(y,E,b){if(E[b]===void 0)return typeof y=="number"||typeof y=="boolean"?E[b]=y:ArrayBuffer.isView(y)?E[b]=y.slice():E[b]=y.clone(),!0;{let S=E[b];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return E[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function f(y){let E=y.uniforms,b=0,S=16;for(let x=0,M=E.length;x<M;x++){let C=Array.isArray(E[x])?E[x]:[E[x]];for(let T=0,z=C.length;T<z;T++){let F=C[T],D=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(E[x])||Array.isArray(F.value),V=b;for(let P=0,O=D.length;P<O;P++){let k=D[P],X=_(k,G),K=b%S,rt=K%X.boundary,dt=K+rt;b+=rt,dt!==0&&S-dt<X.storage&&(b+=S-dt),P===0&&(V=b),b+=X.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((b-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let w=b%S;return w>0&&(b+=S-w),y.__size=b,y.__cache={},this}function _(y,E){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let E=y.target;E.removeEventListener("dispose",p),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:g}}var K0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function j0(){return Ci===null&&(Ci=new si(K0,16,16,ai,ti),Ci.name="DFG_LUT",Ci.minFilter=be,Ci.magFilter=be,Ci.wrapS=Mi,Ci.wrapT=Mi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Va=class{constructor(t={}){let{canvas:e=ih(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=qe}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let _=m,p=new Set([sa,na,ia]),g=new Set([qe,mi,Qn,yn,ta,ea]),y=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,x=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,z=!1,F=null,D=null,G=null,V=null;this._outputColorSpace=$e;let $=0,P=0,O=null,k=-1,X=null,K=new ce,rt=new ce,dt=null,B=new Qt(0),st=0,at=e.width,lt=e.height,I=1,Z=null,mt=null,ft=new ce(0,0,at,lt),Pt=new ce(0,0,at,lt),Tt=!1,Et=new Fi,Ot=new Dr,zt=!1,xe=!1,ne=new ge,ve=new W,he=new ce,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function wt(){return O===null?I:1}let N=i;function Xt(A,U){return e.getContext(A,U)}let Vt,Rt,ct,Jt,Ct,Ut,R,v,H,Q,J,ot,nt,tt,it,gt,It,L,et,ht,pt,yt,Mt;try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",St,!1),N===null){let U="webgl2";if(N=Xt(U,A),N===null)throw Xt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(A){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Gt("WebGLRenderer: "+A.message),A}function Bt(){Vt=new om(N),Vt.init(),pt=new H0(N,Vt),Rt=new jp(N,Vt,t,pt),ct=new G0(N,Vt),Rt.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),D=N.createFramebuffer(),G=N.createFramebuffer(),V=N.createFramebuffer(),Jt=new hm(N),Ct=new E0,Ut=new V0(N,Vt,ct,Ct,Rt,pt,Jt),R=new am(T),v=new ld(N),yt=new Zp(N,v),H=new lm(N,v,Jt,yt),Q=new dm(N,H,v,yt,Jt),L=new um(N,Rt,Ut),it=new $p(Ct),J=new T0(T,R,Vt,Rt,yt,it),ot=new Y0(T,Ct),nt=new C0,tt=new N0(Vt),It=new Yp(T,R,ct,Q,f,l),gt=new B0(T,Q,Rt),Mt=new Z0(N,Jt,Rt,ct),et=new Kp(N,Vt,Jt),ht=new cm(N,Vt,Jt),Jt.programs=J.programs,T.capabilities=Rt,T.extensions=Vt,T.properties=Ct,T.renderLists=nt,T.shadowMap=gt,T.state=ct,T.info=Jt}_!==qe&&(C=new pm(_,e.width,e.height,o,n,r));let ut=new Pl(T,N);this.xr=ut,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=Vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(A){A===void 0||A===I||(I=A,this.setSize(at,lt,!1))},this.getSize=function(A){return A.set(at,lt)},this.setSize=function(A,U,j=!0){if(ut.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=A,lt=U,e.width=Math.floor(A*I),e.height=Math.floor(U*I),j===!0&&(e.style.width=A+"px",e.style.height=U+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(at*I,lt*I).floor()},this.setDrawingBufferSize=function(A,U,j){at=A,lt=U,I=j,e.width=Math.floor(A*j),e.height=Math.floor(U*j),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(_===qe){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(K)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,U,j,q){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,U,j,q),ct.viewport(K.copy(ft).multiplyScalar(wt()).round())},this.getScissor=function(A){return A.copy(Pt)},this.setScissor=function(A,U,j,q){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,U,j,q),ct.scissor(rt.copy(Pt).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(A){ct.setScissorTest(Tt=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){mt=A},this.getClearColor=function(A){return A.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,j=!0){let q=0;if(A){let Y=!1;if(O!==null){let xt=O.texture.format;Y=p.has(xt)}if(Y){let xt=O.texture.type,Lt=g.has(xt),_t=It.getClearColor(),At=It.getClearAlpha(),Ft=_t.r,Ht=_t.g,te=_t.b;Lt?(y[0]=Ft,y[1]=Ht,y[2]=te,y[3]=At,N.clearBufferuiv(N.COLOR,0,y)):(E[0]=Ft,E[1]=Ht,E[2]=te,E[3]=At,N.clearBufferiv(N.COLOR,0,E))}else q|=N.COLOR_BUFFER_BIT}U&&(q|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C!==null&&C.dispose(),It.dispose(),nt.dispose(),tt.dispose(),Ut.dispose(),Ct.dispose(),R.dispose(),Q.dispose(),H.dispose(),yt.dispose(),Mt.dispose(),J.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Yl),ut.removeEventListener("sessionend",Zl),an.stop()};function Zt(A){A.preventDefault(),cl("WebGLRenderer: Context Lost."),z=!0}function kt(){cl("WebGLRenderer: Context Restored."),z=!1;let A=Jt.autoReset,U=gt.enabled,j=gt.autoUpdate,q=gt.needsUpdate,Y=gt.type;Bt(),Jt.autoReset=A,gt.enabled=U,gt.autoUpdate=j,gt.needsUpdate=q,gt.type=Y}function St(A){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kt(A){let U=A.target;U.removeEventListener("dispose",Kt),Me(U)}function Me(A){li(A),Ct.remove(A)}function li(A){let U=Ct.get(A).programs;U!==void 0&&(U.forEach(function(j){J.releaseProgram(j)}),(A.isShaderMaterial||A.isNodeMaterial)&&J.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,j,q,Y,xt){U===null&&(U=Ee);let Lt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,_t=fu(A,U,j,q,Y);ct.setMaterial(q,Lt);let At=j.index,Ft=1;if(q.wireframe===!0){if(At=H.getWireframeAttribute(j),At===void 0)return;Ft=2}let Ht=j.drawRange,te=j.attributes.position,Nt=Ht.start*Ft,$t=(Ht.start+Ht.count)*Ft;xt!==null&&(Nt=Math.max(Nt,xt.start*Ft),$t=Math.min($t,(xt.start+xt.count)*Ft)),At!==null?(Nt=Math.max(Nt,0),$t=Math.min($t,At.count)):te!=null&&(Nt=Math.max(Nt,0),$t=Math.min($t,te.count));let _e=$t-Nt;if(_e<0||_e===1/0)return;yt.setup(Y,q,_t,j,At);let de,ue=et;if(At!==null&&(de=v.get(At),ue=ht,ue.setIndex(de)),Y.isMesh)q.wireframe===!0?(ct.setLineWidth(q.wireframeLinewidth*wt()),ue.setMode(N.LINES)):ue.setMode(N.TRIANGLES);else if(Y.isLine){let De=q.linewidth;De===void 0&&(De=1),ct.setLineWidth(De*wt()),Y.isLineSegments?ue.setMode(N.LINES):Y.isLineLoop?ue.setMode(N.LINE_LOOP):ue.setMode(N.LINE_STRIP)}else Y.isPoints?ue.setMode(N.POINTS):Y.isSprite&&ue.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))ue.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let De=Y._multiDrawStarts,Dt=Y._multiDrawCounts,He=Y._multiDrawCount,ae=At?v.get(At).bytesPerElement:1,on=Ct.get(q).currentProgram.getUniforms();for(let Ne=0;Ne<He;Ne++)on.setValue(N,"_gl_DrawID",Ne),ue.render(De[Ne]/ae,Dt[Ne])}else if(Y.isInstancedMesh)ue.renderInstances(Nt,_e,Y.count);else if(j.isInstancedBufferGeometry){let De=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Dt=Math.min(j.instanceCount,De);ue.renderInstances(Nt,_e,Dt)}else ue.render(Nt,_e)};function ql(A,U,j,q){F!==null&&A.isNodeMaterial&&F.setObject(q,A),zt===!0&&it.setState(A,j,!1),A.transparent===!0&&A.side===Fe&&A.forceSinglePass===!1?(A.side=Xe,A.needsUpdate=!0,rs(A,U,q),A.side=Pe,A.needsUpdate=!0,rs(A,U,q),A.side=Fe):rs(A,U,q)}this.compile=function(A,U,j=null){j===null&&(j=A),F!==null&&F.renderStart(A,U,j),w=tt.get(j),w.init(U),M.push(w),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),A!==j&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),xe=this.localClippingEnabled,zt=it.init(this.clippingPlanes,xe),zt===!0&&it.setGlobalState(this.clippingPlanes,U),F!==null&&gt.render(w.state.shadowsArray,j,U);let q=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xt=Y.material;if(xt)if(Array.isArray(xt))for(let Lt=0;Lt<xt.length;Lt++){let _t=xt[Lt];ql(_t,j,U,Y),q.add(_t)}else ql(xt,j,U,Y),q.add(xt)}),w=M.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(A,U,j=null){let q=this.compile(A,U,j);return new Promise(Y=>{function xt(){if(q.forEach(function(Lt){let At=Ct.get(Lt).currentProgram;(At===void 0||At.isReady())&&q.delete(Lt)}),q.size===0){Y(A);return}setTimeout(xt,10)}Vt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ao=null;function uu(A){ao&&ao(A)}function Yl(){an.stop()}function Zl(){an.start()}let an=new zh;an.setAnimationLoop(uu),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(A){ao=A,ut.setAnimationLoop(A),A===null?an.stop():an.start()},ut.addEventListener("sessionstart",Yl),ut.addEventListener("sessionend",Zl),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;F!==null&&F.renderStart(A,U);let j=ut.enabled===!0&&ut.isPresenting===!0,q=C!==null&&(O===null||j)&&C.begin(T,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(U),U=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,U,O),w=tt.get(A,M.length),w.init(U),w.state.textureUnits=Ut.getTextureUnits(),M.push(w),ne.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ot.setFromArrayCamera(U):Et.setFromProjectionMatrix(ne,ii,U.reversedDepth),xe=this.localClippingEnabled,zt=it.init(this.clippingPlanes,xe),S=nt.get(A,x.length),S.init(),x.push(S),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Lt=T.xr.getDepthSensingMesh();Lt!==null&&oo(Lt,U,-1/0,T.sortObjects)}oo(A,U,0,T.sortObjects),S.finish(),F!==null&&F.updateLights(w.state.lightsArray),T.sortObjects===!0&&S.sort(Z,mt),Ve=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Ve&&It.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),zt===!0&&it.beginShadows();let Y=w.state.shadowsArray;if(gt.render(Y,A,U),zt===!0&&it.endShadows(),(q&&C.hasRenderPass())===!1){let Lt=S.opaque,_t=S.transmissive;if(w.setupLights(),U.isArrayCamera){let At=U.cameras;if(_t.length>0)for(let Ft=0,Ht=At.length;Ft<Ht;Ft++){let te=At[Ft];jl(Lt,_t,A,te)}Ve&&It.render(A);for(let Ft=0,Ht=At.length;Ft<Ht;Ft++){let te=At[Ft];Kl(S,A,te,te.viewport)}}else _t.length>0&&jl(Lt,_t,A,U),Ve&&It.render(A),Kl(S,A,U)}O!==null&&P===0&&(Ut.updateMultisampleRenderTarget(O),Ut.updateRenderTargetMipmap(O)),q&&C.end(T),A.isScene===!0&&A.onAfterRender(T,A,U),yt.resetDefaultState(),k=-1,X=null,M.pop(),M.length>0?(w=M[M.length-1],Ut.setTextureUnits(w.state.textureUnits),zt===!0&&it.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,F!==null&&F.renderEnd()};function oo(A,U,j,q){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Lt=U.isArrayCamera?Ot:Et;if(!A.frustumCulled||A.intersectsFrustum(Lt)){q&&he.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ne);let _t=Q.update(A),At=A.material;At.visible&&S.push(A,_t,At,j,he.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Lt=U.isArrayCamera?Ot:Et;if(!A.frustumCulled||A.intersectsFrustum(Lt)){let _t=Q.update(A),At=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),he.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),he.copy(_t.boundingSphere.center)),he.applyMatrix4(A.matrixWorld).applyMatrix4(ne)),Array.isArray(At)){let Ft=_t.groups;for(let Ht=0,te=Ft.length;Ht<te;Ht++){let Nt=Ft[Ht],$t=At[Nt.materialIndex];$t&&$t.visible&&S.push(A,_t,$t,j,he.z,Nt,U)}}else At.visible&&S.push(A,_t,At,j,he.z,null,U)}}}let xt=A.children;for(let Lt=0,_t=xt.length;Lt<_t;Lt++)oo(xt[Lt],U,j,q)}function Kl(A,U,j,q){let{opaque:Y,transmissive:xt,transparent:Lt}=A;w.setupLightsView(j),zt===!0&&it.setGlobalState(T.clippingPlanes,j),q&&ct.viewport(K.copy(q)),Y.length>0&&qs(Y,U,j),xt.length>0&&qs(xt,U,j),Lt.length>0&&qs(Lt,U,j),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function jl(A,U,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Nt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new ze(1,1,{generateMipmaps:!0,type:Nt?ti:qe,minFilter:Vi,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let xt=w.state.transmissionRenderTarget[q.id],Lt=q.viewport||K;xt.setSize(Lt.z*T.transmissionResolutionScale,Lt.w*T.transmissionResolutionScale);let _t=T.getRenderTarget(),At=T.getActiveCubeFace(),Ft=T.getActiveMipmapLevel();T.setRenderTarget(xt),T.getClearColor(B),st=T.getClearAlpha(),st<1&&T.setClearColor(16777215,.5),T.clear(),Ve&&It.render(j);let Ht=T.toneMapping;T.toneMapping=Ei;let te=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),zt===!0&&it.setGlobalState(T.clippingPlanes,q),qs(A,j,q),Ut.updateMultisampleRenderTarget(xt),Ut.updateRenderTargetMipmap(xt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let $t=0,_e=U.length;$t<_e;$t++){let de=U[$t],{object:ue,geometry:De,material:Dt,group:He}=de;if(Dt.side===Fe&&ue.layers.test(q.layers)){let ae=Dt.side;Dt.side=Xe,Dt.needsUpdate=!0,$l(ue,j,q,De,Dt,He),Dt.side=ae,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Ut.updateMultisampleRenderTarget(xt),Ut.updateRenderTargetMipmap(xt))}T.setRenderTarget(_t,At,Ft),T.setClearColor(B,st),te!==void 0&&(q.viewport=te),T.toneMapping=Ht}function qs(A,U,j){let q=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,xt=A.length;Y<xt;Y++){let Lt=A[Y],{object:_t,geometry:At,group:Ft}=Lt,Ht=Lt.material;Ht.allowOverride===!0&&q!==null&&(Ht=q),_t.layers.test(j.layers)&&$l(_t,U,j,At,Ht,Ft)}}function $l(A,U,j,q,Y,xt){F!==null&&Y.isNodeMaterial&&F.setObject(A,Y),A.onBeforeRender(T,U,j,q,Y,xt),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(T,U,j,q,A,xt),Y.transparent===!0&&Y.side===Fe&&Y.forceSinglePass===!1?(Y.side=Xe,Y.needsUpdate=!0,T.renderBufferDirect(j,U,q,Y,A,xt),Y.side=Pe,Y.needsUpdate=!0,T.renderBufferDirect(j,U,q,Y,A,xt),Y.side=Fe):T.renderBufferDirect(j,U,q,Y,A,xt),A.onAfterRender(T,U,j,q,Y,xt)}function Jl(A){let U=0;for(let j of A)j.texture!==null&&U++;return U}function rs(A,U,j){U.isScene!==!0&&(U=Ee);let q=Ct.get(A),Y=w.state.lights,xt=w.state.shadowsArray,Lt=Y.state.version,_t=J.getParameters(A,Y.state,xt,U,j,w.state.lightProbeGridArray),At=J.getProgramCacheKey(_t),Ft=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let Ht=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=R.get(A.envMap||q.environment,Ht),q.envMapRotation=q.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ft===void 0&&(A.addEventListener("dispose",Kt),Ft=new Map,q.programs=Ft,q.programVariants=new Map);let te=Ft.get(At);if(te!==void 0){if(q.currentProgram===te&&q.lightsStateVersion===Lt)return tc(A,_t),te}else _t.uniforms=J.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,j,_t),A.onBeforeCompile(_t,T),te=J.acquireProgram(_t,At),Ft.set(At,te),q.uniforms=_t.uniforms;let Nt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Nt.clippingPlanes=it.uniform),tc(A,_t),q.needsLights=mu(A),q.lightsStateVersion=Lt,q.needsLights&&(Nt.ambientLightColor.value=Y.state.ambient,Nt.sunLights.value=Y.state.sun,Nt.sunLightShadows.value=Y.state.sunShadow,Nt.directionalLights.value=Y.state.directional,Nt.directionalLightShadows.value=Y.state.directionalShadow,Nt.spotLights.value=Y.state.spot,Nt.spotLightShadows.value=Y.state.spotShadow,Nt.rectAreaLights.value=Y.state.rectArea,Nt.ltc_1.value=Y.state.rectAreaLTC1,Nt.ltc_2.value=Y.state.rectAreaLTC2,Nt.pointLights.value=Y.state.point,Nt.pointLightShadows.value=Y.state.pointShadow,Nt.hemisphereLights.value=Y.state.hemi,Nt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Nt.sunShadowCascade.value=Y.state.sunShadowCascade,Nt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Nt.spotLightMatrix.value=Y.state.spotLightMatrix,Nt.spotLightMap.value=Y.state.spotLightMap,Nt.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Jl(w.state.lightProbeGridArray),q.currentProgram=te,q.uniformsList=null,te}function du(A,U,j,q,Y){let xt=Ct.get(A),Lt=xt.currentProgram.id+","+q+","+Y,_t=xt.programVariants.get(Lt);return _t===void 0?(_t=rs(A,U,j),xt.programVariants.set(Lt,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=q,xt.toneMapping=Y),_t}function Ql(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=ts.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function tc(A,U){let j=Ct.get(A);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function fu(A,U,j,q,Y){U.isScene!==!0&&(U=Ee),Ut.resetTextureUnits();let xt=U.fog,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,_t=O===null?T.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ee.workingColorSpace,At=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ft=R.get(q.envMap||Lt,At),Ht=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,te=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Nt=!!j.morphAttributes.position,$t=!!j.morphAttributes.normal,_e=!!j.morphAttributes.color,de=Ei;q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(de=T.toneMapping);let ue=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,De=ue!==void 0?ue.length:0,Dt=Ct.get(q),He=w.state.lights;if(zt===!0&&(xe===!0||A!==X)){let fe=A===X&&q.id===k;it.setState(q,A,fe)}let ae=!1,on=!1;q.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==He.state.version||Y.isBatchedMesh&&Dt.batching===!1||!Y.isBatchedMesh&&Dt.batching===!0||Y.isBatchedMesh&&Dt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Dt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Dt.instancing===!1||!Y.isInstancedMesh&&Dt.instancing===!0||Y.isSkinnedMesh&&Dt.skinning===!1||!Y.isSkinnedMesh&&Dt.skinning===!0||Y.isInstancedMesh&&Dt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Dt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Dt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Dt.instancingMorph===!1&&Y.morphTexture!==null||Dt.envMap!==Ft||q.fog===!0&&Dt.fog!==xt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==it.numPlanes||Dt.numIntersection!==it.numIntersection)||Dt.vertexAlphas!==Ht||Dt.vertexTangents!==te||Dt.morphTargets!==Nt||Dt.morphNormals!==$t||Dt.morphColors!==_e||Dt.morphTargetsCount!==De||Dt.numLightProbeGrids!==Jl(w.state.lightProbeGridArray)?ae=!0:(Dt.outputColorSpace!==_t||Dt.toneMapping!==de)&&(on=!0):(ae=!0,Dt.__version=q.version);let Ne=Dt.currentProgram;(ae===!0||on===!0)&&(Ne=on===!0?du(q,U,Y,_t,de):rs(q,U,Y),F&&q.isNodeMaterial&&F.onUpdateProgram(q,Ne,Dt));let Ys=!1,Yi=!1,ln=!1,se=Ne.getUniforms(),Re=Dt.uniforms;if(ct.useProgram(Ne.program)&&(Ys=!0,Yi=!0,ln=!0),q.id!==k&&(k=q.id,Yi=!0),Ys||X!==A){ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),se.setValue(N,"projectionMatrix",A.projectionMatrix),se.setValue(N,"viewMatrix",A.matrixWorldInverse);let we=se.map.cameraPosition;we!==void 0&&we.setValue(N,ve.setFromMatrixPosition(A.matrixWorld)),Rt.logarithmicDepthBuffer&&se.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&se.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,Yi=!0,ln=!0)}if(Dt.needsLights&&(He.state.sunShadowMap.length>0&&se.setValue(N,"sunShadowMap",He.state.sunShadowMap,Ut),He.state.directionalShadowMap.length>0&&se.setValue(N,"directionalShadowMap",He.state.directionalShadowMap,Ut),He.state.spotShadowMap.length>0&&se.setValue(N,"spotShadowMap",He.state.spotShadowMap,Ut),He.state.pointShadowMap.length>0&&se.setValue(N,"pointShadowMap",He.state.pointShadowMap,Ut)),Y.isSkinnedMesh){se.setOptional(N,Y,"bindMatrix"),se.setOptional(N,Y,"bindMatrixInverse");let fe=Y.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),se.setValue(N,"boneTexture",fe.boneTexture,Ut))}Y.isBatchedMesh&&(se.setOptional(N,Y,"batchingTexture"),se.setValue(N,"batchingTexture",Y._matricesTexture,Ut),se.setOptional(N,Y,"batchingIdTexture"),se.setValue(N,"batchingIdTexture",Y._indirectTexture,Ut),se.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&se.setValue(N,"batchingColorTexture",Y._colorsTexture,Ut));let ci=j.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&L.update(Y,j,Ne),(Yi||Dt.receiveShadow!==Y.receiveShadow)&&(Dt.receiveShadow=Y.receiveShadow,se.setValue(N,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(Re.envMapIntensity.value=U.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=j0()),Yi){if(se.setValue(N,"toneMappingExposure",T.toneMappingExposure),Dt.needsLights&&pu(Re,ln),xt&&q.fog===!0&&ot.refreshFogUniforms(Re,xt),ot.refreshMaterialUniforms(Re,q,I,lt,w.state.transmissionRenderTarget[A.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let fe=b,we=0;for(let _i of w.state.lightProbeGridArray)_i.texture!==null&&(fe.textures[we]=_i.texture,fe.min[we]=_i.boundingBox.min,fe.max[we]=_i.boundingBox.max,fe.resolution[we]=_i.resolution,fe.intensity[we]=_i.intensity,we++);for(let _i in fe)fe[_i].length=we;Re.probesSH.value=fe.textures,Re.probesMin.value=fe.min,Re.probesMax.value=fe.max,Re.probesResolution.value=fe.resolution,Re.probesIntensity.value=fe.intensity}ts.upload(N,Ql(Dt),Re,Ut)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ts.upload(N,Ql(Dt),Re,Ut),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&se.setValue(N,"center",Y.center),se.setValue(N,"modelViewMatrix",Y.modelViewMatrix),se.setValue(N,"normalMatrix",Y.normalMatrix),se.setValue(N,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let fe=q.uniformsGroups;for(let we=0,_i=fe.length;we<_i;we++){let ic=fe[we];Mt.update(ic,Ne),Mt.bind(ic,Ne)}}return Ne}function pu(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function mu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,U,j){let q=Ct.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ct.get(A.texture).__webglTexture=U,Ct.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let j=Ct.get(A);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,j=0){O=A,$=U,P=j;let q=null,Y=!1,xt=!1;if(A){let _t=Ct.get(A);if(_t.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(N.FRAMEBUFFER,_t.__webglFramebuffer),K.copy(A.viewport),rt.copy(A.scissor),dt=A.scissorTest,ct.viewport(K),ct.scissor(rt),ct.setScissorTest(dt),k=-1;return}else if(_t.__webglFramebuffer===void 0)Ut.setupRenderTarget(A);else if(_t.__hasExternalTextures)Ut.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ht=A.depthTexture;if(_t.__boundDepthTexture!==Ht){if(Ht!==null&&Ct.has(Ht)&&(A.width!==Ht.image.width||A.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(A)}}let At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(xt=!0);let Ft=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?q=Ft[U][j]:q=Ft[U],Y=!0):A.samples>0&&Ut.useMultisampledRTT(A)===!1?q=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Ft)?q=Ft[j]:q=Ft,K.copy(A.viewport),rt.copy(A.scissor),dt=A.scissorTest}else K.copy(ft).multiplyScalar(I).round(),rt.copy(Pt).multiplyScalar(I).round(),dt=Tt;if(j!==0&&(q=D),ct.bindFramebuffer(N.FRAMEBUFFER,q)&&ct.drawBuffers(A,q),ct.viewport(K),ct.scissor(rt),ct.setScissorTest(dt),Y){let _t=Ct.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,j)}else if(xt){let _t=U;for(let At=0;At<A.textures.length;At++){let Ft=Ct.get(A.textures[At]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+At,Ft.__webglTexture,j,_t)}}else if(A!==null&&j!==0){let _t=Ct.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_t.__webglTexture,j)}k=-1};function ec(A){let U=Ct.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Rt.textureFormatReadable(A.format),U.__typeReadable=Rt.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,j,q,Y,xt,Lt,_t=0){if(!(A&&A.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At){let Ft=ct.getBoundFramebuffer(N.READ_FRAMEBUFFER);ct.bindFramebuffer(N.READ_FRAMEBUFFER,At);try{let Ht=A.textures[_t],te=Ht.format,Nt=Ht.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_t);let $t=ec(Ht);if($t.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-q&&j>=0&&j<=A.height-Y&&N.readPixels(U,j,q,Y,pt.convert(te),pt.convert(Nt),xt)}finally{ct.bindFramebuffer(N.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(A,U,j,q,Y,xt,Lt,_t=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At)if(U>=0&&U<=A.width-q&&j>=0&&j<=A.height-Y){let Ft=ct.getBoundFramebuffer(N.READ_FRAMEBUFFER);ct.bindFramebuffer(N.READ_FRAMEBUFFER,At);let Ht=A.textures[_t],te=Ht.format,Nt=Ht.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_t);let $t=ec(Ht);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,_e),N.bufferData(N.PIXEL_PACK_BUFFER,xt.byteLength,N.STREAM_READ),N.readPixels(U,j,q,Y,pt.convert(te),pt.convert(Nt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(N.READ_FRAMEBUFFER,Ft);let de=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sh(N,de,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,_e),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(_e),N.deleteSync(de),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,j=0){let q=Math.pow(2,-j),Y=Math.floor(A.image.width*q),xt=Math.floor(A.image.height*q),Lt=U!==null?U.x:0,_t=U!==null?U.y:0;Ut.setTexture2D(A,0),ct.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Lt,_t,Y,xt),ct.unbindTexture()},this.copyTextureToTexture=function(A,U,j=null,q=null,Y=0,xt=0){let Lt,_t,At,Ft,Ht,te,Nt,$t,_e,de=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(j!==null)Lt=j.max.x-j.min.x,_t=j.max.y-j.min.y,At=j.isBox3?j.max.z-j.min.z:1,Ft=j.min.x,Ht=j.min.y,te=j.isBox3?j.min.z:0;else{let se=Math.pow(2,-Y);Lt=Math.floor(A.width*se),_t=Math.floor(A.height*se),A.isDataArrayTexture?At=de.depth:A.isData3DTexture?At=Math.floor(de.depth*se):At=1,Ft=0,Ht=0,te=0}q!==null?(Nt=q.x,$t=q.y,_e=q.z):(Nt=0,$t=0,_e=0);let ue=pt.convert(U.format),De=pt.convert(U.type),Dt;U.isData3DTexture?(Ut.setTexture3D(U,0),Dt=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ut.setTexture2DArray(U,0),Dt=N.TEXTURE_2D_ARRAY):(Ut.setTexture2D(U,0),Dt=N.TEXTURE_2D),ct.activeTexture(N.TEXTURE0),ct.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),ct.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ct.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let He=ct.getParameter(N.UNPACK_ROW_LENGTH),ae=ct.getParameter(N.UNPACK_IMAGE_HEIGHT),on=ct.getParameter(N.UNPACK_SKIP_PIXELS),Ne=ct.getParameter(N.UNPACK_SKIP_ROWS),Ys=ct.getParameter(N.UNPACK_SKIP_IMAGES);ct.pixelStorei(N.UNPACK_ROW_LENGTH,de.width),ct.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de.height),ct.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),ct.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),ct.pixelStorei(N.UNPACK_SKIP_IMAGES,te);let Yi=A.isDataArrayTexture||A.isData3DTexture,ln=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let se=Ct.get(A),Re=Ct.get(U),ci=Ct.get(se.__renderTarget),fe=Ct.get(Re.__renderTarget);ct.bindFramebuffer(N.READ_FRAMEBUFFER,ci.__webglFramebuffer),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let we=0;we<At;we++)Yi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,Y,te+we),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(U).__webglTexture,xt,_e+we)),N.blitFramebuffer(Ft,Ht,Ft+Lt,Ht+_t,Nt,$t,Nt+Lt,$t+_t,N.DEPTH_BUFFER_BIT,N.NEAREST);ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Ct.has(A)){let se=Ct.get(A),Re=Ct.get(U);ct.bindFramebuffer(N.READ_FRAMEBUFFER,G),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let ci=0;ci<At;ci++)Yi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,se.__webglTexture,Y,te+ci):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,se.__webglTexture,Y),ln?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.__webglTexture,xt,_e+ci):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Re.__webglTexture,xt),Y!==0?N.blitFramebuffer(Ft,Ht,Ft+Lt,Ht+_t,Nt,$t,Nt+Lt,$t+_t,N.COLOR_BUFFER_BIT,N.NEAREST):ln?N.copyTexSubImage3D(Dt,xt,Nt,$t,_e+ci,Ft,Ht,Lt,_t):N.copyTexSubImage2D(Dt,xt,Nt,$t,Ft,Ht,Lt,_t);ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ln?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Dt,xt,Nt,$t,_e,Lt,_t,At,ue,De,de.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Dt,xt,Nt,$t,_e,de.width,de.height,At,ue,de.data):N.texSubImage3D(Dt,xt,Nt,$t,_e,Lt,_t,At,ue,De,de):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,xt,Nt,$t,Lt,_t,ue,De,de.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,xt,Nt,$t,de.width,de.height,ue,de.data):N.texSubImage2D(N.TEXTURE_2D,xt,Nt,$t,Lt,_t,ue,De,de);ct.pixelStorei(N.UNPACK_ROW_LENGTH,He),ct.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ae),ct.pixelStorei(N.UNPACK_SKIP_PIXELS,on),ct.pixelStorei(N.UNPACK_SKIP_ROWS,Ne),ct.pixelStorei(N.UNPACK_SKIP_IMAGES,Ys),xt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(Dt),ct.unbindTexture()},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&Ut.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ut.setTextureCube(A,0):A.isData3DTexture?Ut.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ut.setTexture2DArray(A,0):Ut.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){$=0,P=0,O=null,ct.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var $0=new Set(`aorta-wstepujaca luk-aorty aorta-piersiowa aorta-brzuszna pien-ramienno-glowowy t-szyjna-wspolna t-szyjna-wspolna-prawa t-szyjna-zewnetrzna t-szyjna-wewnetrzna t-twarzowa t-skroniowa-powierzchowna t-kregowa
 t-podobojczykowa t-podobojczykowa-prawa t-pachowa t-ramienna t-gleboka-ramienia t-promieniowa t-lokciowa luk-dloniowy-powierzchowny tt-dloniowe-wspolne-palcow
 pien-trzewny t-sledzionowa t-watrobowa-wspolna t-krezkowa-gorna t-krezkowa-dolna t-nerkowa t-biodrowa-wspolna t-biodrowa-zewnetrzna t-biodrowa-wewnetrzna
 t-udowa t-gleboka-uda t-podkolanowa t-piszczelowa-przednia t-piszczelowa-tylna t-strzalkowa t-grzbietowa-stopy`.split(/\s+/)),J0="aorta-brzuszna t-udowa t-ramienna t-szyjna-wspolna t-szyjna-wspolna-prawa t-podobojczykowa t-podobojczykowa-prawa aorta-piersiowa luk-aorty t-promieniowa t-lokciowa t-pachowa t-podkolanowa t-piszczelowa-tylna t-piszczelowa-przednia t-biodrowa-wspolna t-biodrowa-zewnetrzna t-nerkowa t-krezkowa-gorna pien-ramienno-glowowy t-szyjna-zewnetrzna t-gleboka-uda t-biodrowa-wewnetrzna t-strzalkowa pien-trzewny t-krezkowa-dolna t-grzbietowa-stopy t-gleboka-ramienia".split(/\s+/),Q0=/^(pien-plucny|tt?-plucn|z-plucn|zz-plucn)/,tg=[[0,0],[0,0],[1.3,2.4],[2.2,5],[4.2,11]],Xa=(s,t,e)=>Math.min(e,Math.max(t,s));function Vh(s,t){let e=t||{},i=s.e.map((l,c)=>{let h=l.os.length/3,d=new Float32Array(l.os.length),u=new Float32Array(h),m=new Float32Array(h),f=l.r.length;for(let p=0;p<d.length;p++)d[p]=l.os[p]/20;for(let p=0;p<h;p++)u[p]=Math.max(.2,(f===h?l.r[p]:l.r[Math.min(f-1,Math.round(p*(f-1)/Math.max(1,h-1)))])/50);for(let p=1;p<h;p++)m[p]=m[p-1]+Math.hypot(d[3*p]-d[3*p-3],d[3*p+1]-d[3*p-2],d[3*p+2]-d[3*p-1]);let _=0;for(let p of u)_+=p;return{nr:c,id:l.i,str:l.s||"S",cz:l.cz||0,rod:l.od?l.od[0]:-1,ul:l.od?l.od[1]:0,n:h,P:d,r:u,s:m,dl:m[h-1]||.01,rs:_/h,dz:[],p:l.p||0,widok:l.widok||null,plec:l.plec||null,wk:!!l.w_kosci,okol:(e[l.i]||{}).r||null,kol:l.kol?1:0,ciag:!1,kon:m[h-1]||.01,m0:0,m1:0,gl:0}});for(let l of i)l.rod>=0&&(i[l.rod]&&l.rod!==l.nr?i[l.rod].dz.push(l.nr):l.rod=-1);let n=[],r=new Uint8Array(i.length),a=(l,c)=>{if(r[l])return;r[l]=1;let h=i[l];h.gl=c,n.push(l),h.dz.sort((d,u)=>i[d].ul-i[u].ul);for(let d of h.dz)a(d,c+1)};for(let l of i)l.rod<0&&a(l.nr,0);for(let l of i)r[l.nr]||(l.rod=-1,a(l.nr,0));for(let l of n){let c=i[l],h=c.rod>=0?i[c.rod]:null;(Q0.test(c.id)||h&&h.kol)&&(c.kol=1);let d=e[c.id]&&e[c.id].u;h&&c.ul>.965&&(d==="dalej"||c.r[0]>h.r[h.n-1]*.8)&&(h.ciag=!0,h.kon=Math.max(c.ul*h.dl,.5)),c.p===1&&(c.id==="t-jadrowa"||c.id==="t-jajnikowa")&&(c.p=2),c.p||(c.p=$0.has(c.id)?1:0);let u=1.3*Math.pow(2.05/c.rs,1.25)*Xa(Math.pow(80/c.dl,.22),.8,1.3);c.p?u=c.p===1?0:Xa(u,...tg[Math.min(4,c.p)]):(u=Xa(u,1.35,11),c.p=u<2.2?2:u<4.4?3:4),u>1&&(u=u<3.2?1+(u-1)*.72:u-.616),c.p===1&&h&&h.m0>0&&(u=h.m0,c.p=Math.max(2,h.p)),h&&u>0&&(u*=1+.12*c.ul,u=Math.max(u,h.m0>0?h.m0*Math.pow(h.m1/h.m0,.35+.55*c.ul):0)),c.d0=h?h.d0+c.ul*h.dl:0,c.m0=u,c.m1=u*1.42,c.l0=u>0?Math.log(u):-99,c.lk=1/Math.log(1.42);let m=[1e9,1e9,1e9],f=[-1e9,-1e9,-1e9];for(let _=0;_<c.P.length;_++){let p=_%3;c.P[_]<m[p]&&(m[p]=c.P[_]),c.P[_]>f[p]&&(f[p]=c.P[_])}c.b=[(m[0]+f[0])/2,(m[1]+f[1])/2,(m[2]+f[2])/2,Math.hypot(f[0]-m[0],f[1]-m[1],f[2]-m[2])/2+c.r[0]]}let o=new Map;for(let l of i)o.has(l.id)||o.set(l.id,[]),o.get(l.id).push(l.nr);return{E:i,D:e,poId:o,kolej:n,glowne:new Map(J0.map((l,c)=>[l,46-c]))}}var Wi={"kolo-tetnicze-mozgu":{nry:["t-laczaca-przednia","t-laczaca-tylna","t-przednia-mozgu","t-tylna-mozgu"],gal:["t-podstawna","t-szyjna-wewnetrzna","t-srodkowa-mozgu"],widok:[0,-66],cel:[0,-100,1493],mm:[104,92]}};function Sn(s,t,e,i){let n=(Wi[t]?Wi[t].nry:[t]).flatMap(a=>(s.poId.get(a)||[]).filter(o=>!Wi[t]||!s.E[o].cz)).filter(a=>!s.E[a].plec||!i||s.E[a].plec===i),r=a=>n.filter(o=>s.E[o].str===a);if(!n.length)return{str:e||"S",nry:[]};if(Wi[t]||r("S").length)return{str:"S",nry:n};for(let a of[e,"S","L","P"])if(a){let o=r(a);if(o.length)return{str:a,nry:o}}return{str:"S",nry:n}}function Hh(s,t){let e=[],i=t,n=s.E[t].dl;for(;i>=0&&e.length<40;){e.unshift({nr:i,od:0,do:n});let a=s.E[i];n=a.rod>=0?a.ul*s.E[a.rod].dl:0,i=a.rod}let r=0;for(let a of e)a.od=r,r+=a.do;return e.razem=r,e}function oi(s,t,e){let i=0,n=s.n-1;for(t=Xa(t,0,s.dl);n-i>1;){let l=i+n>>1;s.s[l]<=t?i=l:n=l}let r=(t-s.s[i])/Math.max(1e-6,s.s[n]-s.s[i]),a=3*i,o=3*n;return e[0]=s.P[a]+(s.P[o]-s.P[a])*r,e[1]=s.P[a+1]+(s.P[o+1]-s.P[a+1])*r,e[2]=s.P[a+2]+(s.P[o+2]-s.P[a+2])*r,e[3]=s.r[i]+(s.r[n]-s.r[i])*r,e}var qa={noc:{tloA:"#33241f",tloB:"#0d090a",podloga:"#e8b48c",podlogaMoc:.16,cien:.75,zywy:"#e0232c",gleb:"#7d0a14",obrys:"#1d0204",polysk:1,tlum:"#6b3a37",tlumMoc:.8,tlumA:.4,duch:"#8f1720",duchJ:"#ff9f8a",duchT:"#d9464a",duchMoc:.74,zloto:"#ffcf6b",poswiata:"#ff5a3c",poswiataMoc:.75,skora:"#f0b394",skoraMoc:.62,wlos:"rgba(255,226,206,.62)",wlosT:"rgba(12,7,7,.55)",kropka:"#ffe9d8"},dzien:{tloA:"#fffaf0",tloB:"#ecdcc0",podloga:"#7b5a3f",podlogaMoc:.2,cien:.32,zywy:"#cf1f2a",gleb:"#86101b",obrys:"#4a0a10",polysk:.8,tlum:"#d9a99c",tlumMoc:.78,tlumA:.5,duch:"#a01f2a",duchJ:"#ffcdbb",duchT:"#c93841",duchMoc:.74,zloto:"#f0a019",poswiata:"#ff8a4a",poswiataMoc:.6,skora:"#c98a6a",skoraMoc:.55,wlos:"rgba(91,68,53,.75)",wlosT:"rgba(255,250,240,.8)",kropka:"#5b2a25"}},zl={noc:{zywy2:"#5a63c8",gleb2:"#1f2160",duch2:"#a9b0ff",tlum2:"#3b3b5e"},dzien:{zywy2:"#4a53b4",gleb2:"#232766",duch2:"#7f87dc",tlum2:"#b3b2cc"}},Wh={t:{noc:zl.noc,dzien:zl.dzien},z:{noc:{zywy:"#3f74d8",gleb:"#122a66",obrys:"#050b1e",tlum:"#34425f",duch:"#24468f",duchJ:"#a9c8ff",duchT:"#4f7fd8",poswiata:"#4f8dff",zywy2:"#e0232c",gleb2:"#7d0a14",duch2:"#ff9f8a",tlum2:"#6b3a37"},dzien:{zywy:"#2f61bd",gleb:"#16305f",obrys:"#0c1a3a",tlum:"#a9b6cf",duch:"#27478c",duchJ:"#bcd2f7",duchT:"#4470bd",poswiata:"#5b93f0",zywy2:"#cf1f2a",gleb2:"#86101b",duch2:"#ffcdbb",tlum2:"#d9a99c"}},o:{noc:{zywy:"#e8c9a8",gleb:"#8a5a3c",obrys:"#20120a",tlum:"#5f4c3d",duch:"#8a6a4e",duchJ:"#ffe7c8",duchT:"#d8b48c",poswiata:"#ffd9a0",zywy2:"#8fc7c4",gleb2:"#2f5f60",duch2:"#c8f0ec",tlum2:"#47605f"},dzien:{zywy:"#c79a72",gleb:"#7a4d30",obrys:"#3f2616",tlum:"#dcc8b0",duch:"#7a5a40",duchJ:"#f3dcc0",duchT:"#a87c56",poswiata:"#e8b070",zywy2:"#4f9a98",gleb2:"#24595a",duch2:"#9ad4d0",tlum2:"#b9d0ce"}}},Il=(s,t)=>({...qa[s],...zl[s],...(Wh[t]||Wh.t)[s]}),Xh=`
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
@media (prefers-reduced-motion:reduce){.a3d-n,.a3d-dym{transition:none}}`,ns=s=>{let t=parseInt(s.slice(1,7),16);return[t>>16&255,t>>8&255,t&255].map(e=>(e/=255,e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)))};var eg=s=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s);let t=atob(s),e=new Uint8Array(t.length);for(let i=0;i<e.length;i++)e[i]=t.charCodeAt(i);return e},Yh=async s=>{let t=eg(s);return typeof DecompressionStream>"u"?ig(t):new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},Ll=s=>Yh(s);function ig(s){let t=10,e=0,i=0,n=new Uint8Array(s[s.length-4]|s[s.length-3]<<8|s[s.length-2]<<16|s[s.length-1]<<24>>>0),r=0,a=m=>{for(;e<m;)i|=s[t++]<<e,e+=8;let f=i&(1<<m)-1;return i>>>=m,e-=m,f},o=m=>{let f=new Uint16Array(16),_=new Uint16Array(16),p=new Uint16Array(m.length);for(let g of m)f[g]++;f[0]=0;for(let g=1;g<16;g++)_[g]=_[g-1]+f[g-1];return m.forEach((g,y)=>{g&&(p[_[g]++]=y)}),{c:f,s:p}},l=m=>{let f=0,_=0,p=0;for(let g=1;g<16;g++){f|=a(1);let y=m.c[g];if(f-y<_)return m.s[p+f-_];p+=y,_=_+y<<1,f<<=1}throw Error("gzip")},c=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],h=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],d=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],u=m=>m<2?0:(m>>1)-1;for(let m=0;!m;){m=a(1);let f=a(2);if(!f){e=i=0;let g=s[t]|s[t+1]<<8;t+=4,n.set(s.subarray(t,t+g),r),r+=g,t+=g;continue}let _,p;if(f===1)_=o(Array.from({length:288},(g,y)=>y<144?8:y<256?9:y<280?7:8)),p=o(Array(30).fill(5));else{let g=a(5)+257,y=a(5)+1,E=a(4)+4,b=Array(19).fill(0),S=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];for(let M=0;M<E;M++)b[S[M]]=a(3);let w=o(b),x=[];for(;x.length<g+y;){let M=l(w);if(M<16)x.push(M);else{let C=M===16?x[x.length-1]:0,T=M===16?3+a(2):M===17?3+a(3):11+a(7);for(;T--;)x.push(C)}}_=o(x.slice(0,g)),p=o(x.slice(g))}for(;;){let g=l(_);if(g<256)n[r++]=g;else{if(g===256)break;{let y=c[g-257]+a(h[g-257]),E=l(p),b=d[E]+a(u(E));for(;y--;)n[r]=n[r-b],r++}}}}return n}var ng=()=>new Promise(s=>setTimeout(s));function sg(s,t,e,i,n,r,a){a.fill(0,e*3,(e+i)*3);for(let o=n;o<r;o+=3){let l=t[o]*3,c=t[o+1]*3,h=t[o+2]*3,d=s[l],u=s[l+1],m=s[l+2],f=s[c]-d,_=s[c+1]-u,p=s[c+2]-m,g=s[h]-d,y=s[h+1]-u,E=s[h+2]-m,b=_*E-p*y,S=p*g-f*E,w=f*y-_*g;a[l]+=b,a[l+1]+=S,a[l+2]+=w,a[c]+=b,a[c+1]+=S,a[c+2]+=w,a[h]+=b,a[h+1]+=S,a[h+2]+=w}for(let o=e*3,l=(e+i)*3;o<l;o+=3){let c=Math.hypot(a[o],a[o+1],a[o+2]);c>1e-12?(a[o]/=c,a[o+1]/=c,a[o+2]/=c):(a[o]=a[o+1]=0,a[o+2]=1)}}function rg(s,t,e,i){let n=e>=0?1:-1,r=-1/(n+e),a=s*t*r;i[0]=1+n*s*s*r,i[1]=n*a,i[2]=-n*s,i[3]=a,i[4]=n+t*t*r,i[5]=-t}var qh=1/100;async function Ya(s,{plynnie:t=!0}={}){let e={};await Promise.all(Object.keys(s.s).map(async I=>{e[I]=await Yh(s.s[I])}));let i=0,n=0;for(let I of s.ob){let Z=I.l==null?1:2;i+=I.nv*Z,n+=I.nt*Z}let r=new Float32Array(i*3),a=new Float32Array(i*3),o=new Uint8Array(i),l=new Uint8Array(i),c=new Uint8Array(i),h=s.wl?new Uint8Array(i*4):null,d=new Uint16Array(i),u=new Uint32Array(n*3),m=[],{sy:f,od:_,pl:p,ph:g,no:y}=e,E=0,b=0,S=0,w=0,x=0,M=0,C=0,T=0,z=0,F=0,D=performance.now(),G=()=>{S||(b=f[E++],S=3);let I=b%5;return b=(b-I)/5,S--,I},V=()=>{let I=0,Z=1,mt;do mt=_[w++],I+=(mt&127)*Z,Z*=128;while(mt&128);return I},$=Math.max(...s.ob.map(I=>I.nv)),P=Math.max(...s.ob.map(I=>I.nt)),O=new Int32Array($*3),k=new Float64Array(6),X=new Int32Array(P*3+9),K=new Int32Array(P*3+9),rt=new Int32Array(P*3+9),dt=new Int32Array(P*3+9),B=new Int32Array(P*3+9),st=new Uint8Array(P*3+9),at=new Int32Array(P*3+9),lt=[e.a0,e.a1,e.a2,e.w0,e.w1,e.w2,e.w3];for(let I of s.ob){let Z=z,mt=F,ft=!!I.w,Pt=m.length,Tt=0,Et=0,Ot=0,zt=0,xe=(wt,N,Xt)=>{let Vt=Tt++,Rt=Vt*3,ct=wt*3,Jt=N*3,Ct=Xt*3,Ut=x*3;x++;for(let Q=0;Q<3;Q++){let J=p[Ut+Q]|g[Ut+Q]<<8,ot=J>>>1^-(J&1);O[Rt+Q]=ot+(Xt>=0?O[ct+Q]+O[Jt+Q]-O[Ct+Q]:wt>=0?O[ct+Q]:0)}let R=Z+Vt,v=(Q,J,ot)=>Xt>=0?Q[(Z+wt)*J+ot]+Q[(Z+N)*J+ot]+1>>1:wt>=0?Q[(Z+wt)*J+ot]:128,H=(Q,J,ot)=>{let nt=Q[J];return ot+(nt>>>1^-(nt&1))&255};if(o[R]=H(lt[0],C,v(o,1,0)),l[R]=H(lt[1],C,v(l,1,0)),c[R]=H(lt[2],C,v(c,1,0)),C++,ft){for(let Q=0;Q<4;Q++)h[R*4+Q]=H(lt[3+Q],T,v(h,4,Q));T++}return Vt},ne=(wt,N,Xt)=>{u[F++]=Z+wt,u[F++]=Z+N,u[F++]=Z+Xt,Et++},ve=(wt,N,Xt)=>(X[Ot]=wt,K[Ot]=N,rt[Ot]=Xt,st[Ot]=1,Ot++),he=wt=>{st[wt]=0,dt[B[wt]]=dt[wt],B[dt[wt]]=B[wt]},Ee=wt=>{let N=B[wt];if(N!==wt&&X[N]===K[wt]&&K[N]===X[wt]){he(N),he(wt);return}N=dt[wt],N!==wt&&X[N]===K[wt]&&K[N]===X[wt]&&(he(N),he(wt))};for(;Et<I.nt;){let wt=[0,0,0];for(let Rt=0;Rt<3;Rt++){let ct=V();wt[Rt]=ct?Tt-ct:xe(Tt-1,-1,-1)}ne(wt[0],wt[1],wt[2]);let N=ve(wt[0],wt[1],wt[2]),Xt=ve(wt[1],wt[2],wt[0]),Vt=ve(wt[2],wt[0],wt[1]);for(dt[N]=Xt,dt[Xt]=Vt,dt[Vt]=N,B[N]=Vt,B[Xt]=N,B[Vt]=Xt,zt=0,at[zt++]=N,at[zt++]=Xt,at[zt++]=Vt;zt;){let Rt=at[--zt];if(!st[Rt])continue;let ct=G(),Jt=X[Rt],Ct=K[Rt];if(ct===0){he(Rt);continue}if(ct===2){let J=dt[Rt],ot=K[J];ne(Ct,Jt,ot),he(J);let nt=ve(Jt,ot,Ct);dt[nt]=dt[Rt],B[nt]=B[Rt],dt[B[Rt]]=nt,B[dt[Rt]]=nt,dt[nt]===Rt&&(dt[nt]=nt),B[nt]===Rt&&(B[nt]=nt),st[Rt]=0,Ee(nt),st[nt]&&(at[zt++]=nt);continue}if(ct===3){let J=B[Rt],ot=X[J];ne(Ct,Jt,ot),he(J);let nt=ve(ot,Ct,Jt);dt[nt]=dt[Rt],B[nt]=B[Rt],dt[B[Rt]]=nt,B[dt[Rt]]=nt,dt[nt]===Rt&&(dt[nt]=nt),B[nt]===Rt&&(B[nt]=nt),st[Rt]=0,Ee(nt),st[nt]&&(at[zt++]=nt);continue}let Ut=ct===1?xe(Jt,Ct,rt[Rt]):Tt-V();ne(Ct,Jt,Ut);let R=ve(Jt,Ut,Ct),v=ve(Ut,Ct,Jt),H=B[Rt],Q=dt[Rt];dt[R]=v,B[v]=R,H===Rt?(dt[v]=R,B[R]=v):(B[R]=H,dt[H]=R,dt[v]=Q,B[Q]=v),st[Rt]=0,ct===4&&(Ee(R),st[v]&&Ee(v)),st[R]&&(at[zt++]=R),st[v]&&(at[zt++]=v)}}for(let wt=0,N=Z*3;wt<Tt*3;wt+=3,N+=3)r[N]=I.q[0]+O[wt]*I.q[3],r[N+1]=I.q[1]+O[wt+1]*I.q[3],r[N+2]=I.q[2]+O[wt+2]*I.q[3];sg(r,u,Z,Tt,mt,F,a);for(let wt=Z*3,N=(Z+Tt)*3;wt<N;wt+=3,M+=2){let Xt=y[M],Vt=y[M+1];if(!Xt&&!Vt)continue;let Rt=(Xt>>>1^-(Xt&1))*qh,ct=(Vt>>>1^-(Vt&1))*qh,Jt=a[wt],Ct=a[wt+1],Ut=a[wt+2],R=Math.sqrt(Math.max(0,1-Rt*Rt-ct*ct));rg(Jt,Ct,Ut,k);let v=k[0]*Rt+k[3]*ct+Jt*R,H=k[1]*Rt+k[4]*ct+Ct*R,Q=k[2]*Rt+k[5]*ct+Ut*R,J=Math.hypot(v,H,Q)||1;a[wt]=v/J,a[wt+1]=H/J,a[wt+2]=Q/J}d.fill(Pt,Z,Z+Tt),z+=Tt;let Ve=(wt,N,Xt,Vt)=>{let Rt=[1e9,1e9,1e9],ct=[-1e9,-1e9,-1e9],Jt=0;for(let ot=N*3;ot<(N+Tt)*3;ot+=3)for(let nt=0;nt<3;nt++){let tt=r[ot+nt];tt<Rt[nt]&&(Rt[nt]=tt),tt>ct[nt]&&(ct[nt]=tt)}let Ct=Rt.map((ot,nt)=>(ot+ct[nt])/2);for(let ot=N*3;ot<(N+Tt)*3;ot+=3)Jt=Math.max(Jt,Math.hypot(r[ot]-Ct[0],r[ot+1]-Ct[1],r[ot+2]-Ct[2]));let{id:Ut,n:R,la:v,g:H,mat:Q,gleb:J}=I;m.push({id:Ut,n:R,la:v,g:H,mat:Q,gleb:J,str:wt,...I.d,t:[Xt,I.nt*3],w:[N,Tt],b:[...Ct,Jt],...Vt?{lustro:!0}:{}})};if(Ve(I.str||"S",Z,mt),I.l!=null){let wt=z-Z,N=F;for(let Xt=Z*3,Vt=z*3,Rt=z*3;Xt<Rt;Xt+=3,Vt+=3)r[Vt]=I.l-r[Xt],r[Vt+1]=r[Xt+1],r[Vt+2]=r[Xt+2],a[Vt]=-a[Xt],a[Vt+1]=a[Xt+1],a[Vt+2]=a[Xt+2];o.copyWithin(z,Z,Z+Tt),l.copyWithin(z,Z,Z+Tt),c.copyWithin(z,Z,Z+Tt),h&&h.copyWithin(z*4,Z*4,(Z+Tt)*4),d.fill(Pt+1,z,z+Tt);for(let Xt=mt;Xt<N;Xt+=3)u[F++]=u[Xt]+wt,u[F++]=u[Xt+2]+wt,u[F++]=u[Xt+1]+wt;z+=Tt,Ve("P",z-Tt,N,1)}t&&performance.now()-D>9&&(await ng(),D=performance.now())}return{pak:s.pak,n:i,poz:r,nor:a,ao:o,go:l,kr:c,wl:h,nr:d,idx:u,obiekty:m}}function kl(s,t){let e=new s.BufferGeometry,i=t.n,n=new Int16Array(i*4),r=new Uint8Array(i*4),a=new Uint16Array(i*2);for(let c=0;c<i;c++)n[c*4]=t.nor[c*3]*32767,n[c*4+1]=t.nor[c*3+1]*32767,n[c*4+2]=t.nor[c*3+2]*32767,r[c*4]=t.ao[c],r[c*4+1]=t.go[c],r[c*4+2]=t.kr[c],a[c*2]=t.nr[c];e.setAttribute("position",new s.BufferAttribute(t.poz,3)),e.setAttribute("normal",new s.BufferAttribute(n,4,!0)),e.setAttribute("aSw",new s.BufferAttribute(r,4,!0)),e.setAttribute("aNr",new s.BufferAttribute(a,2)),t.wl&&e.setAttribute("aWl",new s.BufferAttribute(t.wl,4,!0)),e.setIndex(new s.BufferAttribute(t.idx,1));let o=[];for(let c of t.obiekty)o[o.length-1]!==c.mat&&(o.push(c.mat),e.addGroup(c.t[0],0,o.length-1)),e.groups[e.groups.length-1].count+=c.t[1];e.userData.maty=o;let l=0;for(let c of t.obiekty)l=Math.max(l,Math.hypot(c.b[0],c.b[1],c.b[2]-780)+c.b[3]);return e.boundingSphere=new s.Sphere(new s.Vector3(0,0,780),l),e}function ag(s,t=64){let e=new Uint8Array(t*t*t*4),i=(f,_,p,g)=>{let y=Math.imul(f,374761393)^Math.imul(_,668265263)^Math.imul(p,873357470)^Math.imul(g,1103515245);return y=Math.imul(y^y>>>13,1274126177),((y^y>>>16)>>>0)/4294967296},n=(f,_)=>{let p=new Float32Array(f*f*f);for(let S=0;S<p.length;S++)p[S]=i(S%f,(S/f|0)%f,S/f/f|0,_);let g=t/f,y=S=>S*S*S*(S*(S*6-15)+10),E=new Float32Array(t*t*t),b=0;for(let S=0;S<t;S++){let w=S/g|0,x=y(S/g-w),M=(w+1)%f;for(let C=0;C<t;C++){let T=C/g|0,z=y(C/g-T),F=(T+1)%f;for(let D=0;D<t;D++){let G=D/g|0,V=y(D/g-G),$=(G+1)%f,P=(dt,B)=>{let st=p[G+dt*f+B*f*f];return st+(p[$+dt*f+B*f*f]-st)*V},O=P(T,w),k=P(F,w),X=P(T,M),K=P(F,M),rt=O+(k-O)*z;E[b++]=rt+(X+(K-X)*z-rt)*x}}}return E},r=n(4,1),a=n(8,2),o=n(16,3),l=n(32,4),c=8,h=t/c,d=new Float32Array(c*c*c*3);for(let f=0;f<c*c*c;f++)for(let _=0;_<3;_++)d[f*3+_]=.04+.92*i(f%c,(f/c|0)%c,f/c/c|0,9+_);let u=0;for(let f=0;f<t;f++)for(let _=0;_<t;_++)for(let p=0;p<t;p++,u++){let g=(p+.5)/h,y=(_+.5)/h,E=(f+.5)/h,b=g|0,S=y|0,w=E|0,x=9,M=9;for(let C=-1;C<2;C++)for(let T=-1;T<2;T++)for(let z=-1;z<2;z++){let F=((b+z+c)%c+(S+T+c)%c*c+(w+C+c)%c*c*c)*3,D=b+z+d[F]-g,G=S+T+d[F+1]-y,V=w+C+d[F+2]-E,$=D*D+G*G+V*V;$<x?(M=x,x=$):$<M&&(M=$)}e[u*4]=255*(r[u]*.55+a[u]*.3+o[u]*.15),e[u*4+1]=255*(o[u]*.5+l[u]*.5),e[u*4+2]=255*Math.min(1,Math.sqrt(x)),e[u*4+3]=255*Math.min(1,(Math.sqrt(M)-Math.sqrt(x))*1.6)}let m=new s.Data3DTexture(e,t,t,t);return m.format=s.RGBAFormat,m.type=s.UnsignedByteType,m.wrapS=m.wrapT=m.wrapR=s.RepeatWrapping,m.magFilter=s.LinearFilter,m.minFilter=s.LinearMipmapLinearFilter,m.generateMipmaps=!0,m.needsUpdate=!0,m}var Zh={noc:{klucz:[1,.925,.82],sila:1.22,wyp:[.62,.7,.82],silaW:.085,tyl:[1,.7,.48],silaT:.62,niebo:[1,.92,.84],silaN:.34,ziemia:[.55,.3,.2],silaZ:.1,mgla:[.03,.021,.018],skora:[1,.7,.52],skoraSila:1.35},dzien:{klucz:[1,.96,.89],sila:1.02,wyp:[.75,.83,.95],silaW:.17,tyl:[1,.93,.84],silaT:.1,niebo:[1,.985,.96],silaN:.52,ziemia:[.86,.66,.52],silaZ:.2,mgla:[.9,.855,.77],skora:[.72,.43,.3],skoraSila:.8}},Kh=`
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
}`,og=`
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
}`,lg=`
precision highp float; precision highp sampler3D;
uniform sampler3D tSzum; uniform float uKrycie; uniform vec3 uMglaK; uniform vec2 uMgla; uniform vec4 uBarwa, uBarwa2;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; flat in vec3 vWi; flat in float vNt; /* vNt: 1 = narz\u0105d, kt\xF3rego soczewka nie wycina (serce, nerki, m\xF3zg) */
#ifdef WLOKNA
in vec4 vWl;
#endif
layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${Kh}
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
}`,cg=s=>{let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return[16,8,0].map(e=>t((s>>e&255)/255))},vt=s=>`vec3(${cg(s).map(t=>t.toFixed(4)).join(",")})`,Nl={kosc:{frag:`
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
    vec4 w = sz(vec3(vWl.yz * vWi.x * .05, vWl.x * vWi.y * .0030 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.4, 1.6, mm)); vec2 q = (vPs.xy - vec2(0., -112.)) / vec2(74., 40.); float srod = 1. - smoothstep(.55, 1.05, length(q) + (wlo - .5) * .3); srod *= smoothstep(1118., 1150., vPs.z); alb = mix(mix(${vt(7221036)}, ${vt(9851466)}, w.r * .6 + wlo * .4), mix(${vt(11313551)}, ${vt(14472389)}, w.r), srod); ao *= mix(1., ao, .4); alb *= mix(1., .7, smoothstep(.2, 1., 1. - ao)); N = relief(N, w.r * .5, .4 * (1. - smoothstep(.5, 1.8, mm))); r = .44; pod = ${vt(11550762)} * .10; owin = .2;`},ucho:{frag:`vec4 a = sz(P * .03); alb = mix(${vt(13209464)}, ${vt(14528666)}, a.r); alb = mix(alb, ${vt(8010286)}, clamp((1. - ao) * .9, 0., 1.)); r = .48; f0 = .04; pod = ${vt(13649194)} * .20; owin = .3;`},dziaslo:{frag:`vec4 a = sz(P * .08); alb = mix(${vt(12946048)}, ${vt(14528678)}, a.r); alb = mix(alb, ${vt(9062978)}, (1. - ao) * .6); r = .24; f0 = .055; pod = ${vt(13647914)} * .12; owin = .22;`},skora:{przezr:!0,frag:""}};Nl.skora.caly=`
precision highp float; uniform float uKrycie; uniform vec3 uSkora; uniform float uSkoraSila, uJasne;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${Kh}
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
}`;var Dl={watroba:[8276032,0],"pecherzyk-zolciowy":[7306821,0],zoladek:[13208188,3],sledziona:[7620170,0],nerka:[9853520,0],"pecherz-moczowy":[13081222,3],nadnercze:[13673038,1],trzustka:[14530460,1],dwunastnica:[13339252,2],"jelito-czcze":[13866629,2],"jelito-krete":[13671052,2],katnica:[12619386,2],okreznica:[12487800,2],odbytnica:[12354676,3],"wyrostek-robaczkowy":[13340800,2],"wiezadla-macicy":[13803660,3],przelyk:[12615794,3],gruczol:[13803648,1],tarczyca:[12087910,1],"slinianka-przyuszna":[14532526,1],"slinianka-podzuchwowa":[14266518,1],"slinianka-podjezykowa":[14266518,1],grasica:[14201996,1],jezyk:[12607578,4],macica:[13866120,3],"szyjka-macicy":[14264218,3],jajnik:[15259332,1],jajowod:[14391948,0],pochwa:[13667972,3],jadro:[14467240,0],najadrze:[13539972,1],prostata:[12747372,1],"pecherzyk-nasienny":[13672576,1],nasieniowod:[14204836,0],moczowod:[13804686,0],cewka:[13209472,0],pracie:[11832454,3],twardowka:[14538442,1],teczowka:[8018488,2],naczyniowka:[788488,0],soczewka:[1182730,0],"nerw-wzrokowy":[15260084,0],"gruczol-lzowy":[13214356,1],przysadka:[13208184,0],szyszynka:[12091504,0]},hg=s=>Dl[s]||Dl[Object.keys(Dl).find(t=>s.startsWith(t))]||[12619904,0],ug=null;function Bs(s,{motyw:t="noc",wstawki:e={},tekstura:i,przezroczyste:n=!1}={}){let r=l=>new s.Vector3(...l),a={uKlucz:{value:r([-.46,.62,.64]).normalize()},uKluczK:{value:r([1,1,1])},uWyp:{value:r([.85,.05,.5]).normalize()},uWypK:{value:r([0,0,0])},uTylK:{value:r([0,0,0])},uNiebo:{value:r([0,0,0])},uZiemia:{value:r([0,0,0])},uMglaK:{value:r([0,0,0])},uMgla:{value:new s.Vector2(0,0)},uSkora:{value:r([1,.7,.5])},uSkoraSila:{value:1},uJasne:{value:0},tSzum:{value:i||(ug||=ag(s))}},o={wspolne:a,zrobione:new Map,nazwaMotywu:t};return o.motyw=(l,c=l,h=0)=>{let d=Zh[l],u=Zh[c],m=(f,_,p)=>f.value.fromArray(d[_].map((g,y)=>g*(p?d[p]:1)*(1-h)+u[_][y]*(p?u[p]:1)*h));m(a.uKluczK,"klucz","sila"),m(a.uWypK,"wyp","silaW"),m(a.uTylK,"tyl","silaT"),m(a.uNiebo,"niebo","silaN"),m(a.uZiemia,"ziemia","silaZ"),m(a.uMglaK,"mgla"),m(a.uSkora,"skora"),a.uSkoraSila.value=d.skoraSila*(1-h)+u.skoraSila*h,a.uJasne.value=(l==="dzien")*(1-h)+(c==="dzien")*h,o.nazwaMotywu=h<.5?l:c},o.motyw(t),o.material=(l,c)=>{let h=Nl[l]||Nl.narzad,d=!!h.wlokna,u=(h.caly||lg).replace("/*MATERIAL*/",h.frag||"").replace("/*WSTAWKA_FRAG*/",e.frag||"").replace("/*WSTAWKA_ALFA*/",e.alfa||""),m=new s.ShaderMaterial({glslVersion:s.GLSL3,vertexShader:og,fragmentShader:u.replace(/^\s*precision highp float;/m,""),uniforms:{...a,tStan:{value:c},uKrycie:{value:1},...e.uniformy||{}},defines:d?{WLOKNA:1}:{},transparent:n||!!h.przezr,depthWrite:!n&&!h.przezr,side:h.dwustronny?s.DoubleSide:s.FrontSide});return m.name=l,m.toneMapped=!0,m},o.stan=l=>{if(l._stan)return l._stan;let c=l.obiekty.length,h=new Uint8Array(c*12);l.obiekty.forEach((u,m)=>{h[m*4]=255,h[m*4+3]=u.gleb*60;let f=hg(u.id);h[(2*c+m)*4]=Math.min(255,u.sz||20),h[(2*c+m)*4+1]=Math.min(255,(u.dl||100)/4),h[(2*c+m)*4+2]=m*73&255,h[(c+m)*4]=f[0]>>16,h[(c+m)*4+1]=f[0]>>8&255,h[(c+m)*4+2]=f[0]&255,h[(c+m)*4+3]=f[1]});let d=new s.DataTexture(h,c,3,s.RGBAFormat,s.UnsignedByteType);return d.minFilter=d.magFilter=s.NearestFilter,d.generateMipmaps=!1,d.unpackAlignment=1,d.needsUpdate=!0,l._stan={tekstura:d,dane:h,ustaw(u,{alfa:m,ton:f,blask:_,nt:p}){p!=null&&(h[(2*c+u)*4+3]=p?255:0),m!=null&&(h[u*4]=Math.round(m*255)),f!=null&&(h[u*4+1]=Math.round(f*255)),_!=null&&(h[u*4+2]=Math.round(_*255))},odswiez(){d.needsUpdate=!0}}},o.lista=l=>{let c=o.stan(l).tekstura,h=[];for(let d of l.obiekty)h[h.length-1]!==d.mat&&h.push(d.mat);return h.map(d=>o.material(d,c))},o}var Gs={Mesh:me,BufferGeometry:ye,BufferAttribute:le,Sphere:Je,Vector3:W,Data3DTexture:Wn,RGBAFormat:Le,UnsignedByteType:qe,RepeatWrapping:Gn,LinearFilter:be,LinearMipmapLinearFilter:Vi,Vector2:Yt,ShaderMaterial:ri,GLSL3:Be,DoubleSide:Fe,FrontSide:Pe,DataTexture:si,NearestFilter:re};async function Za(s){if(!s||!s.z)return s;let t=await Ll(s.z),e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),n=4+e,r=()=>{let h=0,d=1,u;do u=t[n++],h+=(u&127)*d,d*=128;while(u>127);return h%2?-(h+1)/2:h/2},a=i.map(h=>{let{n:d,nr:u,...m}=h,f=new Int32Array(3*d),_=new Array(u||d);for(let g=0;g<3;g++){let y=0,E=0;for(let b=0;b<d;b++){let S=r()+(b>1?2*y-E:y);E=y,y=S,f[3*b+g]=S}}let p=0;for(let g=0;g<_.length;g++)_[g]=p+=r();return{...m,os:f,r:_}}),{z:o,n:l,...c}=s;return{...c,v:1,e:a}}var jh=-9e3,Ul=220,ja="uniform highp sampler2D uSoczT;uniform vec2 uSoczE;uniform float uSoczD,uSoczM,uSzklo;",$a="float soczewka(vec3 pk){if(uSoczM<.001)return 1.;vec2 c=texture(uSoczT,gl_FragCoord.xy/uSoczE).rg;if(c.g<-8000.)return 1.;float d=-pk.z-uSoczD;return smoothstep(0.,1.,clamp((d-c.r)/max(c.g-c.r,.5),0.,1.));}",Ka=class{constructor(){this.rt=new ze(4,4,{format:ai,type:ti,minFilter:be,magFilter:be,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});let t=this.geo=new As;t.setAttribute("position",new le(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]),this.a=new qn(new Float32Array(4*Ul),4),this.b=new qn(new Float32Array(4*Ul),4),this.a.setUsage(Na),this.b.setUsage(Na),t.setAttribute("iA",this.a),t.setAttribute("iB",this.b),t.instanceCount=0,this.mat=new Ce({glslVersion:Be,uniforms:{uPx:{value:1},uE:{value:new Yt},uD:{value:0}},depthTest:!1,depthWrite:!1,transparent:!0,blending:$n,blendEquation:jr,blendSrc:sn,blendDst:sn,vertexShader:"precision highp float;in vec3 position;in vec4 iA;in vec4 iB;uniform mat4 viewMatrix,projectionMatrix;uniform float uPx;uniform vec2 uE;uniform float uD;out vec2 vU;flat out vec4 vQ;void main(){vec4 c=viewMatrix*vec4(iA.xyz,1.);float d=-c.z;vec4 p=projectionMatrix*c;p.xy+=position.xy*iA.w*2./uE*p.w;gl_Position=p;vU=position.xy;vQ=vec4(d-uD,iB.x,iA.w*d/uPx,iB.y);}",fragmentShader:"precision highp float;in vec2 vU;flat in vec4 vQ;out vec4 w;float ciecie(float f){float b=smoothstep(.58,1.,f);return vQ.x-vQ.y-.95*vQ.z*f-1500.*b*b*b-(1.-vQ.w)*1500.;}void main(){float f=length(vU);if(f>=1.||vQ.w<=0.)discard;w=vec4(ciecie(f)-1.,ciecie(max(0.,f-.22))+2.5,0.,1.);}"});let e=this.siatka=new me(t,this.mat);e.frustumCulled=!1,this.scena=new Ie,this.scena.add(e),this.scena.matrixWorldAutoUpdate=!1,this.u={uSoczT:{value:this.rt.texture},uSoczE:{value:new Yt(1,1)},uSoczD:{value:0},uSoczM:{value:0},uSzklo:{value:.3}},this.lista=[],this.sila=0}rozmiar(t,e,i){this.rt.setSize(Math.max(8,Math.ceil(t/4)),Math.max(8,Math.ceil(e/4))),this.W=t,this.H=e,this.u.uSoczE.value.set(t*i,e*i)}ustaw(t){this.lista=t;let e=0,i=Math.min(Ul,t.length);for(let n=0;n<i;n++){let r=t[n];this.a.setXYZW(n,r.x,r.y,r.z,r.R),this.b.setXYZW(n,r.zapas,r.sila,0,0),r.sila>e&&(e=r.sila)}this.geo.instanceCount=i,this.a.needsUpdate=this.b.needsUpdate=!0,this.sila=i?e:0}rysuj(t,e){let i=this.u;if(i.uSoczD.value=e.D,i.uSoczM.value=this.sila,this.sila<.001)return;this.mat.uniforms.uPx.value=e.f,this.mat.uniforms.uE.value.set(e.W,e.H),this.mat.uniforms.uD.value=e.D;let n=t.getClearColor(new Qt),r=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,1);let a=t.getContext();if(this.ok===void 0&&(this.ok=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),!this.ok){t.setRenderTarget(null),t.setClearColor(n,r),this.sila=i.uSoczM.value=0;return}t.state.buffers.color.setMask(!0),a.clearBufferfv(a.COLOR,0,[jh,jh,0,1]),t.render(this.scena,e.kam),t.setRenderTarget(null),t.setClearColor(n,r)}zwolnij(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose()}};var bn=1024,dg=`precision highp float;precision highp int;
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
 gl_Position=projectionMatrix*e;if(g<=.0005)gl_Position=vec4(2.,2.,2.,1.);}`,Fl=`precision highp float;precision highp int;in vec3 vN;in vec3 vT;in vec3 vP;in vec3 vR;flat in vec4 vA;flat in vec4 vB;out vec4 wy;
uniform vec3 uZywy,uGleb,uObrysK,uTlum,uDuch,uDuchJ,uDuchT,uZloto,uPosw,uZywy2,uGleb2,uDuch2,uTlum2;uniform float uTlumM,uDuchM,uPoswM,uObrys,uImp,uImpM,uPolysk,uMgla;
vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
float bok(out vec3 N,out vec3 V){N=normalize(vN);V=normalize(-vP);vec3 t=normalize(vT);vec3 w=V-t*dot(V,t);float l=length(w);float c=l>.02?dot(N,w/l):1.;c=mix(1.,c,smoothstep(.05,.3,l));return sqrt(max(0.,1.-c*c));}
float impuls(){if(vB.y<0.||uImpM<=0.)return 0.;float s=vR.y;if(s>vB.y+2.)return 0.;float d=vB.x+s-uImp;return uImpM*(d>0.?exp(-d*d/160.):exp(-d*d/9000.));}`,$h=Fl+`
#ifdef TLUM
${ja}uniform float uTlumA;${$a}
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
 wy=vec4(sr(c),al);}`,fg=Fl+`
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float R=max(vR.x,.6);
 float okr=13./vR.z,lg=log2(okr),f=fract(lg),o1=exp2(floor(lg)),q1=abs(fract(vR.y/o1)-.5)*2.,q2=abs(fract(vR.y/(o1*2.))-.5)*2.;float w=.5*vR.z*o1;   // kreski sta\u0142ej wielko\u015Bci na ekranie, p\u0142ynnie przechodz\u0105ce przy zoomie
 float k1=clamp((q1-.36)*w+.5,0.,1.),k2=clamp((q2-.36)*w*2.+.5,0.,1.),kr=mix(k1,k2,f);
 float im=impuls(),prz=vA.y,wyr=max(vA.z,max(vB.w,vA.w));float gr=1.35*uObrys/R,br=smoothstep(1.-gr*1.5,1.-gr*.9,x);br=mix(br,1.,smoothstep(3.4,1.8,R));   // brzegi kreskowane jak w podr\u0119czniku, \u015Brodek ledwie zabarwiony
 float al=uDuchM*mix(1.,.16,prz)*mix(1.,1.35,wyr)*max(br*mix(mix(.22,.60,smoothstep(2.6,5.5,R/uObrys)),1.,kr),mix(.34,.24,smoothstep(3.,16.,R/uObrys))-.2*prz);
 vec3 c=mix(uDuch,mix(uDuchT,uDuchJ,smoothstep(2.6,5.5,R/uObrys)),br*kr);c=mix(c,uDuch2*mix(.45,1.,br*kr),vB.z);c=mix(c,mix(uTlum,uTlum2,vB.z),prz*.7);c=mix(c,mix(uZywy,uZywy2,vB.z),wyr*.35);c=mix(c,uZloto,max(im,vB.w*.8));al*=mix(mix(.42,1.,smoothstep(.9,3.2,R/uObrys)),1.,wyr);al=max(al,im*.85);
 float mc=smoothstep(.34,.6,vA.z);if(mc>0.){vec3 zy=mix(uZywy,uZywy2,vB.z),gg=mix(uGleb,uGleb2,vB.z);float dd=clamp((dot(N,normalize(vec3(-.46,.66,.62)))+.42)/1.42,0.,1.);vec3 cp=mix(gg*.8,zy,smoothstep(.05,.9,dd))*(.74+.42*dd);cp=mix(cp,uObrysK,smoothstep(1.-1.6*uObrys/R,1.-.7*uObrys/R,x)*smoothstep(1.,2.4,R)*.75);cp=mix(cp,uZloto*1.4,clamp(im,0.,1.)*.9);c=mix(c,cp,mc);al=mix(al,.74,mc);}       // wybrana t\u0119tnica z ga\u0142\u0119ziami: ca\u0142e naczynie prze\u015Bwituje przez ko\u015B\u0107, bez kresek i bez wycinania dziury
 wy=vec4(sr(c),clamp(al,0.,1.)*uMgla);}`,pg=Fl+`
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float g=1.-x;float w=max(vA.z*.55,max(vA.w,vB.w*.9));float a=uPoswM*w*g*g*(.55+.45*g);vec3 c=mix(uPosw,uZloto,max(vB.w,vA.w*.45));wy=vec4(sr(c)*a,a*.35);}`;function Qa(s,t){let e=new Float32Array(3*t),i=new Float32Array(3*t),n=new Float32Array(3*t),r=0,a=0,o=0;for(let l=0;l<t;l++){let c=3*Math.max(0,l-1),h=3*Math.min(t-1,l+1),d=3*l,u=s[h]-s[c],m=s[h+1]-s[c+1],f=s[h+2]-s[c+2],_=Math.hypot(u,m,f)||1;u/=_,m/=_,f/=_,l||(Math.abs(f)<.9?(r=m,a=-u,o=0):(r=0,a=f,o=-m));let p=r*u+a*m+o*f;r-=p*u,a-=p*m,o-=p*f,_=Math.hypot(r,a,o),_<1e-4&&(r=m,a=-u,o=.001,_=Math.hypot(r,a,o)||1),r/=_,a/=_,o/=_,e[d]=u,e[d+1]=m,e[d+2]=f,i[d]=r,i[d+1]=a,i[d+2]=o,n[d]=m*o-f*a,n[d+1]=f*r-u*o,n[d+2]=u*a-m*r}return{Tn:e,Nn:i,Bn:n}}function mg(s){let t=Array.from(s.P),e=Array.from(s.r),i=Array.from(s.s);if(s.kon<s.dl-.01){let c=1;for(;c<i.length-1&&i[c]<s.kon;)c++;let h=(s.kon-i[c-1])/Math.max(1e-6,i[c]-i[c-1]);for(let d=0;d<3;d++)t[3*c+d]=t[3*c-3+d]+(t[3*c+d]-t[3*c-3+d])*h;e[c]=e[c-1]+(e[c]-e[c-1])*h,i[c]=s.kon,t.length=3*c+3,e.length=i.length=c+1}for(let c=0;c<2;c++){let h=i.length,d=new Float32Array(h);if(h<3)break;for(let p=1;p<h-1;p++){let g=3*p-3,y=3*p,E=3*p+3,b=t[y]-t[g],S=t[y+1]-t[g+1],w=t[y+2]-t[g+2],x=t[E]-t[y],M=t[E+1]-t[y+1],C=t[E+2]-t[y+2];d[p]=Math.acos(Math.max(-1,Math.min(1,(b*x+S*M+w*C)/(Math.hypot(b,S,w)*Math.hypot(x,M,C)||1))))}let u=[],m=[],f=[],_=0;for(let p=0;p<h;p++)if(u.push(t[3*p],t[3*p+1],t[3*p+2]),m.push(e[p]),f.push(i[p]),p<h-1&&Math.max(d[p],d[p+1])>.2&&i[p+1]-i[p]>.45*e[p]+.2){let g=3*Math.max(0,p-1),y=3*p,E=y+3,b=3*Math.min(h-1,p+2);for(let S=0;S<3;S++){let w=p?t[g+S]:2*t[y+S]-t[E+S],x=p<h-2?t[b+S]:2*t[E+S]-t[y+S];u.push((-w+9*t[y+S]+9*t[E+S]-x)/16)}m.push((e[p]+e[p+1])/2),f.push((i[p]+i[p+1])/2),_++}if(t=u,e=m,i=f,!_)break}let n=i.length,r=[0],a=0;for(let c=1;c<n-1;c++){let h=i[c+1]-i[a]>Math.max(7,e[c]*2)||c<=1||c>=n-2;if(!h){let d=3*a,u=3*(c+1),m=t[u]-t[d],f=t[u+1]-t[d+1],_=t[u+2]-t[d+2],p=m*m+f*f+_*_||1,g=.02+e[c]*.045;for(let y=a+1;y<=c&&!h;y++){let E=3*y,b=t[E]-t[d],S=t[E+1]-t[d+1],w=t[E+2]-t[d+2],x=(b*m+S*f+w*_)/p;(Math.hypot(b-x*m,S-x*f,w-x*_)>g||Math.abs(e[y]-(e[a]+(e[c+1]-e[a])*x))>.09*e[y]+.03)&&(h=!0)}}h&&(r.push(c),a=c)}r.push(n-1);let o=r.length,l={n:o,P:new Float32Array(3*o),r:new Float32Array(o),s:new Float32Array(o)};if(r.forEach((c,h)=>{l.P.set([t[3*c],t[3*c+1],t[3*c+2]],3*h),l.r[h]=e[c],l.s[h]=i[c]}),s.ciag&&o>1){let c=3*o-6,h=3*o-3,d=Math.hypot(l.P[h]-l.P[c],l.P[h+1]-l.P[c+1],l.P[h+2]-l.P[c+2])||1,u=.5*l.r[o-1]/d;for(let m=0;m<3;m++)l.P[h+m]+=(l.P[h+m]-l.P[c+m])*u;l.r[o-1]*=.985}return l}var Jh=s=>s>6?20:s>2.6?16:s>1.2?12:10;function gg(s,t,e=s){let i=s.rod>=0?t[s.rod]:null,n=Float32Array.from(e.r);if(!i)return n;let r=Math.min(i.n-1,Math.round(s.ul*(i.n-1))),a=i.r[r];if(s.r[0]<a*.92&&s.ul<.985)for(let o=0;o<e.n;o++)n[o]*=1+.55*Math.exp(-Math.max(0,e.s[o]-a*.85)/(.95*s.r[0]+.25));return n}var Ja=class{constructor(t,e){this.A=t,this.socz=e;let i=t.E,n=i.length;this.N=n;let r=Math.max(1,Math.ceil(n/bn));this.tab=new Float32Array(2*r*bn*4),this.kol=r,this.tex=new si(this.tab,2*r,bn,Le,Oe),this.tex.magFilter=this.tex.minFilter=re,this.tex.needsUpdate=!0;for(let M=0;M<n;M++)this.ust(M,1,1,-1),this.ust(M,1,2,i[M].kol);let a=M=>M.m0<=1?0:M.m0<2?1:M.m0<3.4?2:M.m0<6?3:4,o=M=>Math.floor(M.b[2]/260)*16+(M.b[0]<-150?0:M.b[0]>150?2:1),l=i.map(M=>M.nr).sort((M,C)=>a(i[M])-a(i[C])||o(i[M])-o(i[C])||M-C),c=i.map(mg),h=0,d=0,u=0;for(let M of i){let C=Jh(M.rs),T=c[M.nr].n;h+=(C+1)*T,d+=6*C*(T-1),u+=3*C*Math.ceil((T-1)/2)}let m=new Float32Array(3*h),f=new Float32Array(4*h),_=new Int8Array(4*h),p=new Int8Array(4*h),g=new Uint32Array(d+u),y=0,E=0,b=d;this.kaw=[];let S=null;for(let M of l){let C=i[M],T=c[M],z=T.n,F=Jh(C.rs),{Tn:D,Nn:G,Bn:V}=Qa(T.P,z),$=gg(C,i,T),P=y,O=a(C)*1e4+o(C);(!S||S.key!==O||E-S.start>9e4)&&(S={key:O,start:E,count:0,ls:b,lc:0,rm:0,m0:1e9,nry:[],b:null,poz:a(C)},this.kaw.push(S));for(let k=0;k<z;k++){let X=k,K=3*X;for(let rt=0;rt<=F;rt++){let dt=rt/F*2*Math.PI,B=Math.cos(dt),st=Math.sin(dt),at=3*y,lt=4*y;m[at]=T.P[K],m[at+1]=T.P[K+1],m[at+2]=T.P[K+2],f[lt]=$[X],f[lt+1]=T.s[X],f[lt+2]=C.kon,f[lt+3]=M;for(let I=0;I<3;I++)_[lt+I]=Math.round(127*(B*G[K+I]+st*V[K+I])),p[lt+I]=Math.round(127*D[K+I]);p[lt+3]=C.ciag?127:0,y++}}for(let k=0;k<z-1;k++)for(let X=0;X<F;X++){let K=P+k*(F+1)+X,rt=K+F+1;g[E++]=K,g[E++]=K+1,g[E++]=rt,g[E++]=K+1,g[E++]=rt+1,g[E++]=rt}for(let k=0;k<z-1;k+=2){let X=Math.min(z-1,k+2);for(let K=0;K<F;K+=2){let rt=P+k*(F+1)+K,dt=P+X*(F+1)+K;g[b++]=rt,g[b++]=rt+2,g[b++]=dt,g[b++]=rt+2,g[b++]=dt+2,g[b++]=dt}}S.lc=b-S.ls,S.rm=Math.max(S.rm,C.r[0]),S.count=E-S.start,S.m0=Math.min(S.m0,C.m0),S.nry.push(M),S.b=S.b?xg(S.b,C.b):C.b.slice(),C.trk=[E-6*F*(z-1),6*F*(z-1)]}this.nv=h,this.nt=d/3,this.pier=c.reduce((M,C)=>M+C.n,0);let w=this.geo=new ye;w.setAttribute("aS",new le(m,3)),w.setAttribute("aR",new le(f,4)),w.setAttribute("aK",new le(_,4,!0)),w.setAttribute("aT",new le(p,4,!0)),w.setIndex(new le(g,1)),this.u={uStan:{value:this.tex},uPx:{value:1},uGrub:{value:1},uObrys:{value:1},uEkr:{value:new Yt(1,1)},uZywy:{value:new W},uGleb:{value:new W},uObrysK:{value:new W},uTlum:{value:new W},uDuch:{value:new W},uDuchJ:{value:new W},uDuchT:{value:new W},uZloto:{value:new W},uPosw:{value:new W},uZywy2:{value:new W},uGleb2:{value:new W},uDuch2:{value:new W},uTlum2:{value:new W},uTlumM:{value:.8},uTlumA:{value:.4},uDuchM:{value:.6},uPoswM:{value:.7},uPolysk:{value:1},uImp:{value:0},uImpM:{value:0},uMgla:{value:1}},this.mat=this.material("rury",{PELNE:1}),this.matT=this.material("tlum",{TLUM:1}),this.matD=this.material("duch"),this.matP=this.material("poswiata");let x=M=>{let C=new ye;for(let z in w.attributes)C.setAttribute(z,w.attributes[z]);C.setIndex(w.index);let T=new me(C,[M]);return T.frustumCulled=!1,T.matrixAutoUpdate=!1,T};this.rury=x(this.mat),this.tlum=x(this.matT),this.duch=x(this.matD),this.posw=x(this.matP)}material(t,e={},i={}){let n={glslVersion:Be,vertexShader:dg,uniforms:{...this.u,...i,uNad:{value:t==="poswiata"?13:0}},defines:{...e,...t==="poswiata"?{TYLKO_WYR:1}:{}}};if(t==="rury")return new Ce({...n,fragmentShader:$h,side:Pe});let r={blending:$n,blendEquation:Bi,blendSrcAlpha:$r,blendDstAlpha:sn,transparent:!0,depthWrite:!1};return t==="tlum"?(Object.assign(n.uniforms,this.socz.u,{uTlumA:this.u.uTlumA}),new Ce({...n,...r,blendSrc:Jn,blendDst:_n,fragmentShader:$h,side:Pe})):t==="duch"?new Ce({...n,...r,blendSrc:Jn,blendDst:_n,fragmentShader:fg,depthFunc:Bn,side:Pe}):new Ce({...n,...r,blendSrc:sn,blendDst:_n,fragmentShader:pg,depthTest:!1,side:Pe})}motyw(t,e=t,i=0){let n=this.u,r=(o,l)=>{let c=ns(t[l]),h=ns(e[l]);o.value.set(...c.map((d,u)=>d+(h[u]-d)*i))},a=(o,l)=>{o.value=t[l]+(e[l]-t[l])*i};r(n.uZywy,"zywy"),r(n.uGleb,"gleb"),r(n.uObrysK,"obrys"),r(n.uTlum,"tlum"),r(n.uDuch,"duch"),r(n.uDuchJ,"duchJ"),r(n.uDuchT,"duchT"),r(n.uZloto,"zloto"),r(n.uPosw,"poswiata"),r(n.uZywy2,"zywy2"),r(n.uGleb2,"gleb2"),r(n.uDuch2,"duch2"),r(n.uTlum2,"tlum2"),a(n.uTlumM,"tlumMoc"),a(n.uTlumA,"tlumA"),a(n.uDuchM,"duchMoc"),a(n.uPoswM,"poswiataMoc"),a(n.uPolysk,"polysk")}poz(t,e,i){return(t%bn*2*this.kol+2*Math.floor(t/bn)+e)*4+i}ust(t,e,i,n){this.tab[this.poz(t,e,i)]=n}wyslij(){this.tex.needsUpdate=!0}odsiej(t,e,i,n,r=1e9){let a=[],o=[],l=!1,c=new Je;for(let h of this.kaw){let d=!1,u=!1;for(let g of h.nry)e[g]>5e-4&&(d=!0,n[g]>.5&&(l=!0),i[g]&&(u=!0));if(!d||(c.center.set(h.b[0],h.b[1],h.b[2]),c.radius=h.b[3]+12,!t.intersectsSphere(c)))continue;let m=a[a.length-1],f=h.rm*r<4.2,_=f?h.ls:h.start,p=f?h.lc:h.count;if(m&&m.start+m.count===_?m.count+=p:a.push({start:_,count:p,materialIndex:0}),u)for(let g of h.nry)i[g]&&o.push({start:this.A.E[g].trk[0],count:this.A.E[g].trk[1],materialIndex:0})}this.rury.geometry.groups=a,this.tlum.geometry.groups=a,this.tlum.visible=l&&a.length>0,this.duch.geometry.groups=a,this.posw.geometry.groups=o,this.rury.visible=this.duch.visible=a.length>0,this.posw.visible=o.length>0}zwolnij(){for(let t of[this.rury,this.tlum,this.duch,this.posw])t.geometry.dispose();this.geo.dispose(),this.tex.dispose();for(let t of[this.mat,this.matT,this.matD,this.matP])t.dispose()}};function xg(s,t){let e=t[0]-s[0],i=t[1]-s[1],n=t[2]-s[2],r=Math.hypot(e,i,n);if(r+t[3]<=s[3])return s;if(r+s[3]<=t[3])return t.slice();let a=(r+s[3]+t[3])/2,o=(a-s[3])/r;return[s[0]+e*o,s[1]+i*o,s[2]+n*o,a]}var Qh=4200,_g=1150,Ol=Math.PI/180,gi=(s,t,e)=>Math.min(e,Math.max(t,s)),wn=[0,-92,782],yg=1735,vg=930,tu=[[-430,430],[-240,110],[-75,1640]],to=class{constructor(t,e){this.el=t,this.hak=e,this.kam=new We(24,1,10,9e3),this.kam.matrixAutoUpdate=!1,this.kam.up.set(0,0,1),this.az=0,this.elw=0,this.cel=wn.slice(),this.W=this.H=1,this.mar={lewy:0,prawy:0,gora:0,dol:0},this.marC={...this.mar},this.lnS=0,this.lnC=null,this.kot=null,this.v={az:0,el:0,x:0,y:0},this.lot=null,this.pal=new Map,this.R=[1,0,0],this.U=[0,0,1],this.F=[0,1,0],this.P=[0,-Qh,800],this.bezRuchu=!1,this.gestem=!1,this.licz(),this.nasl=[];let i=(n,r,a)=>{t.addEventListener(n,r,a),this.nasl.push(()=>t.removeEventListener(n,r,a))};i("pointerdown",n=>this.dol(n)),i("pointermove",n=>this.rusz(n)),i("pointerup",n=>this.gora(n)),i("pointercancel",n=>this.gora(n,!0)),i("lostpointercapture",n=>this.pal.has(n.pointerId)&&this.gora(n,!0)),i("pointerleave",()=>this.hak.najazd(null)),i("wheel",n=>this.kolko(n),{passive:!1}),i("contextmenu",n=>n.preventDefault()),i("dblclick",n=>n.preventDefault()),i("gesturestart",n=>n.preventDefault())}get skala(){return Math.exp(this.lnS)}get m(){return this.skala/this.calosc()}calosc(){let t=this.marC;return Math.max(.05,Math.min((this.H-t.gora-t.dol)*.93/yg,(this.W-t.lewy-t.prawy)*.94/vg))}srodekEkranu(){let t=this.mar;return[(t.lewy+this.W-t.prawy)/2,(t.gora+this.H-t.dol)/2]}wolne(){let t=this.marC;return[Math.max(60,this.W-t.lewy-t.prawy),Math.max(60,this.H-t.gora-t.dol)]}odleglosc(t=this.skala){return Math.hypot(Qh*this.calosc()/t,_g)}licz(){let t=this.az*Ol,e=this.elw*Ol,i=Math.cos(t),n=Math.sin(t),r=Math.cos(e),a=Math.sin(e),o=this.skala,l=this.D=this.odleglosc(o),c=this.f=o*l,h=this.cel;this.R=[i,n,0],this.U=[-n*a,i*a,r],this.F=[-n*r,i*r,-a];let{R:d,U:u,F:m}=this;this.P=[h[0]-m[0]*l,h[1]-m[1]*l,h[2]-m[2]*l],[this.cx,this.cy]=this.srodekEkranu();let f=this.kam,_=Math.max(20,l-1900),p=l+2300;this.near=_,this.far=p,f.matrix.set(d[0],u[0],-m[0],this.P[0],d[1],u[1],-m[1],this.P[1],d[2],u[2],-m[2],this.P[2],0,0,0,1),f.matrixWorld.copy(f.matrix),f.matrixWorldInverse.copy(f.matrix).invert(),f.position.set(...this.P),f.matrixWorldNeedsUpdate=!1,f.projectionMatrix.set(2*c/this.W,0,1-2*this.cx/this.W,0,0,2*c/this.H,2*this.cy/this.H-1,0,0,0,-(p+_)/(p-_),-2*p*_/(p-_),0,0,-1,0),f.projectionMatrixInverse.copy(f.projectionMatrix).invert()}rzut(t,e,i,n){let{P:r,R:a,U:o,F:l}=this,c=t-r[0],h=e-r[1],d=i-r[2],u=c*l[0]+h*l[1]+d*l[2],m=this.f/Math.max(1,u);return n[0]=this.cx+(c*a[0]+h*a[1])*m,n[1]=this.cy-(c*o[0]+h*o[1]+d*o[2])*m,n[2]=u,n}zEkranu(t,e,i){let{P:n,R:r,U:a,F:o}=this,l=(t-this.cx)/this.f*i,c=-(e-this.cy)/this.f*i;return[0,1,2].map(h=>n[h]+r[h]*l+a[h]*c+o[h]*i)}glebokosc(t){let{P:e,F:i}=this;return(t[0]-e[0])*i[0]+(t[1]-e[1])*i[1]+(t[2]-e[2])*i[2]}przypnij(t,e,i,n){this.licz();let{R:r,U:a,F:o}=this,l=this.D+n,c=(e-this.cx)/this.f*l,h=-(i-this.cy)/this.f*l;for(let d=0;d<3;d++)this.cel[d]=t[d]-r[d]*c-a[d]*h-o[d]*n;this.licz()}granice(){let t=this.calosc();return[Math.log(t*.82),Math.log(Math.max(t*14,Math.min(t*75,42)))]}poz(t){let e=this.el.getBoundingClientRect();return[(t.clientX-e.left)*(this.W/(e.width||1)),(t.clientY-e.top)*(this.H/(e.height||1))]}dol(t){if(t.pointerType==="mouse"&&t.button>2)return;let e=this.poz(t);this.pal.set(t.pointerId,{x:e[0],y:e[1],x0:e[0],y0:e[1],t0:t.timeStamp,typ:t.pointerType,prz:t.button===1||t.button===2||t.shiftKey,cel:t.target});try{this.el.setPointerCapture(t.pointerId)}catch{}this.przerwij(),this.v={az:0,el:0,x:0,y:0},this.pal.size===1?(this.ruszone=!1,this.kotOb=null):(this.ruszone=!0,this.dwa=null),this.tOst=t.timeStamp}rusz(t){let e=this.poz(t),i=this.pal.get(t.pointerId);if(!i){t.pointerType!=="touch"&&this.hak.najazd(e,t);return}let n=e[0]-i.x,r=e[1]-i.y;if(!this.ruszone&&Math.hypot(e[0]-i.x0,e[1]-i.y0)<(i.typ==="touch"?9:4))return;if(!this.ruszone){this.ruszone=!0,i.x=e[0],i.y=e[1],this.el.classList.add("ciag"),this.hak.najazd(null),this.hak.poczatek();return}i.x=e[0],i.y=e[1];let a=Math.max(4,t.timeStamp-this.tOst);if(this.gestem=!0,this.pal.size===1)if(this.tOst=t.timeStamp,i.prz)this.hak.wlasny(),this.przesun(n,r),this.pred(a,0,0,n,r);else{let o=this.czulosc();this.obrot(-n*o,r*o),this.pred(a,-n*o,r*o,0,0)}else this.pal.size===2&&(this.palce(t.timeStamp),this.hak.wlasny());this.hak.zadanie()}czulosc(){return gi(205/Math.min(this.W,this.H),.2,.52)}pred(t,e,i,n,r){let a=Math.min(1,t/45),o=this.v;o.az+=(e/t-o.az)*a,o.el+=(i/t-o.el)*a,o.x+=(n/t-o.x)*a,o.y+=(r/t-o.y)*a}palce(t){let[e,i]=[...this.pal.values()],n=(e.x+i.x)/2,r=(e.y+i.y)/2,a=Math.max(20,Math.hypot(e.x-i.x,e.y-i.y)),o=Math.atan2(i.y-e.y,i.x-e.x),l=this.dwa;if(!l){let f=this.hak.punktPod(n,r);this.dwa={mx:n,my:r,r:a,k:o,p:f,dl:this.glebokosc(f)-this.D};return}let c=o-l.k;c>Math.PI&&(c-=2*Math.PI),c<-Math.PI&&(c+=2*Math.PI);let[h,d]=this.granice(),u=Math.log(a/l.r);(this.lnS<h&&u<0||this.lnS>d&&u>0)&&(u*=.25),this.lnS+=u,l.dl*=Math.min(1,Math.exp(-Math.abs(u)*1.2)),this.az+=c/Ol*.9;let m=Math.max(4,t-this.tOst);this.tOst=t,this.pred(m,0,0,n-l.mx,r-l.my),this.przypnij(l.p,n,r,l.dl),l.mx=n,l.my=r,l.r=a,l.k=o,this.lnC=null}gora(t,e){let i=this.pal.get(t.pointerId);if(i){this.pal.delete(t.pointerId);try{this.el.releasePointerCapture(t.pointerId)}catch{}if(this.pal.size){this.dwa=null,this.kotOb=null;for(let n of this.pal.values())n.x0=n.x,n.y0=n.y;return}this.el.classList.remove("ciag"),this.dwa=null,(t.timeStamp-this.tOst>90||this.bezRuchu)&&(this.v={az:0,el:0,x:0,y:0});{let n=this.v;n.az=gi(n.az,-.2,.2),n.el=gi(n.el,-.12,.12),n.x=gi(n.x,-2.2,2.2),n.y=gi(n.y,-2.2,2.2)}if(!this.ruszone&&!e&&t.timeStamp-i.t0<650){this.v={az:0,el:0,x:0,y:0};let n=this.ostKlik,r=[i.x0,i.y0],a=n&&t.timeStamp-n.t<340&&Math.hypot(n.p[0]-r[0],n.p[1]-r[1])<26;this.ostKlik=a?null:{t:t.timeStamp,p:r},t.button!==2&&this.hak.klik(r,i.typ,a,i.cel)}this.hak.zadanie()}}kolko(t){t.preventDefault();let e=this.poz(t),i=t.deltaY*(t.deltaMode===1?32:t.deltaMode===2?400:1);i=gi(i,-240,240)*(t.ctrlKey?.0085:.00165),this.lot&&this.przerwij(),this.hak.wlasny();let[n,r]=this.granice(),a=this.kot,o=performance.now();if(this.lnC=gi((this.lnC??this.lnS)-i,n,r),this.v.x=this.v.y=0,!a||o-a.t>420||Math.hypot(a.sx-e[0],a.sy-e[1])>10){let l=this.hak.punktPod(e[0],e[1]);this.kot={p:l,sx:e[0],sy:e[1],dl:this.glebokosc(l)-this.D,t:o}}else a.t=o;this.gestem=!0,this.bezRuchu&&(this.krok(1e4),this.skok=!0),this.hak.zadanie()}przesun(t,e){let i=this.skala,{R:n,U:r}=this;for(let a=0;a<3;a++)this.cel[a]-=(n[a]*t-r[a]*e)/i;this.licz()}obrot(t,e){if(!this.kotOb){let r=this.hak.osObrotu(),a=this.rzut(r[0],r[1],r[2],[]);this.kotOb={p:r,sx:a[0],sy:a[1],dl:this.glebokosc(r)-this.D}}let i=this.elw+e;i>78&&(i=this.elw+e*Math.max(0,(90-this.elw)/24)),i<-78&&(i=this.elw+e*Math.max(0,(90+this.elw)/24)),this.elw=gi(i,-88,88),this.az=this.az+t;let n=this.kotOb;n.dl*=Math.exp(-(Math.abs(t)+Math.abs(e))/14),this.przypnij(n.p,n.sx,n.sy,n.dl)}przerwij(){let t=this.lot;this.lot=null,this.lnC=null,this.kot=null,t&&t.ok(!1)}lec(t,e){let i={az:this.az,el:this.elw,cel:this.cel.slice(),w:1/this.skala},n=t.az==null?0:((t.az-i.az+540)%360+360)%360-180,r={az:i.az+n,el:t.el??i.el,cel:t.cel||i.cel,w:1/(t.skala||this.skala)};if(this.przerwij(),this.v={az:0,el:0,x:0,y:0},this.kotOb=null,this.bezRuchu||e===0)return this.az=r.az,this.elw=r.el,this.cel=r.cel.slice(),this.lnS=-Math.log(r.w),this.skok=!0,this.licz(),this.hak.zadanie(),Promise.resolve(!0);let a=Math.hypot(...r.cel.map((_,p)=>_-i.cel[p]))*.001,o=i.w,l=r.w,c=1.25,h=c*c,d=h*h,u,m;if(a<1e-4)u=Math.log(l/o)/c,m=_=>[_,o*Math.exp(c*_*u)];else{let _=(l*l-o*o+d*a*a)/(2*o*h*a),p=(l*l-o*o-d*a*a)/(2*l*h*a),g=Math.log(Math.sqrt(_*_+1)-_);u=(Math.log(Math.sqrt(p*p+1)-p)-g)/c,m=E=>{let b=E*u;return[o/(h*a)*(Math.cosh(g)*Math.tanh(c*b+g)-Math.sinh(g)),o*Math.cosh(g)/Math.cosh(c*b+g)]}}let f=e||gi(520+330*Math.abs(u)+3.2*Math.abs(n),620,1900);return new Promise(_=>{this.lot={A:i,b:r,f:m,t:0,T:f,ok:_},this.hak.zadanie()})}krok(t){let e=!!this.skok;this.skok=!1;let i=this.mar,n=this.marC;for(let r in n)if(i[r]!==n[r]){let a=this.bezRuchu?1:1-Math.exp(-t/110);i[r]+=(n[r]-i[r])*a,Math.abs(n[r]-i[r])<.3&&(i[r]=n[r]),e=!0}if(this.lot){let r=this.lot;r.t=Math.min(1,r.t+t/r.T);let a=r.t,o=a<.5?8*a*a*a*a:1-Math.pow(-2*a+2,4)/2,l=.35*(a*a*(3-2*a))+.65*o,[c,h]=r.f(l);this.az=r.A.az+(r.b.az-r.A.az)*l,this.elw=r.A.el+(r.b.el-r.A.el)*l;for(let d=0;d<3;d++)this.cel[d]=r.A.cel[d]+(r.b.cel[d]-r.A.cel[d])*c;this.lnS=-Math.log(h),e=!0,r.t>=1&&(this.az=((r.b.az+180)%360+360)%360-180,this.elw=r.b.el,this.cel=r.b.cel.slice(),this.lnS=-Math.log(r.b.w),this.lot=null,r.ok(!0))}else{if(this.lnC!=null){let r=this.lnC-this.lnS,a=1-Math.exp(-t/62),o=this.kot,l=r*a;Math.abs(r)<.0012&&(l=r,this.lnC=null),this.lnS+=l,o&&(o.dl*=Math.exp(-Math.abs(l)*1.3),this.przypnij(o.p,o.sx,o.sy,o.dl)),e=!0}if(!this.pal.size){let r=this.v,a=Math.exp(-t/290);Math.abs(r.az)+Math.abs(r.el)>.0035?(this.obrot(r.az*t,r.el*t),e=!0):r.az=r.el=0,Math.abs(r.x)+Math.abs(r.y)>.012?(this.przesun(r.x*t,r.y*t),e=!0):r.x=r.y=0,r.az*=a,r.el*=a,r.x*=a,r.y*=a;let[o,l]=this.granice();if(this.lnC==null){let h=Math.log(this.calosc()),d=this.lnS<h?h:this.lnS>l?l:null;if(d!=null){let u=1-Math.exp(-t/90);this.lnS+=(d-this.lnS)*u,Math.abs(d-this.lnS)<.001?this.lnS=d:e=!0}}let c=gi((this.m-1.02)/1.1,0,1);for(let h=0;h<3;h++){let d=wn[h]+(tu[h][0]-wn[h])*c,u=wn[h]+(tu[h][1]-wn[h])*c,m=this.cel[h],f=gi(m,d,u);if(Math.abs(f-m)>.05){let _=1-Math.exp(-t/150);this.cel[h]+=(f-m)*_,Math.abs(f-this.cel[h])<.3&&(this.cel[h]=f),e=!0}}}}return this.licz(),e}wRuchu(){return!!this.lot||this.lnC!=null||this.pal.size&&this.ruszone||Math.abs(this.v.az)+Math.abs(this.v.el)+Math.abs(this.v.x)+Math.abs(this.v.y)>.004}rozmiar(t,e){let i=this.m,n=this.W<=1;this.W=Math.max(1,t),this.H=Math.max(1,e),n||!isFinite(i)||i<=0?(this.lnS=Math.log(this.calosc()),this.cel=wn.slice()):this.lnS=Math.log(i*this.calosc()),this.licz()}margines(t,e){let i=this.m;Object.assign(this.marC,t),(e||this.bezRuchu)&&Object.assign(this.mar,this.marC),i<1.12&&!this.lot?this.lnC=Math.log(this.calosc()*Math.max(1,i)):this.lot,this.hak.zadanie()}zwolnij(){for(let t of this.nasl)t()}},Bl={cel:wn};var su=".996",eo=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),Mg=[[/^(macica|jajnik|jajowod|szyjka-mac)/,1],[/serc|przedsion|komory|pien-pluc|nerka/,1],[/^pluc/,.06],[/krezk|wiezadlo-szer|siec/,.035],[/watrob/,.17],[/zolad/,.2],[/jelit/,.1],[/okrezn|tasm|wyrost/,.16],[/grasic/,.1],[/sledz|trzust|dwunast|pecherz|przelyk|odbyt/,.3],[/nadnercz|jadro|najadrz|jajnik|macic|przewod|moczow|nasien|prostat/,.55],[/praci|cewk|pochw|jajowod/,.34]],Sg=/^(jadro|najadrze|pracie|prostata|pecherzyk-nas|nasieniowod|cewka-moczowa|moszna)/,ss=/^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka|zeby|chrzastka-nos|malzowina-uszna)/,Vs=/^(kreg-c|krazki-sz|zuchwa|kosc-gnykowa|chrzastka-(tarcz|pierszcz|piersc|nalewk)|tchawica|krtan)/,Gl=/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz|obojczyk)/,bg=/^(kreg|krazki)/,Vl=/^(serc|komory|przedsion|pien-pluc|pluc|watrob|zolad|sledz|jelit|okrezn|krezk|dwunast|trzust|nerka|nadner|przelyk|grasic|pecherz|tasmy|odbyt|wyrost|przewod|moczow|zyla)/,wg=/^(zolad|jelit|okrezn|krezk|tasmy|watrob|pecherzyk|wyrost)/,Hs=/^(kosc-(ramienna|promieniowa|lokciowa|lodeczkowata|ksiezycowata|trojgraniasta|grochowata|czworoboczna|glowkowata|haczykowata|srodrecza)|paliczek-reki)/,Ag=Object.assign(/^(zakret|plat|placik|wyspa|istota-biala|cialo-modz|wzgorze|jadro|skorupa|galka|torebka|hipokamp|splot|podwzg|skrzyz|szyszynka)/,{mozg:!0}),Tg=[[/^t-gorna-mozdzku$/,[[/^namiot/,0],["M",1],[Ag,.05],[ss,.045],[Vs,.06],["U",["kg","klatka","brzuch","miednica","kd"]],[/./,0]]],[/^t-(przednia|tylna)-mozgu$|^t-laczaca-przednia$/,[[/^namiot/,0],["M",1],["!mozg",0],[ss,.05],[Vs,.35]]],[/^t-(srodkowa-mozgu|naczyniowkowa)$/,[[/^namiot/,0],["M",1],[ss,.05]]],[/^(t-podstawna|t-laczaca-tylna|t-(gorna|dolna-przednia|dolna-tylna)-mozdzku|t-blednika|gg-do-mostu|kolo-tetnicze-mozgu)$/,[[/^namiot/,0],["M",1],[ss,.045],[Vs,.06],["U",["kg","klatka","brzuch","miednica","kd"]],[/./,0]]],[/^(t-rdzeniowa|gg-rdzeniowe|g-rdzeniowa)/,[["M",1],[ss,.05],[bg,.1],[Vs,.05],[Gl,.06],[Vl,0]]],[/^t-oczna$|srodkowa-siatkowki|^t-lzowa|rzeskowe|nadoczodolowa|^t-sitowa|powiekowe|nadbloczkowa|grzbietowa-nosa|oponowa-przednia|^gg-miesniowe$/,[["S",0],["T",.12],["!oko",0],["M",0],[/^(kosc-(czolowa|jarzmowa|nosowa|lzowa|ciemieniowa)|malzowina|zeby|zuchwa)/,.06],[/^(szczeka|kosc-(sitowa|klinowa|skroniowa|potyliczna|podniebienna)|lemiesz|malzowina)/,.07]]],[/^g-(miedzykomorowa-tylna|okalajaca)$/,[["T",.15],["P",["pien-plucny","luk-aorty"]],["U",["brzuch","miednica","kd","kg","glowa"]],["M",0],[/^(komory|przedsion|zyla-glowna)/,1],[/^(kreg|krazki|zebro|lopatka)/,.04],[/./,0]]],[/wiencowa|miedzykomorowa|^aorta-wstepujaca$|^pien-plucny$/,[["T",.22],["P",["pien-plucny"]],[Gl,.05],[/^(watrob|zolad)/,.05]]],[/^t-plucna/,[["T",.3],[Gl,.05],[/^(komory|przedsion)/,.22],[/^pluc/,.12]]],[/^aorta-piersiowa|^gg-(przelykowe|oskrzelowe|srodpiersiowe|osierdziowe)$|miedzyzebrow|podzebrow|przeponowe-gorne|grzbietowa$/,[[/^(serc|komory|przedsion|pien-pluc|zyla-glowna-g)/,.05]]],[/^luk-aorty$|^pien-ramienno/,[[/^(rekojesc|trzon-mostka|chrzastka-zebrowa-[123]$|obojczyk)/,.07]]],[/macicz|jajnik|pecherzow|pepkow|odbytnicza-srodkowa/,[["T",.5],["U",["kg"]],[Hs,0],[/^(kosc-krzyzowa|krazki-ledz|odbytn|okrezn|jelit)/,.09]]],[/^(aorta-brzuszna|tt-ledzwiowe|t-krzyzowa|t-nadnerczowa|t-nerkowa|t-jadrowa)/,[["U",["kg"]],[Hs,0],[wg,.04]]]],eu={kg:[["T",.5],[Vl,0]],kd:[["T",.5],["U",["kg"]],[Hs,0],[Vl,0]],miednica:[["T",.6],["U",["kg"]],[Hs,0]],brzuch:[["U",["kg"]],[Hs,0]]},Eg=s=>(s.g==="kosc"||s.g==="chrzastka")&&s.mat!=="zab"&&!ss.test(s.id)&&!Vs.test(s.id),Rg=[[/sledzion|zoladkowe-krot/,/sledz/],[/watrobow/,/watrob/],[/pecherzykow/,/pecherzyk-z/],[/zoladkow/,/zolad/],[/trzustk|zoladkowo-dwun/,/trzust|dwunast/],[/krezkowa-gorna|jelita/,/jelit/],[/okrez|krezkowa-dolna|esicz/,/okrezn/],[/wyrostk/,/wyrost/],[/odbytn/,/odbyt/],[/nadnercz/,/nadnercz/],[/nerkow/,/nerka/],[/jadrow|dzwigacz/,/jadro|najadrz|jajnik/],[/^t-pecherzowa|gg-pecherz|pepkow/,/pecherz-m/],[/nasieniow|macicz/,/nasien|macic|jajowod/],[/pracia|cewk/,/praci|cewk/],[/tarczow/,/tarczyc/],[/przelyk/,/przelyk/],[/oskrzel/,/pluc|oskrz|tchaw/],[/grasic/,/grasic/],[/przepon/,/przepon/],[/^t-jezyk|grzbietowe-jez|gleboka-jez|podjezyk/,/jezyk|podjezyk/],[/krtan/,/krtan/]],Cg=/^(komory|przedsion|pien-pluc|nerka|macica|szyjka-mac|jajnik|jajowod)/,Pg=[[/^pluc/,.3],[/^(tchaw|krta|oskrz|nalewk|naglosn)/,1],[/serc|przedsion|komory|pien-pluc|nerka/,.1],[/krezk|jelit|okrezn|zolad|watrob|sledz|trzust|dwunast|pecherz/,.05]],zg=s=>{if(s.g==="mozg"||s.g==="oko")return 1;for(let[t,e]of Mg)if(t.test(s.id))return e;return .5},iu=ja+$a,Ig="{float soB=uSkK.y*vSt.x;if(soB>.004){kolor=mix(kolor,oswietl(vec3(.60,.33,.235)*mix(.72,1.,vSw.x),N,V,vSw.x,vSw.y,.52,.035,vec3(.42,.07,.03),.30),min(1.,soB*1.6));alfa=max(alfa*uSkK.x,soB);}else alfa*=uSkK.x;}if(alfa<.004)discard;",Lg="alfa=1.;",Dg=`if(!gl_FrontFacing)discard;float soT0=vNt>.5?1.:soczewka(vPk);if(vSt.x*soT0<${su})discard;`,Ng=`float soT=vNt>.5?1.:soczewka(vPk);if(vSt.x<.99)soT=mix(.40,1.,soT);if(vSt.x*soT>=${su}||vSt.x<.004)discard;`,nu=(s,t)=>(s.fragmentShader=s.fragmentShader.replace("void main(){","void main(){"+t),s),kg="float soW=alfa*(vSt.x>.99?mix(.17,1.,soT):soT);{float soF=1.-abs(dot(normalize(N),normalize(vPk)));float soG=uSzklo*(.05+.95*soF*soF*soF)*min(1.,alfa*3.);alfa=max(soW,max(soG*(1.-soW),0.));}if(alfa<.012)discard;",io=class{constructor(t,e){this.socz=t,this.pelne=new Ie,this.szklo=new Ie,this.skora=new Ie,this.gleb=new Ie;for(let n of[this.pelne,this.szklo,this.skora,this.gleb])n.matrixWorldAutoUpdate=!1;let i=n=>({uniformy:t.u,frag:iu,alfa:n});this.M1=Bs(Gs,{motyw:e,wstawki:i(Lg)}),this.M2=Bs(Gs,{motyw:e,wstawki:i(kg),przezroczyste:!0,tekstura:this.M1.wspolne&&this.M1.wspolne.tSzum&&this.M1.wspolne.tSzum.value}),this.uSk={value:new Yt(1,0)},this.M3=Bs(Gs,{motyw:e,wstawki:{uniformy:{uSkK:this.uSk},frag:"uniform vec2 uSkK;",alfa:Ig},tekstura:this.M1.wspolne&&this.M1.wspolne.tSzum&&this.M1.wspolne.tSzum.value}),this.paczki=[],this.war={skora:1,miesnie:1,kosci:1,narzady:1,zyly:0},this.gl=.75,this.plec="m",this.mSk=1,this.aSk=-1,this.trojkaty=0,this.zenskie=new Set,this.matG=new Ce({glslVersion:Be,uniforms:{...t.u,uAl:{value:null},uZ:{value:new Yt(1,2)}},side:Fe,vertexShader:"precision highp float;in vec3 position;in float aNr;uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uAl;out vec3 vPk;out float vA;out float vT;void main(){vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vec2 q=texelFetch(uAl,ivec2(int(aNr+.5),0),0).rg;vA=q.x;vT=q.y;gl_Position=vA<.6?vec4(2.,2.,2.,1.):projectionMatrix*c;}",fragmentShader:`precision highp float;in vec3 vPk;in float vA;in float vT;out vec4 w;uniform vec2 uZ;${iu}void main(){if(vT<.5&&soczewka(vPk)<.5)discard;float z=clamp((-vPk.z-uZ.x)/(uZ.y-uZ.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e-=e.yzz*vec3(1./255.,1./255.,0.);w=vec4(e,1.);}`})}dodaj(t,e){let i=t.geo=kl(Gs,t);{let y=i.attributes.aSw;if(y){for(let E of t.obiekty)if(E.id==="skora-krocze"&&E.plec==="k")for(let b=E.w[0];b<E.w[0]+E.w[1];b++)y.array[4*b]+=(236-y.array[4*b])*.85,y.array[4*b+1]+=(150-y.array[4*b+1])*.6,y.array[4*b+2]=128}}let n=i.userData.maty,r=new Set(t.obiekty.filter(y=>y.g==="skora").map(y=>y.mat)),a=(y,E,b)=>{let S=new ye;for(let x in y.attributes)S.setAttribute(x,y.attributes[x]);S.setIndex(y.index),S.groups=b,S.boundingSphere=new Je(new W(0,-90,780),1400);let w=new me(S,E);return w.frustumCulled=!1,w.matrixAutoUpdate=!1,w},o=i.groups.map(y=>({...y})),l=this.M1.lista(t),c=this.M2.lista(t);for(let y of l)nu(y,Dg),y.side===Pe&&(y.fragmentShader=y.fragmentShader.replace("if(!gl_FrontFacing)discard;",""));for(let y of c)nu(y,Ng),y.transparent=!0,y.depthWrite=!1,y.side=Pe;let h={d:t,nazwa:e,wiek:0,s1:this.M1.stan(t),s2:this.M2.stan(t),alfa:new Float32Array(t.obiekty.length).fill(-1),cel:new Float32Array(t.obiekty.length),kula:t.obiekty.map(y=>y.b),mi:t.obiekty.map(y=>n.indexOf(y.mat)),sk:t.obiekty.map(y=>y.g==="skora")};h.siat=a(i,l,[]),this.pelne.add(h.siat);let d=o.filter(y=>r.has(n[y.materialIndex]));if(d.length){let y=this.M3.lista(t);for(let E of d){let b=y[E.materialIndex];b.polygonOffset=!0}this.matSk=d.map(E=>y[E.materialIndex]),this.M3.stan(t),h.s3=this.M3.stan(t),h.sko=a(i,y,d),this.skora.add(h.sko),h.sko0=a(i,y,d),h.sko0.renderOrder=-1,h.sko0.onBeforeRender=(E,b,S,w,x)=>{x.colorWrite=!1,x.depthWrite=!0},h.sko.onBeforeRender=(E,b,S,w,x)=>{x.colorWrite=!0,x.depthWrite=!1,x.depthFunc=Ui},this.skora.add(h.sko0),this.sko0=h.sko0;for(let E of d){let b=y[E.materialIndex];b.transparent=!0,b.depthWrite=!1}}let u=(y,E,b,S,w)=>{w.colorWrite=!1,w.depthWrite=!0},m=(y,E,b,S,w)=>{w.colorWrite=!0,w.depthWrite=!1,w.depthFunc=Ui};h.sz=[0,1,2,3,4].map(y=>{let E=a(i,c,[]);return E.renderOrder=y+1,E.onBeforeRender=y===0||y===2?u:m,this.szklo.add(E),E});let f=t.obiekty.map(y=>y.g==="mozg"||y.g==="oko"||Cg.test(y.id)),_=h.al=new si(new Uint8Array(2*t.obiekty.length),t.obiekty.length,1,ai);_.unpackAlignment=1,h.nt=f,f.forEach((y,E)=>{_.image.data[2*E+1]=y?255:0,h.s1.ustaw(E,{nt:y}),h.s2.ustaw(E,{nt:y})}),h.s1.odswiez(),h.s2.odswiez(),_.needsUpdate=!0;let p=new ye;p.setAttribute("position",i.attributes.position),p.setAttribute("aNr",new le(t.nr,1)),p.setIndex(i.index),p.groups=[];let g=new me(p,[this.matG]);g.frustumCulled=!1,g.matrixAutoUpdate=!1,g.onBeforeRender=()=>{this.matG.uniforms.uAl.value=_,this.matG.uniformsNeedUpdate=!0},this.gleb.add(g),h.sg=g,this.trojkaty+=t.idx.length/3;for(let y of t.obiekty)y.plec==="k"&&this.zenskie.add(y.id);return this.paczki.push(h),this.kc&&(this.kc=!1,this.kosciCale(!0)),t.poz=t.nor=t.ao=null,this.przelicz(),h}uklad(t,e){this.ukl=t,this.bezPnia=!!e;for(let i of this.paczki)for(let n of i.d.obiekty)n.kr=void 0;this.przelicz()}waga(t){let e=this.waga0(t);if(!this.sc||!e)return e;let i=this.zasada(t);return i==="w"?Math.max(e,.5):i==null?e:e*i}zasada(t){if(t.mnN===this.scNr)return t.mn;t.mnN=this.scNr;let{reg:e,str:i}=this.sc,n=null;for(let[r,a]of e)if(!(r==="T"||r==="S"||r==="P"||r==="U")){if(r==="!oko"){if(t.g==="oko"&&t.str!=="S"&&i!=="S"&&t.str!==i){n=a;break}continue}if(r==="M")t.g==="mozg"&&(n=a);else if(r==="!mozg"){if(t.g==="mozg"&&t.str!=="S"&&i!=="S"&&t.str!==i){n=a;break}}else if((r.mozg?t.g==="mozg":t.g!=="mozg"||t.id[0]==="n")&&r.test(t.id)){n=a;break}}return t.mn=n}waga0(t){if(this.bezPnia&&t.id==="pien-plucny")return 0;let e=this.gl,i=this.war,n=1-eo(.27,.48,e),r=1-eo(.52,.73,e),a=1-eo(.77,.98,e),o=this.plec==="k";if(t.plec&&t.plec!==this.plec||o&&t.plec!=="k"&&t.g!=="zenskie"&&(this.zenskie.has(t.id)||Sg.test(t.id)))return 0;switch(t.g){case"skora":return i.skora;case"miesien":case"sciegno":return(t.gleb>1?r:n)*i.miesnie;case"chrzastka":if(t.gleb<2)return n*i.miesnie;case"kosc":return a*i.kosci;case"oko":return Math.min(1,i.narzady)*a*(this.oczy||i.narzady>1?1:1-eo(.04,.22,e));case"zyla":return a*(i.zyly||0);case"zenskie":if(this.plec!=="k")return 0;default:{let l=t.kr;if(l==null){let h=this.ukl==="o"&&Pg.find(([d])=>d.test(t.id));l=t.kr=h?h[1]:zg(t)}let c=i.narzady;return l<.5&&this.wazny&&this.wazny.test(t.id)&&(l=.5),a*(c<=1?c*l:l+(Math.min(2,c)-1)*(1-l))}}}scena(t,e,i){let n=t&&(Tg.find(([c])=>c.test(t))||eu[i]&&[null,eu[i]]),r=n?t+e:null;if(r===(this.scK||null))return;this.scK=r,this.scNr=(this.scNr||0)+1,this.sc=n?{reg:n[1],str:e}:null,this.mozg=!!(n&&n[1].some(c=>c[0]==="M"));let a=n&&n[1].find(c=>c[0]==="T");this.tlumK=a?a[1]:1,this.bezSocz=!!(n&&n[1].some(c=>c[0]==="S"));let o=n&&n[1].find(c=>c[0]==="P");this.tloN=o?o[1]:null;let l=n&&n[1].find(c=>c[0]==="U");this.bezOk=l?l[1]:null,this.przelicz()}kosciCale(t){if(t!==!!this.kc){this.kc=t;for(let e of this.paczki)e.d.obiekty.forEach((i,n)=>{Eg(i)&&(e.al.image.data[2*n+1]=t?255:0,e.s1.ustaw(n,{nt:t}),e.s2.ustaw(n,{nt:t}))}),e.s1.odswiez(),e.s2.odswiez(),e.al.needsUpdate=!0}}narzadDla(t){let e=t&&Rg.find(([n])=>n.test(t)),i=e?e[1]:null;i!==(this.wazny||null)&&(this.wazny=i,this.przelicz())}przelicz(){for(let t of this.paczki)t.d.obiekty.forEach((e,i)=>{t.cel[i]=this.waga(e)});this.zmiana=!0}krok(t,e){if(!this.zmiana)return!1;let i=e?1:1-Math.exp(-t/95),n=!1;for(let r of this.paczki){let a=!1;if(r.gotowe)r.wiek+=t;else if(!e){n=!0;continue}for(let o=0;o<r.cel.length;o++){let l=r.alfa[o],c=r.cel[o];l!==c&&(l<0&&(l=0),l+=(c-l)*(r.wiek<900?Math.min(i,t/420):i),Math.abs(c-l)<.004?l=c:n=!0,r.alfa[o]=l,a=!0,r.s1.ustaw(o,{alfa:l}),r.s2.ustaw(o,{alfa:l}),r.s3&&r.s3.ustaw(o,{alfa:l}),r.al.image.data[2*o]=Math.round(l*255))}a&&(r.s1.odswiez(),r.s2.odswiez(),r.s3&&r.s3.odswiez(),r.al.needsUpdate=!0)}return this.zmiana=n,!0}odsiej(t,e){let i=this.socz.lista,n=[],r=[],a=i.length>40?Math.ceil(i.length/40):1;if(this.socz.sila>.002)for(let h=0;h<i.length;h+=a){let d=i[h];d.sila<.002||(t.rzut(d.x,d.y,d.z,r),n.push([r[0],r[1],d.R+(a>1?d.R*.5:0),r[2]+4]))}let o=new Je,l=this.socz.sila>.002||this.waga({g:"kosc"})<.996,c=0;for(let h of this.paczki){if(!h.gotowe){h.siat.visible=h.sg.visible=!1;for(let f of h.sz)f.visible=!1;h.sko&&(h.sko.visible=!1);continue}h.sko&&(h.sko.visible=!0);let d=[[],[],[]],u=[],m=0;for(let f=0;f<h.alfa.length;f++){let _=h.alfa[f];if(_<.004||h.sk[f])continue;let p=h.kula[f],g=h.d.obiekty[f];o.center.set(p[0],p[1],p[2]),o.radius=p[3];let y=e.intersectsSphere(o);if(_>=.996&&y&&(l||this.mozg||g.g!=="mozg")){let x=u[u.length-1],M=x?g.t[0]-x.start-x.count:0;x&&M>=0&&M<=m&&x.materialIndex===h.mi[f]?x.count=g.t[0]+g.t[1]-x.start:u.push({start:g.t[0],count:g.t[1],materialIndex:h.mi[f]})}if(!y)continue;let E=_<.996;if(!E&&n.length){t.rzut(p[0],p[1],p[2],r);let x=p[3]*t.f/Math.max(1,r[2]),M=r[2]-p[3];for(let C of n)if(M<C[3]&&Math.hypot(r[0]-C[0],r[1]-C[1])<x+C[2]){E=!0;break}}if(!E)continue;let b=g,S=d[_<.06?2:_<.25?1:0],w=S[S.length-1];w&&w.start+w.count===b.t[0]&&w.materialIndex===h.mi[f]?w.count+=b.t[1]:S.push({start:b.t[0],count:b.t[1],materialIndex:h.mi[f]})}h.siat.geometry.groups=u,h.siat.visible=u.length>0,h.sg.geometry.groups=u.map(f=>({start:f.start,count:f.count,materialIndex:0})),h.sg.visible=u.length>0,h.sz.forEach((f,_)=>{let p=d[_>>1];f.geometry.groups=p,f.visible=p.length>0,c+=p.length})}if(this.jestSzklo=c>0,this.sko0){this.sko0.visible=this.uSk.value.y>.004;let h=t.near,d=t.far,u=-6*h*d/((d-h)*t.D*t.D)*16777216;for(let m of this.matSk)m.polygonOffsetUnits=this.sko0.visible?u:0,m.polygonOffsetFactor=0}}motyw(...t){this.M1.motyw(...t),this.M2.motyw(...t),this.M3.motyw(...t)}zwolnij(){for(let t of[this.pelne,this.szklo,this.skora,this.gleb])t.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material)for(let i of[].concat(e.material))i.dispose()});for(let t of this.paczki)t.al.dispose(),t.d.geo.dispose();this.matG.dispose()}};var no=class{constructor(){this.rt=new ze(4,4,{minFilter:re,magFilter:re,depthBuffer:!0,generateMipmaps:!1}),this.w=this.h=0,this.nr=0}rozmiar(t,e){let i=Math.min(1,300/Math.max(t,e));this.w=Math.max(8,Math.round(t*i)),this.h=Math.max(8,Math.round(e*i)),this.rt.setSize(this.w,this.h),this.buf=new Uint8Array(this.w*this.h*4),this.jest=!1}async licz(t,e,i,n){let r=++this.nr,a=[Math.max(i.near,i.D-1300),i.D+1300],o=n.u.uSoczE.value.clone();e.matG.uniforms.uZ.value.set(a[0],a[1]),n.u.uSoczE.value.set(this.w,this.h);let l=t.getClearColor(new Qt),c=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(),t.render(e.gleb,i.kam),t.setRenderTarget(null),t.setClearColor(l,c),n.u.uSoczE.value.copy(o);let h=new Uint8Array(this.buf.length);try{await t.readRenderTargetPixelsAsync(this.rt,0,0,this.w,this.h,h)}catch{return!1}return r!==this.nr?!1:(this.buf=h,this.z=a,this.W=i.W,this.H=i.H,this.jest=!0,!0)}w_(t,e){if(!this.jest)return 1/0;let i=Math.floor(t/this.W*this.w),n=this.h-1-Math.floor(e/this.H*this.h);if(i<0||n<0||i>=this.w||n>=this.h)return 1/0;let r=(n*this.w+i)*4,a=this.buf;return a[r+3]?this.z[0]+(a[r]/255+a[r+1]/65025+a[r+2]/16581375)*(this.z[1]-this.z[0]):1/0}zwolnij(){this.rt.dispose()}};var Ug="vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}",so=class{constructor(){this.scena=new Ie,this.scena.matrixWorldAutoUpdate=!1;let t=this.u={uA:{value:new W},uB:{value:new W},uS:{value:new ce(.5,.5,1,1)},uP:{value:new W},uPm:{value:.2},uC:{value:.5},uZ:{value:1},uPc:{value:0}},e=new ye;e.setAttribute("position",new le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m1=new Ce({glslVersion:Be,uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;in vec2 v;out vec4 w;uniform vec3 uA,uB;uniform vec4 uS;uniform float uPc;${Ug}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=(v-uS.xy)*uS.zw;float r=length(d*vec2(1.,.82));float k=exp(-r*r*2.1);vec3 c=mix(uB,uA,k);c*=1.-uPc;w=vec4(sr(c)+(h(gl_FragCoord.xy)-.5)/200.,1.);}`});let i=new me(e,this.m1);i.frustumCulled=!1,i.renderOrder=0;let n=new gn(1700,1700);this.m2=new Ce({glslVersion:Be,uniforms:t,transparent:!0,depthWrite:!1,depthTest:!1,side:Fe,vertexShader:"precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(position.x,position.y-70.,-80.,1.);}",fragmentShader:"precision highp float;in vec2 v;out vec4 w;uniform vec3 uP;uniform float uPm,uC,uZ,uPc;void main(){float r=length(v);vec2 q=vec2((abs(v.x)-92.)/72.,(v.y+36.)/150.);float ci=uC*(.72*exp(-dot(q,q)*1.35)+.42*exp(-r*r/68000.));float a=atan(v.y,v.x)*57.29578;float px=fwidth(r)+.001;float ob=smoothstep(1.6*px+.8,0.,abs(r-372.))+.5*smoothstep(1.3*px+.5,0.,abs(r-404.));float k=abs(fract(a/10.+.5)-.5)*10.*r/57.3,k9=abs(fract(a/90.+.5)-.5)*90.*r/57.3;float kr=smoothstep(px*1.2+.7,0.,k)*step(380.,r)*step(r,397.)*.75+smoothstep(px*1.4+1.5,0.,k9)*step(380.,r)*step(r,424.);float po=.10*exp(-r*r/210000.);float al=uPm*(ob+kr)+po*uPm*2.;al*=uZ;ci*=uZ;float A=al+ci*(1.-al);w=vec4(uP*al/max(A,1e-4),A*(1.-uPc));}"});let r=this.pod=new me(n,this.m2);r.frustumCulled=!1,r.renderOrder=1;for(let a of[i,r])a.matrixAutoUpdate=!1,this.scena.add(a)}motyw(t,e=t,i=0){let n=(a,o=l=>l)=>{let l=ns(t[a]),c=ns(e[a]);return l.map((h,d)=>o(h+(c[d]-h)*i))},r=a=>t[a]+(e[a]-t[a])*i;this.u.uA.value.set(...n("tloA")),this.u.uB.value.set(...n("tloB")),this.u.uP.value.set(...n("podloga",a=>Math.pow(a,1/2.2))),this.u.uPm.value=r("podlogaMoc")*3.2,this.u.uC.value=r("cien")}ustaw(t){let e=t.m,i=Math.min(1,Math.max(0,(3-e)/1.4));this.u.uZ.value=i*i*(3-2*i),this.pod.visible=i>.01&&t.elw>-8;let n=Math.max(t.W,t.H)/Math.min(t.W,t.H);this.u.uS.value.set(t.cx/t.W,1-t.cy/t.H+.04,t.W>t.H?1.25*n*.72:1.25,t.W>t.H?1.25*.9:1*n*.72)}zwolnij(){this.m1.dispose(),this.m2.dispose(),this.scena.traverse(t=>t.geometry&&t.geometry.dispose())}};var Fg=/^gg?\. (prawa|lewa|głęboka|powierzchowna|przednia|tylna|środkowa|górna|dolna|wstępująca|zstępująca|uszna)$/,Xi=(s,t,e)=>Math.min(e,Math.max(t,s)),ro=class{constructor(t,e){this.S=e,this.el=document.createElement("div"),this.el.className="a3d-nap",this.pl=document.createElement("canvas"),this.pl.className="a3d-linie",this.c=this.pl.getContext("2d"),t.append(this.pl,this.el),this.m=new Map,this.tryb=!0,this.zak=null,this.t=1e9,this.o=[0,0,0],this.q=[0,0,0,0],this.lista=[],this.pusto=!0}rozmiar(t,e,i){this.mas=null,this.W=t,this.H=e,this.d=Math.min(i,2.5),this.pl.width=Math.round(t*this.d),this.pl.height=Math.round(e*this.d),this.t=1e9}wyczysc(){for(let t of this.m.values())t.e.remove();this.m.clear(),this.lista.length=0,this.zestaw=null,this.gen=null,this.kx={},this.t=1e9}odswiez(){for(let t of this.m.values())t.tekst=null;this.t=1e9}tresc(t,e=t.st){let i=this.S,n=!!(this.zak&&this.zak(t.id,t.str)),r=this.tryb==="numerki",a=n?"?":r?String(i.numer(t.id,t.str)):Hl(i.nazwa(t.id,t.str)),o="a3d-n"+(n?" zak":r?" num":"")+(t.akt?" akt":"")+(t.rodz?" rodz":"")+(t.p>2&&!t.akt?" m2":"")+(e<0?" pr":"")+(t.tlo&&!r&&!n?" tlo":"");if(a!==t.tekst&&(t.e.textContent=a,t.tekst=a,t.w=0),o!==t.kl){let l=t.wid_;t.e.className=o+(l?" w":""),(!t.kl||ru(o)!==ru(t.kl))&&(t.w=0),t.kl=o}}mierz(t){if(!t.length)return;for(let i of t)i.e.style.width="";let e=t.map(i=>{let n=document.createRange();return n.selectNodeContents(i.e),[n.getBoundingClientRect().width,i.e.offsetWidth,i.e.offsetHeight,i.e.classList.contains("num")||i.e.classList.contains("zak")?0:parseFloat(getComputedStyle(i.e).paddingLeft)||0]});t.forEach((i,n)=>{let[r,a,o,l]=e[n];i.h=o,i.w=l?Math.min(a,Math.ceil(r+2*l+1)):a,i.w<a&&(i.e.style.width=i.w+"px")})}kandydaci(){let{S:t,o:e,q:i}=this,{A:n,K:r,wz:a}=t,o=this.W,l=this.H,c=r.marC,h=c.lewy+6,d=o-c.prawy-6,u=c.gora+8,m=l-c.dol-8,[f,_]=r.srodekEkranu(),p=this.R=new Map,g=Math.hypot(d-h,m-u)/2,y=t.okol?0:Xi((1.75-r.m)/.5,0,1),E=13+36*Xi((r.m-1.9)/2.2,0,1);for(let S of n.E){let w=S.nr;if(a[w]<.72||t.ukryte(w))continue;let x=t.priorytet(w);if(x<0)continue;let M=S.id+"|"+S.str,C=p.get(M);C||p.set(M,C={kl:M,id:S.id,str:S.str,p:S.p,dl:0,prio:x,pkt:[],st:0}),x>C.prio&&(C.prio=x);let T=Xi(Math.round(S.dl*r.skala/34),2,9),z=null;for(let F=0;F<=T;F++){let D=.12+.78*F/T,G=D*S.dl;oi(S,G,i),r.rzut(i[0],i[1],i[2],e);let V=e[0]>h&&e[0]<d&&e[1]>u&&e[1]<m&&e[2]>r.near;z&&(V||z.w)&&(C.dl+=Math.hypot(e[0]-z.x,e[1]-z.y)),z={x:e[0],y:e[1],w:V},V&&C.pkt.push({n:w,s:G,f:D,x:e[0],y:e[1],h:t.zaslon(e,i[3])||this.przykryte(e[0],e[1])})}}let b=[];for(let S of p.values()){if(!S.pkt.length)continue;let w=this.m.get(S.kl),x=null,M=0;for(let C of S.pkt){C.h||M++;let T=(C.h?26:0)+Math.abs(C.f-.52)*26-Xi(Math.abs(C.x-f)*.02,0,12);w&&w.a>.02&&w.n===C.n&&(T+=Math.min(30,Math.abs(w.s-C.s)*r.skala*.1)-16);let z=Math.min(C.x-h,d-C.x,C.y-u,m-C.y);z<40&&(T+=(40-z)*.5),(!x||T<x.c)&&(x={c:T,p:C})}S.k=x.p,S.wid=M/S.pkt.length,!(S.dl<15&&S.prio<400)&&(S.wart=S.prio-(S.prio<400&&Fg.test((t.A.D[S.id]||{}).n||"")?26:0)+(y&&t.wyb==null?y*(t.A.glowne.get(S.id)||((t.A.D[S.id]||{}).w||0)*9-24):0)+(t.okol&&!t.wyb&&!y?(t.A.D[S.id]||{}).r===t.okol?15:-14-34*Xi((Math.hypot(S.k.x-f,S.k.y-_)/g-.25)*2.5,0,1):0)+Math.min(34,S.dl*.085)+E*(1-Math.min(1,Math.hypot(S.k.x-f,S.k.y-_)/g))-(1-S.wid)*24*(1-.8*y)+(w&&w.cel?15:0),S.prio<400&&S.wid<.12&&(S.wart-=30*(1-.8*y)),b.push(S))}return b.filter(S=>S.wart>0).sort((S,w)=>w.wart-S.wart)}maska(){let t=performance.now();if(this.mas&&t-this.tm<500)return;this.tm=t;let e=this.S.el.getBoundingClientRect(),i=this.W<720?17:30,n=Math.ceil(this.W/i),r=Math.ceil(this.H/i),a=new Uint8Array(n*r),o=0;for(let c=0;c<r;c++)for(let h=0;h<n;h++){let d=document.elementFromPoint(e.left+Math.min(this.W-1,(h+.5)*i),e.top+Math.min(this.H-1,(c+.5)*i));d&&!this.S.el.contains(d)&&!d.contains(this.S.el)&&(a[c*n+h]=1,o++)}for(let c of this.S.o.omijaj?this.S.o.omijaj():[]){let h=c&&c.getBoundingClientRect();if(!(!h||!h.width||getComputedStyle(c).opacity<.3))for(let d=Math.max(0,Math.floor((h.top-e.top-4)/i));d<r&&d*i<h.bottom-e.top+4;d++)for(let u=Math.max(0,Math.floor((h.left-e.left-4)/i));u<n&&u*i<h.right-e.left+4;u++)a[d*n+u]||(a[d*n+u]=1,o++)}let l=o;for(let c=0;c<a.length;c++)a[c]&&(l=l*31+c>>>0);this.masSk=l,this.mas={k:i,nx:n,ny:r,M:a,ile:o}}kropka(t,e,i){let n=null;for(let r of this.lista){let a=Math.hypot(r.x-t,r.y-e);a<i&&(!n||a<n.d)&&(n={d:a,id:r.id,str:r.str})}return n}przykryte(t,e){let i=this.mas;return!!(i&&i.ile)&&i.M[Math.floor(e/i.k)*i.nx+Math.floor(t/i.k)]===1}uloz(){for(let t of this.kroki());}kroki(){return this.krokiKolumn()}nowy(t){let e=this.m.get(t.kl);if(!e){let i=document.createElement("div");i.className="a3d-n",i.dataset.id=t.id,i.dataset.str=t.str,this.el.append(i),e={kl:null,klucz:t.kl,id:t.id,str:t.str,e:i,a:0,cel:0,ox:0,oy:0,cx:0,cy:0,st:0,w:0,h:0,tekst:null},this.m.set(t.kl,e)}return t.l=e,e.p=t.p,e.akt=t.prio>=1e3,e.rodz=t.prio>=380&&t.prio<400,e}pas(t,e,i,n){let r=this.mas;if(!r||!r.ile)return[i,n];let a=Math.max(0,Math.floor(t/r.k)),o=Math.min(r.nx-1,Math.floor(e/r.k)),l=null,c=i,h=d=>{(!l||d-c>l[1]-l[0])&&(l=[c,d])};for(let d=Math.floor(i/r.k);d<r.ny&&d*r.k<n;d++){let u=!1;for(let m=a;m<=o&&!u;m++)u=r.M[d*r.nx+m]===1;u&&(d*r.k>c&&h(d*r.k),c=(d+1)*r.k)}return n>c&&h(n),l||[i,n]}prawyBrzeg(t,e,i){let n=this.mas;if(!n||!n.ile||this.W<640||this.W>1e3)return t;let r=t;for(let a=Math.floor(e/n.k);a<n.ny&&a*n.k<i;a++)for(let o=Math.max(0,Math.floor((t-96)/n.k));o<n.nx&&o*n.k<t;o++)n.M[a*n.nx+o]&&o*n.k<r&&(r=o*n.k);return r<t?r-6:t}*krokiKolumn(){let{S:t}=this,e=t.K,i=e.marC,n=this.W,r=n<720,a=i.lewy+(r?5:12),o=i.gora+(r?6:12),l=this.H-i.dol-(r?6:12),c=this.prawyBrzeg(n-i.prawy-(r?5:12),o,l),[h]=e.srodekEkranu(),d=this.tryb==="numerki",u=d?r?25:27:r?27:31,f=!(t.rozkl&&t.rozkl.cel)&&!t.wejscie&&(this.tryb||t.wyb)?this.kandydaci():[],_=new Set;yield;let p=d?Xi(Math.floor((l-o)/(u*1.12)),4,r?14:22):Xi(Math.floor((l-o)/(u*(r?1.55:1.4))),3,r?8:t.wyb?14:12),g={1:[],[-1]:[]},y=this.R,E=new Set,b=[],S={},w=e.m>1.9&&!t.wyb,[,x]=e.srodekEkranu(),M=0;for(let P of[1,-1]){let O=this.kx&&this.kx[P];S[P]=O==null?[o,l]:this.pas(P>0?O:O-96,P>0?O+96:O,o,l)}let C=P=>Math.max(3,Math.min(p,Math.floor((S[P][1]-S[P][0])/(u*(d?1.12:r?1.45:1.55)))));for(let P of f){if(!this.tryb&&P.prio<1e3)break;let O=P.prio>=400;if(E.has(P.id)||t.okol&&!O&&(t.A.D[P.id]||{}).r!==t.okol&&++M>2||!O&&g[1].length>=C(1)&&g[-1].length>=C(-1))continue;let k=null,X=P.prio<1e3&&P.str!=="S"?y.get(P.id+"|"+(P.str==="L"?"P":"L")):null,K=B=>{let st=this.m.get(B.kl);return st&&st.cel?st:null},rt=K(P)||X&&K(X);for(let B of X&&X.pkt.length&&X.wart>0?[P,X]:[P])for(let st of[1,-1]){let at=g[st];if(at.length>=C(st)+(O?3:0))continue;let lt=K(B),I=(rt&&!lt?16:0)+(lt&&lt.st===st?-17:lt?8:0)+Math.max(0,at.length-g[-st].length)*5.5+(P.wart-B.wart)*.3;for(let Z of B.pkt){let mt=(h-Z.x)*st,ft=I+(Z.h?34:0)+Math.abs(Z.f-.5)*20+(e.m>1.45&&!t.wyb?Math.abs(Z.x-h)/(c-a)*40:0)+(mt>0?6+mt*.2:0);lt&&lt.st===st&&lt.n===Z.n&&(ft+=Math.min(26,Math.abs(lt.s-Z.s)*e.skala*.09)-9);for(let Tt of at){let Et=Math.abs(Tt.p.y-Z.y);Et<u&&(ft+=11*(1-Et/u)+(Math.hypot(Tt.p.x-Z.x,Et)<13?9:0))}let Pt=Math.min(Z.y-o,l-Z.y,Z.x-a,c-Z.x);Pt<34&&(ft+=(34-Pt)*.6),w&&(ft+=Math.max(0,Math.hypot((Z.x-h)/(c-a)*2,(Z.y-x)/(l-o)*2)-.5)*420);{let[Tt,Et]=S[st];ft+=Math.max(0,Tt+10-Z.y,Z.y-Et+10)*.22}(!k||ft<k.c)&&(k={c:ft,q:B,p:Z,st})}}if(!k||!O&&k.c>54+P.wart*.5)continue;E.add(P.id);let dt={w:k.q,p:k.p,st:k.st,prio:P.prio,wart:P.wart};k.q.prio=Math.max(k.q.prio,P.prio),g[k.st].push(dt),b.push(dt)}yield;for(let P of b)P.l=this.nowy(P.w),P.l.stN=P.st,this.tresc(P.l,P.st);this.mierz(b.map(P=>P.l).filter(P=>!P.w)),yield;let T=1e9,z=-1e9;for(let P of b)for(let O of P.w.pkt)O.x<T&&(T=O.x),O.x>z&&(z=O.x);if(e.m<1.9){let P=e.az*Math.PI/180,O=e.rzut(0,-92,e.cel[2],this.o),k=(Math.abs(Math.cos(P))*318+Math.abs(Math.sin(P))*130)*e.skala;T=Math.min(T,O[0]-k),z=Math.max(z,O[0]+k)}let F=r?8:e.m<1.9?20:38,D=this.kx||(this.kx={}),G=b.length>0;for(let P of[1,-1]){let O=g[P];if(!O.length)continue;let k=Math.max(...O.map(rt=>rt.l.w)),X=P>0?Math.min(c-k,Math.max(z+F,h+30)):Math.max(a+k,Math.min(T-F,h-30)),K=D[P];K!=null&&Math.abs(K-X)<20&&(P>0?K+k<=c:K-k>=a)&&(X=K),D[P]=X}let V=P=>{let O=g[P];if(!O.length)return;let k=D[P],X=Math.max(...O.map(B=>B.l.w)),[K,rt]=this.pas(P>0?k:k-X+22,P>0?k+X-22:k,o,l),dt=O.reduce((B,st)=>B+st.l.h+5,-5);for(;dt>rt-K&&O.length>1;){let B=-1;if(O.forEach((st,at)=>{st.prio<1e3&&(B<0||st.wart<O[B].wart)&&(B=at)}),B<0)break;dt-=O[B].l.h+5,O[B].won=!0,O.splice(B,1)}if(O.length){au(O,K,rt);for(let B=0;B<40;B++){let st=!1;for(let at=0;at<O.length-1&&!st;at++)for(let lt=at+1;lt<O.length&&!st;lt++){let I=O[at],Z=O[lt];ou(I.p.x,I.p.y,k-P*12,I.y,Z.p.x,Z.p.y,k-P*12,Z.y)&&(O[at]=Z,O[lt]=I,st=!0)}if(!st)break;au(O,K,rt)}}};for(let P of[1,-1])g[P].sort((O,k)=>O.p.y-k.p.y);G&&(V(1),V(-1));for(let P=0;P<6;P++){let O=null;for(let K of g[1])for(let rt of g[-1])!O&&ou(K.p.x,K.p.y,D[1]-12,K.y,rt.p.x,rt.p.y,D[-1]+12,rt.y)&&(O=[K,rt]);if(!O)break;let[k,X]=O;g[1][g[1].indexOf(k)]=X,g[-1][g[-1].indexOf(X)]=k,k.st=-1,X.st=1;for(let K of O)K.l.stN=K.st,this.tresc(K.l,K.st);for(let K of[1,-1]){g[K].sort((dt,B)=>dt.p.y-B.p.y);let rt=Math.max(...g[K].map(dt=>dt.l.w));D[K]=K>0?Math.min(c-rt,D[K]):Math.max(a+rt,D[K]),V(K)}}yield;for(let P of[1,-1])for(let O of g[P]){let k=O.l,X=O.p,K=D[P],rt=O.y;_.add(k);let dt=t.G;if(dt.jest&&!e.wRuchu()&&(k.tlo=[.12,.5,.88].some(B=>dt.w_(P>0?K+k.w*B:K-k.w*B,rt)<1e8)),(k.st!==P||k.n!==X.n)&&k.a>.05&&!e.bezRuchu){k.cel=0,k.zmien={st:P,nx:K,ny:rt,n:X.n,s:X.s};continue}k.a<.05&&(k.ox=K,k.oy=rt,k.s=X.s),k.zmien=null,k.st=P,k.cx=K,k.cy=rt,k.n=X.n,k.sc=X.s,k.cel=1,this.tresc(k)}for(let P of this.m.values())_.has(P)||(P.cel=0,P.zmien=null);let $=[..._].map(P=>P.klucz).sort().join();$!==this.zestaw&&(this.zestaw=$,t.zmianaListy())}klatka(t,e){let{S:i,o:n,q:r,c:a,d:o}=this,l=i.K,c=i.A.E,h=i.mot,d=!1;if(this.t+=t,this.t>(e?this.co||130:20)&&(e||this.trzeba)&&(!this.gen||!e)&&(this.t=0,this.trzeba=e,e||this.maska(),this.gen=this.kroki(),this.cz=0),this.gen){let f=performance.now(),_;do _=this.gen.next();while(!_.done&&(!e||performance.now()-f<2.5));this.cz+=performance.now()-f,_.done?(this.gen=null,this.co=Xi(14*this.cz,130,480)):d=!0}a.setTransform(o,0,0,o,0,0),this.pusto||a.clearRect(0,0,this.W,this.H),this.pusto=!0;let u=l.bezRuchu?1:1-Math.exp(-t/85),m=l.bezRuchu?1:1-Math.exp(-t/80);this.lista.length=0,a.lineCap="round";for(let f of this.m.values()){let _=f.cel-f.a;if(Math.abs(_)>.01?(f.a+=_*m,d=!0):f.a=f.cel,f.a<.012&&!f.cel)if(f.a=0,f.zmien){let w=f.zmien;f.zmien=null,Object.assign(f,{st:w.st,ox:w.nx,oy:w.ny,cx:w.nx,cy:w.ny,n:w.n,s:w.s,sc:w.s,cel:1}),this.tresc(f),f.w||this.mierz([f]),d=!0}else{f.wid_&&(f.e.classList.remove("w"),f.e.style.opacity=0,f.wid_=!1);continue}if(f.n==null)continue;let p=c[f.n];f.sc!=null&&Math.abs(f.sc-f.s)>.05&&(f.s+=(f.sc-f.s)*u,d=!0),Math.abs(f.cx-f.ox)+Math.abs(f.cy-f.oy)>.3?(f.ox+=(f.cx-f.ox)*u,f.oy+=(f.cy-f.oy)*u,d=!0):(f.ox=f.cx,f.oy=f.cy),oi(p,f.s,r),l.rzut(r[0],r[1],r[2],n);let g=f.st>0?f.ox:f.ox-f.w,y=f.oy-f.h/2;!e&&!d&&(g=Math.round(g),y=Math.round(y)),f.wid_||(f.e.classList.add("w"),f.wid_=!0),f.e.style.opacity=f.a.toFixed(3),f.e.style.transform=`translate3d(${g.toFixed(1)}px,${y.toFixed(1)}px,0)`;let E=f.st>0?g+(f.akt||f.tlo?0:3):g+f.w-(f.akt||f.tlo?0:3),b=y+f.h/2,S=E-f.st*Math.min(14,Math.abs(E-n[0])*.3);this.pusto=!1,a.globalAlpha=f.a,a.beginPath(),a.moveTo(n[0],n[1]),a.lineTo(S,b),a.lineTo(E,b),a.strokeStyle=h.wlosT,a.lineWidth=3,a.stroke(),a.strokeStyle=f.akt?h.zloto:h.wlos,a.lineWidth=f.akt?1.5:1,a.stroke(),a.beginPath(),a.arc(n[0],n[1],f.akt?3.4:2.3,0,7),a.fillStyle=f.akt?h.zloto:h.kropka,a.strokeStyle=h.wlosT,a.lineWidth=1.5,a.stroke(),a.fill(),f.cel&&this.lista.push({id:f.id,str:f.str,x:Math.round(n[0]),y:Math.round(n[1]),nr:this.tryb==="numerki"?i.numer(f.id,f.str):void 0})}return a.globalAlpha=1,d||this.trzeba}zwolnij(){this.el.remove(),this.pl.remove()}},ru=s=>s.replace(/ (pr|rodz|tlo)(?= |$)/g,"");function au(s,t,e){let i=s.length,n=[0],r=5;for(let h=1;h<i;h++)n[h]=n[h-1]+(s[h-1].l.h+s[h].l.h)/2+r;let a=[];for(let h=0;h<i;h++){let d={s:s[h].p.y-n[h],n:1};for(;a.length&&a[a.length-1].s/a[a.length-1].n>d.s/d.n;){let u=a.pop();d={s:u.s+d.s,n:u.n+d.n}}a.push(d)}let o=t+s[0].l.h/2,l=e-s[i-1].l.h/2-n[i-1],c=0;for(let h of a)for(let d=0;d<h.n;d++,c++)s[c].y=Xi(h.s/h.n,o,Math.max(o,l))+n[c]}var Hl=s=>String(s).replace(/(^|\s)(tt?|gg?|mm?|nn?|r|a|aa|rr)\. /g,"$1$2.\xA0");function ou(s,t,e,i,n,r,a,o){let l=(c,h,d,u,m,f)=>(d-c)*(f-h)-(u-h)*(m-c);return l(s,t,e,i,n,r)*l(s,t,e,i,a,o)<0&&l(n,r,a,o,s,t)*l(n,r,a,o,e,i)<0}function lu(s,t,e,i,n){let r=i.str==="P"&&(s.poId.get(i.id)||[]).map(_=>s.E[_]).find(_=>_.str==="L"&&_.widok),a=i.widok;if(r&&(!a||a[0]===r.widok[0]&&a[1]===r.widok[1]))return[-r.widok[0],r.widok[1]];if(a)return[a[0],a[1]];let o=e.length,l=[0,0,0];for(let _ of e)for(let p=0;p<3;p++)l[p]+=_[p]/o;let c=null,h=l[2]>1400,d=h?-80:l[2]<800?-55:-90,u=l[0],m=l[1]-d,f=Math.hypot(u,m)||1;for(let _=-180;_<180;_+=15)for(let p of[0,12,-10,28]){let g=_*Math.PI/180,y=p*Math.PI/180,E=[Math.sin(g)*Math.cos(y),-Math.cos(g)*Math.cos(y),Math.sin(y)],b=[Math.cos(g),Math.sin(g),0],S=[-Math.sin(g)*Math.sin(y),Math.cos(g)*Math.sin(y),Math.cos(y)],w=0,x=0,M=0;for(let D of e){let G=D[0]-l[0],V=D[1]-l[1],$=D[2]-l[2];w+=(G*b[0]+V*b[1])**2,x+=(G*S[0]+V*S[1]+$*S[2])**2,M+=(G*E[0]+V*E[1]+$*E[2])**2}let C=Math.sqrt((w+x)/Math.max(1e-6,w+x+M)),T=(E[0]*u+E[1]*m)/f*Math.min(1,f/(h?45:55)),z=_;for(;z-n>180;)z-=360;for(;z-n<-180;)z+=360;let F=C*1.5+T*.85+Math.cos(g)*.42-Math.abs(p)*.006+(_%90===0?.05:0)-Math.abs(z-n)*6e-4;(!c||F>c[0])&&(c=[F,_,p])}return[c[1],c[2]]}var xi=(s,t,e)=>Math.min(e,Math.max(t,s)),cu=(s,t,e)=>(e=xi((e-s)/(t-s),0,1),e*e*(3-2*e)),An=16,Og=1250,Ws=class{constructor(t,e,i){this.S=t,this.opc=i||{},this.t=0,this.cel=1,this.wyb=e,this.naj=-1;let n=t.A.E,r=this.X=n[e.gl],a=t.K;this.uklad(r,n,a);let o=this.czesci,l=o.map(T=>xi(Math.ceil((T.b-T.a)/3),14,90)),c=0,h=0;l.forEach(T=>{c+=(An+1)*T,h+=6*An*(T-1)});let d=T=>new Float32Array(T*c),u={aS:d(3),aS2:d(3),aR:d(4),aR2:d(3),aK:d(3),aK2:d(3),aT:d(3),aT2:d(3),aO1:d(3),aO2:d(3)},m=new Uint32Array(h),f=0,_=0,p=[0,0,0,0],{R:g,U:y,F:E}=a,b=(T,z,F)=>[T*g[0]+z*g[1]+F*g[2],T*y[0]+z*y[1]+F*y[2],T*E[0]+z*E[1]+F*E[2]];o.forEach((T,z)=>{let F=l[z],D=n[T.n],G=new Float32Array(3*F),V=new Float32Array(3*F),$=f,P=hu(T.K,F);for(let at=0;at<F;at++)oi(D,T.a+(T.b-T.a)*at/(F-1),p),G.set([p[0],p[1],p[2]],3*at),V.set([P[at][0],P[at][1],T.z||0],3*at);let O=Qa(G,F),k=Qa(V,F),X=T.b-T.a,K=0,rt=0;for(let at=0;at<F;at++){let lt=3*at,I=b(O.Nn[lt],O.Nn[lt+1],O.Nn[lt+2]);for(let Z=0;Z<3;Z++)K+=I[Z]*k.Nn[lt+Z],rt-=I[Z]*k.Bn[lt+Z]}let dt=Math.atan2(rt,K),B=Math.cos(dt),st=Math.sin(dt);for(let at=0;at<F;at++){let lt=3*at,I=at/(F-1);oi(D,T.a+X*I,p);let Z=T.r*(1-(1-T.kon)*I)*(1+(T.lej||0)*Math.exp(-Math.max(0,I*T.dlPx-(T.rod||0))/(T.r*1.1+1)));for(let mt=0;mt<=An;mt++){let ft=mt/An*2*Math.PI,Pt=Math.cos(ft),Tt=Math.sin(ft),Et=3*f,Ot=4*f;for(let zt=0;zt<3;zt++){let xe=k.Nn[lt+zt],ne=-k.Bn[lt+zt],ve=xe*B+ne*st,he=ne*B-xe*st;u.aS[Et+zt]=G[lt+zt],u.aS2[Et+zt]=V[lt+zt],u.aK[Et+zt]=Pt*O.Nn[lt+zt]+Tt*O.Bn[lt+zt],u.aK2[Et+zt]=Pt*ve+Tt*he,u.aT[Et+zt]=O.Tn[lt+zt],u.aT2[Et+zt]=k.Tn[lt+zt],u.aO1[Et+zt]=G[zt],u.aO2[Et+zt]=V[zt]}u.aR[Ot]=p[3],u.aR[Ot+1]=I*T.dlPx,u.aR[Ot+2]=T.dlPx,u.aR[Ot+3]=z,u.aR2[Et]=Z,u.aR2[Et+1]=T.zw,u.aR2[Et+2]=T.kap||0,f++}}for(let at=0;at<F-1;at++)for(let lt=0;lt<An;lt++){let I=$+at*(An+1)+lt,Z=I+An+1;m[_++]=I,m[_++]=I+1,m[_++]=Z,m[_++]=I+1,m[_++]=Z+1,m[_++]=Z}});let S=this.geo=new ye;for(let T in u)S.setAttribute(T,new le(u[T],T==="aR"?4:3));S.setIndex(new le(m,1));let w=1024;this.st=new Float32Array(2*w*4),this.tex=new si(this.st,2,w,Le,Oe),this.tex.magFilter=this.tex.minFilter=re,o.forEach((T,z)=>{this.st[8*z]=1,this.st[8*z+1]=T.tlo?.75:0,this.st[8*z+2]=T.pien?.5:0,this.st[8*z+4]=T.imp0,this.st[8*z+5]=T.tlo?-1:T.dlPx,this.st[8*z+6]=n[T.n].kol}),this.tex.needsUpdate=!0,this.u={uMorf:{value:0},uMr:{value:new W},uMu:{value:new W},uMf:{value:new W},uMc:{value:new W},uMs:{value:1},uDpr:{value:1},uStan:{value:this.tex},uImp:{value:0},uImpM:{value:0}},this.mat=t.rury.material("rury",{MORF:1},this.u);let x=new me(S,this.mat);x.frustumCulled=!1,x.matrixAutoUpdate=!1,this.sc=new Ie,this.sc.matrixWorldAutoUpdate=!1,this.sc.add(x);let M=new ye;M.setAttribute("position",new le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.uZ={uC:{value:new W},uA:{value:0},uS:{value:new ce}},this.mz=new Ce({glslVersion:Be,uniforms:this.uZ,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;in vec2 v;out vec4 w;uniform vec3 uC;uniform float uA;uniform vec4 uS;void main(){vec2 d=(v-uS.xy)*uS.zw;w=vec4(uC,uA*(.80+.17*exp(-dot(d,d)*2.2)));}"});let C=new me(M,this.mz);C.frustumCulled=!1,C.matrixAutoUpdate=!1,this.sz=new Ie,this.sz.matrixWorldAutoUpdate=!1,this.sz.add(C),this.g3=M,this.el=document.createElement("div"),this.el.className="a3d-nap a3d-roz",t.el.append(this.el),this.podpisz()}uklad(t,e,i){let n=this.S,[r,a]=i.wolne(),o=r<620,l=[0,0,0],c=[0,0,0,0],h=(I,Z)=>(oi(I,Z,c),i.rzut(c[0],c[1],c[2],l),[l[0],-l[1]]),d=h(t,0),u=h(t,t.dl),m=this.opc.strony||{},f=this.kier=this.opc.kier?-Math.sign(this.opc.kier):u[1]>d[1]+Math.abs(u[0]-d[0])*.2?1:-1,_=n.wyb.gal.map(I=>e[I]).filter(I=>I.rod===t.nr||n.wyb.nry.includes(I.rod)).sort((I,Z)=>I.ul-Z.ul),p=I=>I.ul>.955||n.A.D[I.id]&&n.A.D[I.id].u==="dalej"&&I.ul>.8,g=_.filter(p),y=_.filter(I=>!p(I)),E=new Set,b=o?32:40,S=0,w=I=>{if(m[I.id])return m[I.id];let Z=e[I.rod],mt=h(Z,Math.max(0,I.ul-.06)*Z.dl),ft=h(Z,Math.min(1,I.ul+.06)*Z.dl),Pt=h(I,0),Tt=h(I,Math.min(I.dl,Math.max(12,I.dl*.35))),Et=ft[0]-mt[0],Ot=ft[1]-mt[1],zt=(Tt[0]-Pt[0])*Ot-(Tt[1]-Pt[1])*Et,xe=Math.hypot(Et,Ot)*Math.hypot(Tt[0]-Pt[0],Tt[1]-Pt[1])||1;return zt/xe*f},x=0,M=y.map(I=>{let Z=w(I),mt=!E.has(I.id+I.str);E.add(I.id+I.str);let ft=Math.abs(Z)<.16?x>0?-1:1:Math.sign(Z);return x+=ft,mt&&S++,{e:I,s:ft,pod:mt}}),C=xi(210+b*Math.max(3,S)*.9,280,a*(g.length?.68:.78)),T=M.map(I=>I.e.ul*C),z=(I,Z)=>I.s===Z.s?Z.pod&&I.pod?b:Z.pod?b*.72:13:9;if((()=>{for(let I=0;I<M.length;I++)for(let Z=0;Z<I;Z++)T[I]=Math.max(T[I],T[Z]+z(M[Z],M[I])*(I-Z===1||M[Z].s===M[I].s?1:0))})(),M.length&&T[M.length-1]>C*.95){let I=T[M.length-1];if(I<=a*.7)C=I/.93;else{C=Math.max(C,a*.7),T[M.length-1]=C*.95;for(let mt=M.length-2;mt>=0;mt--){let ft=T[mt];for(let Pt=mt+1;Pt<M.length;Pt++)(M[Pt].s===M[mt].s||Pt===mt+1)&&(ft=Math.min(ft,T[Pt]-z(M[mt],M[Pt])));T[mt]=ft}let Z=Math.min(...T);if(Z<14)for(let mt=0;mt<T.length;mt++)T[mt]=14+(T[mt]-Z)*(C*.95-14)/Math.max(1,C*.95-Z)}}let D=xi(5.5+t.r[0]*1.6,7.5,o?12:16),G=D/Math.max(.4,t.r[0]),V=-f*C/2-f*(g.length?22:0),$=I=>xi(I.r[0]*G,2.1,D*.86),P=Math.max(1,...M.map(I=>I.e.dl)),O=Math.min(o?74:230,r*.19),k=o?34:78,X=this.czesci=[],K=this.nap=[],rt=0,dt=M.length+g.length+1;X.push({n:t.nr,a:0,b:t.dl,K:[[0,V],[0,V+f*C*.33],[0,V+f*C*.66],[0,V+f*C]],r:D,kon:xi(t.r[t.n-1]/t.r[0],.55,1),zw:0,pien:!0,kap:g.length?1:0,imp0:0,dlPx:C,z:0}),M.forEach((I,Z)=>{let mt=I.e,ft=$(mt),Pt=k+(O-k)*Math.sqrt(mt.dl/P),Tt=V+f*T[Z],Et=f*(o?11:20),Ot=I.s,zt=[[0,Tt-Et*.4],[Ot*Pt*.34,Tt-Et*.1],[Ot*Pt*.55,Tt+Et],[Ot*Pt,Tt+Et]];X.push({n:mt.nr,a:0,b:mt.dl,K:zt,r:ft,kon:.5,zw:++rt/dt,imp0:T[Z],dlPx:Pt*1.12,z:0,lej:.5,rod:D}),I.pod&&K.push({id:mt.id,str:mt.str,x:Ot*(Pt+7),y:Tt+Et,s:Ot,zw:rt/dt})});let B=g.length===1?g[0]:g.length===2&&!g.some(I=>(n.A.D[I.id]||{}).u==="dalej")?null:g.slice().sort((I,Z)=>((n.A.D[Z.id]||{}).u==="dalej")-((n.A.D[I.id]||{}).u==="dalej")||Z.r[0]-I.r[0])[0],st={},at=0;if(g.forEach(I=>{let Z=Math.min(D,$(I)),mt=V+f*C,ft=I===B,Pt=ft?0:Math.sign(w(I))||1;B||(Pt=at&&!(m[I.id]&&g.length===2&&m[g[0].id]!==m[g[1].id])?-at:Pt,at=Pt);let Tt=ft?0:st[Pt]=(st[Pt]||0)+1,Et=ft?o?54:84:o?50:92,Ot=Pt*Et,zt=f*(ft?Et:B?(o?14:20)+(Tt-1)*b:Et*.74),xe=ft?[[0,mt],[0,mt+zt*.33],[0,mt+zt*.66],[0,mt+zt]]:[[0,mt-f*(B?8:2)],[Ot*.1,mt+zt*.42],[Ot*.66,mt+zt*(B?1:.6)],[Ot,mt+zt]],ne=!E.has(I.id+I.str);E.add(I.id+I.str),X.push({n:I.nr,a:0,b:Math.min(I.dl,Math.max(20,t.dl*.5)),K:xe,r:Z,kon:.82,zw:++rt/dt,imp0:C,dlPx:Et*1.15,z:0}),ne&&K.push({id:I.id,str:I.str,x:ft?14+Z:Ot+Pt*9,y:mt+zt*(ft?g.length>2?1:.62:1),s:ft?1:Pt,zw:rt/dt})}),t.rod>=0){let I=e[t.rod],Z=Math.min(I.dl*.5,26+t.dl*.1),mt=xi(t.ul*I.dl-Z,0,I.dl),ft=xi(t.ul*I.dl+Z,0,I.dl),Pt=xi(I.r[0]*G,D*1.08,D*1.7),Tt=o?62:92;if(ft-mt>2&&!(t.ul>.95&&!n.A.E[t.rod].dz.some(Ot=>Ot!==t.nr&&e[Ot].ul>.95))){let Ot=h(I,ft)[0]-h(I,mt)[0]>=0?1:-1;X.push({n:t.rod,a:mt,b:ft,K:[[-Ot*Tt,V-f*3],[-Ot*Tt*.33,V],[Ot*Tt*.33,V],[Ot*Tt,V-f*3]],r:Pt,kon:.96,zw:0,tlo:!0,kap:2,imp0:0,dlPx:2*Tt,z:6}),K.push({id:I.id,str:I.str,x:(S&&M[0].s>0?-1:1)*(Tt+8),y:V-f*3,s:S&&M[0].s>0?-1:1,zw:0,rodz:!0})}}K.unshift({id:t.id,str:t.str,x:D+12,y:0,s:1,zw:0,akt:!0,wolne:!0}),this.h=C,this.rX=D,this.zbior=new Set(X.filter(I=>!I.tlo).map(I=>I.n)),this.dalej=Math.max(1,...X.map(I=>I.imp0+I.dlPx));let lt=[];for(let I of[1,-1]){let Z=[0,...M.map((mt,ft)=>mt.s===I?T[ft]:null).filter(mt=>mt!=null),C];for(let mt=1;mt<Z.length;mt++)lt.push({s:I,d:Z[mt]-Z[mt-1]+(I>0?3:0),y:(Z[mt]+Z[mt-1])/2})}lt.sort((I,Z)=>Z.d-I.d),lt[0]&&(K[0].s=lt[0].s,K[0].x=lt[0].s*(D+12),K[0].y=V+f*lt[0].y,K[0].ciasno=lt[0].d<30)}podpisz(){let t=this.S;this.el.textContent="";for(let e of this.nap){let i=document.createElement("div"),n=t.napisy.zak&&t.napisy.zak(e.id,e.str),r=t.napisy.tryb==="numerki";i.className="a3d-n w"+(e.akt?" akt":"")+(e.rodz?" rodz":"")+(e.s<0?" pr":"")+(n?" zak":r?" num":""),i.dataset.id=e.id,i.dataset.str=e.str,i.textContent=n?"?":r?t.numer(e.id,e.str):Hl(t.nazwa(e.id,e.str)),i.style.opacity=0,this.el.append(i),e.e=i,e.w=0}t.napisy.mierz(this.nap)}ukryte(t){return this.zbior.has(t)}srodek(){let t=this.S.K;return[t.cx,t.cy]}traf(t,e,i){if(this.t<.9)return null;let[n,r]=this.srodek(),a=null;return this.czesci.forEach((o,l)=>{let c=o.L||(o.L=hu(o.K,24));for(let h of c){let d=Math.hypot(n+h[0]-t,r-h[1]-e)-o.r;d<i&&(!a||d<a.d)&&(a={d,k:l,n:o.n})}}),a}najedz(t){t!==this.naj&&(this.naj>=0&&(this.st[8*this.naj+3]=0),this.naj=t,t>=0&&(this.st[8*t+3]=1),this.tex.needsUpdate=!0,this.S.brud=!0,this.S.zadanie())}krok(t){let e=this.S,i=e.bez,n=!1,r=this.cel;if(this.t!==r&&(this.t=i?r:xi(this.t+(r?1:-1)*t/Og,0,1),n=!0,this.t===1&&(this.ti=0)),this.ti!=null&&this.t===1&&!i){this.ti+=t;let a=this.ti/1500,o=Math.floor(a);o<2?(this.u.uImp.value=-30+(a-o)*(this.dalej+260),this.u.uImpM.value=cu(0,.05,a-o),n=!0):(this.ti=null,this.u.uImpM.value=0,n=!0)}return r===0&&(this.u.uImpM.value=0),this.t===0&&r===0?(e.rozkladKoniec(),!0):n}rysuj(t){let{S:e,u:i}=this,n=e.K,[r,a]=this.srodek(),o=n.skala,l=e.mot,c=this.t,h=c*c*(3-2*c);i.uMorf.value=h,i.uMr.value.set(...n.R),i.uMu.value.set(...n.U),i.uMf.value.set(...n.F),i.uMc.value.set(...n.zEkranu(r,a,n.D)),i.uMs.value=1/o,i.uDpr.value=e.dpr;let d=e.mNazwa==="noc"?l.tloB:l.tloA,u=[1,3,5].map(m=>parseInt(d.slice(m,m+2),16)/255);this.uZ.uC.value.set(...u),this.uZ.uA.value=h,this.uZ.uS.value.set(r/n.W,1-a/n.H,1.6*n.W/Math.max(n.W,n.H),1.6*n.H/Math.max(n.W,n.H)),t.render(this.sz,n.kam),t.clearDepth(),t.render(this.sc,n.kam);for(let m of this.nap){let f=cu(.8,1,xi(c*1.35-m.zw*.35,0,1)),_=r+m.x-(m.s<0?m.w:0),p=a-m.y-m.h/2;m.e.style.opacity=f.toFixed(3),m.e.style.pointerEvents=f>.5?"auto":"none",m.e.style.transform=`translate3d(${Math.round(_)}px,${Math.round(p+(1-f)*8)}px,0)`}}zwolnij(){this.geo.dispose(),this.g3.dispose(),this.mat.dispose(),this.mz.dispose(),this.tex.dispose(),this.el.remove()}};function hu([s,t,e,i],n){let a=[],o=[0];for(let h=0;h<=60;h++){let d=h/60,u=1-d,m=[u*u*u,3*u*u*d,3*u*d*d,d*d*d];a.push([0,1].map(f=>s[f]*m[0]+t[f]*m[1]+e[f]*m[2]+i[f]*m[3])),h&&o.push(o[h-1]+Math.hypot(a[h][0]-a[h-1][0],a[h][1]-a[h-1][1]))}let l=[],c=1;for(let h=0;h<n;h++){let d=o[60]*h/(n-1);for(;c<60&&o[c]<d;)c++;let u=(d-o[c-1])/Math.max(1e-6,o[c]-o[c-1]);l.push([a[c-1][0]+(a[c][0]-a[c-1][0])*u,a[c-1][1]+(a[c][1]-a[c-1][1])*u])}return l}var Ye=(s,t,e)=>Math.min(e,Math.max(t,s)),qi=(s,t,e)=>(e=Ye((e-s)/(t-s),0,1),e*e*(3-2*e));var Wl={calosc:null,glowa:[[4,-88,1492],32,4,330,400],kg:[[285,-78,1050],14,4,420,860],klatka:[[4,-168,1228],0,3,420,420],brzuch:[[0,-72,1020],0,3,360,380],miednica:[[0,-122,848],0,6,350,300],kd:[[105,-70,395],16,4,380,960]},Xl=async s=>{let t=await fetch(s);if(!t.ok)throw Object.assign(new Error("Nie uda\u0142o si\u0119 wczyta\u0107: "+s),{kod:"dane"});return t.json()},Xs=class{constructor(t,e,i){if(this.el=t,this.o=e,this.na=e.na||{},this.bez=matchMedia("(prefers-reduced-motion: reduce)").matches,t.classList.add("a3d"),!document.getElementById("a3d-css")){let r=document.createElement("style");r.id="a3d-css",r.textContent=Xh,document.head.append(r)}let n;try{n=this.R=new Va({antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(r){throw Object.assign(new Error("Ta przegl\u0105darka nie potrafi pokaza\u0107 modelu 3D (brak WebGL 2)."),{kod:"brak-webgl",powod:r})}n.autoClear=!1,n.toneMapping=Es,n.info.autoReset=!1,t.prepend(n.domElement),this.socz=new Ka,this.zas=new Map,this.wstaw(i,e.drzewo,e.uklad||"t"),this.nazwaF=e.nazwa||(r=>this.A.D[r]&&this.A.D[r].n||r),this.numF=e.numer||null,this.K=new to(t,{zadanie:()=>this.zadanie(),klik:(r,a,o,l)=>this.klik(r,a,o,l),najazd:(r,a)=>this.najazdNa(r,a),poczatek:()=>{this.oglPocz=!0},wlasny:()=>{this.okol=null},punktPod:(r,a)=>this.punktPod(r,a),osObrotu:()=>this.osObrotu()}),this.K.bezRuchu=this.bez,this.tlo=new so,this.C=new io(this.socz,e.motyw||"noc"),this.G=new no,this.napisy=new ro(t,this),this.dym=document.createElement("div"),this.dym.className="a3d-dym",t.append(this.dym),this.C.uklad(this.ukl,this.A.poId.has("pien-plucny")),this.rozw=!1,this.pl=e.plec||"m",this.C.plec=this.pl,this.diskS=0,this.brud=!0,this.klatek=0,this.jakosc=0,this.czasy=[],this.fr=new Fi,this.mx=new ge,this.oN=null,this.ost3=[0,0,0],this.ustMotyw(e.motyw||"noc"),this.rozmiar(),this.progi(!0),n.domElement.addEventListener("webglcontextlost",this.fUtr=r=>{r.preventDefault(),this.utr=!0,clearTimeout(this.tUtr),this.tUtr=setTimeout(()=>this.utr&&this.blad(Object.assign(new Error("Karta graficzna przerwa\u0142a rysowanie modelu 3D."),{kod:"utrata"})),2500)}),n.domElement.addEventListener("webglcontextrestored",this.fWr=()=>{this.utr=!1,clearTimeout(this.tUtr),this.rozmiar(),this.rury.wyslij(),this.zadanie()}),typeof ResizeObserver=="function"&&(this.ob=new ResizeObserver(()=>this.rozmiar()),this.ob.observe(t)),this.fWid=()=>{document.hidden||this.zadanie()},document.addEventListener("visibilitychange",this.fWid),e.stan?this.ustaw(e.stan):e.wejscie!==!1&&!this.bez&&(this.wejscie={t:0},this.K.az=-34,this.K.lnS-=.1,this.K.licz()),this.zadanie()}wstaw(t,e,i){let n=this.zas.get(i);if(!n){let a=performance.now(),o=Vh(t,e),l=new Ja(o,this.socz),c=h=>{let d=new Ie;return d.matrixWorldAutoUpdate=!1,d.add(h),d};n={A:o,rury:l,s:[l.rury,l.tlum,l.duch,l.posw].map(c),ms:Math.round(performance.now()-a)},this.zas.set(i,n)}this.ukl=i,this.A=n.A,this.rury=n.rury,[this.sR,this.sT,this.sD,this.sP]=n.s,this.czasBud=n.ms;let r=this.N=this.A.E.length;for(let a of["wz","wzC","przyg","wyr","naj","zlo"])this[a]=new Float32Array(r);for(let a of["rola","zlC","wyrJest"])this[a]=new Uint8Array(r);for(let a=0;a<r;a++){for(let o=0;o<4;o++)this.rury.ust(a,0,o,0);this.rury.ust(a,1,1,-1),this.rury.ust(a,1,3,0)}this.rury.wyslij(),this.numery=new Map,[...this.A.poId.keys()].forEach((a,o)=>this.numery.set(a,o+1)),this.wyb=null,this.krazki=[],this.imp=null,this.najN=-1,this.najZ=null,this.najK=""}async uklad(t,e={}){if(!t||t===this.ukl)return this.ukl;let i=this.uNr=(this.uNr||0)+1,n=null;return!this.zas.has(t)&&(n=await e.dane,typeof n=="string"&&(n=await Xl(n)),n=await Za(n),!n||!Array.isArray(n.e))||this.koniec||i!==this.uNr||(this.rozkl&&this.rozkladKoniec(),this.wyb&&this.wybierz(null),this.podswietl(null),this.koniecWejscia(),!this.bez&&this.klatek&&await new Promise(r=>{this.wejscie={t:0,T:460,kier:-1,ok:r},this.napisy.trzeba=!0,this.zadanie()}),this.koniec||i!==this.uNr)?!1:(e.nazwa&&(this.nazwaF=e.nazwa),e.numer&&(this.numF=e.numer),this.wejscie=null,this.wejF=null,this.napisy.wyczysc(),this.wstaw(n,e.drzewo,t),this.C.uklad(t,this.A.poId.has("pien-plucny")),this.C.oczy=!1,this.barwy(this.mNazwa,this.mNazwa,0),this.progi(this.bez),this.bez||(this.wejscie={t:0,T:1500}),this.mOst=null,this.gotGl=!1,this.napisy.trzeba=!0,this.brud=!0,this.zadanie(),t)}krokWejscia(t){let e=this.wejscie;if(!e||e.stoi)return!1;if(e.kier===-1){e.t+=t;let a=Math.min(1,e.t/e.T);return this.wejF=Math.pow(1-a,1.5)*1900,a>=1&&(e.stoi=!0,e.ok()),!0}if(this.wyb||this.K.pal.size&&!e.T)return this.koniecWejscia();!e.t&&!e.T&&this.K.lec({az:0,el:0,cel:Bl.cel,skala:this.K.calosc()},2300),e.t+=t;let i=e.T||2300,n=Math.min(1,e.t/i),r=(1-Math.pow(1-n,1.7))*1900;return n>=1?this.koniecWejscia():(this.wejF=r,!0)}koniecWejscia(){return this.wejscie&&(this.wejscie.ok&&this.wejscie.ok(),this.wejscie=null,this.wejF=null,this.rosnie=!0,this.napisy.trzeba=!0,this.brud=!0),!0}blad(t){this.na.blad?this.na.blad(t):console.error(t)}nazwa(t,e){return this.nazwaF(t,e)}numer(t,e){return this.numF?this.numF(t,e):this.numery.get(t)}async wczytajCialo(t){if(!t)return;t=t.replace(/\/?$/,"/");let e;try{e=await this.plik(t,"spis.json")}catch(r){this.blad(r);return}let i=e.paczki||e,n=(Array.isArray(i)?i:Object.entries(i).map(([r,a])=>({...a,n:r}))).map(r=>typeof r=="string"?{n:r}:r);this.odloz=n.filter(r=>(r.n||r.nazwa)==="zyly").map(r=>({...r,adres:t})),await this.wczytajPaczki(n.filter(r=>(r.n||r.nazwa)!=="zyly"),t)}async plik(t,e){let i=this.o.wstepne&&this.o.wstepne[e];if(i){this.o.wstepne[e]=null;try{return await i}catch{}}return Xl(t+e)}async wczytajPaczki(t,e){let i=this.C.paczki.length?1:0,n=i;for(let r of t){if(this.koniec)return;let a=r.n||r.nazwa||r.id||r.pak||r.plik;try{let o=await this.plik(e,r.plik||a+".json");if(this.koniec)return;let l=await Ya(o);if(this.koniec)return;let c=this.C.dodaj(l,a);if(await this.skompiluj(c),this.koniec)return;!i&&this.bez&&this.C.krok(0,!0),i++,this.brud=!0,this.gotGl=!1,this.zadanie(),this.wyb&&this.C.przelicz(),this.na.gotowe&&this.na.gotowe(a,i-n,t.length)}catch(o){this.blad(Object.assign(o,{kod:o.kod||"dane"}))}await new Promise(o=>setTimeout(o,30))}}async skompiluj(t){let{R:e,C:i,K:n}=this;try{e.compileAsync&&await Promise.race([Promise.all([e.compileAsync(i.pelne,n.kam),e.compileAsync(i.szklo,n.kam),e.compileAsync(i.skora,n.kam)]),new Promise(r=>setTimeout(r,4e3))])}catch{}t.gotowe=!0,i.zmiana=!0,this.brud=!0}rozmiar(){if(this.koniec)return;let t=this.el.clientWidth||1,e=this.el.clientHeight||1,i=Math.min(window.devicePixelRatio||1,2);t===this.K.W&&e===this.K.H&&i===this.dprM||(this.dprM=i,this.K.rozmiar(t,e),this.R.setPixelRatio(i),this.R.setSize(t,e,!1),this.dpr=i,this.socz.rozmiar(t,e,i),this.G.rozmiar(t,e),this.napisy.rozmiar(t,e,i),this.napisy.trzeba=!0,this.brud=!0,this.gotGl=!1,this.odnowR(),this.zadanie())}ustDpr(t){Math.abs(t-this.dpr)<.01||(this.dpr=t,this.R.setPixelRatio(t),this.socz.u.uSoczE.value.set(Math.floor(this.K.W*t),Math.floor(this.K.H*t)),this.brud=!0)}ustMotyw(t){let e=this.mNazwa,i=qa[t]?t:"noc";this.mNazwa=i,this.mot=qa[i],this.el.classList.toggle("noc",i==="noc"),this.el.classList.toggle("dzien",i==="dzien"),this.mPrz=e&&e!==i&&!this.bez&&this.klatek?{a:e,b:i,t:0}:null,this.barwy(this.mPrz?e:i,i,0),this.napisy.trzeba=!0,this.zadanie()}barwy(t,e,i){let n=Il(t,this.ukl),r=Il(e,this.ukl);this.rury.motyw(n,r,i),this.tlo.motyw(n,r,i),this.C.motyw(t,e,i);let a=o=>o==="noc"?.34:.42;this.socz.u.uSzklo.value=a(t)+(a(e)-a(t))*i,this.brud=!0}krokMotywu(t){let e=this.mPrz;return e?(e.t=Math.min(1,e.t+t/420),e.t>=1?(this.mPrz=null,this.barwy(e.b,e.b,0)):this.barwy(e.a,e.b,qi(0,1,e.t)),!0):!1}progi(t){let{E:e,kolej:i}=this.A,n=Math.log(Math.max(.01,this.K.m)),r=this.wyb&&!this.rozw?.95:0,a=this.wyb&&!this.rozw?this.C.bezOk:null;for(let o of i){let l=e[o],c=this.rola[o],h=this.rozw||l.m0<=0||c||this.zlC[o]?1:Ye((n-r-l.l0)*l.lk,0,1);if(l.plec&&l.plec!==this.pl&&(h=0),a&&(!c||c===2)&&a.includes(l.okol)&&(h=0),h>0&&l.rod>=0&&!(l.m0<=0)){let d=this.wz[l.rod];!t&&d<l.ul-.015&&(h=0)}this.wzC[o]=h,t&&(this.wz[o]=h,this.rury.ust(o,0,0,h*h*(3-2*h)))}t&&this.rury.wyslij()}krokStanu(t){let e=this.N,i=this.rury,n=this.rozkl?this.rozkl.zbior:null,r=this.bez,a=r?1:1-Math.exp(-t/135),o=r?1:1-Math.exp(-t/105),l=t/430,c=!!this.wyb,h=this.wejscie?this.wejF||0:null,d=!1;for(let u=0;u<e;u++){let m=this.wzC[u],f=this.wz[u];if(h!=null){let S=this.A.E[u];m=Math.min(m,Ye((h-S.d0)/S.dl,0,1)),f=m,this.wz[u]!==f&&(this.wz[u]=f,i.ust(u,0,0,f),d=!0)}if(f!==m){let S=(m-f)*a;r||(S=Ye(S,-l,l)),f+=S,Math.abs(m-f)<.002&&(f=m),this.wz[u]=f,i.ust(u,0,0,n&&n.has(u)?0:f*f*(3-2*f)),d=!0}let _=this.rola[u],p=Math.fround(c&&(_<4||_===7)&&!this.zlC[u]?_===7?.74:_===3?.3:_===2?.12:this.najN===u?.45:1:0),g=Math.fround(_===5?1:_===4?.5:_===6?.3:_===2?.22:0),y=this.zlC[u],E=this.najN===u||this.najZ&&this.najZ.has(u)?1:0,b=this.przyg[u];b!==p&&(b+=(p-b)*o,Math.abs(p-b)<.01&&(b=p),this.przyg[u]=b,i.ust(u,0,1,b),d=!0),b=this.wyr[u],b!==g&&(b+=(g-b)*o,Math.abs(g-b)<.01&&(b=g),this.wyr[u]=b,i.ust(u,0,2,b),d=!0),b=this.naj[u],b!==E&&(b+=(E-b)*(r?1:1-Math.exp(-t/60)),Math.abs(E-b)<.01&&(b=E),this.naj[u]=b,i.ust(u,0,3,b),d=!0),b=this.zlo[u],b!==y&&(b+=(y-b)*o,Math.abs(y-b)<.01&&(b=y),this.zlo[u]=b,i.ust(u,1,3,b),d=!0),this.wyrJest[u]=this.wyr[u]>.3||this.naj[u]>.02||this.zlo[u]>.02?1:0}return d&&i.wyslij(),d}krokImpulsu(t){let e=this.imp,i=this.rury.u;if(!e)return i.uImpM.value=0,!1;e.t+=t;let n=e.t/e.T,r=Math.floor(n);return r>=e.razy?(this.imp=null,i.uImpM.value=0,!0):(i.uImp.value=-60+(n-r)*(e.dl+420),i.uImpM.value=qi(0,.06,n-r)*(r===e.razy-1?1-.3*(n-r):1),!0)}ukryte(t){return!!(this.rozkl&&this.rozkl.ukryte(t))}priorytet(t){let e=this.A.E[t],i=this.rola[t];return this.wyb?i===5?1e3:this.zlC[t]||this.najN===t?700:i===4?520-e.ul*20:i===3?390:i===6?this.napisy.zak?-1:300:i===7?200:-1:this.zlC[t]?700:[0,62,46,32,20][e.p]}zaslon(t,e){return this.G.w_(t[0],t[1])<t[2]-e-3.5}krokSoczewki(t){let e=this.K,[i,n]=e.wolne(),r=Math.min(i,n),a=this.bez,o=[],l=!1;{let m=this.C.uSk.value;m.x=1-.86*qi(1.5,4.2,e.m),m.y=.93*(1-qi(.02,.25,this.C.gl))*(1-.25*qi(2,5,e.m))}{let m=this.krazki.some(f=>f.sila>.01);this.C.kosciCale(this.wyb?!!this.C.kc||this.diskS<.04:m&&!!this.C.kc)}let c=qi(1.75,3.3,e.m)*(this.wyb||this.C.kc?0:1)*(this.ognT?1:0)*(this.C.gl>.97?0:1)*(this.rozkl?0:1),h=c-this.diskS;Math.abs(h)>.002?(this.diskS+=h*(a?1:1-Math.exp(-t/160)),l=!0):this.diskS=c,this.diskS>.01&&o.push({x:e.cel[0],y:e.cel[1],z:e.cel[2],R:r*(.3+.05*qi(3,9,e.m)),zapas:7/Math.max(1,e.m*.35)+1.5,sila:this.diskS});let d=e.skala,u=9+27*d;for(let m of this.krazki){let f=(this.wyb&&!this.C.kc?0:m.cel)-m.sila;this.wyb&&!this.C.kc&&(l=!0),Math.abs(f)>.003?(m.sila+=a?f:Ye(f*(1-Math.exp(-t/190)),-t/260,t/520),l=!0):m.sila=m.cel;let _=m.sila*m.sila*(3-2*m.sila);for(let p of m.L)o.push({x:p.x,y:p.y,z:p.z,zapas:p.zapas,R:Math.min(p.R0,u)+p.r*1.25*d,sila:_})}return this.krazki=this.krazki.filter(m=>m.cel||m.sila>.004),this.socz.ustaw(o),l}korytarz(){for(let l of this.krazki)l.cel=0;if(!this.wyb||this.C.bezSocz)return;let t=[],e=[0,0,0,0],i=this.K,n=this.A.E,r=Math.max(.2,this.skalaCel||i.skala),a=(l,c,h,d)=>{let u=n[l],m=Math.max(3,(h-c)/60,d/3/r);for(let f=c;f<=h+.01;f+=m)oi(u,f,e),t.push({x:e[0],y:e[1],z:e[2],R0:d,r:e[3],zapas:e[3]+1.6})},o=Ye(Math.min(...i.wolne())*.085,30,74);for(let l of this.wyb.nry)a(l,0,n[l].dl,o);for(let l of this.wyb.gal)a(l,0,Math.min(n[l].dl,Math.max(30,n[l].dl*.55)),o*.62);for(;t.length>190;)for(let l=t.length-1;l>0;l-=2)t.splice(l,1);this.krazki.push({sila:0,cel:1,L:t})}traf(t,e,i,n){let r=this.K,a=this.A.E,o=this.oT||(this.oT=[0,0,0]),l=null,c=-1e9;for(let h of a){let d=h.nr,u=this.wz[d];if(u<.25||this.ukryte(d))continue;r.rzut(h.b[0],h.b[1],h.b[2],o);let m=r.f/Math.max(1,o[2]);if(o[2]<r.near||Math.hypot(o[0]-t,o[1]-e)>h.b[3]*m*1.05+i+6)continue;let f=0,_=0,p=0,g=1e9,y=0,E=0,b=0,S=h.dl*u;for(let C=0;C<h.n&&!(h.s[C]>S&&C);C++){if(r.rzut(h.P[3*C],h.P[3*C+1],h.P[3*C+2],o),C){let T=o[0]-f,z=o[1]-_,F=T*T+z*z,D=F>1e-6?Ye(((t-f)*T+(e-_)*z)/F,0,1):0,G=Math.hypot(f+T*D-t,_+z*D-e),V=p+(o[2]-p)*D,$=Math.max(1.2,h.r[C]*r.f/Math.max(1,V));G-$<g&&(g=G-$,y=h.s[C-1]+(h.s[C]-h.s[C-1])*D,E=V,b=h.r[C])}f=o[0],_=o[1],p=o[2]}if(g>i)continue;let w=Math.max(0,g),x=this.zaslon([t,e,E],b),M=-w*1.6-(x?7:0)-E*.02*(n||1)-(this.wyb&&this.przyg[d]>.6?6:0)+(h.rs<1.2?1.2:0);M>c&&(c=M,l={n:d,s:y,d:w,z:E,zasl:x})}return l}punktPod(t,e){let i=this.K,n=this.traf(t,e,26);if(this.ognT=!!n,n)return i.zEkranu(t,e,n.z);let r=this.gotGl?this.G.w_(t,e):1/0;return isFinite(r)||(r=i.D),i.m<1.6&&(r=i.D+(r-i.D)*qi(1,1.6,i.m)),i.zEkranu(t,e,r)}osObrotu(){let t=this.K,e=[0,-92,t.cel[2]];if(t.m<1.35)return e;let[i,n]=t.srodekEkranu(),r=null,a=[0,0,0];if(this.wyb){let l=this.wyb.srodek;t.rzut(l[0],l[1],l[2],a),a[0]>0&&a[0]<t.W&&a[1]>0&&a[1]<t.H&&(r=l.slice())}if(!r){let l=this.traf(i,n,Math.min(...t.wolne())*.13);this.ognT=!!l,l&&(oi(this.A.E[l.n],l.s,this.q4||(this.q4=[0,0,0,0])),r=this.q4.slice(0,3))}if(!r){let l=this.gotGl?this.G.w_(i,n):1/0;r=isFinite(l)?t.zEkranu(i,n,l+12):t.cel.slice()}let o=qi(1.35,2.2,t.m);return r.map((l,c)=>e[c]+(l-e[c])*o)}klik(t,e,i,n){let r=n&&n.closest&&n.closest(".a3d-n"),a=null,o=null,l=null,c=!r&&!this.rozkl?this.napisy.kropka(t[0],t[1],e==="touch"?14:7):null;if(r)a=r.dataset.id,o=r.dataset.str;else if(c)a=c.id,o=c.str;else if(l=this.rozkl?this.rozkl.traf(t[0],t[1],e==="touch"?18:8):this.traf(t[0],t[1],e==="touch"?22:8),l){let h=this.A.E[l.n];a=h.id,o=h.str}if(clearTimeout(this.tKlik),i){let h=this.punktPod(t[0],t[1]);this.K.lec({cel:h,skala:Math.min(Math.exp(this.K.granice()[1]),this.K.skala*2.4)},620);return}if(!a&&this.rozkl&&this.rozkl.cel){this.rozklad(null);return}if(a){if(this.na.wybor&&this.na.wybor(a,o,r?"podpis":"cialo")===!1)return;this.wybierz(a,{str:o})}else this.tKlik=setTimeout(()=>{this.koniec||this.na.wybor&&this.na.wybor(null,null,"tlo")===!1||this.wybierz(null)},330)}najazdNa(t,e){if(!t){this.ustNaj(-1),this.rozkl&&this.rozkl.najedz(-1);return}if(this.K.wRuchu())return;if(this.rozkl){let r=this.rozkl.traf(t[0],t[1],7);this.rozkl.najedz(r?r.k:-1),this.ustNaj(r?r.n:-1,null);return}let i=e&&e.target&&e.target.closest&&e.target.closest(".a3d-n"),n=-1;if(i){let r=Sn(this.A,i.dataset.id,i.dataset.str,this.pl);n=r.nry.length?r.nry[0]:-1}else{let r=this.napisy.kropka(t[0],t[1],7),a=r&&Sn(this.A,r.id,r.str,this.pl),o=a&&a.nry.length?{n:a.nry[0]}:this.traf(t[0],t[1],7);n=o?o.n:-1}this.ustNaj(n,i?null:t)}ustNaj(t,e){if(t!==this.najN){this.najN=t;let i=t>=0?this.A.E[t]:null;this.najZ=i?new Set(Sn(this.A,i.id,i.str,this.pl).nry):null,this.el.classList.toggle("nad",t>=0);let n=i?i.id+"|"+i.str:"";n!==this.najK&&(this.najK=n,this.na.najazd&&this.na.najazd(i?i.id:null,i?i.str:null)),this.zadanie()}if(t>=0&&e){let i=this.A.E[t],n=this.napisy.m.get(i.id+"|"+i.str),r=this.napisy.zak&&this.napisy.zak(i.id,i.str);if(n&&n.cel&&this.napisy.tryb===!0)this.dym.classList.remove("w");else{this.dym.textContent=r?"?":this.nazwa(i.id,i.str),this.dym.classList.add("w");let a=this.dym.offsetWidth;this.dym.style.transform=`translate(${Ye(e[0]+14,4,this.K.W-a-6)}px,${Ye(e[1]-34,4,this.K.H-34)}px)`}}else this.dym.classList.remove("w")}wybierz(t,{str:e,lot:i=!0}={}){if(clearTimeout(this.tKlik),this.okol=null,t==null)return this.wyb&&(this.rozkl&&this.rozklad(null),this.wyb=null,this.oczy(null),this.rola.fill(0),this.imp=null,this.drogaZero(),this.korytarz(),this.napisy.trzeba=!0,this.zadanie()),!0;let n=Sn(this.A,t,e,this.pl);if(!n.nry.length)return!1;if(this.wyb&&this.wyb.id===t&&this.wyb.str===n.str)return this.zadanie(),!0;this.rozkl&&this.rozklad(null);let r=this.A.E,a=new Set(n.nry),o=Wi[t]?Wi[t].gal.flatMap(_=>(this.A.poId.get(_)||[]).filter(p=>!r[p].cz)):[];if(!Wi[t])for(let _ of n.nry)for(let p of r[_].dz)!a.has(p)&&(!r[p].plec||r[p].plec===this.pl)&&o.push(p);let l=o.slice();for(let _=0;_<o.length&&o.length<900;_++)for(let p of r[o[_]].dz)r[p].id===r[o[_]].id&&r[p].p<=3&&!a.has(p)&&(!r[p].plec||r[p].plec===this.pl)&&o.push(p);this.oczy(t,n.str),this.rola.fill(0);for(let _ of o)if(r[_].ciag)for(let p of r[_].dz)r[p].ul>.94&&!a.has(p)&&(!r[p].plec||r[p].plec===this.pl)&&(this.rola[p]=6);let c=n.nry.reduce((_,p)=>r[p].cz<r[_].cz?p:_,n.nry[0]),h=Hh(this.A,c);for(let _ of h)this.rola[_.nr]=2;r[c].rod>=0&&(this.rola[r[c].rod]=3);for(let _ of o)this.rola[_]=4;for(let _ of n.nry)this.rola[_]=5;for(let _ of this.C.tloN||[])for(let p of this.A.poId.get(_)||[])this.rola[p]||(this.rola[p]=7);let d=[0,0,0,0];oi(r[c],r[c].dl*.45,d),this.wyb={id:t,str:n.str,nry:n.nry,gal:o,gl:c,droga:h,srodek:d.slice(0,3)},this.drogaZero();let u=0;for(let _ of h)this.rury.ust(_.nr,1,0,_.od),this.rury.ust(_.nr,1,1,_.do),u=_.od+_.do;let m=h[h.length-1].od;for(let _ of n.nry)_!==c&&(this.rury.ust(_,1,0,m),this.rury.ust(_,1,1,r[_].dl));let f=u;for(let _ of o)this.rury.ust(_,1,0,r[_].d0),this.rury.ust(_,1,1,r[_].dl),f=Math.max(f,r[_].d0+Math.min(r[_].dl,150));if(this.rury.wyslij(),this.imp=this.bez?null:{t:i?-350:0,T:Ye(900+f*1.15,1300,2600),razy:3,dl:f},this.skalaCel=null,i){let _=Wi[t];if(_){let[p,g]=this.K.wolne();this.skalaCel=Math.min(p*.8/_.mm[0],g*.8/_.mm[1]),this.K.lec({az:_.widok[0],el:_.widok[1],cel:_.cel,skala:this.skalaCel})}else this.lotDo(n.nry,l,h)}return this.korytarz(),this.napisy.trzeba=!0,this.zadanie(),!0}oczy(t,e){let i=!1;for(let n=t,r=0;n&&r<20;r++){if(n==="t-oczna"){i=!0;break}n=this.A.D[n]&&this.A.D[n].od}this.C.narzadDla(t),this.C.scena(t,e||"S",t&&(this.A.D[t]||{}).r),i!==!!this.C.oczy&&(this.C.oczy=i,this.C.przelicz(),this.gotGl=!1)}drogaZero(){for(let t=0;t<this.N;t++)this.rury.ust(t,1,1,-1);this.rury.wyslij()}lotDo(t,e,i,n){let r=this.A.E,a=this.K,[o,l]=a.wolne(),c=[],h=[0,0,0,0],d=(P,O,k,X)=>{let K=r[P],rt=Math.max(2,Math.min(24,Math.ceil((k-O)/8)));for(let dt=0;dt<=rt;dt++)oi(K,O+(k-O)*dt/rt,h),c.push([h[0],h[1],h[2],X])},u=0;for(let P of t)d(P,0,r[P].dl,1),u=Math.max(u,r[P].dl);for(let P of e)d(P,0,Math.min(r[P].dl,Math.max(18,u*.3,u<70?Math.min(110,r[P].dl*.7):0)),.7);let m=r[t[0]],[f,_]=lu(this.A,t,c,m,a.az),p=f*Math.PI/180,g=_*Math.PI/180,y=[Math.cos(p),Math.sin(p),0],E=[-Math.sin(p)*Math.sin(g),Math.cos(p)*Math.sin(g),Math.cos(g)],b=[-Math.sin(p)*Math.cos(g),Math.cos(p)*Math.cos(g),-Math.sin(g)],S=(P,O)=>P[0]*O[0]+P[1]*O[1]+P[2]*O[2],w=1e9,x=-1e9,M=1e9,C=-1e9,T=0;for(let P of c){let O=S(P,y),k=S(P,E);w=Math.min(w,O),x=Math.max(x,O),M=Math.min(M,k),C=Math.max(C,k),T+=S(P,b)/c.length}let z=(w+x)/2,F=(M+C)/2,D=[0,1,2].map(P=>y[P]*z+E[P]*F+b[P]*T),G=a.calosc(),V=Math.max(...t.map(P=>r[P].r[0])),$=Ye(Math.min(o*.6/Math.max(14,x-w),l*.66/Math.max(14,C-M),44/V,Math.min(o,l)/(62+1.15*Math.max(x-w,C-M))),G*1.02,Math.min(G*34,26));return this.skalaCel=$,a.lec({az:f,el:_,cel:D,skala:$},n)}lec(t,{czas:e,str:i}={}){if(this.koniecWejscia(),this.ognT=["klatka","brzuch","miednica"].includes(t),this.okol=typeof t=="string"&&Wl[t]?t:null,this.napisy.trzeba=!0,t==="calosc"||t==null)return this.K.lec({az:Math.abs(((this.K.az+180)%360+360)%360-180)<60?0:this.K.az,el:0,cel:Bl.cel,skala:this.K.calosc()},e);let n=typeof t=="string"&&Wl[t];if(n){let[a,o]=this.K.wolne(),l=Math.min(a*.86/n[3],o*.88/n[4]);return this.K.lec({cel:n[0],az:n[1],el:n[2],skala:Math.max(l,this.K.calosc())},e)}let r=[].concat(t).flatMap(a=>Sn(this.A,a,i,this.pl).nry);return r.length?this.lotDo(r,[],null,e):Promise.resolve(!1)}widok(t,{czas:e}={}){this.koniecWejscia();let i={przod:[0,0],tyl:[180,0],lewy:[90,0],prawy:[-90,0],gora:[null,80],dol:[null,-70]}[t];if(i)return this.K.lec({az:i[0]==null?this.K.az:i[0],el:i[1]},e??700)}obroc(t,e=0){this.koniecWejscia();let i=this.K,n=i.lot?i.lot.b:{az:i.az,el:i.elw,cel:i.cel,w:1/i.skala};return i.lec({az:n.az+t,el:Ye(n.el+e,-88,88),cel:n.cel.slice(),skala:1/n.w},420)}przybliz(t){this.koniecWejscia();let e=this.K,i=e.lot?e.lot.b:{az:e.az,el:e.elw,cel:e.cel,w:1/e.skala},[n,r]=e.granice();return e.lec({az:i.az,el:i.el,cel:i.cel.slice(),skala:Ye(t/i.w,Math.max(Math.exp(n),e.calosc()),Math.exp(r))},380)}warstwy(t){if(t){if(t.zyly>0&&this.odloz&&this.odloz.length){let e=this.odloz;this.odloz=null,this.wczytajPaczki(e,e[0].adres)}Object.assign(this.C.war,t),this.C.przelicz(),this.gotGl=!1,this.zadanie()}return{...this.C.war}}glebokosc(t){return t!=null&&(this.C.gl=Ye(t,0,1),this.C.przelicz(),this.gotGl=!1,this.zadanie()),this.C.gl}podswietl(t,{str:e}={}){this.zlC.fill(0);for(let i of t||[])for(let n of Sn(this.A,i,e||this.wyb&&this.wyb.str,this.pl).nry)this.zlC[n]=1;this.rosnie=!0,this.napisy.trzeba=!0,this.zadanie()}podpisy(t=!0){this.napisy.tryb=t,this.napisy.odswiez(),this.napisy.trzeba=!0,this.zadanie()}zakryj(t){this.napisy.zak=t||null,this.napisy.odswiez(),this.napisy.trzeba=!0,this.zadanie()}rozwin(t=!0){this.rozw=!!t,this.zadanie()}plec(t){if(t){let e=t!==this.pl&&this.wyb?this.wyb:null;this.pl=t,this.C.plec=t,e&&(this.wyb=null,this.rozkl&&this.rozkladKoniec(),this.wybierz(e.id,{str:e.str})||this.wybierz(null)),this.C.przelicz(),this.gotGl=!1,this.napisy.trzeba=!0,this.zadanie()}return this.pl}motyw(t){return t&&t!==this.mNazwa&&this.ustMotyw(t),this.mNazwa}margines(t){this.K.margines(t),this.napisy.trzeba=!0,this.odnowR(),this.zadanie()}widoczne(){return this.napisy.lista.map(t=>({...t}))}zmianaListy(){this.listaZm=!0}kam(){let t=this.K;return{az:+(((t.az+180)%360+360)%360-180).toFixed(2),el:+t.elw.toFixed(2),skala:+t.skala.toFixed(4),powiekszenie:+t.m.toFixed(3),srodek:t.cel.map(e=>+e.toFixed(1)),okolica:this.okol||null,w_ruchu:t.wRuchu()}}stan(){return{uklad:this.ukl,kamera:this.kam(),wybor:this.wyb?{id:this.wyb.id,str:this.wyb.str}:null,warstwy:{...this.C.war},glebokosc:this.C.gl,plec:this.pl,motyw:this.mNazwa,rozklad:!!(this.rozkl&&this.rozkl.cel),rozwin:this.rozw,podpisy:this.napisy.tryb,...this.kam()}}ustaw(t){if(!t)return;this.koniecWejscia(),t.motyw&&this.motyw(t.motyw),t.plec&&this.plec(t.plec),t.warstwy&&this.warstwy(t.warstwy),t.glebokosc!=null&&this.glebokosc(t.glebokosc),t.rozwin!=null&&this.rozwin(t.rozwin),t.podpisy!=null&&this.podpisy(t.podpisy),t.kamera&&(this.okol=null),t.wybor!==void 0&&this.wybierz(t.wybor&&t.wybor.id,{str:t.wybor&&t.wybor.str,lot:!1});let e=t.kamera;e&&this.K.lec({az:e.az,el:e.el,cel:e.srodek,skala:Ye((e.powiekszenie||1)*this.K.calosc(),...this.K.granice().map(Math.exp))},0),this.zadanie()}rozklad(t,e){if(t==null||t===!1)return this.rozkl&&this.rozkl.cel&&(this.rozkl.cel=0,this.rozkl.najedz(-1),this.wyb&&this.korytarz(),this.zglosR(!1),this.zadanie()),!0;if(typeof t=="string"&&!(this.wyb&&this.wyb.id===t)&&!this.wybierz(t)||!this.wyb)return!1;if(this.rozkl){if(this.rozkl.wyb===this.wyb)return this.rozkl.cel=1,this.zglosR(!0),this.zadanie(),!0;this.rozkladKoniec()}this.opcR=e,this.rozkl=new Ws(this,this.wyb,e);for(let i of this.rozkl.zbior)this.rury.ust(i,0,0,0);this.rury.wyslij();for(let i of this.krazki)i.cel=0;return this.imp=null,this.napisy.trzeba=!0,this.brud=!0,this.zglosR(!0),this.zadanie(),!0}zglosR(t){this.na.rozklad&&this.na.rozklad(t)}odnowR(){let t=this.rozkl;if(!t||!t.cel||t.wyb!==this.wyb)return;let e=t.t;t.zwolnij(),this.rozkl=new Ws(this,this.wyb,this.opcR),this.rozkl.t=e;for(let i of this.rozkl.zbior)this.rury.ust(i,0,0,0);this.rury.wyslij(),this.brud=!0}rozkladKoniec(){let t=this.rozkl;if(this.rozkl=null,!!t){for(let e of t.zbior){let i=this.wz[e];this.rury.ust(e,0,0,i*i*(3-2*i))}this.rury.wyslij(),t.zwolnij(),this.napisy.trzeba=!0,this.brud=!0,this.zadanie()}}zadanie(){this.praca=!0,!(this.raf||this.koniec||this.utr)&&(this.raf=requestAnimationFrame(t=>this.klatka(t)))}klatka(t){if(this.raf=0,this.koniec||this.utr)return;let e=this.oN==null,i=e?16:Math.max(1,t-this.oN);this.oN=t;let n=Math.min(i,500),r=this.K;this.praca=!1;let a=this.krokWejscia(n)|this.krokMotywu(n),o=r.krok(n)|(r.pal.size&&r.gestem?1:0),l=r.m;(l!==this.mOst||this.rozw!==this.rwO||this.wyb!==this.wyO||this.pl!==this.plO||this.rosnie)&&(this.mOst=l,this.rwO=this.rozw,this.wyO=this.wyb,this.plO=this.pl,this.progi());let c=this.krokStanu(n);this.rosnie=c;let h=this.C.krok(n,this.bez),d=this.krokSoczewki(n),u=this.krokImpulsu(n),m=this.rozkl?this.rozkl.krok(n):!1,f=!!(o||c||h||d||u||m||a);(f||this.brud)&&(f&&e&&this.dprR&&this.ustDpr(Math.min(this.dprM,this.dprR)),f&&!e&&this.pomiar(i),this.rysuj()),(o||c||h||d)&&(this.gotGl=!1);let _=this.napisy.klatka(n,!!(o||c));this.listaZm&&(this.listaZm=!1,this.na.widoczne&&this.na.widoczne(this.widoczne())),this.na.kamera&&(o||!this.kamD)&&(this.kamD=!o,this.na.kamera(this.kam())),r.gestem=!1,f||_||this.praca?this.zadanie():this.cisza()}cisza(){this.na.kamera&&!this.kamD&&(this.kamD=!0,this.na.kamera(this.kam())),this.dpr!==this.dprM&&(this.ustDpr(this.dprM),this.rysuj()),this.czasy.length=0,this.oN=null,clearTimeout(this.tMas),this.tMas=setTimeout(()=>{if(this.koniec||this.raf||this.utr)return;let t=this.napisy,e=t.masSk;t.mas=null,t.maska(),t.masSk!==e&&(t.trzeba=!0,t.t=1e9,this.zadanie())},640),!this.gotGl&&!this.glT&&(this.glT=setTimeout(async()=>{if(this.glT=0,this.koniec||this.utr||this.raf)return;let t=await this.G.licz(this.R,this.C,this.K,this.socz);this.koniec||!t||this.raf||(this.gotGl=!0,this.napisy.trzeba=!0,this.napisy.t=1e9,this.zadanie())},40))}pomiar(t){let e=this.czasy;if(e.push(t),e.length<9)return;e.sort((n,r)=>n-r);let i=e[4];e.length=0,i>26&&this.dpr>.62?(this.dprR=Math.max(.6,this.dpr*(i>55?.62:.82)),this.ustDpr(this.dprR)):i<13&&this.dprR&&this.dprR<this.dprM&&(this.dprR=Math.min(this.dprM,this.dprR*1.12))}rysuj(){let{R:t,K:e,rury:i,C:n,socz:r}=this,a=i.u,o=this.dpr,l=e.W;this.brud=!1,this.klatek++,t.info.reset();{let c=this.mot.tlumA*(this.C.tlumK??1);this.tA=this.bez||this.tA==null?c:this.tA+(c-this.tA)*.12,a.uTlumA.value=this.tA}a.uPx.value=e.f*o,a.uGrub.value=(l<720?.95:1.1)*o,a.uObrys.value=(l<720?.85:.9)*o,i.matP.uniforms.uNad.value=11*o,a.uEkr.value.set(l*o,e.H*o),this.fr.setFromProjectionMatrix(this.mx.multiplyMatrices(e.kam.projectionMatrix,e.kam.matrixWorldInverse)),i.odsiej(this.fr,this.wz,this.wyrJest,this.przyg,e.skala*o*1.25),r.rysuj(t,e),n.odsiej(e,this.fr),this.tlo.ustaw(e),t.clear(),t.render(this.tlo.scena,e.kam),t.render(n.pelne,e.kam),t.render(this.sD,e.kam),i.posw.visible&&t.render(this.sP,e.kam),t.render(this.sR,e.kam),i.tlum.visible&&t.render(this.sT,e.kam),n.jestSzklo&&t.render(n.szklo,e.kam),t.render(n.skora,e.kam),this.rozkl&&this.rozkl.rysuj(t)}diag(){return{klatki:this.klatek,trojkaty:this.R.info.render.triangles,wywolania:this.R.info.render.calls,dpr:this.dpr,egz:this.N,rury:this.rury.nt,pierscieni:this.rury.pier,budowa_ms:this.czasBud,wierzch:this.rury.nv,cialo:this.C.trojkaty,praca:!!(this.raf||this.glT||this.laduje),wyrosle:this.wz.reduce((t,e)=>t+(e>.5),0)}}zamknij(){if(this.koniec)return;this.koniec=!0,cancelAnimationFrame(this.raf),this.rozkl&&(this.rozkl.zwolnij(),this.rozkl=null),clearTimeout(this.glT),clearTimeout(this.tMas),clearTimeout(this.tKlik),clearTimeout(this.tUtr),this.ob&&this.ob.disconnect(),document.removeEventListener("visibilitychange",this.fWid);let t=this.R.domElement;t.removeEventListener("webglcontextlost",this.fUtr),t.removeEventListener("webglcontextrestored",this.fWr),this.K.zwolnij();for(let e of this.zas.values())e.rury.zwolnij();this.socz.zwolnij(),this.C.zwolnij(),this.G.zwolnij(),this.tlo.zwolnij(),this.napisy.zwolnij(),this.dym.remove(),this.R.dispose(),this.R.forceContextLoss(),t.remove(),this.el.classList.remove("a3d","noc","dzien","nad","ciag")}};Xs.prototype.le\u0107=Xs.prototype.lec;async function Bg(s,t={}){let e=t.na||{};try{let i=await Za(typeof t.dane=="string"?await Xl(t.dane):t.dane);if(!i||!Array.isArray(i.e))throw Object.assign(new Error("Brak danych t\u0119tnic."),{kod:"dane"});let n=new Xs(s,t,i);return n.laduje=!!t.cialo,n.wczytajCialo(t.cialo).finally(()=>{n.laduje=!1}),n}catch(i){throw e.blad&&e.blad(i),i}}return Mu(Gg);})();
