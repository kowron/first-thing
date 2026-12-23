/* Atlas tętnic 3D – silnik. three.js (MIT). Ciało: BodyParts3D, © The Database Center for Life Science, CC BY 4.0 */
var Atlas3D=(()=>{var Do=Object.defineProperty;var Sd=Object.getOwnPropertyDescriptor;var zd=Object.getOwnPropertyNames;var Ad=Object.prototype.hasOwnProperty;var Td=(n,t)=>{for(var e in t)Do(n,e,{get:t[e],enumerable:!0})},Ed=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of zd(t))!Ad.call(n,s)&&s!==e&&Do(n,s,{get:()=>t[s],enumerable:!(i=Sd(t,s))||i.enumerable});return n};var kd=n=>Ed(Do({},"__esModule",{value:!0}),n);var Tx={};Td(Tx,{OKOLICE:()=>On,otworz:()=>Ax,rozkodujDane:()=>ms});var nh=0,ul=1,sh=2;var Gs=1,rh=2,ls=3,Fe=0,Be=1,Ce=2,Rn=0,cs=1,dl=2,fl=3,pl=4,mn=5;var Si=100,ah=101,oh=102,lh=103,fa=104,pa=200,hi=201,ch=202,hh=203,hs=204,Pn=205,uh=206,dh=207,fh=208,ph=209,mh=210,gh=211,yh=212,xh=213,_h=214,Or=0,Fr=1,Br=2,Zi=3,Gr=4,Vr=5,Qn=6,Wr=7,ml=0,vh=1,wh=2,Ui=0,gl=1,yl=2,xl=3,_l=4,vl=5,wl=6,Vs=7;var bl=300,Qi=301,gn=302,Ws=303,Hs=304,ts=1e3,Ri=1001,Hr=1002,oe=1003,ma=1004;var Ml=1005;var ke=1006,bh=1007;var tn=1008;var Je=1009,Sl=1010,zl=1011,us=1012,ga=1013,zi=1014,je=1015,Qe=1016,ya=1017,xa=1018,In=1020,Al=35902,Tl=35899,El=1021,kl=1022,Re=1023,Ii=1026,Oi=1027,Cl=1028,_a=1029,mi=1030,va=1031;var wa=1033,Xs=33776,js=33777,qs=33778,Ks=33779,ba=35840,Ma=35841,Sa=35842,za=35843,Aa=36196,Ta=37492,Ea=37496,ka=37488,Ca=37489,Ys=37490,Ra=37491,Pa=37808,Ia=37809,La=37810,Da=37811,Na=37812,Ua=37813,Oa=37814,Fa=37815,Ba=37816,Ga=37817,Va=37818,Wa=37819,Ha=37820,Xa=37821,ja=36492,qa=36494,Ka=36495,Ya=36283,Za=36284,Zs=36285,$a=36286;var zs=2300,Xr=2301,Nr=2302,rl=2303,al=2400,ol=2401,ll=2402;var Mh=3200;var Rl=0,Sh=1,en="",oi="srgb",As="srgb-linear",Ts="linear",fe="srgb";var Ur=7680;var zh=519,Ah=512,Th=513,Eh=514,Pl=515,kh=516,Ch=517,Il=518,Ll=519,Rh=35044,Ja=35048;var ze="300 es",di=2e3,Es=2001;function Cd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Rd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rd.Float16Array=Float16Array);function Pd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ks(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ph(){let n=ks("canvas");return n.style.display="block",n}var Ic={},es=null;function Dl(...n){let t="THREE."+n.shift();es?es("log",t,...n):console.log(t,...n)}function Ih(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=Ih(n);let t="THREE."+n.shift();if(es)es("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=Ih(n);let t="THREE."+n.shift();if(es)es("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Pi(...n){let t=n.join(" ");t in Ic||(Ic[t]=!0,qt(...n))}function Lh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Dh={[Or]:Or,[Br]:Qn,[Gr]:Gr,[Zi]:Vr,[Fr]:Fr,[Qn]:Br,[Wr]:Wr,[Vr]:Zi},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var No=Math.PI/180,jr=180/Math.PI;function $s(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Id(n,t){return(n%t+t)%t}function Uo(n,t,e){return(1-e)*n+e*t}function Qa(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Nl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ld(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Dd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Gl=class Gl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gl.prototype.isVector2=!0;var Gt=Gl,Di=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=r[a+0],g=r[a+1],d=r[a+2],y=r[a+3];if(u!==y||l!==p||c!==g||h!==d){let f=l*p+c*g+h*d+u*y;f<0&&(p=-p,g=-g,d=-d,y=-y,f=-f);let m=1-o;if(f<.9995){let _=Math.acos(f),z=Math.sin(_);m=Math.sin(m*_)/z,o=Math.sin(o*_)/z,l=l*m+p*o,c=c*m+g*o,h=h*m+d*o,u=u*m+y*o}else{l=l*m+p*o,c=c*m+g*o,h=h*m+d*o,u=u*m+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],p=r[a+1],g=r[a+2],d=r[a+3];return t[e]=o*d+h*u+l*g-c*p,t[e+1]=l*d+h*p+c*u-o*g,t[e+2]=c*d+h*g+o*p-l*u,t[e+3]=h*d-o*u-l*p-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),p=l(i/2),g=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*g*d,this._y=c*g*u-p*h*d,this._z=c*h*d+p*g*u,this._w=c*h*u-p*g*d;break;case"YXZ":this._x=p*h*u+c*g*d,this._y=c*g*u-p*h*d,this._z=c*h*d-p*g*u,this._w=c*h*u+p*g*d;break;case"ZXY":this._x=p*h*u-c*g*d,this._y=c*g*u+p*h*d,this._z=c*h*d+p*g*u,this._w=c*h*u-p*g*d;break;case"ZYX":this._x=p*h*u-c*g*d,this._y=c*g*u+p*h*d,this._z=c*h*d-p*g*u,this._w=c*h*u+p*g*d;break;case"YZX":this._x=p*h*u+c*g*d,this._y=c*g*u+p*h*d,this._z=c*h*d-p*g*u,this._w=c*h*u-p*g*d;break;case"XZY":this._x=p*h*u-c*g*d,this._y=c*g*u-p*h*d,this._z=c*h*d+p*g*u,this._w=c*h*u+p*g*d;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+o+u;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>u){let g=2*Math.sqrt(1+i-o-u);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>u){let g=2*Math.sqrt(1+o-i-u);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+u-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vl=class Vl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vl.prototype.isVector3=!0;var j=Vl,Oo=new j,Lc=new Di,Wl=class Wl{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],g=i[5],d=i[8],y=s[0],f=s[3],m=s[6],_=s[1],z=s[4],S=s[7],v=s[2],w=s[5],x=s[8];return r[0]=a*y+o*_+l*v,r[3]=a*f+o*z+l*w,r[6]=a*m+o*S+l*x,r[1]=c*y+h*_+u*v,r[4]=c*f+h*z+u*w,r[7]=c*m+h*S+u*x,r[2]=p*y+g*_+d*v,r[5]=p*f+g*z+d*w,r[8]=p*m+g*S+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,g=c*r-a*l,d=e*u+i*p+s*g;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=g*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fo.makeScale(t,e)),this}rotate(t){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fo.makeRotation(-t)),this}translate(t,e){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wl.prototype.isMatrix3=!0;var Yt=Wl,Fo=new Yt,Dc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){let n={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===en?Ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[As]:{primaries:t,whitePoint:i,transfer:Ts,toXYZ:Dc,fromXYZ:Nc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:Dc,fromXYZ:Nc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),n}var re=Nd();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fn,qr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Fn===void 0&&(Fn=ks("canvas")),Fn.width=t.width,Fn.height=t.height;let s=Fn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Fn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yi(e[i]/255)*255):e[i]=Yi(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ud=0,is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bo(s[a].image)):r.push(Bo(s[a]))}else r=Bo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Bo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Od=0,Go=new j,ii=class n extends Li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ri,s=Ri,r=ke,a=tn,o=Re,l=Je,c=n.DEFAULT_ANISOTROPY,h=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=$s(),this.name="",this.source=new is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Hr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Hr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=bl;ii.DEFAULT_ANISOTROPY=1;var Hl=class Hl{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],g=l[5],d=l[9],y=l[2],f=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-y)<.01&&Math.abs(d-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+y)<.1&&Math.abs(d+f)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let z=(c+1)/2,S=(g+1)/2,v=(m+1)/2,w=(h+p)/4,x=(u+y)/4,b=(d+f)/4;return z>S&&z>v?z<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(z),s=w/i,r=x/i):S>v?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=w/s,r=b/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=x/r,s=b/r),this.set(i,s,r,e),this}let _=Math.sqrt((f-d)*(f-d)+(u-y)*(u-y)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(f-d)/_,this.y=(u-y)/_,this.z=(p-h)/_,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hl.prototype.isVector4=!0;var de=Hl,Kr=class extends Li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ii({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends Kr{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Cs=class extends ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ns=class extends ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var da=class da{constructor(t,e,i,s,r,a,o,l,c,h,u,p,g,d,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,p,g,d,y,f)}set(t,e,i,s,r,a,o,l,c,h,u,p,g,d,y,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=g,m[7]=d,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new da().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Bn.setFromMatrixColumn(t,0).length(),r=1/Bn.setFromMatrixColumn(t,1).length(),a=1/Bn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,g=a*u,d=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=g+d*c,e[5]=p-y*c,e[9]=-o*l,e[2]=y-p*c,e[6]=d+g*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,g=l*u,d=c*h,y=c*u;e[0]=p+y*o,e[4]=d*o-g,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=g*o-d,e[6]=y+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,g=l*u,d=c*h,y=c*u;e[0]=p-y*o,e[4]=-a*u,e[8]=d+g*o,e[1]=g+d*o,e[5]=a*h,e[9]=y-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,g=a*u,d=o*h,y=o*u;e[0]=l*h,e[4]=d*c-g,e[8]=p*c+y,e[1]=l*u,e[5]=y*c+p,e[9]=g*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,g=a*c,d=o*l,y=o*c;e[0]=l*h,e[4]=y-p*u,e[8]=d*u+g,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*u+d,e[10]=p-y*u}else if(t.order==="XZY"){let p=a*l,g=a*c,d=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+y,e[5]=a*h,e[9]=g*u-d,e[2]=d*u-g,e[6]=o*h,e[10]=y*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fd,t,Bd)}lookAt(t,e,i){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),an.crossVectors(i,ri),an.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),an.crossVectors(i,ri)),an.normalize(),ur.crossVectors(ri,an),s[0]=an.x,s[4]=ur.x,s[8]=ri.x,s[1]=an.y,s[5]=ur.y,s[9]=ri.y,s[2]=an.z,s[6]=ur.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],g=i[13],d=i[2],y=i[6],f=i[10],m=i[14],_=i[3],z=i[7],S=i[11],v=i[15],w=s[0],x=s[4],b=s[8],k=s[12],M=s[1],E=s[5],C=s[9],R=s[13],U=s[2],G=s[6],H=s[10],I=s[14],L=s[3],D=s[7],W=s[11],O=s[15];return r[0]=a*w+o*M+l*U+c*L,r[4]=a*x+o*E+l*G+c*D,r[8]=a*b+o*C+l*H+c*W,r[12]=a*k+o*R+l*I+c*O,r[1]=h*w+u*M+p*U+g*L,r[5]=h*x+u*E+p*G+g*D,r[9]=h*b+u*C+p*H+g*W,r[13]=h*k+u*R+p*I+g*O,r[2]=d*w+y*M+f*U+m*L,r[6]=d*x+y*E+f*G+m*D,r[10]=d*b+y*C+f*H+m*W,r[14]=d*k+y*R+f*I+m*O,r[3]=_*w+z*M+S*U+v*L,r[7]=_*x+z*E+S*G+v*D,r[11]=_*b+z*C+S*H+v*W,r[15]=_*k+z*R+S*I+v*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],g=t[14],d=t[3],y=t[7],f=t[11],m=t[15],_=l*g-c*p,z=o*g-c*u,S=o*p-l*u,v=a*g-c*h,w=a*p-l*h,x=a*u-o*h;return e*(y*_-f*z+m*S)-i*(d*_-f*v+m*w)+s*(d*z-y*v+m*x)-r*(d*S-y*w+f*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],g=t[11],d=t[12],y=t[13],f=t[14],m=t[15],_=e*o-i*a,z=e*l-s*a,S=e*c-r*a,v=i*l-s*o,w=i*c-r*o,x=s*c-r*l,b=h*y-u*d,k=h*f-p*d,M=h*m-g*d,E=u*f-p*y,C=u*m-g*y,R=p*m-g*f,U=_*R-z*C+S*E+v*M-w*k+x*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return t[0]=(o*R-l*C+c*E)*G,t[1]=(s*C-i*R-r*E)*G,t[2]=(y*x-f*w+m*v)*G,t[3]=(p*w-u*x-g*v)*G,t[4]=(l*M-a*R-c*k)*G,t[5]=(e*R-s*M+r*k)*G,t[6]=(f*S-d*x-m*z)*G,t[7]=(h*x-p*S+g*z)*G,t[8]=(a*C-o*M+c*b)*G,t[9]=(i*M-e*C-r*b)*G,t[10]=(d*w-y*S+m*_)*G,t[11]=(u*S-h*w-g*_)*G,t[12]=(o*k-a*E-l*b)*G,t[13]=(e*E-i*k+s*b)*G,t[14]=(y*z-d*v-f*_)*G,t[15]=(h*v-u*z+p*_)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,g=r*h,d=r*u,y=a*h,f=a*u,m=o*u,_=l*c,z=l*h,S=l*u,v=i.x,w=i.y,x=i.z;return s[0]=(1-(y+m))*v,s[1]=(g+S)*v,s[2]=(d-z)*v,s[3]=0,s[4]=(g-S)*w,s[5]=(1-(p+m))*w,s[6]=(f+_)*w,s[7]=0,s[8]=(d+z)*x,s[9]=(f-_)*x,s[10]=(1-(p+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Bn.set(s[0],s[1],s[2]).length(),o=Bn.set(s[4],s[5],s[6]).length(),l=Bn.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_i.copy(this);let c=1/a,h=1/o,u=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,e.setFromRotationMatrix(_i),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=di,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),g=(i+s)/(i-s),d,y;if(l)d=r/(a-r),y=a*r/(a-r);else if(o===di)d=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Es)d=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=di,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),p=-(e+t)/(e-t),g=-(i+s)/(i-s),d,y;if(l)d=1/(a-r),y=a/(a-r);else if(o===di)d=-2/(a-r),y=-(a+r)/(a-r);else if(o===Es)d=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};da.prototype.isMatrix4=!0;var ve=da,Bn=new j,_i=new ve,Fd=new j(0,0,0),Bd=new j(1,1,1),an=new j,ur=new j,ri=new j,Uc=new ve,Oc=new Di,hn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gd=0,Fc=new j,Gn=new Di,Hi=new ve,dr=new j,ws=new j,Vd=new j,Wd=new Di,Bc=new j(1,0,0),Gc=new j(0,1,0),Vc=new j(0,0,1),Wc={type:"added"},Hd={type:"removed"},Vn={type:"childadded",child:null},Vo={type:"childremoved",child:null},Wo=!0,Ho=!0,Ni=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new j,e=new hn,i=new Di,s=new j(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Yt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Wo,this.matrixWorldAutoUpdate=Ho,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gn.setFromAxisAngle(t,e),this.quaternion.multiply(Gn),this}rotateOnWorldAxis(t,e){return Gn.setFromAxisAngle(t,e),this.quaternion.premultiply(Gn),this}rotateX(t){return this.rotateOnAxis(Bc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return Fc.copy(t).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?dr.copy(t):dr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ws,dr,this.up):Hi.lookAt(dr,ws,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Gn.setFromRotationMatrix(Hi),this.quaternion.premultiply(Gn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wc),Vn.child=t,this.dispatchEvent(Vn),Vn.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wc),Vn.child=t,this.dispatchEvent(Vn),Vn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,Vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),g=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),g.length>0&&(i.animations=g),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ho}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ho=t}};Ni.DEFAULT_UP=new j(0,1,0);var En=class extends Ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xd={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,i),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),g=.02,d=.005;c.inputState.pinching&&p>g+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=g-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new En;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Mn={h:0,s:0,l:0};function Xo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=Id(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xo(a,r,t+1/3),this.g=Xo(a,r,t),this.b=Xo(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=oi){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let i=Nh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return re.workingToColorSpace(Xe.copy(this),t),Math.round(ae(Xe.r*255,0,255))*65536+Math.round(ae(Xe.g*255,0,255))*256+Math.round(ae(Xe.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Xe.copy(this),e);let i=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=oi){re.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,i=Xe.g,s=Xe.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Mn),vi.s===0&&(vi.h=Mn.h),Mn.s===0&&(Mn.h=vi.h);let i=Uo(vi.h,Mn.h,e),s=Uo(vi.s,Mn.s,e),r=Uo(vi.l,Mn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Qt;Qt.NAMES=Nh;var Se=class extends Ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new j,Xi=new j,jo=new j,ji=new j,Wn=new j,Hn=new j,Hc=new j,qo=new j,Ko=new j,Yo=new j,Zo=new de,$o=new de,Jo=new de,Ps=class n{constructor(t=new j,e=new j,i=new j){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){wi.subVectors(s,e),Xi.subVectors(i,e),jo.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(Xi),l=wi.dot(jo),c=Xi.dot(Xi),h=Xi.dot(jo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,g=(c*l-o*h)*p,d=(a*h-o*l)*p;return r.set(1-g-d,d,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Zo.setScalar(0),$o.setScalar(0),Jo.setScalar(0),Zo.fromBufferAttribute(t,e),$o.fromBufferAttribute(t,i),Jo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zo,r.x),a.addScaledVector($o,r.y),a.addScaledVector(Jo,r.z),a}static isFrontFacing(t,e,i,s){return wi.subVectors(i,e),Xi.subVectors(t,e),wi.cross(Xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),wi.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Wn.subVectors(s,i),Hn.subVectors(r,i),qo.subVectors(t,i);let l=Wn.dot(qo),c=Hn.dot(qo);if(l<=0&&c<=0)return e.copy(i);Ko.subVectors(t,s);let h=Wn.dot(Ko),u=Hn.dot(Ko);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Wn,a);Yo.subVectors(t,r);let g=Wn.dot(Yo),d=Hn.dot(Yo);if(d>=0&&g<=d)return e.copy(r);let y=g*c-l*d;if(y<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(i).addScaledVector(Hn,o);let f=h*d-g*u;if(f<=0&&u-h>=0&&g-d>=0)return Hc.subVectors(r,s),o=(u-h)/(u-h+(g-d)),e.copy(s).addScaledVector(Hc,o);let m=1/(f+y+p);return a=y*m,o=p*m,e.copy(i).addScaledVector(Wn,a).addScaledVector(Hn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},un=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fr.copy(i.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(bs),pr.subVectors(this.max,bs),Xn.subVectors(t.a,bs),jn.subVectors(t.b,bs),qn.subVectors(t.c,bs),!Qo(jd,Xn,jn,qn,pr)))return!1;on.subVectors(jn,Xn),ln.subVectors(qn,jn),Sn.subVectors(Xn,qn);let e=[0,-on.z,on.y,0,-ln.z,ln.y,0,-Sn.z,Sn.y,on.z,0,-on.x,ln.z,0,-ln.x,Sn.z,0,-Sn.x,-on.y,on.x,0,-ln.y,ln.x,0,-Sn.y,Sn.x,0];return Qo(e,Xn,jn,qn,pr)?(mr.crossVectors(on,ln),e=[mr.x,mr.y,mr.z],Qo(e,Xn,jn,qn,pr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new j,new j,new j,new j,new j,new j,new j,new j],bi=new j,fr=new un,Xn=new j,jn=new j,qn=new j,on=new j,ln=new j,Sn=new j,bs=new j,pr=new j,mr=new j,zn=new j,jd=[1,0,0,0,1,0,0,0,1];function Qo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zn.fromArray(n,r);let o=s.x*Math.abs(zn.x)+s.y*Math.abs(zn.y)+s.z*Math.abs(zn.z),l=t.dot(zn),c=e.dot(zn),h=i.dot(zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ee=new j,gr=new Gt,qd=0,le=class extends Li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=je,this.version=0,this._normalizationScale=t!==void 0?Nl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)gr.fromBufferAttribute(this,e),gr.applyMatrix3(t),this.setXY(e,gr.x,gr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ld(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dd(t,this.array)}};var Is=class extends le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ls=class extends le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fi=class extends le{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kd=new un,Ms=new j,tl=new j,li=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Kd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);let e=Ms.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ms,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(tl)),this.expandByPoint(Ms.copy(t.center).sub(tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yd=0,ui=new ve,el=new Ni,Kn=new j,ai=new un,Ss=new un,ki=new j,yr=new j,xr=new j,ge=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cd(t)?Ls:Is)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return el.lookAt(t),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kn).negate(),this.translate(Kn.x,Kn.y,Kn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fi(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,ai.min),xr.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(yr),this.boundingBox.expandByPoint(xr)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(yr.addVectors(ai.min,Ss.min),xr.addVectors(ai.max,Ss.max),ai.expandByPoint(yr),ai.expandByPoint(xr)):(ai.expandByPoint(Ss.min),ai.expandByPoint(Ss.max))}ai.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ki));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ki.fromBufferAttribute(o,c),l&&(Kn.fromBufferAttribute(t,c),ki.add(Kn)),s=Math.max(s,i.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let k=0;k<i.count;k++)o[k]=new j,l[k]=new j;let h=new j,u=new j,p=new j,g=new Gt,d=new Gt,y=new Gt,f=new j,m=new j;function _(k,M,E){c[k]=c[M]=c[E]=1,h.fromBufferAttribute(i,k),u.fromBufferAttribute(i,M),p.fromBufferAttribute(i,E),g.fromBufferAttribute(r,k),d.fromBufferAttribute(r,M),y.fromBufferAttribute(r,E),u.sub(h),p.sub(h),d.sub(g),y.sub(g);let C=1/(d.x*y.y-y.x*d.y);isFinite(C)&&(f.copy(u).multiplyScalar(y.y).addScaledVector(p,-d.y).multiplyScalar(C),m.copy(p).multiplyScalar(d.x).addScaledVector(u,-y.x).multiplyScalar(C),o[k].add(f),o[M].add(f),o[E].add(f),l[k].add(m),l[M].add(m),l[E].add(m))}let z=this.groups;z.length===0&&(z=[{start:0,count:t.count}]);for(let k=0,M=z.length;k<M;++k){let E=z[k],C=E.start,R=E.count;for(let U=C,G=Math.min(t.count,C+R);U<G;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let S=new j,v=new j,w=new j,x=new j;function b(k){w.fromBufferAttribute(s,k),x.copy(w);let M=o[k];S.copy(M),S.sub(w.multiplyScalar(w.dot(M))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),v.crossVectors(x,M);let C=v.dot(l[k])<0?-1:1;a.setXYZW(k,S.x,S.y,S.z,C)}for(let k=0,M=i.count;k<M;++k)c[k]&&b(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,g=i.count;p<g;p++)i.setXYZ(p,0,0,0);let s=new j,r=new j,a=new j,o=new j,l=new j,c=new j,h=new j,u=new j;if(t)for(let p=0,g=t.count;p<g;p+=3){let d=t.getX(p+0),y=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,g=e.count;p<g;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),g=0,d=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?g=l[y]*o.data.stride+o.offset:g=l[y]*h;for(let m=0;m<h;m++)p[d++]=c[g++]}return new le(p,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],g=t(p,i);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let g=c[u];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,g=u.length;p<g;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var il=new j,Zd=new j,$d=new Yt,Mi=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=il.subVectors(i,e).cross(Zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$d.getNormalMatrix(t),s=this.coplanarPoint(il).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jd=0,kn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=cs,this.side=Fe,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hs,this.blendDst=Pn,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ki=new j,nl=new j,_r=new j,vr=new j,Yr=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){nl.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),vr.copy(this.origin).sub(nl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_r),o=vr.dot(this.direction),l=-vr.dot(_r),c=vr.lengthSq(),h=Math.abs(1-a*a),u,p,g,d;if(h>0)if(u=a*l-o,p=a*o-l,d=r*h,u>=0)if(p>=-d)if(p<=d){let y=1/h;u*=y,p*=y,g=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),g=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),g=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),g=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),g=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nl).addScaledVector(_r,p),g}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,p=t.y-a.y,g=t.z-a.z,d=e.x-a.x,y=e.y-a.y,f=e.z-a.z,m=i.x-a.x,_=i.y-a.y,z=i.z-a.z,S=Math.abs(l),v=Math.abs(c),w=Math.abs(h),x,b,k,M,E,C,R,U,G,H,I,L;if(S>=v&&S>=w?(k=l,C=u,G=d,L=m,l>=0?(x=c,b=h,M=p,E=g,R=y,U=f,H=_,I=z):(x=h,b=c,M=g,E=p,R=f,U=y,H=z,I=_)):v>=w?(k=c,C=p,G=y,L=_,c>=0?(x=h,b=l,M=g,E=u,R=f,U=d,H=z,I=m):(x=l,b=h,M=u,E=g,R=d,U=f,H=m,I=z)):(k=h,C=g,G=f,L=z,h>=0?(x=l,b=c,M=u,E=p,R=d,U=y,H=m,I=_):(x=c,b=l,M=p,E=u,R=y,U=d,H=_,I=m)),k===0)return null;let D=x/k,W=b/k,O=1/k,K=M-D*C,J=E-W*C,B=R-D*G,Q=U-W*G,it=H-D*L,dt=I-W*L,Y=it*Q-dt*B,ht=K*dt-J*it,Pt=B*J-Q*K;if(s){if(Y<0||ht<0||Pt<0)return null}else if((Y<0||ht<0||Pt<0)&&(Y>0||ht>0||Pt>0))return null;let X=Y+ht+Pt;if(X===0)return null;let nt=O*(Y*C+ht*G+Pt*L);return(X>0?nt<0:nt>0)?null:this.at(nt/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zr=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xc=new ve,An=new Yr,wr=new li,jc=new j,br=new j,Mr=new j,Sr=new j,qc=new j,Kc=new j,Yc=new j,zr=new Gt,Ar=new Gt,Tr=new Gt,sl=new de,Er=new de,Zc=new j,kr=new j,pe=class extends Ni{constructor(t=new ge,e=new Zr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Er.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(sl.fromBufferAttribute(a[c],e),o?Er.addScaledVector(sl,u):Er.addScaledVector(sl.sub(i),u))}i.add(Er)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(r),An.copy(t.ray).recast(t.near),!(wr.containsPoint(An.origin)===!1&&(An.intersectSphere(wr,jc)===null||An.origin.distanceToSquared(jc)>(t.far-t.near)**2))&&(Xc.copy(r).invert(),An.copy(t.ray).applyMatrix4(Xc),!(i.boundingBox!==null&&An.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,An)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,y=p.length;d<y;d++){let f=p[d],m=a[f.materialIndex],_=Math.max(f.start,g.start),z=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let S=_,v=z;S<v;S+=3){let w=o.getX(S),x=o.getX(S+1),b=o.getX(S+2);s=Cr(this,m,t,i,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let d=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let f=d,m=y;f<m;f+=3){let _=o.getX(f),z=o.getX(f+1),S=o.getX(f+2);s=Cr(this,a,t,i,c,h,u,_,z,S),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,y=p.length;d<y;d++){let f=p[d],m=a[f.materialIndex],_=Math.max(f.start,g.start),z=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let S=_,v=z;S<v;S+=3){let w=S,x=S+1,b=S+2;s=Cr(this,m,t,i,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let d=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let f=d,m=y;f<m;f+=3){let _=f,z=f+1,S=f+2;s=Cr(this,a,t,i,c,h,u,_,z,S),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Qd(n,t,e,i,s,r,a,o){let l;if(t.side===Be?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Fe,o),l===null)return null;kr.copy(o),kr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(kr);return c<e.near||c>e.far?null:{distance:c,point:kr.clone(),object:n}}function Cr(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,br),n.getVertexAttribute("position",l,Mr),n.getVertexAttribute("position",c,Sr);let h=Qd(n,t,e,i,br,Mr,Sr,Zc);if(h){let u=new j;Ps.getBarycoord(Zc,br,Mr,Sr,u),s&&(n.getVertexAttribute("uv",o,zr),n.getVertexAttribute("uv",l,Ar),n.getVertexAttribute("uv",c,Tr),h.uv=new Gt().addScaledVector(zr,u.x).addScaledVector(Ar,u.y).addScaledVector(Tr,u.z)),r&&(n.getVertexAttribute("uv1",o,zr),n.getVertexAttribute("uv1",l,Ar),n.getVertexAttribute("uv1",c,Tr),h.uv1=new Gt().addScaledVector(zr,u.x).addScaledVector(Ar,u.y).addScaledVector(Tr,u.z)),a&&(n.getVertexAttribute("normal",o,qc),n.getVertexAttribute("normal",l,Kc),n.getVertexAttribute("normal",c,Yc),h.normal=new j().addScaledVector(qc,u.x).addScaledVector(Kc,u.y).addScaledVector(Yc,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new j,materialIndex:0};Ps.getNormal(br,Mr,Sr,p.normal),h.face=p,h.barycoord=u}return h}var ni=class extends ii{constructor(t=null,e=1,i=1,s,r,a,o,l,c=oe,h=oe,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class extends le{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Tn=new li,tf=new Gt(.5,.5),Rr=new j,$i=class{constructor(t=new Mi,e=new Mi,i=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],g=r[7],d=r[8],y=r[9],f=r[10],m=r[11],_=r[12],z=r[13],S=r[14],v=r[15];if(s[0].setComponents(c-a,g-h,m-d,v-_).normalize(),s[1].setComponents(c+a,g+h,m+d,v+_).normalize(),s[2].setComponents(c+o,g+u,m+y,v+z).normalize(),s[3].setComponents(c-o,g-u,m-y,v-z).normalize(),i)s[4].setComponents(l,p,f,S).normalize(),s[5].setComponents(c-l,g-p,m-f,v-S).normalize();else if(s[4].setComponents(c-l,g-p,m-f,v-S).normalize(),e===di)s[5].setComponents(c+l,g+p,m+f,v+S).normalize();else if(e===Es)s[5].setComponents(l,p,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(t){Tn.center.set(0,0,0);let e=tf.distanceTo(t.center);return Tn.radius=.7071067811865476+e,Tn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$c=new ve,$r=class n{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $i),i[s].setFromProjectionMatrix($c,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $i),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ds=class extends ii{constructor(t=[],e=Qi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ji=class extends ii{constructor(t,e,i=zi,s,r,a,o=oe,l=oe,c,h=Ii,u=1){if(h!==Ii&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ns=class extends Ji{constructor(t,e=zi,i=Qi,s,r,a=oe,o=oe,l,c=Ii){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Us=class extends ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},as=class n extends ge{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,g=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,s,a,2),d("x","z","y",1,-1,t,i,-e,s,a,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new fi(c,3)),this.setAttribute("normal",new fi(h,3)),this.setAttribute("uv",new fi(u,2));function d(y,f,m,_,z,S,v,w,x,b,k){let M=S/x,E=v/b,C=S/2,R=v/2,U=w/2,G=x+1,H=b+1,I=0,L=0,D=new j;for(let W=0;W<H;W++){let O=W*E-R;for(let K=0;K<G;K++){let J=K*M-C;D[y]=J*_,D[f]=O*z,D[m]=U,c.push(D.x,D.y,D.z),D[y]=0,D[f]=0,D[m]=w>0?1:-1,h.push(D.x,D.y,D.z),u.push(K/x),u.push(1-W/b),I+=1}}for(let W=0;W<b;W++)for(let O=0;O<x;O++){let K=p+O+G*W,J=p+O+G*(W+1),B=p+(O+1)+G*(W+1),Q=p+(O+1)+G*W;l.push(K,J,Q),l.push(J,B,Q),L+=6}o.addGroup(g,L,k),g+=L,p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cn=class n extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,g=[],d=[],y=[],f=[];for(let m=0;m<h;m++){let _=m*p-a;for(let z=0;z<c;z++){let S=z*u-r;d.push(S,-_,0),y.push(0,0,1),f.push(z/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let z=_+c*m,S=_+c*(m+1),v=_+1+c*(m+1),w=_+1+c*m;g.push(z,S,w),g.push(S,v,w)}this.setIndex(g),this.setAttribute("position",new fi(d,3)),this.setAttribute("normal",new fi(y,3)),this.setAttribute("uv",new fi(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ln(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Jc(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Jc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function qe(n){let t={};for(let e=0;e<n.length;e++){let i=Ln(n[e]);for(let s in i)t[s]=i[s]}return t}function Jc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ef(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ul(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Uh={clone:Ln,merge:qe},nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nf,this.fragmentShader=sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ln(t.uniforms),this.uniformsGroups=ef(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new j().fromArray(s.value);break;case"v4":this.uniforms[i].value=new de().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},we=class extends pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jr=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qr=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yn(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Pr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var dn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ta=class extends dn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:r=t,o=2*e-i;break;case ll:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ol:a=t,l=2*i-e;break;case ll:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,g=this._weightNext,d=(i-e)/(s-e),y=d*d,f=y*d,m=-p*f+2*p*y-p*d,_=(1+p)*f+(-1.5-2*p)*y+(-.5+p)*d+1,z=(-1-g)*f+(1.5+g)*y+.5*d,S=g*f-g*y;for(let v=0;v!==o;++v)r[v]=m*a[h+v]+_*a[c+v]+z*a[l+v]+S*a[u+v];return r}},ea=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},ia=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},na=class extends dn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(i-e)/(s-e),y=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*d;return r}let p=o*2,g=t-1;for(let d=0;d!==o;++d){let y=a[c+d],f=a[l+d],m=g*p+d*2,_=u[m],z=u[m+1],S=t*p+d*2,v=h[S],w=h[S+1],x=af(i,e,_,v,s);r[d]=Oh(x,y,z,w,f)}return r}};function Oh(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function rf(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function af(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Oh(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=rf(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ci=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yn(e,this.TimeBufferType),this.values=Yn(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Yn(t.times,Array),values:Yn(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Pr(t.settings)&&(i.settings={inTangents:Yn(t.settings.inTangents,Array),outTangents:Yn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new na(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zs:e=this.InterpolantFactoryMethodDiscrete;break;case Xr:e=this.InterpolantFactoryMethodLinear;break;case Nr:e=this.InterpolantFactoryMethodSmooth;break;case rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return Xr;case this.InterpolantFactoryMethodSmooth:return Nr;case this.InterpolantFactoryMethodBezier:return rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Pr(this.settings)&&(Qc(this.settings.inTangents,t),Qc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Pr(this.settings)&&(th(this.settings.inTangents,t),th(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Pd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,p=u-i,g=u+i;for(let d=0;d!==i;++d){let y=e[u+d];if(y!==e[p+d]||y!==e[g+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,p=a*i;for(let g=0;g!==i;++g)e[p+g]=e[u+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function th(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Xr;var fn=class extends ci{constructor(t,e,i){super(t,e,i)}};fn.prototype.ValueTypeName="bool";fn.prototype.ValueBufferType=Array;fn.prototype.DefaultInterpolation=zs;fn.prototype.InterpolantFactoryMethodLinear=void 0;fn.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}};sa.prototype.ValueTypeName="color";var ra=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}};ra.prototype.ValueTypeName="number";var aa=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Di.slerpFlat(r,0,a,c-o,a,c,l);return r}},Os=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new aa(this.times,this.values,this.getValueSize(),t)}};Os.prototype.ValueTypeName="quaternion";Os.prototype.InterpolantFactoryMethodSmooth=void 0;var pn=class extends ci{constructor(t,e,i){super(t,e,i)}};pn.prototype.ValueTypeName="string";pn.prototype.ValueBufferType=Array;pn.prototype.DefaultInterpolation=zs;pn.prototype.InterpolantFactoryMethodLinear=void 0;pn.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}};oa.prototype.ValueTypeName="vector";var la=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let g=c[u],d=c[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fh=new la,ca=class{constructor(t){this.manager=t!==void 0?t:Fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=new j,Lr=new Di,Ci=new j,Fs=class extends Ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ir,Lr,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Lr,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ir,Lr,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Lr,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cn=new j,eh=new Gt,ih=new Gt,$e=class extends Fs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cn.x,cn.y).multiplyScalar(-t/cn.z),cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cn.x,cn.y).multiplyScalar(-t/cn.z)}getViewSize(t,e){return this.getViewBounds(t,eh,ih),e.subVectors(ih,eh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(No*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ha=class extends Fs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Bs=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zn=-90,$n=1,os=class extends Ni{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Zn,$n,t,e);s.layers=this.layers,this.add(s);let r=new $e(Zn,$n,t,e);r.layers=this.layers,this.add(r);let a=new $e(Zn,$n,t,e);a.layers=this.layers,this.add(a);let o=new $e(Zn,$n,t,e);o.layers=this.layers,this.add(o);let l=new $e(Zn,$n,t,e);l.layers=this.layers,this.add(l);let c=new $e(Zn,$n,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,g),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},ua=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ol="\\[\\]\\.:\\/",of=new RegExp("["+Ol+"]","g"),Fl="[^"+Ol+"]",lf="[^"+Ol.replace("\\.","")+"]",cf=/((?:WC+[\/:])*)/.source.replace("WC",Fl),hf=/(WCOD+)?/.source.replace("WCOD",lf),uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),ff=new RegExp("^"+cf+hf+uf+df+"$"),pf=["material","materials","bones","map"],Dr=["__proto__","constructor","prototype"],cl=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(of,"")}static parseTrackName(t){let e=ff.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);pf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dr.includes(i)||Dr.includes(e.objectIndex)||Dr.includes(s)||Dr.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=cl;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kx=new Float32Array(1);var Xl=class Xl{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Xl.prototype.isMatrix2=!0;var hl=Xl;function Bl(n,t,e,i){let s=mf(i);switch(e){case El:return n*t;case Cl:return n*t/s.components*s.byteLength;case _a:return n*t/s.components*s.byteLength;case mi:return n*t*2/s.components*s.byteLength;case va:return n*t*2/s.components*s.byteLength;case kl:return n*t*3/s.components*s.byteLength;case Re:return n*t*4/s.components*s.byteLength;case wa:return n*t*4/s.components*s.byteLength;case Xs:case js:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qs:case Ks:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ma:case za:return Math.max(n,16)*Math.max(t,8)/4;case ba:case Sa:return Math.max(n,8)*Math.max(t,8)/2;case Aa:case Ta:case ka:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ys:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Da:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Na:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Va:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ja:case qa:case Ka:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ya:case Za:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zs:case $a:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mf(n){switch(n){case Je:case Sl:return{byteLength:1,components:1};case us:case zl:case Qe:return{byteLength:2,components:1};case ya:case xa:return{byteLength:2,components:4};case zi:case ga:case je:return{byteLength:4,components:1};case Al:case Tl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ou(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function yf(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let u=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,u);else{p.sort(s);let g=0;for(let d=1;d<p.length;d++){let y=p[g],f=p[d];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++g,p[g]=f)}p.length=g+1;for(let d=0,y=p.length;d<y;d++){let f=p[d];n.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sf=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Af=`#ifdef USE_BATCHING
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
#endif`,Tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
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
#endif`,Pf=`#ifdef USE_BUMPMAP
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gf=`#define PI 3.141592653589793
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
} // validated`,Vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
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
}`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cp=`#ifdef USE_ANISOTROPY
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
#endif`,hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pp=`PhysicalMaterial material;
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
#endif`,mp=`uniform sampler2D dfgLUT;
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
}`,gp=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_p=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tp=`#if defined( USE_POINTS_UV )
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
#endif`,Ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`#ifdef USE_MORPHTARGETS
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
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform float backgroundBlurriness;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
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
}`,Dm=`#define MATCAP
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
}`,Nm=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,Om=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Bm=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Hm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Km=`uniform vec3 color;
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
}`,Ym=`uniform float rotation;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:xf,alphahash_pars_fragment:_f,alphamap_fragment:vf,alphamap_pars_fragment:wf,alphatest_fragment:bf,alphatest_pars_fragment:Mf,aomap_fragment:Sf,aomap_pars_fragment:zf,batching_pars_vertex:Af,batching_vertex:Tf,begin_vertex:Ef,beginnormal_vertex:kf,bsdfs:Cf,iridescence_fragment:Rf,bumpmap_pars_fragment:Pf,clipping_planes_fragment:If,clipping_planes_pars_fragment:Lf,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Nf,color_fragment:Uf,color_pars_fragment:Of,color_pars_vertex:Ff,color_vertex:Bf,common:Gf,defaultnormal_vertex:Vf,displacementmap_pars_vertex:Wf,displacementmap_vertex:Hf,emissivemap_fragment:Xf,emissivemap_pars_fragment:jf,colorspace_fragment:qf,colorspace_pars_fragment:Kf,envmap_fragment:Yf,envmap_common_pars_fragment:Zf,envmap_pars_fragment:$f,envmap_pars_vertex:Jf,envmap_physical_pars_fragment:cp,envmap_vertex:Qf,fog_vertex:tp,fog_pars_vertex:ep,fog_fragment:ip,fog_pars_fragment:np,gradientmap_pars_fragment:sp,lightmap_pars_fragment:rp,lights_lambert_fragment:ap,lights_lambert_pars_fragment:op,lights_pars_begin:lp,lights_toon_fragment:hp,lights_toon_pars_fragment:up,lights_phong_fragment:dp,lights_phong_pars_fragment:fp,lights_physical_fragment:pp,lights_physical_pars_fragment:mp,lights_fragment_begin:gp,lights_fragment_maps:yp,lights_fragment_end:xp,lightprobes_pars_fragment:_p,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:Mp,map_fragment:Sp,map_pars_fragment:zp,map_particle_fragment:Ap,map_particle_pars_fragment:Tp,metalnessmap_fragment:Ep,metalnessmap_pars_fragment:kp,morphinstance_vertex:Cp,morphcolor_vertex:Rp,morphnormal_vertex:Pp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Lp,normal_fragment_begin:Dp,normal_fragment_maps:Np,normal_pars_fragment:Up,normal_pars_vertex:Op,normal_vertex:Fp,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Hp,opaque_fragment:Xp,packing:jp,premultiplied_alpha_fragment:qp,project_vertex:Kp,dithering_fragment:Yp,dithering_pars_fragment:Zp,roughnessmap_fragment:$p,roughnessmap_pars_fragment:Jp,shadowmap_pars_fragment:Qp,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:im,skinbase_vertex:nm,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:am,specularmap_fragment:om,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:ym,background_frag:xm,backgroundCube_vert:_m,backgroundCube_frag:vm,cube_vert:wm,cube_frag:bm,depth_vert:Mm,depth_frag:Sm,distance_vert:zm,distance_frag:Am,equirect_vert:Tm,equirect_frag:Em,linedashed_vert:km,linedashed_frag:Cm,meshbasic_vert:Rm,meshbasic_frag:Pm,meshlambert_vert:Im,meshlambert_frag:Lm,meshmatcap_vert:Dm,meshmatcap_frag:Nm,meshnormal_vert:Um,meshnormal_frag:Om,meshphong_vert:Fm,meshphong_frag:Bm,meshphysical_vert:Gm,meshphysical_frag:Vm,meshtoon_vert:Wm,meshtoon_frag:Hm,points_vert:Xm,points_frag:jm,shadow_vert:qm,shadow_frag:Km,sprite_vert:Ym,sprite_frag:Zm},tr=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ds(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new as(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:Ln(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:Rn});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===tn&&(e.minFilter=ke),new os(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},io=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new os(1,10,null),this._boxMesh=new pe(new as(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Qi||t.mapping===gn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function no(n,t,e){return new tr(n,{minFilter:tn,generateMipmaps:t,type:Qe,colorSpace:As,depthBuffer:e})}function fs(n,t,e){return new pi({name:n,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Be,blending:Rn,depthTest:!1,depthWrite:!1})}function Bh(n){return fs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gh(n){return fs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $m=256,Vh=256,Jm=512,Kl=class{constructor(t){this._cubeMapGenerator=new io(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Qa(6/r),16),$m),o=Math.min(2*a,Vh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=no(a,!1,!1),i.texture.minFilter=ke);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qm());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Qi||t.mapping===gn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qa(s),Vh),Jm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=no(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qm(){return fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Bi={basic:{uniforms:qe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:qe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:qe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:qe([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:qe([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:qe([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:qe([Tt.points,Tt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:qe([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:qe([Tt.common,Tt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:qe([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:qe([Tt.sprite,Tt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:qe([Tt.common,Tt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:qe([Tt.lights,Tt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Bi.physical={uniforms:qe([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var to={r:0,b:0,g:0},t0=new ve,lu=new Yt;lu.set(-1,0,0,0,1,0,0,0,1);function e0(n,t,e,i,s,r){let a=new Qt(0),o=s===!0?0:1,l,c,h=null,u=0,p=null,g=new WeakMap,d=null;function y(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Qi||x===gn||x===Ws||x===Hs)&&v.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(v):w=t.get(w)}return w}function f(v){let w=v.background,x=g.get(v);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},g.set(v,x));let b=v.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==b){let k=w.image;if(!(k&&(w.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;d===null&&(d=new Kl(n)),x.renderTarget=d.fromTexture(w,b,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(v){let w=!1,x=y(v);x===null?z(a,o):x&&x.isColor&&(z(x,1),w=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,w){let x=y(w);x&&x.isCubeTexture?(c===void 0&&(c=new pe(new as(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Ln(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,k,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(t0.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lu),c.material.toneMapped=re.getTransfer(x.colorSpace)!==fe,(h!==x||u!==x.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,p=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new pe(new Cn(2,2),new pi({name:"BackgroundMaterial",uniforms:Ln(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=re.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function z(v,w){v.getRGB(to,Ul(n)),e.buffers.color.setClear(to.r,to.g,to.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),o=w,z(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,z(a,o)},render:m,addToRenderList:_,dispose:S}}function i0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(E,C,R,U,G){let H=!1,I=u(E,U,R,C);r!==I&&(r=I,c(r.object)),H=g(E,U,R,G),H&&d(E,U,R,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,S(E,C,R,U),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,C,R,U){let G=U.wireframe===!0,H=i[C.id];H===void 0&&(H={},i[C.id]=H);let I=E.isInstancedMesh===!0?E.id:0,L=H[I];L===void 0&&(L={},H[I]=L);let D=L[R.id];D===void 0&&(D={},L[R.id]=D);let W=D[G];return W===void 0&&(W=p(l()),D[G]=W),W}function p(E){let C=[],R=[],U=[];for(let G=0;G<e;G++)C[G]=0,R[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:U,object:E,attributes:{},index:null}}function g(E,C,R,U){let G=r.attributes,H=C.attributes,I=0,L=R.getAttributes();for(let D in L)if(L[D].location>=0){let O=G[D],K=H[D];if(K===void 0&&(D==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),D==="instanceColor"&&E.instanceColor&&(K=E.instanceColor)),O===void 0||O.attribute!==K||K&&O.data!==K.data)return!0;I++}return r.attributesNum!==I||r.index!==U}function d(E,C,R,U){let G={},H=C.attributes,I=0,L=R.getAttributes();for(let D in L)if(L[D].location>=0){let O=H[D];O===void 0&&(D==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),D==="instanceColor"&&E.instanceColor&&(O=E.instanceColor));let K={};K.attribute=O,O&&O.data&&(K.data=O.data),G[D]=K,I++}r.attributes=G,r.attributesNum=I,r.index=U}function y(){let E=r.newAttributes;for(let C=0,R=E.length;C<R;C++)E[C]=0}function f(E){m(E,0)}function m(E,C){let R=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;R[E]=1,U[E]===0&&(n.enableVertexAttribArray(E),U[E]=1),G[E]!==C&&(n.vertexAttribDivisor(E,C),G[E]=C)}function _(){let E=r.newAttributes,C=r.enabledAttributes;for(let R=0,U=C.length;R<U;R++)C[R]!==E[R]&&(n.disableVertexAttribArray(R),C[R]=0)}function z(E,C,R,U,G,H,I){I===!0?n.vertexAttribIPointer(E,C,R,G,H):n.vertexAttribPointer(E,C,R,U,G,H)}function S(E,C,R,U){y();let G=U.attributes,H=R.getAttributes(),I=C.defaultAttributeValues;for(let L in H){let D=H[L];if(D.location>=0){let W=G[L];if(W===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),W!==void 0){let O=W.normalized,K=W.itemSize,J=t.get(W);if(J===void 0)continue;let B=J.buffer,Q=J.type,it=J.bytesPerElement,dt=Q===n.INT||Q===n.UNSIGNED_INT||W.gpuType===ga;if(W.isInterleavedBufferAttribute){let Y=W.data,ht=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,Pt=W.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let X=0;X<D.locationSize;X++)m(D.location+X,Y.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let X=0;X<D.locationSize;X++)f(D.location+X);n.bindBuffer(n.ARRAY_BUFFER,B);for(let X=0;X<D.locationSize;X++)z(D.location+X,K/D.locationSize,Q,O,ht*it,(Pt+K/D.locationSize*X)*it,dt)}else{if(W.isInstancedBufferAttribute){for(let Y=0;Y<D.locationSize;Y++)m(D.location+Y,W.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Y=0;Y<D.locationSize;Y++)f(D.location+Y);n.bindBuffer(n.ARRAY_BUFFER,B);for(let Y=0;Y<D.locationSize;Y++)z(D.location+Y,K/D.locationSize,Q,O,K*it,K/D.locationSize*Y*it,dt)}}else if(I!==void 0){let O=I[L];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(D.location,O);break;case 3:n.vertexAttrib3fv(D.location,O);break;case 4:n.vertexAttrib4fv(D.location,O);break;default:n.vertexAttrib1fv(D.location,O)}}}}_()}function v(){k();for(let E in i){let C=i[E];for(let R in C){let U=C[R];for(let G in U){let H=U[G];for(let I in H)h(H[I].object),delete H[I];delete U[G]}}delete i[E]}}function w(E){if(i[E.id]===void 0)return;let C=i[E.id];for(let R in C){let U=C[R];for(let G in U){let H=U[G];for(let I in H)h(H[I].object),delete H[I];delete U[G]}}delete i[E.id]}function x(E){for(let C in i){let R=i[C];for(let U in R){let G=R[U];if(G[E.id]===void 0)continue;let H=G[E.id];for(let I in H)h(H[I].object),delete H[I];delete G[E.id]}}}function b(E){for(let C in i){let R=i[C],U=E.isInstancedMesh===!0?E.id:0,G=R[U];if(G!==void 0){for(let H in G){let I=G[H];for(let L in I)h(I[L].object),delete I[L];delete G[H]}delete R[U],Object.keys(R).length===0&&delete i[C]}}}function k(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:M,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:f,disableUnusedAttributes:_}}function n0(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let g=0;g<h;g++)p+=c[g];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function s0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Re&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Je&&x!==je&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),z=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:z,maxFragmentUniforms:S,maxSamples:v,samples:w}}function r0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Mi,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let g=u.length!==0||p||i!==0||s;return s=p,i=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,g){let d=u.clippingPlanes,y=u.clipIntersection,f=u.clipShadows,m=n.get(u);if(!s||d===null||d.length===0||r&&!f)r?h(null):c();else{let _=r?0:i,z=_*4,S=m.clippingState||null;l.value=S,S=h(d,p,z,g);for(let v=0;v!==z;++v)S[v]=e[v];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,g,d){let y=u!==null?u.length:0,f=null;if(y!==0){if(f=l.value,d!==!0||f===null){let m=g+y*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let z=0,S=g;z!==y;++z,S+=4)a.copy(u[z]).applyMatrix4(_,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var Wh=256,a0=3,o0=20,cu=256,hu=16,l0=3,c0=new j,h0=new Qt,so=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new io(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=c0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,g=l.autoClearDepth,d=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(h0));let f=new os(i,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=g,l.autoClearStencil=d,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wh,Qa(t))}_fromTexture(t,e){t.mapping===Qi||t.mapping===gn?this._setSize(t.image.length===0?Wh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=no(t,!1,!1),i=Math.log2(t)-a0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=no(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u0(),this._integrationMaterial=d0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-l0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(cu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function u0(){return fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cu}u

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
	`)}function d0(){return fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hu}},`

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
	`)}function f0(){return fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o0}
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
	`)}function p0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,g=!1){return p==null?null:g?a(p):r(p)}function r(p){if(p&&p.isTexture){let g=p.mapping;if(g===Ws||g===Hs)if(t.has(p)){let d=t.get(p).texture;return o(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let y=new tr(d.height);return y.fromEquirectangularTexture(n,p),t.set(p,y),p.addEventListener("dispose",c),o(y.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,d=g===Ws||g===Hs,y=g===Qi||g===gn;if(d||y){let f=e.get(p),m=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return i===null&&(i=new so(n)),f=d?i.fromEquirectangular(p,f):i.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),f.texture;if(f!==void 0)return f.texture;{let _=p.image;return d&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new so(n)),f=d?i.fromEquirectangular(p):i.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),p.addEventListener("dispose",h),f.texture):null}}}return p}function o(p,g){return g===Ws?p.mapping=Qi:g===Hs&&(p.mapping=gn),p}function l(p){let g=0,d=6;for(let y=0;y<d;y++)p[y]!==void 0&&g++;return g===d}function c(p){let g=p.target;g.removeEventListener("dispose",c);let d=t.get(g);d!==void 0&&(t.delete(g),d.dispose())}function h(p){let g=p.target;g.removeEventListener("dispose",h);let d=e.get(g);d!==void 0&&(e.delete(g),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function m0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Pi("WebGLRenderer: "+i+" extension not supported."),s}}}function g0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let y=r.get(d);y&&(t.remove(y),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(d){let y=d.attributes;for(let f in y)t.update(y[f],n.ARRAY_BUFFER)}function u(d){let y=d.index,f=d.attributes.position,m=0;if(f===void 0)return;let _=y!==null?y.count:f.count-1,z=f.count>=65535?Ls:Is,S=new z(Math.ceil(_/3)*6,1),v=S.array;if(y!==null){let x=y.array;m=y.version;for(let b=0,k=0;b<_;b+=3){let M=x[b+0],E=x[b+1],C=x[b+2];v[k++]=M,v[k++]=E,v[k++]=E,v[k++]=C,v[k++]=C,v[k++]=M}}else{m=f.version;for(let x=0,b=0;x<_;x+=3){let k=x+0,M=x+1,E=x+2;v[b++]=k,v[b++]=M,v[b++]=M,v[b++]=E,v[b++]=E,v[b++]=k}}S.version=m;let w=r.get(d);w&&t.remove(w),r.set(d,S)}function p(d){let y=r.get(d);if(y){let f=d.index;f!==null&&y.version<f.version&&u(d)}else u(d);return r.get(d)}function g(){for(let d in s){let y=s[d].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:p,dispose:g}}function y0(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*a),e.update(p,i,1)}function c(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,u*a,g),e.update(p,i,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,g);let y=0;for(let f=0;f<g;f++)y+=p[f];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function x0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function _0(n,t,e){let i=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==u){let k=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",k)};p!==void 0&&p.texture.dispose();let g=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],z=0;g===!0&&(z=1),d===!0&&(z=2),y===!0&&(z=3);let S=o.attributes.position.count*z,v=1;S>t.maxTextureSize&&(v=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*v*4*u),x=new Cs(w,S,v,u);x.type=je,x.needsUpdate=!0;let b=z*4;for(let M=0;M<u;M++){let E=f[M],C=m[M],R=_[M],U=S*v*4*M;for(let G=0;G<E.count;G++){let H=G*b;g===!0&&(s.fromBufferAttribute(E,G),w[U+H+0]=s.x,w[U+H+1]=s.y,w[U+H+2]=s.z,w[U+H+3]=0),d===!0&&(s.fromBufferAttribute(C,G),w[U+H+4]=s.x,w[U+H+5]=s.y,w[U+H+6]=s.z,w[U+H+7]=0),y===!0&&(s.fromBufferAttribute(R,G),w[U+H+8]=s.x,w[U+H+9]=s.y,w[U+H+10]=s.z,w[U+H+11]=R.itemSize===4?s.w:1)}}p={count:u,texture:x,size:new Gt(S,v)},i.set(o,p),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let d=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function v0(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var w0={[gl]:"LINEAR_TONE_MAPPING",[yl]:"REINHARD_TONE_MAPPING",[xl]:"CINEON_TONE_MAPPING",[_l]:"ACES_FILMIC_TONE_MAPPING",[wl]:"AGX_TONE_MAPPING",[Vs]:"NEUTRAL_TONE_MAPPING",[vl]:"CUSTOM_TONE_MAPPING"};function b0(n,t,e,i,s,r){let a=new Le(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ge;h.setAttribute("position",new fi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fi([0,2,0,0,2,0],2));let u=new we({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new pe(h,u),g=new ha(-1,1,1,-1,0,1),d=null,y=null,f=!1,m,_=null,z=[],S=!1,v=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let b=0;b<z.length;b++){let k=z[b];k.setSize&&k.setSize(w,x)}},this.setEffects=function(w){z=w,S=z.length>0&&z[0].isRenderPass===!0;let x=a.width,b=a.height;z.length>0&&o===null&&(o=new Le(x,b,{type:Qe,depthBuffer:!1,stencilBuffer:!1}),l=new Le(x,b,{type:Qe,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&z.some(M=>M.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&c===null&&(c=new Ji(x,b),r===!0&&(c.format=Oi,c.type=In)),a.dispose(),a.depthTexture=k?c:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let M=0;M<z.length;M++){let E=z[M];E.setSize&&E.setSize(x,b),k&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,x){if(f||w.toneMapping===Ui&&z.length===0)return!1;if(_=x,x!==null){let b=x.width,k=x.height;(a.width!==b||a.height!==k)&&this.setSize(b,k)}return S===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Ui,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=m,f=!0;let x=performance.now(),b=(x-v)/1e3;v=x;let k=a,M=o;for(let E=0;E<z.length;E++){let C=z[E];C.enabled!==!1&&(C.render(w,M,k,b),C.needsSwap!==!1&&(k=M,M=M===o?l:o))}if(d!==w.outputColorSpace||y!==w.toneMapping){d=w.outputColorSpace,y=w.toneMapping,u.defines={},re.getTransfer(d)===fe&&(u.defines.SRGB_TRANSFER="");let E=w0[y];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=k.texture,w.setRenderTarget(_),w.render(p,g),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var uu=new ii,du=new Ji(1,1),fu=new Ns(1),pu=new Cs,mu=new ns,gu=new Ds,Hh=[],Xh=[],jh=new Float32Array(16),qh=new Float32Array(9),Kh=new Float32Array(4);function ps(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Hh[s];if(r===void 0&&(r=new Float32Array(s),Hh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function De(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ao(n,t){let e=Xh[t];e===void 0&&(e=new Int32Array(t),Xh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function M0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function S0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function A0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function T0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Kh.set(i),n.uniformMatrix2fv(this.addr,!1,Kh),Ne(e,i)}}function E0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;qh.set(i),n.uniformMatrix3fv(this.addr,!1,qh),Ne(e,i)}}function k0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;jh.set(i),n.uniformMatrix4fv(this.addr,!1,jh),Ne(e,i)}}function C0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function R0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function P0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function L0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function D0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function N0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function U0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function oo(n){return n.version===0&&(n.compareFunction=Ll,n.needsUpdate=!0),n}function O0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oo(du):r=uu,e.setTexture2D(t||r,s)}function F0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||mu,s)}function B0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oo(fu):r=gu,e.setTextureCube(t||r,s)}function G0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pu,s)}function V0(n){switch(n){case 5126:return M0;case 35664:return S0;case 35665:return z0;case 35666:return A0;case 35674:return T0;case 35675:return E0;case 35676:return k0;case 5124:case 35670:return C0;case 35667:case 35671:return R0;case 35668:case 35672:return P0;case 35669:case 35673:return I0;case 5125:return L0;case 36294:return D0;case 36295:return N0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return G0}}function W0(n,t){n.uniform1fv(this.addr,t)}function H0(n,t){let e=ps(t,this.size,2);n.uniform2fv(this.addr,e)}function X0(n,t){let e=ps(t,this.size,3);n.uniform3fv(this.addr,e)}function j0(n,t){let e=ps(t,this.size,4);n.uniform4fv(this.addr,e)}function q0(n,t){let e=ps(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function K0(n,t){let e=ps(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Y0(n,t){let e=ps(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Z0(n,t){n.uniform1iv(this.addr,t)}function $0(n,t){n.uniform2iv(this.addr,t)}function J0(n,t){n.uniform3iv(this.addr,t)}function Q0(n,t){n.uniform4iv(this.addr,t)}function tg(n,t){n.uniform1uiv(this.addr,t)}function eg(n,t){n.uniform2uiv(this.addr,t)}function ig(n,t){n.uniform3uiv(this.addr,t)}function ng(n,t){n.uniform4uiv(this.addr,t)}function sg(n,t,e){let i=this.cache,s=t.length,r=ao(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=oo(du):a=uu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function rg(n,t,e){let i=this.cache,s=t.length,r=ao(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mu,r[a])}function ag(n,t,e){let i=this.cache,s=t.length,r=ao(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=oo(fu):a=gu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function og(n,t,e){let i=this.cache,s=t.length,r=ao(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pu,r[a])}function lg(n){switch(n){case 5126:return W0;case 35664:return H0;case 35665:return X0;case 35666:return j0;case 35674:return q0;case 35675:return K0;case 35676:return Y0;case 5124:case 35670:return Z0;case 35667:case 35671:return $0;case 35668:case 35672:return J0;case 35669:case 35673:return Q0;case 5125:return tg;case 36294:return eg;case 36295:return ig;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var Yl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=V0(e.type)}},Zl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lg(e.type)}},$l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},jl=/(\w+)(\])?(\[|\.)?/g;function Yh(n,t){n.seq.push(t),n.map[t.id]=t}function cg(n,t,e){let i=n.name,s=i.length;for(jl.lastIndex=0;;){let r=jl.exec(i),a=jl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yh(e,c===void 0?new Yl(o,n,t):new Zl(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new $l(o),Yh(e,u)),e=u}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Zh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var hg=37297,ug=0;function dg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var $h=new Yt;function fg(n){re._getMatrix($h,re.workingColorSpace,n);let t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case Ts:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dg(n.getShaderSource(t),o)}else return r}function pg(n,t){let e=fg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mg={[gl]:"Linear",[yl]:"Reinhard",[xl]:"Cineon",[_l]:"ACESFilmic",[wl]:"AgX",[Vs]:"Neutral",[vl]:"Custom"};function gg(n,t){let e=mg[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eo=new j;function yg(){re.getLuminanceCoefficients(eo);let n=eo.x.toFixed(4),t=eo.y.toFixed(4),e=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function _g(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function vg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Qs(n){return n!==""}function Qh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(n){return n.replace(wg,bg)}function bg(n,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jl(e)}var Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(n){return n.replace(Mg,Sg)}function Sg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function iu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var zg={[Gs]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function Ag(n){return zg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tg={[gn]:"ENVMAP_MODE_REFRACTION"};function Eg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kg={[ml]:"ENVMAP_BLENDING_MULTIPLY",[vh]:"ENVMAP_BLENDING_MIX",[wh]:"ENVMAP_BLENDING_ADD"};function Cg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":kg[n.combine]||"ENVMAP_BLENDING_NONE"}function Rg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ag(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Eg(e),u=Cg(e),p=xg(e),g=_g(r),d=s.createProgram(),y,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qs).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qs).join(`
`),f.length>0&&(f+=`
`)):(y=[iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),f=[iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ui?gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,pg("linearToOutputTexel",e.outputColorSpace),yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),a=Jl(a),a=Qh(a,e),a=tu(a,e),o=Jl(o),o=Qh(o,e),o=tu(o,e),a=eu(a),o=eu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===ze?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ze?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=m+y+a,z=m+f+o,S=Zh(s,s.VERTEX_SHADER,_),v=Zh(s,s.FRAGMENT_SHADER,z);s.attachShader(d,S),s.attachShader(d,v),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function w(M){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(d)||"",C=s.getShaderInfoLog(S)||"",R=s.getShaderInfoLog(v)||"",U=E.trim(),G=C.trim(),H=R.trim(),I=!0,L=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,S,v);else{let D=Jh(s,S,"vertex"),W=Jh(s,v,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+U+`
`+D+`
`+W)}else U!==""?qt("WebGLProgram: Program Info Log:",U):(G===""||H==="")&&(L=!1);L&&(M.diagnostics={runnable:I,programLog:U,vertexShader:{log:G,prefix:y},fragmentShader:{log:H,prefix:f}})}s.deleteShader(S),s.deleteShader(v),x=new ds(s,d),b=vg(s,d)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(d,hg)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=v,this}var Pg=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new tc(t),e.set(t,i)),i}},tc=class{constructor(t){this.id=Pg++,this.code=t,this.usedTimes=0}};function Ig(n){return n===mi||n===Ys||n===Zs}function Lg(n,t,e,i,s,r){let a=new Rs,o=new Ql,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,b,k,M,E,C){let R=M.fog,U=E.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?M.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=t.get(x.envMap||G,H),L=p[x.type],D=i.precision;x.precision!==null&&(D=i.getMaxPrecision(x.precision),D!==x.precision&&qt("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,O=W!==void 0?W.length:0,K=0;U.morphAttributes.position!==void 0&&(K=1),U.morphAttributes.normal!==void 0&&(K=2),U.morphAttributes.color!==void 0&&(K=3);let J,B,Q,it;if(L){let At=Bi[L];J=At.vertexShader,B=At.fragmentShader}else{J=x.vertexShader,B=x.fragmentShader;let At=o.getVertexShaderStage(x),$t=o.getFragmentShaderStage(x);o.update(x,At,$t),Q=At.id,it=$t.id}let dt=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),ht=E.isInstancedMesh===!0,Pt=E.isBatchedMesh===!0,X=!!x.map,nt=!!x.matcap,ot=!!I,xt=ot&&I.isPMREMTexture===!0,yt=!!x.aoMap,_t=!!x.lightMap,Ht=!!x.bumpMap&&x.wireframe===!1,Ot=!!x.normalMap,te=!!x.displacementMap,ie=!!x.emissiveMap,Ae=!!x.metalnessMap,Ye=!!x.roughnessMap,Et=x.anisotropy>0,F=x.clearcoat>0,Kt=x.diffuseRoughness>0,Xt=x.dispersion>0,Ct=x.retroreflectivity>0,ft=x.iridescence>0,ne=x.sheen>0,Rt=x.transmission>0,Ft=Et&&!!x.anisotropyMap,P=F&&!!x.clearcoatMap,A=F&&!!x.clearcoatNormalMap,q=F&&!!x.clearcoatRoughnessMap,st=Kt&&!!x.diffuseRoughnessMap,et=ft&&!!x.iridescenceMap,ut=ft&&!!x.iridescenceThicknessMap,ct=ne&&!!x.sheenColorMap,rt=ne&&!!x.sheenRoughnessMap,lt=!!x.specularMap,vt=!!x.specularColorMap,It=!!x.specularIntensityMap,N=Rt&&!!x.transmissionMap,at=Rt&&!!x.thicknessMap,pt=!!x.gradientMap,gt=!!x.alphaMap,Mt=x.alphaTest>0,zt=!!x.alphaHash,Vt=!!x.extensions,mt=Ui;x.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(mt=n.toneMapping);let Zt=xt?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ut={shaderID:L,shaderType:x.type,shaderName:x.name,vertexShader:J,fragmentShader:B,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:Pt,batchingColor:Pt&&E._colorsTexture!==null,instancing:ht,instancingColor:ht&&E.instanceColor!==null,instancingMorph:ht&&E.morphTexture!==null,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:X,matcap:nt,envMap:ot,envMapMode:ot&&I.mapping,envMapPMREM:xt,envMapMaxLod:xt?Zt.length-1:null,envMapSize:xt?Zt[0].width:null,aoMap:yt,lightMap:_t,bumpMap:Ht,normalMap:Ot,displacementMap:te,emissiveMap:ie,normalMapObjectSpace:Ot&&x.normalMapType===Sh,normalMapTangentSpace:Ot&&x.normalMapType===Rl,packedNormalMap:Ot&&x.normalMapType===Rl&&Ig(x.normalMap.format),metalnessMap:Ae,roughnessMap:Ye,anisotropy:Et,anisotropyMap:Ft,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:Kt,diffuseRoughnessMap:st,dispersion:Xt,retroreflection:Ct,iridescence:ft,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:ne,sheenColorMap:ct,sheenRoughnessMap:rt,specularMap:lt,specularColorMap:vt,specularIntensityMap:It,transmission:Rt,transmissionMap:N,thicknessMap:at,gradientMap:pt,opaque:x.transparent===!1&&x.blending===cs&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:Mt,alphaHash:zt,combine:x.combine,mapUv:X&&g(x.map.channel),aoMapUv:yt&&g(x.aoMap.channel),lightMapUv:_t&&g(x.lightMap.channel),bumpMapUv:Ht&&g(x.bumpMap.channel),normalMapUv:Ot&&g(x.normalMap.channel),displacementMapUv:te&&g(x.displacementMap.channel),emissiveMapUv:ie&&g(x.emissiveMap.channel),metalnessMapUv:Ae&&g(x.metalnessMap.channel),roughnessMapUv:Ye&&g(x.roughnessMap.channel),anisotropyMapUv:Ft&&g(x.anisotropyMap.channel),clearcoatMapUv:P&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:rt&&g(x.sheenRoughnessMap.channel),specularMapUv:lt&&g(x.specularMap.channel),specularColorMapUv:vt&&g(x.specularColorMap.channel),specularIntensityMapUv:It&&g(x.specularIntensityMap.channel),transmissionMapUv:N&&g(x.transmissionMap.channel),thicknessMapUv:at&&g(x.thicknessMap.channel),alphaMapUv:gt&&g(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ot||Et),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!U.attributes.uv&&(X||gt),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Ot===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:K,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:X&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===fe,decodeVideoTextureEmissive:ie&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ce,flipSided:x.side===Be,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||Pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)b.push(k),b.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(f(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function f(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=p[x.type],k;if(b){let M=Bi[b];k=Uh.clone(M.uniforms)}else k=x.uniforms;return k}function z(x,b){let k=h.get(b);return k!==void 0?++k.usedTimes:(k=new Rg(n,b,x,s),c.push(k),h.set(b,k)),k}function S(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function v(x){o.remove(x)}function w(){o.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:_,acquireProgram:z,releaseProgram:S,releaseShaderCache:v,programs:c,dispose:w}}function Dg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ng(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function nu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function su(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function o(p,g,d,y,f,m){let _=n[t];return _===void 0?(_={id:p.id,object:p,geometry:g,material:d,materialVariant:a(p),groupOrder:y,renderOrder:p.renderOrder,z:f,group:m},n[t]=_):(_.id=p.id,_.object=p,_.geometry=g,_.material=d,_.materialVariant=a(p),_.groupOrder=y,_.renderOrder=p.renderOrder,_.z=f,_.group=m),t++,_}function l(p,g,d,y,f,m,_){_.reversedDepth===!0&&(f=-f);let z=o(p,g,d,y,f,m);d.transmission>0?i.push(z):d.transparent===!0?s.push(z):e.push(z)}function c(p,g,d,y,f,m){let _=o(p,g,d,y,f,m);d.transmission>0?i.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function h(p,g){e.length>1&&e.sort(p||Ng),i.length>1&&i.sort(g||nu),s.length>1&&s.sort(g||nu)}function u(){for(let p=t,g=n.length;p<g;p++){let d=n[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Ug(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new su,n.set(i,[a])):s>=r.length?(a=new su,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Og(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new Qt};break;case"SpotLight":e={position:new j,direction:new j,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function Fg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Bg=0;function Gg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Vg(n){let t=new Og,e=Fg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,r=new ve,a=new ve;function o(c){let h=0,u=0,p=0,g=0,d=0,y=0,f=0,m=0,_=0,z=0,S=0,v=0,w=0,x=0,b=0,k=0;c.sort(Gg);for(let E=0,C=c.length;E<C;E++){let R=c[E],U=R.color,G=R.intensity,H=R.distance,I=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===mi?I=R.shadow.map.texture:I=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=U.r*G,u+=U.g*G,p+=U.b*G;else if(R.isSunLight){let L=t.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let D=R.shadow,W=e.get(R);W.shadowIntensity=D.intensity,W.shadowBias=D.bias,W.shadowNormalBias=D.normalBias,W.shadowRadius=D.radius,W.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[d]=W,i.sunShadowMap[d]=I;let O=D.getViewportCount();for(let K=0;K<O;K++)i.sunShadowMatrix[y+K]=D.getMatrix(K),i.sunShadowCascade[y+K]=D._cascadeData[K];y+=O,d++}i.sun[g]=L,g++}else if(R.isDirectionalLight){let L=t.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let D=R.shadow,W=e.get(R);W.shadowIntensity=D.intensity,W.shadowBias=D.bias,W.shadowNormalBias=D.normalBias,W.shadowRadius=D.radius,W.shadowMapSize=D.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=I,i.directionalShadowMatrix[f]=R.shadow.matrix,v++}i.directional[f]=L,f++}else if(R.isSpotLight){let L=t.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(U).multiplyScalar(G),L.distance=H,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,i.spot[_]=L;let D=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,D.updateMatrices(R),R.castShadow&&k++),i.spotLightMatrix[_]=D.matrix,R.castShadow){let W=e.get(R);W.shadowIntensity=D.intensity,W.shadowBias=D.bias,W.shadowNormalBias=D.normalBias,W.shadowRadius=D.radius,W.shadowMapSize=D.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=I,x++}_++}else if(R.isRectAreaLight){let L=t.get(R);L.color.copy(U).multiplyScalar(G),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),i.rectArea[z]=L,z++}else if(R.isPointLight){let L=t.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){let D=R.shadow,W=e.get(R);W.shadowIntensity=D.intensity,W.shadowBias=D.bias,W.shadowNormalBias=D.normalBias,W.shadowRadius=D.radius,W.shadowMapSize=D.mapSize,W.shadowCameraNear=D.camera.near,W.shadowCameraFar=D.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=R.shadow.matrix,w++}i.point[m]=L,m++}else if(R.isHemisphereLight){let L=t.get(R);L.skyColor.copy(R.color).multiplyScalar(G),L.groundColor.copy(R.groundColor).multiplyScalar(G),i.hemi[S]=L,S++}}z>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let M=i.hash;(M.sunLength!==g||M.directionalLength!==f||M.pointLength!==m||M.spotLength!==_||M.rectAreaLength!==z||M.hemiLength!==S||M.numSunShadows!==d||M.numDirectionalShadows!==v||M.numPointShadows!==w||M.numSpotShadows!==x||M.numSpotMaps!==b)&&(i.sun.length=g,i.directional.length=f,i.spot.length=_,i.rectArea.length=z,i.point.length=m,i.hemi.length=S,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-k,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=k,M.sunLength=g,M.directionalLength=f,M.pointLength=m,M.spotLength=_,M.rectAreaLength=z,M.hemiLength=S,M.numSunShadows=d,M.numDirectionalShadows=v,M.numPointShadows=w,M.numSpotShadows=x,M.numSpotMaps=b,i.version=Bg++)}function l(c,h){let u=0,p=0,g=0,d=0,y=0,f=0,m=h.matrixWorldInverse;for(let _=0,z=c.length;_<z;_++){let S=c[_];if(S.isSunLight){let v=i.sun[u];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let v=i.directional[p];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(S.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let v=i.rectArea[y];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let v=i.point[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),g++}else if(S.isHemisphereLight){let v=i.hemi[f];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function ru(n){let t=new Vg(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ru(n),t.set(s,[o])):r>=a.length?(o=new ru(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`,jg=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],qg=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],au=new ve,Js=new j,ql=new j;function Kg(n,t,e){let i=new $i,s=new Gt,r=new Gt,a=new de,o=new Jr,l=new Qr,c={},h=e.maxTextureSize,u={[Fe]:Be,[Be]:Fe,[Ce]:Ce},p=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Hg,fragmentShader:Xg}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let d=new ge;d.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pe(d,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let m=this.type;this.render=function(w,x,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===rh&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let k=n.getRenderTarget(),M=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Rn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=m!==this.type;R&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=w.length;U<G;U++){let H=w[U],I=H.shadow;if(I===void 0){qt("WebGLShadowMap:",H,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let L=I.getFrameExtents();s.multiply(L),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/L.x),s.x=r.x*L.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/L.y),s.y=r.y*L.y,I.mapSize.y=r.y));let D=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=D,I.map===null||R===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===ls){if(H.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Le(s.x,s.y,{format:mi,type:Qe,minFilter:ke,magFilter:ke,generateMipmaps:!1}),I.map.texture.name=H.name+".shadowMap",I.map.depthTexture=new Ji(s.x,s.y,je),I.map.depthTexture.name=H.name+".shadowMapDepth",I.map.depthTexture.format=Ii,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=oe,I.map.depthTexture.magFilter=oe}else H.isPointLight?(I.map=new tr(s.x),I.map.depthTexture=new Ns(s.x,zi)):(I.map=new Le(s.x,s.y),I.map.depthTexture=new Ji(s.x,s.y,zi)),I.map.depthTexture.name=H.name+".shadowMap",I.map.depthTexture.format=Ii,this.type===Gs?(I.map.depthTexture.compareFunction=D?Il:Pl,I.map.depthTexture.minFilter=ke,I.map.depthTexture.magFilter=ke):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=oe,I.map.depthTexture.magFilter=oe);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let W=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();H.isPointLight!==!0&&I.updateMatrices(H,b);let O=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:b.layers;for(let K=0;K<W;K++){let J=I.getCamera(K);if(H.isPointLight){let B=I.camera,Q=I.matrix,it=H.distance||B.far;it!==B.far&&(B.far=it,B.updateProjectionMatrix()),Js.setFromMatrixPosition(H.matrixWorld),B.position.copy(Js),ql.copy(B.position),ql.add(jg[K]),B.up.copy(qg[K]),B.lookAt(ql),B.updateMatrixWorld(),Q.makeTranslation(-Js.x,-Js.y,-Js.z),au.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),I._frustum.setFromProjectionMatrix(au,B.coordinateSystem,B.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,K),n.clear();else{K===0&&(n.setRenderTarget(I.map),n.clear());let B=I.getViewport(K);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),C.viewport(a)}i=I.getFrustum(K),S(x,b,J,H,O,this.type)}I.isPointLightShadow!==!0&&this.type===ls&&_(I,b),I.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(k,M,E)};function _(w,x){let b=t.update(y);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new Le(s.x,s.y,{format:mi,type:Qe}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,b,p,y,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,b,g,y,null)}function z(w,x,b,k){let M=null,E=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)M=E;else if(M=b.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=M.uuid,R=x.uuid,U=c[C];U===void 0&&(U={},c[C]=U);let G=U[R];G===void 0&&(G=M.clone(),U[R]=G,x.addEventListener("dispose",v)),M=G}if(M.visible=x.visible,M.wireframe=x.wireframe,k===ls?M.side=x.shadowSide!==null?x.shadowSide:x.side:M.side=x.shadowSide!==null?x.shadowSide:u[x.side],M.alphaMap=x.alphaMap,M.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,M.map=x.map,M.clipShadows=x.clipShadows,M.clippingPlanes=x.clippingPlanes,M.clipIntersection=x.clipIntersection,M.displacementMap=x.displacementMap,M.displacementScale=x.displacementScale,M.displacementBias=x.displacementBias,M.wireframeLinewidth=x.wireframeLinewidth,M.linewidth=x.linewidth,b.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=n.properties.get(M);C.light=b}return M}function S(w,x,b,k,M,E){if(w.visible===!1)return;if(w.layers.test(M)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===ls)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let U=t.update(w),G=w.material;if(Array.isArray(G)){let H=U.groups;for(let I=0,L=H.length;I<L;I++){let D=H[I],W=G[D.materialIndex];if(W&&W.visible){let O=z(w,W,k,E);w.onBeforeShadow(n,w,x,b,U,O,D),n.renderBufferDirect(b,null,U,O,w,D),w.onAfterShadow(n,w,x,b,U,O,D)}}}else if(G.visible){let H=z(w,G,k,E);w.onBeforeShadow(n,w,x,b,U,H,null),n.renderBufferDirect(b,null,U,H,w,null),w.onAfterShadow(n,w,x,b,U,H,null)}}let R=w.children;for(let U=0,G=R.length;U<G;U++)S(R[U],x,b,k,M,E)}function v(w){w.target.removeEventListener("dispose",v);for(let b in c){let k=c[b],M=w.target.uuid;M in k&&(k[M].dispose(),delete k[M])}}}function Yg(n,t){function e(){let N=!1,at=new de,pt=null,gt=new de(0,0,0,0);return{setMask:function(Mt){pt!==Mt&&!N&&(n.colorMask(Mt,Mt,Mt,Mt),pt=Mt)},setLocked:function(Mt){N=Mt},setClear:function(Mt,zt,Vt,mt,Zt){Zt===!0&&(Mt*=mt,zt*=mt,Vt*=mt),at.set(Mt,zt,Vt,mt),gt.equals(at)===!1&&(n.clearColor(Mt,zt,Vt,mt),gt.copy(at))},reset:function(){N=!1,pt=null,gt.set(-1,0,0,0)}}}function i(){let N=!1,at=!1,pt=null,gt=null,Mt=null;return{setReversed:function(zt){if(at!==zt){let Vt=t.get("EXT_clip_control");zt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),at=zt;let mt=Mt;Mt=null,this.setClear(mt)}},getReversed:function(){return at},setTest:function(zt){zt?Y(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(zt){pt!==zt&&!N&&(n.depthMask(zt),pt=zt)},setFunc:function(zt){if(at&&(zt=Dh[zt]),gt!==zt){switch(zt){case Or:n.depthFunc(n.NEVER);break;case Fr:n.depthFunc(n.ALWAYS);break;case Br:n.depthFunc(n.LESS);break;case Zi:n.depthFunc(n.LEQUAL);break;case Gr:n.depthFunc(n.EQUAL);break;case Vr:n.depthFunc(n.GEQUAL);break;case Qn:n.depthFunc(n.GREATER);break;case Wr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=zt}},setLocked:function(zt){N=zt},setClear:function(zt){Mt!==zt&&(Mt=zt,at&&(zt=1-zt),n.clearDepth(zt))},reset:function(){N=!1,pt=null,gt=null,Mt=null,at=!1}}}function s(){let N=!1,at=null,pt=null,gt=null,Mt=null,zt=null,Vt=null,mt=null,Zt=null;return{setTest:function(Ut){N||(Ut?Y(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(Ut){at!==Ut&&!N&&(n.stencilMask(Ut),at=Ut)},setFunc:function(Ut,At,$t){(pt!==Ut||gt!==At||Mt!==$t)&&(n.stencilFunc(Ut,At,$t),pt=Ut,gt=At,Mt=$t)},setOp:function(Ut,At,$t){(zt!==Ut||Vt!==At||mt!==$t)&&(n.stencilOp(Ut,At,$t),zt=Ut,Vt=At,mt=$t)},setLocked:function(Ut){N=Ut},setClear:function(Ut){Zt!==Ut&&(n.clearStencil(Ut),Zt=Ut)},reset:function(){N=!1,at=null,pt=null,gt=null,Mt=null,zt=null,Vt=null,mt=null,Zt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},p={},g=new WeakMap,d=[],y=null,f=!1,m=null,_=null,z=null,S=null,v=null,w=null,x=null,b=new Qt(0,0,0),k=0,M=!1,E=null,C=null,R=null,U=null,G=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,L=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(D)[1]),I=L>=1):D.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),I=L>=2);let W=null,O={},K=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),B=new de().fromArray(K),Q=new de().fromArray(J);function it(N,at,pt,gt){let Mt=new Uint8Array(4),zt=n.createTexture();n.bindTexture(N,zt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<pt;Vt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(at+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return zt}let dt={};dt[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(n.DEPTH_TEST),a.setFunc(Zi),Ot(!1),te(ul),Y(n.CULL_FACE),_t(Rn);function Y(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function ht(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Pt(N,at){return N===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===at&&p[n.READ_FRAMEBUFFER]===at?!1:(n.bindFramebuffer(n.FRAMEBUFFER,at),p[n.DRAW_FRAMEBUFFER]=at,p[n.READ_FRAMEBUFFER]=at,!0):p[N]===at?!1:(n.bindFramebuffer(N,at),p[N]=at,!0)}function X(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),p[N]||null}function nt(N,at){let pt=d,gt=!1;if(N){pt=g.get(at),pt===void 0&&(pt=[],g.set(at,pt));let Mt=N.textures;if(pt.length!==Mt.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let zt=0,Vt=Mt.length;zt<Vt;zt++)pt[zt]=n.COLOR_ATTACHMENT0+zt;pt.length=Mt.length,gt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,gt=!0);gt&&n.drawBuffers(pt)}function ot(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let xt={[Si]:n.FUNC_ADD,[ah]:n.FUNC_SUBTRACT,[oh]:n.FUNC_REVERSE_SUBTRACT};xt[lh]=n.MIN,xt[fa]=n.MAX;let yt={[pa]:n.ZERO,[hi]:n.ONE,[ch]:n.SRC_COLOR,[hs]:n.SRC_ALPHA,[mh]:n.SRC_ALPHA_SATURATE,[fh]:n.DST_COLOR,[uh]:n.DST_ALPHA,[hh]:n.ONE_MINUS_SRC_COLOR,[Pn]:n.ONE_MINUS_SRC_ALPHA,[ph]:n.ONE_MINUS_DST_COLOR,[dh]:n.ONE_MINUS_DST_ALPHA,[gh]:n.CONSTANT_COLOR,[yh]:n.ONE_MINUS_CONSTANT_COLOR,[xh]:n.CONSTANT_ALPHA,[_h]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(N,at,pt,gt,Mt,zt,Vt,mt,Zt,Ut){if(N===Rn){f===!0&&(ht(n.BLEND),f=!1);return}if(f===!1&&(Y(n.BLEND),f=!0),N!==mn){if(N!==m||Ut!==M){if((_!==Si||v!==Si)&&(n.blendEquation(n.FUNC_ADD),_=Si,v=Si),Ut)switch(N){case cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dl:n.blendFunc(n.ONE,n.ONE);break;case fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",N);break}else switch(N){case cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fl:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",N);break}z=null,S=null,w=null,x=null,b.set(0,0,0),k=0,m=N,M=Ut}return}Mt=Mt||at,zt=zt||pt,Vt=Vt||gt,(at!==_||Mt!==v)&&(n.blendEquationSeparate(xt[at],xt[Mt]),_=at,v=Mt),(pt!==z||gt!==S||zt!==w||Vt!==x)&&(n.blendFuncSeparate(yt[pt],yt[gt],yt[zt],yt[Vt]),z=pt,S=gt,w=zt,x=Vt),(mt.equals(b)===!1||Zt!==k)&&(n.blendColor(mt.r,mt.g,mt.b,Zt),b.copy(mt),k=Zt),m=N,M=!1}function Ht(N,at){N.side===Ce?ht(n.CULL_FACE):Y(n.CULL_FACE);let pt=N.side===Be;at&&(pt=!pt),Ot(pt),N.blending===cs&&N.transparent===!1?_t(Rn):_t(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let gt=N.stencilWrite;o.setTest(gt),gt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(N){E!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),E=N)}function te(N){N!==nh?(Y(n.CULL_FACE),N!==C&&(N===ul?n.cullFace(n.BACK):N===sh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),C=N}function ie(N){N!==R&&(I&&n.lineWidth(N),R=N)}function Ae(N,at,pt){N?(Y(n.POLYGON_OFFSET_FILL),(U!==at||G!==pt)&&(U=at,G=pt,a.getReversed()&&(at=-at,pt=-pt),n.polygonOffset(at,pt))):ht(n.POLYGON_OFFSET_FILL)}function Ye(N){N?Y(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function Et(N){N===void 0&&(N=n.TEXTURE0+H-1),W!==N&&(n.activeTexture(N),W=N)}function F(N,at,pt){pt===void 0&&(W===null?pt=n.TEXTURE0+H-1:pt=W);let gt=O[pt];gt===void 0&&(gt={type:void 0,texture:void 0},O[pt]=gt),(gt.type!==N||gt.texture!==at)&&(W!==pt&&(n.activeTexture(pt),W=pt),n.bindTexture(N,at||dt[N]),gt.type=N,gt.texture=at)}function Kt(){let N=O[W];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Xt(){try{n.compressedTexImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Ct(){try{n.compressedTexImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function ft(){try{n.texSubImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function ne(){try{n.texSubImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Rt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function P(){try{n.texStorage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function A(){try{n.texStorage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function q(){try{n.texImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function st(){try{n.texImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function et(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function ut(N,at){u[N]!==at&&(n.pixelStorei(N,at),u[N]=at)}function ct(N){B.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),B.copy(N))}function rt(N){Q.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function lt(N,at){let pt=c.get(at);pt===void 0&&(pt=new WeakMap,c.set(at,pt));let gt=pt.get(N);gt===void 0&&(gt=n.getUniformBlockIndex(at,N.name),n.uniformBlockBinding(at,gt,gt),pt.set(N,gt))}function vt(N,at,pt){let Mt=c.get(at).get(N);l[Mt]!==pt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,pt),l[Mt]=pt)}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,O={},p={},l={},g=new WeakMap,d=[],y=null,f=!1,m=null,_=null,z=null,S=null,v=null,w=null,x=null,b=new Qt(0,0,0),k=0,M=!1,E=null,C=null,R=null,U=null,G=null,B.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:ht,bindFramebuffer:Pt,getBoundFramebuffer:X,drawBuffers:nt,useProgram:ot,setBlending:_t,setMaterial:Ht,setFlipSided:Ot,setCullFace:te,setLineWidth:ie,setPolygonOffset:Ae,setScissorTest:Ye,activeTexture:Et,bindTexture:F,unbindTexture:Kt,compressedTexImage2D:Xt,compressedTexImage3D:Ct,texImage2D:q,texImage3D:st,pixelStorei:ut,getParameter:et,updateUBOMapping:lt,uniformBlockBinding:vt,texStorage2D:P,texStorage3D:A,texSubImage2D:ft,texSubImage3D:ne,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ft,scissor:ct,viewport:rt,reset:It}}function Zg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,u=new Set,p,g=new WeakMap,d=new Set,y=new FinalizationRegistry(P=>d.delete(P)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,A){return f?new OffscreenCanvas(P,A):ks("canvas")}function _(P,A,q){let st=1,et=Ft(P);if((et.width>q||et.height>q)&&(st=q/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ut=Math.floor(st*et.width),ct=Math.floor(st*et.height);p===void 0&&(p=m(ut,ct));let rt=A?m(ut,ct):p;return rt.width=ut,rt.height=ct,rt.getContext("2d").drawImage(P,0,0,ut,ct),qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+ct+")."),rt}else return"data"in P&&qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function z(P){return P.type===je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){n.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,A,q,st,et,ut=!1){if(P!==null){if(n[P]!==void 0)return n[P];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ct;st&&(ct=t.get("EXT_texture_norm16"),ct||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=A;if(A===n.RED&&(q===n.FLOAT&&(rt=n.R32F),q===n.HALF_FLOAT&&(rt=n.R16F),q===n.UNSIGNED_BYTE&&(rt=n.R8),q===n.UNSIGNED_SHORT&&ct&&(rt=ct.R16_EXT),q===n.SHORT&&ct&&(rt=ct.R16_SNORM_EXT)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(rt=n.R8UI),q===n.UNSIGNED_SHORT&&(rt=n.R16UI),q===n.UNSIGNED_INT&&(rt=n.R32UI),q===n.BYTE&&(rt=n.R8I),q===n.SHORT&&(rt=n.R16I),q===n.INT&&(rt=n.R32I)),A===n.RG&&(q===n.FLOAT&&(rt=n.RG32F),q===n.HALF_FLOAT&&(rt=n.RG16F),q===n.UNSIGNED_BYTE&&(rt=n.RG8),q===n.UNSIGNED_SHORT&&ct&&(rt=ct.RG16_EXT),q===n.SHORT&&ct&&(rt=ct.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(rt=n.RG8UI),q===n.UNSIGNED_SHORT&&(rt=n.RG16UI),q===n.UNSIGNED_INT&&(rt=n.RG32UI),q===n.BYTE&&(rt=n.RG8I),q===n.SHORT&&(rt=n.RG16I),q===n.INT&&(rt=n.RG32I)),A===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),q===n.UNSIGNED_INT&&(rt=n.RGB32UI),q===n.BYTE&&(rt=n.RGB8I),q===n.SHORT&&(rt=n.RGB16I),q===n.INT&&(rt=n.RGB32I)),A===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),q===n.UNSIGNED_INT&&(rt=n.RGBA32UI),q===n.BYTE&&(rt=n.RGBA8I),q===n.SHORT&&(rt=n.RGBA16I),q===n.INT&&(rt=n.RGBA32I)),A===n.RGB&&(q===n.UNSIGNED_SHORT&&ct&&(rt=ct.RGB16_EXT),q===n.SHORT&&ct&&(rt=ct.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),A===n.RGBA){let lt=ut?Ts:re.getTransfer(et);q===n.FLOAT&&(rt=n.RGBA32F),q===n.HALF_FLOAT&&(rt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(rt=lt===fe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&ct&&(rt=ct.RGBA16_EXT),q===n.SHORT&&ct&&(rt=ct.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function x(P,A){let q;return P?A===null||A===zi||A===In?q=n.DEPTH24_STENCIL8:A===je?q=n.DEPTH32F_STENCIL8:A===us&&(q=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zi||A===In?q=n.DEPTH_COMPONENT24:A===je?q=n.DEPTH_COMPONENT32F:A===us&&(q=n.DEPTH_COMPONENT16),q}function b(P,A){return z(P)===!0||P.isFramebufferTexture&&P.minFilter!==oe&&P.minFilter!==ke?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function k(P){let A=new WeakRef(P);i.get(P).__ref=A,d.add(A),y.register(P,A,A)}function M(P){let A=i.get(P).__ref;A!==void 0&&(d.delete(A),y.unregister(A))}function E(P){R(P.target)}function C(P){U(P.target)}function R(P){P.removeEventListener("dispose",E),M(P),H(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function U(P){P.removeEventListener("dispose",C),M(P),L(P)}function G(){for(let P of d){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):R(A))}d.clear(),u.clear()}function H(P){let A=i.get(P);if(A.__webglInit===void 0)return;let q=P.source,st=g.get(q);if(st){let et=st[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&I(P),Object.keys(st).length===0&&g.delete(q)}i.remove(P)}function I(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let q=P.source,st=g.get(q);delete st[A.__cacheKey],a.memory.textures--}function L(P){let A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&R(q),P.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(A.__webglFramebuffer[et]))for(let ut=0;ut<A.__webglFramebuffer[et].length;ut++)n.deleteFramebuffer(A.__webglFramebuffer[et][ut]);else n.deleteFramebuffer(A.__webglFramebuffer[et]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[et])}else{if(Array.isArray(A.__webglFramebuffer))for(let et=0;et<A.__webglFramebuffer.length;et++)n.deleteFramebuffer(A.__webglFramebuffer[et]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let et=0;et<A.__webglColorRenderbuffer.length;et++)A.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[et]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let st=P.textures;for(let et=0,ut=st.length;et<ut;et++){let ct=i.get(st[et]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),a.memory.textures--),i.remove(st[et])}i.remove(P)}let D=0;function W(){D=0}function O(){return D}function K(P){D=P}function J(){let P=D;return P>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function B(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function Q(P,A){let q=i.get(P);if(P.isVideoTexture&&ne(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let st=P.image;if(st===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(q,P,A);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function it(P,A){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){_t(q,P,A);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function dt(P,A){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){_t(q,P,A);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function Y(P,A){let q=i.get(P);if(P.version>0&&q.__version!==P.version){Ht(q,P,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}let ht={[ts]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[Hr]:n.MIRRORED_REPEAT},Pt={[oe]:n.NEAREST,[ma]:n.NEAREST_MIPMAP_NEAREST,[Ml]:n.NEAREST_MIPMAP_LINEAR,[ke]:n.LINEAR,[bh]:n.LINEAR_MIPMAP_NEAREST,[tn]:n.LINEAR_MIPMAP_LINEAR},X={[Ah]:n.NEVER,[Ll]:n.ALWAYS,[Th]:n.LESS,[Pl]:n.LEQUAL,[Eh]:n.EQUAL,[Il]:n.GEQUAL,[kh]:n.GREATER,[Ch]:n.NOTEQUAL};function nt(P,A){let q=A.magFilter,st=A.minFilter;if(A.type===je&&A.format!==Ii&&A.format!==Oi&&t.has("OES_texture_float_linear")===!1&&((q!==oe||st!==oe&&st!==ma)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=oe,st=st!==oe&&st!==ke&&A.mipmaps.length>0?ma:oe),n.texParameteri(P,n.TEXTURE_WRAP_S,ht[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ht[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ht[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Pt[q]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Pt[st]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,X[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===oe||A.minFilter!==Ml&&A.minFilter!==tn||A.type===je&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ot(P,A){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",E),k(A));let st=A.source,et=g.get(st);et===void 0&&(et={},g.set(st,et));let ut=B(A);if(ut!==P.__cacheKey){et[ut]===void 0&&(et[ut]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),et[ut].usedTimes++;let ct=et[P.__cacheKey];ct!==void 0&&(et[P.__cacheKey].usedTimes--,ct.usedTimes===0&&I(A)),P.__cacheKey=ut,P.__webglTexture=et[ut].texture}return q}function xt(P,A,q){return Math.floor(Math.floor(P/q)/A)}function yt(P,A,q,st){let ut=P.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,q,st,A.data);else{ut.sort((It,N)=>It.start-N.start);let ct=0;for(let It=1;It<ut.length;It++){let N=ut[ct],at=ut[It],pt=N.start+N.count,gt=xt(at.start,A.width,4),Mt=xt(N.start,A.width,4);at.start<=pt+1&&gt===Mt&&xt(at.start+at.count-1,A.width,4)===gt?N.count=Math.max(N.count,at.start+at.count-N.start):(++ct,ut[ct]=at)}ut.length=ct+1;let rt=e.getParameter(n.UNPACK_ROW_LENGTH),lt=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let It=0,N=ut.length;It<N;It++){let at=ut[It],pt=Math.floor(at.start/4),gt=Math.ceil(at.count/4),Mt=pt%A.width,zt=Math.floor(pt/A.width),Vt=gt,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,zt,Vt,mt,q,st,A.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,rt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function _t(P,A,q){let st=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(st=n.TEXTURE_3D);let et=ot(P,A),ut=A.source;e.bindTexture(st,P.__webglTexture,n.TEXTURE0+q);let ct=i.get(ut);if(ut.version!==ct.__version||et===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let mt=re.getPrimaries(re.workingColorSpace),Zt=A.colorSpace===en?null:re.getPrimaries(A.colorSpace),Ut=A.colorSpace===en||mt===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let lt=_(A.image,!1,s.maxTextureSize);lt=Rt(A,lt);let vt=r.convert(A.format,A.colorSpace),It=r.convert(A.type),N=w(A.internalFormat,vt,It,A.normalized,A.colorSpace,A.isVideoTexture);nt(st,A);let at,pt=A.mipmaps,gt=A.isVideoTexture!==!0,Mt=ct.__version===void 0||et===!0,zt=ut.dataReady,Vt=b(A,lt);if(A.isDepthTexture)N=x(A.format===Oi,A.type),Mt&&(gt?e.texStorage2D(n.TEXTURE_2D,1,N,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,N,lt.width,lt.height,0,vt,It,null));else if(A.isDataTexture)if(pt.length>0){gt&&Mt&&e.texStorage2D(n.TEXTURE_2D,Vt,N,pt[0].width,pt[0].height);for(let mt=0,Zt=pt.length;mt<Zt;mt++)at=pt[mt],gt?zt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,at.width,at.height,vt,It,at.data):e.texImage2D(n.TEXTURE_2D,mt,N,at.width,at.height,0,vt,It,at.data);A.generateMipmaps=!1}else gt?(Mt&&e.texStorage2D(n.TEXTURE_2D,Vt,N,lt.width,lt.height),zt&&yt(A,lt,vt,It)):e.texImage2D(n.TEXTURE_2D,0,N,lt.width,lt.height,0,vt,It,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){gt&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,N,pt[0].width,pt[0].height,lt.depth);for(let mt=0,Zt=pt.length;mt<Zt;mt++)if(at=pt[mt],A.format!==Re)if(vt!==null)if(gt){if(zt)if(A.layerUpdates.size>0){let Ut=Bl(at.width,at.height,A.format,A.type);for(let At of A.layerUpdates){let $t=at.data.subarray(At*Ut/at.data.BYTES_PER_ELEMENT,(At+1)*Ut/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,At,at.width,at.height,1,vt,$t)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,at.width,at.height,lt.depth,vt,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,N,at.width,at.height,lt.depth,0,at.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?zt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,at.width,at.height,lt.depth,vt,It,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,N,at.width,at.height,lt.depth,0,vt,It,at.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{gt&&Mt&&e.texStorage2D(n.TEXTURE_2D,Vt,N,pt[0].width,pt[0].height);for(let mt=0,Zt=pt.length;mt<Zt;mt++)at=pt[mt],A.format!==Re?vt!==null?gt?zt&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,at.width,at.height,vt,at.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,N,at.width,at.height,0,at.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?zt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,at.width,at.height,vt,It,at.data):e.texImage2D(n.TEXTURE_2D,mt,N,at.width,at.height,0,vt,It,at.data)}else if(A.isDataArrayTexture)if(gt){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,N,lt.width,lt.height,lt.depth),zt)if(A.layerUpdates.size>0){let mt=Bl(lt.width,lt.height,A.format,A.type);for(let Zt of A.layerUpdates){let Ut=lt.data.subarray(Zt*mt/lt.data.BYTES_PER_ELEMENT,(Zt+1)*mt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,lt.width,lt.height,1,vt,It,Ut)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,vt,It,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,lt.width,lt.height,lt.depth,0,vt,It,lt.data);else if(A.isData3DTexture)gt?(Mt&&e.texStorage3D(n.TEXTURE_3D,Vt,N,lt.width,lt.height,lt.depth),zt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,vt,It,lt.data)):e.texImage3D(n.TEXTURE_3D,0,N,lt.width,lt.height,lt.depth,0,vt,It,lt.data);else if(A.isFramebufferTexture){if(Mt)if(gt)e.texStorage2D(n.TEXTURE_2D,Vt,N,lt.width,lt.height);else{let mt=lt.width,Zt=lt.height;for(let Ut=0;Ut<Vt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,N,mt,Zt,0,vt,It,null),mt>>=1,Zt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let mt=n.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==mt){mt.appendChild(lt),u.add(A),mt.onpaint=$t=>{let Te=$t.changedElements;for(let yi of u)Te.includes(yi.image)&&(yi.needsUpdate=!0)},mt.requestPaint();return}let Zt;try{Zt=mt.getElementImageDefaultSize(lt)}catch($t){if($t.name!=="InvalidStateError")throw $t;mt.requestPaint();return}let Ut=Math.ceil(Zt.width),At=Math.ceil(Zt.height);if(Ut===0||At===0)return;(Mt||P.__width!==Ut||P.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,At,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ut,P.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,lt,{width:Ut,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(gt&&Mt){let mt=Ft(pt[0]);e.texStorage2D(n.TEXTURE_2D,Vt,N,mt.width,mt.height)}for(let mt=0,Zt=pt.length;mt<Zt;mt++)at=pt[mt],gt?zt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,vt,It,at):e.texImage2D(n.TEXTURE_2D,mt,N,vt,It,at);A.generateMipmaps=!1}else if(gt){if(Mt){let mt=Ft(lt);e.texStorage2D(n.TEXTURE_2D,Vt,N,mt.width,mt.height)}zt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,It,lt)}else e.texImage2D(n.TEXTURE_2D,0,N,vt,It,lt);z(A)&&A.mipmapsAutoUpdate===!0&&S(st),ct.__version=ut.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Ht(P,A,q){if(A.image.length!==6)return;let st=ot(P,A),et=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let ut=i.get(et);if(et.version!==ut.__version||st===!0){e.activeTexture(n.TEXTURE0+q);let ct=re.getPrimaries(re.workingColorSpace),rt=A.colorSpace===en?null:re.getPrimaries(A.colorSpace),lt=A.colorSpace===en||ct===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let vt=A.isCompressedTexture||A.image[0].isCompressedTexture,It=A.image[0]&&A.image[0].isDataTexture,N=[];for(let At=0;At<6;At++)!vt&&!It?N[At]=_(A.image[At],!0,s.maxCubemapSize):N[At]=It?A.image[At].image:A.image[At],N[At]=Rt(A,N[At]);let at=N[0],pt=r.convert(A.format,A.colorSpace),gt=r.convert(A.type),Mt=w(A.internalFormat,pt,gt,A.normalized,A.colorSpace),zt=A.isVideoTexture!==!0,Vt=ut.__version===void 0||st===!0,mt=et.dataReady,Zt=b(A,at);nt(n.TEXTURE_CUBE_MAP,A);let Ut;if(A.isDepthTexture){if(Mt=x(A.format===Oi,A.type),Vt)if(zt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,at.width,at.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,at.width,at.height,0,pt,gt,null)}else if(vt){zt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,Mt,at.width,at.height);for(let At=0;At<6;At++){Ut=N[At].mipmaps;for(let $t=0;$t<Ut.length;$t++){let Te=Ut[$t];A.format!==Re?pt!==null?zt?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,0,0,Te.width,Te.height,pt,Te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,Mt,Te.width,Te.height,0,Te.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,0,0,Te.width,Te.height,pt,gt,Te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,Mt,Te.width,Te.height,0,pt,gt,Te.data)}}}else{if(Ut=A.mipmaps,zt&&Vt){Ut.length>0&&Zt++;let At=Ft(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,Mt,At.width,At.height)}for(let At=0;At<6;At++)if(It){zt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,N[At].width,N[At].height,pt,gt,N[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,N[At].width,N[At].height,0,pt,gt,N[At].data);for(let $t=0;$t<Ut.length;$t++){let yi=Ut[$t].image[At].image;zt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,0,0,yi.width,yi.height,pt,gt,yi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,Mt,yi.width,yi.height,0,pt,gt,yi.data)}}else{zt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,pt,gt,N[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,pt,gt,N[At]);for(let $t=0;$t<Ut.length;$t++){let Te=Ut[$t];zt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,0,0,pt,gt,Te.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,Mt,pt,gt,Te.image[At])}}}z(A)&&A.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ut.__version=et.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Ot(P,A,q,st,et,ut){let ct=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),lt=w(q.internalFormat,ct,rt,q.normalized,q.colorSpace),vt=i.get(A),It=i.get(q);if(It.__renderTarget=A,!vt.__hasExternalTextures){let N=Math.max(1,A.width>>ut),at=Math.max(1,A.height>>ut);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,lt,N,at,A.depth,0,ct,rt,null):e.texImage2D(et,ut,lt,N,at,0,ct,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),ft(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,It.__webglTexture,0,Ct(A)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,et,It.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(P,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let st=A.depthTexture,et=st&&st.isDepthTexture?st.type:null,ut=x(A.stencilBuffer,et),ct=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ft(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(A),ut,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(A),ut,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ut,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,P)}else{let st=A.textures;for(let et=0;et<st.length;et++){let ut=st[et],ct=r.convert(ut.format,ut.colorSpace),rt=r.convert(ut.type),lt=w(ut.internalFormat,ct,rt,ut.normalized,ut.colorSpace);ft(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(A),lt,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(A),lt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,lt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(P,A,q){let st=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(A.depthTexture);et.__renderTarget=A;let ut=st?A.depthTexture.image[0]:A.depthTexture.image;(!et.__webglTexture||ut.width!==A.width||ut.height!==A.height)&&(ut.width=A.width,ut.height=A.height,A.depthTexture.needsUpdate=!0),st?Y(A.depthTexture,0):Q(A.depthTexture,0);let ct=et.__webglTexture,rt=Ct(A),lt=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,vt=A.depthTexture.format===Oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ii)ft(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,lt,ct,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,vt,lt,ct,0);else if(A.depthTexture.format===Oi)ft(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,lt,ct,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,vt,lt,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(P){let A=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let st=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),st){let et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=st}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let st=0;st<6;st++)ie(A.__webglFramebuffer[st],P,st);else P.texture.mipmaps.length>0?ie(A.__webglFramebuffer[0],P,0):ie(A.__webglFramebuffer,P,0);else if(q){A.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[st]),A.__webglDepthbuffer[st]===void 0)A.__webglDepthbuffer[st]=n.createRenderbuffer(),te(A.__webglDepthbuffer[st],P,!1);else{let et=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=A.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ut)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),te(A.__webglDepthbuffer,P,!1);else{let et=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(P,A,q){let st=i.get(P);A!==void 0&&Ot(st.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Ae(P)}function Et(P){let A=P.texture,q=i.get(P),st=i.get(A);P.addEventListener("dispose",C),k(P);let et=P.textures,ut=P.isWebGLCubeRenderTarget===!0,ct=et.length>1;if(ct||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=A.version,a.memory.textures++),ut){q.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(A.mipmaps.length>0){q.__webglFramebuffer[rt]=[];for(let lt=0;lt<A.mipmaps.length;lt++)q.__webglFramebuffer[rt][lt]=n.createFramebuffer()}else q.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let rt=0;rt<A.mipmaps.length;rt++)q.__webglFramebuffer[rt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ct)for(let rt=0,lt=et.length;rt<lt;rt++){let vt=i.get(et[rt]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&ft(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let rt=0;rt<et.length;rt++){let lt=et[rt];q.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[rt]);let vt=r.convert(lt.format,lt.colorSpace),It=r.convert(lt.type),N=w(lt.internalFormat,vt,It,lt.normalized,lt.colorSpace,P.isXRRenderTarget===!0),at=Ct(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,N,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,q.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),te(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),nt(n.TEXTURE_CUBE_MAP,A);for(let rt=0;rt<6;rt++)if(A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)Ot(q.__webglFramebuffer[rt][lt],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,lt);else Ot(q.__webglFramebuffer[rt],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);z(A)?S(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let rt=0,lt=et.length;rt<lt;rt++){let vt=et[rt],It=i.get(vt),N=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,It.__webglTexture),nt(N,vt),Ot(q.__webglFramebuffer,P,vt,n.COLOR_ATTACHMENT0+rt,N,0),z(vt)&&S(N)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,st.__webglTexture),nt(rt,A),A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)Ot(q.__webglFramebuffer[lt],P,A,n.COLOR_ATTACHMENT0,rt,lt);else Ot(q.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,rt,0);z(A)?S(rt):A.mipmaps.length>0&&n.texParameteri(rt,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Ae(P)}function F(P){let A=P.textures;for(let q=0,st=A.length;q<st;q++){let et=A[q];if(z(et)&&et.mipmapsAutoUpdate===!0){let ut=v(P),ct=i.get(et).__webglTexture;e.bindTexture(ut,ct),S(ut),e.unbindTexture()}}}let Kt=[];function Xt(P){if(P.samples>0){if(ft(P)===!1){let A=P.textures,q=P.width,st=P.height,et=n.COLOR_BUFFER_BIT,ut=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=i.get(P),rt=A.length>1;if(rt)for(let vt=0;vt<A.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let vt=0;vt<A.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ct.__webglColorRenderbuffer[vt]);let It=i.get(A[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,q,st,0,0,q,st,et,n.NEAREST),l===!0&&(Kt.length=0,Kt.push(n.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Kt.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let vt=0;vt<A.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,ct.__webglColorRenderbuffer[vt]);let It=i.get(A[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ct(P){return Math.min(s.maxSamples,P.samples)}function ft(P){let A=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ne(P){let A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Rt(P,A){let q=P.colorSpace,st=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==As&&q!==en&&(re.getTransfer(q)===fe?(st!==Re||et!==Je)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",q)),A}function Ft(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=W,this.getTextureUnits=O,this.setTextureUnits=K,this.setTexture2D=Q,this.setTexture2DArray=it,this.setTexture3D=dt,this.setTextureCube=Y,this.rebindTextures=Ye,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=ft,this.dispose=G}function $g(n,t){function e(i,s=en){let r,a=re.getTransfer(s);if(i===Je)return n.UNSIGNED_BYTE;if(i===ya)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Al)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sl)return n.BYTE;if(i===zl)return n.SHORT;if(i===us)return n.UNSIGNED_SHORT;if(i===ga)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===je)return n.FLOAT;if(i===Qe)return n.HALF_FLOAT;if(i===El)return n.ALPHA;if(i===kl)return n.RGB;if(i===Re)return n.RGBA;if(i===Ii)return n.DEPTH_COMPONENT;if(i===Oi)return n.DEPTH_STENCIL;if(i===Cl)return n.RED;if(i===_a)return n.RED_INTEGER;if(i===mi)return n.RG;if(i===va)return n.RG_INTEGER;if(i===wa)return n.RGBA_INTEGER;if(i===Xs||i===js||i===qs||i===Ks)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ba||i===Ma||i===Sa||i===za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Aa||i===Ta||i===Ea||i===ka||i===Ca||i===Ys||i===Ra)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Aa||i===Ta)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ea)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ka)return r.COMPRESSED_R11_EAC;if(i===Ca)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ys)return r.COMPRESSED_RG11_EAC;if(i===Ra)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pa||i===Ia||i===La||i===Da||i===Na||i===Ua||i===Oa||i===Fa||i===Ba||i===Ga||i===Va||i===Wa||i===Ha||i===Xa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ia)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===La)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Da)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Na)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ua)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ba)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ga)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Va)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ha)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ja||i===qa||i===Ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ja)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ya||i===Za||i===Zs||i===$a)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===In?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qg=`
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

}`,ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Us(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pi({vertexShader:Jg,fragmentShader:Qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ic=class extends Li{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,g=null,d=null,y=typeof XRWebGLBinding<"u",f=new ec,m={},_=e.getContextAttributes(),z=null,S=null,v=[],w=[],x=new Gt,b=null,k=null,M=new $e;M.viewport=new de;let E=new $e;E.viewport=new de;let C=[M,E],R=new ua,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Q=v[B];return Q===void 0&&(Q=new ss,v[B]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(B){let Q=v[B];return Q===void 0&&(Q=new ss,v[B]=Q),Q.getGripSpace()},this.getHand=function(B){let Q=v[B];return Q===void 0&&(Q=new ss,v[B]=Q),Q.getHandSpace()};function H(B){let Q=w.indexOf(B.inputSource);if(Q===-1)return;let it=v[Q];it!==void 0&&(it.update(B.inputSource,B.frame,c||a),it.dispatchEvent({type:B.type,data:B.inputSource}))}function I(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",L);for(let B=0;B<v.length;B++){let Q=w[B];Q!==null&&(w[B]=null,v[B].disconnect(Q))}U=null,G=null,f.reset();for(let B in m)delete m[B];if(t.setRenderTarget(z),g=null,p=null,u=null,s=null,S=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),k!==null){let B=k.camera;B.fov=k.fov,B.zoom=k.zoom,B.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(z=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",I),s.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,dt=null,Y=null;_.depth&&(Y=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=_.stencil?Oi:Ii,dt=_.stencil?In:zi);let ht={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(ht),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new Le(p.textureWidth,p.textureHeight,{format:Re,type:Je,depthTexture:new Ji(p.textureWidth,p.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let it={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new Le(g.framebufferWidth,g.framebufferHeight,{format:Re,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function L(B){for(let Q=0;Q<B.removed.length;Q++){let it=B.removed[Q],dt=w.indexOf(it);dt>=0&&(w[dt]=null,v[dt].disconnect(it))}for(let Q=0;Q<B.added.length;Q++){let it=B.added[Q],dt=w.indexOf(it);if(dt===-1){for(let ht=0;ht<v.length;ht++)if(ht>=w.length){w.push(it),dt=ht;break}else if(w[ht]===null){w[ht]=it,dt=ht;break}if(dt===-1)break}let Y=v[dt];Y&&Y.connect(it)}}function D(B,Q){Q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Q=B.near,it=B.far;f.texture!==null&&(f.depthNear>0&&(Q=f.depthNear),f.depthFar>0&&(it=f.depthFar)),R.near=E.near=M.near=Q,R.far=E.far=M.far=it,(U!==R.near||G!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),U=R.near,G=R.far),R.layers.mask=B.layers.mask|6,M.layers.mask=R.layers.mask&-5,E.layers.mask=R.layers.mask&-3;let dt=B.parent,Y=R.cameras;D(R,dt);for(let ht=0;ht<Y.length;ht++)D(Y[ht],dt);R.projectionMatrix.copy(M.projectionMatrix),R.projectionMatrixInverse.copy(M.projectionMatrixInverse),k===null&&B.isPerspectiveCamera&&(k={camera:B,fov:B.fov,zoom:B.zoom}),W(B,R,dt)};function W(B,Q,it){it===null?B.matrix.copy(Q.matrixWorld):(B.matrix.copy(it.matrixWorld),B.matrix.invert(),B.matrix.multiply(Q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Q.projectionMatrix),B.projectionMatrixInverse.copy(Q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=jr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=B)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(R)},this.getCameraTexture=function(B){return m[B]};let O=null;function K(B,Q){if(h=Q.getViewerPose(c||a),d=Q,h!==null){let it=h.views;g!==null&&(t.setRenderTargetFramebuffer(S,g.framebuffer),t.setRenderTarget(S));let dt=!1;it.length!==R.cameras.length&&(R.cameras.length=0,dt=!0);for(let X=0;X<it.length;X++){let nt=it[X],ot=null;if(g!==null)ot=g.getViewport(nt);else{let yt=u.getViewSubImage(p,nt);ot=yt.viewport,X===0&&(t.setRenderTargetTextures(S,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(S))}let xt=C[X];xt===void 0&&(xt=new $e,xt.layers.enable(X),xt.viewport=new de,C[X]=xt),xt.matrix.fromArray(nt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(nt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(ot.x,ot.y,ot.width,ot.height),X===0&&(R.matrix.copy(xt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),dt===!0&&R.cameras.push(xt)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let X=u.getDepthInformation(it[0]);X&&X.isValid&&X.texture&&f.init(X,s.renderState)}if(Y&&Y.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let X=0;X<it.length;X++){let nt=it[X].camera;if(nt){let ot=m[nt];ot||(ot=new Us,m[nt]=ot);let xt=u.getCameraImage(nt);ot.sourceTexture=xt}}}}for(let it=0;it<v.length;it++){let dt=w[it],Y=v[it];dt!==null&&Y!==void 0&&Y.update(dt,Q,c||a)}O&&O(B,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),d=null}let J=new ou;J.setAnimationLoop(K),this.setAnimationLoop=function(B){O=B},this.dispose=function(){}}},ty=new ve,yu=new Yt;yu.set(-1,0,0,0,1,0,0,0,1);function ey(n,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Ul(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,z,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),p(f,m),m.isMeshPhysicalMaterial&&g(f,m,S)):m.isMeshMatcapMaterial?(r(f,m),d(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,_,z):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Be&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Be&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=t.get(m),z=_.envMap,S=_.envMapRotation;z&&(f.envMap.value=z,f.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(S)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(yu),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,z){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=z*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function g(f,m,_){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Be&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function d(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let _=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iy(n,t,e,i){let s={},r={};function a(_,z){let S=z.program;i.uniformBlockBinding(_,S,s[_.id])}function o(_,z){let S=s[_.id];S===void 0&&(d(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",f));let v=z.program;i.updateUBOMapping(_,v);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let z=n.createBuffer(),S=_.__size,v=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,z),n.bufferData(n.UNIFORM_BUFFER,S,v),n.bindBuffer(n.UNIFORM_BUFFER,null),z}function c(_){let z=s[_.id],S=_.uniforms,v=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,z);for(let w=0,x=S.length;w<x;w++){let b=S[w];if(Array.isArray(b))for(let k=0,M=b.length;k<M;k++)h(b[k],w,k,v);else h(b,w,0,v)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,z,S,v){if(p(_,z,S,v)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let k=0;k<x.length;k++){let M=x[k],E=y(M,!0);u(M,_.__data,b),b+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function u(_,z,S){typeof _=="number"||typeof _=="boolean"?z[S]=_:_.isMatrix3?(z[S]=_.elements[0],z[S+1]=_.elements[1],z[S+2]=_.elements[2],z[S+3]=0,z[S+4]=_.elements[3],z[S+5]=_.elements[4],z[S+6]=_.elements[5],z[S+7]=0,z[S+8]=_.elements[6],z[S+9]=_.elements[7],z[S+10]=_.elements[8],z[S+11]=0):ArrayBuffer.isView(_)?z.set(_.subarray(0,z.length-S),S):_.toArray(z,S)}function p(_,z,S,v){let w=_.value,x=z+"_"+S;if(Array.isArray(w)){v[x]===void 0&&(v[x]=[]);let b=v[x],k=!1;for(let M=0;M<w.length;M++)g(w[M],b,M)===!0&&(k=!0);return k}return g(w,v,x)}function g(_,z,S){if(z[S]===void 0)return typeof _=="number"||typeof _=="boolean"?z[S]=_:ArrayBuffer.isView(_)?z[S]=_.slice():z[S]=_.clone(),!0;{let v=z[S];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return z[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(v.equals(_)===!1)return v.copy(_),!0}}return!1}function d(_){let z=_.uniforms,S=0,v=16;for(let x=0,b=z.length;x<b;x++){let k=Array.isArray(z[x])?z[x]:[z[x]];for(let M=0,E=k.length;M<E;M++){let C=k[M],R=Array.isArray(C.value)?C.value:[C.value],U=Array.isArray(z[x])||Array.isArray(C.value),G=S;for(let I=0,L=R.length;I<L;I++){let D=R[I],W=y(D,U),O=S%v,K=O%W.boundary,J=O+K;S+=K,J!==0&&v-J<W.storage&&(S+=v-J),I===0&&(G=S),S+=W.storage}let H=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new H((S-G)/Float32Array.BYTES_PER_ELEMENT),C.__offset=G}}let w=S%v;return w>0&&(S+=v-w),_.__size=S,_.__cache={},this}function y(_,z){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),z===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(_){let z=_.target;z.removeEventListener("dispose",f),n.deleteBuffer(s[z.id]),delete s[z.id],delete r[z.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function sy(){return Fi===null&&(Fi=new ni(ny,16,16,mi,Qe),Fi.name="DFG_LUT",Fi.minFilter=ke,Fi.magFilter=ke,Fi.wrapS=Ri,Fi.wrapT=Ri,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var ro=class{constructor(t={}){let{canvas:e=Ph(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:g=Je}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let y=g,f=new Set([wa,va,_a]),m=new Set([Je,zi,us,In,ya,xa]),_=new Uint32Array(4),z=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,w=null,x=[],b=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1,C=null,R=null,U=null,G=null;this._outputColorSpace=oi;let H=0,I=0,L=null,D=-1,W=null,O=new de,K=new de,J=null,B=new Qt(0),Q=0,it=e.width,dt=e.height,Y=1,ht=null,Pt=null,X=new de(0,0,it,dt),nt=new de(0,0,it,dt),ot=!1,xt=new $i,yt=new $r,_t=!1,Ht=!1,Ot=new ve,te=new j,ie=new de,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function Et(){return L===null?Y:1}let F=i;function Kt(T,V){return e.getContext(T,V)}let Xt,Ct,ft,ne,Rt,Ft,P,A,q,st,et,ut,ct,rt,lt,vt,It,N,at,pt,gt,Mt,zt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",At,!1),F===null){let V="webgl2";if(F=Kt(V,T),F===null)throw Kt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(T){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Wt("WebGLRenderer: "+T.message),T}function Vt(){Xt=new m0(F),Xt.init(),gt=new $g(F,Xt),Ct=new s0(F,Xt,t,gt),ft=new Yg(F,Xt),Ct.reversedDepthBuffer&&p&&ft.buffers.depth.setReversed(!0),R=F.createFramebuffer(),U=F.createFramebuffer(),G=F.createFramebuffer(),ne=new x0(F),Rt=new Dg,Ft=new Zg(F,Xt,ft,Rt,Ct,gt,ne),P=new p0(M),A=new yf(F),Mt=new i0(F,A),q=new g0(F,A,ne,Mt),st=new v0(F,q,A,Mt,ne),N=new _0(F,Ct,Ft),lt=new r0(Rt),et=new Lg(M,P,Xt,Ct,Mt,lt),ut=new ey(M,Rt),ct=new Ug,rt=new Wg(Xt),It=new e0(M,P,ft,st,d,l),vt=new Kg(M,st,Ct),zt=new iy(F,ne,Ct,ft),at=new n0(F,Xt,ne),pt=new y0(F,Xt,ne),ne.programs=et.programs,M.capabilities=Ct,M.extensions=Xt,M.properties=Rt,M.renderLists=ct,M.shadowMap=vt,M.state=ft,M.info=ne}y!==Je&&(k=new b0(y,e.width,e.height,o,s,r));let mt=new ic(M,F);this.xr=mt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=Xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T===void 0||T===Y||(Y=T,this.setSize(it,dt,!1))},this.getSize=function(T){return T.set(it,dt)},this.setSize=function(T,V,tt=!0){if(mt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=T,dt=V,e.width=Math.floor(T*Y),e.height=Math.floor(V*Y),tt===!0&&(e.style.width=T+"px",e.style.height=V+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(it*Y,dt*Y).floor()},this.setDrawingBufferSize=function(T,V,tt){it=T,dt=V,Y=tt,e.width=Math.floor(T*tt),e.height=Math.floor(V*tt),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(y===Je){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(O)},this.getViewport=function(T){return T.copy(X)},this.setViewport=function(T,V,tt,Z){T.isVector4?X.set(T.x,T.y,T.z,T.w):X.set(T,V,tt,Z),ft.viewport(O.copy(X).multiplyScalar(Et()).round())},this.getScissor=function(T){return T.copy(nt)},this.setScissor=function(T,V,tt,Z){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,V,tt,Z),ft.scissor(K.copy(nt).multiplyScalar(Et()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(T){ft.setScissorTest(ot=T)},this.setOpaqueSort=function(T){ht=T},this.setTransparentSort=function(T){Pt=T},this.getClearColor=function(T){return T.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,tt=!0){let Z=0;if(T){let $=!1;if(L!==null){let wt=L.texture.format;$=f.has(wt)}if($){let wt=L.texture.type,Lt=m.has(wt),bt=It.getClearColor(),kt=It.getClearAlpha(),Bt=bt.r,jt=bt.g,se=bt.b;Lt?(_[0]=Bt,_[1]=jt,_[2]=se,_[3]=kt,F.clearBufferuiv(F.COLOR,0,_)):(z[0]=Bt,z[1]=jt,z[2]=se,z[3]=kt,F.clearBufferiv(F.COLOR,0,z))}else Z|=F.COLOR_BUFFER_BIT}V&&(Z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",At,!1),k!==null&&k.dispose(),It.dispose(),ct.dispose(),rt.dispose(),Ft.dispose(),Rt.dispose(),P.dispose(),st.dispose(),q.dispose(),Mt.dispose(),zt.dispose(),et.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Mc),mt.removeEventListener("sessionend",Sc),vn.stop()};function Zt(T){T.preventDefault(),Dl("WebGLRenderer: Context Lost."),E=!0}function Ut(){Dl("WebGLRenderer: Context Restored."),E=!1;let T=ne.autoReset,V=vt.enabled,tt=vt.autoUpdate,Z=vt.needsUpdate,$=vt.type;Vt(),ne.autoReset=T,vt.enabled=V,vt.autoUpdate=tt,vt.needsUpdate=Z,vt.type=$}function At(T){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $t(T){let V=T.target;V.removeEventListener("dispose",$t),Te(V)}function Te(T){yi(T),Rt.remove(T)}function yi(T){let V=Rt.get(T).programs;V!==void 0&&(V.forEach(function(tt){et.releaseProgram(tt)}),(T.isShaderMaterial||T.isNodeMaterial)&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,tt,Z,$,wt){V===null&&(V=Ae);let Lt=$.isMesh&&$.matrixWorld.determinantAffine()<0,bt=wd(T,V,tt,Z,$);ft.setMaterial(Z,Lt);let kt=tt.index,Bt=1;if(Z.wireframe===!0){if(kt=q.getWireframeAttribute(tt),kt===void 0)return;Bt=2}let jt=tt.drawRange,se=tt.attributes.position,Nt=jt.start*Bt,ee=(jt.start+jt.count)*Bt;wt!==null&&(Nt=Math.max(Nt,wt.start*Bt),ee=Math.min(ee,(wt.start+wt.count)*Bt)),kt!==null?(Nt=Math.max(Nt,0),ee=Math.min(ee,kt.count)):se!=null&&(Nt=Math.max(Nt,0),ee=Math.min(ee,se.count));let Me=ee-Nt;if(Me<0||Me===1/0)return;Mt.setup($,Z,bt,tt,kt);let ye,me=at;if(kt!==null&&(ye=A.get(kt),me=pt,me.setIndex(ye)),$.isMesh)Z.wireframe===!0?(ft.setLineWidth(Z.wireframeLinewidth*Et()),me.setMode(F.LINES)):me.setMode(F.TRIANGLES);else if($.isLine){let Ve=Z.linewidth;Ve===void 0&&(Ve=1),ft.setLineWidth(Ve*Et()),$.isLineSegments?me.setMode(F.LINES):$.isLineLoop?me.setMode(F.LINE_LOOP):me.setMode(F.LINE_STRIP)}else $.isPoints?me.setMode(F.POINTS):$.isSprite&&me.setMode(F.TRIANGLES);if($.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))me.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ve=$._multiDrawStarts,Dt=$._multiDrawCounts,Ze=$._multiDrawCount,ue=kt?A.get(kt).bytesPerElement:1,wn=Rt.get(Z).currentProgram.getUniforms();for(let We=0;We<Ze;We++)wn.setValue(F,"_gl_DrawID",We),me.render(Ve[We]/ue,Dt[We])}else if($.isInstancedMesh)me.renderInstances(Nt,Me,$.count);else if(tt.isInstancedBufferGeometry){let Ve=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Dt=Math.min(tt.instanceCount,Ve);me.renderInstances(Nt,Me,Dt)}else me.render(Nt,Me)};function bc(T,V,tt,Z){C!==null&&T.isNodeMaterial&&C.setObject(Z,T),_t===!0&&lt.setState(T,tt,!1),T.transparent===!0&&T.side===Ce&&T.forceSinglePass===!1?(T.side=Be,T.needsUpdate=!0,vs(T,V,Z),T.side=Fe,T.needsUpdate=!0,vs(T,V,Z),T.side=Ce):vs(T,V,Z)}this.compile=function(T,V,tt=null){tt===null&&(tt=T),C!==null&&C.renderStart(T,V,tt),w=rt.get(tt),w.init(V),b.push(w),tt.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),T!==tt&&T.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),Ht=this.localClippingEnabled,_t=lt.init(this.clippingPlanes,Ht),_t===!0&&lt.setGlobalState(this.clippingPlanes,V),C!==null&&vt.render(w.state.shadowsArray,tt,V);let Z=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let wt=$.material;if(wt)if(Array.isArray(wt))for(let Lt=0;Lt<wt.length;Lt++){let bt=wt[Lt];bc(bt,tt,V,$),Z.add(bt)}else bc(wt,tt,V,$),Z.add(wt)}),w=b.pop(),C!==null&&C.renderEnd(),Z},this.compileAsync=function(T,V,tt=null){let Z=this.compile(T,V,tt);return new Promise($=>{function wt(){if(Z.forEach(function(Lt){let kt=Rt.get(Lt).currentProgram;(kt===void 0||kt.isReady())&&Z.delete(Lt)}),Z.size===0){$(T);return}setTimeout(wt,10)}Xt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Io=null;function _d(T){Io&&Io(T)}function Mc(){vn.stop()}function Sc(){vn.start()}let vn=new ou;vn.setAnimationLoop(_d),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(T){Io=T,mt.setAnimationLoop(T),T===null?vn.stop():vn.start()},mt.addEventListener("sessionstart",Mc),mt.addEventListener("sessionend",Sc),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;C!==null&&C.renderStart(T,V);let tt=mt.enabled===!0&&mt.isPresenting===!0,Z=k!==null&&(L===null||tt)&&k.begin(M,L);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(V),V=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,V,L),w=rt.get(T,b.length),w.init(V),w.state.textureUnits=Ft.getTextureUnits(),b.push(w),Ot.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?yt.setFromArrayCamera(V):xt.setFromProjectionMatrix(Ot,di,V.reversedDepth),Ht=this.localClippingEnabled,_t=lt.init(this.clippingPlanes,Ht),v=ct.get(T,x.length),v.init(),x.push(v),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Lt=M.xr.getDepthSensingMesh();Lt!==null&&Lo(Lt,V,-1/0,M.sortObjects)}Lo(T,V,0,M.sortObjects),v.finish(),C!==null&&C.updateLights(w.state.lightsArray),M.sortObjects===!0&&v.sort(ht,Pt),Ye=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ye&&It.addToRenderList(v,T),this.info.autoReset===!0&&this.info.reset(),_t===!0&&lt.beginShadows();let $=w.state.shadowsArray;if(vt.render($,T,V),_t===!0&&lt.endShadows(),(Z&&k.hasRenderPass())===!1){let Lt=v.opaque,bt=v.transmissive;if(w.setupLights(),V.isArrayCamera){let kt=V.cameras;if(bt.length>0)for(let Bt=0,jt=kt.length;Bt<jt;Bt++){let se=kt[Bt];Ac(Lt,bt,T,se)}Ye&&It.render(T);for(let Bt=0,jt=kt.length;Bt<jt;Bt++){let se=kt[Bt];zc(v,T,se,se.viewport)}}else bt.length>0&&Ac(Lt,bt,T,V),Ye&&It.render(T),zc(v,T,V)}L!==null&&I===0&&(Ft.updateMultisampleRenderTarget(L),Ft.updateRenderTargetMipmap(L)),Z&&k.end(M),T.isScene===!0&&T.onAfterRender(M,T,V),Mt.resetDefaultState(),D=-1,W=null,b.pop(),b.length>0?(w=b[b.length-1],Ft.setTextureUnits(w.state.textureUnits),_t===!0&&lt.setGlobalState(M.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?v=x[x.length-1]:v=null,C!==null&&C.renderEnd()};function Lo(T,V,tt,Z){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Lt=V.isArrayCamera?yt:xt;if(!T.frustumCulled||T.intersectsFrustum(Lt)){Z&&ie.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ot);let bt=st.update(T),kt=T.material;kt.visible&&v.push(T,bt,kt,tt,ie.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let Lt=V.isArrayCamera?yt:xt;if(!T.frustumCulled||T.intersectsFrustum(Lt)){let bt=st.update(T),kt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ie.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),ie.copy(bt.boundingSphere.center)),ie.applyMatrix4(T.matrixWorld).applyMatrix4(Ot)),Array.isArray(kt)){let Bt=bt.groups;for(let jt=0,se=Bt.length;jt<se;jt++){let Nt=Bt[jt],ee=kt[Nt.materialIndex];ee&&ee.visible&&v.push(T,bt,ee,tt,ie.z,Nt,V)}}else kt.visible&&v.push(T,bt,kt,tt,ie.z,null,V)}}}let wt=T.children;for(let Lt=0,bt=wt.length;Lt<bt;Lt++)Lo(wt[Lt],V,tt,Z)}function zc(T,V,tt,Z){let{opaque:$,transmissive:wt,transparent:Lt}=T;w.setupLightsView(tt),_t===!0&&lt.setGlobalState(M.clippingPlanes,tt),Z&&ft.viewport(O.copy(Z)),$.length>0&&cr($,V,tt),wt.length>0&&cr(wt,V,tt),Lt.length>0&&cr(Lt,V,tt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Ac(T,V,tt,Z){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let Nt=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Le(1,1,{generateMipmaps:!0,type:Nt?Qe:Je,minFilter:tn,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let wt=w.state.transmissionRenderTarget[Z.id],Lt=Z.viewport||O;wt.setSize(Lt.z*M.transmissionResolutionScale,Lt.w*M.transmissionResolutionScale);let bt=M.getRenderTarget(),kt=M.getActiveCubeFace(),Bt=M.getActiveMipmapLevel();M.setRenderTarget(wt),M.getClearColor(B),Q=M.getClearAlpha(),Q<1&&M.setClearColor(16777215,.5),M.clear(),Ye&&It.render(tt);let jt=M.toneMapping;M.toneMapping=Ui;let se=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),_t===!0&&lt.setGlobalState(M.clippingPlanes,Z),cr(T,tt,Z),Ft.updateMultisampleRenderTarget(wt),Ft.updateRenderTargetMipmap(wt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ee=0,Me=V.length;ee<Me;ee++){let ye=V[ee],{object:me,geometry:Ve,material:Dt,group:Ze}=ye;if(Dt.side===Ce&&me.layers.test(Z.layers)){let ue=Dt.side;Dt.side=Be,Dt.needsUpdate=!0,Tc(me,tt,Z,Ve,Dt,Ze),Dt.side=ue,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Ft.updateMultisampleRenderTarget(wt),Ft.updateRenderTargetMipmap(wt))}M.setRenderTarget(bt,kt,Bt),M.setClearColor(B,Q),se!==void 0&&(Z.viewport=se),M.toneMapping=jt}function cr(T,V,tt){let Z=V.isScene===!0?V.overrideMaterial:null;for(let $=0,wt=T.length;$<wt;$++){let Lt=T[$],{object:bt,geometry:kt,group:Bt}=Lt,jt=Lt.material;jt.allowOverride===!0&&Z!==null&&(jt=Z),bt.layers.test(tt.layers)&&Tc(bt,V,tt,kt,jt,Bt)}}function Tc(T,V,tt,Z,$,wt){C!==null&&$.isNodeMaterial&&C.setObject(T,$),T.onBeforeRender(M,V,tt,Z,$,wt),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(M,V,tt,Z,T,wt),$.transparent===!0&&$.side===Ce&&$.forceSinglePass===!1?($.side=Be,$.needsUpdate=!0,M.renderBufferDirect(tt,V,Z,$,T,wt),$.side=Fe,$.needsUpdate=!0,M.renderBufferDirect(tt,V,Z,$,T,wt),$.side=Ce):M.renderBufferDirect(tt,V,Z,$,T,wt),T.onAfterRender(M,V,tt,Z,$,wt)}function Ec(T){let V=0;for(let tt of T)tt.texture!==null&&V++;return V}function vs(T,V,tt){V.isScene!==!0&&(V=Ae);let Z=Rt.get(T),$=w.state.lights,wt=w.state.shadowsArray,Lt=$.state.version,bt=et.getParameters(T,$.state,wt,V,tt,w.state.lightProbeGridArray),kt=et.getProgramCacheKey(bt),Bt=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=P.get(T.envMap||Z.environment,jt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",$t),Bt=new Map,Z.programs=Bt,Z.programVariants=new Map);let se=Bt.get(kt);if(se!==void 0){if(Z.currentProgram===se&&Z.lightsStateVersion===Lt)return Cc(T,bt),se}else bt.uniforms=et.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,tt,bt),T.onBeforeCompile(bt,M),se=et.acquireProgram(bt,kt),Bt.set(kt,se),Z.uniforms=bt.uniforms;let Nt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=lt.uniform),Cc(T,bt),Z.needsLights=Md(T),Z.lightsStateVersion=Lt,Z.needsLights&&(Nt.ambientLightColor.value=$.state.ambient,Nt.sunLights.value=$.state.sun,Nt.sunLightShadows.value=$.state.sunShadow,Nt.directionalLights.value=$.state.directional,Nt.directionalLightShadows.value=$.state.directionalShadow,Nt.spotLights.value=$.state.spot,Nt.spotLightShadows.value=$.state.spotShadow,Nt.rectAreaLights.value=$.state.rectArea,Nt.ltc_1.value=$.state.rectAreaLTC1,Nt.ltc_2.value=$.state.rectAreaLTC2,Nt.pointLights.value=$.state.point,Nt.pointLightShadows.value=$.state.pointShadow,Nt.hemisphereLights.value=$.state.hemi,Nt.sunShadowMatrix.value=$.state.sunShadowMatrix,Nt.sunShadowCascade.value=$.state.sunShadowCascade,Nt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Nt.spotLightMatrix.value=$.state.spotLightMatrix,Nt.spotLightMap.value=$.state.spotLightMap,Nt.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=Ec(w.state.lightProbeGridArray),Z.currentProgram=se,Z.uniformsList=null,se}function vd(T,V,tt,Z,$){let wt=Rt.get(T),Lt=wt.currentProgram.id+","+Z+","+$,bt=wt.programVariants.get(Lt);return bt===void 0?(bt=vs(T,V,tt),wt.programVariants.set(Lt,bt)):(wt.currentProgram=bt,wt.uniformsList=null,wt.outputColorSpace=Z,wt.toneMapping=$),bt}function kc(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=ds.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Cc(T,V){let tt=Rt.get(T);tt.outputColorSpace=V.outputColorSpace,tt.batching=V.batching,tt.batchingColor=V.batchingColor,tt.instancing=V.instancing,tt.instancingColor=V.instancingColor,tt.instancingMorph=V.instancingMorph,tt.skinning=V.skinning,tt.morphTargets=V.morphTargets,tt.morphNormals=V.morphNormals,tt.morphColors=V.morphColors,tt.morphTargetsCount=V.morphTargetsCount,tt.numClippingPlanes=V.numClippingPlanes,tt.numIntersection=V.numClipIntersection,tt.vertexAlphas=V.vertexAlphas,tt.vertexTangents=V.vertexTangents,tt.toneMapping=V.toneMapping}function wd(T,V,tt,Z,$){V.isScene!==!0&&(V=Ae),Ft.resetTextureUnits();let wt=V.fog,Lt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,bt=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:re.workingColorSpace,kt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Bt=P.get(Z.envMap||Lt,kt),jt=Z.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,se=!!tt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Nt=!!tt.morphAttributes.position,ee=!!tt.morphAttributes.normal,Me=!!tt.morphAttributes.color,ye=Ui;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ye=M.toneMapping);let me=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ve=me!==void 0?me.length:0,Dt=Rt.get(Z),Ze=w.state.lights;if(_t===!0&&(Ht===!0||T!==W)){let xe=T===W&&Z.id===D;lt.setState(Z,T,xe)}let ue=!1,wn=!1;Z.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Ze.state.version||$.isBatchedMesh&&Dt.batching===!1||!$.isBatchedMesh&&Dt.batching===!0||$.isBatchedMesh&&Dt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Dt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Dt.instancing===!1||!$.isInstancedMesh&&Dt.instancing===!0||$.isSkinnedMesh&&Dt.skinning===!1||!$.isSkinnedMesh&&Dt.skinning===!0||$.isInstancedMesh&&Dt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Dt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Dt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Dt.instancingMorph===!1&&$.morphTexture!==null||Dt.envMap!==Bt||Z.fog===!0&&Dt.fog!==wt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==lt.numPlanes||Dt.numIntersection!==lt.numIntersection)||Dt.vertexAlphas!==jt||Dt.vertexTangents!==se||Dt.morphTargets!==Nt||Dt.morphNormals!==ee||Dt.morphColors!==Me||Dt.morphTargetsCount!==Ve||Dt.numLightProbeGrids!==Ec(w.state.lightProbeGridArray)?ue=!0:(Dt.outputColorSpace!==bt||Dt.toneMapping!==ye)&&(wn=!0):(ue=!0,Dt.__version=Z.version);let We=Dt.currentProgram;(ue===!0||wn===!0)&&(We=wn===!0?vd(Z,V,$,bt,ye):vs(Z,V,$),C&&Z.isNodeMaterial&&C.onUpdateProgram(Z,We,Dt));let hr=!1,rn=!1,bn=!1,ce=We.getUniforms(),Oe=Dt.uniforms;if(ft.useProgram(We.program)&&(hr=!0,rn=!0,bn=!0),Z.id!==D&&(D=Z.id,rn=!0),hr||W!==T){ft.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ce.setValue(F,"projectionMatrix",T.projectionMatrix),ce.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ie=ce.map.cameraPosition;Ie!==void 0&&Ie.setValue(F,te.setFromMatrixPosition(T.matrixWorld)),Ct.logarithmicDepthBuffer&&ce.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ce.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),W!==T&&(W=T,rn=!0,bn=!0)}if(Dt.needsLights&&(Ze.state.sunShadowMap.length>0&&ce.setValue(F,"sunShadowMap",Ze.state.sunShadowMap,Ft),Ze.state.directionalShadowMap.length>0&&ce.setValue(F,"directionalShadowMap",Ze.state.directionalShadowMap,Ft),Ze.state.spotShadowMap.length>0&&ce.setValue(F,"spotShadowMap",Ze.state.spotShadowMap,Ft),Ze.state.pointShadowMap.length>0&&ce.setValue(F,"pointShadowMap",Ze.state.pointShadowMap,Ft)),$.isSkinnedMesh){ce.setOptional(F,$,"bindMatrix"),ce.setOptional(F,$,"bindMatrixInverse");let xe=$.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),ce.setValue(F,"boneTexture",xe.boneTexture,Ft))}$.isBatchedMesh&&(ce.setOptional(F,$,"batchingTexture"),ce.setValue(F,"batchingTexture",$._matricesTexture,Ft),ce.setOptional(F,$,"batchingIdTexture"),ce.setValue(F,"batchingIdTexture",$._indirectTexture,Ft),ce.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&ce.setValue(F,"batchingColorTexture",$._colorsTexture,Ft));let xi=tt.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&N.update($,tt,We),(rn||Dt.receiveShadow!==$.receiveShadow)&&(Dt.receiveShadow=$.receiveShadow,ce.setValue(F,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(Oe.envMapIntensity.value=V.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=sy()),rn){if(ce.setValue(F,"toneMappingExposure",M.toneMappingExposure),Dt.needsLights&&bd(Oe,bn),wt&&Z.fog===!0&&ut.refreshFogUniforms(Oe,wt),ut.refreshMaterialUniforms(Oe,Z,Y,dt,w.state.transmissionRenderTarget[T.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let xe=S,Ie=0;for(let Ei of w.state.lightProbeGridArray)Ei.texture!==null&&(xe.textures[Ie]=Ei.texture,xe.min[Ie]=Ei.boundingBox.min,xe.max[Ie]=Ei.boundingBox.max,xe.resolution[Ie]=Ei.resolution,xe.intensity[Ie]=Ei.intensity,Ie++);for(let Ei in xe)xe[Ei].length=Ie;Oe.probesSH.value=xe.textures,Oe.probesMin.value=xe.min,Oe.probesMax.value=xe.max,Oe.probesResolution.value=xe.resolution,Oe.probesIntensity.value=xe.intensity}ds.upload(F,kc(Dt),Oe,Ft)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ds.upload(F,kc(Dt),Oe,Ft),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ce.setValue(F,"center",$.center),ce.setValue(F,"modelViewMatrix",$.modelViewMatrix),ce.setValue(F,"normalMatrix",$.normalMatrix),ce.setValue(F,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let xe=Z.uniformsGroups;for(let Ie=0,Ei=xe.length;Ie<Ei;Ie++){let Pc=xe[Ie];zt.update(Pc,We),zt.bind(Pc,We)}}return We}function bd(T,V){T.ambientLightColor.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Md(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,V,tt){let Z=Rt.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Rt.get(T.texture).__webglTexture=V,Rt.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:tt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let tt=Rt.get(T);tt.__webglFramebuffer=V,tt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,tt=0){L=T,H=V,I=tt;let Z=null,$=!1,wt=!1;if(T){let bt=Rt.get(T);if(bt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(F.FRAMEBUFFER,bt.__webglFramebuffer),O.copy(T.viewport),K.copy(T.scissor),J=T.scissorTest,ft.viewport(O),ft.scissor(K),ft.setScissorTest(J),D=-1;return}else if(bt.__webglFramebuffer===void 0)Ft.setupRenderTarget(T);else if(bt.__hasExternalTextures)Ft.rebindTextures(T,Rt.get(T.texture).__webglTexture,Rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(bt.__boundDepthTexture!==jt){if(jt!==null&&Rt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(T)}}let kt=T.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(wt=!0);let Bt=Rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[V])?Z=Bt[V][tt]:Z=Bt[V],$=!0):T.samples>0&&Ft.useMultisampledRTT(T)===!1?Z=Rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?Z=Bt[tt]:Z=Bt,O.copy(T.viewport),K.copy(T.scissor),J=T.scissorTest}else O.copy(X).multiplyScalar(Y).round(),K.copy(nt).multiplyScalar(Y).round(),J=ot;if(tt!==0&&(Z=R),ft.bindFramebuffer(F.FRAMEBUFFER,Z)&&ft.drawBuffers(T,Z),ft.viewport(O),ft.scissor(K),ft.setScissorTest(J),$){let bt=Rt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,bt.__webglTexture,tt)}else if(wt){let bt=V;for(let kt=0;kt<T.textures.length;kt++){let Bt=Rt.get(T.textures[kt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+kt,Bt.__webglTexture,tt,bt)}}else if(T!==null&&tt!==0){let bt=Rt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,tt)}D=-1};function Rc(T){let V=Rt.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=Ct.textureFormatReadable(T.format),V.__typeReadable=Ct.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,tt,Z,$,wt,Lt,bt=0){if(!(T&&T.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(kt=kt[Lt]),Array.isArray(kt)&&(kt=kt[0]),kt){let Bt=ft.getBoundFramebuffer(F.READ_FRAMEBUFFER);ft.bindFramebuffer(F.READ_FRAMEBUFFER,kt);try{let jt=T.textures[bt],se=jt.format,Nt=jt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+bt);let ee=Rc(jt);if(ee.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Z&&tt>=0&&tt<=T.height-$&&F.readPixels(V,tt,Z,$,gt.convert(se),gt.convert(Nt),wt)}finally{ft.bindFramebuffer(F.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,V,tt,Z,$,wt,Lt,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(kt=kt[Lt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(V>=0&&V<=T.width-Z&&tt>=0&&tt<=T.height-$){let Bt=ft.getBoundFramebuffer(F.READ_FRAMEBUFFER);ft.bindFramebuffer(F.READ_FRAMEBUFFER,kt);let jt=T.textures[bt],se=jt.format,Nt=jt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+bt);let ee=Rc(jt);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.bufferData(F.PIXEL_PACK_BUFFER,wt.byteLength,F.STREAM_READ),F.readPixels(V,tt,Z,$,gt.convert(se),gt.convert(Nt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(F.READ_FRAMEBUFFER,Bt);let ye=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Lh(F,ye,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,wt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Me),F.deleteSync(ye),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,tt=0){let Z=Math.pow(2,-tt),$=Math.floor(T.image.width*Z),wt=Math.floor(T.image.height*Z),Lt=V!==null?V.x:0,bt=V!==null?V.y:0;Ft.setTexture2D(T,0),ft.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,tt,0,0,Lt,bt,$,wt),ft.unbindTexture()},this.copyTextureToTexture=function(T,V,tt=null,Z=null,$=0,wt=0){let Lt,bt,kt,Bt,jt,se,Nt,ee,Me,ye=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(tt!==null)Lt=tt.max.x-tt.min.x,bt=tt.max.y-tt.min.y,kt=tt.isBox3?tt.max.z-tt.min.z:1,Bt=tt.min.x,jt=tt.min.y,se=tt.isBox3?tt.min.z:0;else{let ce=Math.pow(2,-$);Lt=Math.floor(T.width*ce),bt=Math.floor(T.height*ce),T.isDataArrayTexture?kt=ye.depth:T.isData3DTexture?kt=Math.floor(ye.depth*ce):kt=1,Bt=0,jt=0,se=0}Z!==null?(Nt=Z.x,ee=Z.y,Me=Z.z):(Nt=0,ee=0,Me=0);let me=gt.convert(V.format),Ve=gt.convert(V.type),Dt;V.isData3DTexture?(Ft.setTexture3D(V,0),Dt=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ft.setTexture2DArray(V,0),Dt=F.TEXTURE_2D_ARRAY):(Ft.setTexture2D(V,0),Dt=F.TEXTURE_2D),ft.activeTexture(F.TEXTURE0),ft.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),ft.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ft.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);let Ze=ft.getParameter(F.UNPACK_ROW_LENGTH),ue=ft.getParameter(F.UNPACK_IMAGE_HEIGHT),wn=ft.getParameter(F.UNPACK_SKIP_PIXELS),We=ft.getParameter(F.UNPACK_SKIP_ROWS),hr=ft.getParameter(F.UNPACK_SKIP_IMAGES);ft.pixelStorei(F.UNPACK_ROW_LENGTH,ye.width),ft.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ye.height),ft.pixelStorei(F.UNPACK_SKIP_PIXELS,Bt),ft.pixelStorei(F.UNPACK_SKIP_ROWS,jt),ft.pixelStorei(F.UNPACK_SKIP_IMAGES,se);let rn=T.isDataArrayTexture||T.isData3DTexture,bn=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let ce=Rt.get(T),Oe=Rt.get(V),xi=Rt.get(ce.__renderTarget),xe=Rt.get(Oe.__renderTarget);ft.bindFramebuffer(F.READ_FRAMEBUFFER,xi.__webglFramebuffer),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ie=0;Ie<kt;Ie++)rn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(T).__webglTexture,$,se+Ie),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(V).__webglTexture,wt,Me+Ie)),F.blitFramebuffer(Bt,jt,Bt+Lt,jt+bt,Nt,ee,Nt+Lt,ee+bt,F.DEPTH_BUFFER_BIT,F.NEAREST);ft.bindFramebuffer(F.READ_FRAMEBUFFER,null),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||Rt.has(T)){let ce=Rt.get(T),Oe=Rt.get(V);ft.bindFramebuffer(F.READ_FRAMEBUFFER,U),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let xi=0;xi<kt;xi++)rn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ce.__webglTexture,$,se+xi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ce.__webglTexture,$),bn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.__webglTexture,wt,Me+xi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Oe.__webglTexture,wt),$!==0?F.blitFramebuffer(Bt,jt,Bt+Lt,jt+bt,Nt,ee,Nt+Lt,ee+bt,F.COLOR_BUFFER_BIT,F.NEAREST):bn?F.copyTexSubImage3D(Dt,wt,Nt,ee,Me+xi,Bt,jt,Lt,bt):F.copyTexSubImage2D(Dt,wt,Nt,ee,Bt,jt,Lt,bt);ft.bindFramebuffer(F.READ_FRAMEBUFFER,null),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else bn?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Dt,wt,Nt,ee,Me,Lt,bt,kt,me,Ve,ye.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(Dt,wt,Nt,ee,Me,ye.width,ye.height,kt,me,ye.data):F.texSubImage3D(Dt,wt,Nt,ee,Me,Lt,bt,kt,me,Ve,ye):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,wt,Nt,ee,Lt,bt,me,Ve,ye.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,wt,Nt,ee,ye.width,ye.height,me,ye.data):F.texSubImage2D(F.TEXTURE_2D,wt,Nt,ee,Lt,bt,me,Ve,ye);ft.pixelStorei(F.UNPACK_ROW_LENGTH,Ze),ft.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ue),ft.pixelStorei(F.UNPACK_SKIP_PIXELS,wn),ft.pixelStorei(F.UNPACK_SKIP_ROWS,We),ft.pixelStorei(F.UNPACK_SKIP_IMAGES,hr),wt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&F.generateMipmap(Dt),ft.unbindTexture()},this.initRenderTarget=function(T){Rt.get(T).__webglFramebuffer===void 0&&Ft.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ft.setTextureCube(T,0):T.isData3DTexture?Ft.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ft.setTexture2DArray(T,0):Ft.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){H=0,I=0,L=null,ft.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var ry=new Set(`aorta-wstepujaca luk-aorty aorta-piersiowa aorta-brzuszna pien-ramienno-glowowy t-szyjna-wspolna t-szyjna-wspolna-prawa t-szyjna-zewnetrzna t-szyjna-wewnetrzna t-twarzowa t-skroniowa-powierzchowna t-kregowa
 t-podobojczykowa t-podobojczykowa-prawa t-pachowa t-ramienna t-gleboka-ramienia t-promieniowa t-lokciowa luk-dloniowy-powierzchowny tt-dloniowe-wspolne-palcow
 pien-trzewny t-sledzionowa t-watrobowa-wspolna t-krezkowa-gorna t-krezkowa-dolna t-nerkowa t-biodrowa-wspolna t-biodrowa-zewnetrzna t-biodrowa-wewnetrzna
 t-udowa t-gleboka-uda t-podkolanowa t-piszczelowa-przednia t-piszczelowa-tylna t-strzalkowa t-grzbietowa-stopy
 z-glowna-gorna z-glowna-dolna z-ramienno-glowowa-prawa z-ramienno-glowowa-lewa z-szyjna-wewnetrzna z-szyjna-wewnetrzna-prawa z-szyjna-zewnetrzna z-podobojczykowa z-podobojczykowa-prawa z-pachowa z-ramienne z-odpromieniowa z-odlokciowa z-posrodkowa-lokcia z-promieniowe z-lokciowe
 z-nieparzysta z-nieparzysta-krotka z-wrotna z-krezkowa-gorna z-krezkowa-dolna z-sledzionowa z-watrobowe z-nerkowa-prawa z-nerkowa-lewa z-biodrowa-wspolna z-biodrowa-wspolna-prawa z-biodrowa-zewnetrzna z-biodrowa-wewnetrzna
 z-udowa z-gleboka-uda z-podkolanowa z-odpiszczelowa z-odstrzalkowa z-piszczelowe-przednie z-piszczelowe-tylne z-luk-grzbietowy-stopy z-luk-grzbietowy-srodrecza z-twarzowa z-zazuchwowa z-zatoka-esowata z-zatoka-poprzeczna z-splyw-zatok z-zatoka-strzalkowa-gorna
 o-tchawica o-oskrzele-glowne-prawe o-oskrzele-glowne-lewe`.split(/\s+/)),ay="aorta-brzuszna t-udowa t-ramienna t-szyjna-wspolna t-szyjna-wspolna-prawa t-podobojczykowa t-podobojczykowa-prawa aorta-piersiowa luk-aorty t-promieniowa t-lokciowa t-pachowa t-podkolanowa t-piszczelowa-tylna t-piszczelowa-przednia t-biodrowa-wspolna t-biodrowa-zewnetrzna t-nerkowa t-krezkowa-gorna pien-ramienno-glowowy t-szyjna-zewnetrzna t-gleboka-uda t-biodrowa-wewnetrzna t-strzalkowa pien-trzewny t-krezkowa-dolna t-grzbietowa-stopy t-gleboka-ramienia".split(/\s+/),oy="z-glowna-dolna z-udowa z-odpiszczelowa z-odpromieniowa z-szyjna-wewnetrzna z-glowna-gorna z-odlokciowa z-podobojczykowa z-wrotna z-pachowa z-ramienno-glowowa-lewa z-podkolanowa z-odstrzalkowa z-biodrowa-wspolna z-biodrowa-zewnetrzna z-nerkowa-lewa z-ramienno-glowowa-prawa z-krezkowa-gorna z-szyjna-zewnetrzna z-nieparzysta z-posrodkowa-lokcia z-ramienne z-piszczelowe-tylne z-piszczelowe-przednie z-zatoka-strzalkowa-gorna z-gleboka-uda z-sledzionowa z-watrobowe z-biodrowa-wewnetrzna z-krezkowa-dolna z-luk-grzbietowy-stopy z-twarzowa".split(/\s+/),ly="o-tchawica o-plat-gorny-p o-plat-gorny-l o-plat-dolny-p o-plat-dolny-l o-plat-srodkowy o-oskrzele-glowne-prawe o-oskrzele-glowne-lewe o-krtan o-chrzastka-tarczowata o-nos-zewnetrzny o-jama-nosowa o-gardlo o-zatoka-czolowa o-zatoka-szczekowa o-chrzastka-pierscieniowata o-oplucna-scienna o-przepona".split(/\s+/),cy="p-zoladek p-watroba p-okreznica p-przelyk p-jelito-czcze p-jelito-krete p-dwunastnica p-trzustka p-odbytnica p-jezyk p-zeby p-slinianki p-gardlo p-pecherzyk-zolciowy p-sledziona p-jelito-slepe p-wyrostek-robaczkowy p-slinianka-przyuszna p-slinianka-podszczekowa p-siec-wieksza p-wargi".split(/\s+/),hy=/^(pien-plucny|tt?-plucn|z-plucn|zz-plucn)/,uy=/^z-wrotna/,dy=/^z-wrotna--g-/,fy=/^(splot|sploty|sieć|żylny splot|zatoki międzyjamiste)/,py=/^(z-(watrobowe|jadrowa|krezkowa-dolna|twarzowa|zazuchwowa|gleboka-uda|piszczelowe|strzalkowe|posrodkowa|nieparzysta|biodrowa-wewnetrzna|posladkowe|zatoka|splyw|luk-|promieniowe|lokciowe)|t-(jadrowa|nasieniowodu|zaslonowa|sromowa|posladkowa|skroniowa-powierzchowna|twarzowa|gleboka-ramienia|krezkowa-dolna|strzalkowa)|pien-trzewny$)/,my=[[0,0],[0,0],[1.3,2.4],[2.2,5],[4.2,11]],lo=(n,t,e)=>Math.min(e,Math.max(t,n)),nc={t:8,z:9,l:10,n:11,linia:12,otwor:13},gy=[0,0,1.22,2.1,3.7];function yy(n){let t=n.n||[0,-1,0],e=Math.hypot(...t)||1,i=t.map(h=>h/e),s=Math.abs(i[2])<.9?[i[1],-i[0],0]:[0,i[2],-i[1]],r=Math.hypot(...s),a=s.map(h=>h/r),o=[i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0]],l=n.r||1.6,c=[];for(let h=0;h<=28;h++){let u=h/28*2*Math.PI+.001*h;for(let p=0;p<3;p++)c.push(20*(n.x[p]+l*(Math.cos(u)*a[p]+Math.sin(u)*o[p])))}return{i:n.i,s:n.s,cz:n.cz,os:c,r:[50*Math.max(.16,Math.min(.42,l*.16))],p:n.p||3,widok:n.widok,lt:n.lt,rb:n.rb,pier:1,sro:n.x,R:l}}var xy={zolc:0,trzustka:1,slinianka:2};function _y(n,t){let e=n.e,i=new Uint8Array(e.length);e.forEach((a,o)=>{if(t.has(a.i))for(let l=o,c=0;l!=null&&l>=0&&!i[l]&&c<60;c++)i[l]=1,l=e[l].od?e[l].od[0]:-1});let s=new Map,r=[];return e.forEach((a,o)=>{i[o]&&(s.set(o,r.length),r.push(a))}),{...n,e:r.map(a=>a.od?{...a,od:[s.get(a.od[0])??-1,a.od[1]]}:a).map(a=>a.od&&a.od[0]<0?{...a,od:void 0}:a)}}function xu(n,t,e){e&&(n=_y(n,e)),(n.b||n.pk)&&(n={...n,e:[...n.e,...(n.pk||[]).map(yy),...(n.b||[]).map(y=>({...y,br:y,os:[0,0,0],r:[1]}))]});let i=t||{},s=y=>{for(let f=y,m=0;f&&m<14;m++){if(f==="o-naczynia-plucne"||f==="o-korzen-pluca")return!0;f=i[f]&&i[f].od}return!1},r=y=>{for(let f=y,m=0;f&&m<30;m++){if(uy.test(f))return!0;f=i[f]&&i[f].od}return!1},a=n.e.map((y,f)=>{let m=y.os.length/3,_=new Float32Array(y.os.length),z=new Float32Array(m),S=new Float32Array(m),v=y.r.length;for(let x=0;x<_.length;x++)_[x]=y.os[x]/20;for(let x=0;x<m;x++)z[x]=Math.max(.2,(v===m?y.r[x]:y.r[Math.min(v-1,Math.round(x*(v-1)/Math.max(1,m-1)))])/50);for(let x=1;x<m;x++)S[x]=S[x-1]+Math.hypot(_[3*x]-_[3*x-3],_[3*x+1]-_[3*x-2],_[3*x+2]-_[3*x-1]);let w=0;for(let x of z)w+=x;return{nr:f,id:y.i,str:y.s||"S",cz:y.cz||0,rod:y.od?y.od[0]:-1,ul:y.od?y.od[1]:0,n:m,P:_,r:z,s:S,dl:S[m-1]||.01,rs:w/m,dz:[],p:y.p||0,widok:y.widok||null,plec:y.plec||null,wk:!!y.w_kosci,okol:(i[y.i]||{}).r||null,splot:fy.test((i[y.i]||{}).n||""),wst:dy.test(y.i),kol:typeof y.kol=="string"?nc[s(y.i)&&{t:"z",z:"t"}[y.kol]||y.kol]||0:y.l?nc.linia:y.pier?nc.otwor:y.kol||xy[y.bar]||0,kolS:y.kol==="z"&&y.i[0]==="p"&&(y.bar?y.bar==="zyla-wrotna":/wrotn|przypepk|zyla-miedzyzrazik/.test(y.i))?14:0,br:y.br||null,lt:!!y.lt,lin:!!y.l,pier:!!y.pier,sro:y.sro||null,R:y.R||0,rb:-1,bry:[],ciag:!1,kon:S[m-1]||.01,m0:0,m1:0,gl:0}});if(n.b){let y=a.length-n.b.length;for(let f of a){let m=n.e[f.nr],_=f.br?m.rod:m.rb;_!=null&&a[y+_]&&y+_!==f.nr&&(f.rb=y+_,a[f.rb].bry.push(f.nr)),f.br&&(f.rod=-1,f.pusta=!0,f.n=0)}}for(let y of a)y.rod>=0&&(a[y.rod]&&y.rod!==y.nr?a[y.rod].dz.push(y.nr):y.rod=-1);let o=[],l=new Uint8Array(a.length),c=(y,f)=>{if(l[y])return;l[y]=1;let m=a[y];m.gl=f,o.push(y),m.dz.sort((_,z)=>a[_].ul-a[z].ul);for(let _ of m.dz)c(_,f+1)};for(let y of a)y.rod<0&&c(y.nr,0);for(let y of a)l[y.nr]||(y.rod=-1,c(y.nr,0));for(let y of o){let f=a[y],m=f.rod>=0?a[f.rod]:null;hy.test(f.id)?f.kol=1:r(f.id)?f.kol=2:m&&m.kol&&(f.kol=m.kol);let _=i[f.id]&&i[f.id].u;m&&f.ul>.965&&(_==="dalej"||f.r[0]>m.r[m.n-1]*.8)&&(m.ciag=!0,m.kon=Math.max(f.ul*m.dl,.5)),f.p===1&&(f.id==="t-jadrowa"||f.id==="t-jajnikowa")&&(f.p=2),f.p||(f.p=ry.has(f.id)?1:0),f.p===1&&py.test(f.id)&&(f.p=2);let z=1.3*Math.pow(2.05/f.rs,1.25)*lo(Math.pow(80/f.dl,.22),.8,1.3);f.p?z=f.p===1?0:lo(z,...my[Math.min(4,f.p)]):(z=lo(z,1.35,11),f.p=z<2.2?2:z<4.4?3:4),z>1&&(z=z<3.2?1+(z-1)*.72:z-.616),(f.br||f.lin||f.pier||f.kol>7&&f.kol<12)&&(z=gy[Math.min(4,f.p||2)],f.p||(f.p=2)),f.p===1&&m&&m.m0>0&&(z=m.m0,f.p=Math.max(2,m.p)),m&&z>0&&(z*=1+.12*f.ul,z=Math.max(z,m.m0>0?m.m0*Math.pow(m.m1/m.m0,.35+.55*f.ul):0)),f.d0=m?m.d0+f.ul*m.dl:0,f.m0=z,f.m1=z*1.42,f.l0=z>0?Math.log(z):-99,f.lk=1/Math.log(1.42);let S=[1e9,1e9,1e9],v=[-1e9,-1e9,-1e9];for(let w=0;w<f.P.length;w++){let x=w%3;f.P[w]<S[x]&&(S[x]=f.P[w]),f.P[w]>v[x]&&(v[x]=f.P[w])}f.b=[(S[0]+v[0])/2,(S[1]+v[1])/2,(S[2]+v[2])/2,Math.hypot(v[0]-S[0],v[1]-S[1],v[2]-S[2])/2+f.r[0]]}if(n.b){let y=new Set(n.wym||[]),f=/^(linia|linia-or|brzeg|kat|otwor|bruzda|obszar|warstwa|powierzchnia|czesc|naczynia|tetnica|zyla|nerw|gruczoly)$/;for(let m of a){let _=i[m.id]||{},z=0;for(let S=_.od;S&&i[S]&&z<9;S=i[S].od)z++;m.wag=(y.has(m.id)?14:0)+[0,12,8,3,0][m.p]-(f.test(_.typ)?8:0)-(m.lt?5:0)-Math.max(0,z-3)*2}}if(n.odk)for(let y of a)y.odw=n.odk.w[y.id]||0,y.odi=y.odw||(n.odk.s||{})[y.id]||0;let h=new Map;for(let y of a)h.has(y.id)||h.set(y.id,[]),h.get(y.id).push(y.nr);let u=y=>(h.get(y)||[]).reduce((f,m)=>f<0||a[m].dl>a[f].dl?m:f,-1),p=(h.get("z-wrotna")||[]).find(y=>!a[y].cz),g=u("z-watrobowe"),d=null;if(p!=null&&g>=0){let y=u("z-wrotna--g-prawa"),f=u("z-wrotna--g-lewa");d={wrotna:p,zyla:g,gal:[y,f].filter(z=>z>=0),miazsz:46};let m=a[g].d0+a[g].dl+d.miazsz,_=m+(y>=0?a[y].dl:0)-a[p].d0;d.srodek=a[g].d0+a[g].dl+d.miazsz/2;for(let z of a)z.kol===2&&(z.d0+=_)}return{E:a,D:i,poId:h,kolej:o,wrotny:d,odd:!!(n.b||n.pk),sceny:n.sc||{},paczki:n.paczki||[],dz:vy(i),nacz:n.nacz||null,odk:n.odk||null,glowne:new Map([...cy.map((y,f)=>[y,46-f]),...ly.map((y,f)=>[y,46-f]),...ay.map((y,f)=>[y,46-f]),...oy.map((y,f)=>[y,46-f])])}}var vy=n=>{let t=new Map;for(let e in n){let i=n[e].od;i&&(t.has(i)||t.set(i,[]),t.get(i).push(e))}return t};function Gi(n,t,e=[],i=0){for(let s of n.dz.get(t)||[])n.poId.has(s)?e.push(...n.poId.get(s)):i<12&&Gi(n,s,e,i+1);return e}function _u(n,t,e,i){let[s,r]=t.w,a=Math.max(1,Math.floor(r/420)),o=[];for(let g=s;g<s+r;g+=a)o.push(g);let l=new Float32Array(o.length).fill(1e9),c=[],h=Math.min(18,Math.max(5,Math.round(4+t.b[3]/4))),u=0,p=-1;for(let g=0;g<o.length;g++){let d=3*o[g],y=Math.hypot(e[d]-t.b[0],e[d+1]-t.b[1],e[d+2]-t.b[2]);(p<0||y<p)&&(p=y,u=g)}for(let g=0;g<h&&g<o.length;g++){let d=3*o[u];c.push(o[u]);let y=-1;for(let f=0;f<o.length;f++){let m=3*o[f],_=Math.hypot(e[m]-e[d],e[m+1]-e[d+1],e[m+2]-e[d+2]);_<l[f]&&(l[f]=_),l[f]>y&&(y=l[f],u=f)}}n.n=c.length,n.P=new Float32Array(3*n.n),n.N=new Float32Array(3*n.n),c.forEach((g,d)=>{for(let y=0;y<3;y++)n.P[3*d+y]=e[3*g+y],n.N[3*d+y]=i?i[i.length/e.length*3*g+y]:0}),n.r=new Float32Array(n.n).fill(.4),n.s=Float32Array.from({length:n.n},(g,d)=>d),n.dl=Math.max(.01,n.n-1),n.kon=n.dl,n.b=t.b.slice(),n.pusta=!1,n.rs=1}var nn={"kolo-tetnicze-mozgu":{nry:["t-laczaca-przednia","t-laczaca-tylna","t-przednia-mozgu","t-tylna-mozgu"],gal:["t-podstawna","t-szyjna-wewnetrzna","t-srodkowa-mozgu"],widok:[0,-66],cel:[0,-100,1493],mm:[104,92]}},wy=/^z-(sploty-kregowe|splot-(podstawny|odbytniczy|pecherzowy|sterczowy|maciczny|pochwowy|krzyzowy|tarczowy)|zatoki-miedzyjamiste|trzonow-kregow)/;function ti(n,t,e,i){if(n.odd&&!n.poId.has(t)){let a=Gi(n,t);t==="p-uklad-pokarmowy"&&(a=a.filter(c=>n.E[c].br&&!n.E[c].lt&&n.E[c].p<2));let o=c=>a.filter(h=>n.E[h].str===c);return a.length?{str:o("L").length&&o("P").length||o("S").length?"S":o("L").length?"L":"P",nry:a,grupa:!0}:{str:e||"S",nry:[]}}let s=(nn[t]?nn[t].nry:[t]).flatMap(a=>(n.poId.get(a)||[]).filter(o=>!nn[t]||!n.E[o].cz)).filter(a=>!n.E[a].plec||!i||n.E[a].plec===i),r=a=>s.filter(o=>n.E[o].str===a);if(!s.length)return{str:e||"S",nry:[]};if(nn[t]||wy.test(t)||r("S").length)return{str:"S",nry:s};for(let a of[e,"S","L","P"])if(a){let o=r(a);if(o.length)return{str:a,nry:o}}return{str:"S",nry:s}}function er(n,t){if(n.wrotny&&n.E[t].kol===2){let a=n.wrotny,o=er(n,a.zyla),l=t,c=n.E[t].dl,h=[];for(;l>=0&&h.length<30&&n.E[l].kol===2;){h.unshift({nr:l,od:n.E[l].d0,do:c});let u=n.E[l];c=u.rod>=0?u.ul*n.E[u.rod].dl:0,l=u.rod}for(let u of a.gal)u!==t&&o.push({nr:u,od:n.E[u].d0,do:n.E[u].dl,bok:!0});return o.push(...h),o.razem=n.E[t].d0+n.E[t].dl,o.wrotna=!0,o}let e=[],i=t,s=n.E[t].dl;for(;i>=0&&e.length<40;){e.unshift({nr:i,od:0,do:s});let a=n.E[i];s=a.rod>=0?a.ul*n.E[a.rod].dl:0,i=a.rod}let r=0;for(let a of e)a.od=r,r+=a.do;return e.razem=r,e}function Pe(n,t,e){let i=0,s=n.n-1;for(t=lo(t,0,n.dl);s-i>1;){let l=i+s>>1;n.s[l]<=t?i=l:s=l}let r=(t-n.s[i])/Math.max(1e-6,n.s[s]-n.s[i]),a=3*i,o=3*s;return e[0]=n.P[a]+(n.P[o]-n.P[a])*r,e[1]=n.P[a+1]+(n.P[o+1]-n.P[a+1])*r,e[2]=n.P[a+2]+(n.P[o+2]-n.P[a+2])*r,e[3]=n.r[i]+(n.r[s]-n.r[i])*r,e}var co={noc:{tloA:"#33241f",tloB:"#0d090a",podloga:"#e8b48c",podlogaMoc:.16,cien:.75,zywy:"#e0232c",gleb:"#7d0a14",obrys:"#1d0204",polysk:1,tlum:"#6b3a37",tlumMoc:.8,tlumA:.4,duch:"#8f1720",duchJ:"#ff9f8a",duchT:"#d9464a",duchMoc:.74,zloto:"#ffcf6b",poswiata:"#ff5a3c",poswiataMoc:.75,skora:"#f0b394",skoraMoc:.62,wlos:"rgba(255,226,206,.62)",wlosT:"rgba(12,7,7,.55)",kropka:"#ffe9d8"},dzien:{tloA:"#fffaf0",tloB:"#ecdcc0",podloga:"#7b5a3f",podlogaMoc:.2,cien:.32,zywy:"#cf1f2a",gleb:"#86101b",obrys:"#4a0a10",polysk:.8,tlum:"#d9a99c",tlumMoc:.78,tlumA:.5,duch:"#a01f2a",duchJ:"#ffcdbb",duchT:"#c93841",duchMoc:.74,zloto:"#f0a019",poswiata:"#ff8a4a",poswiataMoc:.6,skora:"#c98a6a",skoraMoc:.55,wlos:"rgba(91,68,53,.75)",wlosT:"rgba(255,250,240,.8)",kropka:"#5b2a25"}},sc={noc:{zywy2:"#5a63c8",gleb2:"#1f2160",duch2:"#a9b0ff",tlum2:"#3b3b5e",zywy3:"#1f9aa6",gleb3:"#07404e",duch3:"#8fe6ea",tlum3:"#2b4a4f"},dzien:{zywy2:"#4a53b4",gleb2:"#232766",duch2:"#7f87dc",tlum2:"#b3b2cc",zywy3:"#0f7f8c",gleb3:"#0a4753",duch3:"#8ed3d6",tlum3:"#a9c6c8"}},vu={t:{noc:sc.noc,dzien:sc.dzien},z:{noc:{zywy:"#3a6fd6",gleb:"#10265f",obrys:"#040919",polysk:.92,tlum:"#32405c",duch:"#24468f",duchJ:"#a9c8ff",duchT:"#4f7fd8",poswiata:"#4f8dff",zywy2:"#e0232c",gleb2:"#7d0a14",duch2:"#ff9f8a",tlum2:"#6b3a37"},dzien:{zywy:"#2a5ab8",gleb:"#122a58",obrys:"#0a1733",polysk:.72,tlum:"#a9b6cf",duch:"#27478c",duchJ:"#bcd2f7",duchT:"#4470bd",poswiata:"#5b93f0",zywy2:"#cf1f2a",gleb2:"#86101b",duch2:"#ffcdbb",tlum2:"#d9a99c"}},o:{noc:{zywy:"#e8c9a8",gleb:"#8a5a3c",obrys:"#20120a",tlum:"#5f4c3d",duch:"#8a6a4e",duchJ:"#ffe7c8",duchT:"#d8b48c",poswiata:"#ffd9a0",zywy2:"#8fc7c4",gleb2:"#2f5f60",duch2:"#c8f0ec",tlum2:"#47605f",fala:"#bfe9ff",dod:["#e0343a","#4a7be0","#63b56b","#f0c94a","#ffdf9a","#7fe0e6"]},dzien:{zywy:"#efcfa6",gleb:"#b98455",obrys:"#6b4526",tlum:"#dcc8b0",duch:"#7a5a40",duchJ:"#f3dcc0",duchT:"#a87c56",poswiata:"#e8b070",zywy2:"#4f9a98",gleb2:"#24595a",duch2:"#9ad4d0",tlum2:"#b9d0ce",fala:"#5fb4d8",dod:["#cf1f2a","#2a5ab8","#3d8f4a","#c99a12","#8a4a12","#0f7f8c"]}},p:{noc:{zywy:"#93bf46",gleb:"#3d5a14",obrys:"#10160a",tlum:"#4d5a36",duch:"#5d7a30",duchJ:"#e2f3bd",duchT:"#a5cc70",poswiata:"#e4f29a",zywy2:"#ecb75c",gleb2:"#7c5418",duch2:"#ffe3ab",tlum2:"#6b573a",zywy3:"#e6cdb4",gleb3:"#7d6250",duch3:"#fff1e2",tlum3:"#66554a",fala:"#fff0b0",dod:["#e0343a","#4a7be0","#63b56b","#f0c94a","#ffe08c","#ffb06a","#1f9aa6"]},dzien:{zywy:"#6f9a28",gleb:"#38500f",obrys:"#26350c",tlum:"#c3cfa6",duch:"#5d7a30",duchJ:"#dcebbd",duchT:"#7fa23f",poswiata:"#a8c85a",zywy2:"#d1922a",gleb2:"#7a4f10",duch2:"#f3d08e",tlum2:"#e0cba4",zywy3:"#c99f7c",gleb3:"#7a5438",duch3:"#ecd5bf",tlum3:"#dccabb",fala:"#e8a53a",dod:["#cf1f2a","#2a5ab8","#3d8f4a","#c99a12","#8a3f12","#b8560f","#0f7f8c"]}}},Vi={chrzastka:["#a9cfd6","#8fbcc6",4],miesien:["#9c4a42","#a8544a",3],wiezadlo:["#d9ccb0","#c9b894",3],blona:["#d8c3a6","#cbb18e",4],kosc:["#e2d3b4","#d8c6a2",4],sluzowka:["#d98c84","#d4827a",0],oplucna:["#86c5d8","#5aa6c0",0],wezel:["#7fb872","#5f9e55",1],obszar:["#ffc35a","#e79a1c",4],jama:["#6fd0dc","#2f9fb4",0],przewod:["#6fd0dc","#2f9fb4",0],zatoka:["#b79ae6","#8a68c8",0],jama2:["#e0ab6c","#cf8f3e",0],gruczol:["#d8b070","#c0924c",1],droga:["#e8c9a8","#c79a72",0],szklo:["#cfe0e6","#9fb8c2",0],jelito:["#cf8379","#d2948a",2],krete:["#dba391","#e0b3a2",2],okreznica:["#c99e80","#d0ab8d",2],zoladek:["#d68f7d","#dba290",3],przelyk:["#cb8776","#d09886",3],watroba:["#87463a","#985a4b",1],zolc:["#7d9640","#82a04c",0],trzustka:["#dfb581","#e2c190",1],slinianka:["#dcb492","#debb9b",1],sledziona:["#80485f","#8e5a71",1],zab:["#f3ead4","#f0e4c8",4],mleczny:["#f3f6fb","#eef2f8",0],"mleczny-korzen":["#ece2cc","#e8dabb",4],szkliwo:["#fcf8ee","#f8f2e2",0],zebina:["#e8d29c","#dec384",4],cement:["#cfbb90","#bfa876",4],miazga:["#da5a50","#cb4a41",0],dziaslo:["#df8986","#d27571",0],jezyk:["#d2736c","#c5625a",0],warga:["#d87b70","#cb685c",0],otrzewna:["#8fd0d8","#5fb3c0",0],krezka:["#e4cb92","#d5b670",0],siec:["#ecc976","#deb352",1],tluszcz:["#f0d68e","#e4c268",1],nerw:["#f0c94a","#d8ab1e",0],plat1:["#e89a8c","#e0877a",0],plat2:["#f0c27a","#e6ad55",0],plat3:["#c98fd0","#b574c0",0],plat4:["#8fc4e8","#66a8d8",0],plat5:["#92d0a0","#68b87c",0],segment1:["#e8877c","#dc6f64",0],segment2:["#f0b46a","#e49c42",0],segment3:["#e8d877","#d2be4a",0],segment4:["#a8d67a","#86bd52",0],segment5:["#6fcf9f","#46b37e",0],segment6:["#62c8d2","#3aa9b6",0],segment7:["#7aaef0","#5590dc",0],segment8:["#a596ee","#8573d8",0],segment9:["#d68fe0","#bf70cc",0],segment10:["#ee92b4","#dc7098",0]},xn={blona:[.8,1],sluzowka:[1,1],oplucna:[.16,.5],obszar:[0,1],jama:[.45,.85],przewod:[.45,.85],zatoka:[.62,.9],szklo:[.12,.4],otrzewna:[.16,.5],krezka:[.55,.92],siec:[.62,.95],tluszcz:[.7,1],mleczny:[.42,1],"mleczny-korzen":[.42,1]},ho=(n,t)=>({...co[n],...sc[n],...(vu[t]||vu.t)[n]}),wu=`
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
@media (prefers-reduced-motion:reduce){.a3d-n,.a3d-dym{transition:none}}`,si=n=>{let t=parseInt(n.slice(1,7),16);return[t>>16&255,t>>8&255,t&255].map(e=>(e/=255,e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)))};var by=n=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(n);let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<e.length;i++)e[i]=t.charCodeAt(i);return e},Mu=async n=>{let t=by(n);return typeof DecompressionStream>"u"?My(t):new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},rc=n=>Mu(n);function My(n){let t=10,e=0,i=0,s=new Uint8Array(n[n.length-4]|n[n.length-3]<<8|n[n.length-2]<<16|n[n.length-1]<<24>>>0),r=0,a=g=>{for(;e<g;)i|=n[t++]<<e,e+=8;let d=i&(1<<g)-1;return i>>>=g,e-=g,d},o=g=>{let d=new Uint16Array(16),y=new Uint16Array(16),f=new Uint16Array(g.length);for(let m of g)d[m]++;d[0]=0;for(let m=1;m<16;m++)y[m]=y[m-1]+d[m-1];return g.forEach((m,_)=>{m&&(f[y[m]++]=_)}),{c:d,s:f}},l=g=>{let d=0,y=0,f=0;for(let m=1;m<16;m++){d|=a(1);let _=g.c[m];if(d-_<y)return g.s[f+d-y];f+=_,y=y+_<<1,d<<=1}throw Error("gzip")},c=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],h=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],u=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],p=g=>g<2?0:(g>>1)-1;for(let g=0;!g;){g=a(1);let d=a(2);if(!d){e=i=0;let m=n[t]|n[t+1]<<8;t+=4,s.set(n.subarray(t,t+m),r),r+=m,t+=m;continue}let y,f;if(d===1)y=o(Array.from({length:288},(m,_)=>_<144?8:_<256?9:_<280?7:8)),f=o(Array(30).fill(5));else{let m=a(5)+257,_=a(5)+1,z=a(4)+4,S=Array(19).fill(0),v=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];for(let b=0;b<z;b++)S[v[b]]=a(3);let w=o(S),x=[];for(;x.length<m+_;){let b=l(w);if(b<16)x.push(b);else{let k=b===16?x[x.length-1]:0,M=b===16?3+a(2):b===17?3+a(3):11+a(7);for(;M--;)x.push(k)}}y=o(x.slice(0,m)),f=o(x.slice(m))}for(;;){let m=l(y);if(m<256)s[r++]=m;else{if(m===256)break;{let _=c[m-257]+a(h[m-257]),z=l(f),S=u[z]+a(p(z));for(;_--;)s[r]=s[r-S],r++}}}}return s}var Sy=()=>new Promise(n=>setTimeout(n));function zy(n,t,e,i,s,r,a){a.fill(0,e*3,(e+i)*3);for(let o=s;o<r;o+=3){let l=t[o]*3,c=t[o+1]*3,h=t[o+2]*3,u=n[l],p=n[l+1],g=n[l+2],d=n[c]-u,y=n[c+1]-p,f=n[c+2]-g,m=n[h]-u,_=n[h+1]-p,z=n[h+2]-g,S=y*z-f*_,v=f*m-d*z,w=d*_-y*m;a[l]+=S,a[l+1]+=v,a[l+2]+=w,a[c]+=S,a[c+1]+=v,a[c+2]+=w,a[h]+=S,a[h+1]+=v,a[h+2]+=w}for(let o=e*3,l=(e+i)*3;o<l;o+=3){let c=Math.hypot(a[o],a[o+1],a[o+2]);c>1e-12?(a[o]/=c,a[o+1]/=c,a[o+2]/=c):(a[o]=a[o+1]=0,a[o+2]=1)}}function Ay(n,t,e,i){let s=e>=0?1:-1,r=-1/(s+e),a=n*t*r;i[0]=1+s*n*n*r,i[1]=s*a,i[2]=-s*n,i[3]=a,i[4]=s+t*t*r,i[5]=-t}var bu=1/100;async function ir(n,{plynnie:t=!0}={}){let e={};await Promise.all(Object.keys(n.s).map(async Y=>{e[Y]=await Mu(n.s[Y])}));let i=0,s=0;for(let Y of n.ob){let ht=Y.l==null?1:2;i+=Y.nv*ht,s+=Y.nt*ht}let r=new Float32Array(i*3),a=new Float32Array(i*3),o=new Uint8Array(i),l=new Uint8Array(i),c=new Uint8Array(i),h=n.wl?new Uint8Array(i*4):null,u=new Uint16Array(i),p=new Uint32Array(s*3),g=[],{sy:d,od:y,pl:f,ph:m,no:_}=e,z=0,S=0,v=0,w=0,x=0,b=0,k=0,M=0,E=0,C=0,R=performance.now(),U=()=>{v||(S=d[z++],v=3);let Y=S%5;return S=(S-Y)/5,v--,Y},G=()=>{let Y=0,ht=1,Pt;do Pt=y[w++],Y+=(Pt&127)*ht,ht*=128;while(Pt&128);return Y},H=Math.max(...n.ob.map(Y=>Y.nv)),I=Math.max(...n.ob.map(Y=>Y.nt)),L=new Int32Array(H*3),D=new Float64Array(6),W=new Int32Array(I*3+9),O=new Int32Array(I*3+9),K=new Int32Array(I*3+9),J=new Int32Array(I*3+9),B=new Int32Array(I*3+9),Q=new Uint8Array(I*3+9),it=new Int32Array(I*3+9),dt=[e.a0,e.a1,e.a2,e.w0,e.w1,e.w2,e.w3];for(let Y of n.ob){let ht=E,Pt=C,X=!!Y.w,nt=g.length,ot=0,xt=0,yt=0,_t=0,Ht=(Et,F,Kt)=>{let Xt=ot++,Ct=Xt*3,ft=Et*3,ne=F*3,Rt=Kt*3,Ft=x*3;x++;for(let st=0;st<3;st++){let et=f[Ft+st]|m[Ft+st]<<8,ut=et>>>1^-(et&1);L[Ct+st]=ut+(Kt>=0?L[ft+st]+L[ne+st]-L[Rt+st]:Et>=0?L[ft+st]:0)}let P=ht+Xt,A=(st,et,ut)=>Kt>=0?st[(ht+Et)*et+ut]+st[(ht+F)*et+ut]+1>>1:Et>=0?st[(ht+Et)*et+ut]:128,q=(st,et,ut)=>{let ct=st[et];return ut+(ct>>>1^-(ct&1))&255};if(o[P]=q(dt[0],k,A(o,1,0)),l[P]=q(dt[1],k,A(l,1,0)),c[P]=q(dt[2],k,A(c,1,0)),k++,X){for(let st=0;st<4;st++)h[P*4+st]=q(dt[3+st],M,A(h,4,st));M++}return Xt},Ot=(Et,F,Kt)=>{p[C++]=ht+Et,p[C++]=ht+F,p[C++]=ht+Kt,xt++},te=(Et,F,Kt)=>(W[yt]=Et,O[yt]=F,K[yt]=Kt,Q[yt]=1,yt++),ie=Et=>{Q[Et]=0,J[B[Et]]=J[Et],B[J[Et]]=B[Et]},Ae=Et=>{let F=B[Et];if(F!==Et&&W[F]===O[Et]&&O[F]===W[Et]){ie(F),ie(Et);return}F=J[Et],F!==Et&&W[F]===O[Et]&&O[F]===W[Et]&&(ie(F),ie(Et))};for(;xt<Y.nt;){let Et=[0,0,0];for(let Ct=0;Ct<3;Ct++){let ft=G();Et[Ct]=ft?ot-ft:Ht(ot-1,-1,-1)}Ot(Et[0],Et[1],Et[2]);let F=te(Et[0],Et[1],Et[2]),Kt=te(Et[1],Et[2],Et[0]),Xt=te(Et[2],Et[0],Et[1]);for(J[F]=Kt,J[Kt]=Xt,J[Xt]=F,B[F]=Xt,B[Kt]=F,B[Xt]=Kt,_t=0,it[_t++]=F,it[_t++]=Kt,it[_t++]=Xt;_t;){let Ct=it[--_t];if(!Q[Ct])continue;let ft=U(),ne=W[Ct],Rt=O[Ct];if(ft===0){ie(Ct);continue}if(ft===2){let et=J[Ct],ut=O[et];Ot(Rt,ne,ut),ie(et);let ct=te(ne,ut,Rt);J[ct]=J[Ct],B[ct]=B[Ct],J[B[Ct]]=ct,B[J[Ct]]=ct,J[ct]===Ct&&(J[ct]=ct),B[ct]===Ct&&(B[ct]=ct),Q[Ct]=0,Ae(ct),Q[ct]&&(it[_t++]=ct);continue}if(ft===3){let et=B[Ct],ut=W[et];Ot(Rt,ne,ut),ie(et);let ct=te(ut,Rt,ne);J[ct]=J[Ct],B[ct]=B[Ct],J[B[Ct]]=ct,B[J[Ct]]=ct,J[ct]===Ct&&(J[ct]=ct),B[ct]===Ct&&(B[ct]=ct),Q[Ct]=0,Ae(ct),Q[ct]&&(it[_t++]=ct);continue}let Ft=ft===1?Ht(ne,Rt,K[Ct]):ot-G();Ot(Rt,ne,Ft);let P=te(ne,Ft,Rt),A=te(Ft,Rt,ne),q=B[Ct],st=J[Ct];J[P]=A,B[A]=P,q===Ct?(J[A]=P,B[P]=A):(B[P]=q,J[q]=P,J[A]=st,B[st]=A),Q[Ct]=0,ft===4&&(Ae(P),Q[A]&&Ae(A)),Q[P]&&(it[_t++]=P),Q[A]&&(it[_t++]=A)}}for(let Et=0,F=ht*3;Et<ot*3;Et+=3,F+=3)r[F]=Y.q[0]+L[Et]*Y.q[3],r[F+1]=Y.q[1]+L[Et+1]*Y.q[3],r[F+2]=Y.q[2]+L[Et+2]*Y.q[3];zy(r,p,ht,ot,Pt,C,a);for(let Et=ht*3,F=(ht+ot)*3;Et<F;Et+=3,b+=2){let Kt=_[b],Xt=_[b+1];if(!Kt&&!Xt)continue;let Ct=(Kt>>>1^-(Kt&1))*bu,ft=(Xt>>>1^-(Xt&1))*bu,ne=a[Et],Rt=a[Et+1],Ft=a[Et+2],P=Math.sqrt(Math.max(0,1-Ct*Ct-ft*ft));Ay(ne,Rt,Ft,D);let A=D[0]*Ct+D[3]*ft+ne*P,q=D[1]*Ct+D[4]*ft+Rt*P,st=D[2]*Ct+D[5]*ft+Ft*P,et=Math.hypot(A,q,st)||1;a[Et]=A/et,a[Et+1]=q/et,a[Et+2]=st/et}u.fill(nt,ht,ht+ot),E+=ot;let Ye=(Et,F,Kt,Xt)=>{let Ct=[1e9,1e9,1e9],ft=[-1e9,-1e9,-1e9],ne=0;for(let ut=F*3;ut<(F+ot)*3;ut+=3)for(let ct=0;ct<3;ct++){let rt=r[ut+ct];rt<Ct[ct]&&(Ct[ct]=rt),rt>ft[ct]&&(ft[ct]=rt)}let Rt=Ct.map((ut,ct)=>(ut+ft[ct])/2);for(let ut=F*3;ut<(F+ot)*3;ut+=3)ne=Math.max(ne,Math.hypot(r[ut]-Rt[0],r[ut+1]-Rt[1],r[ut+2]-Rt[2]));let{id:Ft,n:P,la:A,g:q,mat:st,gleb:et}=Y;g.push({id:Ft,n:P,la:A,g:q,mat:st,gleb:et,str:Et,...Y.d,t:[Kt,Y.nt*3],w:[F,ot],b:[...Rt,ne],...Xt?{lustro:!0}:{}})};if(Ye(Y.str||"S",ht,Pt),Y.l!=null){let Et=E-ht,F=C;for(let Kt=ht*3,Xt=E*3,Ct=E*3;Kt<Ct;Kt+=3,Xt+=3)r[Xt]=Y.l-r[Kt],r[Xt+1]=r[Kt+1],r[Xt+2]=r[Kt+2],a[Xt]=-a[Kt],a[Xt+1]=a[Kt+1],a[Xt+2]=a[Kt+2];o.copyWithin(E,ht,ht+ot),l.copyWithin(E,ht,ht+ot),c.copyWithin(E,ht,ht+ot),h&&h.copyWithin(E*4,ht*4,(ht+ot)*4),u.fill(nt+1,E,E+ot);for(let Kt=Pt;Kt<F;Kt+=3)p[C++]=p[Kt]+Et,p[C++]=p[Kt+2]+Et,p[C++]=p[Kt+1]+Et;E+=ot,Ye("P",E-ot,F,1)}t&&performance.now()-R>9&&(await Sy(),R=performance.now())}return{pak:n.pak,n:i,poz:r,nor:a,ao:o,go:l,kr:c,wl:h,nr:u,idx:p,obiekty:g}}function lc(n,t){let e=new n.BufferGeometry,i=t.n,s=new Int16Array(i*4),r=new Uint8Array(i*4),a=new Uint16Array(i*2);for(let c=0;c<i;c++)s[c*4]=t.nor[c*3]*32767,s[c*4+1]=t.nor[c*3+1]*32767,s[c*4+2]=t.nor[c*3+2]*32767,r[c*4]=t.ao[c],r[c*4+1]=t.go[c],r[c*4+2]=t.kr[c],a[c*2]=t.nr[c];e.setAttribute("position",new n.BufferAttribute(t.poz,3)),e.setAttribute("normal",new n.BufferAttribute(s,4,!0)),e.setAttribute("aSw",new n.BufferAttribute(r,4,!0)),e.setAttribute("aNr",new n.BufferAttribute(a,2)),t.wl&&e.setAttribute("aWl",new n.BufferAttribute(t.wl,4,!0)),e.setIndex(new n.BufferAttribute(t.idx,1));let o=[];for(let c of t.obiekty)o[o.length-1]!==c.mat&&(o.push(c.mat),e.addGroup(c.t[0],0,o.length-1)),e.groups[e.groups.length-1].count+=c.t[1];e.userData.maty=o;let l=0;for(let c of t.obiekty)l=Math.max(l,Math.hypot(c.b[0],c.b[1],c.b[2]-780)+c.b[3]);return e.boundingSphere=new n.Sphere(new n.Vector3(0,0,780),l),e}function Ty(n,t=64){let e=new Uint8Array(t*t*t*4),i=(d,y,f,m)=>{let _=Math.imul(d,374761393)^Math.imul(y,668265263)^Math.imul(f,873357470)^Math.imul(m,1103515245);return _=Math.imul(_^_>>>13,1274126177),((_^_>>>16)>>>0)/4294967296},s=(d,y)=>{let f=new Float32Array(d*d*d);for(let v=0;v<f.length;v++)f[v]=i(v%d,(v/d|0)%d,v/d/d|0,y);let m=t/d,_=v=>v*v*v*(v*(v*6-15)+10),z=new Float32Array(t*t*t),S=0;for(let v=0;v<t;v++){let w=v/m|0,x=_(v/m-w),b=(w+1)%d;for(let k=0;k<t;k++){let M=k/m|0,E=_(k/m-M),C=(M+1)%d;for(let R=0;R<t;R++){let U=R/m|0,G=_(R/m-U),H=(U+1)%d,I=(J,B)=>{let Q=f[U+J*d+B*d*d];return Q+(f[H+J*d+B*d*d]-Q)*G},L=I(M,w),D=I(C,w),W=I(M,b),O=I(C,b),K=L+(D-L)*E;z[S++]=K+(W+(O-W)*E-K)*x}}}return z},r=s(4,1),a=s(8,2),o=s(16,3),l=s(32,4),c=8,h=t/c,u=new Float32Array(c*c*c*3);for(let d=0;d<c*c*c;d++)for(let y=0;y<3;y++)u[d*3+y]=.04+.92*i(d%c,(d/c|0)%c,d/c/c|0,9+y);let p=0;for(let d=0;d<t;d++)for(let y=0;y<t;y++)for(let f=0;f<t;f++,p++){let m=(f+.5)/h,_=(y+.5)/h,z=(d+.5)/h,S=m|0,v=_|0,w=z|0,x=9,b=9;for(let k=-1;k<2;k++)for(let M=-1;M<2;M++)for(let E=-1;E<2;E++){let C=((S+E+c)%c+(v+M+c)%c*c+(w+k+c)%c*c*c)*3,R=S+E+u[C]-m,U=v+M+u[C+1]-_,G=w+k+u[C+2]-z,H=R*R+U*U+G*G;H<x?(b=x,x=H):H<b&&(b=H)}e[p*4]=255*(r[p]*.55+a[p]*.3+o[p]*.15),e[p*4+1]=255*(o[p]*.5+l[p]*.5),e[p*4+2]=255*Math.min(1,Math.sqrt(x)),e[p*4+3]=255*Math.min(1,(Math.sqrt(b)-Math.sqrt(x))*1.6)}let g=new n.Data3DTexture(e,t,t,t);return g.format=n.RGBAFormat,g.type=n.UnsignedByteType,g.wrapS=g.wrapT=g.wrapR=n.RepeatWrapping,g.magFilter=n.LinearFilter,g.minFilter=n.LinearMipmapLinearFilter,g.generateMipmaps=!0,g.needsUpdate=!0,g}var Su={noc:{klucz:[1,.925,.82],sila:1.22,wyp:[.62,.7,.82],silaW:.085,tyl:[1,.7,.48],silaT:.62,niebo:[1,.92,.84],silaN:.34,ziemia:[.55,.3,.2],silaZ:.1,mgla:[.03,.021,.018],skora:[1,.7,.52],skoraSila:1.35},dzien:{klucz:[1,.96,.89],sila:1.02,wyp:[.75,.83,.95],silaW:.17,tyl:[1,.93,.84],silaT:.1,niebo:[1,.985,.96],silaN:.52,ziemia:[.86,.66,.52],silaZ:.2,mgla:[.9,.855,.77],skora:[.72,.43,.3],skoraSila:.8}},zu=`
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
}`,Ey=`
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
}`,ky=`
precision highp float; precision highp sampler3D;
uniform sampler3D tSzum; uniform float uKrycie; uniform vec3 uMglaK; uniform vec2 uMgla; uniform vec4 uBarwa, uBarwa2;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; flat in vec3 vWi; flat in float vNt; /* vNt: 1 = narz\u0105d, kt\xF3rego soczewka nie wycina (serce, nerki, m\xF3zg) */
#ifdef WLOKNA
in vec4 vWl;
#endif
layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${zu}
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
}`,Cy=n=>{let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return[16,8,0].map(e=>t((n>>e&255)/255))},St=n=>`vec3(${Cy(n).map(t=>t.toFixed(4)).join(",")})`,oc={kosc:{frag:`
    vec4 a = sz(P * .0085), b = sz(P * .041 + a.r * .15); float por = sz(P * .5).g;
    alb = mix(${St(15261128)}, ${St(14403750)}, smoothstep(.34, .70, a.r) * .85); alb = mix(alb, ${St(15854300)}, smoothstep(.52, .72, b.r) * .30); alb *= .94 + .12 * b.g;
    alb *= 1. + .22 * max(kr, 0.) - .16 * smoothstep(.55, .78, por) * bl; float zag = clamp((1. - ao) * 1.15 - kr * .30, 0., 1.); alb = mix(alb, ${St(8145448)}, smoothstep(.12, .95, zag) * .88); alb *= mix(1., .78, smoothstep(.1, -.8, kr));
    N = relief(N, szg(P * .8).g * .045 + b.g * .09, bl * .6); r = .50 + .14 * b.r; f0 = .040; pod = ${St(11027231)} * alb * .42; owin = .14;`},zab:{frag:`alb = mix(${St(15986401)}, ${St(14468241)}, smoothstep(.08, .7, 1. - ao)); alb *= 1. + .08 * kr; r = .24; f0 = .06; owin = .28; pod = ${St(14723192)} * .10;`},chrzastka:{frag:`float a = sz(P * .02).r; alb = mix(${St(13686223)}, ${St(14867659)}, a); alb = mix(alb, ${St(8810588)}, (1. - ao) * .6); r = .38; f0 = .045; owin = .30; pod = ${St(13216140)} * .08;`},miesien:{wlokna:!0,frag:`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .046, vWl.x * vWi.y * .0022 + vWi.z)), d = sz(vec3(vWl.yz * vWi.x * .15, vWl.x * vWi.y * .005 + vWi.z)); float peczek = smoothstep(.32, .68, w.r), wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.3, mm)), wlo2 = mix(.5, d.g, bl);
    alb = mix(${St(6957866)}, ${St(9654345)}, peczek * .55 + .45 * wlo); alb *= .80 + .26 * wlo + .16 * wlo2; alb = mix(alb, ${St(12488576)}, (1. - smoothstep(.0, .04, abs(w.r - .5))) * .11 * (1. - smoothstep(.5, 1.6, mm)));
    float sc = smoothstep(.30, .70, vWl.w + (wlo - .5) * .40 + (w.r - .5) * .60); vec3 sci = mix(${St(11313551)}, ${St(14472389)}, wlo * .6 + .4 * wlo2); alb = mix(alb, sci, sc);
    ao = ao * mix(1., ao, .55); float zag = clamp((1. - ao) * 1.15 - kr * .25, 0., 1.); alb = mix(alb, alb * ${St(9195592)}, smoothstep(.12, 1., zag)); alb *= 1. + .16 * kr;
    N = relief(N, w.r * .65 + wlo * .14 + wlo2 * .04, .50 * (1. - smoothstep(.5, 1.8, mm)) * (1. - sc * .6)); r = mix(.50, .36, sc); f0 = .042; pod = mix(${St(11550762)} * .10, ${St(13212272)} * .10, sc); owin = .15;`},sciegno:{wlokna:!0,frag:`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .046, vWl.x * vWi.y * .0022 + vWi.z)), d = sz(vec3(vWl.yz * vWi.x * .15, vWl.x * vWi.y * .005 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.4, mm)), wlo2 = mix(.5, d.g, bl);
    alb = mix(${St(10721930)}, ${St(14538440)}, w.r * .45 + wlo * .38 + wlo2 * .17); ao *= mix(1., ao, .4); alb = mix(alb, ${St(8017988)}, clamp((1. - ao) * .7, 0., 1.)); N = relief(N, w.r * .45 + wlo * .16, .4 * (1. - smoothstep(.5, 1.8, mm))); r = .36; f0 = .048; pod = ${St(13212272)} * .08; owin = .20;`},blona:{przezr:!0,dwustronny:!0,frag:`
    vec4 w = sz(P * vec3(.05, .05, .012)), d = sz(P * vec3(.16, .16, .03)); alb = mix(${St(14727590)}, ${St(15983315)}, w.g * .6 + d.g * .4 * bl); r = .32; f0 = .05; owin = .4; alfa *= .50 + .35 * pow(1. - abs(dot(N, V)), 1.5) + .12 * (w.g - .5);`},serce:{wlokna:!0,frag:`
    vec4 a = sz(P * .02), w = szg(vec3(vWl.yz * vWi.x * .050, vWl.x * vWi.y * .0040 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.35, 1.2, mm)); alb = mix(${St(7023144)}, ${St(9982026)}, w.r * .55 + a.r * .25 + wlo * .20); alb *= .86 + .28 * wlo;
    vec4 g = sz(P * .034 + a.gba * .05); float tl = smoothstep(.40, .86, vWl.w * .95 + (a.r - .5) * .60 + (g.r - .5) * .35 + (1. - ao) * .25 - kr * .20), zr = smoothstep(.0, .5, g.b); vec3 tlu = mix(${St(14200950)}, ${St(15718828)}, g.r * .55 + g.g * .45); tlu *= .90 + .12 * zr; alb = mix(alb, tlu, tl * .74);
    alb = mix(alb, alb * ${St(10115664)}, smoothstep(.2, 1., 1. - ao)); alb *= 1. + .12 * kr; N = relief(N, mix(w.r * .35 + wlo * .10, g.b * .55 + g.r * .5, tl), .50 * (1. - smoothstep(.3, 1.2, mm))); r = mix(.34, .30, tl); f0 = .05; pod = mix(${St(11546654)} * .09, ${St(14721104)} * .12, tl); owin = .16;`},krezka:{przezr:!0,dwustronny:!0,frag:`vec4 w = sz(P * .03); alb = mix(${St(14925734)}, ${St(15982790)}, w.r); r = .36; f0 = .05; owin = .4; alfa *= .10 + .42 * pow(1. - abs(dot(N, V)), 2.) + .10 * smoothstep(.5, .75, w.r);`},naczynie:{frag:`vec4 a = sz(P * .05); alb = mix(${St(6184838)}, ${St(8158112)}, a.r); alb = mix(alb, ${St(3089208)}, (1. - ao) * .6); N = relief(N, sz(P * .16).g * .12, bl * .5); r = .30; f0 = .05; pod = ${St(9058912)} * .10; owin = .18;`},zyla:{frag:`vec4 a = sz(P * .05); alb = mix(${St(4611206)}, ${St(6717608)}, a.r); alb = mix(alb, ${St(1844280)}, (1. - ao) * .6); N = relief(N, sz(P * .16).g * .12, bl * .5); r = .30; f0 = .05; pod = ${St(5913200)} * .08; owin = .18;`},pluco:{frag:`
    vec4 a = sz(P * .012), k = sz(P * .021 + a.rgb * .05), m = sz(P * .062); alb = mix(${St(12615800)}, ${St(14528420)}, a.r * .6 + m.b * .55); float ln = (1. - smoothstep(.02, .16, k.a)) * .55 + (1. - smoothstep(.02, .22, m.a)) * .30 * (1. - smoothstep(.6, 2., mm)); alb = mix(alb, ${St(5124152)}, ln * (.35 + .5 * a.g)); alb = mix(alb, ${St(7221036)}, smoothstep(.2, 1., 1. - ao) * .8); alb *= 1. + .10 * kr;
    N = relief(N, m.b * .9 + k.b * .8, .35 * (1. - smoothstep(.8, 2.6, mm))); r = .42; f0 = .05; pod = ${St(13652026)} * .13; owin = .24;`},narzad:{frag:`
    int od = int(vKo.w * 255. + .5); vec3 bz = pow(vKo.rgb, vec3(2.2)); vec4 a = sz(P * .014), b = sz(P * .05); alb = bz * (.82 + .36 * a.r) * (.90 + .20 * b.g); float h = b.r * .5; r = .30 + .10 * a.g; f0 = .055;
    if (od == 1) { float z1 = 1. - smoothstep(.35, 1.1, mm); vec4 k = szg(P * .036 + sz(P * .016 + .3).rgb * .14); float kb = mix(.5, smoothstep(.1, .85, k.b), z1); alb *= .86 + .22 * (1. - kb); h = -kb * .45; r = .36; }                       /* gruczo\u0142: zraziki */
    else if (od == 2) { vec4 k = sz(vec3(P.xy * .035, P.z * .035) + a.rgb * .12); float zy = 1. - smoothstep(.0, .05, abs(k.r - .5)); alb = mix(alb, ${St(11547948)}, zy * .30 * bl); h += k.g * .3; r = .28; }                /* jelito: naczy\u0144ka */
    else if (od == 3) { vec4 k = sz(P * vec3(.10, .10, .022)); alb *= .86 + .26 * k.g; h = k.g * .5; r = .33; }                                                             /* \u015Bciana mi\u0119\u015Bniowa */
    else if (od == 4) { alb *= .93 + .14 * sz(P * .3).g; r = .38; }
    alb = mix(alb, alb * alb * 1.1 + ${St(2755594)} * .35, smoothstep(.12, 1., 1. - ao) * .85); alb *= 1. + .14 * kr; N = relief(N, h, .36 * (1. - smoothstep(.25, 1.1, mm))); pod = alb * vec3(.45, .17, .12) * .45; owin = .18;`},mozg:{frag:`
    vec4 a = sz(P * .02), b = sz(P * .07); alb = mix(${St(13870228)}, ${St(15124662)}, a.r * .7 + b.g * .3); float br = clamp((1. - ao) * 1.35 - kr * .45, 0., 1.); alb = mix(alb, ${St(8272436)}, smoothstep(.15, 1., br) * .9); float zy = 1. - smoothstep(.0, .035, abs(sz(P * .045 + 3.).r - .5)); alb = mix(alb, ${St(10893876)}, zy * .22 * bl); alb *= 1. + .12 * max(kr, 0.);
    N = relief(N, b.g * .22, .4 * bl); r = .26 + .1 * a.g; f0 = .06; pod = ${St(14703176)} * .12; owin = .22;`},istota:{frag:`vec4 a = sz(P * .03), b = sz(P * .10); alb = mix(${St(14468786)}, ${St(15721170)}, a.r * .7 + b.g * .3); alb = mix(alb, ${St(9329228)}, smoothstep(.1, 1., 1. - ao) * .8); alb *= 1. + .12 * kr; N = relief(N, b.g * .2, .35 * bl); r = .32; f0 = .055; pod = ${St(14711384)} * .10; owin = .24;`},mozdzek:{frag:`vec4 a = sz(P * .03); vec2 q = vec2(length(vec2(vPs.y + 82., vPs.z - 1482.)), atan(vPs.z - 1482., vPs.y + 82.)); float fo = sin((q.y * 46. + vPs.x * .012 + a.r * 2.2) + q.x * .25), li = smoothstep(-.2, -.95, fo) * (1. - smoothstep(.35, 1.4, mm)); alb = mix(${St(12947072)}, ${St(14529442)}, a.r); alb = mix(alb, ${St(7615534)}, clamp(smoothstep(.12, 1., 1. - ao + max(-kr, 0.) * .5) * .85 + li * .45, 0., 1.)); alb *= 1. + .14 * max(kr, 0.); N = relief(N, fo * .22, .5 * (1. - smoothstep(.35, 1.4, mm))); r = .30; f0 = .055; pod = ${St(14703176)} * .11; owin = .22;`},oko:{frag:`
    int od = int(vKo.w * 255. + .5); vec3 bz = pow(vKo.rgb, vec3(2.2)); vec4 a = sz(P * .12); alb = bz * (.93 + .14 * a.r); r = .12; f0 = .08; owin = .3; if (od == 1) { alb = mix(alb, ${St(12076604)}, (1. - smoothstep(0., .03, abs(a.r - .5))) * .22 * bl); } if (od == 2) { alb *= .55 + .9 * sz(P * .45).g; r = .3; }`},rogowka:{przezr:!0,frag:"alb = vec3(.02); r = .06; f0 = .10; owin = .1; alfa *= .10 + .9 * pow(1. - abs(dot(N, V)), 3.) + 1.2 * pow(max(dot(N, normalize(uKlucz + V)), 0.), 180.);"},przepona:{wlokna:!0,dwustronny:!0,frag:`
    vec4 w = sz(vec3(vWl.yz * vWi.x * .05, vWl.x * vWi.y * .0030 + vWi.z)); float wlo = mix(.5, w.g, 1. - smoothstep(.4, 1.6, mm)); vec2 q = (vPs.xy - vec2(0., -112.)) / vec2(74., 40.); float srod = 1. - smoothstep(.55, 1.05, length(q) + (wlo - .5) * .3); srod *= smoothstep(1118., 1150., vPs.z); alb = mix(mix(${St(7221036)}, ${St(9851466)}, w.r * .6 + wlo * .4), mix(${St(11313551)}, ${St(14472389)}, w.r), srod); ao *= mix(1., ao, .4); alb *= mix(1., .7, smoothstep(.2, 1., 1. - ao)); N = relief(N, w.r * .5, .4 * (1. - smoothstep(.5, 1.8, mm))); r = .44; pod = ${St(11550762)} * .10; owin = .2;`},ucho:{frag:`vec4 a = sz(P * .03); alb = mix(${St(13209464)}, ${St(14528666)}, a.r); alb = mix(alb, ${St(8010286)}, clamp((1. - ao) * .9, 0., 1.)); r = .48; f0 = .04; pod = ${St(13649194)} * .20; owin = .3;`},dziaslo:{frag:`vec4 a = sz(P * .08); alb = mix(${St(12946048)}, ${St(14528678)}, a.r); alb = mix(alb, ${St(9062978)}, (1. - ao) * .6); r = .24; f0 = .055; pod = ${St(13647914)} * .12; owin = .22;`},skora:{przezr:!0,frag:""}};oc.skora.caly=`
precision highp float; uniform float uKrycie; uniform vec3 uSkora; uniform float uSkoraSila, uJasne;
in vec3 vPk, vPs, vN; in vec3 vSw; flat in vec4 vSt; flat in vec4 vKo; in float vGl; layout(location = 0) out vec4 wyjscie;
#define gl_FragColor wyjscie
${zu}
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
}`;var ac={watroba:[8276032,0],"pecherzyk-zolciowy":[7306821,0],zoladek:[13208188,3],sledziona:[7620170,0],nerka:[9853520,0],"pecherz-moczowy":[13081222,3],nadnercze:[13673038,1],trzustka:[14530460,1],dwunastnica:[13339252,2],"jelito-czcze":[13866629,2],"jelito-krete":[13671052,2],katnica:[12619386,2],okreznica:[12487800,2],odbytnica:[12354676,3],"wyrostek-robaczkowy":[13340800,2],"wiezadla-macicy":[13803660,3],przelyk:[12615794,3],gruczol:[13803648,1],tarczyca:[12087910,1],"slinianka-przyuszna":[14532526,1],"slinianka-podzuchwowa":[14266518,1],"slinianka-podjezykowa":[14266518,1],grasica:[14201996,1],jezyk:[12607578,4],macica:[13866120,3],"szyjka-macicy":[14264218,3],jajnik:[15259332,1],jajowod:[14391948,0],pochwa:[13667972,3],jadro:[14467240,0],najadrze:[13539972,1],prostata:[12747372,1],"pecherzyk-nasienny":[13672576,1],nasieniowod:[14204836,0],moczowod:[13804686,0],cewka:[13209472,0],pracie:[11832454,3],twardowka:[14538442,1],teczowka:[8018488,2],naczyniowka:[788488,0],soczewka:[1182730,0],"nerw-wzrokowy":[15260084,0],"gruczol-lzowy":[13214356,1],przysadka:[13208184,0],szyszynka:[12091504,0]},Ry=n=>ac[n]||ac[Object.keys(ac).find(t=>n.startsWith(t))]||[12619904,0],Py=null;function nr(n,{motyw:t="noc",wstawki:e={},tekstura:i,przezroczyste:s=!1}={}){let r=l=>new n.Vector3(...l),a={uKlucz:{value:r([-.46,.62,.64]).normalize()},uKluczK:{value:r([1,1,1])},uWyp:{value:r([.85,.05,.5]).normalize()},uWypK:{value:r([0,0,0])},uTylK:{value:r([0,0,0])},uNiebo:{value:r([0,0,0])},uZiemia:{value:r([0,0,0])},uMglaK:{value:r([0,0,0])},uMgla:{value:new n.Vector2(0,0)},uSkora:{value:r([1,.7,.5])},uSkoraSila:{value:1},uJasne:{value:0},tSzum:{value:i||(Py||=Ty(n))}},o={wspolne:a,zrobione:new Map,nazwaMotywu:t};return o.motyw=(l,c=l,h=0)=>{let u=Su[l],p=Su[c],g=(d,y,f)=>d.value.fromArray(u[y].map((m,_)=>m*(f?u[f]:1)*(1-h)+p[y][_]*(f?p[f]:1)*h));g(a.uKluczK,"klucz","sila"),g(a.uWypK,"wyp","silaW"),g(a.uTylK,"tyl","silaT"),g(a.uNiebo,"niebo","silaN"),g(a.uZiemia,"ziemia","silaZ"),g(a.uMglaK,"mgla"),g(a.uSkora,"skora"),a.uSkoraSila.value=u.skoraSila*(1-h)+p.skoraSila*h,a.uJasne.value=(l==="dzien")*(1-h)+(c==="dzien")*h,o.nazwaMotywu=h<.5?l:c},o.motyw(t),o.material=(l,c)=>{let h=oc[l]||oc.narzad,u=!!h.wlokna,p=(h.caly||ky).replace("/*MATERIAL*/",h.frag||"").replace("/*WSTAWKA_FRAG*/",e.frag||"").replace("/*WSTAWKA_ALFA*/",e.alfa||""),g=new n.ShaderMaterial({glslVersion:n.GLSL3,vertexShader:Ey,fragmentShader:p.replace(/^\s*precision highp float;/m,""),uniforms:{...a,tStan:{value:c},uKrycie:{value:1},...e.uniformy||{}},defines:u?{WLOKNA:1}:{},transparent:s||!!h.przezr,depthWrite:!s&&!h.przezr,side:h.dwustronny?n.DoubleSide:n.FrontSide});return g.name=l,g.toneMapped=!0,g},o.stan=l=>{if(l._stan)return l._stan;let c=l.obiekty.length,h=new Uint8Array(c*12);l.obiekty.forEach((p,g)=>{h[g*4]=255,h[g*4+3]=p.gleb*60;let d=Ry(p.id);h[(2*c+g)*4]=Math.min(255,p.sz||20),h[(2*c+g)*4+1]=Math.min(255,(p.dl||100)/4),h[(2*c+g)*4+2]=g*73&255,h[(c+g)*4]=d[0]>>16,h[(c+g)*4+1]=d[0]>>8&255,h[(c+g)*4+2]=d[0]&255,h[(c+g)*4+3]=d[1]});let u=new n.DataTexture(h,c,3,n.RGBAFormat,n.UnsignedByteType);return u.minFilter=u.magFilter=n.NearestFilter,u.generateMipmaps=!1,u.unpackAlignment=1,u.needsUpdate=!0,l._stan={tekstura:u,dane:h,ustaw(p,{alfa:g,ton:d,blask:y,nt:f}){f!=null&&(h[(2*c+p)*4+3]=f?255:0),g!=null&&(h[p*4]=Math.round(g*255)),d!=null&&(h[p*4+1]=Math.round(d*255)),y!=null&&(h[p*4+2]=Math.round(y*255))},odswiez(){u.needsUpdate=!0}}},o.lista=l=>{let c=o.stan(l).tekstura,h=[];for(let u of l.obiekty)h[h.length-1]!==u.mat&&h.push(u.mat);return h.map(u=>o.material(u,c))},o}var sr={Mesh:pe,BufferGeometry:ge,BufferAttribute:le,Sphere:li,Vector3:j,Data3DTexture:ns,RGBAFormat:Re,UnsignedByteType:Je,RepeatWrapping:ts,LinearFilter:ke,LinearMipmapLinearFilter:tn,Vector2:Gt,ShaderMaterial:pi,GLSL3:ze,DoubleSide:Ce,FrontSide:Fe,DataTexture:ni,NearestFilter:oe};async function ms(n){if(!n||!n.z)return n;let t=await rc(n.z),e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),s=4+e,r=()=>{let h=0,u=1,p;do p=t[s++],h+=(p&127)*u,u*=128;while(p>127);return h%2?-(h+1)/2:h/2},a=i.map(h=>{let{n:u,nr:p,...g}=h,d=new Int32Array(3*u),y=new Array(p||u);for(let m=0;m<3;m++){let _=0,z=0;for(let S=0;S<u;S++){let v=r()+(S>1?2*_-z:_);z=_,_=v,d[3*S+m]=v}}let f=0;for(let m=0;m<y.length;m++)y[m]=f+=r();return{...g,os:d,r:y}}),{z:o,n:l,...c}=n;return{...c,v:1,e:a}}var Au=-9e3,cc=220,fo="uniform highp sampler2D uSoczT;uniform vec2 uSoczE;uniform float uSoczD,uSoczM,uSzklo;",hc="uniform vec4 uTnK;uniform float uTnM;",po="float soczewka(vec3 pk){if(uSoczM<.001)return 1.;vec2 c=texture(uSoczT,gl_FragCoord.xy/uSoczE).rg;if(c.g<-8000.)return 1.;float d=-pk.z-uSoczD;return smoothstep(0.,1.,clamp((d-c.r)/max(c.g-c.r,.5),0.,1.));}",uo=class{constructor(){this.rt=new Le(4,4,{format:mi,type:Qe,minFilter:ke,magFilter:ke,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});let t=this.geo=new Bs;t.setAttribute("position",new le(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]),this.a=new rs(new Float32Array(4*cc),4),this.b=new rs(new Float32Array(4*cc),4),this.a.setUsage(Ja),this.b.setUsage(Ja),t.setAttribute("iA",this.a),t.setAttribute("iB",this.b),t.instanceCount=0,this.mat=new we({glslVersion:ze,uniforms:{uPx:{value:1},uE:{value:new Gt},uD:{value:0}},depthTest:!1,depthWrite:!1,transparent:!0,blending:mn,blendEquation:fa,blendSrc:hi,blendDst:hi,vertexShader:"precision highp float;in vec3 position;in vec4 iA;in vec4 iB;uniform mat4 viewMatrix,projectionMatrix;uniform float uPx;uniform vec2 uE;uniform float uD;out vec2 vU;flat out vec4 vQ;void main(){vec4 c=viewMatrix*vec4(iA.xyz,1.);float d=-c.z;vec4 p=projectionMatrix*c;p.xy+=position.xy*iA.w*2./uE*p.w;gl_Position=p;vU=position.xy;vQ=vec4(d-uD,iB.x,iA.w*d/uPx,iB.y);}",fragmentShader:"precision highp float;in vec2 vU;flat in vec4 vQ;out vec4 w;float ciecie(float f){float b=smoothstep(.58,1.,f);return vQ.x-vQ.y-.95*vQ.z*f-1500.*b*b*b-(1.-vQ.w)*1500.;}void main(){float f=length(vU);if(f>=1.||vQ.w<=0.)discard;w=vec4(ciecie(f)-1.,ciecie(max(0.,f-.22))+2.5,0.,1.);}"});let e=this.siatka=new pe(t,this.mat);e.frustumCulled=!1,this.scena=new Se,this.scena.add(e),this.scena.matrixWorldAutoUpdate=!1,this.u={uSoczT:{value:this.rt.texture},uSoczE:{value:new Gt(1,1)},uSoczD:{value:0},uSoczM:{value:0},uSzklo:{value:.3},uTnK:{value:new de(0,0,0,1)},uTnM:{value:0},uPrzT:{value:null}}}rozmiar(t,e,i){this.rt.setSize(Math.max(8,Math.ceil(t/4)),Math.max(8,Math.ceil(e/4))),this.W=t,this.H=e,this.u.uSoczE.value.set(t*i,e*i)}ustaw(t){this.lista=t;let e=0,i=Math.min(cc,t.length);for(let s=0;s<i;s++){let r=t[s];this.a.setXYZW(s,r.x,r.y,r.z,r.R),this.b.setXYZW(s,r.zapas,r.sila,0,0),r.sila>e&&(e=r.sila)}this.geo.instanceCount=i,this.a.needsUpdate=this.b.needsUpdate=!0,this.sila=i?e:0}rysuj(t,e){let i=this.u;if(i.uSoczD.value=e.D,i.uSoczM.value=this.sila,this.sila<.001)return;this.mat.uniforms.uPx.value=e.f,this.mat.uniforms.uE.value.set(e.W,e.H),this.mat.uniforms.uD.value=e.D;let s=t.getClearColor(new Qt),r=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,1);let a=t.getContext();if(this.ok===void 0&&(this.ok=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),!this.ok){t.setRenderTarget(null),t.setClearColor(s,r),this.sila=i.uSoczM.value=0;return}t.state.buffers.color.setMask(!0),a.clearBufferfv(a.COLOR,0,[Au,Au,0,1]),t.render(this.scena,e.kam),t.setRenderTarget(null),t.setClearColor(s,r)}zwolnij(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose()}};var Dn=1024,Iy=`precision highp float;precision highp int;
in vec3 aS;in vec4 aR;in vec4 aK;in vec4 aT;
#ifdef MORF
in vec3 aS2,aK2,aT2,aR2,aO1,aO2;uniform float uMorf,uMs,uDpr;uniform vec3 uMr,uMu,uMf,uMc;
#endif
uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uStan;uniform float uPx,uGrub,uObrys,uNad;uniform vec2 uEkr;
out vec3 vN;out vec3 vT;out vec3 vP;out vec3 vR;flat out vec4 vA;flat out vec4 vB;
void main(){int nr=int(aR.w+.5);ivec2 q=ivec2(2*(nr/${Dn}),nr%${Dn});vec4 a=texelFetch(uStan,q,0),b=texelFetch(uStan,q+ivec2(1,0),0);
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
 gl_Position=projectionMatrix*e;if(g<=.0005)gl_Position=vec4(2.,2.,2.,1.);}`,uc=`precision highp float;precision highp int;in vec3 vN;in vec3 vT;in vec3 vP;in vec3 vR;flat in vec4 vA;flat in vec4 vB;out vec4 wy;
uniform vec3 uZywy,uGleb,uObrysK,uTlum,uDuch,uDuchJ,uDuchT,uZloto,uPosw,uZywy2,uGleb2,uDuch2,uTlum2,uZywy3,uGleb3,uDuch3,uTlum3;uniform float uTlumM,uDuchM,uPoswM,uObrys,uImp,uImpM,uPolysk,uMgla,uKier;
vec3 odc(vec3 a,vec3 b,vec3 c){float k=mod(vB.z,4.);return k>1.5?c:mix(a,b,k);}
uniform vec3 uKX[7],uImpK;uniform vec2 uImpS;uniform vec4 uTnK;uniform float uTnM;
vec3 kX(){return uKX[int(clamp(vB.z-7.5,0.,6.))];}
vec3 oZ(){return vB.z>7.5?kX():odc(uZywy,uZywy2,uZywy3);}vec3 oG(){return vB.z>7.5?kX()*.30:odc(uGleb,uGleb2,uGleb3);}vec3 oT(){return vB.z>7.5?mix(kX(),uTlum,.55):odc(uTlum,uTlum2,uTlum3);}
vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
float bok(out vec3 N,out vec3 V){if(uTnM>.5&&dot(vP,uTnK.xyz)+uTnK.w<0.)discard;N=normalize(vN);V=normalize(-vP);vec3 t=normalize(vT);vec3 w=V-t*dot(V,t);float l=length(w);float c=l>.02?dot(N,w/l):1.;c=mix(1.,c,smoothstep(.05,.3,l));return sqrt(max(0.,1.-c*c));}
float impuls(){if(vB.y<0.||uImpM<=0.)return 0.;float s=vR.y;if(s>vB.y+2.)return 0.;float d=(vB.x+(vB.z>3.5&&vB.z<7.5?-s:s)-uImp)*uKier;return uImpM*(d>0.?exp(-d*d/uImpS.x):exp(-d*d/uImpS.y));}`,Tu=uc+`
#ifdef TLUM
${fo}uniform float uTlumA;${po}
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
 wy=vec4(sr(c),al);}`,Ly=uc+`
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float R=max(vR.x,.6);
 float okr=13./vR.z,lg=log2(okr),f=fract(lg),o1=exp2(floor(lg)),q1=abs(fract(vR.y/o1)-.5)*2.,q2=abs(fract(vR.y/(o1*2.))-.5)*2.;float w=.5*vR.z*o1;   // kreski sta\u0142ej wielko\u015Bci na ekranie, p\u0142ynnie przechodz\u0105ce przy zoomie
 float k1=clamp((q1-.36)*w+.5,0.,1.),k2=clamp((q2-.36)*w*2.+.5,0.,1.),kr=mix(k1,k2,f);
 float im=impuls(),prz=vA.y,wyr=max(vA.z,max(vB.w,vA.w));float gr=1.35*uObrys/R,br=smoothstep(1.-gr*1.5,1.-gr*.9,x);br=mix(br,1.,smoothstep(3.4,1.8,R));   // brzegi kreskowane jak w podr\u0119czniku, \u015Brodek ledwie zabarwiony
 float al=uDuchM*mix(1.,.16,prz)*mix(1.,1.35,wyr)*max(br*mix(mix(.22,.60,smoothstep(2.6,5.5,R/uObrys)),1.,kr),mix(.34,.24,smoothstep(3.,16.,R/uObrys))-.2*prz);
 vec3 c=mix(uDuch,mix(uDuchT,uDuchJ,smoothstep(2.6,5.5,R/uObrys)),br*kr);if(vB.z>7.5)c=mix(kX(),vec3(1.),.22)*mix(.45,1.,br*kr);else if(vB.z>.5&&vB.z<3.5||vB.z>4.5)c=odc(uDuch2,uDuch2,uDuch3)*mix(.45,1.,br*kr);c=mix(c,oT(),prz*.7);c=mix(c,oZ(),wyr*.35);c=mix(c,uZloto,vB.w*.8);c=mix(c,uImpK,im);al*=mix(mix(.42,1.,smoothstep(.9,3.2,R/uObrys)),1.,wyr);al=max(al,im*.85);
 float mc=smoothstep(.34,.6,vA.z);if(mc>0.){vec3 zy=oZ(),gg=oG();float dd=clamp((dot(N,normalize(vec3(-.46,.66,.62)))+.42)/1.42,0.,1.);vec3 cp=mix(gg*.8,zy,smoothstep(.05,.9,dd))*(.74+.42*dd);cp=mix(cp,uObrysK,smoothstep(1.-1.6*uObrys/R,1.-.7*uObrys/R,x)*smoothstep(1.,2.4,R)*.75);cp=mix(cp,uImpK*1.4,clamp(im,0.,1.)*.9);c=mix(c,cp,mc);al=mix(al,.74,mc);}       // wybrana t\u0119tnica z ga\u0142\u0119ziami: ca\u0142e naczynie prze\u015Bwituje przez ko\u015B\u0107, bez kresek i bez wycinania dziury
 wy=vec4(sr(c),clamp(al,0.,1.)*uMgla);}`,Dy=uc+`
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float g=1.-x;float w=max(vA.z*.55,max(vA.w,vB.w*.9));float a=uPoswM*w*g*g*(.55+.45*g);vec3 c=mix(uPosw,uZloto,max(vB.w,vA.w*.45));wy=vec4(sr(c)*a,a*.35);}`;function go(n,t){let e=new Float32Array(3*t),i=new Float32Array(3*t),s=new Float32Array(3*t),r=0,a=0,o=0;for(let l=0;l<t;l++){let c=3*Math.max(0,l-1),h=3*Math.min(t-1,l+1),u=3*l,p=n[h]-n[c],g=n[h+1]-n[c+1],d=n[h+2]-n[c+2],y=Math.hypot(p,g,d)||1;p/=y,g/=y,d/=y,l||(Math.abs(d)<.9?(r=g,a=-p,o=0):(r=0,a=d,o=-g));let f=r*p+a*g+o*d;r-=f*p,a-=f*g,o-=f*d,y=Math.hypot(r,a,o),y<1e-4&&(r=g,a=-p,o=.001,y=Math.hypot(r,a,o)||1),r/=y,a/=y,o/=y,e[u]=p,e[u+1]=g,e[u+2]=d,i[u]=r,i[u+1]=a,i[u+2]=o,s[u]=g*o-d*a,s[u+1]=d*r-p*o,s[u+2]=p*a-g*r}return{Tn:e,Nn:i,Bn:s}}function Ny(n){let t=Array.from(n.P),e=Array.from(n.r),i=Array.from(n.s);if(n.kon<n.dl-.01){let c=1;for(;c<i.length-1&&i[c]<n.kon;)c++;let h=(n.kon-i[c-1])/Math.max(1e-6,i[c]-i[c-1]);for(let u=0;u<3;u++)t[3*c+u]=t[3*c-3+u]+(t[3*c+u]-t[3*c-3+u])*h;e[c]=e[c-1]+(e[c]-e[c-1])*h,i[c]=n.kon,t.length=3*c+3,e.length=i.length=c+1}for(let c=0;c<2;c++){let h=i.length,u=new Float32Array(h);if(h<3)break;for(let f=1;f<h-1;f++){let m=3*f-3,_=3*f,z=3*f+3,S=t[_]-t[m],v=t[_+1]-t[m+1],w=t[_+2]-t[m+2],x=t[z]-t[_],b=t[z+1]-t[_+1],k=t[z+2]-t[_+2];u[f]=Math.acos(Math.max(-1,Math.min(1,(S*x+v*b+w*k)/(Math.hypot(S,v,w)*Math.hypot(x,b,k)||1))))}let p=[],g=[],d=[],y=0;for(let f=0;f<h;f++)if(p.push(t[3*f],t[3*f+1],t[3*f+2]),g.push(e[f]),d.push(i[f]),f<h-1&&Math.max(u[f],u[f+1])>.2&&i[f+1]-i[f]>.45*e[f]+.2){let m=3*Math.max(0,f-1),_=3*f,z=_+3,S=3*Math.min(h-1,f+2);for(let v=0;v<3;v++){let w=f?t[m+v]:2*t[_+v]-t[z+v],x=f<h-2?t[S+v]:2*t[z+v]-t[_+v];p.push((-w+9*t[_+v]+9*t[z+v]-x)/16)}g.push((e[f]+e[f+1])/2),d.push((i[f]+i[f+1])/2),y++}if(t=p,e=g,i=d,!y)break}let s=i.length,r=[0],a=0;for(let c=1;c<s-1;c++){let h=i[c+1]-i[a]>Math.max(7,e[c]*2)||c<=1||c>=s-2;if(!h){let u=3*a,p=3*(c+1),g=t[p]-t[u],d=t[p+1]-t[u+1],y=t[p+2]-t[u+2],f=g*g+d*d+y*y||1,m=.02+e[c]*.045;for(let _=a+1;_<=c&&!h;_++){let z=3*_,S=t[z]-t[u],v=t[z+1]-t[u+1],w=t[z+2]-t[u+2],x=(S*g+v*d+w*y)/f;(Math.hypot(S-x*g,v-x*d,w-x*y)>m||Math.abs(e[_]-(e[a]+(e[c+1]-e[a])*x))>.09*e[_]+.03)&&(h=!0)}}h&&(r.push(c),a=c)}r.push(s-1);let o=r.length,l={n:o,P:new Float32Array(3*o),r:new Float32Array(o),s:new Float32Array(o)};if(r.forEach((c,h)=>{l.P.set([t[3*c],t[3*c+1],t[3*c+2]],3*h),l.r[h]=e[c],l.s[h]=i[c]}),n.ciag&&o>1){let c=3*o-6,h=3*o-3,u=Math.hypot(l.P[h]-l.P[c],l.P[h+1]-l.P[c+1],l.P[h+2]-l.P[c+2])||1,p=.5*l.r[o-1]/u;for(let g=0;g<3;g++)l.P[h+g]+=(l.P[h+g]-l.P[c+g])*p;l.r[o-1]*=.985}return l}var Eu=n=>n>6?20:n>2.6?16:n>1.2?12:10;function Uy(n,t,e=n){let i=n.rod>=0?t[n.rod]:null,s=Float32Array.from(e.r);if(!i)return s;let r=Math.min(i.n-1,Math.round(n.ul*(i.n-1))),a=i.r[r];if(n.r[0]<a*.92&&n.ul<.985)for(let o=0;o<e.n;o++)s[o]*=1+.55*Math.exp(-Math.max(0,e.s[o]-a*.85)/(.95*n.r[0]+.25));return s}var mo=class{constructor(t,e){this.A=t,this.socz=e;let i=t.E,s=i.length;this.N=s;let r=Math.max(1,Math.ceil(s/Dn));this.tab=new Float32Array(2*r*Dn*4),this.kol=r,this.tex=new ni(this.tab,2*r,Dn,Re,je),this.tex.magFilter=this.tex.minFilter=oe,this.tex.needsUpdate=!0;for(let b=0;b<s;b++)this.ust(b,1,1,-1),this.ust(b,1,2,(i[b].kolS||i[b].kol)+(i[b].wst?4:0));let a=b=>b.m0<=1?0:b.m0<2?1:b.m0<3.4?2:b.m0<6?3:4,o=b=>Math.floor(b.b[2]/260)*16+(b.b[0]<-150?0:b.b[0]>150?2:1),l=i.filter(b=>!b.br).map(b=>b.nr).sort((b,k)=>a(i[b])-a(i[k])||o(i[b])-o(i[k])||b-k),c=i.map(b=>b.br?null:Ny(b)),h=0,u=0,p=0;for(let b of i){if(b.br)continue;let k=Eu(b.rs),M=c[b.nr].n;h+=(k+1)*M,u+=6*k*(M-1),p+=3*k*Math.ceil((M-1)/2)}let g=new Float32Array(3*h),d=new Float32Array(4*h),y=new Int8Array(4*h),f=new Int8Array(4*h),m=new Uint32Array(u+p),_=0,z=0,S=u;this.kaw=[];let v=null;for(let b of l){let k=i[b],M=c[b],E=M.n,C=Eu(k.rs),{Tn:R,Nn:U,Bn:G}=go(M.P,E),H=Uy(k,i,M),I=_,L=a(k)*1e4+o(k);(!v||v.key!==L||z-v.start>9e4)&&(v={key:L,start:z,count:0,ls:S,lc:0,rm:0,m0:1e9,nry:[],b:null,poz:a(k)},this.kaw.push(v));for(let D=0;D<E;D++){let W=D,O=3*W;for(let K=0;K<=C;K++){let J=K/C*2*Math.PI,B=Math.cos(J),Q=Math.sin(J),it=3*_,dt=4*_;g[it]=M.P[O],g[it+1]=M.P[O+1],g[it+2]=M.P[O+2],d[dt]=H[W],d[dt+1]=M.s[W],d[dt+2]=k.kon,d[dt+3]=b;for(let Y=0;Y<3;Y++)y[dt+Y]=Math.round(127*(B*U[O+Y]+Q*G[O+Y])),f[dt+Y]=Math.round(127*R[O+Y]);f[dt+3]=k.ciag?127:0,_++}}for(let D=0;D<E-1;D++)for(let W=0;W<C;W++){let O=I+D*(C+1)+W,K=O+C+1;m[z++]=O,m[z++]=O+1,m[z++]=K,m[z++]=O+1,m[z++]=K+1,m[z++]=K}for(let D=0;D<E-1;D+=2){let W=Math.min(E-1,D+2);for(let O=0;O<C;O+=2){let K=I+D*(C+1)+O,J=I+W*(C+1)+O;m[S++]=K,m[S++]=K+2,m[S++]=J,m[S++]=K+2,m[S++]=J+2,m[S++]=J}}v.lc=S-v.ls,v.rm=Math.max(v.rm,k.r[0]),v.count=z-v.start,v.m0=Math.min(v.m0,k.m0),v.nry.push(b),v.b=v.b?Oy(v.b,k.b):k.b.slice(),k.trk=[z-6*C*(E-1),6*C*(E-1)]}this.nv=h,this.nt=u/3,this.pier=c.reduce((b,k)=>b+(k?k.n:0),0);let w=this.geo=new ge;w.setAttribute("aS",new le(g,3)),w.setAttribute("aR",new le(d,4)),w.setAttribute("aK",new le(y,4,!0)),w.setAttribute("aT",new le(f,4,!0)),w.setIndex(new le(m,1)),this.u={uStan:{value:this.tex},uPx:{value:1},uGrub:{value:1},uObrys:{value:1},uEkr:{value:new Gt(1,1)},uZywy:{value:new j},uGleb:{value:new j},uObrysK:{value:new j},uTlum:{value:new j},uDuch:{value:new j},uDuchJ:{value:new j},uDuchT:{value:new j},uZloto:{value:new j},uPosw:{value:new j},uZywy2:{value:new j},uGleb2:{value:new j},uDuch2:{value:new j},uTlum2:{value:new j},uZywy3:{value:new j},uGleb3:{value:new j},uDuch3:{value:new j},uTlum3:{value:new j},uKier:{value:1},uKX:{value:Array.from({length:7},()=>new j(1,1,1))},uImpK:{value:new j},uImpS:{value:new Gt(160,9e3)},uTnK:this.socz.u.uTnK,uTnM:this.socz.u.uTnM,uTlumM:{value:.8},uTlumA:{value:.4},uDuchM:{value:.6},uPoswM:{value:.7},uPolysk:{value:1},uImp:{value:0},uImpM:{value:0},uMgla:{value:1}},this.mat=this.material("rury",{PELNE:1}),this.matT=this.material("tlum",{TLUM:1}),this.matD=this.material("duch"),this.matP=this.material("poswiata");let x=b=>{let k=new ge;for(let E in w.attributes)k.setAttribute(E,w.attributes[E]);k.setIndex(w.index);let M=new pe(k,[b]);return M.frustumCulled=!1,M.matrixAutoUpdate=!1,M};this.rury=x(this.mat),this.tlum=x(this.matT),this.duch=x(this.matD),this.posw=x(this.matP)}material(t,e={},i={}){let s={glslVersion:ze,vertexShader:Iy,uniforms:{...this.u,...i,uNad:{value:t==="poswiata"?13:0}},defines:{...e,...t==="poswiata"?{TYLKO_WYR:1}:{}}};if(t==="rury")return new we({...s,fragmentShader:Tu,side:Fe});let r={blending:mn,blendEquation:Si,blendSrcAlpha:pa,blendDstAlpha:hi,transparent:!0,depthWrite:!1};return t==="tlum"?(Object.assign(s.uniforms,this.socz.u,{uTlumA:this.u.uTlumA}),new we({...s,...r,blendSrc:hs,blendDst:Pn,fragmentShader:Tu,side:Fe})):t==="duch"?new we({...s,...r,blendSrc:hs,blendDst:Pn,fragmentShader:Ly,depthFunc:Qn,side:Fe}):new we({...s,...r,blendSrc:hi,blendDst:Pn,fragmentShader:Dy,depthTest:!1,side:Fe})}motyw(t,e=t,i=0){let s=this.u,r=(o,l)=>{let c=si(t[l]),h=si(e[l]);o.value.set(...c.map((u,p)=>u+(h[p]-u)*i))},a=(o,l)=>{o.value=t[l]+(e[l]-t[l])*i};r(s.uZywy,"zywy"),r(s.uGleb,"gleb"),r(s.uObrysK,"obrys"),r(s.uTlum,"tlum"),r(s.uDuch,"duch"),r(s.uDuchJ,"duchJ"),r(s.uDuchT,"duchT"),r(s.uZloto,"zloto"),r(s.uImpK,t.fala&&e.fala?"fala":"zloto"),t.dod&&e.dod&&t.dod.forEach((o,l)=>{let c=si(o),h=si(e.dod[l]);s.uKX.value[l].set(...c.map((u,p)=>u+(h[p]-u)*i))}),r(s.uPosw,"poswiata"),r(s.uZywy2,"zywy2"),r(s.uGleb2,"gleb2"),r(s.uDuch2,"duch2"),r(s.uTlum2,"tlum2"),r(s.uZywy3,"zywy3"),r(s.uGleb3,"gleb3"),r(s.uDuch3,"duch3"),r(s.uTlum3,"tlum3"),a(s.uTlumM,"tlumMoc"),a(s.uTlumA,"tlumA"),a(s.uDuchM,"duchMoc"),a(s.uPoswM,"poswiataMoc"),a(s.uPolysk,"polysk")}poz(t,e,i){return(t%Dn*2*this.kol+2*Math.floor(t/Dn)+e)*4+i}ust(t,e,i,s){this.tab[this.poz(t,e,i)]=s}wyslij(){this.tex.needsUpdate=!0}odsiej(t,e,i,s,r=1e9){let a=[],o=[],l=!1,c=new li;for(let h of this.kaw){let u=!1,p=!1;for(let m of h.nry)e[m]>5e-4&&(u=!0,s[m]>.5&&(l=!0),i[m]&&(p=!0));if(!u||(c.center.set(h.b[0],h.b[1],h.b[2]),c.radius=h.b[3]+12,!t.intersectsSphere(c)))continue;let g=a[a.length-1],d=h.rm*r<4.2,y=d?h.ls:h.start,f=d?h.lc:h.count;if(g&&g.start+g.count===y?g.count+=f:a.push({start:y,count:f,materialIndex:0}),p)for(let m of h.nry)i[m]&&o.push({start:this.A.E[m].trk[0],count:this.A.E[m].trk[1],materialIndex:0})}this.rury.geometry.groups=a,this.tlum.geometry.groups=a,this.tlum.visible=l&&a.length>0,this.duch.geometry.groups=a,this.posw.geometry.groups=o,this.rury.visible=this.duch.visible=a.length>0,this.posw.visible=o.length>0}zwolnij(){for(let t of[this.rury,this.tlum,this.duch,this.posw])t.geometry.dispose();this.geo.dispose(),this.tex.dispose();for(let t of[this.mat,this.matT,this.matD,this.matP])t.dispose()}};function Oy(n,t){let e=t[0]-n[0],i=t[1]-n[1],s=t[2]-n[2],r=Math.hypot(e,i,s);if(r+t[3]<=n[3])return n;if(r+n[3]<=t[3])return t.slice();let a=(r+n[3]+t[3])/2,o=(a-n[3])/r;return[n[0]+e*o,n[1]+i*o,n[2]+s*o,a]}var ku=4200,Fy=1150,yo=Math.PI/180,Ue=(n,t,e)=>Math.min(e,Math.max(t,n)),Cu=(n,t,e)=>{let i=Ue((e-n)/(t-n),0,1);return i*i*(3-2*i)},Nn=[0,-92,782],By=1735,Gy=930,Ru=[[-430,430],[-240,110],[-75,1640]],Vy=[[1650,0,-92,88],[1450,0,-92,98],[1370,0,-85,110],[1310,0,-92,185],[1150,0,-100,180],[900,0,-100,185],[780,0,-100,175]],Pu=[[1310,160,-84,75],[1200,172,-81,70],[1150,187,-79,66],[1050,210,-70,62],[950,230,-91,60],[850,247,-111,60],[750,266,-138,62],[650,280,-182,66],[590,286,-192,60]],Iu=[[900,74,-140,100],[780,74,-120,100],[660,90,-102,92],[540,82,-86,80],[420,72,-80,72],[300,77,-62,70],[180,86,-68,66],[60,86,-73,74],[0,88,-95,110],[-75,98,-140,130]],Wy=[[Vy,1,92],[Pu,1,50],[Pu,-1,50],[Iu,1,64],[Iu,-1,64]],Hy=(n,t,e)=>{let i=n.length-1;e=Ue(e,n[i][0],n[0][0]);let s=0;for(;s<i-1&&e<n[s+1][0];)s++;let r=n[s],a=n[s+1],o=(r[0]-e)/(r[0]-a[0]);return[(r[1]+(a[1]-r[1])*o)*t,r[2]+(a[2]-r[2])*o,e,r[3]+(a[3]-r[3])*o]},Lu=n=>{let t=null;for(let[e,i,s]of Wy){let r=Hy(e,i,n[2]),a=Math.hypot(n[0]-r[0],n[1]-r[1],n[2]-r[2]),o=a-r[3];(!t||o<t.d)&&(t={d:o,l:a,o:r,R:s})}return t},_n=()=>({az:0,el:0,x:0,y:0,s:0}),xo=class{constructor(t,e){this.el=t,this.hak=e,this.kam=new $e(24,1,10,9e3),this.kam.matrixAutoUpdate=!1,this.kam.up.set(0,0,1),this.az=0,this.elw=0,this.cel=Nn.slice(),this.W=this.H=1,this.mar={lewy:0,prawy:0,gora:0,dol:0},this.marC={...this.mar},this.marB={...this.mar},this.lnS=0,this.lnC=null,this.kot=null,this.v=_n(),this.mag=null,this.stuk=null,this.lot=null,this.pal=new Map,this.R=[1,0,0],this.U=[0,0,1],this.F=[0,1,0],this.P=[0,-ku,800],this.bezRuchu=!1,this.gestem=!1,this.licz(),this.nasl=[];let i=(r,a,o)=>{t.addEventListener(r,a,o),this.nasl.push(()=>t.removeEventListener(r,a,o))};i("pointerdown",r=>this.dol(r)),i("pointermove",r=>this.rusz(r)),i("pointerup",r=>this.gora(r)),i("pointercancel",r=>this.gora(r,!0)),i("lostpointercapture",r=>this.pal.has(r.pointerId)&&this.gora(r,!0)),i("pointerleave",()=>this.hak.najazd(null)),i("wheel",r=>this.kolko(r),{passive:!1}),i("contextmenu",r=>r.preventDefault()),i("dblclick",r=>r.preventDefault());for(let r of["gesturestart","gesturechange"])i(r,a=>a.preventDefault(),{passive:!1});i("touchstart",r=>{r.cancelable&&r.preventDefault();let a=document.activeElement;a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.type!=="range"&&a.blur()},{passive:!1});let s=()=>{document.hidden&&this.zgub()};document.addEventListener("visibilitychange",s),this.nasl.push(()=>document.removeEventListener("visibilitychange",s))}get skala(){return Math.exp(this.lnS)}get m(){return this.skala/this.calosc()}calosc(t=this.marB){return Math.max(.05,Math.min((this.H-t.gora-t.dol)*.93/By,(this.W-t.lewy-t.prawy)*.94/Gy))}srodekEkranu(){let t=this.mar;return[(t.lewy+this.W-t.prawy)/2,(t.gora+this.H-t.dol)/2]}wolne(t=this.marC){return[Math.max(60,this.W-t.lewy-t.prawy),Math.max(60,this.H-t.gora-t.dol)]}odleglosc(t=this.skala){return Math.hypot(ku*this.calosc()/t,Fy)}licz(){let t=this.az*yo,e=this.elw*yo,i=Math.cos(t),s=Math.sin(t),r=Math.cos(e),a=Math.sin(e),o=this.skala,l=this.D=this.odleglosc(o),c=this.f=o*l,h=this.cel;this.R=[i,s,0],this.U=[-s*a,i*a,r],this.F=[-s*r,i*r,-a];let{R:u,U:p,F:g}=this;this.P=[h[0]-g[0]*l,h[1]-g[1]*l,h[2]-g[2]*l],[this.cx,this.cy]=this.srodekEkranu();let d=this.kam,y=Math.max(20,l-1900),f=l+2300;this.near=y,this.far=f,d.matrix.set(u[0],p[0],-g[0],this.P[0],u[1],p[1],-g[1],this.P[1],u[2],p[2],-g[2],this.P[2],0,0,0,1),d.matrixWorld.copy(d.matrix),d.matrixWorldInverse.copy(d.matrix).invert(),d.position.set(...this.P),d.matrixWorldNeedsUpdate=!1,d.projectionMatrix.set(2*c/this.W,0,1-2*this.cx/this.W,0,0,2*c/this.H,2*this.cy/this.H-1,0,0,0,-(f+y)/(f-y),-2*f*y/(f-y),0,0,-1,0),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}rzut(t,e,i,s){let{P:r,R:a,U:o,F:l}=this,c=t-r[0],h=e-r[1],u=i-r[2],p=c*l[0]+h*l[1]+u*l[2],g=this.f/Math.max(1,p);return s[0]=this.cx+(c*a[0]+h*a[1])*g,s[1]=this.cy-(c*o[0]+h*o[1]+u*o[2])*g,s[2]=p,s}zEkranu(t,e,i){let{P:s,R:r,U:a,F:o}=this,l=(t-this.cx)/this.f*i,c=-(e-this.cy)/this.f*i;return[0,1,2].map(h=>s[h]+r[h]*l+a[h]*c+o[h]*i)}glebokosc(t){let{P:e,F:i}=this;return(t[0]-e[0])*i[0]+(t[1]-e[1])*i[1]+(t[2]-e[2])*i[2]}przypnij(t,e,i,s){this.licz();let{R:r,U:a,F:o}=this,l=this.D+s,c=(e-this.cx)/this.f*l,h=-(i-this.cy)/this.f*l;for(let u=0;u<3;u++)this.cel[u]=t[u]-r[u]*c-a[u]*h-o[u]*s;this.licz()}granice(){let t=this.calosc();return[Math.log(Math.min(t,this.calosc(this.marC))*.82),Math.log(Math.max(t*14,Math.min(t*75,42)))]}poz(t){let e=this.el.getBoundingClientRect();return[(t.clientX-e.left)*(this.W/(e.width||1)),(t.clientY-e.top)*(this.H/(e.height||1))]}zgub(t){let e=0;for(let[i,s]of[...this.pal])if(!t||s.typ===t){this.pal.delete(i),e++;try{this.el.releasePointerCapture(i)}catch{}}e&&(clearTimeout(this.tPrz),this.tryb==="lupa"&&this.hak.lupa(null),this.pal.size||(this.tryb=this.dwa=this.dwaT=this.z1=null,this.v=_n(),this.el.classList.remove("ciag")),this.hak.zadanie())}dol(t){if(t.pointerType==="mouse"&&t.button>2)return;let e=this.poz(t),i=t.pointerType==="touch",s=this.stuk;if((i?t.isPrimary:t.pointerType==="pen")&&this.zgub("touch"),this.pal.size>=2||i&&[...this.pal.values()].some(p=>p.typ==="pen"))return;let r={x:e[0],y:e[1],x0:e[0],y0:e[1],t0:t.timeStamp,typ:t.pointerType,prz:t.button===1||t.button===2||t.shiftKey,cel:t.target,wyc:null};this.pal.set(t.pointerId,r);try{this.el.setPointerCapture(t.pointerId)}catch{}let a=(p,g)=>p&&t.timeStamp-p.t<g&&Math.hypot(p.p[0]-e[0],p.p[1]-e[1])<46,o=this.pal.size===1,l=o&&i&&a(s,340),c=o&&i&&!l&&a(this.ostSt,520),h=this.v;s&&!l&&(clearTimeout(s.tim),this.stuk=null,s.wyk());let u=!!this.lot;if(c||this.przerwij(),o&&(r.stop=c?"pozne":Math.abs(h.az)+Math.abs(h.el)>.03||Math.abs(h.x)+Math.abs(h.y)>.12||this.mag&&this.mag.az!=null&&Math.abs(this.mag.az-this.az)>8?"rozped":u?"lot":null),this.v=_n(),this.vw=0,this.mag=null,this.tOst=t.timeStamp,clearTimeout(this.tPrz),o){if(this.ruszone=!1,this.kotOb=null,this.tryb=null,this.dwaT=null,this.pocz={az:this.az,el:this.elw,cel:this.cel.slice()},l){clearTimeout(s.tim),this.stuk=null,this.tryb="zoom1";let p=this.hak.punktPod(e[0],e[1]);this.z1={p,sx:e[0],sy:e[1],dl:this.glebokosc(p)-this.D,y:e[1],ln:this.lnS,rusz:!1}}else if(i&&this.hak.lupa&&!r.stop){let p=t.pointerId;this.tPrz=setTimeout(()=>{this.tPrz=setTimeout(()=>{if(this.pal.size===1&&this.pal.has(p)&&!this.ruszone&&!this.tryb&&this.hak.lupa([r.x,r.y])!==!1){this.tryb="lupa",this.tLup=performance.now();try{navigator.vibrate&&navigator.vibrate(8)}catch{}}},40)},430)}}else{this.tryb==="lupa"&&this.hak.lupa(null);let[p,g]=[...this.pal.values()],d=this.ruszone,y=this.pocz;d&&!this.tryb&&!p.wyc&&p.typ==="touch"&&y&&t.timeStamp-p.t0<240&&Math.hypot(p.x-p.x0,p.y-p.y0)<44&&(this.az=y.az,this.elw=y.el,this.cel=y.cel.slice(),this.licz(),d=!1),this.tryb="dwa",this.dwa=null;for(let f of[p,g])f.wyc=null,f.x0=f.x,f.y0=f.y;this.dwaT={t0:Math.min(p.t0,g.t0),ruch:d,x:(p.x+g.x)/2,y:(p.y+g.y)/2,r:Math.hypot(p.x-g.x,p.y-g.y),k:Math.atan2(g.y-p.y,g.x-p.x)}}}ster(t,e,i){this.sx=t,this.sy=e,this.kotOb=null,this.kat=this.czulosc(i),this.vw=0,this.v=_n()}rusz(t){let e=this.poz(t),i=this.pal.get(t.pointerId);if(!i){t.pointerType!=="touch"&&!this.pal.size&&this.hak.najazd(e,t);return}if(i.typ==="mouse"&&t.isTrusted&&!t.buttons){this.gora(t,!0);return}if(this.tryb==="lupa")if(Math.hypot(e[0]-i.x0,e[1]-i.y0)>(t.timeStamp-i.t0<430?8:18)&&(t.timeStamp-i.t0<430||performance.now()-this.tLup<200))this.tryb=null,this.hak.lupa(null);else{i.x=e[0],i.y=e[1],this.hak.lupa(e);return}if(this.tryb==="dwa"&&this.pal.size===2){i.x=e[0],i.y=e[1];let h=this.dwaT,[u,p]=[...this.pal.values()];if(!h.ruch){let g=(u.x+p.x)/2,d=(u.y+p.y)/2,y=Math.hypot(u.x-p.x,u.y-p.y);if(Math.hypot(g-h.x,d-h.y)<6&&Math.abs(y-h.r)<8&&Math.hypot(u.x-u.x0,u.y-u.y0)<10&&Math.hypot(p.x-p.x0,p.y-p.y0)<10)return;h.ruch=!0,this.ruszone||(this.ruszone=!0,this.hak.poczatek()),this.el.classList.add("ciag")}this.lot&&this.przerwij(),this.gestem=!0,this.paT=t.timeStamp,this.hak.wlasny(),this.hak.zadanie();return}if(i.wyc){let h=i.wyc;if(t.timeStamp-h.t<150||Math.hypot(e[0]-h.x,e[1]-h.y)<26)return;this.ster(e[0]-h.x,e[1]-h.y,i.typ==="touch"),i.wyc=null,i.x=i.x0=e[0],i.y=i.y0=e[1],this.tryb=null,this.tOst=t.timeStamp,this.lnC=null;return}if(this.tryb==="zoom1"){this.zoomJednym(e,i,t.timeStamp);return}let s=i.typ==="touch";if(!this.ruszone&&Math.hypot(e[0]-i.x0,e[1]-i.y0)<(s?8:4))return;if(this.lot&&this.przerwij(),!this.ruszone){clearTimeout(this.tPrz),this.ruszone=!0,this.ster(e[0]-i.x0,e[1]-i.y0,s),i.x=e[0],i.y=e[1],this.el.classList.add("ciag"),this.hak.najazd(null),this.hak.poczatek(),this.gestem=!0,this.tOst=t.timeStamp;return}let r=e[0]-i.x,a=e[1]-i.y;i.x=e[0],i.y=e[1];let o=Math.max(4,t.timeStamp-this.tOst);if(this.tOst=t.timeStamp,this.gestem=!0,i.prz){this.hak.wlasny(),this.przesun(r,a),this.pred(o,0,0,r,a),this.hak.zadanie();return}if(s){let h=Math.exp(-Math.hypot(r,a)/45),u=this.sx=this.sx*h+r,p=this.sy=this.sy*h+a,g=Math.hypot(u,p)||1;r*=Cu(.1,.3,Math.abs(u)/g),a*=Cu(.1,.3,Math.abs(p)/g)}let l=-r*this.kat[0],c=a*this.kat[1];(l||c)&&this.obrot(l,c),this.pred(o,l,c,0,0),this.hak.zadanie()}czulosc(t){let e=Math.min(this.W,this.H),i=Ue(205/e,.2,.5),s=Ue(57.3/(this.skala*(t&&this.m>1.6?Lu(this.cel).R:92)),t?Math.min(i,95/e):.09,i);return[s,t?Math.max(s,Math.min(i,Ue(125/e,.2,.32))):s]}zoomJednym(t,e,i){this.kotP=null;let s=this.z1,r=t[1]-s.y;if(e.x=t[0],e.y=t[1],!s.rusz){if(Math.abs(r)<7)return;s.rusz=!0,s.y=t[1],this.ruszone=!0,this.hak.poczatek(),this.hak.wlasny(),this.tOst=i;return}let[a,o]=this.granice(),l=s.ln+r*.0078;l>o&&(l=o+(l-o)*.2),l<a&&(l=a+(l-a)*.2);let c=l-this.lnS;this.lnS=l,s.dl*=Math.min(1,Math.exp(-Math.abs(c)*1.2)),this.przypnij(s.p,s.sx,s.sy,s.dl),this.gestem=!0,this.tOst=i,this.hak.zadanie()}pred(t,e,i,s,r,a=0){let o=1-Math.exp(-t/38),l=this.vw=(this.vw||0)*(1-o)+o,c=o/l,h=this.v;h.az+=(e/t-h.az)*c,h.el+=(i/t-h.el)*c,h.x+=(s/t-h.x)*c,h.y+=(r/t-h.y)*c,h.s+=(a/t-h.s)*c}palce(t=this.paT){if(this.paT=null,t==null||this.pal.size<2)return;this.kotP=null;let[e,i]=[...this.pal.values()],s=(e.x+i.x)/2,r=(e.y+i.y)/2,a=Math.max(20,Math.hypot(e.x-i.x,e.y-i.y)),o=Math.atan2(i.y-e.y,i.x-e.x),l=this.dwa;if(!l){let y=this.hak.punktPod(s,r);this.dwa={mx:s,my:r,r:a,k:o,p:y,dl:this.glebokosc(y)-this.D,sk:this.dwaT?Math.atan2(Math.sin(o-this.dwaT.k),Math.cos(o-this.dwaT.k)):0,sr:0,kreci:!1},this.tOst=t,this.vw=0;return}let c=o-l.k;c>Math.PI&&(c-=2*Math.PI),c<-Math.PI&&(c+=2*Math.PI);let[h,u]=this.granice(),p=Math.log(a/l.r),g=p*(e.typ==="touch"?1.25:1);(this.lnS<h&&g<0||this.lnS>u&&g>0)&&(g*=.25),l.sk+=c,l.sr+=p,!l.kreci&&Math.abs(l.sk)>(Math.abs(this.elw)>40?.26:.34)&&Math.abs(l.sr)<.3&&(l.kreci=!0),this.lnS+=g,l.dl*=Math.min(1,Math.exp(-Math.abs(g)*1.2)),l.kreci&&(this.az+=this.elw<-5?-c/yo:c/yo);let d=Math.max(4,t-this.tOst);this.tOst=t,this.pred(d,0,0,s-l.mx,r-l.my,g),this.przypnij(l.p,s,r,l.dl),l.mx=s,l.my=r,l.r=a,l.k=o,this.lnC=null}gora(t,e){let i=this.pal.get(t.pointerId);if(!i)return;this.paT!=null&&this.palce(),this.pal.delete(t.pointerId),clearTimeout(this.tPrz);try{this.el.releasePointerCapture(t.pointerId)}catch{}let s=t.timeStamp;if(this.tryb==="lupa"){this.tryb=null,this.hak.lupa(null,!e),this.hak.zadanie();return}if(this.pal.size){let a=[...this.pal.values()][0],o=this.dwa;if(a.wyc={t:s,x:a.x,y:a.y},o&&s-this.tOst<70&&!this.bezRuchu&&Math.abs(this.v.s)>7e-4){let[l,c]=this.granice();this.lnC=Ue(this.lnS+Ue(this.v.s*120,-.38,.38),Math.min(l,this.lnS),Math.max(c,this.lnS)),this.kot={p:o.p,sx:o.mx,sy:o.my,dl:o.dl,t:performance.now()},this.v.x=this.v.y=0}this.dwa=null,this.kotOb=null,this.hak.zadanie();return}this.el.classList.remove("ciag"),this.dwa=null;let r=this.tryb;this.tryb=null,(s-this.tOst>90||this.bezRuchu||e)&&(this.v=_n());{let a=this.v;a.az=Ue(a.az,-.32,.32),a.el=Ue(a.el,-.12,.12),a.x=Ue(a.x,-2.2,2.2),a.y=Ue(a.y,-2.2,2.2)}if(r==="dwa"){let a=this.dwaT;this.dwaT=null,a&&!a.ruch&&!e&&s-a.t0<380&&this.hak.oddal&&this.hak.oddal([a.x,a.y]),this.hak.zadanie();return}if(r==="zoom1"){let a=this.z1;this.z1=null,this.v=_n(),!a.rusz&&!e&&this.hak.klik([i.x0,i.y0],i.typ,!0,i.cel),this.hak.zadanie();return}if(this.ruszone&&i.typ==="touch"&&!i.prz&&this.magnes(),!this.ruszone&&!e&&s-i.t0<650&&i.stop!=="rozped"&&i.stop!=="pozne"){this.v=_n();let a=[i.x0,i.y0];if(i.typ==="touch"){let o=i.cel&&i.cel.closest&&i.cel.closest(".a3d-n"),l=()=>this.hak.klik(a,i.typ,!1,i.cel,i.stop==="lot");if(this.ostSt={t:s,p:a},o)l();else{this.hak.nacisk&&this.hak.nacisk(a);let c=this.stuk={t:s,p:a,wyk:l,tim:setTimeout(()=>{c.tim=setTimeout(()=>{this.stuk===c&&(this.stuk=null),l()},30)},255)}}}else{let o=this.ostKlik,l=o&&s-o.t<340&&Math.hypot(o.p[0]-a[0],o.p[1]-a[1])<26;this.ostKlik=l?null:{t:s,p:a},t.button!==2&&this.hak.klik(a,i.typ,l,i.cel)}}this.hak.zadanie()}magnes(){if(this.bezRuchu||this.m>1.7)return;let t=this.v,e=290,i=this.az+t.az*e,s=Math.round(i/90)*90,r=s-i,a=this.elw+t.el*e,o={};Math.abs(r)<(Math.abs(t.az)>.02?12:5)&&(o.az=s,o.ta=Math.abs(t.az)>.01&&(s-this.az)/t.az>0?Ue((s-this.az)/t.az,170,430):190,t.az=0),Math.abs(a)<6&&Math.abs(this.elw)>.05&&(o.el=0,o.te=230,t.el=0),(o.az!=null||o.el!=null)&&(this.mag=o)}krokMagnesu(t){let e=this.mag,i=0,s=0;if(e.az!=null){let r=e.az-this.az;i=Math.abs(r)<.06?r:r*(1-Math.exp(-t/e.ta)),i===r&&(e.az=null)}if(e.el!=null){let r=e.el-this.elw;s=Math.abs(r)<.06?r:r*(1-Math.exp(-t/e.te)),s===r&&(e.el=null)}(i||s)&&this.obrot(i,s),e.az==null&&e.el==null&&(this.mag=null,this.az=((this.az+180)%360+360)%360-180)}krec(t,e,i=16){this.lot&&this.przerwij(),i>200&&(this.vw=0,this.kotOb=null,i=16),this.mag=null;let s=.62;this.obrot(-t*s,e*s),this.pred(Math.max(4,i),-t*s,e*s,0,0),this.gestem=!0,this.hak.zadanie()}pusc(){let t=this.v;t.az=Ue(t.az,-.32,.32),t.el=0,this.magnes(),this.hak.zadanie()}kolko(t){this.kotP=null,t.preventDefault();let e=this.poz(t),i=t.deltaY*(t.deltaMode===1?32:t.deltaMode===2?400:1);i=Ue(i,-240,240)*(t.ctrlKey?.0085:.00165),this.lot&&this.przerwij(),this.hak.wlasny();let[s,r]=this.granice(),a=this.kot,o=performance.now();if(this.lnC=Ue((this.lnC??this.lnS)-i,s,r),this.mag=null,this.v.x=this.v.y=0,!a||o-a.t>420||Math.hypot(a.sx-e[0],a.sy-e[1])>10){let l=this.hak.punktPod(e[0],e[1]);this.kot={p:l,sx:e[0],sy:e[1],dl:this.glebokosc(l)-this.D,t:o}}else a.t=o;this.gestem=!0,this.bezRuchu&&(this.krok(1e4),this.skok=!0),this.hak.zadanie()}przesun(t,e){this.kotP=null;let i=this.skala,{R:s,U:r}=this;for(let a=0;a<3;a++)this.cel[a]-=(s[a]*t-r[a]*e)/i;this.licz()}obrot(t,e){if(!this.kotOb){let r=this.kotP||(this.kotP=this.hak.osObrotu()),a=this.rzut(r[0],r[1],r[2],[]);this.kotOb={p:r,sx:a[0],sy:a[1],dl:this.glebokosc(r)-this.D}}let i=this.elw+e;i>78&&(i=this.elw+e*Math.max(0,(90-this.elw)/24)),i<-78&&(i=this.elw+e*Math.max(0,(90+this.elw)/24)),this.elw=Ue(i,-88,88),this.az=this.az+t;let s=this.kotOb;s.dl*=Math.exp(-(Math.abs(t)+Math.abs(e))/14),this.przypnij(s.p,s.sx,s.sy,s.dl)}przerwij(){let t=this.lot;this.lot=null,this.lnC=null,this.kot=null,t&&t.ok(!1)}lec(t,e){let i={az:this.az,el:this.elw,cel:this.cel.slice(),w:1/this.skala},s=t.az==null?0:((t.az-i.az+540)%360+360)%360-180,r={az:i.az+s,el:t.el??i.el,cel:t.cel||i.cel,w:1/(t.skala||this.skala)};if(this.przerwij(),this.v=_n(),this.mag=null,this.kotOb=this.kotP=null,this.bezRuchu||e===0)return this.az=r.az,this.elw=r.el,this.cel=r.cel.slice(),this.lnS=-Math.log(r.w),this.skok=!0,this.licz(),this.hak.zadanie(),Promise.resolve(!0);let a=Math.hypot(...r.cel.map((y,f)=>y-i.cel[f]))*.001,o=i.w,l=r.w,c=1.25,h=c*c,u=h*h,p,g;if(a<1e-4)p=Math.log(l/o)/c,g=y=>[y,o*Math.exp(c*y*p)];else{let y=(l*l-o*o+u*a*a)/(2*o*h*a),f=(l*l-o*o-u*a*a)/(2*l*h*a),m=Math.log(Math.sqrt(y*y+1)-y);p=(Math.log(Math.sqrt(f*f+1)-f)-m)/c,g=z=>{let S=z*p;return[o/(h*a)*(Math.cosh(m)*Math.tanh(c*S+m)-Math.sinh(m)),o*Math.cosh(m)/Math.cosh(c*S+m)]}}let d=e||Ue(520+330*Math.abs(p)+3.2*Math.abs(s),620,1900);return new Promise(y=>{this.lot={A:i,b:r,f:g,t:0,T:d,ok:y},this.hak.zadanie()})}krok(t){let e=!!this.skok;this.skok=!1,this.paT!=null&&this.palce();let i=this.mar,s=this.marC;for(let r in s)if(i[r]!==s[r]){let a=this.bezRuchu?1:1-Math.exp(-t/110);i[r]+=(s[r]-i[r])*a,Math.abs(s[r]-i[r])<.3&&(i[r]=s[r]),e=!0}if(this.lot){let r=this.lot;r.t=Math.min(1,r.t+t/r.T);let a=r.t,o=a<.5?8*a*a*a*a:1-Math.pow(-2*a+2,4)/2,l=.35*(a*a*(3-2*a))+.65*o,[c,h]=r.f(l);this.az=r.A.az+(r.b.az-r.A.az)*l,this.elw=r.A.el+(r.b.el-r.A.el)*l;for(let u=0;u<3;u++)this.cel[u]=r.A.cel[u]+(r.b.cel[u]-r.A.cel[u])*c;this.lnS=-Math.log(h),e=!0,r.t>=1&&(this.az=((r.b.az+180)%360+360)%360-180,this.elw=r.b.el,this.cel=r.b.cel.slice(),this.lnS=-Math.log(r.b.w),this.lot=null,r.ok(!0))}else{if(this.lnC!=null){let r=this.lnC-this.lnS,a=1-Math.exp(-t/62),o=this.kot,l=r*a;Math.abs(r)<.0012&&(l=r,this.lnC=null),this.lnS+=l,o&&(o.dl*=Math.exp(-Math.abs(l)*1.3),this.przypnij(o.p,o.sx,o.sy,o.dl)),e=!0}if(!this.pal.size){let r=this.v,a=Math.exp(-t/290);Math.abs(r.az)+Math.abs(r.el)>.0035?(this.obrot(r.az*t,r.el*t),e=!0):r.az=r.el=0,Math.abs(r.x)+Math.abs(r.y)>.012?(this.przesun(r.x*t,r.y*t),e=!0):r.x=r.y=0,this.mag&&(this.krokMagnesu(t),e=!0),r.az*=a,r.el*=a,r.x*=a,r.y*=a;let[o,l]=this.granice();if(this.lnC==null){let h=Math.log(Math.min(this.calosc(),this.calosc(this.marC))),u=this.lnS<h?h:this.lnS>l?l:null;if(u!=null){let p=1-Math.exp(-t/90);this.lnS+=(u-this.lnS)*p,Math.abs(u-this.lnS)<.001?this.lnS=u:e=!0}}let c=Ue((this.skala/Math.min(this.calosc(),this.calosc(this.marC))-1.02)/1.1,0,1);for(let h=0;h<3;h++){let u=Nn[h]+(Ru[h][0]-Nn[h])*c,p=Nn[h]+(Ru[h][1]-Nn[h])*c,g=this.cel[h],d=Ue(g,u,p);if(Math.abs(d-g)>.05){let y=1-Math.exp(-t/150);this.cel[h]+=(d-g)*y,Math.abs(d-this.cel[h])<.3&&(this.cel[h]=d),e=!0}}if(this.m>1.7){let h=Lu(this.cel),u=h.d-Math.min(...this.wolne(this.marB))/this.skala*.25;if(u>.3){let p=Math.min(1,u/h.l)*(this.bezRuchu?1:1-Math.exp(-t/150));for(let g=0;g<3;g++)this.cel[g]+=(h.o[g]-this.cel[g])*p;e=!0}}}}return this.licz(),e}wRuchu(){return!!this.lot||!!this.mag||this.lnC!=null||this.pal.size&&this.ruszone||Math.abs(this.v.az)+Math.abs(this.v.el)+Math.abs(this.v.x)+Math.abs(this.v.y)>.004}rozmiar(t,e){let i=this.m,s=this.W<=1;this.W=Math.max(1,t),this.H=Math.max(1,e),s||!isFinite(i)||i<=0?(this.lnS=Math.log(this.calosc()),this.cel=Nn.slice()):this.lnS=Math.log(i*this.calosc()),this.licz()}margines(t,e,i,s){let r=this.m,a=this.calosc();if(Object.assign(this.marC,t),Object.assign(this.marB,s||t),i){this.przerwij();let o=this.cel.slice(),l=this.cx,c=this.cy;Object.assign(this.mar,this.marC),this.przypnij(o,l,c,0),this.kotOb=null,this.dwa=null,this.skok=!0}else(e||this.bezRuchu)&&Object.assign(this.mar,this.marC);r<1.12&&!this.lot&&Math.abs(this.calosc()/a-1)>1e-4&&(this.lnC=Math.log(this.calosc()*Math.max(1,r))),this.hak.zadanie()}zwolnij(){clearTimeout(this.tPrz),this.stuk&&clearTimeout(this.stuk.tim);for(let t of this.nasl)t()}},_o={cel:Nn};var dc={noc:["#e6d3ab","#9cc8d2","#8f3f38","#d9b3a2","#a56a5e","#7e5648","#2c140e"],dzien:["#f0e0bd","#9fcbd4","#b0554b","#ecc9b8","#d2907f","#dcb298","#5b2a1c"]},Du={noc:"#cf7f75",dzien:"#e6a096"},Nu={noc:"#cfc09c",dzien:"#ddcfab"},Uu={noc:"#7fcbe0",dzien:"#8fd0e2"},Ou=24,Fu={watroba:1,zolc:1,trzustka:2,slinianka:2,gruczol:2,sledziona:3,zoladek:4,przelyk:4,jelito:4,krete:4,jezyk:4,okreznica:5,zab:6,szkliwo:6,tluszcz:7,krezka:7,siec:7,zebina:7},Bu=[null,"watroba","trzustka","sledziona","zoladek","okreznica","szkliwo","tluszcz"],Xy=n=>Fu[n]?[1,8*Fu[n],1]:{kosc:[0,1],cement:[0,1],chrzastka:[1,1],miesien:[2,1],miazga:[2,1],sluzowka:[0,64,1],dziaslo:[0,64,1],warga:[0,64,1],wiezadlo:[1,64,1],blona:[1,64,1],wezel:[2,64,1],nerw:[1,64,1]}[n]||null,jy=/^o-jama-(oplucnej|srodpiersiowa)/,gs=n=>{let t=n.bar;return n.id==="o-jama-oplucnej"?[3,64]:n.odd&&jy.test(n.id)?null:t==="jama"||t==="przewod"||t==="zatoka"?[3,8]:n.g==="skora"?[3,1]:n.odd&&n.lt?null:n.odd==="p"?Xy(t):n.odd?t==="kosc"?[0,1]:t==="chrzastka"?[1,1]:t==="miesien"?[2,1]:t==="sluzowka"?[0,64,1]:/^plat[1-5]$/.test(t)?[1,8*+t[4]]:t==="wiezadlo"||t==="blona"?[1,64,1]:t==="wezel"||t==="gruczol"?[2,64,1]:null:n.g==="kosc"?[0,1]:n.g==="chrzastka"?[1,1]:n.g==="miesien"||n.g==="sciegno"?[2,1]:n.g==="mozg"?[2,8]:n.g==="narzad"||n.g==="zenskie"?[2,64]:null};function Gu(n,t){if(t.zamk!=null)return t.zamk;let e=n.idx,i=n.poz,s=new Map;if(!e)return t.zamk=!1;let r=l=>Math.round(i[3*l]*50)+"_"+Math.round(i[3*l+1]*50)+"_"+Math.round(i[3*l+2]*50),a=0;for(let l=t.t[0];l<t.t[0]+t.t[1];l+=3){let c=[r(e[l]),r(e[l+1]),r(e[l+2])];for(let h=0;h<3;h++){let u=c[h],p=c[(h+1)%3];if(u===p)continue;a++;let g=u<p?u+"|"+p:p+"|"+u;s.set(g,(s.get(g)||0)+1)}}let o=0;for(let l of s.values())l===1&&o++;return t.zamk=o<a*.004}var Vu="uniform float uPl;int kl(vec2 p){vec4 q=texture(uT,p/uE);float pa=q.a;if(pa>160.)return 7;bool wo=pa>32.;if(wo)pa-=64.;if(q.r>32.){if(mod(q.r+.5,64.)>1.)return 0;if(mod(q.g+.5,8.)>1.)return 1;if(mod(q.b+.5,8.)>1.)return 2;return q.g>56.?14:8;}if(pa>4.)return -1;if(q.r>.5)return 0;float g=q.g;bool wz=g>56.;if(wz)g-=64.;float pl=floor(g/8.+.25);if(g-8.*pl>.5)return 1;if(wz)return 14;if(pl>.5)return uPl>.5?15+int(min(pl,7.)):8+int(min(pl,5.));float b=floor(q.b+.5);if(b>32.)return 4;if(b>4.)return 3;if(b>.5)return 2;if(wo)return 15;return pa>.5?5:-1;}",Wu="precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;uniform vec3 uS,uA,uB;out vec3 vS,vPk;void main(){vS=uS+uA*position.x+uB*position.y;vec4 c=viewMatrix*vec4(vS,1.);vPk=c.xyz;gl_Position=projectionMatrix*c;}";function qy(n,t,e){let i=c=>Math.round(t[3*c]*20)+"_"+Math.round(t[3*c+1]*20)+"_"+Math.round(t[3*c+2]*20),s=new Map,r=n.obiekty.findIndex(c=>c.g==="skora"&&!c.plec);if(r<0)return null;for(let c of n.obiekty)if(c.g==="skora"&&c.plec!=="k")for(let h=c.t[0];h<c.t[0]+c.t[1];h+=3)for(let u=0;u<3;u++){let p=e[h+u],g=e[h+(u+1)%3],d=i(p),y=i(g);if(d===y)continue;let f=y+"|"+d,m=s.get(f);if(m&&m.length)m.pop();else{let _=d+"|"+y;s.has(_)||s.set(_,[]),s.get(_).push([p,g,d,y])}}let a=new Map,o=0;for(let c of s.values())for(let h of c)a.has(h[2])||a.set(h[2],[]),a.get(h[2]).push(h),o++;if(!o||o>6e3)return null;let l=[];for(;a.size;){let[c,h]=a.entries().next().value,u=[],p=c;for(let d=0;d<4e3;d++){let y=a.get(p);if(!y)break;let f=y.pop();if(y.length||a.delete(p),u.push(f),p=f[3],p===c)break}if(u.length<3)continue;let g=[0,1,2].map(d=>u.reduce((y,f)=>y+t[3*f[0]+d],0)/u.length);for(let[d,y]of u)l.push(t[3*y],t[3*y+1],t[3*y+2],t[3*d],t[3*d+1],t[3*d+2],...g)}return l.length?{nr:r,poz:new Float32Array(l)}:null}var vo=class{constructor(t){this.u={uTnK:t.u.uTnK,uTnM:t.u.uTnM},this.rt=new Le(4,4,{format:Re,type:Qe,minFilter:oe,magFilter:oe,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),this.mat=new we({glslVersion:ze,side:Ce,depthTest:!1,depthWrite:!1,transparent:!0,blending:mn,blendEquation:Si,blendSrc:hi,blendDst:hi,blendSrcAlpha:hi,blendDstAlpha:hi,uniforms:{...this.u,uKl:{value:null}},vertexShader:"precision highp float;in vec3 position;in float aNr;uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uKl;out vec3 vPk;flat out vec4 vK;void main(){vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vec4 q=texelFetch(uKl,ivec2(int(aNr+.5),0),0)*255.;float w=floor(q.y+.5),k=floor(q.x+.5);vK=vec4(k==0.?w:0.,k==1.?w:0.,k==2.?w:0.,k==3.?w:0.);gl_Position=q.z<128.?vec4(2.,2.,2.,1.):projectionMatrix*c;}",fragmentShader:"precision highp float;in vec3 vPk;flat in vec4 vK;out vec4 w;uniform vec4 uTnK;void main(){if(dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;w=gl_FrontFacing?-vK:vK;}"}),this.uW={uTnK:this.u.uTnK,uTnM:this.u.uTnM,uKl:{value:null},uJ:{value:new j},uC:{value:new j}},this.matW=new we({glslVersion:ze,side:Be,uniforms:this.uW,vertexShader:"precision highp float;in vec3 position;in vec4 normal;in float aNr;uniform mat4 viewMatrix,projectionMatrix;out vec3 vPk,vN,vS;void main(){vS=position;vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vN=mat3(viewMatrix)*normal.xyz;c.xyz*=1.+.9/max(1.,length(c.xyz));gl_Position=projectionMatrix*c;}",fragmentShader:"precision highp float;in vec3 vPk,vN,vS;out vec4 w;uniform vec4 uTnK;uniform float uTnM;uniform vec3 uJ,uC;vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}void main(){if(uTnM<.5||dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;vec3 N=-normalize(vN),V=normalize(-vPk);float d=clamp((dot(N,normalize(vec3(-.46,.62,.64)))+.45)/1.45,0.,1.),g=dot(vPk,uTnK.xyz)+uTnK.w;vec3 c=mix(uC,uJ,smoothstep(.0,.95,d))*(.55+.6*d)*mix(1.,.42,smoothstep(2.,26.,g));c+=vec3(1.,.9,.85)*pow(max(dot(N,normalize(normalize(vec3(-.46,.62,.64))+V)),0.),40.)*.16;w=vec4(sr(c),1.);}"}),this.scW=new Se,this.scW.matrixWorldAutoUpdate=!1,this.scena=new Se,this.scena.matrixWorldAutoUpdate=!1,this.siat=[];let e=new ge;e.setAttribute("position",new le(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let i=()=>({value:new j});this.uP={uT:{value:this.rt.texture},uE:{value:new Gt(1,1)},uS:i(),uA:i(),uB:i(),uK:{value:Array.from({length:Ou},()=>new j)},uSila:{value:1},uGr:{value:1.3},uPl:{value:0}},this.matP=new we({glslVersion:ze,side:Ce,uniforms:this.uP,vertexShader:Wu,fragmentShader:`precision highp float;precision highp int;in vec3 vS;out vec4 w;uniform sampler2D uT;uniform vec2 uE;uniform vec3 uK[${Ou}];uniform float uSila,uGr;
vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
float h(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
${Vu}
void main(){vec2 p=gl_FragCoord.xy;int k=kl(p);if(k<0)discard;vec3 c=uK[k];float por=n3(vS*1.5),gr=n3(vS*.35);
 if(k==0){float g=n3(vS*2.1);c*=.84+.28*gr;c=mix(c,c*vec3(.70,.48,.38),smoothstep(.56,.74,g)*.75);}                              /* istota g\u0105bczasta */
 else if(k==5){c*=.88+.20*gr;c=mix(c,c*vec3(1.06,.92,.80),smoothstep(.45,.75,por)*.6);}else if(k==2){c*=.84+.30*n3(vec3(vS.x*.6,vS.y*.6,vS.z*2.6));}else if(k>8&&k<14){float g=n3(vS*1.15),d=n3(vS*.42+7.);c*=.80+.26*g+.10*gr;c=mix(c,c*.52,smoothstep(.70,.80,d)*.55);}      /* mi\u0105\u017Csz p\u0142uca */
 else c*=.90+.18*gr;
 float r=uGr;bool br=false,op=k==15;for(int i=0;i<8;i++){float a=float(i)*.7854;int j=kl(p+vec2(cos(a),sin(a))*r);if(j!=k)br=true;if(j==15)op=true;}if(br)c=mix(c,op?uK[15]*vec3(.10,.22,.34):uK[6],op?.86:.72);       /* brzeg jamy op\u0142ucnej: blaszki op\u0142ucnej granatow\u0105 lini\u0105 */
 w=vec4(sr(c*uSila),1.);}`});let s=this.plat=new pe(e,this.matP);s.frustumCulled=!1,s.matrixAutoUpdate=!1,this.scP=new Se,this.scP.matrixWorldAutoUpdate=!1,this.scP.add(s)}glebia(t,e,i,s,r){if(!this.matZ){let a=this.uP;this.uZ={uPl:a.uPl,uT:a.uT,uE:a.uE,uS:a.uS,uA:a.uA,uB:a.uB,uZ:{value:new Gt(1,2)},uM:{value:new Gt(1,1)}},this.matZ=new we({glslVersion:ze,side:Ce,uniforms:this.uZ,vertexShader:Wu,fragmentShader:`precision highp float;precision highp int;in vec3 vS,vPk;out vec4 w;uniform sampler2D uT;uniform vec2 uE,uZ,uM;${Vu}void main(){if(kl(gl_FragCoord.xy*uM)<0)discard;float z=clamp((-vPk.z-uZ.x)/(uZ.y-uZ.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e-=e.yzz*vec3(1./255.,1./255.,0.);w=vec4(e,1.);}`})}this.uZ.uZ.value.set(i[0],i[1]),this.uZ.uM.value.set(this.rt.width/s,this.rt.height/r),this.plat.material=this.matZ,t.render(this.scP,e.kam),this.plat.material=this.matP}dodaj(t,e,i){let s=t.d.obiekty.length,r=new Uint8Array(4*s);t.d.obiekty.forEach((c,h)=>{let u=gs(c);u&&(r[4*h]=u[0],r[4*h+1]=u[1]),r[4*h+3]=255});let a=new ni(r,s,1,Re);a.unpackAlignment=1,a.needsUpdate=!0,t.klT=a,t.klD=r;let o=new ge;o.setAttribute("position",e.attributes.position),o.setAttribute("aNr",new le(i,1)),o.setIndex(e.index);let l=new pe(o,[this.mat]);if(l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.onBeforeRender=()=>{this.mat.uniforms.uKl.value=a,this.mat.uniformsNeedUpdate=!0},this.scena.add(l),t.siP=l,t.d.obiekty.some(c=>c.g==="skora")&&(t.latyF=()=>{let c=qy(t.d,e.attributes.position.array,e.index.array);if(c){let h=new ge;h.setAttribute("position",new le(c.poz,3)),h.setAttribute("aNr",new le(new i.constructor(c.poz.length/3).fill(c.nr),1));let u=new pe(h,this.mat);u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.onBeforeRender=l.onBeforeRender,l.add(u)}}),t.d.obiekty.some(c=>c.odd&&gs(c)&&gs(c)[1]===8)){let c=new ge;for(let u of["position","normal"])c.setAttribute(u,e.attributes[u]);c.setAttribute("aNr",o.attributes.aNr),c.setIndex(e.index),c.groups=[];let h=new pe(c,[this.matW]);h.frustumCulled=!1,h.matrixAutoUpdate=!1,this.scW.add(h),t.siW=h}this.siat.push(t)}wybrane(t,e){let i=new Set;for(let{p:s,i:r}of this.wyb||[]){let a=s.d.obiekty[r],o=gs(a)||[0,0];s.klD[4*r]=o[0],s.klD[4*r+1]=o[2]&&a.zamk===!1?0:o[1],i.add(s)}this.wyb=t.filter(({p:s,i:r})=>{let a=s.d.obiekty[r],o=gs(a);return!(o&&o[1]===8)&&Gu(s,a)});for(let{p:s,i:r}of this.wyb)s.klD[4*r]=3,s.klD[4*r+1]=200,i.add(s);for(let s of i)s.klT.needsUpdate=!0;e&&this.uP.uK.value[7].set(...si(e))}motyw(t,e,i){let s=dc[t]||dc.noc,r=dc[e]||s,a=t==="dzien"?["#e79a90","#8e4640"]:["#cf7a70","#4a1c1a"];this.uW.uJ.value.set(...si(a[0])),this.uW.uC.value.set(...si(a[1]));let o=(h,u,p,g=1)=>{let d=si(u),y=si(p);this.uP.uK.value[h].set(...d.map((f,m)=>(f+(y[m]-f)*i)*g))},l=h=>h==="dzien"?1:0,c=h=>h==="dzien"?"dzien":"noc";s.forEach((h,u)=>o(u,h,r[u])),o(8,Du[c(t)],Du[c(e)]),o(14,Nu[c(t)],Nu[c(e)]),o(15,Uu[c(t)],Uu[c(e)]);for(let h=1;h<6;h++)o(8+h,Vi["plat"+h][l(t)],Vi["plat"+h][l(e)],.78);for(let h=1;h<8;h++)o(15+h,Vi[Bu[h]][l(t)],Vi[Bu[h]][l(e)],h===6?.95:.8)}licz(t,e,i,s,r,a){let o=Math.floor(s*a),l=Math.floor(r*a);(this.rt.width!==o||this.rt.height!==l)&&this.rt.setSize(o,l),this.uP.uE.value.set(o,l),this.uP.uGr.value=1.25*a;let c=this.brl;this.uP.uPl.value=c==="p"?1:0;for(let v of this.siat){if(v.latyF){let b=v.latyF;v.latyF=null,b()}let w=!1,x=[];for(let b=0;b<v.d.obiekty.length;b++){let k=v.d.obiekty[b],M=v.kula[b],E=!!k.odd&&k.odd!==c;k.odd&&k.zamk==null&&v.klD[4*b+1]&&v.alfa[b]>.02&&(gs(k)||[])[2]&&!Gu(v,k)&&(v.klD[4*b+1]=0,w=!0);let C=!E&&v.klD[4*b+1]&&(v.sk[b]||Math.abs(i[0]*M[0]+i[1]*M[1]+i[2]*M[2]+i[3])<M[3])&&(v.sk[b]?k.plec!=="k":v.alfa[b]>=.35||k.odd&&v.klD[4*b]===3&&(v.klD[4*b+1]!==64||this.worek))?255:0;if(v.klD[4*b+2]!==C&&(v.klD[4*b+2]=C,w=!0),C){let R=x[x.length-1];R&&R.start+R.count===k.t[0]?R.count+=k.t[1]:x.push({start:k.t[0],count:k.t[1],materialIndex:0})}}if(w&&(v.klT.needsUpdate=!0),v.siP.geometry.groups=x,v.siP.visible=x.length>0&&v.gotowe,v.siW){let b=[];v.d.obiekty.forEach((k,M)=>{if(!(k.odd!==c||this.bezScian&&this.bezScian.test(k.id))&&v.klD[4*M+1]===8&&v.klD[4*M]===3&&i[0]*v.kula[M][0]+i[1]*v.kula[M][1]+i[2]*v.kula[M][2]+i[3]>-v.kula[M][3]){let E=b[b.length-1];E&&E.start+E.count===k.t[0]?E.count+=k.t[1]:b.push({start:k.t[0],count:k.t[1],materialIndex:0})}}),v.siW.geometry.groups=b,v.siW.visible=b.length>0&&v.gotowe}}let h=i,u=e.cel,p=h[0]*u[0]+h[1]*u[1]+h[2]*u[2]+h[3],g=u.map((v,w)=>v-h[w]*p),d=Math.abs(h[2])<.9?[h[1],-h[0],0]:[0,h[2],-h[1]],y=Math.hypot(...d),f=d.map(v=>v/y),m=[h[1]*f[2]-h[2]*f[1],h[2]*f[0]-h[0]*f[2],h[0]*f[1]-h[1]*f[0]],_=620;this.uP.uS.value.set(...g),this.uP.uA.value.set(...f.map(v=>v*_)),this.uP.uB.value.set(...m.map(v=>v*_));let z=t.getClearColor(new Qt),S=t.getClearAlpha();if(t.setRenderTarget(this.rt),this.ok===void 0){let v=t.getContext();this.ok=v.checkFramebufferStatus(v.FRAMEBUFFER)===v.FRAMEBUFFER_COMPLETE}return this.ok&&(t.setClearColor(0,0),t.clear(),t.render(this.scena,e.kam)),t.setRenderTarget(null),t.setClearColor(z,S),this.ok}zwolnij(){this.rt.dispose(),this.matW.dispose(),this.mat.dispose(),this.matP.dispose(),this.matZ&&this.matZ.dispose(),this.plat.geometry.dispose();for(let t of this.siat)t.klT.dispose()}};var $u=".996",wo=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)),Ky=[[/^(macica|jajnik|jajowod|szyjka-mac)/,1],[/serc|przedsion|komory|pien-pluc|nerka/,1],[/^pluc/,.06],[/krezk|wiezadlo-szer|siec/,.035],[/watrob/,.17],[/zolad/,.2],[/jelit/,.1],[/okrezn|tasm|wyrost/,.16],[/grasic/,.1],[/sledz|trzust|dwunast|pecherz|przelyk|odbyt/,.3],[/nadnercz|jadro|najadrz|jajnik|macic|przewod|moczow|nasien|prostat/,.55],[/praci|cewk|pochw|jajowod/,.34]],Hu=/^(jadro|najadrze|pracie|prostata|pecherzyk-nas|nasieniowod|cewka-moczowa|moszna)/,Ke=/^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka|zeby|chrzastka-nos|malzowina-uszna)/,gi=/^(kreg-c|krazki-sz|zuchwa|kosc-gnykowa|chrzastka-(tarcz|pierszcz|piersc|nalewk)|tchawica|krtan)/,ei=/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz|obojczyk)/,Ju=/^(kreg|krazki)/,Ge=/^(serc|komory|przedsion|pien-pluc|pluc|watrob|zolad|sledz|jelit|okrezn|krezk|dwunast|trzust|nerka|nadner|przelyk|grasic|pecherz|tasmy|odbyt|wyrost|przewod|moczow|zyla)/,So=/^(zolad|jelit|okrezn|krezk|tasmy|watrob|pecherzyk|wyrost)/,be=/^(kosc-(ramienna|promieniowa|lokciowa|lodeczkowata|ksiezycowata|trojgraniasta|grochowata|czworoboczna|glowkowata|haczykowata|srodrecza)|paliczek-reki)/,gc=Object.assign(/^(zakret|plat|placik|wyspa|istota-biala|cialo-modz|wzgorze|jadro|skorupa|galka|torebka|hipokamp|splot|podwzg|skrzyz|szyszynka)/,{mozg:!0}),Yy=[[/^t-gorna-mozdzku$/,[[/^namiot/,0],["M",1],[gc,.05],[Ke,.045],[gi,.06],["U",["kg","klatka","brzuch","miednica","kd"]],[/./,0]]],[/^t-(przednia|tylna)-mozgu$|^t-laczaca-przednia$/,[[/^namiot/,0],["M",1],["!mozg",0],[Ke,.05],[gi,.35]]],[/^t-(srodkowa-mozgu|naczyniowkowa)$/,[[/^namiot/,0],["M",1],[Ke,.05]]],[/^(t-podstawna|t-laczaca-tylna|t-(gorna|dolna-przednia|dolna-tylna)-mozdzku|t-blednika|gg-do-mostu|kolo-tetnicze-mozgu)$/,[[/^namiot/,0],["M",1],[Ke,.045],[gi,.06],["U",["kg","klatka","brzuch","miednica","kd"]],[/./,0]]],[/^(t-rdzeniowa|gg-rdzeniowe|g-rdzeniowa)/,[["M",1],[Ke,.05],[Ju,.1],[gi,.05],[ei,.06],[Ge,0]]],[/^t-oczna$|srodkowa-siatkowki|^t-lzowa|rzeskowe|nadoczodolowa|^t-sitowa|powiekowe|nadbloczkowa|grzbietowa-nosa|oponowa-przednia|^gg-miesniowe$/,[["S",0],["T",.12],["!oko",0],["M",0],[/^(kosc-(czolowa|jarzmowa|nosowa|lzowa|ciemieniowa)|malzowina|zeby|zuchwa)/,.06],[/^(szczeka|kosc-(sitowa|klinowa|skroniowa|potyliczna|podniebienna)|lemiesz|malzowina)/,.07]]],[/^g-(miedzykomorowa-tylna|okalajaca)$/,[["T",.15],["P",["pien-plucny","luk-aorty"]],["U",["brzuch","miednica","kd","kg","glowa"]],["M",0],[/^(komory|przedsion|zyla-glowna)/,1],[/^(kreg|krazki|zebro|lopatka)/,.04],[/./,0]]],[/wiencowa|miedzykomorowa|^aorta-wstepujaca$|^pien-plucny$/,[["T",.22],["P",["pien-plucny"]],[ei,.05],[/^(watrob|zolad)/,.05]]],[/^t-plucna/,[["T",.3],[ei,.05],[/^(komory|przedsion)/,.22],[/^pluc/,.12]]],[/^aorta-piersiowa|^gg-(przelykowe|oskrzelowe|srodpiersiowe|osierdziowe)$|miedzyzebrow|podzebrow|przeponowe-gorne|grzbietowa$/,[[/^(serc|komory|przedsion|pien-pluc|zyla-glowna-g)/,.05]]],[/^luk-aorty$|^pien-ramienno/,[[/^(rekojesc|trzon-mostka|chrzastka-zebrowa-[123]$|obojczyk)/,.07]]],[/macicz|jajnik|pecherzow|pepkow|odbytnicza-srodkowa/,[["T",.5],["U",["kg"]],[be,0],[/^(kosc-krzyzowa|krazki-ledz|odbytn|okrezn|jelit)/,.09]]],[/^(aorta-brzuszna|tt-ledzwiowe|t-krzyzowa|t-nadnerczowa|t-nerkowa|t-jadrowa)/,[["U",["kg"]],[be,0],[So,.04]]]],fc=/^kosc-(czolowa|ciemieniowa)/,Xu=/^kosc-(skroniowa|klinowa|potyliczna|sitowa)/,rr=/^(szczeka|zeby|zuchwa|kosc-(jarzmowa|nosowa|lzowa|podniebienna)|malzowina|lemiesz|chrzastki?-nos)/,ju=/^(blona-przedr|dloniowy|dwuglowy-ram|glistowate-reki|kruczo|lokciowy|miedzykostne-(dlon|grzbietowe-reki)|nadgrzeb|naramienny|nawrotny|obly|odwodziciel-(dlugi|krotki)-kciuka|odwodziciel-palca-malego$|odwracacz|podgrzeb|podlopat|prostownik-(dlugi-kciuka|krotki-kciuka|lokciowy|palca|palcow|promien|wskaz)|przeciwst|przywodziciel-kciuka|ramienn|ramienno|troczek|trojglowy|zginacz-(dlugi-kciuka|gleboki|krotki-kciuka|krotki-palca-malego$|lokciowy|powierz|promien)|piersiowy)/,qu=/^(blizniaczy|brzuchaty|czworoboczny-(podeszwy|uda)|dwuglowy-uda|glistowate-stopy|gruszk|grzebien|krawiec|miedzykostne-(grzbietowe-stopy|podesz)|naprezacz-pow|obszerny|odwodziciel-(palca-malego-stopy|palucha)|pasmo|piszczelowy|plaszcz|podeszwowy|podkolanowy|polblon|polsci|posladkowy|prostownik-(dlugi|krotki)-(palcow|palucha)|prosty-uda|przywodziciel-(dlugi|krotki|najm|palucha|wielki)|sciegno-piet|smukly|strzalkowy|zaslaniacz|zginacz-(dlugi-palcow|dlugi-palucha|krotki-palca-malego-stopy|krotki-palcow|krotki-palucha)|wiezadlo-pach)/,Zy=/^(mostkowo-obojczyk|mostkowo-gnyk|mostkowo-tarcz|lopatkowo-gnyk|tarczowo-gnyk|dwubrzusc|zuchwowo-gnyk|rylcowo-gnyk|zwacz|czworoboczny-zst|pochyly|dzwigacz-lop|platowaty-glowy|polkolcowy-glowy|slinianka-podz|chrzastka-(tarcz|piers)|pierscienno)/,$y=/^(zwacz|policzk|skroniowy|chrzastki-nosa|dwubrzusc|mostkowo-obojczyk|zuchwowo-gnyk)/,pc=/^(piersiowy-wiekszy|skosny-zewn|prosty-brzucha|zebaty-przedni|kresa|wiezadlo-pach|najszerszy|naramienny)/,Jy=[[/^z-(zatoka-strzalkowa-gorna|gorne-zyly-mozgu|srodkowa-powierzchowna-mozgu|splyw-zatok)$/,[["K",215],[/^namiot/,0],["M",1],[Ke,.05],[rr,.05],[gi,.06]]],[/^z-(zatoka-(strzalkowa-dolna|prosta)|wielka-mozgu|gorne-mozdzku)$/,[["V",[84,6]],["K",200],[/^namiot/,.35],["M",1],["mozgL",0],[gc,1],[Ke,.05],[rr,.05],[gi,.06]]],[/^z-wypustowa-(sutkowa|klykciowa)/,[["K",175],["S",0],["M",0],[fc,.045],[Xu,1],[rr,.1],[gi,.1]]],[/^z-(zatok(?!a-wienc)|splot-podstawny|blednika|splot-(otworu-owal|t-szyjnej|kanalu-podj)|kanalika-slimaka)/,[["V",[180,60]],["K",172],["S",0],["M",0],["U",["kg","klatka","brzuch","miednica","kd"]],[fc,.045],[Xu,1],[rr,.1],[gi,.1],[/./,.03]]],[/^z-(\w+-)+srodkoscia$|^z-wypustowa/,[["K",200],["M",0],[Ke,.3]]],[/^z-(oczna-dolna|srodkowa-siatkowki)/,[["V",[70,14]],["K",92],["S",0],["T",.14],["!oko",0],["M",0],["U",["kg","klatka","brzuch","miednica","kd"]],[/^(prosty-boczny-oka|gruczol-lzowy|twardowka|naczyniowka)/,.22],[/^(rogowka|teczowka|soczewka|prosty-|skosny-|dzwigacz-powieki|nerw-wzrokowy|pierscien-sc)/,1],[/^kosc-(czolowa|jarzmowa|skroniowa|ciemieniowa)/,.05],[/^(szczeka|kosc-(klinowa|sitowa|lzowa|nosowa))/,.8],[/./,.03]]],[/^z-(oczna|sitowe|lzowa|nosowo-czolowa)/,[["V",[180,66]],["K",104],["S",0],["T",.14],["!oko",0],["M",0],["U",["kg","klatka","brzuch","miednica","kd"]],[/^(prosty-gorny-oka|skosny-gorny-oka|dzwigacz-powieki)/,.2],[/^(twardowka|rogowka|teczowka|naczyniowka|soczewka|prosty-|skosny-|gruczol-lzowy|nerw-wzrokowy|pierscien-sc)/,1],[fc,.04],[/^(szczeka|kosc-(jarzmowa|klinowa|sitowa|lzowa|nosowa))/,1],[/^kosc-(skroniowa|potyliczna)/,.35],[/./,.03]]],[/^z-(sploty-kregowe-wewn|trzonow-kregow|rdzeniowe|gg-rdzeniowe|miedzykregowe)/,[["T",.3],["M",1],["U",["kg","kd","brzuch","miednica"]],[gc,0],[/^(mozdzek|most|srodmozg|namiot)/,0],[Ke,.05],[Ju,.16],[gi,.08],[ei,.05],[/^(lopatka|kosc-miedn)/,.08],[be,.1],[Ge,0]]],[/^z-(sploty-kregowe-zewn|splot-podpotyliczny|kregowa|szyjna-gleboka)/,[[/^(tchaw|krtan|chrzastka-(tarcz|piers)|przelyk)/,.1],[Ge,0]]],[/^z-(zatoka-wienc|srodkowa-serca|mala-serca|tylna-komory|skosna-przed)/,[["T",.12],["U",["brzuch","miednica","kd","kg","glowa"]],["M",0],[/^(komory|przedsion|pien-pluc)/,1],[/^(kreg|krazki|zebro|lopatka)/,.04],[/./,0]]],[/^z-(wielka-serca|brzezna-lewa|przednie-serca|najmniejsze-serca)/,[["T",.16],[ei,.05],[/^(komory|przedsion|pien-pluc)/,1],[/^(watrob|zolad|pluc)/,.03]]],[/^z-plucna/,[["T",.22],["P",["z-plucna-gorna-prawa","z-plucna-dolna-prawa","z-plucna-gorna-lewa","z-plucna-dolna-lewa"]],["U",["kg","brzuch","miednica","kd"]],["K",250],["M",0],[ei,.05],[/^(kreg|krazki|lopatka)/,.05],[be,0],[/^(watrob|zolad|sledz|jelit|okrezn|krezk|dwunast|trzust|nerka|nadner|pecherz|tasmy|przelyk|przewod|moczow|odbyt|wyrost|nasien|prostat|praci|jadro|najadrz|cewk)/,0],[/^komory/,.35],[/^przedsion/,1],[/^pluc/,.22]]],[/^z-(nieparzysta|ledzwiowa-wst|miedzyzebrow|podzebrow|przelykowe|oskrzelowe|osierdziowe|srodpiersiowe|nk--)/,[[/^(komory|przedsion|pien-pluc)/,.05],[So,.04],[/^przepona/,.1]]],[/^z-(glowna-gorna|ramienno-glowowa|grasicze|rg--|tchawicze|tarczowe-najn|osierdziowo)/,[[/^(rekojesc|trzon-mostka|chrzastka-zebrowa-[123]$|obojczyk)/,.07]]],[/^z-(piersiowe-wewn|nabrzuszne-gorne|miesniowo-przep)/,[[/^(komory|przedsion|pien-pluc)/,.25]]],[/^z-(wrotna|krezkowa-(gorna|dolna)|sledzionowa)$/,[["Z",["z-wrotna--g-prawa","z-watrobowe"]],["T",.45],["P",["z-watrobowe","z-glowna-dolna"]],["U",["kg","kd","miednica"]],[be,0],[/^watrob/,1.9],[/^(nerka|nadner)/,.35],[ei,.1],[/^(serc|komory|przedsion)/,.6]]],[/^z-(wrotna|krezkowa|sledzionowa|zoladk|przedodzw|pecherzykowa|tdg|trzustkowo|km-g|sl--|jelita|kretniczo|wyrostka|okreznicza|esicze|odbytnicza-gorna)/,[["T",.45],["P",["z-watrobowe","z-glowna-dolna"]],["U",["kg","kd","miednica"]],[be,0],[/^watrob/,1.9],[/^(nerka|nadner)/,.35],[ei,.1],[/^(serc|komory|przedsion)/,.6]]],[/^z-przypepkowe/,[["W",[[pc,.28]]],["T",.45],[/^watrob/,.8]]],[/^z-watrobowe/,[["U",["kg"]],[be,0],[/^watrob/,.62],[/^(zolad|jelit|okrezn|krezk|tasmy)/,.1],[ei,.12]]],[/^z-(maciczne|splot-(macicz|pochw|pecherz|stercz|odbytn|krzyz)|pecherzowe|odbytnicze-(srod|dolne)|krzyzow)/,[["T",.5],["U",["kg"]],[be,0],[/^(kosc-krzyzowa|krazki-ledz|okrezn|jelit)/,.1]]],[/^z-(jadrowa|splot-wicio)/,[["U",["kg"]],[be,0],[So,.04]]],[/^z-(glowna-dolna|ledzwiowe|nerkowa|nadnerczowa|przeponowe)/,[["U",["kg"]],[be,0],[So,.04]]],[/^z-(odpromieniowa|posrodkowa|odlokciowa|luk-grzbietowy-srodrecza|siec-grzbietowa-reki|grzbietowe-(srodrecza|palcow-reki)|miedzyglowowe-reki)/,[["W",[[ju,1]]],["T",.4],[Ge,0]]],[/^z-(odpiszczelowa|odstrzalkowa|udowo-podkol|brzezna|siec-piet|luk-grzbietowy-stopy|grzbietowe-(srodstopia|palcow-stopy)|miedzyglowowe-stopy)/,[["W",[[qu,1]]],["T",.4],["U",["kg"]],[be,0],[Ge,0]]],[/^z-(nabrzuszna-powierz|okalajaca-biodro-pow|sromowe-zewn|grzbietowe-powierz)/,[["W",[[pc,1],[qu,1]]],["T",.5],["U",["kg"]],[be,0]]],[/^z-(piersiowo-nabrz|zebrowo-pach|splot-otoczki|piersiowa-boczna)/,[["W",[[pc,1],[ju,.5]]],["T",.4]]],[/^z-(szyjna-(zewn|przed)|luk-zylny-szyi|uszna-tylna|potyliczna|nadlopatkowa|poprzeczne-szyi)/,[["W",[[Zy,1]]],["T",.4]]],[/^z-(twarzowa|katowa|powiekowe|nosowe|wargowe|podbrodkowa|nadocz|nadblo|skroniowe-pow|skroniowa-sr|poprzeczna-tw|przeduszne|przyusznicze|gleboka-twarzy|zazuchwowa|podniebienna-z)/,[["W",[[$y,1]]],["T",.4]]]],Ku={kg:[["T",.5],[Ge,0]],kd:[["T",.5],["U",["kg"]],[be,0],[Ge,0]],miednica:[["T",.6],["U",["kg"]],[be,0]],brzuch:[["U",["kg"]],[be,0]]},Qy=n=>(n.g==="kosc"||n.g==="chrzastka")&&n.mat!=="zab"&&!Ke.test(n.id)&&!gi.test(n.id),tx=[[/^z-(wrotna|watrobowe|przypep)/,/watrob/],[/^z-(tdg|trzustkowo|km-g|sl--)/,/trzust|dwunast/],[/^z-(zoladkowo-siec|zoladkowa|przedodzw)/,/zolad/],[/^z-splot-tarcz|^z-tarczow/,/tarczyc/],[/^z-splot-stercz/,/prostat/],[/^z-splot-pecherz/,/pecherz-m/],[/^z-splot-macicz|^z-maciczne/,/macic|jajowod/],[/^z-splot-pochw/,/pochw/],[/^z-splot-wicio/,/jadro|najadrz|jajnik/],[/sledzion|zoladkowe-krot/,/sledz/],[/watrobow/,/watrob/],[/pecherzykow/,/pecherzyk-z/],[/zoladkow/,/zolad/],[/trzustk|zoladkowo-dwun/,/trzust|dwunast/],[/krezkowa-gorna|jelita/,/jelit/],[/okrez|krezkowa-dolna|esicz/,/okrezn/],[/wyrostk/,/wyrost/],[/odbytn/,/odbyt/],[/nadnercz/,/nadnercz/],[/nerkow/,/nerka/],[/jadrow|dzwigacz/,/jadro|najadrz|jajnik/],[/^t-pecherzowa|gg-pecherz|pepkow/,/pecherz-m/],[/nasieniow|macicz/,/nasien|macic|jajowod/],[/pracia|cewk/,/praci|cewk/],[/tarczow/,/tarczyc/],[/przelyk/,/przelyk/],[/oskrzel/,/pluc|oskrz|tchaw/],[/grasic/,/grasic/],[/przepon/,/przepon/],[/^t-jezyk|grzbietowe-jez|gleboka-jez|podjezyk/,/jezyk|podjezyk/],[/krtan/,/krtan/]],ex=/^(komory|przedsion|pien-pluc|nerka|macica|szyjka-mac|jajnik|jajowod)/,ix=[[/^(tarczyca|grasica|przelyk)/,.05],[/^jezyk/,.3],[/^(slinianka|gruczol)/,.1],[/^pluc/,.3],[/^(tchaw|krta|oskrz|nalewk|naglosn)/,1],[/serc|przedsion|komory|pien-pluc/,.1],[/^watrob/,.05],[/./,.03]],nx=n=>{if(n.g==="mozg"||n.g==="oko")return 1;for(let[t,e]of Ky)if(t.test(n.id))return e;return .5},sx=[[/^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka|zeby|zuchwa)/,.13],[/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,.085],[/^(obojczyk|kosc-gnykowa)/,.3],[/^lopatka/,.22],[/^(kreg-c|krazki-sz)/,.3],[/^(kreg-th|krazki-pier)/,.38],[/^(kreg-l|krazki-l|kosc-krzyz)/,.34],[/^kosc-miedn/,.26],[/./,.3]],rx={nos:[[["M",1],[/^(zuchwa|zeby)/,1],[/^kreg-c/,1],[/^krazki-sz/,1],[Ke,1],[/^(kosc-gnykowa|jezyk)/,1],[ei,.1],[Ge,0]],[["M",0],[Ke,.1],[rr,.1],[gi,.06],[ei,.06],[Ge,0],[/^(tarczyca|jezyk|slinian)/,0]]],krtan:[[["M",0],[/^(kosc-gnykowa|kreg-c|krazki-sz|jezyk|zuchwa)/,1],[Ke,.12],[/^zeby/,.5],[ei,.06],[/^tarczyca/,1],[Ge,0]],[["M",0],[/^kosc-gnykowa/,.55],[/^(kreg-c|krazki-sz)/,.1],[Ke,.05],[/^(zuchwa|zeby)/,.05],[ei,.06],[Ge,0],[/^(tarczyca|jezyk|slinian)/,0]]],klatka:[[["M",0],[/^(kreg|krazki|zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,1],[/^(serc|komory|przedsion|pien-pluc|przelyk)/,1],[/^przepona/,1],[/^(watrob|zolad|sledz)/,1],[be,0],[Ge,0],[/^(tarczyca|jezyk|slinian)/,0]],[["M",0],[/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,.055],[/^(kreg|krazki)/,.22],[/^(lopatka|obojczyk)/,.06],[be,0],[/^(serc|komory|przedsion)/,.09],[Ge,0],[/^(tarczyca|jezyk|slinian)/,0]]]},ax=[[/^(serc|komory|przedsion|pien-pluc)/,.07],[/^pluc/,.035],[/^(nerka|nadner)/,.16],[/^(tchaw|krta|chrzastka)/,.1],[/^(pecherz|macic|prostat)/,.1],[/^(tarczyca|grasica)/,.04],[/^(slinianka|gruczol)/,.1],[/./,.03]],ox=[[/^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka)/,.11],[/^zuchwa/,.13],[/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,.065],[/^(obojczyk|kosc-gnykowa)/,.24],[/^lopatka/,.14],[/^(kreg-c|krazki-sz)/,.24],[/^(kreg-th|krazki-pier)/,.34],[/^(kreg-l|krazki-l)/,.42],[/^kosc-krzyz/,.36],[/^kosc-miedn/,.2],[/./,.3]],bo=/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/,ys=/^(kreg|krazki)/,Mo=/^(serc|komory|przedsion|pien-pluc|pluc|grasic|zyla|tarczyca)/,mc=/^(pecherz-m|prostat|pecherzyk-nas|nasien|macic|szyjka|pochw|cewk|moczow|jajnik|jajowod)/,To={usta:"glowa",jezyk:"glowa",podniebienie:"glowa",gardlo:"glowa",zeby:"glowa",slinianki:"glowa",przelyk:"klatka",odbytnica:"miednica"},lx={glowa:[[["M",1],[/^zuchwa/,1],[/^kreg-c/,1],[/^krazki-sz/,1],[Ke,1],[/^kosc-gnykowa/,1],[/^(tchaw|krta|chrzastka)/,1],[ei,.1],[Ge,0]],[["M",0],[Ke,.08],[/^zuchwa/,.12],[/^kosc-gnykowa/,.5],[/^(kreg-c|krazki-sz)/,.09],[gi,.06],[ei,.05],[Ge,0],[/^(tarczyca|slinian)/,0]]],klatka:[[["M",0],[ys,1],[bo,1],[/^(serc|komory|przedsion|pien-pluc|tchaw)/,1],[/^przepona/,1],[be,0],[Ge,0],[/^(tarczyca|slinian)/,0]],[["M",0],[bo,.05],[ys,.22],[/^(lopatka|obojczyk)/,.05],[be,0],[/^tchaw/,.34],[/^(serc|komory|przedsion)/,.09],[Ge,0],[/^(tarczyca|slinian)/,0]]],brzuch:[[["M",0],[ys,1],[bo,1],[/^przepona/,1],[/^(nerka|nadner)/,1],[/^kosc-(miedn|krzyz)/,1],[be,0],[Mo,0]],[["M",0],[bo,.045],[ys,.26],[/^kosc-(miedn|krzyz)/,.15],[be,0],[/^(nerka|nadner)/,.2],[/^(lopatka|obojczyk)/,.05],[Mo,0],[mc,.05]]],miednica:[[["M",0],[/^kosc-(miedn|krzyz)/,1],[ys,1],[mc,1],[be,0],[/^kosc-udowa/,.15],[Mo,0],[/^(nerka|nadner)/,0]],[["M",0],[/^kosc-miedn/,.11],[/^kosc-krzyz/,.3],[ys,.22],[mc,.14],[be,0],[/^kosc-udowa/,.1],[Mo,0],[/^(nerka|nadner)/,0]]]},Yu=fo+hc+"uniform highp sampler2D uPrzT;"+po,Qu="if(uTnM>.5&&(vNt<.6||vNt>.7)&&dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;if(uTnM>.5&&vNt<.5){float ho=textureLod(uPrzT,gl_FragCoord.xy/uSoczE,0.).a;if(ho>4.&&ho<32.)discard;}",cx="if(uTnM>.5&&dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;{float soB=uSkK.y*vSt.x;if(soB>.004){kolor=mix(kolor,oswietl(vec3(.60,.33,.235)*mix(.72,1.,vSw.x),N,V,vSw.x,vSw.y,.52,.035,vec3(.42,.07,.03),.30),min(1.,soB*1.6));alfa=max(alfa*uSkK.x,soB);}else alfa*=uSkK.x;}if(alfa<.004)discard;",hx="alfa=1.;",ux=`if(!gl_FrontFacing)discard;${Qu}float soT0=vNt>.5?1.:soczewka(vPk);if(vSt.x*soT0<${$u})discard;`,dx=Qu+`float soT=vNt>.5?1.:soczewka(vPk);if(vSt.x<.99)soT=mix(.40,1.,soT);if(vSt.x*soT>=${$u}||vSt.x<.004)discard;`,Zu=(n,t)=>(n.fragmentShader=n.fragmentShader.replace("void main(){","void main(){"+t),n),fx="float soW=alfa*(vSt.x>.99?mix(.17,1.,soT):soT);{float soF=1.-abs(dot(normalize(N),normalize(vPk)));float soG=uSzklo*(.05+.95*soF*soF*soF)*min(1.,alfa*3.);alfa=max(soW,max(soG*(1.-soW),0.));}if(alfa<.012)discard;",zo=class{constructor(t,e){this.socz=t,this.pelne=new Se,this.szklo=new Se,this.skora=new Se,this.gleb=new Se;for(let s of[this.pelne,this.szklo,this.skora,this.gleb])s.matrixWorldAutoUpdate=!1;let i=s=>({uniformy:t.u,frag:Yu,alfa:s});this.M1=nr(sr,{motyw:e,wstawki:i(hx)}),this.M2=nr(sr,{motyw:e,wstawki:i(fx),przezroczyste:!0,tekstura:this.M1.wspolne&&this.M1.wspolne.tSzum&&this.M1.wspolne.tSzum.value}),this.uSk={value:new Gt(1,0)},this.M3=nr(sr,{motyw:e,wstawki:{uniformy:{uSkK:this.uSk,uTnK:t.u.uTnK,uTnM:t.u.uTnM},frag:"uniform vec2 uSkK;"+hc,alfa:cx},tekstura:this.M1.wspolne&&this.M1.wspolne.tSzum&&this.M1.wspolne.tSzum.value}),this.prz=new vo(t),t.u.uPrzT.value=this.prz.rt.texture,this.prz.motyw(e,e,0),this.paczki=[],this.war={skora:1,miesnie:1,kosci:1,narzady:1,zyly:0},this.gl=.75,this.plec="m",this.mSk=1,this.aSk=-1,this.trojkaty=0,this.zenskie=new Set,this.matG=new we({glslVersion:ze,uniforms:{...t.u,uAl:{value:null},uZ:{value:new Gt(1,2)}},side:Ce,vertexShader:"precision highp float;in vec3 position;in float aNr;uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uAl;out vec3 vPk;out float vA;out float vT;void main(){vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vec2 q=texelFetch(uAl,ivec2(int(aNr+.5),0),0).rg;vA=q.x;vT=q.y;gl_Position=vA<.6?vec4(2.,2.,2.,1.):projectionMatrix*c;}",fragmentShader:`precision highp float;in vec3 vPk;in float vA;in float vT;out vec4 w;uniform vec2 uZ;${Yu}void main(){if(vT<.5&&soczewka(vPk)<.5)discard;if(uTnM>.5&&(vT<.6||vT>.7)&&dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;float z=clamp((-vPk.z-uZ.x)/(uZ.y-uZ.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e-=e.yzz*vec3(1./255.,1./255.,0.);w=vec4(e,1.);}`})}dodajOdd(t,e,i,s="o"){let r=o=>({chrzastka:"chrzastka",miesien:"miesien",kosc:"kosc",wiezadlo:"wiezadlo",sciegno:"wiezadlo",blona:"blona",przewod:"jama",jama:"jama",obszar:"obszar",gruczol:"gruczol",pluco:"plat1"})[o]||"sluzowka";for(let o of t.obiekty){o.odd=s,o.wpis=i.has(o.id+"|"+o.str),o.bar=i.get(o.id+"|"+o.str)||r(o.mat),Vi[o.bar]||(o.bar="sluzowka"),o.id==="o-jama-srodpiersiowa-tylna"&&(o.bar="jama2"),o.mat==="gruczol"&&o.bar==="sluzowka"&&(o.bar="gruczol");let l=t.wl&&o.mat==="miesien";o.mat=o.bar==="kosc"?"kosc":o.bar==="miesien"&&l?"miesien":"narzad",o.krO=0}let a=this.dodaj(t,e);return a.odd=s,a.poz=a.d.geo.attributes.position.array,a.idx=a.d.geo.index.array,this.barwyO(...this.mO||["noc","noc",0]),a}get brl(){return this.tloB||(this.ukl==="o"||this.ukl==="p"?this.ukl:null)}podNaczyniami(t){if(t=t||null,t!==(this.tloB||null)){this.tloB=t,this.prz.brl=this.brl;for(let e of this.paczki)for(let i of e.d.obiekty)i.kr=void 0;this.przelicz()}}barwyO(t,e=t,i=0){let s=!this.mO||(this.mO[2]<.5?this.mO[0]:this.mO[1])!==(i<.5?t:e);this.mO=i<.5?[t,e,i]:[e,e,0],s&&this.brl&&this.przelicz(),this.prz.motyw(t,e,i);let r=o=>o==="noc"?0:1,a=o=>[1,3,5].map(l=>parseInt(o.slice(l,l+2),16));for(let o of this.paczki)if(o.d.obiekty[0]&&o.d.obiekty[0].odd){let l=o.s1.dane,c=o.d.obiekty.length;o.d.obiekty.forEach((h,u)=>{let p=Vi[h.bar],g=a(p[r(t)]),d=a(p[r(e)]),y=4*(c+u);for(let f=0;f<3;f++)l[y+f]=Math.round(g[f]+(d[f]-g[f])*i);l[y+3]=p[2]}),o.s1.odswiez()}}celO(t,e,i,s=0){let r=t.d.obiekty[e];r.krO!==i&&(r.krO=i,t.cel[e]=this.waga(r),this.zmiana=!0),r.blO!==s&&(r.blO=s,t.s1.ustaw(e,{blask:s}),t.s1.odswiez(),this.zmiana=!0)}scenaO(t,e,i,s){if(t!==(this.scK||null)){if(this.scK=t,this.scNr=(this.scNr||0)+1,this.mozg=!1,this.tlumK=1,this.bezSocz=!0,this.szkloPod=!1,this.tloN=this.bezOk=this.kadrZ=this.widokSc=null,this.kadrMin=0,this.sc=null,t){let r=!!(e&&e.tnij),a=l=>new RegExp("^("+[].concat(l).map(c=>String(c).replace(/[^\w-]/g,"")).join("|")+")"),o=[];e&&e.ukryj&&e.ukryj.length&&o.push([a(e.ukryj),0]),e&&e.pelne&&e.pelne.length&&o.push([a(e.pelne),1]),e&&e.szklo&&e.szklo.length&&o.push([a(e.szklo),.09]),o.push(...(this.brl==="p"?lx[To[s]||"brzuch"]:rx[s==="nos"||s==="krtan"?s:"klatka"])[r?0:1]),this.sc={reg:o,str:i||"S",W:null,tnie:r},this.mozg=o.some(l=>l[0]==="M"&&l[1]),e&&e.mm&&(this.kadrMin=e.mm),e&&e.widok&&(this.widokSc=[e.widok[0],e.widok[1]])}this.przelicz()}}dodaj(t,e){let i=t.geo=lc(sr,t);{let _=i.attributes.aSw;if(_){for(let z of t.obiekty)if(z.id==="skora-krocze"&&z.plec==="k")for(let S=z.w[0];S<z.w[0]+z.w[1];S++)_.array[4*S]+=(236-_.array[4*S])*.85,_.array[4*S+1]+=(150-_.array[4*S+1])*.6,_.array[4*S+2]=128}}let s=i.userData.maty,r=new Set(t.obiekty.filter(_=>_.g==="skora").map(_=>_.mat)),a=(_,z,S)=>{let v=new ge;for(let x in _.attributes)v.setAttribute(x,_.attributes[x]);v.setIndex(_.index),v.groups=S,v.boundingSphere=new li(new j(0,-90,780),1400);let w=new pe(v,z);return w.frustumCulled=!1,w.matrixAutoUpdate=!1,w},o=i.groups.map(_=>({..._})),l=this.M1.lista(t),c=this.M2.lista(t);for(let _ of l)Zu(_,ux),_.side===Fe&&(_.fragmentShader=_.fragmentShader.replace("if(!gl_FrontFacing)discard;",""));for(let _ of c)Zu(_,dx),_.transparent=!0,_.depthWrite=!1,_.side=Fe;let h={d:t,nazwa:e,wiek:0,s1:this.M1.stan(t),s2:this.M2.stan(t),alfa:new Float32Array(t.obiekty.length).fill(-1),cel:new Float32Array(t.obiekty.length),kula:t.obiekty.map(_=>_.b),mi:t.obiekty.map(_=>s.indexOf(_.mat)),sk:t.obiekty.map(_=>_.g==="skora")};h.siat=a(i,l,[]),this.pelne.add(h.siat);let u=o.filter(_=>r.has(s[_.materialIndex]));if(u.length){let _=this.M3.lista(t);for(let z of u){let S=_[z.materialIndex];S.polygonOffset=!0}this.matSk=u.map(z=>_[z.materialIndex]),this.M3.stan(t),h.s3=this.M3.stan(t),h.sko=a(i,_,u),this.skora.add(h.sko),h.sko0=a(i,_,u),h.sko0.renderOrder=-1,h.sko0.onBeforeRender=(z,S,v,w,x)=>{x.colorWrite=!1,x.depthWrite=!0},h.sko.onBeforeRender=(z,S,v,w,x)=>{x.colorWrite=!0,x.depthWrite=!1,x.depthFunc=Zi},this.skora.add(h.sko0),this.sko0=h.sko0;for(let z of u){let S=_[z.materialIndex];S.transparent=!0,S.depthWrite=!1}}let p=(_,z,S,v,w)=>{w.colorWrite=!1,w.depthWrite=!0},g=(_,z,S,v,w)=>{w.colorWrite=!0,w.depthWrite=!1,w.depthFunc=Zi};h.sz=[0,1,2,3,4].map(_=>{let z=a(i,c,[]);return z.renderOrder=_+1,z.onBeforeRender=_===0||_===2?p:g,this.szklo.add(z),z});let d=t.obiekty.map(_=>_.odd||_.g==="mozg"||_.g==="oko"||ex.test(_.id)),y=h.al=new ni(new Uint8Array(2*t.obiekty.length),t.obiekty.length,1,mi);y.unpackAlignment=1,h.nt=d,d.forEach((_,z)=>{y.image.data[2*z+1]=_?255:0,h.s1.ustaw(z,{nt:_}),h.s2.ustaw(z,{nt:_})}),h.s1.odswiez(),h.s2.odswiez(),y.needsUpdate=!0;let f=new ge;f.setAttribute("position",i.attributes.position),f.setAttribute("aNr",new le(t.nr,1)),f.setIndex(i.index),f.groups=[];let m=new pe(f,[this.matG]);m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.onBeforeRender=()=>{this.matG.uniforms.uAl.value=y,this.matG.uniformsNeedUpdate=!0},this.gleb.add(m),h.sg=m,this.prz.dodaj(h,i,t.nr),this.trojkaty+=t.idx.length/3;for(let _ of t.obiekty)_.plec==="k"&&this.zenskie.add(_.id);return this.paczki.push(h),this.kc&&(this.kc=!1,this.kosciCale(!0)),t.poz=t.nor=t.ao=null,this.przelicz(),h}uklad(t,e,i){this.ukl=t,this.prz.brl=this.brl,this.bezPnia=!!e,this.bezZgg=!!i;for(let s of this.paczki)for(let r of s.d.obiekty)r.kr=void 0;this.przelicz()}waga(t){let e=this.brl;if(t.odd)return e===t.odd?t.krO:0;if(e&&this.sc&&this.sc.tnie&&t.g!=="skora"){let r=this.zasada(t);if(r!=null)return this.wylaczony(t)?0:r>=.35?Math.min(1,r):Math.min(r,this.waga0(t))}let i=this.waga0(t);if(e&&i&&(this.sc?this.zasada(t):null)==null&&(t.g==="kosc"||t.g==="chrzastka")){let a=(e==="p"?ox:sx).find(([o])=>o.test(t.id));a&&(i*=Math.min(1,a[1]*(this.mO&&this.mO[2]<.5&&this.mO[0]==="dzien"?1.7:1)))}if(this.sc&&this.sc.W&&(t.g==="miesien"||t.g==="sciegno"||t.g==="chrzastka"&&t.gleb<2)&&i<1&&this.gl<=.97){for(let[r,a]of this.sc.W)if(r.test(t.id)){i=Math.max(i,a);break}}if(!this.sc||!i)return i;let s=this.zasada(t);return s==="w"?Math.max(i,.5):s==null?i:i*s}zasada(t){if(t.mnN===this.scNr)return t.mn;t.mnN=this.scNr;let{reg:e,str:i}=this.sc,s=null;for(let[r,a]of e)if(!(r==="T"||r==="S"||r==="P"||r==="U"||r==="W"||r==="K"||r==="Z"||r==="V")){if(r==="!oko"){if(t.g==="oko"&&t.str!=="S"&&i!=="S"&&t.str!==i){s=a;break}continue}if(r==="M")t.g==="mozg"&&(s=a);else if(r==="mozgL"){if(t.g==="mozg"&&t.str==="L"){s=a;break}}else if(r==="!mozg"){if(t.g==="mozg"&&t.str!=="S"&&i!=="S"&&t.str!==i){s=a;break}}else if((r.mozg?t.g==="mozg":t.g!=="mozg"||t.id[0]==="n")&&r.test(t.id)){s=a;break}}return t.mn=s}wylaczony(t){let e=this.plec==="k";return!!(this.dubO&&this.brl&&this.dubO.test(t.id)||this.bezPnia&&t.id==="pien-plucny"||this.bezZgg&&t.id==="zyla-glowna-gorna"||t.plec&&t.plec!==this.plec||e&&t.plec!=="k"&&t.g!=="zenskie"&&(this.zenskie.has(t.id)||Hu.test(t.id))||!e&&t.g==="zenskie")}waga0(t){if(this.dubO&&this.brl&&this.dubO.test(t.id)||this.bezPnia&&t.id==="pien-plucny"||this.bezZgg&&t.id==="zyla-glowna-gorna")return 0;let e=this.gl,i=this.war,s=1-wo(.27,.48,e),r=1-wo(.52,.73,e),a=1-wo(.77,.98,e),o=this.plec==="k";if(t.plec&&t.plec!==this.plec||o&&t.plec!=="k"&&t.g!=="zenskie"&&(this.zenskie.has(t.id)||Hu.test(t.id)))return 0;switch(t.g){case"skora":return i.skora;case"miesien":case"sciegno":return(t.gleb>1?r:s)*i.miesnie;case"chrzastka":if(t.gleb<2)return s*i.miesnie;case"kosc":return a*i.kosci;case"oko":return Math.min(1,i.narzady)*a*(this.oczy||i.narzady>1?1:1-wo(.04,.22,e));case"zyla":return a*(i.zyly||0);case"zenskie":if(this.plec!=="k")return 0;default:{let l=t.kr;if(l==null){let h=this.brl,u=h&&(h==="p"?ax:ix).find(([p])=>p.test(t.id));l=t.kr=u?u[1]:nx(t)}let c=i.narzady;return l<.5&&this.wazny&&this.wazny.test(t.id)&&(l=.5),a*(c<=1?c*l:l+(Math.min(2,c)-1)*(1-l))}}}scena(t,e,i){if(this.tloB)return;let s=t&&((/^z-/.test(t)?Jy:Yy).find(([p])=>p.test(t))||Ku[i]&&[null,Ku[i]]),r=s?t+e:null;if(r===(this.scK||null))return;this.scK=r,this.scNr=(this.scNr||0)+1;{let p=s&&s[1].find(g=>g[0]==="W");this.sc=s?{reg:s[1],str:e,W:p?p[1]:null}:null}this.mozg=!!(s&&s[1].some(p=>p[0]==="M"));let a=s&&s[1].find(p=>p[0]==="T");this.tlumK=a?a[1]:1,this.bezSocz=!!(s&&s[1].some(p=>p[0]==="S")),this.szkloPod=!!(s&&s[1].some(p=>p[0].test&&p[1]>1.5));let o=s&&s[1].find(p=>p[0]==="P");this.tloN=o?o[1]:null;let l=s&&s[1].find(p=>p[0]==="U");this.bezOk=l?l[1]:null;let c=s&&s[1].find(p=>p[0]==="K");this.kadrMin=c?c[1]:0;let h=s&&s[1].find(p=>p[0]==="Z");this.kadrZ=h?h[1]:null;let u=s&&s[1].find(p=>p[0]==="V");this.widokSc=u?[e==="P"&&u[1][0]%180?-u[1][0]:u[1][0],u[1][1]]:null,this.przelicz()}blask(t,e=0){if(e=Math.min(e,.98),!t){if(!this.bly)return;for(let[i,s]of this.bly.values())i.s1.ustaw(s,{blask:0}),i.s2.ustaw(s,{blask:0,alfa:Math.max(0,i.alfa[s])}),i.s1.odswiez(),i.s2.odswiez();this.bly=null;return}this.bly||(this.bly=new Map);for(let i of this.paczki){let s=!1;i.d.obiekty.forEach((r,a)=>{if(!t.test(r.id))return;let o=i.nazwa+a;if(!this.bly.has(o)&&e<.01)return;this.bly.set(o,[i,a]);let l=Math.max(0,i.alfa[a]);i.s1.ustaw(a,{blask:e}),i.s2.ustaw(a,l>.02&&l<.95?{blask:e,alfa:Math.min(.92,l+.42*e)}:{blask:e}),s=!0}),s&&(i.s1.odswiez(),i.s2.odswiez())}}kosciCale(t){if(t!==!!this.kc){this.kc=t;for(let e of this.paczki)e.d.obiekty.forEach((i,s)=>{Qy(i)&&(e.al.image.data[2*s+1]=t?255:0,e.s1.ustaw(s,{nt:t}),e.s2.ustaw(s,{nt:t}))}),e.s1.odswiez(),e.s2.odswiez(),e.al.needsUpdate=!0}}narzadDla(t){let e=t&&tx.find(([s])=>s.test(t)),i=e?e[1]:null;i!==(this.wazny||null)&&(this.wazny=i,this.przelicz())}przelicz(){for(let t of this.paczki)t.d.obiekty.forEach((e,i)=>{t.cel[i]=this.waga(e)});this.zmiana=!0}krok(t,e){if(!this.zmiana)return!1;let i=e?1:1-Math.exp(-t/95),s=!1;for(let r of this.paczki){let a=!1;if(r.gotowe)r.wiek+=t;else if(!e){s=!0;continue}for(let o=0;o<r.cel.length;o++){let l=r.alfa[o],c=r.cel[o];l!==c&&(l<0&&(l=0),l+=(c-l)*(r.wiek<900?Math.min(i,t/420):i),Math.abs(c-l)<.004?l=c:s=!0,r.alfa[o]=l,a=!0,r.s1.ustaw(o,{alfa:l}),r.s2.ustaw(o,{alfa:l}),r.s3&&r.s3.ustaw(o,{alfa:l}),r.al.image.data[2*o]=Math.round(l*255))}a&&(r.s1.odswiez(),r.s2.odswiez(),r.s3&&r.s3.odswiez(),r.al.needsUpdate=!0)}return this.zmiana=s,!0}odsiej(t,e){let i=this.socz.lista,s=[],r=[],a=i.length>40?Math.ceil(i.length/40):1;if(this.socz.sila>.002)for(let h=0;h<i.length;h+=a){let u=i[h];u.sila<.002||(t.rzut(u.x,u.y,u.z,r),s.push([r[0],r[1],u.R+(a>1?u.R*.5:0),r[2]+4]))}let o=new li,l=this.socz.sila>.002||this.waga({g:"kosc"})<.996,c=0;for(let h of this.paczki){if(!h.gotowe){h.siat.visible=h.sg.visible=!1;for(let d of h.sz)d.visible=!1;h.sko&&(h.sko.visible=!1);continue}h.sko&&(h.sko.visible=!0);let u=[[],[],[]],p=[],g=0;for(let d=0;d<h.alfa.length;d++){let y=h.alfa[d];if(y<.004||h.sk[d])continue;let f=h.kula[d],m=h.d.obiekty[d];o.center.set(f[0],f[1],f[2]),o.radius=f[3];let _=e.intersectsSphere(o);if(y>=.996&&_&&(l||this.mozg||m.g!=="mozg")){let x=p[p.length-1],b=x?m.t[0]-x.start-x.count:0;x&&b>=0&&b<=g&&x.materialIndex===h.mi[d]?x.count=m.t[0]+m.t[1]-x.start:p.push({start:m.t[0],count:m.t[1],materialIndex:h.mi[d]})}if(!_)continue;let z=y<.996;if(!z&&s.length){t.rzut(f[0],f[1],f[2],r);let x=f[3]*t.f/Math.max(1,r[2]),b=r[2]-f[3];for(let k of s)if(b<k[3]&&Math.hypot(r[0]-k[0],r[1]-k[1])<x+k[2]){z=!0;break}}if(!z)continue;let S=m,v=u[y<.06?2:y<.25?1:0],w=v[v.length-1];w&&w.start+w.count===S.t[0]&&w.materialIndex===h.mi[d]?w.count+=S.t[1]:v.push({start:S.t[0],count:S.t[1],materialIndex:h.mi[d]})}h.siat.geometry.groups=p,h.siat.visible=p.length>0,h.sg.geometry.groups=p.map(d=>({start:d.start,count:d.count,materialIndex:0})),h.sg.visible=p.length>0,h.sz.forEach((d,y)=>{let f=u[y>>1];d.geometry.groups=f,d.visible=f.length>0,c+=f.length})}if(this.jestSzklo=c>0,this.sko0){this.sko0.visible=this.uSk.value.y>.004;let h=t.near,u=t.far,p=-6*h*u/((u-h)*t.D*t.D)*16777216;for(let g of this.matSk)g.polygonOffsetUnits=this.sko0.visible?p:0,g.polygonOffsetFactor=0}}motyw(...t){this.barwyO(...t),this.M1.motyw(...t),this.M2.motyw(...t),this.M3.motyw(...t)}zwolnij(){for(let t of[this.pelne,this.szklo,this.skora,this.gleb])t.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material)for(let i of[].concat(e.material))i.dispose()});this.prz.zwolnij();for(let t of this.paczki)t.al.dispose(),t.d.geo.dispose();this.matG.dispose()}};var Ao=class{constructor(){this.rt=new Le(4,4,{minFilter:oe,magFilter:oe,depthBuffer:!0,generateMipmaps:!1}),this.w=this.h=0,this.nr=0}rozmiar(t,e){let i=Math.min(1,300/Math.max(t,e));this.w=Math.max(8,Math.round(t*i)),this.h=Math.max(8,Math.round(e*i)),this.rt.setSize(this.w,this.h),this.buf=new Uint8Array(this.w*this.h*4),this.jest=!1}async licz(t,e,i,s){let r=++this.nr,a=[Math.max(i.near,i.D-1300),i.D+1300],o=s.u.uSoczE.value.clone();e.matG.uniforms.uZ.value.set(a[0],a[1]),s.u.uSoczE.value.set(this.w,this.h);let l=t.getClearColor(new Qt),c=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(),t.render(e.gleb,i.kam),s.u.uTnM.value>.5&&e.prz.ok&&e.prz.glebia(t,i,a,this.w,this.h),t.setRenderTarget(null),t.setClearColor(l,c),s.u.uSoczE.value.copy(o);let h=new Uint8Array(this.buf.length);try{await t.readRenderTargetPixelsAsync(this.rt,0,0,this.w,this.h,h)}catch{return!1}return r!==this.nr?!1:(this.buf=h,this.z=a,this.W=i.W,this.H=i.H,this.jest=!0,!0)}w_(t,e){if(!this.jest)return 1/0;let i=Math.floor(t/this.W*this.w),s=this.h-1-Math.floor(e/this.H*this.h);if(i<0||s<0||i>=this.w||s>=this.h)return 1/0;let r=(s*this.w+i)*4,a=this.buf;return a[r+3]?this.z[0]+(a[r]/255+a[r+1]/65025+a[r+2]/16581375)*(this.z[1]-this.z[0]):1/0}zwolnij(){this.rt.dispose()}};var px="vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}",Eo=class{constructor(){this.scena=new Se,this.scena.matrixWorldAutoUpdate=!1;let t=this.u={uA:{value:new j},uB:{value:new j},uS:{value:new de(.5,.5,1,1)},uP:{value:new j},uPm:{value:.2},uC:{value:.5},uZ:{value:1},uPc:{value:0}},e=new ge;e.setAttribute("position",new le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m1=new we({glslVersion:ze,uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;in vec2 v;out vec4 w;uniform vec3 uA,uB;uniform vec4 uS;uniform float uPc;${px}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=(v-uS.xy)*uS.zw;float r=length(d*vec2(1.,.82));float k=exp(-r*r*2.1);vec3 c=mix(uB,uA,k);c*=1.-uPc;w=vec4(sr(c)+(h(gl_FragCoord.xy)-.5)/200.,1.);}`});let i=new pe(e,this.m1);i.frustumCulled=!1,i.renderOrder=0;let s=new Cn(1700,1700);this.m2=new we({glslVersion:ze,uniforms:t,transparent:!0,depthWrite:!1,depthTest:!1,side:Ce,vertexShader:"precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(position.x,position.y-70.,-80.,1.);}",fragmentShader:"precision highp float;in vec2 v;out vec4 w;uniform vec3 uP;uniform float uPm,uC,uZ,uPc;void main(){float r=length(v);vec2 q=vec2((abs(v.x)-92.)/72.,(v.y+36.)/150.);float ci=uC*(.72*exp(-dot(q,q)*1.35)+.42*exp(-r*r/68000.));float a=atan(v.y,v.x)*57.29578;float px=fwidth(r)+.001;float ob=smoothstep(1.6*px+.8,0.,abs(r-372.))+.5*smoothstep(1.3*px+.5,0.,abs(r-404.));float k=abs(fract(a/10.+.5)-.5)*10.*r/57.3,k9=abs(fract(a/90.+.5)-.5)*90.*r/57.3;float kr=smoothstep(px*1.2+.7,0.,k)*step(380.,r)*step(r,397.)*.75+smoothstep(px*1.4+1.5,0.,k9)*step(380.,r)*step(r,424.);float po=.10*exp(-r*r/210000.);float al=uPm*(ob+kr)+po*uPm*2.;al*=uZ;ci*=uZ;float A=al+ci*(1.-al);w=vec4(uP*al/max(A,1e-4),A*(1.-uPc));}"});let r=this.pod=new pe(s,this.m2);r.frustumCulled=!1,r.renderOrder=1;for(let a of[i,r])a.matrixAutoUpdate=!1,this.scena.add(a)}motyw(t,e=t,i=0){let s=(a,o=l=>l)=>{let l=si(t[a]),c=si(e[a]);return l.map((h,u)=>o(h+(c[u]-h)*i))},r=a=>t[a]+(e[a]-t[a])*i;this.u.uA.value.set(...s("tloA")),this.u.uB.value.set(...s("tloB")),this.u.uP.value.set(...s("podloga",a=>Math.pow(a,1/2.2))),this.u.uPm.value=r("podlogaMoc")*3.2,this.u.uC.value=r("cien")}ustaw(t){let e=t.m,i=Math.min(1,Math.max(0,(3-e)/1.4));this.u.uZ.value=i*i*(3-2*i),this.pod.visible=i>.01&&t.elw>-8;let s=Math.max(t.W,t.H)/Math.min(t.W,t.H);this.u.uS.value.set(t.cx/t.W,1-t.cy/t.H+.04,t.W>t.H?1.25*s*.72:1.25,t.W>t.H?1.25*.9:1*s*.72)}zwolnij(){this.m1.dispose(),this.m2.dispose(),this.scena.traverse(t=>t.geometry&&t.geometry.dispose())}};var mx=/^gg?\. (prawa|lewa|głęboka|powierzchowna|przednia|tylna|środkowa|górna|dolna|wstępująca|zstępująca|uszna)$/,gx=/^(część|brzeg|kąt|płytka|łuk|podstawa|powierzchnia|szczyt|róg|odnoga|gałąź|koniec|naczynia)( |$)/,Wi=(n,t,e)=>Math.min(e,Math.max(t,n)),ko=class{constructor(t,e){this.S=e,this.el=document.createElement("div"),this.el.className="a3d-nap",this.pl=document.createElement("canvas"),this.pl.className="a3d-linie",this.c=this.pl.getContext("2d"),t.append(this.pl,this.el),this.m=new Map,this.tryb=!0,this.zak=null,this.t=1e9,this.o=[0,0,0],this.q=[0,0,0,0],this.lista=[],this.pusto=!0}rozmiar(t,e,i){this.mas=null,this.W=t,this.H=e,this.d=Math.min(i,2.5),this.pl.width=Math.round(t*this.d),this.pl.height=Math.round(e*this.d),this.t=1e9}wyczysc(){for(let t of this.m.values())t.e.remove();this.m.clear(),this.lista.length=0,this.zestaw=null,this.gen=null,this.kx={},this.t=1e9}odswiez(){for(let t of this.m.values())t.tekst=null;this.t=1e9}tresc(t,e=t.st){let i=this.S,s=!!(this.zak&&this.zak(t.id,t.str)),r=this.tryb==="numerki",a=s?"?":r?String(i.numer(t.id,t.str)):yc(i.nazwa(t.id,t.str)),o="a3d-n"+(s?" zak":r?" num":"")+(t.akt?" akt":"")+(t.rodz?" rodz":"")+(t.p>2&&!t.akt?" m2":"")+(e<0?" pr":"")+(t.tlo&&!r&&!s?" tlo":"");if(a!==t.tekst&&(t.e.textContent=a,t.tekst=a,t.w=0),o!==t.kl){let l=t.wid_;t.e.className=o+(l?" w":""),(!t.kl||td(o)!==td(t.kl))&&(t.w=0),t.kl=o}}mierz(t){if(!t.length)return;for(let i of t)i.e.style.width="";let e=t.map(i=>{let s=document.createRange();return s.selectNodeContents(i.e),[s.getBoundingClientRect().width,i.e.offsetWidth,i.e.offsetHeight,i.e.classList.contains("num")||i.e.classList.contains("zak")?0:parseFloat(getComputedStyle(i.e).paddingLeft)||0]});t.forEach((i,s)=>{let[r,a,o,l]=e[s];i.h=o,i.w=l?Math.min(a,Math.ceil(r+2*l+1)):a,i.w<a&&(i.e.style.width=i.w+"px")})}zaslonki(){let{S:t,o:e,q:i}=this,{A:s,K:r,wz:a}=t,o=5,l=this.zx=Math.ceil(this.W/o),c=Math.ceil(this.H/o),h=l*c;(!this.zg||this.zg.length!==h)&&(this.zg=new Float32Array(h),this.zi=new Int32Array(h));let u=this.zg.fill(1e9),p=this.zi;for(let g of s.E){let d=g.nr,y=a[d];if(g.br||y<.5||t.przyg[d]>.5||t.ukryte(d)||(r.rzut(g.b[0],g.b[1],g.b[2],e),e[2]<r.near))continue;let f=r.f/e[2],m=g.r[0]*f,_=g.b[3]*f;if(m<2.4||e[0]+_<0||e[0]-_>this.W||e[1]+_<0||e[1]-_>this.H)continue;let z=g.dl*Math.min(1,y),S=Math.min(300,Math.ceil(z*f/Math.max(4,m*1.1)));for(let v=0;v<=S;v++){if(Pe(g,z*v/S,i),r.rzut(i[0],i[1],i[2],e),e[2]<r.near)continue;let w=Math.min(60,i[3]*r.f/e[2])*.9,x=Math.max(0,Math.floor((e[0]-w)/o)),b=Math.min(l-1,Math.floor((e[0]+w)/o)),k=Math.max(0,Math.floor((e[1]-w)/o)),M=Math.min(c-1,Math.floor((e[1]+w)/o));for(let E=k;E<=M;E++)for(let C=x;C<=b;C++){let R=E*l+C;e[2]<u[R]&&(u[R]=e[2],p[R]=d)}}}}bok(t,e,i,s,r){let a=this.S.K,o=Math.min(3,t.dl*.1),l=this.o2||(this.o2=[0,0,0]),c=this.q2||(this.q2=[0,0,0,0]);Pe(t,Math.max(0,e-o),c),a.rzut(c[0],c[1],c[2],l);let h=l[0],u=l[1];Pe(t,Math.min(t.dl,e+o),c),a.rzut(c[0],c[1],c[2],l);let p=l[0]-h,g=l[1]-u,d=Math.hypot(p,g)||1,y=i*s[3]*a.f/Math.max(1,r[2]);return r[0]-=g/d*y,r[1]+=p/d*y,r}podInnym(t,e,i,s,r){let a=Math.floor(e/5)*this.zx+Math.floor(t/5);if(!(this.zg[a]<i-Math.max(.8,s*.6)))return!1;let l=this.S.A.E[this.zi[a]];return l.id!==r.id&&l.rod!==r.nr&&r.rod!==l.nr}kandydaci(){let{S:t,o:e,q:i}=this,{A:s,K:r,wz:a}=t,o=this.W,l=this.H,c=r.marC,h=c.lewy+6,u=o-c.prawy-6,p=c.gora+8,g=l-c.dol-8,[d,y]=r.srodekEkranu(),f=this.R=new Map,m=Math.hypot(u-h,g-p)/2,_=t.okol?0:Wi((1.75-r.m)/.5,0,1),z=13+36*Wi((r.m-1.9)/2.2,0,1);t.A.odd&&t.punktyCiecia(t.tnO&&t.tnO.cel&&t.tnO.t>.98?t.tnO.v:null),this.zaslonki();for(let v of s.E){let w=v.nr,x=!!t.odkG&&t.odkMozna(v);if(a[w]<.72&&!x||t.ukryte(w)||!x&&t.odkW&&t.odkW.has(w))continue;let b=t.priorytet(w);if(b<0||s.odd&&!t.wyb&&t.okO==="srodpiersie"&&!t.rozw&&/^o-plat-/.test(v.id))continue;let k=v.id+"|"+v.str,M=f.get(k);if(M||f.set(k,M={kl:k,id:v.id,str:v.str,p:v.p,dl:0,prio:b,pkt:[],st:0,odk:x?v:null}),b>M.prio&&(M.prio=b),v.br&&!x&&!t.rola[w]&&!t.zlC[w]&&t.najN!==w&&v.pk.d.obiekty[v.ob].krO<(s.k==="p"&&!t.wOkol((s.D[v.id]||{}).r,t.okO)?.3:.04)&&!t.scOk)continue;if(v.br||v.pier){let R=v.pier?1:v.n;M.dl+=2*v.b[3]*r.skala;let U=0,G=v.pier?Math.max(1,Math.floor(v.n/6)):1;for(let H=0;H<v.n;H+=G){if(r.rzut(v.P[3*H],v.P[3*H+1],v.P[3*H+2],e),e[0]<=h||e[0]>=u||e[1]<=p||e[1]>=g||e[2]<r.near||t.poCieciu(v.P[3*H],v.P[3*H+1],v.P[3*H+2]))continue;U++;let I=(v.br?t.zaslonB(v,H,e):t.zaslon(e,1))||this.przykryte(e[0],e[1]);r.rzut(v.b[0],v.b[1],v.b[2],this.o3||(this.o3=[0,0,0]));let L=Math.min(1,Math.hypot(e[0]-this.o3[0],e[1]-this.o3[1])/Math.max(8,v.b[3]*r.skala)),D=!!v.nPrz&&H>=v.nPrz;D&&!I&&(M.prz=!0),M.pkt.push({n:w,s:v.pier?v.s[H]:H,f:D?.5:.5+(v.br?.34*Math.abs(L-.45)+(s.k==="p"?.8*t.skosO(v,H):0):0)+(v.nPrz?.3:0),x:e[0],y:e[1],h:I,v:!1,b:0})}continue}let E=Wi(Math.round(v.dl*r.skala/34),2,9),C=null;for(let R=0;R<=E;R++){let U=.12+.78*R/E,G=U*v.dl;Pe(v,G,i),r.rzut(i[0],i[1],i[2],e);let H=e[0]>h&&e[0]<u&&e[1]>p&&e[1]<g&&e[2]>r.near;if(C&&(H||C.w)&&(M.dl+=Math.hypot(e[0]-C.x,e[1]-C.y)),C={x:e[0],y:e[1],w:H},H){let I=t.zaslon(e,i[3])||this.przykryte(e[0],e[1])||t.A.odd&&t.poCieciu(i[0],i[1],i[2]),L=this.podInnym(e[0],e[1],e[2],i[3],v),D=0,W=e[0],O=e[1];if(L&&!I&&i[3]*r.f/e[2]>4)for(let K of[.62,-.62]){let J=this.bok(v,G,K,i,[e[0],e[1],e[2]]);if(!this.podInnym(J[0],J[1],e[2],i[3],v)){L=!1,D=K,W=J[0],O=J[1];break}}M.pkt.push({n:w,s:G,f:U,x:W,y:O,h:I,v:L,b:D})}}}let S=[];for(let v of f.values()){if(!v.pkt.length)continue;let w=this.m.get(v.kl),x=null,b=0;for(let k of v.pkt){k.h||b++;let M=(k.h?26:k.v?23:0)+Math.abs(k.f-.52)*26-Wi(Math.abs(k.x-d)*.02,0,12);w&&w.a>.02&&w.n===k.n&&(M+=(t.A.E[k.n].br?w.s===k.s?6:12:Math.min(30,Math.abs(w.s-k.s)*r.skala*.1))-16);let E=Math.min(k.x-h,u-k.x,k.y-p,g-k.y);E<40&&(M+=(40-E)*.5),(!x||M<x.c)&&(x={c:M,p:k})}v.k=x.p,v.wid=v.prz?1:b/v.pkt.length,!(t.A.odd&&!b&&v.prio<900)&&(v.dl<15&&v.prio<400&&!(v.odk&&v.dl>7)||(v.odk&&v.prio<400?v.wart=t.odkWartosc(v.odk,v.dl)+13*(1-Math.min(1,Math.hypot(v.k.x-d,v.k.y-y)/m))-Math.max(0,.34-v.wid)*(v.odk.lt?70:40)+(w&&w.cel?12:0):v.wart=v.prio-(v.prio<400&&mx.test((t.A.D[v.id]||{}).n||"")?26:t.A.odd&&!t.wyb&&gx.test((t.A.D[v.id]||{}).n||"")?24:0)+(_&&t.wyb==null?_*(t.A.glowne.get(v.id)||((t.A.D[v.id]||{}).w||0)*9-24):0)+(t.okol&&!t.wyb&&!_?t.wOkol((t.A.D[v.id]||{}).r,t.okol)?15:(t.odkG?-48:-14)-34*Wi((Math.hypot(v.k.x-d,v.k.y-y)/m-.25)*2.5,0,1):0)+Math.min(34,v.dl*.085)+z*(1-Math.min(1,Math.hypot(v.k.x-d,v.k.y-y)/m))-(1-v.wid)*24*(1-.8*_)+(w&&w.cel?15:0),v.prio<400&&v.wid<.12&&(v.wart-=30*(1-.8*_)),S.push(v)))}return S.filter(v=>v.wart>0).sort((v,w)=>w.wart-v.wart)}maska(){let t=performance.now();if(this.mas&&t-this.tm<500)return;this.tm=t;let e=this.S.el.getBoundingClientRect(),i=this.W<720?17:30,s=Math.ceil(this.W/i),r=Math.ceil(this.H/i),a=new Uint8Array(s*r),o=0;for(let c=0;c<r;c++)for(let h=0;h<s;h++){let u=document.elementFromPoint(e.left+Math.min(this.W-1,(h+.5)*i),e.top+Math.min(this.H-1,(c+.5)*i));u&&!this.S.el.contains(u)&&!u.contains(this.S.el)&&(a[c*s+h]=1,o++)}for(let c of this.S.o.omijaj?this.S.o.omijaj():[]){let h=c&&c.getBoundingClientRect();if(!(!h||!h.width||getComputedStyle(c).opacity<.3))for(let u=Math.max(0,Math.floor((h.top-e.top-4)/i));u<r&&u*i<h.bottom-e.top+4;u++)for(let p=Math.max(0,Math.floor((h.left-e.left-4)/i));p<s&&p*i<h.right-e.left+4;p++)a[u*s+p]||(a[u*s+p]=1,o++)}let l=o;for(let c=0;c<a.length;c++)a[c]&&(l=l*31+c>>>0);this.masSk=l,this.mas={k:i,nx:s,ny:r,M:a,ile:o}}kropka(t,e,i){let s=null;for(let r of this.lista){let a=Math.hypot(r.x-t,r.y-e);a<i&&(!s||a<s.d)&&(s={d:a,id:r.id,str:r.str})}return s}przykryte(t,e){let i=this.mas;return!!(i&&i.ile)&&i.M[Math.floor(e/i.k)*i.nx+Math.floor(t/i.k)]===1}uloz(){for(let t of this.kroki());}kroki(){return this.krokiKolumn()}nowy(t){let e=this.m.get(t.kl);if(!e){let i=document.createElement("div");i.className="a3d-n",i.dataset.id=t.id,i.dataset.str=t.str,this.el.append(i),e={kl:null,klucz:t.kl,id:t.id,str:t.str,e:i,a:0,cel:0,ox:0,oy:0,cx:0,cy:0,st:0,w:0,h:0,tekst:null},this.m.set(t.kl,e)}return t.l=e,e.p=t.p,e.akt=t.prio>=1e3,e.rodz=t.prio>=380&&t.prio<400,e}pas(t,e,i,s){let r=this.mas;if(!r||!r.ile)return[i,s];let a=Math.max(0,Math.floor(t/r.k)),o=Math.min(r.nx-1,Math.floor(e/r.k)),l=null,c=i,h=u=>{(!l||u-c>l[1]-l[0])&&(l=[c,u])};for(let u=Math.floor(i/r.k);u<r.ny&&u*r.k<s;u++){let p=!1;for(let g=a;g<=o&&!p;g++)p=r.M[u*r.nx+g]===1;p&&(u*r.k>c&&h(u*r.k),c=(u+1)*r.k)}return s>c&&h(s),l||[i,s]}prawyBrzeg(t,e,i){let s=this.mas;if(!s||!s.ile||this.W<640||this.W>1e3)return t;let r=t;for(let a=Math.floor(e/s.k);a<s.ny&&a*s.k<i;a++)for(let o=Math.max(0,Math.floor((t-96)/s.k));o<s.nx&&o*s.k<t;o++)s.M[a*s.nx+o]&&o*s.k<r&&(r=o*s.k);return r<t?r-6:t}*krokiKolumn(){let{S:t}=this,e=t.K,i=e.marC,s=this.W,r=s<720,a=i.lewy+(r?5:12),o=i.gora+(r?6:12),l=this.H-i.dol-(r?6:12),c=this.prawyBrzeg(s-i.prawy-(r?5:12),o,l),[h]=e.srodekEkranu(),u=this.tryb==="numerki",p=u?r?25:27:r?27:31,d=!(t.rozkl&&t.rozkl.cel)&&!t.wejscie&&(this.tryb||t.wyb)?this.kandydaci():[],y=new Set;yield;let f=u?Wi(Math.floor((l-o)/(p*1.12)),4,r?9:s<1e3?14:18):Wi(Math.floor((l-o)/(p*(r?1.55:1.4))),3,this.zak?r?8:12:r?t.wyb||e.m<1.5?3:4:s<1e3?6:(t.wyb,8)),m={1:[],[-1]:[]},_=this.R,z=new Set,S=[],v={},w=e.m>1.9&&!t.wyb,x=t.odkG&&t.okol?.98-.4*Wi((e.skala/t.skalaOkol(t.okol)-1.15)/1,0,1):.5,[,b]=e.srodekEkranu(),k=t.A.k==="p",M=t.odkIle(r?0:s<1e3?1:2),E=0,C=0;for(let O of[1,-1]){let K=this.kx&&this.kx[O];v[O]=K==null?[o,l]:this.pas(O>0?K:K-96,O>0?K+96:K,o,l)}let R=O=>Math.max(3,Math.min(f,Math.floor((v[O][1]-v[O][0])/(p*(u?1.12:r?1.45:1.55)))));for(let O of d){if(!this.tryb&&O.prio<1e3)break;let K=t.A.odd,J=O.prio>=(K?900:400);if((k||t.org)&&!u&&O.prio<1e3&&S.length>=M||z.has(O.id)||t.okol&&!J&&!t.wOkol((t.A.D[O.id]||{}).r,t.okol)&&++E>(t.odkG?1:2)||!J&&m[1].length>=R(1)&&m[-1].length>=R(-1))continue;let B=null,Q=O.prio<1e3&&O.str!=="S"?_.get(O.id+"|"+(O.str==="L"?"P":"L")):null,it=Pt=>{let X=this.m.get(Pt.kl);return X&&X.cel?X:null},dt=it(O)||Q&&it(Q),Y=()=>{B=null;for(let Pt of Q&&Q.pkt.length&&Q.wart>0?[O,Q]:[O])for(let X of[1,-1]){let nt=m[X];if(nt.length>=R(X)+(J?r?1:2:k&&r&&m[-X].length<3?1:0))continue;let ot=it(Pt),xt=(dt&&!ot?16:0)+(ot&&ot.st===X?-17:ot?8:0)+Math.max(0,nt.length-m[-X].length)*5.5+(O.wart-Pt.wart)*.3;for(let yt of Pt.pkt){if(yt.nie&&!J)continue;let _t=(h-yt.x)*X;if(k&&O.prio<1e3&&_t>(c-a)*.09)continue;let Ht=xt+(yt.szk||0)+(yt.h||yt.nie?K?90:34:yt.v?30:0)+Math.abs(yt.f-.5)*20+(e.m>1.45&&!t.wyb?Math.abs(yt.x-h)/(c-a)*40:0)+(_t>0?6+_t*.2:0);ot&&ot.st===X&&ot.n===yt.n&&(Ht+=(t.A.E[yt.n].br?ot.s===yt.s?3:9:Math.min(26,Math.abs(ot.s-yt.s)*e.skala*.09))-9);for(let te of nt){let ie=Math.abs(te.p.y-yt.y);ie<p&&(Ht+=11*(1-ie/p)+(Math.hypot(te.p.x-yt.x,ie)<13?9:0))}let Ot=Math.min(yt.y-o,l-yt.y,yt.x-a,c-yt.x);Ot<34&&(Ht+=(34-Ot)*.6),w&&(Ht+=Math.max(0,Math.hypot((yt.x-h)/(c-a)*2,(yt.y-b)/(l-o)*2)-x)*420);{let[te,ie]=v[X];Ht+=Math.max(0,te+10-yt.y,yt.y-ie+10)*.22}(!B||Ht<B.c)&&(B={c:Ht,q:Pt,p:yt,st:X})}}};if(Y(),K&&!e.wRuchu()){for(let Pt=0;Pt<40&&B&&!B.p.ok&&!B.p.nie;Pt++){let X=t.A.E[B.p.n],nt=B.p.h||t.naWybranym(B.p)?0:t.odkryty(X,B.p.s,t.wyb&&O.prio>=380);if(nt===2||nt&&B.p.szk){B.p.ok=1;break}nt?B.p.szk=26:B.p.nie=1,Y(),B&&B.p.szk&&(B.p.ok=1)}B&&!B.p.ok&&!J&&(B=null)}if(!B||!J&&B.c>54+O.wart*.5||K&&t.wyb&&O.prio<300&&++C>(r?2:s<1e3?3:5))continue;z.add(O.id);let ht={w:B.q,p:B.p,st:B.st,prio:O.prio,wart:O.wart};B.q.prio=Math.max(B.q.prio,O.prio),m[B.st].push(ht),S.push(ht)}yield;for(let O of S)O.l=this.nowy(O.w),O.l.stN=O.st,this.tresc(O.l,O.st);this.mierz(S.map(O=>O.l).filter(O=>!O.w)),yield;let U=1e9,G=-1e9;for(let O of S)for(let K of O.w.pkt)K.x<U&&(U=K.x),K.x>G&&(G=K.x);if(e.m<1.9){let O=e.az*Math.PI/180,K=e.rzut(0,-92,e.cel[2],this.o),J=(Math.abs(Math.cos(O))*318+Math.abs(Math.sin(O))*130)*e.skala;U=Math.min(U,K[0]-J),G=Math.max(G,K[0]+J)}let H=r?8:e.m<1.9?20:38,I=this.kx||(this.kx={}),L=S.length>0;for(let O of[1,-1]){let K=m[O];if(!K.length)continue;let J=Math.max(...K.map(it=>it.l.w)),B=O>0?Math.min(c-J,Math.max(G+H,h+30)):Math.max(a+J,Math.min(U-H,h-30)),Q=I[O];Q!=null&&Math.abs(Q-B)<20&&(O>0?Q+J<=c:Q-J>=a)&&(B=Q),I[O]=B}let D=O=>{let K=m[O];if(!K.length)return;let J=I[O],B=Math.max(...K.map(Y=>Y.l.w)),[Q,it]=this.pas(O>0?J:J-B+22,O>0?J+B-22:J,o,l),dt=K.reduce((Y,ht)=>Y+ht.l.h+5,-5);for(;dt>it-Q&&K.length>1;){let Y=-1;if(K.forEach((ht,Pt)=>{ht.prio<1e3&&(Y<0||ht.wart<K[Y].wart)&&(Y=Pt)}),Y<0)break;dt-=K[Y].l.h+5,K[Y].won=!0,K.splice(Y,1)}if(K.length){ed(K,Q,it);for(let Y=0;Y<40;Y++){let ht=!1;for(let Pt=0;Pt<K.length-1&&!ht;Pt++)for(let X=Pt+1;X<K.length&&!ht;X++){let nt=K[Pt],ot=K[X];id(nt.p.x,nt.p.y,J-O*12,nt.y,ot.p.x,ot.p.y,J-O*12,ot.y)&&(K[Pt]=ot,K[X]=nt,ht=!0)}if(!ht)break;ed(K,Q,it)}}};for(let O of[1,-1])m[O].sort((K,J)=>K.p.y-J.p.y);L&&(D(1),D(-1));for(let O=0;O<6;O++){let K=null;for(let Q of m[1])for(let it of m[-1])!K&&id(Q.p.x,Q.p.y,I[1]-12,Q.y,it.p.x,it.p.y,I[-1]+12,it.y)&&(K=[Q,it]);if(!K)break;let[J,B]=K;m[1][m[1].indexOf(J)]=B,m[-1][m[-1].indexOf(B)]=J,J.st=-1,B.st=1;for(let Q of K)Q.l.stN=Q.st,this.tresc(Q.l,Q.st);for(let Q of[1,-1]){m[Q].sort((dt,Y)=>dt.p.y-Y.p.y);let it=Math.max(...m[Q].map(dt=>dt.l.w));I[Q]=Q>0?Math.min(c-it,I[Q]):Math.max(a+it,I[Q]),D(Q)}}yield;for(let O of[1,-1])for(let K of m[O]){let J=K.l,B=K.p,Q=I[O],it=K.y;y.add(J);let dt=t.G;if(dt.jest&&!e.wRuchu()&&(J.tlo=t.C.szkloPod&&t.mNazwa==="dzien"||[.12,.5,.88].some(Y=>dt.w_(O>0?Q+J.w*Y:Q-J.w*Y,it)<1e8)),(J.st!==O||J.n!==B.n)&&J.a>.05&&!e.bezRuchu){J.cel=0,J.zmien={st:O,nx:Q,ny:it,n:B.n,s:B.s,b:B.b||0};continue}J.a<.05&&(J.ox=Q,J.oy=it,J.s=B.s),J.zmien=null,J.st=O,J.cx=Q,J.cy=it,J.n=B.n,J.sc=B.s,J.b=B.b||0,J.cel=1,this.tresc(J)}for(let O of this.m.values())y.has(O)||(O.cel=0,O.zmien=null);t.A.odk&&t.odkUstaw(y);let W=[...y].map(O=>O.klucz).sort().join();W!==this.zestaw&&(this.zestaw=W,t.zmianaListy())}klatka(t,e){let{S:i,o:s,q:r,c:a,d:o}=this,l=i.K,c=i.A.E,h=i.mot,u=!1;if(this.t+=t,this.t>(e?this.co||130:20)&&(e||this.trzeba)&&(!this.gen||!e)&&(this.t=0,this.trzeba=e,e||this.maska(),this.gen=this.kroki(),this.cz=0),this.gen){let d=performance.now(),y;do y=this.gen.next();while(!y.done&&(!e||performance.now()-d<2.5));this.cz+=performance.now()-d,y.done?(this.gen=null,this.co=Wi(14*this.cz,130,480)):u=!0}a.setTransform(o,0,0,o,0,0),this.pusto||a.clearRect(0,0,this.W,this.H),this.pusto=!0;let p=l.bezRuchu?1:1-Math.exp(-t/85),g=l.bezRuchu?1:1-Math.exp(-t/80);this.lista.length=0,a.lineCap="round";for(let d of this.m.values()){let y=d.cel-d.a;if(Math.abs(y)>.01?(d.a+=y*g,u=!0):d.a=d.cel,d.a<.012&&!d.cel)if(d.a=0,d.zmien){let w=d.zmien;d.zmien=null,Object.assign(d,{st:w.st,ox:w.nx,oy:w.ny,cx:w.nx,cy:w.ny,n:w.n,s:w.s,sc:w.s,b:w.b,cel:1}),this.tresc(d),d.w||this.mierz([d]),u=!0}else{d.wid_&&(d.e.classList.remove("w"),d.e.style.opacity=0,d.wid_=!1);continue}if(d.n==null)continue;let f=c[d.n];d.sc!=null&&Math.abs(d.sc-d.s)>.05&&(d.s+=(d.sc-d.s)*p,u=!0),Math.abs(d.cx-d.ox)+Math.abs(d.cy-d.oy)>.3?(d.ox+=(d.cx-d.ox)*p,d.oy+=(d.cy-d.oy)*p,u=!0):(d.ox=d.cx,d.oy=d.cy),Pe(f,d.s,r),l.rzut(r[0],r[1],r[2],s),d.b&&this.bok(f,d.s,d.b,r,s);let m=d.st>0?d.ox:d.ox-d.w,_=d.oy-d.h/2;!e&&!u&&(m=Math.round(m),_=Math.round(_)),d.wid_||(d.e.classList.add("w"),d.wid_=!0),d.e.style.opacity=d.a.toFixed(3),d.e.style.transform=`translate3d(${m.toFixed(1)}px,${_.toFixed(1)}px,0)`;let z=d.st>0?m+(d.akt||d.tlo?0:3):m+d.w-(d.akt||d.tlo?0:3),S=_+d.h/2,v=z-d.st*Math.min(14,Math.abs(z-s[0])*.3);this.pusto=!1,a.globalAlpha=d.a,a.beginPath(),a.moveTo(s[0],s[1]),a.lineTo(v,S),a.lineTo(z,S),a.strokeStyle=h.wlosT,a.lineWidth=3,a.stroke(),a.strokeStyle=d.akt?h.zloto:h.wlos,a.lineWidth=d.akt?1.5:1,a.stroke(),a.beginPath(),a.arc(s[0],s[1],d.akt?3.4:2.3,0,7),a.fillStyle=d.akt?h.zloto:h.kropka,a.strokeStyle=h.wlosT,a.lineWidth=1.5,a.stroke(),a.fill(),d.cel&&this.lista.push({id:d.id,str:d.str,x:Math.round(s[0]),y:Math.round(s[1]),nr:this.tryb==="numerki"?i.numer(d.id,d.str):void 0})}return a.globalAlpha=1,u||this.trzeba}zwolnij(){this.el.remove(),this.pl.remove()}},td=n=>n.replace(/ (pr|rodz|tlo)(?= |$)/g,"");function ed(n,t,e){let i=n.length,s=[0],r=5;for(let h=1;h<i;h++)s[h]=s[h-1]+(n[h-1].l.h+n[h].l.h)/2+r;let a=[];for(let h=0;h<i;h++){let u={s:n[h].p.y-s[h],n:1};for(;a.length&&a[a.length-1].s/a[a.length-1].n>u.s/u.n;){let p=a.pop();u={s:p.s+u.s,n:p.n+u.n}}a.push(u)}let o=t+n[0].l.h/2,l=e-n[i-1].l.h/2-s[i-1],c=0;for(let h of a)for(let u=0;u<h.n;u++,c++)n[c].y=Wi(h.s/h.n,o,Math.max(o,l))+s[c]}var yc=n=>String(n).replace(/(^|\s)(tt?|żż?|gg?|mm?|nn?|r|a|aa|rr|vv?)\. /g,"$1$2.\xA0");function id(n,t,e,i,s,r,a,o){let l=(c,h,u,p,g,d)=>(u-c)*(d-h)-(p-h)*(g-c);return l(n,t,e,i,s,r)*l(n,t,e,i,a,o)<0&&l(s,r,a,o,n,t)*l(s,r,a,o,e,i)<0}function xc(n,t,e,i,s){let r=i.str==="P"&&(n.poId.get(i.id)||[]).map(y=>n.E[y]).find(y=>y.str==="L"&&y.widok),a=i.widok;if(r&&(!a||a[0]===r.widok[0]&&a[1]===r.widok[1]))return[-r.widok[0],r.widok[1]];if(a)return[a[0],a[1]];let o=e.length,l=[0,0,0];for(let y of e)for(let f=0;f<3;f++)l[f]+=y[f]/o;let c=null,h=l[2]>1400,u=h?-80:l[2]<800?-55:-90,p=l[0],g=l[1]-u,d=Math.hypot(p,g)||1;for(let y=-180;y<180;y+=15)for(let f of[0,12,-10,28]){let m=y*Math.PI/180,_=f*Math.PI/180,z=[Math.sin(m)*Math.cos(_),-Math.cos(m)*Math.cos(_),Math.sin(_)],S=[Math.cos(m),Math.sin(m),0],v=[-Math.sin(m)*Math.sin(_),Math.cos(m)*Math.sin(_),Math.cos(_)],w=0,x=0,b=0;for(let R of e){let U=R[0]-l[0],G=R[1]-l[1],H=R[2]-l[2];w+=(U*S[0]+G*S[1])**2,x+=(U*v[0]+G*v[1]+H*v[2])**2,b+=(U*z[0]+G*z[1]+H*z[2])**2}let k=Math.sqrt((w+x)/Math.max(1e-6,w+x+b)),M=(z[0]*p+z[1]*g)/d*Math.min(1,d/(h?45:55)),E=y;for(;E-s>180;)E-=360;for(;E-s<-180;)E+=360;let C=k*1.5+M*.85+Math.cos(m)*.42-Math.abs(f)*.006+(y%90===0?.05:0)-Math.abs(E-s)*6e-4;(!c||C>c[0])&&(c=[C,y,f])}return[c[1],c[2]]}var Ai=(n,t,e)=>Math.min(e,Math.max(t,n)),nd=(n,t,e)=>(e=Ai((e-n)/(t-n),0,1),e*e*(3-2*e)),Un=16,yx=1250,ar=class{constructor(t,e,i){this.S=t,this.opc=i||{},this.t=0,this.cel=1,this.wyb=e,this.naj=-1;let s=t.A.E,r=this.X=s[e.gl],a=t.K;this.uklad(r,s,a);let o=this.czesci,l=o.map(M=>Ai(Math.ceil((M.b-M.a)/3),14,90)),c=0,h=0;l.forEach(M=>{c+=(Un+1)*M,h+=6*Un*(M-1)});let u=M=>new Float32Array(M*c),p={aS:u(3),aS2:u(3),aR:u(4),aR2:u(3),aK:u(3),aK2:u(3),aT:u(3),aT2:u(3),aO1:u(3),aO2:u(3)},g=new Uint32Array(h),d=0,y=0,f=[0,0,0,0],{R:m,U:_,F:z}=a,S=(M,E,C)=>[M*m[0]+E*m[1]+C*m[2],M*_[0]+E*_[1]+C*_[2],M*z[0]+E*z[1]+C*z[2]];o.forEach((M,E)=>{let C=l[E],R=s[M.n],U=new Float32Array(3*C),G=new Float32Array(3*C),H=d,I=sd(M.K,C);for(let it=0;it<C;it++)Pe(R,M.a+(M.b-M.a)*it/(C-1),f),U.set([f[0],f[1],f[2]],3*it),G.set([I[it][0],I[it][1],M.z||0],3*it);let L=go(U,C),D=go(G,C),W=M.b-M.a,O=0,K=0;for(let it=0;it<C;it++){let dt=3*it,Y=S(L.Nn[dt],L.Nn[dt+1],L.Nn[dt+2]);for(let ht=0;ht<3;ht++)O+=Y[ht]*D.Nn[dt+ht],K-=Y[ht]*D.Bn[dt+ht]}let J=Math.atan2(K,O),B=Math.cos(J),Q=Math.sin(J);for(let it=0;it<C;it++){let dt=3*it,Y=it/(C-1);Pe(R,M.a+W*Y,f);let ht=M.r*(1-(1-M.kon)*Y)*(1+(M.lej||0)*Math.exp(-Math.max(0,Y*M.dlPx-(M.rod||0))/(M.r*1.1+1)));for(let Pt=0;Pt<=Un;Pt++){let X=Pt/Un*2*Math.PI,nt=Math.cos(X),ot=Math.sin(X),xt=3*d,yt=4*d;for(let _t=0;_t<3;_t++){let Ht=D.Nn[dt+_t],Ot=-D.Bn[dt+_t],te=Ht*B+Ot*Q,ie=Ot*B-Ht*Q;p.aS[xt+_t]=U[dt+_t],p.aS2[xt+_t]=G[dt+_t],p.aK[xt+_t]=nt*L.Nn[dt+_t]+ot*L.Bn[dt+_t],p.aK2[xt+_t]=nt*te+ot*ie,p.aT[xt+_t]=L.Tn[dt+_t],p.aT2[xt+_t]=D.Tn[dt+_t],p.aO1[xt+_t]=U[_t],p.aO2[xt+_t]=G[_t]}p.aR[yt]=f[3],p.aR[yt+1]=Y*M.dlPx,p.aR[yt+2]=M.dlPx,p.aR[yt+3]=E,p.aR2[xt]=ht,p.aR2[xt+1]=M.zw,p.aR2[xt+2]=M.kap||0,d++}}for(let it=0;it<C-1;it++)for(let dt=0;dt<Un;dt++){let Y=H+it*(Un+1)+dt,ht=Y+Un+1;g[y++]=Y,g[y++]=Y+1,g[y++]=ht,g[y++]=Y+1,g[y++]=ht+1,g[y++]=ht}});let v=this.geo=new ge;for(let M in p)v.setAttribute(M,new le(p[M],M==="aR"?4:3));v.setIndex(new le(g,1));let w=1024;this.st=new Float32Array(2*w*4),this.tex=new ni(this.st,2,w,Re,je),this.tex.magFilter=this.tex.minFilter=oe,o.forEach((M,E)=>{this.st[8*E]=1,this.st[8*E+1]=M.tlo?.75:0,this.st[8*E+2]=M.pien?.5:0,this.st[8*E+4]=M.imp0,this.st[8*E+5]=M.tlo?-1:M.dlPx,this.st[8*E+6]=s[M.n].kol+(s[M.n].wst?4:0)}),this.tex.needsUpdate=!0,this.u={uMorf:{value:0},uMr:{value:new j},uMu:{value:new j},uMf:{value:new j},uMc:{value:new j},uMs:{value:1},uDpr:{value:1},uStan:{value:this.tex},uImp:{value:0},uImpM:{value:0}},this.mat=t.rury.material("rury",{MORF:1},this.u);let x=new pe(v,this.mat);x.frustumCulled=!1,x.matrixAutoUpdate=!1,this.sc=new Se,this.sc.matrixWorldAutoUpdate=!1,this.sc.add(x);let b=new ge;b.setAttribute("position",new le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.uZ={uC:{value:new j},uA:{value:0},uS:{value:new de}},this.mz=new we({glslVersion:ze,uniforms:this.uZ,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;in vec2 v;out vec4 w;uniform vec3 uC;uniform float uA;uniform vec4 uS;void main(){vec2 d=(v-uS.xy)*uS.zw;w=vec4(uC,uA*(.80+.17*exp(-dot(d,d)*2.2)));}"});let k=new pe(b,this.mz);k.frustumCulled=!1,k.matrixAutoUpdate=!1,this.sz=new Se,this.sz.matrixWorldAutoUpdate=!1,this.sz.add(k),this.g3=b,this.el=document.createElement("div"),this.el.className="a3d-nap a3d-roz",t.el.append(this.el),this.podpisz()}uklad(t,e,i){let s=this.S,[r,a]=i.wolne(),o=r<620,l=[0,0,0],c=[0,0,0,0],h=(X,nt)=>(Pe(X,nt,c),i.rzut(c[0],c[1],c[2],l),[l[0],-l[1]]),u=h(t,0),p=h(t,t.dl),g=this.opc.strony||{},d=this.kier=this.opc.kier?-Math.sign(this.opc.kier):p[1]>u[1]+Math.abs(p[0]-u[0])*.2?1:-1,y=s.wyb.gal.map(X=>e[X]).filter(X=>X.rod===t.nr||s.wyb.nry.includes(X.rod)).sort((X,nt)=>X.ul-nt.ul),f=X=>X.ul>.955||s.A.D[X.id]&&s.A.D[X.id].u==="dalej"&&X.ul>.8,m=y.filter(f),_=y.filter(X=>!f(X)),z=new Set,S=o?32:40,v=0,w=X=>{if(g[X.id])return g[X.id];let nt=e[X.rod],ot=h(nt,Math.max(0,X.ul-.06)*nt.dl),xt=h(nt,Math.min(1,X.ul+.06)*nt.dl),yt=h(X,0),_t=h(X,Math.min(X.dl,Math.max(12,X.dl*.35))),Ht=xt[0]-ot[0],Ot=xt[1]-ot[1],te=(_t[0]-yt[0])*Ot-(_t[1]-yt[1])*Ht,ie=Math.hypot(Ht,Ot)*Math.hypot(_t[0]-yt[0],_t[1]-yt[1])||1;return te/ie*d},x=0,b=_.map(X=>{let nt=w(X),ot=!z.has(X.id+X.str);z.add(X.id+X.str);let xt=Math.abs(nt)<.16?x>0?-1:1:Math.sign(nt);return x+=xt,ot&&v++,{e:X,s:xt,pod:ot}}),k=Ai(210+S*Math.max(3,v)*.9,280,a*(m.length?.68:.78)),M=b.map(X=>X.e.ul*k),E=(X,nt)=>X.s===nt.s?nt.pod&&X.pod?S:nt.pod?S*.72:13:9;if((()=>{for(let X=0;X<b.length;X++)for(let nt=0;nt<X;nt++)M[X]=Math.max(M[X],M[nt]+E(b[nt],b[X])*(X-nt===1||b[nt].s===b[X].s?1:0))})(),b.length&&M[b.length-1]>k*.95){let X=M[b.length-1];if(X<=a*.7)k=X/.93;else{k=Math.max(k,a*.7),M[b.length-1]=k*.95;for(let ot=b.length-2;ot>=0;ot--){let xt=M[ot];for(let yt=ot+1;yt<b.length;yt++)(b[yt].s===b[ot].s||yt===ot+1)&&(xt=Math.min(xt,M[yt]-E(b[ot],b[yt])));M[ot]=xt}let nt=Math.min(...M);if(nt<14)for(let ot=0;ot<M.length;ot++)M[ot]=14+(M[ot]-nt)*(k*.95-14)/Math.max(1,k*.95-nt)}}let R=Ai(5.5+t.r[0]*1.6,7.5,o?12:16),U=R/Math.max(.4,t.r[0]),G=-d*k/2-d*(m.length?22:0),H=X=>Ai(X.r[0]*U,2.1,R*.86),I=Math.max(1,...b.map(X=>X.e.dl)),L=Math.min(o?74:230,r*.19),D=o?34:78,W=this.czesci=[],O=this.nap=[],K=0,J=b.length+m.length+1;W.push({n:t.nr,a:0,b:t.dl,K:[[0,G],[0,G+d*k*.33],[0,G+d*k*.66],[0,G+d*k]],r:R,kon:Ai(t.r[t.n-1]/t.r[0],.55,1),zw:0,pien:!0,kap:m.length?1:0,imp0:0,dlPx:k,z:0}),b.forEach((X,nt)=>{let ot=X.e,xt=H(ot),yt=D+(L-D)*Math.sqrt(ot.dl/I),_t=G+d*M[nt],Ht=d*(o?11:20),Ot=X.s,te=[[0,_t-Ht*.4],[Ot*yt*.34,_t-Ht*.1],[Ot*yt*.55,_t+Ht],[Ot*yt,_t+Ht]];W.push({n:ot.nr,a:0,b:ot.dl,K:te,r:xt,kon:.5,zw:++K/J,imp0:M[nt],dlPx:yt*1.12,z:0,lej:.5,rod:R}),X.pod&&O.push({id:ot.id,str:ot.str,x:Ot*(yt+7),y:_t+Ht,s:Ot,zw:K/J})});let B=m.length===1?m[0]:m.length===2&&!m.some(X=>(s.A.D[X.id]||{}).u==="dalej")?null:m.slice().sort((X,nt)=>((s.A.D[nt.id]||{}).u==="dalej")-((s.A.D[X.id]||{}).u==="dalej")||nt.r[0]-X.r[0])[0],Q={},it=[1,-1].map(X=>B?m.filter(nt=>nt!==B&&(Math.sign(w(nt))||1)===X).length:0),dt=it[0]>it[1]?-1:1,Y=Math.min(...it),ht=0;if(m.forEach(X=>{let nt=Math.min(R,H(X)),ot=G+d*k,xt=X===B,yt=xt?0:Math.sign(w(X))||1;B||(yt=ht&&!(g[X.id]&&m.length===2&&g[m[0].id]!==g[m[1].id])?-ht:yt,ht=yt);let _t=xt?0:Q[yt]=(Q[yt]||0)+1,Ht=xt?Math.max(o?54:84,Y>1?(o?20:26)+Y*S:0):o?50:92,Ot=yt*Ht,te=d*(xt?Ht:B?(o?14:20)+(_t-1)*S:Ht*.74),ie=xt?[[0,ot],[0,ot+te*.33],[0,ot+te*.66],[0,ot+te]]:[[0,ot-d*(B?8:2)],[Ot*.1,ot+te*.42],[Ot*.66,ot+te*(B?1:.6)],[Ot,ot+te]],Ae=!z.has(X.id+X.str);z.add(X.id+X.str),W.push({n:X.nr,a:0,b:Math.min(X.dl,Math.max(20,t.dl*.5)),K:ie,r:nt,kon:.82,zw:++K/J,imp0:k,dlPx:Ht*1.15,z:0}),Ae&&O.push({id:X.id,str:X.str,x:xt?dt*(14+nt):Ot+yt*9,y:ot+te*(xt?Y?1:.62:1),s:xt?dt:yt,zw:K/J})}),t.rod>=0){let X=e[t.rod],nt=Math.min(X.dl*.5,26+t.dl*.1),ot=Ai(t.ul*X.dl-nt,0,X.dl),xt=Ai(t.ul*X.dl+nt,0,X.dl),yt=Ai(X.r[0]*U,R*1.08,R*1.7),_t=o?62:92;if(xt-ot>2&&!(t.ul>.95&&!s.A.E[t.rod].dz.some(Ot=>Ot!==t.nr&&e[Ot].ul>.95))){let Ot=h(X,xt)[0]-h(X,ot)[0]>=0?1:-1;W.push({n:t.rod,a:ot,b:xt,K:[[-Ot*_t,G-d*3],[-Ot*_t*.33,G],[Ot*_t*.33,G],[Ot*_t,G-d*3]],r:yt,kon:.96,zw:0,tlo:!0,kap:2,imp0:0,dlPx:2*_t,z:6}),O.push({id:X.id,str:X.str,x:(v&&b[0].s>0?-1:1)*(_t+8),y:G-d*3,s:v&&b[0].s>0?-1:1,zw:0,rodz:!0})}}O.unshift({id:t.id,str:t.str,x:R+12,y:0,s:1,zw:0,akt:!0,wolne:!0}),this.h=k,this.rX=R,this.zbior=new Set(W.filter(X=>!X.tlo).map(X=>X.n)),this.dalej=Math.max(1,...W.map(X=>X.imp0+X.dlPx));let Pt=[];for(let X of[1,-1]){let nt=[0,...b.map((ot,xt)=>ot.s===X?M[xt]:null).filter(ot=>ot!=null),k];for(let ot=1;ot<nt.length;ot++)Pt.push({s:X,d:nt[ot]-nt[ot-1]+(X>0?3:0),y:(nt[ot]+nt[ot-1])/2})}Pt.sort((X,nt)=>nt.d-X.d),Pt[0]&&(O[0].s=Pt[0].s,O[0].x=Pt[0].s*(R+12),O[0].y=G+d*Pt[0].y,O[0].ciasno=Pt[0].d<30)}podpisz(){let t=this.S;this.el.textContent="";for(let e of this.nap){let i=document.createElement("div"),s=t.napisy.zak&&t.napisy.zak(e.id,e.str),r=t.napisy.tryb==="numerki";i.className="a3d-n w"+(e.akt?" akt":"")+(e.rodz?" rodz":"")+(e.s<0?" pr":"")+(s?" zak":r?" num":""),i.dataset.id=e.id,i.dataset.str=e.str,i.textContent=s?"?":r?t.numer(e.id,e.str):yc(t.nazwa(e.id,e.str)),i.style.opacity=0,this.el.append(i),e.e=i,e.w=0}t.napisy.mierz(this.nap)}ukryte(t){return this.zbior.has(t)}srodek(){let t=this.S.K;return[t.cx,t.cy]}traf(t,e,i){if(this.t<.9)return null;let[s,r]=this.srodek(),a=null;return this.czesci.forEach((o,l)=>{let c=o.L||(o.L=sd(o.K,24));for(let h of c){let u=Math.hypot(s+h[0]-t,r-h[1]-e)-o.r;u<i&&(!a||u<a.d)&&(a={d:u,k:l,n:o.n})}}),a}najedz(t){t!==this.naj&&(this.naj>=0&&(this.st[8*this.naj+3]=0),this.naj=t,t>=0&&(this.st[8*t+3]=1),this.tex.needsUpdate=!0,this.S.brud=!0,this.S.zadanie())}krok(t){let e=this.S,i=e.bez,s=!1,r=this.cel;if(this.t!==r&&(this.t=i?r:Ai(this.t+(r?1:-1)*t/yx,0,1),s=!0,this.t===1&&(this.ti=0)),this.ti!=null&&this.t===1&&!i){this.ti+=t;let a=this.ti/1500,o=Math.floor(a);o<2?(this.u.uImp.value=e.ukl==="z"?this.dalej+30-(a-o)*(this.dalej+400):-30+(a-o)*(this.dalej+260),this.u.uImpM.value=nd(0,.05,a-o),s=!0):(this.ti=null,this.u.uImpM.value=0,s=!0)}return r===0&&(this.u.uImpM.value=0),this.t===0&&r===0?(e.rozkladKoniec(),!0):s}rysuj(t){let{S:e,u:i}=this,s=e.K,[r,a]=this.srodek(),o=s.skala,l=e.mot,c=this.t,h=c*c*(3-2*c);i.uMorf.value=h,i.uMr.value.set(...s.R),i.uMu.value.set(...s.U),i.uMf.value.set(...s.F),i.uMc.value.set(...s.zEkranu(r,a,s.D)),i.uMs.value=1/o,i.uDpr.value=e.dpr;let u=e.mNazwa==="noc"?l.tloB:l.tloA,p=[1,3,5].map(g=>parseInt(u.slice(g,g+2),16)/255);this.uZ.uC.value.set(...p),this.uZ.uA.value=h,this.uZ.uS.value.set(r/s.W,1-a/s.H,1.6*s.W/Math.max(s.W,s.H),1.6*s.H/Math.max(s.W,s.H)),t.render(this.sz,s.kam),t.clearDepth(),t.render(this.sc,s.kam);for(let g of this.nap){let d=nd(.8,1,Ai(c*1.35-g.zw*.35,0,1)),y=r+g.x-(g.s<0?g.w:0),f=a-g.y-g.h/2;g.e.style.opacity=d.toFixed(3),g.e.style.pointerEvents=d>.5?"auto":"none",g.e.style.transform=`translate3d(${Math.round(y)}px,${Math.round(f+(1-d)*8)}px,0)`}}zwolnij(){this.geo.dispose(),this.g3.dispose(),this.mat.dispose(),this.mz.dispose(),this.tex.dispose(),this.el.remove()}};function sd([n,t,e,i],s){let a=[],o=[0];for(let h=0;h<=60;h++){let u=h/60,p=1-u,g=[p*p*p,3*p*p*u,3*p*u*u,u*u*u];a.push([0,1].map(d=>n[d]*g[0]+t[d]*g[1]+e[d]*g[2]+i[d]*g[3])),h&&o.push(o[h-1]+Math.hypot(a[h][0]-a[h-1][0],a[h][1]-a[h-1][1]))}let l=[],c=1;for(let h=0;h<s;h++){let u=o[60]*h/(s-1);for(;c<60&&o[c]<u;)c++;let p=(u-o[c-1])/Math.max(1e-6,o[c]-o[c-1]);l.push([a[c-1][0]+(a[c][0]-a[c-1][0])*p,a[c-1][1]+(a[c][1]-a[c-1][1])*p])}return l}var sn=(n,t,e)=>Math.min(e,Math.max(t,n)),rd=(n,t,e)=>(e=sn((e-n)/(t-n),0,1),e*e*(3-2*e)),od={"o-plat-gorny-p":"o-op-gorne-prawe","o-plat-srodkowy":"o-op-srodkowe","o-plat-dolny-p":"o-op-dolne-prawe","o-plat-gorny-l":"o-op-gorne-lewe","o-plat-dolny-l":"o-op-dolne-lewe","o-pluco-prawe":"o-oskrzele-glowne-prawe","o-pluco-lewe":"o-oskrzele-glowne-lewe"},xx=Object.fromEntries(Object.entries(od).map(([n,t])=>[t,n])),_x=n=>{let t=/^o-s(\d+)-([pl])$/.exec(n);if(t)return"o-os"+t[1]+"-"+t[2];let e=/^o-os(\d+)-([pl])$/.exec(n);return e?"o-s"+e[1]+"-"+e[2]:od[n]||xx[n]||null},vx={nos:"o-jama-nosowa",usta:"p-jama-ustna",gardlo:"p-gardlo"},_c=n=>new RegExp("^("+n.map(t=>String(t).replace(/[^\w-]/g,"")).join("|")+")$"),ad=/^(jama|przewod|zatoka)$/,wx=/^o-chrzastka-(tarczowata|naglosniowa)$/,Co=n=>/^(plat|segment)/.test(n),ld={async wczytajOdd(){if(!this.A.odd||!this.adresC)return;let n=this.A;if(n.k==="p")return this.wczytajPok();if(n.wczytane){this.dubO();return}n.wczytane=!0,this.dubO();let t=new Map;for(let s of n.E)s.br&&t.set(s.br.ob+"|"+s.str,s.br.bar);let e=n.paczki.slice(),i=()=>{let s=this.czekaO,r=null;if(s){let a=ti(n,s[0],(s[1]||{}).str,this.pl).nry.find(o=>n.E[o].br&&n.E[o].pusta);a!=null&&(r=n.E[a].br.pak)}return r||(r={nos:"odd-glowa",krtan:"odd-krtan"}[this.okolicaO()]||"odd-klatka"),e.splice(Math.max(0,e.indexOf(r)),1)[0]};for(;e.length;){let s=i();if(this.koniec)return;await this.paczkaB(n,s,t)}},async paczkaB(n,t,e){try{let i=await this.plik(n.k==="p"&&this.o.cialoB||this.adresC,t+".json");if(this.koniec)return;let s=await cd(i);if(this.koniec)return;let r=s.poz,a=s.nor,o=new Set(n.E.filter(h=>h.br&&h.lt).map(h=>h.br.ob+"|"+h.str));for(let h of s.obiekty)h.lt=o.has(h.id+"|"+h.str);let l=this.C.dodajOdd(s,t,e,n.k),c=new Map;s.obiekty.forEach((h,u)=>c.set(h.id+"|"+h.str,u));for(let h of n.E)if(h.br&&h.br.pak===t){let u=c.get(h.br.ob+"|"+h.str);if(u==null)continue;_u(h,s.obiekty[u],r,a),h.pk=l,h.ob=u}if(await this.skompiluj(l),n.k==="p"&&this.A===n&&this.dubO(),this.A===n){if(this.rosnie=!0,this.gotGl=!1,this.napisy.trzeba=!0,this.brud=!0,this.mOst=null,this.zadanie(),this.czekaO){let[h,u]=this.czekaO;ti(n,h,u.str,this.pl).nry.every(p=>!n.E[p].pusta)&&(this.czekaO=null,this.wyb=null,this.wybierz(h,u))}this.na.gotowe&&this.na.gotowe(t)}else this.org&&this.org.A===n&&(this.dubP(n),this.kryciaOrg(),this.zadanie())}catch(i){this.blad(Object.assign(i,{kod:i.kod||"dane"}))}},dubO(){if(this.A.k==="p")return this.dubP();let n=e=>this.A.poId.has(e),t=[];this.A.odd&&(n("o-plat-gorny-p")&&t.push("pluc"),n("o-tchawica")&&t.push("tchawica"),n("o-chrzastka-tarczowata")&&t.push("chrzastka-tarcz","chrzastka-piers","chrzastki-nalew","naglosnia","blona-tarcz","pierscienno-tarcz"),n("o-chrzastka-przegrody-nosa")&&t.push("chrzastki-nosa"),n("o-malzowina-dolna")&&t.push("malzowina-dolna"),n("o-lemiesz")&&t.push("lemiesz"),this.C.dubO=t.length?new RegExp("^("+t.join("|")+")"):null,this.C.przelicz())},okolicaO(){if(this.A.k==="p")return this.okolicaP();let n=this.okol;if(n&&n!=="calosc")return n;if(this.K.m<1.7)return"calosc";let t=this.K.cel[2];return t>1445?"nos":t>1378?"krtan":"pluca"},widacO(n){if(this.A.k==="p")return this.widacP(n);if(this.rozw&&!this.wyb)return!n.lt;if(n.lt||n.pier||n.kol>7&&n.kol<12)return!1;let t=this.A.D[n.id]||{},e=this.okO,i=t.r===e;if(n.lin)return!this.wyb&&e==="oplucna"&&i&&t.typ!=="linia-or";if(!n.br)return this.wyb||!this.okol||!/^(oplucna|srodpiersie)$/.test(e)||!/^o-(os\d|op-|oskrzel(iki|a-seg))/.test(n.id);let s=n.br.bar;return this.wyb?s!=="jama"&&s!=="przewod"&&s!=="oplucna"&&s!=="wezel":s==="oplucna"?e==="oplucna":(s==="blona"||s==="wiezadlo")&&!/^(nos|krtan)$/.test(t.r)?e==="tchawica"&&/obraczkowe/.test(n.id):s==="jama"||s==="przewod"?/gardla$/.test(n.id)||this.scOk&&t.r==="nos"&&n.p<3||i&&e==="srodpiersie":s==="wezel"?i&&e==="srodpiersie":!0},kryciaO(){if(this.A.k==="p")return this.kryciaP();let{A:n,K:t,rola:e}=this,i=t.m,s=!!this.wyb,r=n.segm??(n.segm=n.E.some(y=>y.br&&/^segment/.test(y.br.bar))),a=Math.min(...t.wolne())/t.skala,o=!s&&this.okol&&/^(oplucna|srodpiersie)$/.test(this.okO)?1:0,l=(1-rd(205,275,a))*(1-o),c=1-rd(85,165,a),h=s&&(n.D[this.wyb.id]||{}).r,u=s&&this.wyb.str,p=s&&this.wyb.grupa&&this.wyb.nry.some(y=>n.E[y].br&&!n.E[y].lt),g=s&&h==="pluca"&&!this.wyb.nry.some(y=>n.E[y].br&&Co(n.E[y].br.bar))&&!this.wyb.nry.some(y=>!n.E[y].br&&!n.E[y].lin&&n.E[y].kol<8),d=s&&this.wyb.nry.some(y=>{let f=n.E[y];return!f.br||!/^(chrzastka|plat|segment|oplucna)/.test(f.br.bar)});for(let y of n.E){if(!y.br||y.pusta)continue;let f=y.nr,m=e[f],_=y.br.bar,z=this.najN===f||this.najZ&&this.najZ.has(f),S=this.zlC[f],v=xn[_]||[1,1],w=v[0],x=0;if(Co(_)){let k=_[0]==="p";w=k?r?.52*(1-l):.52*(1-.6*l):.3*l*(1-.55*c),o&&(w=k?this.okO==="oplucna"?.34:.16:0),s&&(w=m===5?k?.46:.52:m===4?.32:m===8?.3:m===3||m===9?.13:k&&g&&(u==="S"||y.str===u)?.24:.045)}else s&&(w=m===5?v[1]:m===4||m===3?y.lt?0:v[0]:m===9?y.lt?0:Math.min(v[0],this.scT?1:.55):m===8?v[0]*.5:this.scT&&!y.lt?v[0]>=1?1:v[0]*.3:v[0]>=1?.1:.03);s&&!m&&_==="chrzastka"&&d&&h==="krtan"&&(n.D[y.id]||{}).r===h&&(w=this.scT?1:wx.test(y.id)?.26:1),y.lt&&!(m===5&&!p||z||S)&&(w=0),this.scT&&m!==5&&ad.test(_)&&(w=0),this.scU&&this.scU.test(y.id)&&(m!==5||this.scWl)&&(w=0),this.scP&&this.scP.has(y.br.ob)&&(w=Math.max(w,v[0])),(z||S)&&(w=Math.max(w,Co(_)?.5:y.lt?.9:Math.min(1,v[1])),x=.34),m===5&&(x=Co(_)?.1:.2),this.wzC[f]<.5&&!z&&!S&&(w=0),this.C.celO(y.pk,y.ob,+w.toFixed(3),x)}for(let y of this.C.paczki)y.odd==="o"&&y.d.obiekty.forEach((f,m)=>{f.wpis||this.C.celO(y,m,this.scP&&this.scP.has(f.id)?1:0)})},promien(n,t,e,i){let s=n.pk,r=s.d.obiekty[n.ob],a=r.b,o=a[0]-t[0],l=a[1]-t[1],c=a[2]-t[2],h=o*e[0]+l*e[1]+c*e[2];if(o*o+l*l+c*c-h*h>a[3]*a[3]*1.02)return null;let u=s.poz,p=s.idx,g=t[0],d=t[1],y=t[2],f=e[0],m=e[1],_=e[2],z=1e9,S=!1;for(let v=r.t[0],w=r.t[0]+r.t[1];v<w;v+=3){let x=3*p[v],b=3*p[v+1],k=3*p[v+2],M=u[b]-u[x],E=u[b+1]-u[x+1],C=u[b+2]-u[x+2],R=u[k]-u[x],U=u[k+1]-u[x+1],G=u[k+2]-u[x+2],H=m*G-_*U,I=_*R-f*G,L=f*U-m*R,D=M*H+E*I+C*L;if(D<1e-9&&D>-1e-9)continue;let W=1/D,O=g-u[x],K=d-u[x+1],J=y-u[x+2],B=W*(O*H+K*I+J*L);if(B<0||B>1)continue;let Q=K*C-J*E,it=J*M-O*C,dt=O*E-K*M,Y=W*(f*Q+m*it+_*dt);if(Y<0||B+Y>1)continue;let ht=W*(R*Q+U*it+G*dt);ht<1||ht>=z||i&&(g+f*ht)*i[0]+(d+m*ht)*i[1]+(y+_*ht)*i[2]+i[3]<0||(z=ht,S=D<0)}return z<1e8?{t:z,wy:S}:null},odkryty(n,t,e){let i=this.A.k==="p"&&!e,s=i?this.wlasneO(n):null;if(i&&!this.nosnyO(n))return 0;let r=this.K.P,a=Pe(n,t,[0,0,0,0]),o=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],l=Math.hypot(...o);for(let f=0;f<3;f++)o[f]/=l;let c=this.tnO&&this.tnO.t>.5?this.tnO.v:null,h=f=>f[0]*c[0]+f[1]*c[1]+f[2]*c[2],u=c?-(h(r)+c[3])/(h(o)||1e-9):0;if(i&&c&&Math.abs(h(o))<.22&&Math.abs(h(a)+c[3])<1.2)return 0;let p=l,g=null;if(i&&n.br&&n.N&&!(n.nPrz&&t>=n.nPrz))if(n.lt){if(!(this.scP&&this.scP.has(n.br.ob))){let f=this.nosne(n).filter(m=>m.pk.d.obiekty[m.ob].krO>=.35);if(f.length){let m=null;for(let _ of f){let z=this.promien(_,r,o,c);z&&(!m||z.t<m.t)&&(m=z)}if(!m)return 0;c&&m.wy||(p=Math.max(l,m.t+.6)),g=f}}}else{let f=3*Math.round(t),m=[0,1,2].map(z=>a[z]-n.N[f+z]*.9-r[z]),_=Math.hypot(...m);if(!this.promien(n,r,m.map(z=>z/_),c))return 0}let d=i&&n.br&&!n.lt&&(xn[n.br.bar]||[1])[0]<.3,y=2;for(let f of this.A.E){if(!f.br||f.pusta||f.lt&&!(this.scP&&this.A.k==="p"&&this.scP.has(f.br.ob)))continue;let m=f.pk.d.obiekty[f.ob].krO;if(m<.15||m<.6&&(f===n||!s&&y<2)||s&&f!==n&&(m<.3||s.has(f.nr)))continue;let _=this.promien(f,r,o,c);if(_&&(c&&_.wy?u:_.t)<(g&&g.includes(f)?l:p)-(f===n?Math.max(1.4,n.b[3]*.06):f.nr===n.rb||g&&g.includes(f)?1.6:f.lt&&(this.A.D[f.id]||{}).od===n.id?3.4:n.br&&!n.lt?.2:1.2)){if(m>=.6||s)return 0;y=1}else if(_&&d&&f!==n)return 0}return y},wlasneO(n){let t=this.A,e=t.wlasne||(t.wlasne=new Map),i=e.get(n.id);if(i)return i;i=new Set;let s=(r,a)=>{for(let o of t.poId.get(r)||[])i.add(o);if(a<12)for(let o of t.dz.get(r)||[])s(o,a+1)};return s(n.id,0),e.set(n.id,i),i},nosnyO(n){if(n.br&&!n.lt)return n.pk.d.obiekty[n.ob].krO>=Math.min(.35,(xn[n.br.bar]||[1])[0]*.8);if(this.scP&&n.br&&this.scP.has(n.br.ob))return!0;let t=n.rb>=0?this.A.E[n.rb]:null;return!t||!t.br||t.pusta||t.pk.d.obiekty[t.ob].krO>=.35||this.scU&&this.scU.test(t.id)},punktyCiecia(n){let t=n?n.map(l=>l.toFixed(2)).join()+(this.wyb?this.wyb.id+this.wyb.str:this.odkG?"odk"+bx(this.A):""):"";if(t===(this.pcK||""))return;this.pcK=t;let e=this.A.E;for(let l of e)l.baza&&(Object.assign(l,l.baza),l.baza=null);if(!n)return;let i=Math.abs(n[2])<.9?[n[1],-n[0],0]:[0,n[2],-n[1]],s=Math.hypot(...i),r=i.map(l=>l/s),a=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],o=(l,c)=>l[0]*c[0]+l[1]*c[1]+l[2]*c[2];for(let l of e){let c=!!this.odkG&&!!this.scOk&&l.lt&&this.odkMozna(l);if(!l.br||l.pusta||l.lt&&!c&&this.rola[l.nr]!==5&&this.rola[l.nr]!==9)continue;let h=l.pk.d.obiekty[l.ob],u=h.b;if(Math.abs(o(u,n)+n[3])>=u[3]||h.krO<.3&&!c&&!this.rola[l.nr]&&!(this.scOk&&this.widacO(l)))continue;let p=l.pk.poz,g=l.pk.idx,d=[],y=1e9,f=-1e9,m=1e9,_=-1e9;for(let M=h.t[0];M<h.t[0]+h.t[1];M+=3){let E=3*g[M],C=3*g[M+1],R=3*g[M+2],U=[p[E]*n[0]+p[E+1]*n[1]+p[E+2]*n[2]+n[3],p[C]*n[0]+p[C+1]*n[1]+p[C+2]*n[2]+n[3],p[R]*n[0]+p[R+1]*n[1]+p[R+2]*n[2]+n[3]];if(U[0]<0==U[1]<0&&U[1]<0==U[2]<0)continue;let G=[E,C,R].map(I=>[p[I],p[I+1],p[I+2]]),H=[];for(let I=0;I<3;I++){let L=(I+1)%3;if(U[I]<0!=U[L]<0){let D=U[I]/(U[I]-U[L]),W=[0,1,2].map(O=>G[I][O]+(G[L][O]-G[I][O])*D);H.push([o(W,r),o(W,a)])}}if(H.length===2){d.push([...H[0],...H[1]]);for(let[I,L]of H)y=Math.min(y,I),f=Math.max(f,I),m=Math.min(m,L),_=Math.max(_,L)}}if(d.length<4)continue;let z=d.length>160?11:14,S=[];for(let M=1;M<z;M++)for(let E=1;E<z;E++){let C=y+(f-y)*(M+.13)/z,R=m+(_-m)*(E+.17)/z,U=0,G=1e9;for(let[H,I,L,D]of d){I>R!=D>R&&C<(L-H)*(R-I)/(D-I)+H&&(U^=1);let W=L-H,O=D-I,K=W*W+O*O,J=K>1e-9?sn(((C-H)*W+(R-I)*O)/K,0,1):0,B=Math.hypot(H+W*J-C,I+O*J-R);B<G&&(G=B)}U&&S.push([G,C,R])}if(l.lt&&S.length){let M=new Map;for(let[C,R,U,G]of d)for(let[H,I]of[[C,R],[U,G]]){let L=Math.round(H*20)+"|"+Math.round(I*20);M.set(L,(M.get(L)||0)+1)}let E=0;for(let C of M.values())C%2&&E++;if(E){S.length=0;let C=d.slice().sort((R,U)=>_-m>f-y?R[1]-U[1]:R[0]-U[0]);for(let R of[.5,.22,.78]){let U=C[Math.floor(C.length*R)];S.push([1,(U[0]+U[2])/2,(U[1]+U[3])/2])}}}if(!S.length){let M=d[d.length>>1];S.push([0,(M[0]+M[2])/2,(M[1]+M[3])/2])}S.sort((M,E)=>E[0]-M[0]);let v=Math.hypot(f-y,_-m),w=[S[0]];for(let M of S)w.length<3&&M[0]>S[0][0]*.45&&w.every(E=>Math.hypot(E[1]-M[1],E[2]-M[2])>v*.28)&&w.push(M);l.baza={P:l.P,N:l.N,r:l.r,s:l.s,n:l.n,dl:l.dl,kon:l.kon,nPrz:0};let x=l.n+w.length,b=new Float32Array(3*x),k=new Float32Array(3*x);b.set(l.P),k.set(l.N),w.forEach(([,M,E],C)=>{for(let R=0;R<3;R++)b[3*(l.n+C)+R]=r[R]*M+a[R]*E-n[R]*n[3],k[3*(l.n+C)+R]=-n[R]}),l.nPrz=l.n,l.P=b,l.N=k,l.n=x,l.r=new Float32Array(x).fill(.4),l.s=Float32Array.from({length:x},(M,E)=>E),l.dl=l.kon=x-1}},trafBryle(n,t){let{A:e,K:i}=this,s=i.P,r=i.zEkranu(n,t,1e3),a=[r[0]-s[0],r[1]-s[1],r[2]-s[2]],o=Math.hypot(...a);for(let m=0;m<3;m++)a[m]/=o;let l=this.tnO&&this.tnO.t>.5?this.tnO.v:null,c=[];for(let m of e.E){if(!m.br||m.pusta||this.wz[m.nr]<.5)continue;let _=m.pk,z=_.d.obiekty[m.ob],S=z.krO;if(S<.04&&!((m.lt||ad.test(m.br.bar))&&(this.rola[m.nr]||this.scOk)))continue;let v=z.b,w=v[0]-s[0],x=v[1]-s[1],b=v[2]-s[2],k=w*a[0]+x*a[1]+b*a[2];if(w*w+x*x+b*b-k*k>v[3]*v[3]*1.02)continue;let M=_.poz,E=_.idx,C=1e9;for(let R=z.t[0],U=z.t[0]+z.t[1];R<U;R+=3){let G=3*E[R],H=3*E[R+1],I=3*E[R+2],L=M[H]-M[G],D=M[H+1]-M[G+1],W=M[H+2]-M[G+2],O=M[I]-M[G],K=M[I+1]-M[G+1],J=M[I+2]-M[G+2],B=a[1]*J-a[2]*K,Q=a[2]*O-a[0]*J,it=a[0]*K-a[1]*O,dt=L*B+D*Q+W*it;if(dt<1e-9&&dt>-1e-9)continue;let Y=1/dt,ht=s[0]-M[G],Pt=s[1]-M[G+1],X=s[2]-M[G+2],nt=Y*(ht*B+Pt*Q+X*it);if(nt<0||nt>1)continue;let ot=Pt*W-X*D,xt=X*L-ht*W,yt=ht*D-Pt*L,_t=Y*(a[0]*ot+a[1]*xt+a[2]*yt);if(_t<0||nt+_t>1)continue;let Ht=Y*(O*ot+K*xt+J*yt);Ht<1||Ht>=C||l&&(s[0]+a[0]*Ht)*l[0]+(s[1]+a[1]*Ht)*l[1]+(s[2]+a[2]*Ht)*l[2]+l[3]<0||(C=Ht)}C<1e8&&c.push({e:m,t:C,kr:S})}if(!c.length)return null;c.sort((m,_)=>m.t-_.t);let h=c.find(m=>m.kr>=.6&&!m.e.lt),u=h?h.t:1e9,p=c.filter(m=>m.e.lt&&m.t<Math.min(u,c[0].t+60)+1.6).sort((m,_)=>m.e.b[3]-_.e.b[3])[0],g=p||h||c.find(m=>m.kr>=.04)||c[0],d=[s[0]+a[0]*g.t,s[1]+a[1]*g.t,s[2]+a[2]*g.t],y=0,f=1e9;for(let m=0;m<g.e.n;m++){let _=Math.hypot(g.e.P[3*m]-d[0],g.e.P[3*m+1]-d[1],g.e.P[3*m+2]-d[2]);_<f&&(f=_,y=m)}return{n:g.e.nr,s:y,d:0,z:i.glebokosc(d),zasl:!1,pt:d,szklo:g.kr<.6&&!g.e.lt}},wybierzO(n,{str:t,lot:e=!0,miejsce:i}={}){let{A:s}=this,r=s.E,a=ti(s,n,t,this.pl);if(!a.nry.length)return!1;if(this.wyb&&this.wyb.id===n&&this.wyb.str===a.str&&!this.czekaO)return e&&this.lotDoO(this.wyb.nry,this.wyb.gal,void 0,i),this.zadanie(),!0;this.wyb&&this.wyb.id!==n&&!this.wyb.zbior&&(this.wyb=null);let o=a.nry.filter(E=>!r[E].pusta);if(o.length<a.nry.length){if(this.czekaO=[n,{str:t,lot:e,miejsce:i}],s.k==="p"&&this.dociagnij(),!o.length)return!0}else this.czekaO=null;let l=new Set(o),c=E=>a.str==="S"||r[E].str===a.str||r[E].str==="S",h=E=>r[E].kol>7&&r[E].kol<12,u=(a.grupa?[]:(s.dz.get((s.D[n]||{}).od)||[]).flatMap(E=>s.poId.get(E)||[])).filter(E=>!l.has(E)&&c(E)&&(h(o[0]??E)||!h(E))),p=(n==="p-uklad-pokarmowy"?[]:Gi(s,n)).filter(E=>!l.has(E)&&c(E));if(a.grupa&&n!=="p-uklad-pokarmowy")for(let E of o)for(let C of Gi(s,r[E].id))!l.has(C)&&!r[C].lt&&c(C)&&p.push(C);this.rola.fill(0);for(let E of u)this.rola[E]=9;for(let E of p)this.rola[E]=4;for(let E of[...o,...p,...u])for(let C=r[E].rb,R=0;C>=0&&R<6;C=r[C].rb,R++)if((!this.rola[C]||this.rola[C]===9)&&(this.rola[C]=3,s.k==="p"))for(let U of s.poId.get(r[C].id)||[])r[U].br&&!r[U].lt&&c(U)&&!l.has(U)&&(this.rola[U]=3);let g=_x(n),d=g?(s.poId.get(g)||[]).filter(E=>!r[E].pusta):[];for(let E of d)this.rola[E]=r[E].br?8:4;for(let E of o)this.rola[E]=5;let y=E=>!r[E].br&&!r[E].lin&&!r[E].pier&&r[E].kol<8,f=o.filter(y),m=(f.length?f:d.filter(y)).reduce((E,C)=>E<0||r[C].cz<r[E].cz||r[C].cz===r[E].cz&&r[C].gl<r[E].gl?C:E,-1);this.drogaZero();let _=[],z=0,S=new Set;if(m>=0){_=er(s,m);for(let C of _)this.rola[C.nr]||(this.rola[C.nr]=C.nr===r[m].rod?3:2);let E=[...f.length?f:d.filter(y)];for(;E.length;){let C=E.pop();S.has(C)||(S.add(C),this.rola[C]||(this.rola[C]=4),E.push(...r[C].dz))}for(let C of _)this.rury.ust(C.nr,1,0,C.od),this.rury.ust(C.nr,1,1,C.do),z=Math.max(z,C.od+C.do);for(let C of S)_.some(R=>R.nr===C&&C!==m)||(this.rury.ust(C,1,0,r[C].d0),this.rury.ust(C,1,1,r[C].dl),z=Math.max(z,r[C].d0+r[C].dl))}else for(let E of o)if(r[E].rod>=0)for(let C=r[E].rod,R=0;C>=0&&R<40;C=r[C].rod,R++)this.rola[C]||(this.rola[C]=2);this.rury.wyslij();let v=o.reduce((E,C)=>r[C].b[3]>r[E].b[3]?C:E,o[0]),w=[0,1,2].map(E=>o.reduce((C,R)=>C+r[R].b[E],0)/o.length),x=null,b=null;for(let E=n,C=0;E&&C<14;E=(s.D[E]||{}).od,C++)if(s.sceny[E]){x=s.sceny[E],b=E;break}if(!x&&a.grupa){let E=new Map,C=0;for(let U of o)for(let G=r[U].id,H=0;G&&G!==n&&H<14;G=(s.D[G]||{}).od,H++){let I=s.sceny[G]&&s.sceny[G].tnij;if(s.sceny[G]){if(I){let L=I.join();E.set(L,(E.get(L)||0)+1)}break}}for(let U of o)C++;let R=[...E].sort((U,G)=>G[1]-U[1])[0];R&&R[1]>C*.42&&(x={tnij:R[0].split(",").map(Number)})}let k=(s.D[n]||{}).r,M=x;x&&x.tnij&&a.str==="P"&&b&&Math.abs(x.tnij[0])>.5&&!x.obie&&(s.k!=="p"||(s.poId.get(n)||[]).some(E=>r[E].str==="L")||a.grupa)&&(M={...x,tnij:[-x.tnij[0],x.tnij[1],x.tnij[2],x.tnij[3]-(k==="nos"||k==="krtan"||To[k]==="glowa"?1.3*x.tnij[0]:0)],widok:x.widok&&[-x.widok[0],x.widok[1]]}),this.C.scenaO("o:"+k+":"+(b||"")+":"+a.str+(x?"":n),M,a.str,k),this.scOk=null,this.odkS=s.odk?this.modelOtwarty(b):null,this.scU=M&&M.ukryj&&M.ukryj.length?_c(M.ukryj):null,this.scWl=a.grupa&&b===n,this.scWs=b===n,this.scP=M&&M.pokaz?new Set(M.pokaz):null,this.scJ=!!(M&&M.jedna),this.scS=s.k==="p"&&M&&M.szklo&&M.szklo.length?_c(M.szklo):null;{let E=o.filter(R=>r[R].br&&!r[R].pusta&&!(this.scWl&&this.scU&&this.scU.test(r[R].id))).map(R=>({p:r[R].pk,i:r[R].ob})),C=E.length?Vi[E[0].p.d.obiekty[E[0].i].bar]:null;this.C.prz.bezScian=this.scU,this.C.prz.worek=s.k!=="p"&&!!(M&&M.tnij)&&!/^(nos|krtan|tchawica)$/.test(k)&&!(this.scU&&this.scU.test("o-plat-gorny-p")),this.C.prz.wybrane(M&&M.tnij?E:[],C&&(o.some(R=>r[R].br&&r[R].br.sw)?"#f0b05a":C[this.mNazwa==="dzien"?1:0]))}if(this.tnij(M&&M.tnij?M.tnij:null),s.k==="p"&&this.scWs&&M&&M.podpisz)for(let E of M.podpisz)for(let C of s.poId.get(E)||[])r[C].br&&!r[C].pusta&&(!this.rola[C]||this.rola[C]===9)&&(this.rola[C]=4);return this.wyb={id:n,str:a.str,nry:o,gal:p,gl:v,droga:_,srodek:w,zbior:l,grupa:!!a.grupa},this.imp=this.bez||m<0?null:{t:e?-250:0,T:sn(1500+z*2.2,1900,3e3),razy:s.k==="p"?3:4,dl:z,oddech:s.k!=="p",blysk:null},this.skalaCel=null,e&&this.lotDoO(o,p,void 0,i),this.korytarz(),this.napisy.trzeba=!0,this.mOst=null,this.gotGl=!1,this.zadanie(),!0},scenaOkolicy(n){let t=this.A.odd&&!this.wyb&&(!this.napisy.zak||this.napisy.zak.przekroj)&&vx[n]||null;if((this.scOk||null)===t)return!!t;let e=t&&this.A.sceny[t];return t&&!(e&&e.tnij)?!1:(this.scOk=t,this.mOst=null,this.gotGl=!1,this.napisy.trzeba=!0,t?(this.C.scenaO("ok:"+t,e,"S",(this.A.D[t]||{}).r),this.scU=e.ukryj&&e.ukryj.length?_c(e.ukryj):null,this.scWl=!0,this.scP=e.pokaz?new Set(e.pokaz):null,this.C.prz.bezScian=this.scU,this.C.prz.wybrane([],null),this.tnij(e.tnij),!0):(this.wyb||(this.tnij(null),this.scU=this.scP=null,this.C.scenaO(null)),!1))},lotDoO(n,t,e,i){{let L=D=>this.scU&&this.scU.test(this.A.E[D].id);if(this.A.k==="p"){if(this.scWl){let D=n.filter(W=>!L(W));D.length&&(n=D)}t=t.filter(D=>!L(D))}}let s=this.A.E,r=this.K,a=[],o=[0,0,0],l=[0,0,0,0],c=(L,D)=>{let W=s[L];if(!W.pusta)if(W.br){for(let O=0;O<W.n;O++)if(a.push([W.P[3*O],W.P[3*O+1],W.P[3*O+2],D]),D===1&&W.lt)for(let K=0;K<3;K++)o[K]+=W.N[3*O+K]}else{let O=Math.max(2,Math.min(24,Math.ceil(W.dl/8)));for(let K=0;K<=O;K++)Pe(W,W.dl*K/O,l),a.push([l[0],l[1],l[2],D])}};if(i){let L=this.scT,D=r.F;if((!L||-(D[0]*L[0]+D[1]*L[1]+D[2]*L[2])>-.12)&&(c(i.n,1),a.length))return this.kadrDotyk(a,i)}for(let L of n)c(L,1);if(!a.length)return;let h=0;{let L=[0,1,2].map(D=>a.reduce((W,O)=>W+O[D],0)/a.length);for(let D of a)h=Math.max(h,Math.hypot(D[0]-L[0],D[1]-L[1],D[2]-L[2]))}if(h<60)for(let L of t)s[L].b[3]<Math.max(30,h*2.4)&&c(L,.6);let u=s[n.find(L=>s[L].widok)??n[0]],p=Math.hypot(...o),g=this.C.widokSc&&(this.scWs||!u.widok),d=g?this.C.widokSc:null;if(!d&&u.widok){let L=u.str==="P"&&(this.A.poId.get(u.id)||[]).map(D=>s[D]).find(D=>D.str==="L"&&D.widok);d=L&&L.widok[0]===u.widok[0]&&L.widok[1]===u.widok[1]?[-u.widok[0],u.widok[1]]:u.widok}if(!d&&p>.25*a.length&&(d=[Math.atan2(o[0],-o[1])*57.3,sn(Math.asin(o[2]/p)*57.3*.8,-50,60)]),!d){let L=[0,1,2].map(D=>a.reduce((W,O)=>W+O[D],0)/a.length);d=this.A.k==="p"?To[(this.A.D[u.id]||{}).r]==="glowa"?[Math.abs(L[0])>12?sn(L[0]*1.3,-60,60):32,6]:[sn(L[0]*.3,-28,28),5]:[Math.abs(L[0])>12?sn(L[0]*1.1,-45,45):24,8]}if(this.scT&&!g){let L=this.scT,D=d[0]*Math.PI/180,W=d[1]*Math.PI/180;-(Math.sin(D)*Math.cos(W)*L[0]-Math.cos(D)*Math.cos(W)*L[1]+Math.sin(W)*L[2])<.45&&(d=Math.abs(L[2])>.7?[0,L[2]<0?78:-70]:[Math.atan2(-L[0],L[1])*57.2958,4])}let[y,f]=r.wolne(),m=d[0]*Math.PI/180,_=d[1]*Math.PI/180,z=[Math.cos(m),Math.sin(m),0],S=[-Math.sin(m)*Math.sin(_),Math.cos(m)*Math.sin(_),Math.cos(_)],v=[-Math.sin(m)*Math.cos(_),Math.cos(m)*Math.cos(_),-Math.sin(_)],w=(L,D)=>L[0]*D[0]+L[1]*D[1]+L[2]*D[2],x=1e9,b=-1e9,k=1e9,M=-1e9,E=0;for(let L of a){let D=w(L,z),W=w(L,S);x=Math.min(x,D),b=Math.max(b,D),k=Math.min(k,W),M=Math.max(M,W),E+=w(L,v)/a.length}let C=(x+b)/2,R=(k+M)/2,U=[0,1,2].map(L=>z[L]*C+S[L]*R+v[L]*E),G=r.calosc(),H=this.C.kadrMin||Math.max(44,Math.min(96,h*3.4)),I=sn(Math.min(y*.56/Math.max(6,b-x),f*.6/Math.max(6,M-k),Math.min(y,f*1.15)/H),G*1.02,26);return this.skalaCel=I,r.lec({az:d[0],el:d[1],cel:U,skala:I},e)},tnij(n){let t=this.tnO,e=t&&n&&t.v.every((i,s)=>Math.abs(i-n[s])<.001);this.scT=n?n.slice():null,n&&!e?this.tnO={v:n.slice(),t:this.bez?1:0,cel:1}:t&&(t.cel=n?1:0),this.zadanie()},krokCiecia(n){let t=this.tnO;return t?t.t===t.cel?(t.cel||(this.tnO=null,this.socz.u.uTnM.value=0,this.brud=!0),!1):(t.t=this.bez?t.cel:sn(t.t+(t.cel?n/760:-n/380),0,1),!0):!1},ustawCiecie(){let n=this.tnO,t=this.socz.u;if(!n||n.t<=0)return t.uTnM.value=0,!1;let e=this.K,i=n.t*n.t*(3-2*n.t),s=n.v,r=s[3]+(1-i)*105,a=o=>s[0]*o[0]+s[1]*o[1]+s[2]*o[2];return t.uTnM.value=1,t.uTnK.value.set(a(e.R),a(e.U),-a(e.F),a(e.P)+r),this.C.prz.licz(this.R,e,[s[0],s[1],s[2],r],e.W,e.H,this.dpr)},zaslonB(n,t,e){let i=this.K.F,s=n.N;return n.br&&!n.pier&&s[3*t]*i[0]+s[3*t+1]*i[1]+s[3*t+2]*i[2]>.15?!0:this.poCieciu(n.P[3*t],n.P[3*t+1],n.P[3*t+2])||this.G.w_(e[0],e[1])<e[2]-(n.lt&&this.scP&&this.A.k==="p"&&this.scP.has(n.br.ob)?.7:this.scP&&this.A.k==="p"&&n.br&&!n.lt?3.4:1.6+Math.min(4,n.b[3]*.05))},poCieciu(n,t,e){let i=this.tnO&&this.tnO.cel&&this.tnO.v;return!!i&&n*i[0]+t*i[1]+e*i[2]+i[3]<-.3}},bx=n=>n.zost?n.zost.length:0,cd=null,hd=n=>{cd=n};var Mx=(n,t,e)=>Math.min(e,Math.max(t,n)),xs={usta:"usta jezyk podniebienie zeby slinianki",gardlo:"gardlo podniebienie",przelyk:"przelyk",zoladek:"zoladek",jelita:"cienkie grube",watroba:"watroba zolc trzustka sledziona",otrzewna:"otrzewna",odbytnica:"odbytnica"};for(let n in xs)xs[n]=new Set(xs[n].split(" "));var Sx={usta:"usta",jezyk:"usta",podniebienie:"usta",gardlo:"usta",zeby:"zeby",slinianki:"zeby",przelyk:"zoladek",zoladek:"zoladek",cienkie:"zoladek",jelita:"zoladek",grube:"grube",odbytnica:"grube",watroba:"watroba",zolc:"watroba",trzustka:"watroba",sledziona:"watroba",otrzewna:"otrzewna"},zx=[["p-zoladek","zoladek"],["p-watroba","watroba"],["p-pecherzyk-zolciowy","pecherzyk-zolciowy"],["p-drogi-zolciowe","przewody-zolciowe"],["p-trzustka","trzustka|przewod-trzustkowy"],["p-sledziona","sledziona"],["p-przelyk","przelyk"],["p-dwunastnica","dwunastnica"],["p-jelito-czcze","jelito-czcze"],["p-jelito-krete","jelito-krete"],["p-jelito-grube","okreznica|tasmy"],["p-wyrostek-robaczkowy","wyrostek-robaczkowy"],["p-odbytnica","odbytnica|zwieracz-odbytu"],["p-zeby","zeby"],["p-jezyk","jezyk"],["p-slinianki","slinianka"]],ud={przelyk:/^p-(zoladek|gardlo)$/,zoladek:/^p-(przelyk|dwunastnica)$/,jelita:/^p-(zoladek|odbytnica)$/,watroba:/^p-(dwunastnica|zoladek)$/,odbytnica:/^p-(okreznica-esowata|okreznica|jelito-grube)$/},dd=new Set("usta jezyk podniebienie gardlo przelyk zoladek cienkie grube odbytnica".split(" ")),or=/^(jama|przewod|zatoka)$/,fd=/^(otrzewna|siec|krezka)$/,vc="p-uklad-pokarmowy",pd={wOkol(n,t){return n===t||!!(this.A.k==="p"&&xs[t]&&xs[t].has(n))},okolicaP(){let n=this.okol;if(n&&n!=="calosc")return n;if(this.K.m<1.7)return"calosc";let t=this.K.cel[2];return t>1432?"usta":t>1365?"gardlo":t>1160?"przelyk":t>1040?"zoladek":t>900?"jelita":"odbytnica"},async wczytajPok(){let n=this.A;if(!(!this.adresC||n.k!=="p")){if(!n.zost){n.zost=n.paczki.slice(),n.bary=new Map,n.teraz=new Set;for(let t of n.E)t.br&&(n.bary.set(t.br.ob+"|"+t.str,t.br.bar),t.p<2&&!t.lt&&n.teraz.add(t.br.pak))}if(this.dubO(),!n.laduje){for(n.laduje=!0;n.zost.length&&!this.koniec;){let t=this.nastPaczka(n);if(!t)break;n.zost.splice(n.zost.indexOf(t),1),await this.paczkaB(n,t,n.bary)}n.laduje=!1}}},nastPaczka(n){let t=this.czekaO,e=n.zost;if(t){let a=ti(n,t[0],(t[1]||{}).str,this.pl).nry.find(o=>n.E[o].br&&n.E[o].pusta&&e.includes(n.E[o].br.pak));if(a!=null)return n.E[a].br.pak}let i=this.org?null:this.okolicaP(),s=[...new Set([i,...xs[i]||[]].map(a=>Sx[a]).filter(Boolean))].map(a=>"pok-"+a),r=e.filter(a=>s.some(o=>a===o||a.startsWith(o+"-")));return r.find(a=>n.teraz.has(a))||e.find(a=>n.teraz.has(a))||r[0]||(this.rozw?e[0]:null)},dociagnij(){let n=this.A;n.k==="p"&&n.zost&&n.zost.length&&!n.laduje&&this.nastPaczka(n)&&this.wczytajPok()},dubP(n=this.A){let t=["krezk"],e=i=>(n.poId.get(i)||Gi(n,i)).some(s=>n.E[s].br&&!n.E[s].lt&&!n.E[s].pusta);for(let[i,s]of zx)e(i)&&t.push(s);this.C.dubO=new RegExp("^("+t.join("|")+")"),this.C.przelicz()},widacP(n){if(this.rozw&&!this.wyb)return!n.lt&&(!this.okol||this.okol==="calosc"||this.wOkol((this.A.D[n.id]||{}).r,this.okol));if(n.lt||n.pier||n.kol>7&&n.kol<12)return!1;let t=this.A.D[n.id]||{},e=this.okO;if(n.lin)return!this.wyb&&e==="otrzewna"&&t.r==="otrzewna"&&t.typ!=="linia-or";if(!n.br)return this.wyb||!this.okol||this.okol==="calosc"||this.wOkol(t.r,e);let i=n.br.bar;return or.test(i)||i==="wezel"||i==="nerw"||i==="obszar"||i==="szklo"?!1:fd.test(i)?!this.wyb&&e==="otrzewna":this.wyb?!0:i==="tluszcz"||i==="wiezadlo"||i==="blona"||i==="sluzowka"?n.p<2||this.wOkol(t.r,e):!0},kryciaP(){let{A:n,rola:t}=this,e=this.odkW,i=!!this.wyb,s=i?n.D[this.wyb.id]||{}:null,r=i&&(s.od===vc||(n.D[s.od]||{}).od===vc),a=i&&this.wyb.grupa&&this.wyb.nry.some(c=>n.E[c].br&&!n.E[c].lt),o=!i&&this.okol&&this.okol!=="calosc"?this.okol:null,l=c=>c>=1?.1:.03;for(let c of n.E){if(!c.br||c.pusta)continue;let h=c.nr,u=t[h],p=c.br.bar,g=this.najN===h||this.najZ&&this.najZ.has(h),d=this.zlC[h],y=xn[p]||[1,1],f=o==="otrzewna"&&p==="otrzewna"?.23:y[0],m=0;i?f=u===5?y[1]:u===4||u===3?c.lt?0:y[0]:u===9?c.lt?0:this.scT?y[0]:r?.14*Math.min(1,y[0]*1.2):Math.min(y[0],.55):this.scT&&!c.lt?y[0]>=1?1:y[0]*.3:l(y[0]):o&&!this.wOkol((n.D[c.id]||{}).r,o)&&(f=this.scT?y[0]:o==="otrzewna"?Math.min(y[0],.5):!c.lt&&ud[o]&&ud[o].test(c.id)?Math.min(y[0],.28):l(y[0])*1.3),c.lt&&!(u===5&&!a||g||d)&&(f=0),this.scT&&u!==5&&or.test(p)&&(f=0),this.scU&&this.scU.test(c.id)&&(u!==5||this.scWl)&&(f=0),this.scS&&u!==5&&this.scS.test(c.id)&&(f=Math.min(f,.18)),this.scP&&this.scP.has(c.br.ob)&&!this.drugaStr(c.str)&&(f=Math.max(f,y[0])),e&&e.has(h)&&(f=c.lt?e.get(h):Math.max(f,y[0]),m=c.lt?.22:0),(g||d)&&(f=Math.max(f,c.lt?.9:Math.min(1,y[1])),m=.3),u===5&&(m=c.br.sw===1&&!this.wyb.grupa?1:.16),(this.wzC[h]<.5&&!g&&!d||u&&this.drugaStr(c.str))&&(f=0),this.C.celO(c.pk,c.ob,+f.toFixed(3),m)}this.graP&&this.kryciaGra();for(let c of this.C.paczki)c.odd==="p"&&c.d.obiekty.forEach((h,u)=>{h.wpis||this.C.celO(c,u,this.scP&&this.scP.has(h.id)&&!this.drugaStr(h.str)?1:0)})},graTryb(n){!n&&!this.graP||(this.graP=n,this.graC=n&&n.cel?new Set([...this.A.poId.get(n.cel)||[],...Gi(this.A,n.cel)]):null,this.A.k==="p"&&(this.kryciaP(),this.rosnie=!0,this.zadanie()))},wPrzewodzie(n){return dd.has((this.A.D[n.id]||{}).r)},kryciaGra(){for(let n of this.A.E){if(!n.br||n.pusta)continue;let t=n.br.bar,e=(xn[t]||[1,1])[0],i=dd.has((this.A.D[n.id]||{}).r),s=this.wzC[n.nr]>=.5&&!n.lt&&!or.test(t)&&t!=="wezel"&&t!=="nerw"&&t!=="obszar"&&t!=="szklo"&&!fd.test(t),r=!!this.graC&&this.graC.has(n.nr);this.C.celO(n.pk,n.ob,s||r&&!n.lt&&!or.test(t)?i?e:.07*e:0,r?.62:i?.2:0)}},graSen(n){return n?(this.spij(!0),this.graSp=!0,clearTimeout(this.glT),this.glT=0,this.R.setPixelRatio(1),this.R.setSize(2,2,!1),this.G.rozmiar(8,8),this.gotGl=!1,!0):(this.graSp=!1,this.utr||this.R.getContext().isContextLost()?!1:(this.dprM=0,this.rozmiar(),this.spij(!1),!0))},drugaStr(n){let t=this.wyb;return!!(this.scJ&&t&&n!=="S"&&n!==(t.str==="S"?"L":t.str))},naWybranym(n){let t=this.wyb;if(this.A.k!=="p"||!t||this.rola[n.n]!==9)return!1;let e=this.K,i=e.P,s=e.zEkranu(n.x,n.y,1e3),r=[s[0]-i[0],s[1]-i[1],s[2]-i[2]],a=Math.hypot(...r);for(let o=0;o<3;o++)r[o]/=a;for(let o of t.nry){let l=this.A.E[o];if(l.br&&!l.lt&&!l.pusta&&l.pk.d.obiekty[l.ob].krO>.3&&this.promien(l,i,r,null))return!0}return!1},czekaNa(n){let t=this.zas.get("p")&&this.zas.get("p").A;return!!t&&ti(t,n,null,this.pl).nry.some(e=>t.E[e].br&&t.E[e].pusta)},async unaczynienie(n,t,e={}){if(!n)return this.zOrg(e);let i=this.uNr=(this.uNr||0)+1;if(!this.zas.has(t)){let d=await e.dane;if(typeof d=="string"&&(d=await(await fetch(d)).json()),d=await this.rozkoduj(d),this.koniec||i!==this.uNr||!d||!Array.isArray(d.e))return!1;this.zbuduj(t,d,e.drzewo)}if(this.koniec||i!==this.uNr||!this.zas.has("p"))return!1;let s=this.zas.get("p").A,r=(s.D[n]||{}).r,a=new Set,o=d=>{for(let y of d){let f=s.E[y];f.br&&(!f.lt||f.br.org)?a.add(y):f.rb>=0&&a.add(f.rb)}};o(ti(s,n,e.str,this.pl).nry),a.size||o(Gi(s,n));for(let d=(s.D[n]||{}).od,y=0;!a.size&&d&&d!==vc&&y<6;d=(s.D[d]||{}).od,y++)o(s.poId.get(d)||[]),a.size||o(Gi(s,d));this.rozkl&&this.rozkladKoniec(),this.scOk&&this.scenaOkolicy(null),this.koniecWejscia(),this.podswietl(null),this.obok&&this.obok(null),this.wyb=null,this.czekaO=null;let l=this.org&&this.org.id===n;this.org={id:n,u:t,str:e.str||"S",A:s,B:a,zb:new Set,wid:new Set,dr:new Set,kol:new Map((e.ids||[]).map((d,y)=>[d,y])),jest:d=>!!this.org&&this.org.idy.has(d),idy:new Set,gal:new Set(e.gal||[]),m0:this.K.m},this.C.podNaczyniami("p"),this.wstaw(null,null,t),this.C.uklad(t,this.A.poId.has("pien-plucny"),this.A.poId.has("z-glowna-gorna")),this.C.scenaO("org:"+n+t,{},"S",r);let c=this.A.E,h=this.org,u=h.str,p=!1;for(let d of h.kol.keys())for(let y of this.A.poId.get(d)||[])(u==="S"||c[y].str==="S"||c[y].str===u)&&(h.zb.add(y),c[y].kol===2&&(p=!0));if(!h.zb.size)for(let d of h.kol.keys())for(let y of this.A.poId.get(d)||[])h.zb.add(y);for(let d of h.zb)for(let y=c[d].rod,f=0;y>=0&&f<60;y=c[y].rod,f++)h.zb.has(y)||h.dr.add(y);if(p&&this.A.wrotny)for(let d of[...this.A.wrotny.gal,this.A.wrotny.zyla,...this.A.poId.get("z-watrobowe")||[]])for(let y=d,f=0;y>=0&&f<60;y=c[y].rod,f++)h.zb.has(y)||h.dr.add(y);let g=d=>{let y=(e.gal||[]).find(m=>m[0]===d),f=new Set;if(y)for(let m of y.slice(1).split(";")){let[_,z,S]=m.split("|"),v=new Set(S.split(",").map(Number));for(let w of this.A.poId.get(_)||[])c[w].str===z&&v.has(c[w].cz||0)&&f.add(w)}return f};for(let d of g("-"))h.zb.delete(d),h.dr.delete(d);h.blisko=g("~");for(let d of[...h.gal])(d[0]==="-"||d[0]==="~")&&h.gal.delete(d);for(let d of[...h.zb,...h.dr])h.wid.add(d),h.idy.add(c[d].id);if(h.wrotne=p,p)for(let d of s.poId.get("p-watroba")||[])s.E[d].br&&!s.E[d].lt&&!a.has(d)&&(h.tloB=h.tloB||new Set).add(d);return this.roleOrg(),this.kryciaOrg(),this.barwy(this.mNazwa,this.mNazwa,0),this.progi(this.bez),this.bez||(this.wejscie={t:0,T:l?900:1250}),this.mOst=null,this.gotGl=!1,this.napisy.wyczysc(),this.napisy.trzeba=!0,this.brud=!0,this.zadanie(),!0},galazkiP(){let n=this.org;return n.kol.size-n.gal.size<5||this.K.m>n.m0*1.35},wNarzadzie(n){return!!this.org&&this.org.idy.has(n)},zOrg({str:n}={}){let t=this.org;return t?(this.uNr=(this.uNr||0)+1,this.rozkl&&this.rozkladKoniec(),this.koniecWejscia(),this.wyb=null,this.podswietl(null),this.org=null,this.napisy.wyczysc(),this.wstaw(null,null,"p"),this.C.podNaczyniami(null),this.C.uklad("p",!1,!1),this.C.scenaO(null),this.wczytajOdd(),this.barwy(this.mNazwa,this.mNazwa,0),this.progi(this.bez),this.mOst=null,this.gotGl=!1,this.napisy.trzeba=!0,this.brud=!0,this.wybierz(t.id,{str:n||(t.str==="S"?void 0:t.str),lot:!1}),this.zadanie(),!0):!1},orgKoniec(){this.org=null,this.C.podNaczyniami(null),this.C.scenaO(null),this.rola.fill(0)},roleOrg(){let n=this.org,t=this.A.E;this.rola.fill(0);for(let i of n.dr)this.rola[i]=2;for(let i of n.zb)this.rola[i]=4;let e=0;this.drogaZero();for(let i of n.wid)this.rury.ust(i,1,0,t[i].d0),this.rury.ust(i,1,1,t[i].dl),e=Math.max(e,t[i].d0+t[i].dl);this.rury.wyslij(),this.imp=this.bez?null:{t:-700,T:Mx(900+e*1.15,1400,3e3),razy:3,dl:e,blysk:this.ukl==="z"?[[/^przedsionek-prawy/,0,46],...n.wrotne?[[/^p-watroba$/,this.A.wrotny.srodek,80]]:[]]:null}},roleOrgW(n){let t=this.org,e=new Set(n);for(let i of t.wid)(!this.rola[i]||this.rola[i]===8&&!e.has(i))&&(this.rola[i]=t.zb.has(i)?10:2)},kryciaOrg(){let n=this.org;for(let t of n.A.E){if(!t.br||t.pusta)continue;let e=t.br.bar,i=(xn[e]||[1,1])[0],s=or.test(e)?0:n.B.has(t.nr)?.36*Math.min(1,i*1.3):n.tloB&&n.tloB.has(t.nr)?.1:0;this.C.celO(t.pk,t.ob,+s.toFixed(3),n.B.has(t.nr)?.22:0)}for(let t of this.C.paczki)t.odd==="p"&&t.d.obiekty.forEach((e,i)=>{e.wpis||this.C.celO(t,i,0)})}};var gd=(n,t,e)=>Math.min(e,Math.max(t,n)),lr=(n,t,e)=>(e=gd((e-n)/(t-n),0,1),e*e*(3-2*e)),md=/^(obszar|plat\d|watroba|zoladek|jelito|krete|okreznica|przelyk|trzustka|sledziona|slinianka|zolc|jezyk|warga|sluzowka|dziaslo|szkliwo|zab|otrzewna|droga)$/,yd={skalaOkol(n){let t=On[n],[e,i]=this.K.wolne(this.K.marB);return t?Math.max(Math.min(e*.86/t[3],i*.88/t[4]),this.K.calosc()):this.K.calosc()},trzymaOkol(n=this.okol){let t=n&&On[n],e=this.K;if(!t||!this.A.odk)return!1;let i=e.cel;return e.skala>this.skalaOkol(n)*.6&&Math.hypot(i[0]-t[0][0],i[1]-t[0][1],i[2]-t[0][2])<.72*Math.max(t[3],t[4])},krokOdkryj(){if(!this.A.odk){this.odkG=0;return}this.okol&&!this.K.lot&&!this.K.pal.size&&this.okol!=="calosc"&&!this.trzymaOkol()&&(this.okol=null,this.scOk&&this.scenaOkolicy(null));let t=!!this.okol&&this.okol!=="calosc",e=this.wyb&&this.odkS&&this.odkS.size,i=this.wyb&&!e||this.org||this.rozw||this.rozkl||this.napisy.zak||!this.napisy.tryb||this.graP?0:t||e?1:lr(1.75,3.2,this.K.m);i!==this.odkG&&(this.napisy.trzeba=!0),this.odkG=i,!i&&this.odkW&&this.odkW.size&&this.odkUstaw(null)},odkIle(n){let t=[8,12,16][n];if(!this.A.odk||this.wyb||this.org||this.rozw)return t;if(!this.odkG)return this.napisy.zak?t:[6,8,10][n];let e=this.okol&&this.okol!=="calosc"?this.okol:this.okO,i=On[e]?this.K.skala/this.skalaOkol(e):1,s=[[4,5,6],[5,7,9],[7,9,12],[8,12,16]].map(o=>o[n]),r=[1.12,1.55,2.2,3.2],a=0;for(;a<3&&i>r[a+1];)a++;return a===3?s[3]:Math.round(s[a]+(s[a+1]-s[a])*gd((i-r[a])/(r[a+1]-r[a]),0,1))},maNosny(n){return this.nosne(n).some(t=>t.pk.d.obiekty[t.ob].krO>=.3)},nosne(n){let t=this.A.E,e=n.rb>=0?t[n.rb]:null;if(e)return e.br&&!e.pusta?[e]:[];if(!n.lt||!n.N||n.pusta)return[];let i=t.reduce((o,l)=>o+(l.br&&!l.pusta?1:0),0);if(n.nosK===i)return n.nosB;let s=[],r=(this.A.D[n.id]||{}).r,a=n.baza?n.baza.n:n.n;for(let o of t)if(!(!o.br||o.lt||o.pusta||(this.A.D[o.id]||{}).r!==r||!md.test(o.br.bar)||/^(dziaslo|szkliwo|zab|warga|otrzewna)$/.test(o.br.bar)))for(let l=0;l<a;l+=Math.max(1,Math.floor(a/9))){let c=[0,1,2].map(u=>n.N[3*l+u]),h=this.promien(o,[0,1,2].map(u=>n.P[3*l+u]+c[u]*3),c.map(u=>-u),null);if(h&&h.t<10){s.push(o);break}}return n.nosK=i,n.nosB=s,s},skosO(n,t){let e=n.N,i=this.K.F;return e?lr(-.5,.12,e[3*t]*i[0]+e[3*t+1]*i[1]+e[3*t+2]*i[2]):0},odkMozna(n){if(!this.odkG||n.pusta)return!1;if(this.wyb){let i=this.rola[n.nr];return(!i||i===9)&&!!this.odkS&&this.odkS.has(n.id)&&!(n.plec&&n.plec!==this.pl)&&(this.wyb.str==="S"||n.str==="S"||n.str===this.wyb.str)}if(!n.odw||n.plec&&n.plec!==this.pl)return!1;let t=(this.A.D[n.id]||{}).r,e=this.okol;return n.br&&!n.lt&&this.scU&&this.scU.test(n.id)?!1:e&&e!=="calosc"?this.wOkol(t,e):t!=="otrzewna"},odkWartosc(n,t){let[e,i]=this.K.wolne(),s=t/Math.min(e,i),r=n.br&&!n.lt&&this.wz[n.nr]>.5;return .82*(n.odw||n.odi)-(r?0:(1-this.odkG)*74)+(s<.07?(s-.07)*(n.pier?160:420):8*lr(.07,.3,s))-46*lr(.75,2.4,s)},modelOtwarty(n){let t=this.A,e=n&&t.sceny[n];if(!t.odk||!e||!e.pokaz||!e.pokaz.length)return null;let i=t.modele||(t.modele=new Map);if(i.has(n))return i.get(n);let s=new Set(e.pokaz),r=new Set;for(let a of t.poId.keys()){if(!t.poId.get(a).some(h=>{let u=t.E[h];return u.lt||u.lin||u.pier}))continue;let o=a;for(;o&&!t.sceny[o];)o=(t.D[o]||{}).od;let l=o&&t.sceny[o].pokaz;if(!l||!l.length)continue;let c=0;for(let h of l)s.has(h)&&c++;c/(s.size+l.length-c)>=.55&&!s.has(a)&&r.add(a)}return i.set(n,r),r},odkUstaw(n){let t=new Map,[e,i]=this.K.wolne(),s=Math.min(e,i);if(n&&this.odkG)for(let o of n)for(let l of this.A.poId.get(o.id)||[]){let c=this.A.E[l];if(!this.odkMozna(c)||c.br&&!c.lt&&this.widacO(c)||o.str!=="S"&&c.str!=="S"&&c.str!==o.str)continue;let h=2*c.b[3]*this.K.skala/s;t.set(l,c.br&&c.lt?/^(jama|przewod|zatoka)$/.test(c.br.bar)?.34:md.test(c.br.bar)&&this.maNosny(c)?+(.5-.5*lr(.14,.4,h)).toFixed(2):.92:1)}let r=this.odkW,a=!r||r.size!==t.size;if(!a){for(let[o,l]of t)if(!r.has(o)||Math.abs(r.get(o)-l)>.06){a=!0;break}}a&&(this.odkW=t,this.rosnie=!0,this.zadanie())}};var he=(n,t,e)=>Math.min(e,Math.max(t,n)),Ti=(n,t,e)=>(e=he((e-n)/(t-n),0,1),e*e*(3-2*e)),wc=(n,t,e,i)=>{let s=1e9,r=-1e9,a=1e9,o=-1e9;for(let l of n){let c=l[0]-i[0],h=l[1]-i[1],u=l[2]-i[2],p=c*t[0]+h*t[1]+u*t[2],g=-(c*e[0]+h*e[1]+u*e[2]);p<s&&(s=p),p>r&&(r=p),g<a&&(a=g),g>o&&(o=g)}return[s,r,a,o]},Ro=(n,t,e,i,s,r)=>{let a=he(n,-r*i,r*i),o=a+t*s,l=a+e*s,c=.45*i;return l-o<=2*c&&(l>c?a-=l-c:o<-c&&(a-=o+c)),he(a,-.36*i,.36*i)};hd(ir);var On={nos:[[0,-146,1499],-90,0,122,112],krtan:[[0,-107,1408],32,6,96,96],tchawica:[[2,-95,1318],0,3,190,230],pluca:[[2,-110,1228],0,3,330,330],oplucna:[[2,-110,1210],0,3,360,370],srodpiersie:[[2,-98,1240],70,4,236,270],usta:[[0,-146,1452],-90,2,128,124],gardlo:[[0,-92,1432],-90,2,118,168],przelyk:[[4,-96,1262],20,3,210,320],zoladek:[[34,-128,1098],4,4,236,220],jelita:[[0,-120,985],0,3,300,330],watroba:[[-16,-112,1108],0,4,270,220],otrzewna:[[4,-120,1020],0,4,320,400],odbytnica:[[0,-52,838],-38,4,150,178],calosc:null,glowa:[[4,-88,1492],32,4,330,400],kg:[[285,-78,1050],14,4,420,860],klatka:[[4,-168,1228],0,3,420,420],brzuch:[[0,-72,1020],0,3,360,380],miednica:[[0,-122,848],0,6,350,300],kd:[[105,-70,395],16,4,380,960]},xd=(n,t)=>{let e=ho(n,t);return t==="t"?{...e,tlum:n==="noc"?"#d85a4e":"#d0665b",tlumMoc:.92}:t==="z"?{...e,tlum:n==="noc"?"#4a6fb8":"#6f8fc9",tlumMoc:.92}:e},Po=async n=>{let t=await fetch(n);if(!t.ok)throw Object.assign(new Error("Nie uda\u0142o si\u0119 wczyta\u0107: "+n),{kod:"dane"});return t.json()},_s=class{constructor(t,e,i){if(this.el=t,this.o=e,this.na=e.na||{},this.bez=matchMedia("(prefers-reduced-motion: reduce)").matches,t.classList.add("a3d"),!document.getElementById("a3d-css")){let r=document.createElement("style");r.id="a3d-css",r.textContent=wu,document.head.append(r)}let s;try{s=this.R=new ro({antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(r){throw Object.assign(new Error("Ta przegl\u0105darka nie potrafi pokaza\u0107 modelu 3D (brak WebGL 2)."),{kod:"brak-webgl",powod:r})}s.autoClear=!1,s.toneMapping=Vs,s.info.autoReset=!1,t.prepend(s.domElement),this.socz=new uo,this.zas=new Map,this.wstaw(i,e.drzewo,e.uklad||"t"),this.nazwaF=e.nazwa||(r=>this.A.D[r]&&this.A.D[r].n||r),this.numF=e.numer||null,this.K=new xo(t,{zadanie:()=>this.zadanie(),klik:(r,a,o,l,c)=>this.klik(r,a,o,l,c),najazd:(r,a)=>this.najazdNa(r,a),poczatek:()=>{this.oglPocz=!0,this.na.ruch&&this.na.ruch()},nacisk:r=>{let a=this.traf(r[0],r[1],22);a&&this.ustNaj(a.n,null)},oddal:()=>{let r=this.K,a=r.skala/2.3;r.lec(a<r.calosc()*1.12?{cel:_o.cel,skala:r.calosc()}:{skala:a},460)},lupa:(r,a)=>this.lupa(r,a),wlasny:()=>{this.trzymaOkol()||(this.okol=null)},punktPod:(r,a)=>this.punktPod(r,a),osObrotu:()=>this.osObrotu()}),this.K.bezRuchu=this.bez,this.tlo=new Eo,this.C=new zo(this.socz,e.motyw||"noc"),this.G=new Ao,this.napisy=new ko(t,this),this.dym=document.createElement("div"),this.dym.className="a3d-dym",t.append(this.dym),this.C.uklad(this.ukl,this.A.poId.has("pien-plucny"),this.A.poId.has("z-glowna-gorna")),this.rozw=!1,this.pl=e.plec||"m",this.C.plec=this.pl,this.diskS=0,this.brud=!0,this.klatek=0,this.jakosc=0,this.czasy=[],this.fr=new $i,this.mx=new ve,this.oN=null,this.ost3=[0,0,0],this.ustMotyw(e.motyw||"noc"),this.rozmiar(),this.progi(!0),s.domElement.addEventListener("webglcontextlost",this.fUtr=r=>{r.preventDefault(),this.utr=!0,clearTimeout(this.tUtr),this.tUtr=setTimeout(()=>this.utr&&!this.graSp&&this.blad(Object.assign(new Error("Karta graficzna przerwa\u0142a rysowanie modelu 3D."),{kod:"utrata"})),2500)}),s.domElement.addEventListener("webglcontextrestored",this.fWr=()=>{this.utr=!1,clearTimeout(this.tUtr),this.rozmiar(),this.rury.wyslij(),this.zadanie()}),typeof ResizeObserver=="function"&&(this.ob=new ResizeObserver(()=>this.rozmiar()),this.ob.observe(t)),this.fWid=()=>{document.hidden||this.zadanie()},document.addEventListener("visibilitychange",this.fWid),e.stan?this.ustaw(e.stan):e.wejscie!==!1&&!this.bez&&(this.wejscie={t:0},this.K.az=-34,this.K.lnS-=.1,this.K.licz()),this.zadanie()}zbuduj(t,e,i){let s=performance.now(),r=Object.assign(xu(e,i,this.o.tylko&&this.o.tylko[t]),{k:t}),a=new mo(r,this.socz),o=c=>{let h=new Se;return h.matrixWorldAutoUpdate=!1,h.add(c),h},l={A:r,rury:a,s:[a.rury,a.tlum,a.duch,a.posw].map(o),ms:Math.round(performance.now()-s)};return this.zas.set(t,l),l}wstaw(t,e,i){let s=this.zas.get(i)||this.zbuduj(i,t,e);this.ukl=i,this.el.classList.toggle("uz",i==="z"),this.el.classList.toggle("uo",i==="o"),this.el.classList.toggle("up",i==="p"),this.czekaO=null,this.scT=this.scU=this.scP=this.scS=this.scOk=null,this.odkW=null,this.odkG=0,this.tnO&&(this.tnO.cel=0),s.rury.u.uImpS.value.set(...i==="o"?[900,7e3]:[160,9e3]),this.A=s.A,this.rury=s.rury,s.rury.u.uKier.value=i==="z"||i==="p"?-1:1,[this.sR,this.sT,this.sD,this.sP]=s.s,this.czasBud=s.ms;let r=this.N=this.A.E.length;for(let a of["wz","wzC","przyg","wyr","naj","zlo"])this[a]=new Float32Array(r);for(let a of["rola","zlC","wyrJest"])this[a]=new Uint8Array(r);for(let a=0;a<r;a++){for(let o=0;o<4;o++)this.rury.ust(a,0,o,0);this.rury.ust(a,1,1,-1),this.rury.ust(a,1,3,0)}this.rury.wyslij(),this.numery=new Map,[...this.A.poId.keys()].forEach((a,o)=>this.numery.set(a,o+1)),this.wyb=null,this.krazki=[],this.imp=null,this.najN=-1,this.najZ=null,this.najK="",this.wzS=null,this.lup&&this.lupa(null)}async uklad(t,e={}){if(!t||t===this.ukl&&!this.org)return this.ukl;this.org&&t===this.ukl&&(this.orgKoniec(),this.ukl="");let i=this.uNr=(this.uNr||0)+1,s=null;return!this.zas.has(t)&&(s=await e.dane,typeof s=="string"&&(s=await Po(s)),s=await ms(s),!s||!Array.isArray(s.e))||this.koniec||i!==this.uNr||(s&&this.zbuduj(t,s,e.drzewo),this.org&&this.orgKoniec(),this.rozkl&&this.rozkladKoniec(),this.scOk&&this.scenaOkolicy(null),this.wyb&&this.wybierz(null),this.podswietl(null),this.obok(null),this.koniecWejscia(),!this.bez&&this.klatek&&await new Promise(r=>{this.wejscie={t:0,T:460,kier:-1,ok:r},this.napisy.trzeba=!0,this.zadanie()}),this.koniec||i!==this.uNr)?!1:(e.nazwa&&(this.nazwaF=e.nazwa),e.numer&&(this.numF=e.numer),this.wejscie=null,this.wejF=null,this.napisy.wyczysc(),this.wstaw(s,e.drzewo,t),this.C.uklad(t,this.A.poId.has("pien-plucny"),this.A.poId.has("z-glowna-gorna")),this.C.oczy=!1,this.A.odd&&this.wczytajOdd(),this.barwy(this.mNazwa,this.mNazwa,0),this.progi(this.bez),this.bez||(this.wejscie={t:0,T:1500}),this.mOst=null,this.gotGl=!1,this.napisy.trzeba=!0,this.brud=!0,this.zadanie(),t)}krokWejscia(t){let e=this.wejscie;if(!e||e.stoi)return!1;if(e.kier===-1){e.t+=t;let a=Math.min(1,e.t/e.T);return this.wejF=Math.pow(1-a,1.5)*1900,a>=1&&(e.stoi=!0,e.ok()),!0}if(this.wyb||this.K.pal.size&&!e.T)return this.koniecWejscia();!e.t&&!e.T&&this.K.lec({az:0,el:0,cel:_o.cel,skala:this.K.calosc()},2300),e.t+=t;let i=e.T||2300,s=Math.min(1,e.t/i),r=(1-Math.pow(1-s,1.7))*1900;return s>=1?this.koniecWejscia():(this.wejF=r,!0)}koniecWejscia(){return this.wejscie&&(this.wejscie.ok&&this.wejscie.ok(),this.wejscie=null,this.wejF=null,this.rosnie=!0,this.napisy.trzeba=!0,this.brud=!0),!0}blad(t){this.na.blad?this.na.blad(t):console.error(t)}nazwa(t,e){return this.A.odk&&!this.org&&(!this.wyb||this.odkS&&this.odkS.has(t)&&this.wyb.id!==t)&&this.A.odk.n[t]||this.nazwaF(t,e)}rozkoduj(t){return ms(t)}numer(t,e){return this.numF?this.numF(t,e):this.numery.get(t)}async wczytajCialo(t){if(!t)return;t=t.replace(/\/?$/,"/");let e;try{e=await this.plik(t,"spis.json")}catch(o){this.blad(o);return}let i=e.paczki||e,s=(Array.isArray(i)?i:Object.entries(i).map(([o,l])=>({...l,n:o}))).map(o=>typeof o=="string"?{n:o}:o);this.adresC=t;let r=o=>o.n||o.nazwa||"";this.odloz=s.filter(o=>r(o)==="zyly").map(o=>({...o,adres:t}));let a=s.filter(o=>r(o)!=="zyly"&&!/^(odd|pok)-/.test(r(o)));this.A.odd?(await this.wczytajPaczki(a.slice(0,1),t),this.wczytajOdd(),await this.wczytajPaczki(a.slice(1),t)):await this.wczytajPaczki(a,t)}async plik(t,e){let i=this.o.wstepne&&this.o.wstepne[e];if(i){this.o.wstepne[e]=null;try{return await i}catch{}}return Po(t+e)}async wczytajPaczki(t,e){let i=this.C.paczki.length?1:0,s=i;for(let r of t){if(this.koniec)return;let a=r.n||r.nazwa||r.id||r.pak||r.plik;try{let o=await this.plik(e,r.plik||a+".json");if(this.koniec)return;let l=await ir(o);if(this.koniec)return;let c=this.C.dodaj(l,a);if(await this.skompiluj(c),this.koniec)return;!i&&this.bez&&this.C.krok(0,!0),i++,this.brud=!0,this.gotGl=!1,this.zadanie(),this.wyb&&this.C.przelicz(),this.na.gotowe&&this.na.gotowe(a,i-s,t.length)}catch(o){this.blad(Object.assign(o,{kod:o.kod||"dane"}))}await new Promise(o=>setTimeout(o,30))}}async skompiluj(t){let{R:e,C:i,K:s}=this;try{e.compileAsync&&await Promise.race([Promise.all([e.compileAsync(i.pelne,s.kam),e.compileAsync(i.szklo,s.kam),e.compileAsync(i.skora,s.kam)]),new Promise(r=>setTimeout(r,4e3))])}catch{}t.gotowe=!0,i.zmiana=!0,this.brud=!0}rozmiar(){if(this.koniec||this.graSp)return;let t=this.el.clientWidth||1,e=this.el.clientHeight||1,i=Math.min(window.devicePixelRatio||1,2);t===this.K.W&&e===this.K.H&&i===this.dprM||(this.dprM=i,this.K.rozmiar(t,e),this.R.setPixelRatio(i),this.R.setSize(t,e,!1),this.dpr=i,this.socz.rozmiar(t,e,i),this.G.rozmiar(t,e),this.napisy.rozmiar(t,e,i),this.napisy.trzeba=!0,this.brud=!0,this.gotGl=!1,this.odnowR(),this.zadanie())}ustDpr(t){Math.abs(t-this.dpr)<.01||(this.dpr=t,this.R.setPixelRatio(t),this.socz.u.uSoczE.value.set(Math.floor(this.K.W*t),Math.floor(this.K.H*t)),this.brud=!0)}ustMotyw(t){let e=this.mNazwa,i=co[t]?t:"noc";this.mNazwa=i,this.mot=co[i],this.el.classList.toggle("noc",i==="noc"),this.el.classList.toggle("dzien",i==="dzien"),this.mPrz=e&&e!==i&&!this.bez&&this.klatek?{a:e,b:i,t:0}:null,this.barwy(this.mPrz?e:i,i,0),this.napisy.trzeba=!0,this.zadanie()}barwy(t,e,i){let s=this.o.barwy||{},r={...ho(t,this.ukl),...s[t]},a={...ho(e,this.ukl),...s[e]};if(this.rury.motyw(r,a,i),this.ob2){let l=this.ob2.k;this.ob2.z.rury.motyw(xd(t,l),xd(e,l),i)}this.tlo.motyw(r,a,i),this.C.motyw(t,e,i);let o=l=>l==="noc"?.34:.42;this.socz.u.uSzklo.value=o(t)+(o(e)-o(t))*i,this.brud=!0}krokMotywu(t){let e=this.mPrz;return e?(e.t=Math.min(1,e.t+t/420),e.t>=1?(this.mPrz=null,this.barwy(e.b,e.b,0)):this.barwy(e.a,e.b,Ti(0,1,e.t)),!0):!1}odsun(t,e){let i=this.K,{E:s,kolej:r}=t,a=i.cel,[o,l]=i.wolne(i.marB),c=i.skala/(Math.min(o,l)/2),h=t.ods||(t.ods=new Float32Array(s.length)),u=Math.log(e==="z"?1.3:e==="t"?1.08:1)+Math.log(he(.4/i.calosc(),1,1.16));this.celO=[a[0],a[1],a[2]],h.fill(9);for(let p=r.length-1;p>=0;p--){let g=r[p],d=s[g],y=Math.max(0,Math.hypot(d.b[0]-a[0],d.b[1]-a[1],d.b[2]-a[2])-d.b[3]*.45)*c,f=Math.min(h[g],u+he((y-.62)*.8,0,.95));h[g]=f,d.rod>=0&&f<h[d.rod]&&(h[d.rod]=f)}return h}odjechal(){let t=this.celO,e=this.K.cel;return!t||Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])*this.K.skala>22}progi(t){this.scOk&&!this.wyb&&this.K.m<1.5&&!this.K.lot&&this.scenaOkolicy(null),this.krokOdkryj();let e=this.odkW&&this.odkW.size?this.odkW:null;this.A.odd&&(this.okO=this.okolicaO(),this.A.zost&&this.dociagnij());let{E:i,kolej:s}=this.A,r=Math.log(Math.max(.01,this.K.m)),a=this.wyb&&!this.rozw?.95:0,o=this.wyb&&!this.rozw?this.C.bezOk:null,l=this.odsun(this.A,this.ukl),c=this.wyb&&this.wzS;for(let h of s){let u=i[h],p=this.rola[h],g=this.rozw||u.m0<=0||p||this.zlC[h]?1:he((r-a-l[h]-u.l0)*u.lk,0,1);if(this.A.odd&&(!p&&!this.zlC[h]&&this.najN!==h&&!this.widacO(u)||this.scU&&!this.zlC[h]&&(p!==5||this.scWl)&&this.scU.test(u.id))&&(g=0),this.scP&&u.br&&this.A.k==="p"&&this.scP.has(u.br.ob)&&(g=1),e&&e.has(h)&&(g=1),this.org&&(g=this.org.zb.has(h)||p?1:0),this.org&&g&&this.org.blisko&&this.org.blisko.has(h)&&!this.zlC[h]&&(g=he((r-Math.log(this.org.m0)-.16)/.22,0,1)),(u.pusta||this.graP&&!u.br&&!this.wPrzewodzie(u))&&(g=0),u.plec&&u.plec!==this.pl&&(g=0),o&&(!p||p===2)&&o.includes(u.okol)&&(g=0),c&&g<c[h]&&(g=Math.max(g,Math.min(c[h],r>=this.lmS-.03?1:he((r-l[h]-u.l0)*u.lk,0,1)))),g>0&&u.rod>=0&&!(u.m0<=0)){let d=this.wz[u.rod];!t&&d<u.ul-.015&&(g=0)}this.wzC[h]=g,t&&(this.wz[h]=g,this.rury.ust(h,0,0,g*g*(3-2*g)))}t&&this.rury.wyslij(),this.A.odd&&this.kryciaO()}krokStanu(t){let e=this.org,i=this.N,s=this.rury,r=this.rozkl?this.rozkl.zbior:null,a=this.bez,o=a?1:1-Math.exp(-t/135),l=a?1:1-Math.exp(-t/105),c=t/430,h=!!this.wyb,u=h||!!e,p=this.wejscie?this.wejF||0:null,g=!1;for(let d=0;d<i;d++){let y=this.wzC[d],f=this.wz[d];if(p!=null){let x=this.A.E[d];y=Math.min(y,he((p-x.d0)/x.dl,0,1)),f=y,this.wz[d]!==f&&(this.wz[d]=f,s.ust(d,0,0,f),g=!0)}if(f!==y){let x=(y-f)*o;a||(x=he(x,-c,c)),f+=x,Math.abs(y-f)<.002&&(f=y),this.wz[d]=f,s.ust(d,0,0,r&&r.has(d)?0:f*f*(3-2*f)),g=!0}let m=this.rola[d],_=Math.fround(u&&(m<4||m>=7)&&!this.zlC[d]?m===7?.74:m===10?.66:e&&m<4&&m>1?h?.66:.52:m===3?.3:m===2?.12:this.najN===d?.45:1:0),z=Math.fround(m===5?1:m===4?.5:m===6?.3:m===2?.22:m===10?.16:0),S=this.zlC[d],v=this.najN===d||this.najZ&&this.najZ.has(d)?1:0,w=this.przyg[d];w!==_&&(w+=(_-w)*l,Math.abs(_-w)<.01&&(w=_),this.przyg[d]=w,s.ust(d,0,1,w),g=!0),w=this.wyr[d],w!==z&&(w+=(z-w)*l,Math.abs(z-w)<.01&&(w=z),this.wyr[d]=w,s.ust(d,0,2,w),g=!0),w=this.naj[d],w!==v&&(w+=(v-w)*(a?1:1-Math.exp(-t/60)),Math.abs(v-w)<.01&&(w=v),this.naj[d]=w,s.ust(d,0,3,w),g=!0),w=this.zlo[d],w!==S&&(w+=(S-w)*l,Math.abs(S-w)<.01&&(w=S),this.zlo[d]=w,s.ust(d,1,3,w),g=!0),this.wyrJest[d]=this.wyr[d]>.3||this.naj[d]>.02||this.zlo[d]>.02?1:0}return g&&s.wyslij(),g}krokImpulsu(t){let e=this.imp,i=this.rury.u;if(!e)return i.uImpM.value=0,this.C.blask(null),!1;e.t+=t;let s=e.t/e.T,r=Math.floor(s);if(r>=e.razy)return this.imp=null,i.uImpM.value=0,this.C.blask(null),!0;let a=i.uKier.value<0;if(i.uImp.value=a?e.dl+60-(s-r)*(e.dl+420):-60+(s-r)*(e.dl+420),i.uImpM.value=Ti(0,.06,s-r)*(r===e.razy-1?1-.3*(s-r):1),e.oddech){let o=r%2,l=s-r,c=.5-.5*Math.cos(Math.PI*l);return i.uImp.value=-160+(o?1-c:c)*(e.dl+320),i.uImpM.value=.38*Ti(0,.12,l)*(1-Ti(.86,1,l))*(r>=2?.72:1),!0}if(e.blysk)for(let[o,l,c]of e.blysk){let h=(i.uImp.value-l)/c;this.C.blask(o,i.uImpM.value*(h>0===a?Math.exp(-h*h):Math.exp(-h*h*.16)))}return!0}ukryte(t){return!!(this.rozkl&&this.rozkl.ukryte(t))}priorytet(t){let e=this.A.E[t],i=this.rola[t];if(this.org&&this.org.gal.has(e.id)&&!this.zlC[t]&&this.najN!==t&&(i===4||i===10)&&!this.galazkiP())return-1;if(this.org&&!this.wyb)return this.zlC[t]||this.najN===t?700:i===4?520-(this.org.kol.get(e.id)||0)*3-e.cz*.5:i===2&&e.p<2?this.napisy.zak?-1:250-e.gl:-1;if(this.org&&i===10)return this.zlC[t]||this.najN===t?700:this.napisy.zak?-1:210;if(this.A.odd){let s=e.wag||0;return this.wyb&&this.odkG&&(!i||i===9)&&this.odkMozna(e)?312:this.wyb?i===5?this.wyb.grupa?(this.wyb.nry.length>12?360:640)+s:1e3:this.zlC[t]||this.najN===t?700:i===4?520+s-(e.kol>7&&e.kol<12?60:0):i===3?390:i===9?this.napisy.zak?-1:240+s:-1:this.zlC[t]?700:this.odkG&&e.odw?40+e.odw*.5:(this.odkG?this.okol&&this.okol!=="calosc"&&!this.wOkol((this.A.D[e.id]||{}).r,this.okol)?.2:.6:1)*[0,62,46,32,20][e.p]-(e.kol>7?14:0)+(e.br&&!e.lt?6:0)+s*.7}return this.wyb?i===5?1e3:this.zlC[t]||this.najN===t?700:i===4?520-e.ul*20:i===3?390:i===6?this.napisy.zak?-1:300:i===7?200:-1:this.zlC[t]?700:[0,62,46,32,20][e.p]}zaslon(t,e){return this.G.w_(t[0],t[1])<t[2]-e-3.5}krokSoczewki(t){let e=this.K,[i,s]=e.wolne(),r=Math.min(i,s),a=this.bez,o=[],l=!1;{let g=this.C.uSk.value;g.x=1-.86*Ti(1.5,4.2,e.m),g.y=.93*(1-Ti(.02,.25,this.C.gl))*(1-.25*Ti(2,5,e.m))}{let g=this.krazki.some(d=>d.sila>.01);this.C.kosciCale(this.wyb?!!this.C.kc||this.diskS<.04:g&&!!this.C.kc)}let c=Ti(1.75,3.3,e.m)*(this.wyb||this.C.kc?0:1)*(this.ognT?1:0)*(this.A.odd||this.org?0:1)*(this.C.gl>.97?0:1)*(this.rozkl?0:1),h=c-this.diskS;Math.abs(h)>.002?(this.diskS+=h*(a?1:1-Math.exp(-t/160)),l=!0):this.diskS=c,this.diskS>.01&&o.push({x:e.cel[0],y:e.cel[1],z:e.cel[2],R:r*(.3+.05*Ti(3,9,e.m)),zapas:7/Math.max(1,e.m*.35)+1.5,sila:this.diskS});let u=e.skala,p=9+27*u;for(let g of this.krazki){let d=(this.wyb&&!this.C.kc?0:g.cel)-g.sila;this.wyb&&!this.C.kc&&(l=!0),Math.abs(d)>.003?(g.sila+=a?d:he(d*(1-Math.exp(-t/190)),-t/260,t/520),l=!0):g.sila=g.cel;let y=g.sila*g.sila*(3-2*g.sila);for(let f of g.L)o.push({x:f.x,y:f.y,z:f.z,zapas:f.zapas,R:Math.min(f.R0,p)+f.r*1.25*u,sila:y})}return this.krazki=this.krazki.filter(g=>g.cel||g.sila>.004),this.socz.ustaw(o),l}korytarz(){for(let l of this.krazki)l.cel=0;if(!this.wyb||this.C.bezSocz||this.A.odd)return;let t=[],e=[0,0,0,0],i=this.K,s=this.A.E,r=Math.max(.2,this.skalaCel||i.skala),a=(l,c,h,u)=>{let p=s[l],g=Math.max(3,(h-c)/60,u/3/r);for(let d=c;d<=h+.01;d+=g)Pe(p,d,e),t.push({x:e[0],y:e[1],z:e[2],R0:u,r:e[3],zapas:e[3]+1.6})},o=he(Math.min(...i.wolne())*.085,30,74);for(let l of this.wyb.nry)a(l,0,s[l].dl,o);for(let l of this.wyb.gal)a(l,0,Math.min(s[l].dl,Math.max(30,s[l].dl*.55)),o*.62);for(;t.length>190;)for(let l=t.length-1;l>0;l-=2)t.splice(l,1);this.krazki.push({sila:0,cel:1,L:t})}traf(t,e,i,s){let r=this.K,a=this.A.E,o=this.oT||(this.oT=[0,0,0]),l=null,c=-1e9;for(let h of a){let u=h.nr,p=this.wz[u];if(p<.25||h.br||this.ukryte(u))continue;r.rzut(h.b[0],h.b[1],h.b[2],o);let g=r.f/Math.max(1,o[2]);if(o[2]<r.near||Math.hypot(o[0]-t,o[1]-e)>h.b[3]*g*1.05+i+6)continue;let d=0,y=0,f=0,m=1e9,_=0,z=0,S=0,v=h.dl*p;for(let k=0;k<h.n&&!(h.s[k]>v&&k);k++){if(r.rzut(h.P[3*k],h.P[3*k+1],h.P[3*k+2],o),k){let M=o[0]-d,E=o[1]-y,C=M*M+E*E,R=C>1e-6?he(((t-d)*M+(e-y)*E)/C,0,1):0,U=Math.hypot(d+M*R-t,y+E*R-e),G=f+(o[2]-f)*R,H=Math.max(1.2,h.r[k]*r.f/Math.max(1,G));U-H<m&&(m=U-H,_=h.s[k-1]+(h.s[k]-h.s[k-1])*R,z=G,S=h.r[k])}d=o[0],y=o[1],f=o[2]}if(m>i)continue;let w=Math.max(0,m),x=this.zaslon([t,e,z],S),b=-w*1.6-(x?7:0)-z*.02*(s||1)-(this.wyb&&this.przyg[u]>.6?6:0)+(h.rs<1.2?1.2:0);b>c&&(c=b,l={n:u,s:_,d:w,z,zasl:x})}if(this.A.odd&&!this.rozkl){let h=this.trafBryle(t,e);if(h&&(!l||!(l.d<=Math.min(5,i)&&(h.szklo||l.z<h.z+2.5)&&!(this.wyb&&this.rola[h.n]&&!this.rola[l.n]))))return h}return l}punktPod(t,e){let i=this.K,s=this.traf(t,e,26);if(this.ognT=!!s,s)return i.zEkranu(t,e,s.z);let r=this.gotGl?this.G.w_(t,e):1/0;return isFinite(r)||(r=i.D),i.m<1.6&&(r=i.D+(r-i.D)*Ti(1,1.6,i.m)),i.zEkranu(t,e,r)}osObrotu(){let t=this.K,e=[0,-92,t.cel[2]];if(t.m<1.35)return e;let[i,s]=t.srodekEkranu(),r=null,a=[0,0,0];if(this.wyb){let c=Math.min(...t.wolne())*.38;for(let h of this.wyb.nry){let u=this.A.E[h];for(let p=0;p<u.n;p+=2){t.rzut(u.P[3*p],u.P[3*p+1],u.P[3*p+2],a);let g=Math.hypot(a[0]-i,a[1]-s);g<c&&(c=g,r=[u.P[3*p],u.P[3*p+1],u.P[3*p+2]])}}}if(!r){let l=this.traf(i,s,Math.min(...t.wolne())*.13);this.ognT=!!l,l&&(Pe(this.A.E[l.n],l.s,this.q4||(this.q4=[0,0,0,0])),r=this.q4.slice(0,3))}if(!r){let l=this.gotGl?this.G.w_(i,s):1/0;r=isFinite(l)?t.zEkranu(i,s,l+12):t.cel.slice()}let o=Ti(1.35,2.2,t.m);return r.map((l,c)=>e[c]+(l-e[c])*o)}klik(t,e,i,s,r){e==="touch"&&this.najN>=0&&this.ustNaj(-1);let a=s&&s.closest&&s.closest(".a3d-n"),o=null,l=null,c=null,h=!a&&!this.rozkl?this.napisy.kropka(t[0],t[1],e==="touch"?14:7):null;if(a)o=a.dataset.id,l=a.dataset.str;else if(h)o=h.id,l=h.str;else if(c=this.rozkl?this.rozkl.traf(t[0],t[1],e==="touch"?18:8):this.traf(t[0],t[1],e==="touch"?22:8),c){let u=this.A.E[c.n];o=u.id,l=u.str}if(clearTimeout(this.tKlik),i){let u=this.punktPod(t[0],t[1]);this.K.lec({cel:u,skala:Math.min(Math.exp(this.K.granice()[1]),this.K.skala*2.4)},620);return}if(!o&&this.rozkl&&this.rozkl.cel){this.rozklad(null);return}if(o){if(this.na.wybor&&this.na.wybor(o,l,a?"podpis":"cialo")===!1)return;this.wybierz(o,{str:l,miejsce:this.miejsce(c,o,l)})}else{if(e==="touch"&&this.wyb&&!this.rozkl&&(r||this.traf(t[0],t[1],38)))return;this.tKlik=setTimeout(()=>{this.koniec||this.na.wybor&&this.na.wybor(null,null,"tlo")===!1||this.wybierz(null)},e==="touch"?0:330)}}miejsce(t,e,i){let s=t&&t.n,r=t&&t.s;if(!t){let l=this.napisy.m.get(e+"|"+i);if(!l||l.n==null)return null;s=l.n,r=l.s}let a=this.A.E[s];if(!a||a.pusta)return null;if(a.br){let l=3*he(Math.round(r||0),0,a.n-1);return{n:s,p:t&&t.pt?t.pt.slice():[a.P[l],a.P[l+1],a.P[l+2]],r:0}}if(!a.r||!(a.dl>0))return null;let o=[0,0,0,0];return Pe(a,he(r||0,0,a.dl),o),{n:s,p:o.slice(0,3),r:o[3]}}lupa(t,e){let i=this.lup;if(!t){if(!i)return;if(this.lup=null,i.e.remove(),this.ustNaj(-1),e&&i.n>=0){let g=this.A.E[i.n];if(this.na.wybor&&this.na.wybor(g.id,g.str,"lupa")===!1)return;this.wybierz(g.id,{str:g.str,miejsce:this.miejsce(i.t,g.id,g.str)})}return}if(this.rozkl||this.wejscie)return!1;if(!i){let g=document.createElement("div"),d=document.createElement("canvas"),y=document.createElement("b");g.className="a3d-lupa",g.append(d,y),this.el.append(g);let f=148,m=Math.min(3,window.devicePixelRatio||1);d.width=d.height=Math.round(f*m),i=this.lup={e:g,c:d,b:y,S:f,d:m,n:-1,x:0,y:0,k:2.3},this.dym.classList.remove("w")}i.x=t[0],i.y=t[1];let s=i.t=this.traf(t[0],t[1],13),r=s?s.n:-1;if(r!==i.n||!i.b.textContent){i.n=r,this.ustNaj(r,null);let g=r>=0?this.A.E[r]:null;i.b.textContent=g?this.napisy.zak&&this.napisy.zak(g.id,g.str)?"?":this.nazwa(g.id,g.str):"przesu\u0144 palec na naczynie",i.e.classList.toggle("jest",!!g)}let{W:a,H:o}=this.K,l=i.S,c=i.b.offsetWidth,h=t[1]-l-62>4,u=he(t[0]-l/2,6,a-l-6),p=h?t[1]-l-62:he(t[1]-l/2,6,o-l-40);return i.e.style.transform=`translate(${h?u:t[0]<a/2?Math.min(a-l-6,t[0]+58):Math.max(6,t[0]-l-58)}px,${p}px)`,this.brud=!0,this.zadanie(),!0}rysujLupe(){let t=this.lup,e=t.c.getContext("2d"),i=this.R.domElement,s=i.width/this.K.W,r=t.S/t.k,a=t.c.width;e.fillStyle=this.mNazwa==="dzien"?"#f6ecdd":"#1d1311",e.fillRect(0,0,a,a),e.imageSmoothingQuality="high",e.drawImage(i,(t.x-r/2)*s,(t.y-r/2)*s,r*s,r*s,0,0,a,a),e.strokeStyle=this.mNazwa==="dzien"?"#3d2b20":"#fff3e2",e.lineWidth=1.5*t.d,e.beginPath(),e.arc(a/2,a/2,7*t.d,0,7),e.stroke()}najazdNa(t,e){if(!t){this.ustNaj(-1),this.rozkl&&this.rozkl.najedz(-1);return}if(this.K.wRuchu())return;if(this.rozkl){let r=this.rozkl.traf(t[0],t[1],7);this.rozkl.najedz(r?r.k:-1),this.ustNaj(r?r.n:-1,null);return}let i=e&&e.target&&e.target.closest&&e.target.closest(".a3d-n"),s=-1;if(i){let r=ti(this.A,i.dataset.id,i.dataset.str,this.pl);s=r.nry.length?r.nry[0]:-1}else{let r=this.napisy.kropka(t[0],t[1],7),a=r&&ti(this.A,r.id,r.str,this.pl),o=a&&a.nry.length?{n:a.nry[0]}:this.traf(t[0],t[1],7);s=o?o.n:-1}this.ustNaj(s,i?null:t)}ustNaj(t,e){if(t!==this.najN){this.najN=t,this.A.odd&&(this.rosnie=!0);let i=t>=0?this.A.E[t]:null;this.najZ=i?new Set(ti(this.A,i.id,i.str,this.pl).nry):null,this.el.classList.toggle("nad",t>=0);let s=i?i.id+"|"+i.str:"";s!==this.najK&&(this.najK=s,this.na.najazd&&this.na.najazd(i?i.id:null,i?i.str:null)),this.zadanie()}if(t>=0&&e){let i=this.A.E[t],s=this.napisy.m.get(i.id+"|"+i.str),r=this.napisy.zak&&this.napisy.zak(i.id,i.str);if(s&&s.cel&&this.napisy.tryb===!0)this.dym.classList.remove("w");else{this.dym.textContent=r?"?":this.nazwa(i.id,i.str),this.dym.classList.add("w");let a=this.dym.offsetWidth;this.dym.style.transform=`translate(${he(e[0]+14,4,this.K.W-a-6)}px,${he(e[1]-34,4,this.K.H-34)}px)`}}else this.dym.classList.remove("w")}kadruj(t,e,i){let s=this.K,r=this.A.E,a=[0,0,0,0],o=[0,0,0],l=[],c=i&&!r[i.n].splot?[i.n]:t;s.licz(),s.kotP=null;let h=(nt,ot)=>{let xt=r[nt],yt=Math.max(2,Math.min(40,Math.ceil(ot/6)));for(let _t=0;_t<=yt;_t++)Pe(xt,ot*_t/yt,a),l.push([a[0],a[1],a[2],1])},u=0;for(let nt of c)h(nt,r[nt].dl),u=Math.max(u,r[nt].dl);let p=l.length;for(let nt of e)(c.includes(r[nt].rod)||!i)&&h(nt,Math.min(r[nt].dl,he(u*.12,4,22)));if(i)return this.kadrDotyk(l,i);let[g,d]=s.wolne(),y=Math.min(g,d),f=s.marC,m=(f.lewy+s.W-f.prawy)/2,_=(f.gora+s.H-f.dol)/2,z=Math.exp(s.granice()[1]),S=[0,0,0];for(let nt=0;nt<p;nt++)for(let ot=0;ot<3;ot++)S[ot]+=l[nt][ot]/p;s.rzut(S[0],S[1],S[2],o);let v=s.f/Math.max(1,o[2]),w=o[0]-m,x=o[1]-_,[b,k,M,E]=wc(l,s.R,s.U,S),C=Math.max(4,k-b,E-M),R=2*Math.max(.12,...t.map(nt=>r[nt].r[r[nt].r.length>>1])),[U,G]=this.C.widokSc||xc(this.A,t,l,r[t[0]],s.az),H=(nt,ot)=>[-Math.sin(nt)*Math.cos(ot),Math.cos(nt)*Math.cos(ot),-Math.sin(ot)],I=Math.PI/180,L=H(U*I,G*I),D=L[0]*s.F[0]+L[1]*s.F[1]+L[2]*s.F[2],W=0;for(let nt=0;nt<p;nt++)s.rzut(l[nt][0],l[nt][1],l[nt][2],o),Math.abs(o[0]-m)<g*.5&&Math.abs(o[1]-_)<d*.5&&W++;if(!s.lot&&W>=p*.85&&D>.4&&C*v<=.98*Math.max(g,d)&&(C*v>=.4*y||R*v>=7.5)&&R*v>=2)return this.posun(Ro(w,b,k,g,v,.3)-w,Ro(x,M,E,d,v,.3)-x,v);let O=U*I,K=G*I,J=[Math.cos(O),Math.sin(O),0],B=[-Math.sin(O)*Math.sin(K),Math.cos(O)*Math.sin(K),Math.cos(K)],[Q,it,dt,Y]=wc(l,J,B,S),ht=he(Math.min(.74*g/Math.max(6,it-Q),.74*d/Math.max(6,Y-dt),46/R),Math.min(s.calosc(),s.calosc(f)),z),Pt=(Q+it)/2,X=(dt+Y)/2;return this.skalaCel=ht,s.lec({az:U,el:G,cel:[0,1,2].map(nt=>S[nt]+J[nt]*Pt-B[nt]*X),skala:ht})}posun(t,e,i){let{R:s,U:r,cel:a,skala:o}=this.K,l=Math.hypot(t,e);return this.skalaCel=o,l<2?Promise.resolve(!0):this.K.lec({cel:a.map((c,h)=>c-(s[h]*t-r[h]*e)/i),skala:o},he(260+l*1.1,300,620))}kadrDotyk(t,e){let i=this.K,[s,r]=i.wolne(),a=Math.min(s,r),o=i.marC,l=e.p,c=[0,0,0];i.licz(),i.kotP=null,i.rzut(l[0],l[1],l[2],c);let h=c[0]-(o.lewy+i.W-o.prawy)/2,u=c[1]-(o.gora+i.H-o.dol)/2,p=i.f/Math.max(1,c[2]),{R:g,U:d}=i,[y,f,m,_]=wc(t,g,d,l),z=Math.max(4,f-y,_-m),S=e.r?2*Math.max(.12,e.r):0;if(S?(z*p>=.45*a||S*p>=7.5)&&S*p>=2.2:z*p>=.32*a)return this.posun(Ro(h,y,f,s,p,.25)-h,Ro(u,m,_,r,p,.25)-u,p);let v=this.skalaCel=Math.min(Math.max(i.skala,p,S?Math.min(.64*a/z,he(10+S,12,26)/S):.64*a/z,S?3.2/S:0),Math.max(Math.exp(i.granice()[1]),i.skala)),w=(k,M,E)=>{let C=(M-k)*v<=.9*E?.3:.2;return he(-(k+M)/2*v,-C*E,C*E)},x=w(y,f,s),b=w(m,_,r);return i.lec({cel:l.map((k,M)=>k-g[M]*x/v+d[M]*b/v),skala:v})}wybierz(t,{str:e,lot:i=!0,miejsce:s}={}){if(this.org&&t!=null&&!this.org.jest(t))return!1;if(clearTimeout(this.tKlik),this.okol=null,t==null)return this.wzS=null,this.odkS=null,this.czekaO=null,this.A.odd&&(this.tnij(null),this.scU=this.scP=this.scS=this.scOk=null,this.C.scenaO(null),this.mOst=null),this.wyb&&(this.rozkl&&this.rozklad(null),this.wyb=null,this.oczy(null),this.rola.fill(0),this.imp=null,this.drogaZero(),this.org&&this.roleOrg(),this.korytarz(),this.napisy.trzeba=!0,this.zadanie()),!0;if(this.A.odd)return this.wybierzO(t,{str:e,lot:i,miejsce:s});let r=ti(this.A,t,e,this.pl);if(!r.nry.length)return!1;if(this.wyb&&this.wyb.id===t&&this.wyb.str===r.str)return i&&this.kadruj(r.nry,this.wyb.gal,s),this.zadanie(),!0;this.rozkl&&this.rozklad(null);let a=this.A.E,o=new Set(r.nry),l=nn[t]?nn[t].gal.flatMap(m=>(this.A.poId.get(m)||[]).filter(_=>!a[_].cz)):[];if(!nn[t])for(let m of r.nry)for(let _ of a[m].dz)!o.has(_)&&(!a[_].plec||a[_].plec===this.pl)&&(!this.org||this.org.wid.has(_))&&l.push(_);let c=l.slice();for(let m=0;m<l.length&&l.length<900;m++)for(let _ of a[l[m]].dz)a[_].id===a[l[m]].id&&(a[_].p<=3||a[_].splot)&&(!this.org||this.org.wid.has(_))&&!o.has(_)&&(!a[_].plec||a[_].plec===this.pl)&&l.push(_);this.wzS||(this.wzS=this.wzC.slice(),this.lmS=Math.log(Math.max(.01,this.K.m))),this.oczy(t,r.str),this.rola.fill(0);for(let m of l)if(a[m].ciag)for(let _ of a[m].dz)a[_].ul>.94&&!o.has(_)&&(!a[_].plec||a[_].plec===this.pl)&&(this.rola[_]=6);let h=r.nry.reduce((m,_)=>a[_].cz<a[m].cz?_:m,r.nry[0]),u=er(this.A,h);for(let m of u)this.rola[m.nr]=2;a[h].rod>=0&&(this.rola[a[h].rod]=3);for(let m of l)this.rola[m]=4;for(let m of r.nry)this.rola[m]=5;for(let m of[...r.nry,...l])for(let _=a[m].rod,z=0;_>=0&&z<40&&!this.rola[_];_=a[_].rod,z++)this.rola[_]=8;this.org&&this.roleOrgW(r.nry);for(let m of this.C.tloN||[])for(let _ of this.A.poId.get(m)||[])(!this.rola[_]||this.rola[_]===8)&&(this.rola[_]=7);let p=[0,0,0,0];Pe(a[h],a[h].dl*.45,p),this.wyb={id:t,str:r.str,nry:r.nry,gal:l,gl:h,droga:u,srodek:s?s.p:p.slice(0,3)},this.drogaZero();let g=0;for(let m of u)this.rury.ust(m.nr,1,0,m.od),this.rury.ust(m.nr,1,1,m.do),g=m.od+m.do;let d=u[u.length-1].od,y=this.ukl==="z";for(let m of r.nry)m!==h&&(this.rury.ust(m,1,0,y?a[m].d0:d),y&&(g=Math.max(g,a[m].d0+a[m].dl)),this.rury.ust(m,1,1,a[m].dl));let f=g;for(let m of l)this.rury.ust(m,1,0,a[m].d0),this.rury.ust(m,1,1,a[m].dl),f=Math.max(f,a[m].d0+Math.min(a[m].dl,150));if(this.rury.wyslij(),this.imp=this.bez?null:{t:i?-350:0,T:he(900+f*1.15,1300,y?3e3:2600),razy:3,dl:f,blysk:y?this.blyski(u,t):null},this.skalaCel=null,i){let m=!s&&nn[t];if(m){let[_,z]=this.K.wolne();this.skalaCel=Math.min(_*.8/m.mm[0],z*.8/m.mm[1]),this.K.lec({az:m.widok[0],el:m.widok[1],cel:m.cel,skala:this.skalaCel})}else this.kadruj(r.nry,c,s)}return this.korytarz(),this.napisy.trzeba=!0,this.zadanie(),!0}blyski(t,e){let i=[[/^z-plucn/.test(e)?/^przedsionek-lewy/:/^przedsionek-prawy/,0,46]];return t.wrotna&&i.push([/^watroba/,this.A.wrotny.srodek,80]),i}oczy(t,e){if(this.A.odd||this.org)return;let i=!1;for(let s=t,r=0;s&&r<20;r++){if(/^(t-oczna|z-oczna-(gorna|dolna)|z-srodkowa-siatkowki)$/.test(s)){i=!0;break}s=this.A.D[s]&&this.A.D[s].od}this.C.narzadDla(t),this.C.scena(t,e||"S",t&&(this.A.D[t]||{}).r),i!==!!this.C.oczy&&(this.C.oczy=i,this.C.przelicz(),this.gotGl=!1)}drogaZero(){for(let t=0;t<this.N;t++)this.rury.ust(t,1,1,-1);this.rury.wyslij()}lotDo(t,e,i,s){let r=this.A.E,a=this.K,[o,l]=a.wolne(),c=[],h=[0,0,0,0],u=(I,L,D,W)=>{let O=r[I],K=Math.max(2,Math.min(24,Math.ceil((D-L)/8)));for(let J=0;J<=K;J++)Pe(O,L+(D-L)*J/K,h),c.push([h[0],h[1],h[2],W])},p=0;for(let I of t)u(I,0,r[I].dl,1),p=Math.max(p,r[I].dl);for(let I of e)u(I,0,Math.min(r[I].dl,Math.max(18,p*.3,p<70?Math.min(110,r[I].dl*.7):0)),.7);for(let I of this.C.kadrZ||[])for(let L of this.A.poId.get(I)||[])u(L,0,r[L].dl,.4);let g=r[t[0]],[d,y]=this.C.widokSc||xc(this.A,t,c,g,a.az),f=d*Math.PI/180,m=y*Math.PI/180,_=[Math.cos(f),Math.sin(f),0],z=[-Math.sin(f)*Math.sin(m),Math.cos(f)*Math.sin(m),Math.cos(m)],S=[-Math.sin(f)*Math.cos(m),Math.cos(f)*Math.cos(m),-Math.sin(m)],v=(I,L)=>I[0]*L[0]+I[1]*L[1]+I[2]*L[2],w=1e9,x=-1e9,b=1e9,k=-1e9,M=0;for(let I of c){let L=v(I,_),D=v(I,z);w=Math.min(w,L),x=Math.max(x,L),b=Math.min(b,D),k=Math.max(k,D),M+=v(I,S)/c.length}let E=(w+x)/2,C=(b+k)/2,R=[0,1,2].map(I=>_[I]*E+z[I]*C+S[I]*M),U=a.calosc(),G=Math.max(...t.map(I=>r[I].r[0])),H=he(Math.min(o*.6/Math.max(14,x-w),l*.66/Math.max(14,k-b),44/G,Math.min(o,l)/(62+1.15*Math.max(x-w,k-b)),this.C.kadrMin?Math.min(o,l*1.15)/this.C.kadrMin:1e9),U*1.02,Math.min(U*34,26));return this.skalaCel=H,a.lec({az:d,el:y,cel:R,skala:H},s)}lec(t,{czas:e,str:i}={}){if(this.koniecWejscia(),this.ognT=["klatka","brzuch","miednica"].includes(t),this.okol=typeof t=="string"&&On[t]?t:null,this.A.odd&&(this.mOst=null,this.scenaOkolicy(this.okol)),this.napisy.trzeba=!0,t==="calosc"||t==null)return this.K.lec({az:Math.abs(((this.K.az+180)%360+360)%360-180)<60?0:this.K.az,el:0,cel:_o.cel,skala:this.K.calosc()},e);let s=typeof t=="string"&&On[t];if(s){let[a,o]=this.K.wolne(),l=Math.min(a*.86/s[3],o*.88/s[4]);return this.K.lec({cel:s[0],az:s[1],el:s[2],skala:Math.max(l,this.K.calosc())},e)}let r=[].concat(t).flatMap(a=>ti(this.A,a,i,this.pl).nry);return r.length?this.A.odd?(this.lotDoO(r,[],e),Promise.resolve(!0)):this.lotDo(r,[],null,e):Promise.resolve(!1)}widok(t,{czas:e}={}){this.koniecWejscia();let i={przod:[0,0],tyl:[180,0],lewy:[90,0],prawy:[-90,0],gora:[null,80],dol:[null,-70]}[t];if(i)return this.K.lec({az:i[0]==null?this.K.az:i[0],el:i[1]},e??700)}obroc(t,e=0){this.koniecWejscia();let i=this.K,s=i.lot?i.lot.b:{az:i.az,el:i.elw,cel:i.cel,w:1/i.skala};return i.lec({az:s.az+t,el:he(s.el+e,-88,88),cel:s.cel.slice(),skala:1/s.w},420)}przybliz(t){this.koniecWejscia();let e=this.K,i=e.lot?e.lot.b:{az:e.az,el:e.elw,cel:e.cel,w:1/e.skala},[s,r]=e.granice();return e.lec({az:i.az,el:i.el,cel:i.cel.slice(),skala:he(t/i.w,Math.max(Math.exp(s),e.calosc()),Math.exp(r))},380)}warstwy(t){if(t){if(t.zyly>0&&this.odloz&&this.odloz.length){let e=this.odloz;this.odloz=null,this.wczytajPaczki(e,e[0].adres)}Object.assign(this.C.war,t),this.C.przelicz(),this.gotGl=!1,this.zadanie()}return{...this.C.war}}glebokosc(t){return t!=null&&(this.C.gl=he(t,0,1),this.C.przelicz(),this.gotGl=!1,this.zadanie()),this.C.gl}podswietl(t,{str:e}={}){this.zlC.fill(0);for(let i of t||[])for(let s of ti(this.A,i,e||this.wyb&&this.wyb.str,this.pl).nry)this.zlC[s]=1;this.rosnie=!0,this.napisy.trzeba=!0,this.zadanie()}podpisy(t=!0){this.napisy.tryb=t,this.napisy.odswiez(),this.napisy.trzeba=!0,this.zadanie()}zakryj(t){this.napisy.zak=t||null,this.napisy.odswiez(),this.napisy.trzeba=!0,this.zadanie()}rozwin(t=!0){this.rozw=!!t,this.zadanie()}async obok(t,e={}){if(!t||t===this.ukl)return this.ob2&&(this.ob2.cel=0,this.zadanie()),this.obNr=(this.obNr||0)+1,null;let i=this.obNr=(this.obNr||0)+1;if(this.ob2&&this.ob2.k===t)return this.ob2.cel=1,this.zadanie(),t;if(!this.zas.has(t)){let a=await e.dane;if(typeof a=="string"&&(a=await Po(a)),a=await ms(a),this.koniec||i!==this.obNr||!a||!Array.isArray(a.e))return null;this.zbuduj(t,a,e.drzewo)}let s=this.zas.get(t),r=s.A.E.length;for(let a=0;a<r;a++){for(let o of[0,2,3])s.rury.ust(a,0,o,0);s.rury.ust(a,0,1,1),s.rury.ust(a,1,1,-1),s.rury.ust(a,1,3,0)}return s.rury.wyslij(),this.ob2={k:t,z:s,wz:new Float32Array(r),jeden:new Float32Array(r).fill(1),zero:new Uint8Array(r),t:0,cel:1},this.barwy(this.mNazwa,this.mNazwa,0),this.zadanie(),t}krokObok(t){let e=this.ob2;if(!e)return!1;let i=!1,s=this.bez;if(e.t!==e.cel&&(e.t=s?e.cel:he(e.t+(e.cel?t/420:-t/300),0,1),i=!0,!e.t&&!e.cel))return this.ob2=null,this.brud=!0,!0;let{E:r,kolej:a}=e.z.A,o=Math.log(Math.max(.01,this.K.m)),l=s?1:1-Math.exp(-t/140),c=this.odsun(e.z.A,e.k),h=!1;for(let u of a){let p=r[u],g=p.m0<=0?1:he((o-.28-c[u]-p.l0)*p.lk,0,1);(p.plec&&p.plec!==this.pl||p.rod>=0&&g&&e.wz[p.rod]<p.ul-.02)&&(g=0),g=Math.fround(g);let d=e.wz[u];d!==g&&(d+=(g-d)*l,Math.abs(g-d)<.004&&(d=g),e.wz[u]=d,e.z.rury.ust(u,0,0,d*d*(3-2*d)),h=!0)}return h&&e.z.rury.wyslij(),i||h}plec(t){if(t){let e=t!==this.pl&&this.wyb?this.wyb:null;this.pl=t,this.C.plec=t,e&&(this.wyb=null,this.rozkl&&this.rozkladKoniec(),this.wybierz(e.id,{str:e.str})||this.wybierz(null)),this.C.przelicz(),this.gotGl=!1,this.napisy.trzeba=!0,this.zadanie()}return this.pl}motyw(t){return t&&t!==this.mNazwa&&this.ustMotyw(t),this.mNazwa}krec(t,e,i){this.koniecWejscia(),this.okol=null,this.K.krec(t,e,i)}pusc(){this.K.pusc()}margines(t,e,i){this.K.margines(t,!1,e,i),this.napisy.trzeba=!0,this.odnowR(),this.zadanie()}widoczne(){return this.napisy.lista.map(t=>({...t}))}zmianaListy(){this.listaZm=!0}kam(){let t=this.K;return{az:+(((t.az+180)%360+360)%360-180).toFixed(2),el:+t.elw.toFixed(2),skala:+t.skala.toFixed(4),powiekszenie:+t.m.toFixed(3),srodek:t.cel.map(e=>+e.toFixed(1)),okolica:this.okol||null,w_ruchu:t.wRuchu()}}stan(){return{uklad:this.org?"p":this.ukl,narzad:this.org?{id:this.org.id,u:this.org.u}:null,kamera:this.kam(),wybor:this.wyb?{id:this.wyb.id,str:this.wyb.str}:null,warstwy:{...this.C.war},glebokosc:this.C.gl,plec:this.pl,motyw:this.mNazwa,rozklad:!!(this.rozkl&&this.rozkl.cel),rozwin:this.rozw,podpisy:this.napisy.tryb,...this.kam()}}ustaw(t){if(!t)return;this.koniecWejscia(),t.motyw&&this.motyw(t.motyw),t.plec&&this.plec(t.plec),t.warstwy&&this.warstwy(t.warstwy),t.glebokosc!=null&&this.glebokosc(t.glebokosc),t.rozwin!=null&&this.rozwin(t.rozwin),t.podpisy!=null&&this.podpisy(t.podpisy),t.kamera&&(this.okol=null),t.wybor!==void 0&&this.wybierz(t.wybor&&t.wybor.id,{str:t.wybor&&t.wybor.str,lot:!1});let e=t.kamera;e&&this.K.lec({az:e.az,el:e.el,cel:e.srodek,skala:he((e.powiekszenie||1)*this.K.calosc(),...this.K.granice().map(Math.exp))},0),this.zadanie()}rozklad(t,e){if(t==null||t===!1)return this.rozkl&&this.rozkl.cel&&(this.rozkl.cel=0,this.rozkl.najedz(-1),this.wyb&&this.korytarz(),this.zglosR(!1),this.zadanie()),!0;if(this.A.odd&&!(this.A.poId.get(typeof t=="string"?t:(this.wyb||{}).id)||[]).some(i=>!this.A.E[i].br&&!this.A.E[i].lin&&!this.A.E[i].pier&&this.A.E[i].dz.length)||typeof t=="string"&&!(this.wyb&&this.wyb.id===t)&&!this.wybierz(t)||!this.wyb)return!1;if(this.rozkl){if(this.rozkl.wyb===this.wyb)return this.rozkl.cel=1,this.zglosR(!0),this.zadanie(),!0;this.rozkladKoniec()}this.opcR=e,this.rozkl=new ar(this,this.wyb,e);for(let i of this.rozkl.zbior)this.rury.ust(i,0,0,0);this.rury.wyslij();for(let i of this.krazki)i.cel=0;return this.imp=null,this.napisy.trzeba=!0,this.brud=!0,this.zglosR(!0),this.zadanie(),!0}zglosR(t){this.na.rozklad&&this.na.rozklad(t)}odnowR(){let t=this.rozkl;if(!t||!t.cel||t.wyb!==this.wyb)return;let e=t.t;t.zwolnij(),this.rozkl=new ar(this,this.wyb,this.opcR),this.rozkl.t=e;for(let i of this.rozkl.zbior)this.rury.ust(i,0,0,0);this.rury.wyslij(),this.brud=!0}rozkladKoniec(){let t=this.rozkl;if(this.rozkl=null,!!t){for(let e of t.zbior){let i=this.wz[e];this.rury.ust(e,0,0,i*i*(3-2*i))}this.rury.wyslij(),t.zwolnij(),this.napisy.trzeba=!0,this.brud=!0,this.zadanie()}}spij(t){this.sen=!!t,this.sen?(cancelAnimationFrame(this.raf),this.raf=0):(this.oN=null,this.brud=!0,this.zadanie())}zadanie(){this.praca=!0,!(this.raf||this.koniec||this.utr||this.sen)&&(this.raf=requestAnimationFrame(t=>this.klatka(t)))}klatka(t){if(this.raf=0,this.koniec||this.utr)return;let e=this.oN==null,i=e?16:Math.max(1,t-this.oN);this.oN=t;let s=Math.min(i,500),r=this.K;this.praca=!1;let a=this.krokWejscia(s)|this.krokMotywu(s),o=r.krok(s)|(r.pal.size&&r.gestem?1:0),l=r.m;(l!==this.mOst||this.odjechal()||this.rozw!==this.rwO||this.wyb!==this.wyO||this.pl!==this.plO||this.rosnie)&&(this.mOst=l,this.rwO=this.rozw,this.wyO=this.wyb,this.plO=this.pl,this.progi());let c=this.krokStanu(s);this.rosnie=c;let h=this.C.krok(s,this.bez),u=this.krokSoczewki(s)|this.krokCiecia(s),p=this.krokImpulsu(s)|this.krokObok(s),g=this.rozkl?this.rozkl.krok(s):!1,d=!!(o||c||h||u||p||g||a);(d||this.brud)&&(d&&e&&this.dprR&&this.ustDpr(Math.min(this.dprM,this.dprR)),d&&!e&&this.pomiar(i),this.rysuj()),(o||c||h||u)&&(this.gotGl=!1);let y=this.napisy.klatka(s,!!(o||c));this.listaZm&&(this.listaZm=!1,this.na.widoczne&&this.na.widoczne(this.widoczne())),this.na.kamera&&(o||!this.kamD)&&(this.kamD=!o,this.na.kamera(this.kam())),r.gestem=!1,d||y||this.praca?this.zadanie():this.cisza()}cisza(){this.na.kamera&&!this.kamD&&(this.kamD=!0,this.na.kamera(this.kam())),this.dpr!==this.dprM&&(this.ustDpr(this.dprM),this.rysuj()),this.czasy.length=0,this.oN=null,clearTimeout(this.tMas),this.tMas=setTimeout(()=>{if(this.koniec||this.raf||this.utr)return;let t=this.napisy,e=t.masSk;t.mas=null,t.maska(),t.masSk!==e&&(t.trzeba=!0,t.t=1e9,this.zadanie())},640),!this.gotGl&&!this.glT&&(this.glT=setTimeout(async()=>{if(this.glT=0,this.koniec||this.utr||this.raf)return;let t=await this.G.licz(this.R,this.C,this.K,this.socz);this.koniec||!t||this.raf||(this.gotGl=!0,this.napisy.trzeba=!0,this.napisy.t=1e9,this.zadanie())},40))}pomiar(t){let e=this.czasy;if(e.push(t),e.length<9)return;e.sort((s,r)=>s-r);let i=e[4];e.length=0,i>26&&this.dpr>.62?(this.dprR=Math.max(.6,this.dpr*(i>55?.62:.82)),this.ustDpr(this.dprR)):i<13&&this.dprR&&this.dprR<this.dprM&&(this.dprR=Math.min(this.dprM,this.dprR*1.12))}rysuj(){let{R:t,K:e,rury:i,C:s,socz:r}=this,a=i.u,o=this.dpr,l=e.W;this.brud=!1,this.klatek++,t.info.reset();{let u=this.mot.tlumA*(this.C.tlumK??1);this.tA=this.bez||this.tA==null?u:this.tA+(u-this.tA)*.12,a.uTlumA.value=this.tA}a.uPx.value=e.f*o,a.uGrub.value=(l<720?.95:1.1)*o,a.uObrys.value=(l<720?.85:.9)*o,i.matP.uniforms.uNad.value=11*o,a.uEkr.value.set(l*o,e.H*o),this.fr.setFromProjectionMatrix(this.mx.multiplyMatrices(e.kam.projectionMatrix,e.kam.matrixWorldInverse)),i.odsiej(this.fr,this.wz,this.wyrJest,this.przyg,e.skala*o*1.25),r.rysuj(t,e),s.odsiej(e,this.fr);let c=this.ustawCiecie();this.tlo.ustaw(e);let h=this.ob2&&this.ob2.t>.004&&!(this.rozkl&&this.rozkl.t>.9)?this.ob2:null;if(h){let u=h.z.rury.u;u.uPx.value=a.uPx.value,u.uGrub.value=a.uGrub.value,u.uObrys.value=a.uObrys.value,u.uEkr.value.copy(a.uEkr.value),u.uImpM.value=0,u.uTlumA.value=(this.wyb?.3:.56)*h.t,h.z.rury.odsiej(this.fr,h.wz,h.zero,h.jeden,e.skala*o*1.25)}t.clear(),t.render(this.tlo.scena,e.kam),t.render(s.pelne,e.kam),c&&(t.render(s.prz.scW,e.kam),t.render(s.prz.scP,e.kam)),h&&h.z.rury.tlum.visible&&t.render(h.z.s[1],e.kam),t.render(this.sD,e.kam),i.posw.visible&&t.render(this.sP,e.kam),t.render(this.sR,e.kam),i.tlum.visible&&t.render(this.sT,e.kam),s.jestSzklo&&t.render(s.szklo,e.kam),t.render(s.skora,e.kam),this.rozkl&&this.rozkl.rysuj(t),this.lup&&this.rysujLupe()}diag(){return{klatki:this.klatek,trojkaty:this.R.info.render.triangles,wywolania:this.R.info.render.calls,dpr:this.dpr,egz:this.N,rury:this.rury.nt,pierscieni:this.rury.pier,budowa_ms:this.czasBud,wierzch:this.rury.nv,cialo:this.C.trojkaty,praca:!!(this.raf||this.glT||this.laduje),wyrosle:this.wz.reduce((t,e)=>t+(e>.5),0)}}zamknij(){if(this.koniec)return;this.koniec=!0,cancelAnimationFrame(this.raf),this.rozkl&&(this.rozkl.zwolnij(),this.rozkl=null),clearTimeout(this.glT),clearTimeout(this.tMas),clearTimeout(this.tKlik),clearTimeout(this.tUtr),this.ob&&this.ob.disconnect(),document.removeEventListener("visibilitychange",this.fWid);let t=this.R.domElement;t.removeEventListener("webglcontextlost",this.fUtr),t.removeEventListener("webglcontextrestored",this.fWr),this.K.zwolnij();for(let e of this.zas.values())e.rury.zwolnij();this.socz.zwolnij(),this.C.zwolnij(),this.G.zwolnij(),this.tlo.zwolnij(),this.napisy.zwolnij(),this.dym.remove(),this.R.dispose(),this.R.forceContextLoss(),t.remove(),this.el.classList.remove("a3d","noc","dzien","nad","ciag")}};Object.assign(_s.prototype,ld,pd,yd);_s.prototype.le\u0107=_s.prototype.lec;async function Ax(n,t={}){let e=t.na||{};try{let i=await ms(typeof t.dane=="string"?await Po(t.dane):t.dane);if(!i||!Array.isArray(i.e))throw Object.assign(new Error("Brak danych naczy\u0144."),{kod:"dane"});let s=new _s(n,t,i);return s.laduje=!!t.cialo,s.wczytajCialo(t.cialo).finally(()=>{s.laduje=!1}),s}catch(i){throw e.blad&&e.blad(i),i}}return kd(Tx);})();
