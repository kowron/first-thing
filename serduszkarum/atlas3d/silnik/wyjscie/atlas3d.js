/* Atlas tętnic 3D – silnik. three.js (MIT). Ciało: BodyParts3D, © The Database Center for Life Science, CC BY 4.0 */
var Atlas3D=(()=>{var No=Object.defineProperty;var Ad=Object.getOwnPropertyDescriptor;var Td=Object.getOwnPropertyNames;var Ed=Object.prototype.hasOwnProperty;var kd=(n,t)=>{for(var e in t)No(n,e,{get:t[e],enumerable:!0})},Cd=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Td(t))!Ed.call(n,s)&&s!==e&&No(n,s,{get:()=>t[s],enumerable:!(i=Ad(t,s))||i.enumerable});return n};var Rd=n=>Cd(No({},"__esModule",{value:!0}),n);var Cx={};kd(Cx,{OKOLICE:()=>bn,otworz:()=>kx,rozkodujDane:()=>ys});var rh=0,dl=1,ah=2;var Ws=1,oh=2,hs=3,Fe=0,Be=1,Re=2,Ln=0,us=1,fl=2,pl=3,ml=4,gn=5;var Si=100,lh=101,ch=102,hh=103,pa=104,ma=200,hi=201,uh=202,dh=203,ds=204,Dn=205,fh=206,ph=207,mh=208,gh=209,yh=210,xh=211,_h=212,vh=213,wh=214,Fr=0,Br=1,Gr=2,$i=3,Vr=4,Wr=5,es=6,Hr=7,gl=0,bh=1,Mh=2,Ui=0,yl=1,xl=2,_l=3,vl=4,wl=5,bl=6,Hs=7;var Ml=300,tn=301,yn=302,js=303,Xs=304,is=1e3,Pi=1001,jr=1002,oe=1003,ga=1004;var Sl=1005;var Ce=1006,Sh=1007;var en=1008;var Je=1009,zl=1010,Al=1011,fs=1012,ya=1013,zi=1014,Xe=1015,Qe=1016,xa=1017,_a=1018,Nn=1020,Tl=35902,El=35899,kl=1021,Cl=1022,Pe=1023,Li=1026,Fi=1027,Rl=1028,va=1029,mi=1030,wa=1031;var ba=1033,qs=33776,Ks=33777,Ys=33778,Zs=33779,Ma=35840,Sa=35841,za=35842,Aa=35843,Ta=36196,Ea=37492,ka=37496,Ca=37488,Ra=37489,$s=37490,Pa=37491,Ia=37808,La=37809,Da=37810,Na=37811,Oa=37812,Ua=37813,Fa=37814,Ba=37815,Ga=37816,Va=37817,Wa=37818,Ha=37819,ja=37820,Xa=37821,qa=36492,Ka=36494,Ya=36495,Za=36283,$a=36284,Js=36285,Ja=36286;var Ts=2300,Xr=2301,Or=2302,al=2303,ol=2400,ll=2401,cl=2402;var zh=3200;var Pl=0,Ah=1,nn="",oi="srgb",Es="srgb-linear",ks="linear",fe="srgb";var Ur=7680;var Th=519,Eh=512,kh=513,Ch=514,Il=515,Rh=516,Ph=517,Ll=518,Dl=519,Ih=35044,Qa=35048;var Te="300 es",di=2e3,Cs=2001;function Pd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Id={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Id.Float16Array=Float16Array);function Ld(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Rs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lh(){let n=Rs("canvas");return n.style.display="block",n}var Dc={},ns=null;function Nl(...n){let t="THREE."+n.shift();ns?ns("log",t,...n):console.log(t,...n)}function Dh(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xt(...n){n=Dh(n);let t="THREE."+n.shift();if(ns)ns("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=Dh(n);let t="THREE."+n.shift();if(ns)ns("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ii(...n){let t=n.join(" ");t in Dc||(Dc[t]=!0,Xt(...n))}function Nh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Oh={[Fr]:Fr,[Gr]:es,[Vr]:Vr,[$i]:Wr,[Br]:Br,[es]:Gr,[Hr]:Hr,[Wr]:$i},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oo=Math.PI/180,qr=180/Math.PI;function Qs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Dd(n,t){return(n%t+t)%t}function Uo(n,t,e){return(1-e)*n+e*t}function to(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ol(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Od(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Vl=class Vl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vl.prototype.isVector2=!0;var Gt=Vl,Ni=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],m=r[a+0],g=r[a+1],d=r[a+2],y=r[a+3];if(u!==y||l!==m||h!==g||c!==d){let f=l*m+h*g+c*d+u*y;f<0&&(m=-m,g=-g,d=-d,y=-y,f=-f);let p=1-o;if(f<.9995){let _=Math.acos(f),S=Math.sin(_);p=Math.sin(p*_)/S,o=Math.sin(o*_)/S,l=l*p+m*o,h=h*p+g*o,c=c*p+d*o,u=u*p+y*o}else{l=l*p+m*o,h=h*p+g*o,c=c*p+d*o,u=u*p+y*o;let _=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=_,h*=_,c*=_,u*=_}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[a],m=r[a+1],g=r[a+2],d=r[a+3];return t[e]=o*d+c*u+l*g-h*m,t[e+1]=l*d+c*m+h*u-o*g,t[e+2]=h*d+c*g+o*m-l*u,t[e+3]=c*d-o*u-l*m-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),u=o(r/2),m=l(i/2),g=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=m*c*u+h*g*d,this._y=h*g*u-m*c*d,this._z=h*c*d+m*g*u,this._w=h*c*u-m*g*d;break;case"YXZ":this._x=m*c*u+h*g*d,this._y=h*g*u-m*c*d,this._z=h*c*d-m*g*u,this._w=h*c*u+m*g*d;break;case"ZXY":this._x=m*c*u-h*g*d,this._y=h*g*u+m*c*d,this._z=h*c*d+m*g*u,this._w=h*c*u-m*g*d;break;case"ZYX":this._x=m*c*u-h*g*d,this._y=h*g*u+m*c*d,this._z=h*c*d-m*g*u,this._w=h*c*u+m*g*d;break;case"YZX":this._x=m*c*u+h*g*d,this._y=h*g*u+m*c*d,this._z=h*c*d-m*g*u,this._w=h*c*u-m*g*d;break;case"XZY":this._x=m*c*u-h*g*d,this._y=h*g*u-m*c*d,this._z=h*c*d+m*g*u,this._w=h*c*u+m*g*d;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],m=i+o+u;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(c-l)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(i>o&&i>u){let g=2*Math.sqrt(1+i-o-u);this._w=(c-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(o>u){let g=2*Math.sqrt(1+o-i-u);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+c)/g}else{let g=2*Math.sqrt(1+u-i-o);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(l+c)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-s*o,this._w=a*c-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wl=class Wl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*i),c=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fo.copy(this).projectOnVector(t),this.sub(Fo)}reflect(t){return this.sub(Fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wl.prototype.isVector3=!0;var j=Wl,Fo=new j,Nc=new Ni,Hl=class Hl{constructor(t,e,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h)}set(t,e,i,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],m=i[2],g=i[5],d=i[8],y=s[0],f=s[3],p=s[6],_=s[1],S=s[4],M=s[7],v=s[2],w=s[5],x=s[8];return r[0]=a*y+o*_+l*v,r[3]=a*f+o*S+l*w,r[6]=a*p+o*M+l*x,r[1]=h*y+c*_+u*v,r[4]=h*f+c*S+u*w,r[7]=h*p+c*M+u*x,r[2]=m*y+g*_+d*v,r[5]=m*f+g*S+d*w,r[8]=m*p+g*M+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*r*c+i*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,m=o*l-c*r,g=h*r-a*l,d=e*u+i*m+s*g;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return t[0]=u*y,t[1]=(s*h-c*i)*y,t[2]=(o*i-s*a)*y,t[3]=m*y,t[4]=(c*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=g*y,t[7]=(i*l-h*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hl.prototype.isMatrix3=!0;var Kt=Hl,Bo=new Kt,Oc=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){let n={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===nn?ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Es]:{primaries:t,whitePoint:i,transfer:ks,toXYZ:Oc,fromXYZ:Uc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:Oc,fromXYZ:Uc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),n}var re=Ud();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gn,Kr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gn===void 0&&(Gn=Rs("canvas")),Gn.width=t.width,Gn.height=t.height;let s=Gn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zi(e[i]/255)*255):e[i]=Zi(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fd=0,ss=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Go(s[a].image)):r.push(Go(s[a]))}else r=Go(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Go(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Bd=0,Vo=new j,ii=class n extends Di{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=Ce,a=en,o=Pe,l=Je,h=n.DEFAULT_ANISOTROPY,c=nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Qs(),this.name="",this.source=new ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Ml;ii.DEFAULT_ANISOTROPY=1;var jl=class jl{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],m=l[1],g=l[5],d=l[9],y=l[2],f=l[6],p=l[10];if(Math.abs(c-m)<.01&&Math.abs(u-y)<.01&&Math.abs(d-f)<.01){if(Math.abs(c+m)<.1&&Math.abs(u+y)<.1&&Math.abs(d+f)<.1&&Math.abs(h+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,M=(g+1)/2,v=(p+1)/2,w=(c+m)/4,x=(u+y)/4,b=(d+f)/4;return S>M&&S>v?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=x/i):M>v?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=b/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=x/r,s=b/r),this.set(i,s,r,e),this}let _=Math.sqrt((f-d)*(f-d)+(u-y)*(u-y)+(m-c)*(m-c));return Math.abs(_)<.001&&(_=1),this.x=(f-d)/_,this.y=(u-y)/_,this.z=(m-c)/_,this.w=Math.acos((h+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jl.prototype.isVector4=!0;var de=jl,Yr=class extends Di{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ii({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ss(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends Yr{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ps=class extends ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rs=class extends ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fa=class fa{constructor(t,e,i,s,r,a,o,l,h,c,u,m,g,d,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h,c,u,m,g,d,y,f)}set(t,e,i,s,r,a,o,l,h,c,u,m,g,d,y,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=m,p[3]=g,p[7]=d,p[11]=y,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fa().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Vn.setFromMatrixColumn(t,0).length(),r=1/Vn.setFromMatrixColumn(t,1).length(),a=1/Vn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let m=a*c,g=a*u,d=o*c,y=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=g+d*h,e[5]=m-y*h,e[9]=-o*l,e[2]=y-m*h,e[6]=d+g*h,e[10]=a*l}else if(t.order==="YXZ"){let m=l*c,g=l*u,d=h*c,y=h*u;e[0]=m+y*o,e[4]=d*o-g,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=g*o-d,e[6]=y+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*c,g=l*u,d=h*c,y=h*u;e[0]=m-y*o,e[4]=-a*u,e[8]=d+g*o,e[1]=g+d*o,e[5]=a*c,e[9]=y-m*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*c,g=a*u,d=o*c,y=o*u;e[0]=l*c,e[4]=d*h-g,e[8]=m*h+y,e[1]=l*u,e[5]=y*h+m,e[9]=g*h-d,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,g=a*h,d=o*l,y=o*h;e[0]=l*c,e[4]=y-m*u,e[8]=d*u+g,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=g*u+d,e[10]=m-y*u}else if(t.order==="XZY"){let m=a*l,g=a*h,d=o*l,y=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=m*u+y,e[5]=a*c,e[9]=g*u-d,e[2]=d*u-g,e[6]=o*c,e[10]=y*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gd,t,Vd)}lookAt(t,e,i){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),on.crossVectors(i,ri),on.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),on.crossVectors(i,ri)),on.normalize(),dr.crossVectors(ri,on),s[0]=on.x,s[4]=dr.x,s[8]=ri.x,s[1]=on.y,s[5]=dr.y,s[9]=ri.y,s[2]=on.z,s[6]=dr.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],m=i[9],g=i[13],d=i[2],y=i[6],f=i[10],p=i[14],_=i[3],S=i[7],M=i[11],v=i[15],w=s[0],x=s[4],b=s[8],k=s[12],z=s[1],E=s[5],C=s[9],P=s[13],U=s[2],B=s[6],X=s[10],I=s[14],D=s[3],L=s[7],W=s[11],Z=s[15];return r[0]=a*w+o*z+l*U+h*D,r[4]=a*x+o*E+l*B+h*L,r[8]=a*b+o*C+l*X+h*W,r[12]=a*k+o*P+l*I+h*Z,r[1]=c*w+u*z+m*U+g*D,r[5]=c*x+u*E+m*B+g*L,r[9]=c*b+u*C+m*X+g*W,r[13]=c*k+u*P+m*I+g*Z,r[2]=d*w+y*z+f*U+p*D,r[6]=d*x+y*E+f*B+p*L,r[10]=d*b+y*C+f*X+p*W,r[14]=d*k+y*P+f*I+p*Z,r[3]=_*w+S*z+M*U+v*D,r[7]=_*x+S*E+M*B+v*L,r[11]=_*b+S*C+M*X+v*W,r[15]=_*k+S*P+M*I+v*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],m=t[10],g=t[14],d=t[3],y=t[7],f=t[11],p=t[15],_=l*g-h*m,S=o*g-h*u,M=o*m-l*u,v=a*g-h*c,w=a*m-l*c,x=a*u-o*c;return e*(y*_-f*S+p*M)-i*(d*_-f*v+p*w)+s*(d*S-y*v+p*x)-r*(d*M-y*w+f*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-i*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],m=t[10],g=t[11],d=t[12],y=t[13],f=t[14],p=t[15],_=e*o-i*a,S=e*l-s*a,M=e*h-r*a,v=i*l-s*o,w=i*h-r*o,x=s*h-r*l,b=c*y-u*d,k=c*f-m*d,z=c*p-g*d,E=u*f-m*y,C=u*p-g*y,P=m*p-g*f,U=_*P-S*C+M*E+v*z-w*k+x*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(o*P-l*C+h*E)*B,t[1]=(s*C-i*P-r*E)*B,t[2]=(y*x-f*w+p*v)*B,t[3]=(m*w-u*x-g*v)*B,t[4]=(l*z-a*P-h*k)*B,t[5]=(e*P-s*z+r*k)*B,t[6]=(f*M-d*x-p*S)*B,t[7]=(c*x-m*M+g*S)*B,t[8]=(a*C-o*z+h*b)*B,t[9]=(i*z-e*C-r*b)*B,t[10]=(d*w-y*M+p*_)*B,t[11]=(u*M-c*w-g*_)*B,t[12]=(o*k-a*E-l*b)*B,t[13]=(e*E-i*k+s*b)*B,t[14]=(y*S-d*v-f*_)*B,t[15]=(c*v-u*S+m*_)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,m=r*h,g=r*c,d=r*u,y=a*c,f=a*u,p=o*u,_=l*h,S=l*c,M=l*u,v=i.x,w=i.y,x=i.z;return s[0]=(1-(y+p))*v,s[1]=(g+M)*v,s[2]=(d-S)*v,s[3]=0,s[4]=(g-M)*w,s[5]=(1-(m+p))*w,s[6]=(f+_)*w,s[7]=0,s[8]=(d+S)*x,s[9]=(f-_)*x,s[10]=(1-(m+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Vn.set(s[0],s[1],s[2]).length(),o=Vn.set(s[4],s[5],s[6]).length(),l=Vn.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_i.copy(this);let h=1/a,c=1/o,u=1/l;return _i.elements[0]*=h,_i.elements[1]*=h,_i.elements[2]*=h,_i.elements[4]*=c,_i.elements[5]*=c,_i.elements[6]*=c,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,e.setFromRotationMatrix(_i),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=di,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(i-s),m=(e+t)/(e-t),g=(i+s)/(i-s),d,y;if(l)d=r/(a-r),y=a*r/(a-r);else if(o===di)d=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Cs)d=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=u,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=di,l=!1){let h=this.elements,c=2/(e-t),u=2/(i-s),m=-(e+t)/(e-t),g=-(i+s)/(i-s),d,y;if(l)d=1/(a-r),y=a/(a-r);else if(o===di)d=-2/(a-r),y=-(a+r)/(a-r);else if(o===Cs)d=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=u,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=d,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};fa.prototype.isMatrix4=!0;var be=fa,Vn=new j,_i=new be,Gd=new j(0,0,0),Vd=new j(1,1,1),on=new j,dr=new j,ri=new j,Fc=new be,Bc=new Ni,un=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],m=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,g),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wd=0,Gc=new j,Wn=new Ni,ji=new be,fr=new j,Ms=new j,Hd=new j,jd=new Ni,Vc=new j(1,0,0),Wc=new j(0,1,0),Hc=new j(0,0,1),jc={type:"added"},Xd={type:"removed"},Hn={type:"childadded",child:null},Wo={type:"childremoved",child:null},Ho=!0,jo=!0,Oi=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new j,e=new un,i=new Ni,s=new j(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Kt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Ho,this.matrixWorldAutoUpdate=jo,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wn.setFromAxisAngle(t,e),this.quaternion.multiply(Wn),this}rotateOnWorldAxis(t,e){return Wn.setFromAxisAngle(t,e),this.quaternion.premultiply(Wn),this}rotateX(t){return this.rotateOnAxis(Vc,t)}rotateY(t){return this.rotateOnAxis(Wc,t)}rotateZ(t){return this.rotateOnAxis(Hc,t)}translateOnAxis(t,e){return Gc.copy(t).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vc,t)}translateY(t){return this.translateOnAxis(Wc,t)}translateZ(t){return this.translateOnAxis(Hc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fr.copy(t):fr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Ms,fr,this.up):ji.lookAt(fr,Ms,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Wn.setFromRotationMatrix(ji),this.quaternion.premultiply(Wn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jc),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jc),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),m=a(t.skeletons),g=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),g.length>0&&(i.animations=g),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ho}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ho=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo=t}};Oi.DEFAULT_UP=new j(0,1,0);var Rn=class extends Oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},qd={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,i),p=this._getHandJoint(h,y);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],m=c.position.distanceTo(u.position),g=.02,d=.005;h.inputState.pinching&&m>g+d?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&m<=g-d&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Rn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},An={h:0,s:0,l:0};function Xo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=Dd(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xo(a,r,t+1/3),this.g=Xo(a,r,t),this.b=Xo(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=oi){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let i=Uh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return re.workingToColorSpace(je.copy(this),t),Math.round(ae(je.r*255,0,255))*65536+Math.round(ae(je.g*255,0,255))*256+Math.round(ae(je.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(je.copy(this),e);let i=je.r,s=je.g,r=je.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=oi){re.workingToColorSpace(je.copy(this),t);let e=je.r,i=je.g,s=je.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(An),vi.s===0&&(vi.h=An.h),An.s===0&&(An.h=vi.h);let i=Uo(vi.h,An.h,e),s=Uo(vi.s,An.s,e),r=Uo(vi.l,An.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new te;te.NAMES=Uh;var Ae=class extends Oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new j,Xi=new j,qo=new j,qi=new j,jn=new j,Xn=new j,Xc=new j,Ko=new j,Yo=new j,Zo=new j,$o=new de,Jo=new de,Qo=new de,Ls=class n{constructor(t=new j,e=new j,i=new j){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){wi.subVectors(s,e),Xi.subVectors(i,e),qo.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(Xi),l=wi.dot(qo),h=Xi.dot(Xi),c=Xi.dot(qo),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let m=1/u,g=(h*l-o*c)*m,d=(a*c-o*l)*m;return r.set(1-g-d,d,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return $o.setScalar(0),Jo.setScalar(0),Qo.setScalar(0),$o.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,i),Qo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($o,r.x),a.addScaledVector(Jo,r.y),a.addScaledVector(Qo,r.z),a}static isFrontFacing(t,e,i,s){return wi.subVectors(i,e),Xi.subVectors(t,e),wi.cross(Xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),wi.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;jn.subVectors(s,i),Xn.subVectors(r,i),Ko.subVectors(t,i);let l=jn.dot(Ko),h=Xn.dot(Ko);if(l<=0&&h<=0)return e.copy(i);Yo.subVectors(t,s);let c=jn.dot(Yo),u=Xn.dot(Yo);if(c>=0&&u<=c)return e.copy(s);let m=l*u-c*h;if(m<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(i).addScaledVector(jn,a);Zo.subVectors(t,r);let g=jn.dot(Zo),d=Xn.dot(Zo);if(d>=0&&g<=d)return e.copy(r);let y=g*h-l*d;if(y<=0&&h>=0&&d<=0)return o=h/(h-d),e.copy(i).addScaledVector(Xn,o);let f=c*d-g*u;if(f<=0&&u-c>=0&&g-d>=0)return Xc.subVectors(r,s),o=(u-c)/(u-c+(g-d)),e.copy(s).addScaledVector(Xc,o);let p=1/(f+y+m);return a=y*p,o=m*p,e.copy(i).addScaledVector(jn,a).addScaledVector(Xn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dn=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pr.copy(i.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ss),mr.subVectors(this.max,Ss),qn.subVectors(t.a,Ss),Kn.subVectors(t.b,Ss),Yn.subVectors(t.c,Ss),!tl(Kd,qn,Kn,Yn,mr)))return!1;ln.subVectors(Kn,qn),cn.subVectors(Yn,Kn),Tn.subVectors(qn,Yn);let e=[0,-ln.z,ln.y,0,-cn.z,cn.y,0,-Tn.z,Tn.y,ln.z,0,-ln.x,cn.z,0,-cn.x,Tn.z,0,-Tn.x,-ln.y,ln.x,0,-cn.y,cn.x,0,-Tn.y,Tn.x,0];return tl(e,qn,Kn,Yn,mr)?(gr.crossVectors(ln,cn),e=[gr.x,gr.y,gr.z],tl(e,qn,Kn,Yn,mr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new j,new j,new j,new j,new j,new j,new j,new j],bi=new j,pr=new dn,qn=new j,Kn=new j,Yn=new j,ln=new j,cn=new j,Tn=new j,Ss=new j,mr=new j,gr=new j,En=new j,Kd=[1,0,0,0,1,0,0,0,1];function tl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){En.fromArray(n,r);let o=s.x*Math.abs(En.x)+s.y*Math.abs(En.y)+s.z*Math.abs(En.z),l=t.dot(En),h=e.dot(En),c=i.dot(En);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var ke=new j,yr=new Gt,Yd=0,le=class extends Di{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ih,this.updateRanges=[],this.gpuType=Xe,this.version=0,this._normalizationScale=t!==void 0?Ol(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Od(t,this.array)}};var Ds=class extends le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ns=class extends le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fi=class extends le{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zd=new dn,zs=new j,el=new j,li=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Zd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(el.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(el)),this.expandByPoint(zs.copy(t.center).sub(el))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$d=0,ui=new be,il=new Oi,Zn=new j,ai=new dn,As=new dn,Ci=new j,xr=new j,_r=new j,ye=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pd(t)?Ns:Ds)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return il.lookAt(t),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zn).negate(),this.translate(Zn.x,Zn.y,Zn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fi(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(xr.addVectors(this.boundingBox.min,ai.min),_r.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(xr),this.boundingBox.expandByPoint(_r)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(xr.addVectors(ai.min,As.min),_r.addVectors(ai.max,As.max),ai.expandByPoint(xr),ai.expandByPoint(_r)):(ai.expandByPoint(As.min),ai.expandByPoint(As.max))}ai.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ci.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ci));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ci.fromBufferAttribute(o,h),l&&(Zn.fromBufferAttribute(t,h),Ci.add(Zn)),s=Math.max(s,i.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let k=0;k<i.count;k++)o[k]=new j,l[k]=new j;let c=new j,u=new j,m=new j,g=new Gt,d=new Gt,y=new Gt,f=new j,p=new j;function _(k,z,E){h[k]=h[z]=h[E]=1,c.fromBufferAttribute(i,k),u.fromBufferAttribute(i,z),m.fromBufferAttribute(i,E),g.fromBufferAttribute(r,k),d.fromBufferAttribute(r,z),y.fromBufferAttribute(r,E),u.sub(c),m.sub(c),d.sub(g),y.sub(g);let C=1/(d.x*y.y-y.x*d.y);isFinite(C)&&(f.copy(u).multiplyScalar(y.y).addScaledVector(m,-d.y).multiplyScalar(C),p.copy(m).multiplyScalar(d.x).addScaledVector(u,-y.x).multiplyScalar(C),o[k].add(f),o[z].add(f),o[E].add(f),l[k].add(p),l[z].add(p),l[E].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let k=0,z=S.length;k<z;++k){let E=S[k],C=E.start,P=E.count;for(let U=C,B=Math.min(t.count,C+P);U<B;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new j,v=new j,w=new j,x=new j;function b(k){w.fromBufferAttribute(s,k),x.copy(w);let z=o[k];M.copy(z),M.sub(w.multiplyScalar(w.dot(z))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),v.crossVectors(x,z);let C=v.dot(l[k])<0?-1:1;a.setXYZW(k,M.x,M.y,M.z,C)}for(let k=0,z=i.count;k<z;++k)h[k]&&b(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,g=i.count;m<g;m++)i.setXYZ(m,0,0,0);let s=new j,r=new j,a=new j,o=new j,l=new j,h=new j,c=new j,u=new j;if(t)for(let m=0,g=t.count;m<g;m+=3){let d=t.getX(m+0),y=t.getX(m+1),f=t.getX(m+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,f),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,f),o.add(c),l.add(c),h.add(c),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,h.x,h.y,h.z)}else for(let m=0,g=e.count;m<g;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),i.setXYZ(m+0,c.x,c.y,c.z),i.setXYZ(m+1,c.x,c.y,c.z),i.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,m=new h.constructor(l.length*c),g=0,d=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?g=l[y]*o.data.stride+o.offset:g=l[y]*c;for(let p=0;p<c;p++)m[d++]=h[g++]}return new le(m,c,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let m=h[c],g=t(m,i);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,m=h.length;u<m;u++){let g=h[u];c.push(g.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let m=0,g=u.length;m<g;m++)c.push(u[m].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nl=new j,Jd=new j,Qd=new Kt,Mi=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nl.subVectors(i,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qd.getNormalMatrix(t),s=this.coplanarPoint(nl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tf=0,Pn=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=us,this.side=Fe,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ds,this.blendDst=Dn,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yi=new j,sl=new j,vr=new j,wr=new j,Zr=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sl.copy(t).add(e).multiplyScalar(.5),vr.copy(e).sub(t).normalize(),wr.copy(this.origin).sub(sl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vr),o=wr.dot(this.direction),l=-wr.dot(vr),h=wr.lengthSq(),c=Math.abs(1-a*a),u,m,g,d;if(c>0)if(u=a*l-o,m=a*o-l,d=r*c,u>=0)if(m>=-d)if(m<=d){let y=1/c;u*=y,m*=y,g=u*(u+a*m+2*o)+m*(a*u+m+2*l)+h}else m=r,u=Math.max(0,-(a*m+o)),g=-u*u+m*(m+2*l)+h;else m=-r,u=Math.max(0,-(a*m+o)),g=-u*u+m*(m+2*l)+h;else m<=-d?(u=Math.max(0,-(-a*r+o)),m=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+m*(m+2*l)+h):m<=d?(u=0,m=Math.min(Math.max(-r,-l),r),g=m*(m+2*l)+h):(u=Math.max(0,-(a*r+o)),m=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+m*(m+2*l)+h);else m=a>0?-r:r,u=Math.max(0,-(a*m+o)),g=-u*u+m*(m+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sl).addScaledVector(vr,m),g}intersectSphere(t,e){if(t.radius<0)return null;Yi.subVectors(t.center,this.origin);let i=Yi.dot(this.direction),s=Yi.dot(Yi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,m=this.origin;return h>=0?(i=(t.min.x-m.x)*h,s=(t.max.x-m.x)*h):(i=(t.max.x-m.x)*h,s=(t.min.x-m.x)*h),c>=0?(r=(t.min.y-m.y)*c,a=(t.max.y-m.y)*c):(r=(t.max.y-m.y)*c,a=(t.min.y-m.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-m.z)*u,l=(t.max.z-m.z)*u):(o=(t.max.z-m.z)*u,l=(t.min.z-m.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=t.x-a.x,m=t.y-a.y,g=t.z-a.z,d=e.x-a.x,y=e.y-a.y,f=e.z-a.z,p=i.x-a.x,_=i.y-a.y,S=i.z-a.z,M=Math.abs(l),v=Math.abs(h),w=Math.abs(c),x,b,k,z,E,C,P,U,B,X,I,D;if(M>=v&&M>=w?(k=l,C=u,B=d,D=p,l>=0?(x=h,b=c,z=m,E=g,P=y,U=f,X=_,I=S):(x=c,b=h,z=g,E=m,P=f,U=y,X=S,I=_)):v>=w?(k=h,C=m,B=y,D=_,h>=0?(x=c,b=l,z=g,E=u,P=f,U=d,X=S,I=p):(x=l,b=c,z=u,E=g,P=d,U=f,X=p,I=S)):(k=c,C=g,B=f,D=S,c>=0?(x=l,b=h,z=u,E=m,P=d,U=y,X=p,I=_):(x=h,b=l,z=m,E=u,P=y,U=d,X=_,I=p)),k===0)return null;let L=x/k,W=b/k,Z=1/k,V=z-L*C,J=E-W*C,N=P-L*B,K=U-W*B,tt=X-L*D,ut=I-W*D,Q=tt*K-ut*N,st=V*ut-J*tt,kt=N*J-K*V;if(s){if(Q<0||st<0||kt<0)return null}else if((Q<0||st<0||kt<0)&&(Q>0||st>0||kt>0))return null;let H=Q+st+kt;if(H===0)return null;let et=Z*(Q*C+st*B+kt*D);return(H>0?et<0:et>0)?null:this.at(et/H,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$r=class extends Pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qc=new be,kn=new Zr,br=new li,Kc=new j,Mr=new j,Sr=new j,zr=new j,Yc=new j,Zc=new j,$c=new j,Ar=new Gt,Tr=new Gt,Er=new Gt,rl=new de,kr=new de,Jc=new j,Cr=new j,pe=class extends Oi{constructor(t=new ye,e=new $r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){kr.setScalar(0);for(let h=0,c=a.length;h<c;h++){let u=l[h];u!==0&&(rl.fromBufferAttribute(a[h],e),o?kr.addScaledVector(rl,u):kr.addScaledVector(rl.sub(i),u))}i.add(kr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(r),kn.copy(t.ray).recast(t.near),!(br.containsPoint(kn.origin)===!1&&(kn.intersectSphere(br,Kc)===null||kn.origin.distanceToSquared(Kc)>(t.far-t.near)**2))&&(qc.copy(r).invert(),kn.copy(t.ray).applyMatrix4(qc),!(i.boundingBox!==null&&kn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,kn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,m=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,y=m.length;d<y;d++){let f=m[d],p=a[f.materialIndex],_=Math.max(f.start,g.start),S=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let M=_,v=S;M<v;M+=3){let w=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=Rr(this,p,t,i,h,c,u,w,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let d=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let f=d,p=y;f<p;f+=3){let _=o.getX(f),S=o.getX(f+1),M=o.getX(f+2);s=Rr(this,a,t,i,h,c,u,_,S,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,y=m.length;d<y;d++){let f=m[d],p=a[f.materialIndex],_=Math.max(f.start,g.start),S=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let M=_,v=S;M<v;M+=3){let w=M,x=M+1,b=M+2;s=Rr(this,p,t,i,h,c,u,w,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let d=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let f=d,p=y;f<p;f+=3){let _=f,S=f+1,M=f+2;s=Rr(this,a,t,i,h,c,u,_,S,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function ef(n,t,e,i,s,r,a,o){let l;if(t.side===Be?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Fe,o),l===null)return null;Cr.copy(o),Cr.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Cr);return h<e.near||h>e.far?null:{distance:h,point:Cr.clone(),object:n}}function Rr(n,t,e,i,s,r,a,o,l,h){n.getVertexAttribute("position",o,Mr),n.getVertexAttribute("position",l,Sr),n.getVertexAttribute("position",h,zr);let c=ef(n,t,e,i,Mr,Sr,zr,Jc);if(c){let u=new j;Ls.getBarycoord(Jc,Mr,Sr,zr,u),s&&(n.getVertexAttribute("uv",o,Ar),n.getVertexAttribute("uv",l,Tr),n.getVertexAttribute("uv",h,Er),c.uv=new Gt().addScaledVector(Ar,u.x).addScaledVector(Tr,u.y).addScaledVector(Er,u.z)),r&&(n.getVertexAttribute("uv1",o,Ar),n.getVertexAttribute("uv1",l,Tr),n.getVertexAttribute("uv1",h,Er),c.uv1=new Gt().addScaledVector(Ar,u.x).addScaledVector(Tr,u.y).addScaledVector(Er,u.z)),a&&(n.getVertexAttribute("normal",o,Yc),n.getVertexAttribute("normal",l,Zc),n.getVertexAttribute("normal",h,$c),c.normal=new j().addScaledVector(Yc,u.x).addScaledVector(Zc,u.y).addScaledVector($c,u.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let m={a:o,b:l,c:h,normal:new j,materialIndex:0};Ls.getNormal(Mr,Sr,zr,m.normal),c.face=m,c.barycoord=u}return c}var ni=class extends ii{constructor(t=null,e=1,i=1,s,r,a,o,l,h=oe,c=oe,u,m){super(null,a,o,l,h,c,s,r,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=class extends le{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Cn=new li,nf=new Gt(.5,.5),Pr=new j,Ji=class{constructor(t=new Mi,e=new Mi,i=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],m=r[6],g=r[7],d=r[8],y=r[9],f=r[10],p=r[11],_=r[12],S=r[13],M=r[14],v=r[15];if(s[0].setComponents(h-a,g-c,p-d,v-_).normalize(),s[1].setComponents(h+a,g+c,p+d,v+_).normalize(),s[2].setComponents(h+o,g+u,p+y,v+S).normalize(),s[3].setComponents(h-o,g-u,p-y,v-S).normalize(),i)s[4].setComponents(l,m,f,M).normalize(),s[5].setComponents(h-l,g-m,p-f,v-M).normalize();else if(s[4].setComponents(h-l,g-m,p-f,v-M).normalize(),e===di)s[5].setComponents(h+l,g+m,p+f,v+M).normalize();else if(e===Cs)s[5].setComponents(l,m,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cn)}intersectsSprite(t){Cn.center.set(0,0,0);let e=nf.distanceTo(t.center);return Cn.radius=.7071067811865476+e,Cn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Pr.x=s.normal.x>0?t.max.x:t.min.x,Pr.y=s.normal.y>0?t.max.y:t.min.y,Pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qc=new be,Jr=class n{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ji),i[s].setFromProjectionMatrix(Qc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Os=class extends ii{constructor(t=[],e=tn,i,s,r,a,o,l,h,c){super(t,e,i,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Qi=class extends ii{constructor(t,e,i=zi,s,r,a,o=oe,l=oe,h,c=Li,u=1){if(c!==Li&&c!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:u};super(m,s,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Us=class extends Qi{constructor(t,e=zi,i=tn,s,r,a=oe,o=oe,l,h=Li){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,s,r,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fs=class extends ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ls=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],m=0,g=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,s,a,2),d("x","z","y",1,-1,t,i,-e,s,a,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new fi(h,3)),this.setAttribute("normal",new fi(c,3)),this.setAttribute("uv",new fi(u,2));function d(y,f,p,_,S,M,v,w,x,b,k){let z=M/x,E=v/b,C=M/2,P=v/2,U=w/2,B=x+1,X=b+1,I=0,D=0,L=new j;for(let W=0;W<X;W++){let Z=W*E-P;for(let V=0;V<B;V++){let J=V*z-C;L[y]=J*_,L[f]=Z*S,L[p]=U,h.push(L.x,L.y,L.z),L[y]=0,L[f]=0,L[p]=w>0?1:-1,c.push(L.x,L.y,L.z),u.push(V/x),u.push(1-W/b),I+=1}}for(let W=0;W<b;W++)for(let Z=0;Z<x;Z++){let V=m+Z+B*W,J=m+Z+B*(W+1),N=m+(Z+1)+B*(W+1),K=m+(Z+1)+B*W;l.push(V,J,K),l.push(J,N,K),D+=6}o.addGroup(g,D,k),g+=D,m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var In=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,u=t/o,m=e/l,g=[],d=[],y=[],f=[];for(let p=0;p<c;p++){let _=p*m-a;for(let S=0;S<h;S++){let M=S*u-r;d.push(M,-_,0),y.push(0,0,1),f.push(S/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let S=_+h*p,M=_+h*(p+1),v=_+1+h*(p+1),w=_+1+h*p;g.push(S,M,w),g.push(M,v,w)}this.setIndex(g),this.setAttribute("position",new fi(d,3)),this.setAttribute("normal",new fi(y,3)),this.setAttribute("uv",new fi(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function On(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(th(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(th(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function qe(n){let t={};for(let e=0;e<n.length;e++){let i=On(n[e]);for(let s in i)t[s]=i[s]}return t}function th(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ul(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Fh={clone:On,merge:qe},rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=On(t.uniforms),this.uniformsGroups=sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new j().fromArray(s.value);break;case"v4":this.uniforms[i].value=new de().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Me=class extends pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qr=class extends Pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ta=class extends Pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $n(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ir(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ea=class extends fn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ol,endingEnd:ol}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ll:r=t,o=2*e-i;break;case cl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ll:a=t,l=2*i-e;break;case cl:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,g=this._weightNext,d=(i-e)/(s-e),y=d*d,f=y*d,p=-m*f+2*m*y-m*d,_=(1+m)*f+(-1.5-2*m)*y+(-.5+m)*d+1,S=(-1-g)*f+(1.5+g)*y+.5*d,M=g*f-g*y;for(let v=0;v!==o;++v)r[v]=p*a[c+v]+_*a[h+v]+S*a[l+v]+M*a[u+v];return r}},ia=class extends fn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(i-e)/(s-e),u=1-c;for(let m=0;m!==o;++m)r[m]=a[h+m]*u+a[l+m]*c;return r}},na=class extends fn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sa=class extends fn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let d=(i-e)/(s-e),y=1-d;for(let f=0;f!==o;++f)r[f]=a[h+f]*y+a[l+f]*d;return r}let m=o*2,g=t-1;for(let d=0;d!==o;++d){let y=a[h+d],f=a[l+d],p=g*m+d*2,_=u[p],S=u[p+1],M=t*m+d*2,v=c[M],w=c[M+1],x=lf(i,e,_,v,s);r[d]=Bh(x,y,S,w,f)}return r}};function Bh(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function of(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function lf(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Bh(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=of(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ci=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$n(e,this.TimeBufferType),this.values=$n(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:$n(t.times,Array),values:$n(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ir(t.settings)&&(i.settings={inTangents:$n(t.settings.inTangents,Array),outTangents:$n(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ts:e=this.InterpolantFactoryMethodDiscrete;break;case Xr:e=this.InterpolantFactoryMethodLinear;break;case Or:e=this.InterpolantFactoryMethodSmooth;break;case al:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Xr;case this.InterpolantFactoryMethodSmooth:return Or;case this.InterpolantFactoryMethodBezier:return al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ir(this.settings)&&(eh(this.settings.inTangents,t),eh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ir(this.settings)&&(ih(this.settings.inTangents,t),ih(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ld(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Wt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Or,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let u=o*i,m=u-i,g=u+i;for(let d=0;d!==i;++d){let y=e[u+d];if(y!==e[m+d]||y!==e[g+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,m=a*i;for(let g=0;g!==i;++g)e[m+g]=e[u+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function eh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function ih(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Xr;var pn=class extends ci{constructor(t,e,i){super(t,e,i)}};pn.prototype.ValueTypeName="bool";pn.prototype.ValueBufferType=Array;pn.prototype.DefaultInterpolation=Ts;pn.prototype.InterpolantFactoryMethodLinear=void 0;pn.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}};ra.prototype.ValueTypeName="color";var aa=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}};aa.prototype.ValueTypeName="number";var oa=class extends fn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)Ni.slerpFlat(r,0,a,h-o,a,h,l);return r}},Bs=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var mn=class extends ci{constructor(t,e,i){super(t,e,i)}};mn.prototype.ValueTypeName="string";mn.prototype.ValueBufferType=Array;mn.prototype.DefaultInterpolation=Ts;mn.prototype.InterpolantFactoryMethodLinear=void 0;mn.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}};la.prototype.ValueTypeName="vector";var ca=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,m=h.length;u<m;u+=2){let g=h[u],d=h[u+1];if(g.global&&(g.lastIndex=0),g.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gh=new ca,ha=class{constructor(t){this.manager=t!==void 0?t:Gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=new j,Dr=new Ni,Ri=new j,Gs=class extends Oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lr,Dr,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Lr,Dr,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hn=new j,nh=new Gt,sh=new Gt,$e=class extends Gs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hn.x,hn.y).multiplyScalar(-t/hn.z),hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hn.x,hn.y).multiplyScalar(-t/hn.z)}getViewSize(t,e){return this.getViewBounds(t,nh,sh),e.subVectors(sh,nh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ua=class extends Gs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Vs=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Jn=-90,Qn=1,cs=class extends Oi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Jn,Qn,t,e);s.layers=this.layers,this.add(s);let r=new $e(Jn,Qn,t,e);r.layers=this.layers,this.add(r);let a=new $e(Jn,Qn,t,e);a.layers=this.layers,this.add(a);let o=new $e(Jn,Qn,t,e);o.layers=this.layers,this.add(o);let l=new $e(Jn,Qn,t,e);l.layers=this.layers,this.add(l);let h=new $e(Jn,Qn,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,m,g),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},da=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fl="\\[\\]\\.:\\/",cf=new RegExp("["+Fl+"]","g"),Bl="[^"+Fl+"]",hf="[^"+Fl.replace("\\.","")+"]",uf=/((?:WC+[\/:])*)/.source.replace("WC",Bl),df=/(WCOD+)?/.source.replace("WCOD",hf),ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),mf=new RegExp("^"+uf+df+ff+pf+"$"),gf=["material","materials","bones","map"],Nr=["__proto__","constructor","prototype"],hl=class{constructor(t,e,i){let s=i||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cf,"")}static parseTrackName(t){let e=mf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);gf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nr.includes(i)||Nr.includes(e.objectIndex)||Nr.includes(s)||Nr.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=hl;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Px=new Float32Array(1);var Xl=class Xl{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Xl.prototype.isMatrix2=!0;var ul=Xl;function Gl(n,t,e,i){let s=yf(i);switch(e){case kl:return n*t;case Rl:return n*t/s.components*s.byteLength;case va:return n*t/s.components*s.byteLength;case mi:return n*t*2/s.components*s.byteLength;case wa:return n*t*2/s.components*s.byteLength;case Cl:return n*t*3/s.components*s.byteLength;case Pe:return n*t*4/s.components*s.byteLength;case ba:return n*t*4/s.components*s.byteLength;case qs:case Ks:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ys:case Zs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sa:case Aa:return Math.max(n,16)*Math.max(t,8)/4;case Ma:case za:return Math.max(n,8)*Math.max(t,8)/2;case Ta:case Ea:case Ca:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ka:case $s:case Pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Da:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Na:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Va:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ja:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case qa:case Ka:case Ya:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Za:case $a:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Js:case Ja:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yf(n){switch(n){case Je:case zl:return{byteLength:1,components:1};case fs:case Al:case Qe:return{byteLength:2,components:1};case xa:case _a:return{byteLength:2,components:4};case zi:case ya:case Xe:return{byteLength:4,components:1};case Tl:case El:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cu(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _f(n){let t=new WeakMap;function e(l,h){let c=l.array,u=l.usage,m=c.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,c,u),l.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:m}}function i(l,h,c){let u=h.array,m=h.updateRanges;if(n.bindBuffer(c,l),m.length===0)n.bufferSubData(c,0,u);else{m.sort(s);let g=0;for(let d=1;d<m.length;d++){let y=m[g],f=m[d];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++g,m[g]=f)}m.length=g+1;for(let d=0,y=m.length;d<y;d++){let f=m[d];n.bufferSubData(c,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(n.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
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
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
#endif`,kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wf=`#define PI 3.141592653589793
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
} // validated`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$f=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,up=`#ifdef USE_ANISOTROPY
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
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,yp=`uniform sampler2D dfgLUT;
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
}`,xp=`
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ip=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sm=`float getShadowMask() {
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform float backgroundBlurriness;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,Am=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Om=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,Bm=`#define NORMAL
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
}`,Gm=`#define PHONG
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
}`,Vm=`#define PHONG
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
}`,Wm=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,jm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:vf,alphahash_pars_fragment:wf,alphamap_fragment:bf,alphamap_pars_fragment:Mf,alphatest_fragment:Sf,alphatest_pars_fragment:zf,aomap_fragment:Af,aomap_pars_fragment:Tf,batching_pars_vertex:Ef,batching_vertex:kf,begin_vertex:Cf,beginnormal_vertex:Rf,bsdfs:Pf,iridescence_fragment:If,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Df,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Uf,color_fragment:Ff,color_pars_fragment:Bf,color_pars_vertex:Gf,color_vertex:Vf,common:Wf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:jf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:Kf,colorspace_fragment:Yf,colorspace_pars_fragment:Zf,envmap_fragment:$f,envmap_common_pars_fragment:Jf,envmap_pars_fragment:Qf,envmap_pars_vertex:tp,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:ip,fog_pars_vertex:np,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:ap,lightmap_pars_fragment:op,lights_lambert_fragment:lp,lights_lambert_pars_fragment:cp,lights_pars_begin:hp,lights_toon_fragment:dp,lights_toon_pars_fragment:fp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:yp,lights_fragment_begin:xp,lights_fragment_maps:_p,lights_fragment_end:vp,lightprobes_pars_fragment:wp,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:zp,map_fragment:Ap,map_pars_fragment:Tp,map_particle_fragment:Ep,map_particle_pars_fragment:kp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Pp,morphcolor_vertex:Ip,morphnormal_vertex:Lp,morphtarget_pars_vertex:Dp,morphtarget_vertex:Np,normal_fragment_begin:Op,normal_fragment_maps:Up,normal_pars_fragment:Fp,normal_pars_vertex:Bp,normal_vertex:Gp,normalmap_pars_fragment:Vp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Kp,premultiplied_alpha_fragment:Yp,project_vertex:Zp,dithering_fragment:$p,dithering_pars_fragment:Jp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:em,shadowmap_pars_vertex:im,shadowmap_vertex:nm,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:am,skinning_vertex:om,skinnormal_vertex:lm,specularmap_fragment:cm,specularmap_pars_fragment:hm,tonemapping_fragment:um,tonemapping_pars_fragment:dm,transmission_fragment:fm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:ym,worldpos_vertex:xm,background_vert:_m,background_frag:vm,backgroundCube_vert:wm,backgroundCube_frag:bm,cube_vert:Mm,cube_frag:Sm,depth_vert:zm,depth_frag:Am,distance_vert:Tm,distance_frag:Em,equirect_vert:km,equirect_frag:Cm,linedashed_vert:Rm,linedashed_frag:Pm,meshbasic_vert:Im,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:Nm,meshmatcap_vert:Om,meshmatcap_frag:Um,meshnormal_vert:Fm,meshnormal_frag:Bm,meshphong_vert:Gm,meshphong_frag:Vm,meshphysical_vert:Wm,meshphysical_frag:Hm,meshtoon_vert:jm,meshtoon_frag:Xm,points_vert:qm,points_frag:Km,shadow_vert:Ym,shadow_frag:Zm,sprite_vert:$m,sprite_frag:Jm},ir=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Os(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:On(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:Ln});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===en&&(e.minFilter=Ce),new cs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},no=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cs(1,10,null),this._boxMesh=new pe(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===tn||t.mapping===yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function so(n,t,e){return new ir(n,{minFilter:en,generateMipmaps:t,type:Qe,colorSpace:Es,depthBuffer:e})}function ms(n,t,e){return new pi({name:n,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Be,blending:Ln,depthTest:!1,depthWrite:!1})}function Vh(n){return ms(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wh(n){return ms(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qm=256,Hh=256,t0=512,Yl=class{constructor(t){this._cubeMapGenerator=new no(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(to(6/r),16),Qm),o=Math.min(2*a,Hh),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=so(a,!1,!1),i.texture.minFilter=Ce);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=e0());let m=this._blurMaterial.uniforms;return m.envMap.value=u.texture,m.falloff.value=-.5/(c*c),m.level.value=Math.log2(u.width/o),m.sourceSize.value=o,m.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===tn||t.mapping===yn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(to(s),Hh),t0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=so(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function e0(){return ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Gi={basic:{uniforms:qe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:qe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:qe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:qe([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:qe([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new te(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:qe([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:qe([At.points,At.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:qe([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:qe([At.common,At.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:qe([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:qe([At.sprite,At.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:qe([At.common,At.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:qe([At.lights,At.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Gi.physical={uniforms:qe([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var eo={r:0,b:0,g:0},i0=new be,hu=new Kt;hu.set(-1,0,0,0,1,0,0,0,1);function n0(n,t,e,i,s,r){let a=new te(0),o=s===!0?0:1,l,h,c=null,u=0,m=null,g=new WeakMap,d=null;function y(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let x=w.mapping;(x===tn||x===yn||x===js||x===Xs)&&v.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(v):w=t.get(w)}return w}function f(v){let w=v.background,x=g.get(v);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},g.set(v,x));let b=v.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==b){let k=w.image;if(!(k&&(w.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;d===null&&(d=new Yl(n)),x.renderTarget=d.fromTexture(w,b,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function p(v){let w=!1,x=y(v);x===null?S(a,o):x&&x.isColor&&(S(x,1),w=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,w){let x=y(w);x&&x.isCubeTexture?(h===void 0&&(h=new pe(new ls(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:On(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,k,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(hu),h.material.toneMapped=re.getTransfer(x.colorSpace)!==fe,(c!==x||u!==x.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,c=x,u=x.version,m=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new pe(new In(2,2),new pi({name:"BackgroundMaterial",uniforms:On(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=re.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||u!==x.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,c=x,u=x.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function S(v,w){v.getRGB(eo,Ul(n)),e.buffers.color.setClear(eo.r,eo.g,eo.b,w,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,S(a,o)},render:p,addToRenderList:_,dispose:M}}function s0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,a=!1;function o(E,C,P,U,B){let X=!1,I=u(E,U,P,C);r!==I&&(r=I,h(r.object)),X=g(E,U,P,B),X&&d(E,U,P,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(E,C,P,U),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function h(E){return n.bindVertexArray(E)}function c(E){return n.deleteVertexArray(E)}function u(E,C,P,U){let B=U.wireframe===!0,X=i[C.id];X===void 0&&(X={},i[C.id]=X);let I=E.isInstancedMesh===!0?E.id:0,D=X[I];D===void 0&&(D={},X[I]=D);let L=D[P.id];L===void 0&&(L={},D[P.id]=L);let W=L[B];return W===void 0&&(W=m(l()),L[B]=W),W}function m(E){let C=[],P=[],U=[];for(let B=0;B<e;B++)C[B]=0,P[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:U,object:E,attributes:{},index:null}}function g(E,C,P,U){let B=r.attributes,X=C.attributes,I=0,D=P.getAttributes();for(let L in D)if(D[L].location>=0){let Z=B[L],V=X[L];if(V===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(V=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(V=E.instanceColor)),Z===void 0||Z.attribute!==V||V&&Z.data!==V.data)return!0;I++}return r.attributesNum!==I||r.index!==U}function d(E,C,P,U){let B={},X=C.attributes,I=0,D=P.getAttributes();for(let L in D)if(D[L].location>=0){let Z=X[L];Z===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor));let V={};V.attribute=Z,Z&&Z.data&&(V.data=Z.data),B[L]=V,I++}r.attributes=B,r.attributesNum=I,r.index=U}function y(){let E=r.newAttributes;for(let C=0,P=E.length;C<P;C++)E[C]=0}function f(E){p(E,0)}function p(E,C){let P=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;P[E]=1,U[E]===0&&(n.enableVertexAttribArray(E),U[E]=1),B[E]!==C&&(n.vertexAttribDivisor(E,C),B[E]=C)}function _(){let E=r.newAttributes,C=r.enabledAttributes;for(let P=0,U=C.length;P<U;P++)C[P]!==E[P]&&(n.disableVertexAttribArray(P),C[P]=0)}function S(E,C,P,U,B,X,I){I===!0?n.vertexAttribIPointer(E,C,P,B,X):n.vertexAttribPointer(E,C,P,U,B,X)}function M(E,C,P,U){y();let B=U.attributes,X=P.getAttributes(),I=C.defaultAttributeValues;for(let D in X){let L=X[D];if(L.location>=0){let W=B[D];if(W===void 0&&(D==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),D==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),W!==void 0){let Z=W.normalized,V=W.itemSize,J=t.get(W);if(J===void 0)continue;let N=J.buffer,K=J.type,tt=J.bytesPerElement,ut=K===n.INT||K===n.UNSIGNED_INT||W.gpuType===ya;if(W.isInterleavedBufferAttribute){let Q=W.data,st=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,kt=W.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let H=0;H<L.locationSize;H++)p(L.location+H,Q.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let H=0;H<L.locationSize;H++)f(L.location+H);n.bindBuffer(n.ARRAY_BUFFER,N);for(let H=0;H<L.locationSize;H++)S(L.location+H,V/L.locationSize,K,Z,st*tt,(kt+V/L.locationSize*H)*tt,ut)}else{if(W.isInstancedBufferAttribute){for(let Q=0;Q<L.locationSize;Q++)p(L.location+Q,W.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Q=0;Q<L.locationSize;Q++)f(L.location+Q);n.bindBuffer(n.ARRAY_BUFFER,N);for(let Q=0;Q<L.locationSize;Q++)S(L.location+Q,V/L.locationSize,K,Z,V*tt,V/L.locationSize*Q*tt,ut)}}else if(I!==void 0){let Z=I[D];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(L.location,Z);break;case 3:n.vertexAttrib3fv(L.location,Z);break;case 4:n.vertexAttrib4fv(L.location,Z);break;default:n.vertexAttrib1fv(L.location,Z)}}}}_()}function v(){k();for(let E in i){let C=i[E];for(let P in C){let U=C[P];for(let B in U){let X=U[B];for(let I in X)c(X[I].object),delete X[I];delete U[B]}}delete i[E]}}function w(E){if(i[E.id]===void 0)return;let C=i[E.id];for(let P in C){let U=C[P];for(let B in U){let X=U[B];for(let I in X)c(X[I].object),delete X[I];delete U[B]}}delete i[E.id]}function x(E){for(let C in i){let P=i[C];for(let U in P){let B=P[U];if(B[E.id]===void 0)continue;let X=B[E.id];for(let I in X)c(X[I].object),delete X[I];delete B[E.id]}}}function b(E){for(let C in i){let P=i[C],U=E.isInstancedMesh===!0?E.id:0,B=P[U];if(B!==void 0){for(let X in B){let I=B[X];for(let D in I)c(I[D].object),delete I[D];delete B[X]}delete P[U],Object.keys(P).length===0&&delete i[C]}}}function k(){z(),a=!0,r!==s&&(r=s,h(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:z,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:f,disableUnusedAttributes:_}}function r0(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,c){c!==0&&(n.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let m=0;for(let g=0;g<c;g++)m+=h[g];e.update(m,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function a0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Pe&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Je&&x!==Xe&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Xt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:v,samples:w}}function o0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Mi,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let g=u.length!==0||m||i!==0||s;return s=m,i=u.length,g},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){e=c(u,m,0)},this.setState=function(u,m,g){let d=u.clippingPlanes,y=u.clipIntersection,f=u.clipShadows,p=n.get(u);if(!s||d===null||d.length===0||r&&!f)r?c(null):h();else{let _=r?0:i,S=_*4,M=p.clippingState||null;l.value=M,M=c(d,m,S,g);for(let v=0;v!==S;++v)M[v]=e[v];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,m,g,d){let y=u!==null?u.length:0,f=null;if(y!==0){if(f=l.value,d!==!0||f===null){let p=g+y*4,_=m.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<p)&&(f=new Float32Array(p));for(let S=0,M=g;S!==y;++S,M+=4)a.copy(u[S]).applyMatrix4(_,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var jh=256,l0=3,c0=20,uu=256,du=16,h0=3,u0=new j,d0=new te,ro=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new no(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=u0}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,m=l.autoClearColor,g=l.autoClearDepth,d=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(d0));let f=new cs(i,s,c);return f.position.copy(o),f.update(l,t),l.autoClear=u,l.autoClearColor=m,l.autoClearDepth=g,l.autoClearStencil=d,t.background=y,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jh,to(t))}_fromTexture(t,e){t.mapping===tn||t.mapping===yn?this._setSize(t.image.length===0?jh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=so(t,!1,!1),i=Math.log2(t)-l0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=so(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f0(),this._integrationMaterial=p0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/du);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-h0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(uu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=m0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function f0(){return ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uu}u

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
	`)}function p0(){return ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:du}},`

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
	`)}function m0(){return ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c0}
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
	`)}function g0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(m,g=!1){return m==null?null:g?a(m):r(m)}function r(m){if(m&&m.isTexture){let g=m.mapping;if(g===js||g===Xs)if(t.has(m)){let d=t.get(m).texture;return o(d,m.mapping)}else{let d=m.image;if(d&&d.height>0){let y=new ir(d.height);return y.fromEquirectangularTexture(n,m),t.set(m,y),m.addEventListener("dispose",h),o(y.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let g=m.mapping,d=g===js||g===Xs,y=g===tn||g===yn;if(d||y){let f=e.get(m),p=f!==void 0?f.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==p)return i===null&&(i=new ro(n)),f=d?i.fromEquirectangular(m,f):i.fromCubemap(m,f),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),f.texture;if(f!==void 0)return f.texture;{let _=m.image;return d&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new ro(n)),f=d?i.fromEquirectangular(m):i.fromCubemap(m),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),m.addEventListener("dispose",c),f.texture):null}}}return m}function o(m,g){return g===js?m.mapping=tn:g===Xs&&(m.mapping=yn),m}function l(m){let g=0,d=6;for(let y=0;y<d;y++)m[y]!==void 0&&g++;return g===d}function h(m){let g=m.target;g.removeEventListener("dispose",h);let d=t.get(g);d!==void 0&&(t.delete(g),d.dispose())}function c(m){let g=m.target;g.removeEventListener("dispose",c);let d=e.get(g);d!==void 0&&(e.delete(g),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function y0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ii("WebGLRenderer: "+i+" extension not supported."),s}}}function x0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let y=r.get(d);y&&(t.remove(y),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function h(d,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function c(d){let y=d.attributes;for(let f in y)t.update(y[f],n.ARRAY_BUFFER)}function u(d){let y=d.index,f=d.attributes.position,p=0;if(f===void 0)return;let _=y!==null?y.count:f.count-1,S=f.count>=65535?Ns:Ds,M=new S(Math.ceil(_/3)*6,1),v=M.array;if(y!==null){let x=y.array;p=y.version;for(let b=0,k=0;b<_;b+=3){let z=x[b+0],E=x[b+1],C=x[b+2];v[k++]=z,v[k++]=E,v[k++]=E,v[k++]=C,v[k++]=C,v[k++]=z}}else{p=f.version;for(let x=0,b=0;x<_;x+=3){let k=x+0,z=x+1,E=x+2;v[b++]=k,v[b++]=z,v[b++]=z,v[b++]=E,v[b++]=E,v[b++]=k}}M.version=p;let w=r.get(d);w&&t.remove(w),r.set(d,M)}function m(d){let y=r.get(d);if(y){let f=d.index;f!==null&&y.version<f.version&&u(d)}else u(d);return r.get(d)}function g(){for(let d in s){let y=s[d].deref();y!==void 0&&l(y)}}return{get:h,update:c,getWireframeAttribute:m,dispose:g}}function _0(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){n.drawElements(i,m,r,u*a),e.update(m,i,1)}function h(u,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,u*a,g),e.update(m,i,g))}function c(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,g);let y=0;for(let f=0;f<g;f++)y+=m[f];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function v0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function w0(n,t,e){let i=new WeakMap,s=new de;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,m=i.get(o);if(m===void 0||m.count!==u){let k=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",k)};m!==void 0&&m.texture.dispose();let g=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;g===!0&&(S=1),d===!0&&(S=2),y===!0&&(S=3);let M=o.attributes.position.count*S,v=1;M>t.maxTextureSize&&(v=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*v*4*u),x=new Ps(w,M,v,u);x.type=Xe,x.needsUpdate=!0;let b=S*4;for(let z=0;z<u;z++){let E=f[z],C=p[z],P=_[z],U=M*v*4*z;for(let B=0;B<E.count;B++){let X=B*b;g===!0&&(s.fromBufferAttribute(E,B),w[U+X+0]=s.x,w[U+X+1]=s.y,w[U+X+2]=s.z,w[U+X+3]=0),d===!0&&(s.fromBufferAttribute(C,B),w[U+X+4]=s.x,w[U+X+5]=s.y,w[U+X+6]=s.z,w[U+X+7]=0),y===!0&&(s.fromBufferAttribute(P,B),w[U+X+8]=s.x,w[U+X+9]=s.y,w[U+X+10]=s.z,w[U+X+11]=P.itemSize===4?s.w:1)}}m={count:u,texture:x,size:new Gt(M,v)},i.set(o,m),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let y=0;y<h.length;y++)g+=h[y];let d=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function b0(n,t,e,i,s){let r=new WeakMap;function a(h){let c=s.render.frame,u=h.geometry,m=t.get(h,u);if(r.get(m)!==c&&(t.update(m),r.set(m,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==c&&(g.update(),r.set(g,c))}return m}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var M0={[yl]:"LINEAR_TONE_MAPPING",[xl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[vl]:"ACES_FILMIC_TONE_MAPPING",[bl]:"AGX_TONE_MAPPING",[Hs]:"NEUTRAL_TONE_MAPPING",[wl]:"CUSTOM_TONE_MAPPING"};function S0(n,t,e,i,s,r){let a=new Le(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new ye;c.setAttribute("position",new fi([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new fi([0,2,0,0,2,0],2));let u=new Me({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new pe(c,u),g=new ua(-1,1,1,-1,0,1),d=null,y=null,f=!1,p,_=null,S=[],M=!1,v=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let b=0;b<S.length;b++){let k=S[b];k.setSize&&k.setSize(w,x)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let x=a.width,b=a.height;S.length>0&&o===null&&(o=new Le(x,b,{type:Qe,depthBuffer:!1,stencilBuffer:!1}),l=new Le(x,b,{type:Qe,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&S.some(z=>z.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&h===null&&(h=new Qi(x,b),r===!0&&(h.format=Fi,h.type=Nn)),a.dispose(),a.depthTexture=k?h:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let z=0;z<S.length;z++){let E=S[z];E.setSize&&E.setSize(x,b),k&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(h)}},this.begin=function(w,x){if(f||w.toneMapping===Ui&&S.length===0)return!1;if(_=x,x!==null){let b=x.width,k=x.height;(a.width!==b||a.height!==k)&&this.setSize(b,k)}return M===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Ui,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=p,f=!0;let x=performance.now(),b=(x-v)/1e3;v=x;let k=a,z=o;for(let E=0;E<S.length;E++){let C=S[E];C.enabled!==!1&&(C.render(w,z,k,b),C.needsSwap!==!1&&(k=z,z=z===o?l:o))}if(d!==w.outputColorSpace||y!==w.toneMapping){d=w.outputColorSpace,y=w.toneMapping,u.defines={},re.getTransfer(d)===fe&&(u.defines.SRGB_TRANSFER="");let E=M0[y];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=k.texture,w.setRenderTarget(_),w.render(m,g),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var fu=new ii,pu=new Qi(1,1),mu=new Us(1),gu=new Ps,yu=new rs,xu=new Os,Xh=[],qh=[],Kh=new Float32Array(16),Yh=new Float32Array(9),Zh=new Float32Array(4);function gs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Xh[s];if(r===void 0&&(r=new Float32Array(s),Xh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function De(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function oo(n,t){let e=qh[t];e===void 0&&(e=new Int32Array(t),qh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function z0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function A0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function T0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function E0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function k0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Zh.set(i),n.uniformMatrix2fv(this.addr,!1,Zh),Ne(e,i)}}function C0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Yh.set(i),n.uniformMatrix3fv(this.addr,!1,Yh),Ne(e,i)}}function R0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Kh.set(i),n.uniformMatrix4fv(this.addr,!1,Kh),Ne(e,i)}}function P0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function L0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function D0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function N0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function O0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function U0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function F0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function lo(n){return n.version===0&&(n.compareFunction=Dl,n.needsUpdate=!0),n}function B0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=lo(pu):r=fu,e.setTexture2D(t||r,s)}function G0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||yu,s)}function V0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=lo(mu):r=xu,e.setTextureCube(t||r,s)}function W0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||gu,s)}function H0(n){switch(n){case 5126:return z0;case 35664:return A0;case 35665:return T0;case 35666:return E0;case 35674:return k0;case 35675:return C0;case 35676:return R0;case 5124:case 35670:return P0;case 35667:case 35671:return I0;case 35668:case 35672:return L0;case 35669:case 35673:return D0;case 5125:return N0;case 36294:return O0;case 36295:return U0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return W0}}function j0(n,t){n.uniform1fv(this.addr,t)}function X0(n,t){let e=gs(t,this.size,2);n.uniform2fv(this.addr,e)}function q0(n,t){let e=gs(t,this.size,3);n.uniform3fv(this.addr,e)}function K0(n,t){let e=gs(t,this.size,4);n.uniform4fv(this.addr,e)}function Y0(n,t){let e=gs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Z0(n,t){let e=gs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $0(n,t){let e=gs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function J0(n,t){n.uniform1iv(this.addr,t)}function Q0(n,t){n.uniform2iv(this.addr,t)}function tg(n,t){n.uniform3iv(this.addr,t)}function eg(n,t){n.uniform4iv(this.addr,t)}function ig(n,t){n.uniform1uiv(this.addr,t)}function ng(n,t){n.uniform2uiv(this.addr,t)}function sg(n,t){n.uniform3uiv(this.addr,t)}function rg(n,t){n.uniform4uiv(this.addr,t)}function ag(n,t,e){let i=this.cache,s=t.length,r=oo(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=lo(pu):a=fu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function og(n,t,e){let i=this.cache,s=t.length,r=oo(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||yu,r[a])}function lg(n,t,e){let i=this.cache,s=t.length,r=oo(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=lo(mu):a=xu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function cg(n,t,e){let i=this.cache,s=t.length,r=oo(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gu,r[a])}function hg(n){switch(n){case 5126:return j0;case 35664:return X0;case 35665:return q0;case 35666:return K0;case 35674:return Y0;case 35675:return Z0;case 35676:return $0;case 5124:case 35670:return J0;case 35667:case 35671:return Q0;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ig;case 36294:return ng;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}var Zl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=H0(e.type)}},$l=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hg(e.type)}},Jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ql=/(\w+)(\])?(\[|\.)?/g;function $h(n,t){n.seq.push(t),n.map[t.id]=t}function ug(n,t,e){let i=n.name,s=i.length;for(ql.lastIndex=0;;){let r=ql.exec(i),a=ql.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){$h(e,h===void 0?new Zl(o,n,t):new $l(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Jl(o),$h(e,u)),e=u}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ug(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Jh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var dg=37297,fg=0;function pg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Qh=new Kt;function mg(n){re._getMatrix(Qh,re.workingColorSpace,n);let t=`mat3( ${Qh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case ks:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function tu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+pg(n.getShaderSource(t),o)}else return r}function gg(n,t){let e=mg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yg={[yl]:"Linear",[xl]:"Reinhard",[_l]:"Cineon",[vl]:"ACESFilmic",[bl]:"AgX",[Hs]:"Neutral",[wl]:"Custom"};function xg(n,t){let e=yg[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var io=new j;function _g(){re.getLuminanceCoefficients(io);let n=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function wg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function bg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function er(n){return n!==""}function eu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function iu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(n){return n.replace(Mg,Sg)}function Sg(n,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ql(e)}var zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nu(n){return n.replace(zg,Ag)}function Ag(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function su(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Tg={[Ws]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function Eg(n){return Tg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kg={[yn]:"ENVMAP_MODE_REFRACTION"};function Cg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":kg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rg={[gl]:"ENVMAP_BLENDING_MULTIPLY",[bh]:"ENVMAP_BLENDING_MIX",[Mh]:"ENVMAP_BLENDING_ADD"};function Pg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Rg[n.combine]||"ENVMAP_BLENDING_NONE"}function Ig(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Eg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Cg(e),u=Pg(e),m=vg(e),g=wg(r),d=s.createProgram(),y,f,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),f.length>0&&(f+=`
`)):(y=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),f=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ui?xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,gg("linearToOutputTexel",e.outputColorSpace),_g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),a=Ql(a),a=eu(a,e),a=iu(a,e),o=Ql(o),o=eu(o,e),o=iu(o,e),a=nu(a),o=nu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===Te?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Te?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=p+y+a,S=p+f+o,M=Jh(s,s.VERTEX_SHADER,_),v=Jh(s,s.FRAGMENT_SHADER,S);s.attachShader(d,M),s.attachShader(d,v),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function w(z){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(d)||"",C=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(v)||"",U=E.trim(),B=C.trim(),X=P.trim(),I=!0,D=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,M,v);else{let L=tu(s,M,"vertex"),W=tu(s,v,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+U+`
`+L+`
`+W)}else U!==""?Xt("WebGLProgram: Program Info Log:",U):(B===""||X==="")&&(D=!1);D&&(z.diagnostics={runnable:I,programLog:U,vertexShader:{log:B,prefix:y},fragmentShader:{log:X,prefix:f}})}s.deleteShader(M),s.deleteShader(v),x=new ps(s,d),b=bg(s,d)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(d,dg)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=v,this}var Lg=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ec(t),e.set(t,i)),i}},ec=class{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}};function Dg(n){return n===mi||n===$s||n===Js}function Ng(n,t,e,i,s,r){let a=new Is,o=new tc,l=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,b,k,z,E,C){let P=z.fog,U=E.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?z.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=t.get(x.envMap||B,X),D=m[x.type],L=i.precision;x.precision!==null&&(L=i.getMaxPrecision(x.precision),L!==x.precision&&Xt("WebGLProgram.getParameters:",x.precision,"not supported, using",L,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Z=W!==void 0?W.length:0,V=0;U.morphAttributes.position!==void 0&&(V=1),U.morphAttributes.normal!==void 0&&(V=2),U.morphAttributes.color!==void 0&&(V=3);let J,N,K,tt;if(D){let zt=Gi[D];J=zt.vertexShader,N=zt.fragmentShader}else{J=x.vertexShader,N=x.fragmentShader;let zt=o.getVertexShaderStage(x),$t=o.getFragmentShaderStage(x);o.update(x,zt,$t),K=zt.id,tt=$t.id}let ut=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),st=E.isInstancedMesh===!0,kt=E.isBatchedMesh===!0,H=!!x.map,et=!!x.matcap,rt=!!I,yt=rt&&I.isPMREMTexture===!0,Pt=!!x.aoMap,ft=!!x.lightMap,Yt=!!x.bumpMap&&x.wireframe===!1,Lt=!!x.normalMap,ne=!!x.displacementMap,Qt=!!x.emissiveMap,me=!!x.metalnessMap,Ye=!!x.roughnessMap,Tt=x.anisotropy>0,F=x.clearcoat>0,qt=x.diffuseRoughness>0,Ht=x.dispersion>0,Ct=x.retroreflectivity>0,pt=x.iridescence>0,ie=x.sheen>0,Rt=x.transmission>0,Ft=Tt&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,A=F&&!!x.clearcoatNormalMap,q=F&&!!x.clearcoatRoughnessMap,at=qt&&!!x.diffuseRoughnessMap,nt=pt&&!!x.iridescenceMap,dt=pt&&!!x.iridescenceThicknessMap,ht=ie&&!!x.sheenColorMap,ot=ie&&!!x.sheenRoughnessMap,ct=!!x.specularMap,_t=!!x.specularColorMap,It=!!x.specularIntensityMap,O=Rt&&!!x.transmissionMap,lt=Rt&&!!x.thicknessMap,mt=!!x.gradientMap,xt=!!x.alphaMap,bt=x.alphaTest>0,St=!!x.alphaHash,Vt=!!x.extensions,gt=Ui;x.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(gt=n.toneMapping);let Zt=yt?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ut={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:J,fragmentShader:N,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:L,batching:kt,batchingColor:kt&&E._colorsTexture!==null,instancing:st,instancingColor:st&&E.instanceColor!==null,instancingMorph:st&&E.morphTexture!==null,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:H,matcap:et,envMap:rt,envMapMode:rt&&I.mapping,envMapPMREM:yt,envMapMaxLod:yt?Zt.length-1:null,envMapSize:yt?Zt[0].width:null,aoMap:Pt,lightMap:ft,bumpMap:Yt,normalMap:Lt,displacementMap:ne,emissiveMap:Qt,normalMapObjectSpace:Lt&&x.normalMapType===Ah,normalMapTangentSpace:Lt&&x.normalMapType===Pl,packedNormalMap:Lt&&x.normalMapType===Pl&&Dg(x.normalMap.format),metalnessMap:me,roughnessMap:Ye,anisotropy:Tt,anisotropyMap:Ft,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:qt,diffuseRoughnessMap:at,dispersion:Ht,retroreflection:Ct,iridescence:pt,iridescenceMap:nt,iridescenceThicknessMap:dt,sheen:ie,sheenColorMap:ht,sheenRoughnessMap:ot,specularMap:ct,specularColorMap:_t,specularIntensityMap:It,transmission:Rt,transmissionMap:O,thicknessMap:lt,gradientMap:mt,opaque:x.transparent===!1&&x.blending===us&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:bt,alphaHash:St,combine:x.combine,mapUv:H&&g(x.map.channel),aoMapUv:Pt&&g(x.aoMap.channel),lightMapUv:ft&&g(x.lightMap.channel),bumpMapUv:Yt&&g(x.bumpMap.channel),normalMapUv:Lt&&g(x.normalMap.channel),displacementMapUv:ne&&g(x.displacementMap.channel),emissiveMapUv:Qt&&g(x.emissiveMap.channel),metalnessMapUv:me&&g(x.metalnessMap.channel),roughnessMapUv:Ye&&g(x.roughnessMap.channel),anisotropyMapUv:Ft&&g(x.anisotropyMap.channel),clearcoatMapUv:R&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ot&&g(x.sheenRoughnessMap.channel),specularMapUv:ct&&g(x.specularMap.channel),specularColorMapUv:_t&&g(x.specularColorMap.channel),specularIntensityMapUv:It&&g(x.specularIntensityMap.channel),transmissionMapUv:O&&g(x.transmissionMap.channel),thicknessMapUv:lt&&g(x.thicknessMap.channel),alphaMapUv:xt&&g(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Lt||Tt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!U.attributes.uv&&(H||xt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:V,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:H&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===fe,decodeVideoTextureEmissive:Qt&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Re,flipSided:x.side===Be,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)b.push(k),b.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(f(b,x),p(b,x)),b.push(x.customProgramCacheKey),b.join()}function f(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=m[x.type],k;if(b){let z=Gi[b];k=Fh.clone(z.uniforms)}else k=x.uniforms;return k}function S(x,b){let k=c.get(b);return k!==void 0?++k.usedTimes:(k=new Ig(n,b,x,s),h.push(k),c.set(b,k)),k}function M(x){if(--x.usedTimes===0){let b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),c.delete(x.cacheKey),x.destroy()}}function v(x){o.remove(x)}function w(){o.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:v,programs:h,dispose:w}}function Og(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ug(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ru(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function au(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function o(m,g,d,y,f,p){let _=n[t];return _===void 0?(_={id:m.id,object:m,geometry:g,material:d,materialVariant:a(m),groupOrder:y,renderOrder:m.renderOrder,z:f,group:p},n[t]=_):(_.id=m.id,_.object=m,_.geometry=g,_.material=d,_.materialVariant=a(m),_.groupOrder=y,_.renderOrder=m.renderOrder,_.z=f,_.group=p),t++,_}function l(m,g,d,y,f,p,_){_.reversedDepth===!0&&(f=-f);let S=o(m,g,d,y,f,p);d.transmission>0?i.push(S):d.transparent===!0?s.push(S):e.push(S)}function h(m,g,d,y,f,p){let _=o(m,g,d,y,f,p);d.transmission>0?i.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function c(m,g){e.length>1&&e.sort(m||Ug),i.length>1&&i.sort(g||ru),s.length>1&&s.sort(g||ru)}function u(){for(let m=t,g=n.length;m<g;m++){let d=n[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:u,sort:c}}function Fg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new au,n.set(i,[a])):s>=r.length?(a=new au,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Bg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new te};break;case"SpotLight":e={position:new j,direction:new j,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function Gg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Vg=0;function Wg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Hg(n){let t=new Bg,e=Gg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,r=new be,a=new be;function o(h){let c=0,u=0,m=0,g=0,d=0,y=0,f=0,p=0,_=0,S=0,M=0,v=0,w=0,x=0,b=0,k=0;h.sort(Wg);for(let E=0,C=h.length;E<C;E++){let P=h[E],U=P.color,B=P.intensity,X=P.distance,I=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===mi?I=P.shadow.map.texture:I=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=U.r*B,u+=U.g*B,m+=U.b*B;else if(P.isSunLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,W=e.get(P);W.shadowIntensity=L.intensity,W.shadowBias=L.bias,W.shadowNormalBias=L.normalBias,W.shadowRadius=L.radius,W.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[d]=W,i.sunShadowMap[d]=I;let Z=L.getViewportCount();for(let V=0;V<Z;V++)i.sunShadowMatrix[y+V]=L.getMatrix(V),i.sunShadowCascade[y+V]=L._cascadeData[V];y+=Z,d++}i.sun[g]=D,g++}else if(P.isDirectionalLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,W=e.get(P);W.shadowIntensity=L.intensity,W.shadowBias=L.bias,W.shadowNormalBias=L.normalBias,W.shadowRadius=L.radius,W.shadowMapSize=L.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=I,i.directionalShadowMatrix[f]=P.shadow.matrix,v++}i.directional[f]=D,f++}else if(P.isSpotLight){let D=t.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(U).multiplyScalar(B),D.distance=X,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,i.spot[_]=D;let L=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,L.updateMatrices(P),P.castShadow&&k++),i.spotLightMatrix[_]=L.matrix,P.castShadow){let W=e.get(P);W.shadowIntensity=L.intensity,W.shadowBias=L.bias,W.shadowNormalBias=L.normalBias,W.shadowRadius=L.radius,W.shadowMapSize=L.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=I,x++}_++}else if(P.isRectAreaLight){let D=t.get(P);D.color.copy(U).multiplyScalar(B),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=D,S++}else if(P.isPointLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let L=P.shadow,W=e.get(P);W.shadowIntensity=L.intensity,W.shadowBias=L.bias,W.shadowNormalBias=L.normalBias,W.shadowRadius=L.radius,W.shadowMapSize=L.mapSize,W.shadowCameraNear=L.camera.near,W.shadowCameraFar=L.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=I,i.pointShadowMatrix[p]=P.shadow.matrix,w++}i.point[p]=D,p++}else if(P.isHemisphereLight){let D=t.get(P);D.skyColor.copy(P.color).multiplyScalar(B),D.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[M]=D,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=m;let z=i.hash;(z.sunLength!==g||z.directionalLength!==f||z.pointLength!==p||z.spotLength!==_||z.rectAreaLength!==S||z.hemiLength!==M||z.numSunShadows!==d||z.numDirectionalShadows!==v||z.numPointShadows!==w||z.numSpotShadows!==x||z.numSpotMaps!==b)&&(i.sun.length=g,i.directional.length=f,i.spot.length=_,i.rectArea.length=S,i.point.length=p,i.hemi.length=M,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-k,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=k,z.sunLength=g,z.directionalLength=f,z.pointLength=p,z.spotLength=_,z.rectAreaLength=S,z.hemiLength=M,z.numSunShadows=d,z.numDirectionalShadows=v,z.numPointShadows=w,z.numSpotShadows=x,z.numSpotMaps=b,i.version=Vg++)}function l(h,c){let u=0,m=0,g=0,d=0,y=0,f=0,p=c.matrixWorldInverse;for(let _=0,S=h.length;_<S;_++){let M=h[_];if(M.isSunLight){let v=i.sun[u];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let v=i.directional[m];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(M.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(M.isRectAreaLight){let v=i.rectArea[y];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let v=i.point[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),g++}else if(M.isHemisphereLight){let v=i.hemi[f];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:i}}function ou(n){let t=new Hg(n),e=[],i=[],s=[];function r(u){c.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,m)=>u.priority-m.priority||u.id-m.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function jg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ou(n),t.set(s,[o])):r>=a.length?(o=new ou(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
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
}`,Kg=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Yg=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],lu=new be,tr=new j,Kl=new j;function Zg(n,t,e){let i=new Ji,s=new Gt,r=new Gt,a=new de,o=new Qr,l=new ta,h={},c=e.maxTextureSize,u={[Fe]:Be,[Be]:Fe,[Re]:Re},m=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Xg,fragmentShader:qg}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let d=new ye;d.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pe(d,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let p=this.type;this.render=function(w,x,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===oh&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let k=n.getRenderTarget(),z=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ln),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=p!==this.type;P&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=w.length;U<B;U++){let X=w[U],I=X.shadow;if(I===void 0){Xt("WebGLShadowMap:",X,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let D=I.getFrameExtents();s.multiply(D),r.copy(I.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/D.x),s.x=r.x*D.x,I.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/D.y),s.y=r.y*D.y,I.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=L,I.map===null||P===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===hs){if(X.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Le(s.x,s.y,{format:mi,type:Qe,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),I.map.texture.name=X.name+".shadowMap",I.map.depthTexture=new Qi(s.x,s.y,Xe),I.map.depthTexture.name=X.name+".shadowMapDepth",I.map.depthTexture.format=Li,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=oe,I.map.depthTexture.magFilter=oe}else X.isPointLight?(I.map=new ir(s.x),I.map.depthTexture=new Us(s.x,zi)):(I.map=new Le(s.x,s.y),I.map.depthTexture=new Qi(s.x,s.y,zi)),I.map.depthTexture.name=X.name+".shadowMap",I.map.depthTexture.format=Li,this.type===Ws?(I.map.depthTexture.compareFunction=L?Ll:Il,I.map.depthTexture.minFilter=Ce,I.map.depthTexture.magFilter=Ce):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=oe,I.map.depthTexture.magFilter=oe);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let W=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();X.isPointLight!==!0&&I.updateMatrices(X,b);let Z=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:b.layers;for(let V=0;V<W;V++){let J=I.getCamera(V);if(X.isPointLight){let N=I.camera,K=I.matrix,tt=X.distance||N.far;tt!==N.far&&(N.far=tt,N.updateProjectionMatrix()),tr.setFromMatrixPosition(X.matrixWorld),N.position.copy(tr),Kl.copy(N.position),Kl.add(Kg[V]),N.up.copy(Yg[V]),N.lookAt(Kl),N.updateMatrixWorld(),K.makeTranslation(-tr.x,-tr.y,-tr.z),lu.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),I._frustum.setFromProjectionMatrix(lu,N.coordinateSystem,N.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,V),n.clear();else{V===0&&(n.setRenderTarget(I.map),n.clear());let N=I.getViewport(V);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),C.viewport(a)}i=I.getFrustum(V),M(x,b,J,X,Z,this.type)}I.isPointLightShadow!==!0&&this.type===hs&&_(I,b),I.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(k,z,E)};function _(w,x){let b=t.update(y);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new Le(s.x,s.y,{format:mi,type:Qe}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),m.uniforms.shadow_pass.value=w.map.depthTexture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,b,m,y,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,b,g,y,null)}function S(w,x,b,k){let z=null,E=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)z=E;else if(z=b.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=z.uuid,P=x.uuid,U=h[C];U===void 0&&(U={},h[C]=U);let B=U[P];B===void 0&&(B=z.clone(),U[P]=B,x.addEventListener("dispose",v)),z=B}if(z.visible=x.visible,z.wireframe=x.wireframe,k===hs?z.side=x.shadowSide!==null?x.shadowSide:x.side:z.side=x.shadowSide!==null?x.shadowSide:u[x.side],z.alphaMap=x.alphaMap,z.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,z.map=x.map,z.clipShadows=x.clipShadows,z.clippingPlanes=x.clippingPlanes,z.clipIntersection=x.clipIntersection,z.displacementMap=x.displacementMap,z.displacementScale=x.displacementScale,z.displacementBias=x.displacementBias,z.wireframeLinewidth=x.wireframeLinewidth,z.linewidth=x.linewidth,b.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let C=n.properties.get(z);C.light=b}return z}function M(w,x,b,k,z,E){if(w.visible===!1)return;if(w.layers.test(z)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===hs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let U=t.update(w),B=w.material;if(Array.isArray(B)){let X=U.groups;for(let I=0,D=X.length;I<D;I++){let L=X[I],W=B[L.materialIndex];if(W&&W.visible){let Z=S(w,W,k,E);w.onBeforeShadow(n,w,x,b,U,Z,L),n.renderBufferDirect(b,null,U,Z,w,L),w.onAfterShadow(n,w,x,b,U,Z,L)}}}else if(B.visible){let X=S(w,B,k,E);w.onBeforeShadow(n,w,x,b,U,X,null),n.renderBufferDirect(b,null,U,X,w,null),w.onAfterShadow(n,w,x,b,U,X,null)}}let P=w.children;for(let U=0,B=P.length;U<B;U++)M(P[U],x,b,k,z,E)}function v(w){w.target.removeEventListener("dispose",v);for(let b in h){let k=h[b],z=w.target.uuid;z in k&&(k[z].dispose(),delete k[z])}}}function $g(n,t){function e(){let O=!1,lt=new de,mt=null,xt=new de(0,0,0,0);return{setMask:function(bt){mt!==bt&&!O&&(n.colorMask(bt,bt,bt,bt),mt=bt)},setLocked:function(bt){O=bt},setClear:function(bt,St,Vt,gt,Zt){Zt===!0&&(bt*=gt,St*=gt,Vt*=gt),lt.set(bt,St,Vt,gt),xt.equals(lt)===!1&&(n.clearColor(bt,St,Vt,gt),xt.copy(lt))},reset:function(){O=!1,mt=null,xt.set(-1,0,0,0)}}}function i(){let O=!1,lt=!1,mt=null,xt=null,bt=null;return{setReversed:function(St){if(lt!==St){let Vt=t.get("EXT_clip_control");St?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),lt=St;let gt=bt;bt=null,this.setClear(gt)}},getReversed:function(){return lt},setTest:function(St){St?Q(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(St){mt!==St&&!O&&(n.depthMask(St),mt=St)},setFunc:function(St){if(lt&&(St=Oh[St]),xt!==St){switch(St){case Fr:n.depthFunc(n.NEVER);break;case Br:n.depthFunc(n.ALWAYS);break;case Gr:n.depthFunc(n.LESS);break;case $i:n.depthFunc(n.LEQUAL);break;case Vr:n.depthFunc(n.EQUAL);break;case Wr:n.depthFunc(n.GEQUAL);break;case es:n.depthFunc(n.GREATER);break;case Hr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=St}},setLocked:function(St){O=St},setClear:function(St){bt!==St&&(bt=St,lt&&(St=1-St),n.clearDepth(St))},reset:function(){O=!1,mt=null,xt=null,bt=null,lt=!1}}}function s(){let O=!1,lt=null,mt=null,xt=null,bt=null,St=null,Vt=null,gt=null,Zt=null;return{setTest:function(Ut){O||(Ut?Q(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(Ut){lt!==Ut&&!O&&(n.stencilMask(Ut),lt=Ut)},setFunc:function(Ut,zt,$t){(mt!==Ut||xt!==zt||bt!==$t)&&(n.stencilFunc(Ut,zt,$t),mt=Ut,xt=zt,bt=$t)},setOp:function(Ut,zt,$t){(St!==Ut||Vt!==zt||gt!==$t)&&(n.stencilOp(Ut,zt,$t),St=Ut,Vt=zt,gt=$t)},setLocked:function(Ut){O=Ut},setClear:function(Ut){Zt!==Ut&&(n.clearStencil(Ut),Zt=Ut)},reset:function(){O=!1,lt=null,mt=null,xt=null,bt=null,St=null,Vt=null,gt=null,Zt=null}}}let r=new e,a=new i,o=new s,l={},h=new WeakMap,c={},u={},m={},g=new WeakMap,d=[],y=null,f=!1,p=null,_=null,S=null,M=null,v=null,w=null,x=null,b=new te(0,0,0),k=0,z=!1,E=null,C=null,P=null,U=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,D=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(L)[1]),I=D>=1):L.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),I=D>=2);let W=null,Z={},V=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),N=new de().fromArray(V),K=new de().fromArray(J);function tt(O,lt,mt,xt){let bt=new Uint8Array(4),St=n.createTexture();n.bindTexture(O,St),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<mt;Vt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(lt+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return St}let ut={};ut[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),ut[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ut[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc($i),Lt(!1),ne(dl),Q(n.CULL_FACE),ft(Ln);function Q(O){c[O]!==!0&&(n.enable(O),c[O]=!0)}function st(O){c[O]!==!1&&(n.disable(O),c[O]=!1)}function kt(O,lt){return O===n.FRAMEBUFFER?m[n.DRAW_FRAMEBUFFER]===lt&&m[n.READ_FRAMEBUFFER]===lt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,lt),m[n.DRAW_FRAMEBUFFER]=lt,m[n.READ_FRAMEBUFFER]=lt,!0):m[O]===lt?!1:(n.bindFramebuffer(O,lt),m[O]=lt,!0)}function H(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),m[O]||null}function et(O,lt){let mt=d,xt=!1;if(O){mt=g.get(lt),mt===void 0&&(mt=[],g.set(lt,mt));let bt=O.textures;if(mt.length!==bt.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Vt=bt.length;St<Vt;St++)mt[St]=n.COLOR_ATTACHMENT0+St;mt.length=bt.length,xt=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,xt=!0);xt&&n.drawBuffers(mt)}function rt(O){return y!==O?(n.useProgram(O),y=O,!0):!1}let yt={[Si]:n.FUNC_ADD,[lh]:n.FUNC_SUBTRACT,[ch]:n.FUNC_REVERSE_SUBTRACT};yt[hh]=n.MIN,yt[pa]=n.MAX;let Pt={[ma]:n.ZERO,[hi]:n.ONE,[uh]:n.SRC_COLOR,[ds]:n.SRC_ALPHA,[yh]:n.SRC_ALPHA_SATURATE,[mh]:n.DST_COLOR,[fh]:n.DST_ALPHA,[dh]:n.ONE_MINUS_SRC_COLOR,[Dn]:n.ONE_MINUS_SRC_ALPHA,[gh]:n.ONE_MINUS_DST_COLOR,[ph]:n.ONE_MINUS_DST_ALPHA,[xh]:n.CONSTANT_COLOR,[_h]:n.ONE_MINUS_CONSTANT_COLOR,[vh]:n.CONSTANT_ALPHA,[wh]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(O,lt,mt,xt,bt,St,Vt,gt,Zt,Ut){if(O===Ln){f===!0&&(st(n.BLEND),f=!1);return}if(f===!1&&(Q(n.BLEND),f=!0),O!==gn){if(O!==p||Ut!==z){if((_!==Si||v!==Si)&&(n.blendEquation(n.FUNC_ADD),_=Si,v=Si),Ut)switch(O){case us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fl:n.blendFunc(n.ONE,n.ONE);break;case pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ml:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",O);break}else switch(O){case us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pl:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",O);break}S=null,M=null,w=null,x=null,b.set(0,0,0),k=0,p=O,z=Ut}return}bt=bt||lt,St=St||mt,Vt=Vt||xt,(lt!==_||bt!==v)&&(n.blendEquationSeparate(yt[lt],yt[bt]),_=lt,v=bt),(mt!==S||xt!==M||St!==w||Vt!==x)&&(n.blendFuncSeparate(Pt[mt],Pt[xt],Pt[St],Pt[Vt]),S=mt,M=xt,w=St,x=Vt),(gt.equals(b)===!1||Zt!==k)&&(n.blendColor(gt.r,gt.g,gt.b,Zt),b.copy(gt),k=Zt),p=O,z=!1}function Yt(O,lt){O.side===Re?st(n.CULL_FACE):Q(n.CULL_FACE);let mt=O.side===Be;lt&&(mt=!mt),Lt(mt),O.blending===us&&O.transparent===!1?ft(Ln):ft(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let xt=O.stencilWrite;o.setTest(xt),xt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),me(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(O){E!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),E=O)}function ne(O){O!==rh?(Q(n.CULL_FACE),O!==C&&(O===dl?n.cullFace(n.BACK):O===ah?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),C=O}function Qt(O){O!==P&&(I&&n.lineWidth(O),P=O)}function me(O,lt,mt){O?(Q(n.POLYGON_OFFSET_FILL),(U!==lt||B!==mt)&&(U=lt,B=mt,a.getReversed()&&(lt=-lt,mt=-mt),n.polygonOffset(lt,mt))):st(n.POLYGON_OFFSET_FILL)}function Ye(O){O?Q(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function Tt(O){O===void 0&&(O=n.TEXTURE0+X-1),W!==O&&(n.activeTexture(O),W=O)}function F(O,lt,mt){mt===void 0&&(W===null?mt=n.TEXTURE0+X-1:mt=W);let xt=Z[mt];xt===void 0&&(xt={type:void 0,texture:void 0},Z[mt]=xt),(xt.type!==O||xt.texture!==lt)&&(W!==mt&&(n.activeTexture(mt),W=mt),n.bindTexture(O,lt||ut[O]),xt.type=O,xt.texture=lt)}function qt(){let O=Z[W];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ht(){try{n.compressedTexImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function Ct(){try{n.compressedTexImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function pt(){try{n.texSubImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function ie(){try{n.texSubImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function Rt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function R(){try{n.texStorage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function A(){try{n.texStorage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function q(){try{n.texImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function at(){try{n.texImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function nt(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function dt(O,lt){u[O]!==lt&&(n.pixelStorei(O,lt),u[O]=lt)}function ht(O){N.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),N.copy(O))}function ot(O){K.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function ct(O,lt){let mt=h.get(lt);mt===void 0&&(mt=new WeakMap,h.set(lt,mt));let xt=mt.get(O);xt===void 0&&(xt=n.getUniformBlockIndex(lt,O.name),n.uniformBlockBinding(lt,xt,xt),mt.set(O,xt))}function _t(O,lt,mt){let bt=h.get(lt).get(O);l[bt]!==mt&&(n.bindBufferBase(n.UNIFORM_BUFFER,bt,mt),l[bt]=mt)}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},u={},W=null,Z={},m={},l={},g=new WeakMap,d=[],y=null,f=!1,p=null,_=null,S=null,M=null,v=null,w=null,x=null,b=new te(0,0,0),k=0,z=!1,E=null,C=null,P=null,U=null,B=null,N.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:st,bindFramebuffer:kt,getBoundFramebuffer:H,drawBuffers:et,useProgram:rt,setBlending:ft,setMaterial:Yt,setFlipSided:Lt,setCullFace:ne,setLineWidth:Qt,setPolygonOffset:me,setScissorTest:Ye,activeTexture:Tt,bindTexture:F,unbindTexture:qt,compressedTexImage2D:Ht,compressedTexImage3D:Ct,texImage2D:q,texImage3D:at,pixelStorei:dt,getParameter:nt,updateUBOMapping:ct,uniformBlockBinding:_t,texStorage2D:R,texStorage3D:A,texSubImage2D:pt,texSubImage3D:ie,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ft,scissor:ht,viewport:ot,reset:It}}function Jg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Gt,c=new WeakMap,u=new Set,m,g=new WeakMap,d=new Set,y=new FinalizationRegistry(R=>d.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,A){return f?new OffscreenCanvas(R,A):Rs("canvas")}function _(R,A,q){let at=1,nt=Ft(R);if((nt.width>q||nt.height>q)&&(at=q/Math.max(nt.width,nt.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(at*nt.width),ht=Math.floor(at*nt.height);m===void 0&&(m=p(dt,ht));let ot=A?p(dt,ht):m;return ot.width=dt,ot.height=ht,ot.getContext("2d").drawImage(R,0,0,dt,ht),Xt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+dt+"x"+ht+")."),ot}else return"data"in R&&Xt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function S(R){return R.type===Xe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,A,q,at,nt,dt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ht;at&&(ht=t.get("EXT_texture_norm16"),ht||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=A;if(A===n.RED&&(q===n.FLOAT&&(ot=n.R32F),q===n.HALF_FLOAT&&(ot=n.R16F),q===n.UNSIGNED_BYTE&&(ot=n.R8),q===n.UNSIGNED_SHORT&&ht&&(ot=ht.R16_EXT),q===n.SHORT&&ht&&(ot=ht.R16_SNORM_EXT)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ot=n.R8UI),q===n.UNSIGNED_SHORT&&(ot=n.R16UI),q===n.UNSIGNED_INT&&(ot=n.R32UI),q===n.BYTE&&(ot=n.R8I),q===n.SHORT&&(ot=n.R16I),q===n.INT&&(ot=n.R32I)),A===n.RG&&(q===n.FLOAT&&(ot=n.RG32F),q===n.HALF_FLOAT&&(ot=n.RG16F),q===n.UNSIGNED_BYTE&&(ot=n.RG8),q===n.UNSIGNED_SHORT&&ht&&(ot=ht.RG16_EXT),q===n.SHORT&&ht&&(ot=ht.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ot=n.RG8UI),q===n.UNSIGNED_SHORT&&(ot=n.RG16UI),q===n.UNSIGNED_INT&&(ot=n.RG32UI),q===n.BYTE&&(ot=n.RG8I),q===n.SHORT&&(ot=n.RG16I),q===n.INT&&(ot=n.RG32I)),A===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),q===n.UNSIGNED_INT&&(ot=n.RGB32UI),q===n.BYTE&&(ot=n.RGB8I),q===n.SHORT&&(ot=n.RGB16I),q===n.INT&&(ot=n.RGB32I)),A===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),q===n.UNSIGNED_INT&&(ot=n.RGBA32UI),q===n.BYTE&&(ot=n.RGBA8I),q===n.SHORT&&(ot=n.RGBA16I),q===n.INT&&(ot=n.RGBA32I)),A===n.RGB&&(q===n.UNSIGNED_SHORT&&ht&&(ot=ht.RGB16_EXT),q===n.SHORT&&ht&&(ot=ht.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),A===n.RGBA){let ct=dt?ks:re.getTransfer(nt);q===n.FLOAT&&(ot=n.RGBA32F),q===n.HALF_FLOAT&&(ot=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ot=ct===fe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&ht&&(ot=ht.RGBA16_EXT),q===n.SHORT&&ht&&(ot=ht.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function x(R,A){let q;return R?A===null||A===zi||A===Nn?q=n.DEPTH24_STENCIL8:A===Xe?q=n.DEPTH32F_STENCIL8:A===fs&&(q=n.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zi||A===Nn?q=n.DEPTH_COMPONENT24:A===Xe?q=n.DEPTH_COMPONENT32F:A===fs&&(q=n.DEPTH_COMPONENT16),q}function b(R,A){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==oe&&R.minFilter!==Ce?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function k(R){let A=new WeakRef(R);i.get(R).__ref=A,d.add(A),y.register(R,A,A)}function z(R){let A=i.get(R).__ref;A!==void 0&&(d.delete(A),y.unregister(A))}function E(R){P(R.target)}function C(R){U(R.target)}function P(R){R.removeEventListener("dispose",E),z(R),X(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&u.delete(R)}function U(R){R.removeEventListener("dispose",C),z(R),D(R)}function B(){for(let R of d){let A=R.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):P(A))}d.clear(),u.clear()}function X(R){let A=i.get(R);if(A.__webglInit===void 0)return;let q=R.source,at=g.get(q);if(at){let nt=at[A.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&I(R),Object.keys(at).length===0&&g.delete(q)}i.remove(R)}function I(R){let A=i.get(R);n.deleteTexture(A.__webglTexture);let q=R.source,at=g.get(q);delete at[A.__cacheKey],a.memory.textures--}function D(R){let A=i.get(R);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&P(q),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(A.__webglFramebuffer[nt]))for(let dt=0;dt<A.__webglFramebuffer[nt].length;dt++)n.deleteFramebuffer(A.__webglFramebuffer[nt][dt]);else n.deleteFramebuffer(A.__webglFramebuffer[nt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[nt])}else{if(Array.isArray(A.__webglFramebuffer))for(let nt=0;nt<A.__webglFramebuffer.length;nt++)n.deleteFramebuffer(A.__webglFramebuffer[nt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let nt=0;nt<A.__webglColorRenderbuffer.length;nt++)A.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[nt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let at=R.textures;for(let nt=0,dt=at.length;nt<dt;nt++){let ht=i.get(at[nt]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(at[nt])}i.remove(R)}let L=0;function W(){L=0}function Z(){return L}function V(R){L=R}function J(){let R=L;return R>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function N(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.mipmapsAutoUpdate),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function K(R,A){let q=i.get(R);if(R.isVideoTexture&&ie(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let at=R.image;if(at===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(q,R,A);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function tt(R,A){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){ft(q,R,A);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function ut(R,A){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){ft(q,R,A);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function Q(R,A){let q=i.get(R);if(R.version>0&&q.__version!==R.version){Yt(q,R,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}let st={[is]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[jr]:n.MIRRORED_REPEAT},kt={[oe]:n.NEAREST,[ga]:n.NEAREST_MIPMAP_NEAREST,[Sl]:n.NEAREST_MIPMAP_LINEAR,[Ce]:n.LINEAR,[Sh]:n.LINEAR_MIPMAP_NEAREST,[en]:n.LINEAR_MIPMAP_LINEAR},H={[Eh]:n.NEVER,[Dl]:n.ALWAYS,[kh]:n.LESS,[Il]:n.LEQUAL,[Ch]:n.EQUAL,[Ll]:n.GEQUAL,[Rh]:n.GREATER,[Ph]:n.NOTEQUAL};function et(R,A){let q=A.magFilter,at=A.minFilter;if(A.type===Xe&&A.format!==Li&&A.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((q!==oe||at!==oe&&at!==ga)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=oe,at=at!==oe&&at!==Ce&&A.mipmaps.length>0?ga:oe),n.texParameteri(R,n.TEXTURE_WRAP_S,st[A.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,st[A.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,st[A.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,kt[q]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,kt[at]),A.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===oe||A.minFilter!==Sl&&A.minFilter!==en||A.type===Xe&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function rt(R,A){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",E),k(A));let at=A.source,nt=g.get(at);nt===void 0&&(nt={},g.set(at,nt));let dt=N(A);if(dt!==R.__cacheKey){nt[dt]===void 0&&(nt[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),nt[dt].usedTimes++;let ht=nt[R.__cacheKey];ht!==void 0&&(nt[R.__cacheKey].usedTimes--,ht.usedTimes===0&&I(A)),R.__cacheKey=dt,R.__webglTexture=nt[dt].texture}return q}function yt(R,A,q){return Math.floor(Math.floor(R/q)/A)}function Pt(R,A,q,at){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,q,at,A.data);else{dt.sort((It,O)=>It.start-O.start);let ht=0;for(let It=1;It<dt.length;It++){let O=dt[ht],lt=dt[It],mt=O.start+O.count,xt=yt(lt.start,A.width,4),bt=yt(O.start,A.width,4);lt.start<=mt+1&&xt===bt&&yt(lt.start+lt.count-1,A.width,4)===xt?O.count=Math.max(O.count,lt.start+lt.count-O.start):(++ht,dt[ht]=lt)}dt.length=ht+1;let ot=e.getParameter(n.UNPACK_ROW_LENGTH),ct=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let It=0,O=dt.length;It<O;It++){let lt=dt[It],mt=Math.floor(lt.start/4),xt=Math.ceil(lt.count/4),bt=mt%A.width,St=Math.floor(mt/A.width),Vt=xt,gt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,St),e.texSubImage2D(n.TEXTURE_2D,0,bt,St,Vt,gt,q,at,A.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ot),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function ft(R,A,q){let at=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(at=n.TEXTURE_3D);let nt=rt(R,A),dt=A.source;e.bindTexture(at,R.__webglTexture,n.TEXTURE0+q);let ht=i.get(dt);if(dt.version!==ht.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let gt=re.getPrimaries(re.workingColorSpace),Zt=A.colorSpace===nn?null:re.getPrimaries(A.colorSpace),Ut=A.colorSpace===nn||gt===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let ct=_(A.image,!1,s.maxTextureSize);ct=Rt(A,ct);let _t=r.convert(A.format,A.colorSpace),It=r.convert(A.type),O=w(A.internalFormat,_t,It,A.normalized,A.colorSpace,A.isVideoTexture);et(at,A);let lt,mt=A.mipmaps,xt=A.isVideoTexture!==!0,bt=ht.__version===void 0||nt===!0,St=dt.dataReady,Vt=b(A,ct);if(A.isDepthTexture)O=x(A.format===Fi,A.type),bt&&(xt?e.texStorage2D(n.TEXTURE_2D,1,O,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,O,ct.width,ct.height,0,_t,It,null));else if(A.isDataTexture)if(mt.length>0){xt&&bt&&e.texStorage2D(n.TEXTURE_2D,Vt,O,mt[0].width,mt[0].height);for(let gt=0,Zt=mt.length;gt<Zt;gt++)lt=mt[gt],xt?St&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,lt.width,lt.height,_t,It,lt.data):e.texImage2D(n.TEXTURE_2D,gt,O,lt.width,lt.height,0,_t,It,lt.data);A.generateMipmaps=!1}else xt?(bt&&e.texStorage2D(n.TEXTURE_2D,Vt,O,ct.width,ct.height),St&&Pt(A,ct,_t,It)):e.texImage2D(n.TEXTURE_2D,0,O,ct.width,ct.height,0,_t,It,ct.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){xt&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,O,mt[0].width,mt[0].height,ct.depth);for(let gt=0,Zt=mt.length;gt<Zt;gt++)if(lt=mt[gt],A.format!==Pe)if(_t!==null)if(xt){if(St)if(A.layerUpdates.size>0){let Ut=Gl(lt.width,lt.height,A.format,A.type);for(let zt of A.layerUpdates){let $t=lt.data.subarray(zt*Ut/lt.data.BYTES_PER_ELEMENT,(zt+1)*Ut/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,zt,lt.width,lt.height,1,_t,$t)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,lt.width,lt.height,ct.depth,_t,lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,O,lt.width,lt.height,ct.depth,0,lt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,lt.width,lt.height,ct.depth,_t,It,lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,O,lt.width,lt.height,ct.depth,0,_t,It,lt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{xt&&bt&&e.texStorage2D(n.TEXTURE_2D,Vt,O,mt[0].width,mt[0].height);for(let gt=0,Zt=mt.length;gt<Zt;gt++)lt=mt[gt],A.format!==Pe?_t!==null?xt?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,lt.width,lt.height,_t,lt.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,O,lt.width,lt.height,0,lt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?St&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,lt.width,lt.height,_t,It,lt.data):e.texImage2D(n.TEXTURE_2D,gt,O,lt.width,lt.height,0,_t,It,lt.data)}else if(A.isDataArrayTexture)if(xt){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,O,ct.width,ct.height,ct.depth),St)if(A.layerUpdates.size>0){let gt=Gl(ct.width,ct.height,A.format,A.type);for(let Zt of A.layerUpdates){let Ut=ct.data.subarray(Zt*gt/ct.data.BYTES_PER_ELEMENT,(Zt+1)*gt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,ct.width,ct.height,1,_t,It,Ut)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,_t,It,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,ct.width,ct.height,ct.depth,0,_t,It,ct.data);else if(A.isData3DTexture)xt?(bt&&e.texStorage3D(n.TEXTURE_3D,Vt,O,ct.width,ct.height,ct.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,_t,It,ct.data)):e.texImage3D(n.TEXTURE_3D,0,O,ct.width,ct.height,ct.depth,0,_t,It,ct.data);else if(A.isFramebufferTexture){if(bt)if(xt)e.texStorage2D(n.TEXTURE_2D,Vt,O,ct.width,ct.height);else{let gt=ct.width,Zt=ct.height;for(let Ut=0;Ut<Vt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,O,gt,Zt,0,_t,It,null),gt>>=1,Zt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let gt=n.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==gt){gt.appendChild(ct),u.add(A),gt.onpaint=$t=>{let Ee=$t.changedElements;for(let yi of u)Ee.includes(yi.image)&&(yi.needsUpdate=!0)},gt.requestPaint();return}let Zt;try{Zt=gt.getElementImageDefaultSize(ct)}catch($t){if($t.name!=="InvalidStateError")throw $t;gt.requestPaint();return}let Ut=Math.ceil(Zt.width),zt=Math.ceil(Zt.height);if(Ut===0||zt===0)return;(bt||R.__width!==Ut||R.__height!==zt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,zt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ut,R.__height=zt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ct,{width:Ut,height:zt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(xt&&bt){let gt=Ft(mt[0]);e.texStorage2D(n.TEXTURE_2D,Vt,O,gt.width,gt.height)}for(let gt=0,Zt=mt.length;gt<Zt;gt++)lt=mt[gt],xt?St&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,_t,It,lt):e.texImage2D(n.TEXTURE_2D,gt,O,_t,It,lt);A.generateMipmaps=!1}else if(xt){if(bt){let gt=Ft(ct);e.texStorage2D(n.TEXTURE_2D,Vt,O,gt.width,gt.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,It,ct)}else e.texImage2D(n.TEXTURE_2D,0,O,_t,It,ct);S(A)&&A.mipmapsAutoUpdate===!0&&M(at),ht.__version=dt.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Yt(R,A,q){if(A.image.length!==6)return;let at=rt(R,A),nt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let dt=i.get(nt);if(nt.version!==dt.__version||at===!0){e.activeTexture(n.TEXTURE0+q);let ht=re.getPrimaries(re.workingColorSpace),ot=A.colorSpace===nn?null:re.getPrimaries(A.colorSpace),ct=A.colorSpace===nn||ht===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let _t=A.isCompressedTexture||A.image[0].isCompressedTexture,It=A.image[0]&&A.image[0].isDataTexture,O=[];for(let zt=0;zt<6;zt++)!_t&&!It?O[zt]=_(A.image[zt],!0,s.maxCubemapSize):O[zt]=It?A.image[zt].image:A.image[zt],O[zt]=Rt(A,O[zt]);let lt=O[0],mt=r.convert(A.format,A.colorSpace),xt=r.convert(A.type),bt=w(A.internalFormat,mt,xt,A.normalized,A.colorSpace),St=A.isVideoTexture!==!0,Vt=dt.__version===void 0||at===!0,gt=nt.dataReady,Zt=b(A,lt);et(n.TEXTURE_CUBE_MAP,A);let Ut;if(A.isDepthTexture){if(bt=x(A.format===Fi,A.type),Vt)if(St)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,bt,lt.width,lt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,bt,lt.width,lt.height,0,mt,xt,null)}else if(_t){St&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,bt,lt.width,lt.height);for(let zt=0;zt<6;zt++){Ut=O[zt].mipmaps;for(let $t=0;$t<Ut.length;$t++){let Ee=Ut[$t];A.format!==Pe?mt!==null?St?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,$t,0,0,Ee.width,Ee.height,mt,Ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,$t,bt,Ee.width,Ee.height,0,Ee.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,$t,0,0,Ee.width,Ee.height,mt,xt,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,$t,bt,Ee.width,Ee.height,0,mt,xt,Ee.data)}}}else{if(Ut=A.mipmaps,St&&Vt){Ut.length>0&&Zt++;let zt=Ft(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,bt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(It){St?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,O[zt].width,O[zt].height,mt,xt,O[zt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,bt,O[zt].width,O[zt].height,0,mt,xt,O[zt].data);for(let $t=0;$t<Ut.length;$t++){let yi=Ut[$t].image[zt].image;St?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,$t+1,0,0,yi.width,yi.height,mt,xt,yi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,$t+1,bt,yi.width,yi.height,0,mt,xt,yi.data)}}else{St?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,mt,xt,O[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,bt,mt,xt,O[zt]);for(let $t=0;$t<Ut.length;$t++){let Ee=Ut[$t];St?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,$t+1,0,0,mt,xt,Ee.image[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,$t+1,bt,mt,xt,Ee.image[zt])}}}S(A)&&A.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),dt.__version=nt.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Lt(R,A,q,at,nt,dt){let ht=r.convert(q.format,q.colorSpace),ot=r.convert(q.type),ct=w(q.internalFormat,ht,ot,q.normalized,q.colorSpace),_t=i.get(A),It=i.get(q);if(It.__renderTarget=A,!_t.__hasExternalTextures){let O=Math.max(1,A.width>>dt),lt=Math.max(1,A.height>>dt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,dt,ct,O,lt,A.depth,0,ht,ot,null):e.texImage2D(nt,dt,ct,O,lt,0,ht,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),pt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,nt,It.__webglTexture,0,Ct(A)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,nt,It.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(R,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),A.depthBuffer){let at=A.depthTexture,nt=at&&at.isDepthTexture?at.type:null,dt=x(A.stencilBuffer,nt),ht=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(A),dt,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(A),dt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,dt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,R)}else{let at=A.textures;for(let nt=0;nt<at.length;nt++){let dt=at[nt],ht=r.convert(dt.format,dt.colorSpace),ot=r.convert(dt.type),ct=w(dt.internalFormat,ht,ot,dt.normalized,dt.colorSpace);pt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(A),ct,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(A),ct,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ct,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qt(R,A,q){let at=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(A.depthTexture);nt.__renderTarget=A;let dt=at?A.depthTexture.image[0]:A.depthTexture.image;(!nt.__webglTexture||dt.width!==A.width||dt.height!==A.height)&&(dt.width=A.width,dt.height=A.height,A.depthTexture.needsUpdate=!0),at?Q(A.depthTexture,0):K(A.depthTexture,0);let ht=nt.__webglTexture,ot=Ct(A),ct=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,_t=A.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Li)pt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,ct,ht,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,_t,ct,ht,0);else if(A.depthTexture.format===Fi)pt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,ct,ht,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,_t,ct,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(R){let A=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),at){let nt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,at.removeEventListener("dispose",nt)};at.addEventListener("dispose",nt),A.__depthDisposeCallback=nt}A.__boundDepthTexture=at}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let at=0;at<6;at++)Qt(A.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?Qt(A.__webglFramebuffer[0],R,0):Qt(A.__webglFramebuffer,R,0);else if(q){A.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[at]),A.__webglDepthbuffer[at]===void 0)A.__webglDepthbuffer[at]=n.createRenderbuffer(),ne(A.__webglDepthbuffer[at],R,!1);else{let nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ne(A.__webglDepthbuffer,R,!1);else{let nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(R,A,q){let at=i.get(R);A!==void 0&&Lt(at.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&me(R)}function Tt(R){let A=R.texture,q=i.get(R),at=i.get(A);R.addEventListener("dispose",C),k(R);let nt=R.textures,dt=R.isWebGLCubeRenderTarget===!0,ht=nt.length>1;if(ht||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=A.version,a.memory.textures++),dt){q.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(A.mipmaps.length>0){q.__webglFramebuffer[ot]=[];for(let ct=0;ct<A.mipmaps.length;ct++)q.__webglFramebuffer[ot][ct]=n.createFramebuffer()}else q.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let ot=0;ot<A.mipmaps.length;ot++)q.__webglFramebuffer[ot]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ht)for(let ot=0,ct=nt.length;ot<ct;ot++){let _t=i.get(nt[ot]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&pt(R)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ot=0;ot<nt.length;ot++){let ct=nt[ot];q.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ot]);let _t=r.convert(ct.format,ct.colorSpace),It=r.convert(ct.type),O=w(ct.internalFormat,_t,It,ct.normalized,ct.colorSpace,R.isXRRenderTarget===!0),lt=Ct(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,O,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,q.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),et(n.TEXTURE_CUBE_MAP,A);for(let ot=0;ot<6;ot++)if(A.mipmaps.length>0)for(let ct=0;ct<A.mipmaps.length;ct++)Lt(q.__webglFramebuffer[ot][ct],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct);else Lt(q.__webglFramebuffer[ot],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);S(A)?M(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let ot=0,ct=nt.length;ot<ct;ot++){let _t=nt[ot],It=i.get(_t),O=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,It.__webglTexture),et(O,_t),Lt(q.__webglFramebuffer,R,_t,n.COLOR_ATTACHMENT0+ot,O,0),S(_t)&&M(O)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,at.__webglTexture),et(ot,A),A.mipmaps.length>0)for(let ct=0;ct<A.mipmaps.length;ct++)Lt(q.__webglFramebuffer[ct],R,A,n.COLOR_ATTACHMENT0,ot,ct);else Lt(q.__webglFramebuffer,R,A,n.COLOR_ATTACHMENT0,ot,0);S(A)?M(ot):A.mipmaps.length>0&&n.texParameteri(ot,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&me(R)}function F(R){let A=R.textures;for(let q=0,at=A.length;q<at;q++){let nt=A[q];if(S(nt)&&nt.mipmapsAutoUpdate===!0){let dt=v(R),ht=i.get(nt).__webglTexture;e.bindTexture(dt,ht),M(dt),e.unbindTexture()}}}let qt=[];function Ht(R){if(R.samples>0){if(pt(R)===!1){let A=R.textures,q=R.width,at=R.height,nt=n.COLOR_BUFFER_BIT,dt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(R),ot=A.length>1;if(ot)for(let _t=0;_t<A.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let _t=0;_t<A.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[_t]);let It=i.get(A[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,q,at,0,0,q,at,nt,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&qt.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let _t=0;_t<A.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,ht.__webglColorRenderbuffer[_t]);let It=i.get(A[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let A=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ct(R){return Math.min(s.maxSamples,R.samples)}function pt(R){let A=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ie(R){let A=a.render.frame;c.get(R)!==A&&(c.set(R,A),R.update())}function Rt(R,A){let q=R.colorSpace,at=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Es&&q!==nn&&(re.getTransfer(q)===fe?(at!==Pe||nt!==Je)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",q)),A}function Ft(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=J,this.resetTextureUnits=W,this.getTextureUnits=Z,this.setTextureUnits=V,this.setTexture2D=K,this.setTexture2DArray=tt,this.setTexture3D=ut,this.setTextureCube=Q,this.rebindTextures=Ye,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=pt,this.dispose=B}function Qg(n,t){function e(i,s=nn){let r,a=re.getTransfer(s);if(i===Je)return n.UNSIGNED_BYTE;if(i===xa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_a)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===El)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zl)return n.BYTE;if(i===Al)return n.SHORT;if(i===fs)return n.UNSIGNED_SHORT;if(i===ya)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===Xe)return n.FLOAT;if(i===Qe)return n.HALF_FLOAT;if(i===kl)return n.ALPHA;if(i===Cl)return n.RGB;if(i===Pe)return n.RGBA;if(i===Li)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Rl)return n.RED;if(i===va)return n.RED_INTEGER;if(i===mi)return n.RG;if(i===wa)return n.RG_INTEGER;if(i===ba)return n.RGBA_INTEGER;if(i===qs||i===Ks||i===Ys||i===Zs)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ys)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ma||i===Sa||i===za||i===Aa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ta||i===Ea||i===ka||i===Ca||i===Ra||i===$s||i===Pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ta||i===Ea)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ka)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ca)return r.COMPRESSED_R11_EAC;if(i===Ra)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$s)return r.COMPRESSED_RG11_EAC;if(i===Pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ia||i===La||i===Da||i===Na||i===Oa||i===Ua||i===Fa||i===Ba||i===Ga||i===Va||i===Wa||i===Ha||i===ja||i===Xa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ia)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===La)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Da)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Na)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ua)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ba)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ga)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Va)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ha)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ja)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qa||i===Ka||i===Ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qa)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Za||i===$a||i===Js||i===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Za)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Js)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Nn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Fs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pi({vertexShader:ty,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends Di{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,m=null,g=null,d=null,y=typeof XRWebGLBinding<"u",f=new ic,p={},_=e.getContextAttributes(),S=null,M=null,v=[],w=[],x=new Gt,b=null,k=null,z=new $e;z.viewport=new de;let E=new $e;E.viewport=new de;let C=[z,E],P=new da,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let K=v[N];return K===void 0&&(K=new as,v[N]=K),K.getTargetRaySpace()},this.getControllerGrip=function(N){let K=v[N];return K===void 0&&(K=new as,v[N]=K),K.getGripSpace()},this.getHand=function(N){let K=v[N];return K===void 0&&(K=new as,v[N]=K),K.getHandSpace()};function X(N){let K=w.indexOf(N.inputSource);if(K===-1)return;let tt=v[K];tt!==void 0&&(tt.update(N.inputSource,N.frame,h||a),tt.dispatchEvent({type:N.type,data:N.inputSource}))}function I(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",D);for(let N=0;N<v.length;N++){let K=w[N];K!==null&&(w[N]=null,v[N].disconnect(K))}U=null,B=null,f.reset();for(let N in p)delete p[N];if(t.setRenderTarget(S),g=null,m=null,u=null,s=null,M=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),k!==null){let N=k.camera;N.fov=k.fov,N.zoom=k.zoom,N.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(N){h=N},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",I),s.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ut=null,Q=null;_.depth&&(Q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=_.stencil?Fi:Li,ut=_.stencil?Nn:zi);let st={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(st),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),M=new Le(m.textureWidth,m.textureHeight,{format:Pe,type:Je,depthTexture:new Qi(m.textureWidth,m.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Le(g.framebufferWidth,g.framebufferHeight,{format:Pe,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function D(N){for(let K=0;K<N.removed.length;K++){let tt=N.removed[K],ut=w.indexOf(tt);ut>=0&&(w[ut]=null,v[ut].disconnect(tt))}for(let K=0;K<N.added.length;K++){let tt=N.added[K],ut=w.indexOf(tt);if(ut===-1){for(let st=0;st<v.length;st++)if(st>=w.length){w.push(tt),ut=st;break}else if(w[st]===null){w[st]=tt,ut=st;break}if(ut===-1)break}let Q=v[ut];Q&&Q.connect(tt)}}function L(N,K){K===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(K.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let K=N.near,tt=N.far;f.texture!==null&&(f.depthNear>0&&(K=f.depthNear),f.depthFar>0&&(tt=f.depthFar)),P.near=E.near=z.near=K,P.far=E.far=z.far=tt,(U!==P.near||B!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,B=P.far),P.layers.mask=N.layers.mask|6,z.layers.mask=P.layers.mask&-5,E.layers.mask=P.layers.mask&-3;let ut=N.parent,Q=P.cameras;L(P,ut);for(let st=0;st<Q.length;st++)L(Q[st],ut);P.projectionMatrix.copy(z.projectionMatrix),P.projectionMatrixInverse.copy(z.projectionMatrixInverse),k===null&&N.isPerspectiveCamera&&(k={camera:N,fov:N.fov,zoom:N.zoom}),W(N,P,ut)};function W(N,K,tt){tt===null?N.matrix.copy(K.matrixWorld):(N.matrix.copy(tt.matrixWorld),N.matrix.invert(),N.matrix.multiply(K.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=qr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(m===null&&g===null))return l},this.setFoveation=function(N){l=N,m!==null&&(m.fixedFoveation=N),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=N)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(N){return p[N]};let Z=null;function V(N,K){if(c=K.getViewerPose(h||a),d=K,c!==null){let tt=c.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let ut=!1;tt.length!==P.cameras.length&&(P.cameras.length=0,ut=!0);for(let H=0;H<tt.length;H++){let et=tt[H],rt=null;if(g!==null)rt=g.getViewport(et);else{let Pt=u.getViewSubImage(m,et);rt=Pt.viewport,H===0&&(t.setRenderTargetTextures(M,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(M))}let yt=C[H];yt===void 0&&(yt=new $e,yt.layers.enable(H),yt.viewport=new de,C[H]=yt),yt.matrix.fromArray(et.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(et.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(rt.x,rt.y,rt.width,rt.height),H===0&&(P.matrix.copy(yt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ut===!0&&P.cameras.push(yt)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let H=u.getDepthInformation(tt[0]);H&&H.isValid&&H.texture&&f.init(H,s.renderState)}if(Q&&Q.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let H=0;H<tt.length;H++){let et=tt[H].camera;if(et){let rt=p[et];rt||(rt=new Fs,p[et]=rt);let yt=u.getCameraImage(et);rt.sourceTexture=yt}}}}for(let tt=0;tt<v.length;tt++){let ut=w[tt],Q=v[tt];ut!==null&&Q!==void 0&&Q.update(ut,K,h||a)}Z&&Z(N,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),d=null}let J=new cu;J.setAnimationLoop(V),this.setAnimationLoop=function(N){Z=N},this.dispose=function(){}}},iy=new be,_u=new Kt;_u.set(-1,0,0,0,1,0,0,0,1);function ny(n,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,Ul(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,_,S,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),u(f,p)):p.isMeshPhongMaterial?(r(f,p),c(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),m(f,p),p.isMeshPhysicalMaterial&&g(f,p,M)):p.isMeshMatcapMaterial?(r(f,p),d(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),y(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,_,S):p.isSpriteMaterial?h(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Be&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Be&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let _=t.get(p),S=_.envMap,M=_.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(_u),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,_,S){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*_,f.scale.value=S*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function m(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function g(f,p,_){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function d(f,p){p.matcap&&(f.matcap.value=p.matcap)}function y(f,p){let _=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sy(n,t,e,i){let s={},r={};function a(_,S){let M=S.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,S){let M=s[_.id];M===void 0&&(d(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",f));let v=S.program;i.updateUBOMapping(_,v);let w=t.render.frame;r[_.id]!==w&&(h(_),r[_.id]=w)}function l(_){let S=n.createBuffer(),M=_.__size,v=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,v),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function h(_){let S=s[_.id],M=_.uniforms,v=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,x=M.length;w<x;w++){let b=M[w];if(Array.isArray(b))for(let k=0,z=b.length;k<z;k++)c(b[k],w,k,v);else c(b,w,0,v)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(_,S,M,v){if(m(_,S,M,v)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let k=0;k<x.length;k++){let z=x[k],E=y(z,!0);u(z,_.__data,b),b+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function u(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function m(_,S,M,v){let w=_.value,x=S+"_"+M;if(Array.isArray(w)){v[x]===void 0&&(v[x]=[]);let b=v[x],k=!1;for(let z=0;z<w.length;z++)g(w[z],b,z)===!0&&(k=!0);return k}return g(w,v,x)}function g(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let v=S[M];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(v.equals(_)===!1)return v.copy(_),!0}}return!1}function d(_){let S=_.uniforms,M=0,v=16;for(let x=0,b=S.length;x<b;x++){let k=Array.isArray(S[x])?S[x]:[S[x]];for(let z=0,E=k.length;z<E;z++){let C=k[z],P=Array.isArray(C.value)?C.value:[C.value],U=Array.isArray(S[x])||Array.isArray(C.value),B=M;for(let I=0,D=P.length;I<D;I++){let L=P[I],W=y(L,U),Z=M%v,V=Z%W.boundary,J=Z+V;M+=V,J!==0&&v-J<W.storage&&(M+=v-J),I===0&&(B=M),M+=W.storage}let X=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new X((M-B)/Float32Array.BYTES_PER_ELEMENT),C.__offset=B}}let w=M%v;return w>0&&(M+=v-w),_.__size=M,_.__cache={},this}function y(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(_){let S=_.target;S.removeEventListener("dispose",f),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function ay(){return Bi===null&&(Bi=new ni(ry,16,16,mi,Qe),Bi.name="DFG_LUT",Bi.minFilter=Ce,Bi.magFilter=Ce,Bi.wrapS=Pi,Bi.wrapT=Pi,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var ao=class{constructor(t={}){let{canvas:e=Lh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1,outputBufferType:g=Je}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let y=g,f=new Set([ba,wa,va]),p=new Set([Je,zi,fs,Nn,xa,_a]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,w=null,x=[],b=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,E=!1,C=null,P=null,U=null,B=null;this._outputColorSpace=oi;let X=0,I=0,D=null,L=-1,W=null,Z=new de,V=new de,J=null,N=new te(0),K=0,tt=e.width,ut=e.height,Q=1,st=null,kt=null,H=new de(0,0,tt,ut),et=new de(0,0,tt,ut),rt=!1,yt=new Ji,Pt=new Jr,ft=!1,Yt=!1,Lt=new be,ne=new j,Qt=new de,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function Tt(){return D===null?Q:1}let F=i;function qt(T,G){return e.getContext(T,G)}let Ht,Ct,pt,ie,Rt,Ft,R,A,q,at,nt,dt,ht,ot,ct,_t,It,O,lt,mt,xt,bt,St;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",zt,!1),F===null){let G="webgl2";if(F=qt(G,T),F===null)throw qt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(T){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Wt("WebGLRenderer: "+T.message),T}function Vt(){Ht=new y0(F),Ht.init(),xt=new Qg(F,Ht),Ct=new a0(F,Ht,t,xt),pt=new $g(F,Ht),Ct.reversedDepthBuffer&&m&&pt.buffers.depth.setReversed(!0),P=F.createFramebuffer(),U=F.createFramebuffer(),B=F.createFramebuffer(),ie=new v0(F),Rt=new Og,Ft=new Jg(F,Ht,pt,Rt,Ct,xt,ie),R=new g0(z),A=new _f(F),bt=new s0(F,A),q=new x0(F,A,ie,bt),at=new b0(F,q,A,bt,ie),O=new w0(F,Ct,Ft),ct=new o0(Rt),nt=new Ng(z,R,Ht,Ct,bt,ct),dt=new ny(z,Rt),ht=new Fg,ot=new jg(Ht),It=new n0(z,R,pt,at,d,l),_t=new Zg(z,at,Ct),St=new sy(F,ie,Ct,pt),lt=new r0(F,Ht,ie),mt=new _0(F,Ht,ie),ie.programs=nt.programs,z.capabilities=Ct,z.extensions=Ht,z.properties=Rt,z.renderLists=ht,z.shadowMap=_t,z.state=pt,z.info=ie}y!==Je&&(k=new S0(y,e.width,e.height,o,s,r));let gt=new nc(z,F);this.xr=gt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=Ht.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ht.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T===void 0||T===Q||(Q=T,this.setSize(tt,ut,!1))},this.getSize=function(T){return T.set(tt,ut)},this.setSize=function(T,G,it=!0){if(gt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=T,ut=G,e.width=Math.floor(T*Q),e.height=Math.floor(G*Q),it===!0&&(e.style.width=T+"px",e.style.height=G+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(tt*Q,ut*Q).floor()},this.setDrawingBufferSize=function(T,G,it){tt=T,ut=G,Q=it,e.width=Math.floor(T*it),e.height=Math.floor(G*it),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,T,G)},this.setEffects=function(T){if(y===Je){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let G=0;G<T.length;G++)if(T[G].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Z)},this.getViewport=function(T){return T.copy(H)},this.setViewport=function(T,G,it,Y){T.isVector4?H.set(T.x,T.y,T.z,T.w):H.set(T,G,it,Y),pt.viewport(Z.copy(H).multiplyScalar(Tt()).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,G,it,Y){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,G,it,Y),pt.scissor(V.copy(et).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(T){pt.setScissorTest(rt=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){kt=T},this.getClearColor=function(T){return T.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,it=!0){let Y=0;if(T){let $=!1;if(D!==null){let vt=D.texture.format;$=f.has(vt)}if($){let vt=D.texture.type,Dt=p.has(vt),wt=It.getClearColor(),Et=It.getClearAlpha(),Bt=wt.r,jt=wt.g,se=wt.b;Dt?(_[0]=Bt,_[1]=jt,_[2]=se,_[3]=Et,F.clearBufferuiv(F.COLOR,0,_)):(S[0]=Bt,S[1]=jt,S[2]=se,S[3]=Et,F.clearBufferiv(F.COLOR,0,S))}else Y|=F.COLOR_BUFFER_BIT}G&&(Y|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),k!==null&&k.dispose(),It.dispose(),ht.dispose(),ot.dispose(),Ft.dispose(),Rt.dispose(),R.dispose(),at.dispose(),q.dispose(),bt.dispose(),St.dispose(),nt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",zc),gt.removeEventListener("sessionend",Ac),Mn.stop()};function Zt(T){T.preventDefault(),Nl("WebGLRenderer: Context Lost."),E=!0}function Ut(){Nl("WebGLRenderer: Context Restored."),E=!1;let T=ie.autoReset,G=_t.enabled,it=_t.autoUpdate,Y=_t.needsUpdate,$=_t.type;Vt(),ie.autoReset=T,_t.enabled=G,_t.autoUpdate=it,_t.needsUpdate=Y,_t.type=$}function zt(T){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $t(T){let G=T.target;G.removeEventListener("dispose",$t),Ee(G)}function Ee(T){yi(T),Rt.remove(T)}function yi(T){let G=Rt.get(T).programs;G!==void 0&&(G.forEach(function(it){nt.releaseProgram(it)}),(T.isShaderMaterial||T.isNodeMaterial)&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,it,Y,$,vt){G===null&&(G=me);let Dt=$.isMesh&&$.matrixWorld.determinantAffine()<0,wt=Md(T,G,it,Y,$);pt.setMaterial(Y,Dt);let Et=it.index,Bt=1;if(Y.wireframe===!0){if(Et=q.getWireframeAttribute(it),Et===void 0)return;Bt=2}let jt=it.drawRange,se=it.attributes.position,Ot=jt.start*Bt,ee=(jt.start+jt.count)*Bt;vt!==null&&(Ot=Math.max(Ot,vt.start*Bt),ee=Math.min(ee,(vt.start+vt.count)*Bt)),Et!==null?(Ot=Math.max(Ot,0),ee=Math.min(ee,Et.count)):se!=null&&(Ot=Math.max(Ot,0),ee=Math.min(ee,se.count));let ze=ee-Ot;if(ze<0||ze===1/0)return;bt.setup($,Y,wt,it,Et);let xe,ge=lt;if(Et!==null&&(xe=A.get(Et),ge=mt,ge.setIndex(xe)),$.isMesh)Y.wireframe===!0?(pt.setLineWidth(Y.wireframeLinewidth*Tt()),ge.setMode(F.LINES)):ge.setMode(F.TRIANGLES);else if($.isLine){let Ve=Y.linewidth;Ve===void 0&&(Ve=1),pt.setLineWidth(Ve*Tt()),$.isLineSegments?ge.setMode(F.LINES):$.isLineLoop?ge.setMode(F.LINE_LOOP):ge.setMode(F.LINE_STRIP)}else $.isPoints?ge.setMode(F.POINTS):$.isSprite&&ge.setMode(F.TRIANGLES);if($.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))ge.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ve=$._multiDrawStarts,Nt=$._multiDrawCounts,Ze=$._multiDrawCount,ue=Et?A.get(Et).bytesPerElement:1,Sn=Rt.get(Y).currentProgram.getUniforms();for(let We=0;We<Ze;We++)Sn.setValue(F,"_gl_DrawID",We),ge.render(Ve[We]/ue,Nt[We])}else if($.isInstancedMesh)ge.renderInstances(Ot,ze,$.count);else if(it.isInstancedBufferGeometry){let Ve=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Nt=Math.min(it.instanceCount,Ve);ge.renderInstances(Ot,ze,Nt)}else ge.render(Ot,ze)};function Sc(T,G,it,Y){C!==null&&T.isNodeMaterial&&C.setObject(Y,T),ft===!0&&ct.setState(T,it,!1),T.transparent===!0&&T.side===Re&&T.forceSinglePass===!1?(T.side=Be,T.needsUpdate=!0,bs(T,G,Y),T.side=Fe,T.needsUpdate=!0,bs(T,G,Y),T.side=Re):bs(T,G,Y)}this.compile=function(T,G,it=null){it===null&&(it=T),C!==null&&C.renderStart(T,G,it),w=ot.get(it),w.init(G),b.push(w),it.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),T!==it&&T.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),Yt=this.localClippingEnabled,ft=ct.init(this.clippingPlanes,Yt),ft===!0&&ct.setGlobalState(this.clippingPlanes,G),C!==null&&_t.render(w.state.shadowsArray,it,G);let Y=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let vt=$.material;if(vt)if(Array.isArray(vt))for(let Dt=0;Dt<vt.length;Dt++){let wt=vt[Dt];Sc(wt,it,G,$),Y.add(wt)}else Sc(vt,it,G,$),Y.add(vt)}),w=b.pop(),C!==null&&C.renderEnd(),Y},this.compileAsync=function(T,G,it=null){let Y=this.compile(T,G,it);return new Promise($=>{function vt(){if(Y.forEach(function(Dt){let Et=Rt.get(Dt).currentProgram;(Et===void 0||Et.isReady())&&Y.delete(Dt)}),Y.size===0){$(T);return}setTimeout(vt,10)}Ht.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Lo=null;function wd(T){Lo&&Lo(T)}function zc(){Mn.stop()}function Ac(){Mn.start()}let Mn=new cu;Mn.setAnimationLoop(wd),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(T){Lo=T,gt.setAnimationLoop(T),T===null?Mn.stop():Mn.start()},gt.addEventListener("sessionstart",zc),gt.addEventListener("sessionend",Ac),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;C!==null&&C.renderStart(T,G);let it=gt.enabled===!0&&gt.isPresenting===!0,Y=k!==null&&(D===null||it)&&k.begin(z,D);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(G),G=gt.getCamera()),T.isScene===!0&&T.onBeforeRender(z,T,G,D),w=ot.get(T,b.length),w.init(G),w.state.textureUnits=Ft.getTextureUnits(),b.push(w),Lt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Pt.setFromArrayCamera(G):yt.setFromProjectionMatrix(Lt,di,G.reversedDepth),Yt=this.localClippingEnabled,ft=ct.init(this.clippingPlanes,Yt),v=ht.get(T,x.length),v.init(),x.push(v),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Dt=z.xr.getDepthSensingMesh();Dt!==null&&Do(Dt,G,-1/0,z.sortObjects)}Do(T,G,0,z.sortObjects),v.finish(),C!==null&&C.updateLights(w.state.lightsArray),z.sortObjects===!0&&v.sort(st,kt),Ye=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Ye&&It.addToRenderList(v,T),this.info.autoReset===!0&&this.info.reset(),ft===!0&&ct.beginShadows();let $=w.state.shadowsArray;if(_t.render($,T,G),ft===!0&&ct.endShadows(),(Y&&k.hasRenderPass())===!1){let Dt=v.opaque,wt=v.transmissive;if(w.setupLights(),G.isArrayCamera){let Et=G.cameras;if(wt.length>0)for(let Bt=0,jt=Et.length;Bt<jt;Bt++){let se=Et[Bt];Ec(Dt,wt,T,se)}Ye&&It.render(T);for(let Bt=0,jt=Et.length;Bt<jt;Bt++){let se=Et[Bt];Tc(v,T,se,se.viewport)}}else wt.length>0&&Ec(Dt,wt,T,G),Ye&&It.render(T),Tc(v,T,G)}D!==null&&I===0&&(Ft.updateMultisampleRenderTarget(D),Ft.updateRenderTargetMipmap(D)),Y&&k.end(z),T.isScene===!0&&T.onAfterRender(z,T,G),bt.resetDefaultState(),L=-1,W=null,b.pop(),b.length>0?(w=b[b.length-1],Ft.setTextureUnits(w.state.textureUnits),ft===!0&&ct.setGlobalState(z.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?v=x[x.length-1]:v=null,C!==null&&C.renderEnd()};function Do(T,G,it,Y){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Dt=G.isArrayCamera?Pt:yt;if(!T.frustumCulled||T.intersectsFrustum(Dt)){Y&&Qt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Lt);let wt=at.update(T),Et=T.material;Et.visible&&v.push(T,wt,Et,it,Qt.z,null,G)}}else if(T.isMesh||T.isLine||T.isPoints){let Dt=G.isArrayCamera?Pt:yt;if(!T.frustumCulled||T.intersectsFrustum(Dt)){let wt=at.update(T),Et=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Qt.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Qt.copy(wt.boundingSphere.center)),Qt.applyMatrix4(T.matrixWorld).applyMatrix4(Lt)),Array.isArray(Et)){let Bt=wt.groups;for(let jt=0,se=Bt.length;jt<se;jt++){let Ot=Bt[jt],ee=Et[Ot.materialIndex];ee&&ee.visible&&v.push(T,wt,ee,it,Qt.z,Ot,G)}}else Et.visible&&v.push(T,wt,Et,it,Qt.z,null,G)}}}let vt=T.children;for(let Dt=0,wt=vt.length;Dt<wt;Dt++)Do(vt[Dt],G,it,Y)}function Tc(T,G,it,Y){let{opaque:$,transmissive:vt,transparent:Dt}=T;w.setupLightsView(it),ft===!0&&ct.setGlobalState(z.clippingPlanes,it),Y&&pt.viewport(Z.copy(Y)),$.length>0&&hr($,G,it),vt.length>0&&hr(vt,G,it),Dt.length>0&&hr(Dt,G,it),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Ec(T,G,it,Y){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Ot=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new Le(1,1,{generateMipmaps:!0,type:Ot?Qe:Je,minFilter:en,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let vt=w.state.transmissionRenderTarget[Y.id],Dt=Y.viewport||Z;vt.setSize(Dt.z*z.transmissionResolutionScale,Dt.w*z.transmissionResolutionScale);let wt=z.getRenderTarget(),Et=z.getActiveCubeFace(),Bt=z.getActiveMipmapLevel();z.setRenderTarget(vt),z.getClearColor(N),K=z.getClearAlpha(),K<1&&z.setClearColor(16777215,.5),z.clear(),Ye&&It.render(it);let jt=z.toneMapping;z.toneMapping=Ui;let se=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),ft===!0&&ct.setGlobalState(z.clippingPlanes,Y),hr(T,it,Y),Ft.updateMultisampleRenderTarget(vt),Ft.updateRenderTargetMipmap(vt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ee=0,ze=G.length;ee<ze;ee++){let xe=G[ee],{object:ge,geometry:Ve,material:Nt,group:Ze}=xe;if(Nt.side===Re&&ge.layers.test(Y.layers)){let ue=Nt.side;Nt.side=Be,Nt.needsUpdate=!0,kc(ge,it,Y,Ve,Nt,Ze),Nt.side=ue,Nt.needsUpdate=!0,Ot=!0}}Ot===!0&&(Ft.updateMultisampleRenderTarget(vt),Ft.updateRenderTargetMipmap(vt))}z.setRenderTarget(wt,Et,Bt),z.setClearColor(N,K),se!==void 0&&(Y.viewport=se),z.toneMapping=jt}function hr(T,G,it){let Y=G.isScene===!0?G.overrideMaterial:null;for(let $=0,vt=T.length;$<vt;$++){let Dt=T[$],{object:wt,geometry:Et,group:Bt}=Dt,jt=Dt.material;jt.allowOverride===!0&&Y!==null&&(jt=Y),wt.layers.test(it.layers)&&kc(wt,G,it,Et,jt,Bt)}}function kc(T,G,it,Y,$,vt){C!==null&&$.isNodeMaterial&&C.setObject(T,$),T.onBeforeRender(z,G,it,Y,$,vt),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(z,G,it,Y,T,vt),$.transparent===!0&&$.side===Re&&$.forceSinglePass===!1?($.side=Be,$.needsUpdate=!0,z.renderBufferDirect(it,G,Y,$,T,vt),$.side=Fe,$.needsUpdate=!0,z.renderBufferDirect(it,G,Y,$,T,vt),$.side=Re):z.renderBufferDirect(it,G,Y,$,T,vt),T.onAfterRender(z,G,it,Y,$,vt)}function Cc(T){let G=0;for(let it of T)it.texture!==null&&G++;return G}function bs(T,G,it){G.isScene!==!0&&(G=me);let Y=Rt.get(T),$=w.state.lights,vt=w.state.shadowsArray,Dt=$.state.version,wt=nt.getParameters(T,$.state,vt,G,it,w.state.lightProbeGridArray),Et=nt.getProgramCacheKey(wt),Bt=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=R.get(T.envMap||Y.environment,jt),Y.envMapRotation=Y.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",$t),Bt=new Map,Y.programs=Bt,Y.programVariants=new Map);let se=Bt.get(Et);if(se!==void 0){if(Y.currentProgram===se&&Y.lightsStateVersion===Dt)return Pc(T,wt),se}else wt.uniforms=nt.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,it,wt),T.onBeforeCompile(wt,z),se=nt.acquireProgram(wt,Et),Bt.set(Et,se),Y.uniforms=wt.uniforms;let Ot=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=ct.uniform),Pc(T,wt),Y.needsLights=zd(T),Y.lightsStateVersion=Dt,Y.needsLights&&(Ot.ambientLightColor.value=$.state.ambient,Ot.sunLights.value=$.state.sun,Ot.sunLightShadows.value=$.state.sunShadow,Ot.directionalLights.value=$.state.directional,Ot.directionalLightShadows.value=$.state.directionalShadow,Ot.spotLights.value=$.state.spot,Ot.spotLightShadows.value=$.state.spotShadow,Ot.rectAreaLights.value=$.state.rectArea,Ot.ltc_1.value=$.state.rectAreaLTC1,Ot.ltc_2.value=$.state.rectAreaLTC2,Ot.pointLights.value=$.state.point,Ot.pointLightShadows.value=$.state.pointShadow,Ot.hemisphereLights.value=$.state.hemi,Ot.sunShadowMatrix.value=$.state.sunShadowMatrix,Ot.sunShadowCascade.value=$.state.sunShadowCascade,Ot.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ot.spotLightMatrix.value=$.state.spotLightMatrix,Ot.spotLightMap.value=$.state.spotLightMap,Ot.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=Cc(w.state.lightProbeGridArray),Y.currentProgram=se,Y.uniformsList=null,se}function bd(T,G,it,Y,$){let vt=Rt.get(T),Dt=vt.currentProgram.id+","+Y+","+$,wt=vt.programVariants.get(Dt);return wt===void 0?(wt=bs(T,G,it),vt.programVariants.set(Dt,wt)):(vt.currentProgram=wt,vt.uniformsList=null,vt.outputColorSpace=Y,vt.toneMapping=$),wt}function Rc(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=ps.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Pc(T,G){let it=Rt.get(T);it.outputColorSpace=G.outputColorSpace,it.batching=G.batching,it.batchingColor=G.batchingColor,it.instancing=G.instancing,it.instancingColor=G.instancingColor,it.instancingMorph=G.instancingMorph,it.skinning=G.skinning,it.morphTargets=G.morphTargets,it.morphNormals=G.morphNormals,it.morphColors=G.morphColors,it.morphTargetsCount=G.morphTargetsCount,it.numClippingPlanes=G.numClippingPlanes,it.numIntersection=G.numClipIntersection,it.vertexAlphas=G.vertexAlphas,it.vertexTangents=G.vertexTangents,it.toneMapping=G.toneMapping}function Md(T,G,it,Y,$){G.isScene!==!0&&(G=me),Ft.resetTextureUnits();let vt=G.fog,Dt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,wt=D===null?z.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:re.workingColorSpace,Et=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Bt=R.get(Y.envMap||Dt,Et),jt=Y.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,se=!!it.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ot=!!it.morphAttributes.position,ee=!!it.morphAttributes.normal,ze=!!it.morphAttributes.color,xe=Ui;Y.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(xe=z.toneMapping);let ge=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Ve=ge!==void 0?ge.length:0,Nt=Rt.get(Y),Ze=w.state.lights;if(ft===!0&&(Yt===!0||T!==W)){let _e=T===W&&Y.id===L;ct.setState(Y,T,_e)}let ue=!1,Sn=!1;Y.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Ze.state.version||$.isBatchedMesh&&Nt.batching===!1||!$.isBatchedMesh&&Nt.batching===!0||$.isBatchedMesh&&Nt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Nt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Nt.instancing===!1||!$.isInstancedMesh&&Nt.instancing===!0||$.isSkinnedMesh&&Nt.skinning===!1||!$.isSkinnedMesh&&Nt.skinning===!0||$.isInstancedMesh&&Nt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Nt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Nt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Nt.instancingMorph===!1&&$.morphTexture!==null||Nt.envMap!==Bt||Y.fog===!0&&Nt.fog!==vt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ct.numPlanes||Nt.numIntersection!==ct.numIntersection)||Nt.vertexAlphas!==jt||Nt.vertexTangents!==se||Nt.morphTargets!==Ot||Nt.morphNormals!==ee||Nt.morphColors!==ze||Nt.morphTargetsCount!==Ve||Nt.numLightProbeGrids!==Cc(w.state.lightProbeGridArray)?ue=!0:(Nt.outputColorSpace!==wt||Nt.toneMapping!==xe)&&(Sn=!0):(ue=!0,Nt.__version=Y.version);let We=Nt.currentProgram;(ue===!0||Sn===!0)&&(We=Sn===!0?bd(Y,G,$,wt,xe):bs(Y,G,$),C&&Y.isNodeMaterial&&C.onUpdateProgram(Y,We,Nt));let ur=!1,an=!1,zn=!1,ce=We.getUniforms(),Ue=Nt.uniforms;if(pt.useProgram(We.program)&&(ur=!0,an=!0,zn=!0),Y.id!==L&&(L=Y.id,an=!0),ur||W!==T){pt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ce.setValue(F,"projectionMatrix",T.projectionMatrix),ce.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ie=ce.map.cameraPosition;Ie!==void 0&&Ie.setValue(F,ne.setFromMatrixPosition(T.matrixWorld)),Ct.logarithmicDepthBuffer&&ce.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ce.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),W!==T&&(W=T,an=!0,zn=!0)}if(Nt.needsLights&&(Ze.state.sunShadowMap.length>0&&ce.setValue(F,"sunShadowMap",Ze.state.sunShadowMap,Ft),Ze.state.directionalShadowMap.length>0&&ce.setValue(F,"directionalShadowMap",Ze.state.directionalShadowMap,Ft),Ze.state.spotShadowMap.length>0&&ce.setValue(F,"spotShadowMap",Ze.state.spotShadowMap,Ft),Ze.state.pointShadowMap.length>0&&ce.setValue(F,"pointShadowMap",Ze.state.pointShadowMap,Ft)),$.isSkinnedMesh){ce.setOptional(F,$,"bindMatrix"),ce.setOptional(F,$,"bindMatrixInverse");let _e=$.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),ce.setValue(F,"boneTexture",_e.boneTexture,Ft))}$.isBatchedMesh&&(ce.setOptional(F,$,"batchingTexture"),ce.setValue(F,"batchingTexture",$._matricesTexture,Ft),ce.setOptional(F,$,"batchingIdTexture"),ce.setValue(F,"batchingIdTexture",$._indirectTexture,Ft),ce.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&ce.setValue(F,"batchingColorTexture",$._colorsTexture,Ft));let xi=it.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&O.update($,it,We),(an||Nt.receiveShadow!==$.receiveShadow)&&(Nt.receiveShadow=$.receiveShadow,ce.setValue(F,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(Ue.envMapIntensity.value=G.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=ay()),an){if(ce.setValue(F,"toneMappingExposure",z.toneMappingExposure),Nt.needsLights&&Sd(Ue,zn),vt&&Y.fog===!0&&dt.refreshFogUniforms(Ue,vt),dt.refreshMaterialUniforms(Ue,Y,Q,ut,w.state.transmissionRenderTarget[T.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let _e=M,Ie=0;for(let ki of w.state.lightProbeGridArray)ki.texture!==null&&(_e.textures[Ie]=ki.texture,_e.min[Ie]=ki.boundingBox.min,_e.max[Ie]=ki.boundingBox.max,_e.resolution[Ie]=ki.resolution,_e.intensity[Ie]=ki.intensity,Ie++);for(let ki in _e)_e[ki].length=Ie;Ue.probesSH.value=_e.textures,Ue.probesMin.value=_e.min,Ue.probesMax.value=_e.max,Ue.probesResolution.value=_e.resolution,Ue.probesIntensity.value=_e.intensity}ps.upload(F,Rc(Nt),Ue,Ft)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ps.upload(F,Rc(Nt),Ue,Ft),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ce.setValue(F,"center",$.center),ce.setValue(F,"modelViewMatrix",$.modelViewMatrix),ce.setValue(F,"normalMatrix",$.normalMatrix),ce.setValue(F,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let _e=Y.uniformsGroups;for(let Ie=0,ki=_e.length;Ie<ki;Ie++){let Lc=_e[Ie];St.update(Lc,We),St.bind(Lc,We)}}return We}function Sd(T,G){T.ambientLightColor.needsUpdate=G,T.sunLights.needsUpdate=G,T.sunLightShadows.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function zd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,G,it){let Y=Rt.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Rt.get(T.texture).__webglTexture=G,Rt.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:it,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){let it=Rt.get(T);it.__webglFramebuffer=G,it.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,it=0){D=T,X=G,I=it;let Y=null,$=!1,vt=!1;if(T){let wt=Rt.get(T);if(wt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(F.FRAMEBUFFER,wt.__webglFramebuffer),Z.copy(T.viewport),V.copy(T.scissor),J=T.scissorTest,pt.viewport(Z),pt.scissor(V),pt.setScissorTest(J),L=-1;return}else if(wt.__webglFramebuffer===void 0)Ft.setupRenderTarget(T);else if(wt.__hasExternalTextures)Ft.rebindTextures(T,Rt.get(T.texture).__webglTexture,Rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(wt.__boundDepthTexture!==jt){if(jt!==null&&Rt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(T)}}let Et=T.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);let Bt=Rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[G])?Y=Bt[G][it]:Y=Bt[G],$=!0):T.samples>0&&Ft.useMultisampledRTT(T)===!1?Y=Rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?Y=Bt[it]:Y=Bt,Z.copy(T.viewport),V.copy(T.scissor),J=T.scissorTest}else Z.copy(H).multiplyScalar(Q).round(),V.copy(et).multiplyScalar(Q).round(),J=rt;if(it!==0&&(Y=P),pt.bindFramebuffer(F.FRAMEBUFFER,Y)&&pt.drawBuffers(T,Y),pt.viewport(Z),pt.scissor(V),pt.setScissorTest(J),$){let wt=Rt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,wt.__webglTexture,it)}else if(vt){let wt=G;for(let Et=0;Et<T.textures.length;Et++){let Bt=Rt.get(T.textures[Et]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Et,Bt.__webglTexture,it,wt)}}else if(T!==null&&it!==0){let wt=Rt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wt.__webglTexture,it)}L=-1};function Ic(T){let G=Rt.get(T);return(G.__readFormat!==T.format||G.__readType!==T.type)&&(G.__readFormat=T.format,G.__readType=T.type,G.__formatReadable=Ct.textureFormatReadable(T.format),G.__typeReadable=Ct.textureTypeReadable(T.type)),G}this.readRenderTargetPixels=function(T,G,it,Y,$,vt,Dt,wt=0){if(!(T&&T.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Bt=pt.getBoundFramebuffer(F.READ_FRAMEBUFFER);pt.bindFramebuffer(F.READ_FRAMEBUFFER,Et);try{let jt=T.textures[wt],se=jt.format,Ot=jt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+wt);let ee=Ic(jt);if(ee.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-Y&&it>=0&&it<=T.height-$&&F.readPixels(G,it,Y,$,xt.convert(se),xt.convert(Ot),vt)}finally{pt.bindFramebuffer(F.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,G,it,Y,$,vt,Dt,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(G>=0&&G<=T.width-Y&&it>=0&&it<=T.height-$){let Bt=pt.getBoundFramebuffer(F.READ_FRAMEBUFFER);pt.bindFramebuffer(F.READ_FRAMEBUFFER,Et);let jt=T.textures[wt],se=jt.format,Ot=jt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+wt);let ee=Ic(jt);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ze),F.bufferData(F.PIXEL_PACK_BUFFER,vt.byteLength,F.STREAM_READ),F.readPixels(G,it,Y,$,xt.convert(se),xt.convert(Ot),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(F.READ_FRAMEBUFFER,Bt);let xe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nh(F,xe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ze),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,vt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ze),F.deleteSync(xe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,it=0){let Y=Math.pow(2,-it),$=Math.floor(T.image.width*Y),vt=Math.floor(T.image.height*Y),Dt=G!==null?G.x:0,wt=G!==null?G.y:0;Ft.setTexture2D(T,0),pt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,it,0,0,Dt,wt,$,vt),pt.unbindTexture()},this.copyTextureToTexture=function(T,G,it=null,Y=null,$=0,vt=0){let Dt,wt,Et,Bt,jt,se,Ot,ee,ze,xe=T.isCompressedTexture?T.mipmaps[vt]:T.image;if(it!==null)Dt=it.max.x-it.min.x,wt=it.max.y-it.min.y,Et=it.isBox3?it.max.z-it.min.z:1,Bt=it.min.x,jt=it.min.y,se=it.isBox3?it.min.z:0;else{let ce=Math.pow(2,-$);Dt=Math.floor(T.width*ce),wt=Math.floor(T.height*ce),T.isDataArrayTexture?Et=xe.depth:T.isData3DTexture?Et=Math.floor(xe.depth*ce):Et=1,Bt=0,jt=0,se=0}Y!==null?(Ot=Y.x,ee=Y.y,ze=Y.z):(Ot=0,ee=0,ze=0);let ge=xt.convert(G.format),Ve=xt.convert(G.type),Nt;G.isData3DTexture?(Ft.setTexture3D(G,0),Nt=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ft.setTexture2DArray(G,0),Nt=F.TEXTURE_2D_ARRAY):(Ft.setTexture2D(G,0),Nt=F.TEXTURE_2D),pt.activeTexture(F.TEXTURE0),pt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),pt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),pt.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let Ze=pt.getParameter(F.UNPACK_ROW_LENGTH),ue=pt.getParameter(F.UNPACK_IMAGE_HEIGHT),Sn=pt.getParameter(F.UNPACK_SKIP_PIXELS),We=pt.getParameter(F.UNPACK_SKIP_ROWS),ur=pt.getParameter(F.UNPACK_SKIP_IMAGES);pt.pixelStorei(F.UNPACK_ROW_LENGTH,xe.width),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe.height),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,Bt),pt.pixelStorei(F.UNPACK_SKIP_ROWS,jt),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,se);let an=T.isDataArrayTexture||T.isData3DTexture,zn=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){let ce=Rt.get(T),Ue=Rt.get(G),xi=Rt.get(ce.__renderTarget),_e=Rt.get(Ue.__renderTarget);pt.bindFramebuffer(F.READ_FRAMEBUFFER,xi.__webglFramebuffer),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ie=0;Ie<Et;Ie++)an&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(T).__webglTexture,$,se+Ie),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(G).__webglTexture,vt,ze+Ie)),F.blitFramebuffer(Bt,jt,Bt+Dt,jt+wt,Ot,ee,Ot+Dt,ee+wt,F.DEPTH_BUFFER_BIT,F.NEAREST);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||Rt.has(T)){let ce=Rt.get(T),Ue=Rt.get(G);pt.bindFramebuffer(F.READ_FRAMEBUFFER,U),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let xi=0;xi<Et;xi++)an?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ce.__webglTexture,$,se+xi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ce.__webglTexture,$),zn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.__webglTexture,vt,ze+xi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ue.__webglTexture,vt),$!==0?F.blitFramebuffer(Bt,jt,Bt+Dt,jt+wt,Ot,ee,Ot+Dt,ee+wt,F.COLOR_BUFFER_BIT,F.NEAREST):zn?F.copyTexSubImage3D(Nt,vt,Ot,ee,ze+xi,Bt,jt,Dt,wt):F.copyTexSubImage2D(Nt,vt,Ot,ee,Bt,jt,Dt,wt);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zn?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Nt,vt,Ot,ee,ze,Dt,wt,Et,ge,Ve,xe.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Nt,vt,Ot,ee,ze,xe.width,xe.height,Et,ge,xe.data):F.texSubImage3D(Nt,vt,Ot,ee,ze,Dt,wt,Et,ge,Ve,xe):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,vt,Ot,ee,Dt,wt,ge,Ve,xe.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,vt,Ot,ee,xe.width,xe.height,ge,xe.data):F.texSubImage2D(F.TEXTURE_2D,vt,Ot,ee,Dt,wt,ge,Ve,xe);pt.pixelStorei(F.UNPACK_ROW_LENGTH,Ze),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ue),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,Sn),pt.pixelStorei(F.UNPACK_SKIP_ROWS,We),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,ur),vt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&F.generateMipmap(Nt),pt.unbindTexture()},this.initRenderTarget=function(T){Rt.get(T).__webglFramebuffer===void 0&&Ft.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ft.setTextureCube(T,0):T.isData3DTexture?Ft.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ft.setTexture2DArray(T,0):Ft.setTexture2D(T,0),pt.unbindTexture()},this.resetState=function(){X=0,I=0,D=null,pt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var oy=new Set(`aorta-wstepujaca luk-aorty aorta-piersiowa aorta-brzuszna pien-ramienno-glowowy t-szyjna-wspolna t-szyjna-wspolna-prawa t-szyjna-zewnetrzna t-szyjna-wewnetrzna t-twarzowa t-skroniowa-powierzchowna t-kregowa
 t-podobojczykowa t-podobojczykowa-prawa t-pachowa t-ramienna t-gleboka-ramienia t-promieniowa t-lokciowa luk-dloniowy-powierzchowny tt-dloniowe-wspolne-palcow
 pien-trzewny t-sledzionowa t-watrobowa-wspolna t-krezkowa-gorna t-krezkowa-dolna t-nerkowa t-biodrowa-wspolna t-biodrowa-zewnetrzna t-biodrowa-wewnetrzna
 t-udowa t-gleboka-uda t-podkolanowa t-piszczelowa-przednia t-piszczelowa-tylna t-strzalkowa t-grzbietowa-stopy
 z-glowna-gorna z-glowna-dolna z-ramienno-glowowa-prawa z-ramienno-glowowa-lewa z-szyjna-wewnetrzna z-szyjna-wewnetrzna-prawa z-szyjna-zewnetrzna z-podobojczykowa z-podobojczykowa-prawa z-pachowa z-ramienne z-odpromieniowa z-odlokciowa z-posrodkowa-lokcia z-promieniowe z-lokciowe
 z-nieparzysta z-nieparzysta-krotka z-wrotna z-krezkowa-gorna z-krezkowa-dolna z-sledzionowa z-watrobowe z-nerkowa-prawa z-nerkowa-lewa z-biodrowa-wspolna z-biodrowa-wspolna-prawa z-biodrowa-zewnetrzna z-biodrowa-wewnetrzna
 z-udowa z-gleboka-uda z-podkolanowa z-odpiszczelowa z-odstrzalkowa z-piszczelowe-przednie z-piszczelowe-tylne z-luk-grzbietowy-stopy z-luk-grzbietowy-srodrecza z-twarzowa z-zazuchwowa z-zatoka-esowata z-zatoka-poprzeczna z-splyw-zatok z-zatoka-strzalkowa-gorna
 o-tchawica o-oskrzele-glowne-prawe o-oskrzele-glowne-lewe`.split(/\s+/)),ly="aorta-brzuszna t-udowa t-ramienna t-szyjna-wspolna t-szyjna-wspolna-prawa t-podobojczykowa t-podobojczykowa-prawa aorta-piersiowa luk-aorty t-promieniowa t-lokciowa t-pachowa t-podkolanowa t-piszczelowa-tylna t-piszczelowa-przednia t-biodrowa-wspolna t-biodrowa-zewnetrzna t-nerkowa t-krezkowa-gorna pien-ramienno-glowowy t-szyjna-zewnetrzna t-gleboka-uda t-biodrowa-wewnetrzna t-strzalkowa pien-trzewny t-krezkowa-dolna t-grzbietowa-stopy t-gleboka-ramienia".split(/\s+/),cy="z-glowna-dolna z-udowa z-odpiszczelowa z-odpromieniowa z-szyjna-wewnetrzna z-glowna-gorna z-odlokciowa z-podobojczykowa z-wrotna z-pachowa z-ramienno-glowowa-lewa z-podkolanowa z-odstrzalkowa z-biodrowa-wspolna z-biodrowa-zewnetrzna z-nerkowa-lewa z-ramienno-glowowa-prawa z-krezkowa-gorna z-szyjna-zewnetrzna z-nieparzysta z-posrodkowa-lokcia z-ramienne z-piszczelowe-tylne z-piszczelowe-przednie z-zatoka-strzalkowa-gorna z-gleboka-uda z-sledzionowa z-watrobowe z-biodrowa-wewnetrzna z-krezkowa-dolna z-luk-grzbietowy-stopy z-twarzowa".split(/\s+/),hy="o-tchawica o-plat-gorny-p o-plat-gorny-l o-plat-dolny-p o-plat-dolny-l o-plat-srodkowy o-oskrzele-glowne-prawe o-oskrzele-glowne-lewe o-krtan o-chrzastka-tarczowata o-nos-zewnetrzny o-jama-nosowa o-gardlo o-zatoka-czolowa o-zatoka-szczekowa o-chrzastka-pierscieniowata o-oplucna-scienna o-przepona".split(/\s+/),uy="p-zoladek p-watroba p-okreznica p-przelyk p-jelito-czcze p-jelito-krete p-dwunastnica p-trzustka p-odbytnica p-jezyk p-zeby p-slinianki p-gardlo p-pecherzyk-zolciowy p-sledziona p-jelito-slepe p-wyrostek-robaczkowy p-slinianka-przyuszna p-slinianka-podszczekowa p-siec-wieksza p-wargi".split(/\s+/),dy=/^(pien-plucny|tt?-plucn|z-plucn|zz-plucn)/,fy=/^z-wrotna/,py=/^z-wrotna--g-/,my=/^(splot|sploty|sieć|żylny splot|zatoki międzyjamiste)/,gy=/^(z-(watrobowe|jadrowa|krezkowa-dolna|twarzowa|zazuchwowa|gleboka-uda|piszczelowe|strzalkowe|posrodkowa|nieparzysta|biodrowa-wewnetrzna|posladkowe|zatoka|splyw|luk-|promieniowe|lokciowe)|t-(jadrowa|nasieniowodu|zaslonowa|sromowa|posladkowa|skroniowa-powierzchowna|twarzowa|gleboka-ramienia|krezkowa-dolna|strzalkowa)|pien-trzewny$)/,yy=[[0,0],[0,0],[1.3,2.4],[2.2,5],[4.2,11]],co=(n,t,e)=>Math.min(e,Math.max(t,n)),sc={t:8,z:9,l:10,n:11,linia:12,otwor:13},xy=[0,0,1.22,2.1,3.7];function _y(n){let t=n.n||[0,-1,0],e=Math.hypot(...t)||1,i=t.map(c=>c/e),s=Math.abs(i[2])<.9?[i[1],-i[0],0]:[0,i[2],-i[1]],r=Math.hypot(...s),a=s.map(c=>c/r),o=[i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0]],l=n.r||1.6,h=[];for(let c=0;c<=28;c++){let u=c/28*2*Math.PI+.001*c;for(let m=0;m<3;m++)h.push(20*(n.x[m]+l*(Math.cos(u)*a[m]+Math.sin(u)*o[m])))}return{i:n.i,s:n.s,cz:n.cz,os:h,r:[50*Math.max(.16,Math.min(.42,l*.16))],p:n.p||3,widok:n.widok,lt:n.lt,rb:n.rb,pier:1,sro:n.x,R:l}}var vy={zolc:0,trzustka:1,slinianka:2};function wy(n,t){let e=n.e,i=new Uint8Array(e.length);e.forEach((a,o)=>{if(t.has(a.i))for(let l=o,h=0;l!=null&&l>=0&&!i[l]&&h<60;h++)i[l]=1,l=e[l].od?e[l].od[0]:-1});let s=new Map,r=[];return e.forEach((a,o)=>{i[o]&&(s.set(o,r.length),r.push(a))}),{...n,e:r.map(a=>a.od?{...a,od:[s.get(a.od[0])??-1,a.od[1]]}:a).map(a=>a.od&&a.od[0]<0?{...a,od:void 0}:a)}}function vu(n,t,e){e&&(n=wy(n,e)),(n.b||n.pk)&&(n={...n,e:[...n.e,...(n.pk||[]).map(_y),...(n.b||[]).map(y=>({...y,br:y,os:[0,0,0],r:[1]}))]});let i=t||{},s=y=>{for(let f=y,p=0;f&&p<14;p++){if(f==="o-naczynia-plucne"||f==="o-korzen-pluca")return!0;f=i[f]&&i[f].od}return!1},r=y=>{for(let f=y,p=0;f&&p<30;p++){if(fy.test(f))return!0;f=i[f]&&i[f].od}return!1},a=n.e.map((y,f)=>{let p=y.os.length/3,_=new Float32Array(y.os.length),S=new Float32Array(p),M=new Float32Array(p),v=y.r.length;for(let x=0;x<_.length;x++)_[x]=y.os[x]/20;for(let x=0;x<p;x++)S[x]=Math.max(.2,(v===p?y.r[x]:y.r[Math.min(v-1,Math.round(x*(v-1)/Math.max(1,p-1)))])/50);for(let x=1;x<p;x++)M[x]=M[x-1]+Math.hypot(_[3*x]-_[3*x-3],_[3*x+1]-_[3*x-2],_[3*x+2]-_[3*x-1]);let w=0;for(let x of S)w+=x;return{nr:f,id:y.i,str:y.s||"S",cz:y.cz||0,rod:y.od?y.od[0]:-1,ul:y.od?y.od[1]:0,n:p,P:_,r:S,s:M,dl:M[p-1]||.01,rs:w/p,dz:[],p:y.p||0,widok:y.widok||null,plec:y.plec||null,wk:!!y.w_kosci,okol:(i[y.i]||{}).r||null,splot:my.test((i[y.i]||{}).n||""),wst:py.test(y.i),kol:typeof y.kol=="string"?sc[s(y.i)&&{t:"z",z:"t"}[y.kol]||y.kol]||0:y.l?sc.linia:y.pier?sc.otwor:y.kol||vy[y.bar]||0,kolS:y.kol==="z"&&y.i[0]==="p"&&(y.bar?y.bar==="zyla-wrotna":/wrotn|przypepk|zyla-miedzyzrazik/.test(y.i))?14:0,br:y.br||null,lt:!!y.lt,lin:!!y.l,pier:!!y.pier,sro:y.sro||null,R:y.R||0,rb:-1,bry:[],ciag:!1,kon:M[p-1]||.01,m0:0,m1:0,gl:0}});if(n.b){let y=a.length-n.b.length;for(let f of a){let p=n.e[f.nr],_=f.br?p.rod:p.rb;_!=null&&a[y+_]&&y+_!==f.nr&&(f.rb=y+_,a[f.rb].bry.push(f.nr)),f.br&&(f.rod=-1,f.pusta=!0,f.n=0)}}for(let y of a)y.rod>=0&&(a[y.rod]&&y.rod!==y.nr?a[y.rod].dz.push(y.nr):y.rod=-1);let o=[],l=new Uint8Array(a.length),h=(y,f)=>{if(l[y])return;l[y]=1;let p=a[y];p.gl=f,o.push(y),p.dz.sort((_,S)=>a[_].ul-a[S].ul);for(let _ of p.dz)h(_,f+1)};for(let y of a)y.rod<0&&h(y.nr,0);for(let y of a)l[y.nr]||(y.rod=-1,h(y.nr,0));for(let y of o){let f=a[y],p=f.rod>=0?a[f.rod]:null;dy.test(f.id)?f.kol=1:r(f.id)?f.kol=2:p&&p.kol&&(f.kol=p.kol);let _=i[f.id]&&i[f.id].u;p&&f.ul>.965&&(_==="dalej"||f.r[0]>p.r[p.n-1]*.8)&&(p.ciag=!0,p.kon=Math.max(f.ul*p.dl,.5)),f.p===1&&(f.id==="t-jadrowa"||f.id==="t-jajnikowa")&&(f.p=2),f.p||(f.p=oy.has(f.id)?1:0),f.p===1&&gy.test(f.id)&&(f.p=2);let S=1.3*Math.pow(2.05/f.rs,1.25)*co(Math.pow(80/f.dl,.22),.8,1.3);f.p?S=f.p===1?0:co(S,...yy[Math.min(4,f.p)]):(S=co(S,1.35,11),f.p=S<2.2?2:S<4.4?3:4),S>1&&(S=S<3.2?1+(S-1)*.72:S-.616),(f.br||f.lin||f.pier||f.kol>7&&f.kol<12)&&(S=xy[Math.min(4,f.p||2)],f.p||(f.p=2)),f.p===1&&p&&p.m0>0&&(S=p.m0,f.p=Math.max(2,p.p)),p&&S>0&&(S*=1+.12*f.ul,S=Math.max(S,p.m0>0?p.m0*Math.pow(p.m1/p.m0,.35+.55*f.ul):0)),f.d0=p?p.d0+f.ul*p.dl:0,f.m0=S,f.m1=S*1.42,f.l0=S>0?Math.log(S):-99,f.lk=1/Math.log(1.42);let M=[1e9,1e9,1e9],v=[-1e9,-1e9,-1e9];for(let w=0;w<f.P.length;w++){let x=w%3;f.P[w]<M[x]&&(M[x]=f.P[w]),f.P[w]>v[x]&&(v[x]=f.P[w])}f.b=[(M[0]+v[0])/2,(M[1]+v[1])/2,(M[2]+v[2])/2,Math.hypot(v[0]-M[0],v[1]-M[1],v[2]-M[2])/2+f.r[0]]}if(n.b){let y=new Set(n.wym||[]),f=/^(linia|linia-or|brzeg|kat|otwor|bruzda|obszar|warstwa|powierzchnia|czesc|naczynia|tetnica|zyla|nerw|gruczoly)$/;for(let p of a){let _=i[p.id]||{},S=0;for(let M=_.od;M&&i[M]&&S<9;M=i[M].od)S++;p.wag=(y.has(p.id)?14:0)+[0,12,8,3,0][p.p]-(f.test(_.typ)?8:0)-(p.lt?5:0)-Math.max(0,S-3)*2}}if(n.odk)for(let y of a)y.odw=n.odk.w[y.id]||0,y.odi=y.odw||(n.odk.s||{})[y.id]||0;let c=new Map;for(let y of a)c.has(y.id)||c.set(y.id,[]),c.get(y.id).push(y.nr);let u=y=>(c.get(y)||[]).reduce((f,p)=>f<0||a[p].dl>a[f].dl?p:f,-1),m=(c.get("z-wrotna")||[]).find(y=>!a[y].cz),g=u("z-watrobowe"),d=null;if(m!=null&&g>=0){let y=u("z-wrotna--g-prawa"),f=u("z-wrotna--g-lewa");d={wrotna:m,zyla:g,gal:[y,f].filter(S=>S>=0),miazsz:46};let p=a[g].d0+a[g].dl+d.miazsz,_=p+(y>=0?a[y].dl:0)-a[m].d0;d.srodek=a[g].d0+a[g].dl+d.miazsz/2;for(let S of a)S.kol===2&&(S.d0+=_)}return{E:a,D:i,poId:c,kolej:o,wrotny:d,odd:!!(n.b||n.pk),sceny:n.sc||{},paczki:n.paczki||[],dz:by(i),nacz:n.nacz||null,odk:n.odk||null,glowne:new Map([...uy.map((y,f)=>[y,46-f]),...hy.map((y,f)=>[y,46-f]),...ly.map((y,f)=>[y,46-f]),...cy.map((y,f)=>[y,46-f])])}}var by=n=>{let t=new Map;for(let e in n){let i=n[e].od;i&&(t.has(i)||t.set(i,[]),t.get(i).push(e))}return t};function Vi(n,t,e=[],i=0){for(let s of n.dz.get(t)||[])n.poId.has(s)?e.push(...n.poId.get(s)):i<12&&Vi(n,s,e,i+1);return e}function wu(n,t,e,i){let[s,r]=t.w,a=Math.max(1,Math.floor(r/420)),o=[];for(let g=s;g<s+r;g+=a)o.push(g);let l=new Float32Array(o.length).fill(1e9),h=[],c=Math.min(18,Math.max(5,Math.round(4+t.b[3]/4))),u=0,m=-1;for(let g=0;g<o.length;g++){let d=3*o[g],y=Math.hypot(e[d]-t.b[0],e[d+1]-t.b[1],e[d+2]-t.b[2]);(m<0||y<m)&&(m=y,u=g)}for(let g=0;g<c&&g<o.length;g++){let d=3*o[u];h.push(o[u]);let y=-1;for(let f=0;f<o.length;f++){let p=3*o[f],_=Math.hypot(e[p]-e[d],e[p+1]-e[d+1],e[p+2]-e[d+2]);_<l[f]&&(l[f]=_),l[f]>y&&(y=l[f],u=f)}}n.n=h.length,n.P=new Float32Array(3*n.n),n.N=new Float32Array(3*n.n),h.forEach((g,d)=>{for(let y=0;y<3;y++)n.P[3*d+y]=e[3*g+y],n.N[3*d+y]=i?i[i.length/e.length*3*g+y]:0}),n.r=new Float32Array(n.n).fill(.4),n.s=Float32Array.from({length:n.n},(g,d)=>d),n.dl=Math.max(.01,n.n-1),n.kon=n.dl,n.b=t.b.slice(),n.pusta=!1,n.rs=1}var sn={"kolo-tetnicze-mozgu":{nry:["t-laczaca-przednia","t-laczaca-tylna","t-przednia-mozgu","t-tylna-mozgu"],gal:["t-podstawna","t-szyjna-wewnetrzna","t-srodkowa-mozgu"],widok:[0,-66],cel:[0,-100,1493],mm:[104,92]}},My=/^z-(sploty-kregowe|splot-(podstawny|odbytniczy|pecherzowy|sterczowy|maciczny|pochwowy|krzyzowy|tarczowy)|zatoki-miedzyjamiste|trzonow-kregow)/;function ti(n,t,e,i){if(n.odd&&!n.poId.has(t)){let a=Vi(n,t);t==="p-uklad-pokarmowy"&&(a=a.filter(h=>n.E[h].br&&!n.E[h].lt&&n.E[h].p<2));let o=h=>a.filter(c=>n.E[c].str===h);return a.length?{str:o("L").length&&o("P").length||o("S").length?"S":o("L").length?"L":"P",nry:a,grupa:!0}:{str:e||"S",nry:[]}}let s=(sn[t]?sn[t].nry:[t]).flatMap(a=>(n.poId.get(a)||[]).filter(o=>!sn[t]||!n.E[o].cz)).filter(a=>!n.E[a].plec||!i||n.E[a].plec===i),r=a=>s.filter(o=>n.E[o].str===a);if(!s.length)return{str:e||"S",nry:[]};if(sn[t]||My.test(t)||r("S").length)return{str:"S",nry:s};for(let a of[e,"S","L","P"])if(a){let o=r(a);if(o.length)return{str:a,nry:o}}return{str:"S",nry:s}}function nr(n,t){if(n.wrotny&&n.E[t].kol===2){let a=n.wrotny,o=nr(n,a.zyla),l=t,h=n.E[t].dl,c=[];for(;l>=0&&c.length<30&&n.E[l].kol===2;){c.unshift({nr:l,od:n.E[l].d0,do:h});let u=n.E[l];h=u.rod>=0?u.ul*n.E[u.rod].dl:0,l=u.rod}for(let u of a.gal)u!==t&&o.push({nr:u,od:n.E[u].d0,do:n.E[u].dl,bok:!0});return o.push(...c),o.razem=n.E[t].d0+n.E[t].dl,o.wrotna=!0,o}let e=[],i=t,s=n.E[t].dl;for(;i>=0&&e.length<40;){e.unshift({nr:i,od:0,do:s});let a=n.E[i];s=a.rod>=0?a.ul*n.E[a.rod].dl:0,i=a.rod}let r=0;for(let a of e)a.od=r,r+=a.do;return e.razem=r,e}var Ai=1e3;function we(n,t,e){if(t>=Ai&&n.dod){let l=3*Math.min(n.dod.n-1,Math.round(t)-Ai);return e[0]=n.dod.P[l],e[1]=n.dod.P[l+1],e[2]=n.dod.P[l+2],e[3]=.4,e}let i=0,s=n.n-1;for(t=co(t,0,n.dl);s-i>1;){let l=i+s>>1;n.s[l]<=t?i=l:s=l}let r=(t-n.s[i])/Math.max(1e-6,n.s[s]-n.s[i]),a=3*i,o=3*s;return e[0]=n.P[a]+(n.P[o]-n.P[a])*r,e[1]=n.P[a+1]+(n.P[o+1]-n.P[a+1])*r,e[2]=n.P[a+2]+(n.P[o+2]-n.P[a+2])*r,e[3]=n.r[i]+(n.r[s]-n.r[i])*r,e}var ho={noc:{tloA:"#33241f",tloB:"#0d090a",podloga:"#e8b48c",podlogaMoc:.16,cien:.75,zywy:"#e0232c",gleb:"#7d0a14",obrys:"#1d0204",polysk:1,tlum:"#6b3a37",tlumMoc:.8,tlumA:.4,duch:"#8f1720",duchJ:"#ff9f8a",duchT:"#d9464a",duchMoc:.74,zloto:"#ffcf6b",poswiata:"#ff5a3c",poswiataMoc:.75,skora:"#f0b394",skoraMoc:.62,wlos:"rgba(255,226,206,.62)",wlosT:"rgba(12,7,7,.55)",kropka:"#ffe9d8"},dzien:{tloA:"#fffaf0",tloB:"#ecdcc0",podloga:"#7b5a3f",podlogaMoc:.2,cien:.32,zywy:"#cf1f2a",gleb:"#86101b",obrys:"#4a0a10",polysk:.8,tlum:"#d9a99c",tlumMoc:.78,tlumA:.5,duch:"#a01f2a",duchJ:"#ffcdbb",duchT:"#c93841",duchMoc:.74,zloto:"#f0a019",poswiata:"#ff8a4a",poswiataMoc:.6,skora:"#c98a6a",skoraMoc:.55,wlos:"rgba(91,68,53,.75)",wlosT:"rgba(255,250,240,.8)",kropka:"#5b2a25"}},rc={noc:{zywy2:"#5a63c8",gleb2:"#1f2160",duch2:"#a9b0ff",tlum2:"#3b3b5e",zywy3:"#1f9aa6",gleb3:"#07404e",duch3:"#8fe6ea",tlum3:"#2b4a4f"},dzien:{zywy2:"#4a53b4",gleb2:"#232766",duch2:"#7f87dc",tlum2:"#b3b2cc",zywy3:"#0f7f8c",gleb3:"#0a4753",duch3:"#8ed3d6",tlum3:"#a9c6c8"}},bu={t:{noc:rc.noc,dzien:rc.dzien},z:{noc:{zywy:"#3a6fd6",gleb:"#10265f",obrys:"#040919",polysk:.92,tlum:"#32405c",duch:"#24468f",duchJ:"#a9c8ff",duchT:"#4f7fd8",poswiata:"#4f8dff",zywy2:"#e0232c",gleb2:"#7d0a14",duch2:"#ff9f8a",tlum2:"#6b3a37"},dzien:{zywy:"#2a5ab8",gleb:"#122a58",obrys:"#0a1733",polysk:.72,tlum:"#a9b6cf",duch:"#27478c",duchJ:"#bcd2f7",duchT:"#4470bd",poswiata:"#5b93f0",zywy2:"#cf1f2a",gleb2:"#86101b",duch2:"#ffcdbb",tlum2:"#d9a99c"}},o:{noc:{zywy:"#e8c9a8",gleb:"#8a5a3c",obrys:"#20120a",tlum:"#5f4c3d",duch:"#8a6a4e",duchJ:"#ffe7c8",duchT:"#d8b48c",poswiata:"#ffd9a0",zywy2:"#8fc7c4",gleb2:"#2f5f60",duch2:"#c8f0ec",tlum2:"#47605f",fala:"#bfe9ff",dod:["#e0343a","#4a7be0","#63b56b","#f0c94a","#ffdf9a","#7fe0e6"]},dzien:{zywy:"#efcfa6",gleb:"#b98455",obrys:"#6b4526",tlum:"#dcc8b0",duch:"#7a5a40",duchJ:"#f3dcc0",duchT:"#a87c56",poswiata:"#e8b070",zywy2:"#4f9a98",gleb2:"#24595a",duch2:"#9ad4d0",tlum2:"#b9d0ce",fala:"#5fb4d8",dod:["#cf1f2a","#2a5ab8","#3d8f4a","#c99a12","#8a4a12","#0f7f8c"]}},p:{noc:{zywy:"#93bf46",gleb:"#3d5a14",obrys:"#10160a",tlum:"#4d5a36",duch:"#5d7a30",duchJ:"#e2f3bd",duchT:"#a5cc70",poswiata:"#e4f29a",zywy2:"#ecb75c",gleb2:"#7c5418",duch2:"#ffe3ab",tlum2:"#6b573a",zywy3:"#e6cdb4",gleb3:"#7d6250",duch3:"#fff1e2",tlum3:"#66554a",fala:"#fff0b0",dod:["#e0343a","#4a7be0","#63b56b","#f0c94a","#ffe08c","#ffb06a","#1f9aa6"]},dzien:{zywy:"#6f9a28",gleb:"#38500f",obrys:"#26350c",tlum:"#c3cfa6",duch:"#5d7a30",duchJ:"#dcebbd",duchT:"#7fa23f",poswiata:"#a8c85a",zywy2:"#d1922a",gleb2:"#7a4f10",duch2:"#f3d08e",tlum2:"#e0cba4",zywy3:"#c99f7c",gleb3:"#7a5438",duch3:"#ecd5bf",tlum3:"#dccabb",fala:"#e8a53a",dod:["#cf1f2a","#2a5ab8","#3d8f4a","#c99a12","#8a3f12","#b8560f","#0f7f8c"]}}},Wi={chrzastka:["#a9cfd6","#8fbcc6",4],miesien:["#9c4a42","#a8544a",3],wiezadlo:["#d9ccb0","#c9b894",3],blona:["#d8c3a6","#cbb18e",4],kosc:["#e2d3b4","#d8c6a2",4],sluzowka:["#d98c84","#d4827a",0],oplucna:["#86c5d8","#5aa6c0",0],wezel:["#7fb872","#5f9e55",1],obszar:["#ffc35a","#e79a1c",4],jama:["#6fd0dc","#2f9fb4",0],przewod:["#6fd0dc","#2f9fb4",0],zatoka:["#b79ae6","#8a68c8",0],jama2:["#e0ab6c","#cf8f3e",0],gruczol:["#d8b070","#c0924c",1],droga:["#e8c9a8","#c79a72",0],szklo:["#cfe0e6","#9fb8c2",0],jelito:["#cf8379","#d2948a",2],krete:["#dba391","#e0b3a2",2],okreznica:["#c99e80","#d0ab8d",2],zoladek:["#d68f7d","#dba290",3],przelyk:["#cb8776","#d09886",3],watroba:["#87463a","#985a4b",1],zolc:["#7d9640","#82a04c",0],trzustka:["#dfb581","#e2c190",1],slinianka:["#dcb492","#debb9b",1],sledziona:["#80485f","#8e5a71",1],zab:["#f3ead4","#f0e4c8",4],mleczny:["#f3f6fb","#eef2f8",0],"mleczny-korzen":["#ece2cc","#e8dabb",4],szkliwo:["#fcf8ee","#f8f2e2",0],zebina:["#e8d29c","#dec384",4],cement:["#cfbb90","#bfa876",4],miazga:["#da5a50","#cb4a41",0],dziaslo:["#df8986","#d27571",0],jezyk:["#d2736c","#c5625a",0],warga:["#d87b70","#cb685c",0],otrzewna:["#8fd0d8","#5fb3c0",0],krezka:["#e4cb92","#d5b670",0],siec:["#ecc976","#deb352",1],tluszcz:["#f0d68e","#e4c268",1],nerw:["#f0c94a","#d8ab1e",0],plat1:["#e89a8c","#e0877a",0],plat2:["#f0c27a","#e6ad55",0],plat3:["#c98fd0","#b574c0",0],plat4:["#8fc4e8","#66a8d8",0],plat5:["#92d0a0","#68b87c",0],segment1:["#e8877c","#dc6f64",0],segment2:["#f0b46a","#e49c42",0],segment3:["#e8d877","#d2be4a",0],segment4:["#a8d67a","#86bd52",0],segment5:["#6fcf9f","#46b37e",0],segment6:["#62c8d2","#3aa9b6",0],segment7:["#7aaef0","#5590dc",0],segment8:["#a596ee","#8573d8",0],segment9:["#d68fe0","#bf70cc",0],segment10:["#ee92b4","#dc7098",0]},_n={blona:[.8,1],sluzowka:[1,1],oplucna:[.16,.5],obszar:[0,1],jama:[.45,.85],przewod:[.45,.85],zatoka:[.62,.9],szklo:[.12,.4],otrzewna:[.16,.5],krezka:[.55,.92],siec:[.62,.95],tluszcz:[.7,1],mleczny:[.42,1],"mleczny-korzen":[.42,1]},uo=(n,t)=>({...ho[n],...rc[n],...(bu[t]||bu.t)[n]}),Mu=`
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
.a3d.up.noc .a3d-n{color:#fbeedd;text-shadow:0 0 2px #140c08,0 0 4px #140c08,0 0 7px #140c08,0 1px 10px #140c08}.a3d.up.dzien .a3d-n{color:#5a2f14}
.a3d.up.noc .a3d-n.rodz{color:#cfe39a}.a3d.up.dzien .a3d-n.rodz{color:#4c6a1c}
.a3d.up.noc .a3d-n.akt{background:#b5471f;color:#fff8ee}.a3d.up.dzien .a3d-n.akt{background:#a43f1a;color:#fffaf0}
.a3d.up.noc .a3d-n.num:not(.akt){background:#1c130de6;border-color:#dd8a5c;color:#ffe9d8}.a3d.up.dzien .a3d-n.num:not(.akt){border-color:#b5562c;color:#7a3212}
.a3d.up .a3d-n.zak{background:#b5471f!important}
@media (prefers-reduced-motion:reduce){.a3d-n,.a3d-dym{transition:none}}`,si=n=>{let t=parseInt(n.slice(1,7),16);return[t>>16&255,t>>8&255,t&255].map(e=>(e/=255,e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)))};var Sy=n=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(n);let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<e.length;i++)e[i]=t.charCodeAt(i);return e},zu=async n=>{let t=Sy(n);return typeof DecompressionStream>"u"?zy(t):new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},ac=n=>zu(n);function zy(n){let t=10,e=0,i=0,s=new Uint8Array(n[n.length-4]|n[n.length-3]<<8|n[n.length-2]<<16|n[n.length-1]<<24>>>0),r=0,a=g=>{for(;e<g;)i|=n[t++]<<e,e+=8;let d=i&(1<<g)-1;return i>>>=g,e-=g,d},o=g=>{let d=new Uint16Array(16),y=new Uint16Array(16),f=new Uint16Array(g.length);for(let p of g)d[p]++;d[0]=0;for(let p=1;p<16;p++)y[p]=y[p-1]+d[p-1];return g.forEach((p,_)=>{p&&(f[y[p]++]=_)}),{c:d,s:f}},l=g=>{let d=0,y=0,f=0;for(let p=1;p<16;p++){d|=a(1);let _=g.c[p];if(d-_<y)return g.s[f+d-y];f+=_,y=y+_<<1,d<<=1}throw Error("gzip")},h=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],c=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],u=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],m=g=>g<2?0:(g>>1)-1;for(let g=0;!g;){g=a(1);let d=a(2);if(!d){e=i=0;let p=n[t]|n[t+1]<<8;t+=4,s.set(n.subarray(t,t+p),r),r+=p,t+=p;continue}let y,f;if(d===1)y=o(Array.from({length:288},(p,_)=>_<144?8:_<256?9:_<280?7:8)),f=o(Array(30).fill(5));else{let p=a(5)+257,_=a(5)+1,S=a(4)+4,M=Array(19).fill(0),v=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];for(let b=0;b<S;b++)M[v[b]]=a(3);let w=o(M),x=[];for(;x.length<p+_;){let b=l(w);if(b<16)x.push(b);else{let k=b===16?x[x.length-1]:0,z=b===16?3+a(2):b===17?3+a(3):11+a(7);for(;z--;)x.push(k)}}y=o(x.slice(0,p)),f=o(x.slice(p))}for(;;){let p=l(y);if(p<256)s[r++]=p;else{if(p===256)break;{let _=h[p-257]+a(c[p-257]),S=l(f),M=u[S]+a(m(S));for(;_--;)s[r]=s[r-M],r++}}}}return s}var Ay=()=>new Promise(n=>setTimeout(n));function Ty(n,t,e,i,s,r,a){a.fill(0,e*3,(e+i)*3);for(let o=s;o<r;o+=3){let l=t[o]*3,h=t[o+1]*3,c=t[o+2]*3,u=n[l],m=n[l+1],g=n[l+2],d=n[h]-u,y=n[h+1]-m,f=n[h+2]-g,p=n[c]-u,_=n[c+1]-m,S=n[c+2]-g,M=y*S-f*_,v=f*p-d*S,w=d*_-y*p;a[l]+=M,a[l+1]+=v,a[l+2]+=w,a[h]+=M,a[h+1]+=v,a[h+2]+=w,a[c]+=M,a[c+1]+=v,a[c+2]+=w}for(let o=e*3,l=(e+i)*3;o<l;o+=3){let h=Math.hypot(a[o],a[o+1],a[o+2]);h>1e-12?(a[o]/=h,a[o+1]/=h,a[o+2]/=h):(a[o]=a[o+1]=0,a[o+2]=1)}}function Ey(n,t,e,i){let s=e>=0?1:-1,r=-1/(s+e),a=n*t*r;i[0]=1+s*n*n*r,i[1]=s*a,i[2]=-s*n,i[3]=a,i[4]=s+t*t*r,i[5]=-t}var Su=1/100;async function sr(n,{plynnie:t=!0}={}){let e={};await Promise.all(Object.keys(n.s).map(async Q=>{e[Q]=await zu(n.s[Q])}));let i=0,s=0;for(let Q of n.ob){let st=Q.l==null?1:2;i+=Q.nv*st,s+=Q.nt*st}let r=new Float32Array(i*3),a=new Float32Array(i*3),o=new Uint8Array(i),l=new Uint8Array(i),h=new Uint8Array(i),c=n.wl?new Uint8Array(i*4):null,u=new Uint16Array(i),m=new Uint32Array(s*3),g=[],{sy:d,od:y,pl:f,ph:p,no:_}=e,S=0,M=0,v=0,w=0,x=0,b=0,k=0,z=0,E=0,C=0,P=performance.now(),U=()=>{v||(M=d[S++],v=3);let Q=M%5;return M=(M-Q)/5,v--,Q},B=()=>{let Q=0,st=1,kt;do kt=y[w++],Q+=(kt&127)*st,st*=128;while(kt&128);return Q},X=Math.max(...n.ob.map(Q=>Q.nv)),I=Math.max(...n.ob.map(Q=>Q.nt)),D=new Int32Array(X*3),L=new Float64Array(6),W=new Int32Array(I*3+9),Z=new Int32Array(I*3+9),V=new Int32Array(I*3+9),J=new Int32Array(I*3+9),N=new Int32Array(I*3+9),K=new Uint8Array(I*3+9),tt=new Int32Array(I*3+9),ut=[e.a0,e.a1,e.a2,e.w0,e.w1,e.w2,e.w3];for(let Q of n.ob){let st=E,kt=C,H=!!Q.w,et=g.length,rt=0,yt=0,Pt=0,ft=0,Yt=(Tt,F,qt)=>{let Ht=rt++,Ct=Ht*3,pt=Tt*3,ie=F*3,Rt=qt*3,Ft=x*3;x++;for(let at=0;at<3;at++){let nt=f[Ft+at]|p[Ft+at]<<8,dt=nt>>>1^-(nt&1);D[Ct+at]=dt+(qt>=0?D[pt+at]+D[ie+at]-D[Rt+at]:Tt>=0?D[pt+at]:0)}let R=st+Ht,A=(at,nt,dt)=>qt>=0?at[(st+Tt)*nt+dt]+at[(st+F)*nt+dt]+1>>1:Tt>=0?at[(st+Tt)*nt+dt]:128,q=(at,nt,dt)=>{let ht=at[nt];return dt+(ht>>>1^-(ht&1))&255};if(o[R]=q(ut[0],k,A(o,1,0)),l[R]=q(ut[1],k,A(l,1,0)),h[R]=q(ut[2],k,A(h,1,0)),k++,H){for(let at=0;at<4;at++)c[R*4+at]=q(ut[3+at],z,A(c,4,at));z++}return Ht},Lt=(Tt,F,qt)=>{m[C++]=st+Tt,m[C++]=st+F,m[C++]=st+qt,yt++},ne=(Tt,F,qt)=>(W[Pt]=Tt,Z[Pt]=F,V[Pt]=qt,K[Pt]=1,Pt++),Qt=Tt=>{K[Tt]=0,J[N[Tt]]=J[Tt],N[J[Tt]]=N[Tt]},me=Tt=>{let F=N[Tt];if(F!==Tt&&W[F]===Z[Tt]&&Z[F]===W[Tt]){Qt(F),Qt(Tt);return}F=J[Tt],F!==Tt&&W[F]===Z[Tt]&&Z[F]===W[Tt]&&(Qt(F),Qt(Tt))};for(;yt<Q.nt;){let Tt=[0,0,0];for(let Ct=0;Ct<3;Ct++){let pt=B();Tt[Ct]=pt?rt-pt:Yt(rt-1,-1,-1)}Lt(Tt[0],Tt[1],Tt[2]);let F=ne(Tt[0],Tt[1],Tt[2]),qt=ne(Tt[1],Tt[2],Tt[0]),Ht=ne(Tt[2],Tt[0],Tt[1]);for(J[F]=qt,J[qt]=Ht,J[Ht]=F,N[F]=Ht,N[qt]=F,N[Ht]=qt,ft=0,tt[ft++]=F,tt[ft++]=qt,tt[ft++]=Ht;ft;){let Ct=tt[--ft];if(!K[Ct])continue;let pt=U(),ie=W[Ct],Rt=Z[Ct];if(pt===0){Qt(Ct);continue}if(pt===2){let nt=J[Ct],dt=Z[nt];Lt(Rt,ie,dt),Qt(nt);let ht=ne(ie,dt,Rt);J[ht]=J[Ct],N[ht]=N[Ct],J[N[Ct]]=ht,N[J[Ct]]=ht,J[ht]===Ct&&(J[ht]=ht),N[ht]===Ct&&(N[ht]=ht),K[Ct]=0,me(ht),K[ht]&&(tt[ft++]=ht);continue}if(pt===3){let nt=N[Ct],dt=W[nt];Lt(Rt,ie,dt),Qt(nt);let ht=ne(dt,Rt,ie);J[ht]=J[Ct],N[ht]=N[Ct],J[N[Ct]]=ht,N[J[Ct]]=ht,J[ht]===Ct&&(J[ht]=ht),N[ht]===Ct&&(N[ht]=ht),K[Ct]=0,me(ht),K[ht]&&(tt[ft++]=ht);continue}let Ft=pt===1?Yt(ie,Rt,V[Ct]):rt-B();Lt(Rt,ie,Ft);let R=ne(ie,Ft,Rt),A=ne(Ft,Rt,ie),q=N[Ct],at=J[Ct];J[R]=A,N[A]=R,q===Ct?(J[A]=R,N[R]=A):(N[R]=q,J[q]=R,J[A]=at,N[at]=A),K[Ct]=0,pt===4&&(me(R),K[A]&&me(A)),K[R]&&(tt[ft++]=R),K[A]&&(tt[ft++]=A)}}for(let Tt=0,F=st*3;Tt<rt*3;Tt+=3,F+=3)r[F]=Q.q[0]+D[Tt]*Q.q[3],r[F+1]=Q.q[1]+D[Tt+1]*Q.q[3],r[F+2]=Q.q[2]+D[Tt+2]*Q.q[3];Ty(r,m,st,rt,kt,C,a);for(let Tt=st*3,F=(st+rt)*3;Tt<F;Tt+=3,b+=2){let qt=_[b],Ht=_[b+1];if(!qt&&!Ht)continue;let Ct=(qt>>>1^-(qt&1))*Su,pt=(Ht>>>1^-(Ht&1))*Su,ie=a[Tt],Rt=a[Tt+1],Ft=a[Tt+2],R=Math.sqrt(Math.max(0,1-Ct*Ct-pt*pt));Ey(ie,Rt,Ft,L);let A=L[0]*Ct+L[3]*pt+ie*R,q=L[1]*Ct+L[4]*pt+Rt*R,at=L[2]*Ct+L[5]*pt+Ft*R,nt=Math.hypot(A,q,at)||1;a[Tt]=A/nt,a[Tt+1]=q/nt,a[Tt+2]=at/nt}u.fill(et,st,st+rt),E+=rt;let Ye=(Tt,F,qt,Ht)=>{let Ct=[1e9,1e9,1e9],pt=[-1e9,-1e9,-1e9],ie=0;for(let dt=F*3;dt<(F+rt)*3;dt+=3)for(let ht=0;ht<3;ht++){let ot=r[dt+ht];ot<Ct[ht]&&(Ct[ht]=ot),ot>pt[ht]&&(pt[ht]=ot)}let Rt=Ct.map((dt,ht)=>(dt+pt[ht])/2);for(let dt=F*3;dt<(F+rt)*3;dt+=3)ie=Math.max(ie,Math.hypot(r[dt]-Rt[0],r[dt+1]-Rt[1],r[dt+2]-Rt[2]));let{id:Ft,n:R,la:A,g:q,mat:at,gleb:nt}=Q;g.push({id:Ft,n:R,la:A,g:q,mat:at,gleb:nt,str:Tt,...Q.d,t:[qt,Q.nt*3],w:[F,rt],b:[...Rt,ie],...Ht?{lustro:!0}:{}})};if(Ye(Q.str||"S",st,kt),Q.l!=null){let Tt=E-st,F=C;for(let qt=st*3,Ht=E*3,Ct=E*3;qt<Ct;qt+=3,Ht+=3)r[Ht]=Q.l-r[qt],r[Ht+1]=r[qt+1],r[Ht+2]=r[qt+2],a[Ht]=-a[qt],a[Ht+1]=a[qt+1],a[Ht+2]=a[qt+2];o.copyWithin(E,st,st+rt),l.copyWithin(E,st,st+rt),h.copyWithin(E,st,st+rt),c&&c.copyWithin(E*4,st*4,(st+rt)*4),u.fill(et+1,E,E+rt);for(let qt=kt;qt<F;qt+=3)m[C++]=m[qt]+Tt,m[C++]=m[qt+2]+Tt,m[C++]=m[qt+1]+Tt;E+=rt,Ye("P",E-rt,F,1)}t&&performance.now()-P>9&&(await Ay(),P=performance.now())}return{pak:n.pak,n:i,poz:r,nor:a,ao:o,go:l,kr:h,wl:c,nr:u,idx:m,obiekty:g}}function cc(n,t){let e=new n.BufferGeometry,i=t.n,s=new Int16Array(i*4),r=new Uint8Array(i*4),a=new Uint16Array(i*2);for(let h=0;h<i;h++)s[h*4]=t.nor[h*3]*32767,s[h*4+1]=t.nor[h*3+1]*32767,s[h*4+2]=t.nor[h*3+2]*32767,r[h*4]=t.ao[h],r[h*4+1]=t.go[h],r[h*4+2]=t.kr[h],a[h*2]=t.nr[h];e.setAttribute("position",new n.BufferAttribute(t.poz,3)),e.setAttribute("normal",new n.BufferAttribute(s,4,!0)),e.setAttribute("aSw",new n.BufferAttribute(r,4,!0)),e.setAttribute("aNr",new n.BufferAttribute(a,2)),t.wl&&e.setAttribute("aWl",new n.BufferAttribute(t.wl,4,!0)),e.setIndex(new n.BufferAttribute(t.idx,1));let o=[];for(let h of t.obiekty)o[o.length-1]!==h.mat&&(o.push(h.mat),e.addGroup(h.t[0],0,o.length-1)),e.groups[e.groups.length-1].count+=h.t[1];e.userData.maty=o;let l=0;for(let h of t.obiekty)l=Math.max(l,Math.hypot(h.b[0],h.b[1],h.b[2]-780)+h.b[3]);return e.boundingSphere=new n.Sphere(new n.Vector3(0,0,780),l),e}function ky(n,t=64){let e=new Uint8Array(t*t*t*4),i=(d,y,f,p)=>{let _=Math.imul(d,374761393)^Math.imul(y,668265263)^Math.imul(f,873357470)^Math.imul(p,1103515245);return _=Math.imul(_^_>>>13,1274126177),((_^_>>>16)>>>0)/4294967296},s=(d,y)=>{let f=new Float32Array(d*d*d);for(let v=0;v<f.length;v++)f[v]=i(v%d,(v/d|0)%d,v/d/d|0,y);let p=t/d,_=v=>v*v*v*(v*(v*6-15)+10),S=new Float32Array(t*t*t),M=0;for(let v=0;v<t;v++){let w=v/p|0,x=_(v/p-w),b=(w+1)%d;for(let k=0;k<t;k++){let z=k/p|0,E=_(k/p-z),C=(z+1)%d;for(let P=0;P<t;P++){let U=P/p|0,B=_(P/p-U),X=(U+1)%d,I=(J,N)=>{let K=f[U+J*d+N*d*d];return K+(f[X+J*d+N*d*d]-K)*B},D=I(z,w),L=I(C,w),W=I(z,b),Z=I(C,b),V=D+(L-D)*E;S[M++]=V+(W+(Z-W)*E-V)*x}}}return S},r=s(4,1),a=s(8,2),o=s(16,3),l=s(32,4),h=8,c=t/h,u=new Float32Array(h*h*h*3);for(let d=0;d<h*h*h;d++)for(let y=0;y<3;y++)u[d*3+y]=.04+.92*i(d%h,(d/h|0)%h,d/h/h|0,9+y);let m=0;for(let d=0;d<t;d++)for(let y=0;y<t;y++)for(let f=0;f<t;f++,m++){let p=(f+.5)/c,_=(y+.5)/c,S=(d+.5)/c,M=p|0,v=_|0,w=S|0,x=9,b=9;for(let k=-1;k<2;k++)for(let z=-1;z<2;z++)for(let E=-1;E<2;E++){let C=((M+E+h)%h+(v+z+h)%h*h+(w+k+h)%h*h*h)*3,P=M+E+u[C]-p,U=v+z+u[C+1]-_,B=w+k+u[C+2]-S,X=P*P+U*U+B*B;X<x?(b=x,x=X):X<b&&(b=X)}e[m*4]=255*(r[m]*.55+a[m]*.3+o[m]*.15),e[m*4+1]=255*(o[m]*.5+l[m]*.5),e[m*4+2]=255*Math.min(1,Math.sqrt(x)),e[m*4+3]=255*Math.min(1,(Math.sqrt(b)-Math.sqrt(x))*1.6)}let g=new n.Data3DTexture(e,t,t,t);return g.format=n.RGBAFormat,g.type=n.UnsignedByteType,g.wrapS=g.wrapT=g.wrapR=n.RepeatWrapping,g.magFilter=n.LinearFilter,g.minFilter=n.LinearMipmapLinearFilter,g.generateMipmaps=!0,g.needsUpdate=!0,g}var Au={noc:{klucz:[1,.925,.82],sila:1.22,wyp:[.62,.7,.82],silaW:.085,tyl:[1,.7,.48],silaT:.62,niebo:[1,.92,.84],silaN:.34,ziemia:[.55,.3,.2],silaZ:.1,mgla:[.03,.021,.018],skora:[1,.7,.52],skoraSila:1.35},dzien:{klucz:[1,.96,.89],sila:1.02,wyp:[.75,.83,.95],silaW:.17,tyl:[1,.93,.84],silaT:.1,niebo:[1,.985,.96],silaN:.52,ziemia:[.86,.66,.52],silaZ:.2,mgla:[.9,.855,.77],skora:[.72,.43,.3],skoraSila:.8}},Tu=`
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
}`,Cy=`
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
}`,Ry=`
precision highp float; precision highp sampler3D;
uniform sampler3D tSzum; uniform float uKrycie; uniform vec3 uMglaK; uniform vec2 uMgla; uniform vec4 uBarwa, uBarwa2;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; flat in vec3 vWi; flat in float vNt; /* vNt: 1 = narz\u0105d, kt\xF3rego soczewka nie wycina (serce, nerki, m\xF3zg) */
#ifdef WLOKNA
in vec4 vWl;
#endif
layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${Tu}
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
  float wyb = step(.996, vSt.z), blk = mix(vSt.z, .12, wyb); alb = mix(alb, vec3(.896, .381, .042) * (.62 + 1.1 * dot(alb, vec3(.3, .5, .2))), .60 * wyb);   /* blask = 1: wybrana cz\u0119\u015B\u0107 w barwie wyr\xF3\u017Cnienia (pole bry\u0142y sw) */
  vec3 kolor = oswietl(alb, N, V, ao, go, r, f0, pod, owin);
  kolor *= 1. - .72 * vSt.y; kolor = mix(kolor, kolor * 1.25 + vec3(.55, .22, .10) * (.15 + pow(1. - max(dot(N, V), 0.), 2.)), blk);
  if (uMgla.y > 0.) kolor = mix(kolor, uMglaK, smoothstep(uMgla.x, uMgla.x + uMgla.y, -vPk.z) * .55);
  /*WSTAWKA_ALFA*/
  gl_FragColor = vec4(kolor, alfa);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Py=n=>{let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return[16,8,0].map(e=>t((n>>e&255)/255))},Mt=n=>`vec3(${Py(n).map(t=>t.toFixed(4)).join(",")})`,lc={kosc:{frag:`
    vec4 a = sz(P * .0085), b = sz(P * .041 + a.r * .15); float por = sz(P * .5).g;
    alb = mix(${Mt(15261128)}, ${Mt(14403750)}, smoothstep(.34, .70, a.r) * .85); alb = mix(alb, ${Mt(15854300)}, smoothstep(.52, .72, b.r) * .30); alb *= .94 + .12 * b.g;
    alb *= 1. + .22 * max(kr, 0.) - .16 * smoothstep(.55, .78, por) * bl; float zag = clamp((1. - ao) * 1.15 - kr * .30, 0., 1.); alb = mix(alb, ${Mt(8145448)}, smoothstep(.12, .95, zag) * .88); alb *= mix(1., .78, smoothstep(.1, -.8, kr));
    N = relief(N, szg(P * .8).g * .045 + b.g * .09, bl * .6); r = .50 + .14 * b.r; f0 = .040; pod = ${Mt(11027231)} * alb * .42; owin = .14;`},zab:{frag:`alb = mix(${Mt(15986401)}, ${Mt(14468241)}, smoothstep(.08, .7, 1. - ao)); alb *= 1. + .08 * kr; r = .24; f0 = .06; owin = .28; pod = ${Mt(14723192)} * .10;`},chrzastka:{frag:`float a = sz(P * .02).r; alb = mix(${Mt(13686223)}, ${Mt(14867659)}, a); alb = mix(alb, ${Mt(8810588)}, (1. - ao) * .6); r = .38; f0 = .045; owin = .30; pod = ${Mt(13216140)} * .08;`},miesien:{wlokna:!0,frag:`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .046, vWl.x * vWi.y * .0022 + vWi.z)), d = sz(vec3(vWl.yz * vWi.x * .15, vWl.x * vWi.y * .005 + vWi.z)); float peczek = smoothstep(.32, .68, w.r), wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.3, mm)), wlo2 = mix(.5, d.g, bl);
    alb = mix(${Mt(6957866)}, ${Mt(9654345)}, peczek * .55 + .45 * wlo); alb *= .80 + .26 * wlo + .16 * wlo2; alb = mix(alb, ${Mt(12488576)}, (1. - smoothstep(.0, .04, abs(w.r - .5))) * .11 * (1. - smoothstep(.5, 1.6, mm)));
    float sc = smoothstep(.30, .70, vWl.w + (wlo - .5) * .40 + (w.r - .5) * .60); vec3 sci = mix(${Mt(11313551)}, ${Mt(14472389)}, wlo * .6 + .4 * wlo2); alb = mix(alb, sci, sc);
    ao = ao * mix(1., ao, .55); float zag = clamp((1. - ao) * 1.15 - kr * .25, 0., 1.); alb = mix(alb, alb * ${Mt(9195592)}, smoothstep(.12, 1., zag)); alb *= 1. + .16 * kr;
    N = relief(N, w.r * .65 + wlo * .14 + wlo2 * .04, .50 * (1. - smoothstep(.5, 1.8, mm)) * (1. - sc * .6)); r = mix(.50, .36, sc); f0 = .042; pod = mix(${Mt(11550762)} * .10, ${Mt(13212272)} * .10, sc); owin = .15;`},sciegno:{wlokna:!0,frag:`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .046, vWl.x * vWi.y * .0022 + vWi.z)), d = sz(vec3(vWl.yz * vWi.x * .15, vWl.x * vWi.y * .005 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.4, mm)), wlo2 = mix(.5, d.g, bl);
    alb = mix(${Mt(10721930)}, ${Mt(14538440)}, w.r * .45 + wlo * .38 + wlo2 * .17); ao *= mix(1., ao, .4); alb = mix(alb, ${Mt(8017988)}, clamp((1. - ao) * .7, 0., 1.)); N = relief(N, w.r * .45 + wlo * .16, .4 * (1. - smoothstep(.5, 1.8, mm))); r = .36; f0 = .048; pod = ${Mt(13212272)} * .08; owin = .20;`},blona:{przezr:!0,dwustronny:!0,frag:`
    vec4 w = sz(P * vec3(.05, .05, .012)), d = sz(P * vec3(.16, .16, .03)); alb = mix(${Mt(14727590)}, ${Mt(15983315)}, w.g * .6 + d.g * .4 * bl); r = .32; f0 = .05; owin = .4; alfa *= .50 + .35 * pow(1. - abs(dot(N, V)), 1.5) + .12 * (w.g - .5);`},serce:{wlokna:!0,frag:`
    vec4 a = sz(P * .02), w = szg(vec3(vWl.yz * vWi.x * .050, vWl.x * vWi.y * .0040 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.2, mm)); alb = mix(${Mt(7023144)}, ${Mt(9982026)}, w.r * .55 + a.r * .25 + wlo * .20); alb *= .86 + .28 * wlo;
    vec4 g = sz(P * .034 + a.gba * .05); float tl = smoothstep(.40, .86, vWl.w * .95 + (a.r - .5) * .60 + (g.r - .5) * .35 + (1. - ao) * .25 - kr * .20), zr = smoothstep(.0, .5, g.b); vec3 tlu = mix(${Mt(14200950)}, ${Mt(15718828)}, g.r * .55 + g.g * .45); tlu *= .90 + .12 * zr; alb = mix(alb, tlu, tl * .74);
    alb = mix(alb, alb * ${Mt(10115664)}, smoothstep(.2, 1., 1. - ao)); alb *= 1. + .12 * kr; N = relief(N, mix(w.r * .35 + wlo * .10, g.b * .55 + g.r * .5, tl), .50 * (1. - smoothstep(.3, 1.2, mm))); r = mix(.34, .30, tl); f0 = .05; pod = mix(${Mt(11546654)} * .09, ${Mt(14721104)} * .12, tl); owin = .16;`},krezka:{przezr:!0,dwustronny:!0,frag:`vec4 w = sz(P * .03); alb = mix(${Mt(14925734)}, ${Mt(15982790)}, w.r); r = .36; f0 = .05; owin = .4; alfa *= .10 + .42 * pow(1. - abs(dot(N, V)), 2.) + .10 * smoothstep(.5, .75, w.r);`},naczynie:{frag:`vec4 a = sz(P * .05); alb = mix(${Mt(6184838)}, ${Mt(8158112)}, a.r); alb = mix(alb, ${Mt(3089208)}, (1. - ao) * .6); N = relief(N, sz(P * .16).g * .12, bl * .5); r = .30; f0 = .05; pod = ${Mt(9058912)} * .10; owin = .18;`},zyla:{frag:`vec4 a = sz(P * .05); alb = mix(${Mt(4611206)}, ${Mt(6717608)}, a.r); alb = mix(alb, ${Mt(1844280)}, (1. - ao) * .6); N = relief(N, sz(P * .16).g * .12, bl * .5); r = .30; f0 = .05; pod = ${Mt(5913200)} * .08; owin = .18;`},pluco:{frag:`
    vec4 a = sz(P * .012), k = sz(P * .021 + a.rgb * .05), m = sz(P * .062); alb = mix(${Mt(12615800)}, ${Mt(14528420)}, a.r * .6 + m.b * .55); float ln = (1. - smoothstep(.02, .16, k.a)) * .55 + (1. - smoothstep(.02, .22, m.a)) * .30 * (1. - smoothstep(.6, 2., mm)); alb = mix(alb, ${Mt(5124152)}, ln * (.35 + .5 * a.g)); alb = mix(alb, ${Mt(7221036)}, smoothstep(.2, 1., 1. - ao) * .8); alb *= 1. + .10 * kr;
    N = relief(N, m.b * .9 + k.b * .8, .35 * (1. - smoothstep(.8, 2.6, mm))); r = .42; f0 = .05; pod = ${Mt(13652026)} * .13; owin = .24;`},narzad:{frag:`
    int od = int(vKo.w * 255. + .5); vec3 bz = pow(vKo.rgb, vec3(2.2)); vec4 a = sz(P * .014), b = sz(P * .05); alb = bz * (.82 + .36 * a.r) * (.90 + .20 * b.g); float h = b.r * .5; r = .30 + .10 * a.g; f0 = .055;
    if (od == 1) { float z1 = 1. - smoothstep(.35, 1.1, mm); vec4 k = szg(P * .036 + sz(P * .016 + .3).rgb * .14); float kb = mix(.5, smoothstep(.1, .85, k.b), z1); alb *= .86 + .22 * (1. - kb); h = -kb * .45; r = .36; }                       /* gruczo\u0142: zraziki */
    else if (od == 2) { vec4 k = sz(vec3(P.xy * .035, P.z * .035) + a.rgb * .12); float zy = 1. - smoothstep(.0, .05, abs(k.r - .5)); alb = mix(alb, ${Mt(11547948)}, zy * .30 * bl); h += k.g * .3; r = .28; }                /* jelito: naczy\u0144ka */
    else if (od == 3) { vec4 k = sz(P * vec3(.10, .10, .022)); alb *= .86 + .26 * k.g; h = k.g * .5; r = .33; }                                                             /* \u015Bciana mi\u0119\u015Bniowa */
    else if (od == 4) { alb *= .93 + .14 * sz(P * .3).g; r = .38; }
    alb = mix(alb, alb * alb * 1.1 + ${Mt(2755594)} * .35, smoothstep(.12, 1., 1. - ao) * .85); alb *= 1. + .14 * kr; N = relief(N, h, .36 * (1. - smoothstep(.25, 1.1, mm))); pod = alb * vec3(.45, .17, .12) * .45; owin = .18;`},mozg:{frag:`
    vec4 a = sz(P * .02), b = sz(P * .07); alb = mix(${Mt(13870228)}, ${Mt(15124662)}, a.r * .7 + b.g * .3); float br = clamp((1. - ao) * 1.35 - kr * .45, 0., 1.); alb = mix(alb, ${Mt(8272436)}, smoothstep(.15, 1., br) * .9); float zy = 1. - smoothstep(.0, .035, abs(sz(P * .045 + 3.).r - .5)); alb = mix(alb, ${Mt(10893876)}, zy * .22 * bl); alb *= 1. + .12 * max(kr, 0.);
    N = relief(N, b.g * .22, .4 * bl); r = .26 + .1 * a.g; f0 = .06; pod = ${Mt(14703176)} * .12; owin = .22;`},istota:{frag:`vec4 a = sz(P * .03), b = sz(P * .10); alb = mix(${Mt(14468786)}, ${Mt(15721170)}, a.r * .7 + b.g * .3); alb = mix(alb, ${Mt(9329228)}, smoothstep(.1, 1., 1. - ao) * .8); alb *= 1. + .12 * kr; N = relief(N, b.g * .2, .35 * bl); r = .32; f0 = .055; pod = ${Mt(14711384)} * .10; owin = .24;`},mozdzek:{frag:`vec4 a = sz(P * .03); vec2 q = vec2(length(vec2(vPs.y + 82., vPs.z - 1482.)), atan(vPs.z - 1482., vPs.y + 82.)); float fo = sin((q.y * 46. + vPs.x * .012 + a.r * 2.2) + q.x * .25), li = smoothstep(-.2, -.95, fo) * (1. - smoothstep(.35, 1.4, mm)); alb = mix(${Mt(12947072)}, ${Mt(14529442)}, a.r); alb = mix(alb, ${Mt(7615534)}, clamp(smoothstep(.12, 1., 1. - ao + max(-kr, 0.) * .5) * .85 + li * .45, 0., 1.)); alb *= 1. + .14 * max(kr, 0.); N = relief(N, fo * .22, .5 * (1. - smoothstep(.35, 1.4, mm))); r = .30; f0 = .055; pod = ${Mt(14703176)} * .11; owin = .22;`},oko:{frag:`
    int od = int(vKo.w * 255. + .5); vec3 bz = pow(vKo.rgb, vec3(2.2)); vec4 a = sz(P * .12); alb = bz * (.93 + .14 * a.r); r = .12; f0 = .08; owin = .3; if (od == 1) { alb = mix(alb, ${Mt(12076604)}, (1. - smoothstep(0., .03, abs(a.r - .5))) * .22 * bl); } if (od == 2) { alb *= .55 + .9 * sz(P * .45).g; r = .3; }`},rogowka:{przezr:!0,frag:"alb = vec3(.02); r = .06; f0 = .10; owin = .1; alfa *= .10 + .9 * pow(1. - abs(dot(N, V)), 3.) + 1.2 * pow(max(dot(N, normalize(uKlucz + V)), 0.), 180.);"},przepona:{wlokna:!0,dwustronny:!0,frag:`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .05, vWl.x * vWi.y * .0030 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.4, 1.6, mm)); vec2 q = (vPs.xy - vec2(0., -112.)) / vec2(74., 40.); float srod = 1. - smoothstep(.55, 1.05, length(q) + (wlo - .5) * .3); srod *= smoothstep(1118., 1150., vPs.z); alb = mix(mix(${Mt(7221036)}, ${Mt(9851466)}, w.r * .6 + wlo * .4), mix(${Mt(11313551)}, ${Mt(14472389)}, w.r), srod); ao *= mix(1., ao, .4); alb *= mix(1., .7, smoothstep(.2, 1., 1. - ao)); N = relief(N, w.r * .5, .4 * (1. - smoothstep(.5, 1.8, mm))); r = .44; pod = ${Mt(11550762)} * .10; owin = .2;`},ucho:{frag:`vec4 a = sz(P * .03); alb = mix(${Mt(13209464)}, ${Mt(14528666)}, a.r); alb = mix(alb, ${Mt(8010286)}, clamp((1. - ao) * .9, 0., 1.)); r = .48; f0 = .04; pod = ${Mt(13649194)} * .20; owin = .3;`},dziaslo:{frag:`vec4 a = sz(P * .08); alb = mix(${Mt(12946048)}, ${Mt(14528678)}, a.r); alb = mix(alb, ${Mt(9062978)}, (1. - ao) * .6); r = .24; f0 = .055; pod = ${Mt(13647914)} * .12; owin = .22;`},skora:{przezr:!0,frag:""}};lc.skora.caly=`
precision highp float; uniform float uKrycie; uniform vec3 uSkora; uniform float uSkoraSila, uJasne;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${Tu}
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
}`;var oc={watroba:[8276032,0],"pecherzyk-zolciowy":[7306821,0],zoladek:[13208188,3],sledziona:[7620170,0],nerka:[9853520,0],"pecherz-moczowy":[13081222,3],nadnercze:[13673038,1],trzustka:[14530460,1],dwunastnica:[13339252,2],"jelito-czcze":[13866629,2],"jelito-krete":[13671052,2],katnica:[12619386,2],okreznica:[12487800,2],odbytnica:[12354676,3],"wyrostek-robaczkowy":[13340800,2],"wiezadla-macicy":[13803660,3],przelyk:[12615794,3],gruczol:[13803648,1],tarczyca:[12087910,1],"slinianka-przyuszna":[14532526,1],"slinianka-podzuchwowa":[14266518,1],"slinianka-podjezykowa":[14266518,1],grasica:[14201996,1],jezyk:[12607578,4],macica:[13866120,3],"szyjka-macicy":[14264218,3],jajnik:[15259332,1],jajowod:[14391948,0],pochwa:[13667972,3],jadro:[14467240,0],najadrze:[13539972,1],prostata:[12747372,1],"pecherzyk-nasienny":[13672576,1],nasieniowod:[14204836,0],moczowod:[13804686,0],cewka:[13209472,0],pracie:[11832454,3],twardowka:[14538442,1],teczowka:[8018488,2],naczyniowka:[788488,0],soczewka:[1182730,0],"nerw-wzrokowy":[15260084,0],"gruczol-lzowy":[13214356,1],przysadka:[13208184,0],szyszynka:[12091504,0]},Iy=n=>oc[n]||oc[Object.keys(oc).find(t=>n.startsWith(t))]||[12619904,0],Ly=null;function rr(n,{motyw:t="noc",wstawki:e={},tekstura:i,przezroczyste:s=!1}={}){let r=l=>new n.Vector3(...l),a={uKlucz:{value:r([-.46,.62,.64]).normalize()},uKluczK:{value:r([1,1,1])},uWyp:{value:r([.85,.05,.5]).normalize()},uWypK:{value:r([0,0,0])},uTylK:{value:r([0,0,0])},uNiebo:{value:r([0,0,0])},uZiemia:{value:r([0,0,0])},uMglaK:{value:r([0,0,0])},uMgla:{value:new n.Vector2(0,0)},uSkora:{value:r([1,.7,.5])},uSkoraSila:{value:1},uJasne:{value:0},tSzum:{value:i||(Ly||=ky(n))}},o={wspolne:a,zrobione:new Map,nazwaMotywu:t};return o.motyw=(l,h=l,c=0)=>{let u=Au[l],m=Au[h],g=(d,y,f)=>d.value.fromArray(u[y].map((p,_)=>p*(f?u[f]:1)*(1-c)+m[y][_]*(f?m[f]:1)*c));g(a.uKluczK,"klucz","sila"),g(a.uWypK,"wyp","silaW"),g(a.uTylK,"tyl","silaT"),g(a.uNiebo,"niebo","silaN"),g(a.uZiemia,"ziemia","silaZ"),g(a.uMglaK,"mgla"),g(a.uSkora,"skora"),a.uSkoraSila.value=u.skoraSila*(1-c)+m.skoraSila*c,a.uJasne.value=(l==="dzien")*(1-c)+(h==="dzien")*c,o.nazwaMotywu=c<.5?l:h},o.motyw(t),o.material=(l,h)=>{let c=lc[l]||lc.narzad,u=!!c.wlokna,m=(c.caly||Ry).replace("/*MATERIAL*/",c.frag||"").replace("/*WSTAWKA_FRAG*/",e.frag||"").replace("/*WSTAWKA_ALFA*/",e.alfa||""),g=new n.ShaderMaterial({glslVersion:n.GLSL3,vertexShader:Cy,fragmentShader:m.replace(/^\s*precision highp float;/m,""),uniforms:{...a,tStan:{value:h},uKrycie:{value:1},...e.uniformy||{}},defines:u?{WLOKNA:1}:{},transparent:s||!!c.przezr,depthWrite:!s&&!c.przezr,side:c.dwustronny?n.DoubleSide:n.FrontSide});return g.name=l,g.toneMapped=!0,g},o.stan=l=>{if(l._stan)return l._stan;let h=l.obiekty.length,c=new Uint8Array(h*12);l.obiekty.forEach((m,g)=>{c[g*4]=255,c[g*4+3]=m.gleb*60;let d=Iy(m.id);c[(2*h+g)*4]=Math.min(255,m.sz||20),c[(2*h+g)*4+1]=Math.min(255,(m.dl||100)/4),c[(2*h+g)*4+2]=g*73&255,c[(h+g)*4]=d[0]>>16,c[(h+g)*4+1]=d[0]>>8&255,c[(h+g)*4+2]=d[0]&255,c[(h+g)*4+3]=d[1]});let u=new n.DataTexture(c,h,3,n.RGBAFormat,n.UnsignedByteType);return u.minFilter=u.magFilter=n.NearestFilter,u.generateMipmaps=!1,u.unpackAlignment=1,u.needsUpdate=!0,l._stan={tekstura:u,dane:c,ustaw(m,{alfa:g,ton:d,blask:y,nt:f}){f!=null&&(c[(2*h+m)*4+3]=f?255:0),g!=null&&(c[m*4]=Math.round(g*255)),d!=null&&(c[m*4+1]=Math.round(d*255)),y!=null&&(c[m*4+2]=Math.round(y*255))},odswiez(){u.needsUpdate=!0}}},o.lista=l=>{let h=o.stan(l).tekstura,c=[];for(let u of l.obiekty)c[c.length-1]!==u.mat&&c.push(u.mat);return c.map(u=>o.material(u,h))},o}var ar={Mesh:pe,BufferGeometry:ye,BufferAttribute:le,Sphere:li,Vector3:j,Data3DTexture:rs,RGBAFormat:Pe,UnsignedByteType:Je,RepeatWrapping:is,LinearFilter:Ce,LinearMipmapLinearFilter:en,Vector2:Gt,ShaderMaterial:pi,GLSL3:Te,DoubleSide:Re,FrontSide:Fe,DataTexture:ni,NearestFilter:oe};async function ys(n){if(!n||!n.z)return n;let t=await ac(n.z),e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),s=4+e,r=()=>{let c=0,u=1,m;do m=t[s++],c+=(m&127)*u,u*=128;while(m>127);return c%2?-(c+1)/2:c/2},a=i.map(c=>{let{n:u,nr:m,...g}=c,d=new Int32Array(3*u),y=new Array(m||u);for(let p=0;p<3;p++){let _=0,S=0;for(let M=0;M<u;M++){let v=r()+(M>1?2*_-S:_);S=_,_=v,d[3*M+p]=v}}let f=0;for(let p=0;p<y.length;p++)y[p]=f+=r();return{...g,os:d,r:y}}),{z:o,n:l,...h}=n;return{...h,v:1,e:a}}var Eu=-9e3,hc=220,po="uniform highp sampler2D uSoczT;uniform vec2 uSoczE;uniform float uSoczD,uSoczM,uSzklo;",uc="uniform vec4 uTnK;uniform float uTnM;",mo="float soczewka(vec3 pk){if(uSoczM<.001)return 1.;vec2 c=texture(uSoczT,gl_FragCoord.xy/uSoczE).rg;if(c.g<-8000.)return 1.;float d=-pk.z-uSoczD;return smoothstep(0.,1.,clamp((d-c.r)/max(c.g-c.r,.5),0.,1.));}",fo=class{constructor(){this.rt=new Le(4,4,{format:mi,type:Qe,minFilter:Ce,magFilter:Ce,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});let t=this.geo=new Vs;t.setAttribute("position",new le(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]),this.a=new os(new Float32Array(4*hc),4),this.b=new os(new Float32Array(4*hc),4),this.a.setUsage(Qa),this.b.setUsage(Qa),t.setAttribute("iA",this.a),t.setAttribute("iB",this.b),t.instanceCount=0,this.mat=new Me({glslVersion:Te,uniforms:{uPx:{value:1},uE:{value:new Gt},uD:{value:0}},depthTest:!1,depthWrite:!1,transparent:!0,blending:gn,blendEquation:pa,blendSrc:hi,blendDst:hi,vertexShader:"precision highp float;in vec3 position;in vec4 iA;in vec4 iB;uniform mat4 viewMatrix,projectionMatrix;uniform float uPx;uniform vec2 uE;uniform float uD;out vec2 vU;flat out vec4 vQ;void main(){vec4 c=viewMatrix*vec4(iA.xyz,1.);float d=-c.z;vec4 p=projectionMatrix*c;p.xy+=position.xy*iA.w*2./uE*p.w;gl_Position=p;vU=position.xy;vQ=vec4(d-uD,iB.x,iA.w*d/uPx,iB.y);}",fragmentShader:"precision highp float;in vec2 vU;flat in vec4 vQ;out vec4 w;float ciecie(float f){float b=smoothstep(.58,1.,f);return vQ.x-vQ.y-.95*vQ.z*f-1500.*b*b*b-(1.-vQ.w)*1500.;}void main(){float f=length(vU);if(f>=1.||vQ.w<=0.)discard;w=vec4(ciecie(f)-1.,ciecie(max(0.,f-.22))+2.5,0.,1.);}"});let e=this.siatka=new pe(t,this.mat);e.frustumCulled=!1,this.scena=new Ae,this.scena.add(e),this.scena.matrixWorldAutoUpdate=!1,this.u={uSoczT:{value:this.rt.texture},uSoczE:{value:new Gt(1,1)},uSoczD:{value:0},uSoczM:{value:0},uSzklo:{value:.3},uTnK:{value:new de(0,0,0,1)},uTnM:{value:0},uPrzT:{value:null}}}rozmiar(t,e,i){this.rt.setSize(Math.max(8,Math.ceil(t/4)),Math.max(8,Math.ceil(e/4))),this.W=t,this.H=e,this.u.uSoczE.value.set(t*i,e*i)}ustaw(t){this.lista=t;let e=0,i=Math.min(hc,t.length);for(let s=0;s<i;s++){let r=t[s];this.a.setXYZW(s,r.x,r.y,r.z,r.R),this.b.setXYZW(s,r.zapas,r.sila,0,0),r.sila>e&&(e=r.sila)}this.geo.instanceCount=i,this.a.needsUpdate=this.b.needsUpdate=!0,this.sila=i?e:0}rysuj(t,e){let i=this.u;if(i.uSoczD.value=e.D,i.uSoczM.value=this.sila,this.sila<.001)return;this.mat.uniforms.uPx.value=e.f,this.mat.uniforms.uE.value.set(e.W,e.H),this.mat.uniforms.uD.value=e.D;let s=t.getClearColor(new te),r=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,1);let a=t.getContext();if(this.ok===void 0&&(this.ok=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),!this.ok){t.setRenderTarget(null),t.setClearColor(s,r),this.sila=i.uSoczM.value=0;return}t.state.buffers.color.setMask(!0),a.clearBufferfv(a.COLOR,0,[Eu,Eu,0,1]),t.render(this.scena,e.kam),t.setRenderTarget(null),t.setClearColor(s,r)}zwolnij(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose()}};var Un=1024,Dy=`precision highp float;precision highp int;
in vec3 aS;in vec4 aR;in vec4 aK;in vec4 aT;
#ifdef MORF
in vec3 aS2,aK2,aT2,aR2,aO1,aO2;uniform float uMorf,uMs,uDpr;uniform vec3 uMr,uMu,uMf,uMc;
#endif
uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uStan;uniform float uPx,uGrub,uObrys,uNad;uniform vec2 uEkr;
out vec3 vN;out vec3 vT;out vec3 vP;out vec3 vR;flat out vec4 vA;flat out vec4 vB;
void main(){int nr=int(aR.w+.5);ivec2 q=ivec2(2*(nr/${Un}),nr%${Un});vec4 a=texelFetch(uStan,q,0),b=texelFetch(uStan,q+ivec2(1,0),0);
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
 vec3 p=S+K*(rp/px);vec4 e=viewMatrix*vec4(p,1.);vP=e.xyz;if(b.z>11.5&&b.z<13.5)e.xyz*=1.-2.2/max(9.,length(e.xyz));vN=mat3(viewMatrix)*K;vT=mat3(viewMatrix)*Tn;vR=vec3(max(rp,.001),s,px);vA=a;vB=b;
 gl_Position=projectionMatrix*e;if(g<=.0005)gl_Position=vec4(2.,2.,2.,1.);}`,dc=`precision highp float;precision highp int;in vec3 vN;in vec3 vT;in vec3 vP;in vec3 vR;flat in vec4 vA;flat in vec4 vB;out vec4 wy;
uniform vec3 uZywy,uGleb,uObrysK,uTlum,uDuch,uDuchJ,uDuchT,uZloto,uPosw,uZywy2,uGleb2,uDuch2,uTlum2,uZywy3,uGleb3,uDuch3,uTlum3;uniform float uTlumM,uDuchM,uPoswM,uObrys,uImp,uImpM,uPolysk,uMgla,uKier;
vec3 odc(vec3 a,vec3 b,vec3 c){float k=mod(vB.z,4.);return k>1.5?c:mix(a,b,k);}
uniform vec3 uKX[7],uImpK;uniform vec2 uImpS;uniform vec4 uTnK;uniform float uTnM;
vec3 kX(){return uKX[int(clamp(vB.z-7.5,0.,6.))];}
vec3 oZ(){return vB.z>7.5?kX():odc(uZywy,uZywy2,uZywy3);}vec3 oG(){return vB.z>7.5?kX()*.30:odc(uGleb,uGleb2,uGleb3);}vec3 oT(){return vB.z>7.5?mix(kX(),uTlum,.55):odc(uTlum,uTlum2,uTlum3);}
vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
float bok(out vec3 N,out vec3 V){if(uTnM>.5&&dot(vP,uTnK.xyz)+uTnK.w<0.)discard;N=normalize(vN);V=normalize(-vP);vec3 t=normalize(vT);vec3 w=V-t*dot(V,t);float l=length(w);float c=l>.02?dot(N,w/l):1.;c=mix(1.,c,smoothstep(.05,.3,l));return sqrt(max(0.,1.-c*c));}
float impuls(){if(vB.y<0.||uImpM<=0.)return 0.;float s=vR.y;if(s>vB.y+2.)return 0.;float d=(vB.x+(vB.z>3.5&&vB.z<7.5?-s:s)-uImp)*uKier;return uImpM*(d>0.?exp(-d*d/uImpS.x):exp(-d*d/uImpS.y));}`,ku=dc+`
#ifdef TLUM
${po}uniform float uTlumA;${mo}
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
 wy=vec4(sr(c),al);}`,Ny=dc+`
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float R=max(vR.x,.6);
 float okr=13./vR.z,lg=log2(okr),f=fract(lg),o1=exp2(floor(lg)),q1=abs(fract(vR.y/o1)-.5)*2.,q2=abs(fract(vR.y/(o1*2.))-.5)*2.;float w=.5*vR.z*o1;   // kreski sta\u0142ej wielko\u015Bci na ekranie, p\u0142ynnie przechodz\u0105ce przy zoomie
 float k1=clamp((q1-.36)*w+.5,0.,1.),k2=clamp((q2-.36)*w*2.+.5,0.,1.),kr=mix(k1,k2,f);
 float im=impuls(),prz=vA.y,wyr=max(vA.z,max(vB.w,vA.w));float gr=1.35*uObrys/R,br=smoothstep(1.-gr*1.5,1.-gr*.9,x);br=mix(br,1.,smoothstep(3.4,1.8,R));   // brzegi kreskowane jak w podr\u0119czniku, \u015Brodek ledwie zabarwiony
 float al=uDuchM*mix(1.,.16,prz)*mix(1.,1.35,wyr)*max(br*mix(mix(.22,.60,smoothstep(2.6,5.5,R/uObrys)),1.,kr),mix(.34,.24,smoothstep(3.,16.,R/uObrys))-.2*prz);
 vec3 c=mix(uDuch,mix(uDuchT,uDuchJ,smoothstep(2.6,5.5,R/uObrys)),br*kr);if(vB.z>7.5)c=mix(kX(),vec3(1.),.22)*mix(.45,1.,br*kr);else if(vB.z>.5&&vB.z<3.5||vB.z>4.5)c=odc(uDuch2,uDuch2,uDuch3)*mix(.45,1.,br*kr);c=mix(c,oT(),prz*.7);c=mix(c,oZ(),wyr*.35);c=mix(c,uZloto,vB.w*.8);c=mix(c,uImpK,im);al*=mix(mix(.42,1.,smoothstep(.9,3.2,R/uObrys)),1.,wyr);al=max(al,im*.85);
 float mc=smoothstep(.34,.6,vA.z);if(mc>0.){vec3 zy=oZ(),gg=oG();float dd=clamp((dot(N,normalize(vec3(-.46,.66,.62)))+.42)/1.42,0.,1.);vec3 cp=mix(gg*.8,zy,smoothstep(.05,.9,dd))*(.74+.42*dd);cp=mix(cp,uObrysK,smoothstep(1.-1.6*uObrys/R,1.-.7*uObrys/R,x)*smoothstep(1.,2.4,R)*.75);cp=mix(cp,uImpK*1.4,clamp(im,0.,1.)*.9);c=mix(c,cp,mc);al=mix(al,.74,mc);}       // wybrana t\u0119tnica z ga\u0142\u0119ziami: ca\u0142e naczynie prze\u015Bwituje przez ko\u015B\u0107, bez kresek i bez wycinania dziury
 wy=vec4(sr(c),clamp(al,0.,1.)*uMgla);}`,Oy=dc+`
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float g=1.-x;float w=max(vA.z*.55,max(vA.w,vB.w*.9));float a=uPoswM*w*g*g*(.55+.45*g);vec3 c=mix(uPosw,uZloto,max(vB.w,vA.w*.45));wy=vec4(sr(c)*a,a*.35);}`;function yo(n,t){let e=new Float32Array(3*t),i=new Float32Array(3*t),s=new Float32Array(3*t),r=0,a=0,o=0;for(let l=0;l<t;l++){let h=3*Math.max(0,l-1),c=3*Math.min(t-1,l+1),u=3*l,m=n[c]-n[h],g=n[c+1]-n[h+1],d=n[c+2]-n[h+2],y=Math.hypot(m,g,d)||1;m/=y,g/=y,d/=y,l||(Math.abs(d)<.9?(r=g,a=-m,o=0):(r=0,a=d,o=-g));let f=r*m+a*g+o*d;r-=f*m,a-=f*g,o-=f*d,y=Math.hypot(r,a,o),y<1e-4&&(r=g,a=-m,o=.001,y=Math.hypot(r,a,o)||1),r/=y,a/=y,o/=y,e[u]=m,e[u+1]=g,e[u+2]=d,i[u]=r,i[u+1]=a,i[u+2]=o,s[u]=g*o-d*a,s[u+1]=d*r-m*o,s[u+2]=m*a-g*r}return{Tn:e,Nn:i,Bn:s}}function Uy(n){let t=Array.from(n.P),e=Array.from(n.r),i=Array.from(n.s);if(n.kon<n.dl-.01){let h=1;for(;h<i.length-1&&i[h]<n.kon;)h++;let c=(n.kon-i[h-1])/Math.max(1e-6,i[h]-i[h-1]);for(let u=0;u<3;u++)t[3*h+u]=t[3*h-3+u]+(t[3*h+u]-t[3*h-3+u])*c;e[h]=e[h-1]+(e[h]-e[h-1])*c,i[h]=n.kon,t.length=3*h+3,e.length=i.length=h+1}for(let h=0;h<2;h++){let c=i.length,u=new Float32Array(c);if(c<3)break;for(let f=1;f<c-1;f++){let p=3*f-3,_=3*f,S=3*f+3,M=t[_]-t[p],v=t[_+1]-t[p+1],w=t[_+2]-t[p+2],x=t[S]-t[_],b=t[S+1]-t[_+1],k=t[S+2]-t[_+2];u[f]=Math.acos(Math.max(-1,Math.min(1,(M*x+v*b+w*k)/(Math.hypot(M,v,w)*Math.hypot(x,b,k)||1))))}let m=[],g=[],d=[],y=0;for(let f=0;f<c;f++)if(m.push(t[3*f],t[3*f+1],t[3*f+2]),g.push(e[f]),d.push(i[f]),f<c-1&&Math.max(u[f],u[f+1])>.2&&i[f+1]-i[f]>.45*e[f]+.2){let p=3*Math.max(0,f-1),_=3*f,S=_+3,M=3*Math.min(c-1,f+2);for(let v=0;v<3;v++){let w=f?t[p+v]:2*t[_+v]-t[S+v],x=f<c-2?t[M+v]:2*t[S+v]-t[_+v];m.push((-w+9*t[_+v]+9*t[S+v]-x)/16)}g.push((e[f]+e[f+1])/2),d.push((i[f]+i[f+1])/2),y++}if(t=m,e=g,i=d,!y)break}let s=i.length,r=[0],a=0;for(let h=1;h<s-1;h++){let c=i[h+1]-i[a]>Math.max(7,e[h]*2)||h<=1||h>=s-2;if(!c){let u=3*a,m=3*(h+1),g=t[m]-t[u],d=t[m+1]-t[u+1],y=t[m+2]-t[u+2],f=g*g+d*d+y*y||1,p=.02+e[h]*.045;for(let _=a+1;_<=h&&!c;_++){let S=3*_,M=t[S]-t[u],v=t[S+1]-t[u+1],w=t[S+2]-t[u+2],x=(M*g+v*d+w*y)/f;(Math.hypot(M-x*g,v-x*d,w-x*y)>p||Math.abs(e[_]-(e[a]+(e[h+1]-e[a])*x))>.09*e[_]+.03)&&(c=!0)}}c&&(r.push(h),a=h)}r.push(s-1);let o=r.length,l={n:o,P:new Float32Array(3*o),r:new Float32Array(o),s:new Float32Array(o)};if(r.forEach((h,c)=>{l.P.set([t[3*h],t[3*h+1],t[3*h+2]],3*c),l.r[c]=e[h],l.s[c]=i[h]}),n.ciag&&o>1){let h=3*o-6,c=3*o-3,u=Math.hypot(l.P[c]-l.P[h],l.P[c+1]-l.P[h+1],l.P[c+2]-l.P[h+2])||1,m=.5*l.r[o-1]/u;for(let g=0;g<3;g++)l.P[c+g]+=(l.P[c+g]-l.P[h+g])*m;l.r[o-1]*=.985}return l}var Cu=n=>n>6?20:n>2.6?16:n>1.2?12:10;function Fy(n,t,e=n){let i=n.rod>=0?t[n.rod]:null,s=Float32Array.from(e.r);if(!i)return s;let r=Math.min(i.n-1,Math.round(n.ul*(i.n-1))),a=i.r[r];if(n.r[0]<a*.92&&n.ul<.985)for(let o=0;o<e.n;o++)s[o]*=1+.55*Math.exp(-Math.max(0,e.s[o]-a*.85)/(.95*n.r[0]+.25));return s}var go=class{constructor(t,e){this.A=t,this.socz=e;let i=t.E,s=i.length;this.N=s;let r=Math.max(1,Math.ceil(s/Un));this.tab=new Float32Array(2*r*Un*4),this.kol=r,this.tex=new ni(this.tab,2*r,Un,Pe,Xe),this.tex.magFilter=this.tex.minFilter=oe,this.tex.needsUpdate=!0;for(let b=0;b<s;b++)this.ust(b,1,1,-1),this.ust(b,1,2,(i[b].kolS||i[b].kol)+(i[b].wst?4:0));let a=b=>b.m0<=1?0:b.m0<2?1:b.m0<3.4?2:b.m0<6?3:4,o=b=>Math.floor(b.b[2]/260)*16+(b.b[0]<-150?0:b.b[0]>150?2:1),l=i.filter(b=>!b.br).map(b=>b.nr).sort((b,k)=>a(i[b])-a(i[k])||o(i[b])-o(i[k])||b-k),h=i.map(b=>b.br?null:Uy(b)),c=0,u=0,m=0;for(let b of i){if(b.br)continue;let k=Cu(b.rs),z=h[b.nr].n;c+=(k+1)*z,u+=6*k*(z-1),m+=3*k*Math.ceil((z-1)/2)}let g=new Float32Array(3*c),d=new Float32Array(4*c),y=new Int8Array(4*c),f=new Int8Array(4*c),p=new Uint32Array(u+m),_=0,S=0,M=u;this.kaw=[];let v=null;for(let b of l){let k=i[b],z=h[b],E=z.n,C=Cu(k.rs),{Tn:P,Nn:U,Bn:B}=yo(z.P,E),X=Fy(k,i,z),I=_,D=a(k)*1e4+o(k);(!v||v.key!==D||S-v.start>9e4)&&(v={key:D,start:S,count:0,ls:M,lc:0,rm:0,m0:1e9,nry:[],b:null,poz:a(k)},this.kaw.push(v));for(let L=0;L<E;L++){let W=L,Z=3*W;for(let V=0;V<=C;V++){let J=V/C*2*Math.PI,N=Math.cos(J),K=Math.sin(J),tt=3*_,ut=4*_;g[tt]=z.P[Z],g[tt+1]=z.P[Z+1],g[tt+2]=z.P[Z+2],d[ut]=X[W],d[ut+1]=z.s[W],d[ut+2]=k.kon,d[ut+3]=b;for(let Q=0;Q<3;Q++)y[ut+Q]=Math.round(127*(N*U[Z+Q]+K*B[Z+Q])),f[ut+Q]=Math.round(127*P[Z+Q]);f[ut+3]=k.ciag?127:0,_++}}for(let L=0;L<E-1;L++)for(let W=0;W<C;W++){let Z=I+L*(C+1)+W,V=Z+C+1;p[S++]=Z,p[S++]=Z+1,p[S++]=V,p[S++]=Z+1,p[S++]=V+1,p[S++]=V}for(let L=0;L<E-1;L+=2){let W=Math.min(E-1,L+2);for(let Z=0;Z<C;Z+=2){let V=I+L*(C+1)+Z,J=I+W*(C+1)+Z;p[M++]=V,p[M++]=V+2,p[M++]=J,p[M++]=V+2,p[M++]=J+2,p[M++]=J}}v.lc=M-v.ls,v.rm=Math.max(v.rm,k.r[0]),v.count=S-v.start,v.m0=Math.min(v.m0,k.m0),v.nry.push(b),v.b=v.b?By(v.b,k.b):k.b.slice(),k.trk=[S-6*C*(E-1),6*C*(E-1)]}this.nv=c,this.nt=u/3,this.pier=h.reduce((b,k)=>b+(k?k.n:0),0);let w=this.geo=new ye;w.setAttribute("aS",new le(g,3)),w.setAttribute("aR",new le(d,4)),w.setAttribute("aK",new le(y,4,!0)),w.setAttribute("aT",new le(f,4,!0)),w.setIndex(new le(p,1)),this.u={uStan:{value:this.tex},uPx:{value:1},uGrub:{value:1},uObrys:{value:1},uEkr:{value:new Gt(1,1)},uZywy:{value:new j},uGleb:{value:new j},uObrysK:{value:new j},uTlum:{value:new j},uDuch:{value:new j},uDuchJ:{value:new j},uDuchT:{value:new j},uZloto:{value:new j},uPosw:{value:new j},uZywy2:{value:new j},uGleb2:{value:new j},uDuch2:{value:new j},uTlum2:{value:new j},uZywy3:{value:new j},uGleb3:{value:new j},uDuch3:{value:new j},uTlum3:{value:new j},uKier:{value:1},uKX:{value:Array.from({length:7},()=>new j(1,1,1))},uImpK:{value:new j},uImpS:{value:new Gt(160,9e3)},uTnK:this.socz.u.uTnK,uTnM:this.socz.u.uTnM,uTlumM:{value:.8},uTlumA:{value:.4},uDuchM:{value:.6},uPoswM:{value:.7},uPolysk:{value:1},uImp:{value:0},uImpM:{value:0},uMgla:{value:1}},this.mat=this.material("rury",{PELNE:1}),this.matT=this.material("tlum",{TLUM:1}),this.matD=this.material("duch"),this.matP=this.material("poswiata");let x=b=>{let k=new ye;for(let E in w.attributes)k.setAttribute(E,w.attributes[E]);k.setIndex(w.index);let z=new pe(k,[b]);return z.frustumCulled=!1,z.matrixAutoUpdate=!1,z};this.rury=x(this.mat),this.tlum=x(this.matT),this.duch=x(this.matD),this.posw=x(this.matP)}material(t,e={},i={}){let s={glslVersion:Te,vertexShader:Dy,uniforms:{...this.u,...i,uNad:{value:t==="poswiata"?13:0}},defines:{...e,...t==="poswiata"?{TYLKO_WYR:1}:{}}};if(t==="rury")return new Me({...s,fragmentShader:ku,side:Fe});let r={blending:gn,blendEquation:Si,blendSrcAlpha:ma,blendDstAlpha:hi,transparent:!0,depthWrite:!1};return t==="tlum"?(Object.assign(s.uniforms,this.socz.u,{uTlumA:this.u.uTlumA}),new Me({...s,...r,blendSrc:ds,blendDst:Dn,fragmentShader:ku,side:Fe})):t==="duch"?new Me({...s,...r,blendSrc:ds,blendDst:Dn,fragmentShader:Ny,depthFunc:es,side:Fe}):new Me({...s,...r,blendSrc:hi,blendDst:Dn,fragmentShader:Oy,depthTest:!1,side:Fe})}motyw(t,e=t,i=0){let s=this.u,r=(o,l)=>{let h=si(t[l]),c=si(e[l]);o.value.set(...h.map((u,m)=>u+(c[m]-u)*i))},a=(o,l)=>{o.value=t[l]+(e[l]-t[l])*i};r(s.uZywy,"zywy"),r(s.uGleb,"gleb"),r(s.uObrysK,"obrys"),r(s.uTlum,"tlum"),r(s.uDuch,"duch"),r(s.uDuchJ,"duchJ"),r(s.uDuchT,"duchT"),r(s.uZloto,"zloto"),r(s.uImpK,t.fala&&e.fala?"fala":"zloto"),t.dod&&e.dod&&t.dod.forEach((o,l)=>{let h=si(o),c=si(e.dod[l]);s.uKX.value[l].set(...h.map((u,m)=>u+(c[m]-u)*i))}),r(s.uPosw,"poswiata"),r(s.uZywy2,"zywy2"),r(s.uGleb2,"gleb2"),r(s.uDuch2,"duch2"),r(s.uTlum2,"tlum2"),r(s.uZywy3,"zywy3"),r(s.uGleb3,"gleb3"),r(s.uDuch3,"duch3"),r(s.uTlum3,"tlum3"),a(s.uTlumM,"tlumMoc"),a(s.uTlumA,"tlumA"),a(s.uDuchM,"duchMoc"),a(s.uPoswM,"poswiataMoc"),a(s.uPolysk,"polysk")}poz(t,e,i){return(t%Un*2*this.kol+2*Math.floor(t/Un)+e)*4+i}ust(t,e,i,s){this.tab[this.poz(t,e,i)]=s}wyslij(){this.tex.needsUpdate=!0}odsiej(t,e,i,s,r=1e9){let a=[],o=[],l=!1,h=new li;for(let c of this.kaw){let u=!1,m=!1;for(let p of c.nry)e[p]>5e-4&&(u=!0,s[p]>.5&&(l=!0),i[p]&&(m=!0));if(!u||(h.center.set(c.b[0],c.b[1],c.b[2]),h.radius=c.b[3]+12,!t.intersectsSphere(h)))continue;let g=a[a.length-1],d=c.rm*r<4.2,y=d?c.ls:c.start,f=d?c.lc:c.count;if(g&&g.start+g.count===y?g.count+=f:a.push({start:y,count:f,materialIndex:0}),m)for(let p of c.nry)i[p]&&o.push({start:this.A.E[p].trk[0],count:this.A.E[p].trk[1],materialIndex:0})}this.rury.geometry.groups=a,this.tlum.geometry.groups=a,this.tlum.visible=l&&a.length>0,this.duch.geometry.groups=a,this.posw.geometry.groups=o,this.rury.visible=this.duch.visible=a.length>0,this.posw.visible=o.length>0}zwolnij(){for(let t of[this.rury,this.tlum,this.duch,this.posw])t.geometry.dispose();this.geo.dispose(),this.tex.dispose();for(let t of[this.mat,this.matT,this.matD,this.matP])t.dispose()}};function By(n,t){let e=t[0]-n[0],i=t[1]-n[1],s=t[2]-n[2],r=Math.hypot(e,i,s);if(r+t[3]<=n[3])return n;if(r+n[3]<=t[3])return t.slice();let a=(r+n[3]+t[3])/2,o=(a-n[3])/r;return[n[0]+e*o,n[1]+i*o,n[2]+s*o,a]}var Ru=4200,Gy=1150,xo=Math.PI/180,Oe=(n,t,e)=>Math.min(e,Math.max(t,n)),Pu=(n,t,e)=>{let i=Oe((e-n)/(t-n),0,1);return i*i*(3-2*i)},Fn=[0,-92,782],Vy=1735,Wy=930,Iu=[[-430,430],[-240,110],[-75,1640]],Hy=[[1650,0,-92,88],[1450,0,-92,98],[1370,0,-85,110],[1310,0,-92,185],[1150,0,-100,180],[900,0,-100,185],[780,0,-100,175]],Lu=[[1310,160,-84,75],[1200,172,-81,70],[1150,187,-79,66],[1050,210,-70,62],[950,230,-91,60],[850,247,-111,60],[750,266,-138,62],[650,280,-182,66],[590,286,-192,60]],Du=[[900,74,-140,100],[780,74,-120,100],[660,90,-102,92],[540,82,-86,80],[420,72,-80,72],[300,77,-62,70],[180,86,-68,66],[60,86,-73,74],[0,88,-95,110],[-75,98,-140,130]],jy=[[Hy,1,92],[Lu,1,50],[Lu,-1,50],[Du,1,64],[Du,-1,64]],Xy=(n,t,e)=>{let i=n.length-1;e=Oe(e,n[i][0],n[0][0]);let s=0;for(;s<i-1&&e<n[s+1][0];)s++;let r=n[s],a=n[s+1],o=(r[0]-e)/(r[0]-a[0]);return[(r[1]+(a[1]-r[1])*o)*t,r[2]+(a[2]-r[2])*o,e,r[3]+(a[3]-r[3])*o]},Nu=n=>{let t=null;for(let[e,i,s]of jy){let r=Xy(e,i,n[2]),a=Math.hypot(n[0]-r[0],n[1]-r[1],n[2]-r[2]),o=a-r[3];(!t||o<t.d)&&(t={d:o,l:a,o:r,R:s})}return t},vn=()=>({az:0,el:0,x:0,y:0,s:0}),_o=class{constructor(t,e){this.el=t,this.hak=e,this.kam=new $e(24,1,10,9e3),this.kam.matrixAutoUpdate=!1,this.kam.up.set(0,0,1),this.az=0,this.elw=0,this.cel=Fn.slice(),this.W=this.H=1,this.mar={lewy:0,prawy:0,gora:0,dol:0},this.marC={...this.mar},this.marB={...this.mar},this.lnS=0,this.lnC=null,this.kot=null,this.v=vn(),this.mag=null,this.stuk=null,this.lot=null,this.pal=new Map,this.R=[1,0,0],this.U=[0,0,1],this.F=[0,1,0],this.P=[0,-Ru,800],this.bezRuchu=!1,this.gestem=!1,this.licz(),this.nasl=[];let i=(r,a,o)=>{t.addEventListener(r,a,o),this.nasl.push(()=>t.removeEventListener(r,a,o))};i("pointerdown",r=>this.dol(r)),i("pointermove",r=>this.rusz(r)),i("pointerup",r=>this.gora(r)),i("pointercancel",r=>this.gora(r,!0)),i("lostpointercapture",r=>this.pal.has(r.pointerId)&&this.gora(r,!0)),i("pointerleave",()=>this.hak.najazd(null)),i("wheel",r=>this.kolko(r),{passive:!1}),i("contextmenu",r=>r.preventDefault()),i("dblclick",r=>r.preventDefault());for(let r of["gesturestart","gesturechange"])i(r,a=>a.preventDefault(),{passive:!1});i("touchstart",r=>{r.cancelable&&r.preventDefault();let a=document.activeElement;a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.type!=="range"&&a.blur()},{passive:!1});let s=()=>{document.hidden&&this.zgub()};document.addEventListener("visibilitychange",s),this.nasl.push(()=>document.removeEventListener("visibilitychange",s))}get skala(){return Math.exp(this.lnS)}get m(){return this.skala/this.calosc()}calosc(t=this.marB){return Math.max(.05,Math.min((this.H-t.gora-t.dol)*.93/Vy,(this.W-t.lewy-t.prawy)*.94/Wy))}srodekEkranu(){let t=this.mar;return[(t.lewy+this.W-t.prawy)/2,(t.gora+this.H-t.dol)/2]}wolne(t=this.marC){return[Math.max(60,this.W-t.lewy-t.prawy),Math.max(60,this.H-t.gora-t.dol)]}odleglosc(t=this.skala){return Math.hypot(Ru*this.calosc()/t,Gy)}licz(){let t=this.az*xo,e=this.elw*xo,i=Math.cos(t),s=Math.sin(t),r=Math.cos(e),a=Math.sin(e),o=this.skala,l=this.D=this.odleglosc(o),h=this.f=o*l,c=this.cel;this.R=[i,s,0],this.U=[-s*a,i*a,r],this.F=[-s*r,i*r,-a];let{R:u,U:m,F:g}=this;this.P=[c[0]-g[0]*l,c[1]-g[1]*l,c[2]-g[2]*l],[this.cx,this.cy]=this.srodekEkranu();let d=this.kam,y=Math.max(20,l-1900),f=l+2300;this.near=y,this.far=f,d.matrix.set(u[0],m[0],-g[0],this.P[0],u[1],m[1],-g[1],this.P[1],u[2],m[2],-g[2],this.P[2],0,0,0,1),d.matrixWorld.copy(d.matrix),d.matrixWorldInverse.copy(d.matrix).invert(),d.position.set(...this.P),d.matrixWorldNeedsUpdate=!1,d.projectionMatrix.set(2*h/this.W,0,1-2*this.cx/this.W,0,0,2*h/this.H,2*this.cy/this.H-1,0,0,0,-(f+y)/(f-y),-2*f*y/(f-y),0,0,-1,0),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}rzut(t,e,i,s){let{P:r,R:a,U:o,F:l}=this,h=t-r[0],c=e-r[1],u=i-r[2],m=h*l[0]+c*l[1]+u*l[2],g=this.f/Math.max(1,m);return s[0]=this.cx+(h*a[0]+c*a[1])*g,s[1]=this.cy-(h*o[0]+c*o[1]+u*o[2])*g,s[2]=m,s}zEkranu(t,e,i){let{P:s,R:r,U:a,F:o}=this,l=(t-this.cx)/this.f*i,h=-(e-this.cy)/this.f*i;return[0,1,2].map(c=>s[c]+r[c]*l+a[c]*h+o[c]*i)}glebokosc(t){let{P:e,F:i}=this;return(t[0]-e[0])*i[0]+(t[1]-e[1])*i[1]+(t[2]-e[2])*i[2]}przypnij(t,e,i,s){this.licz();let{R:r,U:a,F:o}=this,l=this.D+s,h=(e-this.cx)/this.f*l,c=-(i-this.cy)/this.f*l;for(let u=0;u<3;u++)this.cel[u]=t[u]-r[u]*h-a[u]*c-o[u]*s;this.licz()}granice(){let t=this.calosc();return[Math.log(Math.min(t,this.calosc(this.marC))*.82),Math.log(Math.max(t*14,Math.min(t*75,42)))]}poz(t){let e=this.el.getBoundingClientRect();return[(t.clientX-e.left)*(this.W/(e.width||1)),(t.clientY-e.top)*(this.H/(e.height||1))]}zgub(t){let e=0;for(let[i,s]of[...this.pal])if(!t||s.typ===t){this.pal.delete(i),e++;try{this.el.releasePointerCapture(i)}catch{}}e&&(clearTimeout(this.tPrz),this.tryb==="lupa"&&this.hak.lupa(null),this.pal.size||(this.tryb=this.dwa=this.dwaT=this.z1=null,this.v=vn(),this.el.classList.remove("ciag")),this.hak.zadanie())}dol(t){if(t.pointerType==="mouse"&&t.button>2)return;let e=this.poz(t),i=t.pointerType==="touch",s=this.stuk;if((i?t.isPrimary:t.pointerType==="pen")&&this.zgub("touch"),this.pal.size>=2||i&&[...this.pal.values()].some(m=>m.typ==="pen"))return;let r={x:e[0],y:e[1],x0:e[0],y0:e[1],t0:t.timeStamp,typ:t.pointerType,prz:t.button===1||t.button===2||t.shiftKey,cel:t.target,wyc:null};this.pal.set(t.pointerId,r);try{this.el.setPointerCapture(t.pointerId)}catch{}let a=(m,g)=>m&&t.timeStamp-m.t<g&&Math.hypot(m.p[0]-e[0],m.p[1]-e[1])<46,o=this.pal.size===1,l=o&&i&&a(s,340),h=o&&i&&!l&&a(this.ostSt,520),c=this.v;s&&!l&&(clearTimeout(s.tim),this.stuk=null,s.wyk());let u=!!this.lot;if(h||this.przerwij(),o&&(r.stop=h?"pozne":Math.abs(c.az)+Math.abs(c.el)>.03||Math.abs(c.x)+Math.abs(c.y)>.12||this.mag&&this.mag.az!=null&&Math.abs(this.mag.az-this.az)>8?"rozped":u?"lot":null),this.v=vn(),this.vw=0,this.mag=null,this.tOst=t.timeStamp,clearTimeout(this.tPrz),o){if(this.ruszone=!1,this.kotOb=null,this.tryb=null,this.dwaT=null,this.pocz={az:this.az,el:this.elw,cel:this.cel.slice()},l){clearTimeout(s.tim),this.stuk=null,this.tryb="zoom1";let m=this.hak.punktPod(e[0],e[1]);this.z1={p:m,sx:e[0],sy:e[1],dl:this.glebokosc(m)-this.D,y:e[1],ln:this.lnS,rusz:!1}}else if(i&&this.hak.lupa&&!r.stop){let m=t.pointerId;this.tPrz=setTimeout(()=>{this.tPrz=setTimeout(()=>{if(this.pal.size===1&&this.pal.has(m)&&!this.ruszone&&!this.tryb&&this.hak.lupa([r.x,r.y])!==!1){this.tryb="lupa",this.tLup=performance.now();try{navigator.vibrate&&navigator.vibrate(8)}catch{}}},40)},430)}}else{this.tryb==="lupa"&&this.hak.lupa(null);let[m,g]=[...this.pal.values()],d=this.ruszone,y=this.pocz;d&&!this.tryb&&!m.wyc&&m.typ==="touch"&&y&&t.timeStamp-m.t0<240&&Math.hypot(m.x-m.x0,m.y-m.y0)<44&&(this.az=y.az,this.elw=y.el,this.cel=y.cel.slice(),this.licz(),d=!1),this.tryb="dwa",this.dwa=null;for(let f of[m,g])f.wyc=null,f.x0=f.x,f.y0=f.y;this.dwaT={t0:Math.min(m.t0,g.t0),ruch:d,x:(m.x+g.x)/2,y:(m.y+g.y)/2,r:Math.hypot(m.x-g.x,m.y-g.y),k:Math.atan2(g.y-m.y,g.x-m.x)}}}ster(t,e,i){this.sx=t,this.sy=e,this.kotOb=null,this.kat=this.czulosc(i),this.vw=0,this.v=vn()}rusz(t){let e=this.poz(t),i=this.pal.get(t.pointerId);if(!i){t.pointerType!=="touch"&&!this.pal.size&&this.hak.najazd(e,t);return}if(i.typ==="mouse"&&t.isTrusted&&!t.buttons){this.gora(t,!0);return}if(this.tryb==="lupa")if(Math.hypot(e[0]-i.x0,e[1]-i.y0)>(t.timeStamp-i.t0<430?8:18)&&(t.timeStamp-i.t0<430||performance.now()-this.tLup<200))this.tryb=null,this.hak.lupa(null);else{i.x=e[0],i.y=e[1],this.hak.lupa(e);return}if(this.tryb==="dwa"&&this.pal.size===2){i.x=e[0],i.y=e[1];let c=this.dwaT,[u,m]=[...this.pal.values()];if(!c.ruch){let g=(u.x+m.x)/2,d=(u.y+m.y)/2,y=Math.hypot(u.x-m.x,u.y-m.y);if(Math.hypot(g-c.x,d-c.y)<6&&Math.abs(y-c.r)<8&&Math.hypot(u.x-u.x0,u.y-u.y0)<10&&Math.hypot(m.x-m.x0,m.y-m.y0)<10)return;c.ruch=!0,this.ruszone||(this.ruszone=!0,this.hak.poczatek()),this.el.classList.add("ciag")}this.lot&&this.przerwij(),this.gestem=!0,this.paT=t.timeStamp,this.hak.wlasny(),this.hak.zadanie();return}if(i.wyc){let c=i.wyc;if(t.timeStamp-c.t<150||Math.hypot(e[0]-c.x,e[1]-c.y)<26)return;this.ster(e[0]-c.x,e[1]-c.y,i.typ==="touch"),i.wyc=null,i.x=i.x0=e[0],i.y=i.y0=e[1],this.tryb=null,this.tOst=t.timeStamp,this.lnC=null;return}if(this.tryb==="zoom1"){this.zoomJednym(e,i,t.timeStamp);return}let s=i.typ==="touch";if(!this.ruszone&&Math.hypot(e[0]-i.x0,e[1]-i.y0)<(s?8:4))return;if(this.lot&&this.przerwij(),!this.ruszone){clearTimeout(this.tPrz),this.ruszone=!0,this.ster(e[0]-i.x0,e[1]-i.y0,s),i.x=e[0],i.y=e[1],this.el.classList.add("ciag"),this.hak.najazd(null),this.hak.poczatek(),this.gestem=!0,this.tOst=t.timeStamp;return}let r=e[0]-i.x,a=e[1]-i.y;i.x=e[0],i.y=e[1];let o=Math.max(4,t.timeStamp-this.tOst);if(this.tOst=t.timeStamp,this.gestem=!0,i.prz){this.hak.wlasny(),this.przesun(r,a),this.pred(o,0,0,r,a),this.hak.zadanie();return}if(s){let c=Math.exp(-Math.hypot(r,a)/45),u=this.sx=this.sx*c+r,m=this.sy=this.sy*c+a,g=Math.hypot(u,m)||1;r*=Pu(.1,.3,Math.abs(u)/g),a*=Pu(.1,.3,Math.abs(m)/g)}let l=-r*this.kat[0],h=a*this.kat[1];(l||h)&&this.obrot(l,h),this.pred(o,l,h,0,0),this.hak.zadanie()}czulosc(t){let e=Math.min(this.W,this.H),i=Oe(205/e,.2,.5),s=Oe(57.3/(this.skala*(t&&this.m>1.6?Nu(this.cel).R:92)),t?Math.min(i,95/e):.09,i);return[s,t?Math.max(s,Math.min(i,Oe(125/e,.2,.32))):s]}zoomJednym(t,e,i){this.kotP=null;let s=this.z1,r=t[1]-s.y;if(e.x=t[0],e.y=t[1],!s.rusz){if(Math.abs(r)<7)return;s.rusz=!0,s.y=t[1],this.ruszone=!0,this.hak.poczatek(),this.hak.wlasny(),this.tOst=i;return}let[a,o]=this.granice(),l=s.ln+r*.0078;l>o&&(l=o+(l-o)*.2),l<a&&(l=a+(l-a)*.2);let h=l-this.lnS;this.lnS=l,s.dl*=Math.min(1,Math.exp(-Math.abs(h)*1.2)),this.przypnij(s.p,s.sx,s.sy,s.dl),this.gestem=!0,this.tOst=i,this.hak.zadanie()}pred(t,e,i,s,r,a=0){let o=1-Math.exp(-t/38),l=this.vw=(this.vw||0)*(1-o)+o,h=o/l,c=this.v;c.az+=(e/t-c.az)*h,c.el+=(i/t-c.el)*h,c.x+=(s/t-c.x)*h,c.y+=(r/t-c.y)*h,c.s+=(a/t-c.s)*h}palce(t=this.paT){if(this.paT=null,t==null||this.pal.size<2)return;this.kotP=null;let[e,i]=[...this.pal.values()],s=(e.x+i.x)/2,r=(e.y+i.y)/2,a=Math.max(20,Math.hypot(e.x-i.x,e.y-i.y)),o=Math.atan2(i.y-e.y,i.x-e.x),l=this.dwa;if(!l){let y=this.hak.punktPod(s,r);this.dwa={mx:s,my:r,r:a,k:o,p:y,dl:this.glebokosc(y)-this.D,sk:this.dwaT?Math.atan2(Math.sin(o-this.dwaT.k),Math.cos(o-this.dwaT.k)):0,sr:0,kreci:!1},this.tOst=t,this.vw=0;return}let h=o-l.k;h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI);let[c,u]=this.granice(),m=Math.log(a/l.r),g=m*(e.typ==="touch"?1.25:1);(this.lnS<c&&g<0||this.lnS>u&&g>0)&&(g*=.25),l.sk+=h,l.sr+=m,!l.kreci&&Math.abs(l.sk)>(Math.abs(this.elw)>40?.26:.34)&&Math.abs(l.sr)<.3&&(l.kreci=!0),this.lnS+=g,l.dl*=Math.min(1,Math.exp(-Math.abs(g)*1.2)),l.kreci&&(this.az+=this.elw<-5?-h/xo:h/xo);let d=Math.max(4,t-this.tOst);this.tOst=t,this.pred(d,0,0,s-l.mx,r-l.my,g),this.przypnij(l.p,s,r,l.dl),l.mx=s,l.my=r,l.r=a,l.k=o,this.lnC=null}gora(t,e){let i=this.pal.get(t.pointerId);if(!i)return;this.paT!=null&&this.palce(),this.pal.delete(t.pointerId),clearTimeout(this.tPrz);try{this.el.releasePointerCapture(t.pointerId)}catch{}let s=t.timeStamp;if(this.tryb==="lupa"){this.tryb=null,this.hak.lupa(null,!e),this.hak.zadanie();return}if(this.pal.size){let a=[...this.pal.values()][0],o=this.dwa;if(a.wyc={t:s,x:a.x,y:a.y},o&&s-this.tOst<70&&!this.bezRuchu&&Math.abs(this.v.s)>7e-4){let[l,h]=this.granice();this.lnC=Oe(this.lnS+Oe(this.v.s*120,-.38,.38),Math.min(l,this.lnS),Math.max(h,this.lnS)),this.kot={p:o.p,sx:o.mx,sy:o.my,dl:o.dl,t:performance.now()},this.v.x=this.v.y=0}this.dwa=null,this.kotOb=null,this.hak.zadanie();return}this.el.classList.remove("ciag"),this.dwa=null;let r=this.tryb;this.tryb=null,(s-this.tOst>90||this.bezRuchu||e)&&(this.v=vn());{let a=this.v;a.az=Oe(a.az,-.32,.32),a.el=Oe(a.el,-.12,.12),a.x=Oe(a.x,-2.2,2.2),a.y=Oe(a.y,-2.2,2.2)}if(r==="dwa"){let a=this.dwaT;this.dwaT=null,a&&!a.ruch&&!e&&s-a.t0<380&&this.hak.oddal&&this.hak.oddal([a.x,a.y]),this.hak.zadanie();return}if(r==="zoom1"){let a=this.z1;this.z1=null,this.v=vn(),!a.rusz&&!e&&this.hak.klik([i.x0,i.y0],i.typ,!0,i.cel),this.hak.zadanie();return}if(this.ruszone&&i.typ==="touch"&&!i.prz&&this.magnes(),!this.ruszone&&!e&&s-i.t0<650&&i.stop!=="rozped"&&i.stop!=="pozne"){this.v=vn();let a=[i.x0,i.y0];if(i.typ==="touch"){let o=i.cel&&i.cel.closest&&i.cel.closest(".a3d-n"),l=()=>this.hak.klik(a,i.typ,!1,i.cel,i.stop==="lot");if(this.ostSt={t:s,p:a},o)l();else{this.hak.nacisk&&this.hak.nacisk(a);let h=this.stuk={t:s,p:a,wyk:l,tim:setTimeout(()=>{h.tim=setTimeout(()=>{this.stuk===h&&(this.stuk=null),l()},30)},255)}}}else{let o=this.ostKlik,l=o&&s-o.t<340&&Math.hypot(o.p[0]-a[0],o.p[1]-a[1])<26;this.ostKlik=l?null:{t:s,p:a},t.button!==2&&this.hak.klik(a,i.typ,l,i.cel)}}this.hak.zadanie()}magnes(){if(this.bezRuchu||this.m>1.7)return;let t=this.v,e=290,i=this.az+t.az*e,s=Math.round(i/90)*90,r=s-i,a=this.elw+t.el*e,o={};Math.abs(r)<(Math.abs(t.az)>.02?12:5)&&(o.az=s,o.ta=Math.abs(t.az)>.01&&(s-this.az)/t.az>0?Oe((s-this.az)/t.az,170,430):190,t.az=0),Math.abs(a)<6&&Math.abs(this.elw)>.05&&(o.el=0,o.te=230,t.el=0),(o.az!=null||o.el!=null)&&(this.mag=o)}krokMagnesu(t){let e=this.mag,i=0,s=0;if(e.az!=null){let r=e.az-this.az;i=Math.abs(r)<.06?r:r*(1-Math.exp(-t/e.ta)),i===r&&(e.az=null)}if(e.el!=null){let r=e.el-this.elw;s=Math.abs(r)<.06?r:r*(1-Math.exp(-t/e.te)),s===r&&(e.el=null)}(i||s)&&this.obrot(i,s),e.az==null&&e.el==null&&(this.mag=null,this.az=((this.az+180)%360+360)%360-180)}krec(t,e,i=16){this.lot&&this.przerwij(),i>200&&(this.vw=0,this.kotOb=null,i=16),this.mag=null;let s=.62;this.obrot(-t*s,e*s),this.pred(Math.max(4,i),-t*s,e*s,0,0),this.gestem=!0,this.hak.zadanie()}pusc(){let t=this.v;t.az=Oe(t.az,-.32,.32),t.el=0,this.magnes(),this.hak.zadanie()}kolko(t){this.kotP=null,t.preventDefault();let e=this.poz(t),i=t.deltaY*(t.deltaMode===1?32:t.deltaMode===2?400:1);i=Oe(i,-240,240)*(t.ctrlKey?.0085:.00165),this.lot&&this.przerwij(),this.hak.wlasny();let[s,r]=this.granice(),a=this.kot,o=performance.now();if(this.lnC=Oe((this.lnC??this.lnS)-i,s,r),this.mag=null,this.v.x=this.v.y=0,!a||o-a.t>420||Math.hypot(a.sx-e[0],a.sy-e[1])>10){let l=this.hak.punktPod(e[0],e[1]);this.kot={p:l,sx:e[0],sy:e[1],dl:this.glebokosc(l)-this.D,t:o}}else a.t=o;this.gestem=!0,this.bezRuchu&&(this.krok(1e4),this.skok=!0),this.hak.zadanie()}przesun(t,e){this.kotP=null;let i=this.skala,{R:s,U:r}=this;for(let a=0;a<3;a++)this.cel[a]-=(s[a]*t-r[a]*e)/i;this.licz()}obrot(t,e){if(!this.kotOb){let r=this.kotP||(this.kotP=this.hak.osObrotu()),a=this.rzut(r[0],r[1],r[2],[]);this.kotOb={p:r,sx:a[0],sy:a[1],dl:this.glebokosc(r)-this.D}}let i=this.elw+e;i>78&&(i=this.elw+e*Math.max(0,(90-this.elw)/24)),i<-78&&(i=this.elw+e*Math.max(0,(90+this.elw)/24)),this.elw=Oe(i,-88,88),this.az=this.az+t;let s=this.kotOb;s.dl*=Math.exp(-(Math.abs(t)+Math.abs(e))/14),this.przypnij(s.p,s.sx,s.sy,s.dl)}przerwij(){let t=this.lot;this.lot=null,this.lnC=null,this.kot=null,t&&t.ok(!1)}lec(t,e){let i={az:this.az,el:this.elw,cel:this.cel.slice(),w:1/this.skala},s=t.az==null?0:((t.az-i.az+540)%360+360)%360-180,r={az:i.az+s,el:t.el??i.el,cel:t.cel||i.cel,w:1/(t.skala||this.skala)};if(this.przerwij(),this.v=vn(),this.mag=null,this.kotOb=this.kotP=null,this.bezRuchu||e===0)return this.az=r.az,this.elw=r.el,this.cel=r.cel.slice(),this.lnS=-Math.log(r.w),this.skok=!0,this.licz(),this.hak.zadanie(),Promise.resolve(!0);let a=Math.hypot(...r.cel.map((y,f)=>y-i.cel[f]))*.001,o=i.w,l=r.w,h=1.25,c=h*h,u=c*c,m,g;if(a<1e-4)m=Math.log(l/o)/h,g=y=>[y,o*Math.exp(h*y*m)];else{let y=(l*l-o*o+u*a*a)/(2*o*c*a),f=(l*l-o*o-u*a*a)/(2*l*c*a),p=Math.log(Math.sqrt(y*y+1)-y);m=(Math.log(Math.sqrt(f*f+1)-f)-p)/h,g=S=>{let M=S*m;return[o/(c*a)*(Math.cosh(p)*Math.tanh(h*M+p)-Math.sinh(p)),o*Math.cosh(p)/Math.cosh(h*M+p)]}}let d=e||Oe(520+330*Math.abs(m)+3.2*Math.abs(s),620,1900);return new Promise(y=>{this.lot={A:i,b:r,f:g,t:0,T:d,ok:y},this.hak.zadanie()})}krok(t){let e=!!this.skok;this.skok=!1,this.paT!=null&&this.palce();let i=this.mar,s=this.marC;for(let r in s)if(i[r]!==s[r]){let a=this.bezRuchu?1:1-Math.exp(-t/110);i[r]+=(s[r]-i[r])*a,Math.abs(s[r]-i[r])<.3&&(i[r]=s[r]),e=!0}if(this.lot){let r=this.lot;r.t=Math.min(1,r.t+t/r.T);let a=r.t,o=a<.5?8*a*a*a*a:1-Math.pow(-2*a+2,4)/2,l=.35*(a*a*(3-2*a))+.65*o,[h,c]=r.f(l);this.az=r.A.az+(r.b.az-r.A.az)*l,this.elw=r.A.el+(r.b.el-r.A.el)*l;for(let u=0;u<3;u++)this.cel[u]=r.A.cel[u]+(r.b.cel[u]-r.A.cel[u])*h;this.lnS=-Math.log(c),e=!0,r.t>=1&&(this.az=((r.b.az+180)%360+360)%360-180,this.elw=r.b.el,this.cel=r.b.cel.slice(),this.lnS=-Math.log(r.b.w),this.lot=null,r.ok(!0))}else{if(this.lnC!=null){let r=this.lnC-this.lnS,a=1-Math.exp(-t/62),o=this.kot,l=r*a;Math.abs(r)<.0012&&(l=r,this.lnC=null),this.lnS+=l,o&&(o.dl*=Math.exp(-Math.abs(l)*1.3),this.przypnij(o.p,o.sx,o.sy,o.dl)),e=!0}if(!this.pal.size){let r=this.v,a=Math.exp(-t/290);Math.abs(r.az)+Math.abs(r.el)>.0035?(this.obrot(r.az*t,r.el*t),e=!0):r.az=r.el=0,Math.abs(r.x)+Math.abs(r.y)>.012?(this.przesun(r.x*t,r.y*t),e=!0):r.x=r.y=0,this.mag&&(this.krokMagnesu(t),e=!0),r.az*=a,r.el*=a,r.x*=a,r.y*=a;let[o,l]=this.granice();if(this.lnC==null){let c=Math.log(Math.min(this.calosc(),this.calosc(this.marC))),u=this.lnS<c?c:this.lnS>l?l:null;if(u!=null){let m=1-Math.exp(-t/90);this.lnS+=(u-this.lnS)*m,Math.abs(u-this.lnS)<.001?this.lnS=u:e=!0}}let h=Oe((this.skala/Math.min(this.calosc(),this.calosc(this.marC))-1.02)/1.1,0,1);for(let c=0;c<3;c++){let u=Fn[c]+(Iu[c][0]-Fn[c])*h,m=Fn[c]+(Iu[c][1]-Fn[c])*h,g=this.cel[c],d=Oe(g,u,m);if(Math.abs(d-g)>.05){let y=1-Math.exp(-t/150);this.cel[c]+=(d-g)*y,Math.abs(d-this.cel[c])<.3&&(this.cel[c]=d),e=!0}}if(this.m>1.7){let c=Nu(this.cel),u=c.d-Math.min(...this.wolne(this.marB))/this.skala*.25;if(u>.3){let m=Math.min(1,u/c.l)*(this.bezRuchu?1:1-Math.exp(-t/150));for(let g=0;g<3;g++)this.cel[g]+=(c.o[g]-this.cel[g])*m;e=!0}}}}return this.licz(),e}wRuchu(){return!!this.lot||!!this.mag||this.lnC!=null||this.pal.size&&this.ruszone||Math.abs(this.v.az)+Math.abs(this.v.el)+Math.abs(this.v.x)+Math.abs(this.v.y)>.004}rozmiar(t,e){let i=this.m,s=this.W<=1;this.W=Math.max(1,t),this.H=Math.max(1,e),s||!isFinite(i)||i<=0?(this.lnS=Math.log(this.calosc()),this.cel=Fn.slice()):this.lnS=Math.log(i*this.calosc()),this.licz()}margines(t,e,i,s){let r=this.m,a=this.calosc();if(Object.assign(this.marC,t),Object.assign(this.marB,s||t),i){this.przerwij();let o=this.cel.slice(),l=this.cx,h=this.cy;Object.assign(this.mar,this.marC),this.przypnij(o,l,h,0),this.kotOb=null,this.dwa=null,this.skok=!0}else(e||this.bezRuchu)&&Object.assign(this.mar,this.marC);r<1.12&&!this.lot&&Math.abs(this.calosc()/a-1)>1e-4&&(this.lnC=Math.log(this.calosc()*Math.max(1,r))),this.hak.zadanie()}zwolnij(){clearTimeout(this.tPrz),this.stuk&&clearTimeout(this.stuk.tim);for(let t of this.nasl)t()}},vo={cel:Fn};var fc={noc:["#e6d3ab","#9cc8d2","#8f3f38","#d9b3a2","#a56a5e","#7e5648","#2c140e"],dzien:["#f0e0bd","#9fcbd4","#b0554b","#ecc9b8","#d2907f","#dcb298","#5b2a1c"]},Ou={noc:"#cf7f75",dzien:"#e6a096"},Uu={noc:"#cfc09c",dzien:"#ddcfab"},Fu={noc:"#7fcbe0",dzien:"#8fd0e2"},Bu=24,Gu={watroba:1,zolc:1,trzustka:2,slinianka:2,gruczol:2,sledziona:3,zoladek:4,przelyk:4,jelito:4,krete:4,jezyk:4,okreznica:5,zab:6,szkliwo:6,tluszcz:7,krezka:7,siec:7,zebina:7},Vu=[null,"watroba","trzustka","sledziona","zoladek","okreznica","szkliwo","tluszcz"],qy=n=>Gu[n]?[1,8*Gu[n],1]:{kosc:[0,1],cement:[0,1],chrzastka:[1,1],miesien:[2,1],miazga:[2,1],sluzowka:[0,64,1],dziaslo:[0,64,1],warga:[0,64,1],wiezadlo:[1,64,1],blona:[1,64,1],wezel:[2,64,1],nerw:[1,64,1]}[n]||null,Ky=/^o-jama-(oplucnej|srodpiersiowa)/,xs=n=>{let t=n.bar;return n.id==="o-jama-oplucnej"?[3,64]:n.odd&&Ky.test(n.id)?null:t==="jama"||t==="przewod"||t==="zatoka"?[3,8]:n.g==="skora"?[3,1]:n.odd&&n.lt?null:n.odd==="p"?qy(t):n.odd?t==="kosc"?[0,1]:t==="chrzastka"?[1,1]:t==="miesien"?[2,1]:t==="sluzowka"?[0,64,1]:/^plat[1-5]$/.test(t)?[1,8*+t[4]]:t==="wiezadlo"||t==="blona"?[1,64,1]:t==="wezel"||t==="gruczol"?[2,64,1]:null:n.g==="kosc"?[0,1]:n.g==="chrzastka"?[1,1]:n.g==="miesien"||n.g==="sciegno"?[2,1]:n.g==="mozg"?[2,8]:n.g==="narzad"||n.g==="zenskie"?[2,64]:null};function Wu(n,t){if(t.zamk!=null)return t.zamk;let e=n.idx,i=n.poz,s=new Map;if(!e)return t.zamk=!1;let r=l=>Math.round(i[3*l]*50)+"_"+Math.round(i[3*l+1]*50)+"_"+Math.round(i[3*l+2]*50),a=0;for(let l=t.t[0];l<t.t[0]+t.t[1];l+=3){let h=[r(e[l]),r(e[l+1]),r(e[l+2])];for(let c=0;c<3;c++){let u=h[c],m=h[(c+1)%3];if(u===m)continue;a++;let g=u<m?u+"|"+m:m+"|"+u;s.set(g,(s.get(g)||0)+1)}}let o=0;for(let l of s.values())l===1&&o++;return t.zamk=o<a*.004}var Hu="uniform float uPl;int kl(vec2 p){vec4 q=texture(uT,p/uE);float pa=q.a;if(pa>160.)return 7;bool wo=pa>32.;if(wo)pa-=64.;if(q.r>32.){if(mod(q.r+.5,64.)>1.)return 0;if(mod(q.g+.5,8.)>1.)return 1;if(mod(q.b+.5,8.)>1.)return 2;return q.g>56.?14:8;}if(pa>4.)return -1;if(q.r>.5)return 0;float g=q.g;bool wz=g>56.;if(wz)g-=64.;float pl=floor(g/8.+.25);if(g-8.*pl>.5)return 1;if(wz)return 14;if(pl>.5)return uPl>.5?15+int(min(pl,7.)):8+int(min(pl,5.));float b=floor(q.b+.5);if(b>32.)return 4;if(b>4.)return 3;if(b>.5)return 2;if(wo)return 15;return pa>.5?5:-1;}",ju="precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;uniform vec3 uS,uA,uB;out vec3 vS,vPk;void main(){vS=uS+uA*position.x+uB*position.y;vec4 c=viewMatrix*vec4(vS,1.);vPk=c.xyz;gl_Position=projectionMatrix*c;}";function Yy(n,t,e){let i=h=>Math.round(t[3*h]*20)+"_"+Math.round(t[3*h+1]*20)+"_"+Math.round(t[3*h+2]*20),s=new Map,r=n.obiekty.findIndex(h=>h.g==="skora"&&!h.plec);if(r<0)return null;for(let h of n.obiekty)if(h.g==="skora"&&h.plec!=="k")for(let c=h.t[0];c<h.t[0]+h.t[1];c+=3)for(let u=0;u<3;u++){let m=e[c+u],g=e[c+(u+1)%3],d=i(m),y=i(g);if(d===y)continue;let f=y+"|"+d,p=s.get(f);if(p&&p.length)p.pop();else{let _=d+"|"+y;s.has(_)||s.set(_,[]),s.get(_).push([m,g,d,y])}}let a=new Map,o=0;for(let h of s.values())for(let c of h)a.has(c[2])||a.set(c[2],[]),a.get(c[2]).push(c),o++;if(!o||o>6e3)return null;let l=[];for(;a.size;){let[h,c]=a.entries().next().value,u=[],m=h;for(let d=0;d<4e3;d++){let y=a.get(m);if(!y)break;let f=y.pop();if(y.length||a.delete(m),u.push(f),m=f[3],m===h)break}if(u.length<3)continue;let g=[0,1,2].map(d=>u.reduce((y,f)=>y+t[3*f[0]+d],0)/u.length);for(let[d,y]of u)l.push(t[3*y],t[3*y+1],t[3*y+2],t[3*d],t[3*d+1],t[3*d+2],...g)}return l.length?{nr:r,poz:new Float32Array(l)}:null}var wo=class{constructor(t){this.u={uTnK:t.u.uTnK,uTnM:t.u.uTnM},this.rt=new Le(4,4,{format:Pe,type:Qe,minFilter:oe,magFilter:oe,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),this.mat=new Me({glslVersion:Te,side:Re,depthTest:!1,depthWrite:!1,transparent:!0,blending:gn,blendEquation:Si,blendSrc:hi,blendDst:hi,blendSrcAlpha:hi,blendDstAlpha:hi,uniforms:{...this.u,uKl:{value:null}},vertexShader:"precision highp float;in vec3 position;in float aNr;uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uKl;out vec3 vPk;flat out vec4 vK;void main(){vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vec4 q=texelFetch(uKl,ivec2(int(aNr+.5),0),0)*255.;float w=floor(q.y+.5),k=floor(q.x+.5);vK=vec4(k==0.?w:0.,k==1.?w:0.,k==2.?w:0.,k==3.?w:0.);gl_Position=q.z<128.?vec4(2.,2.,2.,1.):projectionMatrix*c;}",fragmentShader:"precision highp float;in vec3 vPk;flat in vec4 vK;out vec4 w;uniform vec4 uTnK;void main(){if(dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;w=gl_FrontFacing?-vK:vK;}"}),this.uW={uTnK:this.u.uTnK,uTnM:this.u.uTnM,uKl:{value:null},uJ:{value:new j},uC:{value:new j}},this.matW=new Me({glslVersion:Te,side:Be,uniforms:this.uW,vertexShader:"precision highp float;in vec3 position;in vec4 normal;in float aNr;uniform mat4 viewMatrix,projectionMatrix;out vec3 vPk,vN,vS;void main(){vS=position;vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vN=mat3(viewMatrix)*normal.xyz;c.xyz*=1.+.9/max(1.,length(c.xyz));gl_Position=projectionMatrix*c;}",fragmentShader:"precision highp float;in vec3 vPk,vN,vS;out vec4 w;uniform vec4 uTnK;uniform float uTnM;uniform vec3 uJ,uC;vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}void main(){if(uTnM<.5||dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;vec3 N=-normalize(vN),V=normalize(-vPk);float d=clamp((dot(N,normalize(vec3(-.46,.62,.64)))+.45)/1.45,0.,1.),g=dot(vPk,uTnK.xyz)+uTnK.w;vec3 c=mix(uC,uJ,smoothstep(.0,.95,d))*(.55+.6*d)*mix(1.,.42,smoothstep(2.,26.,g));c+=vec3(1.,.9,.85)*pow(max(dot(N,normalize(normalize(vec3(-.46,.62,.64))+V)),0.),40.)*.16;w=vec4(sr(c),1.);}"}),this.scW=new Ae,this.scW.matrixWorldAutoUpdate=!1,this.scena=new Ae,this.scena.matrixWorldAutoUpdate=!1,this.siat=[];let e=new ye;e.setAttribute("position",new le(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let i=()=>({value:new j});this.uP={uT:{value:this.rt.texture},uE:{value:new Gt(1,1)},uS:i(),uA:i(),uB:i(),uK:{value:Array.from({length:Bu},()=>new j)},uSila:{value:1},uGr:{value:1.3},uPl:{value:0}},this.matP=new Me({glslVersion:Te,side:Re,uniforms:this.uP,vertexShader:ju,fragmentShader:`precision highp float;precision highp int;in vec3 vS;out vec4 w;uniform sampler2D uT;uniform vec2 uE;uniform vec3 uK[${Bu}];uniform float uSila,uGr;
vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
float h(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
${Hu}
void main(){vec2 p=gl_FragCoord.xy;int k=kl(p);if(k<0)discard;vec3 c=uK[k];float por=n3(vS*1.5),gr=n3(vS*.35);
 if(k==0){float g=n3(vS*2.1);c*=.84+.28*gr;c=mix(c,c*vec3(.70,.48,.38),smoothstep(.56,.74,g)*.75);}                              /* istota g\u0105bczasta */
 else if(k==5){c*=.88+.20*gr;c=mix(c,c*vec3(1.06,.92,.80),smoothstep(.45,.75,por)*.6);}else if(k==2){c*=.84+.30*n3(vec3(vS.x*.6,vS.y*.6,vS.z*2.6));}else if(k>8&&k<14){float g=n3(vS*1.15),d=n3(vS*.42+7.);c*=.80+.26*g+.10*gr;c=mix(c,c*.52,smoothstep(.70,.80,d)*.55);}      /* mi\u0105\u017Csz p\u0142uca */
 else c*=.90+.18*gr;
 float r=uGr;bool br=false,op=k==15;for(int i=0;i<8;i++){float a=float(i)*.7854;int j=kl(p+vec2(cos(a),sin(a))*r);if(j!=k)br=true;if(j==15)op=true;}if(br)c=mix(c,op?uK[15]*vec3(.10,.22,.34):uK[6],op?.86:.72);       /* brzeg jamy op\u0142ucnej: blaszki op\u0142ucnej granatow\u0105 lini\u0105 */
 w=vec4(sr(c*uSila),1.);}`});let s=this.plat=new pe(e,this.matP);s.frustumCulled=!1,s.matrixAutoUpdate=!1,this.scP=new Ae,this.scP.matrixWorldAutoUpdate=!1,this.scP.add(s)}glebia(t,e,i,s,r){if(!this.matZ){let a=this.uP;this.uZ={uPl:a.uPl,uT:a.uT,uE:a.uE,uS:a.uS,uA:a.uA,uB:a.uB,uZ:{value:new Gt(1,2)},uM:{value:new Gt(1,1)}},this.matZ=new Me({glslVersion:Te,side:Re,uniforms:this.uZ,vertexShader:ju,fragmentShader:`precision highp float;precision highp int;in vec3 vS,vPk;out vec4 w;uniform sampler2D uT;uniform vec2 uE,uZ,uM;${Hu}void main(){if(kl(gl_FragCoord.xy*uM)<0)discard;float z=clamp((-vPk.z-uZ.x)/(uZ.y-uZ.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e-=e.yzz*vec3(1./255.,1./255.,0.);w=vec4(e,1.);}`})}this.uZ.uZ.value.set(i[0],i[1]),this.uZ.uM.value.set(this.rt.width/s,this.rt.height/r),this.plat.material=this.matZ,t.render(this.scP,e.kam),this.plat.material=this.matP}dodaj(t,e,i){let s=t.d.obiekty.length,r=new Uint8Array(4*s);t.d.obiekty.forEach((h,c)=>{let u=xs(h);u&&(r[4*c]=u[0],r[4*c+1]=u[1]),r[4*c+3]=255});let a=new ni(r,s,1,Pe);a.unpackAlignment=1,a.needsUpdate=!0,t.klT=a,t.klD=r;let o=new ye;o.setAttribute("position",e.attributes.position),o.setAttribute("aNr",new le(i,1)),o.setIndex(e.index);let l=new pe(o,[this.mat]);if(l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.onBeforeRender=()=>{this.mat.uniforms.uKl.value=a,this.mat.uniformsNeedUpdate=!0},this.scena.add(l),t.siP=l,t.d.obiekty.some(h=>h.g==="skora")&&(t.latyF=()=>{let h=Yy(t.d,e.attributes.position.array,e.index.array);if(h){let c=new ye;c.setAttribute("position",new le(h.poz,3)),c.setAttribute("aNr",new le(new i.constructor(h.poz.length/3).fill(h.nr),1));let u=new pe(c,this.mat);u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.onBeforeRender=l.onBeforeRender,l.add(u)}}),t.d.obiekty.some(h=>h.odd&&xs(h)&&xs(h)[1]===8)){let h=new ye;for(let u of["position","normal"])h.setAttribute(u,e.attributes[u]);h.setAttribute("aNr",o.attributes.aNr),h.setIndex(e.index),h.groups=[];let c=new pe(h,[this.matW]);c.frustumCulled=!1,c.matrixAutoUpdate=!1,this.scW.add(c),t.siW=c}this.siat.push(t)}wybrane(t,e){let i=new Set;for(let{p:s,i:r}of this.wyb||[]){let a=s.d.obiekty[r],o=xs(a)||[0,0];s.klD[4*r]=o[0],s.klD[4*r+1]=o[2]&&a.zamk===!1?0:o[1],i.add(s)}this.wyb=t.filter(({p:s,i:r})=>{let a=s.d.obiekty[r],o=xs(a);return!(o&&o[1]===8)&&Wu(s,a)});for(let{p:s,i:r}of this.wyb)s.klD[4*r]=3,s.klD[4*r+1]=200,i.add(s);for(let s of i)s.klT.needsUpdate=!0;e&&this.uP.uK.value[7].set(...si(e))}motyw(t,e,i){let s=fc[t]||fc.noc,r=fc[e]||s,a=t==="dzien"?["#e79a90","#8e4640"]:["#cf7a70","#4a1c1a"];this.uW.uJ.value.set(...si(a[0])),this.uW.uC.value.set(...si(a[1]));let o=(c,u,m,g=1)=>{let d=si(u),y=si(m);this.uP.uK.value[c].set(...d.map((f,p)=>(f+(y[p]-f)*i)*g))},l=c=>c==="dzien"?1:0,h=c=>c==="dzien"?"dzien":"noc";s.forEach((c,u)=>o(u,c,r[u])),o(8,Ou[h(t)],Ou[h(e)]),o(14,Uu[h(t)],Uu[h(e)]),o(15,Fu[h(t)],Fu[h(e)]);for(let c=1;c<6;c++)o(8+c,Wi["plat"+c][l(t)],Wi["plat"+c][l(e)],.78);for(let c=1;c<8;c++)o(15+c,Wi[Vu[c]][l(t)],Wi[Vu[c]][l(e)],c===6?.95:.8)}licz(t,e,i,s,r,a){let o=Math.floor(s*a),l=Math.floor(r*a);(this.rt.width!==o||this.rt.height!==l)&&this.rt.setSize(o,l),this.uP.uE.value.set(o,l),this.uP.uGr.value=1.25*a;let h=this.brl;this.uP.uPl.value=h==="p"?1:0;for(let v of this.siat){if(v.latyF){let b=v.latyF;v.latyF=null,b()}let w=!1,x=[];for(let b=0;b<v.d.obiekty.length;b++){let k=v.d.obiekty[b],z=v.kula[b],E=!!k.odd&&k.odd!==h;k.odd&&k.zamk==null&&v.klD[4*b+1]&&v.alfa[b]>.02&&(xs(k)||[])[2]&&!Wu(v,k)&&(v.klD[4*b+1]=0,w=!0);let C=!E&&v.klD[4*b+1]&&(v.sk[b]||Math.abs(i[0]*z[0]+i[1]*z[1]+i[2]*z[2]+i[3])<z[3])&&(v.sk[b]?k.plec!=="k":v.alfa[b]>=.35||k.odd&&v.klD[4*b]===3&&(v.klD[4*b+1]!==64||this.worek))?255:0;if(v.klD[4*b+2]!==C&&(v.klD[4*b+2]=C,w=!0),C){let P=x[x.length-1];P&&P.start+P.count===k.t[0]?P.count+=k.t[1]:x.push({start:k.t[0],count:k.t[1],materialIndex:0})}}if(w&&(v.klT.needsUpdate=!0),v.siP.geometry.groups=x,v.siP.visible=x.length>0&&v.gotowe,v.siW){let b=[];v.d.obiekty.forEach((k,z)=>{if(!(k.odd!==h||this.bezScian&&this.bezScian.test(k.id))&&v.klD[4*z+1]===8&&v.klD[4*z]===3&&i[0]*v.kula[z][0]+i[1]*v.kula[z][1]+i[2]*v.kula[z][2]+i[3]>-v.kula[z][3]){let E=b[b.length-1];E&&E.start+E.count===k.t[0]?E.count+=k.t[1]:b.push({start:k.t[0],count:k.t[1],materialIndex:0})}}),v.siW.geometry.groups=b,v.siW.visible=b.length>0&&v.gotowe}}let c=i,u=e.cel,m=c[0]*u[0]+c[1]*u[1]+c[2]*u[2]+c[3],g=u.map((v,w)=>v-c[w]*m),d=Math.abs(c[2])<.9?[c[1],-c[0],0]:[0,c[2],-c[1]],y=Math.hypot(...d),f=d.map(v=>v/y),p=[c[1]*f[2]-c[2]*f[1],c[2]*f[0]-c[0]*f[2],c[0]*f[1]-c[1]*f[0]],_=620;this.uP.uS.value.set(...g),this.uP.uA.value.set(...f.map(v=>v*_)),this.uP.uB.value.set(...p.map(v=>v*_));let S=t.getClearColor(new te),M=t.getClearAlpha();if(t.setRenderTarget(this.rt),this.ok===void 0){let v=t.getContext();this.ok=v.checkFramebufferStatus(v.FRAMEBUFFER)===v.FRAMEBUFFER_COMPLETE}return this.ok&&(t.setClearColor(0,0),t.clear(),t.render(this.scena,e.kam)),t.setRenderTarget(null),t.setClearColor(S,M),this.ok}zwolnij(){this.rt.dispose(),this.matW.dispose(),this.mat.dispose(),this.matP.dispose(),this.matZ&&this.matZ.dispose(),this.plat.geometry.dispose();for(let t of this.siat)t.klT.dispose()}};var Qu=".996",bo=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)),Zy=[[/^(macica|jajnik|jajowod|szyjka-mac)/,1],[/serc|przedsion|komory|pien-pluc|nerka/,1],[/^pluc/,.06],[/krezk|wiezadlo-szer|siec/,.035],[/watrob/,.17],[/zolad/,.2],[/jelit/,.1],[/okrezn|tasm|wyrost/,.16],[/grasic/,.1],[/sledz|trzust|dwunast|pecherz|przelyk|odbyt/,.3],[/nadnercz|jadro|najadrz|jajnik|macic|przewod|moczow|nasien|prostat/,.55],[/praci|cewk|pochw|jajowod/,.34]],Xu=/^(jadro|najadrze|pracie|prostata|pecherzyk-nas|nasieniowod|cewka-moczowa|moszna)/,Ke=/^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka|zeby|chrzastka-nos|malzowina-uszna)/,gi=/^(kreg-c|krazki-sz|zuchwa|kosc-gnykowa|chrzastka-(tarcz|pierszcz|piersc|nalewk)|tchawica|krtan)/,ei=/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz|obojczyk)/,td=/^(kreg|krazki)/,Ge=/^(serc|komory|przedsion|pien-pluc|pluc|watrob|zolad|sledz|jelit|okrezn|krezk|dwunast|trzust|nerka|nadner|przelyk|grasic|pecherz|tasmy|odbyt|wyrost|przewod|moczow|zyla)/,zo=/^(zolad|jelit|okrezn|krezk|tasmy|watrob|pecherzyk|wyrost)/,Se=/^(kosc-(ramienna|promieniowa|lokciowa|lodeczkowata|ksiezycowata|trojgraniasta|grochowata|czworoboczna|glowkowata|haczykowata|srodrecza)|paliczek-reki)/,yc=Object.assign(/^(zakret|plat|placik|wyspa|istota-biala|cialo-modz|wzgorze|jadro|skorupa|galka|torebka|hipokamp|splot|podwzg|skrzyz|szyszynka)/,{mozg:!0}),$y=[[/^t-gorna-mozdzku$/,[[/^namiot/,0],["M",1],[yc,.05],[Ke,.045],[gi,.06],["U",["kg","klatka","brzuch","miednica","kd"]],[/./,0]]],[/^t-(przednia|tylna)-mozgu$|^t-laczaca-przednia$/,[[/^namiot/,0],["M",1],["!mozg",0],[Ke,.05],[gi,.35]]],[/^t-(srodkowa-mozgu|naczyniowkowa)$/,[[/^namiot/,0],["M",1],[Ke,.05]]],[/^(t-podstawna|t-laczaca-tylna|t-(gorna|dolna-przednia|dolna-tylna)-mozdzku|t-blednika|gg-do-mostu|kolo-tetnicze-mozgu)$/,[[/^namiot/,0],["M",1],[Ke,.045],[gi,.06],["U",["kg","klatka","brzuch","miednica","kd"]],[/./,0]]],[/^(t-rdzeniowa|gg-rdzeniowe|g-rdzeniowa)/,[["M",1],[Ke,.05],[td,.1],[gi,.05],[ei,.06],[Ge,0]]],[/^t-oczna$|srodkowa-siatkowki|^t-lzowa|rzeskowe|nadoczodolowa|^t-sitowa|powiekowe|nadbloczkowa|grzbietowa-nosa|oponowa-przednia|^gg-miesniowe$/,[["S",0],["T",.12],["!oko",0],["M",0],[/^(kosc-(czolowa|jarzmowa|nosowa|lzowa|ciemieniowa)|malzowina|zeby|zuchwa)/,.06],[/^(szczeka|kosc-(sitowa|klinowa|skroniowa|potyliczna|podniebienna)|lemiesz|malzowina)/,.07]]],[/^g-(miedzykomorowa-tylna|okalajaca)$/,[["T",.15],["P",["pien-plucny","luk-aorty"]],["U",["brzuch","miednica","kd","kg","glowa"]],["M",0],[/^(komory|przedsion|zyla-glowna)/,1],[/^(kreg|krazki|zebro|lopatka)/,.04],[/./,0]]],[/wiencowa|miedzykomorowa|^aorta-wstepujaca$|^pien-plucny$/,[["T",.22],["P",["pien-plucny"]],[ei,.05],[/^(watrob|zolad)/,.05]]],[/^t-plucna/,[["T",.3],[ei,.05],[/^(komory|przedsion)/,.22],[/^pluc/,.12]]],[/^aorta-piersiowa|^gg-(przelykowe|oskrzelowe|srodpiersiowe|osierdziowe)$|miedzyzebrow|podzebrow|przeponowe-gorne|grzbietowa$/,[[/^(serc|komory|przedsion|pien-pluc|zyla-glowna-g)/,.05]]],[/^luk-aorty$|^pien-ramienno/,[[/^(rekojesc|trzon-mostka|chrzastka-zebrowa-[123]$|obojczyk)/,.07]]],[/macicz|jajnik|pecherzow|pepkow|odbytnicza-srodkowa/,[["T",.5],["U",["kg"]],[Se,0],[/^(kosc-krzyzowa|krazki-ledz|odbytn|okrezn|jelit)/,.09]]],[/^(aorta-brzuszna|tt-ledzwiowe|t-krzyzowa|t-nadnerczowa|t-nerkowa|t-jadrowa)/,[["U",["kg"]],[Se,0],[zo,.04]]]],pc=/^kosc-(czolowa|ciemieniowa)/,qu=/^kosc-(skroniowa|klinowa|potyliczna|sitowa)/,or=/^(szczeka|zeby|zuchwa|kosc-(jarzmowa|nosowa|lzowa|podniebienna)|malzowina|lemiesz|chrzastki?-nos)/,Ku=/^(blona-przedr|dloniowy|dwuglowy-ram|glistowate-reki|kruczo|lokciowy|miedzykostne-(dlon|grzbietowe-reki)|nadgrzeb|naramienny|nawrotny|obly|odwodziciel-(dlugi|krotki)-kciuka|odwodziciel-palca-malego$|odwracacz|podgrzeb|podlopat|prostownik-(dlugi-kciuka|krotki-kciuka|lokciowy|palca|palcow|promien|wskaz)|przeciwst|przywodziciel-kciuka|ramienn|ramienno|troczek|trojglowy|zginacz-(dlugi-kciuka|gleboki|krotki-kciuka|krotki-palca-malego$|lokciowy|powierz|promien)|piersiowy)/,Yu=/^(blizniaczy|brzuchaty|czworoboczny-(podeszwy|uda)|dwuglowy-uda|glistowate-stopy|gruszk|grzebien|krawiec|miedzykostne-(grzbietowe-stopy|podesz)|naprezacz-pow|obszerny|odwodziciel-(palca-malego-stopy|palucha)|pasmo|piszczelowy|plaszcz|podeszwowy|podkolanowy|polblon|polsci|posladkowy|prostownik-(dlugi|krotki)-(palcow|palucha)|prosty-uda|przywodziciel-(dlugi|krotki|najm|palucha|wielki)|sciegno-piet|smukly|strzalkowy|zaslaniacz|zginacz-(dlugi-palcow|dlugi-palucha|krotki-palca-malego-stopy|krotki-palcow|krotki-palucha)|wiezadlo-pach)/,Jy=/^(mostkowo-obojczyk|mostkowo-gnyk|mostkowo-tarcz|lopatkowo-gnyk|tarczowo-gnyk|dwubrzusc|zuchwowo-gnyk|rylcowo-gnyk|zwacz|czworoboczny-zst|pochyly|dzwigacz-lop|platowaty-glowy|polkolcowy-glowy|slinianka-podz|chrzastka-(tarcz|piers)|pierscienno)/,Qy=/^(zwacz|policzk|skroniowy|chrzastki-nosa|dwubrzusc|mostkowo-obojczyk|zuchwowo-gnyk)/,mc=/^(piersiowy-wiekszy|skosny-zewn|prosty-brzucha|zebaty-przedni|kresa|wiezadlo-pach|najszerszy|naramienny)/,tx=[[/^z-(zatoka-strzalkowa-gorna|gorne-zyly-mozgu|srodkowa-powierzchowna-mozgu|splyw-zatok)$/,[["K",215],[/^namiot/,0],["M",1],[Ke,.05],[or,.05],[gi,.06]]],[/^z-(zatoka-(strzalkowa-dolna|prosta)|wielka-mozgu|gorne-mozdzku)$/,[["V",[84,6]],["K",200],[/^namiot/,.35],["M",1],["mozgL",0],[yc,1],[Ke,.05],[or,.05],[gi,.06]]],[/^z-wypustowa-(sutkowa|klykciowa)/,[["K",175],["S",0],["M",0],[pc,.045],[qu,1],[or,.1],[gi,.1]]],[/^z-(zatok(?!a-wienc)|splot-podstawny|blednika|splot-(otworu-owal|t-szyjnej|kanalu-podj)|kanalika-slimaka)/,[["V",[180,60]],["K",172],["S",0],["M",0],["U",["kg","klatka","brzuch","miednica","kd"]],[pc,.045],[qu,1],[or,.1],[gi,.1],[/./,.03]]],[/^z-(\w+-)+srodkoscia$|^z-wypustowa/,[["K",200],["M",0],[Ke,.3]]],[/^z-(oczna-dolna|srodkowa-siatkowki)/,[["V",[70,14]],["K",92],["S",0],["T",.14],["!oko",0],["M",0],["U",["kg","klatka","brzuch","miednica","kd"]],[/^(prosty-boczny-oka|gruczol-lzowy|twardowka|naczyniowka)/,.22],[/^(rogowka|teczowka|soczewka|prosty-|skosny-|dzwigacz-powieki|nerw-wzrokowy|pierscien-sc)/,1],[/^kosc-(czolowa|jarzmowa|skroniowa|ciemieniowa)/,.05],[/^(szczeka|kosc-(klinowa|sitowa|lzowa|nosowa))/,.8],[/./,.03]]],[/^z-(oczna|sitowe|lzowa|nosowo-czolowa)/,[["V",[180,66]],["K",104],["S",0],["T",.14],["!oko",0],["M",0],["U",["kg","klatka","brzuch","miednica","kd"]],[/^(prosty-gorny-oka|skosny-gorny-oka|dzwigacz-powieki)/,.2],[/^(twardowka|rogowka|teczowka|naczyniowka|soczewka|prosty-|skosny-|gruczol-lzowy|nerw-wzrokowy|pierscien-sc)/,1],[pc,.04],[/^(szczeka|kosc-(jarzmowa|klinowa|sitowa|lzowa|nosowa))/,1],[/^kosc-(skroniowa|potyliczna)/,.35],[/./,.03]]],[/^z-(sploty-kregowe-wewn|trzonow-kregow|rdzeniowe|gg-rdzeniowe|miedzykregowe)/,[["T",.3],["M",1],["U",["kg","kd","brzuch","miednica"]],[yc,0],[/^(mozdzek|most|srodmozg|namiot)/,0],[Ke,.05],[td,.16],[gi,.08],[ei,.05],[/^(lopatka|kosc-miedn)/,.08],[Se,.1],[Ge,0]]],[/^z-(sploty-kregowe-zewn|splot-podpotyliczny|kregowa|szyjna-gleboka)/,[[/^(tchaw|krtan|chrzastka-(tarcz|piers)|przelyk)/,.1],[Ge,0]]],[/^z-(zatoka-wienc|srodkowa-serca|mala-serca|tylna-komory|skosna-przed)/,[["T",.12],["U",["brzuch","miednica","kd","kg","glowa"]],["M",0],[/^(komory|przedsion|pien-pluc)/,1],[/^(kreg|krazki|zebro|lopatka)/,.04],[/./,0]]],[/^z-(wielka-serca|brzezna-lewa|przednie-serca|najmniejsze-serca)/,[["T",.16],[ei,.05],[/^(komory|przedsion|pien-pluc)/,1],[/^(watrob|zolad|pluc)/,.03]]],[/^z-plucna/,[["T",.22],["P",["z-plucna-gorna-prawa","z-plucna-dolna-prawa","z-plucna-gorna-lewa","z-plucna-dolna-lewa"]],["U",["kg","brzuch","miednica","kd"]],["K",250],["M",0],[ei,.05],[/^(kreg|krazki|lopatka)/,.05],[Se,0],[/^(watrob|zolad|sledz|jelit|okrezn|krezk|dwunast|trzust|nerka|nadner|pecherz|tasmy|przelyk|przewod|moczow|odbyt|wyrost|nasien|prostat|praci|jadro|najadrz|cewk)/,0],[/^komory/,.35],[/^przedsion/,1],[/^pluc/,.22]]],[/^z-(nieparzysta|ledzwiowa-wst|miedzyzebrow|podzebrow|przelykowe|oskrzelowe|osierdziowe|srodpiersiowe|nk--)/,[[/^(komory|przedsion|pien-pluc)/,.05],[zo,.04],[/^przepona/,.1]]],[/^z-(glowna-gorna|ramienno-glowowa|grasicze|rg--|tchawicze|tarczowe-najn|osierdziowo)/,[[/^(rekojesc|trzon-mostka|chrzastka-zebrowa-[123]$|obojczyk)/,.07]]],[/^z-(piersiowe-wewn|nabrzuszne-gorne|miesniowo-przep)/,[[/^(komory|przedsion|pien-pluc)/,.25]]],[/^z-(wrotna|krezkowa-(gorna|dolna)|sledzionowa)$/,[["Z",["z-wrotna--g-prawa","z-watrobowe"]],["T",.45],["P",["z-watrobowe","z-glowna-dolna"]],["U",["kg","kd","miednica"]],[Se,0],[/^watrob/,1.9],[/^(nerka|nadner)/,.35],[ei,.1],[/^(serc|komory|przedsion)/,.6]]],[/^z-(wrotna|krezkowa|sledzionowa|zoladk|przedodzw|pecherzykowa|tdg|trzustkowo|km-g|sl--|jelita|kretniczo|wyrostka|okreznicza|esicze|odbytnicza-gorna)/,[["T",.45],["P",["z-watrobowe","z-glowna-dolna"]],["U",["kg","kd","miednica"]],[Se,0],[/^watrob/,1.9],[/^(nerka|nadner)/,.35],[ei,.1],[/^(serc|komory|przedsion)/,.6]]],[/^z-przypepkowe/,[["W",[[mc,.28]]],["T",.45],[/^watrob/,.8]]],[/^z-watrobowe/,[["U",["kg"]],[Se,0],[/^watrob/,.62],[/^(zolad|jelit|okrezn|krezk|tasmy)/,.1],[ei,.12]]],[/^z-(maciczne|splot-(macicz|pochw|pecherz|stercz|odbytn|krzyz)|pecherzowe|odbytnicze-(srod|dolne)|krzyzow)/,[["T",.5],["U",["kg"]],[Se,0],[/^(kosc-krzyzowa|krazki-ledz|okrezn|jelit)/,.1]]],[/^z-(jadrowa|splot-wicio)/,[["U",["kg"]],[Se,0],[zo,.04]]],[/^z-(glowna-dolna|ledzwiowe|nerkowa|nadnerczowa|przeponowe)/,[["U",["kg"]],[Se,0],[zo,.04]]],[/^z-(odpromieniowa|posrodkowa|odlokciowa|luk-grzbietowy-srodrecza|siec-grzbietowa-reki|grzbietowe-(srodrecza|palcow-reki)|miedzyglowowe-reki)/,[["W",[[Ku,1]]],["T",.4],[Ge,0]]],[/^z-(odpiszczelowa|odstrzalkowa|udowo-podkol|brzezna|siec-piet|luk-grzbietowy-stopy|grzbietowe-(srodstopia|palcow-stopy)|miedzyglowowe-stopy)/,[["W",[[Yu,1]]],["T",.4],["U",["kg"]],[Se,0],[Ge,0]]],[/^z-(nabrzuszna-powierz|okalajaca-biodro-pow|sromowe-zewn|grzbietowe-powierz)/,[["W",[[mc,1],[Yu,1]]],["T",.5],["U",["kg"]],[Se,0]]],[/^z-(piersiowo-nabrz|zebrowo-pach|splot-otoczki|piersiowa-boczna)/,[["W",[[mc,1],[Ku,.5]]],["T",.4]]],[/^z-(szyjna-(zewn|przed)|luk-zylny-szyi|uszna-tylna|potyliczna|nadlopatkowa|poprzeczne-szyi)/,[["W",[[Jy,1]]],["T",.4]]],[/^z-(twarzowa|katowa|powiekowe|nosowe|wargowe|podbrodkowa|nadocz|nadblo|skroniowe-pow|skroniowa-sr|poprzeczna-tw|przeduszne|przyusznicze|gleboka-twarzy|zazuchwowa|podniebienna-z)/,[["W",[[Qy,1]]],["T",.4]]]],Zu={kg:[["T",.5],[Ge,0]],kd:[["T",.5],["U",["kg"]],[Se,0],[Ge,0]],miednica:[["T",.6],["U",["kg"]],[Se,0]],brzuch:[["U",["kg"]],[Se,0]]},ex=n=>(n.g==="kosc"||n.g==="chrzastka")&&n.mat!=="zab"&&!Ke.test(n.id)&&!gi.test(n.id),ix=[[/^z-(wrotna|watrobowe|przypep)/,/watrob/],[/^z-(tdg|trzustkowo|km-g|sl--)/,/trzust|dwunast/],[/^z-(zoladkowo-siec|zoladkowa|przedodzw)/,/zolad/],[/^z-splot-tarcz|^z-tarczow/,/tarczyc/],[/^z-splot-stercz/,/prostat/],[/^z-splot-pecherz/,/pecherz-m/],[/^z-splot-macicz|^z-maciczne/,/macic|jajowod/],[/^z-splot-pochw/,/pochw/],[/^z-splot-wicio/,/jadro|najadrz|jajnik/],[/sledzion|zoladkowe-krot/,/sledz/],[/watrobow/,/watrob/],[/pecherzykow/,/pecherzyk-z/],[/zoladkow/,/zolad/],[/trzustk|zoladkowo-dwun/,/trzust|dwunast/],[/krezkowa-gorna|jelita/,/jelit/],[/okrez|krezkowa-dolna|esicz/,/okrezn/],[/wyrostk/,/wyrost/],[/odbytn/,/odbyt/],[/nadnercz/,/nadnercz/],[/nerkow/,/nerka/],[/jadrow|dzwigacz/,/jadro|najadrz|jajnik/],[/^t-pecherzowa|gg-pecherz|pepkow/,/pecherz-m/],[/nasieniow|macicz/,/nasien|macic|jajowod/],[/pracia|cewk/,/praci|cewk/],[/tarczow/,/tarczyc/],[/przelyk/,/przelyk/],[/oskrzel/,/pluc|oskrz|tchaw/],[/grasic/,/grasic/],[/przepon/,/przepon/],[/^t-jezyk|grzbietowe-jez|gleboka-jez|podjezyk/,/jezyk|podjezyk/],[/krtan/,/krtan/]],nx=/^(komory|przedsion|pien-pluc|nerka|macica|szyjka-mac|jajnik|jajowod)/,sx=[[/^(tarczyca|grasica|przelyk)/,.05],[/^jezyk/,.3],[/^(slinianka|gruczol)/,.1],[/^pluc/,.3],[/^(tchaw|krta|oskrz|nalewk|naglosn)/,1],[/serc|przedsion|komory|pien-pluc/,.1],[/^watrob/,.05],[/./,.03]],rx=n=>{if(n.g==="mozg"||n.g==="oko")return 1;for(let[t,e]of Zy)if(t.test(n.id))return e;return .5},ax=[[/^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka|zeby|zuchwa)/,.13],[/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,.085],[/^(obojczyk|kosc-gnykowa)/,.3],[/^lopatka/,.22],[/^(kreg-c|krazki-sz)/,.3],[/^(kreg-th|krazki-pier)/,.38],[/^(kreg-l|krazki-l|kosc-krzyz)/,.34],[/^kosc-miedn/,.26],[/./,.3]],ox={nos:[[["M",1],[/^(zuchwa|zeby)/,1],[/^kreg-c/,1],[/^krazki-sz/,1],[Ke,1],[/^(kosc-gnykowa|jezyk)/,1],[ei,.1],[Ge,0]],[["M",0],[Ke,.1],[or,.1],[gi,.06],[ei,.06],[Ge,0],[/^(tarczyca|jezyk|slinian)/,0]]],krtan:[[["M",0],[/^(kosc-gnykowa|kreg-c|krazki-sz|jezyk|zuchwa)/,1],[Ke,.12],[/^zeby/,.5],[ei,.06],[/^tarczyca/,1],[Ge,0]],[["M",0],[/^kosc-gnykowa/,.55],[/^(kreg-c|krazki-sz)/,.1],[Ke,.05],[/^(zuchwa|zeby)/,.05],[ei,.06],[Ge,0],[/^(tarczyca|jezyk|slinian)/,0]]],klatka:[[["M",0],[/^(kreg|krazki|zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,1],[/^(serc|komory|przedsion|pien-pluc|przelyk)/,1],[/^przepona/,1],[/^(watrob|zolad|sledz)/,1],[Se,0],[Ge,0],[/^(tarczyca|jezyk|slinian)/,0]],[["M",0],[/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,.055],[/^(kreg|krazki)/,.22],[/^(lopatka|obojczyk)/,.06],[Se,0],[/^(serc|komory|przedsion)/,.09],[Ge,0],[/^(tarczyca|jezyk|slinian)/,0]]]},lx=[[/^(serc|komory|przedsion|pien-pluc)/,.07],[/^pluc/,.035],[/^(nerka|nadner)/,.16],[/^(tchaw|krta|chrzastka)/,.1],[/^(pecherz|macic|prostat)/,.1],[/^(tarczyca|grasica)/,.04],[/^(slinianka|gruczol)/,.1],[/./,.03]],cx=[[/^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka)/,.11],[/^zuchwa/,.13],[/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,.065],[/^(obojczyk|kosc-gnykowa)/,.24],[/^lopatka/,.14],[/^(kreg-c|krazki-sz)/,.24],[/^(kreg-th|krazki-pier)/,.34],[/^(kreg-l|krazki-l)/,.42],[/^kosc-krzyz/,.36],[/^kosc-miedn/,.2],[/./,.3]],Mo=/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,_s=/^(kreg|krazki)/,So=/^(serc|komory|przedsion|pien-pluc|pluc|grasic|zyla|tarczyca)/,gc=/^(pecherz-m|prostat|pecherzyk-nas|nasien|macic|szyjka|pochw|cewk|moczow|jajnik|jajowod)/,Eo={usta:"glowa",jezyk:"glowa",podniebienie:"glowa",gardlo:"glowa",zeby:"glowa",slinianki:"glowa",przelyk:"klatka",odbytnica:"miednica"},hx={glowa:[[["M",1],[/^zuchwa/,1],[/^kreg-c/,1],[/^krazki-sz/,1],[Ke,1],[/^kosc-gnykowa/,1],[/^(tchaw|krta|chrzastka)/,1],[ei,.1],[Ge,0]],[["M",0],[Ke,.08],[/^zuchwa/,.12],[/^kosc-gnykowa/,.5],[/^(kreg-c|krazki-sz)/,.09],[gi,.06],[ei,.05],[Ge,0],[/^(tarczyca|slinian)/,0]]],klatka:[[["M",0],[_s,1],[Mo,1],[/^(serc|komory|przedsion|pien-pluc|tchaw)/,1],[/^przepona/,1],[Se,0],[Ge,0],[/^(tarczyca|slinian)/,0]],[["M",0],[Mo,.05],[_s,.22],[/^(lopatka|obojczyk)/,.05],[Se,0],[/^tchaw/,.34],[/^(serc|komory|przedsion)/,.09],[Ge,0],[/^(tarczyca|slinian)/,0]]],brzuch:[[["M",0],[_s,1],[Mo,1],[/^przepona/,1],[/^(nerka|nadner)/,1],[/^kosc-(miedn|krzyz)/,1],[Se,0],[So,0]],[["M",0],[Mo,.045],[_s,.26],[/^kosc-(miedn|krzyz)/,.15],[Se,0],[/^(nerka|nadner)/,.2],[/^(lopatka|obojczyk)/,.05],[So,0],[gc,.05]]],miednica:[[["M",0],[/^kosc-(miedn|krzyz)/,1],[_s,1],[gc,1],[Se,0],[/^kosc-udowa/,.15],[So,0],[/^(nerka|nadner)/,0]],[["M",0],[/^kosc-miedn/,.11],[/^kosc-krzyz/,.3],[_s,.22],[gc,.14],[Se,0],[/^kosc-udowa/,.1],[So,0],[/^(nerka|nadner)/,0]]]},$u=po+uc+"uniform highp sampler2D uPrzT;"+mo,ed="if(uTnM>.5&&(vNt<.6||vNt>.7)&&dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;if(uTnM>.5&&vNt<.5){float ho=textureLod(uPrzT,gl_FragCoord.xy/uSoczE,0.).a;if(ho>4.&&ho<32.)discard;}",ux="if(uTnM>.5&&dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;{float soB=uSkK.y*vSt.x;if(soB>.004){kolor=mix(kolor,oswietl(vec3(.60,.33,.235)*mix(.72,1.,vSw.x),N,V,vSw.x,vSw.y,.52,.035,vec3(.42,.07,.03),.30),min(1.,soB*1.6));alfa=max(alfa*uSkK.x,soB);}else alfa*=uSkK.x;}if(alfa<.004)discard;",dx="alfa=1.;",fx=`if(!gl_FrontFacing)discard;${ed}float soT0=vNt>.5?1.:soczewka(vPk);if(vSt.x*soT0<${Qu})discard;`,px=ed+`float soT=vNt>.5?1.:soczewka(vPk);if(vSt.x<.99)soT=mix(.40,1.,soT);if(vSt.x*soT>=${Qu}||vSt.x<.004)discard;`,Ju=(n,t)=>(n.fragmentShader=n.fragmentShader.replace("void main(){","void main(){"+t),n),mx="float soW=alfa*(vSt.x>.99?mix(.17,1.,soT):soT);{float soF=1.-abs(dot(normalize(N),normalize(vPk)));float soG=uSzklo*(.05+.95*soF*soF*soF)*min(1.,alfa*3.);alfa=max(soW,max(soG*(1.-soW),0.));}if(alfa<.012)discard;",Ao=class{constructor(t,e){this.socz=t,this.pelne=new Ae,this.szklo=new Ae,this.skora=new Ae,this.gleb=new Ae;for(let s of[this.pelne,this.szklo,this.skora,this.gleb])s.matrixWorldAutoUpdate=!1;let i=s=>({uniformy:t.u,frag:$u,alfa:s});this.M1=rr(ar,{motyw:e,wstawki:i(dx)}),this.M2=rr(ar,{motyw:e,wstawki:i(mx),przezroczyste:!0,tekstura:this.M1.wspolne&&this.M1.wspolne.tSzum&&this.M1.wspolne.tSzum.value}),this.uSk={value:new Gt(1,0)},this.M3=rr(ar,{motyw:e,wstawki:{uniformy:{uSkK:this.uSk,uTnK:t.u.uTnK,uTnM:t.u.uTnM},frag:"uniform vec2 uSkK;"+uc,alfa:ux},tekstura:this.M1.wspolne&&this.M1.wspolne.tSzum&&this.M1.wspolne.tSzum.value}),this.prz=new wo(t),t.u.uPrzT.value=this.prz.rt.texture,this.prz.motyw(e,e,0),this.paczki=[],this.war={skora:1,miesnie:1,kosci:1,narzady:1,zyly:0},this.gl=.75,this.plec="m",this.mSk=1,this.aSk=-1,this.trojkaty=0,this.zenskie=new Set,this.matG=new Me({glslVersion:Te,uniforms:{...t.u,uAl:{value:null},uZ:{value:new Gt(1,2)}},side:Re,vertexShader:"precision highp float;in vec3 position;in float aNr;uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uAl;out vec3 vPk;out float vA;out float vT;void main(){vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vec2 q=texelFetch(uAl,ivec2(int(aNr+.5),0),0).rg;vA=q.x;vT=q.y;gl_Position=vA<.6?vec4(2.,2.,2.,1.):projectionMatrix*c;}",fragmentShader:`precision highp float;in vec3 vPk;in float vA;in float vT;out vec4 w;uniform vec2 uZ;${$u}void main(){if(vT<.5&&soczewka(vPk)<.5)discard;if(uTnM>.5&&(vT<.6||vT>.7)&&dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;float z=clamp((-vPk.z-uZ.x)/(uZ.y-uZ.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e-=e.yzz*vec3(1./255.,1./255.,0.);w=vec4(e,1.);}`})}dodajOdd(t,e,i,s="o"){let r=o=>({chrzastka:"chrzastka",miesien:"miesien",kosc:"kosc",wiezadlo:"wiezadlo",sciegno:"wiezadlo",blona:"blona",przewod:"jama",jama:"jama",obszar:"obszar",gruczol:"gruczol",pluco:"plat1"})[o]||"sluzowka";for(let o of t.obiekty){o.odd=s,o.wpis=i.has(o.id+"|"+o.str),o.bar=i.get(o.id+"|"+o.str)||r(o.mat),Wi[o.bar]||(o.bar="sluzowka"),o.id==="o-jama-srodpiersiowa-tylna"&&(o.bar="jama2"),o.mat==="gruczol"&&o.bar==="sluzowka"&&(o.bar="gruczol");let l=t.wl&&o.mat==="miesien";o.mat=o.bar==="kosc"?"kosc":o.bar==="miesien"&&l?"miesien":"narzad",o.krO=0}let a=this.dodaj(t,e);return a.odd=s,a.poz=a.d.geo.attributes.position.array,a.idx=a.d.geo.index.array,this.barwyO(...this.mO||["noc","noc",0]),a}get brl(){return this.tloB||(this.ukl==="o"||this.ukl==="p"?this.ukl:null)}podNaczyniami(t){if(t=t||null,t!==(this.tloB||null)){this.tloB=t,this.prz.brl=this.brl;for(let e of this.paczki)for(let i of e.d.obiekty)i.kr=void 0;this.przelicz()}}barwyO(t,e=t,i=0){let s=!this.mO||(this.mO[2]<.5?this.mO[0]:this.mO[1])!==(i<.5?t:e);this.mO=i<.5?[t,e,i]:[e,e,0],s&&this.brl&&this.przelicz(),this.prz.motyw(t,e,i);let r=o=>o==="noc"?0:1,a=o=>[1,3,5].map(l=>parseInt(o.slice(l,l+2),16));for(let o of this.paczki)if(o.d.obiekty[0]&&o.d.obiekty[0].odd){let l=o.s1.dane,h=o.d.obiekty.length;o.d.obiekty.forEach((c,u)=>{let m=Wi[c.bar],g=a(m[r(t)]),d=a(m[r(e)]),y=4*(h+u);for(let f=0;f<3;f++)l[y+f]=Math.round(g[f]+(d[f]-g[f])*i);l[y+3]=m[2]}),o.s1.odswiez()}}celO(t,e,i,s=0){let r=t.d.obiekty[e];r.krO!==i&&(r.krO=i,t.cel[e]=this.waga(r),this.zmiana=!0),r.blO!==s&&(r.blO=s,t.s1.ustaw(e,{blask:s}),t.s1.odswiez(),this.zmiana=!0)}scenaO(t,e,i,s){if(t!==(this.scK||null)){if(this.scK=t,this.scNr=(this.scNr||0)+1,this.mozg=!1,this.tlumK=1,this.bezSocz=!0,this.szkloPod=!1,this.tloN=this.bezOk=this.kadrZ=this.widokSc=null,this.kadrMin=0,this.sc=null,t){let r=!!(e&&e.tnij),a=l=>new RegExp("^("+[].concat(l).map(h=>String(h).replace(/[^\w-]/g,"")).join("|")+")"),o=[];e&&e.ukryj&&e.ukryj.length&&o.push([a(e.ukryj),0]),e&&e.pelne&&e.pelne.length&&o.push([a(e.pelne),1]),e&&e.szklo&&e.szklo.length&&o.push([a(e.szklo),.09]),o.push(...(this.brl==="p"?hx[Eo[s]||"brzuch"]:ox[s==="nos"||s==="krtan"?s:"klatka"])[r?0:1]),this.sc={reg:o,str:i||"S",W:null,tnie:r},this.mozg=o.some(l=>l[0]==="M"&&l[1]),e&&e.mm&&(this.kadrMin=e.mm),e&&e.widok&&(this.widokSc=[e.widok[0],e.widok[1]])}this.przelicz()}}dodaj(t,e){let i=t.geo=cc(ar,t);{let _=i.attributes.aSw;if(_){for(let S of t.obiekty)if(S.id==="skora-krocze"&&S.plec==="k")for(let M=S.w[0];M<S.w[0]+S.w[1];M++)_.array[4*M]+=(236-_.array[4*M])*.85,_.array[4*M+1]+=(150-_.array[4*M+1])*.6,_.array[4*M+2]=128}}let s=i.userData.maty,r=new Set(t.obiekty.filter(_=>_.g==="skora").map(_=>_.mat)),a=(_,S,M)=>{let v=new ye;for(let x in _.attributes)v.setAttribute(x,_.attributes[x]);v.setIndex(_.index),v.groups=M,v.boundingSphere=new li(new j(0,-90,780),1400);let w=new pe(v,S);return w.frustumCulled=!1,w.matrixAutoUpdate=!1,w},o=i.groups.map(_=>({..._})),l=this.M1.lista(t),h=this.M2.lista(t);for(let _ of l)Ju(_,fx),_.side===Fe&&(_.fragmentShader=_.fragmentShader.replace("if(!gl_FrontFacing)discard;",""));for(let _ of h)Ju(_,px),_.transparent=!0,_.depthWrite=!1,_.side=Fe;let c={d:t,nazwa:e,wiek:0,s1:this.M1.stan(t),s2:this.M2.stan(t),alfa:new Float32Array(t.obiekty.length).fill(-1),cel:new Float32Array(t.obiekty.length),kula:t.obiekty.map(_=>_.b),mi:t.obiekty.map(_=>s.indexOf(_.mat)),sk:t.obiekty.map(_=>_.g==="skora")};c.siat=a(i,l,[]),this.pelne.add(c.siat);let u=o.filter(_=>r.has(s[_.materialIndex]));if(u.length){let _=this.M3.lista(t);for(let S of u){let M=_[S.materialIndex];M.polygonOffset=!0}this.matSk=u.map(S=>_[S.materialIndex]),this.M3.stan(t),c.s3=this.M3.stan(t),c.sko=a(i,_,u),this.skora.add(c.sko),c.sko0=a(i,_,u),c.sko0.renderOrder=-1,c.sko0.onBeforeRender=(S,M,v,w,x)=>{x.colorWrite=!1,x.depthWrite=!0},c.sko.onBeforeRender=(S,M,v,w,x)=>{x.colorWrite=!0,x.depthWrite=!1,x.depthFunc=$i},this.skora.add(c.sko0),this.sko0=c.sko0;for(let S of u){let M=_[S.materialIndex];M.transparent=!0,M.depthWrite=!1}}let m=(_,S,M,v,w)=>{w.colorWrite=!1,w.depthWrite=!0},g=(_,S,M,v,w)=>{w.colorWrite=!0,w.depthWrite=!1,w.depthFunc=$i};c.sz=[0,1,2,3,4].map(_=>{let S=a(i,h,[]);return S.renderOrder=_+1,S.onBeforeRender=_===0||_===2?m:g,this.szklo.add(S),S});let d=t.obiekty.map(_=>_.odd||_.g==="mozg"||_.g==="oko"||nx.test(_.id)),y=c.al=new ni(new Uint8Array(2*t.obiekty.length),t.obiekty.length,1,mi);y.unpackAlignment=1,c.nt=d,d.forEach((_,S)=>{y.image.data[2*S+1]=_?255:0,c.s1.ustaw(S,{nt:_}),c.s2.ustaw(S,{nt:_})}),c.s1.odswiez(),c.s2.odswiez(),y.needsUpdate=!0;let f=new ye;f.setAttribute("position",i.attributes.position),f.setAttribute("aNr",new le(t.nr,1)),f.setIndex(i.index),f.groups=[];let p=new pe(f,[this.matG]);p.frustumCulled=!1,p.matrixAutoUpdate=!1,p.onBeforeRender=()=>{this.matG.uniforms.uAl.value=y,this.matG.uniformsNeedUpdate=!0},this.gleb.add(p),c.sg=p,this.prz.dodaj(c,i,t.nr),this.trojkaty+=t.idx.length/3;for(let _ of t.obiekty)_.plec==="k"&&this.zenskie.add(_.id);return this.paczki.push(c),this.kc&&(this.kc=!1,this.kosciCale(!0)),t.poz=t.nor=t.ao=null,this.przelicz(),c}uklad(t,e,i){this.ukl=t,this.prz.brl=this.brl,this.bezPnia=!!e,this.bezZgg=!!i;for(let s of this.paczki)for(let r of s.d.obiekty)r.kr=void 0;this.przelicz()}waga(t){let e=this.brl;if(t.odd)return e===t.odd?t.krO:0;if(e&&this.sc&&this.sc.tnie&&t.g!=="skora"){let r=this.zasada(t);if(r!=null)return this.wylaczony(t)?0:r>=.35?Math.min(1,r):Math.min(r,this.waga0(t))}let i=this.waga0(t);if(e&&i&&(this.sc?this.zasada(t):null)==null&&(t.g==="kosc"||t.g==="chrzastka")){let a=(e==="p"?cx:ax).find(([o])=>o.test(t.id));a&&(i*=Math.min(1,a[1]*(this.mO&&this.mO[2]<.5&&this.mO[0]==="dzien"?1.7:1)))}if(this.sc&&this.sc.W&&(t.g==="miesien"||t.g==="sciegno"||t.g==="chrzastka"&&t.gleb<2)&&i<1&&this.gl<=.97){for(let[r,a]of this.sc.W)if(r.test(t.id)){i=Math.max(i,a);break}}if(!this.sc||!i)return i;let s=this.zasada(t);return s==="w"?Math.max(i,.5):s==null?i:i*s}zasada(t){if(t.mnN===this.scNr)return t.mn;t.mnN=this.scNr;let{reg:e,str:i}=this.sc,s=null;for(let[r,a]of e)if(!(r==="T"||r==="S"||r==="P"||r==="U"||r==="W"||r==="K"||r==="Z"||r==="V")){if(r==="!oko"){if(t.g==="oko"&&t.str!=="S"&&i!=="S"&&t.str!==i){s=a;break}continue}if(r==="M")t.g==="mozg"&&(s=a);else if(r==="mozgL"){if(t.g==="mozg"&&t.str==="L"){s=a;break}}else if(r==="!mozg"){if(t.g==="mozg"&&t.str!=="S"&&i!=="S"&&t.str!==i){s=a;break}}else if((r.mozg?t.g==="mozg":t.g!=="mozg"||t.id[0]==="n")&&r.test(t.id)){s=a;break}}return t.mn=s}wylaczony(t){let e=this.plec==="k";return!!(this.dubO&&this.brl&&this.dubO.test(t.id)||this.bezPnia&&t.id==="pien-plucny"||this.bezZgg&&t.id==="zyla-glowna-gorna"||t.plec&&t.plec!==this.plec||e&&t.plec!=="k"&&t.g!=="zenskie"&&(this.zenskie.has(t.id)||Xu.test(t.id))||!e&&t.g==="zenskie")}waga0(t){if(this.dubO&&this.brl&&this.dubO.test(t.id)||this.bezPnia&&t.id==="pien-plucny"||this.bezZgg&&t.id==="zyla-glowna-gorna")return 0;let e=this.gl,i=this.war,s=1-bo(.27,.48,e),r=1-bo(.52,.73,e),a=1-bo(.77,.98,e),o=this.plec==="k";if(t.plec&&t.plec!==this.plec||o&&t.plec!=="k"&&t.g!=="zenskie"&&(this.zenskie.has(t.id)||Xu.test(t.id)))return 0;switch(t.g){case"skora":return i.skora;case"miesien":case"sciegno":return(t.gleb>1?r:s)*i.miesnie;case"chrzastka":if(t.gleb<2)return s*i.miesnie;case"kosc":return a*i.kosci;case"oko":return Math.min(1,i.narzady)*a*(this.oczy||i.narzady>1?1:1-bo(.04,.22,e));case"zyla":return a*(i.zyly||0);case"zenskie":if(this.plec!=="k")return 0;default:{let l=t.kr;if(l==null){let c=this.brl,u=c&&(c==="p"?lx:sx).find(([m])=>m.test(t.id));l=t.kr=u?u[1]:rx(t)}let h=i.narzady;return l<.5&&this.wazny&&this.wazny.test(t.id)&&(l=.5),a*(h<=1?h*l:l+(Math.min(2,h)-1)*(1-l))}}}scena(t,e,i){if(this.tloB)return;let s=t&&((/^z-/.test(t)?tx:$y).find(([m])=>m.test(t))||Zu[i]&&[null,Zu[i]]),r=s?t+e:null;if(r===(this.scK||null))return;this.scK=r,this.scNr=(this.scNr||0)+1;{let m=s&&s[1].find(g=>g[0]==="W");this.sc=s?{reg:s[1],str:e,W:m?m[1]:null}:null}this.mozg=!!(s&&s[1].some(m=>m[0]==="M"));let a=s&&s[1].find(m=>m[0]==="T");this.tlumK=a?a[1]:1,this.bezSocz=!!(s&&s[1].some(m=>m[0]==="S")),this.szkloPod=!!(s&&s[1].some(m=>m[0].test&&m[1]>1.5));let o=s&&s[1].find(m=>m[0]==="P");this.tloN=o?o[1]:null;let l=s&&s[1].find(m=>m[0]==="U");this.bezOk=l?l[1]:null;let h=s&&s[1].find(m=>m[0]==="K");this.kadrMin=h?h[1]:0;let c=s&&s[1].find(m=>m[0]==="Z");this.kadrZ=c?c[1]:null;let u=s&&s[1].find(m=>m[0]==="V");this.widokSc=u?[e==="P"&&u[1][0]%180?-u[1][0]:u[1][0],u[1][1]]:null,this.przelicz()}blask(t,e=0){if(e=Math.min(e,.98),!t){if(!this.bly)return;for(let[i,s]of this.bly.values())i.s1.ustaw(s,{blask:0}),i.s2.ustaw(s,{blask:0,alfa:Math.max(0,i.alfa[s])}),i.s1.odswiez(),i.s2.odswiez();this.bly=null;return}this.bly||(this.bly=new Map);for(let i of this.paczki){let s=!1;i.d.obiekty.forEach((r,a)=>{if(!t.test(r.id))return;let o=i.nazwa+a;if(!this.bly.has(o)&&e<.01)return;this.bly.set(o,[i,a]);let l=Math.max(0,i.alfa[a]);i.s1.ustaw(a,{blask:e}),i.s2.ustaw(a,l>.02&&l<.95?{blask:e,alfa:Math.min(.92,l+.42*e)}:{blask:e}),s=!0}),s&&(i.s1.odswiez(),i.s2.odswiez())}}kosciCale(t){if(t!==!!this.kc){this.kc=t;for(let e of this.paczki)e.d.obiekty.forEach((i,s)=>{ex(i)&&(e.al.image.data[2*s+1]=t?255:0,e.s1.ustaw(s,{nt:t}),e.s2.ustaw(s,{nt:t}))}),e.s1.odswiez(),e.s2.odswiez(),e.al.needsUpdate=!0}}narzadDla(t){let e=t&&ix.find(([s])=>s.test(t)),i=e?e[1]:null;i!==(this.wazny||null)&&(this.wazny=i,this.przelicz())}przelicz(){for(let t of this.paczki)t.d.obiekty.forEach((e,i)=>{t.cel[i]=this.waga(e)});this.zmiana=!0}krok(t,e){if(!this.zmiana)return!1;let i=e?1:1-Math.exp(-t/95),s=!1;for(let r of this.paczki){let a=!1;if(r.gotowe)r.wiek+=t;else if(!e){s=!0;continue}for(let o=0;o<r.cel.length;o++){let l=r.alfa[o],h=r.cel[o];l!==h&&(l<0&&(l=0),l+=(h-l)*(r.wiek<900?Math.min(i,t/420):i),Math.abs(h-l)<.004?l=h:s=!0,r.alfa[o]=l,a=!0,r.s1.ustaw(o,{alfa:l}),r.s2.ustaw(o,{alfa:l}),r.s3&&r.s3.ustaw(o,{alfa:l}),r.al.image.data[2*o]=Math.round(l*255))}a&&(r.s1.odswiez(),r.s2.odswiez(),r.s3&&r.s3.odswiez(),r.al.needsUpdate=!0)}return this.zmiana=s,!0}odsiej(t,e){let i=this.socz.lista,s=[],r=[],a=i.length>40?Math.ceil(i.length/40):1;if(this.socz.sila>.002)for(let c=0;c<i.length;c+=a){let u=i[c];u.sila<.002||(t.rzut(u.x,u.y,u.z,r),s.push([r[0],r[1],u.R+(a>1?u.R*.5:0),r[2]+4]))}let o=new li,l=this.socz.sila>.002||this.waga({g:"kosc"})<.996,h=0;for(let c of this.paczki){if(!c.gotowe){c.siat.visible=c.sg.visible=!1;for(let d of c.sz)d.visible=!1;c.sko&&(c.sko.visible=!1);continue}c.sko&&(c.sko.visible=!0);let u=[[],[],[]],m=[],g=0;for(let d=0;d<c.alfa.length;d++){let y=c.alfa[d];if(y<.004||c.sk[d])continue;let f=c.kula[d],p=c.d.obiekty[d];o.center.set(f[0],f[1],f[2]),o.radius=f[3];let _=e.intersectsSphere(o);if(y>=.996&&_&&(l||this.mozg||p.g!=="mozg")){let x=m[m.length-1],b=x?p.t[0]-x.start-x.count:0;x&&b>=0&&b<=g&&x.materialIndex===c.mi[d]?x.count=p.t[0]+p.t[1]-x.start:m.push({start:p.t[0],count:p.t[1],materialIndex:c.mi[d]})}if(!_)continue;let S=y<.996;if(!S&&s.length){t.rzut(f[0],f[1],f[2],r);let x=f[3]*t.f/Math.max(1,r[2]),b=r[2]-f[3];for(let k of s)if(b<k[3]&&Math.hypot(r[0]-k[0],r[1]-k[1])<x+k[2]){S=!0;break}}if(!S)continue;let M=p,v=u[y<.06?2:y<.25?1:0],w=v[v.length-1];w&&w.start+w.count===M.t[0]&&w.materialIndex===c.mi[d]?w.count+=M.t[1]:v.push({start:M.t[0],count:M.t[1],materialIndex:c.mi[d]})}c.siat.geometry.groups=m,c.siat.visible=m.length>0,c.sg.geometry.groups=m.map(d=>({start:d.start,count:d.count,materialIndex:0})),c.sg.visible=m.length>0,c.sz.forEach((d,y)=>{let f=u[y>>1];d.geometry.groups=f,d.visible=f.length>0,h+=f.length})}if(this.jestSzklo=h>0,this.sko0){this.sko0.visible=this.uSk.value.y>.004;let c=t.near,u=t.far,m=-6*c*u/((u-c)*t.D*t.D)*16777216;for(let g of this.matSk)g.polygonOffsetUnits=this.sko0.visible?m:0,g.polygonOffsetFactor=0}}motyw(...t){this.barwyO(...t),this.M1.motyw(...t),this.M2.motyw(...t),this.M3.motyw(...t)}zwolnij(){for(let t of[this.pelne,this.szklo,this.skora,this.gleb])t.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material)for(let i of[].concat(e.material))i.dispose()});this.prz.zwolnij();for(let t of this.paczki)t.al.dispose(),t.d.geo.dispose();this.matG.dispose()}};var To=class{constructor(){this.rt=new Le(4,4,{minFilter:oe,magFilter:oe,depthBuffer:!0,generateMipmaps:!1}),this.w=this.h=0,this.nr=0}rozmiar(t,e){let i=Math.min(1,300/Math.max(t,e));this.w=Math.max(8,Math.round(t*i)),this.h=Math.max(8,Math.round(e*i)),this.rt.setSize(this.w,this.h),this.buf=new Uint8Array(this.w*this.h*4),this.jest=!1}async licz(t,e,i,s){let r=++this.nr,a=[Math.max(i.near,i.D-1300),i.D+1300],o=s.u.uSoczE.value.clone();e.matG.uniforms.uZ.value.set(a[0],a[1]),s.u.uSoczE.value.set(this.w,this.h);let l=t.getClearColor(new te),h=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(),t.render(e.gleb,i.kam),s.u.uTnM.value>.5&&e.prz.ok&&e.prz.glebia(t,i,a,this.w,this.h),t.setRenderTarget(null),t.setClearColor(l,h),s.u.uSoczE.value.copy(o);let c=new Uint8Array(this.buf.length);try{await t.readRenderTargetPixelsAsync(this.rt,0,0,this.w,this.h,c)}catch{return!1}return r!==this.nr?!1:(this.buf=c,this.z=a,this.W=i.W,this.H=i.H,this.jest=!0,!0)}w_(t,e){if(!this.jest)return 1/0;let i=Math.floor(t/this.W*this.w),s=this.h-1-Math.floor(e/this.H*this.h);if(i<0||s<0||i>=this.w||s>=this.h)return 1/0;let r=(s*this.w+i)*4,a=this.buf;return a[r+3]?this.z[0]+(a[r]/255+a[r+1]/65025+a[r+2]/16581375)*(this.z[1]-this.z[0]):1/0}zwolnij(){this.rt.dispose()}};var gx="vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}",ko=class{constructor(){this.scena=new Ae,this.scena.matrixWorldAutoUpdate=!1;let t=this.u={uA:{value:new j},uB:{value:new j},uS:{value:new de(.5,.5,1,1)},uP:{value:new j},uPm:{value:.2},uC:{value:.5},uZ:{value:1},uPc:{value:0}},e=new ye;e.setAttribute("position",new le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m1=new Me({glslVersion:Te,uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;in vec2 v;out vec4 w;uniform vec3 uA,uB;uniform vec4 uS;uniform float uPc;${gx}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=(v-uS.xy)*uS.zw;float r=length(d*vec2(1.,.82));float k=exp(-r*r*2.1);vec3 c=mix(uB,uA,k);c*=1.-uPc;w=vec4(sr(c)+(h(gl_FragCoord.xy)-.5)/200.,1.);}`});let i=new pe(e,this.m1);i.frustumCulled=!1,i.renderOrder=0;let s=new In(1700,1700);this.m2=new Me({glslVersion:Te,uniforms:t,transparent:!0,depthWrite:!1,depthTest:!1,side:Re,vertexShader:"precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(position.x,position.y-70.,-80.,1.);}",fragmentShader:"precision highp float;in vec2 v;out vec4 w;uniform vec3 uP;uniform float uPm,uC,uZ,uPc;void main(){float r=length(v);vec2 q=vec2((abs(v.x)-92.)/72.,(v.y+36.)/150.);float ci=uC*(.72*exp(-dot(q,q)*1.35)+.42*exp(-r*r/68000.));float a=atan(v.y,v.x)*57.29578;float px=fwidth(r)+.001;float ob=smoothstep(1.6*px+.8,0.,abs(r-372.))+.5*smoothstep(1.3*px+.5,0.,abs(r-404.));float k=abs(fract(a/10.+.5)-.5)*10.*r/57.3,k9=abs(fract(a/90.+.5)-.5)*90.*r/57.3;float kr=smoothstep(px*1.2+.7,0.,k)*step(380.,r)*step(r,397.)*.75+smoothstep(px*1.4+1.5,0.,k9)*step(380.,r)*step(r,424.);float po=.10*exp(-r*r/210000.);float al=uPm*(ob+kr)+po*uPm*2.;al*=uZ;ci*=uZ;float A=al+ci*(1.-al);w=vec4(uP*al/max(A,1e-4),A*(1.-uPc));}"});let r=this.pod=new pe(s,this.m2);r.frustumCulled=!1,r.renderOrder=1;for(let a of[i,r])a.matrixAutoUpdate=!1,this.scena.add(a)}motyw(t,e=t,i=0){let s=(a,o=l=>l)=>{let l=si(t[a]),h=si(e[a]);return l.map((c,u)=>o(c+(h[u]-c)*i))},r=a=>t[a]+(e[a]-t[a])*i;this.u.uA.value.set(...s("tloA")),this.u.uB.value.set(...s("tloB")),this.u.uP.value.set(...s("podloga",a=>Math.pow(a,1/2.2))),this.u.uPm.value=r("podlogaMoc")*3.2,this.u.uC.value=r("cien")}ustaw(t){let e=t.m,i=Math.min(1,Math.max(0,(3-e)/1.4));this.u.uZ.value=i*i*(3-2*i),this.pod.visible=i>.01&&t.elw>-8;let s=Math.max(t.W,t.H)/Math.min(t.W,t.H);this.u.uS.value.set(t.cx/t.W,1-t.cy/t.H+.04,t.W>t.H?1.25*s*.72:1.25,t.W>t.H?1.25*.9:1*s*.72)}zwolnij(){this.m1.dispose(),this.m2.dispose(),this.scena.traverse(t=>t.geometry&&t.geometry.dispose())}};var yx=/^gg?\. (prawa|lewa|głęboka|powierzchowna|przednia|tylna|środkowa|górna|dolna|wstępująca|zstępująca|uszna)$/,xx=/^(część|brzeg|kąt|płytka|łuk|podstawa|powierzchnia|szczyt|róg|odnoga|gałąź|koniec|naczynia)( |$)/,Hi=(n,t,e)=>Math.min(e,Math.max(t,n)),Co=class{constructor(t,e){this.S=e,this.el=document.createElement("div"),this.el.className="a3d-nap",this.pl=document.createElement("canvas"),this.pl.className="a3d-linie",this.c=this.pl.getContext("2d"),t.append(this.pl,this.el),this.m=new Map,this.tryb=!0,this.zak=null,this.t=1e9,this.o=[0,0,0],this.q=[0,0,0,0],this.lista=[],this.pusto=!0}rozmiar(t,e,i){this.mas=null,this.W=t,this.H=e,this.d=Math.min(i,2.5),this.pl.width=Math.round(t*this.d),this.pl.height=Math.round(e*this.d),this.t=1e9}wyczysc(){for(let t of this.m.values())t.e.remove();this.m.clear(),this.lista.length=0,this.zestaw=null,this.gen=null,this.kx={},this.t=1e9}odswiez(){for(let t of this.m.values())t.tekst=null;this.t=1e9}tresc(t,e=t.st){let i=this.S,s=!!(this.zak&&this.zak(t.id,t.str)),r=this.tryb==="numerki",a=s?"?":r?String(i.numer(t.id,t.str)):xc(i.nazwa(t.id,t.str)),o="a3d-n"+(s?" zak":r?" num":"")+(t.akt?" akt":"")+(t.rodz?" rodz":"")+(t.p>2&&!t.akt?" m2":"")+(e<0?" pr":"")+(t.tlo&&!r&&!s?" tlo":"");if(a!==t.tekst&&(t.e.textContent=a,t.tekst=a,t.w=0),o!==t.kl){let l=t.wid_;t.e.className=o+(l?" w":""),(!t.kl||id(o)!==id(t.kl))&&(t.w=0),t.kl=o}}mierz(t){if(!t.length)return;for(let i of t)i.e.style.width="";let e=t.map(i=>{let s=document.createRange();return s.selectNodeContents(i.e),[s.getBoundingClientRect().width,i.e.offsetWidth,i.e.offsetHeight,i.e.classList.contains("num")||i.e.classList.contains("zak")?0:parseFloat(getComputedStyle(i.e).paddingLeft)||0]});t.forEach((i,s)=>{let[r,a,o,l]=e[s];i.h=o,i.w=l?Math.min(a,Math.ceil(r+2*l+1)):a,i.w<a&&(i.e.style.width=i.w+"px")})}zaslonki(){let{S:t,o:e,q:i}=this,{A:s,K:r,wz:a}=t,o=5,l=this.zx=Math.ceil(this.W/o),h=Math.ceil(this.H/o),c=l*h;(!this.zg||this.zg.length!==c)&&(this.zg=new Float32Array(c),this.zi=new Int32Array(c));let u=this.zg.fill(1e9),m=this.zi;for(let g of s.E){let d=g.nr,y=a[d];if(g.br||y<.5||t.przyg[d]>.5||t.ukryte(d)||(r.rzut(g.b[0],g.b[1],g.b[2],e),e[2]<r.near))continue;let f=r.f/e[2],p=g.r[0]*f,_=g.b[3]*f;if(p<2.4||e[0]+_<0||e[0]-_>this.W||e[1]+_<0||e[1]-_>this.H)continue;let S=g.dl*Math.min(1,y),M=Math.min(300,Math.ceil(S*f/Math.max(4,p*1.1)));for(let v=0;v<=M;v++){if(we(g,S*v/M,i),r.rzut(i[0],i[1],i[2],e),e[2]<r.near)continue;let w=Math.min(60,i[3]*r.f/e[2])*.9,x=Math.max(0,Math.floor((e[0]-w)/o)),b=Math.min(l-1,Math.floor((e[0]+w)/o)),k=Math.max(0,Math.floor((e[1]-w)/o)),z=Math.min(h-1,Math.floor((e[1]+w)/o));for(let E=k;E<=z;E++)for(let C=x;C<=b;C++){let P=E*l+C;e[2]<u[P]&&(u[P]=e[2],m[P]=d)}}}}bok(t,e,i,s,r){let a=this.S.K,o=Math.min(3,t.dl*.1),l=this.o2||(this.o2=[0,0,0]),h=this.q2||(this.q2=[0,0,0,0]);we(t,Math.max(0,e-o),h),a.rzut(h[0],h[1],h[2],l);let c=l[0],u=l[1];we(t,Math.min(t.dl,e+o),h),a.rzut(h[0],h[1],h[2],l);let m=l[0]-c,g=l[1]-u,d=Math.hypot(m,g)||1,y=i*s[3]*a.f/Math.max(1,r[2]);return r[0]-=g/d*y,r[1]+=m/d*y,r}podInnym(t,e,i,s,r){let a=Math.floor(e/5)*this.zx+Math.floor(t/5);if(!(this.zg[a]<i-Math.max(.8,s*.6)))return!1;let l=this.S.A.E[this.zi[a]];return l.id!==r.id&&l.rod!==r.nr&&r.rod!==l.nr}kandydaci(){let{S:t,o:e,q:i}=this,{A:s,K:r,wz:a}=t,o=this.W,l=this.H,h=r.marC,c=h.lewy+6,u=o-h.prawy-6,m=h.gora+8,g=l-h.dol-8,[d,y]=r.srodekEkranu(),f=this.R=new Map,p=Math.hypot(u-c,g-m)/2,_=t.okol?0:Hi((1.75-r.m)/.5,0,1),S=13+36*Hi((r.m-1.9)/2.2,0,1);t.A.odd&&t.punktyCiecia(t.tnO&&t.tnO.cel&&t.tnO.t>.98?t.tnO.v:null),this.zaslonki();for(let v of s.E){let w=v.nr,x=!!t.odkG&&t.odkMozna(v);if(a[w]<.72&&!x||t.ukryte(w)||!x&&t.odkW&&t.odkW.has(w))continue;let b=t.priorytet(w);if(b<0||s.odd&&!t.wyb&&t.okO==="srodpiersie"&&!t.rozw&&/^o-plat-/.test(v.id))continue;let k=v.id+"|"+v.str,z=f.get(k);if(z||f.set(k,z={kl:k,id:v.id,str:v.str,p:v.p,dl:0,prio:b,pkt:[],st:0,odk:x?v:null,e0:v}),b>z.prio&&(z.prio=b),v.br&&!x&&!t.rola[w]&&!t.zlC[w]&&t.najN!==w&&v.pk.d.obiekty[v.ob].krO<(s.k==="p"&&!t.wOkol((s.D[v.id]||{}).r,t.okO)?.3:.04)&&!t.scOk)continue;if(v.br||v.pier){z.dl+=2*v.b[3]*r.skala;let P=v.pier?Math.max(1,Math.floor(v.n/6)):1,U=v.dod&&t.odkG?v.dod.n:0;for(let B=0;B<v.n+U;B+=P){let X=B>=v.n,I=X?B-v.n:B,D=X?v.dod:v;{let L=D;if(r.rzut(L.P[3*I],L.P[3*I+1],L.P[3*I+2],e),e[0]<=c||e[0]>=u||e[1]<=m||e[1]>=g||e[2]<r.near||t.poCieciu(L.P[3*I],L.P[3*I+1],L.P[3*I+2]))continue;let W=(L.br?t.zaslonB(L,I,e):t.zaslon(e,1))||this.przykryte(e[0],e[1]);r.rzut(L.b[0],L.b[1],L.b[2],this.o3||(this.o3=[0,0,0]));let Z=Math.min(1,Math.hypot(e[0]-this.o3[0],e[1]-this.o3[1])/Math.max(8,L.b[3]*r.skala)),V=!!L.nPrz&&I>=L.nPrz;V&&!W&&(z.prz=!0),z.pkt.push({n:w,s:X?Ai+I:L.pier?L.s[I]:I,f:V?.5:.5+(L.br?.34*Math.abs(Z-.45)+(s.k==="p"?.8*t.skosO(L,I):0):0)+(L.nPrz?.3:0),x:e[0],y:e[1],h:W,v:!1,b:0})}}continue}let E=Hi(Math.round(v.dl*r.skala/34),2,t.A.odk&&t.odkG?30:9),C=null;for(let P=0;P<=E;P++){let U=.12+.78*P/E,B=U*v.dl;we(v,B,i),r.rzut(i[0],i[1],i[2],e);let X=e[0]>c&&e[0]<u&&e[1]>m&&e[1]<g&&e[2]>r.near;if(C&&(X||C.w)&&(z.dl+=Math.hypot(e[0]-C.x,e[1]-C.y)),C={x:e[0],y:e[1],w:X},X){let I=t.zaslon(e,i[3])||this.przykryte(e[0],e[1])||t.A.odd&&t.poCieciu(i[0],i[1],i[2]),D=this.podInnym(e[0],e[1],e[2],i[3],v),L=0,W=e[0],Z=e[1];if(D&&!I&&i[3]*r.f/e[2]>4)for(let V of[.62,-.62]){let J=this.bok(v,B,V,i,[e[0],e[1],e[2]]);if(!this.podInnym(J[0],J[1],e[2],i[3],v)){D=!1,L=V,W=J[0],Z=J[1];break}}z.pkt.push({n:w,s:B,f:U,x:W,y:Z,h:I,v:D,b:L})}}}let M=[];for(let v of f.values()){if(!v.pkt.length)continue;let w=this.m.get(v.kl),x=null,b=0;for(let k of v.pkt){k.h||b++;let z=(k.h?26:k.v?23:0)+Math.abs(k.f-.52)*26-Hi(Math.abs(k.x-d)*.02,0,12);w&&w.a>.02&&w.n===k.n&&(z+=(t.A.E[k.n].br?w.s===k.s?6:12:Math.min(30,Math.abs(w.s-k.s)*r.skala*.1))-16);let E=Math.min(k.x-c,u-k.x,k.y-m,g-k.y);E<40&&(z+=(40-E)*.5),(!x||z<x.c)&&(x={c:z,p:k})}if(v.k=x.p,v.wid=v.prz?1:b/v.pkt.length,!(t.A.odd&&!b&&v.prio<900)&&!(v.dl<15&&v.prio<400&&!(v.odk&&v.dl>7))){if(v.odk&&v.prio<400?v.wart=t.odkWartosc(v.odk,v.dl)+13*(1-Math.min(1,Math.hypot(v.k.x-d,v.k.y-y)/p))-Math.max(0,.34-v.wid)*(v.odk.lt?70:40)+(w&&w.cel?12:0):v.wart=v.prio-(v.prio<400&&yx.test((t.A.D[v.id]||{}).n||"")?26:t.A.odd&&!t.wyb&&xx.test((t.A.D[v.id]||{}).n||"")?24:0)+(_&&t.wyb==null?_*(t.A.glowne.get(v.id)||((t.A.D[v.id]||{}).w||0)*9-24):0)+(t.okol&&!t.wyb&&!_?t.wOkol((t.A.D[v.id]||{}).r,t.okol)?15:(t.odkG?-48:-14)-34*Hi((Math.hypot(v.k.x-d,v.k.y-y)/p-.25)*2.5,0,1):0)+Math.min(34,v.dl*.085)+S*(1-Math.min(1,Math.hypot(v.k.x-d,v.k.y-y)/p))-(1-v.wid)*24*(1-.8*_)+(w&&w.cel?15:0),v.prio<400&&v.wid<.12&&(v.wart-=30*(1-.8*_)),!v.odk&&t.odkG&&!t.wyb&&v.prio<400){let k=v.e0,z=t.okol&&t.okol!=="calosc"&&!t.wOkol((t.A.D[v.id]||{}).r,t.okol),E=t.odkWartosc(k,v.dl)+13*(1-Math.min(1,Math.hypot(v.k.x-d,v.k.y-y)/p))-6-(z?40:0)+(w&&w.cel?12:0);v.wart+=(Math.min(v.wart,E)-v.wart)*t.odkG}M.push(v)}}return M.filter(v=>v.wart>0).sort((v,w)=>w.wart-v.wart)}maska(){let t=performance.now();if(this.mas&&t-this.tm<500)return;this.tm=t;let e=this.S.el.getBoundingClientRect(),i=this.W<720?17:30,s=Math.ceil(this.W/i),r=Math.ceil(this.H/i),a=new Uint8Array(s*r),o=0;for(let h=0;h<r;h++)for(let c=0;c<s;c++){let u=document.elementFromPoint(e.left+Math.min(this.W-1,(c+.5)*i),e.top+Math.min(this.H-1,(h+.5)*i));u&&!this.S.el.contains(u)&&!u.contains(this.S.el)&&(a[h*s+c]=1,o++)}for(let h of this.S.o.omijaj?this.S.o.omijaj():[]){let c=h&&h.getBoundingClientRect();if(!(!c||!c.width||getComputedStyle(h).opacity<.3))for(let u=Math.max(0,Math.floor((c.top-e.top-4)/i));u<r&&u*i<c.bottom-e.top+4;u++)for(let m=Math.max(0,Math.floor((c.left-e.left-4)/i));m<s&&m*i<c.right-e.left+4;m++)a[u*s+m]||(a[u*s+m]=1,o++)}let l=o;for(let h=0;h<a.length;h++)a[h]&&(l=l*31+h>>>0);this.masSk=l,this.mas={k:i,nx:s,ny:r,M:a,ile:o}}kropka(t,e,i){let s=null;for(let r of this.lista){let a=Math.hypot(r.x-t,r.y-e);a<i&&(!s||a<s.d)&&(s={d:a,id:r.id,str:r.str})}return s}przykryte(t,e){let i=this.mas;return!!(i&&i.ile)&&i.M[Math.floor(e/i.k)*i.nx+Math.floor(t/i.k)]===1}uloz(){for(let t of this.kroki());}kroki(){return this.krokiKolumn()}nowy(t){let e=this.m.get(t.kl);if(!e){let i=document.createElement("div");i.className="a3d-n",i.dataset.id=t.id,i.dataset.str=t.str,this.el.append(i),e={kl:null,klucz:t.kl,id:t.id,str:t.str,e:i,a:0,cel:0,ox:0,oy:0,cx:0,cy:0,st:0,w:0,h:0,tekst:null},this.m.set(t.kl,e)}return t.l=e,e.p=t.p,e.akt=t.prio>=1e3,e.rodz=t.prio>=380&&t.prio<400,e}pas(t,e,i,s){let r=this.mas;if(!r||!r.ile)return[i,s];let a=Math.max(0,Math.floor(t/r.k)),o=Math.min(r.nx-1,Math.floor(e/r.k)),l=null,h=i,c=u=>{(!l||u-h>l[1]-l[0])&&(l=[h,u])};for(let u=Math.floor(i/r.k);u<r.ny&&u*r.k<s;u++){let m=!1;for(let g=a;g<=o&&!m;g++)m=r.M[u*r.nx+g]===1;m&&(u*r.k>h&&c(u*r.k),h=(u+1)*r.k)}return s>h&&c(s),l||[i,s]}prawyBrzeg(t,e,i){let s=this.mas;if(!s||!s.ile||this.W<640||this.W>1e3)return t;let r=t;for(let a=Math.floor(e/s.k);a<s.ny&&a*s.k<i;a++)for(let o=Math.max(0,Math.floor((t-96)/s.k));o<s.nx&&o*s.k<t;o++)s.M[a*s.nx+o]&&o*s.k<r&&(r=o*s.k);return r<t?r-6:t}*krokiKolumn(){let{S:t}=this,e=t.K,i=e.marC,s=this.W,r=s<720,a=i.lewy+(r?5:12),o=i.gora+(r?6:12),l=this.H-i.dol-(r?6:12),h=this.prawyBrzeg(s-i.prawy-(r?5:12),o,l),[c]=e.srodekEkranu(),u=this.tryb==="numerki",m=u?r?25:27:r?27:31,g=!(t.rozkl&&t.rozkl.cel)&&!t.wejscie&&(this.tryb||t.wyb);g&&t.A.odk&&t.dosiej();let d=g?this.kandydaci():[],y=new Set;yield;let f=u?Hi(Math.floor((l-o)/(m*1.12)),4,r?9:s<1e3?14:18):Hi(Math.floor((l-o)/(m*(r?1.55:1.4))),3,this.zak?r?8:12:r?t.wyb||e.m<1.5?3:4:s<1e3?6:(t.wyb,8)),p={1:[],[-1]:[]},_=this.R,S=new Set,M=[],v={},w=e.m>1.9&&!t.wyb,x=t.odkG&&t.okol?.98-.4*Hi((e.skala/t.skalaOkol(t.okol)-1.15)/1,0,1):.5,[,b]=e.srodekEkranu(),k=t.A.k==="p",z=t.odkIle(r?0:s<1e3?1:2),E=[],C=0,P=0;for(let V of[1,-1]){let J=this.kx&&this.kx[V];v[V]=J==null?[o,l]:this.pas(V>0?J:J-96,V>0?J+96:J,o,l)}let U=V=>Math.max(3,Math.min(f,Math.floor((v[V][1]-v[V][0])/(m*(u?1.12:r?1.45:1.55)))));for(let V of d){if(!this.tryb&&V.prio<1e3)break;let J=t.A.odd,N=V.prio>=(J?900:400);if((k||t.org||t.A.odk)&&!u&&V.prio<1e3&&M.length>=z||S.has(V.id)||t.okol&&!N&&!t.wOkol((t.A.D[V.id]||{}).r,t.okol)&&++C>(t.odkG?1:2)||!N&&p[1].length>=U(1)&&p[-1].length>=U(-1))continue;let K=null,tt=V.prio<1e3&&V.str!=="S"?_.get(V.id+"|"+(V.str==="L"?"P":"L")):null,ut=H=>{let et=this.m.get(H.kl);return et&&et.cel?et:null},Q=ut(V)||tt&&ut(tt),st=()=>{K=null;for(let H of tt&&tt.pkt.length&&tt.wart>0?[V,tt]:[V])for(let et of[1,-1]){let rt=p[et];if(rt.length>=U(et)+(N?r?1:2:k&&r&&p[-et].length<3?1:0))continue;let yt=ut(H),Pt=(Q&&!yt?16:0)+(yt&&yt.st===et?-17:yt?8:0)+Math.max(0,rt.length-p[-et].length)*5.5+(V.wart-H.wart)*.3;for(let ft of H.pkt){if(ft.nie&&!N)continue;let Yt=(c-ft.x)*et;if(k&&V.prio<1e3&&Yt>(h-a)*.09)continue;let Lt=Pt+(ft.szk||0)+(ft.h||ft.nie?J?90:34:ft.v?30:0)+Math.abs(ft.f-.5)*20+(e.m>1.45&&!t.wyb?Math.abs(ft.x-c)/(h-a)*40:0)+(Yt>0?6+Yt*.2:0);yt&&yt.st===et&&yt.n===ft.n&&(Lt+=(t.A.E[ft.n].br?yt.s===ft.s?3:9:Math.min(26,Math.abs(yt.s-ft.s)*e.skala*.09))-9);for(let Qt of rt){let me=Math.abs(Qt.p.y-ft.y);me<m&&(Lt+=11*(1-me/m)+(Math.hypot(Qt.p.x-ft.x,me)<13?9:0))}if(t.A.odk)for(let Qt of M){let me=Math.hypot(Qt.p.x-ft.x,Qt.p.y-ft.y);me<24&&(Lt+=34*(1-me/24))}let ne=Math.min(ft.y-o,l-ft.y,ft.x-a,h-ft.x);ne<34&&(Lt+=(34-ne)*.6),w&&(Lt+=Math.max(0,Math.hypot((ft.x-c)/(h-a)*2,(ft.y-b)/(l-o)*2)-x)*420);{let[Qt,me]=v[et];Lt+=Math.max(0,Qt+10-ft.y,ft.y-me+10)*.22}(!K||Lt<K.c)&&(K={c:Lt,q:H,p:ft,st:et})}}};if(st(),J&&!e.wRuchu()){for(let H=0;H<40&&K&&!K.p.ok&&!K.p.nie;H++){let et=t.A.E[K.p.n],rt=K.p.h||t.naWybranym(K.p)||k&&V.prio<900&&!t.nosnyO(et)?0:t.odkryty(et,K.p.s,t.wyb&&V.prio>=380);if(rt===2&&k&&!K.p.szk&&t.przyBrzegu(et,K.p.s)){K.p.szk=20,st();continue}if(rt===2||rt&&K.p.szk){K.p.ok=1;break}rt?K.p.szk=26:K.p.nie=1,st(),K&&K.p.szk&&(K.p.ok=1)}K&&!K.p.ok&&(!N||k&&!this.zak&&t.czekaO==null)&&(K=null)}if(!K||!N&&K.c>54+V.wart*.5)continue;if(t.odkG&&!t.wyb&&!e.wRuchu()){let H=t.A.E[K.p.n],et=t.plachta(H);if(E.some(rt=>t.zaslania(rt,K.p))||et&&M.some(rt=>t.zaslania(H,rt.p)))continue;et&&E.push(H)}if(J&&t.wyb&&V.prio<300&&++P>(r?2:s<1e3?3:5))continue;S.add(V.id);let kt={w:K.q,p:K.p,st:K.st,prio:V.prio,wart:V.wart};K.q.prio=Math.max(K.q.prio,V.prio),p[K.st].push(kt),M.push(kt)}yield;for(let V of M)V.l=this.nowy(V.w),V.l.stN=V.st,this.tresc(V.l,V.st);this.mierz(M.map(V=>V.l).filter(V=>!V.w)),yield;let B=1e9,X=-1e9;for(let V of M)for(let J of V.w.pkt)J.x<B&&(B=J.x),J.x>X&&(X=J.x);if(e.m<1.9){let V=e.az*Math.PI/180,J=e.rzut(0,-92,e.cel[2],this.o),N=(Math.abs(Math.cos(V))*318+Math.abs(Math.sin(V))*130)*e.skala;B=Math.min(B,J[0]-N),X=Math.max(X,J[0]+N)}let I=r?8:e.m<1.9?20:38,D=this.kx||(this.kx={}),L=M.length>0;for(let V of[1,-1]){let J=p[V];if(!J.length)continue;let N=Math.max(...J.map(ut=>ut.l.w)),K=V>0?Math.min(h-N,Math.max(X+I,c+30)):Math.max(a+N,Math.min(B-I,c-30)),tt=D[V];tt!=null&&Math.abs(tt-K)<20&&(V>0?tt+N<=h:tt-N>=a)&&(K=tt),D[V]=K}let W=V=>{let J=p[V];if(!J.length)return;let N=D[V],K=Math.max(...J.map(st=>st.l.w)),[tt,ut]=this.pas(V>0?N:N-K+22,V>0?N+K-(r?3:22):N,o,l),Q=J.reduce((st,kt)=>st+kt.l.h+5,-5);for(;Q>ut-tt&&J.length>1;){let st=-1;if(J.forEach((kt,H)=>{kt.prio<1e3&&(st<0||kt.wart<J[st].wart)&&(st=H)}),st<0)break;Q-=J[st].l.h+5,J[st].won=!0,J.splice(st,1)}if(J.length){nd(J,tt,ut);for(let st=0;st<40;st++){let kt=!1;for(let H=0;H<J.length-1&&!kt;H++)for(let et=H+1;et<J.length&&!kt;et++){let rt=J[H],yt=J[et];sd(rt.p.x,rt.p.y,N-V*12,rt.y,yt.p.x,yt.p.y,N-V*12,yt.y)&&(J[H]=yt,J[et]=rt,kt=!0)}if(!kt)break;nd(J,tt,ut)}}};for(let V of[1,-1])p[V].sort((J,N)=>J.p.y-N.p.y);L&&(W(1),W(-1));for(let V=0;V<6;V++){let J=null;for(let tt of p[1])for(let ut of p[-1])!J&&sd(tt.p.x,tt.p.y,D[1]-12,tt.y,ut.p.x,ut.p.y,D[-1]+12,ut.y)&&(J=[tt,ut]);if(!J)break;let[N,K]=J;p[1][p[1].indexOf(N)]=K,p[-1][p[-1].indexOf(K)]=N,N.st=-1,K.st=1;for(let tt of J)tt.l.stN=tt.st,this.tresc(tt.l,tt.st);for(let tt of[1,-1]){p[tt].sort((Q,st)=>Q.p.y-st.p.y);let ut=Math.max(...p[tt].map(Q=>Q.l.w));D[tt]=tt>0?Math.min(h-ut,D[tt]):Math.max(a+ut,D[tt]),W(tt)}}yield;for(let V of[1,-1])for(let J of p[V]){let N=J.l,K=J.p,tt=D[V],ut=J.y;y.add(N);let Q=t.G;if(Q.jest&&!e.wRuchu()&&(N.tlo=t.C.szkloPod&&t.mNazwa==="dzien"||[.12,.5,.88].some(st=>Q.w_(V>0?tt+N.w*st:tt-N.w*st,ut)<1e8)),(N.st!==V||N.n!==K.n)&&N.a>.05&&!e.bezRuchu){N.cel=0,N.zmien={st:V,nx:tt,ny:ut,n:K.n,s:K.s,b:K.b||0};continue}if(N.a<.05)N.ox=tt,N.oy=ut,N.s=K.s,N.px=N.py=0;else if(N.s!==K.s&&t.A.E[K.n].br){let st=t.A.E[K.n],kt=this.q;we(st,N.s,kt),e.rzut(kt[0],kt[1],kt[2],this.o);let H=this.o[0],et=this.o[1];we(st,K.s,kt),e.rzut(kt[0],kt[1],kt[2],this.o),N.px=(N.px||0)+H-this.o[0],N.py=(N.py||0)+et-this.o[1],N.s=K.s}N.zmien=null,N.st=V,N.cx=tt,N.cy=ut,N.n=K.n,N.sc=K.s,N.b=K.b||0,N.cel=1,this.tresc(N)}for(let V of this.m.values())y.has(V)||(V.cel=0,V.zmien=null);t.A.odk&&t.odkUstaw(y);let Z=[...y].map(V=>V.klucz).sort().join();Z!==this.zestaw&&(this.zestaw=Z,t.zmianaListy())}klatka(t,e){let{S:i,o:s,q:r,c:a,d:o}=this,l=i.K,h=i.A.E,c=i.mot,u=!1;if(this.t+=t,e&&(this.trzeba=!0),this.t>(e?this.co||130:20)&&(e||this.trzeba)&&(!this.gen||!e)&&(this.t=0,this.trzeba=e,e||this.maska(),this.gen=this.kroki(),this.cz=0),this.gen){let d=performance.now(),y;do y=this.gen.next();while(!y.done&&(!e||performance.now()-d<2.5));this.cz+=performance.now()-d,y.done?(this.gen=null,this.co=Hi(14*this.cz,130,480)):u=!0}a.setTransform(o,0,0,o,0,0),this.pusto||a.clearRect(0,0,this.W,this.H),this.pusto=!0;let m=l.bezRuchu?1:1-Math.exp(-t/85),g=l.bezRuchu?1:1-Math.exp(-t/80);this.lista.length=0,a.lineCap="round";for(let d of this.m.values()){let y=d.cel-d.a;if(Math.abs(y)>.01?(d.a+=y*g,u=!0):d.a=d.cel,d.a<.012&&!d.cel)if(d.a=0,d.zmien){let w=d.zmien;d.zmien=null,Object.assign(d,{st:w.st,ox:w.nx,oy:w.ny,cx:w.nx,cy:w.ny,n:w.n,s:w.s,sc:w.s,b:w.b,cel:1}),this.tresc(d),d.w||this.mierz([d]),u=!0}else{d.wid_&&(d.e.classList.remove("w"),d.e.style.opacity=0,d.wid_=!1);continue}if(d.n==null)continue;let f=h[d.n];d.sc!=null&&Math.abs(d.sc-d.s)>.05&&(d.s+=(d.sc-d.s)*m,u=!0),Math.abs(d.cx-d.ox)+Math.abs(d.cy-d.oy)>.3?(d.ox+=(d.cx-d.ox)*m,d.oy+=(d.cy-d.oy)*m,u=!0):(d.ox=d.cx,d.oy=d.cy),we(f,d.s,r),l.rzut(r[0],r[1],r[2],s),d.b&&this.bok(f,d.s,d.b,r,s),(d.px||d.py)&&(d.px*=1-m,d.py*=1-m,Math.abs(d.px)+Math.abs(d.py)<.6?d.px=d.py=0:u=!0,s[0]+=d.px,s[1]+=d.py);let p=d.st>0?d.ox:d.ox-d.w,_=d.oy-d.h/2;!e&&!u&&(p=Math.round(p),_=Math.round(_)),d.wid_||(d.e.classList.add("w"),d.wid_=!0),d.e.style.opacity=d.a.toFixed(3),d.e.style.transform=`translate3d(${p.toFixed(1)}px,${_.toFixed(1)}px,0)`;let S=d.st>0?p+(d.akt||d.tlo?0:3):p+d.w-(d.akt||d.tlo?0:3),M=_+d.h/2,v=S-d.st*Math.min(14,Math.abs(S-s[0])*.3);this.pusto=!1,a.globalAlpha=d.a,a.beginPath(),a.moveTo(s[0],s[1]),a.lineTo(v,M),a.lineTo(S,M),a.strokeStyle=c.wlosT,a.lineWidth=3,a.stroke(),a.strokeStyle=d.akt?c.zloto:c.wlos,a.lineWidth=d.akt?1.5:1,a.stroke(),a.beginPath(),a.arc(s[0],s[1],d.akt?3.4:2.3,0,7),a.fillStyle=d.akt?c.zloto:c.kropka,a.strokeStyle=c.wlosT,a.lineWidth=1.5,a.stroke(),a.fill(),d.cel&&this.lista.push({id:d.id,str:d.str,x:Math.round(s[0]),y:Math.round(s[1]),nr:this.tryb==="numerki"?i.numer(d.id,d.str):void 0})}return a.globalAlpha=1,u||this.trzeba}zwolnij(){this.el.remove(),this.pl.remove()}},id=n=>n.replace(/ (pr|rodz|tlo)(?= |$)/g,"");function nd(n,t,e){let i=n.length,s=[0],r=5;for(let c=1;c<i;c++)s[c]=s[c-1]+(n[c-1].l.h+n[c].l.h)/2+r;let a=[];for(let c=0;c<i;c++){let u={s:n[c].p.y-s[c],n:1};for(;a.length&&a[a.length-1].s/a[a.length-1].n>u.s/u.n;){let m=a.pop();u={s:m.s+u.s,n:m.n+u.n}}a.push(u)}let o=t+n[0].l.h/2,l=e-n[i-1].l.h/2-s[i-1],h=0;for(let c of a)for(let u=0;u<c.n;u++,h++)n[h].y=Hi(c.s/c.n,o,Math.max(o,l))+s[h]}var xc=n=>String(n).replace(/(^|\s)(tt?|żż?|gg?|mm?|nn?|r|a|aa|rr|vv?)\. /g,"$1$2.\xA0");function sd(n,t,e,i,s,r,a,o){let l=(h,c,u,m,g,d)=>(u-h)*(d-c)-(m-c)*(g-h);return l(n,t,e,i,s,r)*l(n,t,e,i,a,o)<0&&l(s,r,a,o,n,t)*l(s,r,a,o,e,i)<0}function _c(n,t,e,i,s){let r=i.str==="P"&&(n.poId.get(i.id)||[]).map(y=>n.E[y]).find(y=>y.str==="L"&&y.widok),a=i.widok;if(r&&(!a||a[0]===r.widok[0]&&a[1]===r.widok[1]))return[-r.widok[0],r.widok[1]];if(a)return[a[0],a[1]];let o=e.length,l=[0,0,0];for(let y of e)for(let f=0;f<3;f++)l[f]+=y[f]/o;let h=null,c=l[2]>1400,u=c?-80:l[2]<800?-55:-90,m=l[0],g=l[1]-u,d=Math.hypot(m,g)||1;for(let y=-180;y<180;y+=15)for(let f of[0,12,-10,28]){let p=y*Math.PI/180,_=f*Math.PI/180,S=[Math.sin(p)*Math.cos(_),-Math.cos(p)*Math.cos(_),Math.sin(_)],M=[Math.cos(p),Math.sin(p),0],v=[-Math.sin(p)*Math.sin(_),Math.cos(p)*Math.sin(_),Math.cos(_)],w=0,x=0,b=0;for(let P of e){let U=P[0]-l[0],B=P[1]-l[1],X=P[2]-l[2];w+=(U*M[0]+B*M[1])**2,x+=(U*v[0]+B*v[1]+X*v[2])**2,b+=(U*S[0]+B*S[1]+X*S[2])**2}let k=Math.sqrt((w+x)/Math.max(1e-6,w+x+b)),z=(S[0]*m+S[1]*g)/d*Math.min(1,d/(c?45:55)),E=y;for(;E-s>180;)E-=360;for(;E-s<-180;)E+=360;let C=k*1.5+z*.85+Math.cos(p)*.42-Math.abs(f)*.006+(y%90===0?.05:0)-Math.abs(E-s)*6e-4;(!h||C>h[0])&&(h=[C,y,f])}return[h[1],h[2]]}var Ti=(n,t,e)=>Math.min(e,Math.max(t,n)),rd=(n,t,e)=>(e=Ti((e-n)/(t-n),0,1),e*e*(3-2*e)),Bn=16,_x=1250,lr=class{constructor(t,e,i){this.S=t,this.opc=i||{},this.t=0,this.cel=1,this.wyb=e,this.naj=-1;let s=t.A.E,r=this.X=s[e.gl],a=t.K;this.uklad(r,s,a);let o=this.czesci,l=o.map(z=>Ti(Math.ceil((z.b-z.a)/3),14,90)),h=0,c=0;l.forEach(z=>{h+=(Bn+1)*z,c+=6*Bn*(z-1)});let u=z=>new Float32Array(z*h),m={aS:u(3),aS2:u(3),aR:u(4),aR2:u(3),aK:u(3),aK2:u(3),aT:u(3),aT2:u(3),aO1:u(3),aO2:u(3)},g=new Uint32Array(c),d=0,y=0,f=[0,0,0,0],{R:p,U:_,F:S}=a,M=(z,E,C)=>[z*p[0]+E*p[1]+C*p[2],z*_[0]+E*_[1]+C*_[2],z*S[0]+E*S[1]+C*S[2]];o.forEach((z,E)=>{let C=l[E],P=s[z.n],U=new Float32Array(3*C),B=new Float32Array(3*C),X=d,I=ad(z.K,C);for(let tt=0;tt<C;tt++)we(P,z.a+(z.b-z.a)*tt/(C-1),f),U.set([f[0],f[1],f[2]],3*tt),B.set([I[tt][0],I[tt][1],z.z||0],3*tt);let D=yo(U,C),L=yo(B,C),W=z.b-z.a,Z=0,V=0;for(let tt=0;tt<C;tt++){let ut=3*tt,Q=M(D.Nn[ut],D.Nn[ut+1],D.Nn[ut+2]);for(let st=0;st<3;st++)Z+=Q[st]*L.Nn[ut+st],V-=Q[st]*L.Bn[ut+st]}let J=Math.atan2(V,Z),N=Math.cos(J),K=Math.sin(J);for(let tt=0;tt<C;tt++){let ut=3*tt,Q=tt/(C-1);we(P,z.a+W*Q,f);let st=z.r*(1-(1-z.kon)*Q)*(1+(z.lej||0)*Math.exp(-Math.max(0,Q*z.dlPx-(z.rod||0))/(z.r*1.1+1)));for(let kt=0;kt<=Bn;kt++){let H=kt/Bn*2*Math.PI,et=Math.cos(H),rt=Math.sin(H),yt=3*d,Pt=4*d;for(let ft=0;ft<3;ft++){let Yt=L.Nn[ut+ft],Lt=-L.Bn[ut+ft],ne=Yt*N+Lt*K,Qt=Lt*N-Yt*K;m.aS[yt+ft]=U[ut+ft],m.aS2[yt+ft]=B[ut+ft],m.aK[yt+ft]=et*D.Nn[ut+ft]+rt*D.Bn[ut+ft],m.aK2[yt+ft]=et*ne+rt*Qt,m.aT[yt+ft]=D.Tn[ut+ft],m.aT2[yt+ft]=L.Tn[ut+ft],m.aO1[yt+ft]=U[ft],m.aO2[yt+ft]=B[ft]}m.aR[Pt]=f[3],m.aR[Pt+1]=Q*z.dlPx,m.aR[Pt+2]=z.dlPx,m.aR[Pt+3]=E,m.aR2[yt]=st,m.aR2[yt+1]=z.zw,m.aR2[yt+2]=z.kap||0,d++}}for(let tt=0;tt<C-1;tt++)for(let ut=0;ut<Bn;ut++){let Q=X+tt*(Bn+1)+ut,st=Q+Bn+1;g[y++]=Q,g[y++]=Q+1,g[y++]=st,g[y++]=Q+1,g[y++]=st+1,g[y++]=st}});let v=this.geo=new ye;for(let z in m)v.setAttribute(z,new le(m[z],z==="aR"?4:3));v.setIndex(new le(g,1));let w=1024;this.st=new Float32Array(2*w*4),this.tex=new ni(this.st,2,w,Pe,Xe),this.tex.magFilter=this.tex.minFilter=oe,o.forEach((z,E)=>{this.st[8*E]=1,this.st[8*E+1]=z.tlo?.75:0,this.st[8*E+2]=z.pien?.5:0,this.st[8*E+4]=z.imp0,this.st[8*E+5]=z.tlo?-1:z.dlPx,this.st[8*E+6]=s[z.n].kol+(s[z.n].wst?4:0)}),this.tex.needsUpdate=!0,this.u={uMorf:{value:0},uMr:{value:new j},uMu:{value:new j},uMf:{value:new j},uMc:{value:new j},uMs:{value:1},uDpr:{value:1},uStan:{value:this.tex},uImp:{value:0},uImpM:{value:0}},this.mat=t.rury.material("rury",{MORF:1},this.u);let x=new pe(v,this.mat);x.frustumCulled=!1,x.matrixAutoUpdate=!1,this.sc=new Ae,this.sc.matrixWorldAutoUpdate=!1,this.sc.add(x);let b=new ye;b.setAttribute("position",new le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.uZ={uC:{value:new j},uA:{value:0},uS:{value:new de}},this.mz=new Me({glslVersion:Te,uniforms:this.uZ,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;in vec2 v;out vec4 w;uniform vec3 uC;uniform float uA;uniform vec4 uS;void main(){vec2 d=(v-uS.xy)*uS.zw;w=vec4(uC,uA*(.80+.17*exp(-dot(d,d)*2.2)));}"});let k=new pe(b,this.mz);k.frustumCulled=!1,k.matrixAutoUpdate=!1,this.sz=new Ae,this.sz.matrixWorldAutoUpdate=!1,this.sz.add(k),this.g3=b,this.el=document.createElement("div"),this.el.className="a3d-nap a3d-roz",t.el.append(this.el),this.podpisz()}uklad(t,e,i){let s=this.S,[r,a]=i.wolne(),o=r<620,l=[0,0,0],h=[0,0,0,0],c=(H,et)=>(we(H,et,h),i.rzut(h[0],h[1],h[2],l),[l[0],-l[1]]),u=c(t,0),m=c(t,t.dl),g=this.opc.strony||{},d=this.kier=this.opc.kier?-Math.sign(this.opc.kier):m[1]>u[1]+Math.abs(m[0]-u[0])*.2?1:-1,y=s.wyb.gal.map(H=>e[H]).filter(H=>H.rod===t.nr||s.wyb.nry.includes(H.rod)).sort((H,et)=>H.ul-et.ul),f=H=>H.ul>.955||s.A.D[H.id]&&s.A.D[H.id].u==="dalej"&&H.ul>.8,p=y.filter(f),_=y.filter(H=>!f(H)),S=new Set,M=o?32:40,v=0,w=H=>{if(g[H.id])return g[H.id];let et=e[H.rod],rt=c(et,Math.max(0,H.ul-.06)*et.dl),yt=c(et,Math.min(1,H.ul+.06)*et.dl),Pt=c(H,0),ft=c(H,Math.min(H.dl,Math.max(12,H.dl*.35))),Yt=yt[0]-rt[0],Lt=yt[1]-rt[1],ne=(ft[0]-Pt[0])*Lt-(ft[1]-Pt[1])*Yt,Qt=Math.hypot(Yt,Lt)*Math.hypot(ft[0]-Pt[0],ft[1]-Pt[1])||1;return ne/Qt*d},x=0,b=_.map(H=>{let et=w(H),rt=!S.has(H.id+H.str);S.add(H.id+H.str);let yt=Math.abs(et)<.16?x>0?-1:1:Math.sign(et);return x+=yt,rt&&v++,{e:H,s:yt,pod:rt}}),k=Ti(210+M*Math.max(3,v)*.9,280,a*(p.length?.68:.78)),z=b.map(H=>H.e.ul*k),E=(H,et)=>H.s===et.s?et.pod&&H.pod?M:et.pod?M*.72:13:9;if((()=>{for(let H=0;H<b.length;H++)for(let et=0;et<H;et++)z[H]=Math.max(z[H],z[et]+E(b[et],b[H])*(H-et===1||b[et].s===b[H].s?1:0))})(),b.length&&z[b.length-1]>k*.95){let H=z[b.length-1];if(H<=a*.7)k=H/.93;else{k=Math.max(k,a*.7),z[b.length-1]=k*.95;for(let rt=b.length-2;rt>=0;rt--){let yt=z[rt];for(let Pt=rt+1;Pt<b.length;Pt++)(b[Pt].s===b[rt].s||Pt===rt+1)&&(yt=Math.min(yt,z[Pt]-E(b[rt],b[Pt])));z[rt]=yt}let et=Math.min(...z);if(et<14)for(let rt=0;rt<z.length;rt++)z[rt]=14+(z[rt]-et)*(k*.95-14)/Math.max(1,k*.95-et)}}let P=Ti(5.5+t.r[0]*1.6,7.5,o?12:16),U=P/Math.max(.4,t.r[0]),B=-d*k/2-d*(p.length?22:0),X=H=>Ti(H.r[0]*U,2.1,P*.86),I=Math.max(1,...b.map(H=>H.e.dl)),D=Math.min(o?74:230,r*.19),L=o?34:78,W=this.czesci=[],Z=this.nap=[],V=0,J=b.length+p.length+1;W.push({n:t.nr,a:0,b:t.dl,K:[[0,B],[0,B+d*k*.33],[0,B+d*k*.66],[0,B+d*k]],r:P,kon:Ti(t.r[t.n-1]/t.r[0],.55,1),zw:0,pien:!0,kap:p.length?1:0,imp0:0,dlPx:k,z:0}),b.forEach((H,et)=>{let rt=H.e,yt=X(rt),Pt=L+(D-L)*Math.sqrt(rt.dl/I),ft=B+d*z[et],Yt=d*(o?11:20),Lt=H.s,ne=[[0,ft-Yt*.4],[Lt*Pt*.34,ft-Yt*.1],[Lt*Pt*.55,ft+Yt],[Lt*Pt,ft+Yt]];W.push({n:rt.nr,a:0,b:rt.dl,K:ne,r:yt,kon:.5,zw:++V/J,imp0:z[et],dlPx:Pt*1.12,z:0,lej:.5,rod:P}),H.pod&&Z.push({id:rt.id,str:rt.str,x:Lt*(Pt+7),y:ft+Yt,s:Lt,zw:V/J})});let N=p.length===1?p[0]:p.length===2&&!p.some(H=>(s.A.D[H.id]||{}).u==="dalej")?null:p.slice().sort((H,et)=>((s.A.D[et.id]||{}).u==="dalej")-((s.A.D[H.id]||{}).u==="dalej")||et.r[0]-H.r[0])[0],K={},tt=[1,-1].map(H=>N?p.filter(et=>et!==N&&(Math.sign(w(et))||1)===H).length:0),ut=tt[0]>tt[1]?-1:1,Q=Math.min(...tt),st=0;if(p.forEach(H=>{let et=Math.min(P,X(H)),rt=B+d*k,yt=H===N,Pt=yt?0:Math.sign(w(H))||1;N||(Pt=st&&!(g[H.id]&&p.length===2&&g[p[0].id]!==g[p[1].id])?-st:Pt,st=Pt);let ft=yt?0:K[Pt]=(K[Pt]||0)+1,Yt=yt?Math.max(o?54:84,Q>1?(o?20:26)+Q*M:0):o?50:92,Lt=Pt*Yt,ne=d*(yt?Yt:N?(o?14:20)+(ft-1)*M:Yt*.74),Qt=yt?[[0,rt],[0,rt+ne*.33],[0,rt+ne*.66],[0,rt+ne]]:[[0,rt-d*(N?8:2)],[Lt*.1,rt+ne*.42],[Lt*.66,rt+ne*(N?1:.6)],[Lt,rt+ne]],me=!S.has(H.id+H.str);S.add(H.id+H.str),W.push({n:H.nr,a:0,b:Math.min(H.dl,Math.max(20,t.dl*.5)),K:Qt,r:et,kon:.82,zw:++V/J,imp0:k,dlPx:Yt*1.15,z:0}),me&&Z.push({id:H.id,str:H.str,x:yt?ut*(14+et):Lt+Pt*9,y:rt+ne*(yt?Q?1:.62:1),s:yt?ut:Pt,zw:V/J})}),t.rod>=0){let H=e[t.rod],et=Math.min(H.dl*.5,26+t.dl*.1),rt=Ti(t.ul*H.dl-et,0,H.dl),yt=Ti(t.ul*H.dl+et,0,H.dl),Pt=Ti(H.r[0]*U,P*1.08,P*1.7),ft=o?62:92;if(yt-rt>2&&!(t.ul>.95&&!s.A.E[t.rod].dz.some(Lt=>Lt!==t.nr&&e[Lt].ul>.95))){let Lt=c(H,yt)[0]-c(H,rt)[0]>=0?1:-1;W.push({n:t.rod,a:rt,b:yt,K:[[-Lt*ft,B-d*3],[-Lt*ft*.33,B],[Lt*ft*.33,B],[Lt*ft,B-d*3]],r:Pt,kon:.96,zw:0,tlo:!0,kap:2,imp0:0,dlPx:2*ft,z:6}),Z.push({id:H.id,str:H.str,x:(v&&b[0].s>0?-1:1)*(ft+8),y:B-d*3,s:v&&b[0].s>0?-1:1,zw:0,rodz:!0})}}Z.unshift({id:t.id,str:t.str,x:P+12,y:0,s:1,zw:0,akt:!0,wolne:!0}),this.h=k,this.rX=P,this.zbior=new Set(W.filter(H=>!H.tlo).map(H=>H.n)),this.dalej=Math.max(1,...W.map(H=>H.imp0+H.dlPx));let kt=[];for(let H of[1,-1]){let et=[0,...b.map((rt,yt)=>rt.s===H?z[yt]:null).filter(rt=>rt!=null),k];for(let rt=1;rt<et.length;rt++)kt.push({s:H,d:et[rt]-et[rt-1]+(H>0?3:0),y:(et[rt]+et[rt-1])/2})}kt.sort((H,et)=>et.d-H.d),kt[0]&&(Z[0].s=kt[0].s,Z[0].x=kt[0].s*(P+12),Z[0].y=B+d*kt[0].y,Z[0].ciasno=kt[0].d<30)}podpisz(){let t=this.S;this.el.textContent="";for(let e of this.nap){let i=document.createElement("div"),s=t.napisy.zak&&t.napisy.zak(e.id,e.str),r=t.napisy.tryb==="numerki";i.className="a3d-n w"+(e.akt?" akt":"")+(e.rodz?" rodz":"")+(e.s<0?" pr":"")+(s?" zak":r?" num":""),i.dataset.id=e.id,i.dataset.str=e.str,i.textContent=s?"?":r?t.numer(e.id,e.str):xc(t.nazwa(e.id,e.str)),i.style.opacity=0,this.el.append(i),e.e=i,e.w=0}t.napisy.mierz(this.nap)}ukryte(t){return this.zbior.has(t)}srodek(){let t=this.S.K;return[t.cx,t.cy]}traf(t,e,i){if(this.t<.9)return null;let[s,r]=this.srodek(),a=null;return this.czesci.forEach((o,l)=>{let h=o.L||(o.L=ad(o.K,24));for(let c of h){let u=Math.hypot(s+c[0]-t,r-c[1]-e)-o.r;u<i&&(!a||u<a.d)&&(a={d:u,k:l,n:o.n})}}),a}najedz(t){t!==this.naj&&(this.naj>=0&&(this.st[8*this.naj+3]=0),this.naj=t,t>=0&&(this.st[8*t+3]=1),this.tex.needsUpdate=!0,this.S.brud=!0,this.S.zadanie())}krok(t){let e=this.S,i=e.bez,s=!1,r=this.cel;if(this.t!==r&&(this.t=i?r:Ti(this.t+(r?1:-1)*t/_x,0,1),s=!0,this.t===1&&(this.ti=0)),this.ti!=null&&this.t===1&&!i){this.ti+=t;let a=this.ti/1500,o=Math.floor(a);o<2?(this.u.uImp.value=e.ukl==="z"?this.dalej+30-(a-o)*(this.dalej+400):-30+(a-o)*(this.dalej+260),this.u.uImpM.value=rd(0,.05,a-o),s=!0):(this.ti=null,this.u.uImpM.value=0,s=!0)}return r===0&&(this.u.uImpM.value=0),this.t===0&&r===0?(e.rozkladKoniec(),!0):s}rysuj(t){let{S:e,u:i}=this,s=e.K,[r,a]=this.srodek(),o=s.skala,l=e.mot,h=this.t,c=h*h*(3-2*h);i.uMorf.value=c,i.uMr.value.set(...s.R),i.uMu.value.set(...s.U),i.uMf.value.set(...s.F),i.uMc.value.set(...s.zEkranu(r,a,s.D)),i.uMs.value=1/o,i.uDpr.value=e.dpr;let u=e.mNazwa==="noc"?l.tloB:l.tloA,m=[1,3,5].map(g=>parseInt(u.slice(g,g+2),16)/255);this.uZ.uC.value.set(...m),this.uZ.uA.value=c,this.uZ.uS.value.set(r/s.W,1-a/s.H,1.6*s.W/Math.max(s.W,s.H),1.6*s.H/Math.max(s.W,s.H)),t.render(this.sz,s.kam),t.clearDepth(),t.render(this.sc,s.kam);for(let g of this.nap){let d=rd(.8,1,Ti(h*1.35-g.zw*.35,0,1)),y=r+g.x-(g.s<0?g.w:0),f=a-g.y-g.h/2;g.e.style.opacity=d.toFixed(3),g.e.style.pointerEvents=d>.5?"auto":"none",g.e.style.transform=`translate3d(${Math.round(y)}px,${Math.round(f+(1-d)*8)}px,0)`}}zwolnij(){this.geo.dispose(),this.g3.dispose(),this.mat.dispose(),this.mz.dispose(),this.tex.dispose(),this.el.remove()}};function ad([n,t,e,i],s){let a=[],o=[0];for(let c=0;c<=60;c++){let u=c/60,m=1-u,g=[m*m*m,3*m*m*u,3*m*u*u,u*u*u];a.push([0,1].map(d=>n[d]*g[0]+t[d]*g[1]+e[d]*g[2]+i[d]*g[3])),c&&o.push(o[c-1]+Math.hypot(a[c][0]-a[c-1][0],a[c][1]-a[c-1][1]))}let l=[],h=1;for(let c=0;c<s;c++){let u=o[60]*c/(s-1);for(;h<60&&o[h]<u;)h++;let m=(u-o[h-1])/Math.max(1e-6,o[h]-o[h-1]);l.push([a[h-1][0]+(a[h][0]-a[h-1][0])*m,a[h-1][1]+(a[h][1]-a[h-1][1])*m])}return l}var rn=(n,t,e)=>Math.min(e,Math.max(t,n)),od=(n,t,e)=>(e=rn((e-n)/(t-n),0,1),e*e*(3-2*e)),cd={"o-plat-gorny-p":"o-op-gorne-prawe","o-plat-srodkowy":"o-op-srodkowe","o-plat-dolny-p":"o-op-dolne-prawe","o-plat-gorny-l":"o-op-gorne-lewe","o-plat-dolny-l":"o-op-dolne-lewe","o-pluco-prawe":"o-oskrzele-glowne-prawe","o-pluco-lewe":"o-oskrzele-glowne-lewe"},vx=Object.fromEntries(Object.entries(cd).map(([n,t])=>[t,n])),wx=n=>{let t=/^o-s(\d+)-([pl])$/.exec(n);if(t)return"o-os"+t[1]+"-"+t[2];let e=/^o-os(\d+)-([pl])$/.exec(n);return e?"o-s"+e[1]+"-"+e[2]:cd[n]||vx[n]||null},bx={nos:"o-jama-nosowa",usta:"p-jama-ustna",gardlo:"p-gardlo"},vc=n=>new RegExp("^("+n.map(t=>String(t).replace(/[^\w-]/g,"")).join("|")+")$"),ld=/^(jama|przewod|zatoka)$/,Mx=/^o-chrzastka-(tarczowata|naglosniowa)$/,Ro=n=>/^(plat|segment)/.test(n),hd={async wczytajOdd(){if(!this.A.odd||!this.adresC)return;let n=this.A;if(n.k==="p")return this.wczytajPok();if(n.wczytane){this.dubO();return}n.wczytane=!0,this.dubO();let t=new Map;for(let s of n.E)s.br&&t.set(s.br.ob+"|"+s.str,s.br.bar);let e=n.paczki.slice(),i=()=>{let s=this.czekaO,r=null;if(s){let a=ti(n,s[0],(s[1]||{}).str,this.pl).nry.find(o=>n.E[o].br&&n.E[o].pusta);a!=null&&(r=n.E[a].br.pak)}return r||(r={nos:"odd-glowa",krtan:"odd-krtan"}[this.okolicaO()]||"odd-klatka"),e.splice(Math.max(0,e.indexOf(r)),1)[0]};for(;e.length;){let s=i();if(this.koniec)return;await this.paczkaB(n,s,t)}},async paczkaB(n,t,e){try{let i=await this.plik(n.k==="p"&&this.o.cialoB||this.adresC,t+".json");if(this.koniec)return;let s=await ud(i);if(this.koniec)return;let r=s.poz,a=s.nor,o=new Set(n.E.filter(c=>c.br&&c.lt).map(c=>c.br.ob+"|"+c.str));for(let c of s.obiekty)c.lt=o.has(c.id+"|"+c.str);let l=this.C.dodajOdd(s,t,e,n.k),h=new Map;s.obiekty.forEach((c,u)=>h.set(c.id+"|"+c.str,u));for(let c of n.E)if(c.br&&c.br.pak===t){let u=h.get(c.br.ob+"|"+c.str);if(u==null)continue;wu(c,s.obiekty[u],r,a),c.pk=l,c.ob=u}if(await this.skompiluj(l),n.k==="p"&&this.A===n&&this.dubO(),this.A===n){if(this.rosnie=!0,this.gotGl=!1,this.napisy.trzeba=!0,this.brud=!0,this.mOst=null,this.zadanie(),this.czekaO){let[c,u]=this.czekaO;ti(n,c,u.str,this.pl).nry.every(m=>!n.E[m].pusta)&&(this.czekaO=null,this.wyb=null,this.wybierz(c,u))}this.na.gotowe&&this.na.gotowe(t)}else this.org&&this.org.A===n&&(this.dubP(n),this.kryciaOrg(),this.zadanie())}catch(i){this.blad(Object.assign(i,{kod:i.kod||"dane"}))}},dubO(){if(this.A.k==="p")return this.dubP();let n=e=>this.A.poId.has(e),t=[];this.A.odd&&(n("o-plat-gorny-p")&&t.push("pluc"),n("o-tchawica")&&t.push("tchawica"),n("o-chrzastka-tarczowata")&&t.push("chrzastka-tarcz","chrzastka-piers","chrzastki-nalew","naglosnia","blona-tarcz","pierscienno-tarcz"),n("o-chrzastka-przegrody-nosa")&&t.push("chrzastki-nosa"),n("o-malzowina-dolna")&&t.push("malzowina-dolna"),n("o-lemiesz")&&t.push("lemiesz"),this.C.dubO=t.length?new RegExp("^("+t.join("|")+")"):null,this.C.przelicz())},okolicaO(){if(this.A.k==="p")return this.okolicaP();let n=this.okol;if(n&&n!=="calosc")return n;if(this.K.m<1.7)return"calosc";let t=this.K.cel[2];return t>1445?"nos":t>1378?"krtan":"pluca"},widacO(n){if(this.A.k==="p")return this.widacP(n);if(this.rozw&&!this.wyb)return!n.lt;if(n.lt||n.pier||n.kol>7&&n.kol<12)return!1;let t=this.A.D[n.id]||{},e=this.okO,i=t.r===e;if(n.lin)return!this.wyb&&e==="oplucna"&&i&&t.typ!=="linia-or";if(!n.br)return this.wyb||!this.okol||!/^(oplucna|srodpiersie)$/.test(e)||!/^o-(os\d|op-|oskrzel(iki|a-seg))/.test(n.id);let s=n.br.bar;return this.wyb?s!=="jama"&&s!=="przewod"&&s!=="oplucna"&&s!=="wezel":s==="oplucna"?e==="oplucna":(s==="blona"||s==="wiezadlo")&&!/^(nos|krtan)$/.test(t.r)?e==="tchawica"&&/obraczkowe/.test(n.id):s==="jama"||s==="przewod"?/gardla$/.test(n.id)||this.scOk&&t.r==="nos"&&n.p<3||i&&e==="srodpiersie":s==="wezel"?i&&e==="srodpiersie":!0},kryciaO(){if(this.A.k==="p")return this.kryciaP();let{A:n,K:t,rola:e}=this,i=t.m,s=!!this.wyb,r=n.segm??(n.segm=n.E.some(y=>y.br&&/^segment/.test(y.br.bar))),a=Math.min(...t.wolne())/t.skala,o=!s&&this.okol&&/^(oplucna|srodpiersie)$/.test(this.okO)?1:0,l=(1-od(205,275,a))*(1-o),h=1-od(85,165,a),c=s&&(n.D[this.wyb.id]||{}).r,u=s&&this.wyb.str,m=s&&this.wyb.grupa&&this.wyb.nry.some(y=>n.E[y].br&&!n.E[y].lt),g=s&&c==="pluca"&&!this.wyb.nry.some(y=>n.E[y].br&&Ro(n.E[y].br.bar))&&!this.wyb.nry.some(y=>!n.E[y].br&&!n.E[y].lin&&n.E[y].kol<8),d=s&&this.wyb.nry.some(y=>{let f=n.E[y];return!f.br||!/^(chrzastka|plat|segment|oplucna)/.test(f.br.bar)});for(let y of n.E){if(!y.br||y.pusta)continue;let f=y.nr,p=e[f],_=y.br.bar,S=this.najN===f||this.najZ&&this.najZ.has(f),M=this.zlC[f],v=_n[_]||[1,1],w=v[0],x=0;if(Ro(_)){let k=_[0]==="p";w=k?r?.52*(1-l):.52*(1-.6*l):.3*l*(1-.55*h),o&&(w=k?this.okO==="oplucna"?.34:.16:0),s&&(w=p===5?k?.46:.52:p===4?.32:p===8?.3:p===3||p===9?.13:k&&g&&(u==="S"||y.str===u)?.24:.045)}else s&&(w=p===5?v[1]:p===4||p===3?y.lt?0:v[0]:p===9?y.lt?0:Math.min(v[0],this.scT?1:.55):p===8?v[0]*.5:this.scT&&!y.lt?v[0]>=1?1:v[0]*.3:v[0]>=1?.1:.03);s&&!p&&_==="chrzastka"&&d&&c==="krtan"&&(n.D[y.id]||{}).r===c&&(w=this.scT?1:Mx.test(y.id)?.26:1),y.lt&&!(p===5&&!m||S||M)&&(w=0),this.scT&&p!==5&&ld.test(_)&&(w=0),this.scU&&this.scU.test(y.id)&&(p!==5||this.scWl)&&(w=0),this.scP&&this.scP.has(y.br.ob)&&(w=Math.max(w,v[0])),y.lt&&this.odkW&&this.odkW.has(f)&&(w=this.odkW.get(f),x=.22),(S||M)&&(w=Math.max(w,Ro(_)?.5:y.lt?.9:Math.min(1,v[1])),x=.34),p===5&&(x=Ro(_)?.1:.2),this.wzC[f]<.5&&!S&&!M&&(w=0),this.C.celO(y.pk,y.ob,+w.toFixed(3),x)}for(let y of this.C.paczki)y.odd==="o"&&y.d.obiekty.forEach((f,p)=>{f.wpis||this.C.celO(y,p,this.scP&&this.scP.has(f.id)?1:0)})},promien(n,t,e,i){let s=n.pk,r=s.d.obiekty[n.ob],a=r.b,o=a[0]-t[0],l=a[1]-t[1],h=a[2]-t[2],c=o*e[0]+l*e[1]+h*e[2];if(o*o+l*l+h*h-c*c>a[3]*a[3]*1.02)return null;let u=s.poz,m=s.idx,g=t[0],d=t[1],y=t[2],f=e[0],p=e[1],_=e[2],S=1e9,M=!1;for(let v=r.t[0],w=r.t[0]+r.t[1];v<w;v+=3){let x=3*m[v],b=3*m[v+1],k=3*m[v+2],z=u[b]-u[x],E=u[b+1]-u[x+1],C=u[b+2]-u[x+2],P=u[k]-u[x],U=u[k+1]-u[x+1],B=u[k+2]-u[x+2],X=p*B-_*U,I=_*P-f*B,D=f*U-p*P,L=z*X+E*I+C*D;if(L<1e-9&&L>-1e-9)continue;let W=1/L,Z=g-u[x],V=d-u[x+1],J=y-u[x+2],N=W*(Z*X+V*I+J*D);if(N<0||N>1)continue;let K=V*C-J*E,tt=J*z-Z*C,ut=Z*E-V*z,Q=W*(f*K+p*tt+_*ut);if(Q<0||N+Q>1)continue;let st=W*(P*K+U*tt+B*ut);st<1||st>=S||i&&(g+f*st)*i[0]+(d+p*st)*i[1]+(y+_*st)*i[2]+i[3]<0||(S=st,M=L<0)}return S<1e8?{t:S,wy:M}:null},odkryty(n,t,e){let i=this.A.k==="p",s=i?this.wlasneO(n):null;if(i&&!e&&!this.nosnyO(n))return 0;let r=this.K.P,a=we(n,t,[0,0,0,0]),o=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],l=Math.hypot(...o);for(let f=0;f<3;f++)o[f]/=l;let h=this.tnO&&this.tnO.t>.5?this.tnO.v:null,c=f=>f[0]*h[0]+f[1]*h[1]+f[2]*h[2],u=h?(f=>f>0?f:1e9)(-(c(r)+h[3])/(c(o)||1e-9)):0;if(this.A.k==="p"&&h&&Math.abs(c(o))<.22&&Math.abs(c(a)+h[3])<1.2)return 0;if(i&&!e&&n.br&&!(n.nPrz&&t>=n.nPrz&&t<Ai)){let{R:f,U:p,skala:_}=this.K,S=0;for(let[M,v]of[[1,0],[-1,0],[0,1],[0,-1]]){let w=[0,1,2].map(b=>a[b]+(f[b]*M+p[b]*v)*1.7/_-r[b]),x=Math.hypot(...w);this.promien(n,r,w.map(b=>b/x),h)&&S++}if(S<3)return 0}let m=l,g=null;if(i&&n.br&&n.N&&!(n.nPrz&&t>=n.nPrz&&t<Ai))if(n.lt){if(!(this.scP&&this.scP.has(n.br.ob))){let f=this.nosne(n).filter(p=>p.pk.d.obiekty[p.ob].krO>=.35);if(f.length){let p=null;for(let _ of f){let S=this.promien(_,r,o,h);S&&(!p||S.t<p.t)&&(p=S)}if(!p)return 0;if(!this.naPow(n)){let _=this.promien(n,r,o,h);if(_&&_.t>p.t+.2)return 0}h&&p.wy||(m=Math.max(l,p.t+.6)),g=f}}}else{let f=t>=Ai&&n.dod,p=3*(Math.round(t)-(f?Ai:0)),_=f?n.dod.N:n.N,S=[0,1,2].map(v=>a[v]-_[p+v]*.9-r[v]),M=Math.hypot(...S);if(!this.promien(n,r,S.map(v=>v/M),h))return 0}let d=i&&!e&&n.br&&!n.lt&&(_n[n.br.bar]||[1])[0]<.3,y=2;for(let f of this.A.E){if(!f.br||f.pusta||f.lt&&!(this.scP&&this.A.k==="p"&&this.scP.has(f.br.ob)))continue;let p=f.pk.d.obiekty[f.ob].krO;if(p<.15||p<.6&&(f===n||!s&&y<2)||s&&f!==n&&(p<.25||s.has(f.nr))||!s&&this.A.odk&&this.A.k!=="p"&&f!==n&&this.wlasneO(n).has(f.nr))continue;let _=this.promien(f,r,o,h);if(_&&(h&&_.wy&&this.wBryle(f,r,o,u)?Math.min(u,_.t):_.t)<(g&&g.includes(f)?l:m)-(f===n?Math.max(1.4,n.b[3]*.06):f.nr===n.rb||g&&g.includes(f)?1.6:f.lt&&(this.A.D[f.id]||{}).od===n.id?3.4:n.br&&!n.lt?.2:g?.3:1.2)){if(p>=.6||s)return 0;y=1}else if(_&&d&&f!==n)return 0}return y},przyBrzegu(n,t){if(!n.br)return!1;let{R:e,U:i,skala:s,P:r}=this.K,a=we(n,t,[0,0,0,0]),o=new Set(this.wlasneO(n)),l=this.tnO&&this.tnO.t>.5?this.tnO.v:null;if(n.lt)for(let c of this.nosne(n))o.add(c.nr);let h=0;for(let[c,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let m=[0,1,2].map(y=>a[y]+(e[y]*c+i[y]*u)*8/s-r[y]),g=Math.hypot(...m);for(let y=0;y<3;y++)m[y]/=g;if(!this.promien(n,r,m,l)){h++;continue}let d=null;for(let y of this.A.E){if(!y.br||y.pusta||y.lt||y.pk.d.obiekty[y.ob].krO<.25)continue;let f=this.promien(y,r,m,l);f&&(!d||f.t<d.t)&&(d={t:f.t,n:y.nr})}d&&!o.has(d.n)&&d.t<g+2&&h++}return h>=2},wBryle(n,t,e,i){let s=n.pk.d.obiekty[n.ob].b;return Math.hypot(t[0]+e[0]*i-s[0],t[1]+e[1]*i-s[1],t[2]+e[2]*i-s[2])<=s[3]*1.05},wlasneO(n){let t=this.A,e=t.wlasne||(t.wlasne=new Map),i=e.get(n.id);if(i)return i;i=new Set;let s=(r,a)=>{for(let o of t.poId.get(r)||[])i.add(o);if(a<12)for(let o of t.dz.get(r)||[])s(o,a+1)};return s(n.id,0),e.set(n.id,i),i},nosnyO(n){if(n.br&&!n.lt)return this.odkG&&!this.widacO(n)&&this.odkMozna(n)||n.pk.d.obiekty[n.ob].krO>=Math.min(.35,(_n[n.br.bar]||[1])[0]*.8);if(this.scP&&n.br&&this.scP.has(n.br.ob)||this.odkG&&!this.wyb&&this.odkMozna(n))return!0;let t=n.rb>=0?this.A.E[n.rb]:null;return!t||!t.br||t.pusta||t.pk.d.obiekty[t.ob].krO>=.35||this.scU&&this.scU.test(t.id)},punktyCiecia(n){let t=n?n.map(l=>l.toFixed(2)).join()+(this.wyb?this.wyb.id+this.wyb.str:this.odkG?"odk"+Sx(this.A):""):"";if(t===(this.pcK||""))return;this.pcK=t;let e=this.A.E;for(let l of e)l.baza&&(Object.assign(l,l.baza),l.baza=null);if(!n)return;let i=Math.abs(n[2])<.9?[n[1],-n[0],0]:[0,n[2],-n[1]],s=Math.hypot(...i),r=i.map(l=>l/s),a=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],o=(l,h)=>l[0]*h[0]+l[1]*h[1]+l[2]*h[2];for(let l of e){let h=!!this.odkG&&!!this.scOk&&l.lt&&this.odkMozna(l);if(!l.br||l.pusta||l.lt&&!h&&this.rola[l.nr]!==5&&this.rola[l.nr]!==9)continue;let c=l.pk.d.obiekty[l.ob],u=c.b;if(Math.abs(o(u,n)+n[3])>=u[3]||c.krO<.3&&!h&&!this.rola[l.nr]&&!(this.scOk&&this.widacO(l)))continue;let m=l.pk.poz,g=l.pk.idx,d=[],y=1e9,f=-1e9,p=1e9,_=-1e9;for(let z=c.t[0];z<c.t[0]+c.t[1];z+=3){let E=3*g[z],C=3*g[z+1],P=3*g[z+2],U=[m[E]*n[0]+m[E+1]*n[1]+m[E+2]*n[2]+n[3],m[C]*n[0]+m[C+1]*n[1]+m[C+2]*n[2]+n[3],m[P]*n[0]+m[P+1]*n[1]+m[P+2]*n[2]+n[3]];if(U[0]<0==U[1]<0&&U[1]<0==U[2]<0)continue;let B=[E,C,P].map(I=>[m[I],m[I+1],m[I+2]]),X=[];for(let I=0;I<3;I++){let D=(I+1)%3;if(U[I]<0!=U[D]<0){let L=U[I]/(U[I]-U[D]),W=[0,1,2].map(Z=>B[I][Z]+(B[D][Z]-B[I][Z])*L);X.push([o(W,r),o(W,a)])}}if(X.length===2){d.push([...X[0],...X[1]]);for(let[I,D]of X)y=Math.min(y,I),f=Math.max(f,I),p=Math.min(p,D),_=Math.max(_,D)}}if(d.length<4)continue;let S=d.length>160?11:14,M=[];for(let z=1;z<S;z++)for(let E=1;E<S;E++){let C=y+(f-y)*(z+.13)/S,P=p+(_-p)*(E+.17)/S,U=0,B=1e9;for(let[X,I,D,L]of d){I>P!=L>P&&C<(D-X)*(P-I)/(L-I)+X&&(U^=1);let W=D-X,Z=L-I,V=W*W+Z*Z,J=V>1e-9?rn(((C-X)*W+(P-I)*Z)/V,0,1):0,N=Math.hypot(X+W*J-C,I+Z*J-P);N<B&&(B=N)}U&&M.push([B,C,P])}if(l.lt&&M.length){let z=new Map;for(let[C,P,U,B]of d)for(let[X,I]of[[C,P],[U,B]]){let D=Math.round(X*20)+"|"+Math.round(I*20);z.set(D,(z.get(D)||0)+1)}let E=0;for(let C of z.values())C%2&&E++;if(E){M.length=0;let C=d.slice().sort((P,U)=>_-p>f-y?P[1]-U[1]:P[0]-U[0]);for(let P of[.5,.22,.78]){let U=C[Math.floor(C.length*P)];M.push([1,(U[0]+U[2])/2,(U[1]+U[3])/2])}}}if(!M.length){let z=d[d.length>>1];M.push([0,(z[0]+z[2])/2,(z[1]+z[3])/2])}M.sort((z,E)=>E[0]-z[0]);let v=Math.hypot(f-y,_-p),w=[M[0]];for(let z of M)w.length<3&&z[0]>M[0][0]*.45&&w.every(E=>Math.hypot(E[1]-z[1],E[2]-z[2])>v*.28)&&w.push(z);l.baza={P:l.P,N:l.N,r:l.r,s:l.s,n:l.n,dl:l.dl,kon:l.kon,nPrz:0};let x=l.n+w.length,b=new Float32Array(3*x),k=new Float32Array(3*x);b.set(l.P),k.set(l.N),w.forEach(([,z,E],C)=>{for(let P=0;P<3;P++)b[3*(l.n+C)+P]=r[P]*z+a[P]*E-n[P]*n[3],k[3*(l.n+C)+P]=-n[P]}),l.nPrz=l.n,l.P=b,l.N=k,l.n=x,l.r=new Float32Array(x).fill(.4),l.s=Float32Array.from({length:x},(z,E)=>E),l.dl=l.kon=x-1}},trafBryle(n,t){let{A:e,K:i}=this,s=i.P,r=i.zEkranu(n,t,1e3),a=[r[0]-s[0],r[1]-s[1],r[2]-s[2]],o=Math.hypot(...a);for(let p=0;p<3;p++)a[p]/=o;let l=this.tnO&&this.tnO.t>.5?this.tnO.v:null,h=[];for(let p of e.E){if(!p.br||p.pusta||this.wz[p.nr]<.5)continue;let _=p.pk,S=_.d.obiekty[p.ob],M=S.krO;if(M<.04&&!((p.lt||ld.test(p.br.bar))&&(this.rola[p.nr]||this.scOk)))continue;let v=S.b,w=v[0]-s[0],x=v[1]-s[1],b=v[2]-s[2],k=w*a[0]+x*a[1]+b*a[2];if(w*w+x*x+b*b-k*k>v[3]*v[3]*1.02)continue;let z=_.poz,E=_.idx,C=1e9;for(let P=S.t[0],U=S.t[0]+S.t[1];P<U;P+=3){let B=3*E[P],X=3*E[P+1],I=3*E[P+2],D=z[X]-z[B],L=z[X+1]-z[B+1],W=z[X+2]-z[B+2],Z=z[I]-z[B],V=z[I+1]-z[B+1],J=z[I+2]-z[B+2],N=a[1]*J-a[2]*V,K=a[2]*Z-a[0]*J,tt=a[0]*V-a[1]*Z,ut=D*N+L*K+W*tt;if(ut<1e-9&&ut>-1e-9)continue;let Q=1/ut,st=s[0]-z[B],kt=s[1]-z[B+1],H=s[2]-z[B+2],et=Q*(st*N+kt*K+H*tt);if(et<0||et>1)continue;let rt=kt*W-H*L,yt=H*D-st*W,Pt=st*L-kt*D,ft=Q*(a[0]*rt+a[1]*yt+a[2]*Pt);if(ft<0||et+ft>1)continue;let Yt=Q*(Z*rt+V*yt+J*Pt);Yt<1||Yt>=C||l&&(s[0]+a[0]*Yt)*l[0]+(s[1]+a[1]*Yt)*l[1]+(s[2]+a[2]*Yt)*l[2]+l[3]<0||(C=Yt)}C<1e8&&h.push({e:p,t:C,kr:M})}if(!h.length)return null;h.sort((p,_)=>p.t-_.t);let c=h.find(p=>p.kr>=.6&&!p.e.lt),u=c?c.t:1e9,m=h.filter(p=>p.e.lt&&p.t<Math.min(u,h[0].t+60)+1.6).sort((p,_)=>p.e.b[3]-_.e.b[3])[0],g=m||c||h.find(p=>p.kr>=.04)||h[0],d=[s[0]+a[0]*g.t,s[1]+a[1]*g.t,s[2]+a[2]*g.t],y=0,f=1e9;for(let p=0;p<g.e.n;p++){let _=Math.hypot(g.e.P[3*p]-d[0],g.e.P[3*p+1]-d[1],g.e.P[3*p+2]-d[2]);_<f&&(f=_,y=p)}return{n:g.e.nr,s:y,d:0,z:i.glebokosc(d),zasl:!1,pt:d,szklo:g.kr<.6&&!g.e.lt}},wybierzO(n,{str:t,lot:e=!0,miejsce:i}={}){let{A:s}=this,r=s.E,a=ti(s,n,t,this.pl);if(!a.nry.length)return!1;if(this.wyb&&this.wyb.id===n&&this.wyb.str===a.str&&!this.czekaO)return e&&this.lotDoO(this.wyb.nry,this.wyb.gal,void 0,i),this.zadanie(),!0;this.wyb&&this.wyb.id!==n&&!this.wyb.zbior&&(this.wyb=null);let o=a.nry.filter(E=>!r[E].pusta);if(o.length<a.nry.length){if(this.czekaO=[n,{str:t,lot:e,miejsce:i}],s.k==="p"&&this.dociagnij(),!o.length)return!0}else this.czekaO=null;let l=new Set(o),h=E=>a.str==="S"||r[E].str===a.str||r[E].str==="S",c=E=>r[E].kol>7&&r[E].kol<12,u=(a.grupa?[]:(s.dz.get((s.D[n]||{}).od)||[]).flatMap(E=>s.poId.get(E)||[])).filter(E=>!l.has(E)&&h(E)&&(c(o[0]??E)||!c(E))),m=(n==="p-uklad-pokarmowy"?[]:Vi(s,n)).filter(E=>!l.has(E)&&h(E));if(a.grupa&&n!=="p-uklad-pokarmowy")for(let E of o)for(let C of Vi(s,r[E].id))!l.has(C)&&!r[C].lt&&h(C)&&m.push(C);this.rola.fill(0);for(let E of u)this.rola[E]=9;for(let E of m)this.rola[E]=4;for(let E of[...o,...m,...u])for(let C=r[E].rb,P=0;C>=0&&P<6;C=r[C].rb,P++)if((!this.rola[C]||this.rola[C]===9)&&(this.rola[C]=3,s.k==="p"))for(let U of s.poId.get(r[C].id)||[])r[U].br&&!r[U].lt&&h(U)&&!l.has(U)&&(this.rola[U]=3);let g=wx(n),d=g?(s.poId.get(g)||[]).filter(E=>!r[E].pusta):[];for(let E of d)this.rola[E]=r[E].br?8:4;for(let E of o)this.rola[E]=5;let y=E=>!r[E].br&&!r[E].lin&&!r[E].pier&&r[E].kol<8,f=o.filter(y),p=(f.length?f:d.filter(y)).reduce((E,C)=>E<0||r[C].cz<r[E].cz||r[C].cz===r[E].cz&&r[C].gl<r[E].gl?C:E,-1);this.drogaZero();let _=[],S=0,M=new Set;if(p>=0){_=nr(s,p);for(let C of _)this.rola[C.nr]||(this.rola[C.nr]=C.nr===r[p].rod?3:2);let E=[...f.length?f:d.filter(y)];for(;E.length;){let C=E.pop();M.has(C)||(M.add(C),this.rola[C]||(this.rola[C]=4),E.push(...r[C].dz))}for(let C of _)this.rury.ust(C.nr,1,0,C.od),this.rury.ust(C.nr,1,1,C.do),S=Math.max(S,C.od+C.do);for(let C of M)_.some(P=>P.nr===C&&C!==p)||(this.rury.ust(C,1,0,r[C].d0),this.rury.ust(C,1,1,r[C].dl),S=Math.max(S,r[C].d0+r[C].dl))}else for(let E of o)if(r[E].rod>=0)for(let C=r[E].rod,P=0;C>=0&&P<40;C=r[C].rod,P++)this.rola[C]||(this.rola[C]=2);this.rury.wyslij();let v=o.reduce((E,C)=>r[C].b[3]>r[E].b[3]?C:E,o[0]),w=[0,1,2].map(E=>o.reduce((C,P)=>C+r[P].b[E],0)/o.length),x=null,b=null;for(let E=n,C=0;E&&C<14;E=(s.D[E]||{}).od,C++)if(s.sceny[E]){x=s.sceny[E],b=E;break}if(!x&&a.grupa){let E=new Map,C=0;for(let U of o)for(let B=r[U].id,X=0;B&&B!==n&&X<14;B=(s.D[B]||{}).od,X++){let I=s.sceny[B]&&s.sceny[B].tnij;if(s.sceny[B]){if(I){let D=I.join();E.set(D,(E.get(D)||0)+1)}break}}for(let U of o)C++;let P=[...E].sort((U,B)=>B[1]-U[1])[0];P&&P[1]>C*.42&&(x={tnij:P[0].split(",").map(Number)})}let k=(s.D[n]||{}).r,z=x;x&&x.tnij&&a.str==="P"&&b&&Math.abs(x.tnij[0])>.5&&!x.obie&&(s.k!=="p"||(s.poId.get(n)||[]).some(E=>r[E].str==="L")||a.grupa)&&(z={...x,tnij:[-x.tnij[0],x.tnij[1],x.tnij[2],x.tnij[3]-(k==="nos"||k==="krtan"||Eo[k]==="glowa"?1.3*x.tnij[0]:0)],widok:x.widok&&[-x.widok[0],x.widok[1]]}),this.C.scenaO("o:"+k+":"+(b||"")+":"+a.str+(x?"":n),z,a.str,k),this.scOk=null,this.odkS=s.odk?this.modelOtwarty(b):null,this.scU=z&&z.ukryj&&z.ukryj.length?vc(z.ukryj):null,this.scWl=a.grupa&&b===n,this.scWs=b===n,this.scP=z&&z.pokaz?new Set(z.pokaz):null,this.scJ=!!(z&&z.jedna),this.scS=s.k==="p"&&z&&z.szklo&&z.szklo.length?vc(z.szklo):null;{let E=o.filter(P=>r[P].br&&!r[P].pusta&&!(this.scWl&&this.scU&&this.scU.test(r[P].id))).map(P=>({p:r[P].pk,i:r[P].ob})),C=E.length?Wi[E[0].p.d.obiekty[E[0].i].bar]:null;this.C.prz.bezScian=this.scU,this.C.prz.worek=s.k!=="p"&&!!(z&&z.tnij)&&!/^(nos|krtan|tchawica)$/.test(k)&&!(this.scU&&this.scU.test("o-plat-gorny-p")),this.C.prz.wybrane(z&&z.tnij?E:[],C&&(o.some(P=>r[P].br&&r[P].br.sw)?"#f0b05a":C[this.mNazwa==="dzien"?1:0]))}if(this.tnij(z&&z.tnij?z.tnij:null),s.k==="p"&&this.scWs&&z&&z.podpisz)for(let E of z.podpisz)for(let C of s.poId.get(E)||[])r[C].br&&!r[C].pusta&&(!this.rola[C]||this.rola[C]===9)&&(this.rola[C]=4);return this.wyb={id:n,str:a.str,nry:o,gal:m,gl:v,droga:_,srodek:w,zbior:l,grupa:!!a.grupa},this.imp=this.bez||p<0?null:{t:e?-250:0,T:rn(1500+S*2.2,1900,3e3),razy:s.k==="p"?3:4,dl:S,oddech:s.k!=="p",blysk:null},this.skalaCel=null,e&&this.lotDoO(o,m,void 0,i),this.korytarz(),this.napisy.trzeba=!0,this.mOst=null,this.gotGl=!1,this.zadanie(),!0},scenaOkolicy(n){let t=this.A.odd&&!this.wyb&&(!this.napisy.zak||this.napisy.zak.przekroj)&&bx[n]||null;if((this.scOk||null)===t)return!!t;let e=t&&this.A.sceny[t];return t&&!(e&&e.tnij)?!1:(this.scOk=t,this.mOst=null,this.gotGl=!1,this.napisy.trzeba=!0,t?(this.C.scenaO("ok:"+t,e,"S",(this.A.D[t]||{}).r),this.scU=e.ukryj&&e.ukryj.length?vc(e.ukryj):null,this.scWl=!0,this.scP=e.pokaz?new Set(e.pokaz):null,this.C.prz.bezScian=this.scU,this.C.prz.wybrane([],null),this.tnij(e.tnij),!0):(this.wyb||(this.tnij(null),this.scU=this.scP=null,this.C.scenaO(null)),!1))},lotDoO(n,t,e,i){{let D=L=>this.scU&&this.scU.test(this.A.E[L].id);if(this.A.k==="p"){if(this.scWl){let L=n.filter(W=>!D(W));L.length&&(n=L)}t=t.filter(L=>!D(L))}}let s=this.A.E,r=this.K,a=[],o=[0,0,0],l=[0,0,0,0],h=(D,L)=>{let W=s[D];if(!W.pusta)if(W.br){for(let Z=0;Z<W.n;Z++)if(a.push([W.P[3*Z],W.P[3*Z+1],W.P[3*Z+2],L]),L===1&&W.lt)for(let V=0;V<3;V++)o[V]+=W.N[3*Z+V]}else{let Z=Math.max(2,Math.min(24,Math.ceil(W.dl/8)));for(let V=0;V<=Z;V++)we(W,W.dl*V/Z,l),a.push([l[0],l[1],l[2],L])}};if(i){let D=this.scT,L=r.F;if((!D||-(L[0]*D[0]+L[1]*D[1]+L[2]*D[2])>-.12)&&(h(i.n,1),a.length))return this.kadrDotyk(a,i)}for(let D of n)h(D,1);if(!a.length)return;let c=0;{let D=[0,1,2].map(L=>a.reduce((W,Z)=>W+Z[L],0)/a.length);for(let L of a)c=Math.max(c,Math.hypot(L[0]-D[0],L[1]-D[1],L[2]-D[2]))}if(c<60)for(let D of t)s[D].b[3]<Math.max(30,c*2.4)&&h(D,.6);let u=s[n.find(D=>s[D].widok)??n[0]],m=Math.hypot(...o),g=this.C.widokSc&&(this.scWs||!u.widok),d=g?this.C.widokSc:null;if(!d&&u.widok){let D=u.str==="P"&&(this.A.poId.get(u.id)||[]).map(L=>s[L]).find(L=>L.str==="L"&&L.widok);d=D&&D.widok[0]===u.widok[0]&&D.widok[1]===u.widok[1]?[-u.widok[0],u.widok[1]]:u.widok}if(!d&&m>.25*a.length&&(d=[Math.atan2(o[0],-o[1])*57.3,rn(Math.asin(o[2]/m)*57.3*.8,-50,60)]),!d){let D=[0,1,2].map(L=>a.reduce((W,Z)=>W+Z[L],0)/a.length);d=this.A.k==="p"?Eo[(this.A.D[u.id]||{}).r]==="glowa"?[Math.abs(D[0])>12?rn(D[0]*1.3,-60,60):32,6]:[rn(D[0]*.3,-28,28),5]:[Math.abs(D[0])>12?rn(D[0]*1.1,-45,45):24,8]}if(this.scT&&!g){let D=this.scT,L=d[0]*Math.PI/180,W=d[1]*Math.PI/180;-(Math.sin(L)*Math.cos(W)*D[0]-Math.cos(L)*Math.cos(W)*D[1]+Math.sin(W)*D[2])<.45&&(d=Math.abs(D[2])>.7?[0,D[2]<0?78:-70]:[Math.atan2(-D[0],D[1])*57.2958,4])}let[y,f]=r.wolne(),p=d[0]*Math.PI/180,_=d[1]*Math.PI/180,S=[Math.cos(p),Math.sin(p),0],M=[-Math.sin(p)*Math.sin(_),Math.cos(p)*Math.sin(_),Math.cos(_)],v=[-Math.sin(p)*Math.cos(_),Math.cos(p)*Math.cos(_),-Math.sin(_)],w=(D,L)=>D[0]*L[0]+D[1]*L[1]+D[2]*L[2],x=1e9,b=-1e9,k=1e9,z=-1e9,E=0;for(let D of a){let L=w(D,S),W=w(D,M);x=Math.min(x,L),b=Math.max(b,L),k=Math.min(k,W),z=Math.max(z,W),E+=w(D,v)/a.length}let C=(x+b)/2,P=(k+z)/2,U=[0,1,2].map(D=>S[D]*C+M[D]*P+v[D]*E),B=r.calosc(),X=this.C.kadrMin||Math.max(44,Math.min(96,c*3.4)),I=rn(Math.min(y*.56/Math.max(6,b-x),f*.6/Math.max(6,z-k),Math.min(y,f*1.15)/X),B*1.02,26);return this.skalaCel=I,r.lec({az:d[0],el:d[1],cel:U,skala:I},e)},tnij(n){let t=this.tnO,e=t&&n&&t.v.every((i,s)=>Math.abs(i-n[s])<.001);this.scT=n?n.slice():null,n&&!e?this.tnO={v:n.slice(),t:this.bez?1:0,cel:1}:t&&(t.cel=n?1:0),this.zadanie()},krokCiecia(n){let t=this.tnO;return t?t.t===t.cel?(t.cel||(this.tnO=null,this.socz.u.uTnM.value=0,this.brud=!0),!1):(t.t=this.bez?t.cel:rn(t.t+(t.cel?n/760:-n/380),0,1),!0):!1},ustawCiecie(){let n=this.tnO,t=this.socz.u;if(!n||n.t<=0)return t.uTnM.value=0,!1;let e=this.K,i=n.t*n.t*(3-2*n.t),s=n.v,r=s[3]+(1-i)*105,a=o=>s[0]*o[0]+s[1]*o[1]+s[2]*o[2];return t.uTnM.value=1,t.uTnK.value.set(a(e.R),a(e.U),-a(e.F),a(e.P)+r),this.C.prz.licz(this.R,e,[s[0],s[1],s[2],r],e.W,e.H,this.dpr)},zaslonB(n,t,e){let i=this.K.F,s=n.N;return n.br&&!n.pier&&s[3*t]*i[0]+s[3*t+1]*i[1]+s[3*t+2]*i[2]>.15?!0:this.poCieciu(n.P[3*t],n.P[3*t+1],n.P[3*t+2])||this.G.w_(e[0],e[1])<e[2]-(n.lt&&this.scP&&this.A.k==="p"&&this.scP.has(n.br.ob)?.7:this.scP&&this.A.k==="p"&&n.br&&!n.lt?3.4:1.6+Math.min(4,n.b[3]*.05))},poCieciu(n,t,e){let i=this.tnO&&this.tnO.cel&&this.tnO.v;return!!i&&n*i[0]+t*i[1]+e*i[2]+i[3]<-.3}},Sx=n=>n.zost?n.zost.length:0,ud=null,dd=n=>{ud=n};var fd=(n,t,e)=>Math.min(e,Math.max(t,n)),vs={usta:"usta jezyk podniebienie zeby slinianki",gardlo:"gardlo podniebienie",przelyk:"przelyk",zoladek:"zoladek",jelita:"cienkie grube",watroba:"watroba zolc trzustka sledziona",otrzewna:"otrzewna",odbytnica:"odbytnica"};for(let n in vs)vs[n]=new Set(vs[n].split(" "));var zx={usta:"usta",jezyk:"usta",podniebienie:"usta",gardlo:"usta",zeby:"zeby",slinianki:"zeby",przelyk:"zoladek",zoladek:"zoladek",cienkie:"zoladek",jelita:"zoladek",grube:"grube",odbytnica:"grube",watroba:"watroba",zolc:"watroba",trzustka:"watroba",sledziona:"watroba",otrzewna:"otrzewna"},Ax=[["p-zoladek","zoladek"],["p-watroba","watroba"],["p-pecherzyk-zolciowy","pecherzyk-zolciowy"],["p-drogi-zolciowe","przewody-zolciowe"],["p-trzustka","trzustka|przewod-trzustkowy"],["p-sledziona","sledziona"],["p-przelyk","przelyk"],["p-dwunastnica","dwunastnica"],["p-jelito-czcze","jelito-czcze"],["p-jelito-krete","jelito-krete"],["p-jelito-grube","okreznica|tasmy"],["p-wyrostek-robaczkowy","wyrostek-robaczkowy"],["p-odbytnica","odbytnica|zwieracz-odbytu"],["p-zeby","zeby"],["p-jezyk","jezyk"],["p-slinianki","slinianka"]],pd={przelyk:/^p-(zoladek|gardlo)$/,zoladek:/^p-(przelyk|dwunastnica)$/,jelita:/^p-(zoladek|odbytnica)$/,watroba:/^p-(dwunastnica|zoladek)$/,odbytnica:/^p-(okreznica-esowata|okreznica|jelito-grube)$/},md=new Set("usta jezyk podniebienie gardlo przelyk zoladek cienkie grube odbytnica".split(" ")),cr=/^(jama|przewod|zatoka)$/,gd=/^(otrzewna|siec|krezka)$/,wc="p-uklad-pokarmowy",yd={wOkol(n,t){return n===t||!!(this.A.k==="p"&&vs[t]&&vs[t].has(n))},okolicaP(){let n=this.okol;if(n&&n!=="calosc")return n;if(this.K.m<1.7)return"calosc";let t=this.K.cel[2];return t>1432?"usta":t>1365?"gardlo":t>1160?"przelyk":t>1040?"zoladek":t>900?"jelita":"odbytnica"},async wczytajPok(){let n=this.A;if(!(!this.adresC||n.k!=="p")){if(!n.zost){n.zost=n.paczki.slice(),n.bary=new Map,n.teraz=new Set;for(let t of n.E)t.br&&(n.bary.set(t.br.ob+"|"+t.str,t.br.bar),t.p<2&&!t.lt&&n.teraz.add(t.br.pak))}if(this.dubO(),!n.laduje){for(n.laduje=!0;n.zost.length&&!this.koniec;){let t=this.nastPaczka(n);if(!t)break;n.zost.splice(n.zost.indexOf(t),1),await this.paczkaB(n,t,n.bary)}n.laduje=!1}}},nastPaczka(n){let t=this.czekaO,e=n.zost;if(t){let a=ti(n,t[0],(t[1]||{}).str,this.pl).nry.find(o=>n.E[o].br&&n.E[o].pusta&&e.includes(n.E[o].br.pak));if(a!=null)return n.E[a].br.pak}let i=this.org?null:this.okolicaP(),s=[...new Set([i,...vs[i]||[]].map(a=>zx[a]).filter(Boolean))].map(a=>"pok-"+a),r=e.filter(a=>s.some(o=>a===o||a.startsWith(o+"-")));return r.find(a=>n.teraz.has(a))||e.find(a=>n.teraz.has(a))||r[0]||(this.rozw?e[0]:null)},dociagnij(){let n=this.A;n.k==="p"&&n.zost&&n.zost.length&&!n.laduje&&this.nastPaczka(n)&&this.wczytajPok()},dubP(n=this.A){let t=["krezk"],e=i=>(n.poId.get(i)||Vi(n,i)).some(s=>n.E[s].br&&!n.E[s].lt&&!n.E[s].pusta);for(let[i,s]of Ax)e(i)&&t.push(s);this.C.dubO=new RegExp("^("+t.join("|")+")"),this.C.przelicz()},widacP(n){if(this.rozw&&!this.wyb)return!n.lt&&(!this.okol||this.okol==="calosc"||this.wOkol((this.A.D[n.id]||{}).r,this.okol));if(n.lt||n.pier||n.kol>7&&n.kol<12)return!1;let t=this.A.D[n.id]||{},e=this.okO;if(n.lin)return!this.wyb&&e==="otrzewna"&&t.r==="otrzewna"&&t.typ!=="linia-or";if(!n.br)return this.wyb||!this.okol||this.okol==="calosc"||this.wOkol(t.r,e);let i=n.br.bar;return cr.test(i)||i==="wezel"||i==="nerw"||i==="obszar"||i==="szklo"?!1:gd.test(i)?!this.wyb&&e==="otrzewna":this.wyb?!0:i==="tluszcz"||i==="wiezadlo"||i==="blona"||i==="sluzowka"?n.p<2||this.wOkol(t.r,e):!0},kryciaP(){let{A:n,rola:t}=this,e=this.odkW,i=!!this.wyb,s=i?n.D[this.wyb.id]||{}:null,r=i&&(s.od===wc||(n.D[s.od]||{}).od===wc),a=i&&this.wyb.grupa&&this.wyb.nry.some(g=>n.E[g].br&&!n.E[g].lt),o=!i&&this.okol&&this.okol!=="calosc"?this.okol:null,l=g=>g>=1?.1:.03,h=o==="otrzewna"?this.K.skala/this.skalaOkol("otrzewna"):1,c=(g,d)=>{let y=fd((h-g)/(d-g),0,1);return y*y*(3-2*y)},u=c(1.25,1.8),m=c(1.5,2.3);for(let g of n.E){if(!g.br||g.pusta)continue;let d=g.nr,y=t[d],f=g.br.bar,p=this.najN===d||this.najZ&&this.najZ.has(d),_=this.zlC[d],S=_n[f]||[1,1],M=o==="otrzewna"?f==="otrzewna"?.23:f==="siec"||f==="krezka"?S[0]-(S[0]-.22)*m:S[0]:S[0],v=0;i?M=y===5?S[1]:y===4||y===3?g.lt?0:S[0]:y===9?g.lt?0:this.scT?S[0]:r?.14*Math.min(1,S[0]*1.2):Math.min(S[0],.55):this.scT&&!g.lt?S[0]>=1?1:S[0]*.3:l(S[0]):o&&!this.wOkol((n.D[g.id]||{}).r,o)&&(M=this.scT?S[0]:o==="otrzewna"?Math.min(S[0],.5-.3*u):!g.lt&&pd[o]&&pd[o].test(g.id)?Math.min(S[0],.28):l(S[0])*1.3),g.lt&&!(y===5&&!a||p||_)&&(M=0),this.scT&&y!==5&&cr.test(f)&&(M=0),this.scU&&this.scU.test(g.id)&&(y!==5||this.scWl)&&(M=0),this.scS&&y!==5&&this.scS.test(g.id)&&(M=Math.min(M,.18)),this.scP&&this.scP.has(g.br.ob)&&!this.drugaStr(g.str)&&(M=Math.max(M,S[0])),e&&e.has(d)&&(M=g.lt?e.get(d):Math.max(M,S[0]<.3?S[1]:S[0]),v=g.lt?.22:0),(p||_)&&(M=Math.max(M,g.lt?.9:Math.min(1,S[1])),v=.3),y===5&&(v=g.br.sw===1&&!this.wyb.grupa?1:.16),(this.wzC[d]<.5&&!p&&!_||y&&this.drugaStr(g.str))&&(M=0),this.C.celO(g.pk,g.ob,+M.toFixed(3),v)}this.graP&&this.kryciaGra();for(let g of this.C.paczki)g.odd==="p"&&g.d.obiekty.forEach((d,y)=>{d.wpis||this.C.celO(g,y,this.scP&&this.scP.has(d.id)&&!this.drugaStr(d.str)?1:0)})},graTryb(n){!n&&!this.graP||(this.graP=n,this.graC=n&&n.cel?new Set([...this.A.poId.get(n.cel)||[],...Vi(this.A,n.cel)]):null,this.A.k==="p"&&(this.kryciaP(),this.rosnie=!0,this.zadanie()))},wPrzewodzie(n){let t=(this.A.D[n.id]||{}).r;return md.has(t)||!!(this.graP&&this.graP.tez&&this.graP.tez.includes(t))},kryciaGra(){let n=this.graP&&this.graP.tez||[];for(let t of this.A.E){if(!t.br||t.pusta)continue;let e=t.br.bar,i=(this.A.D[t.id]||{}).r,s=(_n[e]||[1,1])[0]*(i==="watroba"&&n.length?.5:1),r=md.has(i)||n.includes(i),a=this.wzC[t.nr]>=.5&&!t.lt&&!cr.test(e)&&e!=="wezel"&&e!=="nerw"&&e!=="obszar"&&e!=="szklo"&&!gd.test(e),o=!!this.graC&&this.graC.has(t.nr);this.C.celO(t.pk,t.ob,a||o&&!t.lt&&!cr.test(e)?r?s:.07*s:0,o?.62:r?.2:0)}},graSen(n){return n?(this.spij(!0),this.graSp=!0,clearTimeout(this.glT),this.glT=0,this.R.setPixelRatio(1),this.R.setSize(2,2,!1),this.G.rozmiar(8,8),this.gotGl=!1,!0):(this.graSp=!1,this.utr||this.R.getContext().isContextLost()?!1:(this.dprM=0,this.rozmiar(),this.spij(!1),!0))},drugaStr(n){let t=this.wyb;return!!(this.scJ&&t&&n!=="S"&&n!==(t.str==="S"?"L":t.str))},naWybranym(n){let t=this.wyb;if(this.A.k!=="p"||!t||this.rola[n.n]!==9)return!1;let e=this.K,i=e.P,s=e.zEkranu(n.x,n.y,1e3),r=[s[0]-i[0],s[1]-i[1],s[2]-i[2]],a=Math.hypot(...r);for(let o=0;o<3;o++)r[o]/=a;for(let o of t.nry){let l=this.A.E[o];if(l.br&&!l.lt&&!l.pusta&&l.pk.d.obiekty[l.ob].krO>.3&&this.promien(l,i,r,null))return!0}return!1},czekaNa(n){let t=this.zas.get("p")&&this.zas.get("p").A;return!!t&&ti(t,n,null,this.pl).nry.some(e=>t.E[e].br&&t.E[e].pusta)},async unaczynienie(n,t,e={}){if(!n)return this.zOrg(e);let i=this.uNr=(this.uNr||0)+1;if(!this.zas.has(t)){let d=await e.dane;if(typeof d=="string"&&(d=await(await fetch(d)).json()),d=await this.rozkoduj(d),this.koniec||i!==this.uNr||!d||!Array.isArray(d.e))return!1;this.zbuduj(t,d,e.drzewo)}if(this.koniec||i!==this.uNr||!this.zas.has("p"))return!1;let s=this.zas.get("p").A,r=(s.D[n]||{}).r,a=new Set,o=d=>{for(let y of d){let f=s.E[y];f.br&&(!f.lt||f.br.org)?a.add(y):f.rb>=0&&a.add(f.rb)}};o(ti(s,n,e.str,this.pl).nry),a.size||o(Vi(s,n));for(let d=(s.D[n]||{}).od,y=0;!a.size&&d&&d!==wc&&y<6;d=(s.D[d]||{}).od,y++)o(s.poId.get(d)||[]),a.size||o(Vi(s,d));this.rozkl&&this.rozkladKoniec(),this.scOk&&this.scenaOkolicy(null),this.koniecWejscia(),this.podswietl(null),this.obok&&this.obok(null),this.wyb=null,this.czekaO=null;let l=this.org&&this.org.id===n;this.org={id:n,u:t,str:e.str||"S",A:s,B:a,zb:new Set,wid:new Set,dr:new Set,kol:new Map((e.ids||[]).map((d,y)=>[d,y])),jest:d=>!!this.org&&this.org.idy.has(d),idy:new Set,gal:new Set(e.gal||[]),m0:this.K.m},this.C.podNaczyniami("p"),this.wstaw(null,null,t),this.C.uklad(t,this.A.poId.has("pien-plucny"),this.A.poId.has("z-glowna-gorna")),this.C.scenaO("org:"+n+t,{},"S",r);let h=this.A.E,c=this.org,u=c.str,m=!1;for(let d of c.kol.keys())for(let y of this.A.poId.get(d)||[])(u==="S"||h[y].str==="S"||h[y].str===u)&&(c.zb.add(y),h[y].kol===2&&(m=!0));if(!c.zb.size)for(let d of c.kol.keys())for(let y of this.A.poId.get(d)||[])c.zb.add(y);for(let d of c.zb)for(let y=h[d].rod,f=0;y>=0&&f<60;y=h[y].rod,f++)c.zb.has(y)||c.dr.add(y);if(m&&this.A.wrotny)for(let d of[...this.A.wrotny.gal,this.A.wrotny.zyla,...this.A.poId.get("z-watrobowe")||[]])for(let y=d,f=0;y>=0&&f<60;y=h[y].rod,f++)c.zb.has(y)||c.dr.add(y);let g=d=>{let y=(e.gal||[]).find(p=>p[0]===d),f=new Set;if(y)for(let p of y.slice(1).split(";")){let[_,S,M]=p.split("|"),v=new Set(M.split(",").map(Number));for(let w of this.A.poId.get(_)||[])h[w].str===S&&v.has(h[w].cz||0)&&f.add(w)}return f};for(let d of g("-"))c.zb.delete(d),c.dr.delete(d);c.blisko=g("~");for(let d of[...c.gal])(d[0]==="-"||d[0]==="~")&&c.gal.delete(d);for(let d of[...c.zb,...c.dr])c.wid.add(d),c.idy.add(h[d].id);if(c.wrotne=m,m)for(let d of s.poId.get("p-watroba")||[])s.E[d].br&&!s.E[d].lt&&!a.has(d)&&(c.tloB=c.tloB||new Set).add(d);return this.roleOrg(),this.kryciaOrg(),this.barwy(this.mNazwa,this.mNazwa,0),this.progi(this.bez),this.bez||(this.wejscie={t:0,T:l?900:1250}),this.mOst=null,this.gotGl=!1,this.napisy.wyczysc(),this.napisy.trzeba=!0,this.brud=!0,this.zadanie(),!0},galazkiP(){let n=this.org;return n.kol.size-n.gal.size<5||this.K.m>n.m0*1.35},wNarzadzie(n){return!!this.org&&this.org.idy.has(n)},zOrg({str:n}={}){let t=this.org;return t?(this.uNr=(this.uNr||0)+1,this.rozkl&&this.rozkladKoniec(),this.koniecWejscia(),this.wyb=null,this.podswietl(null),this.org=null,this.napisy.wyczysc(),this.wstaw(null,null,"p"),this.C.podNaczyniami(null),this.C.uklad("p",!1,!1),this.C.scenaO(null),this.wczytajOdd(),this.barwy(this.mNazwa,this.mNazwa,0),this.progi(this.bez),this.mOst=null,this.gotGl=!1,this.napisy.trzeba=!0,this.brud=!0,this.wybierz(t.id,{str:n||(t.str==="S"?void 0:t.str),lot:!1}),this.zadanie(),!0):!1},orgKoniec(){this.org=null,this.C.podNaczyniami(null),this.C.scenaO(null),this.rola.fill(0)},roleOrg(){let n=this.org,t=this.A.E;this.rola.fill(0);for(let i of n.dr)this.rola[i]=2;for(let i of n.zb)this.rola[i]=4;let e=0;this.drogaZero();for(let i of n.wid)this.rury.ust(i,1,0,t[i].d0),this.rury.ust(i,1,1,t[i].dl),e=Math.max(e,t[i].d0+t[i].dl);this.rury.wyslij(),this.imp=this.bez?null:{t:-700,T:fd(900+e*1.15,1400,3e3),razy:3,dl:e,blysk:this.ukl==="z"?[[/^przedsionek-prawy/,0,46],...n.wrotne?[[/^p-watroba$/,this.A.wrotny.srodek,80]]:[]]:null}},roleOrgW(n){let t=this.org,e=new Set(n);for(let i of t.wid)(!this.rola[i]||this.rola[i]===8&&!e.has(i))&&(this.rola[i]=t.zb.has(i)?10:2)},kryciaOrg(){let n=this.org;for(let t of n.A.E){if(!t.br||t.pusta)continue;let e=t.br.bar,i=(_n[e]||[1,1])[0],s=cr.test(e)?0:n.B.has(t.nr)?.36*Math.min(1,i*1.3):n.tloB&&n.tloB.has(t.nr)?.1:0;this.C.celO(t.pk,t.ob,+s.toFixed(3),n.B.has(t.nr)?.22:0)}for(let t of this.C.paczki)t.odd==="p"&&t.d.obiekty.forEach((e,i)=>{e.wpis||this.C.celO(t,i,0)})}};var xd=(n,t,e)=>Math.min(e,Math.max(t,n)),wn=(n,t,e)=>(e=xd((e-n)/(t-n),0,1),e*e*(3-2*e)),bc=/^(obszar|plat\d|watroba|zoladek|jelito|krete|okreznica|przelyk|trzustka|sledziona|slinianka|zolc|jezyk|warga|sluzowka|dziaslo|szkliwo|zab|otrzewna|droga)$/,Tx=/macic|jajnik|jajowod|pochw/,Ex=/odbytniczo-pecherzow|sterczow|nasienn/,_d={skalaOkol(n){let t=bn[n],[e,i]=this.K.wolne(this.K.marB);return t?Math.max(Math.min(e*.86/t[3],i*.88/t[4]),this.K.calosc()):this.K.calosc()},trzymaOkol(n=this.okol){return!!(n&&bn[n]&&this.A.odk)&&this.K.skala>this.skalaOkol(n)*.6&&this.przyOkol(n)},przyOkol(n){let t=bn[n],e=this.K.cel;return!!t&&Math.hypot(e[0]-t[0][0],e[1]-t[0][1],e[2]-t[0][2])<.72*Math.max(t[3],t[4])},krokOdkryj(){if(!this.A.odk){this.odkG=0;return}this.okol&&!this.K.lot&&!this.K.pal.size&&this.okol!=="calosc"&&!this.trzymaOkol()&&(this.okB=this.okol,this.okol=null,this.scOk&&this.scenaOkolicy(null)),this.okB&&(this.okol||this.wyb||this.K.m<1.6||!this.przyOkol(this.okB))&&(this.okB=null);let t=!!this.okol&&this.okol!=="calosc",e=this.wyb&&this.odkS&&this.odkS.size,i=this.wyb&&!e||this.org||this.rozw||this.rozkl||this.napisy.zak||!this.napisy.tryb||this.graP?0:t||e?1:wn(1.75,3.2,this.K.m);i!==this.odkG&&(this.napisy.trzeba=!0),this.odkG=i,!i&&this.odkW&&this.odkW.size&&this.odkUstaw(null)},odkIle(n){let t=[8,12,16][n];if(!this.A.odk||this.wyb||this.org||this.rozw)return t;if(!this.odkG)return this.napisy.zak?t:[6,8,10][n];let e=this.okol&&this.okol!=="calosc"?this.okol:this.okB||null,i=e&&bn[e]?this.K.skala/this.skalaOkol(e):this.K.m,s=(e?[[4,5,6],[5,7,9],[7,9,12],[8,12,16]]:[[6,8,10],[6,9,12],[7,11,14],[8,12,16]]).map(o=>o[n]),r=e?[1.12,1.55,2.2,3.2]:[1.7,3,5,8],a=0;for(;a<3&&i>r[a+1];)a++;return a===3?s[3]:Math.round(s[a]+(s[a+1]-s[a])*xd((i-r[a])/(r[a+1]-r[a]),0,1))},maNosny(n){return this.nosne(n).some(t=>t.pk.d.obiekty[t.ob].krO>=.3)},nosne(n){if(!n.lt||!n.N||n.pusta)return[];let t=this.A.E,e=this.C.paczki.length*2+(this.A.laduje?1:0);if(n.nosK===e)return n.nosB;let i=(this.A.D[n.id]||{}).r,s=n.baza?n.baza.n:n.n,r=n.rb>=0&&t[n.rb].br&&!t[n.rb].pusta?t[n.rb]:null,a=new Set,o=Math.max(1,Math.floor(s/9)),l=0,h=u=>{let m=0;for(let g=0;g<s;g+=o){let d=[0,1,2].map(y=>n.N[3*g+y]);for(let y of[1,-1]){let f=this.promien(u,[0,1,2].map(p=>n.P[3*g+p]+y*d[p]*3),d.map(p=>-y*p),null);if(f&&f.t<10){m++,a.add(g);break}}}return m};for(let u=0;u<s;u+=o)l++;let c=[];if(r)h(r)&&c.push(r);else for(let u of t)u.br&&!u.lt&&!u.pusta&&(this.A.D[u.id]||{}).r===i&&bc.test(u.br.bar)&&!/^(dziaslo|szkliwo|zab|warga|otrzewna)$/.test(u.br.bar)&&h(u)&&c.push(u);return n.nosK=e,n.nosB=a.size>=l*.5?c:[],n.nosB},naPow(n){return bc.test(n.br.bar)},plachta(n){return!!n.br&&!!n.lt&&!n.pusta&&this.A.k==="p"&&!(this.scP&&this.scP.has(n.br.ob))&&!this.maNosny(n)},zaslania(n,t){let e=this.A.E[t.n];if(e===n||e.id===n.id||this.wlasneO(n).has(e.nr)||this.wlasneO(e).has(n.nr))return!1;let i=this.K.P,s=we(e,t.s,[0,0,0,0]),r=[s[0]-i[0],s[1]-i[1],s[2]-i[2]],a=Math.hypot(...r),o=this.promien(n,i,r.map(l=>l/a),this.tnO&&this.tnO.t>.5?this.tnO.v:null);return!!o&&o.t<a-(e.lt||!e.br?3:1.2)},dosiej(){let n=this.A,t=this.K;if(!n.odk||!this.odkG||this.org||this.graP||t.wRuchu())return;let e=this.tnO&&this.tnO.t>.5?this.tnO.v:null,i=[t.az,t.elw,t.skala,...t.cel].map(u=>(+u).toFixed(2)).join()+"|"+(n.zost?n.zost.length:0)+(this.wyb?this.wyb.id:"")+(e?e.join():"")+this.okol;if(i===this.dosK)return;this.dosK=i;let[s,r]=t.srodekEkranu(),[a,o]=t.wolne(),l=t.P,h=u=>u[0]*e[0]+u[1]*e[1]+u[2]*e[2],c=[];for(let u of n.E)u.br&&!u.pusta&&(u.lt?this.odkMozna(u):this.wz[u.nr]>.5&&u.pk.d.obiekty[u.ob].krO>=.3)&&c.push(u);for(let u of[0,-.17,.17,-.34,.34])for(let m of[0,-.16,.16,-.32,.32]){let g=t.zEkranu(s+u*a,r+m*o,1e3),d=[g[0]-l[0],g[1]-l[1],g[2]-l[2]],y=Math.hypot(...d);for(let M=0;M<3;M++)d[M]/=y;let f=e?h(l)+e[3]:1,p=e&&f<0&&Math.abs(h(d))>.05?-f/h(d):1e9,_=1e9,S=[];for(let M of c){let v=this.promien(M,l,d,e);if(!v)continue;let w=e&&v.wy&&p>0&&this.wBryle(M,l,d,p)?Math.min(v.t,p):v.t;S.push([M,w]),!M.lt&&w<_&&(_=w)}for(let[M,v]of S)v<_+(M.lt?4:.5)&&this.dodajPunkt(M,[0,1,2].map(w=>l[w]+d[w]*v),d,30/t.skala)}},dodajPunkt(n,t,e,i){let s=(l,h)=>{for(let c=0;c<h;c++)if(Math.hypot(l[3*c]-t[0],l[3*c+1]-t[1],l[3*c+2]-t[2])<i)return!0;return!1};if(s(n.P,n.n)||n.dod&&s(n.dod.P,n.dod.n))return;let r=40,a=n.dod||(n.dod=Object.assign(Object.create(n),{P:new Float32Array(3*r),N:new Float32Array(3*r),n:0,nPrz:0,k:0})),o=a.k++%r;if(a.n<r)a.n=Math.max(a.n,o+1);else for(let l=0;l<6&&[...this.napisy.m.values()].some(h=>h.n===n.nr&&h.cel&&h.s===Ai+o);l++)o=a.k++%r;for(let l=0;l<3;l++)a.P[3*o+l]=t[l],a.N[3*o+l]=-e[l]},skosO(n,t){let e=n.N,i=this.K.F;return e?wn(-.5,.12,e[3*t]*i[0]+e[3*t+1]*i[1]+e[3*t+2]*i[2]):0},odkMozna(n){if(!this.odkG||n.pusta||(this.pl==="k"?Ex:Tx).test(n.id))return!1;if(this.wyb){let i=this.rola[n.nr];return(!i||i===9)&&!!this.odkS&&this.odkS.has(n.id)&&!(n.plec&&n.plec!==this.pl)&&(this.wyb.str==="S"||n.str==="S"||n.str===this.wyb.str)}if(!n.odw||n.plec&&n.plec!==this.pl)return!1;let t=(this.A.D[n.id]||{}).r,e=this.okol;return n.br&&!n.lt&&this.scU&&this.scU.test(n.id)?!1:e&&e!=="calosc"?this.wOkol(t,e):t!=="otrzewna"},odkWartosc(n,t){let[e,i]=this.K.wolne(),s=t/Math.min(e,i),r=n.br&&!n.lt&&this.wz[n.nr]>.5;return .82*(n.odw||n.odi)-(r?0:(1-this.odkG)*74)+(s<.07?(s-.07)*(n.pier?160:420):8*wn(.07,.3,s))-46*wn(.75,2.4,s)-(this.A.k==="p"&&this.plachta(n)?44*wn(.9,1.5,s):0)},modelOtwarty(n){let t=this.A,e=n&&t.sceny[n];if(!t.odk||!e||!e.pokaz||!e.pokaz.length)return null;let i=t.modele||(t.modele=new Map);if(i.has(n))return i.get(n);let s=new Set(e.pokaz),r=new Set;for(let a of t.poId.keys()){if(!t.poId.get(a).some(c=>{let u=t.E[c];return u.lt||u.lin||u.pier}))continue;let o=a;for(;o&&!t.sceny[o];)o=(t.D[o]||{}).od;let l=o&&t.sceny[o].pokaz;if(!l||!l.length)continue;let h=0;for(let c of l)s.has(c)&&h++;h/(s.size+l.length-h)>=.55&&!s.has(a)&&r.add(a)}return i.set(n,r),r},odkUstaw(n){let t=new Map,[e,i]=this.K.wolne(),s=Math.min(e,i);if(n&&this.odkG)for(let o of n)for(let l of this.A.poId.get(o.id)||[]){let h=this.A.E[l];if(!this.odkMozna(h)||h.br&&!h.lt&&this.widacO(h)||o.str!=="S"&&h.str!=="S"&&h.str!==o.str)continue;let c=2*h.b[3]*this.K.skala/s;t.set(l,h.br&&h.lt?/^(jama|przewod|zatoka)$/.test(h.br.bar)?.34:bc.test(h.br.bar)&&this.maNosny(h)?+(.5-.5*wn(.14,.4,c)).toFixed(2):(this.A.D[h.id]||{}).r==="otrzewna"?+(.92-.6*wn(.16,.5,c)).toFixed(2):h.br.bar==="obszar"?+(.92-.4*wn(.16,.45,c)).toFixed(2):.92:1)}let r=this.odkW,a=!r||r.size!==t.size;if(!a){for(let[o,l]of t)if(!r.has(o)||Math.abs(r.get(o)-l)>.06){a=!0;break}}a&&(this.odkW=t,this.rosnie=!0,this.zadanie())}};var he=(n,t,e)=>Math.min(e,Math.max(t,n)),Ei=(n,t,e)=>(e=he((e-n)/(t-n),0,1),e*e*(3-2*e)),Mc=(n,t,e,i)=>{let s=1e9,r=-1e9,a=1e9,o=-1e9;for(let l of n){let h=l[0]-i[0],c=l[1]-i[1],u=l[2]-i[2],m=h*t[0]+c*t[1]+u*t[2],g=-(h*e[0]+c*e[1]+u*e[2]);m<s&&(s=m),m>r&&(r=m),g<a&&(a=g),g>o&&(o=g)}return[s,r,a,o]},Po=(n,t,e,i,s,r)=>{let a=he(n,-r*i,r*i),o=a+t*s,l=a+e*s,h=.45*i;return l-o<=2*h&&(l>h?a-=l-h:o<-h&&(a-=o+h)),he(a,-.36*i,.36*i)};dd(sr);var bn={nos:[[0,-146,1499],-90,0,122,112],krtan:[[0,-107,1408],32,6,96,96],tchawica:[[2,-95,1318],0,3,190,230],pluca:[[2,-110,1228],0,3,330,330],oplucna:[[2,-110,1210],0,3,360,370],srodpiersie:[[2,-98,1240],70,4,236,270],usta:[[0,-146,1452],-90,2,128,124],gardlo:[[0,-92,1432],-90,2,118,168],przelyk:[[4,-96,1262],20,3,210,320],zoladek:[[34,-128,1098],4,4,236,220],jelita:[[0,-120,985],0,3,300,330],watroba:[[-16,-112,1108],0,4,270,220],otrzewna:[[4,-120,1020],0,4,320,400],odbytnica:[[0,-52,838],-38,4,150,178],calosc:null,glowa:[[4,-88,1492],32,4,330,400],kg:[[285,-78,1050],14,4,420,860],klatka:[[4,-168,1228],0,3,420,420],brzuch:[[0,-72,1020],0,3,360,380],miednica:[[0,-122,848],0,6,350,300],kd:[[105,-70,395],16,4,380,960]},vd=(n,t)=>{let e=uo(n,t);return t==="t"?{...e,tlum:n==="noc"?"#d85a4e":"#d0665b",tlumMoc:.92}:t==="z"?{...e,tlum:n==="noc"?"#4a6fb8":"#6f8fc9",tlumMoc:.92}:e},Io=async n=>{let t=await fetch(n);if(!t.ok)throw Object.assign(new Error("Nie uda\u0142o si\u0119 wczyta\u0107: "+n),{kod:"dane"});return t.json()},ws=class{constructor(t,e,i){if(this.el=t,this.o=e,this.na=e.na||{},this.bez=matchMedia("(prefers-reduced-motion: reduce)").matches,t.classList.add("a3d"),!document.getElementById("a3d-css")){let r=document.createElement("style");r.id="a3d-css",r.textContent=Mu,document.head.append(r)}let s;try{s=this.R=new ao({antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(r){throw Object.assign(new Error("Ta przegl\u0105darka nie potrafi pokaza\u0107 modelu 3D (brak WebGL 2)."),{kod:"brak-webgl",powod:r})}s.autoClear=!1,s.toneMapping=Hs,s.info.autoReset=!1,t.prepend(s.domElement),this.socz=new fo,this.zas=new Map,this.wstaw(i,e.drzewo,e.uklad||"t"),this.nazwaF=e.nazwa||(r=>this.A.D[r]&&this.A.D[r].n||r),this.numF=e.numer||null,this.K=new _o(t,{zadanie:()=>this.zadanie(),klik:(r,a,o,l,h)=>this.klik(r,a,o,l,h),najazd:(r,a)=>this.najazdNa(r,a),poczatek:()=>{this.oglPocz=!0,this.na.ruch&&this.na.ruch()},nacisk:r=>{let a=this.traf(r[0],r[1],22);a&&this.ustNaj(a.n,null)},oddal:()=>{let r=this.K,a=r.skala/2.3;r.lec(a<r.calosc()*1.12?{cel:vo.cel,skala:r.calosc()}:{skala:a},460)},lupa:(r,a)=>this.lupa(r,a),wlasny:()=>{this.trzymaOkol()||(this.okol=null)},punktPod:(r,a)=>this.punktPod(r,a),osObrotu:()=>this.osObrotu()}),this.K.bezRuchu=this.bez,this.tlo=new ko,this.C=new Ao(this.socz,e.motyw||"noc"),this.G=new To,this.napisy=new Co(t,this),this.dym=document.createElement("div"),this.dym.className="a3d-dym",t.append(this.dym),this.C.uklad(this.ukl,this.A.poId.has("pien-plucny"),this.A.poId.has("z-glowna-gorna")),this.rozw=!1,this.pl=e.plec||"m",this.C.plec=this.pl,this.diskS=0,this.brud=!0,this.klatek=0,this.jakosc=0,this.czasy=[],this.fr=new Ji,this.mx=new be,this.oN=null,this.ost3=[0,0,0],this.ustMotyw(e.motyw||"noc"),this.rozmiar(),this.progi(!0),s.domElement.addEventListener("webglcontextlost",this.fUtr=r=>{r.preventDefault(),this.utr=!0,clearTimeout(this.tUtr),this.tUtr=setTimeout(()=>this.utr&&!this.graSp&&this.blad(Object.assign(new Error("Karta graficzna przerwa\u0142a rysowanie modelu 3D."),{kod:"utrata"})),2500)}),s.domElement.addEventListener("webglcontextrestored",this.fWr=()=>{this.utr=!1,clearTimeout(this.tUtr),this.rozmiar(),this.rury.wyslij(),this.zadanie()}),typeof ResizeObserver=="function"&&(this.ob=new ResizeObserver(()=>this.rozmiar()),this.ob.observe(t)),this.fWid=()=>{document.hidden||this.zadanie()},document.addEventListener("visibilitychange",this.fWid),e.stan?this.ustaw(e.stan):e.wejscie!==!1&&!this.bez&&(this.wejscie={t:0},this.K.az=-34,this.K.lnS-=.1,this.K.licz()),this.zadanie()}zbuduj(t,e,i){let s=performance.now(),r=Object.assign(vu(e,i,this.o.tylko&&this.o.tylko[t]),{k:t}),a=new go(r,this.socz),o=h=>{let c=new Ae;return c.matrixWorldAutoUpdate=!1,c.add(h),c},l={A:r,rury:a,s:[a.rury,a.tlum,a.duch,a.posw].map(o),ms:Math.round(performance.now()-s)};return this.zas.set(t,l),l}wstaw(t,e,i){let s=this.zas.get(i)||this.zbuduj(i,t,e);this.ukl=i,this.el.classList.toggle("uz",i==="z"),this.el.classList.toggle("uo",i==="o"),this.el.classList.toggle("up",i==="p"),this.czekaO=null,this.scT=this.scU=this.scP=this.scS=this.scOk=null,this.odkW=null,this.odkG=0,this.tnO&&(this.tnO.cel=0),s.rury.u.uImpS.value.set(...i==="o"?[900,7e3]:[160,9e3]),this.A=s.A,this.rury=s.rury,s.rury.u.uKier.value=i==="z"||i==="p"?-1:1,[this.sR,this.sT,this.sD,this.sP]=s.s,this.czasBud=s.ms;let r=this.N=this.A.E.length;for(let a of["wz","wzC","przyg","wyr","naj","zlo"])this[a]=new Float32Array(r);for(let a of["rola","zlC","wyrJest"])this[a]=new Uint8Array(r);for(let a=0;a<r;a++){for(let o=0;o<4;o++)this.rury.ust(a,0,o,0);this.rury.ust(a,1,1,-1),this.rury.ust(a,1,3,0)}this.rury.wyslij(),this.numery=new Map,[...this.A.poId.keys()].forEach((a,o)=>this.numery.set(a,o+1)),this.wyb=null,this.krazki=[],this.imp=null,this.najN=-1,this.najZ=null,this.najK="",this.wzS=null,this.lup&&this.lupa(null)}async uklad(t,e={}){if(!t||t===this.ukl&&!this.org)return this.ukl;this.org&&t===this.ukl&&(this.orgKoniec(),this.ukl="");let i=this.uNr=(this.uNr||0)+1,s=null;return!this.zas.has(t)&&(s=await e.dane,typeof s=="string"&&(s=await Io(s)),s=await ys(s),!s||!Array.isArray(s.e))||this.koniec||i!==this.uNr||(s&&this.zbuduj(t,s,e.drzewo),this.org&&this.orgKoniec(),this.rozkl&&this.rozkladKoniec(),this.scOk&&this.scenaOkolicy(null),this.wyb&&this.wybierz(null),this.podswietl(null),this.obok(null),this.koniecWejscia(),!this.bez&&this.klatek&&await new Promise(r=>{this.wejscie={t:0,T:460,kier:-1,ok:r},this.napisy.trzeba=!0,this.zadanie()}),this.koniec||i!==this.uNr)?!1:(e.nazwa&&(this.nazwaF=e.nazwa),e.numer&&(this.numF=e.numer),this.wejscie=null,this.wejF=null,this.napisy.wyczysc(),this.wstaw(s,e.drzewo,t),this.C.uklad(t,this.A.poId.has("pien-plucny"),this.A.poId.has("z-glowna-gorna")),this.C.oczy=!1,this.A.odd&&this.wczytajOdd(),this.barwy(this.mNazwa,this.mNazwa,0),this.progi(this.bez),this.bez||(this.wejscie={t:0,T:1500}),this.mOst=null,this.gotGl=!1,this.napisy.trzeba=!0,this.brud=!0,this.zadanie(),t)}krokWejscia(t){let e=this.wejscie;if(!e||e.stoi)return!1;if(e.kier===-1){e.t+=t;let a=Math.min(1,e.t/e.T);return this.wejF=Math.pow(1-a,1.5)*1900,a>=1&&(e.stoi=!0,e.ok()),!0}if(this.wyb||this.K.pal.size&&!e.T)return this.koniecWejscia();!e.t&&!e.T&&this.K.lec({az:0,el:0,cel:vo.cel,skala:this.K.calosc()},2300),e.t+=t;let i=e.T||2300,s=Math.min(1,e.t/i),r=(1-Math.pow(1-s,1.7))*1900;return s>=1?this.koniecWejscia():(this.wejF=r,!0)}koniecWejscia(){return this.wejscie&&(this.wejscie.ok&&this.wejscie.ok(),this.wejscie=null,this.wejF=null,this.rosnie=!0,this.napisy.trzeba=!0,this.brud=!0),!0}blad(t){this.na.blad?this.na.blad(t):console.error(t)}nazwa(t,e){return this.A.odk&&!this.org&&(!this.wyb||this.odkS&&this.odkS.has(t)&&this.wyb.id!==t)&&this.A.odk.n[t]||this.nazwaF(t,e)}rozkoduj(t){return ys(t)}numer(t,e){return this.numF?this.numF(t,e):this.numery.get(t)}async wczytajCialo(t){if(!t)return;t=t.replace(/\/?$/,"/");let e;try{e=await this.plik(t,"spis.json")}catch(o){this.blad(o);return}let i=e.paczki||e,s=(Array.isArray(i)?i:Object.entries(i).map(([o,l])=>({...l,n:o}))).map(o=>typeof o=="string"?{n:o}:o);this.adresC=t;let r=o=>o.n||o.nazwa||"";this.odloz=s.filter(o=>r(o)==="zyly").map(o=>({...o,adres:t}));let a=s.filter(o=>r(o)!=="zyly"&&!/^(odd|pok)-/.test(r(o)));this.A.odd?(await this.wczytajPaczki(a.slice(0,1),t),this.wczytajOdd(),await this.wczytajPaczki(a.slice(1),t)):await this.wczytajPaczki(a,t)}async plik(t,e){let i=this.o.wstepne&&this.o.wstepne[e];if(i){this.o.wstepne[e]=null;try{return await i}catch{}}return Io(t+e)}async wczytajPaczki(t,e){let i=this.C.paczki.length?1:0,s=i;for(let r of t){if(this.koniec)return;let a=r.n||r.nazwa||r.id||r.pak||r.plik;try{let o=await this.plik(e,r.plik||a+".json");if(this.koniec)return;let l=await sr(o);if(this.koniec)return;let h=this.C.dodaj(l,a);if(await this.skompiluj(h),this.koniec)return;!i&&this.bez&&this.C.krok(0,!0),i++,this.brud=!0,this.gotGl=!1,this.zadanie(),this.wyb&&this.C.przelicz(),this.na.gotowe&&this.na.gotowe(a,i-s,t.length)}catch(o){this.blad(Object.assign(o,{kod:o.kod||"dane"}))}await new Promise(o=>setTimeout(o,30))}}async skompiluj(t){let{R:e,C:i,K:s}=this;try{e.compileAsync&&await Promise.race([Promise.all([e.compileAsync(i.pelne,s.kam),e.compileAsync(i.szklo,s.kam),e.compileAsync(i.skora,s.kam)]),new Promise(r=>setTimeout(r,4e3))])}catch{}t.gotowe=!0,i.zmiana=!0,this.brud=!0}rozmiar(){if(this.koniec||this.graSp)return;let t=this.el.clientWidth||1,e=this.el.clientHeight||1,i=Math.min(window.devicePixelRatio||1,2);t===this.K.W&&e===this.K.H&&i===this.dprM||(this.dprM=i,this.K.rozmiar(t,e),this.R.setPixelRatio(i),this.R.setSize(t,e,!1),this.dpr=i,this.socz.rozmiar(t,e,i),this.G.rozmiar(t,e),this.napisy.rozmiar(t,e,i),this.napisy.trzeba=!0,this.brud=!0,this.gotGl=!1,this.odnowR(),this.zadanie())}ustDpr(t){Math.abs(t-this.dpr)<.01||(this.dpr=t,this.R.setPixelRatio(t),this.socz.u.uSoczE.value.set(Math.floor(this.K.W*t),Math.floor(this.K.H*t)),this.brud=!0)}ustMotyw(t){let e=this.mNazwa,i=ho[t]?t:"noc";this.mNazwa=i,this.mot=ho[i],this.el.classList.toggle("noc",i==="noc"),this.el.classList.toggle("dzien",i==="dzien"),this.mPrz=e&&e!==i&&!this.bez&&this.klatek?{a:e,b:i,t:0}:null,this.barwy(this.mPrz?e:i,i,0),this.napisy.trzeba=!0,this.zadanie()}barwy(t,e,i){let s=this.o.barwy||{},r={...uo(t,this.ukl),...s[t]},a={...uo(e,this.ukl),...s[e]};if(this.rury.motyw(r,a,i),this.ob2){let l=this.ob2.k;this.ob2.z.rury.motyw(vd(t,l),vd(e,l),i)}this.tlo.motyw(r,a,i),this.C.motyw(t,e,i);let o=l=>l==="noc"?.34:.42;this.socz.u.uSzklo.value=o(t)+(o(e)-o(t))*i,this.brud=!0}krokMotywu(t){let e=this.mPrz;return e?(e.t=Math.min(1,e.t+t/420),e.t>=1?(this.mPrz=null,this.barwy(e.b,e.b,0)):this.barwy(e.a,e.b,Ei(0,1,e.t)),!0):!1}odsun(t,e){let i=this.K,{E:s,kolej:r}=t,a=i.cel,[o,l]=i.wolne(i.marB),h=i.skala/(Math.min(o,l)/2),c=t.ods||(t.ods=new Float32Array(s.length)),u=Math.log(e==="z"?1.3:e==="t"?1.08:1)+Math.log(he(.4/i.calosc(),1,1.16));this.celO=[a[0],a[1],a[2]],c.fill(9);for(let m=r.length-1;m>=0;m--){let g=r[m],d=s[g],y=Math.max(0,Math.hypot(d.b[0]-a[0],d.b[1]-a[1],d.b[2]-a[2])-d.b[3]*.45)*h,f=Math.min(c[g],u+he((y-.62)*.8,0,.95));c[g]=f,d.rod>=0&&f<c[d.rod]&&(c[d.rod]=f)}return c}odjechal(){let t=this.celO,e=this.K.cel;return!t||Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])*this.K.skala>22}progi(t){this.scOk&&!this.wyb&&this.K.m<1.5&&!this.K.lot&&this.scenaOkolicy(null),this.krokOdkryj();let e=this.odkW&&this.odkW.size?this.odkW:null;this.A.odd&&(this.okO=this.okolicaO(),this.A.zost&&this.dociagnij());let{E:i,kolej:s}=this.A,r=Math.log(Math.max(.01,this.K.m)),a=this.wyb&&!this.rozw?.95:0,o=this.wyb&&!this.rozw?this.C.bezOk:null,l=this.odsun(this.A,this.ukl),h=this.wyb&&this.wzS;for(let c of s){let u=i[c],m=this.rola[c],g=this.rozw||u.m0<=0||m||this.zlC[c]?1:he((r-a-l[c]-u.l0)*u.lk,0,1);if(this.A.odd&&(!m&&!this.zlC[c]&&this.najN!==c&&!this.widacO(u)||this.scU&&!this.zlC[c]&&(m!==5||this.scWl)&&this.scU.test(u.id))&&(g=0),this.scP&&u.br&&this.A.k==="p"&&this.scP.has(u.br.ob)&&(g=1),e&&e.has(c)&&(g=1),this.org&&(g=this.org.zb.has(c)||m?1:0),this.org&&g&&this.org.blisko&&this.org.blisko.has(c)&&!this.zlC[c]&&(g=he((r-Math.log(this.org.m0)-.16)/.22,0,1)),(u.pusta||this.graP&&!u.br&&!this.wPrzewodzie(u))&&(g=0),u.plec&&u.plec!==this.pl&&(g=0),o&&(!m||m===2)&&o.includes(u.okol)&&(g=0),h&&g<h[c]&&(g=Math.max(g,Math.min(h[c],r>=this.lmS-.03?1:he((r-l[c]-u.l0)*u.lk,0,1)))),g>0&&u.rod>=0&&!(u.m0<=0)){let d=this.wz[u.rod];!t&&d<u.ul-.015&&(g=0)}this.wzC[c]=g,t&&(this.wz[c]=g,this.rury.ust(c,0,0,g*g*(3-2*g)))}t&&this.rury.wyslij(),this.A.odd&&this.kryciaO()}krokStanu(t){let e=this.org,i=this.N,s=this.rury,r=this.rozkl?this.rozkl.zbior:null,a=this.bez,o=a?1:1-Math.exp(-t/135),l=a?1:1-Math.exp(-t/105),h=t/430,c=!!this.wyb,u=c||!!e,m=this.wejscie?this.wejF||0:null,g=!1;for(let d=0;d<i;d++){let y=this.wzC[d],f=this.wz[d];if(m!=null){let x=this.A.E[d];y=Math.min(y,he((m-x.d0)/x.dl,0,1)),f=y,this.wz[d]!==f&&(this.wz[d]=f,s.ust(d,0,0,f),g=!0)}if(f!==y){let x=(y-f)*o;a||(x=he(x,-h,h)),f+=x,Math.abs(y-f)<.002&&(f=y),this.wz[d]=f,s.ust(d,0,0,r&&r.has(d)?0:f*f*(3-2*f)),g=!0}let p=this.rola[d],_=Math.fround(u&&(p<4||p>=7)&&!this.zlC[d]?p===7?.74:p===10?.66:e&&p<4&&p>1?c?.66:.52:p===3?.3:p===2?.12:this.najN===d?.45:1:0),S=Math.fround(p===5?1:p===4?.5:p===6?.3:p===2?.22:p===10?.16:0),M=this.zlC[d],v=this.najN===d||this.najZ&&this.najZ.has(d)?1:0,w=this.przyg[d];w!==_&&(w+=(_-w)*l,Math.abs(_-w)<.01&&(w=_),this.przyg[d]=w,s.ust(d,0,1,w),g=!0),w=this.wyr[d],w!==S&&(w+=(S-w)*l,Math.abs(S-w)<.01&&(w=S),this.wyr[d]=w,s.ust(d,0,2,w),g=!0),w=this.naj[d],w!==v&&(w+=(v-w)*(a?1:1-Math.exp(-t/60)),Math.abs(v-w)<.01&&(w=v),this.naj[d]=w,s.ust(d,0,3,w),g=!0),w=this.zlo[d],w!==M&&(w+=(M-w)*l,Math.abs(M-w)<.01&&(w=M),this.zlo[d]=w,s.ust(d,1,3,w),g=!0),this.wyrJest[d]=this.wyr[d]>.3||this.naj[d]>.02||this.zlo[d]>.02?1:0}return g&&s.wyslij(),g}krokImpulsu(t){let e=this.imp,i=this.rury.u;if(!e)return i.uImpM.value=0,this.C.blask(null),!1;e.t+=t;let s=e.t/e.T,r=Math.floor(s);if(r>=e.razy)return this.imp=null,i.uImpM.value=0,this.C.blask(null),!0;let a=i.uKier.value<0;if(i.uImp.value=a?e.dl+60-(s-r)*(e.dl+420):-60+(s-r)*(e.dl+420),i.uImpM.value=Ei(0,.06,s-r)*(r===e.razy-1?1-.3*(s-r):1),e.oddech){let o=r%2,l=s-r,h=.5-.5*Math.cos(Math.PI*l);return i.uImp.value=-160+(o?1-h:h)*(e.dl+320),i.uImpM.value=.38*Ei(0,.12,l)*(1-Ei(.86,1,l))*(r>=2?.72:1),!0}if(e.blysk)for(let[o,l,h]of e.blysk){let c=(i.uImp.value-l)/h;this.C.blask(o,i.uImpM.value*(c>0===a?Math.exp(-c*c):Math.exp(-c*c*.16)))}return!0}ukryte(t){return!!(this.rozkl&&this.rozkl.ukryte(t))}priorytet(t){let e=this.A.E[t],i=this.rola[t];if(this.org&&this.org.gal.has(e.id)&&!this.zlC[t]&&this.najN!==t&&(i===4||i===10)&&!this.galazkiP())return-1;if(this.org&&!this.wyb)return this.zlC[t]||this.najN===t?700:i===4?520-(this.org.kol.get(e.id)||0)*3-e.cz*.5:i===2&&e.p<2?this.napisy.zak?-1:250-e.gl:-1;if(this.org&&i===10)return this.zlC[t]||this.najN===t?700:this.napisy.zak?-1:210;if(this.A.odd){let s=e.wag||0;return this.wyb&&this.odkG&&(!i||i===9)&&this.odkMozna(e)?312:this.wyb?i===5?this.wyb.grupa?(this.wyb.nry.length>12?360:640)+s:1e3:this.zlC[t]||this.najN===t?700:i===4?520+s-(e.kol>7&&e.kol<12?60:0):i===3?390:i===9?this.napisy.zak?-1:240+s:-1:this.zlC[t]?700:this.odkG&&e.odw?40+e.odw*.5:(this.odkG?this.okol&&this.okol!=="calosc"&&!this.wOkol((this.A.D[e.id]||{}).r,this.okol)?.2:.6:1)*[0,62,46,32,20][e.p]-(e.kol>7?14:0)+(e.br&&!e.lt?6:0)+s*.7}return this.wyb?i===5?1e3:this.zlC[t]||this.najN===t?700:i===4?520-e.ul*20:i===3?390:i===6?this.napisy.zak?-1:300:i===7?200:-1:this.zlC[t]?700:[0,62,46,32,20][e.p]}zaslon(t,e){return this.G.w_(t[0],t[1])<t[2]-e-3.5}krokSoczewki(t){let e=this.K,[i,s]=e.wolne(),r=Math.min(i,s),a=this.bez,o=[],l=!1;{let g=this.C.uSk.value;g.x=1-.86*Ei(1.5,4.2,e.m),g.y=.93*(1-Ei(.02,.25,this.C.gl))*(1-.25*Ei(2,5,e.m))}{let g=this.krazki.some(d=>d.sila>.01);this.C.kosciCale(this.wyb?!!this.C.kc||this.diskS<.04:g&&!!this.C.kc)}let h=Ei(1.75,3.3,e.m)*(this.wyb||this.C.kc?0:1)*(this.ognT?1:0)*(this.A.odd||this.org?0:1)*(this.C.gl>.97?0:1)*(this.rozkl?0:1),c=h-this.diskS;Math.abs(c)>.002?(this.diskS+=c*(a?1:1-Math.exp(-t/160)),l=!0):this.diskS=h,this.diskS>.01&&o.push({x:e.cel[0],y:e.cel[1],z:e.cel[2],R:r*(.3+.05*Ei(3,9,e.m)),zapas:7/Math.max(1,e.m*.35)+1.5,sila:this.diskS});let u=e.skala,m=9+27*u;for(let g of this.krazki){let d=(this.wyb&&!this.C.kc?0:g.cel)-g.sila;this.wyb&&!this.C.kc&&(l=!0),Math.abs(d)>.003?(g.sila+=a?d:he(d*(1-Math.exp(-t/190)),-t/260,t/520),l=!0):g.sila=g.cel;let y=g.sila*g.sila*(3-2*g.sila);for(let f of g.L)o.push({x:f.x,y:f.y,z:f.z,zapas:f.zapas,R:Math.min(f.R0,m)+f.r*1.25*u,sila:y})}return this.krazki=this.krazki.filter(g=>g.cel||g.sila>.004),this.socz.ustaw(o),l}korytarz(){for(let l of this.krazki)l.cel=0;if(!this.wyb||this.C.bezSocz||this.A.odd)return;let t=[],e=[0,0,0,0],i=this.K,s=this.A.E,r=Math.max(.2,this.skalaCel||i.skala),a=(l,h,c,u)=>{let m=s[l],g=Math.max(3,(c-h)/60,u/3/r);for(let d=h;d<=c+.01;d+=g)we(m,d,e),t.push({x:e[0],y:e[1],z:e[2],R0:u,r:e[3],zapas:e[3]+1.6})},o=he(Math.min(...i.wolne())*.085,30,74);for(let l of this.wyb.nry)a(l,0,s[l].dl,o);for(let l of this.wyb.gal)a(l,0,Math.min(s[l].dl,Math.max(30,s[l].dl*.55)),o*.62);for(;t.length>190;)for(let l=t.length-1;l>0;l-=2)t.splice(l,1);this.krazki.push({sila:0,cel:1,L:t})}traf(t,e,i,s){let r=this.K,a=this.A.E,o=this.oT||(this.oT=[0,0,0]),l=null,h=-1e9;for(let c of a){let u=c.nr,m=this.wz[u];if(m<.25||c.br||this.ukryte(u))continue;r.rzut(c.b[0],c.b[1],c.b[2],o);let g=r.f/Math.max(1,o[2]);if(o[2]<r.near||Math.hypot(o[0]-t,o[1]-e)>c.b[3]*g*1.05+i+6)continue;let d=0,y=0,f=0,p=1e9,_=0,S=0,M=0,v=c.dl*m;for(let k=0;k<c.n&&!(c.s[k]>v&&k);k++){if(r.rzut(c.P[3*k],c.P[3*k+1],c.P[3*k+2],o),k){let z=o[0]-d,E=o[1]-y,C=z*z+E*E,P=C>1e-6?he(((t-d)*z+(e-y)*E)/C,0,1):0,U=Math.hypot(d+z*P-t,y+E*P-e),B=f+(o[2]-f)*P,X=Math.max(1.2,c.r[k]*r.f/Math.max(1,B));U-X<p&&(p=U-X,_=c.s[k-1]+(c.s[k]-c.s[k-1])*P,S=B,M=c.r[k])}d=o[0],y=o[1],f=o[2]}if(p>i)continue;let w=Math.max(0,p),x=this.zaslon([t,e,S],M),b=-w*1.6-(x?7:0)-S*.02*(s||1)-(this.wyb&&this.przyg[u]>.6?6:0)+(c.rs<1.2?1.2:0);b>h&&(h=b,l={n:u,s:_,d:w,z:S,zasl:x})}if(this.A.odd&&!this.rozkl){let c=this.trafBryle(t,e);if(c&&(!l||!(l.d<=Math.min(5,i)&&(c.szklo||l.z<c.z+2.5)&&!(this.wyb&&this.rola[c.n]&&!this.rola[l.n]))))return c}return l}punktPod(t,e){let i=this.K,s=this.traf(t,e,26);if(this.ognT=!!s,s)return i.zEkranu(t,e,s.z);let r=this.gotGl?this.G.w_(t,e):1/0;return isFinite(r)||(r=i.D),i.m<1.6&&(r=i.D+(r-i.D)*Ei(1,1.6,i.m)),i.zEkranu(t,e,r)}osObrotu(){let t=this.K,e=[0,-92,t.cel[2]];if(t.m<1.35)return e;let[i,s]=t.srodekEkranu(),r=null,a=[0,0,0];if(this.wyb){let h=Math.min(...t.wolne())*.38;for(let c of this.wyb.nry){let u=this.A.E[c];for(let m=0;m<u.n;m+=2){t.rzut(u.P[3*m],u.P[3*m+1],u.P[3*m+2],a);let g=Math.hypot(a[0]-i,a[1]-s);g<h&&(h=g,r=[u.P[3*m],u.P[3*m+1],u.P[3*m+2]])}}}if(!r){let l=this.traf(i,s,Math.min(...t.wolne())*.13);this.ognT=!!l,l&&(we(this.A.E[l.n],l.s,this.q4||(this.q4=[0,0,0,0])),r=this.q4.slice(0,3))}if(!r){let l=this.gotGl?this.G.w_(i,s):1/0;r=isFinite(l)?t.zEkranu(i,s,l+12):t.cel.slice()}let o=Ei(1.35,2.2,t.m);return r.map((l,h)=>e[h]+(l-e[h])*o)}klik(t,e,i,s,r){e==="touch"&&this.najN>=0&&this.ustNaj(-1);let a=s&&s.closest&&s.closest(".a3d-n"),o=null,l=null,h=null,c=!a&&!this.rozkl?this.napisy.kropka(t[0],t[1],e==="touch"?14:7):null;if(a)o=a.dataset.id,l=a.dataset.str;else if(c)o=c.id,l=c.str;else if(h=this.rozkl?this.rozkl.traf(t[0],t[1],e==="touch"?18:8):this.traf(t[0],t[1],e==="touch"?22:8),h){let u=this.A.E[h.n];o=u.id,l=u.str}if(clearTimeout(this.tKlik),i){let u=this.punktPod(t[0],t[1]);this.K.lec({cel:u,skala:Math.min(Math.exp(this.K.granice()[1]),this.K.skala*2.4)},620);return}if(!o&&this.rozkl&&this.rozkl.cel){this.rozklad(null);return}if(o){if(this.na.wybor&&this.na.wybor(o,l,a?"podpis":"cialo")===!1)return;this.wybierz(o,{str:l,miejsce:this.miejsce(h,o,l)})}else{if(e==="touch"&&this.wyb&&!this.rozkl&&(r||this.traf(t[0],t[1],38)))return;this.tKlik=setTimeout(()=>{this.koniec||this.na.wybor&&this.na.wybor(null,null,"tlo")===!1||this.wybierz(null)},e==="touch"?0:330)}}miejsce(t,e,i){let s=t&&t.n,r=t&&t.s;if(!t){let l=this.napisy.m.get(e+"|"+i);if(!l||l.n==null)return null;s=l.n,r=l.s}let a=this.A.E[s];if(!a||a.pusta)return null;if(a.br){let l=3*he(Math.round(r||0),0,a.n-1);return{n:s,p:t&&t.pt?t.pt.slice():[a.P[l],a.P[l+1],a.P[l+2]],r:0}}if(!a.r||!(a.dl>0))return null;let o=[0,0,0,0];return we(a,he(r||0,0,a.dl),o),{n:s,p:o.slice(0,3),r:o[3]}}lupa(t,e){let i=this.lup;if(!t){if(!i)return;if(this.lup=null,i.e.remove(),this.ustNaj(-1),e&&i.n>=0){let g=this.A.E[i.n];if(this.na.wybor&&this.na.wybor(g.id,g.str,"lupa")===!1)return;this.wybierz(g.id,{str:g.str,miejsce:this.miejsce(i.t,g.id,g.str)})}return}if(this.rozkl||this.wejscie)return!1;if(!i){let g=document.createElement("div"),d=document.createElement("canvas"),y=document.createElement("b");g.className="a3d-lupa",g.append(d,y),this.el.append(g);let f=148,p=Math.min(3,window.devicePixelRatio||1);d.width=d.height=Math.round(f*p),i=this.lup={e:g,c:d,b:y,S:f,d:p,n:-1,x:0,y:0,k:2.3},this.dym.classList.remove("w")}i.x=t[0],i.y=t[1];let s=i.t=this.traf(t[0],t[1],13),r=s?s.n:-1;if(r!==i.n||!i.b.textContent){i.n=r,this.ustNaj(r,null);let g=r>=0?this.A.E[r]:null;i.b.textContent=g?this.napisy.zak&&this.napisy.zak(g.id,g.str)?"?":this.nazwa(g.id,g.str):"przesu\u0144 palec na naczynie",i.e.classList.toggle("jest",!!g)}let{W:a,H:o}=this.K,l=i.S,h=i.b.offsetWidth,c=t[1]-l-62>4,u=he(t[0]-l/2,6,a-l-6),m=c?t[1]-l-62:he(t[1]-l/2,6,o-l-40);return i.e.style.transform=`translate(${c?u:t[0]<a/2?Math.min(a-l-6,t[0]+58):Math.max(6,t[0]-l-58)}px,${m}px)`,this.brud=!0,this.zadanie(),!0}rysujLupe(){let t=this.lup,e=t.c.getContext("2d"),i=this.R.domElement,s=i.width/this.K.W,r=t.S/t.k,a=t.c.width;e.fillStyle=this.mNazwa==="dzien"?"#f6ecdd":"#1d1311",e.fillRect(0,0,a,a),e.imageSmoothingQuality="high",e.drawImage(i,(t.x-r/2)*s,(t.y-r/2)*s,r*s,r*s,0,0,a,a),e.strokeStyle=this.mNazwa==="dzien"?"#3d2b20":"#fff3e2",e.lineWidth=1.5*t.d,e.beginPath(),e.arc(a/2,a/2,7*t.d,0,7),e.stroke()}najazdNa(t,e){if(!t){this.ustNaj(-1),this.rozkl&&this.rozkl.najedz(-1);return}if(this.K.wRuchu())return;if(this.rozkl){let r=this.rozkl.traf(t[0],t[1],7);this.rozkl.najedz(r?r.k:-1),this.ustNaj(r?r.n:-1,null);return}let i=e&&e.target&&e.target.closest&&e.target.closest(".a3d-n"),s=-1;if(i){let r=ti(this.A,i.dataset.id,i.dataset.str,this.pl);s=r.nry.length?r.nry[0]:-1}else{let r=this.napisy.kropka(t[0],t[1],7),a=r&&ti(this.A,r.id,r.str,this.pl),o=a&&a.nry.length?{n:a.nry[0]}:this.traf(t[0],t[1],7);s=o?o.n:-1}this.ustNaj(s,i?null:t)}ustNaj(t,e){if(t!==this.najN){this.najN=t,this.A.odd&&(this.rosnie=!0);let i=t>=0?this.A.E[t]:null;this.najZ=i?new Set(ti(this.A,i.id,i.str,this.pl).nry):null,this.el.classList.toggle("nad",t>=0);let s=i?i.id+"|"+i.str:"";s!==this.najK&&(this.najK=s,this.na.najazd&&this.na.najazd(i?i.id:null,i?i.str:null)),this.zadanie()}if(t>=0&&e){let i=this.A.E[t],s=this.napisy.m.get(i.id+"|"+i.str),r=this.napisy.zak&&this.napisy.zak(i.id,i.str);if(s&&s.cel&&this.napisy.tryb===!0)this.dym.classList.remove("w");else{this.dym.textContent=r?"?":this.nazwa(i.id,i.str),this.dym.classList.add("w");let a=this.dym.offsetWidth;this.dym.style.transform=`translate(${he(e[0]+14,4,this.K.W-a-6)}px,${he(e[1]-34,4,this.K.H-34)}px)`}}else this.dym.classList.remove("w")}kadruj(t,e,i){let s=this.K,r=this.A.E,a=[0,0,0,0],o=[0,0,0],l=[],h=i&&!r[i.n].splot?[i.n]:t;s.licz(),s.kotP=null;let c=(et,rt)=>{let yt=r[et],Pt=Math.max(2,Math.min(40,Math.ceil(rt/6)));for(let ft=0;ft<=Pt;ft++)we(yt,rt*ft/Pt,a),l.push([a[0],a[1],a[2],1])},u=0;for(let et of h)c(et,r[et].dl),u=Math.max(u,r[et].dl);let m=l.length;for(let et of e)(h.includes(r[et].rod)||!i)&&c(et,Math.min(r[et].dl,he(u*.12,4,22)));if(i)return this.kadrDotyk(l,i);let[g,d]=s.wolne(),y=Math.min(g,d),f=s.marC,p=(f.lewy+s.W-f.prawy)/2,_=(f.gora+s.H-f.dol)/2,S=Math.exp(s.granice()[1]),M=[0,0,0];for(let et=0;et<m;et++)for(let rt=0;rt<3;rt++)M[rt]+=l[et][rt]/m;s.rzut(M[0],M[1],M[2],o);let v=s.f/Math.max(1,o[2]),w=o[0]-p,x=o[1]-_,[b,k,z,E]=Mc(l,s.R,s.U,M),C=Math.max(4,k-b,E-z),P=2*Math.max(.12,...t.map(et=>r[et].r[r[et].r.length>>1])),[U,B]=this.C.widokSc||_c(this.A,t,l,r[t[0]],s.az),X=(et,rt)=>[-Math.sin(et)*Math.cos(rt),Math.cos(et)*Math.cos(rt),-Math.sin(rt)],I=Math.PI/180,D=X(U*I,B*I),L=D[0]*s.F[0]+D[1]*s.F[1]+D[2]*s.F[2],W=0;for(let et=0;et<m;et++)s.rzut(l[et][0],l[et][1],l[et][2],o),Math.abs(o[0]-p)<g*.5&&Math.abs(o[1]-_)<d*.5&&W++;if(!s.lot&&W>=m*.85&&L>.4&&C*v<=.98*Math.max(g,d)&&(C*v>=.4*y||P*v>=7.5)&&P*v>=2)return this.posun(Po(w,b,k,g,v,.3)-w,Po(x,z,E,d,v,.3)-x,v);let Z=U*I,V=B*I,J=[Math.cos(Z),Math.sin(Z),0],N=[-Math.sin(Z)*Math.sin(V),Math.cos(Z)*Math.sin(V),Math.cos(V)],[K,tt,ut,Q]=Mc(l,J,N,M),st=he(Math.min(.74*g/Math.max(6,tt-K),.74*d/Math.max(6,Q-ut),46/P),Math.min(s.calosc(),s.calosc(f)),S),kt=(K+tt)/2,H=(ut+Q)/2;return this.skalaCel=st,s.lec({az:U,el:B,cel:[0,1,2].map(et=>M[et]+J[et]*kt-N[et]*H),skala:st})}posun(t,e,i){let{R:s,U:r,cel:a,skala:o}=this.K,l=Math.hypot(t,e);return this.skalaCel=o,l<2?Promise.resolve(!0):this.K.lec({cel:a.map((h,c)=>h-(s[c]*t-r[c]*e)/i),skala:o},he(260+l*1.1,300,620))}kadrDotyk(t,e){let i=this.K,[s,r]=i.wolne(),a=Math.min(s,r),o=i.marC,l=e.p,h=[0,0,0];i.licz(),i.kotP=null,i.rzut(l[0],l[1],l[2],h);let c=h[0]-(o.lewy+i.W-o.prawy)/2,u=h[1]-(o.gora+i.H-o.dol)/2,m=i.f/Math.max(1,h[2]),{R:g,U:d}=i,[y,f,p,_]=Mc(t,g,d,l),S=Math.max(4,f-y,_-p),M=e.r?2*Math.max(.12,e.r):0;if(M?(S*m>=.45*a||M*m>=7.5)&&M*m>=2.2:S*m>=.32*a)return this.posun(Po(c,y,f,s,m,.25)-c,Po(u,p,_,r,m,.25)-u,m);let v=this.skalaCel=Math.min(Math.max(i.skala,m,M?Math.min(.64*a/S,he(10+M,12,26)/M):.64*a/S,M?3.2/M:0),Math.max(Math.exp(i.granice()[1]),i.skala)),w=(k,z,E)=>{let C=(z-k)*v<=.9*E?.3:.2;return he(-(k+z)/2*v,-C*E,C*E)},x=w(y,f,s),b=w(p,_,r);return i.lec({cel:l.map((k,z)=>k-g[z]*x/v+d[z]*b/v),skala:v})}wybierz(t,{str:e,lot:i=!0,miejsce:s}={}){if(this.org&&t!=null&&!this.org.jest(t))return!1;if(clearTimeout(this.tKlik),this.okol=null,t==null)return this.wzS=null,this.odkS=null,this.czekaO=null,this.A.odd&&(this.tnij(null),this.scU=this.scP=this.scS=this.scOk=null,this.C.scenaO(null),this.mOst=null),this.wyb&&(this.rozkl&&this.rozklad(null),this.wyb=null,this.oczy(null),this.rola.fill(0),this.imp=null,this.drogaZero(),this.org&&this.roleOrg(),this.korytarz(),this.napisy.trzeba=!0,this.zadanie()),!0;if(this.A.odd)return this.wybierzO(t,{str:e,lot:i,miejsce:s});let r=ti(this.A,t,e,this.pl);if(!r.nry.length)return!1;if(this.wyb&&this.wyb.id===t&&this.wyb.str===r.str)return i&&this.kadruj(r.nry,this.wyb.gal,s),this.zadanie(),!0;this.rozkl&&this.rozklad(null);let a=this.A.E,o=new Set(r.nry),l=sn[t]?sn[t].gal.flatMap(p=>(this.A.poId.get(p)||[]).filter(_=>!a[_].cz)):[];if(!sn[t])for(let p of r.nry)for(let _ of a[p].dz)!o.has(_)&&(!a[_].plec||a[_].plec===this.pl)&&(!this.org||this.org.wid.has(_))&&l.push(_);let h=l.slice();for(let p=0;p<l.length&&l.length<900;p++)for(let _ of a[l[p]].dz)a[_].id===a[l[p]].id&&(a[_].p<=3||a[_].splot)&&(!this.org||this.org.wid.has(_))&&!o.has(_)&&(!a[_].plec||a[_].plec===this.pl)&&l.push(_);this.wzS||(this.wzS=this.wzC.slice(),this.lmS=Math.log(Math.max(.01,this.K.m))),this.oczy(t,r.str),this.rola.fill(0);for(let p of l)if(a[p].ciag)for(let _ of a[p].dz)a[_].ul>.94&&!o.has(_)&&(!a[_].plec||a[_].plec===this.pl)&&(this.rola[_]=6);let c=r.nry.reduce((p,_)=>a[_].cz<a[p].cz?_:p,r.nry[0]),u=nr(this.A,c);for(let p of u)this.rola[p.nr]=2;a[c].rod>=0&&(this.rola[a[c].rod]=3);for(let p of l)this.rola[p]=4;for(let p of r.nry)this.rola[p]=5;for(let p of[...r.nry,...l])for(let _=a[p].rod,S=0;_>=0&&S<40&&!this.rola[_];_=a[_].rod,S++)this.rola[_]=8;this.org&&this.roleOrgW(r.nry);for(let p of this.C.tloN||[])for(let _ of this.A.poId.get(p)||[])(!this.rola[_]||this.rola[_]===8)&&(this.rola[_]=7);let m=[0,0,0,0];we(a[c],a[c].dl*.45,m),this.wyb={id:t,str:r.str,nry:r.nry,gal:l,gl:c,droga:u,srodek:s?s.p:m.slice(0,3)},this.drogaZero();let g=0;for(let p of u)this.rury.ust(p.nr,1,0,p.od),this.rury.ust(p.nr,1,1,p.do),g=p.od+p.do;let d=u[u.length-1].od,y=this.ukl==="z";for(let p of r.nry)p!==c&&(this.rury.ust(p,1,0,y?a[p].d0:d),y&&(g=Math.max(g,a[p].d0+a[p].dl)),this.rury.ust(p,1,1,a[p].dl));let f=g;for(let p of l)this.rury.ust(p,1,0,a[p].d0),this.rury.ust(p,1,1,a[p].dl),f=Math.max(f,a[p].d0+Math.min(a[p].dl,150));if(this.rury.wyslij(),this.imp=this.bez?null:{t:i?-350:0,T:he(900+f*1.15,1300,y?3e3:2600),razy:3,dl:f,blysk:y?this.blyski(u,t):null},this.skalaCel=null,i){let p=!s&&sn[t];if(p){let[_,S]=this.K.wolne();this.skalaCel=Math.min(_*.8/p.mm[0],S*.8/p.mm[1]),this.K.lec({az:p.widok[0],el:p.widok[1],cel:p.cel,skala:this.skalaCel})}else this.kadruj(r.nry,h,s)}return this.korytarz(),this.napisy.trzeba=!0,this.zadanie(),!0}blyski(t,e){let i=[[/^z-plucn/.test(e)?/^przedsionek-lewy/:/^przedsionek-prawy/,0,46]];return t.wrotna&&i.push([/^watroba/,this.A.wrotny.srodek,80]),i}oczy(t,e){if(this.A.odd||this.org)return;let i=!1;for(let s=t,r=0;s&&r<20;r++){if(/^(t-oczna|z-oczna-(gorna|dolna)|z-srodkowa-siatkowki)$/.test(s)){i=!0;break}s=this.A.D[s]&&this.A.D[s].od}this.C.narzadDla(t),this.C.scena(t,e||"S",t&&(this.A.D[t]||{}).r),i!==!!this.C.oczy&&(this.C.oczy=i,this.C.przelicz(),this.gotGl=!1)}drogaZero(){for(let t=0;t<this.N;t++)this.rury.ust(t,1,1,-1);this.rury.wyslij()}lotDo(t,e,i,s){let r=this.A.E,a=this.K,[o,l]=a.wolne(),h=[],c=[0,0,0,0],u=(I,D,L,W)=>{let Z=r[I],V=Math.max(2,Math.min(24,Math.ceil((L-D)/8)));for(let J=0;J<=V;J++)we(Z,D+(L-D)*J/V,c),h.push([c[0],c[1],c[2],W])},m=0;for(let I of t)u(I,0,r[I].dl,1),m=Math.max(m,r[I].dl);for(let I of e)u(I,0,Math.min(r[I].dl,Math.max(18,m*.3,m<70?Math.min(110,r[I].dl*.7):0)),.7);for(let I of this.C.kadrZ||[])for(let D of this.A.poId.get(I)||[])u(D,0,r[D].dl,.4);let g=r[t[0]],[d,y]=this.C.widokSc||_c(this.A,t,h,g,a.az),f=d*Math.PI/180,p=y*Math.PI/180,_=[Math.cos(f),Math.sin(f),0],S=[-Math.sin(f)*Math.sin(p),Math.cos(f)*Math.sin(p),Math.cos(p)],M=[-Math.sin(f)*Math.cos(p),Math.cos(f)*Math.cos(p),-Math.sin(p)],v=(I,D)=>I[0]*D[0]+I[1]*D[1]+I[2]*D[2],w=1e9,x=-1e9,b=1e9,k=-1e9,z=0;for(let I of h){let D=v(I,_),L=v(I,S);w=Math.min(w,D),x=Math.max(x,D),b=Math.min(b,L),k=Math.max(k,L),z+=v(I,M)/h.length}let E=(w+x)/2,C=(b+k)/2,P=[0,1,2].map(I=>_[I]*E+S[I]*C+M[I]*z),U=a.calosc(),B=Math.max(...t.map(I=>r[I].r[0])),X=he(Math.min(o*.6/Math.max(14,x-w),l*.66/Math.max(14,k-b),44/B,Math.min(o,l)/(62+1.15*Math.max(x-w,k-b)),this.C.kadrMin?Math.min(o,l*1.15)/this.C.kadrMin:1e9),U*1.02,Math.min(U*34,26));return this.skalaCel=X,a.lec({az:d,el:y,cel:P,skala:X},s)}lec(t,{czas:e,str:i}={}){if(this.koniecWejscia(),this.ognT=["klatka","brzuch","miednica"].includes(t),this.okol=typeof t=="string"&&bn[t]?t:null,this.A.odd&&(this.mOst=null,this.scenaOkolicy(this.okol)),this.napisy.trzeba=!0,t==="calosc"||t==null)return this.K.lec({az:Math.abs(((this.K.az+180)%360+360)%360-180)<60?0:this.K.az,el:0,cel:vo.cel,skala:this.K.calosc()},e);let s=typeof t=="string"&&bn[t];if(s){let[a,o]=this.K.wolne(),l=Math.min(a*.86/s[3],o*.88/s[4]);return this.K.lec({cel:s[0],az:s[1],el:s[2],skala:Math.max(l,this.K.calosc())},e)}let r=[].concat(t).flatMap(a=>ti(this.A,a,i,this.pl).nry);return r.length?this.A.odd?(this.lotDoO(r,[],e),Promise.resolve(!0)):this.lotDo(r,[],null,e):Promise.resolve(!1)}widok(t,{czas:e}={}){this.koniecWejscia();let i={przod:[0,0],tyl:[180,0],lewy:[90,0],prawy:[-90,0],gora:[null,80],dol:[null,-70]}[t];if(i)return this.K.lec({az:i[0]==null?this.K.az:i[0],el:i[1]},e??700)}obroc(t,e=0){this.koniecWejscia();let i=this.K,s=i.lot?i.lot.b:{az:i.az,el:i.elw,cel:i.cel,w:1/i.skala};return i.lec({az:s.az+t,el:he(s.el+e,-88,88),cel:s.cel.slice(),skala:1/s.w},420)}przybliz(t){this.koniecWejscia();let e=this.K,i=e.lot?e.lot.b:{az:e.az,el:e.elw,cel:e.cel,w:1/e.skala},[s,r]=e.granice();return e.lec({az:i.az,el:i.el,cel:i.cel.slice(),skala:he(t/i.w,Math.max(Math.exp(s),e.calosc()),Math.exp(r))},380)}warstwy(t){if(t){if(t.zyly>0&&this.odloz&&this.odloz.length){let e=this.odloz;this.odloz=null,this.wczytajPaczki(e,e[0].adres)}Object.assign(this.C.war,t),this.C.przelicz(),this.gotGl=!1,this.zadanie()}return{...this.C.war}}glebokosc(t){return t!=null&&(this.C.gl=he(t,0,1),this.C.przelicz(),this.gotGl=!1,this.zadanie()),this.C.gl}podswietl(t,{str:e}={}){this.zlC.fill(0);for(let i of t||[])for(let s of ti(this.A,i,e||this.wyb&&this.wyb.str,this.pl).nry)this.zlC[s]=1;this.rosnie=!0,this.napisy.trzeba=!0,this.zadanie()}podpisy(t=!0){this.napisy.tryb=t,this.napisy.odswiez(),this.napisy.trzeba=!0,this.zadanie()}zakryj(t){this.napisy.zak=t||null,this.napisy.odswiez(),this.napisy.trzeba=!0,this.zadanie()}rozwin(t=!0){this.rozw=!!t,this.zadanie()}async obok(t,e={}){if(!t||t===this.ukl)return this.ob2&&(this.ob2.cel=0,this.zadanie()),this.obNr=(this.obNr||0)+1,null;let i=this.obNr=(this.obNr||0)+1;if(this.ob2&&this.ob2.k===t)return this.ob2.cel=1,this.zadanie(),t;if(!this.zas.has(t)){let a=await e.dane;if(typeof a=="string"&&(a=await Io(a)),a=await ys(a),this.koniec||i!==this.obNr||!a||!Array.isArray(a.e))return null;this.zbuduj(t,a,e.drzewo)}let s=this.zas.get(t),r=s.A.E.length;for(let a=0;a<r;a++){for(let o of[0,2,3])s.rury.ust(a,0,o,0);s.rury.ust(a,0,1,1),s.rury.ust(a,1,1,-1),s.rury.ust(a,1,3,0)}return s.rury.wyslij(),this.ob2={k:t,z:s,wz:new Float32Array(r),jeden:new Float32Array(r).fill(1),zero:new Uint8Array(r),t:0,cel:1},this.barwy(this.mNazwa,this.mNazwa,0),this.zadanie(),t}krokObok(t){let e=this.ob2;if(!e)return!1;let i=!1,s=this.bez;if(e.t!==e.cel&&(e.t=s?e.cel:he(e.t+(e.cel?t/420:-t/300),0,1),i=!0,!e.t&&!e.cel))return this.ob2=null,this.brud=!0,!0;let{E:r,kolej:a}=e.z.A,o=Math.log(Math.max(.01,this.K.m)),l=s?1:1-Math.exp(-t/140),h=this.odsun(e.z.A,e.k),c=!1;for(let u of a){let m=r[u],g=m.m0<=0?1:he((o-.28-h[u]-m.l0)*m.lk,0,1);(m.plec&&m.plec!==this.pl||m.rod>=0&&g&&e.wz[m.rod]<m.ul-.02)&&(g=0),g=Math.fround(g);let d=e.wz[u];d!==g&&(d+=(g-d)*l,Math.abs(g-d)<.004&&(d=g),e.wz[u]=d,e.z.rury.ust(u,0,0,d*d*(3-2*d)),c=!0)}return c&&e.z.rury.wyslij(),i||c}plec(t){if(t){let e=t!==this.pl&&this.wyb?this.wyb:null;this.pl=t,this.C.plec=t,e&&(this.wyb=null,this.rozkl&&this.rozkladKoniec(),this.wybierz(e.id,{str:e.str})||this.wybierz(null)),this.C.przelicz(),this.gotGl=!1,this.napisy.trzeba=!0,this.zadanie()}return this.pl}motyw(t){return t&&t!==this.mNazwa&&this.ustMotyw(t),this.mNazwa}krec(t,e,i){this.koniecWejscia(),this.okol=null,this.K.krec(t,e,i)}pusc(){this.K.pusc()}margines(t,e,i){this.K.margines(t,!1,e,i),this.napisy.trzeba=!0,this.odnowR(),this.zadanie(),clearTimeout(this.tMas),this.tMas=setTimeout(()=>{let s=this.napisy;if(this.koniec||this.utr||this.sen)return;let r=s.masSk;s.tm=-1e9,s.maska(),s.masSk!==r&&(s.trzeba=!0,this.zadanie())},700)}widoczne(){return this.napisy.lista.map(t=>({...t}))}zmianaListy(){this.listaZm=!0}kam(){let t=this.K;return{az:+(((t.az+180)%360+360)%360-180).toFixed(2),el:+t.elw.toFixed(2),skala:+t.skala.toFixed(4),powiekszenie:+t.m.toFixed(3),srodek:t.cel.map(e=>+e.toFixed(1)),okolica:this.okol||null,w_ruchu:t.wRuchu()}}stan(){return{uklad:this.org?"p":this.ukl,narzad:this.org?{id:this.org.id,u:this.org.u}:null,kamera:this.kam(),wybor:this.wyb?{id:this.wyb.id,str:this.wyb.str}:null,warstwy:{...this.C.war},glebokosc:this.C.gl,plec:this.pl,motyw:this.mNazwa,rozklad:!!(this.rozkl&&this.rozkl.cel),rozwin:this.rozw,podpisy:this.napisy.tryb,...this.kam()}}ustaw(t){if(!t)return;this.koniecWejscia(),t.motyw&&this.motyw(t.motyw),t.plec&&this.plec(t.plec),t.warstwy&&this.warstwy(t.warstwy),t.glebokosc!=null&&this.glebokosc(t.glebokosc),t.rozwin!=null&&this.rozwin(t.rozwin),t.podpisy!=null&&this.podpisy(t.podpisy),t.kamera&&(this.okol=null),t.wybor!==void 0&&this.wybierz(t.wybor&&t.wybor.id,{str:t.wybor&&t.wybor.str,lot:!1});let e=t.kamera;e&&this.K.lec({az:e.az,el:e.el,cel:e.srodek,skala:he((e.powiekszenie||1)*this.K.calosc(),...this.K.granice().map(Math.exp))},0),this.zadanie()}rozklad(t,e){if(t==null||t===!1)return this.rozkl&&this.rozkl.cel&&(this.rozkl.cel=0,this.rozkl.najedz(-1),this.wyb&&this.korytarz(),this.zglosR(!1),this.zadanie()),!0;if(this.A.odd&&!(this.A.poId.get(typeof t=="string"?t:(this.wyb||{}).id)||[]).some(i=>!this.A.E[i].br&&!this.A.E[i].lin&&!this.A.E[i].pier&&this.A.E[i].dz.length)||typeof t=="string"&&!(this.wyb&&this.wyb.id===t)&&!this.wybierz(t)||!this.wyb)return!1;if(this.rozkl){if(this.rozkl.wyb===this.wyb)return this.rozkl.cel=1,this.zglosR(!0),this.zadanie(),!0;this.rozkladKoniec()}this.opcR=e,this.rozkl=new lr(this,this.wyb,e);for(let i of this.rozkl.zbior)this.rury.ust(i,0,0,0);this.rury.wyslij();for(let i of this.krazki)i.cel=0;return this.imp=null,this.napisy.trzeba=!0,this.brud=!0,this.zglosR(!0),this.zadanie(),!0}zglosR(t){this.na.rozklad&&this.na.rozklad(t)}odnowR(){let t=this.rozkl;if(!t||!t.cel||t.wyb!==this.wyb)return;let e=t.t;t.zwolnij(),this.rozkl=new lr(this,this.wyb,this.opcR),this.rozkl.t=e;for(let i of this.rozkl.zbior)this.rury.ust(i,0,0,0);this.rury.wyslij(),this.brud=!0}rozkladKoniec(){let t=this.rozkl;if(this.rozkl=null,!!t){for(let e of t.zbior){let i=this.wz[e];this.rury.ust(e,0,0,i*i*(3-2*i))}this.rury.wyslij(),t.zwolnij(),this.napisy.trzeba=!0,this.brud=!0,this.zadanie()}}spij(t){this.sen=!!t,this.sen?(cancelAnimationFrame(this.raf),this.raf=0):(this.oN=null,this.brud=!0,this.zadanie())}zadanie(){this.praca=!0,!(this.raf||this.koniec||this.utr||this.sen)&&(this.raf=requestAnimationFrame(t=>this.klatka(t)))}klatka(t){if(this.raf=0,this.koniec||this.utr)return;let e=this.oN==null,i=e?16:Math.max(1,t-this.oN);this.oN=t;let s=Math.min(i,500),r=this.K;this.praca=!1;let a=this.krokWejscia(s)|this.krokMotywu(s),o=r.krok(s)|(r.pal.size&&r.gestem?1:0),l=r.m;(l!==this.mOst||this.odjechal()||this.rozw!==this.rwO||this.wyb!==this.wyO||this.pl!==this.plO||this.rosnie)&&(this.mOst=l,this.rwO=this.rozw,this.wyO=this.wyb,this.plO=this.pl,this.progi());let h=this.krokStanu(s);this.rosnie=h;let c=this.C.krok(s,this.bez),u=this.krokSoczewki(s)|this.krokCiecia(s),m=this.krokImpulsu(s)|this.krokObok(s),g=this.rozkl?this.rozkl.krok(s):!1,d=!!(o||h||c||u||m||g||a);(d||this.brud)&&(d&&e&&this.dprR&&this.ustDpr(Math.min(this.dprM,this.dprR)),d&&!e&&this.pomiar(i),this.rysuj()),(o||h||c||u)&&(this.gotGl=!1);let y=this.napisy.klatka(s,!!(o||h));this.listaZm&&(this.listaZm=!1,this.na.widoczne&&this.na.widoczne(this.widoczne())),this.na.kamera&&(o||!this.kamD)&&(this.kamD=!o,this.na.kamera(this.kam())),r.gestem=!1,d||y||this.praca?this.zadanie():this.cisza()}cisza(){this.na.kamera&&!this.kamD&&(this.kamD=!0,this.na.kamera(this.kam())),this.dpr!==this.dprM&&(this.ustDpr(this.dprM),this.rysuj()),this.czasy.length=0,this.oN=null,clearTimeout(this.tMas),this.tMas=setTimeout(()=>{if(this.koniec||this.raf||this.utr)return;let t=this.napisy,e=t.masSk;t.mas=null,t.maska(),t.masSk!==e&&(t.trzeba=!0,t.t=1e9,this.zadanie())},640),!this.gotGl&&!this.glT&&(this.glT=setTimeout(async()=>{if(this.glT=0,this.koniec||this.utr||this.raf)return;let t=await this.G.licz(this.R,this.C,this.K,this.socz);this.koniec||!t||this.raf||(this.gotGl=!0,this.napisy.trzeba=!0,this.napisy.t=1e9,this.zadanie())},40))}pomiar(t){let e=this.czasy;if(e.push(t),e.length<9)return;e.sort((s,r)=>s-r);let i=e[4];e.length=0,i>26&&this.dpr>.62?(this.dprR=Math.max(.6,this.dpr*(i>55?.62:.82)),this.ustDpr(this.dprR)):i<13&&this.dprR&&this.dprR<this.dprM&&(this.dprR=Math.min(this.dprM,this.dprR*1.12))}rysuj(){let{R:t,K:e,rury:i,C:s,socz:r}=this,a=i.u,o=this.dpr,l=e.W;this.brud=!1,this.klatek++,t.info.reset();{let u=this.mot.tlumA*(this.C.tlumK??1);this.tA=this.bez||this.tA==null?u:this.tA+(u-this.tA)*.12,a.uTlumA.value=this.tA}a.uPx.value=e.f*o,a.uGrub.value=(l<720?.95:1.1)*o,a.uObrys.value=(l<720?.85:.9)*o,i.matP.uniforms.uNad.value=11*o,a.uEkr.value.set(l*o,e.H*o),this.fr.setFromProjectionMatrix(this.mx.multiplyMatrices(e.kam.projectionMatrix,e.kam.matrixWorldInverse)),i.odsiej(this.fr,this.wz,this.wyrJest,this.przyg,e.skala*o*1.25),r.rysuj(t,e),s.odsiej(e,this.fr);let h=this.ustawCiecie();this.tlo.ustaw(e);let c=this.ob2&&this.ob2.t>.004&&!(this.rozkl&&this.rozkl.t>.9)?this.ob2:null;if(c){let u=c.z.rury.u;u.uPx.value=a.uPx.value,u.uGrub.value=a.uGrub.value,u.uObrys.value=a.uObrys.value,u.uEkr.value.copy(a.uEkr.value),u.uImpM.value=0,u.uTlumA.value=(this.wyb?.3:.56)*c.t,c.z.rury.odsiej(this.fr,c.wz,c.zero,c.jeden,e.skala*o*1.25)}t.clear(),t.render(this.tlo.scena,e.kam),t.render(s.pelne,e.kam),h&&(t.render(s.prz.scW,e.kam),t.render(s.prz.scP,e.kam)),c&&c.z.rury.tlum.visible&&t.render(c.z.s[1],e.kam),t.render(this.sD,e.kam),i.posw.visible&&t.render(this.sP,e.kam),t.render(this.sR,e.kam),i.tlum.visible&&t.render(this.sT,e.kam),s.jestSzklo&&t.render(s.szklo,e.kam),t.render(s.skora,e.kam),this.rozkl&&this.rozkl.rysuj(t),this.lup&&this.rysujLupe()}diag(){return{klatki:this.klatek,trojkaty:this.R.info.render.triangles,wywolania:this.R.info.render.calls,dpr:this.dpr,egz:this.N,rury:this.rury.nt,pierscieni:this.rury.pier,budowa_ms:this.czasBud,wierzch:this.rury.nv,cialo:this.C.trojkaty,praca:!!(this.raf||this.glT||this.laduje),wyrosle:this.wz.reduce((t,e)=>t+(e>.5),0)}}zamknij(){if(this.koniec)return;this.koniec=!0,cancelAnimationFrame(this.raf),this.rozkl&&(this.rozkl.zwolnij(),this.rozkl=null),clearTimeout(this.glT),clearTimeout(this.tMas),clearTimeout(this.tKlik),clearTimeout(this.tUtr),this.ob&&this.ob.disconnect(),document.removeEventListener("visibilitychange",this.fWid);let t=this.R.domElement;t.removeEventListener("webglcontextlost",this.fUtr),t.removeEventListener("webglcontextrestored",this.fWr),this.K.zwolnij();for(let e of this.zas.values())e.rury.zwolnij();this.socz.zwolnij(),this.C.zwolnij(),this.G.zwolnij(),this.tlo.zwolnij(),this.napisy.zwolnij(),this.dym.remove(),this.R.dispose(),this.R.forceContextLoss(),t.remove(),this.el.classList.remove("a3d","noc","dzien","nad","ciag")}};Object.assign(ws.prototype,hd,yd,_d);ws.prototype.le\u0107=ws.prototype.lec;async function kx(n,t={}){let e=t.na||{};try{let i=await ys(typeof t.dane=="string"?await Io(t.dane):t.dane);if(!i||!Array.isArray(i.e))throw Object.assign(new Error("Brak danych naczy\u0144."),{kod:"dane"});let s=new ws(n,t,i);return s.laduje=!!t.cialo,s.wczytajCialo(t.cialo).finally(()=>{s.laduje=!1}),s}catch(i){throw e.blad&&e.blad(i),i}}return Rd(Cx);})();
