/* Wzorzec atlasu układu nerwowego. three.js (MIT). Modele: patrz dane/LICENCJE.md */
(()=>{var Ph=0,Ll=1,Ih=2;var rr=1,Lh=2,gs=3,dn=0,$e=1,fn=2,Dn=0,di=1,Dl=2,Nl=3,Fl=4,Dh=5;var Fi=100,Nh=101,Fh=102,Uh=103,Oh=104,Bh=200,Vh=201,Gh=202,Hh=203,Ul=204,Ol=205,Wh=206,Xh=207,jh=208,qh=209,$h=210,Yh=211,Zh=212,Kh=213,Jh=214,so=0,ro=1,oo=2,rs=3,ao=4,lo=5,os=6,co=7,Bl=0,Qh=1,tu=2,Nn=0,Vl=1,Gl=2,Hl=3,Wl=4,Xl=5,jl=6,ql=7;var $l=300,Kn=301,fi=302,or=303,ar=304,ho=1e3,Rn=1001,uo=1002,ae=1003,Xo=1004;var Yl=1005;var Ne=1006,eu=1007;var Ui=1008;var on=1009,Zl=1010,Kl=1011,ys=1012,jo=1013,an=1014,Ge=1015,Mn=1016,qo=1017,$o=1018,Oi=1020,Jl=35902,Ql=35899,tc=1021,ec=1022,Ye=1023,Pn=1026,Fn=1027,nc=1028,Yo=1029,pi=1030,Zo=1031;var Ko=1033,lr=33776,cr=33777,hr=33778,ur=33779,Jo=35840,Qo=35841,ta=35842,ea=35843,na=36196,ia=37492,sa=37496,ra=37488,oa=37489,dr=37490,aa=37491,la=37808,ca=37809,ha=37810,ua=37811,da=37812,fa=37813,pa=37814,ma=37815,ga=37816,ya=37817,xa=37818,_a=37819,va=37820,wa=37821,Ma=36492,ba=36494,Sa=36495,Aa=36283,Ta=36284,fr=36285,Ea=36286;var Bs=2300,fo=2301,eo=2302,Cl=2303,zl=2400,Rl=2401,kl=2402;var nu=3200;var ic=0,iu=1,bn="",sn="srgb",Pi="srgb-linear",Vs="linear",se="srgb";var no=7680;var su=519,ru=512,ou=513,au=514,sc=515,lu=516,cu=517,rc=518,oc=519,hu=35044;var ac="300 es",hn=2e3,Gs=2001;function Kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Jd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jd.Float16Array=Float16Array);function Qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function as(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uu(){let i=as("canvas");return i.style.display="block",i}var th={},ls=null;function lc(...i){let t="THREE."+i.shift();ls?ls("log",t,...i):console.log(t,...i)}function du(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=du(i);let t="THREE."+i.shift();if(ls)ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=du(i);let t="THREE."+i.shift();if(ls)ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kn(...i){let t=i.join(" ");t in th||(th[t]=!0,Ft(...i))}function fu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pu={[so]:so,[oo]:os,[ao]:ao,[rs]:lo,[ro]:ro,[os]:oo,[co]:co,[lo]:rs},In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var el=Math.PI/180,po=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function tf(i,t){return(i%t+t)%t}function nl(i,t,e){return(1-e)*i+e*t}function Ca(i){return Math.pow(2,Math.floor(Math.log2(i)))}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],b=r[o+3];if(f!==b||c!==d||l!==p||h!==g){let y=c*d+l*p+h*g+f*b;y<0&&(d=-d,p=-p,g=-g,b=-b,y=-y);let u=1-a;if(y<.9995){let x=Math.acos(y),S=Math.sin(x);u=Math.sin(u*x)/S,a=Math.sin(a*x)/S,c=c*u+d*a,l=l*u+p*a,h=h*u+g*a,f=f*u+b*a}else{c=c*u+d*a,l=l*u+p*a,h=h*u+g*a,f=f*u+b*a;let x=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=x,l*=x,h*=x,f*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*p-l*d,t[e+1]=c*g+h*d+l*f-a*p,t[e+2]=l*g+h*p+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f+d*p*g;break;case"YZX":this._x=d*h*f+l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f-d*p*g;break;case"XZY":this._x=d*h*f-l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f+d*p*g;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new G,eh=new Ln,Wt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],b=s[0],y=s[3],u=s[6],x=s[1],S=s[4],M=s[7],_=s[2],w=s[5],m=s[8];return r[0]=o*b+a*x+c*_,r[3]=o*y+a*S+c*w,r[6]=o*u+a*M+c*m,r[1]=l*b+h*x+f*_,r[4]=l*y+h*S+f*w,r[7]=l*u+h*M+f*m,r[2]=d*b+p*x+g*_,r[5]=d*y+p*S+g*w,r[8]=d*u+p*M+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=f*b,t[1]=(s*l-h*n)*b,t[2]=(a*n-s*o)*b,t[3]=d*b,t[4]=(h*e-s*c)*b,t[5]=(s*r-a*e)*b,t[6]=p*b,t[7]=(n*c-l*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sl.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sl=new Wt,nh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){let i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bn?Vs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:t,whitePoint:n,transfer:Vs,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:se,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var Qt=sf();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wi,mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wi===void 0&&(Wi=as("canvas")),Wi.width=t.width,Wi.height=t.height;let s=Wi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Wi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=as("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rf=0,cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rl(s[o].image)):r.push(rl(s[o]))}else r=rl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var of=0,ol=new G,qe=class i extends In{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=Ne,o=Ui,a=Ye,c=on,l=i.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=pr(),this.name="",this.source=new cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ho:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ho:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=$l;qe.DEFAULT_ANISOTROPY=1;var me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],g=c[9],b=c[2],y=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-b)<.01&&Math.abs(g-y)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+b)<.1&&Math.abs(g+y)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(p+1)/2,_=(u+1)/2,w=(h+d)/4,m=(f+b)/4,v=(g+y)/4;return S>M&&S>_?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=m/n):M>_?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=v/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=m/r,s=v/r),this.set(n,s,r,e),this}let x=Math.sqrt((y-g)*(y-g)+(f-b)*(f-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(y-g)/x,this.y=(f-b)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},go=class extends In{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fe=class extends go{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hs=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,f,d,p,g,b,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,d,p,g,b,y)}set(t,e,n,s,r,o,a,c,l,h,f,d,p,g,b,y){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=b,u[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xi.setFromMatrixColumn(t,0).length(),r=1/Xi.setFromMatrixColumn(t,1).length(),o=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*f,g=a*h,b=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+g*l,e[5]=d-b*l,e[9]=-a*c,e[2]=b-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*f,g=l*h,b=l*f;e[0]=d+b*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=b+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*f,g=l*h,b=l*f;e[0]=d-b*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=b-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*f,g=a*h,b=a*f;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+b,e[1]=c*f,e[5]=b*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,g=a*c,b=a*l;e[0]=c*h,e[4]=b-d*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*f+g,e[10]=d-b*f}else if(t.order==="XZY"){let d=o*c,p=o*l,g=a*c,b=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+b,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=b*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(af,t,lf)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ei.crossVectors(n,en),ei.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ei.crossVectors(n,en)),ei.normalize(),Cr.crossVectors(en,ei),s[0]=ei.x,s[4]=Cr.x,s[8]=en.x,s[1]=ei.y,s[5]=Cr.y,s[9]=en.y,s[2]=ei.z,s[6]=Cr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],b=n[6],y=n[10],u=n[14],x=n[3],S=n[7],M=n[11],_=n[15],w=s[0],m=s[4],v=s[8],I=s[12],C=s[1],L=s[5],R=s[9],z=s[13],P=s[2],N=s[6],O=s[10],U=s[14],j=s[3],X=s[7],it=s[11],$=s[15];return r[0]=o*w+a*C+c*P+l*j,r[4]=o*m+a*L+c*N+l*X,r[8]=o*v+a*R+c*O+l*it,r[12]=o*I+a*z+c*U+l*$,r[1]=h*w+f*C+d*P+p*j,r[5]=h*m+f*L+d*N+p*X,r[9]=h*v+f*R+d*O+p*it,r[13]=h*I+f*z+d*U+p*$,r[2]=g*w+b*C+y*P+u*j,r[6]=g*m+b*L+y*N+u*X,r[10]=g*v+b*R+y*O+u*it,r[14]=g*I+b*z+y*U+u*$,r[3]=x*w+S*C+M*P+_*j,r[7]=x*m+S*L+M*N+_*X,r[11]=x*v+S*R+M*O+_*it,r[15]=x*I+S*z+M*U+_*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],p=t[14],g=t[3],b=t[7],y=t[11],u=t[15],x=c*p-l*d,S=a*p-l*f,M=a*d-c*f,_=o*p-l*h,w=o*d-c*h,m=o*f-a*h;return e*(b*x-y*S+u*M)-n*(g*x-y*_+u*w)+s*(g*S-b*_+u*m)-r*(g*M-b*w+y*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],p=t[11],g=t[12],b=t[13],y=t[14],u=t[15],x=e*a-n*o,S=e*c-s*o,M=e*l-r*o,_=n*c-s*a,w=n*l-r*a,m=s*l-r*c,v=h*b-f*g,I=h*y-d*g,C=h*u-p*g,L=f*y-d*b,R=f*u-p*b,z=d*u-p*y,P=x*z-S*R+M*L+_*C-w*I+m*v;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return t[0]=(a*z-c*R+l*L)*N,t[1]=(s*R-n*z-r*L)*N,t[2]=(b*m-y*w+u*_)*N,t[3]=(d*w-f*m-p*_)*N,t[4]=(c*C-o*z-l*I)*N,t[5]=(e*z-s*C+r*I)*N,t[6]=(y*M-g*m-u*S)*N,t[7]=(h*m-d*M+p*S)*N,t[8]=(o*R-a*C+l*v)*N,t[9]=(n*C-e*R-r*v)*N,t[10]=(g*w-b*M+u*x)*N,t[11]=(f*M-h*w-p*x)*N,t[12]=(a*I-o*L-c*v)*N,t[13]=(e*L-n*I+s*v)*N,t[14]=(b*S-g*_-y*x)*N,t[15]=(h*_-f*S+d*x)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,p=r*h,g=r*f,b=o*h,y=o*f,u=a*f,x=c*l,S=c*h,M=c*f,_=n.x,w=n.y,m=n.z;return s[0]=(1-(b+u))*_,s[1]=(p+M)*_,s[2]=(g-S)*_,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(d+u))*w,s[6]=(y+x)*w,s[7]=0,s[8]=(g+S)*m,s[9]=(y-x)*m,s[10]=(1-(d+b))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Xi.set(s[0],s[1],s[2]).length(),a=Xi.set(s[4],s[5],s[6]).length(),c=Xi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mn.copy(this);let l=1/o,h=1/a,f=1/c;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=f,mn.elements[9]*=f,mn.elements[10]*=f,e.setFromRotationMatrix(mn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=hn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),g,b;if(c)g=r/(o-r),b=o*r/(o-r);else if(a===hn)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Gs)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),g,b;if(c)g=1/(o-r),b=o/(o-r);else if(a===hn)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===Gs)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xi=new G,mn=new xe,af=new G(0,0,0),lf=new G(1,1,1),ei=new G,Cr=new G,en=new G,sh=new xe,rh=new Ln,ri=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cf=0,oh=new G,ji=new Ln,Xn=new xe,zr=new G,Is=new G,hf=new G,uf=new Ln,ah=new G(1,0,0),lh=new G(0,1,0),ch=new G(0,0,1),hh={type:"added"},df={type:"removed"},qi={type:"childadded",child:null},al={type:"childremoved",child:null},ll=!0,cl=!0,vn=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new ri,n=new Ln,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Wt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=ll,this.matrixWorldAutoUpdate=cl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(ah,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return oh.copy(t).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ah,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Is,zr,this.up):Xn.lookAt(zr,Is,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Xn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),qi.child=t,this.dispatchEvent(qi),qi.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(df),al.child=t,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ll}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ll=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cl=t}};vn.DEFAULT_UP=new G(0,1,0);var Le=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ff={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let b of t.hand.values()){let y=e.getJointPose(b,n),u=this._getHandJoint(l,b);y!==null&&(u.matrix.fromArray(y.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=y.radius),u.visible=y!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ff)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},Ei={h:0,s:0,l:0};function hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=tf(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hl(o,r,t+1/3),this.g=hl(o,r,t),this.b=hl(o,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Qt.workingToColorSpace(Ve.copy(this),t),Math.round($t(Ve.r*255,0,255))*65536+Math.round($t(Ve.g*255,0,255))*256+Math.round($t(Ve.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=sn){Qt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+e,gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gn),t.getHSL(Ei),gn.s===0&&(gn.h=Ei.h),Ei.s===0&&(Ei.h=gn.h);let n=nl(gn.h,Ei.h,e),s=nl(gn.s,Ei.s,e),r=nl(gn.l,Ei.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Ot;Ot.NAMES=mu;var Ii=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yn=new G,jn=new G,ul=new G,qn=new G,$i=new G,Yi=new G,uh=new G,dl=new G,fl=new G,pl=new G,ml=new me,gl=new me,yl=new me,Xs=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),jn.subVectors(n,e),ul.subVectors(t,e);let o=yn.dot(yn),a=yn.dot(jn),c=yn.dot(ul),l=jn.dot(jn),h=jn.dot(ul),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ml.setScalar(0),gl.setScalar(0),yl.setScalar(0),ml.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,n),yl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ml,r.x),o.addScaledVector(gl,r.y),o.addScaledVector(yl,r.z),o}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),jn.subVectors(t,e),yn.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),yn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;$i.subVectors(s,n),Yi.subVectors(r,n),dl.subVectors(t,n);let c=$i.dot(dl),l=Yi.dot(dl);if(c<=0&&l<=0)return e.copy(n);fl.subVectors(t,s);let h=$i.dot(fl),f=Yi.dot(fl);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector($i,o);pl.subVectors(t,r);let p=$i.dot(pl),g=Yi.dot(pl);if(g>=0&&p<=g)return e.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Yi,a);let y=h*g-p*f;if(y<=0&&f-h>=0&&p-g>=0)return uh.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(uh,a);let u=1/(y+b+d);return o=b*u,a=d*u,e.copy(n).addScaledVector($i,o).addScaledVector(Yi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ls),kr.subVectors(this.max,Ls),Zi.subVectors(t.a,Ls),Ki.subVectors(t.b,Ls),Ji.subVectors(t.c,Ls),!xl(pf,Zi,Ki,Ji,kr)))return!1;ni.subVectors(Ki,Zi),ii.subVectors(Ji,Ki),Ci.subVectors(Zi,Ji);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Ci.z,Ci.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Ci.z,0,-Ci.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Ci.y,Ci.x,0];return xl(e,Zi,Ki,Ji,kr)?(Pr.crossVectors(ni,ii),e=[Pr.x,Pr.y,Pr.z],xl(e,Zi,Ki,Ji,kr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new G,new G,new G,new G,new G,new G,new G,new G],xn=new G,Rr=new oi,Zi=new G,Ki=new G,Ji=new G,ni=new G,ii=new G,Ci=new G,Ls=new G,kr=new G,Pr=new G,zi=new G,pf=[1,0,0,0,1,0,0,0,1];function xl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zi.fromArray(i,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),c=t.dot(zi),l=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Te=new G,Ir=new kt,mf=0,Yt=class extends In{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=Ge,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ir.fromBufferAttribute(this,e),Ir.applyMatrix3(t),this.setXY(e,Ir.x,Ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.array)}};var js=class extends Yt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qs=class extends Yt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var De=class extends Yt{constructor(t,e,n){super(new Float32Array(t),e,n)}},gf=new oi,Ds=new G,_l=new G,Li=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);let e=Ds.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(_l)),this.expandByPoint(Ds.copy(t.center).sub(_l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yf=0,cn=new xe,vl=new vn,Qi=new G,nn=new oi,Ns=new oi,Cn=new G,Lr=new G,Dr=new G,_e=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kd(t)?qs:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lr.addVectors(this.boundingBox.min,nn.min),Dr.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Lr),this.boundingBox.expandByPoint(Dr)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Lr.addVectors(nn.min,Ns.min),Dr.addVectors(nn.max,Ns.max),nn.expandByPoint(Lr),nn.expandByPoint(Dr)):(nn.expandByPoint(Ns.min),nn.expandByPoint(Ns.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Cn.fromBufferAttribute(a,l),c&&(Qi.fromBufferAttribute(t,l),Cn.add(Qi)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new G,c[I]=new G;let h=new G,f=new G,d=new G,p=new kt,g=new kt,b=new kt,y=new G,u=new G;function x(I,C,L){l[I]=l[C]=l[L]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),b.fromBufferAttribute(r,L),f.sub(h),d.sub(h),g.sub(p),b.sub(p);let R=1/(g.x*b.y-b.x*g.y);isFinite(R)&&(y.copy(f).multiplyScalar(b.y).addScaledVector(d,-g.y).multiplyScalar(R),u.copy(d).multiplyScalar(g.x).addScaledVector(f,-b.x).multiplyScalar(R),a[I].add(y),a[C].add(y),a[L].add(y),c[I].add(u),c[C].add(u),c[L].add(u))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,C=S.length;I<C;++I){let L=S[I],R=L.start,z=L.count;for(let P=R,N=Math.min(t.count,R+z);P<N;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new G,_=new G,w=new G,m=new G;function v(I){w.fromBufferAttribute(s,I),m.copy(w);let C=a[I];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),_.crossVectors(m,C);let R=_.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,R)}for(let I=0,C=n.count;I<C;++I)l[I]&&v(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,f=new G;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),b=t.getX(d+1),y=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,y),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,y),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let b=0,y=c.length;b<y;b++){a.isInterleavedBufferAttribute?p=c[b]*a.data.stride+a.offset:p=c[b]*h;for(let u=0;u<h;u++)d[g++]=l[p++]}return new Yt(d,h,f)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wl=new G,xf=new G,_f=new Wt,_n=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wl.subVectors(n,e).cross(xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_f.getNormalMatrix(t),s=this.coplanarPoint(wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vf=0,ai=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=di,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Ol,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yn=new G,Ml=new G,Nr=new G,Fr=new G,$s=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ml.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),Fr.copy(this.origin).sub(Ml);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Nr),a=Fr.dot(this.direction),c=-Fr.dot(Nr),l=Fr.lengthSq(),h=Math.abs(1-o*o),f,d,p,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let b=1/h;f*=b,d*=b,p=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ml).addScaledVector(Nr,d),p}intersectSphere(t,e){if(t.radius<0)return null;Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,p=t.z-o.z,g=e.x-o.x,b=e.y-o.y,y=e.z-o.z,u=n.x-o.x,x=n.y-o.y,S=n.z-o.z,M=Math.abs(c),_=Math.abs(l),w=Math.abs(h),m,v,I,C,L,R,z,P,N,O,U,j;if(M>=_&&M>=w?(I=c,R=f,N=g,j=u,c>=0?(m=l,v=h,C=d,L=p,z=b,P=y,O=x,U=S):(m=h,v=l,C=p,L=d,z=y,P=b,O=S,U=x)):_>=w?(I=l,R=d,N=b,j=x,l>=0?(m=h,v=c,C=p,L=f,z=y,P=g,O=S,U=u):(m=c,v=h,C=f,L=p,z=g,P=y,O=u,U=S)):(I=h,R=p,N=y,j=S,h>=0?(m=c,v=l,C=f,L=d,z=g,P=b,O=u,U=x):(m=l,v=c,C=d,L=f,z=b,P=g,O=x,U=u)),I===0)return null;let X=m/I,it=v/I,$=1/I,st=C-X*R,pt=L-it*R,V=z-X*N,ut=P-it*N,ct=O-X*j,ft=U-it*j,ht=ct*ut-ft*V,vt=st*ft-pt*ct,Gt=V*pt-ut*st;if(s){if(ht<0||vt<0||Gt<0)return null}else if((ht<0||vt<0||Gt<0)&&(ht>0||vt>0||Gt>0))return null;let Et=ht+vt+Gt;if(Et===0)return null;let Ht=$*(ht*R+vt*N+Gt*j);return(Et>0?Ht<0:Ht>0)?null:this.at(Ht/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xo=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dh=new xe,Ri=new $s,Ur=new Li,fh=new G,Or=new G,Br=new G,Vr=new G,ph=new G,mh=new G,gh=new G,Gr=new kt,Hr=new kt,Wr=new kt,bl=new me,Xr=new me,yh=new G,jr=new G,we=class extends vn{constructor(t=new _e,e=new xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Xr.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(bl.fromBufferAttribute(o[l],e),a?Xr.addScaledVector(bl,f):Xr.addScaledVector(bl.sub(n),f))}n.add(Xr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(Ur.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Ur,fh)===null||Ri.origin.distanceToSquared(fh)>(t.far-t.near)**2))&&(dh.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(dh),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let y=d[g],u=o[y.materialIndex],x=Math.max(y.start,p.start),S=Math.min(a.count,Math.min(y.start+y.count,p.start+p.count));for(let M=x,_=S;M<_;M+=3){let w=a.getX(M),m=a.getX(M+1),v=a.getX(M+2);s=qr(this,u,t,n,l,h,f,w,m,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let y=g,u=b;y<u;y+=3){let x=a.getX(y),S=a.getX(y+1),M=a.getX(y+2);s=qr(this,o,t,n,l,h,f,x,S,M),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let y=d[g],u=o[y.materialIndex],x=Math.max(y.start,p.start),S=Math.min(c.count,Math.min(y.start+y.count,p.start+p.count));for(let M=x,_=S;M<_;M+=3){let w=M,m=M+1,v=M+2;s=qr(this,u,t,n,l,h,f,w,m,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let y=g,u=b;y<u;y+=3){let x=y,S=y+1,M=y+2;s=qr(this,o,t,n,l,h,f,x,S,M),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function wf(i,t,e,n,s,r,o,a){let c;if(t.side===$e?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===dn,a),c===null)return null;jr.copy(a),jr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(jr);return l<e.near||l>e.far?null:{distance:l,point:jr.clone(),object:i}}function qr(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Or),i.getVertexAttribute("position",c,Br),i.getVertexAttribute("position",l,Vr);let h=wf(i,t,e,n,Or,Br,Vr,yh);if(h){let f=new G;Xs.getBarycoord(yh,Or,Br,Vr,f),s&&(i.getVertexAttribute("uv",a,Gr),i.getVertexAttribute("uv",c,Hr),i.getVertexAttribute("uv",l,Wr),h.uv=new kt().addScaledVector(Gr,f.x).addScaledVector(Hr,f.y).addScaledVector(Wr,f.z)),r&&(i.getVertexAttribute("uv1",a,Gr),i.getVertexAttribute("uv1",c,Hr),i.getVertexAttribute("uv1",l,Wr),h.uv1=new kt().addScaledVector(Gr,f.x).addScaledVector(Hr,f.y).addScaledVector(Wr,f.z)),o&&(i.getVertexAttribute("normal",a,ph),i.getVertexAttribute("normal",c,mh),i.getVertexAttribute("normal",l,gh),h.normal=new G().addScaledVector(ph,f.x).addScaledVector(mh,f.y).addScaledVector(gh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new G,materialIndex:0};Xs.getNormal(Or,Br,Vr,d.normal),h.face=d,h.barycoord=f}return h}var li=class extends qe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ae,h=ae,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=new Li,Mf=new kt(.5,.5),$r=new G,Di=class{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,o=new _n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],p=r[7],g=r[8],b=r[9],y=r[10],u=r[11],x=r[12],S=r[13],M=r[14],_=r[15];if(s[0].setComponents(l-o,p-h,u-g,_-x).normalize(),s[1].setComponents(l+o,p+h,u+g,_+x).normalize(),s[2].setComponents(l+a,p+f,u+b,_+S).normalize(),s[3].setComponents(l-a,p-f,u-b,_-S).normalize(),n)s[4].setComponents(c,d,y,M).normalize(),s[5].setComponents(l-c,p-d,u-y,_-M).normalize();else if(s[4].setComponents(l-c,p-d,u-y,_-M).normalize(),e===hn)s[5].setComponents(l+c,p+d,u+y,_+M).normalize();else if(e===Gs)s[5].setComponents(c,d,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);let e=Mf.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xh=new xe,_o=class i{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var us=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},vo=new G,wo=new G,_h=new xe,Fs=new $s,Yr=new Li,Sl=new G,vh=new G,Mo=class extends vn{constructor(t=new _e,e=new us){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)vo.fromBufferAttribute(e,s-1),wo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=vo.distanceTo(wo);t.setAttribute("lineDistance",new De(n,1))}else Ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;_h.copy(s).invert(),Fs.copy(t.ray).applyMatrix4(_h);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let b=p,y=g-1;b<y;b+=l){let u=h.getX(b),x=h.getX(b+1),S=Zr(this,t,Fs,c,u,x,b);S&&e.push(S)}if(this.isLineLoop){let b=h.getX(g-1),y=h.getX(p),u=Zr(this,t,Fs,c,b,y,g-1);u&&e.push(u)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let b=p,y=g-1;b<y;b+=l){let u=Zr(this,t,Fs,c,b,b+1,b);u&&e.push(u)}if(this.isLineLoop){let b=Zr(this,t,Fs,c,g-1,p,g-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zr(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(vo.fromBufferAttribute(a,s),wo.fromBufferAttribute(a,r),e.distanceSqToSegment(vo,wo,Sl,vh)>n)return;Sl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Sl);if(!(l<t.near||l>t.far))return{distance:l,point:vh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var wh=new G,Mh=new G,Ys=class extends Mo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)wh.fromBufferAttribute(e,s),Mh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wh.distanceTo(Mh);t.setAttribute("lineDistance",new De(n,1))}else Ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zs=class extends qe{constructor(t=[],e=Kn,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var wn=class extends qe{constructor(t,e,n=an,s,r,o,a=ae,c=ae,l,h=Pn,f=1){if(h!==Pn&&h!==Fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ks=class extends wn{constructor(t,e=an,n=Kn,s,r,o=ae,a=ae,c,l=Pn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Js=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ds=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2));function g(b,y,u,x,S,M,_,w,m,v,I){let C=M/m,L=_/v,R=M/2,z=_/2,P=w/2,N=m+1,O=v+1,U=0,j=0,X=new G;for(let it=0;it<O;it++){let $=it*L-z;for(let st=0;st<N;st++){let pt=st*C-R;X[b]=pt*x,X[y]=$*S,X[u]=P,l.push(X.x,X.y,X.z),X[b]=0,X[y]=0,X[u]=w>0?1:-1,h.push(X.x,X.y,X.z),f.push(st/m),f.push(1-it/v),U+=1}}for(let it=0;it<v;it++)for(let $=0;$<m;$++){let st=d+$+N*it,pt=d+$+N*(it+1),V=d+($+1)+N*(it+1),ut=d+($+1)+N*it;c.push(st,pt,ut),c.push(pt,V,ut),j+=6}a.addGroup(p,j,I),p+=j,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new kt:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],o=[],a=new G,c=new xe;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($t(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos($t(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*f+this.aX,l=d*f+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bo=class extends Qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var bh=new G,Sh=new G,Al=new hc,Tl=new hc,El=new hc,fs=class extends un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Sh.subVectors(s[0],s[1]).add(s[0]),l=Sh);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),b=Math.pow(f.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(h),p);b<1e-4&&(b=1),g<1e-4&&(g=b),y<1e-4&&(y=b),Al.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,b,y),Tl.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,b,y),El.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,b,y)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Tl.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),El.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Al.calc(c),Tl.calc(c),El.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ah(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function bf(i,t){let e=1-i;return e*e*t}function Sf(i,t){return 2*(1-i)*i*t}function Af(i,t){return i*i*t}function Us(i,t,e,n){return bf(i,t)+Sf(i,e)+Af(i,n)}function Tf(i,t){let e=1-i;return e*e*e*t}function Ef(i,t){let e=1-i;return 3*e*e*i*t}function Cf(i,t){return 3*(1-i)*i*i*t}function zf(i,t){return i*i*i*t}function Os(i,t,e,n,s){return Tf(i,t)+Ef(i,e)+Cf(i,n)+zf(i,s)}var So=class extends un{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Os(t,s.x,r.x,o.x,a.x),Os(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends un{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Os(t,s.x,r.x,o.x,a.x),Os(t,s.y,r.y,o.y,a.y),Os(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends un{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends un{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends un{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(t,s.x,r.x,o.x),Us(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tr=class extends un{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(t,s.x,r.x,o.x),Us(t,s.y,r.y,o.y),Us(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Ah(a,c.x,l.x,h.x,f.x),Ah(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},Rf=Object.freeze({__proto__:null,ArcCurve:bo,CatmullRomCurve3:fs,CubicBezierCurve:So,CubicBezierCurve3:Ao,EllipseCurve:Qs,LineCurve:To,LineCurve3:Eo,QuadraticBezierCurve:Co,QuadraticBezierCurve3:tr,SplineCurve:zo});var Ni=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,p=[],g=[],b=[],y=[];for(let u=0;u<h;u++){let x=u*d-o;for(let S=0;S<l;S++){let M=S*f-r;g.push(M,-x,0),b.push(0,0,1),y.push(S/a),y.push(1-u/c)}}for(let u=0;u<c;u++)for(let x=0;x<a;x++){let S=x+l*u,M=x+l*(u+1),_=x+1+l*(u+1),w=x+1+l*u;p.push(S,M,w),p.push(M,_,w)}this.setIndex(p),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(b,3)),this.setAttribute("uv",new De(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var er=class i extends _e{constructor(t=new tr(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,c=new G,l=new kt,h=new G,f=[],d=[],p=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(p,2));function b(){for(let S=0;S<e;S++)y(S);y(r===!1?e:0),x(),u()}function y(S){h=t.getPointAt(S/e,h);let M=o.normals[S],_=o.binormals[S];for(let w=0;w<=s;w++){let m=w/s*Math.PI*2,v=Math.sin(m),I=-Math.cos(m);c.x=I*M.x+v*_.x,c.y=I*M.y+v*_.y,c.z=I*M.z+v*_.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){let _=(s+1)*(S-1)+(M-1),w=(s+1)*S+(M-1),m=(s+1)*S+M,v=(s+1)*(S-1)+M;g.push(_,w,v),g.push(w,m,v)}}function x(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)l.x=S/e,l.y=M/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Rf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Bi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Th(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Th(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Bi(i[e]);for(let s in n)t[s]=n[s]}return t}function Th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var gu={clone:Bi,merge:He},Pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,If=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pf,this.fragmentShader=If,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bi(t.uniforms),this.uniformsGroups=kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ro=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ko=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Po=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Io=class extends ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rl:r=t,a=2*e-n;break;case kl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rl:o=t,c=2*n-e;break;case kl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),b=g*g,y=b*g,u=-d*y+2*d*b-d*g,x=(1+d)*y+(-1.5-2*d)*b+(-.5+d)*g+1,S=(-1-p)*y+(1.5+p)*b+.5*g,M=p*y-p*b;for(let _=0;_!==a;++_)r[_]=u*o[h+_]+x*o[l+_]+S*o[c+_]+M*o[f+_];return r}},Lo=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},Do=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},No=class extends ci{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),b=1-g;for(let y=0;y!==a;++y)r[y]=o[l+y]*b+o[c+y]*g;return r}let d=a*2,p=t-1;for(let g=0;g!==a;++g){let b=o[l+g],y=o[c+g],u=p*d+g*2,x=f[u],S=f[u+1],M=t*d+g*2,_=h[M],w=h[M+1],m=Df(n,e,x,_,s);r[g]=yu(m,b,S,w,y)}return r}};function yu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Df(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=yu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Lf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ts(e,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ts(t.times,Array),values:ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Kr(t.settings)&&(n.settings={inTangents:ts(t.settings.inTangents,Array),outTangents:ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new No(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case fo:e=this.InterpolantFactoryMethodLinear;break;case eo:e=this.InterpolantFactoryMethodSmooth;break;case Cl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Kr(this.settings)&&(Eh(this.settings.inTangents,t),Eh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Kr(this.settings)&&(Ch(this.settings.inTangents,t),Ch(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ut("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ut("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Qd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ut("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===eo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let b=e[f+g];if(b!==e[d+g]||b!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ch(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=fo;var hi=class extends rn{constructor(t,e,n){super(t,e,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Bs;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};Fo.prototype.ValueTypeName="color";var Uo=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="number";var Oo=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},nr=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends rn{constructor(t,e,n){super(t,e,n)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Bs;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="vector";var io={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(zh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!zh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Vo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xu=new Vo,ps=class{constructor(t){this.manager=t!==void 0?t:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var es=new WeakMap,Go=class extends ps{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=io.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=es.get(o);f===void 0&&(f=[],es.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=as("img");function c(){h(),e&&e(this);let f=es.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}es.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),io.remove(`image:${t}`);let d=es.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(f)}es.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),io.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ir=class extends ps{constructor(t){super(t)}load(t,e,n,s){let r=new qe,o=new Go(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Jr=new G,Qr=new Ln,zn=new G,sr=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jr,Qr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,Qr,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Jr,Qr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,Qr,zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},si=new G,Rh=new kt,kh=new kt,je=class extends sr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return po*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Rh,kh),e.subVectors(kh,Rh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(el*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ho=class extends sr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ns=-90,is=1,ms=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(ns,is,t,e);s.layers=this.layers,this.add(s);let r=new je(ns,is,t,e);r.layers=this.layers,this.add(r);let o=new je(ns,is,t,e);o.layers=this.layers,this.add(o);let a=new je(ns,is,t,e);a.layers=this.layers,this.add(a);let c=new je(ns,is,t,e);c.layers=this.layers,this.add(c);let l=new je(ns,is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wo=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dc="\\[\\]\\.:\\/",Nf=new RegExp("["+dc+"]","g"),fc="[^"+dc+"]",Ff="[^"+dc.replace("\\.","")+"]",Uf=/((?:WC+[\/:])*)/.source.replace("WC",fc),Of=/(WCOD+)?/.source.replace("WCOD",Ff),Bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),Vf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),Gf=new RegExp("^"+Uf+Of+Bf+Vf+"$"),Hf=["material","materials","bones","map"],to=["__proto__","constructor","prototype"],Pl=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nf,"")}static parseTrackName(t){let e=Gf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(to.includes(n)||to.includes(e.objectIndex)||to.includes(s)||to.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Pl;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wx=new Float32Array(1);var Il=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function pc(i,t,e,n){let s=Wf(n);switch(e){case tc:return i*t;case nc:return i*t/s.components*s.byteLength;case Yo:return i*t/s.components*s.byteLength;case pi:return i*t*2/s.components*s.byteLength;case Zo:return i*t*2/s.components*s.byteLength;case ec:return i*t*3/s.components*s.byteLength;case Ye:return i*t*4/s.components*s.byteLength;case Ko:return i*t*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:case ea:return Math.max(i,16)*Math.max(t,8)/4;case Jo:case ta:return Math.max(i,8)*Math.max(t,8)/2;case na:case ia:case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case dr:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ma:case ba:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Aa:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fr:case Ea:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wf(i){switch(i){case on:case Zl:return{byteLength:1,components:1};case ys:case Kl:case Mn:return{byteLength:2,components:1};case qo:case $o:return{byteLength:2,components:4};case an:case jo:case Ge:return{byteLength:4,components:1};case Jl:case Ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jf(i){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,f),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let f=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let p=0;for(let g=1;g<d.length;g++){let b=d[p],y=d[g];y.start<=b.start+b.count+1?b.count=Math.max(b.count,y.start+y.count-b.start):(++p,d[p]=y)}d.length=p+1;for(let g=0,b=d.length;g<b;g++){let y=d[g];i.bufferSubData(h,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$f=`#ifdef USE_ALPHAHASH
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
#endif`,Yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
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
#endif`,tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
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
#endif`,np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gp=`#define PI 3.141592653589793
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
} // validated`,yp=`vec3 transformedNormal = objectNormal;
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
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ANISOTROPY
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
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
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
#endif`,Wp=`uniform sampler2D dfgLUT;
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
}`,Xp=`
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$p=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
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
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`#ifdef USE_MORPHTARGETS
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
#endif`,cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mm=`#ifdef USE_NORMALMAP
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
#endif`,gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qm=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform float backgroundBlurriness;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Qm=`#if DEPTH_PACKING == 3200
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
}`,tg=`#define DISTANCE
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
}`,eg=`#define DISTANCE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`uniform float scale;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#define LAMBERT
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
}`,cg=`#define LAMBERT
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
}`,hg=`#define MATCAP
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
}`,ug=`#define MATCAP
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
}`,dg=`#define NORMAL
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
}`,fg=`#define NORMAL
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
}`,pg=`#define PHONG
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
}`,mg=`#define PHONG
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
}`,gg=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,xg=`#define TOON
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
}`,_g=`#define TOON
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
}`,vg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,bg=`uniform vec3 color;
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
}`,Sg=`uniform float rotation;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:qf,alphahash_pars_fragment:$f,alphamap_fragment:Yf,alphamap_pars_fragment:Zf,alphatest_fragment:Kf,alphatest_pars_fragment:Jf,aomap_fragment:Qf,aomap_pars_fragment:tp,batching_pars_vertex:ep,batching_vertex:np,begin_vertex:ip,beginnormal_vertex:sp,bsdfs:rp,iridescence_fragment:op,bumpmap_pars_fragment:ap,clipping_planes_fragment:lp,clipping_planes_pars_fragment:cp,clipping_planes_pars_vertex:hp,clipping_planes_vertex:up,color_fragment:dp,color_pars_fragment:fp,color_pars_vertex:pp,color_vertex:mp,common:gp,defaultnormal_vertex:yp,displacementmap_pars_vertex:xp,displacementmap_vertex:_p,emissivemap_fragment:vp,emissivemap_pars_fragment:wp,colorspace_fragment:Mp,colorspace_pars_fragment:bp,envmap_fragment:Sp,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Tp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Up,envmap_vertex:Cp,fog_vertex:zp,fog_pars_vertex:Rp,fog_fragment:kp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Lp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Np,lights_pars_begin:Fp,lights_toon_fragment:Op,lights_toon_pars_fragment:Bp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Xp,lights_fragment_maps:jp,lights_fragment_end:qp,lightprobes_pars_fragment:$p,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Jp,map_fragment:Qp,map_pars_fragment:tm,map_particle_fragment:em,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:sm,morphinstance_vertex:rm,morphcolor_vertex:om,morphnormal_vertex:am,morphtarget_pars_vertex:lm,morphtarget_vertex:cm,normal_fragment_begin:hm,normal_fragment_maps:um,normal_pars_fragment:dm,normal_pars_vertex:fm,normal_vertex:pm,normalmap_pars_fragment:mm,clearcoat_normal_fragment_begin:gm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:xm,iridescence_pars_fragment:_m,opaque_fragment:vm,packing:wm,premultiplied_alpha_fragment:Mm,project_vertex:bm,dithering_fragment:Sm,dithering_pars_fragment:Am,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:zm,shadowmap_vertex:Rm,shadowmask_pars_fragment:km,skinbase_vertex:Pm,skinning_pars_vertex:Im,skinning_vertex:Lm,skinnormal_vertex:Dm,specularmap_fragment:Nm,specularmap_pars_fragment:Fm,tonemapping_fragment:Um,tonemapping_pars_fragment:Om,transmission_fragment:Bm,transmission_pars_fragment:Vm,uv_pars_fragment:Gm,uv_pars_vertex:Hm,uv_vertex:Wm,worldpos_vertex:Xm,background_vert:jm,background_frag:qm,backgroundCube_vert:$m,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:Km,depth_vert:Jm,depth_frag:Qm,distance_vert:tg,distance_frag:eg,equirect_vert:ng,equirect_frag:ig,linedashed_vert:sg,linedashed_frag:rg,meshbasic_vert:og,meshbasic_frag:ag,meshlambert_vert:lg,meshlambert_frag:cg,meshmatcap_vert:hg,meshmatcap_frag:ug,meshnormal_vert:dg,meshnormal_frag:fg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:yg,meshtoon_vert:xg,meshtoon_frag:_g,points_vert:vg,points_frag:wg,shadow_vert:Mg,shadow_frag:bg,sprite_vert:Sg,sprite_frag:Ag},yr=class extends Fe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ds(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Dn});r.uniforms.tEquirect.value=e;let o=new we(s,r),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Ne),new ms(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ka=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ms(1,10,null),this._boxMesh=new we(new ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Kn||t.mapping===fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pa(i,t,e){return new yr(i,{minFilter:Ui,generateMipmaps:t,type:Mn,colorSpace:Pi,depthBuffer:e})}function _s(i,t,e){return new be({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:$e,blending:Dn,depthTest:!1,depthWrite:!1})}function _u(i){return _s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vu(i){return _s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tg=256,wu=256,Eg=512,yc=class{constructor(t){this._cubeMapGenerator=new ka(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ca(6/r),16),Tg),a=Math.min(2*o,wu),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Pa(o,!1,!1),n.texture.minFilter=Ne);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Cg());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Kn||t.mapping===fi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ca(s),wu),Eg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Cg(){return _s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},On={basic:{uniforms:He([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:He([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:He([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:He([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:He([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:He([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:He([Tt.points,Tt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:He([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:He([Tt.common,Tt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:He([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:He([Tt.sprite,Tt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:He([Tt.common,Tt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:He([Tt.lights,Tt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};On.physical={uniforms:He([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var za={r:0,b:0,g:0},zg=new xe,Vu=new Wt;Vu.set(-1,0,0,0,1,0,0,0,1);function Rg(i,t,e,n,s,r){let o=new Ot(0),a=s===!0?0:1,c,l,h=null,f=0,d=null,p=new WeakMap,g=null;function b(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let m=w.mapping;(m===Kn||m===fi||m===or||m===ar)&&_.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=y(_):w=t.get(w)}return w}function y(_){let w=_.background,m=p.get(_);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(_,m));let v=_.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==v){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new yc(i)),m.renderTarget=g.fromTexture(w,v,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function u(_){let w=!1,m=b(_);m===null?S(o,a):m&&m.isColor&&(S(m,1),w=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,w){let m=b(w);m&&m.isCubeTexture?(l===void 0&&(l=new we(new ds(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Bi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vu),l.material.toneMapped=Qt.getTransfer(m.colorSpace)!==se,(h!==m||f!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new we(new Ni(2,2),new be({name:"BackgroundMaterial",uniforms:Bi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(m.colorSpace)!==se,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function S(_,w){_.getRGB(za,uc(i)),e.buffers.color.setClear(za.r,za.g,za.b,w,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),a=w,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,S(o,a)},render:u,addToRenderList:x,dispose:M}}function kg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,R,z,P,N){let O=!1,U=f(L,P,z,R);r!==U&&(r=U,l(r.object)),O=p(L,P,z,N),O&&g(L,P,z,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(L,R,z,P),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,R,z,P){let N=P.wireframe===!0,O=n[R.id];O===void 0&&(O={},n[R.id]=O);let U=L.isInstancedMesh===!0?L.id:0,j=O[U];j===void 0&&(j={},O[U]=j);let X=j[z.id];X===void 0&&(X={},j[z.id]=X);let it=X[N];return it===void 0&&(it=d(c()),X[N]=it),it}function d(L){let R=[],z=[],P=[];for(let N=0;N<e;N++)R[N]=0,z[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:P,object:L,attributes:{},index:null}}function p(L,R,z,P){let N=r.attributes,O=R.attributes,U=0,j=z.getAttributes();for(let X in j)if(j[X].location>=0){let $=N[X],st=O[X];if(st===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(st=L.instanceColor)),$===void 0||$.attribute!==st||st&&$.data!==st.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function g(L,R,z,P){let N={},O=R.attributes,U=0,j=z.getAttributes();for(let X in j)if(j[X].location>=0){let $=O[X];$===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&($=L.instanceColor));let st={};st.attribute=$,$&&$.data&&(st.data=$.data),N[X]=st,U++}r.attributes=N,r.attributesNum=U,r.index=P}function b(){let L=r.newAttributes;for(let R=0,z=L.length;R<z;R++)L[R]=0}function y(L){u(L,0)}function u(L,R){let z=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;z[L]=1,P[L]===0&&(i.enableVertexAttribArray(L),P[L]=1),N[L]!==R&&(i.vertexAttribDivisor(L,R),N[L]=R)}function x(){let L=r.newAttributes,R=r.enabledAttributes;for(let z=0,P=R.length;z<P;z++)R[z]!==L[z]&&(i.disableVertexAttribArray(z),R[z]=0)}function S(L,R,z,P,N,O,U){U===!0?i.vertexAttribIPointer(L,R,z,N,O):i.vertexAttribPointer(L,R,z,P,N,O)}function M(L,R,z,P){b();let N=P.attributes,O=z.getAttributes(),U=R.defaultAttributeValues;for(let j in O){let X=O[j];if(X.location>=0){let it=N[j];if(it===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),it!==void 0){let $=it.normalized,st=it.itemSize,pt=t.get(it);if(pt===void 0)continue;let V=pt.buffer,ut=pt.type,ct=pt.bytesPerElement,ft=ut===i.INT||ut===i.UNSIGNED_INT||it.gpuType===jo;if(it.isInterleavedBufferAttribute){let ht=it.data,vt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Gt=it.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Et=0;Et<X.locationSize;Et++)u(X.location+Et,ht.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Et=0;Et<X.locationSize;Et++)y(X.location+Et);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Et=0;Et<X.locationSize;Et++)S(X.location+Et,st/X.locationSize,ut,$,vt*ct,(Gt+st/X.locationSize*Et)*ct,ft)}else{if(it.isInstancedBufferAttribute){for(let ht=0;ht<X.locationSize;ht++)u(X.location+ht,it.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ht=0;ht<X.locationSize;ht++)y(X.location+ht);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ht=0;ht<X.locationSize;ht++)S(X.location+ht,st/X.locationSize,ut,$,st*ct,st/X.locationSize*ht*ct,ft)}}else if(U!==void 0){let $=U[j];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(X.location,$);break;case 3:i.vertexAttrib3fv(X.location,$);break;case 4:i.vertexAttrib4fv(X.location,$);break;default:i.vertexAttrib1fv(X.location,$)}}}}x()}function _(){I();for(let L in n){let R=n[L];for(let z in R){let P=R[z];for(let N in P){let O=P[N];for(let U in O)h(O[U].object),delete O[U];delete P[N]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let R=n[L.id];for(let z in R){let P=R[z];for(let N in P){let O=P[N];for(let U in O)h(O[U].object),delete O[U];delete P[N]}}delete n[L.id]}function m(L){for(let R in n){let z=n[R];for(let P in z){let N=z[P];if(N[L.id]===void 0)continue;let O=N[L.id];for(let U in O)h(O[U].object),delete O[U];delete N[L.id]}}}function v(L){for(let R in n){let z=n[R],P=L.isInstancedMesh===!0?L.id:0,N=z[P];if(N!==void 0){for(let O in N){let U=N[O];for(let j in U)h(U[j].object),delete U[j];delete N[O]}delete z[P],Object.keys(z).length===0&&delete n[R]}}}function I(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:b,enableAttribute:y,disableUnusedAttributes:x}}function Pg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ig(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Ye&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let v=m===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==on&&m!==Ge&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ft("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:y,maxAttributes:u,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:_,samples:w}}function Lg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _n,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,b=f.clipIntersection,y=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!y)r?h(null):l();else{let x=r?0:n,S=x*4,M=u.clippingState||null;c.value=M,M=h(g,d,S,p);for(let _=0;_!==S;++_)M[_]=e[_];u.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,g){let b=f!==null?f.length:0,y=null;if(b!==0){if(y=c.value,g!==!0||y===null){let u=p+b*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(y===null||y.length<u)&&(y=new Float32Array(u));for(let S=0,M=p;S!==b;++S,M+=4)o.copy(f[S]).applyMatrix4(x,a),o.normal.toArray(y,M),y[M+3]=o.constant}c.value=y,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,y}}var Mu=256,Dg=3,Ng=20,Gu=256,Hu=16,Fg=3,Ug=new G,Og=new Ot,Ia=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ka(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ug}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,b=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(t.background=c.getClearColor(Og));let y=new ms(n,s,h);return y.position.copy(a),y.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=g,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mu,Ca(t))}_fromTexture(t,e){t.mapping===Kn||t.mapping===fi?this._setSize(t.image.length===0?Mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pa(t,!1,!1),n=Math.log2(t)-Dg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bg(),this._integrationMaterial=Vg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Gu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Bg(){return _s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gu}u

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
	`)}function Vg(){return _s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hu}},`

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
	`)}function Gg(){return _s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ng}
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
	`)}function Hg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===or||p===ar)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let b=new yr(g.height);return b.fromEquirectangularTexture(i,d),t.set(d,b),d.addEventListener("dispose",l),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===or||p===ar,b=p===Kn||p===fi;if(g||b){let y=e.get(d),u=y!==void 0?y.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new Ia(i)),y=g?n.fromEquirectangular(d,y):n.fromCubemap(d,y),y.texture.pmremVersion=d.pmremVersion,e.set(d,y),y.texture;if(y!==void 0)return y.texture;{let x=d.image;return g&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new Ia(i)),y=g?n.fromEquirectangular(d):n.fromCubemap(d),y.texture.pmremVersion=d.pmremVersion,e.set(d,y),d.addEventListener("dispose",h),y.texture):null}}}return d}function a(d,p){return p===or?d.mapping=Kn:p===ar&&(d.mapping=fi),d}function c(d){let p=0,g=6;for(let b=0;b<g;b++)d[b]!==void 0&&p++;return p===g}function l(d){let p=d.target;p.removeEventListener("dispose",l);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Wg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function Xg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let y in g.attributes)t.remove(g.attributes[y]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let b=r.get(g);b&&(t.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function h(g){let b=g.attributes;for(let y in b)t.update(b[y],i.ARRAY_BUFFER)}function f(g){let b=g.index,y=g.attributes.position,u=0;if(y===void 0)return;let x=b!==null?b.count:y.count-1,S=y.count>=65535?qs:js,M=new S(Math.ceil(x/3)*6,1),_=M.array;if(b!==null){let m=b.array;u=b.version;for(let v=0,I=0;v<x;v+=3){let C=m[v+0],L=m[v+1],R=m[v+2];_[I++]=C,_[I++]=L,_[I++]=L,_[I++]=R,_[I++]=R,_[I++]=C}}else{u=y.version;for(let m=0,v=0;m<x;m+=3){let I=m+0,C=m+1,L=m+2;_[v++]=I,_[v++]=C,_[v++]=C,_[v++]=L,_[v++]=L,_[v++]=I}}M.version=u;let w=r.get(g);w&&t.remove(w),r.set(g,M)}function d(g){let b=r.get(g);if(b){let y=g.index;y!==null&&b.version<y.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let b=s[g].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function jg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let b=0;for(let y=0;y<p;y++)b+=d[y];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function qg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $g(i,t,e){let n=new WeakMap,s=new me;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let I=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),b===!0&&(S=3);let M=a.attributes.position.count*S,_=1;M>t.maxTextureSize&&(_=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*_*4*f),m=new Hs(w,M,_,f);m.type=Ge,m.needsUpdate=!0;let v=S*4;for(let C=0;C<f;C++){let L=y[C],R=u[C],z=x[C],P=M*_*4*C;for(let N=0;N<L.count;N++){let O=N*v;p===!0&&(s.fromBufferAttribute(L,N),w[P+O+0]=s.x,w[P+O+1]=s.y,w[P+O+2]=s.z,w[P+O+3]=0),g===!0&&(s.fromBufferAttribute(R,N),w[P+O+4]=s.x,w[P+O+5]=s.y,w[P+O+6]=s.z,w[P+O+7]=0),b===!0&&(s.fromBufferAttribute(z,N),w[P+O+8]=s.x,w[P+O+9]=s.y,w[P+O+10]=s.z,w[P+O+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:m,size:new kt(M,_)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yg(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,d=t.get(l,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Zg={[Vl]:"LINEAR_TONE_MAPPING",[Gl]:"REINHARD_TONE_MAPPING",[Hl]:"CINEON_TONE_MAPPING",[Wl]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[ql]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function Kg(i,t,e,n,s,r){let o=new Fe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new _e;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let f=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new we(h,f),p=new Ho(-1,1,1,-1,0,1),g=null,b=null,y=!1,u,x=null,S=[],M=!1,_=performance.now();this.setSize=function(w,m){o.setSize(w,m),a!==null&&a.setSize(w,m),c!==null&&c.setSize(w,m);for(let v=0;v<S.length;v++){let I=S[v];I.setSize&&I.setSize(w,m)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let m=o.width,v=o.height;S.length>0&&a===null&&(a=new Fe(m,v,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),c=new Fe(m,v,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&S.some(C=>C.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new wn(m,v),r===!0&&(l.format=Fn,l.type=Oi)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let C=0;C<S.length;C++){let L=S[C];L.setSize&&L.setSize(m,v),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(w,m){if(y||w.toneMapping===Nn&&S.length===0)return!1;if(x=m,m!==null){let v=m.width,I=m.height;(o.width!==v||o.height!==I)&&this.setSize(v,I)}return M===!1&&w.setRenderTarget(o),u=w.toneMapping,w.toneMapping=Nn,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=u,y=!0;let m=performance.now(),v=(m-_)/1e3;_=m;let I=o,C=a;for(let L=0;L<S.length;L++){let R=S[L];R.enabled!==!1&&(R.render(w,C,I,v),R.needsSwap!==!1&&(I=C,C=C===a?c:a))}if(g!==w.outputColorSpace||b!==w.toneMapping){g=w.outputColorSpace,b=w.toneMapping,f.defines={},Qt.getTransfer(g)===se&&(f.defines.SRGB_TRANSFER="");let L=Zg[b];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(x),w.render(d,p),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Wu=new qe,Xu=new wn(1,1),ju=new Ks(1),qu=new Hs,$u=new yo,Yu=new Zs,bu=[],Su=[],Au=new Float32Array(16),Tu=new Float32Array(9),Eu=new Float32Array(4);function vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Da(i,t){let e=Su[t];e===void 0&&(e=new Int32Array(t),Su[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function e0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function n0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Ce(e,n))return;Eu.set(n),i.uniformMatrix2fv(this.addr,!1,Eu),ze(e,n)}}function i0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Ce(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),ze(e,n)}}function s0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Ce(e,n))return;Au.set(n),i.uniformMatrix4fv(this.addr,!1,Au),ze(e,n)}}function r0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function c0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Na(i){return i.version===0&&(i.compareFunction=oc,i.needsUpdate=!0),i}function f0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Na(Xu):r=Wu,e.setTexture2D(t||r,s)}function p0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$u,s)}function m0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Na(ju):r=Yu,e.setTextureCube(t||r,s)}function g0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qu,s)}function y0(i){switch(i){case 5126:return Jg;case 35664:return Qg;case 35665:return t0;case 35666:return e0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return o0;case 35668:case 35672:return a0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return h0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}function x0(i,t){i.uniform1fv(this.addr,t)}function _0(i,t){let e=vs(t,this.size,2);i.uniform2fv(this.addr,e)}function v0(i,t){let e=vs(t,this.size,3);i.uniform3fv(this.addr,e)}function w0(i,t){let e=vs(t,this.size,4);i.uniform4fv(this.addr,e)}function M0(i,t){let e=vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function b0(i,t){let e=vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function S0(i,t){let e=vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function A0(i,t){i.uniform1iv(this.addr,t)}function T0(i,t){i.uniform2iv(this.addr,t)}function E0(i,t){i.uniform3iv(this.addr,t)}function C0(i,t){i.uniform4iv(this.addr,t)}function z0(i,t){i.uniform1uiv(this.addr,t)}function R0(i,t){i.uniform2uiv(this.addr,t)}function k0(i,t){i.uniform3uiv(this.addr,t)}function P0(i,t){i.uniform4uiv(this.addr,t)}function I0(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Na(Xu):o=Wu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function L0(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$u,r[o])}function D0(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Na(ju):o=Yu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function N0(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qu,r[o])}function F0(i){switch(i){case 5126:return x0;case 35664:return _0;case 35665:return v0;case 35666:return w0;case 35674:return M0;case 35675:return b0;case 35676:return S0;case 5124:case 35670:return A0;case 35667:case 35671:return T0;case 35668:case 35672:return E0;case 35669:case 35673:return C0;case 5125:return z0;case 36294:return R0;case 36295:return k0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return N0}}var xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=y0(e.type)}},_c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F0(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function Cu(i,t){i.seq.push(t),i.map[t.id]=t}function U0(i,t,e){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),o=mc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Cu(e,l===void 0?new xc(a,i,t):new _c(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new vc(a),Cu(e,f)),e=f}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);U0(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function zu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var O0=37297,B0=0;function V0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ru=new Wt;function G0(i){Qt._getMatrix(Ru,Qt.workingColorSpace,i);let t=`mat3( ${Ru.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case Vs:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ku(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+V0(i.getShaderSource(t),a)}else return r}function H0(i,t){let e=G0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W0={[Vl]:"Linear",[Gl]:"Reinhard",[Hl]:"Cineon",[Wl]:"ACESFilmic",[jl]:"AgX",[ql]:"Neutral",[Xl]:"Custom"};function X0(i,t){let e=W0[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ra=new G;function j0(){Qt.getLuminanceCoefficients(Ra);let i=Ra.x.toFixed(4),t=Ra.y.toFixed(4),e=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function $0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function gr(i){return i!==""}function Pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(i){return i.replace(Z0,K0)}function K0(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wc(e)}var J0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(i){return i.replace(J0,Q0)}function Q0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Du(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ty={[rr]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function ey(i){return ty[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ny={[fi]:"ENVMAP_MODE_REFRACTION"};function iy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ny[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sy={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[tu]:"ENVMAP_BLENDING_ADD"};function ry(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sy[i.combine]||"ENVMAP_BLENDING_NONE"}function oy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ey(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iy(e),f=ry(e),d=q0(e),p=$0(r),g=s.createProgram(),b,y,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(gr).join(`
`),b.length>0&&(b+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(gr).join(`
`),y.length>0&&(y+=`
`)):(b=[Du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),y=[Du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?X0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,H0("linearToOutputTexel",e.outputColorSpace),j0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),o=wc(o),o=Pu(o,e),o=Iu(o,e),a=wc(a),a=Pu(a,e),a=Iu(a,e),o=Lu(o),a=Lu(a),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,y=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let x=u+b+o,S=u+y+a,M=zu(s,s.VERTEX_SHADER,x),_=zu(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,_),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(_)||"",P=L.trim(),N=R.trim(),O=z.trim(),U=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,_);else{let X=ku(s,M,"vertex"),it=ku(s,_,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+X+`
`+it)}else P!==""?Ft("WebGLProgram: Program Info Log:",P):(N===""||O==="")&&(j=!1);j&&(C.diagnostics={runnable:U,programLog:P,vertexShader:{log:N,prefix:b},fragmentShader:{log:O,prefix:y}})}s.deleteShader(M),s.deleteShader(_),m=new xs(s,g),v=Y0(s,g)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,O0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=_,this}var ay=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bc(t),e.set(t,n)),n}},bc=class{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}};function ly(i){return i===pi||i===dr||i===fr}function cy(i,t,e,n,s,r){let o=new Ws,a=new Mc,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return c.add(m),m===0?"uv":`uv${m}`}function g(m,v,I,C,L,R){let z=C.fog,P=L.geometry,N=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,U=t.get(m.envMap||N,O),j=d[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&Ft("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let it=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=it!==void 0?it.length:0,st=0;P.morphAttributes.position!==void 0&&(st=1),P.morphAttributes.normal!==void 0&&(st=2),P.morphAttributes.color!==void 0&&(st=3);let pt,V,ut,ct;if(j){let gt=On[j];pt=gt.vertexShader,V=gt.fragmentShader}else{pt=m.vertexShader,V=m.fragmentShader;let gt=a.getVertexShaderStage(m),Nt=a.getFragmentShaderStage(m);a.update(m,gt,Nt),ut=gt.id,ct=Nt.id}let ft=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),vt=L.isInstancedMesh===!0,Gt=L.isBatchedMesh===!0,Et=!!m.map,Ht=!!m.matcap,te=!!U,Dt=te&&U.isPMREMTexture===!0,le=!!m.aoMap,Xt=!!m.lightMap,ce=!!m.bumpMap&&m.wireframe===!1,ee=!!m.normalMap,Se=!!m.displacementMap,ge=!!m.emissiveMap,Ae=!!m.metalnessMap,Ie=!!m.roughnessMap,Je=m.anisotropy>0,H=m.clearcoat>0,Qe=m.diffuseRoughness>0,Kt=m.dispersion>0,he=m.retroreflectivity>0,wt=m.iridescence>0,ye=m.sheen>0,It=m.transmission>0,Vt=Je&&!!m.anisotropyMap,k=H&&!!m.clearcoatMap,A=H&&!!m.clearcoatNormalMap,Z=H&&!!m.clearcoatRoughnessMap,mt=Qe&&!!m.diffuseRoughnessMap,dt=wt&&!!m.iridescenceMap,xt=wt&&!!m.iridescenceThicknessMap,Mt=ye&&!!m.sheenColorMap,at=ye&&!!m.sheenRoughnessMap,lt=!!m.specularMap,D=!!m.specularColorMap,W=!!m.specularIntensityMap,E=It&&!!m.transmissionMap,F=It&&!!m.thicknessMap,Y=!!m.gradientMap,nt=!!m.alphaMap,et=m.alphaTest>0,ot=!!m.alphaHash,At=!!m.extensions,K=Nn;m.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(K=i.toneMapping);let yt=Dt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,_t={shaderID:j,shaderType:m.type,shaderName:m.name,vertexShader:pt,fragmentShader:V,defines:m.defines,customVertexShaderID:ut,customFragmentShaderID:ct,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:Gt,batchingColor:Gt&&L._colorsTexture!==null,instancing:vt,instancingColor:vt&&L.instanceColor!==null,instancingMorph:vt&&L.morphTexture!==null,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Et,matcap:Ht,envMap:te,envMapMode:te&&U.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?yt.length-1:null,envMapSize:Dt?yt[0].width:null,aoMap:le,lightMap:Xt,bumpMap:ce,normalMap:ee,displacementMap:Se,emissiveMap:ge,normalMapObjectSpace:ee&&m.normalMapType===iu,normalMapTangentSpace:ee&&m.normalMapType===ic,packedNormalMap:ee&&m.normalMapType===ic&&ly(m.normalMap.format),metalnessMap:Ae,roughnessMap:Ie,anisotropy:Je,anisotropyMap:Vt,clearcoat:H,clearcoatMap:k,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:Qe,diffuseRoughnessMap:mt,dispersion:Kt,retroreflection:he,iridescence:wt,iridescenceMap:dt,iridescenceThicknessMap:xt,sheen:ye,sheenColorMap:Mt,sheenRoughnessMap:at,specularMap:lt,specularColorMap:D,specularIntensityMap:W,transmission:It,transmissionMap:E,thicknessMap:F,gradientMap:Y,opaque:m.transparent===!1&&m.blending===di&&m.alphaToCoverage===!1,alphaMap:nt,alphaTest:et,alphaHash:ot,combine:m.combine,mapUv:Et&&p(m.map.channel),aoMapUv:le&&p(m.aoMap.channel),lightMapUv:Xt&&p(m.lightMap.channel),bumpMapUv:ce&&p(m.bumpMap.channel),normalMapUv:ee&&p(m.normalMap.channel),displacementMapUv:Se&&p(m.displacementMap.channel),emissiveMapUv:ge&&p(m.emissiveMap.channel),metalnessMapUv:Ae&&p(m.metalnessMap.channel),roughnessMapUv:Ie&&p(m.roughnessMap.channel),anisotropyMapUv:Vt&&p(m.anisotropyMap.channel),clearcoatMapUv:k&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(m.sheenRoughnessMap.channel),specularMapUv:lt&&p(m.specularMap.channel),specularColorMapUv:D&&p(m.specularColorMap.channel),specularIntensityMapUv:W&&p(m.specularIntensityMap.channel),transmissionMapUv:E&&p(m.transmissionMap.channel),thicknessMapUv:F&&p(m.thicknessMap.channel),alphaMapUv:nt&&p(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ee||Je),vertexNormals:!!P.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Et||nt),fog:!!z,useFog:m.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||P.attributes.normal===void 0&&ee===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:st,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:K,decodeVideoTexture:Et&&m.map.isVideoTexture===!0&&Qt.getTransfer(m.map.colorSpace)===se,decodeVideoTextureEmissive:ge&&m.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(m.emissiveMap.colorSpace)===se,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===fn,flipSided:m.side===$e,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:At&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&m.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function b(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)v.push(I),v.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(y(v,m),u(v,m)),v.push(m.customProgramCacheKey),v.join()}function y(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function u(m,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function x(m){let v=d[m.type],I;if(v){let C=On[v];I=gu.clone(C.uniforms)}else I=m.uniforms;return I}function S(m,v){let I=h.get(v);return I!==void 0?++I.usedTimes:(I=new oy(i,v,m,s),l.push(I),h.set(v,I)),I}function M(m){if(--m.usedTimes===0){let v=l.indexOf(m);l[v]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function _(m){a.remove(m)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:_,programs:l,dispose:w}}function hy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,g,b,y,u){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:y,group:u},i[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=g,x.materialVariant=o(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=y,x.group=u),t++,x}function c(d,p,g,b,y,u,x){x.reversedDepth===!0&&(y=-y);let S=a(d,p,g,b,y,u);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function l(d,p,g,b,y,u){let x=a(d,p,g,b,y,u);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,p){e.length>1&&e.sort(d||uy),n.length>1&&n.sort(p||Nu),s.length>1&&s.sort(p||Nu)}function f(){for(let d=t,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function dy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Fu,i.set(n,[o])):s>=r.length?(o=new Fu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Ot};break;case"SpotLight":e={position:new G,direction:new G,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var my=0;function gy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yy(i){let t=new fy,e=py(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new xe,o=new xe;function a(l){let h=0,f=0,d=0,p=0,g=0,b=0,y=0,u=0,x=0,S=0,M=0,_=0,w=0,m=0,v=0,I=0;l.sort(gy);for(let L=0,R=l.length;L<R;L++){let z=l[L],P=z.color,N=z.intensity,O=z.distance,U=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===pi?U=z.shadow.map.texture:U=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=P.r*N,f+=P.g*N,d+=P.b*N;else if(z.isSunLight){let j=t.get(z);if(j.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let X=z.shadow,it=e.get(z);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=it,n.sunShadowMap[g]=U;let $=X.getViewportCount();for(let st=0;st<$;st++)n.sunShadowMatrix[b+st]=X.getMatrix(st),n.sunShadowCascade[b+st]=X._cascadeData[st];b+=$,g++}n.sun[p]=j,p++}else if(z.isDirectionalLight){let j=t.get(z);if(j.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let X=z.shadow,it=e.get(z);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,n.directionalShadow[y]=it,n.directionalShadowMap[y]=U,n.directionalShadowMatrix[y]=z.shadow.matrix,_++}n.directional[y]=j,y++}else if(z.isSpotLight){let j=t.get(z);j.position.setFromMatrixPosition(z.matrixWorld),j.color.copy(P).multiplyScalar(N),j.distance=O,j.coneCos=Math.cos(z.angle),j.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),j.decay=z.decay,n.spot[x]=j;let X=z.shadow;if(z.map&&(n.spotLightMap[v]=z.map,v++,X.updateMatrices(z),z.castShadow&&I++),n.spotLightMatrix[x]=X.matrix,z.castShadow){let it=e.get(z);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,n.spotShadow[x]=it,n.spotShadowMap[x]=U,m++}x++}else if(z.isRectAreaLight){let j=t.get(z);j.color.copy(P).multiplyScalar(N),j.halfWidth.set(z.width*.5,0,0),j.halfHeight.set(0,z.height*.5,0),n.rectArea[S]=j,S++}else if(z.isPointLight){let j=t.get(z);if(j.color.copy(z.color).multiplyScalar(z.intensity),j.distance=z.distance,j.decay=z.decay,z.castShadow){let X=z.shadow,it=e.get(z);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,it.shadowCameraNear=X.camera.near,it.shadowCameraFar=X.camera.far,n.pointShadow[u]=it,n.pointShadowMap[u]=U,n.pointShadowMatrix[u]=z.shadow.matrix,w++}n.point[u]=j,u++}else if(z.isHemisphereLight){let j=t.get(z);j.skyColor.copy(z.color).multiplyScalar(N),j.groundColor.copy(z.groundColor).multiplyScalar(N),n.hemi[M]=j,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.sunLength!==p||C.directionalLength!==y||C.pointLength!==u||C.spotLength!==x||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==_||C.numPointShadows!==w||C.numSpotShadows!==m||C.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=y,n.spot.length=x,n.rectArea.length=S,n.point.length=u,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-I,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=I,C.sunLength=p,C.directionalLength=y,C.pointLength=u,C.spotLength=x,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=_,C.numPointShadows=w,C.numSpotShadows=m,C.numSpotMaps=v,n.version=my++)}function c(l,h){let f=0,d=0,p=0,g=0,b=0,y=0,u=h.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let M=l[x];if(M.isSunLight){let _=n.sun[f];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(u),f++}else if(M.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(u),d++}else if(M.isSpotLight){let _=n.spot[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(u),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(u),g++}else if(M.isRectAreaLight){let _=n.rectArea[b];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(u),o.identity(),r.copy(M.matrixWorld),r.premultiply(u),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),b++}else if(M.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(u),p++}else if(M.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(u),y++}}}return{setup:a,setupView:c,state:n}}function Uu(i){let t=new yy(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function xy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Uu(i),t.set(s,[a])):r>=o.length?(a=new Uu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`,wy=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],My=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Ou=new xe,mr=new G,gc=new G;function by(i,t,e){let n=new Di,s=new kt,r=new kt,o=new me,a=new ko,c=new Po,l={},h=e.maxTextureSize,f={[dn]:$e,[$e]:dn,[fn]:fn},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:_y,fragmentShader:vy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new we(g,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let u=this.type;this.render=function(w,m,v){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||w.length===0)return;this.type===Lh&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Dn),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let z=u!==this.type;z&&m.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=w.length;P<N;P++){let O=w[P],U=O.shadow;if(U===void 0){Ft("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let j=U.getFrameExtents();s.multiply(j),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,U.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=X,U.map===null||z===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===gs){if(O.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Fe(s.x,s.y,{format:pi,type:Mn,minFilter:Ne,magFilter:Ne,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new wn(s.x,s.y,Ge),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=Pn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ae,U.map.depthTexture.magFilter=ae}else O.isPointLight?(U.map=new yr(s.x),U.map.depthTexture=new Ks(s.x,an)):(U.map=new Fe(s.x,s.y),U.map.depthTexture=new wn(s.x,s.y,an)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=Pn,this.type===rr?(U.map.depthTexture.compareFunction=X?rc:sc,U.map.depthTexture.minFilter=Ne,U.map.depthTexture.magFilter=Ne):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ae,U.map.depthTexture.magFilter=ae);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let it=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,v);let $=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:v.layers;for(let st=0;st<it;st++){let pt=U.getCamera(st);if(O.isPointLight){let V=U.camera,ut=U.matrix,ct=O.distance||V.far;ct!==V.far&&(V.far=ct,V.updateProjectionMatrix()),mr.setFromMatrixPosition(O.matrixWorld),V.position.copy(mr),gc.copy(V.position),gc.add(wy[st]),V.up.copy(My[st]),V.lookAt(gc),V.updateMatrixWorld(),ut.makeTranslation(-mr.x,-mr.y,-mr.z),Ou.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Ou,V.coordinateSystem,V.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,st),i.clear();else{st===0&&(i.setRenderTarget(U.map),i.clear());let V=U.getViewport(st);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),R.viewport(o)}n=U.getFrustum(st),M(m,v,pt,O,$,this.type)}U.isPointLightShadow!==!0&&this.type===gs&&x(U,v),U.needsUpdate=!1}u=this.type,y.needsUpdate=!1,i.setRenderTarget(I,C,L)};function x(w,m){let v=t.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Fe(s.x,s.y,{format:pi,type:Mn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,v,d,b,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,v,p,b,null)}function S(w,m,v,I){let C=null,L=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)C=L;else if(C=v.isPointLight===!0?c:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let R=C.uuid,z=m.uuid,P=l[R];P===void 0&&(P={},l[R]=P);let N=P[z];N===void 0&&(N=C.clone(),P[z]=N,m.addEventListener("dispose",_)),C=N}if(C.visible=m.visible,C.wireframe=m.wireframe,I===gs?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:f[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let R=i.properties.get(C);R.light=v}return C}function M(w,m,v,I,C,L){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===gs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let P=t.update(w),N=w.material;if(Array.isArray(N)){let O=P.groups;for(let U=0,j=O.length;U<j;U++){let X=O[U],it=N[X.materialIndex];if(it&&it.visible){let $=S(w,it,I,L);w.onBeforeShadow(i,w,m,v,P,$,X),i.renderBufferDirect(v,null,P,$,w,X),w.onAfterShadow(i,w,m,v,P,$,X)}}}else if(N.visible){let O=S(w,N,I,L);w.onBeforeShadow(i,w,m,v,P,O,null),i.renderBufferDirect(v,null,P,O,w,null),w.onAfterShadow(i,w,m,v,P,O,null)}}let z=w.children;for(let P=0,N=z.length;P<N;P++)M(z[P],m,v,I,C,L)}function _(w){w.target.removeEventListener("dispose",_);for(let v in l){let I=l[v],C=w.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Sy(i,t){function e(){let E=!1,F=new me,Y=null,nt=new me(0,0,0,0);return{setMask:function(et){Y!==et&&!E&&(i.colorMask(et,et,et,et),Y=et)},setLocked:function(et){E=et},setClear:function(et,ot,At,K,yt){yt===!0&&(et*=K,ot*=K,At*=K),F.set(et,ot,At,K),nt.equals(F)===!1&&(i.clearColor(et,ot,At,K),nt.copy(F))},reset:function(){E=!1,Y=null,nt.set(-1,0,0,0)}}}function n(){let E=!1,F=!1,Y=null,nt=null,et=null;return{setReversed:function(ot){if(F!==ot){let At=t.get("EXT_clip_control");ot?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),F=ot;let K=et;et=null,this.setClear(K)}},getReversed:function(){return F},setTest:function(ot){ot?ht(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(ot){Y!==ot&&!E&&(i.depthMask(ot),Y=ot)},setFunc:function(ot){if(F&&(ot=pu[ot]),nt!==ot){switch(ot){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case os:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ot}},setLocked:function(ot){E=ot},setClear:function(ot){et!==ot&&(et=ot,F&&(ot=1-ot),i.clearDepth(ot))},reset:function(){E=!1,Y=null,nt=null,et=null,F=!1}}}function s(){let E=!1,F=null,Y=null,nt=null,et=null,ot=null,At=null,K=null,yt=null;return{setTest:function(_t){E||(_t?ht(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(_t){F!==_t&&!E&&(i.stencilMask(_t),F=_t)},setFunc:function(_t,gt,Nt){(Y!==_t||nt!==gt||et!==Nt)&&(i.stencilFunc(_t,gt,Nt),Y=_t,nt=gt,et=Nt)},setOp:function(_t,gt,Nt){(ot!==_t||At!==gt||K!==Nt)&&(i.stencilOp(_t,gt,Nt),ot=_t,At=gt,K=Nt)},setLocked:function(_t){E=_t},setClear:function(_t){yt!==_t&&(i.clearStencil(_t),yt=_t)},reset:function(){E=!1,F=null,Y=null,nt=null,et=null,ot=null,At=null,K=null,yt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},f={},d={},p=new WeakMap,g=[],b=null,y=!1,u=null,x=null,S=null,M=null,_=null,w=null,m=null,v=new Ot(0,0,0),I=0,C=!1,L=null,R=null,z=null,P=null,N=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),U=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),U=j>=2);let it=null,$={},st=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),V=new me().fromArray(st),ut=new me().fromArray(pt);function ct(E,F,Y,nt){let et=new Uint8Array(4),ot=i.createTexture();i.bindTexture(E,ot),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<Y;At++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(F,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(F+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return ot}let ft={};ft[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(rs),ee(!1),Se(Ll),ht(i.CULL_FACE),Xt(Dn);function ht(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function vt(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function Gt(E,F){return E===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===F&&d[i.READ_FRAMEBUFFER]===F?!1:(i.bindFramebuffer(i.FRAMEBUFFER,F),d[i.DRAW_FRAMEBUFFER]=F,d[i.READ_FRAMEBUFFER]=F,!0):d[E]===F?!1:(i.bindFramebuffer(E,F),d[E]=F,!0)}function Et(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),d[E]||null}function Ht(E,F){let Y=g,nt=!1;if(E){Y=p.get(F),Y===void 0&&(Y=[],p.set(F,Y));let et=E.textures;if(Y.length!==et.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,At=et.length;ot<At;ot++)Y[ot]=i.COLOR_ATTACHMENT0+ot;Y.length=et.length,nt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,nt=!0);nt&&i.drawBuffers(Y)}function te(E){return b!==E?(i.useProgram(E),b=E,!0):!1}let Dt={[Fi]:i.FUNC_ADD,[Nh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};Dt[Uh]=i.MIN,Dt[Oh]=i.MAX;let le={[Bh]:i.ZERO,[Vh]:i.ONE,[Gh]:i.SRC_COLOR,[Ul]:i.SRC_ALPHA,[$h]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Hh]:i.ONE_MINUS_SRC_COLOR,[Ol]:i.ONE_MINUS_SRC_ALPHA,[qh]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[Yh]:i.CONSTANT_COLOR,[Zh]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Jh]:i.ONE_MINUS_CONSTANT_ALPHA};function Xt(E,F,Y,nt,et,ot,At,K,yt,_t){if(E===Dn){y===!0&&(vt(i.BLEND),y=!1);return}if(y===!1&&(ht(i.BLEND),y=!0),E!==Dh){if(E!==u||_t!==C){if((x!==Fi||_!==Fi)&&(i.blendEquation(i.FUNC_ADD),x=Fi,_=Fi),_t)switch(E){case di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFunc(i.ONE,i.ONE);break;case Nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",E);break}else switch(E){case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nl:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",E);break}S=null,M=null,w=null,m=null,v.set(0,0,0),I=0,u=E,C=_t}return}et=et||F,ot=ot||Y,At=At||nt,(F!==x||et!==_)&&(i.blendEquationSeparate(Dt[F],Dt[et]),x=F,_=et),(Y!==S||nt!==M||ot!==w||At!==m)&&(i.blendFuncSeparate(le[Y],le[nt],le[ot],le[At]),S=Y,M=nt,w=ot,m=At),(K.equals(v)===!1||yt!==I)&&(i.blendColor(K.r,K.g,K.b,yt),v.copy(K),I=yt),u=E,C=!1}function ce(E,F){E.side===fn?vt(i.CULL_FACE):ht(i.CULL_FACE);let Y=E.side===$e;F&&(Y=!Y),ee(Y),E.blending===di&&E.transparent===!1?Xt(Dn):Xt(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),r.setMask(E.colorWrite);let nt=E.stencilWrite;a.setTest(nt),nt&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Ae(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(E){L!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),L=E)}function Se(E){E!==Ph?(ht(i.CULL_FACE),E!==R&&(E===Ll?i.cullFace(i.BACK):E===Ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),R=E}function ge(E){E!==z&&(U&&i.lineWidth(E),z=E)}function Ae(E,F,Y){E?(ht(i.POLYGON_OFFSET_FILL),(P!==F||N!==Y)&&(P=F,N=Y,o.getReversed()&&(F=-F,Y=-Y),i.polygonOffset(F,Y))):vt(i.POLYGON_OFFSET_FILL)}function Ie(E){E?ht(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Je(E){E===void 0&&(E=i.TEXTURE0+O-1),it!==E&&(i.activeTexture(E),it=E)}function H(E,F,Y){Y===void 0&&(it===null?Y=i.TEXTURE0+O-1:Y=it);let nt=$[Y];nt===void 0&&(nt={type:void 0,texture:void 0},$[Y]=nt),(nt.type!==E||nt.texture!==F)&&(it!==Y&&(i.activeTexture(Y),it=Y),i.bindTexture(E,F||ft[E]),nt.type=E,nt.texture=F)}function Qe(){let E=$[it];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function Kt(){try{i.compressedTexImage2D(...arguments)}catch(E){Ut("WebGLState:",E)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(E){Ut("WebGLState:",E)}}function wt(){try{i.texSubImage2D(...arguments)}catch(E){Ut("WebGLState:",E)}}function ye(){try{i.texSubImage3D(...arguments)}catch(E){Ut("WebGLState:",E)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Ut("WebGLState:",E)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Ut("WebGLState:",E)}}function k(){try{i.texStorage2D(...arguments)}catch(E){Ut("WebGLState:",E)}}function A(){try{i.texStorage3D(...arguments)}catch(E){Ut("WebGLState:",E)}}function Z(){try{i.texImage2D(...arguments)}catch(E){Ut("WebGLState:",E)}}function mt(){try{i.texImage3D(...arguments)}catch(E){Ut("WebGLState:",E)}}function dt(E){return f[E]!==void 0?f[E]:i.getParameter(E)}function xt(E,F){f[E]!==F&&(i.pixelStorei(E,F),f[E]=F)}function Mt(E){V.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),V.copy(E))}function at(E){ut.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),ut.copy(E))}function lt(E,F){let Y=l.get(F);Y===void 0&&(Y=new WeakMap,l.set(F,Y));let nt=Y.get(E);nt===void 0&&(nt=i.getUniformBlockIndex(F,E.name),i.uniformBlockBinding(F,nt,nt),Y.set(E,nt))}function D(E,F,Y){let et=l.get(F).get(E);c[et]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,et,Y),c[et]=Y)}function W(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},it=null,$={},d={},c={},p=new WeakMap,g=[],b=null,y=!1,u=null,x=null,S=null,M=null,_=null,w=null,m=null,v=new Ot(0,0,0),I=0,C=!1,L=null,R=null,z=null,P=null,N=null,V.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:vt,bindFramebuffer:Gt,getBoundFramebuffer:Et,drawBuffers:Ht,useProgram:te,setBlending:Xt,setMaterial:ce,setFlipSided:ee,setCullFace:Se,setLineWidth:ge,setPolygonOffset:Ae,setScissorTest:Ie,activeTexture:Je,bindTexture:H,unbindTexture:Qe,compressedTexImage2D:Kt,compressedTexImage3D:he,texImage2D:Z,texImage3D:mt,pixelStorei:xt,getParameter:dt,updateUBOMapping:lt,uniformBlockBinding:D,texStorage2D:k,texStorage3D:A,texSubImage2D:wt,texSubImage3D:ye,compressedTexSubImage2D:It,compressedTexSubImage3D:Vt,scissor:Mt,viewport:at,reset:W}}function Ay(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,h=new WeakMap,f=new Set,d,p=new WeakMap,g=new Set,b=new FinalizationRegistry(k=>g.delete(k)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(k,A){return y?new OffscreenCanvas(k,A):as("canvas")}function x(k,A,Z){let mt=1,dt=Vt(k);if((dt.width>Z||dt.height>Z)&&(mt=Z/Math.max(dt.width,dt.height)),mt<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let xt=Math.floor(mt*dt.width),Mt=Math.floor(mt*dt.height);d===void 0&&(d=u(xt,Mt));let at=A?u(xt,Mt):d;return at.width=xt,at.height=Mt,at.getContext("2d").drawImage(k,0,0,xt,Mt),Ft("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+xt+"x"+Mt+")."),at}else return"data"in k&&Ft("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),k;return k}function S(k){return k.type===Ge&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function M(k){i.generateMipmap(k)}function _(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(k,A,Z,mt,dt,xt=!1){if(k!==null){if(i[k]!==void 0)return i[k];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Mt;mt&&(Mt=t.get("EXT_texture_norm16"),Mt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=A;if(A===i.RED&&(Z===i.FLOAT&&(at=i.R32F),Z===i.HALF_FLOAT&&(at=i.R16F),Z===i.UNSIGNED_BYTE&&(at=i.R8),Z===i.UNSIGNED_SHORT&&Mt&&(at=Mt.R16_EXT),Z===i.SHORT&&Mt&&(at=Mt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.R8UI),Z===i.UNSIGNED_SHORT&&(at=i.R16UI),Z===i.UNSIGNED_INT&&(at=i.R32UI),Z===i.BYTE&&(at=i.R8I),Z===i.SHORT&&(at=i.R16I),Z===i.INT&&(at=i.R32I)),A===i.RG&&(Z===i.FLOAT&&(at=i.RG32F),Z===i.HALF_FLOAT&&(at=i.RG16F),Z===i.UNSIGNED_BYTE&&(at=i.RG8),Z===i.UNSIGNED_SHORT&&Mt&&(at=Mt.RG16_EXT),Z===i.SHORT&&Mt&&(at=Mt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RG8UI),Z===i.UNSIGNED_SHORT&&(at=i.RG16UI),Z===i.UNSIGNED_INT&&(at=i.RG32UI),Z===i.BYTE&&(at=i.RG8I),Z===i.SHORT&&(at=i.RG16I),Z===i.INT&&(at=i.RG32I)),A===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(at=i.RGB16UI),Z===i.UNSIGNED_INT&&(at=i.RGB32UI),Z===i.BYTE&&(at=i.RGB8I),Z===i.SHORT&&(at=i.RGB16I),Z===i.INT&&(at=i.RGB32I)),A===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),Z===i.UNSIGNED_INT&&(at=i.RGBA32UI),Z===i.BYTE&&(at=i.RGBA8I),Z===i.SHORT&&(at=i.RGBA16I),Z===i.INT&&(at=i.RGBA32I)),A===i.RGB&&(Z===i.UNSIGNED_SHORT&&Mt&&(at=Mt.RGB16_EXT),Z===i.SHORT&&Mt&&(at=Mt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),A===i.RGBA){let lt=xt?Vs:Qt.getTransfer(dt);Z===i.FLOAT&&(at=i.RGBA32F),Z===i.HALF_FLOAT&&(at=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(at=lt===se?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Mt&&(at=Mt.RGBA16_EXT),Z===i.SHORT&&Mt&&(at=Mt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function m(k,A){let Z;return k?A===null||A===an||A===Oi?Z=i.DEPTH24_STENCIL8:A===Ge?Z=i.DEPTH32F_STENCIL8:A===ys&&(Z=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===an||A===Oi?Z=i.DEPTH_COMPONENT24:A===Ge?Z=i.DEPTH_COMPONENT32F:A===ys&&(Z=i.DEPTH_COMPONENT16),Z}function v(k,A){return S(k)===!0||k.isFramebufferTexture&&k.minFilter!==ae&&k.minFilter!==Ne?Math.log2(Math.max(A.width,A.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?A.mipmaps.length:1}function I(k){let A=new WeakRef(k);n.get(k).__ref=A,g.add(A),b.register(k,A,A)}function C(k){let A=n.get(k).__ref;A!==void 0&&(g.delete(A),b.unregister(A))}function L(k){z(k.target)}function R(k){P(k.target)}function z(k){k.removeEventListener("dispose",L),C(k),O(k),k.isVideoTexture&&h.delete(k),k.isHTMLTexture&&f.delete(k)}function P(k){k.removeEventListener("dispose",R),C(k),j(k)}function N(){for(let k of g){let A=k.deref();A!==void 0&&(A.isRenderTarget===!0?P(A):z(A))}g.clear(),f.clear()}function O(k){let A=n.get(k);if(A.__webglInit===void 0)return;let Z=k.source,mt=p.get(Z);if(mt){let dt=mt[A.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&U(k),Object.keys(mt).length===0&&p.delete(Z)}n.remove(k)}function U(k){let A=n.get(k);i.deleteTexture(A.__webglTexture);let Z=k.source,mt=p.get(Z);delete mt[A.__cacheKey],o.memory.textures--}function j(k){let A=n.get(k);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Z=k.depthTexture;if(Z&&Z.renderTarget===k&&z(Z),k.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(A.__webglFramebuffer[dt]))for(let xt=0;xt<A.__webglFramebuffer[dt].length;xt++)i.deleteFramebuffer(A.__webglFramebuffer[dt][xt]);else i.deleteFramebuffer(A.__webglFramebuffer[dt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[dt])}else{if(Array.isArray(A.__webglFramebuffer))for(let dt=0;dt<A.__webglFramebuffer.length;dt++)i.deleteFramebuffer(A.__webglFramebuffer[dt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let dt=0;dt<A.__webglColorRenderbuffer.length;dt++)A.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[dt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let mt=k.textures;for(let dt=0,xt=mt.length;dt<xt;dt++){let Mt=n.get(mt[dt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(mt[dt])}n.remove(k)}let X=0;function it(){X=0}function $(){return X}function st(k){X=k}function pt(){let k=X;return k>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,k}function V(k){let A=[];return A.push(k.wrapS),A.push(k.wrapT),A.push(k.wrapR||0),A.push(k.magFilter),A.push(k.minFilter),A.push(k.anisotropy),A.push(k.internalFormat),A.push(k.format),A.push(k.type),A.push(k.generateMipmaps),A.push(k.mipmapsAutoUpdate),A.push(k.premultiplyAlpha),A.push(k.flipY),A.push(k.unpackAlignment),A.push(k.colorSpace),A.join()}function ut(k,A){let Z=n.get(k);if(k.isVideoTexture&&ye(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Z.__version!==k.version){let mt=k.image;if(mt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(Z,k,A);return}}else k.isExternalTexture&&(Z.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function ct(k,A){let Z=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Z.__version!==k.version){Xt(Z,k,A);return}else k.isExternalTexture&&(Z.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function ft(k,A){let Z=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Z.__version!==k.version){Xt(Z,k,A);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function ht(k,A){let Z=n.get(k);if(k.version>0&&Z.__version!==k.version){ce(Z,k,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}let vt={[ho]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},Gt={[ae]:i.NEAREST,[Xo]:i.NEAREST_MIPMAP_NEAREST,[Yl]:i.NEAREST_MIPMAP_LINEAR,[Ne]:i.LINEAR,[eu]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},Et={[ru]:i.NEVER,[oc]:i.ALWAYS,[ou]:i.LESS,[sc]:i.LEQUAL,[au]:i.EQUAL,[rc]:i.GEQUAL,[lu]:i.GREATER,[cu]:i.NOTEQUAL};function Ht(k,A){let Z=A.magFilter,mt=A.minFilter;if(A.type===Ge&&A.format!==Pn&&A.format!==Fn&&t.has("OES_texture_float_linear")===!1&&((Z!==ae||mt!==ae&&mt!==Xo)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=ae,mt=mt!==ae&&mt!==Ne&&A.mipmaps.length>0?Xo:ae),i.texParameteri(k,i.TEXTURE_WRAP_S,vt[A.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,vt[A.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,vt[A.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Gt[Z]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Gt[mt]),A.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Et[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ae||A.minFilter!==Yl&&A.minFilter!==Ui||A.type===Ge&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function te(k,A){let Z=!1;k.__webglInit===void 0&&(k.__webglInit=!0,A.addEventListener("dispose",L),I(A));let mt=A.source,dt=p.get(mt);dt===void 0&&(dt={},p.set(mt,dt));let xt=V(A);if(xt!==k.__cacheKey){dt[xt]===void 0&&(dt[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),dt[xt].usedTimes++;let Mt=dt[k.__cacheKey];Mt!==void 0&&(dt[k.__cacheKey].usedTimes--,Mt.usedTimes===0&&U(A)),k.__cacheKey=xt,k.__webglTexture=dt[xt].texture}return Z}function Dt(k,A,Z){return Math.floor(Math.floor(k/Z)/A)}function le(k,A,Z,mt){let xt=k.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Z,mt,A.data);else{xt.sort((W,E)=>W.start-E.start);let Mt=0;for(let W=1;W<xt.length;W++){let E=xt[Mt],F=xt[W],Y=E.start+E.count,nt=Dt(F.start,A.width,4),et=Dt(E.start,A.width,4);F.start<=Y+1&&nt===et&&Dt(F.start+F.count-1,A.width,4)===nt?E.count=Math.max(E.count,F.start+F.count-E.start):(++Mt,xt[Mt]=F)}xt.length=Mt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),D=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let W=0,E=xt.length;W<E;W++){let F=xt[W],Y=Math.floor(F.start/4),nt=Math.ceil(F.count/4),et=Y%A.width,ot=Math.floor(Y/A.width),At=nt,K=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot),e.texSubImage2D(i.TEXTURE_2D,0,et,ot,At,K,Z,mt,A.data)}k.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,D)}}function Xt(k,A,Z){let mt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(mt=i.TEXTURE_3D);let dt=te(k,A),xt=A.source;e.bindTexture(mt,k.__webglTexture,i.TEXTURE0+Z);let Mt=n.get(xt);if(xt.version!==Mt.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let K=Qt.getPrimaries(Qt.workingColorSpace),yt=A.colorSpace===bn?null:Qt.getPrimaries(A.colorSpace),_t=A.colorSpace===bn||K===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let lt=x(A.image,!1,s.maxTextureSize);lt=It(A,lt);let D=r.convert(A.format,A.colorSpace),W=r.convert(A.type),E=w(A.internalFormat,D,W,A.normalized,A.colorSpace,A.isVideoTexture);Ht(mt,A);let F,Y=A.mipmaps,nt=A.isVideoTexture!==!0,et=Mt.__version===void 0||dt===!0,ot=xt.dataReady,At=v(A,lt);if(A.isDepthTexture)E=m(A.format===Fn,A.type),et&&(nt?e.texStorage2D(i.TEXTURE_2D,1,E,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,E,lt.width,lt.height,0,D,W,null));else if(A.isDataTexture)if(Y.length>0){nt&&et&&e.texStorage2D(i.TEXTURE_2D,At,E,Y[0].width,Y[0].height);for(let K=0,yt=Y.length;K<yt;K++)F=Y[K],nt?ot&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,F.width,F.height,D,W,F.data):e.texImage2D(i.TEXTURE_2D,K,E,F.width,F.height,0,D,W,F.data);A.generateMipmaps=!1}else nt?(et&&e.texStorage2D(i.TEXTURE_2D,At,E,lt.width,lt.height),ot&&le(A,lt,D,W)):e.texImage2D(i.TEXTURE_2D,0,E,lt.width,lt.height,0,D,W,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){nt&&et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,E,Y[0].width,Y[0].height,lt.depth);for(let K=0,yt=Y.length;K<yt;K++)if(F=Y[K],A.format!==Ye)if(D!==null)if(nt){if(ot)if(A.layerUpdates.size>0){let _t=pc(F.width,F.height,A.format,A.type);for(let gt of A.layerUpdates){let Nt=F.data.subarray(gt*_t/F.data.BYTES_PER_ELEMENT,(gt+1)*_t/F.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,gt,F.width,F.height,1,D,Nt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,F.width,F.height,lt.depth,D,F.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,E,F.width,F.height,lt.depth,0,F.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,F.width,F.height,lt.depth,D,W,F.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,E,F.width,F.height,lt.depth,0,D,W,F.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{nt&&et&&e.texStorage2D(i.TEXTURE_2D,At,E,Y[0].width,Y[0].height);for(let K=0,yt=Y.length;K<yt;K++)F=Y[K],A.format!==Ye?D!==null?nt?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,F.width,F.height,D,F.data):e.compressedTexImage2D(i.TEXTURE_2D,K,E,F.width,F.height,0,F.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ot&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,F.width,F.height,D,W,F.data):e.texImage2D(i.TEXTURE_2D,K,E,F.width,F.height,0,D,W,F.data)}else if(A.isDataArrayTexture)if(nt){if(et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,E,lt.width,lt.height,lt.depth),ot)if(A.layerUpdates.size>0){let K=pc(lt.width,lt.height,A.format,A.type);for(let yt of A.layerUpdates){let _t=lt.data.subarray(yt*K/lt.data.BYTES_PER_ELEMENT,(yt+1)*K/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,lt.width,lt.height,1,D,W,_t)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,D,W,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,E,lt.width,lt.height,lt.depth,0,D,W,lt.data);else if(A.isData3DTexture)nt?(et&&e.texStorage3D(i.TEXTURE_3D,At,E,lt.width,lt.height,lt.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,D,W,lt.data)):e.texImage3D(i.TEXTURE_3D,0,E,lt.width,lt.height,lt.depth,0,D,W,lt.data);else if(A.isFramebufferTexture){if(et)if(nt)e.texStorage2D(i.TEXTURE_2D,At,E,lt.width,lt.height);else{let K=lt.width,yt=lt.height;for(let _t=0;_t<At;_t++)e.texImage2D(i.TEXTURE_2D,_t,E,K,yt,0,D,W,null),K>>=1,yt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let K=i.canvas;if(K.getAttribute("content")!=="drawable"&&K.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==K){K.appendChild(lt),f.add(A),K.onpaint=Nt=>{let Zt=Nt.changedElements;for(let Me of f)Zt.includes(Me.image)&&(Me.needsUpdate=!0)},K.requestPaint();return}let yt;try{yt=K.getElementImageDefaultSize(lt)}catch(Nt){if(Nt.name!=="InvalidStateError")throw Nt;K.requestPaint();return}let _t=Math.ceil(yt.width),gt=Math.ceil(yt.height);if(_t===0||gt===0)return;(et||k.__width!==_t||k.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,_t,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),k.__width=_t,k.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:_t,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Y.length>0){if(nt&&et){let K=Vt(Y[0]);e.texStorage2D(i.TEXTURE_2D,At,E,K.width,K.height)}for(let K=0,yt=Y.length;K<yt;K++)F=Y[K],nt?ot&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,D,W,F):e.texImage2D(i.TEXTURE_2D,K,E,D,W,F);A.generateMipmaps=!1}else if(nt){if(et){let K=Vt(lt);e.texStorage2D(i.TEXTURE_2D,At,E,K.width,K.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,D,W,lt)}else e.texImage2D(i.TEXTURE_2D,0,E,D,W,lt);S(A)&&A.mipmapsAutoUpdate===!0&&M(mt),Mt.__version=xt.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function ce(k,A,Z){if(A.image.length!==6)return;let mt=te(k,A),dt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+Z);let xt=n.get(dt);if(dt.version!==xt.__version||mt===!0){e.activeTexture(i.TEXTURE0+Z);let Mt=Qt.getPrimaries(Qt.workingColorSpace),at=A.colorSpace===bn?null:Qt.getPrimaries(A.colorSpace),lt=A.colorSpace===bn||Mt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let D=A.isCompressedTexture||A.image[0].isCompressedTexture,W=A.image[0]&&A.image[0].isDataTexture,E=[];for(let gt=0;gt<6;gt++)!D&&!W?E[gt]=x(A.image[gt],!0,s.maxCubemapSize):E[gt]=W?A.image[gt].image:A.image[gt],E[gt]=It(A,E[gt]);let F=E[0],Y=r.convert(A.format,A.colorSpace),nt=r.convert(A.type),et=w(A.internalFormat,Y,nt,A.normalized,A.colorSpace),ot=A.isVideoTexture!==!0,At=xt.__version===void 0||mt===!0,K=dt.dataReady,yt=v(A,F);Ht(i.TEXTURE_CUBE_MAP,A);let _t;if(A.isDepthTexture){if(et=m(A.format===Fn,A.type),At)if(ot)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,et,F.width,F.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,et,F.width,F.height,0,Y,nt,null)}else if(D){ot&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,et,F.width,F.height);for(let gt=0;gt<6;gt++){_t=E[gt].mipmaps;for(let Nt=0;Nt<_t.length;Nt++){let Zt=_t[Nt];A.format!==Ye?Y!==null?ot?K&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,0,0,Zt.width,Zt.height,Y,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,et,Zt.width,Zt.height,0,Zt.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,0,0,Zt.width,Zt.height,Y,nt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,et,Zt.width,Zt.height,0,Y,nt,Zt.data)}}}else{if(_t=A.mipmaps,ot&&At){_t.length>0&&yt++;let gt=Vt(E[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,et,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(W){ot?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,E[gt].width,E[gt].height,Y,nt,E[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,et,E[gt].width,E[gt].height,0,Y,nt,E[gt].data);for(let Nt=0;Nt<_t.length;Nt++){let Me=_t[Nt].image[gt].image;ot?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,0,0,Me.width,Me.height,Y,nt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,et,Me.width,Me.height,0,Y,nt,Me.data)}}else{ot?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Y,nt,E[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,et,Y,nt,E[gt]);for(let Nt=0;Nt<_t.length;Nt++){let Zt=_t[Nt];ot?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,0,0,Y,nt,Zt.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,et,Y,nt,Zt.image[gt])}}}S(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xt.__version=dt.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function ee(k,A,Z,mt,dt,xt){let Mt=r.convert(Z.format,Z.colorSpace),at=r.convert(Z.type),lt=w(Z.internalFormat,Mt,at,Z.normalized,Z.colorSpace),D=n.get(A),W=n.get(Z);if(W.__renderTarget=A,!D.__hasExternalTextures){let E=Math.max(1,A.width>>xt),F=Math.max(1,A.height>>xt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,xt,lt,E,F,A.depth,0,Mt,at,null):e.texImage2D(dt,xt,lt,E,F,0,Mt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),wt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,dt,W.__webglTexture,0,he(A)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,dt,W.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(k,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,k),A.depthBuffer){let mt=A.depthTexture,dt=mt&&mt.isDepthTexture?mt.type:null,xt=m(A.stencilBuffer,dt),Mt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(A),xt,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(A),xt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,xt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,k)}else{let mt=A.textures;for(let dt=0;dt<mt.length;dt++){let xt=mt[dt],Mt=r.convert(xt.format,xt.colorSpace),at=r.convert(xt.type),lt=w(xt.internalFormat,Mt,at,xt.normalized,xt.colorSpace);wt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(A),lt,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(A),lt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,lt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(k,A,Z){let mt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(A.depthTexture);dt.__renderTarget=A;let xt=mt?A.depthTexture.image[0]:A.depthTexture.image;(!dt.__webglTexture||xt.width!==A.width||xt.height!==A.height)&&(xt.width=A.width,xt.height=A.height,A.depthTexture.needsUpdate=!0),mt?ht(A.depthTexture,0):ut(A.depthTexture,0);let Mt=dt.__webglTexture,at=he(A),lt=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,D=A.depthTexture.format===Fn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Pn)wt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,lt,Mt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,D,lt,Mt,0);else if(A.depthTexture.format===Fn)wt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,lt,Mt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,D,lt,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(k){let A=n.get(k),Z=k.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==k.depthTexture){let mt=k.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),mt){let dt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,mt.removeEventListener("dispose",dt)};mt.addEventListener("dispose",dt),A.__depthDisposeCallback=dt}A.__boundDepthTexture=mt}if(k.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let mt=0;mt<6;mt++)ge(A.__webglFramebuffer[mt],k,mt);else k.texture.mipmaps.length>0?ge(A.__webglFramebuffer[0],k,0):ge(A.__webglFramebuffer,k,0);else if(Z){A.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[mt]),A.__webglDepthbuffer[mt]===void 0)A.__webglDepthbuffer[mt]=i.createRenderbuffer(),Se(A.__webglDepthbuffer[mt],k,!1);else{let dt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,xt)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Se(A.__webglDepthbuffer,k,!1);else{let dt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(k,A,Z){let mt=n.get(k);A!==void 0&&ee(mt.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ae(k)}function Je(k){let A=k.texture,Z=n.get(k),mt=n.get(A);k.addEventListener("dispose",R),I(k);let dt=k.textures,xt=k.isWebGLCubeRenderTarget===!0,Mt=dt.length>1;if(Mt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=A.version,o.memory.textures++),xt){Z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(A.mipmaps.length>0){Z.__webglFramebuffer[at]=[];for(let lt=0;lt<A.mipmaps.length;lt++)Z.__webglFramebuffer[at][lt]=i.createFramebuffer()}else Z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let at=0;at<A.mipmaps.length;at++)Z.__webglFramebuffer[at]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let at=0,lt=dt.length;at<lt;at++){let D=n.get(dt[at]);D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&wt(k)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let at=0;at<dt.length;at++){let lt=dt[at];Z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[at]);let D=r.convert(lt.format,lt.colorSpace),W=r.convert(lt.type),E=w(lt.internalFormat,D,W,lt.normalized,lt.colorSpace,k.isXRRenderTarget===!0),F=he(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,F,E,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(Z.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,A);for(let at=0;at<6;at++)if(A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)ee(Z.__webglFramebuffer[at][lt],k,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,lt);else ee(Z.__webglFramebuffer[at],k,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);S(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let at=0,lt=dt.length;at<lt;at++){let D=dt[at],W=n.get(D),E=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(E=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(E,W.__webglTexture),Ht(E,D),ee(Z.__webglFramebuffer,k,D,i.COLOR_ATTACHMENT0+at,E,0),S(D)&&M(E)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(at=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,mt.__webglTexture),Ht(at,A),A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)ee(Z.__webglFramebuffer[lt],k,A,i.COLOR_ATTACHMENT0,at,lt);else ee(Z.__webglFramebuffer,k,A,i.COLOR_ATTACHMENT0,at,0);S(A)?M(at):A.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&Ae(k)}function H(k){let A=k.textures;for(let Z=0,mt=A.length;Z<mt;Z++){let dt=A[Z];if(S(dt)&&dt.mipmapsAutoUpdate===!0){let xt=_(k),Mt=n.get(dt).__webglTexture;e.bindTexture(xt,Mt),M(xt),e.unbindTexture()}}}let Qe=[];function Kt(k){if(k.samples>0){if(wt(k)===!1){let A=k.textures,Z=k.width,mt=k.height,dt=i.COLOR_BUFFER_BIT,xt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(k),at=A.length>1;if(at)for(let D=0;D<A.length;D++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let D=0;D<A.length;D++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[D]);let W=n.get(A[D]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,Z,mt,0,0,Z,mt,dt,i.NEAREST),c===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+D),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Qe.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let D=0;D<A.length;D++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[D]);let W=n.get(A[D]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,W,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&c){let A=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function he(k){return Math.min(s.maxSamples,k.samples)}function wt(k){let A=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ye(k){let A=o.render.frame;h.get(k)!==A&&(h.set(k,A),k.update())}function It(k,A){let Z=k.colorSpace,mt=k.format,dt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Z!==Pi&&Z!==bn&&(Qt.getTransfer(Z)===se?(mt!==Ye||dt!==on)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",Z)),A}function Vt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=pt,this.resetTextureUnits=it,this.getTextureUnits=$,this.setTextureUnits=st,this.setTexture2D=ut,this.setTexture2DArray=ct,this.setTexture3D=ft,this.setTextureCube=ht,this.rebindTextures=Ie,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=wt,this.dispose=N}function Ty(i,t){function e(n,s=bn){let r,o=Qt.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zl)return i.BYTE;if(n===Kl)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===an)return i.UNSIGNED_INT;if(n===Ge)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===tc)return i.ALPHA;if(n===ec)return i.RGB;if(n===Ye)return i.RGBA;if(n===Pn)return i.DEPTH_COMPONENT;if(n===Fn)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===pi)return i.RG;if(n===Zo)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Qo||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa||n===ra||n===oa||n===dr||n===aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===na||n===ia)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ra)return r.COMPRESSED_R11_EAC;if(n===oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===dr)return r.COMPRESSED_RG11_EAC;if(n===aa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===ya||n===xa||n===_a||n===va||n===wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===la)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ca)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ha)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ua)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===da)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ma)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ga)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_a)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ma||n===ba||n===Sa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ma)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ta||n===fr||n===Ea)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,Sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Js(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:Ey,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends In{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,g=null,b=typeof XRWebGLBinding<"u",y=new Sc,u={},x=e.getContextAttributes(),S=null,M=null,_=[],w=[],m=new kt,v=null,I=null,C=new je;C.viewport=new me;let L=new je;L.viewport=new me;let R=[C,L],z=new Wo,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ut=_[V];return ut===void 0&&(ut=new hs,_[V]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(V){let ut=_[V];return ut===void 0&&(ut=new hs,_[V]=ut),ut.getGripSpace()},this.getHand=function(V){let ut=_[V];return ut===void 0&&(ut=new hs,_[V]=ut),ut.getHandSpace()};function O(V){let ut=w.indexOf(V.inputSource);if(ut===-1)return;let ct=_[ut];ct!==void 0&&(ct.update(V.inputSource,V.frame,l||o),ct.dispatchEvent({type:V.type,data:V.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",j);for(let V=0;V<_.length;V++){let ut=w[V];ut!==null&&(w[V]=null,_[V].disconnect(ut))}P=null,N=null,y.reset();for(let V in u)delete u[V];if(t.setRenderTarget(S),p=null,d=null,f=null,s=null,M=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(m.width,m.height,!1),I!==null){let V=I.camera;V.fov=I.fov,V.zoom=I.zoom,V.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(m),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,ft=null,ht=null;x.depth&&(ht=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=x.stencil?Fn:Pn,ft=x.stencil?Oi:an);let vt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Fe(d.textureWidth,d.textureHeight,{format:Ye,type:on,depthTexture:new wn(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ct={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Fe(p.framebufferWidth,p.framebufferHeight,{format:Ye,type:on,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(V){for(let ut=0;ut<V.removed.length;ut++){let ct=V.removed[ut],ft=w.indexOf(ct);ft>=0&&(w[ft]=null,_[ft].disconnect(ct))}for(let ut=0;ut<V.added.length;ut++){let ct=V.added[ut],ft=w.indexOf(ct);if(ft===-1){for(let vt=0;vt<_.length;vt++)if(vt>=w.length){w.push(ct),ft=vt;break}else if(w[vt]===null){w[vt]=ct,ft=vt;break}if(ft===-1)break}let ht=_[ft];ht&&ht.connect(ct)}}function X(V,ut){ut===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ut.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ut=V.near,ct=V.far;y.texture!==null&&(y.depthNear>0&&(ut=y.depthNear),y.depthFar>0&&(ct=y.depthFar)),z.near=L.near=C.near=ut,z.far=L.far=C.far=ct,(P!==z.near||N!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,N=z.far),z.layers.mask=V.layers.mask|6,C.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;let ft=V.parent,ht=z.cameras;X(z,ft);for(let vt=0;vt<ht.length;vt++)X(ht[vt],ft);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&V.isPerspectiveCamera&&(I={camera:V,fov:V.fov,zoom:V.zoom}),it(V,z,ft)};function it(V,ut,ct){ct===null?V.matrix.copy(ut.matrixWorld):(V.matrix.copy(ct.matrixWorld),V.matrix.invert(),V.matrix.multiply(ut.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ut.projectionMatrix),V.projectionMatrixInverse.copy(ut.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=po*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(z)},this.getCameraTexture=function(V){return u[V]};let $=null;function st(V,ut){if(h=ut.getViewerPose(l||o),g=ut,h!==null){let ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let ft=!1;ct.length!==z.cameras.length&&(z.cameras.length=0,ft=!0);for(let Et=0;Et<ct.length;Et++){let Ht=ct[Et],te=null;if(p!==null)te=p.getViewport(Ht);else{let le=f.getViewSubImage(d,Ht);te=le.viewport,Et===0&&(t.setRenderTargetTextures(M,le.colorTexture,le.depthStencilTexture),t.setRenderTarget(M))}let Dt=R[Et];Dt===void 0&&(Dt=new je,Dt.layers.enable(Et),Dt.viewport=new me,R[Et]=Dt),Dt.matrix.fromArray(Ht.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Ht.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(te.x,te.y,te.width,te.height),Et===0&&(z.matrix.copy(Dt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ft===!0&&z.cameras.push(Dt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let Et=f.getDepthInformation(ct[0]);Et&&Et.isValid&&Et.texture&&y.init(Et,s.renderState)}if(ht&&ht.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let Et=0;Et<ct.length;Et++){let Ht=ct[Et].camera;if(Ht){let te=u[Ht];te||(te=new Js,u[Ht]=te);let Dt=f.getCameraImage(Ht);te.sourceTexture=Dt}}}}for(let ct=0;ct<_.length;ct++){let ft=w[ct],ht=_[ct];ft!==null&&ht!==void 0&&ht.update(ft,ut,l||o)}$&&$(V,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}let pt=new Bu;pt.setAnimationLoop(st),this.setAnimationLoop=function(V){$=V},this.dispose=function(){}}},zy=new xe,Zu=new Wt;Zu.set(-1,0,0,0,1,0,0,0,1);function Ry(i,t){function e(y,u){y.matrixAutoUpdate===!0&&y.updateMatrix(),u.value.copy(y.matrix)}function n(y,u){u.color.getRGB(y.fogColor.value,uc(i)),u.isFog?(y.fogNear.value=u.near,y.fogFar.value=u.far):u.isFogExp2&&(y.fogDensity.value=u.density)}function s(y,u,x,S,M){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(y,u):u.isMeshLambertMaterial?(r(y,u),u.envMap&&(y.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(y,u),f(y,u)):u.isMeshPhongMaterial?(r(y,u),h(y,u),u.envMap&&(y.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(y,u),d(y,u),u.isMeshPhysicalMaterial&&p(y,u,M)):u.isMeshMatcapMaterial?(r(y,u),g(y,u)):u.isMeshDepthMaterial?r(y,u):u.isMeshDistanceMaterial?(r(y,u),b(y,u)):u.isMeshNormalMaterial?r(y,u):u.isLineBasicMaterial?(o(y,u),u.isLineDashedMaterial&&a(y,u)):u.isPointsMaterial?c(y,u,x,S):u.isSpriteMaterial?l(y,u):u.isShadowMaterial?(y.color.value.copy(u.color),y.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(y,u){y.opacity.value=u.opacity,u.color&&y.diffuse.value.copy(u.color),u.emissive&&y.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(y.map.value=u.map,e(u.map,y.mapTransform)),u.alphaMap&&(y.alphaMap.value=u.alphaMap,e(u.alphaMap,y.alphaMapTransform)),u.bumpMap&&(y.bumpMap.value=u.bumpMap,e(u.bumpMap,y.bumpMapTransform),y.bumpScale.value=u.bumpScale,u.side===$e&&(y.bumpScale.value*=-1)),u.normalMap&&(y.normalMap.value=u.normalMap,e(u.normalMap,y.normalMapTransform),y.normalScale.value.copy(u.normalScale),u.side===$e&&y.normalScale.value.negate()),u.displacementMap&&(y.displacementMap.value=u.displacementMap,e(u.displacementMap,y.displacementMapTransform),y.displacementScale.value=u.displacementScale,y.displacementBias.value=u.displacementBias),u.emissiveMap&&(y.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,y.emissiveMapTransform)),u.specularMap&&(y.specularMap.value=u.specularMap,e(u.specularMap,y.specularMapTransform)),u.alphaTest>0&&(y.alphaTest.value=u.alphaTest);let x=t.get(u),S=x.envMap,M=x.envMapRotation;S&&(y.envMap.value=S,y.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Zu),y.reflectivity.value=u.reflectivity,y.ior.value=u.ior,y.refractionRatio.value=u.refractionRatio),u.lightMap&&(y.lightMap.value=u.lightMap,y.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,y.lightMapTransform)),u.aoMap&&(y.aoMap.value=u.aoMap,y.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,y.aoMapTransform))}function o(y,u){y.diffuse.value.copy(u.color),y.opacity.value=u.opacity,u.map&&(y.map.value=u.map,e(u.map,y.mapTransform))}function a(y,u){y.dashSize.value=u.dashSize,y.totalSize.value=u.dashSize+u.gapSize,y.scale.value=u.scale}function c(y,u,x,S){y.diffuse.value.copy(u.color),y.opacity.value=u.opacity,y.size.value=u.size*x,y.scale.value=S*.5,u.map&&(y.map.value=u.map,e(u.map,y.uvTransform)),u.alphaMap&&(y.alphaMap.value=u.alphaMap,e(u.alphaMap,y.alphaMapTransform)),u.alphaTest>0&&(y.alphaTest.value=u.alphaTest)}function l(y,u){y.diffuse.value.copy(u.color),y.opacity.value=u.opacity,y.rotation.value=u.rotation,u.map&&(y.map.value=u.map,e(u.map,y.mapTransform)),u.alphaMap&&(y.alphaMap.value=u.alphaMap,e(u.alphaMap,y.alphaMapTransform)),u.alphaTest>0&&(y.alphaTest.value=u.alphaTest)}function h(y,u){y.specular.value.copy(u.specular),y.shininess.value=Math.max(u.shininess,1e-4)}function f(y,u){u.gradientMap&&(y.gradientMap.value=u.gradientMap)}function d(y,u){y.metalness.value=u.metalness,u.metalnessMap&&(y.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,y.metalnessMapTransform)),y.roughness.value=u.roughness,u.roughnessMap&&(y.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,y.roughnessMapTransform)),u.envMap&&(y.envMapIntensity.value=u.envMapIntensity)}function p(y,u,x){y.ior.value=u.ior,u.diffuseRoughness>0&&(y.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),u.sheen>0&&(y.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),y.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(y.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,y.sheenColorMapTransform)),u.sheenRoughnessMap&&(y.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,y.sheenRoughnessMapTransform))),u.clearcoat>0&&(y.clearcoat.value=u.clearcoat,y.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(y.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,y.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(y.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===$e&&y.clearcoatNormalScale.value.negate())),u.dispersion>0&&(y.dispersion.value=u.dispersion),u.retroreflectivity>0&&(y.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(y.iridescence.value=u.iridescence,y.iridescenceIOR.value=u.iridescenceIOR,y.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(y.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,y.iridescenceMapTransform)),u.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),u.transmission>0&&(y.transmission.value=u.transmission,y.transmissionSamplerMap.value=x.texture,y.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(y.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,y.transmissionMapTransform)),y.thickness.value=u.thickness,u.thicknessMap&&(y.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=u.attenuationDistance,y.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(y.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(y.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=u.specularIntensity,y.specularColor.value.copy(u.specularColor),u.specularColorMap&&(y.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,y.specularColorMapTransform)),u.specularIntensityMap&&(y.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,y.specularIntensityMapTransform))}function g(y,u){u.matcap&&(y.matcap.value=u.matcap)}function b(y,u){let x=t.get(u).light;y.referencePosition.value.setFromMatrixPosition(x.matrixWorld),y.nearDistance.value=x.shadow.camera.near,y.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ky(i,t,e,n){let s={},r={};function o(x,S){let M=S.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,S){let M=s[x.id];M===void 0&&(g(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",y));let _=S.program;n.updateUBOMapping(x,_);let w=t.render.frame;r[x.id]!==w&&(l(x),r[x.id]=w)}function c(x){let S=i.createBuffer(),M=x.__size,_=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,_),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],M=x.uniforms,_=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,m=M.length;w<m;w++){let v=M[w];if(Array.isArray(v))for(let I=0,C=v.length;I<C;I++)h(v[I],w,I,_);else h(v,w,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,M,_){if(d(x,S,M,_)===!0){let w=x.__offset,m=x.value;if(Array.isArray(m)){let v=0;for(let I=0;I<m.length;I++){let C=m[I],L=b(C,!0);f(C,x.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function f(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function d(x,S,M,_){let w=x.value,m=S+"_"+M;if(Array.isArray(w)){_[m]===void 0&&(_[m]=[]);let v=_[m],I=!1;for(let C=0;C<w.length;C++)p(w[C],v,C)===!0&&(I=!0);return I}return p(w,_,m)}function p(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{let _=S[M];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(_.equals(x)===!1)return _.copy(x),!0}}return!1}function g(x){let S=x.uniforms,M=0,_=16;for(let m=0,v=S.length;m<v;m++){let I=Array.isArray(S[m])?S[m]:[S[m]];for(let C=0,L=I.length;C<L;C++){let R=I[C],z=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(S[m])||Array.isArray(R.value),N=M;for(let U=0,j=z.length;U<j;U++){let X=z[U],it=b(X,P),$=M%_,st=$%it.boundary,pt=$+st;M+=st,pt!==0&&_-pt<it.storage&&(M+=_-pt),U===0&&(N=M),M+=it.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((M-N)/Float32Array.BYTES_PER_ELEMENT),R.__offset=N}}let w=M%_;return w>0&&(M+=_-w),x.__size=M,x.__cache={},this}function b(x,S){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function y(x){let S=x.target;S.removeEventListener("dispose",y),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:u}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Un=null;function Iy(){return Un===null&&(Un=new li(Py,16,16,pi,Mn),Un.name="DFG_LUT",Un.minFilter=Ne,Un.magFilter=Ne,Un.wrapS=Rn,Un.wrapT=Rn,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}var La=class{constructor(t={}){let{canvas:e=uu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=on}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let b=p,y=new Set([Ko,Zo,Yo]),u=new Set([on,an,ys,Oi,qo,$o]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,w=null,m=[],v=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,R=null,z=null,P=null,N=null;this._outputColorSpace=sn;let O=0,U=0,j=null,X=-1,it=null,$=new me,st=new me,pt=null,V=new Ot(0),ut=0,ct=e.width,ft=e.height,ht=1,vt=null,Gt=null,Et=new me(0,0,ct,ft),Ht=new me(0,0,ct,ft),te=!1,Dt=new Di,le=new _o,Xt=!1,ce=!1,ee=new xe,Se=new G,ge=new me,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Je(){return j===null?ht:1}let H=n;function Qe(T,B){return e.getContext(T,B)}let Kt,he,wt,ye,It,Vt,k,A,Z,mt,dt,xt,Mt,at,lt,D,W,E,F,Y,nt,et,ot;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),H===null){let B="webgl2";if(H=Qe(B,T),H===null)throw Qe(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}At()}catch(T){throw e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ut("WebGLRenderer: "+T.message),T}function At(){Kt=new Wg(H),Kt.init(),nt=new Ty(H,Kt),he=new Ig(H,Kt,t,nt),wt=new Sy(H,Kt),he.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),z=H.createFramebuffer(),P=H.createFramebuffer(),N=H.createFramebuffer(),ye=new qg(H),It=new hy,Vt=new Ay(H,Kt,wt,It,he,nt,ye),k=new Hg(C),A=new jf(H),et=new kg(H,A),Z=new Xg(H,A,ye,et),mt=new Yg(H,Z,A,et,ye),E=new $g(H,he,Vt),lt=new Lg(It),dt=new cy(C,k,Kt,he,et,lt),xt=new Ry(C,It),Mt=new dy,at=new xy(Kt),W=new Rg(C,k,wt,mt,g,c),D=new by(C,mt,he),ot=new ky(H,ye,he,wt),F=new Pg(H,Kt,ye),Y=new jg(H,Kt,ye),ye.programs=dt.programs,C.capabilities=he,C.extensions=Kt,C.properties=It,C.renderLists=Mt,C.shadowMap=D,C.state=wt,C.info=ye}b!==on&&(I=new Kg(b,e.width,e.height,a,s,r));let K=new Ac(C,H);this.xr=K,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=Kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(T){T===void 0||T===ht||(ht=T,this.setSize(ct,ft,!1))},this.getSize=function(T){return T.set(ct,ft)},this.setSize=function(T,B,rt=!0){if(K.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=T,ft=B,e.width=Math.floor(T*ht),e.height=Math.floor(B*ht),rt===!0&&(e.style.width=T+"px",e.style.height=B+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(ct*ht,ft*ht).floor()},this.setDrawingBufferSize=function(T,B,rt){ct=T,ft=B,ht=rt,e.width=Math.floor(T*rt),e.height=Math.floor(B*rt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(b===on){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy($)},this.getViewport=function(T){return T.copy(Et)},this.setViewport=function(T,B,rt,Q){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,B,rt,Q),wt.viewport($.copy(Et).multiplyScalar(Je()).round())},this.getScissor=function(T){return T.copy(Ht)},this.setScissor=function(T,B,rt,Q){T.isVector4?Ht.set(T.x,T.y,T.z,T.w):Ht.set(T,B,rt,Q),wt.scissor(st.copy(Ht).multiplyScalar(Je()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(T){wt.setScissorTest(te=T)},this.setOpaqueSort=function(T){vt=T},this.setTransparentSort=function(T){Gt=T},this.getClearColor=function(T){return T.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,rt=!0){let Q=0;if(T){let tt=!1;if(j!==null){let bt=j.texture.format;tt=y.has(bt)}if(tt){let bt=j.texture.type,zt=u.has(bt),St=W.getClearColor(),Ct=W.getClearAlpha(),Lt=St.r,Bt=St.g,Jt=St.b;zt?(x[0]=Lt,x[1]=Bt,x[2]=Jt,x[3]=Ct,H.clearBufferuiv(H.COLOR,0,x)):(S[0]=Lt,S[1]=Bt,S[2]=Jt,S[3]=Ct,H.clearBufferiv(H.COLOR,0,S))}else Q|=H.COLOR_BUFFER_BIT}B&&(Q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&H.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),R=T},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),I!==null&&I.dispose(),W.dispose(),Mt.dispose(),at.dispose(),Vt.dispose(),It.dispose(),k.dispose(),mt.dispose(),Z.dispose(),et.dispose(),ot.dispose(),dt.dispose(),K.dispose(),K.removeEventListener("sessionstart",ks),K.removeEventListener("sessionend",Xc),Si.stop()};function yt(T){T.preventDefault(),lc("WebGLRenderer: Context Lost."),L=!0}function _t(){lc("WebGLRenderer: Context Restored."),L=!1;let T=ye.autoReset,B=D.enabled,rt=D.autoUpdate,Q=D.needsUpdate,tt=D.type;At(),ye.autoReset=T,D.enabled=B,D.autoUpdate=rt,D.needsUpdate=Q,D.type=tt}function gt(T){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Nt(T){let B=T.target;B.removeEventListener("dispose",Nt),Zt(B)}function Zt(T){Me(T),It.remove(T)}function Me(T){let B=It.get(T).programs;B!==void 0&&(B.forEach(function(rt){dt.releaseProgram(rt)}),(T.isShaderMaterial||T.isNodeMaterial)&&dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,rt,Q,tt,bt){B===null&&(B=Ae);let zt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,St=$d(T,B,rt,Q,tt);wt.setMaterial(Q,zt);let Ct=rt.index,Lt=1;if(Q.wireframe===!0){if(Ct=Z.getWireframeAttribute(rt),Ct===void 0)return;Lt=2}let Bt=rt.drawRange,Jt=rt.attributes.position,Pt=Bt.start*Lt,qt=(Bt.start+Bt.count)*Lt;bt!==null&&(Pt=Math.max(Pt,bt.start*Lt),qt=Math.min(qt,(bt.start+bt.count)*Lt)),Ct!==null?(Pt=Math.max(Pt,0),qt=Math.min(qt,Ct.count)):Jt!=null&&(Pt=Math.max(Pt,0),qt=Math.min(qt,Jt.count));let ve=qt-Pt;if(ve<0||ve===1/0)return;et.setup(tt,Q,St,rt,Ct);let ue,oe=F;if(Ct!==null&&(ue=A.get(Ct),oe=Y,oe.setIndex(ue)),tt.isMesh)Q.wireframe===!0?(wt.setLineWidth(Q.wireframeLinewidth*Je()),oe.setMode(H.LINES)):oe.setMode(H.TRIANGLES);else if(tt.isLine){let Ue=Q.linewidth;Ue===void 0&&(Ue=1),wt.setLineWidth(Ue*Je()),tt.isLineSegments?oe.setMode(H.LINES):tt.isLineLoop?oe.setMode(H.LINE_LOOP):oe.setMode(H.LINE_STRIP)}else tt.isPoints?oe.setMode(H.POINTS):tt.isSprite&&oe.setMode(H.TRIANGLES);if(tt.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))oe.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Ue=tt._multiDrawStarts,Rt=tt._multiDrawCounts,Xe=tt._multiDrawCount,ie=Ct?A.get(Ct).bytesPerElement:1,Ai=It.get(Q).currentProgram.getUniforms();for(let Oe=0;Oe<Xe;Oe++)Ai.setValue(H,"_gl_DrawID",Oe),oe.render(Ue[Oe]/ie,Rt[Oe])}else if(tt.isInstancedMesh)oe.renderInstances(Pt,ve,tt.count);else if(rt.isInstancedBufferGeometry){let Ue=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Rt=Math.min(rt.instanceCount,Ue);oe.renderInstances(Pt,ve,Rt)}else oe.render(Pt,ve)};function Qn(T,B,rt,Q){R!==null&&T.isNodeMaterial&&R.setObject(Q,T),Xt===!0&&lt.setState(T,rt,!1),T.transparent===!0&&T.side===fn&&T.forceSinglePass===!1?(T.side=$e,T.needsUpdate=!0,Ps(T,B,Q),T.side=dn,T.needsUpdate=!0,Ps(T,B,Q),T.side=fn):Ps(T,B,Q)}this.compile=function(T,B,rt=null){rt===null&&(rt=T),R!==null&&R.renderStart(T,B,rt),w=at.get(rt),w.init(B),v.push(w),rt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(B.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),T!==rt&&T.traverseVisible(function(tt){tt.isLight&&tt.layers.test(B.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),w.setupLights(),R!==null&&R.updateLights(w.state.lightsArray),ce=this.localClippingEnabled,Xt=lt.init(this.clippingPlanes,ce),Xt===!0&&lt.setGlobalState(this.clippingPlanes,B),R!==null&&D.render(w.state.shadowsArray,rt,B);let Q=new Set;return T.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let bt=tt.material;if(bt)if(Array.isArray(bt))for(let zt=0;zt<bt.length;zt++){let St=bt[zt];Qn(St,rt,B,tt),Q.add(St)}else Qn(bt,rt,B,tt),Q.add(bt)}),w=v.pop(),R!==null&&R.renderEnd(),Q},this.compileAsync=function(T,B,rt=null){let Q=this.compile(T,B,rt);return new Promise(tt=>{function bt(){if(Q.forEach(function(zt){let Ct=It.get(zt).currentProgram;(Ct===void 0||Ct.isReady())&&Q.delete(zt)}),Q.size===0){tt(T);return}setTimeout(bt,10)}Kt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Wn=null;function ln(T){Wn&&Wn(T)}function ks(){Si.stop()}function Xc(){Si.start()}let Si=new Bu;Si.setAnimationLoop(ln),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(T){Wn=T,K.setAnimationLoop(T),T===null?Si.stop():Si.start()},K.addEventListener("sessionstart",ks),K.addEventListener("sessionend",Xc),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;R!==null&&R.renderStart(T,B);let rt=K.enabled===!0&&K.isPresenting===!0,Q=I!==null&&(j===null||rt)&&I.begin(C,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,B,j),w=at.get(T,v.length),w.init(B),w.state.textureUnits=Vt.getTextureUnits(),v.push(w),ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?le.setFromArrayCamera(B):Dt.setFromProjectionMatrix(ee,hn,B.reversedDepth),ce=this.localClippingEnabled,Xt=lt.init(this.clippingPlanes,ce),_=Mt.get(T,m.length),_.init(),m.push(_),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let zt=C.xr.getDepthSensingMesh();zt!==null&&tl(zt,B,-1/0,C.sortObjects)}tl(T,B,0,C.sortObjects),_.finish(),R!==null&&R.updateLights(w.state.lightsArray),C.sortObjects===!0&&_.sort(vt,Gt),Ie=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ie&&W.addToRenderList(_,T),this.info.autoReset===!0&&this.info.reset(),Xt===!0&&lt.beginShadows();let tt=w.state.shadowsArray;if(D.render(tt,T,B),Xt===!0&&lt.endShadows(),(Q&&I.hasRenderPass())===!1){let zt=_.opaque,St=_.transmissive;if(w.setupLights(),B.isArrayCamera){let Ct=B.cameras;if(St.length>0)for(let Lt=0,Bt=Ct.length;Lt<Bt;Lt++){let Jt=Ct[Lt];qc(zt,St,T,Jt)}Ie&&W.render(T);for(let Lt=0,Bt=Ct.length;Lt<Bt;Lt++){let Jt=Ct[Lt];jc(_,T,Jt,Jt.viewport)}}else St.length>0&&qc(zt,St,T,B),Ie&&W.render(T),jc(_,T,B)}j!==null&&U===0&&(Vt.updateMultisampleRenderTarget(j),Vt.updateRenderTargetMipmap(j)),Q&&I.end(C),T.isScene===!0&&T.onAfterRender(C,T,B),et.resetDefaultState(),X=-1,it=null,v.pop(),v.length>0?(w=v[v.length-1],Vt.setTextureUnits(w.state.textureUnits),Xt===!0&&lt.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?_=m[m.length-1]:_=null,R!==null&&R.renderEnd()};function tl(T,B,rt,Q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)rt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let zt=B.isArrayCamera?le:Dt;if(!T.frustumCulled||T.intersectsFrustum(zt)){Q&&ge.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ee);let St=mt.update(T),Ct=T.material;Ct.visible&&_.push(T,St,Ct,rt,ge.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let zt=B.isArrayCamera?le:Dt;if(!T.frustumCulled||T.intersectsFrustum(zt)){let St=mt.update(T),Ct=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ge.copy(T.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ge.copy(St.boundingSphere.center)),ge.applyMatrix4(T.matrixWorld).applyMatrix4(ee)),Array.isArray(Ct)){let Lt=St.groups;for(let Bt=0,Jt=Lt.length;Bt<Jt;Bt++){let Pt=Lt[Bt],qt=Ct[Pt.materialIndex];qt&&qt.visible&&_.push(T,St,qt,rt,ge.z,Pt,B)}}else Ct.visible&&_.push(T,St,Ct,rt,ge.z,null,B)}}}let bt=T.children;for(let zt=0,St=bt.length;zt<St;zt++)tl(bt[zt],B,rt,Q)}function jc(T,B,rt,Q){let{opaque:tt,transmissive:bt,transparent:zt}=T;w.setupLightsView(rt),Xt===!0&&lt.setGlobalState(C.clippingPlanes,rt),Q&&wt.viewport($.copy(Q)),tt.length>0&&Tr(tt,B,rt),bt.length>0&&Tr(bt,B,rt),zt.length>0&&Tr(zt,B,rt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function qc(T,B,rt,Q){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){let Pt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new Fe(1,1,{generateMipmaps:!0,type:Pt?Mn:on,minFilter:Ui,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let bt=w.state.transmissionRenderTarget[Q.id],zt=Q.viewport||$;bt.setSize(zt.z*C.transmissionResolutionScale,zt.w*C.transmissionResolutionScale);let St=C.getRenderTarget(),Ct=C.getActiveCubeFace(),Lt=C.getActiveMipmapLevel();C.setRenderTarget(bt),C.getClearColor(V),ut=C.getClearAlpha(),ut<1&&C.setClearColor(16777215,.5),C.clear(),Ie&&W.render(rt);let Bt=C.toneMapping;C.toneMapping=Nn;let Jt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),Xt===!0&&lt.setGlobalState(C.clippingPlanes,Q),Tr(T,rt,Q),Vt.updateMultisampleRenderTarget(bt),Vt.updateRenderTargetMipmap(bt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let qt=0,ve=B.length;qt<ve;qt++){let ue=B[qt],{object:oe,geometry:Ue,material:Rt,group:Xe}=ue;if(Rt.side===fn&&oe.layers.test(Q.layers)){let ie=Rt.side;Rt.side=$e,Rt.needsUpdate=!0,$c(oe,rt,Q,Ue,Rt,Xe),Rt.side=ie,Rt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Vt.updateMultisampleRenderTarget(bt),Vt.updateRenderTargetMipmap(bt))}C.setRenderTarget(St,Ct,Lt),C.setClearColor(V,ut),Jt!==void 0&&(Q.viewport=Jt),C.toneMapping=Bt}function Tr(T,B,rt){let Q=B.isScene===!0?B.overrideMaterial:null;for(let tt=0,bt=T.length;tt<bt;tt++){let zt=T[tt],{object:St,geometry:Ct,group:Lt}=zt,Bt=zt.material;Bt.allowOverride===!0&&Q!==null&&(Bt=Q),St.layers.test(rt.layers)&&$c(St,B,rt,Ct,Bt,Lt)}}function $c(T,B,rt,Q,tt,bt){R!==null&&tt.isNodeMaterial&&R.setObject(T,tt),T.onBeforeRender(C,B,rt,Q,tt,bt),T.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),tt.onBeforeRender(C,B,rt,Q,T,bt),tt.transparent===!0&&tt.side===fn&&tt.forceSinglePass===!1?(tt.side=$e,tt.needsUpdate=!0,C.renderBufferDirect(rt,B,Q,tt,T,bt),tt.side=dn,tt.needsUpdate=!0,C.renderBufferDirect(rt,B,Q,tt,T,bt),tt.side=fn):C.renderBufferDirect(rt,B,Q,tt,T,bt),T.onAfterRender(C,B,rt,Q,tt,bt)}function Yc(T){let B=0;for(let rt of T)rt.texture!==null&&B++;return B}function Ps(T,B,rt){B.isScene!==!0&&(B=Ae);let Q=It.get(T),tt=w.state.lights,bt=w.state.shadowsArray,zt=tt.state.version,St=dt.getParameters(T,tt.state,bt,B,rt,w.state.lightProbeGridArray),Ct=dt.getProgramCacheKey(St),Lt=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,Q.fog=B.fog;let Bt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=k.get(T.envMap||Q.environment,Bt),Q.envMapRotation=Q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Lt===void 0&&(T.addEventListener("dispose",Nt),Lt=new Map,Q.programs=Lt,Q.programVariants=new Map);let Jt=Lt.get(Ct);if(Jt!==void 0){if(Q.currentProgram===Jt&&Q.lightsStateVersion===zt)return Kc(T,St),Jt}else St.uniforms=dt.getUniforms(T),R!==null&&T.isNodeMaterial&&R.build(T,rt,St),T.onBeforeCompile(St,C),Jt=dt.acquireProgram(St,Ct),Lt.set(Ct,Jt),Q.uniforms=St.uniforms;let Pt=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pt.clippingPlanes=lt.uniform),Kc(T,St),Q.needsLights=Zd(T),Q.lightsStateVersion=zt,Q.needsLights&&(Pt.ambientLightColor.value=tt.state.ambient,Pt.sunLights.value=tt.state.sun,Pt.sunLightShadows.value=tt.state.sunShadow,Pt.directionalLights.value=tt.state.directional,Pt.directionalLightShadows.value=tt.state.directionalShadow,Pt.spotLights.value=tt.state.spot,Pt.spotLightShadows.value=tt.state.spotShadow,Pt.rectAreaLights.value=tt.state.rectArea,Pt.ltc_1.value=tt.state.rectAreaLTC1,Pt.ltc_2.value=tt.state.rectAreaLTC2,Pt.pointLights.value=tt.state.point,Pt.pointLightShadows.value=tt.state.pointShadow,Pt.hemisphereLights.value=tt.state.hemi,Pt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Pt.sunShadowCascade.value=tt.state.sunShadowCascade,Pt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Pt.spotLightMatrix.value=tt.state.spotLightMatrix,Pt.spotLightMap.value=tt.state.spotLightMap,Pt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Yc(w.state.lightProbeGridArray),Q.currentProgram=Jt,Q.uniformsList=null,Jt}function qd(T,B,rt,Q,tt){let bt=It.get(T),zt=bt.currentProgram.id+","+Q+","+tt,St=bt.programVariants.get(zt);return St===void 0?(St=Ps(T,B,rt),bt.programVariants.set(zt,St)):(bt.currentProgram=St,bt.uniformsList=null,bt.outputColorSpace=Q,bt.toneMapping=tt),St}function Zc(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=xs.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Kc(T,B){let rt=It.get(T);rt.outputColorSpace=B.outputColorSpace,rt.batching=B.batching,rt.batchingColor=B.batchingColor,rt.instancing=B.instancing,rt.instancingColor=B.instancingColor,rt.instancingMorph=B.instancingMorph,rt.skinning=B.skinning,rt.morphTargets=B.morphTargets,rt.morphNormals=B.morphNormals,rt.morphColors=B.morphColors,rt.morphTargetsCount=B.morphTargetsCount,rt.numClippingPlanes=B.numClippingPlanes,rt.numIntersection=B.numClipIntersection,rt.vertexAlphas=B.vertexAlphas,rt.vertexTangents=B.vertexTangents,rt.toneMapping=B.toneMapping}function $d(T,B,rt,Q,tt){B.isScene!==!0&&(B=Ae),Vt.resetTextureUnits();let bt=B.fog,zt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?B.environment:null,St=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Qt.workingColorSpace,Ct=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Lt=k.get(Q.envMap||zt,Ct),Bt=Q.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Jt=!!rt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Pt=!!rt.morphAttributes.position,qt=!!rt.morphAttributes.normal,ve=!!rt.morphAttributes.color,ue=Nn;Q.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ue=C.toneMapping);let oe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ue=oe!==void 0?oe.length:0,Rt=It.get(Q),Xe=w.state.lights;if(Xt===!0&&(ce===!0||T!==it)){let fe=T===it&&Q.id===X;lt.setState(Q,T,fe)}let ie=!1,Ai=!1;Q.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Xe.state.version||tt.isBatchedMesh&&Rt.batching===!1||!tt.isBatchedMesh&&Rt.batching===!0||tt.isBatchedMesh&&Rt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Rt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Rt.instancing===!1||!tt.isInstancedMesh&&Rt.instancing===!0||tt.isSkinnedMesh&&Rt.skinning===!1||!tt.isSkinnedMesh&&Rt.skinning===!0||tt.isInstancedMesh&&Rt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Rt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Rt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Rt.instancingMorph===!1&&tt.morphTexture!==null||Rt.envMap!==Lt||Q.fog===!0&&Rt.fog!==bt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==lt.numPlanes||Rt.numIntersection!==lt.numIntersection)||Rt.vertexAlphas!==Bt||Rt.vertexTangents!==Jt||Rt.morphTargets!==Pt||Rt.morphNormals!==qt||Rt.morphColors!==ve||Rt.morphTargetsCount!==Ue||Rt.numLightProbeGrids!==Yc(w.state.lightProbeGridArray)?ie=!0:(Rt.outputColorSpace!==St||Rt.toneMapping!==ue)&&(Ai=!0):(ie=!0,Rt.__version=Q.version);let Oe=Rt.currentProgram;(ie===!0||Ai===!0)&&(Oe=Ai===!0?qd(Q,B,tt,St,ue):Ps(Q,B,tt),R&&Q.isNodeMaterial&&R.onUpdateProgram(Q,Oe,Rt));let Er=!1,ti=!1,Ti=!1,ne=Oe.getUniforms(),Re=Rt.uniforms;if(wt.useProgram(Oe.program)&&(Er=!0,ti=!0,Ti=!0),Q.id!==X&&(X=Q.id,ti=!0),Er||it!==T){wt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ne.setValue(H,"projectionMatrix",T.projectionMatrix),ne.setValue(H,"viewMatrix",T.matrixWorldInverse);let Ee=ne.map.cameraPosition;Ee!==void 0&&Ee.setValue(H,Se.setFromMatrixPosition(T.matrixWorld)),he.logarithmicDepthBuffer&&ne.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ne.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),it!==T&&(it=T,ti=!0,Ti=!0)}if(Rt.needsLights&&(Xe.state.sunShadowMap.length>0&&ne.setValue(H,"sunShadowMap",Xe.state.sunShadowMap,Vt),Xe.state.directionalShadowMap.length>0&&ne.setValue(H,"directionalShadowMap",Xe.state.directionalShadowMap,Vt),Xe.state.spotShadowMap.length>0&&ne.setValue(H,"spotShadowMap",Xe.state.spotShadowMap,Vt),Xe.state.pointShadowMap.length>0&&ne.setValue(H,"pointShadowMap",Xe.state.pointShadowMap,Vt)),tt.isSkinnedMesh){ne.setOptional(H,tt,"bindMatrix"),ne.setOptional(H,tt,"bindMatrixInverse");let fe=tt.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),ne.setValue(H,"boneTexture",fe.boneTexture,Vt))}tt.isBatchedMesh&&(ne.setOptional(H,tt,"batchingTexture"),ne.setValue(H,"batchingTexture",tt._matricesTexture,Vt),ne.setOptional(H,tt,"batchingIdTexture"),ne.setValue(H,"batchingIdTexture",tt._indirectTexture,Vt),ne.setOptional(H,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ne.setValue(H,"batchingColorTexture",tt._colorsTexture,Vt));let pn=rt.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&E.update(tt,rt,Oe),(ti||Rt.receiveShadow!==tt.receiveShadow)&&(Rt.receiveShadow=tt.receiveShadow,ne.setValue(H,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&B.environment!==null&&(Re.envMapIntensity.value=B.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=Iy()),ti){if(ne.setValue(H,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&Yd(Re,Ti),bt&&Q.fog===!0&&xt.refreshFogUniforms(Re,bt),xt.refreshMaterialUniforms(Re,Q,ht,ft,w.state.transmissionRenderTarget[T.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let fe=M,Ee=0;for(let En of w.state.lightProbeGridArray)En.texture!==null&&(fe.textures[Ee]=En.texture,fe.min[Ee]=En.boundingBox.min,fe.max[Ee]=En.boundingBox.max,fe.resolution[Ee]=En.resolution,fe.intensity[Ee]=En.intensity,Ee++);for(let En in fe)fe[En].length=Ee;Re.probesSH.value=fe.textures,Re.probesMin.value=fe.min,Re.probesMax.value=fe.max,Re.probesResolution.value=fe.resolution,Re.probesIntensity.value=fe.intensity}xs.upload(H,Zc(Rt),Re,Vt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(xs.upload(H,Zc(Rt),Re,Vt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ne.setValue(H,"center",tt.center),ne.setValue(H,"modelViewMatrix",tt.modelViewMatrix),ne.setValue(H,"normalMatrix",tt.normalMatrix),ne.setValue(H,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let fe=Q.uniformsGroups;for(let Ee=0,En=fe.length;Ee<En;Ee++){let Qc=fe[Ee];ot.update(Qc,Oe),ot.bind(Qc,Oe)}}return Oe}function Yd(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Zd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,B,rt){let Q=It.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),It.get(T.texture).__webglTexture=B,It.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:rt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let rt=It.get(T);rt.__webglFramebuffer=B,rt.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,rt=0){j=T,O=B,U=rt;let Q=null,tt=!1,bt=!1;if(T){let St=It.get(T);if(St.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(H.FRAMEBUFFER,St.__webglFramebuffer),$.copy(T.viewport),st.copy(T.scissor),pt=T.scissorTest,wt.viewport($),wt.scissor(st),wt.setScissorTest(pt),X=-1;return}else if(St.__webglFramebuffer===void 0)Vt.setupRenderTarget(T);else if(St.__hasExternalTextures)Vt.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Bt=T.depthTexture;if(St.__boundDepthTexture!==Bt){if(Bt!==null&&It.has(Bt)&&(T.width!==Bt.image.width||T.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(T)}}let Ct=T.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(bt=!0);let Lt=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Lt[B])?Q=Lt[B][rt]:Q=Lt[B],tt=!0):T.samples>0&&Vt.useMultisampledRTT(T)===!1?Q=It.get(T).__webglMultisampledFramebuffer:Array.isArray(Lt)?Q=Lt[rt]:Q=Lt,$.copy(T.viewport),st.copy(T.scissor),pt=T.scissorTest}else $.copy(Et).multiplyScalar(ht).round(),st.copy(Ht).multiplyScalar(ht).round(),pt=te;if(rt!==0&&(Q=z),wt.bindFramebuffer(H.FRAMEBUFFER,Q)&&wt.drawBuffers(T,Q),wt.viewport($),wt.scissor(st),wt.setScissorTest(pt),tt){let St=It.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,St.__webglTexture,rt)}else if(bt){let St=B;for(let Ct=0;Ct<T.textures.length;Ct++){let Lt=It.get(T.textures[Ct]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ct,Lt.__webglTexture,rt,St)}}else if(T!==null&&rt!==0){let St=It.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,St.__webglTexture,rt)}X=-1};function Jc(T){let B=It.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=he.textureFormatReadable(T.format),B.__typeReadable=he.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,rt,Q,tt,bt,zt,St=0){if(!(T&&T.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Lt=wt.getBoundFramebuffer(H.READ_FRAMEBUFFER);wt.bindFramebuffer(H.READ_FRAMEBUFFER,Ct);try{let Bt=T.textures[St],Jt=Bt.format,Pt=Bt.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+St);let qt=Jc(Bt);if(qt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Q&&rt>=0&&rt<=T.height-tt&&H.readPixels(B,rt,Q,tt,nt.convert(Jt),nt.convert(Pt),bt)}finally{wt.bindFramebuffer(H.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,B,rt,Q,tt,bt,zt,St=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(B>=0&&B<=T.width-Q&&rt>=0&&rt<=T.height-tt){let Lt=wt.getBoundFramebuffer(H.READ_FRAMEBUFFER);wt.bindFramebuffer(H.READ_FRAMEBUFFER,Ct);let Bt=T.textures[St],Jt=Bt.format,Pt=Bt.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+St);let qt=Jc(Bt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.bufferData(H.PIXEL_PACK_BUFFER,bt.byteLength,H.STREAM_READ),H.readPixels(B,rt,Q,tt,nt.convert(Jt),nt.convert(Pt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);let ue=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await fu(H,ue,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,bt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ve),H.deleteSync(ue),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,rt=0){let Q=Math.pow(2,-rt),tt=Math.floor(T.image.width*Q),bt=Math.floor(T.image.height*Q),zt=B!==null?B.x:0,St=B!==null?B.y:0;Vt.setTexture2D(T,0),wt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,rt,0,0,zt,St,tt,bt),wt.unbindTexture()},this.copyTextureToTexture=function(T,B,rt=null,Q=null,tt=0,bt=0){let zt,St,Ct,Lt,Bt,Jt,Pt,qt,ve,ue=T.isCompressedTexture?T.mipmaps[bt]:T.image;if(rt!==null)zt=rt.max.x-rt.min.x,St=rt.max.y-rt.min.y,Ct=rt.isBox3?rt.max.z-rt.min.z:1,Lt=rt.min.x,Bt=rt.min.y,Jt=rt.isBox3?rt.min.z:0;else{let ne=Math.pow(2,-tt);zt=Math.floor(T.width*ne),St=Math.floor(T.height*ne),T.isDataArrayTexture?Ct=ue.depth:T.isData3DTexture?Ct=Math.floor(ue.depth*ne):Ct=1,Lt=0,Bt=0,Jt=0}Q!==null?(Pt=Q.x,qt=Q.y,ve=Q.z):(Pt=0,qt=0,ve=0);let oe=nt.convert(B.format),Ue=nt.convert(B.type),Rt;B.isData3DTexture?(Vt.setTexture3D(B,0),Rt=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Vt.setTexture2DArray(B,0),Rt=H.TEXTURE_2D_ARRAY):(Vt.setTexture2D(B,0),Rt=H.TEXTURE_2D),wt.activeTexture(H.TEXTURE0),wt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),wt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),wt.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Xe=wt.getParameter(H.UNPACK_ROW_LENGTH),ie=wt.getParameter(H.UNPACK_IMAGE_HEIGHT),Ai=wt.getParameter(H.UNPACK_SKIP_PIXELS),Oe=wt.getParameter(H.UNPACK_SKIP_ROWS),Er=wt.getParameter(H.UNPACK_SKIP_IMAGES);wt.pixelStorei(H.UNPACK_ROW_LENGTH,ue.width),wt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ue.height),wt.pixelStorei(H.UNPACK_SKIP_PIXELS,Lt),wt.pixelStorei(H.UNPACK_SKIP_ROWS,Bt),wt.pixelStorei(H.UNPACK_SKIP_IMAGES,Jt);let ti=T.isDataArrayTexture||T.isData3DTexture,Ti=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let ne=It.get(T),Re=It.get(B),pn=It.get(ne.__renderTarget),fe=It.get(Re.__renderTarget);wt.bindFramebuffer(H.READ_FRAMEBUFFER,pn.__webglFramebuffer),wt.bindFramebuffer(H.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Ee=0;Ee<Ct;Ee++)ti&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.get(T).__webglTexture,tt,Jt+Ee),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.get(B).__webglTexture,bt,ve+Ee)),H.blitFramebuffer(Lt,Bt,Lt+zt,Bt+St,Pt,qt,Pt+zt,qt+St,H.DEPTH_BUFFER_BIT,H.NEAREST);wt.bindFramebuffer(H.READ_FRAMEBUFFER,null),wt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(tt!==0||T.isRenderTargetTexture||It.has(T)){let ne=It.get(T),Re=It.get(B);wt.bindFramebuffer(H.READ_FRAMEBUFFER,P),wt.bindFramebuffer(H.DRAW_FRAMEBUFFER,N);for(let pn=0;pn<Ct;pn++)ti?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ne.__webglTexture,tt,Jt+pn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ne.__webglTexture,tt),Ti?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Re.__webglTexture,bt,ve+pn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Re.__webglTexture,bt),tt!==0?H.blitFramebuffer(Lt,Bt,Lt+zt,Bt+St,Pt,qt,Pt+zt,qt+St,H.COLOR_BUFFER_BIT,H.NEAREST):Ti?H.copyTexSubImage3D(Rt,bt,Pt,qt,ve+pn,Lt,Bt,zt,St):H.copyTexSubImage2D(Rt,bt,Pt,qt,Lt,Bt,zt,St);wt.bindFramebuffer(H.READ_FRAMEBUFFER,null),wt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ti?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Rt,bt,Pt,qt,ve,zt,St,Ct,oe,Ue,ue.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Rt,bt,Pt,qt,ve,ue.width,ue.height,Ct,oe,ue.data):H.texSubImage3D(Rt,bt,Pt,qt,ve,zt,St,Ct,oe,Ue,ue):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,bt,Pt,qt,zt,St,oe,Ue,ue.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,bt,Pt,qt,ue.width,ue.height,oe,ue.data):H.texSubImage2D(H.TEXTURE_2D,bt,Pt,qt,zt,St,oe,Ue,ue);wt.pixelStorei(H.UNPACK_ROW_LENGTH,Xe),wt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ie),wt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ai),wt.pixelStorei(H.UNPACK_SKIP_ROWS,Oe),wt.pixelStorei(H.UNPACK_SKIP_IMAGES,Er),bt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Rt),wt.unbindTexture()},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&Vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Vt.setTextureCube(T,0):T.isData3DTexture?Vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Vt.setTexture2DArray(T,0):Vt.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){O=0,U=0,j=null,wt.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Fa="vec2 mcUV(vec3 n, vec3 v){ vec3 x = normalize(vec3(v.z, 0., -v.x)), y = cross(v, x); return vec2(dot(x, n), dot(y, n)) * .492 + .5; }",Ly=`uniform highp sampler2D glebia; uniform vec2 rozm; uniform vec2 zakres;
float gl(vec2 u){ float d = texture2D(glebia, u).r; return zakres.x * zakres.y / (zakres.y - d * (zakres.y - zakres.x)); }
// mi\u0119kki cie\u0144, kt\xF3ry nerw rzuca na to, co pod nim le\u017Cy (liczony z g\u0142\u0119bi, wi\u0119c dzia\u0142a przy ka\u017Cdym obrocie)
float cienNerwu(float z, float px){ vec2 u = gl_FragCoord.xy / rozm; float R = clamp(5.5 / px, 1.4, 30.), s = 0.; vec2 o = vec2(-.42, .62) * R;
  for (int i = 0; i < 12; i++){ float f = float(i) + .5, a = f * 2.39996, q = sqrt(f / 12.) * R; float d = z - gl(u + (o + vec2(cos(a), sin(a)) * q) / rozm); s += smoothstep(.1, 1.6, d) * exp(-max(d, 0.) / 38.); }
  return s / 12.; }`,Ua={dzien:{cien:"#8D74BE",cienN:"#7A5A86",skora:"#7E5FBF",skoraSila:.62,duch:"#B79BE0",napis:"#2A1A47",linia:"#7C69A6",silaCienia:.62},noc:{cien:"#140A2C",cienN:"#0A0418",skora:"#9C7BFF",skoraSila:.55,duch:"#6E57A8",napis:"#F1EAFF",linia:"#A794D6",silaCienia:.75}};function Tc({mcap:i,motyw:t,wspolne:e,stan:n,wst:s,szklo:r=!1,barwa:o="#ffffff",cienAO:a,jasnosc:c=1,wlokna:l=0,lustro:h=0}){let f=Ua[t];return new be({transparent:r,depthWrite:!0,side:dn,uniforms:{...e,mcap:{value:i},uMin:{value:new G},uSk:{value:1},cien:{value:new Ot(a||f.cien).convertLinearToSRGB()},silaC:{value:f.silaCienia},stan:{value:n},wst:{value:new kt(...s)},barwa:{value:new Ot(o).convertLinearToSRGB().multiplyScalar(c)},cienN:{value:new Ot(f.cienN).convertLinearToSRGB()}},vertexShader:`attribute vec2 oc; attribute float ao, ob; uniform vec3 uMin; uniform float uSk; uniform sampler2D stan; uniform vec2 wst; varying vec3 vN, vV, vP; varying float vA; varying vec4 vS;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vS = texture2D(stan, (vec2(mod(ob, wst.x), floor(ob / wst.x)) + .5) / wst); vP = uMin + position * uSk; vec4 p = modelViewMatrix * vec4(vP, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; vA = ao; gl_Position = projectionMatrix * p; if (vS.x < .004) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`uniform sampler2D mcap; uniform vec3 cien, barwa, cienN; uniform float silaC, pxMm; varying vec3 vN, vV, vP; varying float vA; varying vec4 vS; ${Fa} ${Ly}
      void main(){ ${r?"if (vS.x > .995) discard;":"if (vS.x <= .995) discard;"}
        vec3 n = normalize(vN), v = normalize(vV); vec3 c = texture2D(mcap, mcUV(n, v)).rgb * barwa * vS.yzw; float z = vV.z, nv = clamp(dot(n, v), 0., 1.);
        float a = smoothstep(.04, .86, vA); c *= mix(cien, vec3(1.), mix(1., a, .92)); 
        ${l?"float w = sin(vP.y * 3.4 + sin(vP.x * .35) * .9 + sin(vP.y * .7) * 2.) * .5 + sin(vP.y * 8.1 + vP.x * .12 + 1.) * .35; c *= 1. + w * .085;":""}
        float s = cienNerwu(z, z * pxMm); c *= mix(vec3(1.), cienN, s * silaC);
        ${r?`float f = pow(1. - nv, 2.2);${h?" float bl = smoothstep(.80, 1., dot(texture2D(mcap, mcUV(n, v)).rgb, vec3(.3, .5, .2))); gl_FragColor = vec4(mix(c, vec3(1.), bl * "+(t==="noc"?".12":".7")+"), clamp(vS.x * (.30 + 1.5 * f + .5 * (1. - a)) + bl * "+(t==="noc"?".10":".30")+" * smoothstep(0., .12, vS.x), 0., 1.));":" gl_FragColor = vec4(c, clamp(vS.x * (.35 + 1.2 * f), 0., 1.));"}`:"gl_FragColor = vec4(c, 1.);"} }`})}function Oa({zloto:i,porcelana:t,motyw:e,wspolne:n,stan:s,wst:r,przeswit:o=!1,glebia:a=!1}){let c=Ua[e];return new be({transparent:o,depthWrite:!o,...o?{depthFunc:os}:{},side:dn,uniforms:{...n,zloto:{value:i},porc:{value:t},stan:{value:s},wst:{value:new kt(...r)},duch:{value:new Ot(c.duch).convertLinearToSRGB()},noc:{value:e==="noc"?1:0}},vertexShader:`attribute vec4 nn, tt, dd; uniform sampler2D stan; uniform vec2 wst; uniform float pxMm, minPx, grub, wzrost; varying vec3 vN, vV, vT; varying vec4 vS; varying float vS0, vK, vR, vPx;
      void main(){ vS = texture2D(stan, (vec2(mod(dd.z, wst.x), floor(dd.z / wst.x)) + .5) / wst); if (vS.w > 1.5 && dd.y > vS.w) vS = vec4(vS.x, 0., 1., 1.); vec4 p = modelViewMatrix * vec4(position, 1.); float px = -p.z * pxMm; vec3 n = normalize(normalMatrix * nn.xyz);
        float r = dd.x * grub * mix(1., .72, vS.z) * mix(1., 1.16, vS.y); r = max(r, minPx * px * mix(1., .6, vS.z) * (dd.x > 1.4 ? 1.25 : dd.x > .8 ? 1. : .72)) * vS.x * smoothstep(wzrost, wzrost - 90., dd.y); float ros = step(dd.y, wzrost);
        ${a?"r = max(r, px * 1.1) * ros;":""}
        p.xyz += n * r; vN = n; vV = -p.xyz; vT = normalMatrix * tt.xyz; vS0 = dd.y; vK = dd.w; vR = r / px; vPx = px; gl_Position = projectionMatrix * p; if (vS.x < .01) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:a?"void main(){ gl_FragColor = vec4(1.); }":`uniform sampler2D zloto, porc; uniform vec3 duch; uniform float noc, impuls; varying vec3 vN, vV, vT; varying vec4 vS; varying float vS0, vK, vR, vPx; ${Fa}
      void main(){ vec3 n = normalize(vN), v = normalize(vV), t = normalize(vT), b = cross(t, n);
        float blisko = smoothstep(3.2, 9., vR), k = vK * 6.28318;                                   // p\u0119czki w\u0142\xF3kien: dopiero z bliska
        float w = sin(k * 7. + vS0 * .035) * .55 + sin(k * 13. - vS0 * .05 + 1.7) * .3 + sin(k * 23. + vS0 * .02) * .15; float dw = cos(k * 7. + vS0 * .035) * .55 + cos(k * 13. - vS0 * .05 + 1.7) * .45 + cos(k * 23. + vS0 * .02) * .4;
        n = normalize(n + b * dw * .30 * blisko); n = normalize(mix(n, normalize(v + vec3(-.12, .22, 0.)), smoothstep(1.7, .7, vR) * .75));   // bardzo cienkie nitki: r\xF3wny kolor zamiast migotania
        vec3 z = texture2D(zloto, mcUV(n, v)).rgb, p = texture2D(porc, mcUV(n, v)).rgb;
        z *= 1. - .16 * blisko * (.5 - .5 * w); z += .045 * blisko * smoothstep(.2, 1., sin(vS0 * .55 + sin(k * 3. + vS0 * .04) * 1.6 + sin(vS0 * .13) * 2.));   // poprzeczny po\u0142ysk jedwabiu
        float nv = clamp(dot(normalize(vN), v), 0., 1.); z *= mix(1., mix(.62, .9, noc), pow(1. - nv, 2.6));                 // ciemniejszy brzeg trzyma nerw na jasnym tle
        p = mix(p, duch, noc > .5 ? .55 : .42);
        vec3 c = mix(z, p, vS.z); float fi = exp(-pow((vS0 - impuls) / 26., 2.)) * vS.y; c = mix(c, vec3(1., .98, .88), fi * .85);
        ${o?"gl_FragColor = vec4(mix(c, duch, .55), mix(.20, .46, vS.y) * (1. - vS.z * .7));":"gl_FragColor = vec4(c, 1.);"} }`})}function Ku({szklo:i,motyw:t,wspolne:e}){let n=Ua[t];return new be({transparent:!0,depthWrite:!1,side:dn,blending:di,uniforms:{...e,szklo:{value:i},uMin:{value:new G},uSk:{value:1},barwa:{value:new Ot(n.skora).convertLinearToSRGB()},sila:{value:n.skoraSila},noc:{value:t==="noc"?1:0}},vertexShader:`attribute vec2 oc; uniform vec3 uMin; uniform float uSk; varying vec3 vN, vV;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform sampler2D szklo; uniform vec3 barwa; uniform float sila, noc, skoraK; varying vec3 vN, vV; ${Fa}
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float nv = clamp(dot(n, v), 0., 1.), f = pow(1. - nv, 2.4), g = pow(1. - nv, 9.);
        vec3 s = texture2D(szklo, mcUV(n, v)).rgb; float bl = smoothstep(.78, 1., dot(s, vec3(.3, .5, .2)));
        float a = (f * .62 + g * .35 + .035) * sila; vec3 c = mix(barwa, vec3(1.), noc > .5 ? bl * .5 : bl * .85); a = max(a, bl * mix(.22, .12, noc));
        gl_FragColor = vec4(c, a * skoraK); }`})}function Ec({wspolne:i,szklo:t,mapa:e=!1}){return new be({transparent:!0,depthWrite:!1,uniforms:{...i,szklo:{value:t},uMin:{value:new G},uSk:{value:1},kr:{value:0},wypel:{value:.22},lin:{value:4.5},barwa:{value:new Ot("#2C6BC9").convertLinearToSRGB()}},vertexShader:`attribute vec2 oc; attribute float waga; uniform vec3 uMin; uniform float uSk; varying vec3 vN, vV; varying float vW;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; vW = waga; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform sampler2D szklo; uniform vec3 barwa; uniform float kr, wypel, lin; varying vec3 vN, vV; varying float vW; ${Fa}
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float nv = clamp(dot(n, v), 0., 1.), fw = max(fwidth(vW), 1e-4), w = smoothstep(.5 - fw, .5 + fw, vW), b = 1. - smoothstep(lin * .55, lin * .55 + 1., abs(vW - .5) / fw); if (w + b < .01) discard;
        vec3 s = texture2D(szklo, mcUV(n, v)).rgb; float bl = smoothstep(.8, 1., dot(s, vec3(.3, .5, .2))); vec3 c = mix(barwa, vec3(1.), max(bl * .5 * w, 0.)); float a = w * wypel * (.42 + .5 * pow(1. - nv, 1.8)) + b * mix(.62, .85, wypel) + w * bl * .12;
        ${e?"float br = 1. - smoothstep(0., 5.5, (vW - .5) / fw); vec3 f = mix(barwa, vec3(1.), .16) * mix(vec3(1.), s * 1.08, .55); f = mix(f, barwa * .80, br * .75); f = mix(f, vec3(1.), max(bl * .55, b * .95)); c = f; a = max(w * .86, b * .95);":""} gl_FragColor = vec4(c, clamp(a, 0., .96) * kr); }`})}function Ju({wspolne:i,stan:t,wst:e}){return new be({uniforms:{...i,stan:{value:t},wst:{value:new kt(...e)},uMin:{value:new G},uSk:{value:1}},vertexShader:"attribute float ob; uniform vec3 uMin; uniform float uSk; uniform sampler2D stan; uniform vec2 wst; varying float vZ; void main(){ vec4 S = texture2D(stan, (vec2(mod(ob, wst.x), floor(ob / wst.x)) + .5) / wst); vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vZ = -p.z; gl_Position = projectionMatrix * p; if (S.x < .8) gl_Position = vec4(2., 2., 2., 1.); }",fragmentShader:"varying float vZ; void main(){ float v = clamp(vZ / 8192., 0., .9999) * 255.; float a = floor(v), b = floor(fract(v) * 255.); gl_FragColor = vec4(a / 255., b / 255., 0., 1.); }"})}function Qu(i){let t=i.e,e=t.length,n=v=>v.r[0]>1.8?9:v.r[0]>.85?7:5,s=0,r=0;for(let v of t){let I=n(v);s+=v.n*(I+1)+1,r+=(v.n-1)*I*2+I}let o=new Float32Array(s*3),a=new Int8Array(s*4),c=new Int8Array(s*4),l=new Float32Array(s*4),h=new Uint32Array(r*3),f=0,d=0,p=new G,g=new G,b=new G,y=new G,u=new G,x=new G;for(let v of t)v.s0=v.od?t[v.od[0]].s0+v.od[1]*t[v.od[0]].dl:0;for(let v of t){let I=n(v),C=N=>y.fromArray(i.P,(v.o+N)*3).clone(),L=f,R=null;for(let N=0;N<v.n;N++){let O=C(N),U=C(Math.max(0,N-1)),j=C(Math.min(v.n-1,N+1));p.copy(j).sub(U).normalize(),R?g.copy(R).addScaledVector(p,-R.dot(p)).normalize():(g.set(Math.abs(p.x)>.8?0:1,0,Math.abs(p.x)>.8?1:0),g.addScaledVector(p,-g.dot(p)).normalize()),R=g.clone(),b.crossVectors(p,g);let X=i.U[v.o+N]/65535,it=v.r[0]+(v.r[1]-v.r[0])*Math.pow(X,.8),$=v.r[2]?Math.exp(-X*v.dl/9):0,st=it+((v.r[2]||0)-it)*$;for(let pt=0;pt<=I;pt++){let V=pt/I*Math.PI*2,ut=Math.cos(V),ct=Math.sin(V);o.set([O.x,O.y,O.z],f*3),a.set([(g.x*ut+b.x*ct)*127,(g.y*ut+b.y*ct)*127,(g.z*ut+b.z*ct)*127,0],f*4),c.set([p.x*127,p.y*127,p.z*127,0],f*4),l.set([st,v.s0+X*v.dl,v.nr,pt/I],f*4),f++}}let z=C(v.n-1);o.set([z.x,z.y,z.z],f*3),a.set([p.x*127,p.y*127,p.z*127,127],f*4),c.set([p.x*127,p.y*127,p.z*127,0],f*4),l.set([v.r[1],v.s0+v.dl,v.nr,0],f*4);let P=f++;v.t0=d;for(let N=0;N<v.n-1;N++)for(let O=0;O<I;O++){let U=L+N*(I+1)+O,j=U+I+1;h.set([U,U+1,j,U+1,j+1,j],d),d+=6}for(let N=0;N<I;N++){let O=L+(v.n-1)*(I+1)+N;h.set([O,O+1,P],d),d+=3}v.t1=d}let S=new _e;S.setAttribute("position",new Yt(o,3)),S.setAttribute("nn",new Yt(a,4,!0)),S.setAttribute("tt",new Yt(c,4,!0)),S.setAttribute("dd",new Yt(l,4)),S.setIndex(new Yt(h,1)),S.computeBoundingSphere();let M=64,_=Math.ceil(e/M),w=new Float32Array(M*_*4);for(let v=0;v<e;v++)w.set([1,0,0,1],v*4);let m=new li(w,M,_,Ye,Ge);return m.minFilter=m.magFilter=ae,m.needsUpdate=!0,{g:S,st:w,tex:m,wym:[M,_],tr:r}}var Dy=new ir,td=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,ws=i=>new Promise((t,e)=>Dy.load(i,n=>{n.colorSpace=bn,n.generateMipmaps=!1,n.minFilter=n.magFilter=Ne,t(n)},void 0,e)),mi=class{constructor(t,{motyw:e="dzien",mc:n,dpr:s}={}){this.el=t,this.motyw=e,this.mc=n;let r=this.g=new La({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});r.outputColorSpace=Pi,r.autoClear=!1,r.setClearColor(0,0),r.info.autoReset=!1,this.dprMax=s||Math.min(devicePixelRatio||1,2),this.dprRuch=Math.min(this.dprMax,Math.max(1,this.dprMax*.62)),t.appendChild(r.domElement),r.domElement.className="plotno",this.sc=new Ii,this.sc3=new Ii,this.root=new Le,this.root.rotation.x=-Math.PI/2,this.root.updateMatrixWorld(!0),this.sc.add(this.root),this.kam=new je(20,1,40,14e3),this.rt=new Fe(4,4,{depthBuffer:!0}),this.rt.depthTexture=new wn(4,4,an),this.wsp={glebia:{value:this.rt.depthTexture},rozm:{value:new kt(1,1)},zakres:{value:new kt(40,14e3)},pxMm:{value:1},minPx:{value:.8},grub:{value:1},skoraK:{value:1},wzrost:{value:1e5},impuls:{value:-1e4}},this.sc4=new Ii,this.rt2=new Fe(320,200),this.k={cx:0,cy:10,cz:850,az:-14,el:4,d:4700},this.kc={...this.k},this.prz={x:0,y:0},this.brud=!0,this.sluch=[],this.anim=new Set,this.w=this.h=1,this.paczki={},new ResizeObserver(()=>this.rozmiar()).observe(t),this.rozmiar(),this.petla=this.petla.bind(this),requestAnimationFrame(this.petla)}rozmiar(){let t=this.el.getBoundingClientRect();!t.width||!t.height||(this.w=t.width,this.h=t.height,this.ustDpr(this.dpr||this.dprMax))}ustDpr(t){if(this.dpr=t,this.g.setPixelRatio(t),this.pole&&(this.pole.m.uniforms.lin.value=2.6*t),this.mapa)for(let s of this.mapa.L)s.material.uniforms.lin.value=1.1*t;this.g.setSize(this.w,this.h);let e=Math.max(2,Math.round(this.w*t/2)),n=Math.max(2,Math.round(this.h*t/2));this.rt.setSize(e,n),this.wsp.rozm.value.set(this.w*t,this.h*t),this.odrysuj()}odrysuj(){this.brud=!0}bryly(t,e,{mcap:n="porcelana",skora:s=!1,tylkoSzklo:r=!1,barwa:o,cienAO:a,jasnosc:c=1,zaslania:l=!1,jednaWarstwa:h=!1,wlokna:f=0}={}){let d=new _e;d.setAttribute("position",new Yt(e.poz,3,!0)),d.setAttribute("oc",new Yt(e.nor,2,!0)),d.setAttribute("ao",new Yt(e.ao,1,!0)),d.setIndex(new Yt(e.idx.slice(),1));let p=new Float32Array(e.n);e.o.forEach((_,w)=>p.fill(w,_.v[0],_.v[0]+_.v[1])),d.setAttribute("ob",new Yt(p,1));let g=e.o.length,b=32,y=Math.ceil(g/b),u=new Float32Array(b*y*4);for(let _=0;_<g;_++)u.set([1,1,1,1],_*4);let x=new li(u,b,y,Ye,Ge);x.minFilter=x.magFilter=ae,x.needsUpdate=!0;let S={p:e,st:u,tex:x,siatki:[]};this.paczki[t]=S;let M=(_,w,m=d)=>{_.uniforms.uMin.value.fromArray(e.min),_.uniforms.uSk.value=e.skala;let v=new we(m,_);return v.frustumCulled=!1,v.renderOrder=w,this.root.add(v),S.siatki.push(v),v};if(s){let _=Ku({szklo:this.mc.ametyst,motyw:this.motyw,wspolne:this.wsp}),w=_.clone();w.uniforms=_.uniforms,w.colorWrite=!1,w.depthWrite=!0,w.blending=Dn,S.przed=M(w,20),M(_,21)}else{let _={mcap:this.mc[n],motyw:this.motyw,wspolne:this.wsp,stan:x,wst:[b,y],barwa:o,cienAO:a,jasnosc:c,wlokna:f,lustro:h},w=new _e;for(let m of["position","oc","ao","ob"])w.setAttribute(m,d.getAttribute(m));if(w.setIndex(new Yt(new Uint32Array(e.idx.length),1)),r||(S.pel=M(Tc(_),1)),S.szkl=M(Tc({..._,szklo:!0}),h?15:12,w),S.szkl.visible=!1,h){let m=S.szkl.material.clone();m.uniforms=S.szkl.material.uniforms,m.colorWrite=!1,m.depthWrite=!0,m.blending=Dn,S.przed=M(m,14,w),S.przed.visible=!1}if(l){let m=new _e;for(let z of["position","ob"])m.setAttribute(z,d.getAttribute(z));let v=new Uint32Array(e.o.reduce((z,P)=>z+P.t[1]*3,0)),I=0;for(let z of e.o)v.set(e.idx.subarray(z.t[0]*3,(z.t[0]+z.t[1])*3),I),I+=z.t[1]*3;m.setIndex(new Yt(v,1));let C=Ju(_),L=new we(m,C),R=new Le;C.uniforms.uMin.value.fromArray(e.min),C.uniforms.uSk.value=e.skala,L.frustumCulled=!1,R.rotation.x=-Math.PI/2,R.add(L),this.sc4.add(R)}}return this.odrysuj(),S}nerwy(t){let e=this.N=Qu(t);e.D=t;let n={zloto:this.mc.zloto,porcelana:this.mc.porcelana,motyw:this.motyw,wspolne:this.wsp,stan:e.tex,wst:e.wym},s=(r,o,a)=>{let c=new we(e.g,r);if(c.frustumCulled=!1,c.renderOrder=o,a){let l=new Le;l.rotation.x=-Math.PI/2,l.add(c),a.add(l)}else this.root.add(c);return c};return e.s=s(Oa(n),2),e.x=s(Oa({...n,przeswit:!0}),6),e.g3=s(Oa({...n,glebia:!0}),0,this.sc3),this.odrysuj(),e}barwy(t,e){let n=this.paczki[t];n.p.o.forEach((s,r)=>{let o=e(s);if(!o){n.st.set([1,1,1],r*4+1);return}let a=new Ot(o).convertLinearToSRGB();n.st.set([a.r,a.g,a.b],r*4+1)}),n.tex.needsUpdate=!0,this.odrysuj()}pola(t,e){let n=new _e;n.setAttribute("position",new Yt(t.poz,3,!0)),n.setAttribute("oc",new Yt(t.nor,2,!0)),n.setIndex(new Yt(t.idx,1));let s=new Float32Array(t.n),r=new Yt(s,1);n.setAttribute("waga",r);let o=Ec({wspolne:this.wsp,szklo:this.mc.ametyst});o.uniforms.uMin.value.fromArray(t.min),o.uniforms.uSk.value=t.skala;let a=new we(n,o);a.frustumCulled=!1,a.renderOrder=23,a.visible=!1,this.root.add(a);let c=t.idx;o.uniforms.lin.value=2.6*this.dpr,this.pole={s:a,m:o,ustaw:l=>{let h=new Uint8Array(256);l.forEach(p=>h[p]=1);let f=Float32Array.from(e,p=>h[p]),d=new Float32Array(t.n);for(let p=0;p<16;p++){let g=new Float32Array(t.n);d.fill(0);for(let b=0;b<c.length;b+=3){let y=c[b],u=c[b+1],x=c[b+2],S=f[y]+f[u]+f[x];g[y]+=S,g[u]+=S,g[x]+=S,d[y]+=3,d[u]+=3,d[x]+=3}for(let b=0;b<t.n;b++)g[b]=d[b]?g[b]/d[b]:f[b];f=g}s.set(f),r.needsUpdate=!0}}}mapaSkory(t,e,n){let s=t.idx,r=Math.max(...e),o={value:0},a=[];for(let c=1;c<=r;c++){let l=Float32Array.from(e,b=>b===c?1:0);if(!l.includes(1))continue;let h=new Float32Array(t.n);for(let b=0;b<26;b++){let y=new Float32Array(t.n);h.fill(0);for(let u=0;u<s.length;u+=3){let x=s[u],S=s[u+1],M=s[u+2],_=l[x]+l[S]+l[M];_&&(y[x]+=_,y[S]+=_,y[M]+=_),h[x]+=3,h[S]+=3,h[M]+=3}for(let u=0;u<t.n;u++)y[u]=h[u]?y[u]/h[u]:l[u];l=y}let f=[];for(let b=0;b<s.length;b+=3)(l[s[b]]>.3||l[s[b+1]]>.3||l[s[b+2]]>.3)&&f.push(s[b],s[b+1],s[b+2]);let d=new _e;d.setAttribute("position",new Yt(t.poz,3,!0)),d.setAttribute("oc",new Yt(t.nor,2,!0)),d.setAttribute("waga",new Yt(l,1)),d.setIndex(f);let p=Ec({wspolne:this.wsp,szklo:this.mc.porcelana,mapa:!0});p.uniforms.uMin.value.fromArray(t.min),p.uniforms.uSk.value=t.skala,p.uniforms.barwa.value=new Ot(n(c)).convertLinearToSRGB(),p.uniforms.kr=o;let g=new we(d,p);g.frustumCulled=!1,g.renderOrder=22,g.visible=!1,this.root.add(g),a.push(g)}return this.mapa={L:a,kr:o,pokaz:(c,l=500)=>{if(c)for(let h of a)h.visible=!0;this.wartosc(o,c?1:0,l,()=>{if(!c)for(let h of a)h.visible=!1})}},this.mapa}wartosc(t,e,n=500,s){td()&&(n=1);let r=t.value,o=performance.now(),a=c=>{let l=Math.min(1,(c-o)/n),h=l*l*(3-2*l);return t.value=r+(e-r)*h,l>=1&&s&&s(),l<1};return this.anim.add(a),this.odrysuj(),a}mapaGlebi(){let t=this.g,e=320,n=200,s=new Uint8Array(e*n*4);this.ustawKamere(),t.setRenderTarget(this.rt2);let r=t.getClearColor(new Ot),o=t.getClearAlpha();return t.setClearColor(0,0),t.clear(),t.render(this.sc4,this.kam),t.readRenderTargetPixels(this.rt2,0,0,e,n,s),t.setRenderTarget(null),t.setClearColor(r,o),(a,c)=>{let l=Math.floor(a/this.w*e),h=Math.floor((1-c/this.h)*n);if(l<0||h<0||l>=e||h>=n)return 1/0;let f=(h*e+l)*4;return s[f+3]?(s[f]+s[f+1]/255)/255*8192:1/0}}zajetosc(){let t=this.g,e=128,n=Math.max(32,Math.round(e*this.h/this.w)),s=this.rt3&&this.rt3.height===n?this.rt3:this.rt3=new Fe(e,n),r=new Uint8Array(e*n*4),o=new Float32Array((e+1)*(n+1));this.ustawKamere();let a=this.wsp.pxMm.value,c=this.wsp.rozm.value.clone();this.wsp.pxMm.value=a*c.y/n,this.wsp.rozm.value.set(e,n),t.setRenderTarget(s),t.clear(!0,!0,!1),t.render(this.sc,this.kam),t.readRenderTargetPixels(s,0,0,e,n,r),t.setRenderTarget(null),this.wsp.pxMm.value=a,this.wsp.rozm.value.copy(c);for(let d=0;d<n;d++){let p=0;for(let g=0;g<e;g++)p+=r[((n-1-d)*e+g)*4+3]>120?1:0,o[(d+1)*(e+1)+g+1]=o[d*(e+1)+g+1]+p}let l=e/this.w,h=n/this.h,f=(d,p)=>Math.max(0,Math.min(p,Math.round(d)));return(d,p,g,b)=>{let y=f(d*l,e),u=f(g*l,e),x=f(p*h,n),S=f(b*h,n),M=(u-y)*(S-x);return M?(o[S*(e+1)+u]-o[x*(e+1)+u]-o[S*(e+1)+y]+o[x*(e+1)+y])/M:1}}krycie(t,e){let n=this.paczki[t];if(!n)return;let s=0,r=0,o=n.p.idx,a=n.pel&&n.pel.geometry.index,c=n.szkl&&n.szkl.geometry.index;n.p.o.forEach((l,h)=>{let f=e(l),d=l.t[0]*3,p=d+l.t[1]*3;n.st[h*4]=f,!(f<=.003)&&(f>=.996&&a?(a.array.set(o.subarray(d,p),s),s+=p-d):c&&(c.array.set(o.subarray(d,p),r),r+=p-d))}),n.tex.needsUpdate=!0,a&&(a.needsUpdate=!0,n.pel.geometry.setDrawRange(0,s),n.pel.visible=s>0),c&&(c.needsUpdate=!0,n.szkl.geometry.setDrawRange(0,r),n.szkl.visible=r>0,n.przed&&(n.przed.visible=r>0)),this.odrysuj()}stanNerwow(t,e=0){let n=this.N,s=new Float32Array(n.st.length);n.D.e.forEach((c,l)=>{let h=t(c);s.set([h[0],h[1],h[2],h[3]||1],l*4)});let r=c=>{let l=n.g.index.array,h=n.idx0||(n.idx0=l.slice()),f=0;n.D.e.forEach((d,p)=>{c(p*4)&&(l.set(h.subarray(d.t0,d.t1),f),f+=d.t1-d.t0)}),n.g.index.needsUpdate=!0,n.g.setDrawRange(0,f)};if(this.anim.delete(this.aN),!e){n.st.set(s),r(c=>s[c]>.01),n.tex.needsUpdate=!0,this.odrysuj();return}r(c=>s[c]>.01||n.st[c]>.01);let o=n.st.slice(),a=performance.now();this.anim.delete(this.aN),this.aN=c=>{let l=Math.min(1,(c-a)/e),h=l*l*(3-2*l);for(let f=0;f<s.length;f++)n.st[f]=o[f]+(s[f]-o[f])*h;return n.tex.needsUpdate=!0,l>=1&&r(f=>s[f]>.01),l<1},this.anim.add(this.aN),this.odrysuj()}lec(t,e=900){td()&&(e=0);let n={...this.k},s=performance.now();Object.assign(this.kc,this.k,t);let r=this.kc.az-n.az;r=((r+180)%360+360)%360-180;let o={...this.kc,az:n.az+r};if(this.anim.delete(this.aK),!e){Object.assign(this.k,this.kc),this.odrysuj();return}this.aK=a=>{let c=Math.min(1,(a-s)/e),l=c<.5?4*c*c*c:1-Math.pow(-2*c+2,3)/2;for(let h of["cx","cy","cz","az","el"])this.k[h]=n[h]+(o[h]-n[h])*l;return this.k.d=Math.exp(Math.log(n.d)+(Math.log(o.d)-Math.log(n.d))*l),c<1},this.anim.add(this.aK),this.odrysuj()}ustawKamere(){let{cx:t,cy:e,cz:n,az:s,el:r,d:o}=this.k,a=s*Math.PI/180,c=r*Math.PI/180,l=this.cel=new G(t,n,-e),h=this.kam;h.aspect=this.w/this.h,h.position.set(l.x+o*Math.sin(a)*Math.cos(c),l.y+o*Math.sin(c),l.z+o*Math.cos(a)*Math.cos(c)),h.lookAt(l),h.near=Math.max(this.kMin||8,o*.12),h.far=o+2600,h.setViewOffset(this.w,this.h,-this.prz.x*this.w,this.prz.y*this.h,this.w,this.h),h.updateProjectionMatrix(),h.updateMatrixWorld(!0),this.wsp.zakres.value.set(h.near,h.far),this.wsp.pxMm.value=2*Math.tan(h.fov*Math.PI/360)/(this.h*this.dpr),this.mmPx=o*2*Math.tan(h.fov*Math.PI/360)/this.h}rysuj(){let t=this.g;this.ustawKamere(),t.info.reset(),this.N&&(this.wsp.glebia.value=null,t.setRenderTarget(this.rt),t.clear(!0,!0,!1),this.k.d<3300&&t.render(this.sc3,this.kam),this.wsp.glebia.value=this.rt.depthTexture),t.setRenderTarget(null),t.clear(!0,!0,!1),t.render(this.sc,this.kam),this.klatek=(this.klatek||0)+1;for(let e of this.sluch)e(this)}petla(t){requestAnimationFrame(this.petla);for(let n of[...this.anim])this.brud=!0,n(t)||this.anim.delete(n);if(!this.brud){this.dpr<this.dprMax&&t-this.tR>130&&(this.ustDpr(this.dprMax),this.brud=!1,this.rysuj());return}this.brud=!1;let e=t-(this.tR||0);e<90&&this.dpr===this.dprMax&&this.dprMax>this.dprRuch?(this.srk=(this.srk||e)*.8+e*.2,this.srk>20&&this.ustDpr(this.dprRuch)):e>130&&(this.srk=0),this.brud=!1,this.tR=t,this.rysuj()}rzut(t,e,n){let s=new G(t,n,-e),r=s.clone().applyMatrix4(this.kam.matrixWorldInverse).z;return s.project(this.kam),[(s.x*.5+.5)*this.w,(-s.y*.5+.5)*this.h,-r]}};var Ny=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e};async function Ba(i){return new Response(new Blob([Ny(i)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function gi(i){let t=await Ba(i.z),e=i.n,n=new Uint16Array(t,0,e*3),s=new Int8Array(t,e*6,e*2),r=new Uint8Array(t,e*8,e),o=e*9;return o+=(4-o%4)%4,{...i,poz:n,nor:s,ao:r,idx:new Uint32Array(t,o,i.t*3)}}async function ed(i){let t=await Ba(i.z),e=new Int32Array(t,0,i.n*3),n=new Uint16Array(t,i.n*12,i.n),s=new Float32Array(i.n*3);for(let r=0;r<e.length;r++)s[r]=e[r]/20;return{P:s,U:n,nazwy:i.nazwy,e:i.e.map(([r,o,a,c,l,h,f,d,p],g)=>({nr:g,i:r,s:o,p:a,od:c,gal:l,r:h,dl:f,o:d,n:p,g:i.nazwy[r][2]}))}}function Ms(i,t,{klik:e,ruch:n,dMin:s=260,dMax:r=5600}={}){let o=new Map,a=0,c=0,l=0,h=0,f=0,d=0,p=0,g=null,b=null,y=0,u=(m,v)=>{let I=180/Math.max(520,Math.min(i.w,i.h)*1.15);i.k.az-=m*I,i.k.el=Math.max(-75,Math.min(80,i.k.el+v*I)),i.odrysuj()},x=(m,v)=>{let I=i.mmPx||1,C=i.k.az*Math.PI/180,L=i.k.el*Math.PI/180;i.k.cx-=m*I*Math.cos(C),i.k.cy-=m*I*Math.sin(C),i.k.cz+=v*I*Math.cos(L),i.odrysuj()},S=(m,v,I)=>{let C=Math.max(s,Math.min(r,i.k.d*m)),L=C/i.k.d,R=i.mmPx||1,z=i.k.az*Math.PI/180,P=(v-i.w*(.5+i.prz.x))*R*(1-L),N=(I-i.h*(.5-i.prz.y))*R*(1-L);i.k.cx+=P*Math.cos(z),i.k.cy+=P*Math.sin(z),i.k.cz-=N,i.k.d=C,i.odrysuj()};t.style.touchAction="none";let M=()=>{i.anim.delete(i.aK),i.anim.delete(_)},_=m=>{let v=Math.min(40,m-(_.t||m));_.t=m;let I=Math.exp(-v/260);return f*=I,d*=I,u(f*v,d*v),Math.hypot(f,d)>.012};t.addEventListener("pointerdown",m=>{t.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),M(),o.size===1?(a=performance.now(),c=m.clientX,l=m.clientY,h=0,f=d=0,p=a):b=null}),t.addEventListener("pointermove",m=>{if(!o.has(m.pointerId))return;let v=o.get(m.pointerId),I=[m.clientX,m.clientY],C=I[0]-v[0],L=I[1]-v[1];if(o.set(m.pointerId,I),o.size===1){if(h=Math.max(h,Math.hypot(I[0]-c,I[1]-l)),h<6)return;if(m.buttons===2||m.shiftKey)x(C,L);else{u(C,L);let R=performance.now(),z=Math.max(4,R-p);p=R,f=f*.6+C/z*.4,d=d*.6+L/z*.4}n&&n()}else if(o.size===2){h=99;let[R,z]=[...o.values()],P=Math.hypot(R[0]-z[0],R[1]-z[1]),N=[(R[0]+z[0])/2,(R[1]+z[1])/2];b&&(S(b.d/P,N[0],N[1]),x(N[0]-b.m[0],N[1]-b.m[1])),b={d:P,m:N},n&&n()}});let w=m=>{if(!o.delete(m.pointerId))return;b=null;let v=performance.now();if(o.size===0)if(h<6&&v-a<420)if(g&&v-g.t<300&&Math.hypot(g.x-m.clientX,g.y-m.clientY)<30)S(.62,m.clientX,m.clientY),g=null;else{g={t:v,x:m.clientX,y:m.clientY};let I=t.getBoundingClientRect();e&&e(m.clientX-I.left,m.clientY-I.top)}else v-p<60&&Math.hypot(f,d)>.05&&(_.t=0,i.anim.add(_),i.odrysuj())};return t.addEventListener("pointerup",w),t.addEventListener("pointercancel",m=>{o.delete(m.pointerId),b=null}),t.addEventListener("contextmenu",m=>m.preventDefault()),t.addEventListener("wheel",m=>{m.preventDefault(),M(),S(Math.exp(m.deltaY*.0012),m.clientX,m.clientY),n&&n()},{passive:!1}),{zoom:S,stop:M}}var nd="http://www.w3.org/2000/svg",id=(i,t,e,n)=>{let s=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]);return s(i,t,e)*s(i,t,n)<0&&s(e,n,i)*s(e,n,t)<0},sd=(i,t,e)=>{let n=e.x-5,s=e.x+e.w+5,r=e.y-e.h/2-1,o=e.y+e.h/2+1,a=0,c=1;for(let[l,h,f,d]of[[i[0],t[0]-i[0],n,s],[i[1],t[1]-i[1],r,o]]){if(Math.abs(h)<1e-6){if(l<f||l>d)return!1;continue}let p=(f-l)/h,g=(d-l)/h;if(p>g&&([p,g]=[g,p]),a=Math.max(a,p),c=Math.min(c,g),a>c)return!1}return!0},Fy=i=>{if(i.length<(innerWidth>=700?29:20))return i;let t=i.length/2,e=[...i.matchAll(/ /g)].map(n=>n.index).filter(n=>n>3).sort((n,s)=>Math.abs(n-t)-Math.abs(s-t))[0];return e?i.slice(0,e)+"<br>"+i.slice(e+1):i},bs=class{constructor(t,e,{klik:n}={}){this.S=t,this.klik=n,this.w=document.createElement("div"),this.w.className="podpisy",this.svg=document.createElementNS(nd,"svg"),this.w.append(this.svg),e.append(this.w),this.E=new Map,this.lista=[],this.prawy=0,this.L=[[],[]],t.sluch.push(()=>{let s=Object.values(t.k).join()+t.prz.x+t.prz.y;s!==this.kam&&(this.kam&&(this.w.classList.add("ruch"),clearTimeout(this.cz),this.cz=setTimeout(()=>this.w.classList.remove("ruch"),170)),this.kam=s),this.ustaw()})}pokaz(t){this.lista=t;let e=new Set(t.map(n=>n.id));for(let[n,s]of this.E)e.has(n)||(s.b.classList.add("znika"),s.g.classList.add("znika"),this.E.delete(n),setTimeout(()=>{s.b.remove(),s.g.remove()},260));for(let n of t){let s=this.E.get(n.id);if(!s){let r=document.createElement("button");r.className="podpis "+(n.kl||""),r.innerHTML=`<span>${Fy(n.t)}</span>`+(n.la?`<i lang="la">${n.la}</i>`:""),r.addEventListener("click",()=>this.klik&&this.klik(n.id,n));let o=document.createElementNS(nd,"g");o.setAttribute("class","odn "+(n.kl||"")),o.innerHTML='<path class="t"/><path/><circle r="4"/>',this.svg.append(o),this.w.append(r),s={b:r,g:o},this.E.set(n.id,s)}s.l=n,s.szer=s.b.offsetWidth,s.wys=s.b.offsetHeight}this.w.classList.remove("ruch"),this.uloz()}uloz(){let t=this.S,e=t.w-this.prawy,n=this.L=[[],[]],s=t.w<700,r=s?10:26,o=this.gora||84;if(!this.lista.length)return;if(s){this.ulozTel();return}for(let c of this.lista){let l=this.E.get(c.id);if(!l)continue;let h=l.a=t.rzut(...c.p);if(h[0]<4||h[0]>e-4||h[1]<4||h[1]>t.h-4)continue;let f=c.s?0:t.rzut(0,c.p[1],c.p[2])[0];n[(c.s||0)<0||!c.s&&h[0]<f-4?0:1].push(l)}let a=s?5:Math.max(7,Math.min(12,Math.floor((t.h-130)/62)));n[1].length>a&&!this.lista[0].s&&(n[1].sort((c,l)=>c.a[0]-l.a[0]),n[0].push(...n[1].splice(0,n[1].length-a)));for(let c of[0,1]){let y=function(){p=l.map(x=>Math.max(o,Math.min(t.h-30,x.a[1]))).sort((x,S)=>x-S);for(let x=0;x<30;x++){for(let _=1;_<h;_++){let w=(l[_].wys+l[_-1].wys)/2+f,m=p[_]-p[_-1];if(m<w){let v=(w-m)/2;p[_-1]-=v,p[_]+=v}}let S=o-p[0];S>0&&(p[0]+=S);let M=p[h-1]-(t.h-26);M>0&&(p[h-1]-=M)}},l=n[c].sort((u,x)=>u.a[1]-x.a[1]),h=l.length,f=s?5:9;if(!h)continue;let d=this.kol?this.kol(c,e,l):c?e-r:r,p,g=()=>{p=l.map(u=>Math.max(o,Math.min(t.h-30,u.a[1])));for(let u=0;u<30;u++){for(let M=1;M<h;M++){let _=(l[M].wys+l[M-1].wys)/2+f,w=p[M]-p[M-1];if(w<_){let m=(_-w)/2;p[M-1]-=m,p[M]+=m}}let x=o-p[0];x>0&&(p[0]+=x);let S=p[h-1]-(t.h-26);S>0&&(p[h-1]-=S)}},b=u=>this.kol?c?d-24:d+24:c?d-u.szer-24:d+u.szer+24;g();for(let u=0;u<14;u++){let x=!1;for(let M=0;M<h&&!x;M++)for(let _=M+1;_<h&&!x;_++)id([b(l[M]),p[M]],l[M].a,[b(l[_]),p[_]],l[_].a)&&([l[M],l[_]]=[l[_],l[M]],x=!0);if(!x)break;let S=l.map(M=>M.a[1]);p=null,y(S)}l.forEach((u,x)=>{let S=this.kol?d:c?d-u.szer:d;u.k=c,u.x=S,u.y=p[x],u.b.style.transform=`translate(${Math.round(this.kol&&!c?S-u.szer:S)}px, ${Math.round(u.y-u.wys/2)}px)`,u.b.classList.toggle("lewy",!c&&!!this.kol)})}this.ustaw()}ulozTel(){let t=this.S,e=t.zajetosc(),n=this.gora||82,s=t.h-(this.dol||24),r=10,o=[],a=this.L=[[],[]];for(let l of this.lista){let h=this.E.get(l.id);if(!h)continue;h.a=t.rzut(...l.p);let f=h.szer,d=h.wys,p=[];for(let g of[0,1]){let b=l.lustro?[Math.abs(l.p[0])*(g?1:-1),l.p[1],l.p[2]]:l.p,y=l.lustro?t.rzut(...b):h.a;if(!(y[0]<4||y[0]>t.w-4||y[1]<60||y[1]>s+10))for(let u=n+d/2;u<=s-d/2;u+=7){if(!g&&this.nic&&u+d/2>t.h-this.nic)continue;let x=g?t.w-r-f:r,S=g?x-6:x+f+6;p.push({k:g,x,y:u,w:f,h:d,kx:S,a:y,pk:b,ko:e(x-4,u-d/2+3,x+f+4,u+d/2-3)*520+Math.abs(u-y[1])*.8+Math.abs(S-y[0])*.3+((g?y[0]>x-14:y[0]<x+f+14)?200:0)+(l.s&&l.s>0!=!!g?30:0)})}}o.push({e:h,K:p,w:null})}let c=(l,h)=>{let f=l.ko;for(let d of o){let p=d.w;if(!(d===h||!p)){if(p.k===l.k?Math.abs(p.y-l.y)<(p.h+l.h)/2+5:Math.abs(p.y-l.y)<(p.h+l.h)/2+2&&(l.k?p.x+p.w>l.x-8:l.x+l.w>p.x-8))return 1e9;id([l.kx,l.y],l.a,[p.kx,p.y],p.a)&&(f+=420),sd([l.kx,l.y],l.a,p)&&(f+=420),sd([p.kx,p.y],p.a,l)&&(f+=420),Math.hypot(p.a[0]-Math.max(l.x,Math.min(l.x+l.w,p.a[0])),p.a[1]-l.y)<l.h/2+7&&(f+=260)}}return f};for(let l=0;l<5;l++)for(let h of o){let f=1e9,d=null;h.w=null;for(let p of h.K){if(p.ko>=f)continue;let g=c(p,h);g<f&&(f=g,d=p)}h.w=d}for(let l=0;l<o.length;l++)for(let h=l+1;h<o.length;h++){let f=o[l],d=o[h];if(!f.w||!d.w)continue;let p=f.w,g=d.w,b=c(p,f)+c(g,d),y=f.K.find(x=>x.k===g.k&&Math.abs(x.y-g.y)<7),u=d.K.find(x=>x.k===p.k&&Math.abs(x.y-p.y)<7);!y||!u||(f.w=y,d.w=u,c(y,f)+c(u,d)>=b&&(f.w=p,d.w=g))}for(let{e:l,w:h}of o)h&&(a[h.k].push(l),l.l.p=h.pk,l.k=h.k,l.x=h.x,l.y=h.y,l.b.style.transform=`translate(${Math.round(h.x)}px, ${Math.round(h.y-h.h/2)}px)`,l.b.classList.toggle("lewy",!!h.k));this.ustaw()}ustaw(){let t=this.S,e=t.w-this.prawy;if(!this.lista.length)return;let n=new Set([...this.L[0],...this.L[1]]);for(let s of this.lista){let r=this.E.get(s.id);if(!r)continue;let o=r.a=t.rzut(...s.p),a=!n.has(r)||o[0]<4||o[0]>e-4||o[1]<4||o[1]>t.h-4;if(r.b.classList.toggle("poza",a),r.g.classList.toggle("poza",a),a)continue;let c=r.k,l=t.w<700,h=l?c?r.x-4:r.x+r.szer+4:this.kol?c?r.x-8:r.x+8:c?r.x-8:r.x+r.szer+8,f=h+(c?-1:1)*(l?7:16),d=`M${h} ${r.y}H${f}L${o[0].toFixed(1)} ${o[1].toFixed(1)}`;for(let p of r.g.children)p.tagName==="path"?p.setAttribute("d",d):(p.setAttribute("cx",o[0].toFixed(1)),p.setAttribute("cy",o[1].toFixed(1)))}}};var q=(i,t={},...e)=>{let n=document.createElement(i);for(let s in t)s==="class"?n.className=t[s]:s.startsWith("on")?n.addEventListener(s.slice(2),t[s]):s==="html"?n.innerHTML=t[s]:t[s]!=null&&t[s]!==!1&&n.setAttribute(s,t[s]===!0?"":t[s]);for(let s of e.flat())s!=null&&s!==!1&&n.append(s.nodeType?s:document.createTextNode(s));return n},Uy={wroc:'<path d="M15 4.5 7.5 12l7.5 7.5"/>',szukaj:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',zamknij:'<path d="M6 6l12 12M18 6 6 18"/>',postac:'<circle cx="12" cy="4.6" r="2.4"/><path d="M12 9v6M7 10.5c2-.9 3.3-1.4 5-1.4s3 .5 5 1.4M9.3 21 12 15l2.7 6"/>',nozyczki:'<circle cx="6" cy="6.5" r="2.7"/><circle cx="6" cy="17.5" r="2.7"/><path d="M8.3 8 20 17M8.3 16 20 7"/>',schemat:'<path d="M3 6c5 0 5 6 9 6s4-6 9-6M3 18c5 0 5-6 9-6s4 6 9 6"/>',spis:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',oko:'<path d="M4 12h16"/>',dalej:'<path d="m9 5 7 7-7 7"/>',warstwy:'<path d="M12 4 3.5 8.5 12 13l8.5-4.5zM3.5 13 12 17.5 20.5 13"/>',wyzej:'<path d="m5 14.500 7-7 7 7"/>',nizej:'<path d="m5 9.500 7 7 7-7"/>',impuls:'<path d="M3 12h5l2.500-6 4 12 2.500-6h4"/>',calosc:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'},de=i=>{let t=document.createElementNS("http://www.w3.org/2000/svg","svg");return t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("class","ik"),t.setAttribute("aria-hidden","true"),t.innerHTML=Uy[i],t},Vi={ruch:'<svg class="znak" viewBox="0 0 26 26"><path d="M13 1.5c5 4.6 6.4 8 6.4 11.5S18 19.9 13 24.500C8 19.900 6.600 16.500 6.600 13S8 6.100 13 1.500Z" fill="#D9486F" stroke="#8A1839" stroke-width="1.100"/><path d="M13 4c-2.300 4-2.300 14 0 18M13 4c2.300 4 2.300 14 0 18" stroke="#FBC4D1" stroke-width="1" fill="none" opacity=".85"/></svg>',czucie:'<svg class="znak" viewBox="0 0 26 26"><path d="M2.500 9.500q5.200-4 10.500 0t10.500 0V18q-5.200 4-10.500 0T2.500 18Z" fill="#4384DC" stroke="#194690" stroke-width="1.100"/><path d="M4.500 13q4.200-3.200 8.500 0t8.500 0" stroke="#C9DEFA" stroke-width="1.200" fill="none"/></svg>',galaz:'<svg class="znak" viewBox="0 0 26 26"><path d="M3 13h7c5 0 5-7 13-7M10 13c5 0 5 7 13 7" fill="none" stroke="#9A640F" stroke-width="4.600" stroke-linecap="round"/><path d="M3 13h7c5 0 5-7 13-7M10 13c5 0 5 7 13 7" fill="none" stroke="#F1BE4C" stroke-width="2.700" stroke-linecap="round"/></svg>',gruczol:'<svg class="znak" viewBox="0 0 26 26"><path d="M13 2.500c4.500 6 7 9.200 7 13a7 7 0 0 1-14 0c0-3.800 2.500-7 7-13Z" fill="#F08C2E" stroke="#9A4C08" stroke-width="1.100"/><path d="M9.500 15.500a3.600 3.600 0 0 0 2.600 3.500" stroke="#FFE6CC" stroke-width="1.500" fill="none" stroke-linecap="round"/></svg>',trasa:'<svg class="znak" viewBox="0 0 26 26"><path d="M6 21c0-7 14-4 14-10 0-3.500-2.800-6-6-6" fill="none" stroke="#8E7BB5" stroke-width="2.200" stroke-dasharray="1 4.200" stroke-linecap="round"/><circle cx="6" cy="21" r="3" fill="#F1BE4C" stroke="#9A640F"/><circle cx="13" cy="5" r="3" fill="#F1BE4C" stroke="#9A640F"/></svg>',brak:'<svg class="znak" viewBox="0 0 26 26"><path d="M2 13h7M17 13h7" stroke="#8E7BB5" stroke-width="4" stroke-linecap="round"/><path d="m10.500 8 1.500 10M15.500 8 14 18" stroke="#8E7BB5" stroke-width="1.400" stroke-linecap="round"/></svg>'};function yi({tytul:i,la:t,wroc:e,prawe:n=[]}){return q("header",{class:"gora"},q("button",{class:"guzik sam szklo","aria-label":"Wr\xF3\u0107",onclick:e},de("wroc")),q("div",{class:"tytul-ekranu"},q("h1",{class:i.length>16?"dlugi":null},i),t&&q("p",{lang:"la"},t)),q("div",{class:"prawe"},n))}var Ze=(i,t,e,n={})=>q("button",{class:"guzik szklo"+(t?"":" sam"),onclick:e,...n},de(i),t);function Va(i,t){if(i.scrollWidth<i.clientWidth+8&&innerWidth>=700)return;let e=innerWidth>=700?352:18;requestAnimationFrame(()=>{let n=[...t.querySelectorAll(".cel.wyb[data-cel], .cel-n[data-cel]:not(.cichy)")];if(!n.length||n.length>7)return;let s=n.map(o=>o.getBoundingClientRect()).sort((o,a)=>a.right-o.right)[0],r=i.getBoundingClientRect();i.scrollTo({left:i.scrollLeft+s.right-r.right+e,top:i.scrollTop+s.top-r.top-innerHeight*(innerWidth>=700?.42:.27),behavior:"smooth"})})}function Ga(i){i.style.setProperty("--sk",Math.min(.915,(innerWidth-346)/(innerWidth*.866)).toFixed(4))}var ke={calosc:{n:"Ca\u0142a posta\u0107",k:{cx:0,cy:10,cz:836,d:5420,az:26,el:4}},"splot-ramienny":{n:"Splot ramienny",la:"plexus brachialis",k:{cx:146,cy:8,cz:1372,d:1010,az:14,el:3},tel:{cx:118},sch:"splot",gr:["kg"],nerwy:["n-mskorny","n-posrodkowy","n-promieniowy","n-lokciowy","n-pachowy","n-nadlop","n-piers-dl","sr-pien-g","sr-pien-s","sr-pien-d","n-piers-b","n-piers-grzb","n-sk-prz-przed","n-grzb-lop"]},"nerwy-reki":{n:"Nerwy ko\u0144czyny g\xF3rnej",k:{cx:232,cy:5,cz:1060,d:2350,az:10,el:2},sch:"splot",gr:["kg"],nerwy:["n-posrodkowy","n-lokciowy","n-promieniowy","n-mskorny","n-mskorny-s","n-sk-prz-przed","n-promieniowy-p","n-posrodkowy-mk"]},glowa:{n:"Nerwy czaszkowe",la:"nervi craniales",k:{cx:6,cy:-4,cz:1592,d:930,az:66,el:4},sch:"vii",gr:["glowa"],kol:[.24,.74],nerwy:["n7","n5-3-zeb","n5-2","n5-1","n5-3-jez","n10","n11","n12","n9","n2","n5"]},mozgowie:{n:"M\xF3zgowie",la:"encephalon",k:{cx:0,cy:8,cz:1628,d:760,az:66,el:8},gr:[]},tulow:{n:"Nerwy mi\u0119dzy\u017Cebrowe",la:"nervi intercostales",k:{cx:0,cy:0,cz:1290,d:1560,az:-24,el:4},gr:["tulow"],kol:[.24,.765],nerwy:["nn-miedzyzebr","pien-wsp","korz-brz","korz-grz"]},wspolczulny:{n:"Pie\u0144 wsp\xF3\u0142czulny",la:"truncus sympathicus",k:{cx:0,cy:20,cz:1240,d:1150,az:-26,el:5},gr:["tulow"],kol:[.24,.7],nerwy:["pien-wsp","nn-wsp","nn-miedzyzebr","korz-brz","korz-grz"]},ledzwie:{n:"Splot l\u0119d\u017Awiowo-krzy\u017Cowy",la:"plexus lumbosacralis",k:{cx:24,cy:0,cz:950,d:1180,az:8,el:6},gr:["kd"],kol:[.3,.662],nerwy:["n-udowy","n-zaslonowy","n-sk-b-uda","n-bp","n-bpach","n-pu","n-kulszowy","n-sromowy","n-posl-g"]},noga:{n:"Nerw kulszowy",k:{cx:90,cy:20,cz:500,d:2800,az:158,el:3},gr:["kd"],nerwy:["n-kulszowy","n-piszcz","n-strz-wsp","n-sk-t-uda","n-lydkowy","n-sk-pr-lydki","n-posl-g"]}},rd=[["m\xF3zgowie","mozgowie",[34,-36,1684],1],["splot ramienny","splot-ramienny",[84,4,1426],1,"n-posrodkowy"],["nerwy mi\u0119dzy\u017Cebrowe","tulow",[104,-34,1262],1,"nn-miedzyzebr"],["nerwy ko\u0144czyny g\xF3rnej","nerwy-reki",[246,0,1010],1,"n-posrodkowy"],["nerw kulszowy","noga",[76,34,752],1,"n-kulszowy"],["nerwy czaszkowe","glowa",[44,-64,1548],-1,"n7"],["rdze\u0144 kr\u0119gowy","wspolczulny",[0,71,1330],-1],["pie\u0144 wsp\xF3\u0142czulny","wspolczulny",[-19,52,1190],-1,"pien-wsp"],["splot l\u0119d\u017Awiowo-krzy\u017Cowy","ledzwie",[-66,0,1e3],-1,"n-udowy"]],Ha={"n-promieniowy":{seg:["C5","C6","C7","C8","Th1"],z:"p\u0119czek tylny splotu ramiennego",cel:"prom",ruch:["mi\u0119\u015Bnie tylne ramienia i przedramienia",["m. tr\xF3jg\u0142owy ramienia, m. \u0142okciowy","m. ramienno-promieniowy","mm. prostowniki promieniowe nadgarstka","m. odwracacz i wszystkie prostowniki"]],czucie:["ty\u0142 ramienia i przedramienia, bok grzbietu r\u0119ki",null],galezie:["n-promieniowy-m","n-promieniowy-st","n-promieniowy-g","n-promieniowy-p"],droga:["w jamie pachowej \u2013 za t\u0119tnic\u0105 pachow\u0105","na tyle ramienia \u2013 w bru\u017Adzie n. promieniowego ko\u015Bci ramiennej","przebija przegrod\u0119 mi\u0119dzymi\u0119\u015Bniow\u0105 boczn\u0105","w dole \u0142okciowym dzieli si\u0119 na ga\u0142\u0105\u017A g\u0142\u0119bok\u0105 i powierzchown\u0105"],uszk:"r\u0119ka opadaj\u0105ca \u2013 nie da si\u0119 wyprostowa\u0107 r\u0119ki i palc\xF3w",str:"72\u201382"},"n-posrodkowy":{seg:["C5","C6","C7","C8","Th1"],z:"p\u0119czek boczny i przy\u015Brodkowy",cel:"po",ruch:["zginacze przedramienia, k\u0142\u0105b kciuka",["mi\u0119\u015Bnie przednie przedramienia (bez zginacza \u0142okciowego nadgarstka)","mi\u0119\u015Bnie k\u0142\u0119bu kciuka (bez przywodziciela)","mm. glistowate I i II"]],czucie:["boczna cz\u0119\u015B\u0107 d\u0142oni",null],galezie:["n-posrodkowy-m","n-posrodkowy-mk","n-posrodkowy-d","n-posrodkowy-pw"],droga:["dwa korzenie obejmuj\u0105 od przodu t\u0119tnic\u0119 pachow\u0105","na ramieniu \u2013 w bru\u017Adzie przy\u015Brodkowej m. dwug\u0142owego, przy t. ramiennej","przechodzi przez d\xF3\u0142 \u0142okciowy, mi\u0119dzy g\u0142owami m. nawrotnego ob\u0142ego","przez kana\u0142 nadgarstka na d\u0142o\u0144"],uszk:"r\u0119ka b\u0142ogos\u0142awi\u0105ca \u2013 nie da si\u0119 zacisn\u0105\u0107 pi\u0119\u015Bci po stronie kciuka",str:"51\u201361"},"n-lokciowy":{seg:["C8","Th1"],uw:"Na ryc. 19 dochodzi do niego tak\u017Ce w\u0142\xF3kno C\u2087 z p\u0119czka bocznego.",z:"p\u0119czek przy\u015Brodkowy splotu ramiennego",cel:"lok",ruch:["drobne mi\u0119\u015Bnie r\u0119ki",["m. zginacz \u0142okciowy nadgarstka","przy\u015Brodkowa cz\u0119\u015B\u0107 zginacza g\u0142\u0119bokiego palc\xF3w","mi\u0119\u015Bnie k\u0142\u0119bu palca V, mm. mi\u0119dzykostne","m. przywodziciel kciuka, mm. glistowate III i IV"]],czucie:["przy\u015Brodkowa cz\u0119\u015B\u0107 r\u0119ki",null],galezie:["n-lokciowy-m","n-lokciowy-g","n-lokciowy-gl","n-lokciowy-pw"],droga:["po przy\u015Brodkowej stronie t\u0119tnicy pachowej","przebija przegrod\u0119 mi\u0119dzymi\u0119\u015Bniow\u0105 przy\u015Brodkow\u0105","w bru\u017Adzie za nadk\u0142ykciem przy\u015Brodkowym","mi\u0119dzy g\u0142owami zginacza \u0142okciowego, dalej przy t. \u0142okciowej na r\u0119k\u0119"],uszk:"r\u0119ka szponiasta",str:"62\u201368"},"n-mskorny":{seg:["C5","C6","C7"],z:"p\u0119czek boczny splotu ramiennego",cel:"ms",ruch:["przednie mi\u0119\u015Bnie ramienia",["m. kruczo-ramienny","m. dwug\u0142owy ramienia","m. ramienny"]],czucie:["boczna strona przedramienia",null],galezie:["n-mskorny-s"],droga:["przebija m. kruczo-ramienny","przebiega pod m. dwug\u0142owym, le\u017C\u0105c na m. ramiennym","nad \u0142okciem wychodzi pod sk\xF3r\u0119 jako n. sk\xF3rny boczny przedramienia"],uszk:"s\u0142absze zginanie w \u0142okciu",str:"47\u201351"},"n-pachowy":{seg:["C5","C6"],z:"p\u0119czek tylny splotu ramiennego",cel:"pach",ruch:["m. naramienny, m. ob\u0142y mniejszy",null],czucie:["sk\xF3ra nad m. naramiennym",null],galezie:["n-pachowy-m","n-pachowy-s"],droga:["przed m. pod\u0142opatkowym","razem z t\u0119tnic\u0105 okalaj\u0105c\u0105 rami\u0119 tyln\u0105 mija otw\xF3r czworoboczny","okr\u0105\u017Ca ko\u015B\u0107 ramienn\u0105 na szyjce chirurgicznej"],uszk:"prawie nie da si\u0119 odwie\u015B\u0107 ramienia",str:"45\u201346"},"n-kulszowy":{seg:[],segt:"L4\u2013S3",z:"przed\u0142u\u017Cenie splotu krzy\u017Cowego",ruch:["wszystkie zginacze uda",["m. dwug\u0142owy uda","m. p\xF3\u0142\u015Bci\u0119gnisty","m. p\xF3\u0142b\u0142oniasty","m. przywodziciel wielki (z n. zas\u0142onowym)"]],czucie:["przez ga\u0142\u0119zie ko\u0144cowe: podudzie i stopa",null],galezie:["n-piszcz","n-strz-wsp"],droga:["opuszcza miednic\u0119 otworem podgruszkowym","pomi\u0119dzy kr\u0119tarzem wi\u0119kszym i guzem kulszowym","le\u017Cy na przywodzicielu wielkim, a od ty\u0142u kryj\u0105 go zginacze uda","nad do\u0142em podkolanowym dzieli si\u0119 na dwa nerwy ko\u0144cowe"],str:"120\u2013125"},"n-piszcz":{seg:[],segt:"L4\u2013S3",z:"grubsza z dw\xF3ch ga\u0142\u0119zi, na kt\xF3re dzieli si\u0119 n. kulszowy",ruch:["zginacze podudzia i mi\u0119\u015Bnie podeszwy",null],czucie:["ty\u0142 podudzia, pi\u0119ta i podeszwa",null],galezie:["n-sk-pr-lydki","n-lydkowy","n-pod-prz","n-pod-b"],droga:["pionowo przez d\xF3\u0142 podkolanowy","przez \u015Bci\u0119gnisty \u0142uk, kt\xF3ry tworzy m. p\u0142aszczkowaty","w szczelinie dziel\u0105cej zginacze powierzchowne od g\u0142\u0119bokich","w kanale kostki przy\u015Brodkowej dzieli si\u0119 na nerwy podeszwowe"],str:"126\u2013134"},"n-strz-wsp":{seg:[],segt:"L4\u2013S2",z:"cie\u0144sza z dw\xF3ch ga\u0142\u0119zi, na kt\xF3re dzieli si\u0119 n. kulszowy",ruch:["mi\u0119\u015Bnie boczne i przednie goleni, grzbiet stopy",null],czucie:["przednio-boczna strona podudzia, grzbiet stopy",null],galezie:["n-strz-p","n-strz-g","n-strz-lacz"],droga:["bocznie w dole podkolanowym","okr\u0105\u017Ca szyjk\u0119 strza\u0142ki","w m. strza\u0142kowym d\u0142ugim dzieli si\u0119 na nerw powierzchowny i g\u0142\u0119boki"],uszk:"stopa opadaj\u0105ca",str:"134\u2013141"},n7:{seg:[],segt:"nerw czaszkowy VII",z:"most, k\u0105t mostowo-m\xF3\u017Cd\u017Ckowy",cel:"n7",ruch:["mi\u0119\u015Bnie wyrazowe",["m. strzemi\u0105czkowy","brzusiec tylny m. dwubrzu\u015Bcowego, m. rylcowo-gnykowy","mi\u0119\u015Bnie wyrazowe i m. szeroki szyi"]],czucie:["smak z przednich 2/3 j\u0119zyka",null],galezie:["n7-struna"],droga:["otw\xF3r s\u0142uchowy wewn\u0119trzny","kana\u0142 nerwu twarzowego: kolanko, potem w d\xF3\u0142","otw\xF3r rylcowo-sutkowy","w \u015Bliniance przyusznej dzieli si\u0119 na splot przyuszniczy"],uszk:"oko si\u0119 nie zamyka, k\u0105t ust opada",str:"212\u2013220",sch:"vii"}},od=new Set(["n-kulszowy>n-sromowy","n-kulszowy>n-posl-g","n-kulszowy>n-sk-t-uda","n-kulszowy>n-sk-t-uda-k","n-kulszowy>n-sk-t-uda-k2","n-kulszowy>n-czwor","n-kulszowy>n-gruszk","n10>n5-3","n10>n11","n10>n9","n-udowy>n-zaslonowy","n-udowy>n-sk-b-uda","n-udowy>n-pu","n-udowy>n-bp","n-sk-b-uda>n-bp","n-bp>n-bpach","n-posrodkowy>n-mskorny","n5-3>n5-2-opon","n5-3-jez>n7-struna","n5-3-brod>n5-3-zeb","n-lokciowy>n-sk-prz-przed","n-posrodkowy-pw>n-lokciowy-dw","n-posrodkowy-pl>n-promieniowy-pp","n-lokciowy-dl>n-lokciowy-gp","n-pod-b-wl>n-strz-p-pal","n-pod-prz-wl>n-strz-p-pal","n-strz-g-pal>n-strz-p-pal","n-sromowy>n-sk-t-uda-k2"]);var Ss=/^(Frontal|Parietal|Occipital|Temporal|Sphenoid|Ethmoid|Vomer|Palatine|Lacrimal|Inferior nasal)/,ad=/^(Maxilla|Mandible|Zygomatic|Nasal|Upper|Lower|Major alar|Lateral process)/,ld=/(rib|sternum|Xiphoid)/,cd=/^(Vertebra|Atlas|Axis|Sacrum|Coccyx)/,hd=/^Scapula/,ud=/^Clavicle/,As=i=>fetch(i).then(t=>t.json()),dd=i=>i[0].toUpperCase()+i.slice(1),Oy=i=>i==="Th1"?"Th\u2081":"C"+"\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089"[i[1]];async function fd(i,{dane:t="dane/",motyw:e="dzien",schemat:n,zmysly:s,mozg:r,wroc:o,szukaj:a}={}){let c=q("div",{class:"warstwa scena-"+e}),l=q("div",{class:"warstwa plotno-host"}),h=e[0],f=q("div",{class:"warstwa kartka kartka-tlo"}),d=q("div",{class:"podloga"});c.append(d,f,l),i.append(c);let[p,g,b,y]=await Promise.all(["porcelana","zloto","ametyst","miesien"].map(D=>ws(`${t}matcap/${D}-${h}.webp`))),u=new mi(l,{motyw:e,mc:{porcelana:p,zloto:g,ametyst:b,miesien:y}}),x={ok:"calosc",wyb:null,str:"L",gleb:1},[S,M,_,w]=await Promise.all([As(t+"nerwy.json").then(ed),As(t+"mozgowie.json").then(gi),As(t+"skora.json").then(gi),As(t+"kosci.json").then(gi)]);u.bryly("kosci",w,{zaslania:!0}),u.bryly("mozg",M,{mcap:"ametyst",cienAO:e==="noc"?"#4A2A9A":"#7E5CC6",barwa:"#ffffff",jasnosc:e==="noc"?1.3:1.1});let m=u.nerwy(S),v=S.e;u.bryly("skora",_,{skora:!0});let I=Promise.all([As(t+"miesnie.json").then(gi).then(D=>{u.bryly("miesnie",D,{mcap:"miesien",tylkoSzklo:!0,barwa:e==="noc"?"#E8607F":"#E9809A"}),Se()}),As(t+"pola.json").then(async D=>{let W=await gi(D),E=new Uint8Array(await Ba(D.pole));u.pola(W,E),x.pola=D.pola,x.polaS={q:W,et:E}})]).then(()=>{x.wyb&&Kt(x.wyb,{lot:!1})}),C=D=>D.od&&!od.has(v[D.od[0]].i+">"+D.i),L=D=>[...new Set([...v.filter(W=>C(W)&&v[W.od[0]].i===D&&W.i!==D).map(W=>W.i),...((Ha[D]||{}).galezie||[]).filter(W=>v.some(E=>E.i===W))])],R=D=>{let W=[],E=D;for(;E&&E.od;){let F=v[E.od[0]];W.push([F.nr,E.s0+2]),E=F}return W},z=(D,W)=>{let E=new Set(v.filter(Y=>(Y.i===D||((Ha[D]||{}).galezie||[]).includes(Y.i))&&(!W||Y.s===W)).map(Y=>Y.nr)),F=!0;for(;F;){F=!1;for(let Y of v)!E.has(Y.nr)&&C(Y)&&E.has(Y.od[0])&&(E.add(Y.nr),F=!0)}return E},P=!0,N=new Map;for(let D of w.o){let W=0,E=0,F=0,Y=0;for(let nt=D.v[0];nt<D.v[0]+D.v[1];nt+=7)W+=w.poz[nt*3],E+=w.poz[nt*3+1],F+=w.poz[nt*3+2],Y++;N.set(D,[W,E,F].map((nt,et)=>w.min[et]+nt/Y/65535*w.skala))}let O=()=>{let D=ke[x.ok].k;return Math.max(400,D.d*.6)*(u.h>u.w?1.5:1)},U=(D,W=1)=>{if(P)return!0;let E=ke[x.ok].k;return Math.hypot(D[0]-E.cx,D[1]-E.cy,D[2]-E.cz)<O()*W},j=D=>{if(P)return!0;for(let W=0;W<D.n;W+=Math.max(1,D.n>>2))if(U([S.P[(D.o+W)*3],S.P[(D.o+W)*3+1],S.P[(D.o+W)*3+2]],1.25))return!0;return!1},X=()=>{let D=ke[x.ok].k;return x.ok==="calosc"||!!x.wyb||u.anim.has(u.aK)||u.k.d>ee(D).d*1.25||Math.hypot(u.k.cx-D.cx,u.k.cz-D.cz)>O()*.4},it=()=>{let D=x.ok,W=x.gleb;u.krycie("kosci",E=>{let F=E.id;return W===0||!U(N.get(E))?0:D==="calosc"||D==="noga"||D==="nerwy-reki"?Ss.test(F)?.13:ad.test(F)?.34:ld.test(F)?.24:cd.test(F)?.42:hd.test(F)?.3:ud.test(F)?.55:1:D==="mozgowie"?Ss.test(F)?.1:ad.test(F)?.3:1:D==="glowa"?Ss.test(F)?.2:1:D==="splot-ramienny"?ud.test(F)?.42:Ss.test(F)?.13:1:D==="wspolczulny"||D==="tulow"?ld.test(F)||hd.test(F)?.2:cd.test(F)?.5:Ss.test(F)?.13:1:Ss.test(F)?.13:1})},$=()=>{let D=u.k.d;return D>3300?1.5:D>1500?2:D>760?3:4},st=null,pt=null,V=null;function ut(D=0){let W=$();st=W,u.stanNerwow(E=>{let F=j(E)&&E.p<=W&&!(W===1.5&&E.p>1&&E.g==="glowa")||W===1.5&&E.p===2&&E.g!=="glowa";if(pt&&pt.has(E.nr))return[1,1,0];if(V&&V.has(E.nr))return[1,.5,0,Math.max(2,V.get(E.nr))];if(E.i==="n1"&&W<4)return[0,0,0];if(x.wyb)return[F&&E.p<=2?1:0,0,1];let Y=ke[x.ok].gr;return[F?1:0,0,Y&&!Y.includes(E.g)?.9:0]},D)}let ct=new bs(u,c,{klik:(D,W)=>W.ok==="mozgowie"&&r?r():W.ok?H(W.ok):Kt(D)}),ft=()=>{let D=x.ok==="calosc"?0:u.k.d<ke[x.ok].k.d*.72?2:1;return u.w<700?[5,4,5][D]:u.w<1400&&u.h<1e3||u.w<1e3?[9,7,8][D]:[9,10,14][D]};ct.nic=214,ct.dol=70,ct.kol=(D,W,E)=>{let F=u.w<700?8:22;if(x.ok!=="calosc"||x.wyb){let ot=ke[x.ok].kol;if(ot&&u.w>=700&&x.ok!=="calosc")return u.w*(ot[D]+u.prz.x*(D?.9:.5));let At=E.map(_t=>_t.a[0]),K=Math.max(...E.map(_t=>_t.szer)),yt=x.wyb?ht():[1e9,-1e9];return D?Math.min(W-F-K,Math.max(Math.max(...At)+74,yt[1]+30)):Math.max(F+K,Math.min(Math.min(...At)-74,yt[0]-30))}let Y=u.w*(.5+u.prz.x),nt=Math.max(150,330/u.mmPx),et=Math.max(...E.map(ot=>ot.szer));return D?Math.min(u.w-F-et,Y+nt):Math.max(F+et,Y-nt)};let ht=()=>{let D=1e9,W=-1e9;if(pt)for(let E of pt){let F=v[E];for(let Y=0;Y<F.n;Y+=2){let nt=(F.o+Y)*3,et=u.rzut(S.P[nt],S.P[nt+1],S.P[nt+2]);et[1]<60||et[1]>u.h||et[0]<0||et[0]>u.w||(D=Math.min(D,et[0]),W=Math.max(W,et[0]))}}return[D,W]},vt=D=>S.nazwy[D],Gt=new Map;function Et(D,W,E="L",F=[]){let Y=null,nt=u.w*(.5+u.prz.x),et=u.h*.5,ot=u.w-ct.prawy;for(let At of v)if(!(At.i!==D||At.s!==E))for(let K=1;K<At.n;K++){let yt=(At.o+K)*3,_t=[S.P[yt],S.P[yt+1],S.P[yt+2]],gt=u.rzut(..._t);if(gt[0]<90||gt[0]>ot-90||gt[1]<96||gt[1]>u.h-46||W&&W(gt[0],gt[1])<gt[2]-7)continue;let Nt=150;for(let Me of F)Nt=Math.min(Nt,Math.hypot(Me[0]-gt[0],(Me[1]-gt[1])*1.4));let Zt=Math.abs(gt[0]-nt)*.35+Math.abs(gt[1]-et)*.55-Nt*2.2+(Gt.get(D)===yt?-70:0);(!Y||Zt<Y[0])&&(Y=[Zt,_t,yt])}return Y&&(Gt.set(D,Y[2]),F.push(u.rzut(...Y[1]))),Y&&Y[1]}let Ht=rd.map(([D,W,E,F,Y])=>{let nt=E;if(Y){let et=1e9;for(let ot of v)if(!(ot.i!==Y||ot.s!==(E[0]<0?"P":"L")))for(let At=0;At<ot.n;At++){let K=(ot.o+At)*3,yt=[S.P[K],S.P[K+1],S.P[K+2]],_t=Math.hypot(yt[0]-E[0],yt[1]-E[1],yt[2]-E[2]);_t<et&&(et=_t,nt=yt)}}return[D,W,nt,F]}),te=0;function Dt(){if(clearTimeout(te),c.classList.contains("rozwijanie"))return;if(x.ok==="calosc"&&!x.wyb&&u.k.d>3e3&&!(x.gleb===3&&x.polaS)){let nt=Ht.filter((et,ot)=>u.w>=700||["m\xF3zgowie","splot ramienny","rdze\u0144 kr\u0119gowy","nerwy mi\u0119dzy\u017Cebrowe","nerw kulszowy"].includes(et[0]));ct.pokaz(nt.map(([et,ot,At,K])=>({id:"o-"+et,t:et,p:At,s:K,ok:ot,kl:"okolica",lustro:Math.abs(At[0])>12})));return}if(x.gleb===3&&!x.wyb&&x.polaS){let nt=x.polaS&&x.pola.map((et,ot)=>et&&ot&&vt(et)?{id:et,...Je(ot)||{}}:null).filter(et=>et&&et.p).sort((et,ot)=>ot.ile-et.ile).slice(0,u.w<700?5:8);ct.pokaz(nt.map(et=>({id:et.id,t:le(vt(et.id)[0]),p:et.p,kl:"pole"})));return}let D=u.mapaGlebi(),W=[],E=[],F=ft(),Y=(nt,et)=>{if(W.length>=F||W.some(At=>At.id===nt))return;let ot=Et(nt,D,x.str,E);ot&&W.push({id:nt,t:et==="galaz"?le(vt(nt)[0]).replace(/ n(erwu|\.) \S+(ego|owego)$/,""):le(vt(nt)[0]),la:et==="wybrany"?vt(nt)[1]:null,p:ot,kl:et})};if(x.wyb){Y(x.wyb,"wybrany");let nt=L(x.wyb).filter(et=>!/^korzenie/.test(vt(et)[0])).map(et=>[et,Math.min(...v.filter(ot=>ot.i===et).map(ot=>ot.p))]).filter(([,et])=>et<4||u.k.d<760).sort((et,ot)=>et[1]-ot[1]);for(let[et]of nt)Y(et,"galaz")}else{for(let ot of ke[x.ok].nerwy||[])Y(ot);let nt=ke[x.ok].gr,et=[...new Set(v.filter(ot=>ot.p<=Math.min(3,$())&&!ot.gal&&(!nt||nt.includes(ot.g))).sort((ot,At)=>ot.p-At.p||At.r[0]-ot.r[0]).map(ot=>ot.i))];for(let ot of et){if(W.length>=F)break;Y(ot)}}ct.pokaz(W)}let le=D=>D.replace(/^nerwy /,"nn. ").replace(/^nerw /,"n. ").replace(/^gałęzie /,"gg. ").replace(/^gałąź /,"g. ");u.sluch.push(()=>{let D=u.rzut(0,6,-4),W=u.mmPx;d.style.cssText=`left:${(D[0]-340/W).toFixed(1)}px;top:${(D[1]-56/W).toFixed(1)}px;width:${(680/W).toFixed(1)}px;height:${(112/W*(1+Math.max(0,u.k.el)*.02)).toFixed(1)}px`}),u.sluch.push(()=>{if(c.classList.contains("rozwijanie"))return;let D=X();D!==P?(P=D,it(),ut()):st!==$()&&ut(260),clearTimeout(te),te=setTimeout(Dt,140)});let Xt=()=>u.w<700,ce=(D,W=0)=>{let E=Xt()?{x:0,y:D?.24:0}:{x:D?Math.max(-.3,Math.min(-.13,(u.w-362-W)/u.w-.5)):0,y:0},F={...u.prz},Y=performance.now();u.anim.add(nt=>{let et=Math.min(1,(nt-Y)/700),ot=et*et*(3-2*et);return u.prz.x=F.x+(E.x-F.x)*ot,u.prz.y=F.y+(E.y-F.y)*ot,et<1}),ct.prawy=D&&!Xt()?340:0,ct.dol=D?u.h*.47+14:70,ct.nic=D?0:214,u.odrysuj()},ee=D=>{let W=u.h>u.w,E=W&&Object.values(ke).find(F=>F.k===D);return E&&E.tel&&(D={...D,...E.tel}),{...D,d:D.d*(W?Math.max(1,.62*u.h/u.w):1)}};function Se(){x.wyb||u.krycie("miesnie",()=>x.gleb===2?.66:0)}let ge=["#2F6FCB","#7FB2EE","#4C8ADD","#A9CCF5","#2459AE","#6AA3E8"];function Ae(){let D=x.gleb===3&&!x.wyb&&!!x.polaS;D&&!u.mapa&&u.mapaSkory(x.polaS.q,x.polaS.et,W=>ge[[0,0,1,4,3,2,1,5,0,3,5,2,1,2,0,4,3,5][W]??0]),u.mapa&&D!==u.mapa.jest&&(u.mapa.jest=D,u.mapa.pokaz(D))}function Ie(D,W){if(!u.mapa||!u.mapa.jest)return null;let{q:E,et:F}=x.polaS,Y=null;for(let nt=0;nt<E.n;nt++){if(!F[nt])continue;let et=u.rzut(E.min[0]+E.poz[nt*3]/65535*E.skala,E.min[1]+E.poz[nt*3+1]/65535*E.skala,E.min[2]+E.poz[nt*3+2]/65535*E.skala),ot=Math.hypot(et[0]-D,et[1]-W);ot<18&&(!Y||et[2]+ot*2<Y[0])&&(Y=[et[2]+ot*2,x.pola[F[nt]]])}return Y&&Y[1]}function Je(D){let{q:W,et:E}=x.polaS,F=u.k.az*Math.PI/180,Y=Math.sin(F),nt=-Math.cos(F),et=[];for(let K=0;K<W.n;K+=2){if(E[K]!==D)continue;let yt=W.nor[K*2]/127,_t=W.nor[K*2+1]/127,gt=1-Math.abs(yt)-Math.abs(_t);if(gt<0){let Me=yt;yt=(1-Math.abs(_t))*(yt>=0?1:-1),_t=(1-Math.abs(Me))*(_t>=0?1:-1)}if(yt*Y+_t*nt<.55*Math.hypot(yt,_t,gt))continue;let Nt=[W.min[0]+W.poz[K*3]/65535*W.skala,W.min[1]+W.poz[K*3+1]/65535*W.skala,W.min[2]+W.poz[K*3+2]/65535*W.skala],Zt=u.rzut(...Nt);Zt[0]<60||Zt[0]>u.w-60||Zt[1]<90||Zt[1]>u.h-40||et.push([Nt,Zt])}if(et.length<14)return null;let ot=et.reduce((K,yt)=>K+yt[1][0],0)/et.length,At=et.reduce((K,yt)=>K+yt[1][1],0)/et.length;return et.sort((K,yt)=>Math.hypot(K[1][0]-ot,K[1][1]-At)-Math.hypot(yt[1][0]-ot,yt[1][1]-At)),{p:et[0][0],ile:et.length}}function H(D,W=1300){x.ok=D,x.wyb&&Kt(null,{lot:!1}),it(),ut(W?420:0),u.lec(ee(ke[D].k),W),ct.pokaz([]),A(),u.wartosc(u.wsp.skoraK,D==="calosc"?1:.5,600)}let Qe=(D="oba")=>{if(!x.wyb||x.str!=="L")return;let W=new Set([x.wyb,...[...pt].map(E=>v[E].i)]);u.krycie("miesnie",E=>W.has(E.g)?D==="czucie"?.14:.5:0),u.pole&&u.wartosc(u.pole.m.uniforms.wypel,D==="czucie"?1:.22,350)};function Kt(D,{lot:W=!0,str:E="L"}={}){if(x.wyb=D,x.str=E,!D){pt=V=null,ye.classList.remove("jest"),ce(!1),Se(),Ae(),u.pole&&u.wartosc(u.pole.m.uniforms.kr,0,350,()=>{u.pole.s.visible=!1}),ut(420),Dt(),A();return}Ae(),pt=z(D,E);let F=v.filter(K=>K.i===D&&K.s===E).sort((K,yt)=>yt.dl-K.dl)[0];V=new Map;for(let K of pt)for(let[yt,_t]of R(v[K]))pt.has(yt)||V.set(yt,Math.max(V.get(yt)||0,_t));ut(420);let Y=new Set([D,...[...pt].map(K=>v[K].i)]);if(E==="L"&&(u.krycie("miesnie",K=>Y.has(K.g)?.5:0),u.pole&&x.pola)){let K=x.pola.map((yt,_t)=>yt&&Y.has(yt)?_t:0).filter(Boolean);K.length?(u.pole.ustaw(K),u.pole.s.visible=!0,u.pole.m.uniforms.wypel.value=.22,u.wartosc(u.pole.m.uniforms.kr,1,700)):u.pole.s.visible=!1}Vt(D);let nt=90;if(W&&F){let K=[1e9,1e9,1e9],yt=[-1e9,-1e9,-1e9];for(let Me of pt){let Qn=v[Me];for(let Wn=0;Wn<Qn.n;Wn++)for(let ln=0;ln<3;ln++){let ks=S.P[(Qn.o+Wn)*3+ln];K[ln]=Math.min(K[ln],ks),yt[ln]=Math.max(yt[ln],ks)}}let _t=yt[2]-K[2],gt=Math.max(yt[0]-K[0],yt[1]-K[1]),Nt={cx:(K[0]+yt[0])/2,cy:(K[1]+yt[1])/2,cz:(K[2]+yt[2])/2},Zt=Math.max(880,Math.min(5e3,Math.max(_t*3.35,gt*3.35*u.h/(u.w*(Xt()?1:.6)))));u.lec({...Nt,d:Xt()?Zt*1.7:Zt,az:he[D]??u.k.az,el:4},1300),nt=gt/2/(Zt*.3527/u.h)}let et=K=>{let yt=le(vt(K)[0]).replace(/ n\. \S+(ego|owego)$/,"").length;return Math.min(230,7.8*(yt>28?yt/2+3:yt))};ce(!0,nt+84+Math.max(...[D,...L(D)].map(et)));let ot=Math.min(...[...pt].map(K=>v[K].s0)),At=Math.max(...[...pt].map(K=>v[K].s0+v[K].dl));u.wsp.impuls.value=ot-120,setTimeout(()=>u.wartosc(u.wsp.impuls,At+160,1700,()=>{u.wsp.impuls.value=-1e4}),W?900:100),A()}let he={"n-promieniowy":128,"n-kulszowy":168,"n-piszcz":168,"n-strz-wsp":58,"n-pachowy":150,"n-udowy":12,"n-posrodkowy":4,"n-lokciowy":-34,"n-mskorny":12,n7:74,n10:40,"n-zaslonowy":6,"n-nadlop":160,"n-piers-dl":70};function wt(D,W){let E=u.mapaGlebi(),F=Xt()?26:20,Y=null;for(let nt of v){let et=nt.nr*4;if(m.st[et]<.5)continue;let ot=null;for(let At=0;At<nt.n;At++){let K=(nt.o+At)*3,yt=u.rzut(S.P[K],S.P[K+1],S.P[K+2]);if(ot){let _t=yt[0]-ot[0],gt=yt[1]-ot[1],Nt=_t*_t+gt*gt||1,Zt=Math.max(0,Math.min(1,((D-ot[0])*_t+(W-ot[1])*gt)/Nt)),Me=Math.hypot(ot[0]+_t*Zt-D,ot[1]+gt*Zt-W);if(Me<F){let Qn=ot[2]+(yt[2]-ot[2])*Zt,Wn=E(D,W)<Qn-8?14:0,ln=Me+Wn-nt.r[0]*1.6+Qn*.004;(!Y||ln<Y[0])&&(Y=[ln,nt])}}ot=yt}}return Y&&Y[1]}u.traf=wt,Ms(u,l,{klik:(D,W)=>{let E=Ie(D,W);if(E){Kt(E,{lot:x.ok==="calosc"});return}let F=wt(D,W);F?Kt(F.i,{str:F.s,lot:x.ok==="calosc"}):x.wyb&&Kt(null,{lot:!1})}});let ye=q("aside",{class:"karta mleko","aria-live":"polite"}),It=(D,W,E,F,Y)=>E?q("details",{class:"co war",open:Y||null,onclick:D==="czucie"||D==="ruch"?()=>Qe(D):null},q("summary",{html:Vi[D]||""},q("h3",{},W),q("p",{},E),F&&F.length?de("nizej"):null),F&&F.length?q("ul",{},F.map(nt=>q("li",{},nt))):null):null;function Vt(D){let W=vt(D),E=Ha[D],F=L(D),Y=nt=>q("button",{class:"do-galezi",onclick:()=>Kt(nt,{str:x.str})},dd(vt(nt)[0]));ye.replaceChildren(...[q("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>Kt(null)},de("zamknij")),q("h2",{},dd(W[0])),q("p",{class:"la",lang:"la"},W[1].replace(/^n\. /,"nervus ").replace(/^nn\. /,"nervi ").replace(/^rr\. /,"rami ").replace(/^r\. /,"ramus ")),q("div",{class:"tresc"},[E&&q("div",{class:"skad"},E.seg.length?q("div",{class:"segmenty"},E.seg.map((nt,et)=>q("b",{class:"s-z"+(["C5","C6","C7","C8","Th1"].indexOf(nt)+1)},Oy(nt)))):q("div",{class:"segmenty"},q("b",{class:"s-z2"},E.segt)),q("p",{},E.z),E.uw&&q("p",{class:"uwaga"},E.uw)),E&&It("ruch","Porusza",E.ruch[0],E.ruch[1]),E&&It("czucie","Czuje",E.czucie[0],E.czucie[1]),F.length?It("galaz","Ga\u0142\u0119zie",F.length===1?vt(F[0])[0]:F.length+(F.length<5?" ga\u0142\u0119zie":" ga\u0142\u0119zi"),F.map(Y)):null,E&&It("trasa","Kt\xF3r\u0119dy biegnie",E.droga[0]+"\u2026",E.droga),E&&E.uszk&&It("brak","Po uszkodzeniu",E.uszk),E&&q("p",{class:"zrodlo"},"t. V, s. "+E.str)]),E&&(E.cel||E.sch)?q("div",{class:"przejscia"},q("button",{class:"przejscie",onclick:()=>n&&n(E.sch||"splot",E.cel)},de("schemat"),"Roz\u0142\xF3\u017C na schemat")):null].filter(Boolean)),ye.classList.add("jest")}let k=q("header",{class:"gora"}),A=()=>{let D=ke[x.ok],W=x.ok==="calosc";c.classList.toggle("w-okolicy",!W),k.replaceChildren(...[q("button",{class:"guzik sam szklo","aria-label":W?"Wr\xF3\u0107":"Ca\u0142a posta\u0107",onclick:()=>W?o&&o():x.wyb?Kt(null):H("calosc")},de("wroc")),W?q("div",{class:"tryby szklo",role:"tablist"},q("button",{role:"tab","aria-selected":"true"},"Uk\u0142ad nerwowy"),q("button",{role:"tab","aria-selected":"false",onclick:()=>s&&s()},"Zmys\u0142y")):q("div",{class:"tytul-ekranu"},q("h1",{class:D.n.length>16?"dlugi":null},D.n),D.la&&q("p",{lang:"la"},D.la)),q("span",{class:"rozporka"}),x.wyb?null:W||!D.sch?Ze("schemat","Schematy",()=>n&&n("spis"),{class:"guzik szklo pod-kciuk"}):Ze("schemat","Schemat",()=>n&&n(D.sch),{class:"guzik szklo pod-kciuk"}),x.wyb&&!Xt()?null:Ze("szukaj","",a,{"aria-label":"Szukaj"})].filter(Boolean))},Z=[["sk\xF3ra",3],["mi\u0119\u015Bnie",2],["ko\u015Bci",1],["nerwy",0]],mt=q("div",{class:"glebokosc",role:"slider","aria-label":"G\u0142\u0119boko\u015B\u0107","aria-valuetext":"ko\u015Bci"},q("i"),Z.map(([D,W])=>q("button",{"data-v":W,onclick:()=>dt(W)},q("span",{},D))));function dt(D){x.gleb=D,mt.dataset.v=D,it(),Se(),Ae(),Dt(),u.wartosc(u.wsp.skoraK,D===3?2.1:D===0?.55:x.ok==="calosc"?1:.5,400)}c.append(k,mt,ye),mt.dataset.v=1,A(),it(),ut(),Object.assign(u.k,ee(ke.calosc.k)),u.odrysuj();let xt=null;return{el:c,S:u,D:S,cialo:D=>{if(!xt){xt=new Map;for(let W of["kosci","mozg"])xt.set(W,u.paczki[W].p.o.map((E,F)=>u.paczki[W].st[F*4]));xt.sk=u.wsp.skoraK.value}for(let W of["kosci","mozg"]){let E=xt.get(W),F=0;u.krycie(W,()=>{let Y=E[F++];return D>=.999?Y:Y*D*(Y>.99?.92:1)})}u.wsp.skoraK.value=xt.sk*D,f.style.opacity=1-D,D>=.999&&(xt=null)},znikaj:D=>{c.classList.toggle("rozwijanie",D),D?(u.stanNerwow(()=>[0,0,0]),ct.pokaz([])):ut()},doRozwiniecia:async D=>{let W=x.ok!=="splot-ramienny"||D;if(x.wyb&&Kt(null,{lot:!1}),D){x.ok="splot-ramienny",u.k={...u.k,...ee(ke["splot-ramienny"].k)},u.prz.x=u.prz.y=0,it(),u.wsp.skoraK.value=.5,A(),u.rysuj();return}W&&H("splot-ramienny",900),await new Promise(E=>setTimeout(E,W?950:720))},st:x,wybierz:Kt,okolica:H,ustGleb:dt,napisy:Dt,pozniej:I,P:ct,wzrost(D=2400){u.wsp.wzrost.value=0,u.wartosc(u.wsp.wzrost,2300,D,()=>{u.wsp.wzrost.value=1e5})}}}var By="http://www.w3.org/2000/svg",J=(i,t={},e)=>{let n=document.createElementNS(By,i);for(let s in t)t[s]!=null&&n.setAttribute(s,t[s]);return e&&e.appendChild(n),n},vi=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),Cc=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],xi=i=>Math.round(i*10)/10;function zc(i,t=4){if(i.length===2){let s=Math.max(2,Math.round(vi(i[0],i[1])/t));return Array.from({length:s+1},(r,o)=>Cc(i[0],i[1],o/s))}let e=[Cc(i[1],i[0],2).map((s,r)=>2*i[0][r]-i[1][r]),...i,i[i.length-1].map((s,r)=>2*s-i[i.length-2][r])],n=[];for(let s=1;s<e.length-2;s++){let[r,o,a,c]=[e[s-1],e[s],e[s+1],e[s+2]],l=0,h=l+Math.sqrt(vi(r,o))||.001,f=h+Math.sqrt(vi(o,a)),d=f+Math.sqrt(vi(a,c)),p=Math.max(2,Math.round(vi(o,a)/t));for(let g=0;g<p;g++){let b=h+(f-h)*g/p,y=(w,m,v,I)=>w.map((C,L)=>(I-b)/(I-v)*C+(b-v)/(I-v)*m[L]),u=y(r,o,l,h),x=y(o,a,h,f),S=y(a,c,f,d),M=y(u,x,l,f),_=y(x,S,h,d);n.push(y(M,_,h,f))}}return n.push(i[i.length-1]),n}function Ts(i){if(i.length<3)return"M"+i.map(e=>xi(e[0])+" "+xi(e[1])).join("L");let t=`M${xi(i[0][0])} ${xi(i[0][1])}`;for(let e=1;e<i.length-1;e++){let n=e===i.length-2?i[e+1]:Cc(i[e],i[e+1],.5);t+=`Q${xi(i[e][0])} ${xi(i[e][1])} ${xi(n[0])} ${xi(n[1])}`}return t}var _i=(i,t)=>{let e=i[Math.max(0,t-1)],n=i[Math.min(i.length-1,t+1)],s=vi(e,n)||1;return[(n[0]-e[0])/s,(n[1]-e[1])/s]},pd=(i,t,e,n,s,r=.42)=>{let o=vi(i,e),a=o*r,c=[i[0]+t[0]*a,i[1]+t[1]*a],l=[e[0]-n[0]*a,e[1]-n[1]*a],h=Math.max(3,Math.round(o/s)),f=[];for(let d=1;d<h;d++){let p=d/h,g=1-p;f.push([g*g*g*i[0]+3*g*g*p*c[0]+3*g*p*p*l[0]+p*p*p*e[0],g*g*g*i[1]+3*g*g*p*c[1]+3*g*p*p*l[1]+p*p*p*e[1]])}return f},Vy=(i,t,e)=>{let n=[i[0]];for(let s=1;s<i.length-1;s++){let r=n[n.length-1],o=_i(t,s);(i[s][0]-r[0])*o[0]+(i[s][1]-r[1])*o[1]>e*.3&&n.push(i[s])}if(n.push(i[i.length-1]),n.length<i.length)for(let s=0;s<4;s++)for(let r=1;r<n.length-1;r++)n[r]=[0,1].map(o=>(n[r-1][o]+2*n[r][o]+n[r+1][o])/4);return n},Bn=class{constructor(t,e){this.svg=t,this.o={szer:5.2,przerwa:.5,krok:5,...e},this.grupy={},this.policz()}get skok(){return this.o.szer+this.o.przerwa}policz(){let{odcinki:t,nici:e,krok:n}=this.o,s=this.skok;for(let r in t){let o=t[r];o.id=r,o.P=zc(o.os,n),o.N=e.filter(l=>l.droga.includes(r));let a=o.kol||[],c=l=>{let h=a.indexOf(l.id);if(h>=0)return h;let f=a.indexOf(l.cel);return f<0?999:f};o.N.sort((l,h)=>c(l)-c(h)||(o.odwr?-1:1)*((l.nr??0)-(h.nr??0))),o.n=o.N.length,o.szer=o.n*s,o.poz=new Map(o.N.map((l,h)=>[l.id,(h-(o.n-1)/2)*s*(o.ciasno||1)])),o.szer*=1}for(let r of e){let o=[];r.znacz={},r.droga.forEach((c,l)=>{let h=t[c],f=h.poz.get(r.id),d=Vy(h.P.map((p,g)=>{let b=_i(h.P,g);return[p[0]-b[1]*f,p[1]+b[0]*f]}),h.P,n);if(o.length){let p=o[o.length-1],g=_i(o,o.length-1);o.push(...pd(p,g,d[0],_i(d,0),n,h.sila||.42))}r.znacz[c]=[o.length,o.length+d.length-1],o.push(...d)}),r.P=o;let a=0;r.S=o.map((c,l)=>a+=l?vi(c,o[l-1]):0),r.dl=a,r.d=Ts(o)}}rysuj(t=this.svg){let{nici:e,szer:n}=this.o,s={};this.r=t;for(let r of e)(s[r.war||0]||=[]).push(r);for(let r of Object.keys(s).map(Number).sort((o,a)=>o-a)){let o=this.grupy[r]=J("g",{class:"nici","data-w":r},t),a=J("g",{class:"nici-cien"},o);for(let c of s[r])c.ec=J("path",{d:c.d,"stroke-width":n+7},a),c.ec2=J("path",{d:c.d,"stroke-width":n+2.5},a);for(let c of s[r]){let l=c.e=J("g",{class:`nic ton-${c.ton}`+(c.kl?" "+c.kl:""),"data-cel":c.cel,"data-id":c.id},o);J("path",{class:"nb",d:c.d,"stroke-width":n+.5},l),J("path",{class:"ns",d:c.d,"stroke-width":n-1.1},l),J("path",{class:"nj",d:c.d,"stroke-width":n*.26},l)}}return this}wybierz(t){this.svg.classList.toggle("jest-wybor",!!t);for(let e of this.o.nici){let n=!t||t(e);e.wyb=!!t&&n,e.e.classList.toggle("cicha",!n),e.e.classList.toggle("wyb",!!t&&n),e.ec.classList.toggle("cicha",!n),e.ec2.classList.toggle("cicha",!n)}}osDrogi(t){let{odcinki:e,krok:n}=this.o,s=[];for(let r of t){let o=e[r].P;s.length&&s.push(...pd(s[s.length-1],_i(s,s.length-1),o[0],_i(o,0),n,e[r].sila||.42)),s.push(...o)}return s}przetnij(t,e=.5){for(let h of this.o.nici)if(h.em){h.em.remove(),h.em=null;for(let f of h.e.children)f.setAttribute("d",h.d)}if(this.svg.querySelectorAll(".ciecie").forEach(h=>h.remove()),!t)return null;let n=this.o.nici.filter(h=>h.droga.includes(t));for(let h of n){let[f,d]=h.znacz[t],p=Math.round(f+(d-f)*e),g=h.P.slice(0,p),b=h.P.slice(p+1);if(g.length>1){let y=Ts(g);for(let u of h.e.children)u.setAttribute("d",y)}if(b.length>1){let y=Ts(b),u=h.em=J("g",{class:"nic martwa"});J("path",{class:"nb",d:y,"stroke-width":this.o.szer+.5},u),J("path",{class:"ns",d:y,"stroke-width":this.o.szer-1.1},u),J("path",{class:"nj",d:y,"stroke-width":this.o.szer*.26},u),h.e.before(u)}}let s=this.punkt(t,e,0,0),r=this.o.odcinki[t],o=r.szer*(r.ciasno||1)/2+7,a=J("g",{class:"ciecie",transform:`translate(${s.x} ${s.y}) rotate(${s.k})`},this.r||this.svg);J("rect",{x:-4.5,y:-o,width:9,height:2*o,fill:"#FBF9FE"},a);for(let h of[-4.5,4.5])J("path",{d:`M${h} ${-o}V${o}`,stroke:"#6A4BA3","stroke-width":1.7,"stroke-dasharray":"3.2 3.2",fill:"none"},a);let c=[...new Set(n.map(h=>h.cel))],l=c.filter(h=>this.o.nici.every(f=>f.cel!==h||n.includes(f)));return{cale:l,czesc:c.filter(h=>!l.includes(h)),nici:n}}punkt(t,e,n=0,s=0){let r=this.o.odcinki[t],o=Math.min(r.P.length-1,Math.max(0,Math.round(e*(r.P.length-1)))),a=r.P[o],c=_i(r.P,o),l=n*(r.szer/2+s);return{x:a[0]-c[1]*l,y:a[1]+c[0]*l,k:Math.atan2(c[1],c[0])*180/Math.PI}}wzdluz(t,e=-1,n=6){let s=this.o.odcinki[t],r=e*(s.szer/2+n);return Ts(s.P.map((o,a)=>{let c=_i(s.P,a);return[o[0]-c[1]*r,o[1]+c[0]*r]}))}};function Es(i){let t=J("defs",{},i);return t.innerHTML=`
  <radialGradient id="g-zwoj" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#F4EEFC"/><stop offset=".28" stop-color="#C5B0EA"/><stop offset=".7" stop-color="#8F72C9"/><stop offset="1" stop-color="#5F4296"/></radialGradient>
  <radialGradient id="g-ruch" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#FCE6EA"/><stop offset=".3" stop-color="#EE8FA4"/><stop offset=".72" stop-color="#C42B55"/><stop offset="1" stop-color="#861437"/></radialGradient>
  <radialGradient id="g-czucie" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#E6F0FC"/><stop offset=".3" stop-color="#8FB8EE"/><stop offset=".72" stop-color="#2C6BC9"/><stop offset="1" stop-color="#163F86"/></radialGradient>
  <radialGradient id="g-pw" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#FFF0DF"/><stop offset=".3" stop-color="#F9BE86"/><stop offset=".72" stop-color="#E57A18"/><stop offset="1" stop-color="#A24E07"/></radialGradient>
  <radialGradient id="g-ws" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#E2F6EF"/><stop offset=".3" stop-color="#83D0B7"/><stop offset=".72" stop-color="#1F9470"/><stop offset="1" stop-color="#0D5A43"/></radialGradient>
  <linearGradient id="g-porc" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#F3EEFA"/><stop offset="1" stop-color="#D5C8EA"/></linearGradient>
  <linearGradient id="g-ametyst" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#7A5CB8"/><stop offset=".35" stop-color="#B49CE2"/><stop offset=".55" stop-color="#A58AD9"/><stop offset="1" stop-color="#5E4196"/></linearGradient>
  <linearGradient id="g-tetnica" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6D3D6"/><stop offset=".3" stop-color="#FBE9EA"/><stop offset="1" stop-color="#DDA0A8"/></linearGradient>
  <filter id="f-cien" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3.2" flood-color="#4A2E88" flood-opacity=".28"/></filter>
  <filter id="f-cien2" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="9" flood-color="#4A2E88" flood-opacity=".22"/></filter>`,t}var Gi=["C5","C6","C7","C8","Th1"],tn={grzb:{pl:"n. grzbietowy \u0142opatki",la:"n. dorsalis scapulae",seg:["C5"],rzadko:"C4, C6",m:["m. d\u017Awigacz \u0142opatki","mm. r\xF3wnoleg\u0142oboczne"],sk:[],str:42},podob:{pl:"n. podobojczykowy",la:"n. subclavius",seg:["C5"],rzadko:"C4, C6",m:["m. podobojczykowy"],sk:[],str:42},nadl:{pl:"n. nad\u0142opatkowy",la:"n. suprascapularis",seg:["C5","C6"],rzadko:"C4",m:["m. nadgrzebieniowy","m. podgrzebieniowy"],sk:[],str:43},dlugi:{pl:"n. piersiowy d\u0142ugi",la:"n. thoracicus longus",seg:["C5","C6","C7"],m:["m. z\u0119baty przedni"],sk:[],str:42},pb:{pl:"n. piersiowy boczny",la:"n. pectoralis lateralis",seg:["C5","C6","C7"],m:["m. piersiowy wi\u0119kszy","m. piersiowy mniejszy"],sk:[],str:44},pp:{pl:"n. piersiowy przy\u015Brodkowy",la:"n. pectoralis medialis",seg:["C8","Th1"],m:["m. piersiowy mniejszy","m. piersiowy wi\u0119kszy"],sk:[],str:44},podl:{pl:"nn. pod\u0142opatkowe",la:"nn. subscapulares",seg:["C5","C6","C7"],m:["m. pod\u0142opatkowy","m. ob\u0142y wi\u0119kszy"],sk:[],str:44},pgrz:{pl:"n. piersiowo-grzbietowy",la:"n. thoracodorsalis",seg:["C6","C7","C8"],m:["m. najszerszy grzbietu"],sk:[],str:44},ms:{pl:"n. mi\u0119\u015Bniowo-sk\xF3rny",la:"n. musculocutaneus",seg:["C5","C6","C7"],m:["m. kruczo-ramienny","m. dwug\u0142owy ramienia","m. ramienny"],sk:["boczna strona przedramienia"],str:47},pach:{pl:"n. pachowy",la:"n. axillaris",seg:["C5","C6"],m:["m. naramienny","m. ob\u0142y mniejszy"],sk:["nad m. naramiennym"],str:45},prom:{pl:"n. promieniowy",la:"n. radialis",seg:["C5","C6","C7","C8","Th1"],m:["mi\u0119\u015Bnie tylne ramienia i przedramienia","m. ramienno-promieniowy","mm. prostowniki promieniowe nadgarstka","m. odwracacz","m. odwodziciel d\u0142ugi kciuka"],sk:["ty\u0142 ramienia i przedramienia","boczna cz\u0119\u015B\u0107 grzbietu r\u0119ki"],str:76},po:{pl:"n. po\u015Brodkowy",la:"n. medianus",seg:["C5","C6","C7","C8","Th1"],m:["mi\u0119\u015Bnie przednie przedramienia (bez \u0142okciowych)","mi\u0119\u015Bnie k\u0142\u0119bu kciuka (bez przywodziciela)","mm. glistowate I i II"],sk:["boczna cz\u0119\u015B\u0107 d\u0142oni"],str:51},lok:{pl:"n. \u0142okciowy",la:"n. ulnaris",seg:["C8","Th1"],uw:"Na ryc. 19 dochodzi do niego tak\u017Ce w\u0142\xF3kno C\u2087 z p\u0119czka bocznego.",m:["m. zginacz \u0142okciowy nadgarstka","przy\u015Brodkowa cz\u0119\u015B\u0107 zginacza g\u0142\u0119bokiego palc\xF3w","mi\u0119\u015Bnie k\u0142\u0119bu palca V","mm. mi\u0119dzykostne","m. przywodziciel kciuka","mm. glistowate III i IV"],sk:["przy\u015Brodkowa cz\u0119\u015B\u0107 r\u0119ki"],str:62},skp:{pl:"n. sk\xF3rny przy\u015Brodkowy przedramienia",la:"n. cutaneus antebrachii medialis",seg:["C8","Th1"],m:[],sk:["przy\u015Brodkowa strona przedramienia"],str:61},skr:{pl:"n. sk\xF3rny przy\u015Brodkowy ramienia",la:"n. cutaneus brachii medialis",seg:["C8","Th1"],m:[],sk:["przy\u015Brodkowa strona ramienia"],str:60}},Gy={C5:"z1",C6:"z2",C7:"z3",C8:"z4",Th1:"z5"},Hy={"C5>pach":2,"C6>ms":2,"C5>ms":1,"C7>prom":2,"C8>lok":2,"C6>prom":1,"C7>po":2,"C8>po":1,"C6>nadl":1,"C5>nadl":1,"Th1>lok":1};var yd=["pach","prom","podl","pgrz"];function Wy(i,t){let e={C5:"pg",C6:"pg",C7:"ps",C8:"pd",Th1:"pd"}[i],n="C5C6C7".includes(i)?[i,i+"b"]:[i];return t==="grzb"?["C5","C5b","grzb"]:t==="dlugi"?[i,"dl"+i,"dlugi"]:t==="podob"?[...n,"pg","podob"]:t==="nadl"?[...n,"pg","nadl"]:yd.includes(t)?[...n,e,e+"t","pt",...t==="pach"||t==="prom"?[t]:[t]]:t==="po"?e==="pd"?[i,"pd","pdp","pp_","pp2","poP","po"]:[...n,e,e+"p","pb_","poB","po"]:t==="pb"||t==="ms"?[...n,e,e+"p","pb_",t]:t==="lok"&&i==="C7"?["C7","C7b","ps","psp","pb_","lokC7","lok"]:[i,"pd","pdp","pp_",...t==="pp"?[]:["pp2"],t]}function Rc(){let i=[],t=0;for(let e in tn)for(let n of tn[e].seg){let s=Hy[n+">"+e]||1;for(let r=0;r<s;r++)i.push({id:`${n}-${e}${r||""}`,cel:e,korzen:n,nr:t++,ton:Gy[n],droga:Wy(n,e),war:e==="dlugi"?-2:yd.includes(e)?-1:1})}return i}function kc(){let t={C5:200,C6:292,C7:402,C8:518,Th1:604};return{C5b:{os:[[244,t.C5+4],[304,216]],kol:["grzb","podob","nadl","pb","ms","po","pach","prom","podl"]},C6b:{os:[[244,t.C6-6],[304,266]],kol:["nadl","pb","ms","po","pach","prom","podl","pgrz"]},C7b:{os:[[244,t.C7-1],[304,t.C7-2]],kol:["pb","ms","po","lok","prom","podl","pgrz"]},C5:{os:[[98,t.C5],[192,t.C5+1]],kol:["grzb","podob","nadl","pb","ms","po","pach","prom","podl","dlugi"]},C6:{os:[[98,t.C6],[192,t.C6-1]],kol:["nadl","pb","ms","po","pach","prom","podl","pgrz","dlugi"]},C7:{os:[[98,t.C7],[192,t.C7]],kol:["pb","ms","po","lok","prom","podl","pgrz","dlugi"]},C8:{os:[[98,t.C8],[214,t.C8+4],[300,538]],kol:["prom","pgrz","po","lok","skp","skr","pp"]},Th1:{os:[[98,t.Th1],[214,t.Th1-4],[300,584]],kol:["prom","po","lok","skp","skr","pp"]},pg:{os:[[366,240],[446,243]],kol:["podob","nadl","pb","ms","po","pach","prom","podl","pgrz"]},ps:{os:[[366,400],[446,399]],kol:["pb","ms","po","lok","prom","podl","pgrz"]},pd:{os:[[366,562],[446,564]],kol:["prom","pgrz","po","lok","skp","skr","pp"]},pgp:{os:[[530,238],[576,240]],kol:["pb","ms","po"]},pgt:{os:[[522,286],[572,326]],kol:["pach","prom","podl","pgrz"]},psp:{os:[[522,370],[572,320]],kol:["pb","ms","po","lok"]},pst:{os:[[530,411],[576,410]],kol:["prom","podl","pgrz"]},pdt:{os:[[524,528],[574,480]],kol:["prom","pgrz"]},pdp:{os:[[530,574],[576,582]],kol:["po","lok","skp","skr","pp"]},pb_:{os:[[670,252],[776,252]],kol:["pb","ms","po","lok"]},pt:{os:[[670,396],[744,392]],kol:["pach","prom","podl","pgrz"]},pp_:{os:[[640,592],[700,594]],kol:["po","lok","skp","skr","pp"]},pp2:{os:[[748,588],[800,588]],kol:["po","lok","skp","skr"]},ms:{os:[[880,200],[940,178],[1e3,170]],kol:["C5-ms","C6-ms","C6-ms1","C7-ms"]},pach:{os:[[850,346],[930,288],[1e3,268]]},prom:{os:[[846,386],[930,376],[1e3,372]]},poB:{os:[[862,344],[896,404]],kol:["C5-po","C6-po","C7-po","C7-po1"]},poP:{os:[[866,552],[896,524]],kol:["C8-po","Th1-po"]},po:{os:[[952,480],[1e3,478]],kol:["C5-po","C6-po","C7-po","C7-po1","C8-po","Th1-po"]},lokC7:{os:[[856,412],[884,500]]},lok:{os:[[930,576],[1e3,575]],kol:["C7-lok","C8-lok","C8-lok1","Th1-lok"]},skp:{os:[[886,620],[940,634],[1e3,638]]},skr:{os:[[880,636],[940,678],[1e3,694]]},grzb:{os:[[322,176],[350,142]]},podob:{os:[[480,190],[506,142]]},nadl:{os:[[512,208],[590,182],[636,142]]},pb:{os:[[814,212],[838,176],[846,142]]},dlC5:{os:[[262,304],[296,392]]},dlC6:{os:[[254,352],[294,440]]},dlC7:{os:[[250,460],[292,530]]},dlugi:{os:[[316,640],[322,724]]},pp:{os:[[712,638],[722,680],[723,724]]},podl:{os:[[790,470],[806,560],[818,680],[820,724]]},pgrz:{os:[[812,452],[862,540],[918,640],[944,724]]}}}var Xy=[["pg",-1,"pie\u0144 g\xF3rny"],["ps",-1,"pie\u0144 \u015Brodkowy"],["pd",1,"pie\u0144 dolny"],["pb_",-1,"p\u0119czek boczny"],["pt",-1,"p\u0119czek tylny"],["pp_",1,"p\u0119czek przy\u015Brodkowy",-42]],jy={ms:[1032,170],pach:[1032,268],prom:[1032,372],po:[1032,478],lok:[1032,575],skp:[1032,638],skr:[1032,694],grzb:[350,116,"middle"],podob:[506,116,"middle"],nadl:[636,116,"middle"],pb:[846,116,"middle"],dlugi:[322,762,"middle"],pp:[676,762,"middle"],podl:[828,762,"middle"],pgrz:[980,762,"middle"]},md=["ms","pach","prom","po","lok","skp","skr"];function qy(i,t,e,n,s){let r=n.length,o=r===1?[[0,0]]:r<=6?Array.from({length:r},(h,f)=>{let d=-Math.PI/2+f/r*2*Math.PI,p=r===2?4.4:r===3?4.8:r===4?5.2:5.9;return[Math.cos(d)*p,Math.sin(d)*p]}):[[0,0],...Array.from({length:r-1},(h,f)=>{let d=f/(r-1)*2*Math.PI;return[Math.cos(d)*6.8,Math.sin(d)*6.8]})],a=s/9.8,c=Math.max(2.3,s*.25),l=J("g",{class:"przekroj",transform:`translate(${t} ${e})`},i);return J("circle",{r:s+3.2,fill:"#fff",filter:"url(#f-cien)"},l),J("circle",{r:s+1.6,fill:"#FBF3DF",stroke:"#B98A2C","stroke-width":1.5},l),o.forEach((h,f)=>J("circle",{cx:h[0]*a*1.02,cy:h[1]*a*1.02,r:c,class:"pk-"+n[f]},l)),l}function Wa(i){let t=J("svg",{viewBox:"0 -13 1280 800",class:"schemat splot",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Schemat splotu ramiennego lewego od przodu"},i);Es(t);let e=new Bn(t,{szer:5.4,przerwa:.3,odcinki:kc(),nici:Rc()}),n=e.o.odcinki,s=J("g",{class:"tlo-schematu"},t),r=[200,292,402,518,604],o=J("g",{filter:"url(#f-cien2)"},s);J("path",{d:"M40 92C40 76 108 76 108 92L108 704C108 720 40 720 40 704Z",fill:"url(#g-ametyst)"},o),J("path",{d:"M58 88C64 84 72 84 74 90L74 706C72 712 62 712 58 706Z",fill:"#fff",opacity:.16},o);for(let y=0;y<4;y++)J("path",{d:`M41 ${(r[y]+r[y+1])/2}q33 9 66 0`,stroke:"#fff","stroke-opacity":.45,fill:"none","stroke-width":1.2},s);e.rysuj(J("g",{},t)),t.appendChild(s);let a=J("g",{class:"tetnica tlem"});t.querySelector('[data-w="1"]').before(a);let c=gd([[596,512],[680,494],[800,496],[920,520],[1010,540]]);J("linearGradient",{id:"g-tzanik",x1:0,x2:1},t.querySelector("defs")).innerHTML='<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".08" stop-color="#fff" stop-opacity=".12"/><stop offset=".3" stop-color="#fff"/><stop offset=".72" stop-color="#fff"/><stop offset=".93" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>',J("mask",{id:"m-tet",maskUnits:"userSpaceOnUse",x:590,y:440,width:430,height:140},t.querySelector("defs")).innerHTML='<rect x="590" y="440" width="430" height="140" fill="url(#g-tzanik)"/>';let l=J("g",{mask:"url(#m-tet)"},a);for(let[y,u,x]of[[46,"#A94A5C",.22],[43,"#F3C9CE",.92],[30,"#F9DDE0",.9],[13,"#FFF4F4",.8]])J("path",{d:c,fill:"none",stroke:u,"stroke-width":y,opacity:x,transform:y<30?"translate(0 -6)":null},l);J("path",{id:"p-tet",d:gd([[596,517],[680,499],[800,501],[920,525]]),fill:"none"},a);let h=J("text",{class:"nap-os",style:"fill:#9A4453;font-weight:500"},a);J("textPath",{href:"#p-tet",startOffset:"20%"},h).textContent="t\u0119tnica pachowa";let f=J("g",{class:"korzenie"},t);r.forEach((y,u)=>{let x=J("g",{class:"cel korzen","data-korzen":Gi[u],tabindex:0,role:"button"},f);J("rect",{x:34,y:y-26,width:80,height:52,class:"traf"},x);let S=J("text",{x:70,y:y+6,"text-anchor":"middle",class:"nap-kor"},x);S.innerHTML=Gi[u][0]==="T"?'Th<tspan dy="4" font-size="12">1</tspan>':`C<tspan dy="4" font-size="12">${Gi[u][1]}</tspan>`});let d=J("g",{class:"rzeki"},t);for(let[y,u,x,S=0]of Xy){let M=J("g",{class:"cel odcinek","data-odcinek":y,tabindex:0,role:"button"},d),_=e.wzdluz(y,u,u<0?8:19),w=n[y],m=w.P[0],v=w.P[w.P.length-1],I=Math.hypot(v[0]-m[0],v[1]-m[1]),C=Math.atan2(v[1]-m[1],v[0]-m[0])*180/Math.PI,L=e.punkt(y,.5,u,u<0?8:19);L.x+=S,J("text",{x:L.x,y:L.y,"text-anchor":"middle",transform:`rotate(${Math.round(C*10)/10} ${L.x} ${L.y})`,class:"nap-os obrys"},M).textContent=x}let p=J("g",{class:"linijka"},t);for(let[y,u,x]of[[112,330,"korzenie"],[330,486,"pnie"],[486,616,"cz\u0119\u015Bci"],[616,846,"p\u0119czki"],[846,1016,"nerwy"]])J("text",{x:(y+u)/2,y:84,"text-anchor":"middle",class:"nap-cz"},p).textContent=x,y>112&&J("path",{d:`M${y} 70V92`},p);let g=J("g",{class:"nerwy"},t);for(let y in tn){let u=J("g",{class:"cel nerw"+(md.includes(y)?" dlugi":" krotki"),"data-cel":y,tabindex:0,role:"button","aria-label":tn[y].pl},g),x=n[y],S=x.P[x.P.length-1],M=x.N.map(C=>C.ton).sort(),[_,w,m]=jy[y],v=md.includes(y),I=[0,4.4,6.6,8.6,11.2,13.6,16.4][M.length]||16.4;qy(u,S[0]+(v?5:0),S[1],M,I),v?(J("text",{x:_,y:w-1,class:"nap"},u).textContent=tn[y].pl.replace("n. sk\xF3rny przy\u015Brodkowy","n. sk\xF3rny przy\u015Br."),J("text",{x:_,y:w+17,class:"nap-la"},u).textContent=tn[y].la,J("rect",{x:985,y:w-26,width:285,height:54,class:"traf"},u)):(J("text",{x:_,y:w,"text-anchor":m,class:"nap-m"},u).textContent=tn[y].pl,J("rect",{x:_-72,y:w>400?w-50:w-18,width:144,height:56,class:"traf"},u))}let b=J("g",{class:"pola"});t.querySelector(".korzenie").before(b);for(let y in tn)for(let u of new Set(e.o.nici.filter(x=>x.cel===y).flatMap(x=>x.droga.slice(-1))))J("path",{d:e.wzdluz(u,0,0),class:"traf-l","data-cel":y,"stroke-width":Math.max(26,n[u].szer+12)},b);return{svg:t,S:e}}function gd(i){let t=`M${i[0]}`,e=[i[0],...i,i[i.length-1]];for(let n=1;n<e.length-2;n++){let[s,r,o,a]=[e[n-1],e[n],e[n+1],e[n+2]];t+=`C${r[0]+(o[0]-s[0])/6} ${r[1]+(o[1]-s[1])/6} ${o[0]-(a[0]-r[0])/6} ${o[1]-(a[1]-r[1])/6} ${o[0]} ${o[1]}`}return t}var Pc=i=>i==="Th1"?"Th\u2081":"C"+"\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089"[i[1]],$y=i=>i&&i.charAt(0).toUpperCase()+i.slice(1),Yy=i=>i.replace(/^nn\. /,"Nerwy ").replace(/^n\. /,"Nerw "),Zy=i=>i.replace(/^nn\. /,"nervi ").replace(/^n\. /,"nervus "),Ic={pg:["Pie\u0144 g\xF3rny","truncus superior","z korzeni C5 i C6"],ps:["Pie\u0144 \u015Brodkowy","truncus medius","przed\u0142u\u017Cenie C7"],pd:["Pie\u0144 dolny","truncus inferior","z korzeni C8 i Th1"],pb_:["P\u0119czek boczny","fasciculus lateralis","z cz\u0119\u015Bci przednich pnia g\xF3rnego i \u015Brodkowego"],pt:["P\u0119czek tylny","fasciculus posterior","z tylnych podzia\u0142\xF3w ca\u0142ej tr\xF3jki pni"],pp_:["P\u0119czek przy\u015Brodkowy","fasciculus medialis","przedni podzia\u0142 pnia dolnego"]},Ky={pg:["Zesp\xF3\u0142 Erba-Duchenne\u2019a (typ g\xF3rny)",["m. naramienny","przednia grupa mi\u0119\u015Bni ramienia","niekiedy m. nadgrzebieniowy, m. ob\u0142y mniejszy i m. odwracacz"],"boczna strona ramienia i przedramienia","R\u0119ka zwisa przywiedziona i nawr\xF3cona."],ps:["Zesp\xF3\u0142 \u015Brodkowy",["s\u0142absze prostowanie w \u0142okciu","s\u0142absze prostowniki r\u0119ki i palc\xF3w"],"w\u0105ski pas na grzbiecie przedramienia i r\u0119ki","Sam zdarza si\u0119 rzadko \u2013 zwykle razem z pniem g\xF3rnym albo dolnym."],pd:["Zesp\xF3\u0142 dolny (Klumpkego)",["mi\u0119\u015Bnie przedramienia i palc\xF3w, zginacze bardziej ni\u017C prostowniki"],"przy\u015Brodkowa strona ramienia, przedramienia i r\u0119ki","Podobny do pora\u017Cenia n. po\u015Brodkowego i n. \u0142okciowego naraz; r\u0119ka zasiniona, zmiany paznokci."]};function xd(i,{naPostaci:t,wroc:e}={}){let n=q("div",{class:"warstwa kartka"}),s=q("div",{class:"warstwa plansza"}),{svg:r,S:o}=Wa(s),a=q("aside",{class:"karta mleko","aria-live":"polite"}),c="ogladaj",l=Ze("nozyczki","Przetnij",()=>g(c==="tnij"?"ogladaj":"tnij"),{"aria-pressed":"false"});n.append(s,yi({tytul:"Splot ramienny",la:"plexus brachialis",wroc:e,prawe:[l,Ze("postac","Na postaci",()=>t&&t(h.cel))]}),a),i.append(n);let h={cel:null},f=()=>b(null),d=(u,x,S)=>S&&S.length?q("section",{class:"co",html:Vi[u]},q("h3",{},x),q("ul",{},S.map(M=>q("li",{},M)))):null,p=u=>q("div",{class:"segmenty"},u.map(x=>q("b",{class:"s-z"+(Gi.indexOf(x)+1)},Pc(x))));function g(u){c=u,l.setAttribute("aria-pressed",u==="tnij"),r.classList.toggle("tnie",u==="tnij"),b(null)}function b(u,x){if(r.querySelectorAll(".wyb").forEach(_=>_.classList.remove("wyb")),o.przetnij(null),h.cel=u==="cel"?x:null,!u){o.wybierz(null),a.classList.remove("jest"),s.classList.remove("z-karta");return}if(c==="tnij"&&u!=="cel"){let _=x;o.wybierz(null);let{cale:w,czesc:m}=o.przetnij(_,u==="korzen"?.4:.55),v=Ky[_];y(v?v[0]:"Przeci\u0119cie: "+(Ic[_]?Ic[_][0].toLowerCase():"korze\u0144 "+Pc(_)),null,[v?d("ruch","Nie dzia\u0142aj\u0105",v[1]):null,v?d("czucie","Gorzej czuje",[v[2]]):null,v?d("brak","Jak to wida\u0107",[v[3]]):null,!v&&w.length?d("brak","Zostaj\u0105 bez w\u0142\xF3kien",w.map(I=>tn[I].pl)):null,!v&&m.length?d("galaz","Trac\u0105 cz\u0119\u015B\u0107 w\u0142\xF3kien",m.map(I=>tn[I].pl)):null],v?"s. 39\u201340":null);return}let S=u==="cel"?_=>_.cel===x:u==="korzen"?_=>_.korzen===x:_=>_.droga.includes(x);o.wybierz(S);let M=new Set(o.o.nici.filter(S).map(_=>_.cel));if(r.querySelectorAll(".cel").forEach(_=>{let w=_.dataset;(w.cel?M.has(w.cel):w.korzen?o.o.nici.some(m=>S(m)&&m.korzen===w.korzen):u!=="cel"||o.o.nici.some(m=>S(m)&&m.droga.includes(w.odcinek)))&&_.classList.add("wyb")}),u==="cel"){let _=tn[x];y(Yy(_.pl),Zy(_.la),[p(_.seg),_.uw&&q("p",{class:"uwaga"},_.uw),d("ruch","Porusza",_.m),d("czucie","Czuje",_.sk)],"s. "+_.str+(_.m.length?", 83\u201384":""),!0)}else if(u==="korzen")y("Korze\u0144 "+Pc(x),"radix plexus brachialis",[p([x]),d("galaz","W\u0142\xF3kna biegn\u0105 do",[...M].map(_=>tn[_].pl))],"s. 36\u201337, 83\u201384");else{let _=Ic[x];y(_[0],_[1],[p([...new Set(o.o.nici.filter(S).map(w=>w.korzen))].sort((w,m)=>Gi.indexOf(w)-Gi.indexOf(m))),q("p",{style:"margin:8px 0 0;font-size:15.5px;color:#3A2A5A"},$y(_[2])+"."),d("galaz","W\u0142\xF3kna biegn\u0105 do",[...M].map(w=>tn[w].pl))],"s. 36\u201338")}}function y(u,x,S,M,_){a.replaceChildren(q("button",{class:"zamknij","aria-label":"Zamknij",onclick:f},de("zamknij")),q("h2",{},u),...x?[q("p",{class:"la",lang:"la"},x)]:[],q("div",{class:"tresc"},S.filter(Boolean),M&&q("p",{class:"zrodlo"},"t. V, "+M)),..._?[q("div",{class:"przejscia"},q("button",{class:"przejscie",onclick:()=>t&&t(h.cel)},de("postac"),"Poka\u017C na postaci"))]:[]),a.classList.add("jest"),s.classList.add("z-karta"),Ga(s),Va(s,r)}return r.addEventListener("click",u=>{let x=u.target.closest("[data-cel],[data-korzen],[data-odcinek]");if(!x){f();return}let S=x.dataset;S.korzen?b("korzen",S.korzen):S.odcinek?b("odcinek",S.odcinek):b("cel",S.cel)}),{el:n,svg:r,S:o,pokaz:b,ustTryb:g}}function _d(i,t,e,n,s,r,o=7){let a=`translate(${e} ${n}) rotate(${s})`,c=r/2+5,l=Math.max(5,c*.3),h=J("g",{transform:a,class:"pierscien"},i),f=J("g",{transform:a,class:"pierscien"},t);return J("path",{d:`M0 ${-c}A${l} ${c} 0 0 1 0 ${c}`,fill:"none",stroke:"#8E78BC","stroke-width":o+1.6},h),J("path",{d:`M0 ${-c}A${l} ${c} 0 0 1 0 ${c}`,fill:"none",stroke:"#CFC2E6","stroke-width":o-.6},h),J("path",{d:`M0 ${-c}A${l} ${c} 0 0 0 0 ${c}`,fill:"none",stroke:"#8E78BC","stroke-width":o+1.8},f),J("path",{d:`M0 ${-c}A${l} ${c} 0 0 0 0 ${c}`,fill:"none",stroke:"#F7F3FC","stroke-width":o},f),J("path",{d:`M-1.2 ${-c+2}A${l} ${c} 0 0 0 -1.2 ${c-6}`,fill:"none",stroke:"#fff","stroke-width":o*.34,"stroke-linecap":"round"},f),[h,f]}var Sn=(i,t,e,n,s="zwoj",r={})=>{let o=J("g",{transform:`translate(${t} ${e}) rotate(${r.kat||0})`,class:"zwoj"},i);return J("ellipse",{rx:n,ry:n*(r.sp||.82),fill:`url(#g-${s})`,filter:"url(#f-cien)",opacity:r.kr||1},o),J("ellipse",{cx:-n*.28,cy:-n*.34,rx:n*.36,ry:n*.17,fill:"#fff",opacity:.62,transform:"rotate(-18)"},o),o},Xa=(i,t,e,n=1,s=90)=>{let r=J("g",{transform:`translate(${t} ${e}) rotate(${s}) scale(${n})`,class:"wrzeciono",filter:"url(#f-cien)"},i);return J("path",{d:"M0-19C7-9 8.500-4 8.500 0S7 9 0 19C-7 9-8.500 4-8.500 0S-7-9 0-19Z",fill:"url(#g-miesien)",stroke:"#8A1839","stroke-width":1.1},r),J("path",{d:"M0-15C-3.600-6-3.600 6 0 15M0-15C3.600-6 3.600 6 0 15",stroke:"#FBC4D1","stroke-width":1,fill:"none",opacity:.85},r),r},xr=(i,t,e,n=1)=>{let s=J("g",{transform:`translate(${t} ${e}) scale(${n})`,class:"kropla",filter:"url(#f-cien)"},i);return J("path",{d:"M0-14C6-6 10-1.500 10 4a10 10 0 0 1-20 0C-10-1.500-6-6 0-14Z",fill:"url(#g-gruczol)",stroke:"#9A4C08","stroke-width":1.1},s),J("path",{d:"M-5.600 4.500a5.600 5.600 0 0 0 4 5.400",stroke:"#FFEBD6","stroke-width":2,fill:"none","stroke-linecap":"round"},s),s},Lc=(i,t,e,n=1)=>{let s=J("g",{transform:`translate(${t} ${e}) scale(${n})`,class:"platek",filter:"url(#f-cien)"},i);return J("path",{d:"M-14-7Q-7-12 0-7T14-7V7Q7 12 0 7T-14 7Z",fill:"url(#g-skora)",stroke:"#194690","stroke-width":1.1},s),J("path",{d:"M-12-1.500Q-6-6 0-1.500T12-1.500",stroke:"#D6E6FC","stroke-width":1.5,fill:"none"},s),s};function ja(i){i.insertAdjacentHTML("beforeend",`
  <linearGradient id="g-miesien" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F08CA4"/><stop offset=".4" stop-color="#DC4B71"/><stop offset="1" stop-color="#A8234A"/></linearGradient>
  <linearGradient id="g-gruczol" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC287"/><stop offset=".5" stop-color="#F08C2E"/><stop offset="1" stop-color="#C45F08"/></linearGradient>
  <linearGradient id="g-skora" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86B3F0"/><stop offset=".5" stop-color="#4384DC"/><stop offset="1" stop-color="#245BB0"/></linearGradient>`)}function Vn(i,t,e,n,s,r,o={}){let a=J("text",{x:t,y:e,class:n,"text-anchor":r,...o},i),c=[].concat(s);return c.length===1?a.textContent=c[0]:c.forEach((l,h)=>{J("tspan",{x:t,dy:h?o.wys||16:0},a).textContent=l}),a}var _r={skal:["gruczol","sucho w nosie po tej stronie, s\u0142abszy w\u0119ch"],strzem:["ruch","d\u017Awi\u0119ki s\u0105 zbyt g\u0142o\u015Bne, zw\u0142aszcza niskie"],struna:["czucie","brak smaku z przodu j\u0119zyka (dotyk zostaje \u2013 czuje go n. j\u0119zykowy)"],twarz:["ruch","oko si\u0119 nie zamyka, k\u0105t ust opada, policzek wydyma si\u0119 przy dmuchaniu"]},vr={skal:{pl:"nerw skalisty wi\u0119kszy",la:"nervus petrosus major",gr:"w kanale",opis:"Od kolanka przez rozw\xF3r kana\u0142u i otw\xF3r poszarpany do kana\u0142u skrzyd\u0142owego; razem z n. skalistym g\u0142\u0119bokim tworzy n. kana\u0142u skrzyd\u0142owego i dochodzi do zwoju skrzyd\u0142owo-podniebiennego.",przyw:["gruczo\u0142 \u0142zowy","gruczo\u0142y nosowe i podniebienne"],czucie:["b\u0142ona \u015Bluzowa tylnej cz\u0119\u015Bci jamy nosowej i podniebienia"],str:"215\u2013216"},strzem:{pl:"nerw strzemi\u0105czkowy",la:"nervus stapedius",gr:"w kanale",opis:"Od odcinka zst\u0119puj\u0105cego, przy wynios\u0142o\u015Bci piramidowej jamy b\u0119benkowej.",ruch:["m. strzemi\u0105czkowy"],str:"216"},struna:{pl:"struna b\u0119benkowa",la:"chorda tympani",gr:"w kanale",opis:"Odga\u0142\u0119zia si\u0119 kawa\u0142ek przed otworem rylcowo-sutkowym i zawraca w g\xF3r\u0119 do ucha \u015Brodkowego; tam mija kowade\u0142ko (odnog\u0119 d\u0142ug\u0105) i m\u0142oteczek (r\u0119koje\u015B\u0107), z czaszki wydostaje si\u0119 szczelin\u0105 skalisto-b\u0119benkow\u0105, a w dole podskroniowym do\u0142\u0105cza do nerwu j\u0119zykowego.",czucie:["smak z przednich 2/3 j\u0119zyka"],przyw:["\u015Blinianka pod\u017Cuchwowa","\u015Blinianka podj\u0119zykowa","gruczo\u0142y j\u0119zykowe"],str:"216\u2013217"},uszny:{pl:"nerw uszny tylny",la:"nervus auricularis posterior",gr:"po wyj\u015Bciu",opis:"Tu\u017C za otworem rylcowo-sutkowym, przed wyrostkiem sutkowatym ku g\xF3rze i ku ty\u0142owi. Ga\u0142\u0105\u017A uszna i ga\u0142\u0105\u017A potyliczna.",ruch:["mi\u0119\u015Bnie ma\u0142\u017Cowiny usznej","brzusiec potyliczny m. potyliczno-czo\u0142owego"],str:"217\u2013218"},dwub:{pl:"ga\u0142\u0105\u017A dwubrzu\u015Bcowa",la:"ramus digastricus",gr:"po wyj\u015Bciu",opis:"Ku do\u0142owi; oddaje ga\u0142\u0105\u017A rylcowo-gnykow\u0105 i ga\u0142\u0105\u017A \u0142\u0105cz\u0105c\u0105 z n. j\u0119zykowo-gard\u0142owym.",ruch:["brzusiec tylny m. dwubrzu\u015Bcowego","m. rylcowo-gnykowy"],str:"218"},skron:{pl:"ga\u0142\u0119zie skroniowe",la:"rami temporales",gr:"splot przyuszniczy, ga\u0142\u0105\u017A g\xF3rna",ruch:["m. uszny przedni i cz\u0119\u015Bciowo g\xF3rny","brzusiec czo\u0142owy m. potyliczno-czo\u0142owego","g\xF3rna cz\u0119\u015B\u0107 m. okr\u0119\u017Cnego oka","m. marszcz\u0105cy brwi"],str:"218"},jarz:{pl:"ga\u0142\u0119zie jarzmowe",la:"rami zygomatici",gr:"splot przyuszniczy, ga\u0142\u0105\u017A g\xF3rna",ruch:["boczna i dolna cz\u0119\u015B\u0107 m. okr\u0119\u017Cnego oka","m. jarzmowy wi\u0119kszy i mniejszy"],str:"218"},polic:{pl:"ga\u0142\u0119zie policzkowe",la:"rami buccales",gr:"splot przyuszniczy, ga\u0142\u0105\u017A g\xF3rna",ruch:["m. policzkowy","mi\u0119\u015Bnie nosa i wargi g\xF3rnej"],str:"218\u2013219"},brzez:{pl:"ga\u0142\u0105\u017A brze\u017Cna \u017Cuchwy",la:"ramus marginalis mandibulae",gr:"splot przyuszniczy, ga\u0142\u0105\u017A dolna",ruch:["m. obni\u017Cacz wargi dolnej","m. br\xF3dkowy"],str:"219"},szyi:{pl:"ga\u0142\u0105\u017A szyi",la:"ramus colli",gr:"splot przyuszniczy, ga\u0142\u0105\u017A dolna",ruch:["m. szeroki szyi"],str:"219"}},wi=(i,t,e)=>Array.from({length:t},(n,s)=>({id:`m-${i}-${s}`,cel:i,ton:"ruch",nr:s,war:2,droga:["jr","kol","mR","mR2","pw",...e(s)]})),qa=(i,t,e,n)=>Array.from({length:e},(s,r)=>({id:`${t[0]}-${i}-${r}`,cel:i,ton:t,nr:r,war:2,droga:[t==="czucie"?"jc":"jp","pos","pw",...n(r)]}));function Jy(){let i=["pw","gen","zst1"],t=["gen","zst1","zst2","zst3","otw"];return[...qa("skal","przyw",2,e=>["skal","skal2","skz"]),...qa("skal","czucie",1,e=>["skal","skal2","skz"]),...qa("struna","czucie",2,e=>["gen","zst1","zst2","zst3","str1","str2","jez","jezS"]),...qa("struna","przyw",2,e=>["gen","zst1","zst2","zst3","str1","str2","jez","jezZ"]),...wi("strzem",1,()=>["gen","zst1","strz"]),...wi("skron",2,()=>[...t,"pien","gora","skron"]),...wi("jarz",2,()=>[...t,"pien","gora","jarz"]),...wi("polic",2,()=>[...t,"pien","gora","polic"]),...wi("brzez",1,()=>[...t,"pien","dol","brzez"]),...wi("szyi",1,()=>[...t,"pien","dol","szyi"]),...wi("dwub",2,e=>[...t,"dwub",e?"dw2":"dw1"]),...wi("uszny",2,e=>[...t,"uszny",e?"usz2":"usz1"])]}var Qy=["skal","struna","strzem","skron","jarz","polic","brzez","szyi","dwub","uszny"];function tx(){let i=Qy;return{jr:{os:[[148,292],[136,246],[112,196]],kol:i,ciasno:.3,sila:.4},kol:{os:[[98,158],[112,132],[138,136],[160,164]],kol:i,ciasno:.3,sila:.5},mR:{os:[[190,226],[222,280],[252,300]],kol:i,ciasno:.42},mR2:{os:[[286,304],[316,296]],kol:i,ciasno:.8},jc:{os:[[212,184],[230,206]],kol:i,ciasno:.8},jp:{os:[[196,236],[220,242]],kol:i,ciasno:.8},pos:{os:[[262,252],[312,238]],kol:["p-skal","skal","struna"],ciasno:1},pw:{os:[[384,244],[440,226],[472,218]],kol:i},gen:{os:[[552,240],[562,262],[556,290]],kol:i,sila:.5},zst1:{os:[[540,322],[530,344]],kol:i},zst2:{os:[[512,396],[506,436]],kol:i},zst3:{os:[[502,466],[501,492]],kol:i},otw:{os:[[502,548],[510,584]],kol:i},skal:{os:[[580,178],[660,166]],kol:["p-skal-0","p-skal-1","c-skal-0"]},skal2:{os:[[720,164],[860,164]],kol:["p-skal-0","p-skal-1","c-skal-0"]},skz:{os:[[906,164],[924,164]],kol:["p-skal-0","p-skal-1","c-skal-0"]},strz:{os:[[588,372],[612,372],[634,368]],sila:.5},str1:{os:[[556,484],[588,436],[634,408]],kol:["c-struna-0","c-struna-1","p-struna-0","p-struna-1"],sila:.5},str2:{os:[[700,396],[760,400]],kol:["c-struna-0","c-struna-1","p-struna-0","p-struna-1"]},jez:{os:[[812,412],[858,430]],kol:["c-struna-0","c-struna-1","p-struna-0","p-struna-1"]},jezS:{os:[[920,420],[1e3,384]]},jezZ:{os:[[900,456],[922,466]]},pien:{os:[[578,648],[650,658],[700,652]],kol:i},gora:{os:[[762,632],[806,612]],kol:i},dol:{os:[[762,672],[806,690]],kol:i},skron:{os:[[884,566],[1e3,548]]},jarz:{os:[[884,602],[1e3,597]]},polic:{os:[[884,641],[1e3,646]]},brzez:{os:[[884,698],[1e3,695]]},szyi:{os:[[876,728],[1e3,744]]},dwub:{os:[[530,658],[534,684]],kol:i},dw1:{os:[[554,706],[566,726]]},dw2:{os:[[508,706],[492,726]]},uszny:{os:[[462,622],[424,626]],kol:i},usz1:{os:[[382,598],[370,566]]},usz2:{os:[[354,640],[318,626]]}}}function $a(i){let t=J("svg",{viewBox:"0 0 1280 800",class:"schemat drzewko",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Rozga\u0142\u0119zienia prawego nerwu twarzowego widziane z boku"},i),e=Es(t);ja(e);let n=new Bn(t,{szer:4.1,przerwa:.25,krok:4,odcinki:tx(),nici:Jy()}),s=n.o.odcinki;e.insertAdjacentHTML("beforeend",'<linearGradient id="g-kosc" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#FDFBFF"/><stop offset=".55" stop-color="#EFE8F8"/><stop offset="1" stop-color="#D9CCEC"/></linearGradient><filter id="f-wglab" filterUnits="userSpaceOnUse" x="0" y="0" width="1280" height="800"><feOffset dx="0" dy="3" in="SourceAlpha" result="o"/><feGaussianBlur stdDeviation="3" in="o" result="b"/><feComposite in="SourceAlpha" in2="b" operator="out" result="c"/><feFlood flood-color="#4A2E88" flood-opacity=".5"/><feComposite in2="c" operator="in" result="d"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="d"/></feMerge></filter>');let r=J("g",{class:"tlo-schematu"},t),o=(_,w)=>{let m=J("g",{filter:"url(#f-cien2)"},r);J("path",{d:_,fill:w,stroke:"#fff","stroke-width":3.2,"stroke-linejoin":"round"},m),J("path",{d:_,fill:"none",stroke:"#C2B0DE","stroke-width":1},r)};o("M44 112C84 84 140 84 182 104C226 126 252 160 262 206C272 262 262 316 232 350C196 390 118 408 44 402Z","url(#g-porc)"),J("path",{d:"M52 122V392",stroke:"#B9A6DA","stroke-width":1.3,"stroke-dasharray":"1 5","stroke-linecap":"round"},r);let a="M376 158C402 114 490 92 582 102C664 110 726 132 736 192C744 240 734 300 738 356C742 420 726 468 670 498C624 522 580 528 554 552C538 570 476 570 460 548C436 516 418 470 400 420C374 350 348 220 376 158Z";o(a,"url(#g-kosc)"),J("path",{d:"M592 318C620 298 682 302 706 332C722 358 712 420 682 438C644 456 604 442 588 410C576 382 576 334 592 318Z",fill:"#E1D5F1",filter:"url(#f-wglab)"},r),J("clipPath",{id:"c-kosc"},e).innerHTML=`<path d="${a}"/>`;let c=n.osDrogi(["pw","gen","zst1","zst2","zst3","otw"]);J("path",{d:c.map((_,w)=>(w?"L":"M")+_[0].toFixed(1)+" "+_[1].toFixed(1)).join(""),fill:"none",stroke:"#D0C0E8","stroke-width":106,"stroke-linejoin":"round",filter:"url(#f-wglab)","clip-path":"url(#c-kosc)"},r),J("path",{d:"M632 592C690 560 782 562 826 588C860 612 860 668 842 706C818 744 730 744 678 722C622 700 588 628 632 592Z",fill:"url(#g-porc)",opacity:.92,stroke:"#fff","stroke-width":2,filter:"url(#f-cien2)"},r);let l=J("g",{class:"obcy"},r);for(let[_,w]of[[17,"#A995CE"],[14.5,"#E6DDF3"],[5,"#FFFFFF"]])J("path",{d:"M868 300C862 350 868 400 902 422C934 440 966 424 1004 398",fill:"none",stroke:w,"stroke-width":_,"stroke-linecap":"round",opacity:_<6?.8:1,transform:_<6?"translate(-2 -2)":null},l);let h=J("g",{},t),f=J("g",{},t),d=J("g",{},t),p=J("g",{class:"napisy"},t),g=J("g",{class:"pola"},t),b=J("g",{class:"jadra"},h);Sn(b,150,306,25,"ruch",{sp:.7,kat:-20}),Sn(b,124,166,12,"zwoj",{sp:.95});let y=J("g",{},f),u=(_,w,m,v)=>{let I=J("g",{class:`nic ton-${w}${v?" zazwojowe":""}`,"data-cel":m},y);return v||J("path",{class:"nb",d:_,"stroke-width":4.6},I),J("path",{class:"ns",d:_,"stroke-width":v?3.3:3},I),v||J("path",{class:"nj",d:_,"stroke-width":1.1},I),I},x=[u("M752 268C768 214 786 180 836 176L922 175","wspol","skal"),u("M922 170C962 188 982 222 1002 228","czucie","skal"),u("M950 156C976 138 988 124 1002 121","przyw","skal",1),u("M954 166C976 170 988 174 1002 175","przyw","skal",1),u("M950 466C970 466 984 456 1002 453","przyw","struna",1),u("M948 474C968 484 984 498 1002 502","przyw","struna",1)];n.rysuj(f);for(let _ of[[356,250,-17,88,8],[502,556,88,74,8],[734,164,0,17,5.5],[812,166,0,22,5.5],[724,397,4,20,5.5]])_d(h,d,..._);Sn(d,574,214,27,"czucie",{kr:.76,kat:42,sp:.74}),Sn(d,938,164,19,"pw"),Sn(d,936,470,15,"pw"),Sn(d,204,174,14,"czucie",{sp:.8,kat:30}),Sn(d,182,232,13,"pw",{sp:.8,kat:10}),xr(d,1016,122,.82),xr(d,1016,176,.82),Lc(d,1016,229,.86),Lc(d,1016,382,.86),xr(d,1016,454,.82),xr(d,1016,504,.82);for(let[_,w,m]of[[1012,548,90],[1012,597,90],[1012,646,90],[1012,695,90],[1012,744,90],[648,367,90],[570,738,24],[487,738,-24],[366,552,-16],[304,621,-72]])Xa(d,_,w,.8,m);let S=(_,w,m,v,I,C,L)=>{let R=Vn(p,_,w,m,v,I,L);return C&&(R.dataset.cel=C,R.classList.add("cel-n")),R};S(1040,127,"nap-m ciemny","gruczo\u0142 \u0142zowy",null,"skal"),S(1040,181,"nap-m ciemny","gruczo\u0142y nosa i podniebienia",null,"skal"),S(1040,234,"nap-m ciemny","b\u0142ona \u015Bluzowa nosa i podniebienia",null,"skal"),S(1040,387,"nap-m ciemny","smak: przednie 2/3 j\u0119zyka",null,"struna"),S(1040,459,"nap-m ciemny","\u015Blinianka pod\u017Cuchwowa",null,"struna"),S(1040,509,"nap-m ciemny","\u015Blinianka podj\u0119zykowa",null,"struna");for(let[_,w,m,v]of[[548,"skron","gg. skroniowe","czo\u0142o, m. okr\u0119\u017Cny oka u g\xF3ry"],[597,"jarz","gg. jarzmowe","m. okr\u0119\u017Cny oka, mm. jarzmowe"],[646,"polic","gg. policzkowe","m. policzkowy, nos, warga g\xF3rna"],[695,"brzez","g. brze\u017Cna \u017Cuchwy","warga dolna, m. br\xF3dkowy"],[744,"szyi","g. szyi","m. szeroki szyi"]])S(1040,_-2,"nap",m,null,w),S(1040,_+15,"nap-m",v,null,w);S(790,140,"nap","n. skalisty wi\u0119kszy","middle","skal"),S(922,112,"nap-cz",["zw\xF3j skrzyd\u0142owo-","podniebienny"],"middle"),S(744,290,"nap-cz","n. skalisty g\u0142\u0119boki","middle"),S(884,314,"nap-cz","n. j\u0119zykowy","start"),S(798,385,"nap","struna b\u0119benkowa","middle","struna",{transform:"rotate(4 798 385)"}),S(918,502,"nap-cz","zw\xF3j pod\u017Cuchwowy","middle"),S(650,346,"nap","n. strzemi\u0105czkowy","middle","strzem",{style:"font-size:14.5px"}),S(676,464,"nap-cz","jama b\u0119benkowa","middle"),S(612,236,"nap-cz","zw\xF3j kolanka","start"),S(338,338,"nap-cz",["otw\xF3r s\u0142uchowy","wewn\u0119trzny"],"middle"),S(560,566,"nap-cz","otw\xF3r rylcowo-sutkowy","start"),S(740,716,"nap-cz","splot przyuszniczy","middle"),S(470,132,"nap-cz","ko\u015B\u0107 skroniowa","middle"),S(68,384,"nap-cz","most"),S(436,666,"nap","n. uszny tylny","end","uszny"),S(588,772,"nap-m ciemny",["m. dwubrzu\u015Bcowy,","brzusiec tylny"],"middle","dwub",{wys:15,y:766}),S(476,766,"nap-m ciemny",["m. rylcowo-","-gnykowy"],"middle","dwub",{wys:15}),S(508,692,"nap","g. dwubrzu\u015Bcowa","end","dwub");let M=J("g",{class:"legenda"},p);[["ruch","j\u0105dro n. twarzowego","ruch"],["czucie","j\u0105dro pasma samotnego","czucie i smak"],["pw","j\u0105dro \u015Blinowe g\xF3rne","gruczo\u0142y (przywsp\xF3\u0142czulne)"],["zwoj","j\u0105dro n. odwodz\u0105cego","w\u0142\xF3kna ruchowe okr\u0105\u017Caj\u0105 je"]].forEach(([_,w,m],v)=>{Sn(M,58,444+v*41,8.5,_,{sp:1}),Vn(M,77,442+v*41,"nap-m ciemny",w),Vn(M,77,458+v*41,"nap-m",m)});for(let _ in vr)for(let w of new Set(n.o.nici.filter(m=>m.cel===_).flatMap(m=>m.droga.slice(_==="struna"?-4:_==="skal"?-3:_==="uszny"||_==="dwub"?-2:-1))))s[w]&&J("path",{d:n.wzdluz(w,0,0),class:"traf-l","data-cel":_,"stroke-width":30},g);return{svg:t,S:n,O:s,dod:x}}function vd(i,{naPostaci:t,wroc:e}={}){let n=q("div",{class:"warstwa kartka"}),s=q("div",{class:"warstwa plansza"}),{svg:r,S:o,dod:a}=$a(s),c="ogladaj",l=q("aside",{class:"karta mleko","aria-live":"polite"}),h=Ze("nozyczki","Przetnij",()=>p(c==="tnij"?"ogladaj":"tnij"),{"aria-pressed":"false"});n.append(s,yi({tytul:"Nerw twarzowy",la:"nervus facialis (VII)",wroc:e,prawe:[h,Ze("postac","Na postaci",()=>t&&t("n7"))]}),l),i.append(n);let f=(x,S,M)=>M&&M.length?q("section",{class:"co",html:Vi[x]},q("h3",{},S),q("ul",{},M.map(_=>q("li",{},_)))):null,d=(x,S,M,_)=>{l.replaceChildren(q("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>b(null)},de("zamknij")),q("h2",{},x),...S?[q("p",{class:"la",lang:"la"},S)]:[],q("div",{class:"tresc"},M.filter(Boolean),_&&q("p",{class:"zrodlo"},"t. V, s. "+_))),l.classList.add("jest"),s.classList.add("z-karta"),Ga(s),Va(s,r)};function p(x){c=x,h.setAttribute("aria-pressed",x==="tnij"),r.classList.toggle("tnie",x==="tnij"),b(null)}function g(){o.przetnij(null),o.wybierz(null),a.forEach(x=>x.classList.remove("cicha","zgaszona")),r.querySelectorAll(".cel-n").forEach(x=>x.classList.remove("cichy"))}function b(x){if(g(),!x){l.classList.remove("jest"),s.classList.remove("z-karta");return}o.wybierz(M=>M.cel===x),a.forEach(M=>M.classList.toggle("cicha",M.dataset.cel!==x)),r.querySelectorAll(".cel-n").forEach(M=>M.classList.toggle("cichy",M.dataset.cel!==x));let S=vr[x];d(S.pl[0].toUpperCase()+S.pl.slice(1),S.la,[S.opis&&q("p",{class:"opis"},S.opis),f("ruch","Porusza",S.ruch),f("czucie","Czuje",S.czucie),f("gruczol","Pobudza",S.przyw)],S.str)}function y(x,S){g();let M=o.przetnij(x,S),_=M.cale,w=["skron","jarz","polic","brzez","szyi"].filter(v=>_.includes(v)),m=[];w.length&&m.push(["ruch","Mi\u0119\u015Bnie wyrazowe",w.length===5?_r.twarz[1]:vr[w[0]].ruch.join(", ")]),_.includes("struna")&&m.push(["czucie","Smak i \u015Blina",_r.struna[1]+"; s\u0142absze wydzielanie \u015Blinianek"]),_.includes("strzem")&&m.push(["ruch","M. strzemi\u0105czkowy",_r.strzem[1]]),_.includes("skal")&&m.push(["gruczol","\u0141zy i nos","bez pobudzenia gruczo\u0142u \u0142zowego; "+_r.skal[1]]),m.length||m.push(["ruch","Nie dzia\u0142a",_.flatMap(v=>vr[v].ruch||[]).join(", ")]),a.forEach(v=>v.classList.toggle("zgaszona",_.includes(v.dataset.cel)&&!v.classList.contains("ton-wspol"))),r.querySelectorAll(".cel-n").forEach(v=>v.classList.toggle("cichy",!_.includes(v.dataset.cel))),d("Czego zabraknie",null,m.map(([v,I,C])=>q("section",{class:"co",html:Vi[v]},q("h3",{},I),q("p",{},C))),"219\u2013220")}function u(x,S){let M=[1e9];for(let _ in o.o.odcinki){let w=o.o.odcinki[_];w.P.forEach((m,v)=>{let I=Math.max(0,Math.hypot(m[0]-x,m[1]-S)-w.szer/2);I<M[0]&&(M=[I,_,v/(w.P.length-1)])})}return M}return r.addEventListener("click",x=>{let S=new DOMPoint(x.clientX,x.clientY).matrixTransform(r.getScreenCTM().inverse());if(c==="tnij"){let _=u(S.x,S.y);_[0]<22?y(_[1],Math.min(.9,Math.max(.1,_[2]))):b(null);return}let M=x.target.closest("[data-cel]");b(M?M.dataset.cel:null)}),{el:n,svg:r,S:o,pokaz:b,tnij:y,ustTryb:p}}function Gn(i,t=1){let e=i.length,n=`M${i[0][0]} ${i[0][1]}`;for(let s=0;s<e;s++){let r=i[(s-1+e)%e],o=i[s],a=i[(s+1)%e],c=i[(s+2)%e],l=t/6;n+=`C${Ya(o[0]+(a[0]-r[0])*l)} ${Ya(o[1]+(a[1]-r[1])*l)} ${Ya(a[0]-(c[0]-o[0])*l)} ${Ya(a[1]-(c[1]-o[1])*l)} ${a[0]} ${a[1]}`}return n+"Z"}var Ya=i=>Math.round(i*10)/10,wd=i=>i.map(([t,e])=>[-t,e]).reverse(),Jn=i=>[...i,...wd(i).filter(([t])=>t<-.5)],Ke=(i,t,e,n,s=0)=>({e:[i,t,e,n,s]}),Mi={srod:{n:"\u015Ar\xF3dm\xF3zgowie",poz:"na wysoko\u015Bci wzg\xF3rk\xF3w g\xF3rnych",la:"mesencephalon",str:"239\u2013248",w:340,obrys:Jn([[0,-84],[18,-96],[52,-100],[86,-84],[112,-52],[140,-22],[160,14],[160,56],[138,92],[104,112],[70,112],[42,92],[22,66],[0,56]]),cz:[["wzg","sz",[[14,-74],[40,-84],[74,-70],[92,-46],[74,-40],[44,-58],[18,-62]],"wzg\xF3rek g\xF3rny"],["szs","sz2",[[0,-76],[22,-66],[30,-44],[18,-22],[0,-12]],"istota szara \u015Brodkowa",1],["wod","pl",[[0,-58],[7,-46],[0,-32]],"wodoci\u0105g m\xF3zgu",1],["okr","ru",Ke(9,-14,6,10,-28),"j\u0105dro n. okoruchowego"],["czer","rubin",Ke(42,26,25,25),"j\u0105dro czerwienne"],["wst","cz",[[72,8],[90,-20],[98,-44],[106,-40],[104,-10],[84,24],[72,26]],"wst\u0119ga przy\u015Brodkowa"],["ist","ci",[[38,66],[66,62],[98,36],[122,2],[132,12],[122,46],[92,78],[58,88],[40,82]],"istota czarna"],["odn","odn",[[134,8],[154,20],[152,54],[132,84],[102,102],[72,102],[50,86],[64,90],[96,82],[126,50]],"odnoga m\xF3zgu"]],droga:[[132,34],[146,50],[130,78],[104,94],[80,96],[92,82],[118,60]],os:[106,74],nap:{czer:-1,ist:-1,odn:-1,wzg:1,wod:1,szs:1,wst:1,okr:1}},most:{n:"Most",poz:"na wysoko\u015Bci wzg\xF3rka twarzowego",la:"pons",str:"159\u2013170",w:380,obrys:Jn([[0,-66],[16,-76],[48,-80],[66,-64],[84,-92],[140,-96],[152,-60],[150,-6],[166,22],[148,62],[104,100],[58,120],[22,118],[0,104]]),cz:[["kom","pl",[[0,-70],[22,-84],[54,-86],[76,-98],[40,-112],[0,-106]],"komora czwarta",1],["odw","ru",Ke(17,-54,9,7),"j\u0105dro n. odwodz\u0105cego"],["twa","ru",Ke(58,-18,11,9),"j\u0105dro n. twarzowego"],["v","cz",Ke(76,-40,10,14,20),"j\u0105dro pasma rdzeniowego n.\xA0V"],["wst","cz",[[4,6],[30,2],[64,12],[74,22],[40,26],[6,22]],"wst\u0119ga przy\u015Brodkowa"],["jm","sz2",[[8,36],[40,34],[80,42],[96,58],[74,88],[34,102],[8,92]],"j\u0105dra mostu"],["konar","wl",[[108,-84],[138,-84],[140,-20],[128,10],[112,-20]],"konar \u015Brodkowy m\xF3\u017Cd\u017Cku"]],peczki:[[34,56,15,11],[64,58,13,11],[48,76,13,9],[84,68,8,8],[22,76,8,8]],os:[50,64],nap:{odw:-1,wst:-1,jm:-1,kom:1,v:1,twa:1,konar:1}},oliw:{n:"Rdze\u0144 przed\u0142u\u017Cony",poz:"przez j\u0105dra oliwki",la:"medulla oblongata",str:"152\u2013158",w:300,obrys:Jn([[0,-62],[14,-82],[44,-98],[72,-92],[104,-76],[122,-44],[118,-8],[128,24],[122,58],[92,78],[66,96],[34,104],[8,96],[0,58]]),cz:[["pod","ru",Ke(14,-56,8,10),"j\u0105dro n. podj\u0119zykowego"],["gb","pw",Ke(33,-66,8,7),"j\u0105dro grzbietowe n. b\u0142\u0119dnego"],["sam","cz",Ke(52,-62,8,8),"j\u0105dro pasma samotnego"],["v","cz",Ke(88,-36,11,18,-14),"j\u0105dro pasma rdzeniowego n.\xA0V"],["dwu","ru",Ke(62,-10,5,6),"j\u0105dro dwuznaczne"],["wst","cz",[[3,-34],[15,-34],[18,10],[16,50],[4,52]],"wst\u0119ga przy\u015Brodkowa"],["oli","oliwka",null,"j\u0105dro oliwki"],["pir","odn",[[8,64],[30,60],[58,74],[54,90],[32,98],[10,92]],"piramida"],["kon","wl",[[92,-72],[108,-58],[112,-34],[104,-22],[100,-48]],"konar dolny m\xF3\u017Cd\u017Cku"]],droga:[[10,67],[30,64],[54,75],[50,87],[32,94],[12,89]],os:[32,80],nap:{gb:-1,wst:-1,oli:-1,pir:-1,pod:1,sam:1,v:1,dwu:1}},skrz:{n:"Skrzy\u017Cowanie piramid",poz:"granica rdzenia przed\u0142u\u017Conego i kr\u0119gowego",la:"decussatio pyramidum",str:"105, 147\u2013148",w:240,obrys:Jn([[0,-84],[10,-94],[44,-92],[80,-72],[102,-34],[106,8],[92,50],[62,82],[28,94],[6,86],[0,48]]),cz:[["smu","cz",[[8,-74],[20,-80],[24,-56],[18,-30],[10,-34]],"j\u0105dro smuk\u0142e"],["kli","cz",[[36,-76],[50,-68],[44,-42],[30,-26],[30,-48]],"j\u0105dro klinowate"],["v","cz",Ke(80,-28,14,12,18),"j\u0105dro pasma rdzeniowego n.\xA0V"],["szs","sz2",[[0,-28],[26,-24],[48,-12],[40,2],[18,2],[0,6]],"istota szara \u015Brodkowa",1],["kan","pl",Ke(0,-12,3.4,5),"kana\u0142 \u015Brodkowy",1],["rog","sz",[[30,14],[48,12],[60,26],[54,46],[38,50],[28,32]],"r\xF3g przedni"]],krzyz:1,os:[16,68],nap:{kan:-1,rog:-1,skrz:-1,smu:1,kli:1,v:1}},szyj:{n:"Rdze\u0144, cz\u0119\u015B\u0107 szyjna",poz:"zgrubienie szyjne",la:"pars cervicalis",str:"69\u201373, 106",w:270,obrys:Jn([[0,-78],[8,-84],[48,-84],[94,-62],[122,-22],[120,20],[92,58],[52,80],[16,84],[3,74],[0,26]]),cz:[["h","szH",[[0,-10],[14,-12],[28,-28],[46,-54],[60,-66],[66,-60],[58,-42],[42,-18],[44,-2],[66,6],[84,22],[80,44],[58,52],[38,46],[26,28],[16,12],[0,8]],"r\xF3g tylny|r\xF3g przedni",1],["kan","pl",Ke(0,-1,3,3.6),"kana\u0142 \u015Brodkowy",1],["smu","cz",[[3,-76],[16,-78],[16,-44],[8,-18],[3,-18]],"p\u0119czek smuk\u0142y"],["kli","cz",[[20,-78],[46,-74],[40,-52],[24,-28],[12,-18],[20,-46]],"p\u0119czek klinowaty"],["rw","cz",[[98,26],[110,20],[100,44],[86,56],[82,50]],"droga rdzeniowo-wzg\xF3rzowa boczna"]],droga:[[62,-30],[82,-44],[100,-26],[98,-4],[78,-4],[60,-14]],droga2:[[3,34],[12,40],[16,66],[12,78],[4,72]],os:[80,-22],os2:[9,58],rog:[66,32],nap:{smu:-1,rw:-1,h1:-1,dp:-1,kli:1,h2:1,db:1}},pier:{n:"Rdze\u0144, cz\u0119\u015B\u0107 piersiowa",poz:"segment Th5",la:"pars thoracica",str:"73, 106",w:210,obrys:Jn([[0,-72],[8,-78],[44,-74],[76,-48],[88,-8],[80,32],[52,64],[18,76],[3,68],[0,24]]),cz:[["h","szH",[[0,-8],[12,-10],[22,-30],[32,-56],[40,-64],[44,-56],[36,-32],[28,-8],[38,-2],[32,8],[38,24],[34,38],[22,36],[16,16],[0,8]],"r\xF3g boczny",1],["kan","pl",Ke(0,0,3,3.4),"kana\u0142 \u015Brodkowy",1],["smu","cz",[[3,-70],[24,-70],[20,-40],[8,-16],[3,-16]],"sznur tylny"]],droga:[[44,-28],[60,-34],[70,-16],[66,0],[48,-2],[42,-12]],droga2:[[3,32],[11,38],[13,58],[4,66]],os:[57,-16],os2:[8,50],rog:[30,28],nap:{smu:-1,dp:-1,h:1,db:1}},ledz:{n:"Rdze\u0144, cz\u0119\u015B\u0107 l\u0119d\u017Awiowa",poz:"zgrubienie l\u0119d\u017Awiowe",la:"pars lumbalis",str:"73, 106",w:230,obrys:Jn([[0,-74],[8,-80],[46,-76],[82,-50],[98,-8],[88,36],[56,70],[18,80],[3,70],[0,30]]),cz:[["h","szH",[[0,-10],[16,-14],[28,-34],[38,-58],[54,-64],[62,-52],[52,-30],[40,-10],[52,0],[70,12],[72,36],[54,50],[34,46],[22,28],[14,12],[0,10]],"r\xF3g przedni",1],["kan","pl",Ke(0,0,3,3.6),"kana\u0142 \u015Brodkowy",1],["smu","cz",[[3,-72],[28,-72],[24,-44],[10,-18],[3,-18]],"p\u0119czek smuk\u0142y"]],droga:[[60,-32],[78,-34],[88,-14],[80,0],[64,-4],[56,-16]],os:[74,-18],rog:[56,26],nap:{smu:-1,h:1,db:1}}},ex={sz:"url(#p-sz)",sz2:"url(#p-sz2)",szH:"url(#p-szH)",cz:"url(#p-cz)",ru:"url(#p-ru)",pw:"url(#p-pw)",pl:"url(#p-pl)",ci:"url(#p-ci)",wl:"url(#p-wl)",odn:"#FFFDF6",rubin:"url(#p-rubin)"};function Md(i){let t=(e,n,s,r)=>`<linearGradient id="${e}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${n}"/><stop offset="${r?.5:1}" stop-color="${s}"/>${r?`<stop offset="1" stop-color="${r}"/>`:""}</linearGradient>`;i.insertAdjacentHTML("beforeend",t("p-plyta","#FFFFFF","#F8F4FC","#E9E0F5")+t("p-sz","#D3C3EE","#B49FDD")+t("p-sz2","#E4DAF5","#CDBCEA")+t("p-szH","#CDBBEC","#A98FD8")+t("p-cz","#9CC1F3","#5E95E2")+t("p-ru","#EE8BA3","#D04A70")+t("p-pw","#FAC08A","#EE8F37")+t("p-pl","#C9ECF5","#86CADF")+t("p-ci","#6F5798","#3F2A63")+t("p-wl","#FBEBC4","#EFCB7C")+t("p-rubin","#E2BBD3","#B987B4")+'<radialGradient id="p-droga"><stop offset="0" stop-color="#E0456D"/><stop offset="1" stop-color="#C42B55"/></radialGradient>')}var wr=(i,t,e)=>t.e?J("ellipse",{cx:t.e[0],cy:t.e[1],rx:t.e[2],ry:t.e[3],transform:t.e[4]?`rotate(${t.e[4]} ${t.e[0]} ${t.e[1]})`:null,...e},i):J("path",{d:Gn(t),...e},i),Dc=i=>i.e?{e:[-i.e[0],i.e[1],i.e[2],i.e[3],-i.e[4]]}:wd(i);function nx(i){let t=[],n=(r,o)=>[i*(82+Math.cos(r)*o*1.05),31+Math.sin(r)*o*.86],s=r=>-2.62+r/46*5.1;for(let r=0;r<=46;r++){let o=s(r);t.push(n(o,27+3.6*Math.sin(o*7.5)))}for(let r=46;r>=0;r--){let o=s(r);t.push(n(o,20.5+3.6*Math.sin(o*7.5)))}return t}function Za(i,t,{strona:e=1,duzy:n=!1,droga:s=!0}={}){let r=Mi[t],o=J("g",{class:"przekroj-tkanki","data-poziom":t},i);J("path",{d:Gn(r.obrys),fill:"url(#p-plyta)",stroke:"#fff","stroke-width":n?5:4,class:"plyta"},o),J("path",{d:Gn(r.obrys),fill:"none",stroke:"#A893CF","stroke-width":n?1.4:2},o);for(let[l,h,f,,d]of r.cz){let p={fill:ex[h]||"#ddd",stroke:h==="odn"?"#E3D3A6":"#fff","stroke-opacity":.85,"stroke-width":h==="odn"?1:1.3,class:"st","data-st":l};if(l==="oli"){for(let g of[-1,1])J("path",{d:Gn(nx(g),.9),fill:"url(#p-sz)",stroke:"#8E74C4","stroke-width":.9,class:"st","data-st":l},o);continue}d?(wr(o,f.e?f:Jn(f),p),h==="szH"&&n&&J("path",{d:Gn(Jn(f)),fill:"none",stroke:"#8E74C4","stroke-width":.8},o)):(wr(o,f,p),wr(o,Dc(f),p))}let a=J("g",{class:"droga-w-przekroju"},o),c=l=>s&&l===e?{fill:"url(#p-droga)",stroke:"#fff","stroke-width":1.4}:{fill:"#F3C6D1",stroke:"#fff","stroke-width":1.2,opacity:.75};if(r.droga)for(let l of[-e,e])wr(a,l>0?r.droga:Dc(r.droga),c(l));if(r.droga2)for(let l of[e,-e])wr(a,l>0?r.droga2:Dc(r.droga2),l===-e&&s?{fill:"url(#p-droga)",stroke:"#fff","stroke-width":1.2}:c(0));if(r.peczki)for(let l of[-e,e])for(let[h,f,d,p]of r.peczki)J("ellipse",{cx:h*l,cy:f,rx:d,ry:p,...c(l)},a);if(r.krzyz){for(let l of[e,-e])for(let h=0;h<6;h++){let f=h*5.2;for(let[d,p]of l===e&&s?[[4.4,"#fff"],[3.3,"#C42B55"]]:[[4.4,"#fff"],[3.3,"#F0B9C7"]])J("path",{d:`M${-l*(31-f*.55)} ${80-f*.5}C${-l*(16-f*.3)} ${56-f} ${l*(2+f*.4)} ${40-f*.8} ${l*(50+f*.8)} ${14-f*1.05}`,fill:"none",stroke:p,"stroke-width":d,"stroke-linecap":"round"},a)}for(let l of[-1,1])J("ellipse",{cx:l*22,cy:76,rx:15,ry:10,...l===-e&&s?{fill:"url(#p-droga)",stroke:"#fff"}:{fill:"#F3C6D1",stroke:"#fff",opacity:.8}},a)}return o}var bd=i=>i.map(([t,e])=>[-t,e]).reverse(),Sd=i=>[...i,...bd(i).filter(([t])=>t<-.5)],ix=[[6,-46],[6,-74],[14,-100],[44,-113],[84,-108],[122,-90],[152,-60],[169,-24],[170,10]],sx=[[166,44],[168,66],[154,90],[126,103],[94,100],[66,86]];function Ad(i,t){let e=zc(i,2),n=e.length,s=[],r=l=>{let h=e[Math.max(0,l-3)],f=e[Math.min(n-1,l+3)],d=Math.hypot(f[0]-h[0],f[1]-h[1])||1;return[(f[1]-h[1])/d,-(f[0]-h[0])/d]},o=(l,h)=>{let f=Math.max(0,Math.min(n-1,Math.round(l*(n-1)))),d=r(f);return[e[f][0]+d[0]*h,e[f][1]+d[1]*h]},a=0,c=(l,h)=>{let f=h-l;s.push(o(l+f*.24,3.6),o(l+f*.5,5.4),o(l+f*.76,3.6))};for(let[l,h]of t)c(a,l),s.push(o(l-.011,-1),o(l-.006,-h*.6),o(l,-h),o(l+.006,-h*.6),o(l+.011,-1)),a=l;return c(a,1),{W:s,p:o}}var Td=Ad(ix,[[.15,6],[.28,13],[.385,17],[.49,24],[.6,17],[.705,21],[.81,15],[.91,12]]),rx=Ad(sx,[[.27,11],[.52,13],[.8,7]]),ox=Sd([[0,-40],...Td.W,[158,22],[134,14],[112,8],[101,8],[103,17],[120,22],[144,30],[160,36],...rx.W,[56,78],[46,66],[40,74],[30,78],[14,71],[0,67]]),Nc=(i,t=7)=>Td.p(i,-t),Fc=[["cialo","#FFF7E3",[[0,-40],[30,-42],[58,-54],[74,-56],[60,-44],[36,-33],[0,-30]],"cia\u0142o modzelowate",1],["komb","url(#p-pl)",[[4,-27],[22,-30],[44,-39],[53,-35],[40,-22],[20,-13],[5,-15]],"komora boczna"],["kom3","url(#p-pl)",[[0,-6],[3.4,6],[3,26],[0,34]],"komora trzecia",1],["ogon","url(#p-sz)",{e:[60,-27,8,12,34]},"j\u0105dro ogoniaste"],["wzg","url(#p-sz)",[[5,-8],[22,-14],[38,-8],[43,8],[32,24],[14,22],[5,12]],"wzg\xF3rze"],["gb","url(#p-sz2)",[[62,10],[76,-8],[82,6],[80,24],[68,24]],"ga\u0142ka blada"],["skor","url(#p-sz)",[[80,-14],[92,-20],[101,-8],[101,10],[92,28],[84,24],[86,6]],"skorupa"],["hip","url(#p-sz)",[[56,56],[68,50],[80,56],[78,68],[66,68],[70,60],[60,63]],"hipokamp"]];function Ka(i,{duzy:t=!1}={}){let e=Gn(ox,.92),n="c-pol"+(t?"d":""),s=J("g",{class:"przekroj-tkanki","data-poziom":"kora"},i);J("clipPath",{id:n},s).innerHTML=`<path d="${e}"/>`,J("path",{d:e,fill:"#fff",stroke:"#fff","stroke-width":5,class:"plyta"},s),J("path",{d:e,fill:"url(#p-plyta)"},s),J("path",{d:e,fill:"none",stroke:"url(#p-szH)","stroke-width":15,"clip-path":`url(#${n})`,class:"st","data-st":"kora"},s),J("path",{d:e,fill:"none",stroke:"#8E74C4","stroke-width":1.2},s);for(let[r,o,a,,c]of Fc){let l={fill:o,stroke:"#fff","stroke-width":1.2,class:"st","data-st":r};for(let h of c?[0]:[1,-1])a.e?J("ellipse",{cx:a.e[0]*h,cy:a.e[1],rx:a.e[2],ry:a.e[3],transform:`rotate(${a.e[4]*h} ${a.e[0]*h} ${a.e[1]})`,...l},s):J("path",{d:Gn(h===0?Sd(a):h>0?a:bd(a)),...l},s)}return s}var We=392,An=.62,Cs=.37,bi=["kora","srod","most","oliw","skrz","szyj","pier","ledz"],Pe={kora:202,srod:350,most:416,oliw:483,skrz:554,szyj:627,pier:690,ledz:746},zs={kora:["Kora i torebka wewn\u0119trzna","przekr\xF3j czo\u0142owy p\xF3\u0142kul",["Wi\u0119kszo\u015B\u0107 w\u0142\xF3kien zaczyna si\u0119 w **zakr\u0119cie przed\u015Brodkowym**.","Przez **wieniec promienisty** schodz\u0105 do **torebki wewn\u0119trznej** \u2013 w przedniej cz\u0119\u015Bci jej tylnej odnogi."],"104, 391"],srod:["\u015Ar\xF3dm\xF3zgowie","na wysoko\u015Bci wzg\xF3rk\xF3w g\xF3rnych",["Droga zajmuje **3/5 odnogi m\xF3zgu**.","Po obu jej stronach, w przy\u015Brodkowej i bocznej 1/5, biegn\u0105 w\u0142\xF3kna korowo-mostowe."],"239"],most:["Most","na wysoko\u015Bci wzg\xF3rka twarzowego",["W cz\u0119\u015Bci brzusznej wi\u0105zka rozdziela si\u0119 na **p\u0119czki pod\u0142u\u017Cne**, mi\u0119dzy kt\xF3rymi le\u017C\u0105 j\u0105dra mostu."],"104, 159\u2013161"],oliw:["Rdze\u0144 przed\u0142u\u017Cony","przez j\u0105dra oliwki",["W\u0142\xF3kna zbieraj\u0105 si\u0119 z powrotem w jedn\u0105 wi\u0105zk\u0119 \u2013 tworzy ona **piramid\u0119** na przedniej powierzchni."],"105"],skrz:["Skrzy\u017Cowanie piramid","na granicy z rdzeniem kr\u0119gowym",["**80\u201390%** w\u0142\xF3kien przechodzi na drug\u0105 stron\u0119 \u2013 to droga **boczna**.","**10\u201320%** zostaje po swojej stronie \u2013 to droga **przednia**.","Uszkodzenie powy\u017Cej tego miejsca os\u0142abia przeciwn\u0105 stron\u0119 cia\u0142a, a w rdzeniu \u2013 t\u0119 sam\u0105."],"105, 108"],szyj:["Rdze\u0144, cz\u0119\u015B\u0107 szyjna","zgrubienie szyjne",["Miejsce drogi bocznej: sznur boczny, bli\u017Cej ty\u0142u. Tu ko\u0144czy si\u0119 **55%** jej w\u0142\xF3kien.","Droga przednia le\u017Cy przy szczelinie po\u015Brodkowej; zwykle ko\u0144czy si\u0119 tutaj albo w cz\u0119\u015Bci piersiowej."],"106\u2013107"],pier:["Rdze\u0144, cz\u0119\u015B\u0107 piersiowa","",["Ko\u0144czy si\u0119 **20%** w\u0142\xF3kien drogi bocznej.","Od zewn\u0105trz przykrywa j\u0105 droga rdzeniowo-m\xF3\u017Cd\u017Ckowa tylna."],"106"],ledz:["Rdze\u0144, cz\u0119\u015B\u0107 l\u0119d\u017Awiowa","zgrubienie l\u0119d\u017Awiowe",["Zosta\u0142o **25%** w\u0142\xF3kien. Droga boczna le\u017Cy tu najbli\u017Cej powierzchni.","Jej koniec wypada zwykle na wysoko\u015Bci **trzeciego segmentu krzy\u017Cowego**."],"106"]},Hn=(i,t,e="os")=>{let n=Mi[i][e];return[We+t*n[0]*An,Pe[i]+n[1]*An*Cs]};function ax(){let i=[],t={},e=([a,c],l,h=9)=>({os:[[a,c-h],[a,c+h]],ciasno:l,sila:.46});for(let a=0;a<23;a++){let c=a<3?"przod":a<14?"szyj":a<18?"pier":"ledz",l=c==="ledz"?.3+(a-18)*.022:c==="pier"?.425+(a-14)*.022:c==="szyj"?.52+(a-3)*.022:.78+a*.022,h=Nc(l,7),f=Nc(l,24);t["k"+a]={os:[[We-h[0],Pe.kora+h[1]],[We-f[0],Pe.kora+f[1]]],sila:.5},i.push({id:"n"+a,nr:a,cel:c,ton:c==="ledz"?"ruch3":c==="pier"?"ruch2":"ruch",droga:["k"+a,"tor","srod","most","oliw",...c==="przod"?["skrzP","szyjP",...a===0?["pierP"]:[]]:["skrzA","skrz","szyj",...c==="szyj"?[]:["pier"],...c==="ledz"?["ledz"]:[]]]})}let n=i.map(a=>a.id),s=[...n].reverse();t.tor={os:[[We-62,Pe.kora-18],[We-53,Pe.kora+6],[We-47,Pe.kora+34]],kol:s,ciasno:.66,sila:.5},t.srod={...e(Hn("srod",-1),.82),kol:s},t.most={...e(Hn("most",-1),1),kol:s},t.oliw={...e(Hn("oliw",-1),.62),kol:s};let[r,o]=Hn("oliw",-1);return t.skrzA={os:[[r+2,Pe.skrz-26],[We-10,Pe.skrz-6]],kol:s,ciasno:.62},t.skrz={os:[[We+10,Pe.skrz+7],[We+24,Pe.skrz+20]],kol:s,ciasno:.62},t.skrzP={os:[[r+6,Pe.skrz+2],[We-8,Pe.skrz+24]],kol:n,ciasno:.8},t.szyj={...e(Hn("szyj",1),.5),kol:s},t.pier={...e(Hn("pier",1),.62),kol:s},t.ledz={...e(Hn("ledz",1),1),kol:s},t.szyjP={...e(Hn("szyj",-1,"os2"),.8,7),kol:n},t.pierP={...e(Hn("pier",-1,"os2"),1,6)},{nici:i,odcinki:t}}function Ja(i){let t=J("svg",{viewBox:"0 0 1280 800",class:"schemat pietra",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Droga korowo-rdzeniowa przez pi\u0119tra o\u015Brodkowego uk\u0142adu nerwowego"},i),e=Es(t);ja(e),Md(e),e.insertAdjacentHTML("beforeend",'<linearGradient id="p-bok" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C3B1E0"/><stop offset=".35" stop-color="#EDE5F7"/><stop offset=".6" stop-color="#DDD0EF"/><stop offset="1" stop-color="#B29DD6"/></linearGradient>');let n=new Bn(t,{szer:2.3,przerwa:.2,krok:4,...ax()}),s=J("g",{class:"stos"},t),r={};n.kaw=[];let o=(h,f,d)=>{let p=J("g",{class:"nici"},h),g=J("g",{class:"nici-cien"},p);for(let b of n.o.nici){let y=f.map(w=>b.znacz[w]).find(Boolean),u=d.map(w=>b.znacz[w]).find(Boolean);if(!u&&!d.includes("*"))continue;let x=y?Math.round((y[0]+y[1])/2):0,S=u?Math.round((u[0]+u[1])/2):b.P.length-1;if(S-x<2||!y&&f[0]!=="*")continue;let M=Ts(b.P.slice(x,S+1));J("path",{d:M,"stroke-width":n.o.szer+6},g);let _=J("g",{class:`nic ton-${b.ton}`,"data-cel":b.cel},p);J("path",{class:"nb",d:M,"stroke-width":n.o.szer+.5},_),J("path",{class:"ns",d:M,"stroke-width":n.o.szer-.8},_),J("path",{class:"nj",d:M,"stroke-width":n.o.szer*.26},_),n.kaw.push({n:b,e:_,k:d[0]})}return p},a=h=>{let f=J("g",{class:"pietro","data-poziom":h,tabindex:0,role:"button","aria-label":zs[h][0]},s),d=`translate(${We} ${Pe[h]}) scale(${An} ${An*Cs})`,p=Gn(Mi[h].obrys);return J("path",{d:p,transform:`translate(${We} ${Pe[h]+13}) scale(${An*1.05} ${An*Cs*1.12})`,fill:"#5A3E9A",opacity:.13,class:"cien-p"},f),J("path",{d:p,transform:`translate(${We} ${Pe[h]+7}) scale(${An} ${An*Cs})`,fill:"url(#p-bok)",stroke:"#A893CF","stroke-width":1.6},f),Za(J("g",{transform:d},f),h,{strona:["szyj","pier","ledz","skrz"].includes(h)?1:-1}),r[h]=f},c=(h,f,d)=>{let p=Mi[h].rog,g=We+p[0]*An,b=Pe[h]+p[1]*An*Cs,y=J("g",{class:"neuron2","data-cel":h},s),u=`M${g} ${b}C${g+26} ${b+16} ${g+52} ${d} ${f-74} ${d}L${f-14} ${d}`,x=J("g",{class:"nic ton-ruch3","data-cel":h},y);return J("path",{class:"nb",d:u,"stroke-width":5.6},x),J("path",{class:"ns",d:u,"stroke-width":4},x),J("path",{class:"nj",d:u,"stroke-width":1.3},x),Sn(y,g,b,6.5,"ruch",{sp:.8}),Xa(y,f,d,.82,90),y};a("ledz"),c("ledz",566,756),o(s,["pier"],["ledz"]),a("pier"),c("pier",566,701),o(s,["szyj"],["pier"]),o(s,["szyjP"],["pierP"]),a("szyj"),c("szyj",566,640),o(s,["skrzP"],["szyjP"]),o(s,["skrz"],["szyj"]),a("skrz"),o(s,["oliw"],["skrzP"]),o(s,["oliw"],["skrz"]),a("oliw"),o(s,["most"],["oliw"]),a("most"),o(s,["srod"],["most"]),a("srod");let l=r.kora=J("g",{class:"pietro","data-poziom":"kora",tabindex:0,role:"button","aria-label":zs.kora[0],filter:"url(#f-cien2)"},s);return Ka(J("g",{transform:`translate(${We} ${Pe.kora})`},l)),o(s,["*"],["srod"]),{svg:t,S:n,E:r,stos:s,Y:Pe,CX:We,SK:An,KAT:Cs,poz:Hn}}var lx=i=>i.split("**").map((t,e)=>e%2?q("b",{},t):t);function Ed(i,{naPostaci:t,wroc:e}={}){let n=q("div",{class:"warstwa kartka ekran-droga"}),s=q("div",{class:"warstwa plansza"}),r=Ja(s),{svg:o,S:a,E:c,Y:l,CX:h}=r,f="kora",d=q("div",{class:"opis-pietra"}),p=P=>L(bi[Math.min(bi.length-1,Math.max(0,bi.indexOf(f)+P))]),g=q("div",{class:"ster-pietra"},q("button",{class:"guzik szklo",onclick:()=>p(-1)},de("wyzej"),"Wy\u017Cej"),q("button",{class:"guzik szklo",onclick:()=>p(1)},de("nizej"),"Ni\u017Cej"));n.append(s,yi({tytul:"Droga korowo-rdzeniowa",la:"tractus corticospinalis",wroc:e,prawe:[Ze("impuls","Pu\u015B\u0107 impuls",z)]}),d,g),i.append(n);let b=J("g",{class:"winda"},o),y={};J("path",{d:`M40 ${l.kora}V${l.ledz}`,class:"winda-nic"},b);let u=J("path",{d:"",class:"winda-oslonka"},b);for(let P of bi){let N=l[P],O=y[P]=J("g",{class:"przystanek","data-poziom":P,tabindex:0,role:"button"},b);J("circle",{cx:40,cy:N,r:8},O),Vn(O,60,N+5,"nap-pietro",P==="kora"?"kora":P==="szyj"?"cz\u0119\u015B\u0107 szyjna":P==="pier"?"cz\u0119\u015B\u0107 piersiowa":P==="ledz"?"cz\u0119\u015B\u0107 l\u0119d\u017Awiowa":zs[P][0].toLowerCase()),J("rect",{x:22,y:N-27,width:190,height:54,class:"traf"},O)}let x=J("g",{class:"konce"},o);for(let[P,N,O]of[[640,"55%","mi\u0119\u015Bnie ko\u0144czyny g\xF3rnej"],[701,"20%","mi\u0119\u015Bnie tu\u0142owia"],[756,"25%","mi\u0119\u015Bnie ko\u0144czyny dolnej"]])Vn(x,590,P+6,"nap-ile",N),Vn(x,640,P+5,"nap-m ciemny",O);let S=q("div",{class:"warstwa plansza-duza"}),M=J("svg",{viewBox:"0 0 1280 800",class:"schemat"},S),_=J("g",{class:"duzy"},M);s.after(S);let w=q("nav",{class:"lista-pieter","aria-label":"Pi\u0119tra"},bi.map(P=>q("button",{"data-id":P,onclick:()=>L(P)},q("span",{},P==="kora"?"kora":P==="szyj"?"cz\u0119\u015B\u0107 szyjna":P==="pier"?"cz\u0119\u015B\u0107 piersiowa":P==="ledz"?"cz\u0119\u015B\u0107 l\u0119d\u017Awiowa":zs[P][0].toLowerCase()),{szyj:"55%",pier:"20%",ledz:"25%"}[P]?q("i",{},{szyj:"55%",pier:"20%",ledz:"25%"}[P]):null)));S.after(w);let m=matchMedia("(max-width: 699px), (max-aspect-ratio: 1/1)"),v=()=>{o.setAttribute("viewBox",m.matches?"196 58 400 742":"0 0 1280 800"),M.setAttribute("viewBox",m.matches?"664 126 652 372":"0 0 1280 800")};m.addEventListener("change",v),v();function I(P){_.replaceChildren();let N=852,O=292,U=1046,j=P==="kora"?.84:1.02,X=J("g",{transform:`translate(${N} ${O}) scale(${j})`,filter:"url(#f-cien2)"},_),it=["szyj","pier","ledz","skrz"].includes(P)?1:-1,$,st=P==="kora"?0:Math.max(...Mi[P].obrys.map(ft=>ft[1]))*j,pt=(ft,[ht,vt])=>{let Gt=N+ht*j,Et=O+vt*j,Ht=O+st+20;J("path",{d:`M${Gt} ${Et}V${Ht}`,class:"odnosnik wazny"},_),J("circle",{cx:Gt,cy:Et,r:3.6,class:"kropka wazna"},_),Vn(_,Math.max(Gt,746),Ht+18,"nap droga-n",ft,"middle")};if(P==="kora"){Ka(X,{duzy:!0});let ft=Fc.map(([ht,,vt,Gt])=>[Gt,vt.e?[vt.e[0],vt.e[1]]:C(vt)]);$=[["zakr\u0119t przed\u015Brodkowy",[88,-100],1],["wieniec promienisty",[92,-56],1],...ft.filter(ht=>["komora boczna","j\u0105dro ogoniaste","wzg\xF3rze","skorupa","ga\u0142ka blada"].includes(ht[0])),["torebka wewn\u0119trzna",[55,4],1]],$.sort((ht,vt)=>ht[1][1]-vt[1][1]);for(let ht of[1])J("path",{d:"M96 -92C92 -66 80 -44 62 -22C56 -6 52 14 47 40",fill:"none",stroke:"#C42B55","stroke-width":7,opacity:.16,"stroke-linecap":"round"},X)}else{let ft=Mi[P];Za(X,P,{strona:it,duzy:!0}),$=[];for(let[vt,Gt,Et,Ht]of ft.cz)if(Ht){if(vt==="oli"){$.push([Ht,[100,14]]);continue}if(Ht.includes("|")){let[te,Dt]=Ht.split("|");$.push([te,[52,-54]],[Dt,[66,36]]);continue}vt==="odn"||vt==="pir"||$.push([Ht,Et.e?[Et.e[0],Et.e[1]]:C(Et)])}let ht={srod:["odnoga m\xF3zgu",[124,68]],most:["p\u0119czki pod\u0142u\u017Cne",[64,60]],oliw:["piramida",[34,80]],skrz:["skrzy\u017Cowanie",[40,18]],szyj:["droga boczna",[82,-24]],pier:["droga boczna",[57,-16]],ledz:["droga boczna",[74,-18]]}[P];it<0||P==="skrz"?pt(ht[0],P==="skrz"?[0,40]:[-ht[1][0],ht[1][1]]):$.push([ht[0],ht[1],1]),(P==="szyj"||P==="pier")&&$.push(["droga przednia",[-9,60],1]),(P==="ledz"||P==="szyj")&&($=$.filter(vt=>vt[0]!=="kana\u0142 \u015Brodkowy"))}$.sort((ft,ht)=>ft[1][1]-ht[1][1]);let V=$.length,ut=Math.min(38,296/V),ct=O-(V-1)/2*ut;$.forEach(([ft,[ht,vt],Gt],Et)=>{let Ht=N+ht*j,te=O+vt*j,Dt=ct+Et*ut;J("path",{d:`M${Ht} ${te}L${U-16} ${Dt}H${U-8}`,class:"odnosnik"+(Gt?" wazny":"")},_),J("circle",{cx:Ht,cy:te,r:Gt?3.6:2.8,class:"kropka"+(Gt?" wazna":"")},_),Vn(_,U,Dt+(ft.length>26?-3:5),Gt?"nap droga-n":"nap-m ciemny",ft.length>26?[ft.slice(0,ft.lastIndexOf(" ",26)),ft.slice(ft.lastIndexOf(" ",26)+1)]:ft,null,{wys:innerWidth<700?20:15})})}let C=P=>{let N=P,O=0,U=0;for(let j of N)O+=j[0],U+=j[1];return[Math.max(3,O/N.length),U/N.length]};function L(P){f=P;for(let O in c)c[O].classList.toggle("akt",O===P);for(let O in y)y[O].classList.toggle("akt",O===P);u.setAttribute("d",`M40 ${l.kora}V${l[P]}`),I(P);let N=zs[P];d.replaceChildren(q("h2",{},N[0]),q("p",{class:"gdzie"},N[1]),...N[2].map(O=>q("p",{},lx(O))),q("p",{class:"zrodlo"},"t. IV, s. "+N[3])),w.querySelectorAll("button").forEach(O=>O.setAttribute("aria-current",O.dataset.id===P?"step":"false")),g.children[0].disabled=P==="kora",g.children[1].disabled=P==="ledz"}let R=0;function z(){let P=++R,N=J("g",{class:"iskry"},o),O=["szyj","pier","ledz"].map($=>{let st=a.o.nici.filter(ft=>ft.cel===$),pt=st[st.length>>1],V=o.querySelector(`.neuron2[data-cel=${$}] .ns`),ut=V.getTotalLength(),ct=J("g",{},N);return J("circle",{r:11,fill:"#FFF3C4",opacity:.5},ct),J("circle",{r:5,fill:"#fff",stroke:"#F1BE4C","stroke-width":1.5},ct),{n:pt,q:V,d2:ut,e:ct,c:$}}),U=performance.now(),j=.115,X=$=>bi.findIndex(st=>st===$),it=$=>{if(P!==R){N.remove();return}let st=($-U)*j,pt=!1,V=0;for(let ct of O){let ft;if(st<ct.n.dl){let ht=1;for(;ht<ct.n.S.length-1&&ct.n.S[ht]<st;)ht++;ft=ct.n.P[ht],V=Math.max(V,ft[1]),pt=!0}else if(st<ct.n.dl+ct.d2){let ht=ct.q.getPointAtLength(st-ct.n.dl);ft=[ht.x,ht.y],pt=!0}else{ct.e.setAttribute("opacity",0),o.querySelector(`.neuron2[data-cel=${ct.c}] .wrzeciono`)?.classList.add("drgnal");continue}ct.e.setAttribute("transform",`translate(${ft[0]} ${ft[1]})`)}let ut="kora";for(let ct of bi)V>=l[ct]-6&&(ut=ct);V&&ut!==f&&L(ut),pt?requestAnimationFrame(it):(N.remove(),setTimeout(()=>o.querySelectorAll(".drgnal").forEach(ct=>ct.classList.remove("drgnal")),700))};L("kora"),requestAnimationFrame(it)}return o.addEventListener("click",P=>{let N=P.target.closest("[data-poziom]");N&&!N.closest(".duzy")&&L(N.dataset.poziom)}),L(f),{el:n,svg:o,S:a,ustaw:L,impuls:z}}var cx=[["Sploty",[["splot","Splot ramienny",Wa],["","Splot szyjny"],["","Splot l\u0119d\u017Awiowy"],["","Splot krzy\u017Cowy"]]],["Nerwy czaszkowe",[["vii","Nerw twarzowy",$a],["","Nerw tr\xF3jdzielny"],["","Nerw j\u0119zykowo-gard\u0142owy"],["","Nerw b\u0142\u0119dny"]]],["Drogi",[["droga","Droga korowo-rdzeniowa",Ja],["","Drogi rdzeniowo-wzg\xF3rzowe"],["","Drogi sznura tylnego"],["","Droga wzrokowa"]]]];function Cd(i,{wroc:t,otworz:e}){let n=q("div",{class:"warstwa kartka spis"}),s=q("div",{class:"spis-kolumny"});n.append(yi({tytul:"Schematy",wroc:t}),s),i.append(n);for(let[r,o]of cx){let a=q("section",{},q("h2",{},r));for(let[c,l,h]of o)if(h){let f=q("span",{class:"mini"}),d=q("button",{class:"mleko mini-karta",onclick:()=>e(c)},f,q("b",{},l));a.append(d),h(f);let p=f.querySelector("svg");p.removeAttribute("role"),c==="droga"&&p.setAttribute("viewBox","-150 50 1096 760")}else a.append(q("p",{class:"przyszly"},l));s.append(a)}return{el:n}}var Uc={"j-ogon":"#9A78EA","j-skorupa":"#C584DF","j-gb":"#EFB3DC","j-wzgorze":"#8088EA","j-hip":"#B4A9F1","j-migd":"#A85BB0","j-podw":"#D6B9EF","j-sutk":"#B384D6","j-czerw":"#D891B6","w-cm":"#ffffff","w-sklep":"#FFE9C2","w-spo":"#FFE2B0","k-boczna":"#6CC3DC","k-trzecia":"#4FB1D0","k-czwarta":"#7FD0E2","k-wod":"#4FB1D0",splot:"#D98AA0",przegroda:"#EDE4F7","n-pasmo":"#ffffff","n-skrz":"#ffffff"},Mr={"j-ogon":["J\u0105dro ogoniaste","nucleus caudatus","Wygina si\u0119 \u0142ukiem i wsp\xF3\u0142tworzy \u015Bcian\u0119 komory bocznej.",[["Cz\u0119\u015Bci",["g\u0142owa: \u015Bciana rogu przedniego","trzon: \u015Bciana cz\u0119\u015Bci \u015Brodkowej","ogon \u2013 w rogu dolnym"]],["Razem ze skorup\u0105",["tworzy pr\u0105\u017Ckowie"]]],"400","j\u0105dro podkorowe"],"j-skorupa":["Skorupa","putamen","Boczna cz\u0119\u015B\u0107 j\u0105dra soczewkowatego.",[["Razem z j\u0105drem ogoniastym",["tworzy pr\u0105\u017Ckowie \u2013 maj\u0105 tak\u0105 sam\u0105 budow\u0119"]]],"400","j\u0105dro podkorowe"],"j-gb":["Ga\u0142ka blada","globus pallidus","Przy\u015Brodkowa cz\u0119\u015B\u0107 j\u0105dra soczewkowatego.",null,"400","j\u0105dro podkorowe"],"j-wzgorze":["Wzg\xF3rze","thalamus","Najwi\u0119ksze skupisko istoty szarej mi\u0119dzym\xF3zgowia.",[["Powierzchnie",["g\xF3rna i przy\u015Brodkowa","dolna","boczna \u2013 pokryta blaszk\u0105 rdzenn\u0105 zewn\u0119trzn\u0105"]]],"272","mi\u0119dzym\xF3zgowie"],"j-hip":["Hipokamp","hippocampus","Fa\u0142d kory, kt\xF3ry bruzda hipokampa wciska w r\xF3g dolny komory bocznej.",[["Nale\u017Cy do",["uk\u0142adu limbicznego"]]],"400","uk\u0142ad limbiczny"],"j-migd":["Cia\u0142o migda\u0142owate","corpus amygdaloideum","Le\u017Cy w p\u0142acie skroniowym, przed ko\u0144cem rogu dolnego komory bocznej i nad nim.",[["Nale\u017Cy do",["uk\u0142adu limbicznego"]]],"400\u2013401","j\u0105dro podkorowe"],"k-boczna":["Komora boczna","ventriculus lateralis","Wewn\u0105trz p\xF3\u0142kuli.",[["Cz\u0119\u015Bci",["cz\u0119\u015B\u0107 \u015Brodkowa","r\xF3g przedni, dolny i tylny"]],["\u0141\u0105czy si\u0119",["z komor\u0105 trzeci\u0105 przez otw\xF3r mi\u0119dzykomorowy"]]],"400","uk\u0142ad komorowy"],"k-trzecia":["Komora trzecia","ventriculus tertius","W\u0105ska, czworoboczna szczelina w p\u0142aszczy\u017Anie po\u015Brodkowej.",null,"268","uk\u0142ad komorowy"],"w-cm":["Cia\u0142o modzelowate","corpus callosum","Najwi\u0119ksze spoid\u0142o \u2013 \u0142\u0105czy kor\u0119 now\u0105 obu p\xF3\u0142kul.",null,"401","w\u0142\xF3kna spoid\u0142owe"],"w-sklep":["Sklepienie","fornix","Zaczyna si\u0119 strz\u0119pkiem hipokampa, dalej odnoga i trzon, z przodu zagina si\u0119 w d\xF3\u0142 jako s\u0142upy.",null,"400","uk\u0142ad limbiczny"]},hx=[["kora",3],["j\u0105dra",1],["komory",0]],ux=i=>fetch(i).then(t=>t.json()),Rs=i=>i.replace(/-[LP]$/,"");async function zd(i,{dane:t,motyw:e="dzien",wroc:n,droga:s,szukaj:r}){let o=Mr,a=q("div",{class:"warstwa w-okolicy scena-"+e}),c=q("div",{class:"warstwa plotno-host"}),l=e[0];a.append(c),i.append(a);let[h,f,d,p]=await Promise.all(["porcelana","zloto","ametyst","miesien"].map($=>ws(`${t}matcap/${$}-${l}.webp`))),g=new mi(c,{motyw:e,mc:{porcelana:h,zloto:f,ametyst:d,miesien:p}}),b=await ux(t+"srodek.json").then(gi),y=$=>({...b,o:b.o.filter($)}),u=$=>/^(kora|mozdzek|pien)/.test($.id),x=$=>/^[wn]-/.test($.id),S=e==="noc";g.bryly("srodek",y($=>!u($)&&!x($)),{mcap:"porcelana",cienAO:S?"#6A55A8":"#8F78C8",jasnosc:S?1.75:1.1,zaslania:!0}),g.bryly("wlokna",y(x),{mcap:"zloto",cienAO:S?"#6A3A10":"#C98A3A",wlokna:1,zaslania:!0}),g.bryly("kora",y(u),{mcap:"ametyst",cienAO:S?"#4A2A9A":"#7E5CC6",jasnosc:1.12,jednaWarstwa:!0}),g.barwy("srodek",$=>Uc[Rs($.id)]),g.barwy("wlokna",$=>Uc[Rs($.id)]);let M={v:1,wyb:null},_={3:{kora:1,moz:1,pien:1,j:1,w:1,k:1},2:{kora:.3,moz:.5,pien:.62,j:1,w:1,k:.75},1:{kora:.2,moz:.24,pien:.4,j:1,w:1,k:.55},0:{kora:.15,moz:.18,pien:.28,j:.16,w:.1,k:1}};function w(){let $=_[M.v],st=pt=>{let V=Rs(pt.id);return M.v===3?0:M.wyb?V===M.wyb?1:.14:M.v===0?V==="w-cm"?.16:.12:1};g.krycie("kora",pt=>{let V=pt.id.startsWith("kora")?$.kora:pt.id==="mozdzek"?$.moz:$.pien;return M.wyb?Math.min(V,.12):V}),g.krycie("wlokna",st),g.krycie("srodek",pt=>{let V=Rs(pt.id),ut=V[0]==="j"?$.j:V[0]==="k"||V==="splot"?$.k:.25;return M.v===3?0:M.wyb?V===M.wyb?1:ut>.5?.2:ut*.6:ut})}let m={};for(let $ of b.o){let st=m[$.id]=[],pt=$.v[1]>9e3?23:3;for(let V=$.v[0];V<$.v[0]+$.v[1];V+=pt)st.push([b.min[0]+b.poz[V*3]/65535*b.skala,b.min[1]+b.poz[V*3+1]/65535*b.skala,b.min[2]+b.poz[V*3+2]/65535*b.skala])}let v=($,st)=>{let pt=null,V=-1e9;for(let ut of m[$]){let ct=ut[0]*st[0]+ut[1]*st[1]+ut[2]*st[2];ct>V&&(V=ct,pt=ut)}return pt},I=[["p\u0142at czo\u0142owy","lobus frontalis",v("kora-L",[.8,-.9,.5])],["p\u0142at ciemieniowy","lobus parietalis",v("kora-L",[.45,.3,1])],["p\u0142at skroniowy","lobus temporalis",v("kora-L",[1,-.16,-.34])],["p\u0142at potyliczny","lobus occipitalis",v("kora-L",[.42,1,-.05])],["m\xF3\u017Cd\u017Cek","cerebellum",v("mozdzek",[1,.55,-.35])],["pie\u0144 m\xF3zgu","truncus cerebri",v("pien",[.6,-.5,-.7])]],C=new bs(g,a,{klik:$=>o[$]&&j($===M.wyb?null:$)});C.nic=166,C.dol=70,C.kol=($,st,pt)=>{let V=g.w<700?8:26,ut=Math.max(...pt.map(ft=>ft.szer)),ct=pt.map(ft=>ft.a[0]);return $?Math.min(st-V-ut,Math.max(...ct,g.w*(.5+g.prz.x)+L())+(g.w<700?18:34)):Math.max(V+ut,Math.min(...ct,g.w*(.5+g.prz.x)-L())-(g.w<700?18:34))};let L=()=>g.w<700?0:92/g.mmPx,R={3:[],2:["w-cm","j-ogon","j-skorupa","j-wzgorze","j-hip","j-migd"],1:["w-cm","j-ogon","j-skorupa","j-gb","j-wzgorze","w-sklep","j-hip","j-migd"],0:["k-boczna","k-trzecia"]};function z($){let st=g.mapaGlebi(),pt=[];for(let ft of $){let ht=[];for(let vt of b.o)if(Rs(vt.id)===ft)for(let Gt of m[vt.id]){let Et=g.rzut(...Gt);st(Et[0],Et[1])>Et[2]-3.2&&ht.push([Et[0],Et[1],Gt])}ht.length>6&&pt.push({id:ft,C:ht,mx:ht.reduce((vt,Gt)=>vt+Gt[0],0)/ht.length})}pt.sort((ft,ht)=>ft.mx-ht.mx);let V=pt.length,ut=g.w>=700&&M.wyb,ct=[];pt.forEach((ft,ht)=>{ft.s=ut?1:ht<V/2?-1:1}),pt.sort((ft,ht)=>ft.C.length-ht.C.length);for(let ft of pt){let ht=ft.s,vt=ft.C.map(Xt=>Xt[0]*ht).sort((Xt,ce)=>ce-Xt),Gt=vt[Math.floor(vt.length*.55)],Et=vt[Math.floor(vt.length*.04)],Ht=ft.C.map(Xt=>Xt[1]).sort((Xt,ce)=>Xt-ce),te=Ht[Ht.length>>1],Dt=null;for(let Xt=0;Xt<ft.C.length;Xt+=Math.max(1,ft.C.length>>7)){let ce=ft.C[Xt],ee=ce[0]*ht;if(ee<Gt||ee>Et)continue;let Se=(Et-ee)*.3+Math.abs(ce[1]-te)*.12;for(let ge of ct){let Ae=Math.hypot(ge[0]-ce[0],ge[1]-ce[1]);if(Ae<34&&(Se+=(34-Ae)*6),ge[3]===ht){let Ie=Math.abs(ge[1]-ce[1]);Ie<15&&(Se+=(15-Ie)*7)}}(!Dt||Se<Dt[0])&&(Dt=[Se,ce])}let le=Dt?Dt[1]:ft.C[0];ft.p=le[2],ct.push([le[0],le[1],0,ht])}return pt}let P=0;function N(){if(clearTimeout(P),M.v===3){C.pokaz(I.filter((st,pt)=>g.w>=700||pt<5).map(([st,pt,V])=>({id:"p-"+st,t:st,p:V,kl:"okolica niemy",s:g.rzut(...V)[0]<g.w*(.5+g.prz.x)?-1:1})));return}let $=M.wyb?[M.wyb]:g.w<700?R[M.v].filter(st=>!["j-gb","w-sklep","j-hip"].includes(st)):R[M.v];C.pokaz(z($).map(st=>({id:st.id,t:o[st.id][0].toLowerCase(),la:M.wyb?o[st.id][1]:null,p:st.p,s:st.s,kl:M.wyb?"wybrany":"jadro"})))}g.sluch.push(()=>{clearTimeout(P),P=setTimeout(N,150)});let O=q("aside",{class:"karta mleko"}),U=$=>{let st=o[$];O.replaceChildren(q("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>j(null)},de("zamknij")),q("h2",{},st[0]),q("p",{class:"la",lang:"la"},st[1]),q("div",{class:"tresc"},[q("p",{class:"opis"},st[2]),...(st[3]||[]).map(([pt,V])=>q("section",{class:"co",html:`<svg class="znak" viewBox="0 0 26 26"><circle cx="13" cy="13" r="8.5" fill="${Uc[$]}" stroke="#fff" stroke-width="2"/></svg>`},q("h3",{},pt),q("ul",{},V.map(ut=>q("li",{},ut))))),q("p",{class:"zrodlo"},"t. IV, s. "+st[4])])),O.classList.add("jest")};function j($){M.wyb=$,w();let st=g.h>g.w;C.prawy=$&&!st?340:0,C.dol=$?g.h*.47+14:70,C.nic=$?0:166;let pt=$&&!st?-.13:0,V=g.prz.x,ut=performance.now();g.anim.add(ct=>{let ft=Math.min(1,(ct-ut)/600),ht=ft*ft*(3-2*ft);return g.prz.x=V+(pt-V)*ht,ft<1}),$?U($):O.classList.remove("jest"),N(),g.odrysuj()}Ms(g,c,{klik:($,st)=>{let pt=null;for(let V in o)if(R[M.v].includes(V)){for(let ut of b.o)if(Rs(ut.id)===V)for(let ct of m[ut.id]){let ft=g.rzut(...ct);Math.hypot(ft[0]-$,ft[1]-st)<16&&(!pt||ft[2]<pt[0])&&(pt=[ft[2],V])}}j(pt?pt[1]:null)},dMin:240,dMax:1500});let X=q("div",{class:"glebokosc trzy",role:"slider","aria-label":"G\u0142\u0119boko\u015B\u0107"},q("i"),hx.map(([$,st])=>q("button",{"data-v":st,onclick:()=>it(st)},q("span",{},$))));function it($){M.v=$,X.dataset.v=$,M.wyb&&j(null),w(),N()}return a.append(q("header",{class:"gora"},q("button",{class:"guzik sam szklo","aria-label":"Wr\xF3\u0107",onclick:n},de("wroc")),q("div",{class:"tytul-ekranu"},q("h1",{},"M\xF3zgowie"),q("p",{lang:"la"},"encephalon")),Ze("schemat","Drogi",s,{class:"guzik szklo pod-kciuk","aria-label":"Drogi nerwowe"}),Ze("szukaj","",r,{"aria-label":"Szukaj"})),X,O),Object.assign(g.k,{cx:0,cy:10,cz:1628,az:47,el:13,d:g.h>g.w?1180:640}),X.dataset.v=1,w(),N(),g.odrysuj(),{el:a,S:g,wybierz:j,ustaw:it}}var re=Math.PI,Vc=3.45,Oc=2*re-1.72,dx=re-.56;function Tn(i,t=0,e=2*re,n=72,s=null){let r=0;i.forEach((u,x)=>{let S=i[(x+1)%i.length];r+=u[0]*S[1]-S[0]*u[1]});let o=r<0?i.slice().reverse():i,a=o.length,c=e>2*re-.01,l=[],h=[],f=[],d=[],p=o.map((u,x)=>{let S=o[(x+a-1)%a],M=o[(x+1)%a],_=M[1]-S[1],w=-(M[0]-S[0]),m=Math.hypot(_,w)||1;return[_/m,w/m]}),g=[];for(let u=0;u<a;u++){let x=o[(u+a-1)%a],S=o[u],M=o[(u+1)%a],_=[S[0]-x[0],S[1]-x[1]],w=[M[0]-S[0],M[1]-S[1]],m=Math.hypot(..._)||1,v=Math.hypot(...w)||1;(_[0]*w[0]+_[1]*w[1])/m/v<.6?(g.push([S,[_[1]/m,-_[0]/m],1]),g.push([S,[w[1]/v,-w[0]/v],0])):g.push([S,p[u],0])}let b=g.length;for(let u=0;u<=n;u++){let x=t+e*u/n,S=Math.cos(x),M=Math.sin(x);for(let[_,w]of g){let m=_[0]+(s?s(x,_):0);l.push(m*S,m*M,_[1]),h.push(w[0]*S,w[0]*M,w[1]),f.push(x,_[0])}}for(let u=0;u<n;u++)for(let x=0;x<b;x++){if(g[x][2])continue;let S=u*b+x,M=u*b+(x+1)%b,_=S+b,w=M+b;d.push(S,_,M,M,_,w)}if(!c)for(let[u,x]of[[t,-1],[t+e,1]]){let S=Math.cos(u),M=Math.sin(u),_=l.length/3;for(let w of o)l.push(w[0]*S,w[0]*M,w[1]),h.push(-M*x,S*x,0),f.push(u,w[0]);for(let w of fx(o))x>0?d.push(_+w[0],_+w[1],_+w[2]):d.push(_+w[0],_+w[2],_+w[1])}let y=new _e;return y.setAttribute("position",new Yt(new Float32Array(l),3)),y.setAttribute("normal",new Yt(new Float32Array(h),3)),y.setAttribute("uv",new Yt(new Float32Array(f),2)),y.setIndex(d),y}function fx(i){let t=i.map((a,c)=>c),e=[],n=(a,c,l)=>(i[c][0]-i[a][0])*(i[l][1]-i[a][1])-(i[c][1]-i[a][1])*(i[l][0]-i[a][0]),s=0;i.forEach((a,c)=>{let l=i[(c+1)%i.length];s+=a[0]*l[1]-l[0]*a[1]});let r=Math.sign(s)||1,o=0;for(;t.length>3&&o++<5e3;){let a=!1;for(let c=0;c<t.length;c++){let l=t[(c+t.length-1)%t.length],h=t[c],f=t[(c+1)%t.length];if(!(n(l,h,f)*r<=1e-9)&&!t.some(d=>d!==l&&d!==h&&d!==f&&n(l,h,d)*r>=0&&n(h,f,d)*r>=0&&n(f,l,d)*r>=0)){e.push([l,h,f]),t.splice(c,1),a=!0;break}}if(!a)break}return t.length===3&&e.push([t[0],t[1],t[2]]),r>0?e:e.map(a=>[a[0],a[2],a[1]])}var br=(i,t,e,n,s)=>Array.from({length:s+1},(r,o)=>{let a=e+(n-e)*o/s;return[Math.max(0,i*Math.sin(a)),t+i*Math.cos(a)]}),Rd=(i,t,e,n,s=44,r=0)=>[...br(i,r,e,n,s),...br(t,r,n,e,s)],Bc=(i,t,e)=>[Tn(Rd(i,t,e,re-.003,56),Vc,Oc,96),Tn(Rd(i,t,dx,re-.003,14),Vc+Oc,2*re-Oc,36)],Id=(i,t=1)=>new Ot(i).convertLinearToSRGB().multiplyScalar(t);function kd(i,{mcap:t,barwa:e="#fff",krycie:n=1,szklo:s=0,wzor:r=0,jasnosc:o=1,wnetrze:a=.7}){let c=new be({transparent:n<1||s>0,depthWrite:!s,side:fn,uniforms:{mcap:{value:t},barwa:{value:Id(e,o)},kr:{value:n},zgas:{value:0},wne:{value:a}},vertexShader:"varying vec3 vN, vV; varying vec2 vU; varying vec3 vP; varying float vI; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -p.xyz; vU = uv; vP = position; vI = step(dot(normal, position), 0.); gl_Position = projectionMatrix * p; }",fragmentShader:`uniform sampler2D mcap; uniform vec3 barwa; uniform float kr, zgas, wne; varying vec3 vN, vV, vP; varying vec2 vU; varying float vI;
      vec2 mcUV(vec3 n, vec3 v){ vec3 x = normalize(vec3(v.z, 0., -v.x)), y = cross(v, x); return vec2(dot(x, n), dot(y, n)) * .492 + .5; }
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float dn = dot(n, v); if (dn < 0.) n = normalize(n - 2. * dn * v); float nv = abs(dn); vec3 m = texture2D(mcap, mcUV(n, v)).rgb; vec3 c = m * barwa; float a = kr;
        ${s?"":"c *= mix(vec3(1.), mix(vec3(wne, wne * .90, wne * 1.06), vec3(1.), smoothstep(-13., 7., vP.z)), vI);"}
        ${r===1?"float f = vU.x * 30.; float w = sin(f * 2.7 + sin(vU.y * 1.7 + f) * .8) * .5 + sin(f * 6.1 + vU.y * 1.3) * .3 + sin(f * 13.7) * .2; float k = smoothstep(3.1, 3.6, vU.y); c *= mix(1.16 + w * .34, .94 + w * .24, k); c = mix(c, c * .55, smoothstep(2.4, 1.9, vU.y)); c *= mix(1., .72, smoothstep(5.4, 6.1, vU.y)); c = mix(c, vec3(1., .80, .78), .30 * exp(-pow((vU.y - 3.3) / .34, 2.)) * (.7 + .5 * w));":""}
        ${r===2?"float w = sin(vU.x * 26. + sin(vP.z * .8) * 1.5) * .5 + sin(vU.x * 61. + vP.z * .7) * .3; c *= 1. + w * .09;":""}
        ${r===3?"float an = atan(vP.y, vP.x); float w = sin(an * 23. + sin(vP.z * 1.1 + an * 3.) * 1.4) * .5 + sin(an * 51. + sin(vP.z * 1.9 + an * 5.) * 1.1) * .35; c *= 1. + w * .13;":""}
        ${r===4?"vec2 q = vP.xy * 3.2; vec2 g = fract(q + vec2(.5 * mod(floor(q.y), 2.), 0.)) - .5; float kr2 = smoothstep(.46, .30, length(g)) * step(vP.z, -14.7); c *= mix(1., .78, step(vP.z, -14.7)); c += kr2 * .20;":""}
        ${s?"float fr = pow(1. - nv, 2.4); float bl = smoothstep(.84, 1., dot(m, vec3(.3, .5, .2))); a = clamp(kr * (.20 + 1.7 * fr) + bl * .5, 0., .96); c = mix(barwa * (.72 + .28 * m), vec3(1.), clamp(bl + fr * .10, 0., 1.));":""}
        gl_FragColor = vec4(mix(c, vec3(.87, .83, .94), zgas * .62), a * mix(1., .20, zgas)); }`});return c.userData.szklo=c.transparent,c}var Pd=(i,t,e=10.33)=>{let n=Math.hypot(i,t),s=n/e;return new G(n?e*Math.sin(s)*i/n:0,n?e*Math.sin(s)*t/n:0,-e*Math.cos(s))};function Ld(i){let t=i.mc,e=[],n=new Le,s=new Le;n.add(s);let r=(C,L,R,z=1)=>{let P=new we(L,kd(i,R));return P.renderOrder=z,C.add(P),P},o=(C,L,R,z)=>{let P=new Le;for(let[N,O,U]of z)for(let j of[N].flat())r(P,j,O,U);return s.add(P),e.push({id:C,g:P,rozsun:L,r:R}),P},a={mcap:t.porcelana},c=.515;o("rogowka",43,5.8,[[Tn([...br(7.8,4.75,0,.845,26),...br(7.1,4.73,.862,0,26)],0,2*re,90),{mcap:t.porcelana,barwa:"#A9D8EA",krycie:.62,szklo:1},9]]),o("teczowka",34.5,6,[[Tn([[6.05,8.15],[5.2,8.62],[3.4,8.95],[2.2,9.05],[1.85,8.9],[1.95,8.62],[3.3,8.45],[5.2,8.1],[6.05,7.85]],0,2*re,120),{...a,barwa:"#C9789C",wzor:1,jasnosc:1.08}]]),o("rzeskowe",25.5,9.9,[[Tn([[7.5,8.1],[8.7,6.75],[9.6,5.35],[10.22,3.85],[9.92,3.75],[9.1,5.05],[8.2,6.05],[7.1,6.75],[6.6,7.4],[6.85,8]],0,2*re,288,(C,L)=>L[0]<8.4&&L[1]<7.6?Math.pow(Math.max(0,Math.sin(C*36)),.7)*.9*Math.min(1,(8.7-L[0])/1.4):0),{...a,barwa:"#B9638A",jasnosc:1.06,wzor:2}]]);let f=[...Array.from({length:19},(C,L)=>{let R=L/18*re/2;return[4.7*Math.sin(R),7.05+1.65*Math.pow(Math.cos(R),.9)]}),...Array.from({length:18},(C,L)=>{let R=re/2-(L+1)/18*re/2;return[4.7*Math.sin(R),7.05-2.35*Math.pow(Math.cos(R),.85)]})],d=o("soczewka",12.5,4.9,[[Tn(f,0,2*re,90),{mcap:t.porcelana,barwa:"#C3D8F2",krycie:.8,szklo:1},8]]);{let C=[];for(let z=0;z<108;z++){let P=z/108*2*re+z%3*.008,N=4.6,O=6.75,U=7.05+[.34,0,-.34][z%3];C.push(N*Math.cos(P),N*Math.sin(P),U,O*Math.cos(P),O*Math.sin(P),7+[.25,0,-.35][z%3])}let L=new _e;L.setAttribute("position",new Yt(new Float32Array(C),3));let R=new Ys(L,new us({color:Id("#9F8CC8"),transparent:!0,opacity:.8}));R.renderOrder=7,d.add(R)}let p=[...br(10.3,0,.62,re,46),[0,4.35],...Array.from({length:12},(C,L)=>{let R=(L+1)/12;return[5.6*Math.sin(R*re/2),7-2.65*Math.cos(R*re/2)]})];o("szkliste",2,10.3,[[Tn(p,0,2*re,96),{mcap:t.porcelana,barwa:"#CFE4F1",krycie:.3,szklo:1},7]]);let g=o("siatkowka",-11.5,10.8,[[Bc(10.78,10.38,1.02),{mcap:t.ametyst,barwa:"#ffffff",jasnosc:1.16,wnetrze:.82}]]);o("naczyniowka",-23.5,11.2,[[Bc(11.2,10.82,.98),{...a,barwa:"#A34B70",wzor:3}]]),o("twardowka",-35.5,12,[[Bc(12,11.24,c),{...a,barwa:"#FFFFFF"}]]);let b=1.75,y=-.75,u=new Le,x=new Le;r(u,Tn([[0,0],[1.5,0],[1.5,-14.9],[1.42,-15],[0,-15]],0,2*re,48),{mcap:t.zloto,barwa:"#fff",wzor:4}),r(u,Tn([[1.62,-.5],[2.3,-.9],[2.3,-11.4],[2.2,-11.55],[1.62,-11.55]],0,2*re,48),{...a,barwa:"#FBF6FF"}),u.position.set(b*1.06,y*1.06,-11),u.rotation.set(-.07,-.16,0),x.add(u),s.add(x),e.push({id:"nerw",g:x,rozsun:-43,r:2.3});let S=(C,L,R,z,P=.1)=>{let N=r(g,Tn([[0,P],[R*.82,P],[R,0],[0,0]],0,2*re,40),z);return N.position.copy(Pd(C,L,10.36)),N.lookAt(0,0,0),N};S(b,y,.95,{mcap:t.zloto,barwa:"#FFF3D6"}),S(-1.9,.8,1.35,{...a,barwa:"#F2CF62"},.05),S(-1.9,.8,.38,{...a,barwa:"#8A4B22"},.09);let M=Math.atan2(y,b),_=(C,L)=>{let R=Math.cos(M+re),z=Math.sin(M+re);return[b+C*R-L*z,y+C*z+L*R]},w=(C,L,R,z)=>{let P=C.map(([$,st])=>Pd(..._($,st))),N=new fs(P),O=46,U=new er(N,O,1,6),j=U.attributes.position,X=U.attributes.normal,it=new G;for(let $=0;$<=O;$++){N.getPointAt($/O,it);let st=L+(R-L)*$/O;for(let pt=0;pt<=6;pt++){let V=$*7+pt;j.setXYZ(V,it.x+X.getX(V)*st,it.y+X.getY(V)*st,it.z+X.getZ(V)*st)}}r(g,U,{...a,barwa:z,wnetrze:.95},2)};for(let[C,L,R]of[[1,"#C8324F",0],[1,"#5B4FB4",.42]])for(let z of[1,-1])w([[0,.2*z],[.35+R,1.6*z],[1.7+R,(3.5+R)*z],[4.6,(4.5+R)*z],[8,(4.1+R)*z],[11,(3.2+R)*z]],.17,.06,L),w([[1.7+R,(3.5+R)*z],[3.4,(5.6+R)*z],[6.4,(7.4+R)*z],[9.5,(8.4+R)*z]],.11,.045,L),w([[4.6,(4.5+R)*z],[5.6,(3.3+R*.6)*z],[6,(2+R*.6)*z]],.07,.03,L),w([[2.6+R,(3.95+R)*z],[3.2+R,2.7*z],[3.35+R*.5,1.7*z]],.06,.03,L),w([[0,.2*z],[-.9-R,1.5*z],[-3-R,(3.2+R)*z],[-6,(5.2+R)*z],[-9,(6.6+R)*z]],.14,.05,L),w([[-3-R,(3.2+R)*z],[-5.4,(2.5+R)*z],[-8.4,(2.3+R)*z]],.09,.04,L);let m=new we(Tn([[0,-62],[.055,-62],[.055,58],[0,58]],0,2*re,8),kd(i,{...a,barwa:"#A995D6"}));m.renderOrder=0,n.add(m);let v=e.map(C=>{let L=new we(new Ni(1,1),new be({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float k; varying vec2 u; void main(){ float r = length(u), sz = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5; gl_FragColor = vec4(.27, .17, .50, max(0., .24 * k * pow(max(0., 1. - r), 1.7) + sz * .009 * step(r, .98))); }"}));return L.rotation.x=-re/2,L.renderOrder=-1,i.sc.add(L),L});i.sc.add(n);let I={G:n,W:e,os:m,pion:!1,SR:{rogowka:11,teczowka:8.5,rzeskowe:6.2,soczewka:6.6,szkliste:0,siatkowka:-4,naczyniowka:-4,twardowka:-3,nerw:-18},uloz(C){I.pion=C,n.rotation.set(C?-re/2:0,C?0:re/2,0),s.rotation.z=C?2.05:0,v.forEach(L=>L.visible=!C)},krawedz(C,L,R=Vc){let z=new G(C*Math.sin(L)*Math.cos(R),C*Math.sin(L)*Math.sin(R),C*Math.cos(L));return n.updateMatrixWorld(!0),s.localToWorld(z),[z.x,-z.z,z.y]},miejsce(C,L){let R=I.SR[C.id]+C.g.position.z;return I.pion?[C.r*L,0,R]:[R,0,C.r*L]},rozloz(C){for(let[L,R]of e.entries()){R.g.position.z=R.rozsun*C;let z=v[L],P=I.SR[R.id]+R.g.position.z,N=["rogowka","teczowka","soczewka","rzeskowe"].includes(R.id)?.55:1.25;z.position.set(P,-17,1.5),z.scale.set((R.id==="nerw"?17:R.r*2*N)+5,R.r*2.1+4,1),z.material.uniforms.k.value=.35+.65*C}m.material.uniforms.kr.value=C,m.visible=C>.06,m.material.transparent=!0,i.odrysuj()}};return I.uloz(!1),I}var Sr={rogowka:["Rog\xF3wka","cornea","b\u0142ona w\u0142\xF3knista, cz\u0119\u015B\u0107 przednia",["przezroczysta, wprawiona w tward\xF3wk\u0119 jak szkie\u0142ko zegarka","po\u015Brodku ok. 0,6 mm, na obwodzie 1 mm","\u0142amie \u015Bwiat\u0142o mocniej ni\u017C soczewka","nie ma w\u0142asnych naczy\u0144, jest obficie unerwiona"],"509\u2013512"],teczowka:["T\u0119cz\xF3wka","iris","b\u0142ona naczyniowa",["po\u015Brodku otw\xF3r \u2013 \u017Arenica"],"515\u2013524"],rzeskowe:["Cia\u0142o rz\u0119skowe","corpus ciliare","b\u0142ona naczyniowa",["wyrostki rz\u0119skowe tworz\u0105 wieniec rz\u0119skowy","zawiera mi\u0119sie\u0144 rz\u0119skowy"],"515\u2013524"],soczewka:["Soczewka","lens","zawarto\u015B\u0107 ga\u0142ki",["torebka, kora i j\u0105dro","podwieszona na obw\xF3dce rz\u0119skowej"],"544\u2013551"],szkliste:["Cia\u0142o szkliste","corpus vitreum","zawarto\u015B\u0107 ga\u0142ki",["z przodu ma d\xF3\u0142, w kt\xF3rym le\u017Cy soczewka"],"551\u2013557"],siatkowka:["Siatk\xF3wka","retina","b\u0142ona wewn\u0119trzna, nerwowa",["w\u0142\xF3kna nerwu wzrokowego i elementy \u015Bwiat\u0142oczu\u0142e \u2013 czopki i pr\u0119ciki","plamka \u017C\xF3\u0142ta z do\u0142kiem \u015Brodkowym","tarcza nerwu wzrokowego"],"509, 524\u2013541"],naczyniowka:["Naczyni\xF3wka","choroidea","b\u0142ona naczyniowa",["\u015Brodkowa warstwa \u015Bciany: naczynia i barwnik"],"515\u2013520"],twardowka:["Tward\xF3wka","sclera","b\u0142ona w\u0142\xF3knista, cz\u0119\u015B\u0107 tylna",["nieprzezroczysta, bia\u0142a, kszta\u0142t kuli o \u015Brednicy ok. 24 mm","przyczepiaj\u0105 si\u0119 do niej mi\u0119\u015Bnie ga\u0142ki"],"509, 512\u2013514"],nerw:["Nerw wzrokowy","nervus opticus","droga do m\xF3zgowia",["\u0142\u0105czy ga\u0142k\u0119 oczn\u0105 z m\xF3zgiem"],"507"]},Gc=Sr,Dd=[["blona-w","b\u0142ona w\u0142\xF3knista","tunica fibrosa",11.62,1.33],["blona-n","b\u0142ona naczyniowa","tunica vasculosa",11,1.4],["blona-s","b\u0142ona nerwowa","tunica interna",10.56,1.47]],px=[["oko","Oko"],["ucho","Ucho"],["wech","W\u0119ch"],["kubek","Smak"],["skora","Sk\xF3ra"]],Hc="http://www.w3.org/2000/svg";async function Nd(i,{dane:t,motyw:e="dzien",wroc:n,uklad:s}){let r=q("div",{class:"warstwa scena-"+e}),o=q("div",{class:"warstwa plotno-host"}),a=e[0];r.append(q("div",{class:"podloga podloga-oka"}),o),i.append(r);let[c,l,h,f]=await Promise.all(["porcelana","zloto","ametyst","miesien"].map(R=>ws(`${t}matcap/${R}-${a}.webp`))),d=new mi(o,{motyw:e,mc:{porcelana:c,zloto:l,ametyst:h,miesien:f}}),p=Ld(d);d.kam.near=1;let g={k:1,wyb:null};d.kMin=1;let b=()=>d.w<700||d.h>d.w*1.15,y={az:31,el:17},u=q("div",{class:"podpisy"}),x=document.createElementNS(Hc,"svg");u.append(x),r.append(u);let S={},M=["rogowka","teczowka","rzeskowe","soczewka","szkliste","siatkowka","naczyniowka","twardowka","nerw"];for(let R of M){let z=q("button",{class:"podpis warstwa-oka",onclick:()=>v(g.wyb===R?null:R)},q("span",{},Gc[R][0].toLowerCase()),q("i",{lang:"la"},Gc[R][1])),P=document.createElementNS(Hc,"g");P.setAttribute("class","odn okolica"),P.innerHTML='<path class="t"/><path/><circle r="4"/>',x.append(P),u.append(z),S[R]={b:z,g:P}}function _(){let R=p.pion,z=g.k>.45;M.forEach((P,N)=>{let O=p.W.find(V=>V.id===P),U=N%2===0,j=d.rzut(...p.miejsce(O,R?U||g.wyb&&d.w>=700?-1:1:U?1:-1)),X=S[P],it=z&&(!g.wyb||g.wyb===P);if(X.b.classList.toggle("poza",!it),X.g.classList.toggle("poza",!it),!it)return;let $=X.b.offsetWidth,st=X.b.offsetHeight,pt;if(R){let V=d.w<700?10:60,ut=U||g.wyb&&d.w>=700,ct=ut?V:d.w-V-$;X.b.style.transform=`translate(${Math.round(ct)}px, ${Math.round(j[1]-st/2)}px)`,X.b.style.textAlign=ut?"left":"right",pt=`M${ut?ct+$+5:ct-5} ${j[1].toFixed(1)}H${j[0].toFixed(1)}`}else{let V=d.h*(U?.2:.785),ut=Math.max(10,Math.min(d.w-$-10-(g.wyb?340:0),j[0]-$/2));X.b.style.textAlign="",X.b.style.transform=`translate(${Math.round(ut)}px, ${Math.round(U?V-st:V)}px)`,pt=`M${j[0].toFixed(1)} ${U?V+4:V-3}V${j[1].toFixed(1)}`}for(let V of X.g.children)V.tagName==="path"?V.setAttribute("d",pt):(V.setAttribute("cx",j[0].toFixed(1)),V.setAttribute("cy",j[1].toFixed(1)))})}for(let[R,z,P]of Dd){let N=q("div",{class:"podpis warstwa-oka blona "+R},q("span",{},z),q("i",{lang:"la"},P)),O=document.createElementNS(Hc,"g");O.setAttribute("class","odn okolica"),O.innerHTML='<path class="t"/><path/><circle r="4"/>',x.append(O),u.append(N),S[R]={b:N,g:O}}function w(){let R=g.k<.12;Dd.forEach(([z,,,P,N],O)=>{let U=S[z];if(U.b.classList.toggle("poza",!R),U.g.classList.toggle("poza",!R),!R)return;let j=d.rzut(...p.krawedz(P,N)),X=U.b.offsetWidth,it=U.b.offsetHeight,$="";if(p.pion){U.b.style.textAlign="left",U.b.style.transform=`translate(${d.w<700?22:84}px, ${Math.round(d.h*(d.w<700?.715:.74)+O*(it+6))}px)`,U.g.classList.add("poza");return}else{let st=d.w*.775,pt=d.h*(.735-.092*O);U.b.style.textAlign="left",U.b.style.transform=`translate(${Math.round(st)}px, ${Math.round(pt-it/2)}px)`,$=`M${st-7} ${pt}H${st-26}L${j[0].toFixed(1)} ${j[1].toFixed(1)}`}for(let st of U.g.children)st.tagName==="path"?st.setAttribute("d",$):(st.setAttribute("cx",j[0].toFixed(1)),st.setAttribute("cy",j[1].toFixed(1)))})}d.sluch.push(_,w);let m=q("aside",{class:"karta mleko"});function v(R){g.wyb=R;for(let j of p.W)j.g.traverse(X=>{if(X.material&&X.material.uniforms){let it=R&&j.id!==R;X.material.uniforms.zgas.value=it?1:0,X.material.transparent=it||X.material.userData.szklo,X.material.depthWrite=!it&&!X.material.userData.szklo}else X.material&&(X.material.opacity=R&&j.id!==R?.15:.8)});let z=R&&d.w>=700&&!p.pion?-.13:0,P=d.prz.x,N=d.prz.y,O=R&&d.w<700?Math.max(0,Math.min(.5,N+(d.rzut(...p.miejsce(p.W.find(j=>j.id===R),0))[1]-d.h*.36)/d.h)):0,U=performance.now();if(d.anim.add(j=>{let X=Math.min(1,(j-U)/600),it=X*X*(3-2*X);return d.prz.x=P+(z-P)*it,d.prz.y=N+(O-N)*it,X<1}),R){let j=Gc[R];m.replaceChildren(q("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>v(null)},de("zamknij")),q("h2",{},j[0]),q("p",{class:"la",lang:"la"},j[1]),q("div",{class:"tresc"},q("p",{class:"opis"},j[2][0].toUpperCase()+j[2].slice(1)),q("ul",{class:"kropy"},j[3].map(X=>q("li",{},X))),q("p",{class:"zrodlo"},"t. V, s. "+j[4]))),m.classList.add("jest")}else m.classList.remove("jest");d.odrysuj()}let I=q("input",{type:"range",min:0,max:1e3,value:1e3,"aria-label":"Roz\u0142\xF3\u017C ga\u0142k\u0119 oczn\u0105",oninput:()=>C(I.value/1e3)});function C(R){g.k=R,I.value=R*1e3,I.style.setProperty("--k",R);let z=R*R*(3-2*R),P=b();p.uloz(P),p.rozloz(z);let N=P?Math.max(.62*d.h/d.w*1.05,1):Math.max(1,1.6*d.h/d.w),O=24*d.h/(.3527*d.w*(d.w<700?.74:.58));d.k.d=P?O+((d.w<700?455:405)-O)*z:(128+112*z)*N,P?Object.assign(d.k,{cx:0,cy:0,cz:d.w<700?-4+7.6*z:-4.5-.5*z}):Object.assign(d.k,{cx:-3.2-1.2*z,cy:0,cz:-.4}),d.odrysuj()}let L=()=>{Object.assign(d.k,b()?{az:0,el:24}:y),C(g.k)};return new ResizeObserver(()=>{o.offsetWidth&&L()}).observe(o),Ms(d,o,{klik:(R,z)=>{let P=null;for(let N of p.W){let O=d.rzut(...p.miejsce(N,0)),U=N.r/d.mmPx,j=Math.hypot((O[0]-R)*(p.pion?1:1.6),(O[1]-z)*(p.pion?1.6:1));j<Math.max(U,24)&&(!P||j/U<P[0])&&(P=[j/U,N.id])}v(P&&g.k>.45?P[1]:null)},dMin:90,dMax:900}),r.append(q("header",{class:"gora"},q("button",{class:"guzik sam szklo","aria-label":"Wr\xF3\u0107",onclick:n},de("wroc")),q("div",{class:"tryby szklo",role:"tablist"},q("button",{role:"tab","aria-selected":"false",onclick:s},"Uk\u0142ad nerwowy"),q("button",{role:"tab","aria-selected":"true"},"Zmys\u0142y")),q("span",{class:"rozporka"}),q("nav",{class:"zmysly","aria-label":"Zmys\u0142y"},px.map(([R,z],P)=>q("button",{"aria-current":P?null:"page","aria-label":z},q("i",{class:"medal m-"+R}),q("span",{},z))))),q("div",{class:"rozkladanie"},q("span",{},"z\u0142o\u017Cona"),I,q("span",{},"roz\u0142o\u017Cona")),m),L(),{el:r,S:d,O:p,wybierz:v,rozloz:C}}var Fd=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l").replace(/Ł/g,"l").toLowerCase(),mx=i=>i[0].toUpperCase()+i.slice(1),Ud=(i,t)=>`<svg class="znak" viewBox="0 0 26 26"><circle cx="13" cy="13" r="8" fill="${i}" stroke="${t}" stroke-width="1.4"/><circle cx="10.4" cy="10" r="2.4" fill="#fff" opacity=".75"/></svg>`,gx='<svg class="znak" viewBox="0 0 26 26"><path d="M3 18C9 18 10 8 23 8" fill="none" stroke="#9A640F" stroke-width="5" stroke-linecap="round"/><path d="M3 18C9 18 10 8 23 8" fill="none" stroke="#F1BE4C" stroke-width="3" stroke-linecap="round"/></svg>';function Od(i,{pozycje:t,wybierz:e}){let n=q("input",{type:"search",placeholder:"Polska albo \u0142aci\u0144ska nazwa","aria-label":"Szukaj",autocomplete:"off",spellcheck:"false",enterkeyhint:"search"}),s=q("div",{class:"wyniki"}),r=q("div",{class:"okno-szukania mleko",role:"dialog","aria-label":"Szukaj"},q("div",{class:"pole-szukania"},de("szukaj"),n,q("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>h()},de("zamknij"))),s),o=q("div",{class:"warstwa zaslona",hidden:!0,onclick:f=>f.target===o&&h()},r);i.append(o);let a=null,c=f=>q("button",{class:"wynik",html:f.rodzaj==="nerw"?gx:f.rodzaj==="mozg"?Ud(f.kolor||"#A98BDD","#5B3C92"):f.rodzaj==="oko"?Ud("#F2ECF9","#8E7BB5"):"",onclick:()=>{h(),e(f)}},f.rodzaj==="okolica"?de("postac"):f.rodzaj==="schemat"?de("schemat"):null,q("span",{},mx(f.pl),f.la?q("i",{lang:"la"},f.la):null));function l(){let f=Fd(n.value.trim()),d=[];if(f){let p=f.split(/\s+/),g=[];for(let b of a){let y=b.k||(b.k=Fd(b.pl+" "+(b.la||"")));p.every(u=>y.includes(u))&&g.push([(y.startsWith(f)?0:p.every(u=>(" "+y).includes(" "+u))?1:2)*100+(b.waga||0)*10+y.length*.05,b])}g.sort((b,y)=>b[0]-y[0]),g.length||d.push(q("p",{class:"nic-nie-ma"},"Nie ma takiej nazwy w atlasie. Spr\xF3buj samego pocz\u0105tku s\u0142owa, np. \u201Epromien\u201D.")),d.push(...g.slice(0,40).map(b=>c(b[1])))}else for(let[p,g]of[["Okolice","okolica"],["Schematy","schemat"]])d.push(q("h3",{},p),...a.filter(b=>b.rodzaj===g).map(c));s.replaceChildren(...d),s.scrollTop=0}n.addEventListener("input",l),o.addEventListener("keydown",f=>{f.key==="Escape"&&h(),f.key==="Enter"&&f.target===n&&s.querySelector(".wynik")?.click()});let h=()=>{o.classList.remove("jest"),setTimeout(()=>{o.hidden=!0},220)};return{el:o,otworz(){a||(a=t()),i.append(o),o.hidden=!1,n.value="",l(),o.getBoundingClientRect(),o.classList.add("jest"),innerWidth>=700&&n.focus()},zamknij:h,wpisz(f){n.value=f,l()}}}var Hi=84,Ar=6,Bd=i=>{let t=[0];for(let e=1;e<i.length;e++){let n=0;for(let s=0;s<i[e].length;s++)n+=(i[e][s]-i[e-1][s])**2;t.push(t[e-1]+Math.sqrt(n))}return t},Vd=(i,t,e)=>{let n=0,s=t.length-1;for(;s-n>1;){let o=n+s>>1;t[o]<=e?n=o:s=o}let r=Math.min(1,Math.max(0,(e-t[n])/(t[s]-t[n]||1)));return i[n].map((o,a)=>o+(i[s][a]-o)*r)};function Gd(i,t,e){let n=t.length*Hi*(Ar+1),s=m=>new Float32Array(n*m),r=s(3),o=s(3),a=s(2),c=s(2),l=s(4),h=s(3),f=s(3),d=s(3),p=[],g=0,b=new G,y=new G,u=new G,x=(m,v)=>{let I=m.length-1,C=v*I,L=Math.min(I-1,Math.floor(C));return m[L]+(m[L+1]-m[L])*(C-L)};for(let m of t){let v=Bd(m.P3),I=v[v.length-1],C=Bd(m.P2),L=C[C.length-1],R=[],z=[];for(let O=0;O<Hi;O++){let U=O/(Hi-1);R.push(new G(...Vd(m.P3,v,x(m.w3,U)*I))),z.push(Vd(m.P2,C,x(m.w2,U)*L))}let P=null,N=[m.ton.g,m.ton.b,m.ton.j].map(O=>{let U=new Ot(O).convertLinearToSRGB();return[U.r,U.g,U.b]});for(let O=0;O<Hi;O++){b.copy(R[Math.min(Hi-1,O+1)]).sub(R[Math.max(0,O-1)]),b.lengthSq()<1e-6&&b.set(0,0,-1),b.normalize(),P?y.copy(P):y.set(Math.abs(b.x)>.8?0:1,0,Math.abs(b.x)>.8?1:0),y.addScaledVector(b,-y.dot(b)).normalize(),P=y.clone(),u.crossVectors(b,y);let U=z[Math.max(0,O-1)],j=z[Math.min(Hi-1,O+1)],X=Math.hypot(j[0]-U[0],j[1]-U[1])||1,it=-(j[1]-U[1])/X,$=(j[0]-U[0])/X,st=m.przes,pt=R[O].x+(y.x*Math.cos(st[0])+u.x*Math.sin(st[0]))*st[1],V=R[O].y+(y.y*Math.cos(st[0])+u.y*Math.sin(st[0]))*st[1],ut=R[O].z+(y.z*Math.cos(st[0])+u.z*Math.sin(st[0]))*st[1];for(let ct=0;ct<=Ar;ct++){let ft=ct/Ar*Math.PI*2,ht=Math.cos(ft),vt=Math.sin(ft);if(r.set([pt,V,ut],g*3),o.set([y.x*ht+u.x*vt,y.y*ht+u.y*vt,y.z*ht+u.z*vt],g*3),a.set(z[O],g*2),c.set([it,$],g*2),l.set([m.r3,m.r2,ft,m.war*100+m.nr],g*4),h.set(N[0],g*3),f.set(N[1],g*3),d.set(N[2],g*3),O<Hi-1&&ct<Ar){let Gt=g,Et=g+Ar+1;p.push(Gt,Gt+1,Et,Gt+1,Et+1,Et)}g++}}}let S=new _e;for(let[m,v,I]of[["position",r,3],["nn",o,3],["c2",a,2],["n2",c,2],["rr",l,4],["kg",h,3],["kb",f,3],["kj",d,3]])S.setAttribute(m,new Yt(v,I));S.setIndex(p);let M=new be({side:2,uniforms:{...i.wsp,zloto:{value:i.mc.zloto},k:{value:0},ek:{value:new kt(i.w,i.h)},plan:{value:new G(1,0,0)}},vertexShader:`attribute vec3 nn, kg, kb, kj; attribute vec2 c2, n2; attribute vec4 rr; uniform float k, pxMm; uniform vec2 ek, rozm; uniform vec3 plan; varying vec3 vN, a1, a2, a3; varying float vB, vQ;
      void main(){ float op = fract(rr.w * .0731) * .28, q = clamp((k - op) / .72, 0., 1.); q = q * q * q * (q * (q * 6. - 15.) + 10.); vec4 p = modelViewMatrix * vec4(position, 1.); vec4 c = projectionMatrix * p; vec2 a = c.xy / c.w; float px = -p.z * pxMm * (rozm.x / ek.x); float r3 = max(rr.x / px, .8); vec3 n = normalize(normalMatrix * nn);
        vec2 s = plan.yz + c2 * plan.x, b = vec2(s.x / ek.x * 2. - 1., 1. - s.y / ek.y * 2.); float cs = cos(rr.z), sn = sin(rr.z); vec3 m = vec3(n2.x * cs, -n2.y * cs, sn); vN = normalize(mix(n, m, q)); vB = cs; vQ = q; a1 = kg; a2 = kb; a3 = kj;
        float r = mix(r3, rr.y * plan.x, q); vec2 o = mix(a, b, q) + vN.xy * r * 2. / ek; float z2 = .3 - rr.w * .0009 - (sn > 0. ? .0003 : 0.); gl_Position = vec4(o, mix(c.z / c.w - vN.z * .0006, z2, smoothstep(.1, .5, q)), 1.); }`,fragmentShader:"uniform sampler2D zloto; varying vec3 vN, a1, a2, a3; varying float vB, vQ; void main(){ vec3 n = normalize(vN); vec3 z = texture2D(zloto, n.xy * .49 + .5).rgb; z *= mix(1., .62, pow(1. - abs(n.z), 2.4)); float b = abs(vB); vec3 s = mix(a1, a2, smoothstep(.68, .84, b)); s = mix(s, a3, .8 * (1. - smoothstep(.16, .30, abs(vB + .24)))); gl_FragColor = vec4(mix(z, s, smoothstep(.35, .95, vQ)), 1.); }"}),_=new we(S,M);_.frustumCulled=!1,_.renderOrder=30,i.root.add(_);let w=()=>{let m=e.getScreenCTM(),v=i.el.getBoundingClientRect();m&&M.uniforms.plan.value.set(m.a,m.e-v.left,m.f-v.top),M.uniforms.ek.value.set(i.w,i.h)};return{s:_,m:M,ustaw(m){w(),M.uniforms.k.value=m,i.odrysuj()},usun(){i.root.remove(_),S.dispose(),M.dispose(),i.odrysuj()}}}var yx={C5:1490,C6:1473,C7:1458,C8:1448,Th1:1435},Hd={pg:"sr-pien-g",ps:"sr-pien-s",pd:"sr-pien-d",pgp:"sr-cz-pg",psp:"sr-cz-ps",pdp:"sr-cz-pd",pgt:"sr-cz-tg",pst:"sr-cz-ts",pdt:"sr-cz-td",pt:"sr-pecz-t",ms:"n-mskorny",po:"n-posrodkowy",prom:"n-promieniowy",pach:"n-pachowy",lok:"n-lokciowy",skp:"n-sk-prz-przed",skr:"n-sk-prz-ram",nadl:"n-nadlop",podob:"n-podobojcz",grzb:"n-grzb-lop",dlugi:"n-piers-dl",pb:"n-piers-b",pp:"n-piers-p",podl:"n-podlop-g",pgrz:"n-piers-grzb"},Wd=i=>getComputedStyle(document.documentElement).getPropertyValue(i).trim(),xx={z1:"#FFF6D8",z2:"#FFE9AE",z3:"#FBD58C",z4:"#ECB56C",z5:"#DDA270"};function _x(i){let t=new Bn({classList:{toggle(){}}},{szer:5.4,przerwa:.3,odcinki:kc(),nici:Rc()}),e=[],n=o=>i.e.find(a=>a.i===o&&a.s==="L"&&!a.gal),s=o=>i.e.find(a=>a.i==="sr-korzenie"&&a.s==="L"&&Math.abs(i.P[a.o*3+2]-yx[o])<4&&i.P[a.o*3]<20),r=o=>Array.from({length:o.n},(a,c)=>[i.P[(o.o+c)*3],i.P[(o.o+c)*3+1],i.P[(o.o+c)*3+2]]);return t.o.nici.forEach((o,a)=>{let c=[],l=[0],h=[0],f=()=>{let y=0;for(let u=1;u<c.length;u++)y+=Math.hypot(c[u][0]-c[u-1][0],c[u][1]-c[u-1][1],c[u][2]-c[u-1][2]);return y},d=2;o.droga.forEach((y,u)=>{let x=u===0?s(o.korzen):Hd[y]&&n(Hd[y]);if(!x)return;let S=r(x);if(u===o.droga.length-1){let M=0,_=1;for(;_<S.length&&M<330;)M+=Math.hypot(S[_][0]-S[_-1][0],S[_][1]-S[_-1][1],S[_][2]-S[_-1][2]),_++;S=S.slice(0,_)}if(c.length>2){let M=1e9,_=c.length-1;for(let w=Math.max(1,c.length-30);w<c.length;w++){let m=Math.hypot(c[w][0]-S[0][0],c[w][1]-S[0][1],c[w][2]-S[0][2]);m<M&&(M=m,_=w)}M<40&&(c.length=_,l[l.length-1]=f())}c.push(...S),d=Math.max(1.2,x.r[0]),u<o.droga.length-1&&(l.push(f()),h.push(o.S[o.znacz[y][1]]/o.dl))});for(let y=0;y<4;y++)for(let u=1;u<c.length-1;u++)c[u]=c[u].map((x,S)=>(c[u-1][S]+2*x+c[u+1][S])/4);let p=f();for(let y=0;y<l.length;y++)l[y]/=p;l.push(1),h.push(1);let g=o.cel,b=t.o.nici.filter(y=>y.cel===g).length;e.push({P3:c,w3:l,P2:o.P,w2:h,r3:.82,r2:(5.4+.5)/2,przes:[a*2.39996,1.35*Math.sqrt((a%b+.4)/b)],ton:{g:Wd("--"+o.ton),b:Wd("--"+o.ton+"b"),j:xx[o.ton]},war:o.war||0,nr:a})}),e}var Qa=(i,t,e)=>Gd(i,_x(t),e);async function Xd(i,{dane:t="dane/",motyw:e="dzien"}={}){let n={},s={E:n},r=null,o=!1,a=matchMedia("(prefers-reduced-motion: reduce)").matches,c=(M,_=!0)=>{let w=n[M];w&&(w.el.style.visibility=_?"":"hidden")};async function l(M,_){if(r===M){_&&_(n[M]);return}let w=r;r=M,n[M]||await h(M);let m=n[M].el;i.append(m),c(M),m.style.transition="none",m.style.opacity=0,_&&_(n[M]),m.getBoundingClientRect(),m.style.transition="opacity .32s",m.style.opacity=1,setTimeout(()=>{if(!o)for(let v in n)v!==r&&c(v,!1)},340),location.hash=M}async function h(M){let _=()=>l("postac"),w={dane:t,motyw:e,wroc:_,szukaj:()=>y.otworz(),naPostaci:m=>b(M,m)};M==="postac"&&(n.postac=await fd(i,{...w,schemat:g,zmysly:()=>l("oko"),mozg:()=>l("mozgowie"),wroc:()=>{n.postac.st.wyb?n.postac.wybierz(null):location.pathname.includes("/atlas-wzor/")&&(location.href="../index.html#atlas")}})),M==="splot"&&(n.splot=xd(i,w)),M==="vii"&&(n.vii=vd(i,w)),M==="droga"&&(n.droga=Ed(i,w)),M==="spis"&&(n.spis=Cd(i,{...w,otworz:m=>l(m)})),M==="mozgowie"&&(n.mozgowie=await zd(i,{...w,droga:()=>l("droga")})),M==="oko"&&(n.oko=await Nd(i,{...w,uklad:()=>l("postac")}))}let f=M=>new Promise(_=>setTimeout(_,M)),d={ms:"n-mskorny",pach:"n-pachowy",prom:"n-promieniowy",po:"n-posrodkowy",lok:"n-lokciowy",skp:"n-sk-prz-przed",skr:"n-sk-prz-ram",grzb:"n-grzb-lop",podob:"n-podobojcz",nadl:"n-nadlop",dlugi:"n-piers-dl",pb:"n-piers-b",pp:"n-piers-p",podl:"n-podlop-g",pgrz:"n-piers-grzb"},p=(M,_,w)=>new Promise(m=>{let v=performance.now(),I=C=>{let L=Math.min(1,(C-v)/_);return w(L),L>=1&&m(),L<1};M.anim.add(I),M.odrysuj()});async function g(M,_){if(M!=="splot"||a){await l(M==="splot"?"splot":M,L=>M==="splot"&&_&&setTimeout(()=>L.pokaz("cel",_),60));return}if(o)return;o=!0;let w=n.postac,m=w.S;n.splot||await h("splot"),c("splot",!1),await w.doRozwiniecia();let v=Qa(m,w.D,n.splot.svg);v.ustaw(0),w.znikaj(!0),await p(m,2100,C=>{w.cialo(1-Math.min(1,C*2.2)),v.ustaw(C)});let I=n.splot.el;i.append(I),n.splot.pokaz(null),I.style.transition="none",I.style.opacity=0,c("splot"),I.getBoundingClientRect(),I.style.transition="opacity .3s",I.style.opacity=1,await f(330),c("postac",!1),v.usun(),r="splot",location.hash="splot",o=!1,_&&n.splot.pokaz("cel",_)}async function b(M,_){if(M!=="splot"||a||!n.postac){await l("postac",C=>{M==="vii"?(C.okolica("glowa",0),C.wybierz("n7",{lot:!1})):_&&d[_]&&(C.okolica("splot-ramienny",0),C.wybierz(d[_],{lot:!1}))});return}if(o)return;o=!0;let w=n.postac,m=w.S;n.splot.pokaz(null),await f(360),c("postac"),await w.doRozwiniecia(!0);let v=Qa(m,w.D,n.splot.svg);w.znikaj(!0),w.cialo(0),v.ustaw(1),await f(60);let I=n.splot.el;i.insertBefore(w.el,I),I.style.transition="opacity .25s",I.style.opacity=0,await f(260),c("splot",!1),await p(m,1900,C=>{v.ustaw(1-C),w.cialo(Math.max(0,C*2-1))}),v.usun(),w.znikaj(!1),r="postac",location.hash="postac",o=!1,_&&d[_]?w.wybierz(d[_],{lot:!1}):w.napisy()}let y=Od(i,{pozycje:()=>{let M=[],_=new Set;for(let w in ke)w!=="calosc"&&M.push({rodzaj:"okolica",id:w,pl:ke[w].n,la:ke[w].la,waga:-1});for(let[w,m,v]of[["splot","Splot ramienny","plexus brachialis"],["vii","Nerw twarzowy","nervus facialis"],["droga","Droga korowo-rdzeniowa","tractus corticospinalis"]])M.push({rodzaj:"schemat",id:w,pl:m,la:v,waga:1});if(n.postac){let w=new Set(n.postac.D.e.map(m=>m.i));for(let[m,[v,I,,C]]of Object.entries(n.postac.D.nazwy))_.has(v)||!w.has(m)||(_.add(v),M.push({rodzaj:"nerw",id:m,pl:v,la:I,waga:C-1}))}for(let w in Mr)M.push({rodzaj:"mozg",id:w,pl:Mr[w][0],la:Mr[w][1]});for(let w in Sr)M.push({rodzaj:"oko",id:w,pl:Sr[w][0],la:Sr[w][1],waga:1});return M},wybierz:M=>M.rodzaj==="schemat"?l(M.id):M.rodzaj==="oko"?l("oko",_=>{_.rozloz(1),_.wybierz(M.id)}):M.rodzaj==="mozg"?l("mozgowie",_=>{_.ustaw(M.id[0]==="k"?0:1),_.wybierz(M.id)}):M.id==="mozgowie"?l("mozgowie"):l("postac",_=>M.rodzaj==="okolica"?_.okolica(M.id):_.wybierz(M.id))}),u=null;async function x(M){let _=n.postac,w=_.S;n.splot||await h("splot"),c("splot",!1),u||(await _.doRozwiniecia(!0),u=Qa(w,_.D,n.splot.svg),_.znikaj(!0)),_.cialo(1-Math.min(1,M*2.2)),u.ustaw(M),w.rysuj()}Object.assign(s,{okno:y,pokaz:l,naSchemat:g,naPostac:b,kadrRozwijania:x}),Object.defineProperty(s,"akt",{get:()=>r});let S=location.hash.slice(1);return await l(["splot","vii","droga","spis","mozgowie","oko"].includes(S)?S:"postac"),r==="postac"&&!a&&!new URLSearchParams(location.search).has("bez")&&n.postac.wzrost(),s}var jd=document.getElementById("atlas"),Wc=jd.querySelector(".wczytanie"),vx=new URLSearchParams(location.search);Xd(jd,{dane:"dane/",motyw:vx.get("m")||"dzien"}).then(async i=>{window.A=i,Wc&&(Wc.style.opacity=0,setTimeout(()=>Wc.remove(),450)),i.E.postac&&await i.E.postac.pozniej,await document.fonts.ready,setTimeout(()=>window.gotowe=1,200)});})();
