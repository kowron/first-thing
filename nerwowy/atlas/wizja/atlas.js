/* Wzorzec atlasu układu nerwowego. three.js (MIT). Modele: patrz dane/LICENCJE.md */
(()=>{var Rh=0,kl=1,kh=2;var nr=1,Ph=2,fs=3,un=0,$e=1,dn=2,Ln=0,ci=1,Pl=2,Il=3,Ll=4,Ih=5;var Ii=100,Lh=101,Dh=102,Nh=103,Fh=104,Uh=200,Oh=201,Bh=202,Vh=203,Dl=204,Nl=205,Gh=206,Hh=207,Wh=208,Xh=209,jh=210,qh=211,$h=212,Yh=213,Zh=214,eo=0,no=1,io=2,ns=3,so=4,ro=5,is=6,oo=7,Fl=0,Kh=1,Jh=2,Dn=0,Ul=1,Ol=2,Bl=3,Vl=4,Gl=5,Hl=6,Wl=7;var Xl=300,Yn=301,hi=302,ir=303,sr=304,ao=1e3,zn=1001,lo=1002,ce=1003,Go=1004;var jl=1005;var De=1006,Qh=1007;var Li=1008;var on=1009,ql=1010,$l=1011,ps=1012,Ho=1013,an=1014,Ge=1015,wn=1016,Wo=1017,Xo=1018,Di=1020,Yl=35902,Zl=35899,Kl=1021,Jl=1022,Ye=1023,kn=1026,Nn=1027,Ql=1028,jo=1029,ui=1030,qo=1031;var $o=1033,rr=33776,or=33777,ar=33778,lr=33779,Yo=35840,Zo=35841,Ko=35842,Jo=35843,Qo=36196,ta=37492,ea=37496,na=37488,ia=37489,cr=37490,sa=37491,ra=37808,oa=37809,aa=37810,la=37811,ca=37812,ha=37813,ua=37814,da=37815,fa=37816,pa=37817,ma=37818,ga=37819,ya=37820,xa=37821,_a=36492,va=36494,wa=36495,Ma=36283,ba=36284,hr=36285,Sa=36286;var Fs=2300,co=2301,Jr=2302,Al=2303,Tl=2400,El=2401,Cl=2402;var tu=3200;var tc=0,eu=1,Mn="",sn="srgb",Ci="srgb-linear",Us="linear",ie="srgb";var Qr=7680;var nu=519,iu=512,su=513,ru=514,ec=515,ou=516,au=517,nc=518,ic=519,lu=35044;var sc="300 es",cn=2e3,Os=2001;function Zd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kd.Float16Array=Float16Array);function Jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cu(){let i=ss("canvas");return i.style.display="block",i}var Jc={},rs=null;function rc(...i){let t="THREE."+i.shift();rs?rs("log",t,...i):console.log(t,...i)}function hu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=hu(i);let t="THREE."+i.shift();if(rs)rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Bt(...i){i=hu(i);let t="THREE."+i.shift();if(rs)rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Rn(...i){let t=i.join(" ");t in Jc||(Jc[t]=!0,Ut(...i))}function uu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var du={[eo]:eo,[io]:is,[so]:so,[ns]:ro,[no]:no,[is]:io,[oo]:oo,[ro]:ns},Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ja=Math.PI/180,ho=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Qd(i,t){return(i%t+t)%t}function Qa(i,t,e){return(1-e)*i+e*t}function Aa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],m=r[o+1],g=r[o+2],b=r[o+3];if(f!==b||c!==d||l!==m||h!==g){let y=c*d+l*m+h*g+f*b;y<0&&(d=-d,m=-m,g=-g,b=-b,y=-y);let u=1-a;if(y<.9995){let x=Math.acos(y),S=Math.sin(x);u=Math.sin(u*x)/S,a=Math.sin(a*x)/S,c=c*u+d*a,l=l*u+m*a,h=h*u+g*a,f=f*u+b*a}else{c=c*u+d*a,l=l*u+m*a,h=h*u+g*a,f=f*u+b*a;let x=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=x,l*=x,h*=x,f*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*m-l*d,t[e+1]=c*g+h*d+l*f-a*m,t[e+2]=l*g+h*m+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*m*g,this._y=l*m*f-d*h*g,this._z=l*h*g+d*m*f,this._w=l*h*f-d*m*g;break;case"YXZ":this._x=d*h*f+l*m*g,this._y=l*m*f-d*h*g,this._z=l*h*g-d*m*f,this._w=l*h*f+d*m*g;break;case"ZXY":this._x=d*h*f-l*m*g,this._y=l*m*f+d*h*g,this._z=l*h*g+d*m*f,this._w=l*h*f-d*m*g;break;case"ZYX":this._x=d*h*f-l*m*g,this._y=l*m*f+d*h*g,this._z=l*h*g-d*m*f,this._w=l*h*f+d*m*g;break;case"YZX":this._x=d*h*f+l*m*g,this._y=l*m*f+d*h*g,this._z=l*h*g-d*m*f,this._w=l*h*f-d*m*g;break;case"XZY":this._x=d*h*f-l*m*g,this._y=l*m*f-d*h*g,this._z=l*h*g+d*m*f,this._w=l*h*f+d*m*g;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new H,Qc=new In,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],m=n[5],g=n[8],b=s[0],y=s[3],u=s[6],x=s[1],S=s[4],M=s[7],_=s[2],v=s[5],p=s[8];return r[0]=o*b+a*x+c*_,r[3]=o*y+a*S+c*v,r[6]=o*u+a*M+c*p,r[1]=l*b+h*x+f*_,r[4]=l*y+h*S+f*v,r[7]=l*u+h*M+f*p,r[2]=d*b+m*x+g*_,r[5]=d*y+m*S+g*v,r[8]=d*u+m*M+g*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,m=l*r-o*c,g=e*f+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=f*b,t[1]=(s*l-h*n)*b,t[2]=(a*n-s*o)*b,t[3]=d*b,t[4]=(h*e-s*c)*b,t[5]=(s*r-a*e)*b,t[6]=m*b,t[7]=(n*c-l*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(t,e)),this}rotate(t){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-t)),this}translate(t,e){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},el=new Ht,th=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nf(){let i={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ie&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ie&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mn?Us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ci]:{primaries:t,whitePoint:n,transfer:Us,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var Kt=nf();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vi,uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vi===void 0&&(Vi=ss("canvas")),Vi.width=t.width,Vi.height=t.height;let s=Vi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ss("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sf=0,os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var rf=0,il=new H,qe=class i extends Pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,r=De,o=Li,a=Ye,c=on,l=i.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=ur(),this.name="",this.source=new os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ao:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ao:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Xl;qe.DEFAULT_ANISOTROPY=1;var pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],m=c[5],g=c[9],b=c[2],y=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-b)<.01&&Math.abs(g-y)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+b)<.1&&Math.abs(g+y)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(m+1)/2,_=(u+1)/2,v=(h+d)/4,p=(f+b)/4,w=(g+y)/4;return S>M&&S>_?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=v/n,r=p/n):M>_?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=w/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=p/r,s=w/r),this.set(n,s,r,e),this}let x=Math.sqrt((y-g)*(y-g)+(f-b)*(f-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(y-g)/x,this.y=(f-b)/x,this.z=(d-h)/x,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fo=class extends Pn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new os(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ne=class extends fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Bs=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ce,this.minFilter=ce,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var po=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ce,this.minFilter=ce,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,f,d,m,g,b,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,d,m,g,b,y)}set(t,e,n,s,r,o,a,c,l,h,f,d,m,g,b,y){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=g,u[11]=b,u[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),o=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*f,g=a*h,b=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=d-b*l,e[9]=-a*c,e[2]=b-d*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,m=c*f,g=l*h,b=l*f;e[0]=d+b*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=b+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,m=c*f,g=l*h,b=l*f;e[0]=d-b*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=b-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,m=o*f,g=a*h,b=a*f;e[0]=c*h,e[4]=g*l-m,e[8]=d*l+b,e[1]=c*f,e[5]=b*l+d,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,m=o*l,g=a*c,b=a*l;e[0]=c*h,e[4]=b-d*f,e[8]=g*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+g,e[10]=d-b*f}else if(t.order==="XZY"){let d=o*c,m=o*l,g=a*c,b=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+b,e[5]=o*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*h,e[10]=b*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(of,t,af)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Jn.crossVectors(n,en),Jn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Jn.crossVectors(n,en)),Jn.normalize(),Ar.crossVectors(en,Jn),s[0]=Jn.x,s[4]=Ar.x,s[8]=en.x,s[1]=Jn.y,s[5]=Ar.y,s[9]=en.y,s[2]=Jn.z,s[6]=Ar.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],m=n[13],g=n[2],b=n[6],y=n[10],u=n[14],x=n[3],S=n[7],M=n[11],_=n[15],v=s[0],p=s[4],w=s[8],L=s[12],E=s[1],D=s[5],R=s[9],z=s[13],I=s[2],F=s[6],O=s[10],U=s[14],q=s[3],j=s[7],it=s[11],Y=s[15];return r[0]=o*v+a*E+c*I+l*q,r[4]=o*p+a*D+c*F+l*j,r[8]=o*w+a*R+c*O+l*it,r[12]=o*L+a*z+c*U+l*Y,r[1]=h*v+f*E+d*I+m*q,r[5]=h*p+f*D+d*F+m*j,r[9]=h*w+f*R+d*O+m*it,r[13]=h*L+f*z+d*U+m*Y,r[2]=g*v+b*E+y*I+u*q,r[6]=g*p+b*D+y*F+u*j,r[10]=g*w+b*R+y*O+u*it,r[14]=g*L+b*z+y*U+u*Y,r[3]=x*v+S*E+M*I+_*q,r[7]=x*p+S*D+M*F+_*j,r[11]=x*w+S*R+M*O+_*it,r[15]=x*L+S*z+M*U+_*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],m=t[14],g=t[3],b=t[7],y=t[11],u=t[15],x=c*m-l*d,S=a*m-l*f,M=a*d-c*f,_=o*m-l*h,v=o*d-c*h,p=o*f-a*h;return e*(b*x-y*S+u*M)-n*(g*x-y*_+u*v)+s*(g*S-b*_+u*p)-r*(g*M-b*v+y*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],m=t[11],g=t[12],b=t[13],y=t[14],u=t[15],x=e*a-n*o,S=e*c-s*o,M=e*l-r*o,_=n*c-s*a,v=n*l-r*a,p=s*l-r*c,w=h*b-f*g,L=h*y-d*g,E=h*u-m*g,D=f*y-d*b,R=f*u-m*b,z=d*u-m*y,I=x*z-S*R+M*D+_*E-v*L+p*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return t[0]=(a*z-c*R+l*D)*F,t[1]=(s*R-n*z-r*D)*F,t[2]=(b*p-y*v+u*_)*F,t[3]=(d*v-f*p-m*_)*F,t[4]=(c*E-o*z-l*L)*F,t[5]=(e*z-s*E+r*L)*F,t[6]=(y*M-g*p-u*S)*F,t[7]=(h*p-d*M+m*S)*F,t[8]=(o*R-a*E+l*w)*F,t[9]=(n*E-e*R-r*w)*F,t[10]=(g*v-b*M+u*x)*F,t[11]=(f*M-h*v-m*x)*F,t[12]=(a*L-o*D-c*w)*F,t[13]=(e*D-n*L+s*w)*F,t[14]=(b*S-g*_-y*x)*F,t[15]=(h*_-f*S+d*x)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,m=r*h,g=r*f,b=o*h,y=o*f,u=a*f,x=c*l,S=c*h,M=c*f,_=n.x,v=n.y,p=n.z;return s[0]=(1-(b+u))*_,s[1]=(m+M)*_,s[2]=(g-S)*_,s[3]=0,s[4]=(m-M)*v,s[5]=(1-(d+u))*v,s[6]=(y+x)*v,s[7]=0,s[8]=(g+S)*p,s[9]=(y-x)*p,s[10]=(1-(d+b))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Gi.set(s[0],s[1],s[2]).length(),a=Gi.set(s[4],s[5],s[6]).length(),c=Gi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pn.copy(this);let l=1/o,h=1/a,f=1/c;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=f,pn.elements[9]*=f,pn.elements[10]*=f,e.setFromRotationMatrix(pn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=cn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),g,b;if(c)g=r/(o-r),b=o*r/(o-r);else if(a===cn)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Os)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=cn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),g,b;if(c)g=1/(o-r),b=o/(o-r);else if(a===cn)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===Os)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gi=new H,pn=new ye,of=new H(0,0,0),af=new H(1,1,1),Jn=new H,Ar=new H,en=new H,nh=new ye,ih=new In,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ih.setFromEuler(this),this.setFromQuaternion(ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lf=0,sh=new H,Hi=new In,Hn=new ye,Tr=new H,Rs=new H,cf=new H,hf=new In,rh=new H(1,0,0),oh=new H(0,1,0),ah=new H(0,0,1),lh={type:"added"},uf={type:"removed"},Wi={type:"childadded",child:null},sl={type:"childremoved",child:null},rl=!0,ol=!0,_n=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new ni,n=new In,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Ht}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=rl,this.matrixWorldAutoUpdate=ol,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(rh,t)}rotateY(t){return this.rotateOnAxis(oh,t)}rotateZ(t){return this.rotateOnAxis(ah,t)}translateOnAxis(t,e){return sh.copy(t).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rh,t)}translateY(t){return this.translateOnAxis(oh,t)}translateZ(t){return this.translateOnAxis(ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tr.copy(t):Tr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Rs,Tr,this.up):Hn.lookAt(Tr,Rs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lh),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uf),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lh),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ol=t}};_n.DEFAULT_UP=new H(0,1,0);var Ie=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},df={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let b of t.hand.values()){let y=e.getJointPose(b,n),u=this._getHandJoint(l,b);y!==null&&(u.matrix.fromArray(y.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=y.radius),u.visible=y!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(df)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},bi={h:0,s:0,l:0};function al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Qd(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=al(o,r,t+1/3),this.g=al(o,r,t),this.b=al(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=fu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Kt.workingToColorSpace(Ve.copy(this),t),Math.round($t(Ve.r*255,0,255))*65536+Math.round($t(Ve.g*255,0,255))*256+Math.round($t(Ve.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=sn){Kt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mn),t.getHSL(bi),mn.s===0&&(mn.h=bi.h),bi.s===0&&(bi.h=mn.h);let n=Qa(mn.h,bi.h,e),s=Qa(mn.s,bi.s,e),r=Qa(mn.l,bi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Vt;Vt.NAMES=fu;var zi=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gn=new H,Wn=new H,ll=new H,Xn=new H,Xi=new H,ji=new H,ch=new H,cl=new H,hl=new H,ul=new H,dl=new pe,fl=new pe,pl=new pe,Gs=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Wn.subVectors(n,e),ll.subVectors(t,e);let o=gn.dot(gn),a=gn.dot(Wn),c=gn.dot(ll),l=Wn.dot(Wn),h=Wn.dot(ll),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return dl.setScalar(0),fl.setScalar(0),pl.setScalar(0),dl.fromBufferAttribute(t,e),fl.fromBufferAttribute(t,n),pl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dl,r.x),o.addScaledVector(fl,r.y),o.addScaledVector(pl,r.z),o}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Wn.subVectors(t,e),gn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),gn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Xi.subVectors(s,n),ji.subVectors(r,n),cl.subVectors(t,n);let c=Xi.dot(cl),l=ji.dot(cl);if(c<=0&&l<=0)return e.copy(n);hl.subVectors(t,s);let h=Xi.dot(hl),f=ji.dot(hl);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Xi,o);ul.subVectors(t,r);let m=Xi.dot(ul),g=ji.dot(ul);if(g>=0&&m<=g)return e.copy(r);let b=m*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ji,a);let y=h*g-m*f;if(y<=0&&f-h>=0&&m-g>=0)return ch.subVectors(r,s),a=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(ch,a);let u=1/(y+b+d);return o=b*u,a=d*u,e.copy(n).addScaledVector(Xi,o).addScaledVector(ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ii=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),Cr.subVectors(this.max,ks),qi.subVectors(t.a,ks),$i.subVectors(t.b,ks),Yi.subVectors(t.c,ks),!ml(ff,qi,$i,Yi,Cr)))return!1;Qn.subVectors($i,qi),ti.subVectors(Yi,$i),Si.subVectors(qi,Yi);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-Si.z,Si.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,Si.z,0,-Si.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-Si.y,Si.x,0];return ml(e,qi,$i,Yi,Cr)?(zr.crossVectors(Qn,ti),e=[zr.x,zr.y,zr.z],ml(e,qi,$i,Yi,Cr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},jn=[new H,new H,new H,new H,new H,new H,new H,new H],yn=new H,Er=new ii,qi=new H,$i=new H,Yi=new H,Qn=new H,ti=new H,Si=new H,ks=new H,Cr=new H,zr=new H,Ai=new H,ff=[1,0,0,0,1,0,0,0,1];function ml(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ai.fromArray(i,r);let a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),c=t.dot(Ai),l=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ae=new H,Rr=new kt,pf=0,Yt=class extends Pn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lu,this.updateRanges=[],this.gpuType=Ge,this.version=0,this._normalizationScale=t!==void 0?oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rr.fromBufferAttribute(this,e),Rr.applyMatrix3(t),this.setXY(e,Rr.x,Rr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ef(t,this.array)}};var Hs=class extends Yt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ws=class extends Yt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends Yt{constructor(t,e,n){super(new Float32Array(t),e,n)}},mf=new ii,Ps=new H,gl=new H,Ri=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);let e=Ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(gl)),this.expandByPoint(Ps.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gf=0,ln=new ye,yl=new _n,Zi=new H,nn=new ii,Is=new ii,En=new H,kr=new H,Pr=new H,xe=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zd(t)?Ws:Hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return yl.lookAt(t),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(kr.addVectors(this.boundingBox.min,nn.min),Pr.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(kr),this.boundingBox.expandByPoint(Pr)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Is.setFromBufferAttribute(a),this.morphTargetsRelative?(kr.addVectors(nn.min,Is.min),Pr.addVectors(nn.max,Is.max),nn.expandByPoint(kr),nn.expandByPoint(Pr)):(nn.expandByPoint(Is.min),nn.expandByPoint(Is.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)En.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(En));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)En.fromBufferAttribute(a,l),c&&(Zi.fromBufferAttribute(t,l),En.add(Zi)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new H,c[L]=new H;let h=new H,f=new H,d=new H,m=new kt,g=new kt,b=new kt,y=new H,u=new H;function x(L,E,D){l[L]=l[E]=l[D]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,D),m.fromBufferAttribute(r,L),g.fromBufferAttribute(r,E),b.fromBufferAttribute(r,D),f.sub(h),d.sub(h),g.sub(m),b.sub(m);let R=1/(g.x*b.y-b.x*g.y);isFinite(R)&&(y.copy(f).multiplyScalar(b.y).addScaledVector(d,-g.y).multiplyScalar(R),u.copy(d).multiplyScalar(g.x).addScaledVector(f,-b.x).multiplyScalar(R),a[L].add(y),a[E].add(y),a[D].add(y),c[L].add(u),c[E].add(u),c[D].add(u))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,E=S.length;L<E;++L){let D=S[L],R=D.start,z=D.count;for(let I=R,F=Math.min(t.count,R+z);I<F;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new H,_=new H,v=new H,p=new H;function w(L){v.fromBufferAttribute(s,L),p.copy(v);let E=a[L];M.copy(E),M.sub(v.multiplyScalar(v.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),_.crossVectors(p,E);let R=_.dot(c[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,R)}for(let L=0,E=n.count;L<E;++L)l[L]&&w(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,f=new H;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),b=t.getX(d+1),y=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,y),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,y),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),m=0,g=0;for(let b=0,y=c.length;b<y;b++){a.isInterleavedBufferAttribute?m=c[b]*a.data.stride+a.offset:m=c[b]*h;for(let u=0;u<h;u++)d[g++]=l[m++]}return new Yt(d,h,f)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],m=t(d,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xl=new H,yf=new H,xf=new Ht,xn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xl.subVectors(n,e).cross(yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xf.getNormalMatrix(t),s=this.coplanarPoint(xl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_f=0,si=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=ci,this.side=un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Nl,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qr,this.stencilZFail=Qr,this.stencilZPass=Qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qn=new H,_l=new H,Ir=new H,Lr=new H,Xs=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_l.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),Lr.copy(this.origin).sub(_l);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ir),a=Lr.dot(this.direction),c=-Lr.dot(Ir),l=Lr.lengthSq(),h=Math.abs(1-o*o),f,d,m,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let b=1/h;f*=b,d*=b,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_l).addScaledVector(Ir,d),m}intersectSphere(t,e){if(t.radius<0)return null;qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,m=t.z-o.z,g=e.x-o.x,b=e.y-o.y,y=e.z-o.z,u=n.x-o.x,x=n.y-o.y,S=n.z-o.z,M=Math.abs(c),_=Math.abs(l),v=Math.abs(h),p,w,L,E,D,R,z,I,F,O,U,q;if(M>=_&&M>=v?(L=c,R=f,F=g,q=u,c>=0?(p=l,w=h,E=d,D=m,z=b,I=y,O=x,U=S):(p=h,w=l,E=m,D=d,z=y,I=b,O=S,U=x)):_>=v?(L=l,R=d,F=b,q=x,l>=0?(p=h,w=c,E=m,D=f,z=y,I=g,O=S,U=u):(p=c,w=h,E=f,D=m,z=g,I=y,O=u,U=S)):(L=h,R=m,F=y,q=S,h>=0?(p=c,w=l,E=f,D=d,z=g,I=b,O=u,U=x):(p=l,w=c,E=d,D=f,z=b,I=g,O=x,U=u)),L===0)return null;let j=p/L,it=w/L,Y=1/L,nt=E-j*R,mt=D-it*R,G=z-j*F,ot=I-it*F,dt=O-j*q,ct=U-it*q,at=dt*ot-ct*G,bt=nt*ct-mt*dt,Wt=G*mt-ot*nt;if(s){if(at<0||bt<0||Wt<0)return null}else if((at<0||bt<0||Wt<0)&&(at>0||bt>0||Wt>0))return null;let St=at+bt+Wt;if(St===0)return null;let Ot=Y*(at*R+bt*F+Wt*q);return(St>0?Ot<0:Ot>0)?null:this.at(Ot/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mo=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hh=new ye,Ti=new Xs,Dr=new Ri,uh=new H,Nr=new H,Fr=new H,Ur=new H,dh=new H,fh=new H,ph=new H,Or=new kt,Br=new kt,Vr=new kt,vl=new pe,Gr=new pe,mh=new H,Hr=new H,ve=class extends _n{constructor(t=new xe,e=new mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Gr.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(vl.fromBufferAttribute(o[l],e),a?Gr.addScaledVector(vl,f):Gr.addScaledVector(vl.sub(n),f))}n.add(Gr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Dr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Dr,uh)===null||Ti.origin.distanceToSquared(uh)>(t.far-t.near)**2))&&(hh.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(hh),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let y=d[g],u=o[y.materialIndex],x=Math.max(y.start,m.start),S=Math.min(a.count,Math.min(y.start+y.count,m.start+m.count));for(let M=x,_=S;M<_;M+=3){let v=a.getX(M),p=a.getX(M+1),w=a.getX(M+2);s=Wr(this,u,t,n,l,h,f,v,p,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let y=g,u=b;y<u;y+=3){let x=a.getX(y),S=a.getX(y+1),M=a.getX(y+2);s=Wr(this,o,t,n,l,h,f,x,S,M),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let y=d[g],u=o[y.materialIndex],x=Math.max(y.start,m.start),S=Math.min(c.count,Math.min(y.start+y.count,m.start+m.count));for(let M=x,_=S;M<_;M+=3){let v=M,p=M+1,w=M+2;s=Wr(this,u,t,n,l,h,f,v,p,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let y=g,u=b;y<u;y+=3){let x=y,S=y+1,M=y+2;s=Wr(this,o,t,n,l,h,f,x,S,M),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function vf(i,t,e,n,s,r,o,a){let c;if(t.side===$e?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===un,a),c===null)return null;Hr.copy(a),Hr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Hr);return l<e.near||l>e.far?null:{distance:l,point:Hr.clone(),object:i}}function Wr(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Nr),i.getVertexAttribute("position",c,Fr),i.getVertexAttribute("position",l,Ur);let h=vf(i,t,e,n,Nr,Fr,Ur,mh);if(h){let f=new H;Gs.getBarycoord(mh,Nr,Fr,Ur,f),s&&(i.getVertexAttribute("uv",a,Or),i.getVertexAttribute("uv",c,Br),i.getVertexAttribute("uv",l,Vr),h.uv=new kt().addScaledVector(Or,f.x).addScaledVector(Br,f.y).addScaledVector(Vr,f.z)),r&&(i.getVertexAttribute("uv1",a,Or),i.getVertexAttribute("uv1",c,Br),i.getVertexAttribute("uv1",l,Vr),h.uv1=new kt().addScaledVector(Or,f.x).addScaledVector(Br,f.y).addScaledVector(Vr,f.z)),o&&(i.getVertexAttribute("normal",a,dh),i.getVertexAttribute("normal",c,fh),i.getVertexAttribute("normal",l,ph),h.normal=new H().addScaledVector(dh,f.x).addScaledVector(fh,f.y).addScaledVector(ph,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};Gs.getNormal(Nr,Fr,Ur,d.normal),h.face=d,h.barycoord=f}return h}var ri=class extends qe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ce,h=ce,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=new Ri,wf=new kt(.5,.5),Xr=new H,ki=class{constructor(t=new xn,e=new xn,n=new xn,s=new xn,r=new xn,o=new xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],m=r[7],g=r[8],b=r[9],y=r[10],u=r[11],x=r[12],S=r[13],M=r[14],_=r[15];if(s[0].setComponents(l-o,m-h,u-g,_-x).normalize(),s[1].setComponents(l+o,m+h,u+g,_+x).normalize(),s[2].setComponents(l+a,m+f,u+b,_+S).normalize(),s[3].setComponents(l-a,m-f,u-b,_-S).normalize(),n)s[4].setComponents(c,d,y,M).normalize(),s[5].setComponents(l-c,m-d,u-y,_-M).normalize();else if(s[4].setComponents(l-c,m-d,u-y,_-M).normalize(),e===cn)s[5].setComponents(l+c,m+d,u+y,_+M).normalize();else if(e===Os)s[5].setComponents(c,d,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);let e=wf.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gh=new ye,go=class i{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ls=class extends si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yo=new H,xo=new H,yh=new ye,Ls=new Xs,jr=new Ri,wl=new H,xh=new H,_o=class extends _n{constructor(t=new xe,e=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)yo.fromBufferAttribute(e,s-1),xo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=yo.distanceTo(xo);t.setAttribute("lineDistance",new Le(n,1))}else Ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;yh.copy(s).invert(),Ls.copy(t.ray).applyMatrix4(yh);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let b=m,y=g-1;b<y;b+=l){let u=h.getX(b),x=h.getX(b+1),S=qr(this,t,Ls,c,u,x,b);S&&e.push(S)}if(this.isLineLoop){let b=h.getX(g-1),y=h.getX(m),u=qr(this,t,Ls,c,b,y,g-1);u&&e.push(u)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let b=m,y=g-1;b<y;b+=l){let u=qr(this,t,Ls,c,b,b+1,b);u&&e.push(u)}if(this.isLineLoop){let b=qr(this,t,Ls,c,g-1,m,g-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qr(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(yo.fromBufferAttribute(a,s),xo.fromBufferAttribute(a,r),e.distanceSqToSegment(yo,xo,wl,xh)>n)return;wl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wl);if(!(l<t.near||l>t.far))return{distance:l,point:xh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var _h=new H,vh=new H,js=class extends _o{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_h.fromBufferAttribute(e,s),vh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_h.distanceTo(vh);t.setAttribute("lineDistance",new Le(n,1))}else Ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qs=class extends qe{constructor(t=[],e=Yn,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var vn=class extends qe{constructor(t,e,n=an,s,r,o,a=ce,c=ce,l,h=kn,f=1){if(h!==kn&&h!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$s=class extends vn{constructor(t,e=an,n=Yn,s,r,o=ce,a=ce,c,l=kn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ys=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cs=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(f,2));function g(b,y,u,x,S,M,_,v,p,w,L){let E=M/p,D=_/w,R=M/2,z=_/2,I=v/2,F=p+1,O=w+1,U=0,q=0,j=new H;for(let it=0;it<O;it++){let Y=it*D-z;for(let nt=0;nt<F;nt++){let mt=nt*E-R;j[b]=mt*x,j[y]=Y*S,j[u]=I,l.push(j.x,j.y,j.z),j[b]=0,j[y]=0,j[u]=v>0?1:-1,h.push(j.x,j.y,j.z),f.push(nt/p),f.push(1-it/w),U+=1}}for(let it=0;it<w;it++)for(let Y=0;Y<p;Y++){let nt=d+Y+F*it,mt=d+Y+F*(it+1),G=d+(Y+1)+F*(it+1),ot=d+(Y+1)+F*it;c.push(nt,mt,ot),c.push(mt,G,ot),q+=6}a.addGroup(m,q,L),m+=q,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new kt:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,c=new ye;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($t(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos($t(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zs=class extends hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*f+this.aX,l=d*f+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vo=class extends Zs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ac(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var wh=new H,Mh=new H,Ml=new ac,bl=new ac,Sl=new ac,hs=class extends hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Mh.subVectors(s[0],s[1]).add(s[0]),l=Mh);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),m),b=Math.pow(f.distanceToSquared(d),m),y=Math.pow(d.distanceToSquared(h),m);b<1e-4&&(b=1),g<1e-4&&(g=b),y<1e-4&&(y=b),Ml.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,b,y),bl.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,b,y),Sl.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,b,y)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),bl.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Sl.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Ml.calc(c),bl.calc(c),Sl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Mf(i,t){let e=1-i;return e*e*t}function bf(i,t){return 2*(1-i)*i*t}function Sf(i,t){return i*i*t}function Ds(i,t,e,n){return Mf(i,t)+bf(i,e)+Sf(i,n)}function Af(i,t){let e=1-i;return e*e*e*t}function Tf(i,t){let e=1-i;return 3*e*e*i*t}function Ef(i,t){return 3*(1-i)*i*i*t}function Cf(i,t){return i*i*i*t}function Ns(i,t,e,n,s){return Af(i,t)+Tf(i,e)+Ef(i,n)+Cf(i,s)}var wo=class extends hn{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(t,s.x,r.x,o.x,a.x),Ns(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mo=class extends hn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(t,s.x,r.x,o.x,a.x),Ns(t,s.y,r.y,o.y,a.y),Ns(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bo=class extends hn{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends hn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends hn{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ds(t,s.x,r.x,o.x),Ds(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ks=class extends hn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ds(t,s.x,r.x,o.x),Ds(t,s.y,r.y,o.y),Ds(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(bh(a,c.x,l.x,h.x,f.x),bh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},zf=Object.freeze({__proto__:null,ArcCurve:vo,CatmullRomCurve3:hs,CubicBezierCurve:wo,CubicBezierCurve3:Mo,EllipseCurve:Zs,LineCurve:bo,LineCurve3:So,QuadraticBezierCurve:Ao,QuadraticBezierCurve3:Ks,SplineCurve:To});var Pi=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,m=[],g=[],b=[],y=[];for(let u=0;u<h;u++){let x=u*d-o;for(let S=0;S<l;S++){let M=S*f-r;g.push(M,-x,0),b.push(0,0,1),y.push(S/a),y.push(1-u/c)}}for(let u=0;u<c;u++)for(let x=0;x<a;x++){let S=x+l*u,M=x+l*(u+1),_=x+1+l*(u+1),v=x+1+l*u;m.push(S,M,v),m.push(M,_,v)}this.setIndex(m),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(b,3)),this.setAttribute("uv",new Le(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Js=class i extends xe{constructor(t=new Ks(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new kt,h=new H,f=[],d=[],m=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(m,2));function b(){for(let S=0;S<e;S++)y(S);y(r===!1?e:0),x(),u()}function y(S){h=t.getPointAt(S/e,h);let M=o.normals[S],_=o.binormals[S];for(let v=0;v<=s;v++){let p=v/s*Math.PI*2,w=Math.sin(p),L=-Math.cos(p);c.x=L*M.x+w*_.x,c.y=L*M.y+w*_.y,c.z=L*M.z+w*_.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){let _=(s+1)*(S-1)+(M-1),v=(s+1)*S+(M-1),p=(s+1)*S+M,w=(s+1)*(S-1)+M;g.push(_,v,w),g.push(v,p,w)}}function x(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)l.x=S/e,l.y=M/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new zf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Sh(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Sh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function Sh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var pu={clone:Ni,merge:He},kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=Rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Eo=class extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Co=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zo=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ki(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $r(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ro=class extends oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case El:r=t,a=2*e-n;break;case Cl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case El:o=t,c=2*n-e;break;case Cl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),b=g*g,y=b*g,u=-d*y+2*d*b-d*g,x=(1+d)*y+(-1.5-2*d)*b+(-.5+d)*g+1,S=(-1-m)*y+(1.5+m)*b+.5*g,M=m*y-m*b;for(let _=0;_!==a;++_)r[_]=u*o[h+_]+x*o[l+_]+S*o[c+_]+M*o[f+_];return r}},ko=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},Po=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Io=class extends oi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),b=1-g;for(let y=0;y!==a;++y)r[y]=o[l+y]*b+o[c+y]*g;return r}let d=a*2,m=t-1;for(let g=0;g!==a;++g){let b=o[l+g],y=o[c+g],u=m*d+g*2,x=f[u],S=f[u+1],M=t*d+g*2,_=h[M],v=h[M+1],p=Lf(n,e,x,_,s);r[g]=mu(p,b,S,v,y)}return r}};function mu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function If(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Lf(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=mu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=If(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ki(e,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ki(t.times,Array),values:Ki(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$r(t.settings)&&(n.settings={inTangents:Ki(t.settings.inTangents,Array),outTangents:Ki(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fs:e=this.InterpolantFactoryMethodDiscrete;break;case co:e=this.InterpolantFactoryMethodLinear;break;case Jr:e=this.InterpolantFactoryMethodSmooth;break;case Al:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return Jr;case this.InterpolantFactoryMethodBezier:return Al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$r(this.settings)&&(Ah(this.settings.inTangents,t),Ah(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$r(this.settings)&&(Th(this.settings.inTangents,t),Th(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Bt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Bt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Jd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Bt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,m=f+n;for(let g=0;g!==n;++g){let b=e[f+g];if(b!==e[d+g]||b!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$r(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ah(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Th(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=co;var ai=class extends rn{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Fs;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};Lo.prototype.ValueTypeName="color";var Do=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="number";var No=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)In.slerpFlat(r,0,o,l-a,o,l,c);return r}},Qs=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends rn{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Fs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};Fo.prototype.ValueTypeName="vector";var to={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Eh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Eh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Eh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Uo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gu=new Uo,us=class{constructor(t){this.manager=t!==void 0?t:gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};us.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji=new WeakMap,Oo=class extends us{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=to.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Ji.get(o);f===void 0&&(f=[],Ji.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=ss("img");function c(){h(),e&&e(this);let f=Ji.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onLoad&&m.onLoad(this)}Ji.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),to.remove(`image:${t}`);let d=Ji.get(this)||[];for(let m=0;m<d.length;m++){let g=d[m];g.onError&&g.onError(f)}Ji.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),to.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var tr=class extends us{constructor(t){super(t)}load(t,e,n,s){let r=new qe,o=new Oo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Yr=new H,Zr=new In,Cn=new H,er=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yr,Zr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Zr,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Yr,Zr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Zr,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ei=new H,Ch=new kt,zh=new kt,je=class extends er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,Ch,zh),e.subVectors(zh,Ch)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ja*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bo=class extends er{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Qi=-90,ts=1,ds=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Qi,ts,t,e);s.layers=this.layers,this.add(s);let r=new je(Qi,ts,t,e);r.layers=this.layers,this.add(r);let o=new je(Qi,ts,t,e);o.layers=this.layers,this.add(o);let a=new je(Qi,ts,t,e);a.layers=this.layers,this.add(a);let c=new je(Qi,ts,t,e);c.layers=this.layers,this.add(c);let l=new je(Qi,ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vo=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cc="\\[\\]\\.:\\/",Df=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",Nf="[^"+cc.replace("\\.","")+"]",Ff=/((?:WC+[\/:])*)/.source.replace("WC",hc),Uf=/(WCOD+)?/.source.replace("WCOD",Nf),Of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),Bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),Vf=new RegExp("^"+Ff+Uf+Of+Bf+"$"),Gf=["material","materials","bones","map"],Kr=["__proto__","constructor","prototype"],zl=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Df,"")}static parseTrackName(t){let e=Vf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Kr.includes(n)||Kr.includes(e.objectIndex)||Kr.includes(s)||Kr.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=zl;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _x=new Float32Array(1);var Rl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function uc(i,t,e,n){let s=Hf(n);switch(e){case Kl:return i*t;case Ql:return i*t/s.components*s.byteLength;case jo:return i*t/s.components*s.byteLength;case ui:return i*t*2/s.components*s.byteLength;case qo:return i*t*2/s.components*s.byteLength;case Jl:return i*t*3/s.components*s.byteLength;case Ye:return i*t*4/s.components*s.byteLength;case $o:return i*t*4/s.components*s.byteLength;case rr:case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ar:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:case Jo:return Math.max(i,16)*Math.max(t,8)/4;case Yo:case Ko:return Math.max(i,8)*Math.max(t,8)/2;case Qo:case ta:case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case cr:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _a:case va:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ma:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hr:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hf(i){switch(i){case on:case ql:return{byteLength:1,components:1};case ps:case $l:case wn:return{byteLength:2,components:1};case Wo:case Xo:return{byteLength:2,components:4};case an:case Ho:case Ge:return{byteLength:4,components:1};case Yl:case Zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Uu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xf(i){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,f),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let f=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let m=0;for(let g=1;g<d.length;g++){let b=d[m],y=d[g];y.start<=b.start+b.count+1?b.count=Math.max(b.count,y.start+y.count-b.start):(++m,d[m]=y)}d.length=m+1;for(let g=0,b=d.length;g<b;g++){let y=d[g];i.bufferSubData(h,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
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
#endif`,$f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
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
#endif`,Qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tp=`#ifdef USE_BATCHING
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
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,op=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mp=`#define PI 3.141592653589793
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
} // validated`,gp=`vec3 transformedNormal = objectNormal;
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
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fp=`#ifdef USE_ANISOTROPY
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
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
#endif`,Hp=`uniform sampler2D dfgLUT;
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
}`,Wp=`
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,em=`#if defined( USE_POINTS_UV )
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
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rm=`#if defined( USE_MORPHCOLORS )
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
#endif`,om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`#ifdef USE_MORPHTARGETS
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
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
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
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform float backgroundBlurriness;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,Qm=`#define DISTANCE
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
}`,tg=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,lg=`#define LAMBERT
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
}`,cg=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,fg=`#define PHONG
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
}`,pg=`#define PHONG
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
}`,yg=`#define TOON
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
}`,xg=`#define TOON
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
}`,_g=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Mg=`uniform vec3 color;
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
}`,bg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:jf,alphahash_pars_fragment:qf,alphamap_fragment:$f,alphamap_pars_fragment:Yf,alphatest_fragment:Zf,alphatest_pars_fragment:Kf,aomap_fragment:Jf,aomap_pars_fragment:Qf,batching_pars_vertex:tp,batching_vertex:ep,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:rp,bumpmap_pars_fragment:op,clipping_planes_fragment:ap,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:cp,clipping_planes_vertex:hp,color_fragment:up,color_pars_fragment:dp,color_pars_vertex:fp,color_vertex:pp,common:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:yp,displacementmap_vertex:xp,emissivemap_fragment:_p,emissivemap_pars_fragment:vp,colorspace_fragment:wp,colorspace_pars_fragment:Mp,envmap_fragment:bp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:Ap,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Fp,envmap_vertex:Ep,fog_vertex:Cp,fog_pars_vertex:zp,fog_fragment:Rp,fog_pars_fragment:kp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Np,lights_toon_fragment:Up,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Gp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:jp,lightprobes_pars_fragment:qp,logdepthbuf_fragment:$p,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:Kp,map_fragment:Jp,map_pars_fragment:Qp,map_particle_fragment:tm,map_particle_pars_fragment:em,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:sm,morphcolor_vertex:rm,morphnormal_vertex:om,morphtarget_pars_vertex:am,morphtarget_vertex:lm,normal_fragment_begin:cm,normal_fragment_maps:hm,normal_pars_fragment:um,normal_pars_vertex:dm,normal_vertex:fm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:ym,iridescence_pars_fragment:xm,opaque_fragment:_m,packing:vm,premultiplied_alpha_fragment:wm,project_vertex:Mm,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:Am,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Cm,shadowmap_vertex:zm,shadowmask_pars_fragment:Rm,skinbase_vertex:km,skinning_pars_vertex:Pm,skinning_vertex:Im,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Nm,tonemapping_fragment:Fm,tonemapping_pars_fragment:Um,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:Vm,uv_pars_vertex:Gm,uv_vertex:Hm,worldpos_vertex:Wm,background_vert:Xm,background_frag:jm,backgroundCube_vert:qm,backgroundCube_frag:$m,cube_vert:Ym,cube_frag:Zm,depth_vert:Km,depth_frag:Jm,distance_vert:Qm,distance_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:og,meshlambert_vert:ag,meshlambert_frag:lg,meshmatcap_vert:cg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:dg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:yg,meshtoon_frag:xg,points_vert:_g,points_frag:vg,shadow_vert:wg,shadow_frag:Mg,sprite_vert:bg,sprite_frag:Sg},pr=class extends Ne{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cs(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Ln});r.uniforms.tEquirect.value=e;let o=new ve(s,r),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=De),new ds(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ca=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ds(1,10,null),this._boxMesh=new ve(new cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yn||t.mapping===hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function za(i,t,e){return new pr(i,{minFilter:Li,generateMipmaps:t,type:wn,colorSpace:Ci,depthBuffer:e})}function gs(i,t,e){return new Me({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:$e,blending:Ln,depthTest:!1,depthWrite:!1})}function yu(i){return gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xu(i){return gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ag=256,_u=256,Tg=512,pc=class{constructor(t){this._cubeMapGenerator=new Ca(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Aa(6/r),16),Ag),a=Math.min(2*o,_u),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=za(o,!1,!1),n.texture.minFilter=De);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Eg());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yn||t.mapping===hi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Aa(s),_u),Tg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=za(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Eg(){return gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Un={basic:{uniforms:He([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:He([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:He([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:He([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:He([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:He([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:He([At.points,At.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:He([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:He([At.common,At.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:He([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:He([At.sprite,At.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:He([At.common,At.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:He([At.lights,At.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Un.physical={uniforms:He([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Ta={r:0,b:0,g:0},Cg=new ye,Ou=new Ht;Ou.set(-1,0,0,0,1,0,0,0,1);function zg(i,t,e,n,s,r){let o=new Vt(0),a=s===!0?0:1,c,l,h=null,f=0,d=null,m=new WeakMap,g=null;function b(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let p=v.mapping;(p===Yn||p===hi||p===ir||p===sr)&&_.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=y(_):v=t.get(v)}return v}function y(_){let v=_.background,p=m.get(_);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(_,p));let w=_.backgroundBlurriness;if(p.texture!==v||p.version!==v.pmremVersion||p.blurriness!==w){let L=v.image;if(!(L&&(v.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new pc(i)),p.renderTarget=g.fromTexture(v,w,p.renderTarget),p.texture!==v&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),v.addEventListener("dispose",p.onTextureDispose),p.texture=v),p.version=v.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function u(_){let v=!1,p=b(_);p===null?S(o,a):p&&p.isColor&&(S(p,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let p=b(v);p&&p.isCubeTexture?(l===void 0&&(l=new ve(new cs(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:Ni(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,L,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(v.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ou),l.material.toneMapped=Kt.getTransfer(p.colorSpace)!==ie,(h!==p||f!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new ve(new Pi(2,2),new Me({name:"BackgroundMaterial",uniforms:Ni(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(p.colorSpace)!==ie,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function S(_,v){_.getRGB(Ta,lc(i)),e.buffers.color.setClear(Ta.r,Ta.g,Ta.b,v,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),a=v,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,S(o,a)},render:u,addToRenderList:x,dispose:M}}function Rg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,R,z,I,F){let O=!1,U=f(D,I,z,R);r!==U&&(r=U,l(r.object)),O=m(D,I,z,F),O&&g(D,I,z,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(D,R,z,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,R,z,I){let F=I.wireframe===!0,O=n[R.id];O===void 0&&(O={},n[R.id]=O);let U=D.isInstancedMesh===!0?D.id:0,q=O[U];q===void 0&&(q={},O[U]=q);let j=q[z.id];j===void 0&&(j={},q[z.id]=j);let it=j[F];return it===void 0&&(it=d(c()),j[F]=it),it}function d(D){let R=[],z=[],I=[];for(let F=0;F<e;F++)R[F]=0,z[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:I,object:D,attributes:{},index:null}}function m(D,R,z,I){let F=r.attributes,O=R.attributes,U=0,q=z.getAttributes();for(let j in q)if(q[j].location>=0){let Y=F[j],nt=O[j];if(nt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor)),Y===void 0||Y.attribute!==nt||nt&&Y.data!==nt.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function g(D,R,z,I){let F={},O=R.attributes,U=0,q=z.getAttributes();for(let j in q)if(q[j].location>=0){let Y=O[j];Y===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor));let nt={};nt.attribute=Y,Y&&Y.data&&(nt.data=Y.data),F[j]=nt,U++}r.attributes=F,r.attributesNum=U,r.index=I}function b(){let D=r.newAttributes;for(let R=0,z=D.length;R<z;R++)D[R]=0}function y(D){u(D,0)}function u(D,R){let z=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;z[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),F[D]!==R&&(i.vertexAttribDivisor(D,R),F[D]=R)}function x(){let D=r.newAttributes,R=r.enabledAttributes;for(let z=0,I=R.length;z<I;z++)R[z]!==D[z]&&(i.disableVertexAttribArray(z),R[z]=0)}function S(D,R,z,I,F,O,U){U===!0?i.vertexAttribIPointer(D,R,z,F,O):i.vertexAttribPointer(D,R,z,I,F,O)}function M(D,R,z,I){b();let F=I.attributes,O=z.getAttributes(),U=R.defaultAttributeValues;for(let q in O){let j=O[q];if(j.location>=0){let it=F[q];if(it===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(it=D.instanceColor)),it!==void 0){let Y=it.normalized,nt=it.itemSize,mt=t.get(it);if(mt===void 0)continue;let G=mt.buffer,ot=mt.type,dt=mt.bytesPerElement,ct=ot===i.INT||ot===i.UNSIGNED_INT||it.gpuType===Ho;if(it.isInterleavedBufferAttribute){let at=it.data,bt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Wt=it.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let St=0;St<j.locationSize;St++)u(j.location+St,at.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let St=0;St<j.locationSize;St++)y(j.location+St);i.bindBuffer(i.ARRAY_BUFFER,G);for(let St=0;St<j.locationSize;St++)S(j.location+St,nt/j.locationSize,ot,Y,bt*dt,(Wt+nt/j.locationSize*St)*dt,ct)}else{if(it.isInstancedBufferAttribute){for(let at=0;at<j.locationSize;at++)u(j.location+at,it.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let at=0;at<j.locationSize;at++)y(j.location+at);i.bindBuffer(i.ARRAY_BUFFER,G);for(let at=0;at<j.locationSize;at++)S(j.location+at,nt/j.locationSize,ot,Y,nt*dt,nt/j.locationSize*at*dt,ct)}}else if(U!==void 0){let Y=U[q];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(j.location,Y);break;case 3:i.vertexAttrib3fv(j.location,Y);break;case 4:i.vertexAttrib4fv(j.location,Y);break;default:i.vertexAttrib1fv(j.location,Y)}}}}x()}function _(){L();for(let D in n){let R=n[D];for(let z in R){let I=R[z];for(let F in I){let O=I[F];for(let U in O)h(O[U].object),delete O[U];delete I[F]}}delete n[D]}}function v(D){if(n[D.id]===void 0)return;let R=n[D.id];for(let z in R){let I=R[z];for(let F in I){let O=I[F];for(let U in O)h(O[U].object),delete O[U];delete I[F]}}delete n[D.id]}function p(D){for(let R in n){let z=n[R];for(let I in z){let F=z[I];if(F[D.id]===void 0)continue;let O=F[D.id];for(let U in O)h(O[U].object),delete O[U];delete F[D.id]}}}function w(D){for(let R in n){let z=n[R],I=D.isInstancedMesh===!0?D.id:0,F=z[I];if(F!==void 0){for(let O in F){let U=F[O];for(let q in U)h(U[q].object),delete U[q];delete F[O]}delete z[I],Object.keys(z).length===0&&delete n[R]}}}function L(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:_,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:y,disableUnusedAttributes:x}}function kg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let m=0;m<h;m++)d+=l[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Pg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Ye&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let w=p===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==on&&p!==Ge&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ut("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:y,maxAttributes:u,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:_,samples:v}}function Ig(i){let t=this,e=null,n=0,s=!1,r=!1,o=new xn,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,m){let g=f.clippingPlanes,b=f.clipIntersection,y=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!y)r?h(null):l();else{let x=r?0:n,S=x*4,M=u.clippingState||null;c.value=M,M=h(g,d,S,m);for(let _=0;_!==S;++_)M[_]=e[_];u.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,m,g){let b=f!==null?f.length:0,y=null;if(b!==0){if(y=c.value,g!==!0||y===null){let u=m+b*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(y===null||y.length<u)&&(y=new Float32Array(u));for(let S=0,M=m;S!==b;++S,M+=4)o.copy(f[S]).applyMatrix4(x,a),o.normal.toArray(y,M),y[M+3]=o.constant}c.value=y,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,y}}var vu=256,Lg=3,Dg=20,Bu=256,Vu=16,Ng=3,Fg=new H,Ug=new Vt,Ra=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ca(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Fg}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,b=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(t.background=c.getClearColor(Ug));let y=new ds(n,s,h);return y.position.copy(a),y.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=g,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vu,Aa(t))}_fromTexture(t,e){t.mapping===Yn||t.mapping===hi?this._setSize(t.image.length===0?vu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=za(t,!1,!1),n=Math.log2(t)-Lg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=za(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Og(),this._integrationMaterial=Bg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ng)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Bu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Og(){return gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bu}u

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
	`)}function Bg(){return gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vu}},`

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
	`)}function Vg(){return gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dg}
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
	`)}function Gg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===ir||m===sr)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let b=new pr(g.height);return b.fromEquirectangularTexture(i,d),t.set(d,b),d.addEventListener("dispose",l),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===ir||m===sr,b=m===Yn||m===hi;if(g||b){let y=e.get(d),u=y!==void 0?y.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new Ra(i)),y=g?n.fromEquirectangular(d,y):n.fromCubemap(d,y),y.texture.pmremVersion=d.pmremVersion,e.set(d,y),y.texture;if(y!==void 0)return y.texture;{let x=d.image;return g&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new Ra(i)),y=g?n.fromEquirectangular(d):n.fromCubemap(d),y.texture.pmremVersion=d.pmremVersion,e.set(d,y),d.addEventListener("dispose",h),y.texture):null}}}return d}function a(d,m){return m===ir?d.mapping=Yn:m===sr&&(d.mapping=hi),d}function c(d){let m=0,g=6;for(let b=0;b<g;b++)d[b]!==void 0&&m++;return m===g}function l(d){let m=d.target;m.removeEventListener("dispose",l);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Hg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rn("WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let y in g.attributes)t.remove(g.attributes[y]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let b=r.get(g);b&&(t.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function h(g){let b=g.attributes;for(let y in b)t.update(b[y],i.ARRAY_BUFFER)}function f(g){let b=g.index,y=g.attributes.position,u=0;if(y===void 0)return;let x=b!==null?b.count:y.count-1,S=y.count>=65535?Ws:Hs,M=new S(Math.ceil(x/3)*6,1),_=M.array;if(b!==null){let p=b.array;u=b.version;for(let w=0,L=0;w<x;w+=3){let E=p[w+0],D=p[w+1],R=p[w+2];_[L++]=E,_[L++]=D,_[L++]=D,_[L++]=R,_[L++]=R,_[L++]=E}}else{u=y.version;for(let p=0,w=0;p<x;p+=3){let L=p+0,E=p+1,D=p+2;_[w++]=L,_[w++]=E,_[w++]=E,_[w++]=D,_[w++]=D,_[w++]=L}}M.version=u;let v=r.get(g);v&&t.remove(v),r.set(g,M)}function d(g){let b=r.get(g);if(b){let y=g.index;y!==null&&b.version<y.version&&f(g)}else f(g);return r.get(g)}function m(){for(let g in s){let b=s[g].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:d,dispose:m}}function Xg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let b=0;for(let y=0;y<m;y++)b+=d[y];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function jg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qg(i,t,e){let n=new WeakMap,s=new pe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let L=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),b===!0&&(S=3);let M=a.attributes.position.count*S,_=1;M>t.maxTextureSize&&(_=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*_*4*f),p=new Bs(v,M,_,f);p.type=Ge,p.needsUpdate=!0;let w=S*4;for(let E=0;E<f;E++){let D=y[E],R=u[E],z=x[E],I=M*_*4*E;for(let F=0;F<D.count;F++){let O=F*w;m===!0&&(s.fromBufferAttribute(D,F),v[I+O+0]=s.x,v[I+O+1]=s.y,v[I+O+2]=s.z,v[I+O+3]=0),g===!0&&(s.fromBufferAttribute(R,F),v[I+O+4]=s.x,v[I+O+5]=s.y,v[I+O+6]=s.z,v[I+O+7]=0),b===!0&&(s.fromBufferAttribute(z,F),v[I+O+8]=s.x,v[I+O+9]=s.y,v[I+O+10]=s.z,v[I+O+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:p,size:new kt(M,_)},n.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let b=0;b<l.length;b++)m+=l[b];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $g(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,d=t.get(l,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Yg={[Ul]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[Vl]:"ACES_FILMIC_TONE_MAPPING",[Hl]:"AGX_TONE_MAPPING",[Wl]:"NEUTRAL_TONE_MAPPING",[Gl]:"CUSTOM_TONE_MAPPING"};function Zg(i,t,e,n,s,r){let o=new Ne(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new xe;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let f=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ve(h,f),m=new Bo(-1,1,1,-1,0,1),g=null,b=null,y=!1,u,x=null,S=[],M=!1,_=performance.now();this.setSize=function(v,p){o.setSize(v,p),a!==null&&a.setSize(v,p),c!==null&&c.setSize(v,p);for(let w=0;w<S.length;w++){let L=S[w];L.setSize&&L.setSize(v,p)}},this.setEffects=function(v){S=v,M=S.length>0&&S[0].isRenderPass===!0;let p=o.width,w=o.height;S.length>0&&a===null&&(a=new Ne(p,w,{type:wn,depthBuffer:!1,stencilBuffer:!1}),c=new Ne(p,w,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&S.some(E=>E.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&l===null&&(l=new vn(p,w),r===!0&&(l.format=Nn,l.type=Di)),o.dispose(),o.depthTexture=L?l:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let E=0;E<S.length;E++){let D=S[E];D.setSize&&D.setSize(p,w),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(v,p){if(y||v.toneMapping===Dn&&S.length===0)return!1;if(x=p,p!==null){let w=p.width,L=p.height;(o.width!==w||o.height!==L)&&this.setSize(w,L)}return M===!1&&v.setRenderTarget(o),u=v.toneMapping,v.toneMapping=Dn,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=u,y=!0;let p=performance.now(),w=(p-_)/1e3;_=p;let L=o,E=a;for(let D=0;D<S.length;D++){let R=S[D];R.enabled!==!1&&(R.render(v,E,L,w),R.needsSwap!==!1&&(L=E,E=E===a?c:a))}if(g!==v.outputColorSpace||b!==v.toneMapping){g=v.outputColorSpace,b=v.toneMapping,f.defines={},Kt.getTransfer(g)===ie&&(f.defines.SRGB_TRANSFER="");let D=Yg[b];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,v.setRenderTarget(x),v.render(d,m),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Gu=new qe,Hu=new vn(1,1),Wu=new $s(1),Xu=new Bs,ju=new po,qu=new qs,wu=[],Mu=[],bu=new Float32Array(16),Su=new Float32Array(9),Au=new Float32Array(4);function ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pa(i,t){let e=Mu[t];e===void 0&&(e=new Int32Array(t),Mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function e0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),Ce(e,n)}}function n0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),Ce(e,n)}}function i0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;bu.set(n),i.uniformMatrix4fv(this.addr,!1,bu),Ce(e,n)}}function s0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function l0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Ia(i){return i.version===0&&(i.compareFunction=ic,i.needsUpdate=!0),i}function d0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ia(Hu):r=Gu,e.setTexture2D(t||r,s)}function f0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ju,s)}function p0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ia(Wu):r=qu,e.setTextureCube(t||r,s)}function m0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xu,s)}function g0(i){switch(i){case 5126:return Kg;case 35664:return Jg;case 35665:return Qg;case 35666:return t0;case 35674:return e0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return o0;case 35669:case 35673:return a0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}function y0(i,t){i.uniform1fv(this.addr,t)}function x0(i,t){let e=ys(t,this.size,2);i.uniform2fv(this.addr,e)}function _0(i,t){let e=ys(t,this.size,3);i.uniform3fv(this.addr,e)}function v0(i,t){let e=ys(t,this.size,4);i.uniform4fv(this.addr,e)}function w0(i,t){let e=ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function M0(i,t){let e=ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b0(i,t){let e=ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S0(i,t){i.uniform1iv(this.addr,t)}function A0(i,t){i.uniform2iv(this.addr,t)}function T0(i,t){i.uniform3iv(this.addr,t)}function E0(i,t){i.uniform4iv(this.addr,t)}function C0(i,t){i.uniform1uiv(this.addr,t)}function z0(i,t){i.uniform2uiv(this.addr,t)}function R0(i,t){i.uniform3uiv(this.addr,t)}function k0(i,t){i.uniform4uiv(this.addr,t)}function P0(i,t,e){let n=this.cache,s=t.length,r=Pa(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ia(Hu):o=Gu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function I0(i,t,e){let n=this.cache,s=t.length,r=Pa(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ju,r[o])}function L0(i,t,e){let n=this.cache,s=t.length,r=Pa(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ia(Wu):o=qu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function D0(i,t,e){let n=this.cache,s=t.length,r=Pa(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xu,r[o])}function N0(i){switch(i){case 5126:return y0;case 35664:return x0;case 35665:return _0;case 35666:return v0;case 35674:return w0;case 35675:return M0;case 35676:return b0;case 5124:case 35670:return S0;case 35667:case 35671:return A0;case 35668:case 35672:return T0;case 35669:case 35673:return E0;case 5125:return C0;case 36294:return z0;case 36295:return R0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}var mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g0(e.type)}},gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N0(e.type)}},yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function Tu(i,t){i.seq.push(t),i.map[t.id]=t}function F0(i,t,e){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),o=dc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Tu(e,l===void 0?new mc(a,i,t):new gc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new yc(a),Tu(e,f)),e=f}}}var ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);F0(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Eu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var U0=37297,O0=0;function B0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Cu=new Ht;function V0(i){Kt._getMatrix(Cu,Kt.workingColorSpace,i);let t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Us:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+B0(i.getShaderSource(t),a)}else return r}function G0(i,t){let e=V0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H0={[Ul]:"Linear",[Ol]:"Reinhard",[Bl]:"Cineon",[Vl]:"ACESFilmic",[Hl]:"AgX",[Wl]:"Neutral",[Gl]:"Custom"};function W0(i,t){let e=H0[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ea=new H;function X0(){Kt.getLuminanceCoefficients(Ea);let i=Ea.x.toFixed(4),t=Ea.y.toFixed(4),e=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function q0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fr(i){return i!==""}function Ru(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ku(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(i){return i.replace(Y0,Z0)}function Z0(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xc(e)}var K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(i){return i.replace(K0,J0)}function J0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Iu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Q0={[nr]:"SHADOWMAP_TYPE_PCF",[fs]:"SHADOWMAP_TYPE_VSM"};function ty(i){return Q0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ey={[hi]:"ENVMAP_MODE_REFRACTION"};function ny(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ey[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iy={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[Kh]:"ENVMAP_BLENDING_MIX",[Jh]:"ENVMAP_BLENDING_ADD"};function sy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iy[i.combine]||"ENVMAP_BLENDING_NONE"}function ry(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ty(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ny(e),f=sy(e),d=j0(e),m=q0(r),g=s.createProgram(),b,y,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fr).join(`
`),b.length>0&&(b+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fr).join(`
`),y.length>0&&(y+=`
`)):(b=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),y=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Dn?W0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,G0("linearToOutputTexel",e.outputColorSpace),X0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=xc(o),o=Ru(o,e),o=ku(o,e),a=xc(a),a=Ru(a,e),a=ku(a,e),o=Pu(o),a=Pu(a),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,y=["#define varying in",e.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let x=u+b+o,S=u+y+a,M=Eu(s,s.VERTEX_SHADER,x),_=Eu(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,_),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function v(E){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(_)||"",I=D.trim(),F=R.trim(),O=z.trim(),U=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,_);else{let j=zu(s,M,"vertex"),it=zu(s,_,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+j+`
`+it)}else I!==""?Ut("WebGLProgram: Program Info Log:",I):(F===""||O==="")&&(q=!1);q&&(E.diagnostics={runnable:U,programLog:I,vertexShader:{log:F,prefix:b},fragmentShader:{log:O,prefix:y}})}s.deleteShader(M),s.deleteShader(_),p=new ms(s,g),w=$0(s,g)}let p;this.getUniforms=function(){return p===void 0&&v(this),p};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,U0)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=_,this}var oy=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vc(t),e.set(t,n)),n}},vc=class{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}};function ay(i){return i===ui||i===cr||i===hr}function ly(i,t,e,n,s,r){let o=new Vs,a=new _c,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return c.add(p),p===0?"uv":`uv${p}`}function g(p,w,L,E,D,R){let z=E.fog,I=D.geometry,F=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,U=t.get(p.envMap||F,O),q=d[p.type],j=n.precision;p.precision!==null&&(j=n.getMaxPrecision(p.precision),j!==p.precision&&Ut("WebGLProgram.getParameters:",p.precision,"not supported, using",j,"instead."));let it=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Y=it!==void 0?it.length:0,nt=0;I.morphAttributes.position!==void 0&&(nt=1),I.morphAttributes.normal!==void 0&&(nt=2),I.morphAttributes.color!==void 0&&(nt=3);let mt,G,ot,dt;if(q){let gt=Un[q];mt=gt.vertexShader,G=gt.fragmentShader}else{mt=p.vertexShader,G=p.fragmentShader;let gt=a.getVertexShaderStage(p),Nt=a.getFragmentShaderStage(p);a.update(p,gt,Nt),ot=gt.id,dt=Nt.id}let ct=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),bt=D.isInstancedMesh===!0,Wt=D.isBatchedMesh===!0,St=!!p.map,Ot=!!p.matcap,Jt=!!U,It=Jt&&U.isPMREMTexture===!0,me=!!p.aoMap,jt=!!p.lightMap,oe=!!p.bumpMap&&p.wireframe===!1,ne=!!p.normalMap,be=!!p.displacementMap,ge=!!p.emissiveMap,ze=!!p.metalnessMap,Se=!!p.roughnessMap,Je=p.anisotropy>0,W=p.clearcoat>0,Qe=p.diffuseRoughness>0,ae=p.dispersion>0,se=p.retroreflectivity>0,yt=p.iridescence>0,we=p.sheen>0,Dt=p.transmission>0,Ft=Je&&!!p.anisotropyMap,P=W&&!!p.clearcoatMap,A=W&&!!p.clearcoatNormalMap,K=W&&!!p.clearcoatRoughnessMap,pt=Qe&&!!p.diffuseRoughnessMap,ut=yt&&!!p.iridescenceMap,xt=yt&&!!p.iridescenceThicknessMap,vt=we&&!!p.sheenColorMap,k=we&&!!p.sheenRoughnessMap,N=!!p.specularMap,V=!!p.specularColorMap,rt=!!p.specularIntensityMap,C=Dt&&!!p.transmissionMap,X=Dt&&!!p.thicknessMap,tt=!!p.gradientMap,Z=!!p.alphaMap,lt=p.alphaTest>0,ft=!!p.alphaHash,_t=!!p.extensions,ht=Dn;p.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Ct=It?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Et={shaderID:q,shaderType:p.type,shaderName:p.name,vertexShader:mt,fragmentShader:G,defines:p.defines,customVertexShaderID:ot,customFragmentShaderID:dt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:j,batching:Wt,batchingColor:Wt&&D._colorsTexture!==null,instancing:bt,instancingColor:bt&&D.instanceColor!==null,instancingMorph:bt&&D.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:St,matcap:Ot,envMap:Jt,envMapMode:Jt&&U.mapping,envMapPMREM:It,envMapMaxLod:It?Ct.length-1:null,envMapSize:It?Ct[0].width:null,aoMap:me,lightMap:jt,bumpMap:oe,normalMap:ne,displacementMap:be,emissiveMap:ge,normalMapObjectSpace:ne&&p.normalMapType===eu,normalMapTangentSpace:ne&&p.normalMapType===tc,packedNormalMap:ne&&p.normalMapType===tc&&ay(p.normalMap.format),metalnessMap:ze,roughnessMap:Se,anisotropy:Je,anisotropyMap:Ft,clearcoat:W,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:Qe,diffuseRoughnessMap:pt,dispersion:ae,retroreflection:se,iridescence:yt,iridescenceMap:ut,iridescenceThicknessMap:xt,sheen:we,sheenColorMap:vt,sheenRoughnessMap:k,specularMap:N,specularColorMap:V,specularIntensityMap:rt,transmission:Dt,transmissionMap:C,thicknessMap:X,gradientMap:tt,opaque:p.transparent===!1&&p.blending===ci&&p.alphaToCoverage===!1,alphaMap:Z,alphaTest:lt,alphaHash:ft,combine:p.combine,mapUv:St&&m(p.map.channel),aoMapUv:me&&m(p.aoMap.channel),lightMapUv:jt&&m(p.lightMap.channel),bumpMapUv:oe&&m(p.bumpMap.channel),normalMapUv:ne&&m(p.normalMap.channel),displacementMapUv:be&&m(p.displacementMap.channel),emissiveMapUv:ge&&m(p.emissiveMap.channel),metalnessMapUv:ze&&m(p.metalnessMap.channel),roughnessMapUv:Se&&m(p.roughnessMap.channel),anisotropyMapUv:Ft&&m(p.anisotropyMap.channel),clearcoatMapUv:P&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:k&&m(p.sheenRoughnessMap.channel),specularMapUv:N&&m(p.specularMap.channel),specularColorMapUv:V&&m(p.specularColorMap.channel),specularIntensityMapUv:rt&&m(p.specularIntensityMap.channel),transmissionMapUv:C&&m(p.transmissionMap.channel),thicknessMapUv:X&&m(p.thicknessMap.channel),alphaMapUv:Z&&m(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ne||Je),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(St||Z),fog:!!z,useFog:p.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&ne===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:at,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:nt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:St&&p.map.isVideoTexture===!0&&Kt.getTransfer(p.map.colorSpace)===ie,decodeVideoTextureEmissive:ge&&p.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(p.emissiveMap.colorSpace)===ie,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===dn,flipSided:p.side===$e,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:_t&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&p.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function b(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)w.push(L),w.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(y(w,p),u(w,p)),w.push(p.customProgramCacheKey),w.join()}function y(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function u(p,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function x(p){let w=d[p.type],L;if(w){let E=Un[w];L=pu.clone(E.uniforms)}else L=p.uniforms;return L}function S(p,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new ry(i,w,p,s),l.push(L),h.set(w,L)),L}function M(p){if(--p.usedTimes===0){let w=l.indexOf(p);l[w]=l[l.length-1],l.pop(),h.delete(p.cacheKey),p.destroy()}}function _(p){a.remove(p)}function v(){a.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:_,programs:l,dispose:v}}function cy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Du(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,g,b,y,u){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:m,material:g,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:y,group:u},i[t]=x):(x.id=d.id,x.object=d,x.geometry=m,x.material=g,x.materialVariant=o(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=y,x.group=u),t++,x}function c(d,m,g,b,y,u,x){x.reversedDepth===!0&&(y=-y);let S=a(d,m,g,b,y,u);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function l(d,m,g,b,y,u){let x=a(d,m,g,b,y,u);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,m){e.length>1&&e.sort(d||hy),n.length>1&&n.sort(m||Lu),s.length>1&&s.sort(m||Lu)}function f(){for(let d=t,m=i.length;d<m;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function uy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Du,i.set(n,[o])):s>=r.length?(o=new Du,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Vt};break;case"SpotLight":e={position:new H,direction:new H,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var py=0;function my(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gy(i){let t=new dy,e=fy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ye,o=new ye;function a(l){let h=0,f=0,d=0,m=0,g=0,b=0,y=0,u=0,x=0,S=0,M=0,_=0,v=0,p=0,w=0,L=0;l.sort(my);for(let D=0,R=l.length;D<R;D++){let z=l[D],I=z.color,F=z.intensity,O=z.distance,U=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===ui?U=z.shadow.map.texture:U=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=I.r*F,f+=I.g*F,d+=I.b*F;else if(z.isSunLight){let q=t.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let j=z.shadow,it=e.get(z);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=it,n.sunShadowMap[g]=U;let Y=j.getViewportCount();for(let nt=0;nt<Y;nt++)n.sunShadowMatrix[b+nt]=j.getMatrix(nt),n.sunShadowCascade[b+nt]=j._cascadeData[nt];b+=Y,g++}n.sun[m]=q,m++}else if(z.isDirectionalLight){let q=t.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let j=z.shadow,it=e.get(z);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,n.directionalShadow[y]=it,n.directionalShadowMap[y]=U,n.directionalShadowMatrix[y]=z.shadow.matrix,_++}n.directional[y]=q,y++}else if(z.isSpotLight){let q=t.get(z);q.position.setFromMatrixPosition(z.matrixWorld),q.color.copy(I).multiplyScalar(F),q.distance=O,q.coneCos=Math.cos(z.angle),q.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),q.decay=z.decay,n.spot[x]=q;let j=z.shadow;if(z.map&&(n.spotLightMap[w]=z.map,w++,j.updateMatrices(z),z.castShadow&&L++),n.spotLightMatrix[x]=j.matrix,z.castShadow){let it=e.get(z);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,n.spotShadow[x]=it,n.spotShadowMap[x]=U,p++}x++}else if(z.isRectAreaLight){let q=t.get(z);q.color.copy(I).multiplyScalar(F),q.halfWidth.set(z.width*.5,0,0),q.halfHeight.set(0,z.height*.5,0),n.rectArea[S]=q,S++}else if(z.isPointLight){let q=t.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),q.distance=z.distance,q.decay=z.decay,z.castShadow){let j=z.shadow,it=e.get(z);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,it.shadowCameraNear=j.camera.near,it.shadowCameraFar=j.camera.far,n.pointShadow[u]=it,n.pointShadowMap[u]=U,n.pointShadowMatrix[u]=z.shadow.matrix,v++}n.point[u]=q,u++}else if(z.isHemisphereLight){let q=t.get(z);q.skyColor.copy(z.color).multiplyScalar(F),q.groundColor.copy(z.groundColor).multiplyScalar(F),n.hemi[M]=q,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.sunLength!==m||E.directionalLength!==y||E.pointLength!==u||E.spotLength!==x||E.rectAreaLength!==S||E.hemiLength!==M||E.numSunShadows!==g||E.numDirectionalShadows!==_||E.numPointShadows!==v||E.numSpotShadows!==p||E.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=y,n.spot.length=x,n.rectArea.length=S,n.point.length=u,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,E.sunLength=m,E.directionalLength=y,E.pointLength=u,E.spotLength=x,E.rectAreaLength=S,E.hemiLength=M,E.numSunShadows=g,E.numDirectionalShadows=_,E.numPointShadows=v,E.numSpotShadows=p,E.numSpotMaps=w,n.version=py++)}function c(l,h){let f=0,d=0,m=0,g=0,b=0,y=0,u=h.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let M=l[x];if(M.isSunLight){let _=n.sun[f];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(u),f++}else if(M.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(u),d++}else if(M.isSpotLight){let _=n.spot[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(u),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(u),g++}else if(M.isRectAreaLight){let _=n.rectArea[b];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(u),o.identity(),r.copy(M.matrixWorld),r.premultiply(u),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),b++}else if(M.isPointLight){let _=n.point[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(u),m++}else if(M.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(u),y++}}}return{setup:a,setupView:c,state:n}}function Nu(i){let t=new gy(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function yy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Nu(i),t.set(s,[a])):r>=o.length?(a=new Nu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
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
}`,vy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],wy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Fu=new ye,dr=new H,fc=new H;function My(i,t,e){let n=new ki,s=new kt,r=new kt,o=new pe,a=new Co,c=new zo,l={},h=e.maxTextureSize,f={[un]:$e,[$e]:un,[dn]:dn},d=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:xy,fragmentShader:_y}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ve(g,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let u=this.type;this.render=function(v,p,w){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||v.length===0)return;this.type===Ph&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);let L=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Ln),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let z=u!==this.type;z&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=v.length;I<F;I++){let O=v[I],U=O.shadow;if(U===void 0){Ut("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let q=U.getFrameExtents();s.multiply(q),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,U.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=j,U.map===null||z===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===fs){if(O.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ne(s.x,s.y,{format:ui,type:wn,minFilter:De,magFilter:De,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new vn(s.x,s.y,Ge),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=kn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ce,U.map.depthTexture.magFilter=ce}else O.isPointLight?(U.map=new pr(s.x),U.map.depthTexture=new $s(s.x,an)):(U.map=new Ne(s.x,s.y),U.map.depthTexture=new vn(s.x,s.y,an)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=kn,this.type===nr?(U.map.depthTexture.compareFunction=j?nc:ec,U.map.depthTexture.minFilter=De,U.map.depthTexture.magFilter=De):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ce,U.map.depthTexture.magFilter=ce);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let it=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,w);let Y=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let nt=0;nt<it;nt++){let mt=U.getCamera(nt);if(O.isPointLight){let G=U.camera,ot=U.matrix,dt=O.distance||G.far;dt!==G.far&&(G.far=dt,G.updateProjectionMatrix()),dr.setFromMatrixPosition(O.matrixWorld),G.position.copy(dr),fc.copy(G.position),fc.add(vy[nt]),G.up.copy(wy[nt]),G.lookAt(fc),G.updateMatrixWorld(),ot.makeTranslation(-dr.x,-dr.y,-dr.z),Fu.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Fu,G.coordinateSystem,G.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(U.map),i.clear());let G=U.getViewport(nt);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),R.viewport(o)}n=U.getFrustum(nt),M(p,w,mt,O,Y,this.type)}U.isPointLightShadow!==!0&&this.type===fs&&x(U,w),U.needsUpdate=!1}u=this.type,y.needsUpdate=!1,i.setRenderTarget(L,E,D)};function x(v,p){let w=t.update(b);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null?v.mapPass=new Ne(s.x,s.y,{format:ui,type:wn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(p,null,w,d,b,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value.set(v.map.width,v.map.height),m.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(p,null,w,m,b,null)}function S(v,p,w,L){let E=null,D=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)E=D;else if(E=w.isPointLight===!0?c:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let R=E.uuid,z=p.uuid,I=l[R];I===void 0&&(I={},l[R]=I);let F=I[z];F===void 0&&(F=E.clone(),I[z]=F,p.addEventListener("dispose",_)),E=F}if(E.visible=p.visible,E.wireframe=p.wireframe,L===fs?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:f[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=i.properties.get(E);R.light=w}return E}function M(v,p,w,L,E,D){if(v.visible===!1)return;if(v.layers.test(E)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&D===fs)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let I=t.update(v),F=v.material;if(Array.isArray(F)){let O=I.groups;for(let U=0,q=O.length;U<q;U++){let j=O[U],it=F[j.materialIndex];if(it&&it.visible){let Y=S(v,it,L,D);v.onBeforeShadow(i,v,p,w,I,Y,j),i.renderBufferDirect(w,null,I,Y,v,j),v.onAfterShadow(i,v,p,w,I,Y,j)}}}else if(F.visible){let O=S(v,F,L,D);v.onBeforeShadow(i,v,p,w,I,O,null),i.renderBufferDirect(w,null,I,O,v,null),v.onAfterShadow(i,v,p,w,I,O,null)}}let z=v.children;for(let I=0,F=z.length;I<F;I++)M(z[I],p,w,L,E,D)}function _(v){v.target.removeEventListener("dispose",_);for(let w in l){let L=l[w],E=v.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}function by(i,t){function e(){let C=!1,X=new pe,tt=null,Z=new pe(0,0,0,0);return{setMask:function(lt){tt!==lt&&!C&&(i.colorMask(lt,lt,lt,lt),tt=lt)},setLocked:function(lt){C=lt},setClear:function(lt,ft,_t,ht,Ct){Ct===!0&&(lt*=ht,ft*=ht,_t*=ht),X.set(lt,ft,_t,ht),Z.equals(X)===!1&&(i.clearColor(lt,ft,_t,ht),Z.copy(X))},reset:function(){C=!1,tt=null,Z.set(-1,0,0,0)}}}function n(){let C=!1,X=!1,tt=null,Z=null,lt=null;return{setReversed:function(ft){if(X!==ft){let _t=t.get("EXT_clip_control");ft?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),X=ft;let ht=lt;lt=null,this.setClear(ht)}},getReversed:function(){return X},setTest:function(ft){ft?at(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(ft){tt!==ft&&!C&&(i.depthMask(ft),tt=ft)},setFunc:function(ft){if(X&&(ft=du[ft]),Z!==ft){switch(ft){case eo:i.depthFunc(i.NEVER);break;case no:i.depthFunc(i.ALWAYS);break;case io:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case is:i.depthFunc(i.GREATER);break;case oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ft}},setLocked:function(ft){C=ft},setClear:function(ft){lt!==ft&&(lt=ft,X&&(ft=1-ft),i.clearDepth(ft))},reset:function(){C=!1,tt=null,Z=null,lt=null,X=!1}}}function s(){let C=!1,X=null,tt=null,Z=null,lt=null,ft=null,_t=null,ht=null,Ct=null;return{setTest:function(Et){C||(Et?at(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(Et){X!==Et&&!C&&(i.stencilMask(Et),X=Et)},setFunc:function(Et,gt,Nt){(tt!==Et||Z!==gt||lt!==Nt)&&(i.stencilFunc(Et,gt,Nt),tt=Et,Z=gt,lt=Nt)},setOp:function(Et,gt,Nt){(ft!==Et||_t!==gt||ht!==Nt)&&(i.stencilOp(Et,gt,Nt),ft=Et,_t=gt,ht=Nt)},setLocked:function(Et){C=Et},setClear:function(Et){Ct!==Et&&(i.clearStencil(Et),Ct=Et)},reset:function(){C=!1,X=null,tt=null,Z=null,lt=null,ft=null,_t=null,ht=null,Ct=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},f={},d={},m=new WeakMap,g=[],b=null,y=!1,u=null,x=null,S=null,M=null,_=null,v=null,p=null,w=new Vt(0,0,0),L=0,E=!1,D=null,R=null,z=null,I=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,q=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(j)[1]),U=q>=1):j.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),U=q>=2);let it=null,Y={},nt=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),G=new pe().fromArray(nt),ot=new pe().fromArray(mt);function dt(C,X,tt,Z){let lt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(C,ft),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _t=0;_t<tt;_t++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(X+_t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return ft}let ct={};ct[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(ns),ne(!1),be(kl),at(i.CULL_FACE),jt(Ln);function at(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function bt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Wt(C,X){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===X&&d[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),d[i.DRAW_FRAMEBUFFER]=X,d[i.READ_FRAMEBUFFER]=X,!0):d[C]===X?!1:(i.bindFramebuffer(C,X),d[C]=X,!0)}function St(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function Ot(C,X){let tt=g,Z=!1;if(C){tt=m.get(X),tt===void 0&&(tt=[],m.set(X,tt));let lt=C.textures;if(tt.length!==lt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,_t=lt.length;ft<_t;ft++)tt[ft]=i.COLOR_ATTACHMENT0+ft;tt.length=lt.length,Z=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,Z=!0);Z&&i.drawBuffers(tt)}function Jt(C){return b!==C?(i.useProgram(C),b=C,!0):!1}let It={[Ii]:i.FUNC_ADD,[Lh]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};It[Nh]=i.MIN,It[Fh]=i.MAX;let me={[Uh]:i.ZERO,[Oh]:i.ONE,[Bh]:i.SRC_COLOR,[Dl]:i.SRC_ALPHA,[jh]:i.SRC_ALPHA_SATURATE,[Wh]:i.DST_COLOR,[Gh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[Nl]:i.ONE_MINUS_SRC_ALPHA,[Xh]:i.ONE_MINUS_DST_COLOR,[Hh]:i.ONE_MINUS_DST_ALPHA,[qh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Yh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function jt(C,X,tt,Z,lt,ft,_t,ht,Ct,Et){if(C===Ln){y===!0&&(bt(i.BLEND),y=!1);return}if(y===!1&&(at(i.BLEND),y=!0),C!==Ih){if(C!==u||Et!==E){if((x!==Ii||_!==Ii)&&(i.blendEquation(i.FUNC_ADD),x=Ii,_=Ii),Et)switch(C){case ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pl:i.blendFunc(i.ONE,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ll:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Bt("WebGLState: Invalid blending: ",C);break}else switch(C){case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Il:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ll:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",C);break}S=null,M=null,v=null,p=null,w.set(0,0,0),L=0,u=C,E=Et}return}lt=lt||X,ft=ft||tt,_t=_t||Z,(X!==x||lt!==_)&&(i.blendEquationSeparate(It[X],It[lt]),x=X,_=lt),(tt!==S||Z!==M||ft!==v||_t!==p)&&(i.blendFuncSeparate(me[tt],me[Z],me[ft],me[_t]),S=tt,M=Z,v=ft,p=_t),(ht.equals(w)===!1||Ct!==L)&&(i.blendColor(ht.r,ht.g,ht.b,Ct),w.copy(ht),L=Ct),u=C,E=!1}function oe(C,X){C.side===dn?bt(i.CULL_FACE):at(i.CULL_FACE);let tt=C.side===$e;X&&(tt=!tt),ne(tt),C.blending===ci&&C.transparent===!1?jt(Ln):jt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let Z=C.stencilWrite;a.setTest(Z),Z&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ze(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function be(C){C!==Rh?(at(i.CULL_FACE),C!==R&&(C===kl?i.cullFace(i.BACK):C===kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),R=C}function ge(C){C!==z&&(U&&i.lineWidth(C),z=C)}function ze(C,X,tt){C?(at(i.POLYGON_OFFSET_FILL),(I!==X||F!==tt)&&(I=X,F=tt,o.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):bt(i.POLYGON_OFFSET_FILL)}function Se(C){C?at(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function Je(C){C===void 0&&(C=i.TEXTURE0+O-1),it!==C&&(i.activeTexture(C),it=C)}function W(C,X,tt){tt===void 0&&(it===null?tt=i.TEXTURE0+O-1:tt=it);let Z=Y[tt];Z===void 0&&(Z={type:void 0,texture:void 0},Y[tt]=Z),(Z.type!==C||Z.texture!==X)&&(it!==tt&&(i.activeTexture(tt),it=tt),i.bindTexture(C,X||ct[C]),Z.type=C,Z.texture=X)}function Qe(){let C=Y[it];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function yt(){try{i.texSubImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function we(){try{i.texSubImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function P(){try{i.texStorage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function A(){try{i.texStorage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function K(){try{i.texImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function pt(){try{i.texImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function ut(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function xt(C,X){f[C]!==X&&(i.pixelStorei(C,X),f[C]=X)}function vt(C){G.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),G.copy(C))}function k(C){ot.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ot.copy(C))}function N(C,X){let tt=l.get(X);tt===void 0&&(tt=new WeakMap,l.set(X,tt));let Z=tt.get(C);Z===void 0&&(Z=i.getUniformBlockIndex(X,C.name),i.uniformBlockBinding(X,Z,Z),tt.set(C,Z))}function V(C,X,tt){let lt=l.get(X).get(C);c[lt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,lt,tt),c[lt]=tt)}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},it=null,Y={},d={},c={},m=new WeakMap,g=[],b=null,y=!1,u=null,x=null,S=null,M=null,_=null,v=null,p=null,w=new Vt(0,0,0),L=0,E=!1,D=null,R=null,z=null,I=null,F=null,G.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:bt,bindFramebuffer:Wt,getBoundFramebuffer:St,drawBuffers:Ot,useProgram:Jt,setBlending:jt,setMaterial:oe,setFlipSided:ne,setCullFace:be,setLineWidth:ge,setPolygonOffset:ze,setScissorTest:Se,activeTexture:Je,bindTexture:W,unbindTexture:Qe,compressedTexImage2D:ae,compressedTexImage3D:se,texImage2D:K,texImage3D:pt,pixelStorei:xt,getParameter:ut,updateUBOMapping:N,uniformBlockBinding:V,texStorage2D:P,texStorage3D:A,texSubImage2D:yt,texSubImage3D:we,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Ft,scissor:vt,viewport:k,reset:rt}}function Sy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,h=new WeakMap,f=new Set,d,m=new WeakMap,g=new Set,b=new FinalizationRegistry(P=>g.delete(P)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(P,A){return y?new OffscreenCanvas(P,A):ss("canvas")}function x(P,A,K){let pt=1,ut=Ft(P);if((ut.width>K||ut.height>K)&&(pt=K/Math.max(ut.width,ut.height)),pt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let xt=Math.floor(pt*ut.width),vt=Math.floor(pt*ut.height);d===void 0&&(d=u(xt,vt));let k=A?u(xt,vt):d;return k.width=xt,k.height=vt,k.getContext("2d").drawImage(P,0,0,xt,vt),Ut("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+xt+"x"+vt+")."),k}else return"data"in P&&Ut("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),P;return P}function S(P){return P.type===Ge&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,A,K,pt,ut,xt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let vt;pt&&(vt=t.get("EXT_texture_norm16"),vt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=A;if(A===i.RED&&(K===i.FLOAT&&(k=i.R32F),K===i.HALF_FLOAT&&(k=i.R16F),K===i.UNSIGNED_BYTE&&(k=i.R8),K===i.UNSIGNED_SHORT&&vt&&(k=vt.R16_EXT),K===i.SHORT&&vt&&(k=vt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(k=i.R8UI),K===i.UNSIGNED_SHORT&&(k=i.R16UI),K===i.UNSIGNED_INT&&(k=i.R32UI),K===i.BYTE&&(k=i.R8I),K===i.SHORT&&(k=i.R16I),K===i.INT&&(k=i.R32I)),A===i.RG&&(K===i.FLOAT&&(k=i.RG32F),K===i.HALF_FLOAT&&(k=i.RG16F),K===i.UNSIGNED_BYTE&&(k=i.RG8),K===i.UNSIGNED_SHORT&&vt&&(k=vt.RG16_EXT),K===i.SHORT&&vt&&(k=vt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(k=i.RG8UI),K===i.UNSIGNED_SHORT&&(k=i.RG16UI),K===i.UNSIGNED_INT&&(k=i.RG32UI),K===i.BYTE&&(k=i.RG8I),K===i.SHORT&&(k=i.RG16I),K===i.INT&&(k=i.RG32I)),A===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(k=i.RGB8UI),K===i.UNSIGNED_SHORT&&(k=i.RGB16UI),K===i.UNSIGNED_INT&&(k=i.RGB32UI),K===i.BYTE&&(k=i.RGB8I),K===i.SHORT&&(k=i.RGB16I),K===i.INT&&(k=i.RGB32I)),A===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),K===i.UNSIGNED_INT&&(k=i.RGBA32UI),K===i.BYTE&&(k=i.RGBA8I),K===i.SHORT&&(k=i.RGBA16I),K===i.INT&&(k=i.RGBA32I)),A===i.RGB&&(K===i.UNSIGNED_SHORT&&vt&&(k=vt.RGB16_EXT),K===i.SHORT&&vt&&(k=vt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),A===i.RGBA){let N=xt?Us:Kt.getTransfer(ut);K===i.FLOAT&&(k=i.RGBA32F),K===i.HALF_FLOAT&&(k=i.RGBA16F),K===i.UNSIGNED_BYTE&&(k=N===ie?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&vt&&(k=vt.RGBA16_EXT),K===i.SHORT&&vt&&(k=vt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function p(P,A){let K;return P?A===null||A===an||A===Di?K=i.DEPTH24_STENCIL8:A===Ge?K=i.DEPTH32F_STENCIL8:A===ps&&(K=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===an||A===Di?K=i.DEPTH_COMPONENT24:A===Ge?K=i.DEPTH_COMPONENT32F:A===ps&&(K=i.DEPTH_COMPONENT16),K}function w(P,A){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==ce&&P.minFilter!==De?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function L(P){let A=new WeakRef(P);n.get(P).__ref=A,g.add(A),b.register(P,A,A)}function E(P){let A=n.get(P).__ref;A!==void 0&&(g.delete(A),b.unregister(A))}function D(P){z(P.target)}function R(P){I(P.target)}function z(P){P.removeEventListener("dispose",D),E(P),O(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function I(P){P.removeEventListener("dispose",R),E(P),q(P)}function F(){for(let P of g){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):z(A))}g.clear(),f.clear()}function O(P){let A=n.get(P);if(A.__webglInit===void 0)return;let K=P.source,pt=m.get(K);if(pt){let ut=pt[A.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&U(P),Object.keys(pt).length===0&&m.delete(K)}n.remove(P)}function U(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let K=P.source,pt=m.get(K);delete pt[A.__cacheKey],o.memory.textures--}function q(P){let A=n.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let K=P.depthTexture;if(K&&K.renderTarget===P&&z(K),P.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(A.__webglFramebuffer[ut]))for(let xt=0;xt<A.__webglFramebuffer[ut].length;xt++)i.deleteFramebuffer(A.__webglFramebuffer[ut][xt]);else i.deleteFramebuffer(A.__webglFramebuffer[ut]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ut])}else{if(Array.isArray(A.__webglFramebuffer))for(let ut=0;ut<A.__webglFramebuffer.length;ut++)i.deleteFramebuffer(A.__webglFramebuffer[ut]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ut=0;ut<A.__webglColorRenderbuffer.length;ut++)A.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ut]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let pt=P.textures;for(let ut=0,xt=pt.length;ut<xt;ut++){let vt=n.get(pt[ut]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(pt[ut])}n.remove(P)}let j=0;function it(){j=0}function Y(){return j}function nt(P){j=P}function mt(){let P=j;return P>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function G(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ot(P,A){let K=n.get(P);if(P.isVideoTexture&&we(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let pt=P.image;if(pt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{jt(K,P,A);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+A)}function dt(P,A){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){jt(K,P,A);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+A)}function ct(P,A){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){jt(K,P,A);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+A)}function at(P,A){let K=n.get(P);if(P.version>0&&K.__version!==P.version){oe(K,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+A)}let bt={[ao]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[lo]:i.MIRRORED_REPEAT},Wt={[ce]:i.NEAREST,[Go]:i.NEAREST_MIPMAP_NEAREST,[jl]:i.NEAREST_MIPMAP_LINEAR,[De]:i.LINEAR,[Qh]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},St={[iu]:i.NEVER,[ic]:i.ALWAYS,[su]:i.LESS,[ec]:i.LEQUAL,[ru]:i.EQUAL,[nc]:i.GEQUAL,[ou]:i.GREATER,[au]:i.NOTEQUAL};function Ot(P,A){let K=A.magFilter,pt=A.minFilter;if(A.type===Ge&&A.format!==kn&&A.format!==Nn&&t.has("OES_texture_float_linear")===!1&&((K!==ce||pt!==ce&&pt!==Go)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=ce,pt=pt!==ce&&pt!==De&&A.mipmaps.length>0?Go:ce),i.texParameteri(P,i.TEXTURE_WRAP_S,bt[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,bt[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,bt[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Wt[K]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Wt[pt]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,St[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ce||A.minFilter!==jl&&A.minFilter!==Li||A.type===Ge&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Jt(P,A){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",D),L(A));let pt=A.source,ut=m.get(pt);ut===void 0&&(ut={},m.set(pt,ut));let xt=G(A);if(xt!==P.__cacheKey){ut[xt]===void 0&&(ut[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ut[xt].usedTimes++;let vt=ut[P.__cacheKey];vt!==void 0&&(ut[P.__cacheKey].usedTimes--,vt.usedTimes===0&&U(A)),P.__cacheKey=xt,P.__webglTexture=ut[xt].texture}return K}function It(P,A,K){return Math.floor(Math.floor(P/K)/A)}function me(P,A,K,pt){let xt=P.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,K,pt,A.data);else{xt.sort((rt,C)=>rt.start-C.start);let vt=0;for(let rt=1;rt<xt.length;rt++){let C=xt[vt],X=xt[rt],tt=C.start+C.count,Z=It(X.start,A.width,4),lt=It(C.start,A.width,4);X.start<=tt+1&&Z===lt&&It(X.start+X.count-1,A.width,4)===Z?C.count=Math.max(C.count,X.start+X.count-C.start):(++vt,xt[vt]=X)}xt.length=vt+1;let k=e.getParameter(i.UNPACK_ROW_LENGTH),N=e.getParameter(i.UNPACK_SKIP_PIXELS),V=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let rt=0,C=xt.length;rt<C;rt++){let X=xt[rt],tt=Math.floor(X.start/4),Z=Math.ceil(X.count/4),lt=tt%A.width,ft=Math.floor(tt/A.width),_t=Z,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(i.TEXTURE_2D,0,lt,ft,_t,ht,K,pt,A.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,k),e.pixelStorei(i.UNPACK_SKIP_PIXELS,N),e.pixelStorei(i.UNPACK_SKIP_ROWS,V)}}function jt(P,A,K){let pt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pt=i.TEXTURE_3D);let ut=Jt(P,A),xt=A.source;e.bindTexture(pt,P.__webglTexture,i.TEXTURE0+K);let vt=n.get(xt);if(xt.version!==vt.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ht=Kt.getPrimaries(Kt.workingColorSpace),Ct=A.colorSpace===Mn?null:Kt.getPrimaries(A.colorSpace),Et=A.colorSpace===Mn||ht===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let N=x(A.image,!1,s.maxTextureSize);N=Dt(A,N);let V=r.convert(A.format,A.colorSpace),rt=r.convert(A.type),C=v(A.internalFormat,V,rt,A.normalized,A.colorSpace,A.isVideoTexture);Ot(pt,A);let X,tt=A.mipmaps,Z=A.isVideoTexture!==!0,lt=vt.__version===void 0||ut===!0,ft=xt.dataReady,_t=w(A,N);if(A.isDepthTexture)C=p(A.format===Nn,A.type),lt&&(Z?e.texStorage2D(i.TEXTURE_2D,1,C,N.width,N.height):e.texImage2D(i.TEXTURE_2D,0,C,N.width,N.height,0,V,rt,null));else if(A.isDataTexture)if(tt.length>0){Z&&lt&&e.texStorage2D(i.TEXTURE_2D,_t,C,tt[0].width,tt[0].height);for(let ht=0,Ct=tt.length;ht<Ct;ht++)X=tt[ht],Z?ft&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,X.width,X.height,V,rt,X.data):e.texImage2D(i.TEXTURE_2D,ht,C,X.width,X.height,0,V,rt,X.data);A.generateMipmaps=!1}else Z?(lt&&e.texStorage2D(i.TEXTURE_2D,_t,C,N.width,N.height),ft&&me(A,N,V,rt)):e.texImage2D(i.TEXTURE_2D,0,C,N.width,N.height,0,V,rt,N.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Z&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,C,tt[0].width,tt[0].height,N.depth);for(let ht=0,Ct=tt.length;ht<Ct;ht++)if(X=tt[ht],A.format!==Ye)if(V!==null)if(Z){if(ft)if(A.layerUpdates.size>0){let Et=uc(X.width,X.height,A.format,A.type);for(let gt of A.layerUpdates){let Nt=X.data.subarray(gt*Et/X.data.BYTES_PER_ELEMENT,(gt+1)*Et/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,gt,X.width,X.height,1,V,Nt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,X.width,X.height,N.depth,V,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,C,X.width,X.height,N.depth,0,X.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,X.width,X.height,N.depth,V,rt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,C,X.width,X.height,N.depth,0,V,rt,X.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Z&&lt&&e.texStorage2D(i.TEXTURE_2D,_t,C,tt[0].width,tt[0].height);for(let ht=0,Ct=tt.length;ht<Ct;ht++)X=tt[ht],A.format!==Ye?V!==null?Z?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,X.width,X.height,V,X.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,C,X.width,X.height,0,X.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?ft&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,X.width,X.height,V,rt,X.data):e.texImage2D(i.TEXTURE_2D,ht,C,X.width,X.height,0,V,rt,X.data)}else if(A.isDataArrayTexture)if(Z){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,C,N.width,N.height,N.depth),ft)if(A.layerUpdates.size>0){let ht=uc(N.width,N.height,A.format,A.type);for(let Ct of A.layerUpdates){let Et=N.data.subarray(Ct*ht/N.data.BYTES_PER_ELEMENT,(Ct+1)*ht/N.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ct,N.width,N.height,1,V,rt,Et)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,V,rt,N.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,N.width,N.height,N.depth,0,V,rt,N.data);else if(A.isData3DTexture)Z?(lt&&e.texStorage3D(i.TEXTURE_3D,_t,C,N.width,N.height,N.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,V,rt,N.data)):e.texImage3D(i.TEXTURE_3D,0,C,N.width,N.height,N.depth,0,V,rt,N.data);else if(A.isFramebufferTexture){if(lt)if(Z)e.texStorage2D(i.TEXTURE_2D,_t,C,N.width,N.height);else{let ht=N.width,Ct=N.height;for(let Et=0;Et<_t;Et++)e.texImage2D(i.TEXTURE_2D,Et,C,ht,Ct,0,V,rt,null),ht>>=1,Ct>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),N.hasAttribute("drawable")||N.setAttribute("drawable",""),N.parentNode!==ht){ht.appendChild(N),f.add(A),ht.onpaint=Nt=>{let te=Nt.changedElements;for(let Fe of f)te.includes(Fe.image)&&(Fe.needsUpdate=!0)},ht.requestPaint();return}let Ct;try{Ct=ht.getElementImageDefaultSize(N)}catch(Nt){if(Nt.name!=="InvalidStateError")throw Nt;ht.requestPaint();return}let Et=Math.ceil(Ct.width),gt=Math.ceil(Ct.height);if(Et===0||gt===0)return;(lt||P.__width!==Et||P.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Et,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Et,P.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,N,{width:Et,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(Z&&lt){let ht=Ft(tt[0]);e.texStorage2D(i.TEXTURE_2D,_t,C,ht.width,ht.height)}for(let ht=0,Ct=tt.length;ht<Ct;ht++)X=tt[ht],Z?ft&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,V,rt,X):e.texImage2D(i.TEXTURE_2D,ht,C,V,rt,X);A.generateMipmaps=!1}else if(Z){if(lt){let ht=Ft(N);e.texStorage2D(i.TEXTURE_2D,_t,C,ht.width,ht.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,V,rt,N)}else e.texImage2D(i.TEXTURE_2D,0,C,V,rt,N);S(A)&&A.mipmapsAutoUpdate===!0&&M(pt),vt.__version=xt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function oe(P,A,K){if(A.image.length!==6)return;let pt=Jt(P,A),ut=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);let xt=n.get(ut);if(ut.version!==xt.__version||pt===!0){e.activeTexture(i.TEXTURE0+K);let vt=Kt.getPrimaries(Kt.workingColorSpace),k=A.colorSpace===Mn?null:Kt.getPrimaries(A.colorSpace),N=A.colorSpace===Mn||vt===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let V=A.isCompressedTexture||A.image[0].isCompressedTexture,rt=A.image[0]&&A.image[0].isDataTexture,C=[];for(let gt=0;gt<6;gt++)!V&&!rt?C[gt]=x(A.image[gt],!0,s.maxCubemapSize):C[gt]=rt?A.image[gt].image:A.image[gt],C[gt]=Dt(A,C[gt]);let X=C[0],tt=r.convert(A.format,A.colorSpace),Z=r.convert(A.type),lt=v(A.internalFormat,tt,Z,A.normalized,A.colorSpace),ft=A.isVideoTexture!==!0,_t=xt.__version===void 0||pt===!0,ht=ut.dataReady,Ct=w(A,X);Ot(i.TEXTURE_CUBE_MAP,A);let Et;if(A.isDepthTexture){if(lt=p(A.format===Nn,A.type),_t)if(ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,lt,X.width,X.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,X.width,X.height,0,tt,Z,null)}else if(V){ft&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,lt,X.width,X.height);for(let gt=0;gt<6;gt++){Et=C[gt].mipmaps;for(let Nt=0;Nt<Et.length;Nt++){let te=Et[Nt];A.format!==Ye?tt!==null?ft?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,0,0,te.width,te.height,tt,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,lt,te.width,te.height,0,te.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,0,0,te.width,te.height,tt,Z,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,lt,te.width,te.height,0,tt,Z,te.data)}}}else{if(Et=A.mipmaps,ft&&_t){Et.length>0&&Ct++;let gt=Ft(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,lt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(rt){ft?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,C[gt].width,C[gt].height,tt,Z,C[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,C[gt].width,C[gt].height,0,tt,Z,C[gt].data);for(let Nt=0;Nt<Et.length;Nt++){let Fe=Et[Nt].image[gt].image;ft?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,0,0,Fe.width,Fe.height,tt,Z,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,lt,Fe.width,Fe.height,0,tt,Z,Fe.data)}}else{ft?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,tt,Z,C[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,tt,Z,C[gt]);for(let Nt=0;Nt<Et.length;Nt++){let te=Et[Nt];ft?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,0,0,tt,Z,te.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,lt,tt,Z,te.image[gt])}}}S(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xt.__version=ut.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ne(P,A,K,pt,ut,xt){let vt=r.convert(K.format,K.colorSpace),k=r.convert(K.type),N=v(K.internalFormat,vt,k,K.normalized,K.colorSpace),V=n.get(A),rt=n.get(K);if(rt.__renderTarget=A,!V.__hasExternalTextures){let C=Math.max(1,A.width>>xt),X=Math.max(1,A.height>>xt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,xt,N,C,X,A.depth,0,vt,k,null):e.texImage2D(ut,xt,N,C,X,0,vt,k,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),yt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,ut,rt.__webglTexture,0,se(A)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,ut,rt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(P,A,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let pt=A.depthTexture,ut=pt&&pt.isDepthTexture?pt.type:null,xt=p(A.stencilBuffer,ut),vt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(A),xt,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(A),xt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,xt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,P)}else{let pt=A.textures;for(let ut=0;ut<pt.length;ut++){let xt=pt[ut],vt=r.convert(xt.format,xt.colorSpace),k=r.convert(xt.type),N=v(xt.internalFormat,vt,k,xt.normalized,xt.colorSpace);yt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(A),N,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(A),N,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,N,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(P,A,K){let pt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(A.depthTexture);ut.__renderTarget=A;let xt=pt?A.depthTexture.image[0]:A.depthTexture.image;(!ut.__webglTexture||xt.width!==A.width||xt.height!==A.height)&&(xt.width=A.width,xt.height=A.height,A.depthTexture.needsUpdate=!0),pt?at(A.depthTexture,0):ot(A.depthTexture,0);let vt=ut.__webglTexture,k=se(A),N=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,V=A.depthTexture.format===Nn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===kn)yt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,N,vt,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,V,N,vt,0);else if(A.depthTexture.format===Nn)yt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,N,vt,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,V,N,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(P){let A=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let pt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pt){let ut=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pt.removeEventListener("dispose",ut)};pt.addEventListener("dispose",ut),A.__depthDisposeCallback=ut}A.__boundDepthTexture=pt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let pt=0;pt<6;pt++)ge(A.__webglFramebuffer[pt],P,pt);else P.texture.mipmaps.length>0?ge(A.__webglFramebuffer[0],P,0):ge(A.__webglFramebuffer,P,0);else if(K){A.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[pt]),A.__webglDepthbuffer[pt]===void 0)A.__webglDepthbuffer[pt]=i.createRenderbuffer(),be(A.__webglDepthbuffer[pt],P,!1);else{let ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,xt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),be(A.__webglDepthbuffer,P,!1);else{let ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(P,A,K){let pt=n.get(P);A!==void 0&&ne(pt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&ze(P)}function Je(P){let A=P.texture,K=n.get(P),pt=n.get(A);P.addEventListener("dispose",R),L(P);let ut=P.textures,xt=P.isWebGLCubeRenderTarget===!0,vt=ut.length>1;if(vt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=A.version,o.memory.textures++),xt){K.__webglFramebuffer=[];for(let k=0;k<6;k++)if(A.mipmaps.length>0){K.__webglFramebuffer[k]=[];for(let N=0;N<A.mipmaps.length;N++)K.__webglFramebuffer[k][N]=i.createFramebuffer()}else K.__webglFramebuffer[k]=i.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let k=0;k<A.mipmaps.length;k++)K.__webglFramebuffer[k]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(vt)for(let k=0,N=ut.length;k<N;k++){let V=n.get(ut[k]);V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&yt(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let k=0;k<ut.length;k++){let N=ut[k];K.__webglColorRenderbuffer[k]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[k]);let V=r.convert(N.format,N.colorSpace),rt=r.convert(N.type),C=v(N.internalFormat,V,rt,N.normalized,N.colorSpace,P.isXRRenderTarget===!0),X=se(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,C,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,K.__webglColorRenderbuffer[k])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),be(K.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,A);for(let k=0;k<6;k++)if(A.mipmaps.length>0)for(let N=0;N<A.mipmaps.length;N++)ne(K.__webglFramebuffer[k][N],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,N);else ne(K.__webglFramebuffer[k],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);S(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let k=0,N=ut.length;k<N;k++){let V=ut[k],rt=n.get(V),C=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(C=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,rt.__webglTexture),Ot(C,V),ne(K.__webglFramebuffer,P,V,i.COLOR_ATTACHMENT0+k,C,0),S(V)&&M(C)}e.unbindTexture()}else{let k=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,pt.__webglTexture),Ot(k,A),A.mipmaps.length>0)for(let N=0;N<A.mipmaps.length;N++)ne(K.__webglFramebuffer[N],P,A,i.COLOR_ATTACHMENT0,k,N);else ne(K.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,k,0);S(A)?M(k):A.mipmaps.length>0&&i.texParameteri(k,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ze(P)}function W(P){let A=P.textures;for(let K=0,pt=A.length;K<pt;K++){let ut=A[K];if(S(ut)&&ut.mipmapsAutoUpdate===!0){let xt=_(P),vt=n.get(ut).__webglTexture;e.bindTexture(xt,vt),M(xt),e.unbindTexture()}}}let Qe=[];function ae(P){if(P.samples>0){if(yt(P)===!1){let A=P.textures,K=P.width,pt=P.height,ut=i.COLOR_BUFFER_BIT,xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(P),k=A.length>1;if(k)for(let V=0;V<A.length;V++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let V=0;V<A.length;V++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),k){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[V]);let rt=n.get(A[V]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,K,pt,0,0,K,pt,ut,i.NEAREST),c===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+V),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Qe.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k)for(let V=0;V<A.length;V++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,vt.__webglColorRenderbuffer[V]);let rt=n.get(A[V]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function se(P){return Math.min(s.maxSamples,P.samples)}function yt(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function we(P){let A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Dt(P,A){let K=P.colorSpace,pt=P.format,ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Ci&&K!==Mn&&(Kt.getTransfer(K)===ie?(pt!==Ye||ut!==on)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",K)),A}function Ft(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=mt,this.resetTextureUnits=it,this.getTextureUnits=Y,this.setTextureUnits=nt,this.setTexture2D=ot,this.setTexture2DArray=dt,this.setTexture3D=ct,this.setTextureCube=at,this.rebindTextures=Se,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=yt,this.dispose=F}function Ay(i,t){function e(n,s=Mn){let r,o=Kt.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ql)return i.BYTE;if(n===$l)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===an)return i.UNSIGNED_INT;if(n===Ge)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===Kl)return i.ALPHA;if(n===Jl)return i.RGB;if(n===Ye)return i.RGBA;if(n===kn)return i.DEPTH_COMPONENT;if(n===Nn)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===jo)return i.RED_INTEGER;if(n===ui)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===rr||n===or||n===ar||n===lr)if(o===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Zo||n===Ko||n===Jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===ta||n===ea||n===na||n===ia||n===cr||n===sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qo||n===ta)return o===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ea)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===na)return r.COMPRESSED_R11_EAC;if(n===ia)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cr)return r.COMPRESSED_RG11_EAC;if(n===sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===ya||n===xa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===aa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===va||n===wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_a)return o===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ma||n===ba||n===hr||n===Sa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ma)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ey=`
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

}`,wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ys(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Me({vertexShader:Ty,fragmentShader:Ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends Pn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,m=null,g=null,b=typeof XRWebGLBinding<"u",y=new wc,u={},x=e.getContextAttributes(),S=null,M=null,_=[],v=[],p=new kt,w=null,L=null,E=new je;E.viewport=new pe;let D=new je;D.viewport=new pe;let R=[E,D],z=new Vo,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ot=_[G];return ot===void 0&&(ot=new as,_[G]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(G){let ot=_[G];return ot===void 0&&(ot=new as,_[G]=ot),ot.getGripSpace()},this.getHand=function(G){let ot=_[G];return ot===void 0&&(ot=new as,_[G]=ot),ot.getHandSpace()};function O(G){let ot=v.indexOf(G.inputSource);if(ot===-1)return;let dt=_[ot];dt!==void 0&&(dt.update(G.inputSource,G.frame,l||o),dt.dispatchEvent({type:G.type,data:G.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",q);for(let G=0;G<_.length;G++){let ot=v[G];ot!==null&&(v[G]=null,_[G].disconnect(ot))}I=null,F=null,y.reset();for(let G in u)delete u[G];if(t.setRenderTarget(S),m=null,d=null,f=null,s=null,M=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(p.width,p.height,!1),L!==null){let G=L.camera;G.fov=L.fov,G.zoom=L.zoom,G.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,ct=null,at=null;x.depth&&(at=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=x.stencil?Nn:kn,ct=x.stencil?Di:an);let bt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ne(d.textureWidth,d.textureHeight,{format:Ye,type:on,depthTexture:new vn(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ne(m.framebufferWidth,m.framebufferHeight,{format:Ye,type:on,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function q(G){for(let ot=0;ot<G.removed.length;ot++){let dt=G.removed[ot],ct=v.indexOf(dt);ct>=0&&(v[ct]=null,_[ct].disconnect(dt))}for(let ot=0;ot<G.added.length;ot++){let dt=G.added[ot],ct=v.indexOf(dt);if(ct===-1){for(let bt=0;bt<_.length;bt++)if(bt>=v.length){v.push(dt),ct=bt;break}else if(v[bt]===null){v[bt]=dt,ct=bt;break}if(ct===-1)break}let at=_[ct];at&&at.connect(dt)}}function j(G,ot){ot===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ot.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ot=G.near,dt=G.far;y.texture!==null&&(y.depthNear>0&&(ot=y.depthNear),y.depthFar>0&&(dt=y.depthFar)),z.near=D.near=E.near=ot,z.far=D.far=E.far=dt,(I!==z.near||F!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,F=z.far),z.layers.mask=G.layers.mask|6,E.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;let ct=G.parent,at=z.cameras;j(z,ct);for(let bt=0;bt<at.length;bt++)j(at[bt],ct);z.projectionMatrix.copy(E.projectionMatrix),z.projectionMatrixInverse.copy(E.projectionMatrixInverse),L===null&&G.isPerspectiveCamera&&(L={camera:G,fov:G.fov,zoom:G.zoom}),it(G,z,ct)};function it(G,ot,dt){dt===null?G.matrix.copy(ot.matrixWorld):(G.matrix.copy(dt.matrixWorld),G.matrix.invert(),G.matrix.multiply(ot.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ot.projectionMatrix),G.projectionMatrixInverse.copy(ot.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ho*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(z)},this.getCameraTexture=function(G){return u[G]};let Y=null;function nt(G,ot){if(h=ot.getViewerPose(l||o),g=ot,h!==null){let dt=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let ct=!1;dt.length!==z.cameras.length&&(z.cameras.length=0,ct=!0);for(let St=0;St<dt.length;St++){let Ot=dt[St],Jt=null;if(m!==null)Jt=m.getViewport(Ot);else{let me=f.getViewSubImage(d,Ot);Jt=me.viewport,St===0&&(t.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),t.setRenderTarget(M))}let It=R[St];It===void 0&&(It=new je,It.layers.enable(St),It.viewport=new pe,R[St]=It),It.matrix.fromArray(Ot.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Ot.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),St===0&&(z.matrix.copy(It.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ct===!0&&z.cameras.push(It)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let St=f.getDepthInformation(dt[0]);St&&St.isValid&&St.texture&&y.init(St,s.renderState)}if(at&&at.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let St=0;St<dt.length;St++){let Ot=dt[St].camera;if(Ot){let Jt=u[Ot];Jt||(Jt=new Ys,u[Ot]=Jt);let It=f.getCameraImage(Ot);Jt.sourceTexture=It}}}}for(let dt=0;dt<_.length;dt++){let ct=v[dt],at=_[dt];ct!==null&&at!==void 0&&at.update(ct,ot,l||o)}Y&&Y(G,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let mt=new Uu;mt.setAnimationLoop(nt),this.setAnimationLoop=function(G){Y=G},this.dispose=function(){}}},Cy=new ye,$u=new Ht;$u.set(-1,0,0,0,1,0,0,0,1);function zy(i,t){function e(y,u){y.matrixAutoUpdate===!0&&y.updateMatrix(),u.value.copy(y.matrix)}function n(y,u){u.color.getRGB(y.fogColor.value,lc(i)),u.isFog?(y.fogNear.value=u.near,y.fogFar.value=u.far):u.isFogExp2&&(y.fogDensity.value=u.density)}function s(y,u,x,S,M){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(y,u):u.isMeshLambertMaterial?(r(y,u),u.envMap&&(y.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(y,u),f(y,u)):u.isMeshPhongMaterial?(r(y,u),h(y,u),u.envMap&&(y.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(y,u),d(y,u),u.isMeshPhysicalMaterial&&m(y,u,M)):u.isMeshMatcapMaterial?(r(y,u),g(y,u)):u.isMeshDepthMaterial?r(y,u):u.isMeshDistanceMaterial?(r(y,u),b(y,u)):u.isMeshNormalMaterial?r(y,u):u.isLineBasicMaterial?(o(y,u),u.isLineDashedMaterial&&a(y,u)):u.isPointsMaterial?c(y,u,x,S):u.isSpriteMaterial?l(y,u):u.isShadowMaterial?(y.color.value.copy(u.color),y.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(y,u){y.opacity.value=u.opacity,u.color&&y.diffuse.value.copy(u.color),u.emissive&&y.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(y.map.value=u.map,e(u.map,y.mapTransform)),u.alphaMap&&(y.alphaMap.value=u.alphaMap,e(u.alphaMap,y.alphaMapTransform)),u.bumpMap&&(y.bumpMap.value=u.bumpMap,e(u.bumpMap,y.bumpMapTransform),y.bumpScale.value=u.bumpScale,u.side===$e&&(y.bumpScale.value*=-1)),u.normalMap&&(y.normalMap.value=u.normalMap,e(u.normalMap,y.normalMapTransform),y.normalScale.value.copy(u.normalScale),u.side===$e&&y.normalScale.value.negate()),u.displacementMap&&(y.displacementMap.value=u.displacementMap,e(u.displacementMap,y.displacementMapTransform),y.displacementScale.value=u.displacementScale,y.displacementBias.value=u.displacementBias),u.emissiveMap&&(y.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,y.emissiveMapTransform)),u.specularMap&&(y.specularMap.value=u.specularMap,e(u.specularMap,y.specularMapTransform)),u.alphaTest>0&&(y.alphaTest.value=u.alphaTest);let x=t.get(u),S=x.envMap,M=x.envMapRotation;S&&(y.envMap.value=S,y.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply($u),y.reflectivity.value=u.reflectivity,y.ior.value=u.ior,y.refractionRatio.value=u.refractionRatio),u.lightMap&&(y.lightMap.value=u.lightMap,y.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,y.lightMapTransform)),u.aoMap&&(y.aoMap.value=u.aoMap,y.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,y.aoMapTransform))}function o(y,u){y.diffuse.value.copy(u.color),y.opacity.value=u.opacity,u.map&&(y.map.value=u.map,e(u.map,y.mapTransform))}function a(y,u){y.dashSize.value=u.dashSize,y.totalSize.value=u.dashSize+u.gapSize,y.scale.value=u.scale}function c(y,u,x,S){y.diffuse.value.copy(u.color),y.opacity.value=u.opacity,y.size.value=u.size*x,y.scale.value=S*.5,u.map&&(y.map.value=u.map,e(u.map,y.uvTransform)),u.alphaMap&&(y.alphaMap.value=u.alphaMap,e(u.alphaMap,y.alphaMapTransform)),u.alphaTest>0&&(y.alphaTest.value=u.alphaTest)}function l(y,u){y.diffuse.value.copy(u.color),y.opacity.value=u.opacity,y.rotation.value=u.rotation,u.map&&(y.map.value=u.map,e(u.map,y.mapTransform)),u.alphaMap&&(y.alphaMap.value=u.alphaMap,e(u.alphaMap,y.alphaMapTransform)),u.alphaTest>0&&(y.alphaTest.value=u.alphaTest)}function h(y,u){y.specular.value.copy(u.specular),y.shininess.value=Math.max(u.shininess,1e-4)}function f(y,u){u.gradientMap&&(y.gradientMap.value=u.gradientMap)}function d(y,u){y.metalness.value=u.metalness,u.metalnessMap&&(y.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,y.metalnessMapTransform)),y.roughness.value=u.roughness,u.roughnessMap&&(y.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,y.roughnessMapTransform)),u.envMap&&(y.envMapIntensity.value=u.envMapIntensity)}function m(y,u,x){y.ior.value=u.ior,u.diffuseRoughness>0&&(y.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),u.sheen>0&&(y.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),y.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(y.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,y.sheenColorMapTransform)),u.sheenRoughnessMap&&(y.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,y.sheenRoughnessMapTransform))),u.clearcoat>0&&(y.clearcoat.value=u.clearcoat,y.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(y.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,y.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(y.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===$e&&y.clearcoatNormalScale.value.negate())),u.dispersion>0&&(y.dispersion.value=u.dispersion),u.retroreflectivity>0&&(y.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(y.iridescence.value=u.iridescence,y.iridescenceIOR.value=u.iridescenceIOR,y.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(y.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,y.iridescenceMapTransform)),u.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),u.transmission>0&&(y.transmission.value=u.transmission,y.transmissionSamplerMap.value=x.texture,y.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(y.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,y.transmissionMapTransform)),y.thickness.value=u.thickness,u.thicknessMap&&(y.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=u.attenuationDistance,y.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(y.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(y.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=u.specularIntensity,y.specularColor.value.copy(u.specularColor),u.specularColorMap&&(y.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,y.specularColorMapTransform)),u.specularIntensityMap&&(y.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,y.specularIntensityMapTransform))}function g(y,u){u.matcap&&(y.matcap.value=u.matcap)}function b(y,u){let x=t.get(u).light;y.referencePosition.value.setFromMatrixPosition(x.matrixWorld),y.nearDistance.value=x.shadow.camera.near,y.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ry(i,t,e,n){let s={},r={};function o(x,S){let M=S.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,S){let M=s[x.id];M===void 0&&(g(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",y));let _=S.program;n.updateUBOMapping(x,_);let v=t.render.frame;r[x.id]!==v&&(l(x),r[x.id]=v)}function c(x){let S=i.createBuffer(),M=x.__size,_=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,_),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],M=x.uniforms,_=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,p=M.length;v<p;v++){let w=M[v];if(Array.isArray(w))for(let L=0,E=w.length;L<E;L++)h(w[L],v,L,_);else h(w,v,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,M,_){if(d(x,S,M,_)===!0){let v=x.__offset,p=x.value;if(Array.isArray(p)){let w=0;for(let L=0;L<p.length;L++){let E=p[L],D=b(E,!0);f(E,x.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function f(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function d(x,S,M,_){let v=x.value,p=S+"_"+M;if(Array.isArray(v)){_[p]===void 0&&(_[p]=[]);let w=_[p],L=!1;for(let E=0;E<v.length;E++)m(v[E],w,E)===!0&&(L=!0);return L}return m(v,_,p)}function m(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{let _=S[M];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(_.equals(x)===!1)return _.copy(x),!0}}return!1}function g(x){let S=x.uniforms,M=0,_=16;for(let p=0,w=S.length;p<w;p++){let L=Array.isArray(S[p])?S[p]:[S[p]];for(let E=0,D=L.length;E<D;E++){let R=L[E],z=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(S[p])||Array.isArray(R.value),F=M;for(let U=0,q=z.length;U<q;U++){let j=z[U],it=b(j,I),Y=M%_,nt=Y%it.boundary,mt=Y+nt;M+=nt,mt!==0&&_-mt<it.storage&&(M+=_-mt),U===0&&(F=M),M+=it.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((M-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let v=M%_;return v>0&&(M+=_-v),x.__size=M,x.__cache={},this}function b(x,S){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function y(x){let S=x.target;S.removeEventListener("dispose",y),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:u}}var ky=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function Py(){return Fn===null&&(Fn=new ri(ky,16,16,ui,wn),Fn.name="DFG_LUT",Fn.minFilter=De,Fn.magFilter=De,Fn.wrapS=zn,Fn.wrapT=zn,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var ka=class{constructor(t={}){let{canvas:e=cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:m=on}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let b=m,y=new Set([$o,qo,jo]),u=new Set([on,an,ps,Di,Wo,Xo]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,v=null,p=[],w=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,R=null,z=null,I=null,F=null;this._outputColorSpace=sn;let O=0,U=0,q=null,j=-1,it=null,Y=new pe,nt=new pe,mt=null,G=new Vt(0),ot=0,dt=e.width,ct=e.height,at=1,bt=null,Wt=null,St=new pe(0,0,dt,ct),Ot=new pe(0,0,dt,ct),Jt=!1,It=new ki,me=new go,jt=!1,oe=!1,ne=new ye,be=new H,ge=new pe,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Je(){return q===null?at:1}let W=n;function Qe(T,B){return e.getContext(T,B)}let ae,se,yt,we,Dt,Ft,P,A,K,pt,ut,xt,vt,k,N,V,rt,C,X,tt,Z,lt,ft;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",gt,!1),W===null){let B="webgl2";if(W=Qe(B,T),W===null)throw Qe(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(T){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Bt("WebGLRenderer: "+T.message),T}function _t(){ae=new Hg(W),ae.init(),Z=new Ay(W,ae),se=new Pg(W,ae,t,Z),yt=new by(W,ae),se.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),z=W.createFramebuffer(),I=W.createFramebuffer(),F=W.createFramebuffer(),we=new jg(W),Dt=new cy,Ft=new Sy(W,ae,yt,Dt,se,Z,we),P=new Gg(E),A=new Xf(W),lt=new Rg(W,A),K=new Wg(W,A,we,lt),pt=new $g(W,K,A,lt,we),C=new qg(W,se,Ft),N=new Ig(Dt),ut=new ly(E,P,ae,se,lt,N),xt=new zy(E,Dt),vt=new uy,k=new yy(ae),rt=new zg(E,P,yt,pt,g,c),V=new My(E,pt,se),ft=new Ry(W,we,se,yt),X=new kg(W,ae,we),tt=new Xg(W,ae,we),we.programs=ut.programs,E.capabilities=se,E.extensions=ae,E.properties=Dt,E.renderLists=vt,E.shadowMap=V,E.state=yt,E.info=we}b!==on&&(L=new Zg(b,e.width,e.height,a,s,r));let ht=new Mc(E,W);this.xr=ht,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(T){T===void 0||T===at||(at=T,this.setSize(dt,ct,!1))},this.getSize=function(T){return T.set(dt,ct)},this.setSize=function(T,B,st=!0){if(ht.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=T,ct=B,e.width=Math.floor(T*at),e.height=Math.floor(B*at),st===!0&&(e.style.width=T+"px",e.style.height=B+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(dt*at,ct*at).floor()},this.setDrawingBufferSize=function(T,B,st){dt=T,ct=B,at=st,e.width=Math.floor(T*st),e.height=Math.floor(B*st),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(b===on){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Y)},this.getViewport=function(T){return T.copy(St)},this.setViewport=function(T,B,st,Q){T.isVector4?St.set(T.x,T.y,T.z,T.w):St.set(T,B,st,Q),yt.viewport(Y.copy(St).multiplyScalar(Je()).round())},this.getScissor=function(T){return T.copy(Ot)},this.setScissor=function(T,B,st,Q){T.isVector4?Ot.set(T.x,T.y,T.z,T.w):Ot.set(T,B,st,Q),yt.scissor(nt.copy(Ot).multiplyScalar(Je()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(T){yt.setScissorTest(Jt=T)},this.setOpaqueSort=function(T){bt=T},this.setTransparentSort=function(T){Wt=T},this.getClearColor=function(T){return T.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,st=!0){let Q=0;if(T){let et=!1;if(q!==null){let wt=q.texture.format;et=y.has(wt)}if(et){let wt=q.texture.type,zt=u.has(wt),Mt=rt.getClearColor(),Tt=rt.getClearAlpha(),Lt=Mt.r,Gt=Mt.g,Zt=Mt.b;zt?(x[0]=Lt,x[1]=Gt,x[2]=Zt,x[3]=Tt,W.clearBufferuiv(W.COLOR,0,x)):(S[0]=Lt,S[1]=Gt,S[2]=Zt,S[3]=Tt,W.clearBufferiv(W.COLOR,0,S))}else Q|=W.COLOR_BUFFER_BIT}B&&(Q|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(Q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&W.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),R=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),L!==null&&L.dispose(),rt.dispose(),vt.dispose(),k.dispose(),Ft.dispose(),Dt.dispose(),P.dispose(),pt.dispose(),K.dispose(),lt.dispose(),ft.dispose(),ut.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Gc),ht.removeEventListener("sessionend",Hc),vi.stop()};function Ct(T){T.preventDefault(),rc("WebGLRenderer: Context Lost."),D=!0}function Et(){rc("WebGLRenderer: Context Restored."),D=!1;let T=we.autoReset,B=V.enabled,st=V.autoUpdate,Q=V.needsUpdate,et=V.type;_t(),we.autoReset=T,V.enabled=B,V.autoUpdate=st,V.needsUpdate=Q,V.type=et}function gt(T){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Nt(T){let B=T.target;B.removeEventListener("dispose",Nt),te(B)}function te(T){Fe(T),Dt.remove(T)}function Fe(T){let B=Dt.get(T).programs;B!==void 0&&(B.forEach(function(st){ut.releaseProgram(st)}),(T.isShaderMaterial||T.isNodeMaterial)&&ut.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,st,Q,et,wt){B===null&&(B=ze);let zt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Mt=qd(T,B,st,Q,et);yt.setMaterial(Q,zt);let Tt=st.index,Lt=1;if(Q.wireframe===!0){if(Tt=K.getWireframeAttribute(st),Tt===void 0)return;Lt=2}let Gt=st.drawRange,Zt=st.attributes.position,Pt=Gt.start*Lt,qt=(Gt.start+Gt.count)*Lt;wt!==null&&(Pt=Math.max(Pt,wt.start*Lt),qt=Math.min(qt,(wt.start+wt.count)*Lt)),Tt!==null?(Pt=Math.max(Pt,0),qt=Math.min(qt,Tt.count)):Zt!=null&&(Pt=Math.max(Pt,0),qt=Math.min(qt,Zt.count));let _e=qt-Pt;if(_e<0||_e===1/0)return;lt.setup(et,Q,Mt,st,Tt);let he,le=X;if(Tt!==null&&(he=A.get(Tt),le=tt,le.setIndex(he)),et.isMesh)Q.wireframe===!0?(yt.setLineWidth(Q.wireframeLinewidth*Je()),le.setMode(W.LINES)):le.setMode(W.TRIANGLES);else if(et.isLine){let Ue=Q.linewidth;Ue===void 0&&(Ue=1),yt.setLineWidth(Ue*Je()),et.isLineSegments?le.setMode(W.LINES):et.isLineLoop?le.setMode(W.LINE_LOOP):le.setMode(W.LINE_STRIP)}else et.isPoints?le.setMode(W.POINTS):et.isSprite&&le.setMode(W.TRIANGLES);if(et.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))le.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Ue=et._multiDrawStarts,Rt=et._multiDrawCounts,Xe=et._multiDrawCount,ee=Tt?A.get(Tt).bytesPerElement:1,wi=Dt.get(Q).currentProgram.getUniforms();for(let Oe=0;Oe<Xe;Oe++)wi.setValue(W,"_gl_DrawID",Oe),le.render(Ue[Oe]/ee,Rt[Oe])}else if(et.isInstancedMesh)le.renderInstances(Pt,_e,et.count);else if(st.isInstancedBufferGeometry){let Ue=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Rt=Math.min(st.instanceCount,Ue);le.renderInstances(Pt,_e,Rt)}else le.render(Pt,_e)};function Cs(T,B,st,Q){R!==null&&T.isNodeMaterial&&R.setObject(Q,T),jt===!0&&N.setState(T,st,!1),T.transparent===!0&&T.side===dn&&T.forceSinglePass===!1?(T.side=$e,T.needsUpdate=!0,zs(T,B,Q),T.side=un,T.needsUpdate=!0,zs(T,B,Q),T.side=dn):zs(T,B,Q)}this.compile=function(T,B,st=null){st===null&&(st=T),R!==null&&R.renderStart(T,B,st),v=k.get(st),v.init(B),w.push(v),st.traverseVisible(function(et){et.isLight&&et.layers.test(B.layers)&&(v.pushLight(et),et.castShadow&&v.pushShadow(et))}),T!==st&&T.traverseVisible(function(et){et.isLight&&et.layers.test(B.layers)&&(v.pushLight(et),et.castShadow&&v.pushShadow(et))}),v.setupLights(),R!==null&&R.updateLights(v.state.lightsArray),oe=this.localClippingEnabled,jt=N.init(this.clippingPlanes,oe),jt===!0&&N.setGlobalState(this.clippingPlanes,B),R!==null&&V.render(v.state.shadowsArray,st,B);let Q=new Set;return T.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let wt=et.material;if(wt)if(Array.isArray(wt))for(let zt=0;zt<wt.length;zt++){let Mt=wt[zt];Cs(Mt,st,B,et),Q.add(Mt)}else Cs(wt,st,B,et),Q.add(wt)}),v=w.pop(),R!==null&&R.renderEnd(),Q},this.compileAsync=function(T,B,st=null){let Q=this.compile(T,B,st);return new Promise(et=>{function wt(){if(Q.forEach(function(zt){let Tt=Dt.get(zt).currentProgram;(Tt===void 0||Tt.isReady())&&Q.delete(zt)}),Q.size===0){et(T);return}setTimeout(wt,10)}ae.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Za=null;function Xd(T){Za&&Za(T)}function Gc(){vi.stop()}function Hc(){vi.start()}let vi=new Uu;vi.setAnimationLoop(Xd),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(T){Za=T,ht.setAnimationLoop(T),T===null?vi.stop():vi.start()},ht.addEventListener("sessionstart",Gc),ht.addEventListener("sessionend",Hc),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;R!==null&&R.renderStart(T,B);let st=ht.enabled===!0&&ht.isPresenting===!0,Q=L!==null&&(q===null||st)&&L.begin(E,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(B),B=ht.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,B,q),v=k.get(T,w.length),v.init(B),v.state.textureUnits=Ft.getTextureUnits(),w.push(v),ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?me.setFromArrayCamera(B):It.setFromProjectionMatrix(ne,cn,B.reversedDepth),oe=this.localClippingEnabled,jt=N.init(this.clippingPlanes,oe),_=vt.get(T,p.length),_.init(),p.push(_),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let zt=E.xr.getDepthSensingMesh();zt!==null&&Ka(zt,B,-1/0,E.sortObjects)}Ka(T,B,0,E.sortObjects),_.finish(),R!==null&&R.updateLights(v.state.lightsArray),E.sortObjects===!0&&_.sort(bt,Wt),Se=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Se&&rt.addToRenderList(_,T),this.info.autoReset===!0&&this.info.reset(),jt===!0&&N.beginShadows();let et=v.state.shadowsArray;if(V.render(et,T,B),jt===!0&&N.endShadows(),(Q&&L.hasRenderPass())===!1){let zt=_.opaque,Mt=_.transmissive;if(v.setupLights(),B.isArrayCamera){let Tt=B.cameras;if(Mt.length>0)for(let Lt=0,Gt=Tt.length;Lt<Gt;Lt++){let Zt=Tt[Lt];Xc(zt,Mt,T,Zt)}Se&&rt.render(T);for(let Lt=0,Gt=Tt.length;Lt<Gt;Lt++){let Zt=Tt[Lt];Wc(_,T,Zt,Zt.viewport)}}else Mt.length>0&&Xc(zt,Mt,T,B),Se&&rt.render(T),Wc(_,T,B)}q!==null&&U===0&&(Ft.updateMultisampleRenderTarget(q),Ft.updateRenderTargetMipmap(q)),Q&&L.end(E),T.isScene===!0&&T.onAfterRender(E,T,B),lt.resetDefaultState(),j=-1,it=null,w.pop(),w.length>0?(v=w[w.length-1],Ft.setTextureUnits(v.state.textureUnits),jt===!0&&N.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,p.pop(),p.length>0?_=p[p.length-1]:_=null,R!==null&&R.renderEnd()};function Ka(T,B,st,Q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)st=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){let zt=B.isArrayCamera?me:It;if(!T.frustumCulled||T.intersectsFrustum(zt)){Q&&ge.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ne);let Mt=pt.update(T),Tt=T.material;Tt.visible&&_.push(T,Mt,Tt,st,ge.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let zt=B.isArrayCamera?me:It;if(!T.frustumCulled||T.intersectsFrustum(zt)){let Mt=pt.update(T),Tt=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ge.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ge.copy(Mt.boundingSphere.center)),ge.applyMatrix4(T.matrixWorld).applyMatrix4(ne)),Array.isArray(Tt)){let Lt=Mt.groups;for(let Gt=0,Zt=Lt.length;Gt<Zt;Gt++){let Pt=Lt[Gt],qt=Tt[Pt.materialIndex];qt&&qt.visible&&_.push(T,Mt,qt,st,ge.z,Pt,B)}}else Tt.visible&&_.push(T,Mt,Tt,st,ge.z,null,B)}}}let wt=T.children;for(let zt=0,Mt=wt.length;zt<Mt;zt++)Ka(wt[zt],B,st,Q)}function Wc(T,B,st,Q){let{opaque:et,transmissive:wt,transparent:zt}=T;v.setupLightsView(st),jt===!0&&N.setGlobalState(E.clippingPlanes,st),Q&&yt.viewport(Y.copy(Q)),et.length>0&&br(et,B,st),wt.length>0&&br(wt,B,st),zt.length>0&&br(zt,B,st),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Xc(T,B,st,Q){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Q.id]===void 0){let Pt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Q.id]=new Ne(1,1,{generateMipmaps:!0,type:Pt?wn:on,minFilter:Li,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let wt=v.state.transmissionRenderTarget[Q.id],zt=Q.viewport||Y;wt.setSize(zt.z*E.transmissionResolutionScale,zt.w*E.transmissionResolutionScale);let Mt=E.getRenderTarget(),Tt=E.getActiveCubeFace(),Lt=E.getActiveMipmapLevel();E.setRenderTarget(wt),E.getClearColor(G),ot=E.getClearAlpha(),ot<1&&E.setClearColor(16777215,.5),E.clear(),Se&&rt.render(st);let Gt=E.toneMapping;E.toneMapping=Dn;let Zt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),jt===!0&&N.setGlobalState(E.clippingPlanes,Q),br(T,st,Q),Ft.updateMultisampleRenderTarget(wt),Ft.updateRenderTargetMipmap(wt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let qt=0,_e=B.length;qt<_e;qt++){let he=B[qt],{object:le,geometry:Ue,material:Rt,group:Xe}=he;if(Rt.side===dn&&le.layers.test(Q.layers)){let ee=Rt.side;Rt.side=$e,Rt.needsUpdate=!0,jc(le,st,Q,Ue,Rt,Xe),Rt.side=ee,Rt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Ft.updateMultisampleRenderTarget(wt),Ft.updateRenderTargetMipmap(wt))}E.setRenderTarget(Mt,Tt,Lt),E.setClearColor(G,ot),Zt!==void 0&&(Q.viewport=Zt),E.toneMapping=Gt}function br(T,B,st){let Q=B.isScene===!0?B.overrideMaterial:null;for(let et=0,wt=T.length;et<wt;et++){let zt=T[et],{object:Mt,geometry:Tt,group:Lt}=zt,Gt=zt.material;Gt.allowOverride===!0&&Q!==null&&(Gt=Q),Mt.layers.test(st.layers)&&jc(Mt,B,st,Tt,Gt,Lt)}}function jc(T,B,st,Q,et,wt){R!==null&&et.isNodeMaterial&&R.setObject(T,et),T.onBeforeRender(E,B,st,Q,et,wt),T.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),et.onBeforeRender(E,B,st,Q,T,wt),et.transparent===!0&&et.side===dn&&et.forceSinglePass===!1?(et.side=$e,et.needsUpdate=!0,E.renderBufferDirect(st,B,Q,et,T,wt),et.side=un,et.needsUpdate=!0,E.renderBufferDirect(st,B,Q,et,T,wt),et.side=dn):E.renderBufferDirect(st,B,Q,et,T,wt),T.onAfterRender(E,B,st,Q,et,wt)}function qc(T){let B=0;for(let st of T)st.texture!==null&&B++;return B}function zs(T,B,st){B.isScene!==!0&&(B=ze);let Q=Dt.get(T),et=v.state.lights,wt=v.state.shadowsArray,zt=et.state.version,Mt=ut.getParameters(T,et.state,wt,B,st,v.state.lightProbeGridArray),Tt=ut.getProgramCacheKey(Mt),Lt=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,Q.fog=B.fog;let Gt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=P.get(T.envMap||Q.environment,Gt),Q.envMapRotation=Q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Lt===void 0&&(T.addEventListener("dispose",Nt),Lt=new Map,Q.programs=Lt,Q.programVariants=new Map);let Zt=Lt.get(Tt);if(Zt!==void 0){if(Q.currentProgram===Zt&&Q.lightsStateVersion===zt)return Yc(T,Mt),Zt}else Mt.uniforms=ut.getUniforms(T),R!==null&&T.isNodeMaterial&&R.build(T,st,Mt),T.onBeforeCompile(Mt,E),Zt=ut.acquireProgram(Mt,Tt),Lt.set(Tt,Zt),Q.uniforms=Mt.uniforms;let Pt=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pt.clippingPlanes=N.uniform),Yc(T,Mt),Q.needsLights=Yd(T),Q.lightsStateVersion=zt,Q.needsLights&&(Pt.ambientLightColor.value=et.state.ambient,Pt.sunLights.value=et.state.sun,Pt.sunLightShadows.value=et.state.sunShadow,Pt.directionalLights.value=et.state.directional,Pt.directionalLightShadows.value=et.state.directionalShadow,Pt.spotLights.value=et.state.spot,Pt.spotLightShadows.value=et.state.spotShadow,Pt.rectAreaLights.value=et.state.rectArea,Pt.ltc_1.value=et.state.rectAreaLTC1,Pt.ltc_2.value=et.state.rectAreaLTC2,Pt.pointLights.value=et.state.point,Pt.pointLightShadows.value=et.state.pointShadow,Pt.hemisphereLights.value=et.state.hemi,Pt.sunShadowMatrix.value=et.state.sunShadowMatrix,Pt.sunShadowCascade.value=et.state.sunShadowCascade,Pt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Pt.spotLightMatrix.value=et.state.spotLightMatrix,Pt.spotLightMap.value=et.state.spotLightMap,Pt.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=qc(v.state.lightProbeGridArray),Q.currentProgram=Zt,Q.uniformsList=null,Zt}function jd(T,B,st,Q,et){let wt=Dt.get(T),zt=wt.currentProgram.id+","+Q+","+et,Mt=wt.programVariants.get(zt);return Mt===void 0?(Mt=zs(T,B,st),wt.programVariants.set(zt,Mt)):(wt.currentProgram=Mt,wt.uniformsList=null,wt.outputColorSpace=Q,wt.toneMapping=et),Mt}function $c(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=ms.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Yc(T,B){let st=Dt.get(T);st.outputColorSpace=B.outputColorSpace,st.batching=B.batching,st.batchingColor=B.batchingColor,st.instancing=B.instancing,st.instancingColor=B.instancingColor,st.instancingMorph=B.instancingMorph,st.skinning=B.skinning,st.morphTargets=B.morphTargets,st.morphNormals=B.morphNormals,st.morphColors=B.morphColors,st.morphTargetsCount=B.morphTargetsCount,st.numClippingPlanes=B.numClippingPlanes,st.numIntersection=B.numClipIntersection,st.vertexAlphas=B.vertexAlphas,st.vertexTangents=B.vertexTangents,st.toneMapping=B.toneMapping}function qd(T,B,st,Q,et){B.isScene!==!0&&(B=ze),Ft.resetTextureUnits();let wt=B.fog,zt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?B.environment:null,Mt=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Kt.workingColorSpace,Tt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Lt=P.get(Q.envMap||zt,Tt),Gt=Q.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Zt=!!st.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Pt=!!st.morphAttributes.position,qt=!!st.morphAttributes.normal,_e=!!st.morphAttributes.color,he=Dn;Q.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(he=E.toneMapping);let le=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Ue=le!==void 0?le.length:0,Rt=Dt.get(Q),Xe=v.state.lights;if(jt===!0&&(oe===!0||T!==it)){let de=T===it&&Q.id===j;N.setState(Q,T,de)}let ee=!1,wi=!1;Q.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Xe.state.version||et.isBatchedMesh&&Rt.batching===!1||!et.isBatchedMesh&&Rt.batching===!0||et.isBatchedMesh&&Rt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Rt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Rt.instancing===!1||!et.isInstancedMesh&&Rt.instancing===!0||et.isSkinnedMesh&&Rt.skinning===!1||!et.isSkinnedMesh&&Rt.skinning===!0||et.isInstancedMesh&&Rt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Rt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Rt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Rt.instancingMorph===!1&&et.morphTexture!==null||Rt.envMap!==Lt||Q.fog===!0&&Rt.fog!==wt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==N.numPlanes||Rt.numIntersection!==N.numIntersection)||Rt.vertexAlphas!==Gt||Rt.vertexTangents!==Zt||Rt.morphTargets!==Pt||Rt.morphNormals!==qt||Rt.morphColors!==_e||Rt.morphTargetsCount!==Ue||Rt.numLightProbeGrids!==qc(v.state.lightProbeGridArray)?ee=!0:(Rt.outputColorSpace!==Mt||Rt.toneMapping!==he)&&(wi=!0):(ee=!0,Rt.__version=Q.version);let Oe=Rt.currentProgram;(ee===!0||wi===!0)&&(Oe=wi===!0?jd(Q,B,et,Mt,he):zs(Q,B,et),R&&Q.isNodeMaterial&&R.onUpdateProgram(Q,Oe,Rt));let Sr=!1,Kn=!1,Mi=!1,Qt=Oe.getUniforms(),Re=Rt.uniforms;if(yt.useProgram(Oe.program)&&(Sr=!0,Kn=!0,Mi=!0),Q.id!==j&&(j=Q.id,Kn=!0),Sr||it!==T){yt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Qt.setValue(W,"projectionMatrix",T.projectionMatrix),Qt.setValue(W,"viewMatrix",T.matrixWorldInverse);let Te=Qt.map.cameraPosition;Te!==void 0&&Te.setValue(W,be.setFromMatrixPosition(T.matrixWorld)),se.logarithmicDepthBuffer&&Qt.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Qt.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),it!==T&&(it=T,Kn=!0,Mi=!0)}if(Rt.needsLights&&(Xe.state.sunShadowMap.length>0&&Qt.setValue(W,"sunShadowMap",Xe.state.sunShadowMap,Ft),Xe.state.directionalShadowMap.length>0&&Qt.setValue(W,"directionalShadowMap",Xe.state.directionalShadowMap,Ft),Xe.state.spotShadowMap.length>0&&Qt.setValue(W,"spotShadowMap",Xe.state.spotShadowMap,Ft),Xe.state.pointShadowMap.length>0&&Qt.setValue(W,"pointShadowMap",Xe.state.pointShadowMap,Ft)),et.isSkinnedMesh){Qt.setOptional(W,et,"bindMatrix"),Qt.setOptional(W,et,"bindMatrixInverse");let de=et.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),Qt.setValue(W,"boneTexture",de.boneTexture,Ft))}et.isBatchedMesh&&(Qt.setOptional(W,et,"batchingTexture"),Qt.setValue(W,"batchingTexture",et._matricesTexture,Ft),Qt.setOptional(W,et,"batchingIdTexture"),Qt.setValue(W,"batchingIdTexture",et._indirectTexture,Ft),Qt.setOptional(W,et,"batchingColorTexture"),et._colorsTexture!==null&&Qt.setValue(W,"batchingColorTexture",et._colorsTexture,Ft));let fn=st.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&C.update(et,st,Oe),(Kn||Rt.receiveShadow!==et.receiveShadow)&&(Rt.receiveShadow=et.receiveShadow,Qt.setValue(W,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&B.environment!==null&&(Re.envMapIntensity.value=B.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=Py()),Kn){if(Qt.setValue(W,"toneMappingExposure",E.toneMappingExposure),Rt.needsLights&&$d(Re,Mi),wt&&Q.fog===!0&&xt.refreshFogUniforms(Re,wt),xt.refreshMaterialUniforms(Re,Q,at,ct,v.state.transmissionRenderTarget[T.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let de=M,Te=0;for(let Tn of v.state.lightProbeGridArray)Tn.texture!==null&&(de.textures[Te]=Tn.texture,de.min[Te]=Tn.boundingBox.min,de.max[Te]=Tn.boundingBox.max,de.resolution[Te]=Tn.resolution,de.intensity[Te]=Tn.intensity,Te++);for(let Tn in de)de[Tn].length=Te;Re.probesSH.value=de.textures,Re.probesMin.value=de.min,Re.probesMax.value=de.max,Re.probesResolution.value=de.resolution,Re.probesIntensity.value=de.intensity}ms.upload(W,$c(Rt),Re,Ft)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ms.upload(W,$c(Rt),Re,Ft),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Qt.setValue(W,"center",et.center),Qt.setValue(W,"modelViewMatrix",et.modelViewMatrix),Qt.setValue(W,"normalMatrix",et.normalMatrix),Qt.setValue(W,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let de=Q.uniformsGroups;for(let Te=0,Tn=de.length;Te<Tn;Te++){let Kc=de[Te];ft.update(Kc,Oe),ft.bind(Kc,Oe)}}return Oe}function $d(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Yd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,B,st){let Q=Dt.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Dt.get(T.texture).__webglTexture=B,Dt.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:st,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let st=Dt.get(T);st.__webglFramebuffer=B,st.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,st=0){q=T,O=B,U=st;let Q=null,et=!1,wt=!1;if(T){let Mt=Dt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(W.FRAMEBUFFER,Mt.__webglFramebuffer),Y.copy(T.viewport),nt.copy(T.scissor),mt=T.scissorTest,yt.viewport(Y),yt.scissor(nt),yt.setScissorTest(mt),j=-1;return}else if(Mt.__webglFramebuffer===void 0)Ft.setupRenderTarget(T);else if(Mt.__hasExternalTextures)Ft.rebindTextures(T,Dt.get(T.texture).__webglTexture,Dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(Mt.__boundDepthTexture!==Gt){if(Gt!==null&&Dt.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(T)}}let Tt=T.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(wt=!0);let Lt=Dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Lt[B])?Q=Lt[B][st]:Q=Lt[B],et=!0):T.samples>0&&Ft.useMultisampledRTT(T)===!1?Q=Dt.get(T).__webglMultisampledFramebuffer:Array.isArray(Lt)?Q=Lt[st]:Q=Lt,Y.copy(T.viewport),nt.copy(T.scissor),mt=T.scissorTest}else Y.copy(St).multiplyScalar(at).round(),nt.copy(Ot).multiplyScalar(at).round(),mt=Jt;if(st!==0&&(Q=z),yt.bindFramebuffer(W.FRAMEBUFFER,Q)&&yt.drawBuffers(T,Q),yt.viewport(Y),yt.scissor(nt),yt.setScissorTest(mt),et){let Mt=Dt.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+B,Mt.__webglTexture,st)}else if(wt){let Mt=B;for(let Tt=0;Tt<T.textures.length;Tt++){let Lt=Dt.get(T.textures[Tt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Tt,Lt.__webglTexture,st,Mt)}}else if(T!==null&&st!==0){let Mt=Dt.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mt.__webglTexture,st)}j=-1};function Zc(T){let B=Dt.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=se.textureFormatReadable(T.format),B.__typeReadable=se.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,st,Q,et,wt,zt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Tt=Tt[zt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Lt=yt.getBoundFramebuffer(W.READ_FRAMEBUFFER);yt.bindFramebuffer(W.READ_FRAMEBUFFER,Tt);try{let Gt=T.textures[Mt],Zt=Gt.format,Pt=Gt.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Mt);let qt=Zc(Gt);if(qt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Q&&st>=0&&st<=T.height-et&&W.readPixels(B,st,Q,et,Z.convert(Zt),Z.convert(Pt),wt)}finally{yt.bindFramebuffer(W.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,B,st,Q,et,wt,zt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Tt=Tt[zt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(B>=0&&B<=T.width-Q&&st>=0&&st<=T.height-et){let Lt=yt.getBoundFramebuffer(W.READ_FRAMEBUFFER);yt.bindFramebuffer(W.READ_FRAMEBUFFER,Tt);let Gt=T.textures[Mt],Zt=Gt.format,Pt=Gt.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Mt);let qt=Zc(Gt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,_e),W.bufferData(W.PIXEL_PACK_BUFFER,wt.byteLength,W.STREAM_READ),W.readPixels(B,st,Q,et,Z.convert(Zt),Z.convert(Pt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(W.READ_FRAMEBUFFER,Lt);let he=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await uu(W,he,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,_e),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,wt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(_e),W.deleteSync(he),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,st=0){let Q=Math.pow(2,-st),et=Math.floor(T.image.width*Q),wt=Math.floor(T.image.height*Q),zt=B!==null?B.x:0,Mt=B!==null?B.y:0;Ft.setTexture2D(T,0),yt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,st,0,0,zt,Mt,et,wt),yt.unbindTexture()},this.copyTextureToTexture=function(T,B,st=null,Q=null,et=0,wt=0){let zt,Mt,Tt,Lt,Gt,Zt,Pt,qt,_e,he=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(st!==null)zt=st.max.x-st.min.x,Mt=st.max.y-st.min.y,Tt=st.isBox3?st.max.z-st.min.z:1,Lt=st.min.x,Gt=st.min.y,Zt=st.isBox3?st.min.z:0;else{let Qt=Math.pow(2,-et);zt=Math.floor(T.width*Qt),Mt=Math.floor(T.height*Qt),T.isDataArrayTexture?Tt=he.depth:T.isData3DTexture?Tt=Math.floor(he.depth*Qt):Tt=1,Lt=0,Gt=0,Zt=0}Q!==null?(Pt=Q.x,qt=Q.y,_e=Q.z):(Pt=0,qt=0,_e=0);let le=Z.convert(B.format),Ue=Z.convert(B.type),Rt;B.isData3DTexture?(Ft.setTexture3D(B,0),Rt=W.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ft.setTexture2DArray(B,0),Rt=W.TEXTURE_2D_ARRAY):(Ft.setTexture2D(B,0),Rt=W.TEXTURE_2D),yt.activeTexture(W.TEXTURE0),yt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,B.flipY),yt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),yt.pixelStorei(W.UNPACK_ALIGNMENT,B.unpackAlignment);let Xe=yt.getParameter(W.UNPACK_ROW_LENGTH),ee=yt.getParameter(W.UNPACK_IMAGE_HEIGHT),wi=yt.getParameter(W.UNPACK_SKIP_PIXELS),Oe=yt.getParameter(W.UNPACK_SKIP_ROWS),Sr=yt.getParameter(W.UNPACK_SKIP_IMAGES);yt.pixelStorei(W.UNPACK_ROW_LENGTH,he.width),yt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,he.height),yt.pixelStorei(W.UNPACK_SKIP_PIXELS,Lt),yt.pixelStorei(W.UNPACK_SKIP_ROWS,Gt),yt.pixelStorei(W.UNPACK_SKIP_IMAGES,Zt);let Kn=T.isDataArrayTexture||T.isData3DTexture,Mi=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let Qt=Dt.get(T),Re=Dt.get(B),fn=Dt.get(Qt.__renderTarget),de=Dt.get(Re.__renderTarget);yt.bindFramebuffer(W.READ_FRAMEBUFFER,fn.__webglFramebuffer),yt.bindFramebuffer(W.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Te=0;Te<Tt;Te++)Kn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Dt.get(T).__webglTexture,et,Zt+Te),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Dt.get(B).__webglTexture,wt,_e+Te)),W.blitFramebuffer(Lt,Gt,Lt+zt,Gt+Mt,Pt,qt,Pt+zt,qt+Mt,W.DEPTH_BUFFER_BIT,W.NEAREST);yt.bindFramebuffer(W.READ_FRAMEBUFFER,null),yt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(et!==0||T.isRenderTargetTexture||Dt.has(T)){let Qt=Dt.get(T),Re=Dt.get(B);yt.bindFramebuffer(W.READ_FRAMEBUFFER,I),yt.bindFramebuffer(W.DRAW_FRAMEBUFFER,F);for(let fn=0;fn<Tt;fn++)Kn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Qt.__webglTexture,et,Zt+fn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Qt.__webglTexture,et),Mi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Re.__webglTexture,wt,_e+fn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Re.__webglTexture,wt),et!==0?W.blitFramebuffer(Lt,Gt,Lt+zt,Gt+Mt,Pt,qt,Pt+zt,qt+Mt,W.COLOR_BUFFER_BIT,W.NEAREST):Mi?W.copyTexSubImage3D(Rt,wt,Pt,qt,_e+fn,Lt,Gt,zt,Mt):W.copyTexSubImage2D(Rt,wt,Pt,qt,Lt,Gt,zt,Mt);yt.bindFramebuffer(W.READ_FRAMEBUFFER,null),yt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Mi?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Rt,wt,Pt,qt,_e,zt,Mt,Tt,le,Ue,he.data):B.isCompressedArrayTexture?W.compressedTexSubImage3D(Rt,wt,Pt,qt,_e,he.width,he.height,Tt,le,he.data):W.texSubImage3D(Rt,wt,Pt,qt,_e,zt,Mt,Tt,le,Ue,he):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,wt,Pt,qt,zt,Mt,le,Ue,he.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,wt,Pt,qt,he.width,he.height,le,he.data):W.texSubImage2D(W.TEXTURE_2D,wt,Pt,qt,zt,Mt,le,Ue,he);yt.pixelStorei(W.UNPACK_ROW_LENGTH,Xe),yt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ee),yt.pixelStorei(W.UNPACK_SKIP_PIXELS,wi),yt.pixelStorei(W.UNPACK_SKIP_ROWS,Oe),yt.pixelStorei(W.UNPACK_SKIP_IMAGES,Sr),wt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&W.generateMipmap(Rt),yt.unbindTexture()},this.initRenderTarget=function(T){Dt.get(T).__webglFramebuffer===void 0&&Ft.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ft.setTextureCube(T,0):T.isData3DTexture?Ft.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ft.setTexture2DArray(T,0):Ft.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){O=0,U=0,q=null,yt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var La="vec2 mcUV(vec3 n, vec3 v){ vec3 x = normalize(vec3(v.z, 0., -v.x)), y = cross(v, x); return vec2(dot(x, n), dot(y, n)) * .492 + .5; }",Iy=`uniform highp sampler2D glebia; uniform vec2 rozm; uniform vec2 zakres;
float gl(vec2 u){ float d = texture2D(glebia, u).r; return zakres.x * zakres.y / (zakres.y - d * (zakres.y - zakres.x)); }
// mi\u0119kki cie\u0144, kt\xF3ry nerw rzuca na to, co pod nim le\u017Cy (liczony z g\u0142\u0119bi, wi\u0119c dzia\u0142a przy ka\u017Cdym obrocie)
float cienNerwu(float z, float px){ vec2 u = gl_FragCoord.xy / rozm; float R = clamp(5.5 / px, 1.4, 30.), s = 0.; vec2 o = vec2(-.42, .62) * R;
  for (int i = 0; i < 12; i++){ float f = float(i) + .5, a = f * 2.39996, q = sqrt(f / 12.) * R; float d = z - gl(u + (o + vec2(cos(a), sin(a)) * q) / rozm); s += smoothstep(.1, 1.6, d) * exp(-max(d, 0.) / 38.); }
  return s / 12.; }`,Da={dzien:{cien:"#8D74BE",cienN:"#7A5A86",skora:"#7E5FBF",skoraSila:.62,duch:"#B79BE0",napis:"#2A1A47",linia:"#7C69A6",silaCienia:.62},noc:{cien:"#140A2C",cienN:"#0A0418",skora:"#9C7BFF",skoraSila:.55,duch:"#6E57A8",napis:"#F1EAFF",linia:"#A794D6",silaCienia:.75}};function bc({mcap:i,motyw:t,wspolne:e,stan:n,wst:s,szklo:r=!1,barwa:o="#ffffff",cienAO:a,jasnosc:c=1,wlokna:l=0,lustro:h=0}){let f=Da[t];return new Me({transparent:r,depthWrite:!0,side:un,uniforms:{...e,mcap:{value:i},uMin:{value:new H},uSk:{value:1},cien:{value:new Vt(a||f.cien).convertLinearToSRGB()},silaC:{value:f.silaCienia},stan:{value:n},wst:{value:new kt(...s)},barwa:{value:new Vt(o).convertLinearToSRGB().multiplyScalar(c)},cienN:{value:new Vt(f.cienN).convertLinearToSRGB()}},vertexShader:`attribute vec2 oc; attribute float ao, ob; uniform vec3 uMin; uniform float uSk; uniform sampler2D stan; uniform vec2 wst; varying vec3 vN, vV, vP; varying float vA; varying vec4 vS;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vS = texture2D(stan, (vec2(mod(ob, wst.x), floor(ob / wst.x)) + .5) / wst); vP = uMin + position * uSk; vec4 p = modelViewMatrix * vec4(vP, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; vA = ao; gl_Position = projectionMatrix * p; if (vS.x < .004) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`uniform sampler2D mcap; uniform vec3 cien, barwa, cienN; uniform float silaC, pxMm; varying vec3 vN, vV, vP; varying float vA; varying vec4 vS; ${La} ${Iy}
      void main(){ ${r?"if (vS.x > .995) discard;":"if (vS.x <= .995) discard;"}
        vec3 n = normalize(vN), v = normalize(vV); vec3 c = texture2D(mcap, mcUV(n, v)).rgb * barwa * vS.yzw; float z = vV.z, nv = clamp(dot(n, v), 0., 1.);
        float a = smoothstep(.04, .86, vA); c *= mix(cien, vec3(1.), mix(1., a, .92)); 
        ${l?"float w = sin(vP.y * 3.4 + sin(vP.x * .35) * .9 + sin(vP.y * .7) * 2.) * .5 + sin(vP.y * 8.1 + vP.x * .12 + 1.) * .35; c *= 1. + w * .085;":""}
        float s = cienNerwu(z, z * pxMm); c *= mix(vec3(1.), cienN, s * silaC);
        ${r?`float f = pow(1. - nv, 2.2);${h?" float bl = smoothstep(.80, 1., dot(texture2D(mcap, mcUV(n, v)).rgb, vec3(.3, .5, .2))); gl_FragColor = vec4(mix(c, vec3(1.), bl * "+(t==="noc"?".12":".7")+"), clamp(vS.x * (.30 + 1.5 * f + .5 * (1. - a)) + bl * "+(t==="noc"?".10":".30")+" * smoothstep(0., .12, vS.x), 0., 1.));":" gl_FragColor = vec4(c, clamp(vS.x * (.35 + 1.2 * f), 0., 1.));"}`:"gl_FragColor = vec4(c, 1.);"} }`})}function Na({zloto:i,porcelana:t,motyw:e,wspolne:n,stan:s,wst:r,przeswit:o=!1,glebia:a=!1}){let c=Da[e];return new Me({transparent:o,depthWrite:!o,...o?{depthFunc:is}:{},side:un,uniforms:{...n,zloto:{value:i},porc:{value:t},stan:{value:s},wst:{value:new kt(...r)},duch:{value:new Vt(c.duch).convertLinearToSRGB()},noc:{value:e==="noc"?1:0}},vertexShader:`attribute vec4 nn, tt, dd; uniform sampler2D stan; uniform vec2 wst; uniform float pxMm, minPx, grub, wzrost; varying vec3 vN, vV, vT; varying vec4 vS; varying float vS0, vK, vR, vPx;
      void main(){ vS = texture2D(stan, (vec2(mod(dd.z, wst.x), floor(dd.z / wst.x)) + .5) / wst); vec4 p = modelViewMatrix * vec4(position, 1.); float px = -p.z * pxMm; vec3 n = normalize(normalMatrix * nn.xyz);
        float r = dd.x * grub * mix(1., .72, vS.z) * mix(1., 1.16, vS.y); r = max(r, minPx * px * mix(1., .6, vS.z) * (dd.x > 1.4 ? 1.25 : dd.x > .8 ? 1. : .72)) * vS.x * smoothstep(wzrost, wzrost - 90., dd.y); float ros = step(dd.y, wzrost);
        ${a?"r = max(r, px * 1.1) * ros;":""}
        p.xyz += n * r; vN = n; vV = -p.xyz; vT = normalMatrix * tt.xyz; vS0 = dd.y; vK = dd.w; vR = r / px; vPx = px; gl_Position = projectionMatrix * p; if (vS.x < .01) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:a?"void main(){ gl_FragColor = vec4(1.); }":`uniform sampler2D zloto, porc; uniform vec3 duch; uniform float noc, impuls; varying vec3 vN, vV, vT; varying vec4 vS; varying float vS0, vK, vR, vPx; ${La}
      void main(){ vec3 n = normalize(vN), v = normalize(vV), t = normalize(vT), b = cross(t, n);
        float blisko = smoothstep(3.2, 9., vR), k = vK * 6.28318;                                   // p\u0119czki w\u0142\xF3kien: dopiero z bliska
        float w = sin(k * 7. + vS0 * .035) * .55 + sin(k * 13. - vS0 * .05 + 1.7) * .3 + sin(k * 23. + vS0 * .02) * .15; float dw = cos(k * 7. + vS0 * .035) * .55 + cos(k * 13. - vS0 * .05 + 1.7) * .45 + cos(k * 23. + vS0 * .02) * .4;
        n = normalize(n + b * dw * .30 * blisko); n = normalize(mix(n, normalize(v + vec3(-.12, .22, 0.)), smoothstep(1.7, .7, vR) * .75));   // bardzo cienkie nitki: r\xF3wny kolor zamiast migotania
        vec3 z = texture2D(zloto, mcUV(n, v)).rgb, p = texture2D(porc, mcUV(n, v)).rgb;
        z *= 1. - .16 * blisko * (.5 - .5 * w); z += .045 * blisko * smoothstep(.2, 1., sin(vS0 * .55 + sin(k * 3. + vS0 * .04) * 1.6 + sin(vS0 * .13) * 2.));   // poprzeczny po\u0142ysk jedwabiu
        float nv = clamp(dot(normalize(vN), v), 0., 1.); z *= mix(1., mix(.62, .9, noc), pow(1. - nv, 2.6));                 // ciemniejszy brzeg trzyma nerw na jasnym tle
        p = mix(p, duch, noc > .5 ? .55 : .42);
        vec3 c = mix(z, p, vS.z); float fi = exp(-pow((vS0 - impuls) / 26., 2.)) * vS.y; c = mix(c, vec3(1., .98, .88), fi * .85);
        ${o?"gl_FragColor = vec4(mix(c, duch, .55), mix(.20, .46, vS.y) * (1. - vS.z * .7));":"gl_FragColor = vec4(c, 1.);"} }`})}function Yu({szklo:i,motyw:t,wspolne:e}){let n=Da[t];return new Me({transparent:!0,depthWrite:!1,side:un,blending:ci,uniforms:{...e,szklo:{value:i},uMin:{value:new H},uSk:{value:1},barwa:{value:new Vt(n.skora).convertLinearToSRGB()},sila:{value:n.skoraSila},noc:{value:t==="noc"?1:0}},vertexShader:`attribute vec2 oc; uniform vec3 uMin; uniform float uSk; varying vec3 vN, vV;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform sampler2D szklo; uniform vec3 barwa; uniform float sila, noc, skoraK; varying vec3 vN, vV; ${La}
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float nv = clamp(dot(n, v), 0., 1.), f = pow(1. - nv, 2.4), g = pow(1. - nv, 9.);
        vec3 s = texture2D(szklo, mcUV(n, v)).rgb; float bl = smoothstep(.78, 1., dot(s, vec3(.3, .5, .2)));
        float a = (f * .62 + g * .35 + .035) * sila; vec3 c = mix(barwa, vec3(1.), noc > .5 ? bl * .5 : bl * .85); a = max(a, bl * mix(.22, .12, noc));
        gl_FragColor = vec4(c, a * skoraK); }`})}function Sc({wspolne:i,szklo:t,mapa:e=!1}){return new Me({transparent:!0,depthWrite:!1,uniforms:{...i,szklo:{value:t},uMin:{value:new H},uSk:{value:1},kr:{value:0},wypel:{value:.22},lin:{value:4.5},barwa:{value:new Vt("#2C6BC9").convertLinearToSRGB()}},vertexShader:`attribute vec2 oc; attribute float waga; uniform vec3 uMin; uniform float uSk; varying vec3 vN, vV; varying float vW;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; vW = waga; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform sampler2D szklo; uniform vec3 barwa; uniform float kr, wypel, lin; varying vec3 vN, vV; varying float vW; ${La}
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float nv = clamp(dot(n, v), 0., 1.), fw = max(fwidth(vW), 1e-4), w = smoothstep(.5 - fw, .5 + fw, vW), b = 1. - smoothstep(lin * .55, lin * .55 + 1., abs(vW - .5) / fw); if (w + b < .01) discard;
        vec3 s = texture2D(szklo, mcUV(n, v)).rgb; float bl = smoothstep(.8, 1., dot(s, vec3(.3, .5, .2))); vec3 c = mix(barwa, vec3(1.), max(bl * .5 * w, 0.)); float a = w * wypel * (.42 + .5 * pow(1. - nv, 1.8)) + b * mix(.62, .85, wypel) + w * bl * .12;
        ${e?"float br = 1. - smoothstep(0., 5.5, (vW - .5) / fw); vec3 f = mix(barwa, vec3(1.), .16) * mix(vec3(1.), s * 1.08, .55); f = mix(f, barwa * .80, br * .75); f = mix(f, vec3(1.), max(bl * .55, b * .95)); c = f; a = max(w * .86, b * .95);":""} gl_FragColor = vec4(c, clamp(a, 0., .96) * kr); }`})}function Zu({wspolne:i,stan:t,wst:e}){return new Me({uniforms:{...i,stan:{value:t},wst:{value:new kt(...e)},uMin:{value:new H},uSk:{value:1}},vertexShader:"attribute float ob; uniform vec3 uMin; uniform float uSk; uniform sampler2D stan; uniform vec2 wst; varying float vZ; void main(){ vec4 S = texture2D(stan, (vec2(mod(ob, wst.x), floor(ob / wst.x)) + .5) / wst); vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vZ = -p.z; gl_Position = projectionMatrix * p; if (S.x < .8) gl_Position = vec4(2., 2., 2., 1.); }",fragmentShader:"varying float vZ; void main(){ float v = clamp(vZ / 8192., 0., .9999) * 255.; float a = floor(v), b = floor(fract(v) * 255.); gl_FragColor = vec4(a / 255., b / 255., 0., 1.); }"})}function Ku(i){let t=i.e,e=t.length,n=w=>w.r[0]>1.8?9:w.r[0]>.85?7:5,s=0,r=0;for(let w of t){let L=n(w);s+=w.n*(L+1)+1,r+=(w.n-1)*L*2+L}let o=new Float32Array(s*3),a=new Int8Array(s*4),c=new Int8Array(s*4),l=new Float32Array(s*4),h=new Uint32Array(r*3),f=0,d=0,m=new H,g=new H,b=new H,y=new H,u=new H,x=new H;for(let w of t)w.s0=w.od?t[w.od[0]].s0+w.od[1]*t[w.od[0]].dl:0;for(let w of t){let L=n(w),E=F=>y.fromArray(i.P,(w.o+F)*3).clone(),D=f,R=null;for(let F=0;F<w.n;F++){let O=E(F),U=E(Math.max(0,F-1)),q=E(Math.min(w.n-1,F+1));m.copy(q).sub(U).normalize(),R?g.copy(R).addScaledVector(m,-R.dot(m)).normalize():(g.set(Math.abs(m.x)>.8?0:1,0,Math.abs(m.x)>.8?1:0),g.addScaledVector(m,-g.dot(m)).normalize()),R=g.clone(),b.crossVectors(m,g);let j=i.U[w.o+F]/65535,it=w.r[0]+(w.r[1]-w.r[0])*Math.pow(j,.8),Y=w.r[2]?Math.exp(-j*w.dl/9):0,nt=it+((w.r[2]||0)-it)*Y;for(let mt=0;mt<=L;mt++){let G=mt/L*Math.PI*2,ot=Math.cos(G),dt=Math.sin(G);o.set([O.x,O.y,O.z],f*3),a.set([(g.x*ot+b.x*dt)*127,(g.y*ot+b.y*dt)*127,(g.z*ot+b.z*dt)*127,0],f*4),c.set([m.x*127,m.y*127,m.z*127,0],f*4),l.set([nt,w.s0+j*w.dl,w.nr,mt/L],f*4),f++}}let z=E(w.n-1);o.set([z.x,z.y,z.z],f*3),a.set([m.x*127,m.y*127,m.z*127,127],f*4),c.set([m.x*127,m.y*127,m.z*127,0],f*4),l.set([w.r[1],w.s0+w.dl,w.nr,0],f*4);let I=f++;w.t0=d;for(let F=0;F<w.n-1;F++)for(let O=0;O<L;O++){let U=D+F*(L+1)+O,q=U+L+1;h.set([U,U+1,q,U+1,q+1,q],d),d+=6}for(let F=0;F<L;F++){let O=D+(w.n-1)*(L+1)+F;h.set([O,O+1,I],d),d+=3}w.t1=d}let S=new xe;S.setAttribute("position",new Yt(o,3)),S.setAttribute("nn",new Yt(a,4,!0)),S.setAttribute("tt",new Yt(c,4,!0)),S.setAttribute("dd",new Yt(l,4)),S.setIndex(new Yt(h,1)),S.computeBoundingSphere();let M=64,_=Math.ceil(e/M),v=new Float32Array(M*_*4);for(let w=0;w<e;w++)v.set([1,0,0,1],w*4);let p=new ri(v,M,_,Ye,Ge);return p.minFilter=p.magFilter=ce,p.needsUpdate=!0,{g:S,st:v,tex:p,wym:[M,_],tr:r}}var Ly=new tr,Ju=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,xs=i=>new Promise((t,e)=>Ly.load(i,n=>{n.colorSpace=Mn,n.generateMipmaps=!1,n.minFilter=n.magFilter=De,t(n)},void 0,e)),di=class{constructor(t,{motyw:e="dzien",mc:n,dpr:s}={}){this.el=t,this.motyw=e,this.mc=n;let r=this.g=new ka({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});r.outputColorSpace=Ci,r.autoClear=!1,r.setClearColor(0,0),r.info.autoReset=!1,this.dprMax=s||Math.min(devicePixelRatio||1,2),this.dprRuch=Math.min(this.dprMax,Math.max(1,this.dprMax*.62)),t.appendChild(r.domElement),r.domElement.className="plotno",this.sc=new zi,this.sc3=new zi,this.root=new Ie,this.root.rotation.x=-Math.PI/2,this.root.updateMatrixWorld(!0),this.sc.add(this.root),this.kam=new je(20,1,40,14e3),this.rt=new Ne(4,4,{depthBuffer:!0}),this.rt.depthTexture=new vn(4,4,an),this.wsp={glebia:{value:this.rt.depthTexture},rozm:{value:new kt(1,1)},zakres:{value:new kt(40,14e3)},pxMm:{value:1},minPx:{value:.8},grub:{value:1},skoraK:{value:1},wzrost:{value:1e5},impuls:{value:-1e4}},this.sc4=new zi,this.rt2=new Ne(320,200),this.k={cx:0,cy:10,cz:850,az:-14,el:4,d:4700},this.kc={...this.k},this.prz={x:0,y:0},this.brud=!0,this.sluch=[],this.anim=new Set,this.w=this.h=1,this.paczki={},new ResizeObserver(()=>this.rozmiar()).observe(t),this.rozmiar(),this.petla=this.petla.bind(this),requestAnimationFrame(this.petla)}rozmiar(){let t=this.el.getBoundingClientRect();!t.width||!t.height||(this.w=t.width,this.h=t.height,this.ustDpr(this.dpr||this.dprMax))}ustDpr(t){if(this.dpr=t,this.g.setPixelRatio(t),this.pole&&(this.pole.m.uniforms.lin.value=2.6*t),this.mapa)for(let s of this.mapa.L)s.material.uniforms.lin.value=1.1*t;this.g.setSize(this.w,this.h);let e=Math.max(2,Math.round(this.w*t/2)),n=Math.max(2,Math.round(this.h*t/2));this.rt.setSize(e,n),this.wsp.rozm.value.set(this.w*t,this.h*t),this.odrysuj()}odrysuj(){this.brud=!0}bryly(t,e,{mcap:n="porcelana",skora:s=!1,tylkoSzklo:r=!1,barwa:o,cienAO:a,jasnosc:c=1,zaslania:l=!1,jednaWarstwa:h=!1,wlokna:f=0}={}){let d=new xe;d.setAttribute("position",new Yt(e.poz,3,!0)),d.setAttribute("oc",new Yt(e.nor,2,!0)),d.setAttribute("ao",new Yt(e.ao,1,!0)),d.setIndex(new Yt(e.idx.slice(),1));let m=new Float32Array(e.n);e.o.forEach((_,v)=>m.fill(v,_.v[0],_.v[0]+_.v[1])),d.setAttribute("ob",new Yt(m,1));let g=e.o.length,b=32,y=Math.ceil(g/b),u=new Float32Array(b*y*4);for(let _=0;_<g;_++)u.set([1,1,1,1],_*4);let x=new ri(u,b,y,Ye,Ge);x.minFilter=x.magFilter=ce,x.needsUpdate=!0;let S={p:e,st:u,tex:x,siatki:[]};this.paczki[t]=S;let M=(_,v,p=d)=>{_.uniforms.uMin.value.fromArray(e.min),_.uniforms.uSk.value=e.skala;let w=new ve(p,_);return w.frustumCulled=!1,w.renderOrder=v,this.root.add(w),S.siatki.push(w),w};if(s){let _=Yu({szklo:this.mc.ametyst,motyw:this.motyw,wspolne:this.wsp}),v=_.clone();v.uniforms=_.uniforms,v.colorWrite=!1,v.depthWrite=!0,v.blending=Ln,S.przed=M(v,20),M(_,21)}else{let _={mcap:this.mc[n],motyw:this.motyw,wspolne:this.wsp,stan:x,wst:[b,y],barwa:o,cienAO:a,jasnosc:c,wlokna:f,lustro:h},v=new xe;for(let p of["position","oc","ao","ob"])v.setAttribute(p,d.getAttribute(p));if(v.setIndex(new Yt(new Uint32Array(e.idx.length),1)),r||(S.pel=M(bc(_),1)),S.szkl=M(bc({..._,szklo:!0}),h?15:12,v),S.szkl.visible=!1,h){let p=S.szkl.material.clone();p.uniforms=S.szkl.material.uniforms,p.colorWrite=!1,p.depthWrite=!0,p.blending=Ln,S.przed=M(p,14,v),S.przed.visible=!1}if(l){let p=new xe;for(let z of["position","ob"])p.setAttribute(z,d.getAttribute(z));let w=new Uint32Array(e.o.reduce((z,I)=>z+I.t[1]*3,0)),L=0;for(let z of e.o)w.set(e.idx.subarray(z.t[0]*3,(z.t[0]+z.t[1])*3),L),L+=z.t[1]*3;p.setIndex(new Yt(w,1));let E=Zu(_),D=new ve(p,E),R=new Ie;E.uniforms.uMin.value.fromArray(e.min),E.uniforms.uSk.value=e.skala,D.frustumCulled=!1,R.rotation.x=-Math.PI/2,R.add(D),this.sc4.add(R)}}return this.odrysuj(),S}nerwy(t){let e=this.N=Ku(t);e.D=t;let n={zloto:this.mc.zloto,porcelana:this.mc.porcelana,motyw:this.motyw,wspolne:this.wsp,stan:e.tex,wst:e.wym},s=(r,o,a)=>{let c=new ve(e.g,r);if(c.frustumCulled=!1,c.renderOrder=o,a){let l=new Ie;l.rotation.x=-Math.PI/2,l.add(c),a.add(l)}else this.root.add(c);return c};return e.s=s(Na(n),2),e.x=s(Na({...n,przeswit:!0}),6),e.g3=s(Na({...n,glebia:!0}),0,this.sc3),this.odrysuj(),e}barwy(t,e){let n=this.paczki[t];n.p.o.forEach((s,r)=>{let o=e(s);if(!o){n.st.set([1,1,1],r*4+1);return}let a=new Vt(o).convertLinearToSRGB();n.st.set([a.r,a.g,a.b],r*4+1)}),n.tex.needsUpdate=!0,this.odrysuj()}pola(t,e){let n=new xe;n.setAttribute("position",new Yt(t.poz,3,!0)),n.setAttribute("oc",new Yt(t.nor,2,!0)),n.setIndex(new Yt(t.idx,1));let s=new Float32Array(t.n),r=new Yt(s,1);n.setAttribute("waga",r);let o=Sc({wspolne:this.wsp,szklo:this.mc.ametyst});o.uniforms.uMin.value.fromArray(t.min),o.uniforms.uSk.value=t.skala;let a=new ve(n,o);a.frustumCulled=!1,a.renderOrder=23,a.visible=!1,this.root.add(a);let c=t.idx;o.uniforms.lin.value=2.6*this.dpr,this.pole={s:a,m:o,ustaw:l=>{let h=new Uint8Array(256);l.forEach(m=>h[m]=1);let f=Float32Array.from(e,m=>h[m]),d=new Float32Array(t.n);for(let m=0;m<16;m++){let g=new Float32Array(t.n);d.fill(0);for(let b=0;b<c.length;b+=3){let y=c[b],u=c[b+1],x=c[b+2],S=f[y]+f[u]+f[x];g[y]+=S,g[u]+=S,g[x]+=S,d[y]+=3,d[u]+=3,d[x]+=3}for(let b=0;b<t.n;b++)g[b]=d[b]?g[b]/d[b]:f[b];f=g}s.set(f),r.needsUpdate=!0}}}mapaSkory(t,e,n){let s=t.idx,r=Math.max(...e),o={value:0},a=[];for(let c=1;c<=r;c++){let l=Float32Array.from(e,b=>b===c?1:0);if(!l.includes(1))continue;let h=new Float32Array(t.n);for(let b=0;b<26;b++){let y=new Float32Array(t.n);h.fill(0);for(let u=0;u<s.length;u+=3){let x=s[u],S=s[u+1],M=s[u+2],_=l[x]+l[S]+l[M];_&&(y[x]+=_,y[S]+=_,y[M]+=_),h[x]+=3,h[S]+=3,h[M]+=3}for(let u=0;u<t.n;u++)y[u]=h[u]?y[u]/h[u]:l[u];l=y}let f=[];for(let b=0;b<s.length;b+=3)(l[s[b]]>.3||l[s[b+1]]>.3||l[s[b+2]]>.3)&&f.push(s[b],s[b+1],s[b+2]);let d=new xe;d.setAttribute("position",new Yt(t.poz,3,!0)),d.setAttribute("oc",new Yt(t.nor,2,!0)),d.setAttribute("waga",new Yt(l,1)),d.setIndex(f);let m=Sc({wspolne:this.wsp,szklo:this.mc.porcelana,mapa:!0});m.uniforms.uMin.value.fromArray(t.min),m.uniforms.uSk.value=t.skala,m.uniforms.barwa.value=new Vt(n(c)).convertLinearToSRGB(),m.uniforms.kr=o;let g=new ve(d,m);g.frustumCulled=!1,g.renderOrder=22,g.visible=!1,this.root.add(g),a.push(g)}return this.mapa={L:a,kr:o,pokaz:(c,l=500)=>{if(c)for(let h of a)h.visible=!0;this.wartosc(o,c?1:0,l,()=>{if(!c)for(let h of a)h.visible=!1})}},this.mapa}wartosc(t,e,n=500,s){Ju()&&(n=1);let r=t.value,o=performance.now(),a=c=>{let l=Math.min(1,(c-o)/n),h=l*l*(3-2*l);return t.value=r+(e-r)*h,l>=1&&s&&s(),l<1};return this.anim.add(a),this.odrysuj(),a}mapaGlebi(){let t=this.g,e=320,n=200,s=new Uint8Array(e*n*4);this.ustawKamere(),t.setRenderTarget(this.rt2);let r=t.getClearColor(new Vt),o=t.getClearAlpha();return t.setClearColor(0,0),t.clear(),t.render(this.sc4,this.kam),t.readRenderTargetPixels(this.rt2,0,0,e,n,s),t.setRenderTarget(null),t.setClearColor(r,o),(a,c)=>{let l=Math.floor(a/this.w*e),h=Math.floor((1-c/this.h)*n);if(l<0||h<0||l>=e||h>=n)return 1/0;let f=(h*e+l)*4;return s[f+3]?(s[f]+s[f+1]/255)/255*8192:1/0}}zajetosc(){let t=this.g,e=128,n=Math.max(32,Math.round(e*this.h/this.w)),s=this.rt3&&this.rt3.height===n?this.rt3:this.rt3=new Ne(e,n),r=new Uint8Array(e*n*4),o=new Float32Array((e+1)*(n+1));this.ustawKamere();let a=this.wsp.pxMm.value,c=this.wsp.rozm.value.clone();this.wsp.pxMm.value=a*c.y/n,this.wsp.rozm.value.set(e,n),t.setRenderTarget(s),t.clear(!0,!0,!1),t.render(this.sc,this.kam),t.readRenderTargetPixels(s,0,0,e,n,r),t.setRenderTarget(null),this.wsp.pxMm.value=a,this.wsp.rozm.value.copy(c);for(let d=0;d<n;d++){let m=0;for(let g=0;g<e;g++)m+=r[((n-1-d)*e+g)*4+3]>120?1:0,o[(d+1)*(e+1)+g+1]=o[d*(e+1)+g+1]+m}let l=e/this.w,h=n/this.h,f=(d,m)=>Math.max(0,Math.min(m,Math.round(d)));return(d,m,g,b)=>{let y=f(d*l,e),u=f(g*l,e),x=f(m*h,n),S=f(b*h,n),M=(u-y)*(S-x);return M?(o[S*(e+1)+u]-o[x*(e+1)+u]-o[S*(e+1)+y]+o[x*(e+1)+y])/M:1}}krycie(t,e){let n=this.paczki[t];if(!n)return;let s=0,r=0,o=n.p.idx,a=n.pel&&n.pel.geometry.index,c=n.szkl&&n.szkl.geometry.index;n.p.o.forEach((l,h)=>{let f=e(l),d=l.t[0]*3,m=d+l.t[1]*3;n.st[h*4]=f,!(f<=.003)&&(f>=.996&&a?(a.array.set(o.subarray(d,m),s),s+=m-d):c&&(c.array.set(o.subarray(d,m),r),r+=m-d))}),n.tex.needsUpdate=!0,a&&(a.needsUpdate=!0,n.pel.geometry.setDrawRange(0,s),n.pel.visible=s>0),c&&(c.needsUpdate=!0,n.szkl.geometry.setDrawRange(0,r),n.szkl.visible=r>0,n.przed&&(n.przed.visible=r>0)),this.odrysuj()}stanNerwow(t,e=0){let n=this.N,s=new Float32Array(n.st.length);n.D.e.forEach((c,l)=>{let h=t(c);s.set([h[0],h[1],h[2],1],l*4)});let r=c=>{let l=n.g.index.array,h=n.idx0||(n.idx0=l.slice()),f=0;n.D.e.forEach((d,m)=>{c(m*4)&&(l.set(h.subarray(d.t0,d.t1),f),f+=d.t1-d.t0)}),n.g.index.needsUpdate=!0,n.g.setDrawRange(0,f)};if(this.anim.delete(this.aN),!e){n.st.set(s),r(c=>s[c]>.01),n.tex.needsUpdate=!0,this.odrysuj();return}r(c=>s[c]>.01||n.st[c]>.01);let o=n.st.slice(),a=performance.now();this.anim.delete(this.aN),this.aN=c=>{let l=Math.min(1,(c-a)/e),h=l*l*(3-2*l);for(let f=0;f<s.length;f++)n.st[f]=o[f]+(s[f]-o[f])*h;return n.tex.needsUpdate=!0,l>=1&&r(f=>s[f]>.01),l<1},this.anim.add(this.aN),this.odrysuj()}lec(t,e=900){Ju()&&(e=0);let n={...this.k},s=performance.now();Object.assign(this.kc,this.k,t);let r=this.kc.az-n.az;r=((r+180)%360+360)%360-180;let o={...this.kc,az:n.az+r};if(this.anim.delete(this.aK),!e){Object.assign(this.k,this.kc),this.odrysuj();return}this.aK=a=>{let c=Math.min(1,(a-s)/e),l=c<.5?4*c*c*c:1-Math.pow(-2*c+2,3)/2;for(let h of["cx","cy","cz","az","el"])this.k[h]=n[h]+(o[h]-n[h])*l;return this.k.d=Math.exp(Math.log(n.d)+(Math.log(o.d)-Math.log(n.d))*l),c<1},this.anim.add(this.aK),this.odrysuj()}ustawKamere(){let{cx:t,cy:e,cz:n,az:s,el:r,d:o}=this.k,a=s*Math.PI/180,c=r*Math.PI/180,l=this.cel=new H(t,n,-e),h=this.kam;h.aspect=this.w/this.h,h.position.set(l.x+o*Math.sin(a)*Math.cos(c),l.y+o*Math.sin(c),l.z+o*Math.cos(a)*Math.cos(c)),h.lookAt(l),h.near=Math.max(this.kMin||8,o*.12),h.far=o+2600,h.setViewOffset(this.w,this.h,-this.prz.x*this.w,this.prz.y*this.h,this.w,this.h),h.updateProjectionMatrix(),h.updateMatrixWorld(!0),this.wsp.zakres.value.set(h.near,h.far),this.wsp.pxMm.value=2*Math.tan(h.fov*Math.PI/360)/(this.h*this.dpr),this.mmPx=o*2*Math.tan(h.fov*Math.PI/360)/this.h}rysuj(){let t=this.g;this.ustawKamere(),t.info.reset(),this.N&&(this.wsp.glebia.value=null,t.setRenderTarget(this.rt),t.clear(!0,!0,!1),this.k.d<3300&&t.render(this.sc3,this.kam),this.wsp.glebia.value=this.rt.depthTexture),t.setRenderTarget(null),t.clear(!0,!0,!1),t.render(this.sc,this.kam),this.klatek=(this.klatek||0)+1;for(let e of this.sluch)e(this)}petla(t){requestAnimationFrame(this.petla);for(let n of[...this.anim])this.brud=!0,n(t)||this.anim.delete(n);if(!this.brud){this.dpr<this.dprMax&&t-this.tR>130&&(this.ustDpr(this.dprMax),this.brud=!1,this.rysuj());return}this.brud=!1;let e=t-(this.tR||0);e<90&&this.dpr===this.dprMax&&this.dprMax>this.dprRuch?(this.srk=(this.srk||e)*.8+e*.2,this.srk>20&&this.ustDpr(this.dprRuch)):e>130&&(this.srk=0),this.brud=!1,this.tR=t,this.rysuj()}rzut(t,e,n){let s=new H(t,n,-e),r=s.clone().applyMatrix4(this.kam.matrixWorldInverse).z;return s.project(this.kam),[(s.x*.5+.5)*this.w,(-s.y*.5+.5)*this.h,-r]}};var Dy=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e};async function Fa(i){return new Response(new Blob([Dy(i)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function fi(i){let t=await Fa(i.z),e=i.n,n=new Uint16Array(t,0,e*3),s=new Int8Array(t,e*6,e*2),r=new Uint8Array(t,e*8,e),o=e*9;return o+=(4-o%4)%4,{...i,poz:n,nor:s,ao:r,idx:new Uint32Array(t,o,i.t*3)}}async function Qu(i){let t=await Fa(i.z),e=new Int32Array(t,0,i.n*3),n=new Uint16Array(t,i.n*12,i.n),s=new Float32Array(i.n*3);for(let r=0;r<e.length;r++)s[r]=e[r]/20;return{P:s,U:n,nazwy:i.nazwy,e:i.e.map(([r,o,a,c,l,h,f,d,m],g)=>({nr:g,i:r,s:o,p:a,od:c,gal:l,r:h,dl:f,o:d,n:m,g:i.nazwy[r][2]}))}}function _s(i,t,{klik:e,ruch:n,dMin:s=260,dMax:r=5600}={}){let o=new Map,a=0,c=0,l=0,h=0,f=0,d=0,m=0,g=null,b=null,y=0,u=(p,w)=>{let L=180/Math.max(520,Math.min(i.w,i.h)*1.15);i.k.az-=p*L,i.k.el=Math.max(-75,Math.min(80,i.k.el+w*L)),i.odrysuj()},x=(p,w)=>{let L=i.mmPx||1,E=i.k.az*Math.PI/180,D=i.k.el*Math.PI/180;i.k.cx-=p*L*Math.cos(E),i.k.cy-=p*L*Math.sin(E),i.k.cz+=w*L*Math.cos(D),i.odrysuj()},S=(p,w,L)=>{let E=Math.max(s,Math.min(r,i.k.d*p)),D=E/i.k.d,R=i.mmPx||1,z=i.k.az*Math.PI/180,I=(w-i.w*(.5+i.prz.x))*R*(1-D),F=(L-i.h*(.5-i.prz.y))*R*(1-D);i.k.cx+=I*Math.cos(z),i.k.cy+=I*Math.sin(z),i.k.cz-=F,i.k.d=E,i.odrysuj()};t.style.touchAction="none";let M=()=>{i.anim.delete(i.aK),i.anim.delete(_)},_=p=>{let w=Math.min(40,p-(_.t||p));_.t=p;let L=Math.exp(-w/260);return f*=L,d*=L,u(f*w,d*w),Math.hypot(f,d)>.012};t.addEventListener("pointerdown",p=>{t.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),M(),o.size===1?(a=performance.now(),c=p.clientX,l=p.clientY,h=0,f=d=0,m=a):b=null}),t.addEventListener("pointermove",p=>{if(!o.has(p.pointerId))return;let w=o.get(p.pointerId),L=[p.clientX,p.clientY],E=L[0]-w[0],D=L[1]-w[1];if(o.set(p.pointerId,L),o.size===1){if(h=Math.max(h,Math.hypot(L[0]-c,L[1]-l)),h<6)return;if(p.buttons===2||p.shiftKey)x(E,D);else{u(E,D);let R=performance.now(),z=Math.max(4,R-m);m=R,f=f*.6+E/z*.4,d=d*.6+D/z*.4}n&&n()}else if(o.size===2){h=99;let[R,z]=[...o.values()],I=Math.hypot(R[0]-z[0],R[1]-z[1]),F=[(R[0]+z[0])/2,(R[1]+z[1])/2];b&&(S(b.d/I,F[0],F[1]),x(F[0]-b.m[0],F[1]-b.m[1])),b={d:I,m:F},n&&n()}});let v=p=>{if(!o.delete(p.pointerId))return;b=null;let w=performance.now();if(o.size===0)if(h<6&&w-a<420)if(g&&w-g.t<300&&Math.hypot(g.x-p.clientX,g.y-p.clientY)<30)S(.62,p.clientX,p.clientY),g=null;else{g={t:w,x:p.clientX,y:p.clientY};let L=t.getBoundingClientRect();e&&e(p.clientX-L.left,p.clientY-L.top)}else w-m<60&&Math.hypot(f,d)>.05&&(_.t=0,i.anim.add(_),i.odrysuj())};return t.addEventListener("pointerup",v),t.addEventListener("pointercancel",p=>{o.delete(p.pointerId),b=null}),t.addEventListener("contextmenu",p=>p.preventDefault()),t.addEventListener("wheel",p=>{p.preventDefault(),M(),S(Math.exp(p.deltaY*.0012),p.clientX,p.clientY),n&&n()},{passive:!1}),{zoom:S,stop:M}}var td="http://www.w3.org/2000/svg",ed=(i,t,e,n)=>{let s=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]);return s(i,t,e)*s(i,t,n)<0&&s(e,n,i)*s(e,n,t)<0},nd=(i,t,e)=>{let n=e.x-5,s=e.x+e.w+5,r=e.y-e.h/2-1,o=e.y+e.h/2+1,a=0,c=1;for(let[l,h,f,d]of[[i[0],t[0]-i[0],n,s],[i[1],t[1]-i[1],r,o]]){if(Math.abs(h)<1e-6){if(l<f||l>d)return!1;continue}let m=(f-l)/h,g=(d-l)/h;if(m>g&&([m,g]=[g,m]),a=Math.max(a,m),c=Math.min(c,g),a>c)return!1}return!0},Ny=i=>{if(innerWidth>=700||i.length<20)return i;let t=i.length/2,e=[...i.matchAll(/ /g)].map(n=>n.index).filter(n=>n>3).sort((n,s)=>Math.abs(n-t)-Math.abs(s-t))[0];return e?i.slice(0,e)+"<br>"+i.slice(e+1):i},vs=class{constructor(t,e,{klik:n}={}){this.S=t,this.klik=n,this.w=document.createElement("div"),this.w.className="podpisy",this.svg=document.createElementNS(td,"svg"),this.w.append(this.svg),e.append(this.w),this.E=new Map,this.lista=[],this.prawy=0,this.L=[[],[]],t.sluch.push(()=>{let s=Object.values(t.k).join()+t.prz.x+t.prz.y;s!==this.kam&&(this.kam&&(this.w.classList.add("ruch"),clearTimeout(this.cz),this.cz=setTimeout(()=>this.w.classList.remove("ruch"),170)),this.kam=s),this.ustaw()})}pokaz(t){this.lista=t;let e=new Set(t.map(n=>n.id));for(let[n,s]of this.E)e.has(n)||(s.b.classList.add("znika"),s.g.classList.add("znika"),this.E.delete(n),setTimeout(()=>{s.b.remove(),s.g.remove()},260));for(let n of t){let s=this.E.get(n.id);if(!s){let r=document.createElement("button");r.className="podpis "+(n.kl||""),r.innerHTML=`<span>${Ny(n.t)}</span>`+(n.la?`<i lang="la">${n.la}</i>`:""),r.addEventListener("click",()=>this.klik&&this.klik(n.id,n));let o=document.createElementNS(td,"g");o.setAttribute("class","odn "+(n.kl||"")),o.innerHTML='<path class="t"/><path/><circle r="4"/>',this.svg.append(o),this.w.append(r),s={b:r,g:o},this.E.set(n.id,s)}s.l=n,s.szer=s.b.offsetWidth,s.wys=s.b.offsetHeight}this.w.classList.remove("ruch"),this.uloz()}uloz(){let t=this.S,e=t.w-this.prawy,n=this.L=[[],[]],s=t.w<700,r=s?10:26,o=this.gora||84;if(!this.lista.length)return;if(s){this.ulozTel();return}for(let c of this.lista){let l=this.E.get(c.id);if(!l)continue;let h=l.a=t.rzut(...c.p);if(h[0]<4||h[0]>e-4||h[1]<4||h[1]>t.h-4)continue;let f=c.s?0:t.rzut(0,c.p[1],c.p[2])[0];n[(c.s||0)<0||!c.s&&h[0]<f-4?0:1].push(l)}let a=s?5:Math.max(7,Math.min(12,Math.floor((t.h-130)/62)));n[1].length>a&&!this.lista[0].s&&(n[1].sort((c,l)=>c.a[0]-l.a[0]),n[0].push(...n[1].splice(0,n[1].length-a)));for(let c of[0,1]){let y=function(){m=l.map(x=>Math.max(o,Math.min(t.h-30,x.a[1]))).sort((x,S)=>x-S);for(let x=0;x<30;x++){for(let _=1;_<h;_++){let v=(l[_].wys+l[_-1].wys)/2+f,p=m[_]-m[_-1];if(p<v){let w=(v-p)/2;m[_-1]-=w,m[_]+=w}}let S=o-m[0];S>0&&(m[0]+=S);let M=m[h-1]-(t.h-26);M>0&&(m[h-1]-=M)}},l=n[c].sort((u,x)=>u.a[1]-x.a[1]),h=l.length,f=s?5:9;if(!h)continue;let d=this.kol?this.kol(c,e,l):c?e-r:r,m,g=()=>{m=l.map(u=>Math.max(o,Math.min(t.h-30,u.a[1])));for(let u=0;u<30;u++){for(let M=1;M<h;M++){let _=(l[M].wys+l[M-1].wys)/2+f,v=m[M]-m[M-1];if(v<_){let p=(_-v)/2;m[M-1]-=p,m[M]+=p}}let x=o-m[0];x>0&&(m[0]+=x);let S=m[h-1]-(t.h-26);S>0&&(m[h-1]-=S)}},b=u=>this.kol?c?d-24:d+24:c?d-u.szer-24:d+u.szer+24;g();for(let u=0;u<14;u++){let x=!1;for(let M=0;M<h&&!x;M++)for(let _=M+1;_<h&&!x;_++)ed([b(l[M]),m[M]],l[M].a,[b(l[_]),m[_]],l[_].a)&&([l[M],l[_]]=[l[_],l[M]],x=!0);if(!x)break;let S=l.map(M=>M.a[1]);m=null,y(S)}l.forEach((u,x)=>{let S=this.kol?d:c?d-u.szer:d;u.k=c,u.x=S,u.y=m[x],u.b.style.transform=`translate(${Math.round(this.kol&&!c?S-u.szer:S)}px, ${Math.round(u.y-u.wys/2)}px)`,u.b.classList.toggle("lewy",!c&&!!this.kol)})}this.ustaw()}ulozTel(){let t=this.S,e=t.zajetosc(),n=this.gora||82,s=t.h-(this.dol||24),r=10,o=[],a=this.L=[[],[]];for(let l of this.lista){let h=this.E.get(l.id);if(!h)continue;h.a=t.rzut(...l.p);let f=h.szer,d=h.wys,m=[];for(let g of[0,1]){let b=l.lustro?[Math.abs(l.p[0])*(g?1:-1),l.p[1],l.p[2]]:l.p,y=l.lustro?t.rzut(...b):h.a;if(!(y[0]<4||y[0]>t.w-4||y[1]<60||y[1]>s+10))for(let u=n+d/2;u<=s-d/2;u+=7){if(!g&&this.nic&&u+d/2>t.h-this.nic)continue;let x=g?t.w-r-f:r,S=g?x-6:x+f+6;m.push({k:g,x,y:u,w:f,h:d,kx:S,a:y,pk:b,ko:e(x-4,u-d/2+3,x+f+4,u+d/2-3)*520+Math.abs(u-y[1])*.8+Math.abs(S-y[0])*.3+((g?y[0]>x-14:y[0]<x+f+14)?200:0)+(l.s&&l.s>0!=!!g?30:0)})}}o.push({e:h,K:m,w:null})}let c=(l,h)=>{let f=l.ko;for(let d of o){let m=d.w;if(!(d===h||!m)){if(m.k===l.k?Math.abs(m.y-l.y)<(m.h+l.h)/2+5:Math.abs(m.y-l.y)<(m.h+l.h)/2+2&&(l.k?m.x+m.w>l.x-8:l.x+l.w>m.x-8))return 1e9;ed([l.kx,l.y],l.a,[m.kx,m.y],m.a)&&(f+=420),nd([l.kx,l.y],l.a,m)&&(f+=420),nd([m.kx,m.y],m.a,l)&&(f+=420),Math.hypot(m.a[0]-Math.max(l.x,Math.min(l.x+l.w,m.a[0])),m.a[1]-l.y)<l.h/2+7&&(f+=260)}}return f};for(let l=0;l<5;l++)for(let h of o){let f=1e9,d=null;h.w=null;for(let m of h.K){if(m.ko>=f)continue;let g=c(m,h);g<f&&(f=g,d=m)}h.w=d}for(let l=0;l<o.length;l++)for(let h=l+1;h<o.length;h++){let f=o[l],d=o[h];if(!f.w||!d.w)continue;let m=f.w,g=d.w,b=c(m,f)+c(g,d),y=f.K.find(x=>x.k===g.k&&Math.abs(x.y-g.y)<7),u=d.K.find(x=>x.k===m.k&&Math.abs(x.y-m.y)<7);!y||!u||(f.w=y,d.w=u,c(y,f)+c(u,d)>=b&&(f.w=m,d.w=g))}for(let{e:l,w:h}of o)h&&(a[h.k].push(l),l.l.p=h.pk,l.k=h.k,l.x=h.x,l.y=h.y,l.b.style.transform=`translate(${Math.round(h.x)}px, ${Math.round(h.y-h.h/2)}px)`,l.b.classList.toggle("lewy",!!h.k));this.ustaw()}ustaw(){let t=this.S,e=t.w-this.prawy;if(!this.lista.length)return;let n=new Set([...this.L[0],...this.L[1]]);for(let s of this.lista){let r=this.E.get(s.id);if(!r)continue;let o=r.a=t.rzut(...s.p),a=!n.has(r)||o[0]<4||o[0]>e-4||o[1]<4||o[1]>t.h-4;if(r.b.classList.toggle("poza",a),r.g.classList.toggle("poza",a),a)continue;let c=r.k,l=t.w<700,h=l?c?r.x-4:r.x+r.szer+4:this.kol?c?r.x-8:r.x+8:c?r.x-8:r.x+r.szer+8,f=h+(c?-1:1)*(l?7:16),d=`M${h} ${r.y}H${f}L${o[0].toFixed(1)} ${o[1].toFixed(1)}`;for(let m of r.g.children)m.tagName==="path"?m.setAttribute("d",d):(m.setAttribute("cx",o[0].toFixed(1)),m.setAttribute("cy",o[1].toFixed(1)))}}};var $=(i,t={},...e)=>{let n=document.createElement(i);for(let s in t)s==="class"?n.className=t[s]:s.startsWith("on")?n.addEventListener(s.slice(2),t[s]):s==="html"?n.innerHTML=t[s]:t[s]!=null&&t[s]!==!1&&n.setAttribute(s,t[s]===!0?"":t[s]);for(let s of e.flat())s!=null&&s!==!1&&n.append(s.nodeType?s:document.createTextNode(s));return n},Fy={wroc:'<path d="M15 4.5 7.5 12l7.5 7.5"/>',szukaj:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',zamknij:'<path d="M6 6l12 12M18 6 6 18"/>',postac:'<circle cx="12" cy="4.6" r="2.4"/><path d="M12 9v6M7 10.5c2-.9 3.3-1.4 5-1.4s3 .5 5 1.4M9.3 21 12 15l2.7 6"/>',nozyczki:'<circle cx="6" cy="6.5" r="2.7"/><circle cx="6" cy="17.5" r="2.7"/><path d="M8.3 8 20 17M8.3 16 20 7"/>',schemat:'<path d="M3 6c5 0 5 6 9 6s4-6 9-6M3 18c5 0 5-6 9-6s4 6 9 6"/>',spis:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',oko:'<path d="M4 12h16"/>',dalej:'<path d="m9 5 7 7-7 7"/>',warstwy:'<path d="M12 4 3.5 8.5 12 13l8.5-4.5zM3.5 13 12 17.5 20.5 13"/>',wyzej:'<path d="m5 14.500 7-7 7 7"/>',nizej:'<path d="m5 9.500 7 7 7-7"/>',impuls:'<path d="M3 12h5l2.500-6 4 12 2.500-6h4"/>',calosc:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'},ue=i=>{let t=document.createElementNS("http://www.w3.org/2000/svg","svg");return t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("class","ik"),t.setAttribute("aria-hidden","true"),t.innerHTML=Fy[i],t},Fi={ruch:'<svg class="znak" viewBox="0 0 26 26"><path d="M13 1.5c5 4.6 6.4 8 6.4 11.5S18 19.9 13 24.500C8 19.900 6.600 16.500 6.600 13S8 6.100 13 1.500Z" fill="#D9486F" stroke="#8A1839" stroke-width="1.100"/><path d="M13 4c-2.300 4-2.300 14 0 18M13 4c2.300 4 2.300 14 0 18" stroke="#FBC4D1" stroke-width="1" fill="none" opacity=".85"/></svg>',czucie:'<svg class="znak" viewBox="0 0 26 26"><path d="M2.500 9.500q5.200-4 10.500 0t10.500 0V18q-5.200 4-10.500 0T2.500 18Z" fill="#4384DC" stroke="#194690" stroke-width="1.100"/><path d="M4.500 13q4.200-3.200 8.500 0t8.500 0" stroke="#C9DEFA" stroke-width="1.200" fill="none"/></svg>',galaz:'<svg class="znak" viewBox="0 0 26 26"><path d="M3 13h7c5 0 5-7 13-7M10 13c5 0 5 7 13 7" fill="none" stroke="#9A640F" stroke-width="4.600" stroke-linecap="round"/><path d="M3 13h7c5 0 5-7 13-7M10 13c5 0 5 7 13 7" fill="none" stroke="#F1BE4C" stroke-width="2.700" stroke-linecap="round"/></svg>',gruczol:'<svg class="znak" viewBox="0 0 26 26"><path d="M13 2.500c4.500 6 7 9.200 7 13a7 7 0 0 1-14 0c0-3.800 2.500-7 7-13Z" fill="#F08C2E" stroke="#9A4C08" stroke-width="1.100"/><path d="M9.500 15.500a3.600 3.600 0 0 0 2.600 3.500" stroke="#FFE6CC" stroke-width="1.500" fill="none" stroke-linecap="round"/></svg>',trasa:'<svg class="znak" viewBox="0 0 26 26"><path d="M6 21c0-7 14-4 14-10 0-3.500-2.800-6-6-6" fill="none" stroke="#8E7BB5" stroke-width="2.200" stroke-dasharray="1 4.200" stroke-linecap="round"/><circle cx="6" cy="21" r="3" fill="#F1BE4C" stroke="#9A640F"/><circle cx="13" cy="5" r="3" fill="#F1BE4C" stroke="#9A640F"/></svg>',brak:'<svg class="znak" viewBox="0 0 26 26"><path d="M2 13h7M17 13h7" stroke="#8E7BB5" stroke-width="4" stroke-linecap="round"/><path d="m10.500 8 1.500 10M15.500 8 14 18" stroke="#8E7BB5" stroke-width="1.400" stroke-linecap="round"/></svg>'};function pi({tytul:i,la:t,wroc:e,prawe:n=[]}){return $("header",{class:"gora"},$("button",{class:"guzik sam szklo","aria-label":"Wr\xF3\u0107",onclick:e},ue("wroc")),$("div",{class:"tytul-ekranu"},$("h1",{class:i.length>16?"dlugi":null},i),t&&$("p",{lang:"la"},t)),$("div",{class:"prawe"},n))}var Ze=(i,t,e,n={})=>$("button",{class:"guzik szklo"+(t?"":" sam"),onclick:e,...n},ue(i),t);function Ua(i,t){if(i.scrollWidth<i.clientWidth+8&&innerWidth>=700)return;let e=innerWidth>=700?352:18;requestAnimationFrame(()=>{let n=[...t.querySelectorAll(".cel.wyb[data-cel], .cel-n[data-cel]:not(.cichy)")];if(!n.length||n.length>7)return;let s=n.map(o=>o.getBoundingClientRect()).sort((o,a)=>a.right-o.right)[0],r=i.getBoundingClientRect();i.scrollTo({left:i.scrollLeft+s.right-r.right+e,top:i.scrollTop+s.top-r.top-innerHeight*(innerWidth>=700?.42:.27),behavior:"smooth"})})}function Oa(i){i.style.setProperty("--sk",Math.min(.915,(innerWidth-346)/(innerWidth*.866)).toFixed(4))}var ke={calosc:{n:"Ca\u0142a posta\u0107",k:{cx:0,cy:10,cz:836,d:5420,az:26,el:4}},"splot-ramienny":{n:"Splot ramienny",la:"plexus brachialis",k:{cx:146,cy:8,cz:1372,d:1010,az:14,el:3},tel:{cx:118},sch:"splot",gr:["kg"],nerwy:["n-mskorny","n-posrodkowy","n-promieniowy","n-lokciowy","n-pachowy","n-nadlop","n-piers-dl","sr-pien-g","sr-pien-s","sr-pien-d","n-piers-b","n-piers-grzb","n-sk-prz-przed","n-grzb-lop"]},"nerwy-reki":{n:"Nerwy ko\u0144czyny g\xF3rnej",k:{cx:232,cy:5,cz:1060,d:2350,az:10,el:2},sch:"splot",gr:["kg"],nerwy:["n-posrodkowy","n-lokciowy","n-promieniowy","n-mskorny","n-mskorny-s","n-sk-prz-przed","n-promieniowy-p","n-posrodkowy-mk"]},glowa:{n:"Nerwy czaszkowe",la:"nervi craniales",k:{cx:6,cy:-4,cz:1592,d:930,az:66,el:4},sch:"vii",gr:["glowa"],kol:[.24,.74],nerwy:["n7","n5-3-zeb","n5-2","n5-1","n5-3-jez","n10","n11","n12","n9","n2","n5"]},mozgowie:{n:"M\xF3zgowie",la:"encephalon",k:{cx:0,cy:8,cz:1628,d:760,az:66,el:8},gr:[]},tulow:{n:"Nerwy mi\u0119dzy\u017Cebrowe",la:"nervi intercostales",k:{cx:0,cy:0,cz:1290,d:1560,az:-24,el:4},gr:["tulow"],kol:[.24,.765],nerwy:["nn-miedzyzebr","pien-wsp","korz-brz","korz-grz"]},wspolczulny:{n:"Pie\u0144 wsp\xF3\u0142czulny",la:"truncus sympathicus",k:{cx:0,cy:20,cz:1240,d:1150,az:-26,el:5},gr:["tulow"],kol:[.24,.7],nerwy:["pien-wsp","nn-wsp","nn-miedzyzebr","korz-brz","korz-grz"]},ledzwie:{n:"Splot l\u0119d\u017Awiowo-krzy\u017Cowy",la:"plexus lumbosacralis",k:{cx:24,cy:0,cz:950,d:1180,az:8,el:6},gr:["kd"],kol:[.3,.662],nerwy:["n-udowy","n-zaslonowy","n-sk-b-uda","n-bp","n-bpach","n-pu","n-kulszowy","n-sromowy","n-posl-g"]},noga:{n:"Nerw kulszowy",k:{cx:90,cy:20,cz:500,d:2800,az:158,el:3},gr:["kd"],nerwy:["n-kulszowy","n-piszcz","n-strz-wsp","n-sk-t-uda","n-lydkowy","n-sk-pr-lydki","n-posl-g"]}},id=[["m\xF3zgowie","mozgowie",[34,-36,1684],1],["splot ramienny","splot-ramienny",[84,4,1426],1,"n-posrodkowy"],["nerwy mi\u0119dzy\u017Cebrowe","tulow",[104,-34,1262],1,"nn-miedzyzebr"],["nerwy ko\u0144czyny g\xF3rnej","nerwy-reki",[246,0,1010],1,"n-posrodkowy"],["nerw kulszowy","noga",[76,34,752],1,"n-kulszowy"],["nerwy czaszkowe","glowa",[44,-64,1548],-1,"n7"],["rdze\u0144 kr\u0119gowy","wspolczulny",[0,71,1330],-1],["pie\u0144 wsp\xF3\u0142czulny","wspolczulny",[-19,52,1190],-1,"pien-wsp"],["splot l\u0119d\u017Awiowo-krzy\u017Cowy","ledzwie",[-66,0,1e3],-1,"n-udowy"]],sd={"n-promieniowy":{seg:["C5","C6","C7","C8","Th1"],z:"p\u0119czek tylny splotu ramiennego",cel:"prom",ruch:["mi\u0119\u015Bnie tylne ramienia i przedramienia",["m. tr\xF3jg\u0142owy ramienia, m. \u0142okciowy","m. ramienno-promieniowy","mm. prostowniki promieniowe nadgarstka","m. odwracacz i wszystkie prostowniki"]],czucie:["ty\u0142 ramienia i przedramienia, bok grzbietu r\u0119ki",null],galezie:["n-promieniowy-m","n-promieniowy-st","n-promieniowy-g","n-promieniowy-p"],droga:["w jamie pachowej \u2013 za t\u0119tnic\u0105 pachow\u0105","na tyle ramienia \u2013 w bru\u017Adzie n. promieniowego ko\u015Bci ramiennej","przebija przegrod\u0119 mi\u0119dzymi\u0119\u015Bniow\u0105 boczn\u0105","w dole \u0142okciowym dzieli si\u0119 na ga\u0142\u0105\u017A g\u0142\u0119bok\u0105 i powierzchown\u0105"],uszk:"r\u0119ka opadaj\u0105ca \u2013 nie da si\u0119 wyprostowa\u0107 r\u0119ki i palc\xF3w",str:"72\u201382"},"n-posrodkowy":{seg:["C5","C6","C7","C8","Th1"],z:"p\u0119czek boczny i przy\u015Brodkowy",cel:"po",ruch:["zginacze przedramienia, k\u0142\u0105b kciuka",["mi\u0119\u015Bnie przednie przedramienia (bez zginacza \u0142okciowego nadgarstka)","mi\u0119\u015Bnie k\u0142\u0119bu kciuka (bez przywodziciela)","mm. glistowate I i II"]],czucie:["boczna cz\u0119\u015B\u0107 d\u0142oni",null],galezie:["n-posrodkowy-m","n-posrodkowy-mk","n-posrodkowy-d","n-posrodkowy-pw"],droga:["dwa korzenie obejmuj\u0105 od przodu t\u0119tnic\u0119 pachow\u0105","na ramieniu \u2013 w bru\u017Adzie przy\u015Brodkowej m. dwug\u0142owego, przy t. ramiennej","przechodzi przez d\xF3\u0142 \u0142okciowy, mi\u0119dzy g\u0142owami m. nawrotnego ob\u0142ego","przez kana\u0142 nadgarstka na d\u0142o\u0144"],uszk:"r\u0119ka b\u0142ogos\u0142awi\u0105ca \u2013 nie da si\u0119 zacisn\u0105\u0107 pi\u0119\u015Bci po stronie kciuka",str:"51\u201361"},"n-lokciowy":{seg:["C8","Th1"],uw:"Na ryc. 19 dochodzi do niego tak\u017Ce w\u0142\xF3kno C\u2087 z p\u0119czka bocznego.",z:"p\u0119czek przy\u015Brodkowy splotu ramiennego",cel:"lok",ruch:["drobne mi\u0119\u015Bnie r\u0119ki",["m. zginacz \u0142okciowy nadgarstka","przy\u015Brodkowa cz\u0119\u015B\u0107 zginacza g\u0142\u0119bokiego palc\xF3w","mi\u0119\u015Bnie k\u0142\u0119bu palca V, mm. mi\u0119dzykostne","m. przywodziciel kciuka, mm. glistowate III i IV"]],czucie:["przy\u015Brodkowa cz\u0119\u015B\u0107 r\u0119ki",null],galezie:["n-lokciowy-m","n-lokciowy-g","n-lokciowy-gl","n-lokciowy-pw"],droga:["po przy\u015Brodkowej stronie t\u0119tnicy pachowej","przebija przegrod\u0119 mi\u0119dzymi\u0119\u015Bniow\u0105 przy\u015Brodkow\u0105","w bru\u017Adzie za nadk\u0142ykciem przy\u015Brodkowym","mi\u0119dzy g\u0142owami zginacza \u0142okciowego, dalej przy t. \u0142okciowej na r\u0119k\u0119"],uszk:"r\u0119ka szponiasta",str:"62\u201368"},"n-mskorny":{seg:["C5","C6","C7"],z:"p\u0119czek boczny splotu ramiennego",cel:"ms",ruch:["przednie mi\u0119\u015Bnie ramienia",["m. kruczo-ramienny","m. dwug\u0142owy ramienia","m. ramienny"]],czucie:["boczna strona przedramienia",null],galezie:["n-mskorny-s"],droga:["przebija m. kruczo-ramienny","biegnie mi\u0119dzy m. dwug\u0142owym a m. ramiennym","nad \u0142okciem wychodzi pod sk\xF3r\u0119 jako n. sk\xF3rny boczny przedramienia"],uszk:"s\u0142absze zginanie w \u0142okciu",str:"47\u201351"},"n-pachowy":{seg:["C5","C6"],z:"p\u0119czek tylny splotu ramiennego",cel:"pach",ruch:["m. naramienny, m. ob\u0142y mniejszy",null],czucie:["sk\xF3ra nad m. naramiennym",null],galezie:["n-pachowy-m","n-pachowy-s"],droga:["przed m. pod\u0142opatkowym","przez otw\xF3r czworoboczny, z t. tyln\u0105 okalaj\u0105c\u0105 rami\u0119","wok\xF3\u0142 szyjki chirurgicznej ko\u015Bci ramiennej"],uszk:"nie da si\u0119 odwie\u015B\u0107 ramienia",str:"45\u201346"},"n-kulszowy":{seg:[],segt:"L4\u2013S3",z:"przed\u0142u\u017Cenie splotu krzy\u017Cowego",ruch:["wszystkie zginacze uda",["m. dwug\u0142owy uda","m. p\xF3\u0142\u015Bci\u0119gnisty","m. p\xF3\u0142b\u0142oniasty","m. przywodziciel wielki (z n. zas\u0142onowym)"]],czucie:["przez ga\u0142\u0119zie ko\u0144cowe: podudzie i stopa",null],galezie:["n-piszcz","n-strz-wsp"],droga:["wychodzi z miednicy przez otw\xF3r podgruszkowy","mi\u0119dzy guzem kulszowym a kr\u0119tarzem wi\u0119kszym","na m. przywodzicielu wielkim, przykryty zginaczami uda","nad do\u0142em podkolanowym dzieli si\u0119 na dwa nerwy ko\u0144cowe"],str:"120\u2013125"},"n-piszcz":{seg:[],segt:"L4\u2013S3",z:"silniejsza ga\u0142\u0105\u017A ko\u0144cowa n. kulszowego",ruch:["zginacze podudzia i mi\u0119\u015Bnie podeszwy",null],czucie:["ty\u0142 podudzia, pi\u0119ta i podeszwa",null],galezie:["n-sk-pr-lydki","n-lydkowy","n-pod-prz","n-pod-b"],droga:["pionowo przez d\xF3\u0142 podkolanowy","pod \u0142ukiem \u015Bci\u0119gnistym m. p\u0142aszczkowatego","mi\u0119dzy powierzchown\u0105 a g\u0142\u0119bok\u0105 grup\u0105 zginaczy","w kanale kostki przy\u015Brodkowej dzieli si\u0119 na nerwy podeszwowe"],str:"126\u2013134"},"n-strz-wsp":{seg:[],segt:"L4\u2013S2",z:"s\u0142absza ga\u0142\u0105\u017A ko\u0144cowa n. kulszowego",ruch:["mi\u0119\u015Bnie boczne i przednie goleni, grzbiet stopy",null],czucie:["przednio-boczna strona podudzia, grzbiet stopy",null],galezie:["n-strz-p","n-strz-g","n-strz-lacz"],droga:["bocznie w dole podkolanowym","owija si\u0119 wok\xF3\u0142 szyjki strza\u0142ki","w m. strza\u0142kowym d\u0142ugim dzieli si\u0119 na nerw powierzchowny i g\u0142\u0119boki"],uszk:"stopa opadaj\u0105ca",str:"134\u2013141"},n7:{seg:[],segt:"nerw czaszkowy VII",z:"most, k\u0105t mostowo-m\xF3\u017Cd\u017Ckowy",cel:"n7",ruch:["mi\u0119\u015Bnie wyrazowe",["m. strzemi\u0105czkowy","brzusiec tylny m. dwubrzu\u015Bcowego, m. rylcowo-gnykowy","mi\u0119\u015Bnie wyrazowe i m. szeroki szyi"]],czucie:["smak z przednich 2/3 j\u0119zyka",null],galezie:["n7-struna"],droga:["otw\xF3r s\u0142uchowy wewn\u0119trzny","kana\u0142 nerwu twarzowego: kolanko, potem w d\xF3\u0142","otw\xF3r rylcowo-sutkowy","w \u015Bliniance przyusznej dzieli si\u0119 na splot przyuszniczy"],uszk:"oko si\u0119 nie zamyka, k\u0105t ust opada",str:"212\u2013220",sch:"vii"}};var ws=/^(Frontal|Parietal|Occipital|Temporal|Sphenoid|Ethmoid|Vomer|Palatine|Lacrimal|Inferior nasal)/,rd=/^(Maxilla|Mandible|Zygomatic|Nasal|Upper|Lower|Major alar|Lateral process)/,od=/(rib|sternum|Xiphoid)/,ad=/^(Vertebra|Atlas|Axis|Sacrum|Coccyx)/,ld=/^Scapula/,cd=/^Clavicle/,Ms=i=>fetch(i).then(t=>t.json()),hd=i=>i[0].toUpperCase()+i.slice(1),Uy=i=>i==="Th1"?"Th\u2081":"C"+"\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089"[i[1]];async function ud(i,{dane:t="dane/",motyw:e="dzien",schemat:n,zmysly:s,mozg:r,wroc:o,szukaj:a}={}){let c=$("div",{class:"warstwa scena-"+e}),l=$("div",{class:"warstwa plotno-host"}),h=e[0],f=$("div",{class:"warstwa kartka kartka-tlo"}),d=$("div",{class:"podloga"});c.append(d,f,l),i.append(c);let[m,g,b,y]=await Promise.all(["porcelana","zloto","ametyst","miesien"].map(k=>xs(`${t}matcap/${k}-${h}.webp`))),u=new di(l,{motyw:e,mc:{porcelana:m,zloto:g,ametyst:b,miesien:y}}),x={ok:"calosc",wyb:null,str:"L",gleb:1},[S,M,_,v]=await Promise.all([Ms(t+"nerwy.json").then(Qu),Ms(t+"mozgowie.json").then(fi),Ms(t+"skora.json").then(fi),Ms(t+"kosci.json").then(fi)]);u.bryly("kosci",v,{zaslania:!0}),u.bryly("mozg",M,{mcap:"ametyst",cienAO:e==="noc"?"#4A2A9A":"#7E5CC6",barwa:"#ffffff",jasnosc:e==="noc"?1.3:1.1});let p=u.nerwy(S),w=S.e;u.bryly("skora",_,{skora:!0});let L=Promise.all([Ms(t+"miesnie.json").then(fi).then(k=>{u.bryly("miesnie",k,{mcap:"miesien",tylkoSzklo:!0,barwa:e==="noc"?"#E8607F":"#E9809A"}),oe()}),Ms(t+"pola.json").then(async k=>{let N=await fi(k),V=new Uint8Array(await Fa(k.pole));u.pola(N,V),x.pola=k.pola,x.polaS={q:N,et:V}})]).then(()=>{x.wyb&&W(x.wyb,{lot:!1})}),E=k=>[...new Set(w.filter(N=>N.od&&w[N.od[0]].i===k&&N.i!==k).map(N=>N.i))],D=k=>{let N=[],V=k;for(;V&&V.od;)V=w[V.od[0]],N.push(V.nr);return N},R=(k,N)=>{let V=new Set(w.filter(C=>C.i===k&&(!N||C.s===N)).map(C=>C.nr)),rt=!0;for(;rt;){rt=!1;for(let C of w)!V.has(C.nr)&&C.od&&V.has(C.od[0])&&(V.add(C.nr),rt=!0)}return V},z=!0,I=new Map;for(let k of v.o){let N=0,V=0,rt=0,C=0;for(let X=k.v[0];X<k.v[0]+k.v[1];X+=7)N+=v.poz[X*3],V+=v.poz[X*3+1],rt+=v.poz[X*3+2],C++;I.set(k,[N,V,rt].map((X,tt)=>v.min[tt]+X/C/65535*v.skala))}let F=()=>{let k=ke[x.ok].k;return Math.max(400,k.d*.6)*(u.h>u.w?1.5:1)},O=(k,N=1)=>{if(z)return!0;let V=ke[x.ok].k;return Math.hypot(k[0]-V.cx,k[1]-V.cy,k[2]-V.cz)<F()*N},U=k=>{if(z)return!0;for(let N=0;N<k.n;N+=Math.max(1,k.n>>2))if(O([S.P[(k.o+N)*3],S.P[(k.o+N)*3+1],S.P[(k.o+N)*3+2]],1.25))return!0;return!1},q=()=>{let k=ke[x.ok].k;return x.ok==="calosc"||!!x.wyb||u.anim.has(u.aK)||u.k.d>jt(k).d*1.25||Math.hypot(u.k.cx-k.cx,u.k.cz-k.cz)>F()*.4},j=()=>{let k=x.ok,N=x.gleb;u.krycie("kosci",V=>{let rt=V.id;return N===0||!O(I.get(V))?0:k==="calosc"||k==="noga"||k==="nerwy-reki"?ws.test(rt)?.13:rd.test(rt)?.34:od.test(rt)?.24:ad.test(rt)?.42:ld.test(rt)?.3:cd.test(rt)?.55:1:k==="mozgowie"?ws.test(rt)?.1:rd.test(rt)?.3:1:k==="glowa"?ws.test(rt)?.2:1:k==="splot-ramienny"?cd.test(rt)?.42:ws.test(rt)?.13:1:k==="wspolczulny"||k==="tulow"?od.test(rt)||ld.test(rt)?.2:ad.test(rt)?.5:ws.test(rt)?.13:1:ws.test(rt)?.13:1})},it=()=>{let k=u.k.d;return k>3300?1.5:k>1500?2:k>760?3:4},Y=null,nt=null,mt=null;function G(k=0){let N=it();Y=N,u.stanNerwow(V=>{let rt=U(V)&&V.p<=N&&!(N===1.5&&V.p>1&&V.g==="glowa")||N===1.5&&V.p===2&&V.g!=="glowa";if(nt&&nt.has(V.nr))return[1,1,0];if(mt&&mt.has(V.nr))return[1,.5,0];if(V.i==="n1"&&N<4)return[0,0,0];if(x.wyb)return[rt&&V.p<=2?1:0,0,1];let C=ke[x.ok].gr;return[rt?1:0,0,C&&!C.includes(V.g)?.9:0]},k)}let ot=new vs(u,c,{klik:(k,N)=>N.ok==="mozgowie"&&r?r():N.ok?Se(N.ok):W(k)}),dt=()=>{let k=x.ok==="calosc"?0:u.k.d<ke[x.ok].k.d*.72?2:1;return u.w<700?[5,4,5][k]:u.w<1400&&u.h<1e3||u.w<1e3?[9,7,8][k]:[9,10,14][k]};ot.nic=214,ot.dol=70,ot.kol=(k,N,V)=>{let rt=u.w<700?8:22;if(x.ok!=="calosc"||x.wyb){let Z=ke[x.ok].kol;if(Z&&u.w>=700&&x.ok!=="calosc")return u.w*(Z[k]+u.prz.x*(k?.9:.5));let lt=V.map(_t=>_t.a[0]),ft=Math.max(...V.map(_t=>_t.szer));return k?Math.min(N-rt-ft,Math.max(...lt)+(u.w<700?26:74)):Math.max(rt+ft,Math.min(...lt)-(u.w<700?26:74))}let C=u.w*(.5+u.prz.x),X=Math.max(150,330/u.mmPx),tt=Math.max(...V.map(Z=>Z.szer));return k?Math.min(u.w-rt-tt,C+X):Math.max(rt+tt,C-X)};let ct=k=>S.nazwy[k],at=new Map;function bt(k,N,V="L",rt=[]){let C=null,X=u.w*(.5+u.prz.x),tt=u.h*.5,Z=u.w-ot.prawy;for(let lt of w)if(!(lt.i!==k||lt.s!==V))for(let ft=1;ft<lt.n;ft++){let _t=(lt.o+ft)*3,ht=[S.P[_t],S.P[_t+1],S.P[_t+2]],Ct=u.rzut(...ht);if(Ct[0]<90||Ct[0]>Z-90||Ct[1]<96||Ct[1]>u.h-46||N&&N(Ct[0],Ct[1])<Ct[2]-7)continue;let Et=150;for(let Nt of rt)Et=Math.min(Et,Math.hypot(Nt[0]-Ct[0],(Nt[1]-Ct[1])*1.4));let gt=Math.abs(Ct[0]-X)*.35+Math.abs(Ct[1]-tt)*.55-Et*2.2+(at.get(k)===_t?-70:0);(!C||gt<C[0])&&(C=[gt,ht,_t])}return C&&(at.set(k,C[2]),rt.push(u.rzut(...C[1]))),C&&C[1]}let Wt=id.map(([k,N,V,rt,C])=>{let X=V;if(C){let tt=1e9;for(let Z of w)if(!(Z.i!==C||Z.s!==(V[0]<0?"P":"L")))for(let lt=0;lt<Z.n;lt++){let ft=(Z.o+lt)*3,_t=[S.P[ft],S.P[ft+1],S.P[ft+2]],ht=Math.hypot(_t[0]-V[0],_t[1]-V[1],_t[2]-V[2]);ht<tt&&(tt=ht,X=_t)}}return[k,N,X,rt]}),St=0;function Ot(){if(clearTimeout(St),c.classList.contains("rozwijanie"))return;if(x.ok==="calosc"&&!x.wyb&&u.k.d>3e3&&!(x.gleb===3&&x.polaS)){let X=Wt.filter((tt,Z)=>u.w>=700||["m\xF3zgowie","splot ramienny","rdze\u0144 kr\u0119gowy","nerwy mi\u0119dzy\u017Cebrowe","nerw kulszowy"].includes(tt[0]));ot.pokaz(X.map(([tt,Z,lt,ft])=>({id:"o-"+tt,t:tt,p:lt,s:ft,ok:Z,kl:"okolica",lustro:Math.abs(lt[0])>12})));return}if(x.gleb===3&&!x.wyb&&x.polaS){let X=x.polaS&&x.pola.map((tt,Z)=>tt&&Z&&ct(tt)?{id:tt,...ze(Z)||{}}:null).filter(tt=>tt&&tt.p).sort((tt,Z)=>Z.ile-tt.ile).slice(0,u.w<700?5:8);ot.pokaz(X.map(tt=>({id:tt.id,t:Jt(ct(tt.id)[0]),p:tt.p,kl:"pole"})));return}let k=u.mapaGlebi(),N=[],V=[],rt=dt(),C=(X,tt)=>{if(N.length>=rt||N.some(lt=>lt.id===X))return;let Z=bt(X,k,x.str,V);Z&&N.push({id:X,t:tt==="galaz"?Jt(ct(X)[0]).replace(/ n(erwu|\.) \S+(ego|owego)$/,""):Jt(ct(X)[0]),la:tt==="wybrany"?ct(X)[1]:null,p:Z,kl:tt})};if(x.wyb){C(x.wyb,"wybrany");for(let X of E(x.wyb))C(X,"galaz")}else{for(let Z of ke[x.ok].nerwy||[])C(Z);let X=ke[x.ok].gr,tt=[...new Set(w.filter(Z=>Z.p<=Math.min(3,it())&&!Z.gal&&(!X||X.includes(Z.g))).sort((Z,lt)=>Z.p-lt.p||lt.r[0]-Z.r[0]).map(Z=>Z.i))];for(let Z of tt){if(N.length>=rt)break;C(Z)}}ot.pokaz(N)}let Jt=k=>k.replace(/^nerwy /,"nn. ").replace(/^nerw /,"n. ").replace(/^gałęzie /,"gg. ").replace(/^gałąź /,"g. ");u.sluch.push(()=>{let k=u.rzut(0,6,-4),N=u.mmPx;d.style.cssText=`left:${(k[0]-430/N).toFixed(1)}px;top:${(k[1]-62/N).toFixed(1)}px;width:${(860/N).toFixed(1)}px;height:${(124/N*(1+Math.max(0,u.k.el)*.02)).toFixed(1)}px`}),u.sluch.push(()=>{if(c.classList.contains("rozwijanie"))return;let k=q();k!==z?(z=k,j(),G()):Y!==it()&&G(260),clearTimeout(St),St=setTimeout(Ot,140)});let It=()=>u.w<700,me=k=>{u.wsp;let N=It()?{x:0,y:k?.24:0}:{x:k?-.13:0,y:0},V={...u.prz},rt=performance.now();u.anim.add(C=>{let X=Math.min(1,(C-rt)/700),tt=X*X*(3-2*X);return u.prz.x=V.x+(N.x-V.x)*tt,u.prz.y=V.y+(N.y-V.y)*tt,X<1}),ot.prawy=k&&!It()?340:0,ot.dol=k?u.h*.47+14:70,ot.nic=k?0:214,u.odrysuj()},jt=k=>{let N=u.h>u.w,V=N&&Object.values(ke).find(rt=>rt.k===k);return V&&V.tel&&(k={...k,...V.tel}),{...k,d:k.d*(N?Math.max(1,.62*u.h/u.w):1)}};function oe(){x.wyb||u.krycie("miesnie",()=>x.gleb===2?.66:0)}let ne=["#2F6FCB","#7FB2EE","#4C8ADD","#A9CCF5","#2459AE","#6AA3E8"];function be(){let k=x.gleb===3&&!x.wyb&&!!x.polaS;k&&!u.mapa&&u.mapaSkory(x.polaS.q,x.polaS.et,N=>ne[[0,0,1,4,3,2,1,5,0,3,5,2,1,2,0,4,3,5][N]??0]),u.mapa&&k!==u.mapa.jest&&(u.mapa.jest=k,u.mapa.pokaz(k))}function ge(k,N){if(!u.mapa||!u.mapa.jest)return null;let{q:V,et:rt}=x.polaS,C=null;for(let X=0;X<V.n;X++){if(!rt[X])continue;let tt=u.rzut(V.min[0]+V.poz[X*3]/65535*V.skala,V.min[1]+V.poz[X*3+1]/65535*V.skala,V.min[2]+V.poz[X*3+2]/65535*V.skala),Z=Math.hypot(tt[0]-k,tt[1]-N);Z<18&&(!C||tt[2]+Z*2<C[0])&&(C=[tt[2]+Z*2,x.pola[rt[X]]])}return C&&C[1]}function ze(k){let{q:N,et:V}=x.polaS,rt=u.k.az*Math.PI/180,C=Math.sin(rt),X=-Math.cos(rt),tt=[];for(let ft=0;ft<N.n;ft+=2){if(V[ft]!==k)continue;let _t=N.nor[ft*2]/127,ht=N.nor[ft*2+1]/127,Ct=1-Math.abs(_t)-Math.abs(ht);if(Ct<0){let Nt=_t;_t=(1-Math.abs(ht))*(_t>=0?1:-1),ht=(1-Math.abs(Nt))*(ht>=0?1:-1)}if(_t*C+ht*X<.55*Math.hypot(_t,ht,Ct))continue;let Et=[N.min[0]+N.poz[ft*3]/65535*N.skala,N.min[1]+N.poz[ft*3+1]/65535*N.skala,N.min[2]+N.poz[ft*3+2]/65535*N.skala],gt=u.rzut(...Et);gt[0]<60||gt[0]>u.w-60||gt[1]<90||gt[1]>u.h-40||tt.push([Et,gt])}if(tt.length<14)return null;let Z=tt.reduce((ft,_t)=>ft+_t[1][0],0)/tt.length,lt=tt.reduce((ft,_t)=>ft+_t[1][1],0)/tt.length;return tt.sort((ft,_t)=>Math.hypot(ft[1][0]-Z,ft[1][1]-lt)-Math.hypot(_t[1][0]-Z,_t[1][1]-lt)),{p:tt[0][0],ile:tt.length}}function Se(k,N=1300){x.ok=k,x.wyb&&W(null,{lot:!1}),j(),G(N?420:0),u.lec(jt(ke[k].k),N),ot.pokaz([]),Ft(),u.wartosc(u.wsp.skoraK,k==="calosc"?1:.5,600)}let Je=(k="oba")=>{if(!x.wyb||x.str!=="L")return;let N=new Set([x.wyb,...[...nt].map(V=>w[V].i)]);u.krycie("miesnie",V=>N.has(V.g)?k==="czucie"?.14:.5:0),u.pole&&u.wartosc(u.pole.m.uniforms.wypel,k==="czucie"?1:.22,350)};function W(k,{lot:N=!0,str:V="L"}={}){if(x.wyb=k,x.str=V,!k){nt=mt=null,se.classList.remove("jest"),me(!1),oe(),be(),u.pole&&u.wartosc(u.pole.m.uniforms.kr,0,350,()=>{u.pole.s.visible=!1}),G(420),Ot(),Ft();return}be(),nt=R(k,V);let rt=w.filter(Z=>Z.i===k&&Z.s===V).sort((Z,lt)=>lt.dl-Z.dl)[0];mt=new Set;for(let Z of nt)for(let lt of D(w[Z]))nt.has(lt)||mt.add(lt);G(420);let C=new Set([k,...[...nt].map(Z=>w[Z].i)]);if(V==="L"&&(u.krycie("miesnie",Z=>C.has(Z.g)?.5:0),u.pole&&x.pola)){let Z=x.pola.map((lt,ft)=>lt&&C.has(lt)?ft:0).filter(Boolean);Z.length?(u.pole.ustaw(Z),u.pole.s.visible=!0,u.pole.m.uniforms.wypel.value=.22,u.wartosc(u.pole.m.uniforms.kr,1,700)):u.pole.s.visible=!1}if(we(k),me(!0),N&&rt){let Z=[1e9,1e9,1e9],lt=[-1e9,-1e9,-1e9];for(let Et of nt){let gt=w[Et];for(let Nt=0;Nt<gt.n;Nt++)for(let te=0;te<3;te++){let Fe=S.P[(gt.o+Nt)*3+te];Z[te]=Math.min(Z[te],Fe),lt[te]=Math.max(lt[te],Fe)}}let ft=lt[2]-Z[2],_t=Math.max(lt[0]-Z[0],lt[1]-Z[1]),ht={cx:(Z[0]+lt[0])/2,cy:(Z[1]+lt[1])/2,cz:(Z[2]+lt[2])/2},Ct=Math.max(880,Math.min(5e3,Math.max(ft*3.35,_t*3.35*u.h/(u.w*(It()?1:.6)))));u.lec({...ht,d:It()?Ct*1.7:Ct,az:Qe[k]??u.k.az,el:4},1300)}let X=Math.min(...[...nt].map(Z=>w[Z].s0)),tt=Math.max(...[...nt].map(Z=>w[Z].s0+w[Z].dl));u.wsp.impuls.value=X-120,setTimeout(()=>u.wartosc(u.wsp.impuls,tt+160,1700,()=>{u.wsp.impuls.value=-1e4}),N?900:100),Ft()}let Qe={"n-promieniowy":128,"n-kulszowy":168,"n-piszcz":168,"n-strz-wsp":58,"n-pachowy":150,"n-udowy":12,"n-posrodkowy":4,"n-lokciowy":-34,"n-mskorny":12,n7:74,n10:40,"n-zaslonowy":6,"n-nadlop":160,"n-piers-dl":70};function ae(k,N){let V=u.mapaGlebi(),rt=It()?26:20,C=null;for(let X of w){let tt=X.nr*4;if(p.st[tt]<.5)continue;let Z=null;for(let lt=0;lt<X.n;lt++){let ft=(X.o+lt)*3,_t=u.rzut(S.P[ft],S.P[ft+1],S.P[ft+2]);if(Z){let ht=_t[0]-Z[0],Ct=_t[1]-Z[1],Et=ht*ht+Ct*Ct||1,gt=Math.max(0,Math.min(1,((k-Z[0])*ht+(N-Z[1])*Ct)/Et)),Nt=Math.hypot(Z[0]+ht*gt-k,Z[1]+Ct*gt-N);if(Nt<rt){let te=Z[2]+(_t[2]-Z[2])*gt,Fe=V(k,N)<te-8?14:0,Cs=Nt+Fe-X.r[0]*1.6+te*.004;(!C||Cs<C[0])&&(C=[Cs,X])}}Z=_t}}return C&&C[1]}u.traf=ae,_s(u,l,{klik:(k,N)=>{let V=ge(k,N);if(V){W(V,{lot:x.ok==="calosc"});return}let rt=ae(k,N);rt?W(rt.i,{str:rt.s,lot:x.ok==="calosc"}):x.wyb&&W(null,{lot:!1})}});let se=$("aside",{class:"karta mleko","aria-live":"polite"}),yt=(k,N,V,rt,C)=>V?$("details",{class:"co war",open:C||null,onclick:k==="czucie"||k==="ruch"?()=>Je(k):null},$("summary",{html:Fi[k]||""},$("h3",{},N),$("p",{},V),rt&&rt.length?ue("nizej"):null),rt&&rt.length?$("ul",{},rt.map(X=>$("li",{},X))):null):null;function we(k){let N=ct(k),V=sd[k],rt=E(k),C=X=>$("button",{class:"do-galezi",onclick:()=>W(X,{str:x.str})},hd(ct(X)[0]));se.replaceChildren(...[$("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>W(null)},ue("zamknij")),$("h2",{},hd(N[0])),$("p",{class:"la",lang:"la"},N[1].replace(/^n\. /,"nervus ").replace(/^nn\. /,"nervi ").replace(/^rr\. /,"rami ").replace(/^r\. /,"ramus ")),$("div",{class:"tresc"},[V&&$("div",{class:"skad"},V.seg.length?$("div",{class:"segmenty"},V.seg.map((X,tt)=>$("b",{class:"s-z"+(["C5","C6","C7","C8","Th1"].indexOf(X)+1)},Uy(X)))):$("div",{class:"segmenty"},$("b",{class:"s-z2"},V.segt)),$("p",{},V.z),V.uw&&$("p",{class:"uwaga"},V.uw)),V&&yt("ruch","Porusza",V.ruch[0],V.ruch[1]),V&&yt("czucie","Czuje",V.czucie[0],V.czucie[1]),rt.length?yt("galaz","Ga\u0142\u0119zie",rt.length===1?ct(rt[0])[0]:rt.length+(rt.length<5?" ga\u0142\u0119zie":" ga\u0142\u0119zi"),rt.map(C)):null,V&&yt("trasa","Kt\xF3r\u0119dy biegnie",V.droga[0]+"\u2026",V.droga),V&&V.uszk&&yt("brak","Po uszkodzeniu",V.uszk),V&&$("p",{class:"zrodlo"},"Bochenek, s. "+V.str)]),V&&(V.cel||V.sch)?$("div",{class:"przejscia"},$("button",{class:"przejscie",onclick:()=>n&&n(V.sch||"splot",V.cel)},ue("schemat"),"Roz\u0142\xF3\u017C na schemat")):null].filter(Boolean)),se.classList.add("jest")}let Dt=$("header",{class:"gora"}),Ft=()=>{let k=ke[x.ok],N=x.ok==="calosc";c.classList.toggle("w-okolicy",!N),Dt.replaceChildren(...[$("button",{class:"guzik sam szklo","aria-label":N?"Wr\xF3\u0107":"Ca\u0142a posta\u0107",onclick:()=>N?o&&o():x.wyb?W(null):Se("calosc")},ue("wroc")),N?$("div",{class:"tryby szklo",role:"tablist"},$("button",{role:"tab","aria-selected":"true"},"Uk\u0142ad nerwowy"),$("button",{role:"tab","aria-selected":"false",onclick:()=>s&&s()},"Zmys\u0142y")):$("div",{class:"tytul-ekranu"},$("h1",{class:k.n.length>16?"dlugi":null},k.n),k.la&&$("p",{lang:"la"},k.la)),$("span",{class:"rozporka"}),x.wyb?null:N||!k.sch?Ze("schemat","Schematy",()=>n&&n("spis"),{class:"guzik szklo pod-kciuk"}):Ze("schemat","Schemat",()=>n&&n(k.sch),{class:"guzik szklo pod-kciuk"}),x.wyb&&!It()?null:Ze("szukaj","",a,{"aria-label":"Szukaj"})].filter(Boolean))},P=[["sk\xF3ra",3],["mi\u0119\u015Bnie",2],["ko\u015Bci",1],["nerwy",0]],A=$("div",{class:"glebokosc",role:"slider","aria-label":"G\u0142\u0119boko\u015B\u0107","aria-valuetext":"ko\u015Bci"},$("i"),P.map(([k,N])=>$("button",{"data-v":N,onclick:()=>K(N)},$("span",{},k))));function K(k){x.gleb=k,A.dataset.v=k,j(),oe(),be(),Ot(),u.wartosc(u.wsp.skoraK,k===3?2.1:k===0?.55:x.ok==="calosc"?1:.5,400)}c.append(Dt,A,se),A.dataset.v=1,Ft(),j(),G(),Object.assign(u.k,jt(ke.calosc.k)),u.odrysuj();let pt=null;return{el:c,S:u,D:S,cialo:k=>{if(!pt){pt=new Map;for(let N of["kosci","mozg"])pt.set(N,u.paczki[N].p.o.map((V,rt)=>u.paczki[N].st[rt*4]));pt.sk=u.wsp.skoraK.value}for(let N of["kosci","mozg"]){let V=pt.get(N),rt=0;u.krycie(N,()=>{let C=V[rt++];return k>=.999?C:C*k*(C>.99?.92:1)})}u.wsp.skoraK.value=pt.sk*k,f.style.opacity=1-k,k>=.999&&(pt=null)},znikaj:k=>{c.classList.toggle("rozwijanie",k),k?(u.stanNerwow(()=>[0,0,0]),ot.pokaz([])):G()},doRozwiniecia:async k=>{let N=x.ok!=="splot-ramienny"||k;if(x.wyb&&W(null,{lot:!1}),k){x.ok="splot-ramienny",u.k={...u.k,...jt(ke["splot-ramienny"].k)},u.prz.x=u.prz.y=0,j(),u.wsp.skoraK.value=.5,Ft(),u.rysuj();return}N&&Se("splot-ramienny",900),await new Promise(V=>setTimeout(V,N?950:720))},st:x,wybierz:W,okolica:Se,ustGleb:K,napisy:Ot,pozniej:L,P:ot,wzrost(k=2400){u.wsp.wzrost.value=0,u.wartosc(u.wsp.wzrost,2300,k,()=>{u.wsp.wzrost.value=1e5})}}}var Oy="http://www.w3.org/2000/svg",J=(i,t={},e)=>{let n=document.createElementNS(Oy,i);for(let s in t)t[s]!=null&&n.setAttribute(s,t[s]);return e&&e.appendChild(n),n},gi=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),Ac=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],mi=i=>Math.round(i*10)/10;function Tc(i,t=4){if(i.length===2){let s=Math.max(2,Math.round(gi(i[0],i[1])/t));return Array.from({length:s+1},(r,o)=>Ac(i[0],i[1],o/s))}let e=[Ac(i[1],i[0],2).map((s,r)=>2*i[0][r]-i[1][r]),...i,i[i.length-1].map((s,r)=>2*s-i[i.length-2][r])],n=[];for(let s=1;s<e.length-2;s++){let[r,o,a,c]=[e[s-1],e[s],e[s+1],e[s+2]],l=0,h=l+Math.sqrt(gi(r,o))||.001,f=h+Math.sqrt(gi(o,a)),d=f+Math.sqrt(gi(a,c)),m=Math.max(2,Math.round(gi(o,a)/t));for(let g=0;g<m;g++){let b=h+(f-h)*g/m,y=(v,p,w,L)=>v.map((E,D)=>(L-b)/(L-w)*E+(b-w)/(L-w)*p[D]),u=y(r,o,l,h),x=y(o,a,h,f),S=y(a,c,f,d),M=y(u,x,l,f),_=y(x,S,h,d);n.push(y(M,_,h,f))}}return n.push(i[i.length-1]),n}function bs(i){if(i.length<3)return"M"+i.map(e=>mi(e[0])+" "+mi(e[1])).join("L");let t=`M${mi(i[0][0])} ${mi(i[0][1])}`;for(let e=1;e<i.length-1;e++){let n=e===i.length-2?i[e+1]:Ac(i[e],i[e+1],.5);t+=`Q${mi(i[e][0])} ${mi(i[e][1])} ${mi(n[0])} ${mi(n[1])}`}return t}var Ui=(i,t)=>{let e=i[Math.max(0,t-1)],n=i[Math.min(i.length-1,t+1)],s=gi(e,n)||1;return[(n[0]-e[0])/s,(n[1]-e[1])/s]},dd=(i,t,e,n,s,r=.42)=>{let o=gi(i,e),a=o*r,c=[i[0]+t[0]*a,i[1]+t[1]*a],l=[e[0]-n[0]*a,e[1]-n[1]*a],h=Math.max(3,Math.round(o/s)),f=[];for(let d=1;d<h;d++){let m=d/h,g=1-m;f.push([g*g*g*i[0]+3*g*g*m*c[0]+3*g*m*m*l[0]+m*m*m*e[0],g*g*g*i[1]+3*g*g*m*c[1]+3*g*m*m*l[1]+m*m*m*e[1]])}return f},On=class{constructor(t,e){this.svg=t,this.o={szer:5.2,przerwa:.5,krok:5,...e},this.grupy={},this.policz()}get skok(){return this.o.szer+this.o.przerwa}policz(){let{odcinki:t,nici:e,krok:n}=this.o,s=this.skok;for(let r in t){let o=t[r];o.id=r,o.P=Tc(o.os,n),o.N=e.filter(l=>l.droga.includes(r));let a=o.kol||[],c=l=>{let h=a.indexOf(l.id);if(h>=0)return h;let f=a.indexOf(l.cel);return f<0?999:f};o.N.sort((l,h)=>c(l)-c(h)||(o.odwr?-1:1)*((l.nr??0)-(h.nr??0))),o.n=o.N.length,o.szer=o.n*s,o.poz=new Map(o.N.map((l,h)=>[l.id,(h-(o.n-1)/2)*s*(o.ciasno||1)])),o.szer*=1}for(let r of e){let o=[];r.znacz={},r.droga.forEach((c,l)=>{let h=t[c],f=h.poz.get(r.id),d=h.P.map((m,g)=>{let b=Ui(h.P,g);return[m[0]-b[1]*f,m[1]+b[0]*f]});if(o.length){let m=o[o.length-1],g=Ui(o,o.length-1);o.push(...dd(m,g,d[0],Ui(d,0),n,h.sila||.42))}r.znacz[c]=[o.length,o.length+d.length-1],o.push(...d)}),r.P=o;let a=0;r.S=o.map((c,l)=>a+=l?gi(c,o[l-1]):0),r.dl=a,r.d=bs(o)}}rysuj(t=this.svg){let{nici:e,szer:n}=this.o,s={};this.r=t;for(let r of e)(s[r.war||0]||=[]).push(r);for(let r of Object.keys(s).map(Number).sort((o,a)=>o-a)){let o=this.grupy[r]=J("g",{class:"nici","data-w":r},t),a=J("g",{class:"nici-cien"},o);for(let c of s[r])c.ec=J("path",{d:c.d,"stroke-width":n+7},a),c.ec2=J("path",{d:c.d,"stroke-width":n+2.5},a);for(let c of s[r]){let l=c.e=J("g",{class:`nic ton-${c.ton}`+(c.kl?" "+c.kl:""),"data-cel":c.cel,"data-id":c.id},o);J("path",{class:"nb",d:c.d,"stroke-width":n+.5},l),J("path",{class:"ns",d:c.d,"stroke-width":n-1.1},l),J("path",{class:"nj",d:c.d,"stroke-width":n*.26},l)}}return this}wybierz(t){this.svg.classList.toggle("jest-wybor",!!t);for(let e of this.o.nici){let n=!t||t(e);e.wyb=!!t&&n,e.e.classList.toggle("cicha",!n),e.e.classList.toggle("wyb",!!t&&n),e.ec.classList.toggle("cicha",!n),e.ec2.classList.toggle("cicha",!n)}}osDrogi(t){let{odcinki:e,krok:n}=this.o,s=[];for(let r of t){let o=e[r].P;s.length&&s.push(...dd(s[s.length-1],Ui(s,s.length-1),o[0],Ui(o,0),n,e[r].sila||.42)),s.push(...o)}return s}przetnij(t,e=.5){for(let h of this.o.nici)if(h.em){h.em.remove(),h.em=null;for(let f of h.e.children)f.setAttribute("d",h.d)}if(this.svg.querySelectorAll(".ciecie").forEach(h=>h.remove()),!t)return null;let n=this.o.nici.filter(h=>h.droga.includes(t));for(let h of n){let[f,d]=h.znacz[t],m=Math.round(f+(d-f)*e),g=h.P.slice(0,m),b=h.P.slice(m+1);if(g.length>1){let y=bs(g);for(let u of h.e.children)u.setAttribute("d",y)}if(b.length>1){let y=bs(b),u=h.em=J("g",{class:"nic martwa"});J("path",{class:"nb",d:y,"stroke-width":this.o.szer+.5},u),J("path",{class:"ns",d:y,"stroke-width":this.o.szer-1.1},u),J("path",{class:"nj",d:y,"stroke-width":this.o.szer*.26},u),h.e.before(u)}}let s=this.punkt(t,e,0,0),r=this.o.odcinki[t],o=r.szer*(r.ciasno||1)/2+7,a=J("g",{class:"ciecie",transform:`translate(${s.x} ${s.y}) rotate(${s.k})`},this.r||this.svg);J("rect",{x:-4.5,y:-o,width:9,height:2*o,fill:"#FBF9FE"},a);for(let h of[-4.5,4.5])J("path",{d:`M${h} ${-o}V${o}`,stroke:"#6A4BA3","stroke-width":1.7,"stroke-dasharray":"3.2 3.2",fill:"none"},a);let c=[...new Set(n.map(h=>h.cel))],l=c.filter(h=>this.o.nici.every(f=>f.cel!==h||n.includes(f)));return{cale:l,czesc:c.filter(h=>!l.includes(h)),nici:n}}punkt(t,e,n=0,s=0){let r=this.o.odcinki[t],o=Math.min(r.P.length-1,Math.max(0,Math.round(e*(r.P.length-1)))),a=r.P[o],c=Ui(r.P,o),l=n*(r.szer/2+s);return{x:a[0]-c[1]*l,y:a[1]+c[0]*l,k:Math.atan2(c[1],c[0])*180/Math.PI}}wzdluz(t,e=-1,n=6){let s=this.o.odcinki[t],r=e*(s.szer/2+n);return bs(s.P.map((o,a)=>{let c=Ui(s.P,a);return[o[0]-c[1]*r,o[1]+c[0]*r]}))}};function Ss(i){let t=J("defs",{},i);return t.innerHTML=`
  <radialGradient id="g-zwoj" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#F4EEFC"/><stop offset=".28" stop-color="#C5B0EA"/><stop offset=".7" stop-color="#8F72C9"/><stop offset="1" stop-color="#5F4296"/></radialGradient>
  <radialGradient id="g-ruch" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#FCE6EA"/><stop offset=".3" stop-color="#EE8FA4"/><stop offset=".72" stop-color="#C42B55"/><stop offset="1" stop-color="#861437"/></radialGradient>
  <radialGradient id="g-czucie" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#E6F0FC"/><stop offset=".3" stop-color="#8FB8EE"/><stop offset=".72" stop-color="#2C6BC9"/><stop offset="1" stop-color="#163F86"/></radialGradient>
  <radialGradient id="g-pw" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#FFF0DF"/><stop offset=".3" stop-color="#F9BE86"/><stop offset=".72" stop-color="#E57A18"/><stop offset="1" stop-color="#A24E07"/></radialGradient>
  <radialGradient id="g-ws" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#E2F6EF"/><stop offset=".3" stop-color="#83D0B7"/><stop offset=".72" stop-color="#1F9470"/><stop offset="1" stop-color="#0D5A43"/></radialGradient>
  <linearGradient id="g-porc" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#F3EEFA"/><stop offset="1" stop-color="#D5C8EA"/></linearGradient>
  <linearGradient id="g-ametyst" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#7A5CB8"/><stop offset=".35" stop-color="#B49CE2"/><stop offset=".55" stop-color="#A58AD9"/><stop offset="1" stop-color="#5E4196"/></linearGradient>
  <linearGradient id="g-tetnica" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6D3D6"/><stop offset=".3" stop-color="#FBE9EA"/><stop offset="1" stop-color="#DDA0A8"/></linearGradient>
  <filter id="f-cien" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3.2" flood-color="#4A2E88" flood-opacity=".28"/></filter>
  <filter id="f-cien2" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="9" flood-color="#4A2E88" flood-opacity=".22"/></filter>`,t}var Oi=["C5","C6","C7","C8","Th1"],tn={grzb:{pl:"n. grzbietowy \u0142opatki",la:"n. dorsalis scapulae",seg:["C5"],rzadko:"C4, C6",m:["m. d\u017Awigacz \u0142opatki","mm. r\xF3wnoleg\u0142oboczne"],sk:[],str:42},podob:{pl:"n. podobojczykowy",la:"n. subclavius",seg:["C5"],rzadko:"C4, C6",m:["m. podobojczykowy"],sk:[],str:42},nadl:{pl:"n. nad\u0142opatkowy",la:"n. suprascapularis",seg:["C5","C6"],rzadko:"C4",m:["m. nadgrzebieniowy","m. podgrzebieniowy"],sk:[],str:43},dlugi:{pl:"n. piersiowy d\u0142ugi",la:"n. thoracicus longus",seg:["C5","C6","C7"],m:["m. z\u0119baty przedni"],sk:[],str:42},pb:{pl:"n. piersiowy boczny",la:"n. pectoralis lateralis",seg:["C5","C6","C7"],m:["m. piersiowy wi\u0119kszy","m. piersiowy mniejszy"],sk:[],str:44},pp:{pl:"n. piersiowy przy\u015Brodkowy",la:"n. pectoralis medialis",seg:["C8","Th1"],m:["m. piersiowy mniejszy","m. piersiowy wi\u0119kszy"],sk:[],str:44},podl:{pl:"nn. pod\u0142opatkowe",la:"nn. subscapulares",seg:["C5","C6","C7"],m:["m. pod\u0142opatkowy","m. ob\u0142y wi\u0119kszy"],sk:[],str:44},pgrz:{pl:"n. piersiowo-grzbietowy",la:"n. thoracodorsalis",seg:["C6","C7","C8"],m:["m. najszerszy grzbietu"],sk:[],str:44},ms:{pl:"n. mi\u0119\u015Bniowo-sk\xF3rny",la:"n. musculocutaneus",seg:["C5","C6","C7"],m:["m. kruczo-ramienny","m. dwug\u0142owy ramienia","m. ramienny"],sk:["boczna strona przedramienia"],str:47},pach:{pl:"n. pachowy",la:"n. axillaris",seg:["C5","C6"],m:["m. naramienny","m. ob\u0142y mniejszy"],sk:["nad m. naramiennym"],str:45},prom:{pl:"n. promieniowy",la:"n. radialis",seg:["C5","C6","C7","C8","Th1"],m:["mi\u0119\u015Bnie tylne ramienia i przedramienia","m. ramienno-promieniowy","mm. prostowniki promieniowe nadgarstka","m. odwracacz","m. odwodziciel d\u0142ugi kciuka"],sk:["ty\u0142 ramienia i przedramienia","boczna cz\u0119\u015B\u0107 grzbietu r\u0119ki"],str:76},po:{pl:"n. po\u015Brodkowy",la:"n. medianus",seg:["C5","C6","C7","C8","Th1"],m:["mi\u0119\u015Bnie przednie przedramienia (bez \u0142okciowych)","mi\u0119\u015Bnie k\u0142\u0119bu kciuka (bez przywodziciela)","mm. glistowate I i II"],sk:["boczna cz\u0119\u015B\u0107 d\u0142oni"],str:51},lok:{pl:"n. \u0142okciowy",la:"n. ulnaris",seg:["C8","Th1"],uw:"Na ryc. 19 dochodzi do niego tak\u017Ce w\u0142\xF3kno C\u2087 z p\u0119czka bocznego.",m:["m. zginacz \u0142okciowy nadgarstka","przy\u015Brodkowa cz\u0119\u015B\u0107 zginacza g\u0142\u0119bokiego palc\xF3w","mi\u0119\u015Bnie k\u0142\u0119bu palca V","mm. mi\u0119dzykostne","m. przywodziciel kciuka","mm. glistowate III i IV"],sk:["przy\u015Brodkowa cz\u0119\u015B\u0107 r\u0119ki"],str:62},skp:{pl:"n. sk\xF3rny przy\u015Brodkowy przedramienia",la:"n. cutaneus antebrachii medialis",seg:["C8","Th1"],m:[],sk:["przy\u015Brodkowa strona przedramienia"],str:61},skr:{pl:"n. sk\xF3rny przy\u015Brodkowy ramienia",la:"n. cutaneus brachii medialis",seg:["C8","Th1"],m:[],sk:["przy\u015Brodkowa strona ramienia"],str:60}},By={C5:"z1",C6:"z2",C7:"z3",C8:"z4",Th1:"z5"},Vy={"C5>pach":2,"C6>ms":2,"C5>ms":1,"C7>prom":2,"C8>lok":2,"C6>prom":1,"C7>po":2,"C8>po":1,"C6>nadl":1,"C5>nadl":1,"Th1>lok":1};var md=["pach","prom","podl","pgrz"];function Gy(i,t){let e={C5:"pg",C6:"pg",C7:"ps",C8:"pd",Th1:"pd"}[i],n="C5C6C7".includes(i)?[i,i+"b"]:[i];return t==="grzb"?["C5","C5b","grzb"]:t==="dlugi"?[i,"dl"+i,"dlugi"]:t==="podob"?[...n,"pg","podob"]:t==="nadl"?[...n,"pg","nadl"]:md.includes(t)?[...n,e,e+"t","pt",...t==="pach"||t==="prom"?[t]:[t]]:t==="po"?e==="pd"?[i,"pd","pdp","pp_","pp2","poP","po"]:[...n,e,e+"p","pb_","poB","po"]:t==="pb"||t==="ms"?[...n,e,e+"p","pb_",t]:t==="lok"&&i==="C7"?["C7","C7b","ps","psp","pb_","lokC7","lok"]:[i,"pd","pdp","pp_",...t==="pp"?[]:["pp2"],t]}function Ec(){let i=[],t=0;for(let e in tn)for(let n of tn[e].seg){let s=Vy[n+">"+e]||1;for(let r=0;r<s;r++)i.push({id:`${n}-${e}${r||""}`,cel:e,korzen:n,nr:t++,ton:By[n],droga:Gy(n,e),war:e==="dlugi"?-2:md.includes(e)?-1:1})}return i}function Cc(){let t={C5:200,C6:292,C7:402,C8:518,Th1:604};return{C5b:{os:[[244,t.C5+4],[304,216]],kol:["grzb","podob","nadl","pb","ms","po","pach","prom","podl"]},C6b:{os:[[244,t.C6-6],[304,266]],kol:["nadl","pb","ms","po","pach","prom","podl","pgrz"]},C7b:{os:[[244,t.C7-1],[304,t.C7-2]],kol:["pb","ms","po","lok","prom","podl","pgrz"]},C5:{os:[[98,t.C5],[192,t.C5+1]],kol:["grzb","podob","nadl","pb","ms","po","pach","prom","podl","dlugi"]},C6:{os:[[98,t.C6],[192,t.C6-1]],kol:["nadl","pb","ms","po","pach","prom","podl","pgrz","dlugi"]},C7:{os:[[98,t.C7],[192,t.C7]],kol:["pb","ms","po","lok","prom","podl","pgrz","dlugi"]},C8:{os:[[98,t.C8],[214,t.C8+4],[300,538]],kol:["prom","pgrz","po","lok","skp","skr","pp"]},Th1:{os:[[98,t.Th1],[214,t.Th1-4],[300,584]],kol:["prom","po","lok","skp","skr","pp"]},pg:{os:[[366,240],[446,243]],kol:["podob","nadl","pb","ms","po","pach","prom","podl","pgrz"]},ps:{os:[[366,400],[446,399]],kol:["pb","ms","po","lok","prom","podl","pgrz"]},pd:{os:[[366,562],[446,564]],kol:["prom","pgrz","po","lok","skp","skr","pp"]},pgp:{os:[[530,238],[576,240]],kol:["pb","ms","po"]},pgt:{os:[[522,286],[572,326]],kol:["pach","prom","podl","pgrz"]},psp:{os:[[522,370],[572,320]],kol:["pb","ms","po","lok"]},pst:{os:[[530,411],[576,410]],kol:["prom","podl","pgrz"]},pdt:{os:[[524,528],[574,480]],kol:["prom","pgrz"]},pdp:{os:[[530,574],[576,582]],kol:["po","lok","skp","skr","pp"]},pb_:{os:[[670,252],[776,252]],kol:["pb","ms","po","lok"]},pt:{os:[[670,396],[744,392]],kol:["pach","prom","podl","pgrz"]},pp_:{os:[[640,592],[700,594]],kol:["po","lok","skp","skr","pp"]},pp2:{os:[[748,588],[800,588]],kol:["po","lok","skp","skr"]},ms:{os:[[880,200],[940,178],[1e3,170]],kol:["C5-ms","C6-ms","C6-ms1","C7-ms"]},pach:{os:[[850,346],[930,288],[1e3,268]]},prom:{os:[[846,386],[930,376],[1e3,372]]},poB:{os:[[862,344],[896,404]],kol:["C5-po","C6-po","C7-po","C7-po1"]},poP:{os:[[866,552],[896,524]],kol:["C8-po","Th1-po"]},po:{os:[[952,480],[1e3,478]],kol:["C5-po","C6-po","C7-po","C7-po1","C8-po","Th1-po"]},lokC7:{os:[[856,412],[884,500]]},lok:{os:[[930,576],[1e3,575]],kol:["C7-lok","C8-lok","C8-lok1","Th1-lok"]},skp:{os:[[886,620],[940,634],[1e3,638]]},skr:{os:[[880,636],[940,678],[1e3,694]]},grzb:{os:[[322,176],[350,142]]},podob:{os:[[480,190],[506,142]]},nadl:{os:[[512,208],[590,182],[636,142]]},pb:{os:[[814,212],[838,176],[846,142]]},dlC5:{os:[[262,304],[296,392]]},dlC6:{os:[[254,352],[294,440]]},dlC7:{os:[[250,460],[292,530]]},dlugi:{os:[[316,640],[322,724]]},pp:{os:[[712,638],[722,680],[723,724]]},podl:{os:[[790,470],[806,560],[818,680],[820,724]]},pgrz:{os:[[812,452],[862,540],[918,640],[944,724]]}}}var Hy=[["pg",-1,"pie\u0144 g\xF3rny"],["ps",-1,"pie\u0144 \u015Brodkowy"],["pd",1,"pie\u0144 dolny"],["pb_",-1,"p\u0119czek boczny"],["pt",-1,"p\u0119czek tylny"],["pp_",1,"p\u0119czek przy\u015Brodkowy"]],Wy={ms:[1032,170],pach:[1032,268],prom:[1032,372],po:[1032,478],lok:[1032,575],skp:[1032,638],skr:[1032,694],grzb:[350,116,"middle"],podob:[506,116,"middle"],nadl:[636,116,"middle"],pb:[846,116,"middle"],dlugi:[322,762,"middle"],pp:[676,762,"middle"],podl:[828,762,"middle"],pgrz:[980,762,"middle"]},fd=["ms","pach","prom","po","lok","skp","skr"];function Xy(i,t,e,n,s){let r=n.length,o=r===1?[[0,0]]:r<=6?Array.from({length:r},(h,f)=>{let d=-Math.PI/2+f/r*2*Math.PI,m=r===2?4.4:r===3?4.8:r===4?5.2:5.9;return[Math.cos(d)*m,Math.sin(d)*m]}):[[0,0],...Array.from({length:r-1},(h,f)=>{let d=f/(r-1)*2*Math.PI;return[Math.cos(d)*6.8,Math.sin(d)*6.8]})],a=s/9.8,c=Math.max(2.3,s*.25),l=J("g",{class:"przekroj",transform:`translate(${t} ${e})`},i);return J("circle",{r:s+3.2,fill:"#fff",filter:"url(#f-cien)"},l),J("circle",{r:s+1.6,fill:"#FBF3DF",stroke:"#B98A2C","stroke-width":1.5},l),o.forEach((h,f)=>J("circle",{cx:h[0]*a*1.02,cy:h[1]*a*1.02,r:c,class:"pk-"+n[f]},l)),l}function Ba(i){let t=J("svg",{viewBox:"0 -13 1280 800",class:"schemat splot",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Schemat splotu ramiennego lewego od przodu"},i);Ss(t);let e=new On(t,{szer:5.4,przerwa:.3,odcinki:Cc(),nici:Ec()}),n=e.o.odcinki,s=J("g",{class:"tlo-schematu"},t),r=[200,292,402,518,604],o=J("g",{filter:"url(#f-cien2)"},s);J("path",{d:"M40 92C40 76 108 76 108 92L108 704C108 720 40 720 40 704Z",fill:"url(#g-ametyst)"},o),J("path",{d:"M58 88C64 84 72 84 74 90L74 706C72 712 62 712 58 706Z",fill:"#fff",opacity:.16},o);for(let y=0;y<4;y++)J("path",{d:`M41 ${(r[y]+r[y+1])/2}q33 9 66 0`,stroke:"#fff","stroke-opacity":.45,fill:"none","stroke-width":1.2},s);e.rysuj(J("g",{},t)),t.appendChild(s);let a=J("g",{class:"tetnica tlem"});t.querySelector('[data-w="1"]').before(a);let c=pd([[596,512],[680,494],[800,496],[920,520],[1010,540]]);J("linearGradient",{id:"g-tzanik",x1:0,x2:1},t.querySelector("defs")).innerHTML='<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".08" stop-color="#fff" stop-opacity=".12"/><stop offset=".3" stop-color="#fff"/><stop offset=".72" stop-color="#fff"/><stop offset=".93" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>',J("mask",{id:"m-tet",maskUnits:"userSpaceOnUse",x:590,y:440,width:430,height:140},t.querySelector("defs")).innerHTML='<rect x="590" y="440" width="430" height="140" fill="url(#g-tzanik)"/>';let l=J("g",{mask:"url(#m-tet)"},a);for(let[y,u,x]of[[46,"#A94A5C",.22],[43,"#F3C9CE",.92],[30,"#F9DDE0",.9],[13,"#FFF4F4",.8]])J("path",{d:c,fill:"none",stroke:u,"stroke-width":y,opacity:x,transform:y<30?"translate(0 -6)":null},l);J("path",{id:"p-tet",d:pd([[596,517],[680,499],[800,501],[920,525]]),fill:"none"},a);let h=J("text",{class:"nap-os",style:"fill:#9A4453;font-weight:500"},a);J("textPath",{href:"#p-tet",startOffset:"20%"},h).textContent="t\u0119tnica pachowa";let f=J("g",{class:"korzenie"},t);r.forEach((y,u)=>{let x=J("g",{class:"cel korzen","data-korzen":Oi[u],tabindex:0,role:"button"},f);J("rect",{x:34,y:y-26,width:80,height:52,class:"traf"},x);let S=J("text",{x:70,y:y+6,"text-anchor":"middle",class:"nap-kor"},x);S.innerHTML=Oi[u][0]==="T"?'Th<tspan dy="4" font-size="12">1</tspan>':`C<tspan dy="4" font-size="12">${Oi[u][1]}</tspan>`});let d=J("g",{class:"rzeki"},t);for(let[y,u,x]of Hy){let S=J("g",{class:"cel odcinek","data-odcinek":y,tabindex:0,role:"button"},d),M=e.wzdluz(y,u,u<0?8:19),_=n[y],v=_.P[0],p=_.P[_.P.length-1],w=Math.hypot(p[0]-v[0],p[1]-v[1]),L=Math.atan2(p[1]-v[1],p[0]-v[0])*180/Math.PI,E=e.punkt(y,.5,u,u<0?8:19);J("text",{x:E.x,y:E.y,"text-anchor":"middle",transform:`rotate(${Math.round(L*10)/10} ${E.x} ${E.y})`,class:"nap-os obrys"},S).textContent=x}let m=J("g",{class:"linijka"},t);for(let[y,u,x]of[[112,330,"korzenie"],[330,486,"pnie"],[486,616,"cz\u0119\u015Bci"],[616,846,"p\u0119czki"],[846,1016,"nerwy"]])J("text",{x:(y+u)/2,y:84,"text-anchor":"middle",class:"nap-cz"},m).textContent=x,y>112&&J("path",{d:`M${y} 70V92`},m);let g=J("g",{class:"nerwy"},t);for(let y in tn){let u=J("g",{class:"cel nerw"+(fd.includes(y)?" dlugi":" krotki"),"data-cel":y,tabindex:0,role:"button","aria-label":tn[y].pl},g),x=n[y],S=x.P[x.P.length-1],M=x.N.map(E=>E.ton).sort(),[_,v,p]=Wy[y],w=fd.includes(y),L=[0,4.4,6.6,8.6,11.2,13.6,16.4][M.length]||16.4;Xy(u,S[0]+(w?5:0),S[1],M,L),w?(J("text",{x:_,y:v-1,class:"nap"},u).textContent=tn[y].pl.replace("n. sk\xF3rny przy\u015Brodkowy","n. sk\xF3rny przy\u015Br."),J("text",{x:_,y:v+17,class:"nap-la"},u).textContent=tn[y].la,J("rect",{x:985,y:v-26,width:285,height:54,class:"traf"},u)):(J("text",{x:_,y:v,"text-anchor":p,class:"nap-m"},u).textContent=tn[y].pl,J("rect",{x:_-72,y:v>400?v-50:v-18,width:144,height:56,class:"traf"},u))}let b=J("g",{class:"pola"});t.querySelector(".korzenie").before(b);for(let y in tn)for(let u of new Set(e.o.nici.filter(x=>x.cel===y).flatMap(x=>x.droga.slice(-1))))J("path",{d:e.wzdluz(u,0,0),class:"traf-l","data-cel":y,"stroke-width":Math.max(26,n[u].szer+12)},b);return{svg:t,S:e}}function pd(i){let t=`M${i[0]}`,e=[i[0],...i,i[i.length-1]];for(let n=1;n<e.length-2;n++){let[s,r,o,a]=[e[n-1],e[n],e[n+1],e[n+2]];t+=`C${r[0]+(o[0]-s[0])/6} ${r[1]+(o[1]-s[1])/6} ${o[0]-(a[0]-r[0])/6} ${o[1]-(a[1]-r[1])/6} ${o[0]} ${o[1]}`}return t}var zc=i=>i==="Th1"?"Th\u2081":"C"+"\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089"[i[1]],jy=i=>i&&i.charAt(0).toUpperCase()+i.slice(1),qy=i=>i.replace(/^nn\. /,"Nerwy ").replace(/^n\. /,"Nerw "),$y=i=>i.replace(/^nn\. /,"nervi ").replace(/^n\. /,"nervus "),Rc={pg:["Pie\u0144 g\xF3rny","truncus superior","z korzeni C5 i C6"],ps:["Pie\u0144 \u015Brodkowy","truncus medius","przed\u0142u\u017Cenie C7"],pd:["Pie\u0144 dolny","truncus inferior","z korzeni C8 i Th1"],pb_:["P\u0119czek boczny","fasciculus lateralis","z cz\u0119\u015Bci przednich pnia g\xF3rnego i \u015Brodkowego"],pt:["P\u0119czek tylny","fasciculus posterior","z cz\u0119\u015Bci tylnych wszystkich trzech pni"],pp_:["P\u0119czek przy\u015Brodkowy","fasciculus medialis","z cz\u0119\u015Bci przedniej pnia dolnego"]},Yy={pg:["Zesp\xF3\u0142 g\xF3rny (Erba-Duchenne\u2019a)",["m. naramienny","przednia grupa mi\u0119\u015Bni ramienia","niekiedy m. nadgrzebieniowy, m. ob\u0142y mniejszy i m. odwracacz"],"boczna strona ramienia i przedramienia","R\u0119ka zwisa przywiedziona i nawr\xF3cona."],ps:["Zesp\xF3\u0142 \u015Brodkowy",["s\u0142absze prostowanie w \u0142okciu","s\u0142absze prostowniki r\u0119ki i palc\xF3w"],"w\u0105ski pas na grzbiecie przedramienia i r\u0119ki","Sam zdarza si\u0119 rzadko \u2013 zwykle razem z pniem g\xF3rnym albo dolnym."],pd:["Zesp\xF3\u0142 dolny (Klumpkego)",["mi\u0119\u015Bnie przedramienia i palc\xF3w, zginacze bardziej ni\u017C prostowniki"],"przy\u015Brodkowa strona ramienia, przedramienia i r\u0119ki","Podobny do pora\u017Cenia n. po\u015Brodkowego i n. \u0142okciowego naraz; r\u0119ka zasiniona, zmiany paznokci."]};function gd(i,{naPostaci:t,wroc:e}={}){let n=$("div",{class:"warstwa kartka"}),s=$("div",{class:"warstwa plansza"}),{svg:r,S:o}=Ba(s),a=$("aside",{class:"karta mleko","aria-live":"polite"}),c="ogladaj",l=Ze("nozyczki","Przetnij",()=>g(c==="tnij"?"ogladaj":"tnij"),{"aria-pressed":"false"});n.append(s,pi({tytul:"Splot ramienny",la:"plexus brachialis",wroc:e,prawe:[l,Ze("postac","Na postaci",()=>t&&t(h.cel))]}),a),i.append(n);let h={cel:null},f=()=>b(null),d=(u,x,S)=>S&&S.length?$("section",{class:"co",html:Fi[u]},$("h3",{},x),$("ul",{},S.map(M=>$("li",{},M)))):null,m=u=>$("div",{class:"segmenty"},u.map(x=>$("b",{class:"s-z"+(Oi.indexOf(x)+1)},zc(x))));function g(u){c=u,l.setAttribute("aria-pressed",u==="tnij"),r.classList.toggle("tnie",u==="tnij"),b(null)}function b(u,x){if(r.querySelectorAll(".wyb").forEach(_=>_.classList.remove("wyb")),o.przetnij(null),h.cel=u==="cel"?x:null,!u){o.wybierz(null),a.classList.remove("jest"),s.classList.remove("z-karta");return}if(c==="tnij"&&u!=="cel"){let _=x;o.wybierz(null);let{cale:v,czesc:p}=o.przetnij(_,u==="korzen"?.4:.55),w=Yy[_];y(w?w[0]:"Przeci\u0119cie: "+(Rc[_]?Rc[_][0].toLowerCase():"korze\u0144 "+zc(_)),null,[w?d("ruch","Nie dzia\u0142aj\u0105",w[1]):null,w?d("czucie","Gorzej czuje",[w[2]]):null,w?d("brak","Jak to wida\u0107",[w[3]]):null,!w&&v.length?d("brak","Zostaj\u0105 bez w\u0142\xF3kien",v.map(L=>tn[L].pl)):null,!w&&p.length?d("galaz","Trac\u0105 cz\u0119\u015B\u0107 w\u0142\xF3kien",p.map(L=>tn[L].pl)):null],w?"s. 39\u201340":null);return}let S=u==="cel"?_=>_.cel===x:u==="korzen"?_=>_.korzen===x:_=>_.droga.includes(x);o.wybierz(S);let M=new Set(o.o.nici.filter(S).map(_=>_.cel));if(r.querySelectorAll(".cel").forEach(_=>{let v=_.dataset;(v.cel?M.has(v.cel):v.korzen?o.o.nici.some(p=>S(p)&&p.korzen===v.korzen):u!=="cel"||o.o.nici.some(p=>S(p)&&p.droga.includes(v.odcinek)))&&_.classList.add("wyb")}),u==="cel"){let _=tn[x];y(qy(_.pl),$y(_.la),[m(_.seg),_.uw&&$("p",{class:"uwaga"},_.uw),d("ruch","Porusza",_.m),d("czucie","Czuje",_.sk)],"s. "+_.str+(_.m.length?", 83\u201384":""),!0)}else if(u==="korzen")y("Korze\u0144 "+zc(x),"radix plexus brachialis",[m([x]),d("galaz","W\u0142\xF3kna biegn\u0105 do",[...M].map(_=>tn[_].pl))],"s. 36\u201337, 83\u201384");else{let _=Rc[x];y(_[0],_[1],[m([...new Set(o.o.nici.filter(S).map(v=>v.korzen))].sort((v,p)=>Oi.indexOf(v)-Oi.indexOf(p))),$("p",{style:"margin:8px 0 0;font-size:15.5px;color:#3A2A5A"},jy(_[2])+"."),d("galaz","W\u0142\xF3kna biegn\u0105 do",[...M].map(v=>tn[v].pl))],"s. 36\u201338")}}function y(u,x,S,M,_){a.replaceChildren($("button",{class:"zamknij","aria-label":"Zamknij",onclick:f},ue("zamknij")),$("h2",{},u),...x?[$("p",{class:"la",lang:"la"},x)]:[],$("div",{class:"tresc"},S.filter(Boolean),M&&$("p",{class:"zrodlo"},"Bochenek, "+M)),..._?[$("div",{class:"przejscia"},$("button",{class:"przejscie",onclick:()=>t&&t(h.cel)},ue("postac"),"Poka\u017C na postaci"))]:[]),a.classList.add("jest"),s.classList.add("z-karta"),Oa(s),Ua(s,r)}return r.addEventListener("click",u=>{let x=u.target.closest("[data-cel],[data-korzen],[data-odcinek]");if(!x){f();return}let S=x.dataset;S.korzen?b("korzen",S.korzen):S.odcinek?b("odcinek",S.odcinek):b("cel",S.cel)}),{el:n,svg:r,S:o,pokaz:b,ustTryb:g}}function yd(i,t,e,n,s,r,o=7){let a=`translate(${e} ${n}) rotate(${s})`,c=r/2+5,l=Math.max(5,c*.3),h=J("g",{transform:a,class:"pierscien"},i),f=J("g",{transform:a,class:"pierscien"},t);return J("path",{d:`M0 ${-c}A${l} ${c} 0 0 1 0 ${c}`,fill:"none",stroke:"#8E78BC","stroke-width":o+1.6},h),J("path",{d:`M0 ${-c}A${l} ${c} 0 0 1 0 ${c}`,fill:"none",stroke:"#CFC2E6","stroke-width":o-.6},h),J("path",{d:`M0 ${-c}A${l} ${c} 0 0 0 0 ${c}`,fill:"none",stroke:"#8E78BC","stroke-width":o+1.8},f),J("path",{d:`M0 ${-c}A${l} ${c} 0 0 0 0 ${c}`,fill:"none",stroke:"#F7F3FC","stroke-width":o},f),J("path",{d:`M-1.2 ${-c+2}A${l} ${c} 0 0 0 -1.2 ${c-6}`,fill:"none",stroke:"#fff","stroke-width":o*.34,"stroke-linecap":"round"},f),[h,f]}var bn=(i,t,e,n,s="zwoj",r={})=>{let o=J("g",{transform:`translate(${t} ${e}) rotate(${r.kat||0})`,class:"zwoj"},i);return J("ellipse",{rx:n,ry:n*(r.sp||.82),fill:`url(#g-${s})`,filter:"url(#f-cien)",opacity:r.kr||1},o),J("ellipse",{cx:-n*.28,cy:-n*.34,rx:n*.36,ry:n*.17,fill:"#fff",opacity:.62,transform:"rotate(-18)"},o),o},Va=(i,t,e,n=1,s=90)=>{let r=J("g",{transform:`translate(${t} ${e}) rotate(${s}) scale(${n})`,class:"wrzeciono",filter:"url(#f-cien)"},i);return J("path",{d:"M0-19C7-9 8.500-4 8.500 0S7 9 0 19C-7 9-8.500 4-8.500 0S-7-9 0-19Z",fill:"url(#g-miesien)",stroke:"#8A1839","stroke-width":1.1},r),J("path",{d:"M0-15C-3.600-6-3.600 6 0 15M0-15C3.600-6 3.600 6 0 15",stroke:"#FBC4D1","stroke-width":1,fill:"none",opacity:.85},r),r},mr=(i,t,e,n=1)=>{let s=J("g",{transform:`translate(${t} ${e}) scale(${n})`,class:"kropla",filter:"url(#f-cien)"},i);return J("path",{d:"M0-14C6-6 10-1.500 10 4a10 10 0 0 1-20 0C-10-1.500-6-6 0-14Z",fill:"url(#g-gruczol)",stroke:"#9A4C08","stroke-width":1.1},s),J("path",{d:"M-5.600 4.500a5.600 5.600 0 0 0 4 5.400",stroke:"#FFEBD6","stroke-width":2,fill:"none","stroke-linecap":"round"},s),s},kc=(i,t,e,n=1)=>{let s=J("g",{transform:`translate(${t} ${e}) scale(${n})`,class:"platek",filter:"url(#f-cien)"},i);return J("path",{d:"M-14-7Q-7-12 0-7T14-7V7Q7 12 0 7T-14 7Z",fill:"url(#g-skora)",stroke:"#194690","stroke-width":1.1},s),J("path",{d:"M-12-1.500Q-6-6 0-1.500T12-1.500",stroke:"#D6E6FC","stroke-width":1.5,fill:"none"},s),s};function Ga(i){i.insertAdjacentHTML("beforeend",`
  <linearGradient id="g-miesien" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F08CA4"/><stop offset=".4" stop-color="#DC4B71"/><stop offset="1" stop-color="#A8234A"/></linearGradient>
  <linearGradient id="g-gruczol" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC287"/><stop offset=".5" stop-color="#F08C2E"/><stop offset="1" stop-color="#C45F08"/></linearGradient>
  <linearGradient id="g-skora" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86B3F0"/><stop offset=".5" stop-color="#4384DC"/><stop offset="1" stop-color="#245BB0"/></linearGradient>`)}function Bn(i,t,e,n,s,r,o={}){let a=J("text",{x:t,y:e,class:n,"text-anchor":r,...o},i),c=[].concat(s);return c.length===1?a.textContent=c[0]:c.forEach((l,h)=>{J("tspan",{x:t,dy:h?o.wys||16:0},a).textContent=l}),a}var gr={skal:["gruczol","sucho w nosie po tej stronie, s\u0142abszy w\u0119ch"],strzem:["ruch","d\u017Awi\u0119ki s\u0105 zbyt g\u0142o\u015Bne, zw\u0142aszcza niskie"],struna:["czucie","brak smaku z przodu j\u0119zyka (dotyk zostaje \u2013 czuje go n. j\u0119zykowy)"],twarz:["ruch","oko si\u0119 nie zamyka, k\u0105t ust opada, policzek wydyma si\u0119 przy dmuchaniu"]},yr={skal:{pl:"nerw skalisty wi\u0119kszy",la:"nervus petrosus major",gr:"w kanale",opis:"Od kolanka przez rozw\xF3r kana\u0142u i otw\xF3r poszarpany do kana\u0142u skrzyd\u0142owego; razem z n. skalistym g\u0142\u0119bokim tworzy n. kana\u0142u skrzyd\u0142owego i dochodzi do zwoju skrzyd\u0142owo-podniebiennego.",przyw:["gruczo\u0142 \u0142zowy","gruczo\u0142y nosowe i podniebienne"],czucie:["b\u0142ona \u015Bluzowa tylnej cz\u0119\u015Bci jamy nosowej i podniebienia"],str:"215\u2013216"},strzem:{pl:"nerw strzemi\u0105czkowy",la:"nervus stapedius",gr:"w kanale",opis:"Od odcinka zst\u0119puj\u0105cego, przy wynios\u0142o\u015Bci piramidowej jamy b\u0119benkowej.",ruch:["m. strzemi\u0105czkowy"],str:"216"},struna:{pl:"struna b\u0119benkowa",la:"chorda tympani",gr:"w kanale",opis:"Odchodzi tu\u017C nad otworem rylcowo-sutkowym i cofa si\u0119 do jamy b\u0119benkowej; biegnie mi\u0119dzy r\u0119koje\u015Bci\u0105 m\u0142oteczka a odnog\u0105 d\u0142ug\u0105 kowade\u0142ka, przez szczelin\u0119 skalisto-b\u0119benkow\u0105 wychodzi do do\u0142u podskroniowego i \u0142\u0105czy si\u0119 z n. j\u0119zykowym.",czucie:["smak z przednich 2/3 j\u0119zyka"],przyw:["\u015Blinianka pod\u017Cuchwowa","\u015Blinianka podj\u0119zykowa","gruczo\u0142y j\u0119zykowe"],str:"216\u2013217"},uszny:{pl:"nerw uszny tylny",la:"nervus auricularis posterior",gr:"po wyj\u015Bciu",opis:"Tu\u017C za otworem rylcowo-sutkowym, przed wyrostkiem sutkowatym ku g\xF3rze i ku ty\u0142owi. Ga\u0142\u0105\u017A uszna i ga\u0142\u0105\u017A potyliczna.",ruch:["mi\u0119\u015Bnie ma\u0142\u017Cowiny usznej","brzusiec potyliczny m. potyliczno-czo\u0142owego"],str:"217\u2013218"},dwub:{pl:"ga\u0142\u0105\u017A dwubrzu\u015Bcowa",la:"ramus digastricus",gr:"po wyj\u015Bciu",opis:"Ku do\u0142owi; oddaje ga\u0142\u0105\u017A rylcowo-gnykow\u0105 i ga\u0142\u0105\u017A \u0142\u0105cz\u0105c\u0105 z n. j\u0119zykowo-gard\u0142owym.",ruch:["brzusiec tylny m. dwubrzu\u015Bcowego","m. rylcowo-gnykowy"],str:"218"},skron:{pl:"ga\u0142\u0119zie skroniowe",la:"rami temporales",gr:"splot przyuszniczy, ga\u0142\u0105\u017A g\xF3rna",ruch:["m. uszny przedni i cz\u0119\u015Bciowo g\xF3rny","brzusiec czo\u0142owy m. potyliczno-czo\u0142owego","g\xF3rna cz\u0119\u015B\u0107 m. okr\u0119\u017Cnego oka","m. marszcz\u0105cy brwi"],str:"218"},jarz:{pl:"ga\u0142\u0119zie jarzmowe",la:"rami zygomatici",gr:"splot przyuszniczy, ga\u0142\u0105\u017A g\xF3rna",ruch:["boczna i dolna cz\u0119\u015B\u0107 m. okr\u0119\u017Cnego oka","m. jarzmowy wi\u0119kszy i mniejszy"],str:"218"},polic:{pl:"ga\u0142\u0119zie policzkowe",la:"rami buccales",gr:"splot przyuszniczy, ga\u0142\u0105\u017A g\xF3rna",ruch:["m. policzkowy","mi\u0119\u015Bnie nosa i wargi g\xF3rnej"],str:"218\u2013219"},brzez:{pl:"ga\u0142\u0105\u017A brze\u017Cna \u017Cuchwy",la:"ramus marginalis mandibulae",gr:"splot przyuszniczy, ga\u0142\u0105\u017A dolna",ruch:["m. obni\u017Cacz wargi dolnej","m. br\xF3dkowy"],str:"219"},szyi:{pl:"ga\u0142\u0105\u017A szyi",la:"ramus colli",gr:"splot przyuszniczy, ga\u0142\u0105\u017A dolna",ruch:["m. szeroki szyi"],str:"219"}},yi=(i,t,e)=>Array.from({length:t},(n,s)=>({id:`m-${i}-${s}`,cel:i,ton:"ruch",nr:s,war:2,droga:["jr","kol","mR","mR2","pw",...e(s)]})),Ha=(i,t,e,n)=>Array.from({length:e},(s,r)=>({id:`${t[0]}-${i}-${r}`,cel:i,ton:t,nr:r,war:2,droga:[t==="czucie"?"jc":"jp","pos","pw",...n(r)]}));function Zy(){let i=["pw","gen","zst1"],t=["gen","zst1","zst2","zst3","otw"];return[...Ha("skal","przyw",2,e=>["skal","skal2","skz"]),...Ha("skal","czucie",1,e=>["skal","skal2","skz"]),...Ha("struna","czucie",2,e=>["gen","zst1","zst2","zst3","str1","str2","jez","jezS"]),...Ha("struna","przyw",2,e=>["gen","zst1","zst2","zst3","str1","str2","jez","jezZ"]),...yi("strzem",1,()=>["gen","zst1","strz"]),...yi("skron",2,()=>[...t,"pien","gora","skron"]),...yi("jarz",2,()=>[...t,"pien","gora","jarz"]),...yi("polic",2,()=>[...t,"pien","gora","polic"]),...yi("brzez",1,()=>[...t,"pien","dol","brzez"]),...yi("szyi",1,()=>[...t,"pien","dol","szyi"]),...yi("dwub",2,e=>[...t,"dwub",e?"dw2":"dw1"]),...yi("uszny",2,e=>[...t,"uszny",e?"usz2":"usz1"])]}var Ky=["skal","struna","strzem","skron","jarz","polic","brzez","szyi","dwub","uszny"];function Jy(){let i=Ky;return{jr:{os:[[148,292],[136,246],[112,196]],kol:i,ciasno:.3,sila:.4},kol:{os:[[98,158],[112,132],[138,136],[160,164]],kol:i,ciasno:.3,sila:.5},mR:{os:[[190,226],[222,280],[252,300]],kol:i,ciasno:.42},mR2:{os:[[286,304],[316,296]],kol:i,ciasno:.8},jc:{os:[[212,184],[230,206]],kol:i,ciasno:.8},jp:{os:[[196,236],[220,242]],kol:i,ciasno:.8},pos:{os:[[262,252],[312,238]],kol:["p-skal","skal","struna"],ciasno:1},pw:{os:[[384,244],[440,226],[472,218]],kol:i},gen:{os:[[552,240],[562,262],[556,290]],kol:i,sila:.5},zst1:{os:[[540,322],[530,344]],kol:i},zst2:{os:[[512,396],[506,436]],kol:i},zst3:{os:[[502,466],[501,492]],kol:i},otw:{os:[[502,548],[510,584]],kol:i},skal:{os:[[580,178],[660,166]],kol:["p-skal-0","p-skal-1","c-skal-0"]},skal2:{os:[[720,164],[860,164]],kol:["p-skal-0","p-skal-1","c-skal-0"]},skz:{os:[[906,164],[924,164]],kol:["p-skal-0","p-skal-1","c-skal-0"]},strz:{os:[[588,372],[612,372],[634,368]],sila:.5},str1:{os:[[556,484],[588,436],[634,408]],kol:["c-struna-0","c-struna-1","p-struna-0","p-struna-1"],sila:.5},str2:{os:[[700,396],[760,400]],kol:["c-struna-0","c-struna-1","p-struna-0","p-struna-1"]},jez:{os:[[812,412],[858,430]],kol:["c-struna-0","c-struna-1","p-struna-0","p-struna-1"]},jezS:{os:[[920,420],[1e3,384]]},jezZ:{os:[[900,456],[922,466]]},pien:{os:[[578,648],[650,658],[700,652]],kol:i},gora:{os:[[762,632],[806,612]],kol:i},dol:{os:[[762,672],[806,690]],kol:i},skron:{os:[[884,566],[1e3,548]]},jarz:{os:[[884,602],[1e3,597]]},polic:{os:[[884,641],[1e3,646]]},brzez:{os:[[884,698],[1e3,695]]},szyi:{os:[[876,728],[1e3,744]]},dwub:{os:[[530,658],[534,684]],kol:i},dw1:{os:[[554,706],[566,726]]},dw2:{os:[[508,706],[492,726]]},uszny:{os:[[462,622],[424,626]],kol:i},usz1:{os:[[382,598],[370,566]]},usz2:{os:[[354,640],[318,626]]}}}function Wa(i){let t=J("svg",{viewBox:"0 0 1280 800",class:"schemat drzewko",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Drzewko nerwu twarzowego prawego, widok z boku"},i),e=Ss(t);Ga(e);let n=new On(t,{szer:4.1,przerwa:.25,krok:4,odcinki:Jy(),nici:Zy()}),s=n.o.odcinki;e.insertAdjacentHTML("beforeend",'<linearGradient id="g-kosc" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#FDFBFF"/><stop offset=".55" stop-color="#EFE8F8"/><stop offset="1" stop-color="#D9CCEC"/></linearGradient><filter id="f-wglab" filterUnits="userSpaceOnUse" x="0" y="0" width="1280" height="800"><feOffset dx="0" dy="3" in="SourceAlpha" result="o"/><feGaussianBlur stdDeviation="3" in="o" result="b"/><feComposite in="SourceAlpha" in2="b" operator="out" result="c"/><feFlood flood-color="#4A2E88" flood-opacity=".5"/><feComposite in2="c" operator="in" result="d"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="d"/></feMerge></filter>');let r=J("g",{class:"tlo-schematu"},t),o=(_,v)=>{let p=J("g",{filter:"url(#f-cien2)"},r);J("path",{d:_,fill:v,stroke:"#fff","stroke-width":3.2,"stroke-linejoin":"round"},p),J("path",{d:_,fill:"none",stroke:"#C2B0DE","stroke-width":1},r)};o("M44 112C84 84 140 84 182 104C226 126 252 160 262 206C272 262 262 316 232 350C196 390 118 408 44 402Z","url(#g-porc)"),J("path",{d:"M52 122V392",stroke:"#B9A6DA","stroke-width":1.3,"stroke-dasharray":"1 5","stroke-linecap":"round"},r);let a="M376 158C402 114 490 92 582 102C664 110 726 132 736 192C744 240 734 300 738 356C742 420 726 468 670 498C624 522 580 528 554 552C538 570 476 570 460 548C436 516 418 470 400 420C374 350 348 220 376 158Z";o(a,"url(#g-kosc)"),J("path",{d:"M592 318C620 298 682 302 706 332C722 358 712 420 682 438C644 456 604 442 588 410C576 382 576 334 592 318Z",fill:"#E1D5F1",filter:"url(#f-wglab)"},r),J("clipPath",{id:"c-kosc"},e).innerHTML=`<path d="${a}"/>`;let c=n.osDrogi(["pw","gen","zst1","zst2","zst3","otw"]);J("path",{d:c.map((_,v)=>(v?"L":"M")+_[0].toFixed(1)+" "+_[1].toFixed(1)).join(""),fill:"none",stroke:"#D0C0E8","stroke-width":106,"stroke-linejoin":"round",filter:"url(#f-wglab)","clip-path":"url(#c-kosc)"},r),J("path",{d:"M632 592C690 560 782 562 826 588C860 612 860 668 842 706C818 744 730 744 678 722C622 700 588 628 632 592Z",fill:"url(#g-porc)",opacity:.92,stroke:"#fff","stroke-width":2,filter:"url(#f-cien2)"},r);let l=J("g",{class:"obcy"},r);for(let[_,v]of[[17,"#A995CE"],[14.5,"#E6DDF3"],[5,"#FFFFFF"]])J("path",{d:"M868 300C862 350 868 400 902 422C934 440 966 424 1004 398",fill:"none",stroke:v,"stroke-width":_,"stroke-linecap":"round",opacity:_<6?.8:1,transform:_<6?"translate(-2 -2)":null},l);let h=J("g",{},t),f=J("g",{},t),d=J("g",{},t),m=J("g",{class:"napisy"},t),g=J("g",{class:"pola"},t),b=J("g",{class:"jadra"},h);bn(b,150,306,25,"ruch",{sp:.7,kat:-20}),bn(b,124,166,12,"zwoj",{sp:.95});let y=J("g",{},f),u=(_,v,p,w)=>{let L=J("g",{class:`nic ton-${v}${w?" zazwojowe":""}`,"data-cel":p},y);return w||J("path",{class:"nb",d:_,"stroke-width":4.6},L),J("path",{class:"ns",d:_,"stroke-width":w?3.3:3},L),w||J("path",{class:"nj",d:_,"stroke-width":1.1},L),L},x=[u("M752 268C768 214 786 180 836 176L922 175","wspol","skal"),u("M922 170C962 188 982 222 1002 228","czucie","skal"),u("M950 156C976 138 988 124 1002 121","przyw","skal",1),u("M954 166C976 170 988 174 1002 175","przyw","skal",1),u("M950 466C970 466 984 456 1002 453","przyw","struna",1),u("M948 474C968 484 984 498 1002 502","przyw","struna",1)];n.rysuj(f);for(let _ of[[356,250,-17,88,8],[502,556,88,74,8],[734,164,0,17,5.5],[812,166,0,22,5.5],[724,397,4,20,5.5]])yd(h,d,..._);bn(d,574,214,27,"czucie",{kr:.76,kat:42,sp:.74}),bn(d,938,164,19,"pw"),bn(d,936,470,15,"pw"),bn(d,204,174,14,"czucie",{sp:.8,kat:30}),bn(d,182,232,13,"pw",{sp:.8,kat:10}),mr(d,1016,122,.82),mr(d,1016,176,.82),kc(d,1016,229,.86),kc(d,1016,382,.86),mr(d,1016,454,.82),mr(d,1016,504,.82);for(let[_,v,p]of[[1012,548,90],[1012,597,90],[1012,646,90],[1012,695,90],[1012,744,90],[648,367,90],[570,738,24],[487,738,-24],[366,552,-16],[304,621,-72]])Va(d,_,v,.8,p);let S=(_,v,p,w,L,E,D)=>{let R=Bn(m,_,v,p,w,L,D);return E&&(R.dataset.cel=E,R.classList.add("cel-n")),R};S(1040,127,"nap-m ciemny","gruczo\u0142 \u0142zowy",null,"skal"),S(1040,181,"nap-m ciemny","gruczo\u0142y nosa i podniebienia",null,"skal"),S(1040,234,"nap-m ciemny","b\u0142ona \u015Bluzowa nosa i podniebienia",null,"skal"),S(1040,387,"nap-m ciemny","smak: przednie 2/3 j\u0119zyka",null,"struna"),S(1040,459,"nap-m ciemny","\u015Blinianka pod\u017Cuchwowa",null,"struna"),S(1040,509,"nap-m ciemny","\u015Blinianka podj\u0119zykowa",null,"struna");for(let[_,v,p,w]of[[548,"skron","gg. skroniowe","czo\u0142o, m. okr\u0119\u017Cny oka u g\xF3ry"],[597,"jarz","gg. jarzmowe","m. okr\u0119\u017Cny oka, mm. jarzmowe"],[646,"polic","gg. policzkowe","m. policzkowy, nos, warga g\xF3rna"],[695,"brzez","g. brze\u017Cna \u017Cuchwy","warga dolna, m. br\xF3dkowy"],[744,"szyi","g. szyi","m. szeroki szyi"]])S(1040,_-2,"nap",p,null,v),S(1040,_+15,"nap-m",w,null,v);S(790,140,"nap","n. skalisty wi\u0119kszy","middle","skal"),S(938,116,"nap-cz",["zw\xF3j skrzyd\u0142owo-","podniebienny"],"middle"),S(744,290,"nap-cz","n. skalisty g\u0142\u0119boki","middle"),S(884,314,"nap-cz","n. j\u0119zykowy","start"),S(798,385,"nap","struna b\u0119benkowa","middle","struna",{transform:"rotate(4 798 385)"}),S(918,502,"nap-cz","zw\xF3j pod\u017Cuchwowy","middle"),S(650,346,"nap","n. strzemi\u0105czkowy","middle","strzem",{style:"font-size:14.5px"}),S(676,464,"nap-cz","jama b\u0119benkowa","middle"),S(612,236,"nap-cz","zw\xF3j kolanka","start"),S(338,338,"nap-cz",["otw\xF3r s\u0142uchowy","wewn\u0119trzny"],"middle"),S(560,566,"nap-cz","otw\xF3r rylcowo-sutkowy","start"),S(740,716,"nap-cz","splot przyuszniczy","middle"),S(470,132,"nap-cz","ko\u015B\u0107 skroniowa","middle"),S(68,384,"nap-cz","most"),S(436,666,"nap","n. uszny tylny","end","uszny"),S(588,772,"nap-m ciemny",["m. dwubrzu\u015Bcowy,","brzusiec tylny"],"middle","dwub",{wys:15,y:766}),S(476,766,"nap-m ciemny",["m. rylcowo-","-gnykowy"],"middle","dwub",{wys:15}),S(508,692,"nap","g. dwubrzu\u015Bcowa","end","dwub");let M=J("g",{class:"legenda"},m);[["ruch","j\u0105dro n. twarzowego","ruch"],["czucie","j\u0105dro pasma samotnego","czucie i smak"],["pw","j\u0105dro \u015Blinowe g\xF3rne","gruczo\u0142y (przywsp\xF3\u0142czulne)"],["zwoj","j\u0105dro n. odwodz\u0105cego","w\u0142\xF3kna ruchowe okr\u0105\u017Caj\u0105 je"]].forEach(([_,v,p],w)=>{bn(M,58,444+w*41,8.5,_,{sp:1}),Bn(M,77,442+w*41,"nap-m ciemny",v),Bn(M,77,458+w*41,"nap-m",p)});for(let _ in yr)for(let v of new Set(n.o.nici.filter(p=>p.cel===_).flatMap(p=>p.droga.slice(_==="struna"?-4:_==="skal"?-3:_==="uszny"||_==="dwub"?-2:-1))))s[v]&&J("path",{d:n.wzdluz(v,0,0),class:"traf-l","data-cel":_,"stroke-width":30},g);return{svg:t,S:n,O:s,dod:x}}function xd(i,{naPostaci:t,wroc:e}={}){let n=$("div",{class:"warstwa kartka"}),s=$("div",{class:"warstwa plansza"}),{svg:r,S:o,dod:a}=Wa(s),c="ogladaj",l=$("aside",{class:"karta mleko","aria-live":"polite"}),h=Ze("nozyczki","Przetnij",()=>m(c==="tnij"?"ogladaj":"tnij"),{"aria-pressed":"false"});n.append(s,pi({tytul:"Nerw twarzowy",la:"nervus facialis (VII)",wroc:e,prawe:[h,Ze("postac","Na postaci",()=>t&&t("n7"))]}),l),i.append(n);let f=(x,S,M)=>M&&M.length?$("section",{class:"co",html:Fi[x]},$("h3",{},S),$("ul",{},M.map(_=>$("li",{},_)))):null,d=(x,S,M,_)=>{l.replaceChildren($("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>b(null)},ue("zamknij")),$("h2",{},x),...S?[$("p",{class:"la",lang:"la"},S)]:[],$("div",{class:"tresc"},M.filter(Boolean),_&&$("p",{class:"zrodlo"},"Bochenek, s. "+_))),l.classList.add("jest"),s.classList.add("z-karta"),Oa(s),Ua(s,r)};function m(x){c=x,h.setAttribute("aria-pressed",x==="tnij"),r.classList.toggle("tnie",x==="tnij"),b(null)}function g(){o.przetnij(null),o.wybierz(null),a.forEach(x=>x.classList.remove("cicha","zgaszona")),r.querySelectorAll(".cel-n").forEach(x=>x.classList.remove("cichy"))}function b(x){if(g(),!x){l.classList.remove("jest"),s.classList.remove("z-karta");return}o.wybierz(M=>M.cel===x),a.forEach(M=>M.classList.toggle("cicha",M.dataset.cel!==x)),r.querySelectorAll(".cel-n").forEach(M=>M.classList.toggle("cichy",M.dataset.cel!==x));let S=yr[x];d(S.pl[0].toUpperCase()+S.pl.slice(1),S.la,[S.opis&&$("p",{class:"opis"},S.opis),f("ruch","Porusza",S.ruch),f("czucie","Czuje",S.czucie),f("gruczol","Pobudza",S.przyw)],S.str)}function y(x,S){g();let M=o.przetnij(x,S),_=M.cale,v=["skron","jarz","polic","brzez","szyi"].filter(w=>_.includes(w)),p=[];v.length&&p.push(["ruch","Mi\u0119\u015Bnie wyrazowe",v.length===5?gr.twarz[1]:yr[v[0]].ruch.join(", ")]),_.includes("struna")&&p.push(["czucie","Smak i \u015Blina",gr.struna[1]+"; s\u0142absze wydzielanie \u015Blinianek"]),_.includes("strzem")&&p.push(["ruch","M. strzemi\u0105czkowy",gr.strzem[1]]),_.includes("skal")&&p.push(["gruczol","\u0141zy i nos","bez pobudzenia gruczo\u0142u \u0142zowego; "+gr.skal[1]]),p.length||p.push(["ruch","Nie dzia\u0142a",_.flatMap(w=>yr[w].ruch||[]).join(", ")]),a.forEach(w=>w.classList.toggle("zgaszona",_.includes(w.dataset.cel)&&!w.classList.contains("ton-wspol"))),r.querySelectorAll(".cel-n").forEach(w=>w.classList.toggle("cichy",!_.includes(w.dataset.cel))),d("Czego zabraknie",null,p.map(([w,L,E])=>$("section",{class:"co",html:Fi[w]},$("h3",{},L),$("p",{},E))),"219\u2013220")}function u(x,S){let M=[1e9];for(let _ in o.o.odcinki){let v=o.o.odcinki[_];v.P.forEach((p,w)=>{let L=Math.max(0,Math.hypot(p[0]-x,p[1]-S)-v.szer/2);L<M[0]&&(M=[L,_,w/(v.P.length-1)])})}return M}return r.addEventListener("click",x=>{let S=new DOMPoint(x.clientX,x.clientY).matrixTransform(r.getScreenCTM().inverse());if(c==="tnij"){let _=u(S.x,S.y);_[0]<22?y(_[1],Math.min(.9,Math.max(.1,_[2]))):b(null);return}let M=x.target.closest("[data-cel]");b(M?M.dataset.cel:null)}),{el:n,svg:r,S:o,pokaz:b,tnij:y,ustTryb:m}}function Vn(i,t=1){let e=i.length,n=`M${i[0][0]} ${i[0][1]}`;for(let s=0;s<e;s++){let r=i[(s-1+e)%e],o=i[s],a=i[(s+1)%e],c=i[(s+2)%e],l=t/6;n+=`C${Xa(o[0]+(a[0]-r[0])*l)} ${Xa(o[1]+(a[1]-r[1])*l)} ${Xa(a[0]-(c[0]-o[0])*l)} ${Xa(a[1]-(c[1]-o[1])*l)} ${a[0]} ${a[1]}`}return n+"Z"}var Xa=i=>Math.round(i*10)/10,_d=i=>i.map(([t,e])=>[-t,e]).reverse(),Zn=i=>[...i,..._d(i).filter(([t])=>t<-.5)],Ke=(i,t,e,n,s=0)=>({e:[i,t,e,n,s]}),xi={srod:{n:"\u015Ar\xF3dm\xF3zgowie",poz:"na wysoko\u015Bci wzg\xF3rk\xF3w g\xF3rnych",la:"mesencephalon",str:"239\u2013248",w:340,obrys:Zn([[0,-84],[18,-96],[52,-100],[86,-84],[112,-52],[140,-22],[160,14],[160,56],[138,92],[104,112],[70,112],[42,92],[22,66],[0,56]]),cz:[["wzg","sz",[[14,-74],[40,-84],[74,-70],[92,-46],[74,-40],[44,-58],[18,-62]],"wzg\xF3rek g\xF3rny"],["szs","sz2",[[0,-76],[22,-66],[30,-44],[18,-22],[0,-12]],"istota szara \u015Brodkowa",1],["wod","pl",[[0,-58],[7,-46],[0,-32]],"wodoci\u0105g m\xF3zgu",1],["okr","ru",Ke(9,-14,6,10,-28),"j\u0105dro n. okoruchowego"],["czer","rubin",Ke(42,26,25,25),"j\u0105dro czerwienne"],["wst","cz",[[72,8],[90,-20],[98,-44],[106,-40],[104,-10],[84,24],[72,26]],"wst\u0119ga przy\u015Brodkowa"],["ist","ci",[[38,66],[66,62],[98,36],[122,2],[132,12],[122,46],[92,78],[58,88],[40,82]],"istota czarna"],["odn","odn",[[134,8],[154,20],[152,54],[132,84],[102,102],[72,102],[50,86],[64,90],[96,82],[126,50]],"odnoga m\xF3zgu"]],droga:[[132,34],[146,50],[130,78],[104,94],[80,96],[92,82],[118,60]],os:[106,74],nap:{czer:-1,ist:-1,odn:-1,wzg:1,wod:1,szs:1,wst:1,okr:1}},most:{n:"Most",poz:"na wysoko\u015Bci wzg\xF3rka twarzowego",la:"pons",str:"159\u2013170",w:380,obrys:Zn([[0,-66],[16,-76],[48,-80],[66,-64],[84,-92],[140,-96],[152,-60],[150,-6],[166,22],[148,62],[104,100],[58,120],[22,118],[0,104]]),cz:[["kom","pl",[[0,-70],[22,-84],[54,-86],[76,-98],[40,-112],[0,-106]],"komora czwarta",1],["odw","ru",Ke(17,-54,9,7),"j\u0105dro n. odwodz\u0105cego"],["twa","ru",Ke(58,-18,11,9),"j\u0105dro n. twarzowego"],["v","cz",Ke(76,-40,10,14,20),"j\u0105dro pasma rdzeniowego n.\xA0V"],["wst","cz",[[4,6],[30,2],[64,12],[74,22],[40,26],[6,22]],"wst\u0119ga przy\u015Brodkowa"],["jm","sz2",[[8,36],[40,34],[80,42],[96,58],[74,88],[34,102],[8,92]],"j\u0105dra mostu"],["konar","wl",[[108,-84],[138,-84],[140,-20],[128,10],[112,-20]],"konar \u015Brodkowy m\xF3\u017Cd\u017Cku"]],peczki:[[34,56,15,11],[64,58,13,11],[48,76,13,9],[84,68,8,8],[22,76,8,8]],os:[50,64],nap:{odw:-1,wst:-1,jm:-1,kom:1,v:1,twa:1,konar:1}},oliw:{n:"Rdze\u0144 przed\u0142u\u017Cony",poz:"przez j\u0105dra oliwki",la:"medulla oblongata",str:"152\u2013158",w:300,obrys:Zn([[0,-62],[14,-82],[44,-98],[72,-92],[104,-76],[122,-44],[118,-8],[128,24],[122,58],[92,78],[66,96],[34,104],[8,96],[0,58]]),cz:[["pod","ru",Ke(14,-56,8,10),"j\u0105dro n. podj\u0119zykowego"],["gb","pw",Ke(33,-66,8,7),"j\u0105dro grzbietowe n. b\u0142\u0119dnego"],["sam","cz",Ke(52,-62,8,8),"j\u0105dro pasma samotnego"],["v","cz",Ke(88,-36,11,18,-14),"j\u0105dro pasma rdzeniowego n.\xA0V"],["dwu","ru",Ke(62,-10,5,6),"j\u0105dro dwuznaczne"],["wst","cz",[[3,-34],[15,-34],[18,10],[16,50],[4,52]],"wst\u0119ga przy\u015Brodkowa"],["oli","oliwka",null,"j\u0105dro oliwki"],["pir","odn",[[8,64],[30,60],[58,74],[54,90],[32,98],[10,92]],"piramida"],["kon","wl",[[92,-72],[108,-58],[112,-34],[104,-22],[100,-48]],"konar dolny m\xF3\u017Cd\u017Cku"]],droga:[[10,67],[30,64],[54,75],[50,87],[32,94],[12,89]],os:[32,80],nap:{gb:-1,wst:-1,oli:-1,pir:-1,pod:1,sam:1,v:1,dwu:1}},skrz:{n:"Skrzy\u017Cowanie piramid",poz:"granica rdzenia przed\u0142u\u017Conego i kr\u0119gowego",la:"decussatio pyramidum",str:"105, 147\u2013148",w:240,obrys:Zn([[0,-84],[10,-94],[44,-92],[80,-72],[102,-34],[106,8],[92,50],[62,82],[28,94],[6,86],[0,48]]),cz:[["smu","cz",[[8,-74],[20,-80],[24,-56],[18,-30],[10,-34]],"j\u0105dro smuk\u0142e"],["kli","cz",[[36,-76],[50,-68],[44,-42],[30,-26],[30,-48]],"j\u0105dro klinowate"],["v","cz",Ke(80,-28,14,12,18),"j\u0105dro pasma rdzeniowego n.\xA0V"],["szs","sz2",[[0,-28],[26,-24],[48,-12],[40,2],[18,2],[0,6]],"istota szara \u015Brodkowa",1],["kan","pl",Ke(0,-12,3.4,5),"kana\u0142 \u015Brodkowy",1],["rog","sz",[[30,14],[48,12],[60,26],[54,46],[38,50],[28,32]],"r\xF3g przedni"]],krzyz:1,os:[16,68],nap:{kan:-1,rog:-1,skrz:-1,smu:1,kli:1,v:1}},szyj:{n:"Rdze\u0144, cz\u0119\u015B\u0107 szyjna",poz:"zgrubienie szyjne",la:"pars cervicalis",str:"69\u201373, 106",w:270,obrys:Zn([[0,-78],[8,-84],[48,-84],[94,-62],[122,-22],[120,20],[92,58],[52,80],[16,84],[3,74],[0,26]]),cz:[["h","szH",[[0,-10],[14,-12],[28,-28],[46,-54],[60,-66],[66,-60],[58,-42],[42,-18],[44,-2],[66,6],[84,22],[80,44],[58,52],[38,46],[26,28],[16,12],[0,8]],"r\xF3g tylny|r\xF3g przedni",1],["kan","pl",Ke(0,-1,3,3.6),"kana\u0142 \u015Brodkowy",1],["smu","cz",[[3,-76],[16,-78],[16,-44],[8,-18],[3,-18]],"p\u0119czek smuk\u0142y"],["kli","cz",[[20,-78],[46,-74],[40,-52],[24,-28],[12,-18],[20,-46]],"p\u0119czek klinowaty"],["rw","cz",[[98,26],[110,20],[100,44],[86,56],[82,50]],"droga rdzeniowo-wzg\xF3rzowa boczna"]],droga:[[62,-30],[82,-44],[100,-26],[98,-4],[78,-4],[60,-14]],droga2:[[3,34],[12,40],[16,66],[12,78],[4,72]],os:[80,-22],os2:[9,58],rog:[66,32],nap:{smu:-1,rw:-1,h1:-1,dp:-1,kli:1,h2:1,db:1}},pier:{n:"Rdze\u0144, cz\u0119\u015B\u0107 piersiowa",poz:"segment Th5",la:"pars thoracica",str:"73, 106",w:210,obrys:Zn([[0,-72],[8,-78],[44,-74],[76,-48],[88,-8],[80,32],[52,64],[18,76],[3,68],[0,24]]),cz:[["h","szH",[[0,-8],[12,-10],[22,-30],[32,-56],[40,-64],[44,-56],[36,-32],[28,-8],[38,-2],[32,8],[38,24],[34,38],[22,36],[16,16],[0,8]],"r\xF3g boczny",1],["kan","pl",Ke(0,0,3,3.4),"kana\u0142 \u015Brodkowy",1],["smu","cz",[[3,-70],[24,-70],[20,-40],[8,-16],[3,-16]],"sznur tylny"]],droga:[[44,-28],[60,-34],[70,-16],[66,0],[48,-2],[42,-12]],droga2:[[3,32],[11,38],[13,58],[4,66]],os:[57,-16],os2:[8,50],rog:[30,28],nap:{smu:-1,dp:-1,h:1,db:1}},ledz:{n:"Rdze\u0144, cz\u0119\u015B\u0107 l\u0119d\u017Awiowa",poz:"zgrubienie l\u0119d\u017Awiowe",la:"pars lumbalis",str:"73, 106",w:230,obrys:Zn([[0,-74],[8,-80],[46,-76],[82,-50],[98,-8],[88,36],[56,70],[18,80],[3,70],[0,30]]),cz:[["h","szH",[[0,-10],[16,-14],[28,-34],[38,-58],[54,-64],[62,-52],[52,-30],[40,-10],[52,0],[70,12],[72,36],[54,50],[34,46],[22,28],[14,12],[0,10]],"r\xF3g przedni",1],["kan","pl",Ke(0,0,3,3.6),"kana\u0142 \u015Brodkowy",1],["smu","cz",[[3,-72],[28,-72],[24,-44],[10,-18],[3,-18]],"p\u0119czek smuk\u0142y"]],droga:[[60,-32],[78,-34],[88,-14],[80,0],[64,-4],[56,-16]],os:[74,-18],rog:[56,26],nap:{smu:-1,h:1,db:1}}},Qy={sz:"url(#p-sz)",sz2:"url(#p-sz2)",szH:"url(#p-szH)",cz:"url(#p-cz)",ru:"url(#p-ru)",pw:"url(#p-pw)",pl:"url(#p-pl)",ci:"url(#p-ci)",wl:"url(#p-wl)",odn:"#FFFDF6",rubin:"url(#p-rubin)"};function vd(i){let t=(e,n,s,r)=>`<linearGradient id="${e}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${n}"/><stop offset="${r?.5:1}" stop-color="${s}"/>${r?`<stop offset="1" stop-color="${r}"/>`:""}</linearGradient>`;i.insertAdjacentHTML("beforeend",t("p-plyta","#FFFFFF","#F8F4FC","#E9E0F5")+t("p-sz","#D3C3EE","#B49FDD")+t("p-sz2","#E4DAF5","#CDBCEA")+t("p-szH","#CDBBEC","#A98FD8")+t("p-cz","#9CC1F3","#5E95E2")+t("p-ru","#EE8BA3","#D04A70")+t("p-pw","#FAC08A","#EE8F37")+t("p-pl","#C9ECF5","#86CADF")+t("p-ci","#6F5798","#3F2A63")+t("p-wl","#FBEBC4","#EFCB7C")+t("p-rubin","#E2BBD3","#B987B4")+'<radialGradient id="p-droga"><stop offset="0" stop-color="#E0456D"/><stop offset="1" stop-color="#C42B55"/></radialGradient>')}var xr=(i,t,e)=>t.e?J("ellipse",{cx:t.e[0],cy:t.e[1],rx:t.e[2],ry:t.e[3],transform:t.e[4]?`rotate(${t.e[4]} ${t.e[0]} ${t.e[1]})`:null,...e},i):J("path",{d:Vn(t),...e},i),Pc=i=>i.e?{e:[-i.e[0],i.e[1],i.e[2],i.e[3],-i.e[4]]}:_d(i);function tx(i){let t=[],n=(r,o)=>[i*(82+Math.cos(r)*o*1.05),31+Math.sin(r)*o*.86],s=r=>-2.62+r/46*5.1;for(let r=0;r<=46;r++){let o=s(r);t.push(n(o,27+3.6*Math.sin(o*7.5)))}for(let r=46;r>=0;r--){let o=s(r);t.push(n(o,20.5+3.6*Math.sin(o*7.5)))}return t}function ja(i,t,{strona:e=1,duzy:n=!1,droga:s=!0}={}){let r=xi[t],o=J("g",{class:"przekroj-tkanki","data-poziom":t},i);J("path",{d:Vn(r.obrys),fill:"url(#p-plyta)",stroke:"#fff","stroke-width":n?5:4,class:"plyta"},o),J("path",{d:Vn(r.obrys),fill:"none",stroke:"#A893CF","stroke-width":n?1.4:2},o);for(let[l,h,f,,d]of r.cz){let m={fill:Qy[h]||"#ddd",stroke:h==="odn"?"#E3D3A6":"#fff","stroke-opacity":.85,"stroke-width":h==="odn"?1:1.3,class:"st","data-st":l};if(l==="oli"){for(let g of[-1,1])J("path",{d:Vn(tx(g),.9),fill:"url(#p-sz)",stroke:"#8E74C4","stroke-width":.9,class:"st","data-st":l},o);continue}d?(xr(o,f.e?f:Zn(f),m),h==="szH"&&n&&J("path",{d:Vn(Zn(f)),fill:"none",stroke:"#8E74C4","stroke-width":.8},o)):(xr(o,f,m),xr(o,Pc(f),m))}let a=J("g",{class:"droga-w-przekroju"},o),c=l=>s&&l===e?{fill:"url(#p-droga)",stroke:"#fff","stroke-width":1.4}:{fill:"#F3C6D1",stroke:"#fff","stroke-width":1.2,opacity:.75};if(r.droga)for(let l of[-e,e])xr(a,l>0?r.droga:Pc(r.droga),c(l));if(r.droga2)for(let l of[e,-e])xr(a,l>0?r.droga2:Pc(r.droga2),l===-e&&s?{fill:"url(#p-droga)",stroke:"#fff","stroke-width":1.2}:c(0));if(r.peczki)for(let l of[-e,e])for(let[h,f,d,m]of r.peczki)J("ellipse",{cx:h*l,cy:f,rx:d,ry:m,...c(l)},a);if(r.krzyz){for(let l of[e,-e])for(let h=0;h<6;h++){let f=h*5.2;for(let[d,m]of l===e&&s?[[4.4,"#fff"],[3.3,"#C42B55"]]:[[4.4,"#fff"],[3.3,"#F0B9C7"]])J("path",{d:`M${-l*(31-f*.55)} ${80-f*.5}C${-l*(16-f*.3)} ${56-f} ${l*(2+f*.4)} ${40-f*.8} ${l*(50+f*.8)} ${14-f*1.05}`,fill:"none",stroke:m,"stroke-width":d,"stroke-linecap":"round"},a)}for(let l of[-1,1])J("ellipse",{cx:l*22,cy:76,rx:15,ry:10,...l===-e&&s?{fill:"url(#p-droga)",stroke:"#fff"}:{fill:"#F3C6D1",stroke:"#fff",opacity:.8}},a)}return o}var wd=i=>i.map(([t,e])=>[-t,e]).reverse(),Md=i=>[...i,...wd(i).filter(([t])=>t<-.5)],ex=[[6,-46],[6,-74],[14,-100],[44,-113],[84,-108],[122,-90],[152,-60],[169,-24],[170,10]],nx=[[166,44],[168,66],[154,90],[126,103],[94,100],[66,86]];function bd(i,t){let e=Tc(i,2),n=e.length,s=[],r=l=>{let h=e[Math.max(0,l-3)],f=e[Math.min(n-1,l+3)],d=Math.hypot(f[0]-h[0],f[1]-h[1])||1;return[(f[1]-h[1])/d,-(f[0]-h[0])/d]},o=(l,h)=>{let f=Math.max(0,Math.min(n-1,Math.round(l*(n-1)))),d=r(f);return[e[f][0]+d[0]*h,e[f][1]+d[1]*h]},a=0,c=(l,h)=>{let f=h-l;s.push(o(l+f*.24,3.6),o(l+f*.5,5.4),o(l+f*.76,3.6))};for(let[l,h]of t)c(a,l),s.push(o(l-.011,-1),o(l-.006,-h*.6),o(l,-h),o(l+.006,-h*.6),o(l+.011,-1)),a=l;return c(a,1),{W:s,p:o}}var Sd=bd(ex,[[.15,6],[.28,13],[.385,17],[.49,24],[.6,17],[.705,21],[.81,15],[.91,12]]),ix=bd(nx,[[.27,11],[.52,13],[.8,7]]),sx=Md([[0,-40],...Sd.W,[158,22],[134,14],[112,8],[101,8],[103,17],[120,22],[144,30],[160,36],...ix.W,[56,78],[46,66],[40,74],[30,78],[14,71],[0,67]]),Ic=(i,t=7)=>Sd.p(i,-t),Lc=[["cialo","#FFF7E3",[[0,-40],[30,-42],[58,-54],[74,-56],[60,-44],[36,-33],[0,-30]],"cia\u0142o modzelowate",1],["komb","url(#p-pl)",[[4,-27],[22,-30],[44,-39],[53,-35],[40,-22],[20,-13],[5,-15]],"komora boczna"],["kom3","url(#p-pl)",[[0,-6],[3.4,6],[3,26],[0,34]],"komora trzecia",1],["ogon","url(#p-sz)",{e:[60,-27,8,12,34]},"j\u0105dro ogoniaste"],["wzg","url(#p-sz)",[[5,-8],[22,-14],[38,-8],[43,8],[32,24],[14,22],[5,12]],"wzg\xF3rze"],["gb","url(#p-sz2)",[[62,10],[76,-8],[82,6],[80,24],[68,24]],"ga\u0142ka blada"],["skor","url(#p-sz)",[[80,-14],[92,-20],[101,-8],[101,10],[92,28],[84,24],[86,6]],"skorupa"],["hip","url(#p-sz)",[[56,56],[68,50],[80,56],[78,68],[66,68],[70,60],[60,63]],"hipokamp"]];function qa(i,{duzy:t=!1}={}){let e=Vn(sx,.92),n="c-pol"+(t?"d":""),s=J("g",{class:"przekroj-tkanki","data-poziom":"kora"},i);J("clipPath",{id:n},s).innerHTML=`<path d="${e}"/>`,J("path",{d:e,fill:"#fff",stroke:"#fff","stroke-width":5,class:"plyta"},s),J("path",{d:e,fill:"url(#p-plyta)"},s),J("path",{d:e,fill:"none",stroke:"url(#p-szH)","stroke-width":15,"clip-path":`url(#${n})`,class:"st","data-st":"kora"},s),J("path",{d:e,fill:"none",stroke:"#8E74C4","stroke-width":1.2},s);for(let[r,o,a,,c]of Lc){let l={fill:o,stroke:"#fff","stroke-width":1.2,class:"st","data-st":r};for(let h of c?[0]:[1,-1])a.e?J("ellipse",{cx:a.e[0]*h,cy:a.e[1],rx:a.e[2],ry:a.e[3],transform:`rotate(${a.e[4]*h} ${a.e[0]*h} ${a.e[1]})`,...l},s):J("path",{d:Vn(h===0?Md(a):h>0?a:wd(a)),...l},s)}return s}var We=392,Sn=.62,As=.37,_i=["kora","srod","most","oliw","skrz","szyj","pier","ledz"],Pe={kora:202,srod:350,most:416,oliw:483,skrz:554,szyj:627,pier:690,ledz:746},Ts={kora:["Kora i torebka wewn\u0119trzna","przekr\xF3j czo\u0142owy p\xF3\u0142kul",["Wi\u0119kszo\u015B\u0107 w\u0142\xF3kien zaczyna si\u0119 w **zakr\u0119cie przed\u015Brodkowym**.","Przez **wieniec promienisty** schodz\u0105 do **torebki wewn\u0119trznej** \u2013 w przedniej cz\u0119\u015Bci jej tylnej odnogi."],"104, 391"],srod:["\u015Ar\xF3dm\xF3zgowie","na wysoko\u015Bci wzg\xF3rk\xF3w g\xF3rnych",["Droga zajmuje **\u015Brodkowe 3/5 odnogi m\xF3zgu**.","Po obu jej stronach biegn\u0105 w\u0142\xF3kna korowo-mostowe."],"239"],most:["Most","na wysoko\u015Bci wzg\xF3rka twarzowego",["W cz\u0119\u015Bci brzusznej wi\u0105zka rozdziela si\u0119 na **p\u0119czki pod\u0142u\u017Cne**, mi\u0119dzy kt\xF3rymi le\u017C\u0105 j\u0105dra mostu."],"104, 159\u2013161"],oliw:["Rdze\u0144 przed\u0142u\u017Cony","przez j\u0105dra oliwki",["W\u0142\xF3kna zbieraj\u0105 si\u0119 z powrotem w jedn\u0105 wi\u0105zk\u0119 \u2013 tworzy ona **piramid\u0119** na przedniej powierzchni."],"105"],skrz:["Skrzy\u017Cowanie piramid","na granicy z rdzeniem kr\u0119gowym",["**80\u201390%** w\u0142\xF3kien przechodzi na drug\u0105 stron\u0119 \u2013 to droga **boczna**.","**10\u201320%** zostaje po swojej stronie \u2013 to droga **przednia**.","Uszkodzenie powy\u017Cej tego miejsca os\u0142abia przeciwn\u0105 stron\u0119 cia\u0142a, a w rdzeniu \u2013 t\u0119 sam\u0105."],"105, 108"],szyj:["Rdze\u0144, cz\u0119\u015B\u0107 szyjna","zgrubienie szyjne",["Droga boczna le\u017Cy w tylnej cz\u0119\u015Bci sznura bocznego. Tu ko\u0144czy si\u0119 **55%** jej w\u0142\xF3kien.","Droga przednia le\u017Cy przy szczelinie po\u015Brodkowej; zwykle ko\u0144czy si\u0119 tutaj albo w cz\u0119\u015Bci piersiowej."],"106\u2013107"],pier:["Rdze\u0144, cz\u0119\u015B\u0107 piersiowa","",["Ko\u0144czy si\u0119 **20%** w\u0142\xF3kien drogi bocznej.","Od zewn\u0105trz przykrywa j\u0105 droga rdzeniowo-m\xF3\u017Cd\u017Ckowa tylna."],"106"],ledz:["Rdze\u0144, cz\u0119\u015B\u0107 l\u0119d\u017Awiowa","zgrubienie l\u0119d\u017Awiowe",["Zosta\u0142o **25%** w\u0142\xF3kien. Droga boczna le\u017Cy tu najbli\u017Cej powierzchni.","Jej koniec wypada zwykle na wysoko\u015Bci **trzeciego segmentu krzy\u017Cowego**."],"106"]},Gn=(i,t,e="os")=>{let n=xi[i][e];return[We+t*n[0]*Sn,Pe[i]+n[1]*Sn*As]};function rx(){let i=[],t={},e=([a,c],l,h=9)=>({os:[[a,c-h],[a,c+h]],ciasno:l,sila:.46});for(let a=0;a<23;a++){let c=a<3?"przod":a<14?"szyj":a<18?"pier":"ledz",l=c==="ledz"?.3+(a-18)*.022:c==="pier"?.425+(a-14)*.022:c==="szyj"?.52+(a-3)*.022:.78+a*.022,h=Ic(l,7),f=Ic(l,24);t["k"+a]={os:[[We-h[0],Pe.kora+h[1]],[We-f[0],Pe.kora+f[1]]],sila:.5},i.push({id:"n"+a,nr:a,cel:c,ton:c==="ledz"?"ruch3":c==="pier"?"ruch2":"ruch",droga:["k"+a,"tor","srod","most","oliw",...c==="przod"?["skrzP","szyjP",...a===0?["pierP"]:[]]:["skrzA","skrz","szyj",...c==="szyj"?[]:["pier"],...c==="ledz"?["ledz"]:[]]]})}let n=i.map(a=>a.id),s=[...n].reverse();t.tor={os:[[We-62,Pe.kora-18],[We-53,Pe.kora+6],[We-47,Pe.kora+34]],kol:s,ciasno:.66,sila:.5},t.srod={...e(Gn("srod",-1),.82),kol:s},t.most={...e(Gn("most",-1),1),kol:s},t.oliw={...e(Gn("oliw",-1),.62),kol:s};let[r,o]=Gn("oliw",-1);return t.skrzA={os:[[r+2,Pe.skrz-26],[We-10,Pe.skrz-6]],kol:s,ciasno:.62},t.skrz={os:[[We+10,Pe.skrz+7],[We+24,Pe.skrz+20]],kol:s,ciasno:.62},t.skrzP={os:[[r+6,Pe.skrz+2],[We-8,Pe.skrz+24]],kol:n,ciasno:.8},t.szyj={...e(Gn("szyj",1),.5),kol:s},t.pier={...e(Gn("pier",1),.62),kol:s},t.ledz={...e(Gn("ledz",1),1),kol:s},t.szyjP={...e(Gn("szyj",-1,"os2"),.8,7),kol:n},t.pierP={...e(Gn("pier",-1,"os2"),1,6)},{nici:i,odcinki:t}}function $a(i){let t=J("svg",{viewBox:"0 0 1280 800",class:"schemat pietra",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Droga korowo-rdzeniowa przez pi\u0119tra o\u015Brodkowego uk\u0142adu nerwowego"},i),e=Ss(t);Ga(e),vd(e),e.insertAdjacentHTML("beforeend",'<linearGradient id="p-bok" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C3B1E0"/><stop offset=".35" stop-color="#EDE5F7"/><stop offset=".6" stop-color="#DDD0EF"/><stop offset="1" stop-color="#B29DD6"/></linearGradient>');let n=new On(t,{szer:2.3,przerwa:.2,krok:4,...rx()}),s=J("g",{class:"stos"},t),r={};n.kaw=[];let o=(h,f,d)=>{let m=J("g",{class:"nici"},h),g=J("g",{class:"nici-cien"},m);for(let b of n.o.nici){let y=f.map(v=>b.znacz[v]).find(Boolean),u=d.map(v=>b.znacz[v]).find(Boolean);if(!u&&!d.includes("*"))continue;let x=y?Math.round((y[0]+y[1])/2):0,S=u?Math.round((u[0]+u[1])/2):b.P.length-1;if(S-x<2||!y&&f[0]!=="*")continue;let M=bs(b.P.slice(x,S+1));J("path",{d:M,"stroke-width":n.o.szer+6},g);let _=J("g",{class:`nic ton-${b.ton}`,"data-cel":b.cel},m);J("path",{class:"nb",d:M,"stroke-width":n.o.szer+.5},_),J("path",{class:"ns",d:M,"stroke-width":n.o.szer-.8},_),J("path",{class:"nj",d:M,"stroke-width":n.o.szer*.26},_),n.kaw.push({n:b,e:_,k:d[0]})}return m},a=h=>{let f=J("g",{class:"pietro","data-poziom":h,tabindex:0,role:"button","aria-label":Ts[h][0]},s),d=`translate(${We} ${Pe[h]}) scale(${Sn} ${Sn*As})`,m=Vn(xi[h].obrys);return J("path",{d:m,transform:`translate(${We} ${Pe[h]+13}) scale(${Sn*1.05} ${Sn*As*1.12})`,fill:"#5A3E9A",opacity:.13,class:"cien-p"},f),J("path",{d:m,transform:`translate(${We} ${Pe[h]+7}) scale(${Sn} ${Sn*As})`,fill:"url(#p-bok)",stroke:"#A893CF","stroke-width":1.6},f),ja(J("g",{transform:d},f),h,{strona:["szyj","pier","ledz","skrz"].includes(h)?1:-1}),r[h]=f},c=(h,f,d)=>{let m=xi[h].rog,g=We+m[0]*Sn,b=Pe[h]+m[1]*Sn*As,y=J("g",{class:"neuron2","data-cel":h},s),u=`M${g} ${b}C${g+26} ${b+16} ${g+52} ${d} ${f-74} ${d}L${f-14} ${d}`,x=J("g",{class:"nic ton-ruch3","data-cel":h},y);return J("path",{class:"nb",d:u,"stroke-width":5.6},x),J("path",{class:"ns",d:u,"stroke-width":4},x),J("path",{class:"nj",d:u,"stroke-width":1.3},x),bn(y,g,b,6.5,"ruch",{sp:.8}),Va(y,f,d,.82,90),y};a("ledz"),c("ledz",566,756),o(s,["pier"],["ledz"]),a("pier"),c("pier",566,701),o(s,["szyj"],["pier"]),o(s,["szyjP"],["pierP"]),a("szyj"),c("szyj",566,640),o(s,["skrzP"],["szyjP"]),o(s,["skrz"],["szyj"]),a("skrz"),o(s,["oliw"],["skrzP"]),o(s,["oliw"],["skrz"]),a("oliw"),o(s,["most"],["oliw"]),a("most"),o(s,["srod"],["most"]),a("srod");let l=r.kora=J("g",{class:"pietro","data-poziom":"kora",tabindex:0,role:"button","aria-label":Ts.kora[0],filter:"url(#f-cien2)"},s);return qa(J("g",{transform:`translate(${We} ${Pe.kora})`},l)),o(s,["*"],["srod"]),{svg:t,S:n,E:r,stos:s,Y:Pe,CX:We,SK:Sn,KAT:As,poz:Gn}}var ox=i=>i.split("**").map((t,e)=>e%2?$("b",{},t):t);function Ad(i,{naPostaci:t,wroc:e}={}){let n=$("div",{class:"warstwa kartka ekran-droga"}),s=$("div",{class:"warstwa plansza"}),r=$a(s),{svg:o,S:a,E:c,Y:l,CX:h}=r,f="skrz",d=$("div",{class:"opis-pietra"}),m=I=>D(_i[Math.min(_i.length-1,Math.max(0,_i.indexOf(f)+I))]),g=$("div",{class:"ster-pietra"},$("button",{class:"guzik szklo",onclick:()=>m(-1)},ue("wyzej"),"Wy\u017Cej"),$("button",{class:"guzik szklo",onclick:()=>m(1)},ue("nizej"),"Ni\u017Cej"));n.append(s,pi({tytul:"Droga korowo-rdzeniowa",la:"tractus corticospinalis",wroc:e,prawe:[Ze("impuls","Pu\u015B\u0107 impuls",z)]}),d,g),i.append(n);let b=J("g",{class:"winda"},o),y={};J("path",{d:`M40 ${l.kora}V${l.ledz}`,class:"winda-nic"},b);let u=J("path",{d:"",class:"winda-oslonka"},b);for(let I of _i){let F=l[I],O=y[I]=J("g",{class:"przystanek","data-poziom":I,tabindex:0,role:"button"},b);J("circle",{cx:40,cy:F,r:8},O),Bn(O,60,F+5,"nap-pietro",I==="kora"?"kora":I==="szyj"?"cz\u0119\u015B\u0107 szyjna":I==="pier"?"cz\u0119\u015B\u0107 piersiowa":I==="ledz"?"cz\u0119\u015B\u0107 l\u0119d\u017Awiowa":Ts[I][0].toLowerCase()),J("rect",{x:22,y:F-27,width:190,height:54,class:"traf"},O)}let x=J("g",{class:"konce"},o);for(let[I,F,O]of[[640,"55%","mi\u0119\u015Bnie ko\u0144czyny g\xF3rnej"],[701,"20%","mi\u0119\u015Bnie tu\u0142owia"],[756,"25%","mi\u0119\u015Bnie ko\u0144czyny dolnej"]])Bn(x,590,I+6,"nap-ile",F),Bn(x,640,I+5,"nap-m ciemny",O);let S=$("div",{class:"warstwa plansza-duza"}),M=J("svg",{viewBox:"0 0 1280 800",class:"schemat"},S),_=J("g",{class:"duzy"},M);s.after(S);let v=$("nav",{class:"lista-pieter","aria-label":"Pi\u0119tra"},_i.map(I=>$("button",{"data-id":I,onclick:()=>D(I)},$("span",{},I==="kora"?"kora":I==="szyj"?"cz\u0119\u015B\u0107 szyjna":I==="pier"?"cz\u0119\u015B\u0107 piersiowa":I==="ledz"?"cz\u0119\u015B\u0107 l\u0119d\u017Awiowa":Ts[I][0].toLowerCase()),{szyj:"55%",pier:"20%",ledz:"25%"}[I]?$("i",{},{szyj:"55%",pier:"20%",ledz:"25%"}[I]):null)));S.after(v);let p=matchMedia("(max-width: 699px), (max-aspect-ratio: 1/1)"),w=()=>{o.setAttribute("viewBox",p.matches?"196 58 400 742":"0 0 1280 800"),M.setAttribute("viewBox",p.matches?"702 126 574 372":"0 0 1280 800")};p.addEventListener("change",w),w();function L(I){_.replaceChildren();let F=852,O=292,U=1046,q=I==="kora"?.84:1.02,j=J("g",{transform:`translate(${F} ${O}) scale(${q})`,filter:"url(#f-cien2)"},_),it=["szyj","pier","ledz","skrz"].includes(I)?1:-1,Y,nt=I==="kora"?0:Math.max(...xi[I].obrys.map(ct=>ct[1]))*q,mt=(ct,[at,bt])=>{let Wt=F+at*q,St=O+bt*q,Ot=O+nt+20;J("path",{d:`M${Wt} ${St}V${Ot}`,class:"odnosnik wazny"},_),J("circle",{cx:Wt,cy:St,r:3.6,class:"kropka wazna"},_),Bn(_,Wt,Ot+18,"nap droga-n",ct,"middle")};if(I==="kora"){qa(j,{duzy:!0});let ct=Lc.map(([at,,bt,Wt])=>[Wt,bt.e?[bt.e[0],bt.e[1]]:E(bt)]);Y=[["zakr\u0119t przed\u015Brodkowy",[88,-100],1],["wieniec promienisty",[92,-56],1],...ct.filter(at=>["komora boczna","j\u0105dro ogoniaste","wzg\xF3rze","skorupa","ga\u0142ka blada"].includes(at[0])),["torebka wewn\u0119trzna",[55,4],1]],Y.sort((at,bt)=>at[1][1]-bt[1][1]);for(let at of[1])J("path",{d:"M96 -92C92 -66 80 -44 62 -22C56 -6 52 14 47 40",fill:"none",stroke:"#C42B55","stroke-width":7,opacity:.16,"stroke-linecap":"round"},j)}else{let ct=xi[I];ja(j,I,{strona:it,duzy:!0}),Y=[];for(let[bt,Wt,St,Ot]of ct.cz)if(Ot){if(bt==="oli"){Y.push([Ot,[100,14]]);continue}if(Ot.includes("|")){let[Jt,It]=Ot.split("|");Y.push([Jt,[52,-54]],[It,[66,36]]);continue}bt==="odn"||bt==="pir"||Y.push([Ot,St.e?[St.e[0],St.e[1]]:E(St)])}let at={srod:["odnoga m\xF3zgu",[124,68]],most:["p\u0119czki pod\u0142u\u017Cne",[64,60]],oliw:["piramida",[34,80]],skrz:["skrzy\u017Cowanie",[40,18]],szyj:["droga boczna",[82,-24]],pier:["droga boczna",[57,-16]],ledz:["droga boczna",[74,-18]]}[I];it<0||I==="skrz"?mt(at[0],I==="skrz"?[0,40]:[-at[1][0],at[1][1]]):Y.push([at[0],at[1],1]),(I==="szyj"||I==="pier")&&Y.push(["droga przednia",[-9,60],1]),(I==="ledz"||I==="szyj")&&(Y=Y.filter(bt=>bt[0]!=="kana\u0142 \u015Brodkowy"))}Y.sort((ct,at)=>ct[1][1]-at[1][1]);let G=Y.length,ot=Math.min(38,296/G),dt=O-(G-1)/2*ot;Y.forEach(([ct,[at,bt],Wt],St)=>{let Ot=F+at*q,Jt=O+bt*q,It=dt+St*ot;J("path",{d:`M${Ot} ${Jt}L${U-16} ${It}H${U-8}`,class:"odnosnik"+(Wt?" wazny":"")},_),J("circle",{cx:Ot,cy:Jt,r:Wt?3.6:2.8,class:"kropka"+(Wt?" wazna":"")},_),Bn(_,U,It+(ct.length>26?-3:5),Wt?"nap droga-n":"nap-m ciemny",ct.length>26?[ct.slice(0,ct.lastIndexOf(" ",26)),ct.slice(ct.lastIndexOf(" ",26)+1)]:ct,null,{wys:15})})}let E=I=>{let F=I,O=0,U=0;for(let q of F)O+=q[0],U+=q[1];return[Math.max(3,O/F.length),U/F.length]};function D(I){f=I;for(let O in c)c[O].classList.toggle("akt",O===I);for(let O in y)y[O].classList.toggle("akt",O===I);u.setAttribute("d",`M40 ${l.kora}V${l[I]}`),L(I);let F=Ts[I];d.replaceChildren($("h2",{},F[0]),$("p",{class:"gdzie"},F[1]),...F[2].map(O=>$("p",{},ox(O))),$("p",{class:"zrodlo"},"Bochenek, s. "+F[3])),v.querySelectorAll("button").forEach(O=>O.setAttribute("aria-current",O.dataset.id===I?"step":"false")),g.children[0].disabled=I==="kora",g.children[1].disabled=I==="ledz"}let R=0;function z(){let I=++R,F=J("g",{class:"iskry"},o),O=["szyj","pier","ledz"].map(Y=>{let nt=a.o.nici.filter(ct=>ct.cel===Y),mt=nt[nt.length>>1],G=o.querySelector(`.neuron2[data-cel=${Y}] .ns`),ot=G.getTotalLength(),dt=J("g",{},F);return J("circle",{r:11,fill:"#FFF3C4",opacity:.5},dt),J("circle",{r:5,fill:"#fff",stroke:"#F1BE4C","stroke-width":1.5},dt),{n:mt,q:G,d2:ot,e:dt,c:Y}}),U=performance.now(),q=.115,j=Y=>_i.findIndex(nt=>nt===Y),it=Y=>{if(I!==R){F.remove();return}let nt=(Y-U)*q,mt=!1,G=0;for(let dt of O){let ct;if(nt<dt.n.dl){let at=1;for(;at<dt.n.S.length-1&&dt.n.S[at]<nt;)at++;ct=dt.n.P[at],G=Math.max(G,ct[1]),mt=!0}else if(nt<dt.n.dl+dt.d2){let at=dt.q.getPointAtLength(nt-dt.n.dl);ct=[at.x,at.y],mt=!0}else{dt.e.setAttribute("opacity",0),o.querySelector(`.neuron2[data-cel=${dt.c}] .wrzeciono`)?.classList.add("drgnal");continue}dt.e.setAttribute("transform",`translate(${ct[0]} ${ct[1]})`)}let ot="kora";for(let dt of _i)G>=l[dt]-6&&(ot=dt);G&&ot!==f&&D(ot),mt?requestAnimationFrame(it):(F.remove(),setTimeout(()=>o.querySelectorAll(".drgnal").forEach(dt=>dt.classList.remove("drgnal")),700))};D("kora"),requestAnimationFrame(it)}return o.addEventListener("click",I=>{let F=I.target.closest("[data-poziom]");F&&!F.closest(".duzy")&&D(F.dataset.poziom)}),D(f),{el:n,svg:o,S:a,ustaw:D,impuls:z}}var ax=[["Sploty",[["splot","Splot ramienny",Ba],["","Splot szyjny"],["","Splot l\u0119d\u017Awiowy"],["","Splot krzy\u017Cowy"]]],["Nerwy czaszkowe",[["vii","Nerw twarzowy",Wa],["","Nerw tr\xF3jdzielny"],["","Nerw j\u0119zykowo-gard\u0142owy"],["","Nerw b\u0142\u0119dny"]]],["Drogi",[["droga","Droga korowo-rdzeniowa",$a],["","Drogi rdzeniowo-wzg\xF3rzowe"],["","Drogi sznura tylnego"],["","Droga wzrokowa"]]]];function Td(i,{wroc:t,otworz:e}){let n=$("div",{class:"warstwa kartka spis"}),s=$("div",{class:"spis-kolumny"});n.append(pi({tytul:"Schematy",wroc:t}),s),i.append(n);for(let[r,o]of ax){let a=$("section",{},$("h2",{},r));for(let[c,l,h]of o)if(h){let f=$("span",{class:"mini"}),d=$("button",{class:"mleko mini-karta",onclick:()=>e(c)},f,$("b",{},l));a.append(d),h(f),f.querySelector("svg").removeAttribute("role")}else a.append($("p",{class:"przyszly"},l));s.append(a)}return{el:n}}var Dc={"j-ogon":"#9A78EA","j-skorupa":"#C584DF","j-gb":"#EFB3DC","j-wzgorze":"#8088EA","j-hip":"#B4A9F1","j-migd":"#A85BB0","j-podw":"#D6B9EF","j-sutk":"#B384D6","j-czerw":"#D891B6","w-cm":"#ffffff","w-sklep":"#FFE9C2","w-spo":"#FFE2B0","k-boczna":"#6CC3DC","k-trzecia":"#4FB1D0","k-czwarta":"#7FD0E2","k-wod":"#4FB1D0",splot:"#D98AA0",przegroda:"#EDE4F7","n-pasmo":"#ffffff","n-skrz":"#ffffff"},_r={"j-ogon":["J\u0105dro ogoniaste","nucleus caudatus","Zatacza \u0142uk w \u015Bcianie komory bocznej.",[["Cz\u0119\u015Bci",["g\u0142owa \u2013 w \u015Bcianie rogu przedniego","trzon \u2013 w \u015Bcianie cz\u0119\u015Bci \u015Brodkowej","ogon \u2013 w rogu dolnym"]],["Razem ze skorup\u0105",["tworzy pr\u0105\u017Ckowie"]]],"400","j\u0105dro podkorowe"],"j-skorupa":["Skorupa","putamen","Boczna cz\u0119\u015B\u0107 j\u0105dra soczewkowatego.",[["Razem z j\u0105drem ogoniastym",["tworzy pr\u0105\u017Ckowie \u2013 maj\u0105 tak\u0105 sam\u0105 budow\u0119"]]],"400","j\u0105dro podkorowe"],"j-gb":["Ga\u0142ka blada","globus pallidus","Przy\u015Brodkowa cz\u0119\u015B\u0107 j\u0105dra soczewkowatego.",null,"400","j\u0105dro podkorowe"],"j-wzgorze":["Wzg\xF3rze","thalamus","Najwi\u0119ksze skupisko istoty szarej mi\u0119dzym\xF3zgowia.",[["Powierzchnie",["g\xF3rna i przy\u015Brodkowa","dolna","boczna \u2013 pokryta blaszk\u0105 rdzenn\u0105 zewn\u0119trzn\u0105"]]],"272","mi\u0119dzym\xF3zgowie"],"j-hip":["Hipokamp","hippocampus","Kora wpuklona do rogu dolnego komory bocznej przez bruzd\u0119 hipokampa.",[["Nale\u017Cy do",["uk\u0142adu limbicznego"]]],"400","uk\u0142ad limbiczny"],"j-migd":["Cia\u0142o migda\u0142owate","corpus amygdaloideum","W p\u0142acie skroniowym, ku g\xF3rze i do przodu od rogu dolnego komory bocznej.",[["Nale\u017Cy do",["uk\u0142adu limbicznego"]]],"400\u2013401","j\u0105dro podkorowe"],"k-boczna":["Komora boczna","ventriculus lateralis","Wewn\u0105trz p\xF3\u0142kuli.",[["Cz\u0119\u015Bci",["cz\u0119\u015B\u0107 \u015Brodkowa","r\xF3g przedni, dolny i tylny"]],["\u0141\u0105czy si\u0119",["z komor\u0105 trzeci\u0105 przez otw\xF3r mi\u0119dzykomorowy"]]],"400","uk\u0142ad komorowy"],"k-trzecia":["Komora trzecia","ventriculus tertius","W\u0105ska, czworoboczna szczelina w p\u0142aszczy\u017Anie po\u015Brodkowej.",null,"268","uk\u0142ad komorowy"],"w-cm":["Cia\u0142o modzelowate","corpus callosum","Najwi\u0119ksze spoid\u0142o \u2013 \u0142\u0105czy kor\u0119 now\u0105 obu p\xF3\u0142kul.",null,"401","w\u0142\xF3kna spoid\u0142owe"],"w-sklep":["Sklepienie","fornix","Zaczyna si\u0119 strz\u0119pkiem hipokampa, dalej odnoga i trzon, z przodu zagina si\u0119 w d\xF3\u0142 jako s\u0142upy.",null,"400","uk\u0142ad limbiczny"]},lx=[["kora",3],["j\u0105dra",1],["komory",0]],cx=i=>fetch(i).then(t=>t.json()),Es=i=>i.replace(/-[LP]$/,"");async function Ed(i,{dane:t,motyw:e="dzien",wroc:n,droga:s,szukaj:r}){let o=_r,a=$("div",{class:"warstwa w-okolicy scena-"+e}),c=$("div",{class:"warstwa plotno-host"}),l=e[0];a.append(c),i.append(a);let[h,f,d,m]=await Promise.all(["porcelana","zloto","ametyst","miesien"].map(Y=>xs(`${t}matcap/${Y}-${l}.webp`))),g=new di(c,{motyw:e,mc:{porcelana:h,zloto:f,ametyst:d,miesien:m}}),b=await cx(t+"srodek.json").then(fi),y=Y=>({...b,o:b.o.filter(Y)}),u=Y=>/^(kora|mozdzek|pien)/.test(Y.id),x=Y=>/^[wn]-/.test(Y.id),S=e==="noc";g.bryly("srodek",y(Y=>!u(Y)&&!x(Y)),{mcap:"porcelana",cienAO:S?"#6A55A8":"#8F78C8",jasnosc:S?1.75:1.1,zaslania:!0}),g.bryly("wlokna",y(x),{mcap:"zloto",cienAO:S?"#6A3A10":"#C98A3A",wlokna:1,zaslania:!0}),g.bryly("kora",y(u),{mcap:"ametyst",cienAO:S?"#4A2A9A":"#7E5CC6",jasnosc:1.12,jednaWarstwa:!0}),g.barwy("srodek",Y=>Dc[Es(Y.id)]),g.barwy("wlokna",Y=>Dc[Es(Y.id)]);let M={v:1,wyb:null},_={3:{kora:1,moz:1,pien:1,j:1,w:1,k:1},2:{kora:.3,moz:.5,pien:.62,j:1,w:1,k:.75},1:{kora:.2,moz:.24,pien:.4,j:1,w:1,k:.55},0:{kora:.15,moz:.18,pien:.28,j:.16,w:.1,k:1}};function v(){let Y=_[M.v],nt=mt=>{let G=Es(mt.id);return M.v===3?0:M.wyb?G===M.wyb?1:.14:M.v===0?G==="w-cm"?.16:.12:1};g.krycie("kora",mt=>{let G=mt.id.startsWith("kora")?Y.kora:mt.id==="mozdzek"?Y.moz:Y.pien;return M.wyb?Math.min(G,.12):G}),g.krycie("wlokna",nt),g.krycie("srodek",mt=>{let G=Es(mt.id),ot=G[0]==="j"?Y.j:G[0]==="k"||G==="splot"?Y.k:.25;return M.v===3?0:M.wyb?G===M.wyb?1:ot>.5?.2:ot*.6:ot})}let p={};for(let Y of b.o){let nt=p[Y.id]=[],mt=Y.v[1]>9e3?23:3;for(let G=Y.v[0];G<Y.v[0]+Y.v[1];G+=mt)nt.push([b.min[0]+b.poz[G*3]/65535*b.skala,b.min[1]+b.poz[G*3+1]/65535*b.skala,b.min[2]+b.poz[G*3+2]/65535*b.skala])}let w=(Y,nt)=>{let mt=null,G=-1e9;for(let ot of p[Y]){let dt=ot[0]*nt[0]+ot[1]*nt[1]+ot[2]*nt[2];dt>G&&(G=dt,mt=ot)}return mt},L=[["p\u0142at czo\u0142owy","lobus frontalis",w("kora-L",[.8,-.9,.5])],["p\u0142at ciemieniowy","lobus parietalis",w("kora-L",[.45,.3,1])],["p\u0142at skroniowy","lobus temporalis",w("kora-L",[1,-.16,-.34])],["p\u0142at potyliczny","lobus occipitalis",w("kora-L",[.42,1,-.05])],["m\xF3\u017Cd\u017Cek","cerebellum",w("mozdzek",[1,.55,-.35])],["pie\u0144 m\xF3zgu","truncus cerebri",w("pien",[.6,-.5,-.7])]],E=new vs(g,a,{klik:Y=>o[Y]&&q(Y===M.wyb?null:Y)});E.nic=166,E.dol=70,E.kol=(Y,nt,mt)=>{let G=g.w<700?8:26,ot=Math.max(...mt.map(ct=>ct.szer)),dt=mt.map(ct=>ct.a[0]);return Y?Math.min(nt-G-ot,Math.max(...dt,g.w*(.5+g.prz.x)+D())+(g.w<700?18:34)):Math.max(G+ot,Math.min(...dt,g.w*(.5+g.prz.x)-D())-(g.w<700?18:34))};let D=()=>g.w<700?0:92/g.mmPx,R={3:[],2:["w-cm","j-ogon","j-skorupa","j-wzgorze","j-hip","j-migd"],1:["w-cm","j-ogon","j-skorupa","j-gb","j-wzgorze","w-sklep","j-hip","j-migd"],0:["k-boczna","k-trzecia"]};function z(Y){let nt=g.mapaGlebi(),mt=[];for(let ct of Y){let at=[];for(let bt of b.o)if(Es(bt.id)===ct)for(let Wt of p[bt.id]){let St=g.rzut(...Wt);nt(St[0],St[1])>St[2]-3.2&&at.push([St[0],St[1],Wt])}at.length>6&&mt.push({id:ct,C:at,mx:at.reduce((bt,Wt)=>bt+Wt[0],0)/at.length})}mt.sort((ct,at)=>ct.mx-at.mx);let G=mt.length,ot=g.w>=700&&M.wyb,dt=[];mt.forEach((ct,at)=>{ct.s=ot?1:at<G/2?-1:1}),mt.sort((ct,at)=>ct.C.length-at.C.length);for(let ct of mt){let at=ct.s,bt=ct.C.map(jt=>jt[0]*at).sort((jt,oe)=>oe-jt),Wt=bt[Math.floor(bt.length*.55)],St=bt[Math.floor(bt.length*.04)],Ot=ct.C.map(jt=>jt[1]).sort((jt,oe)=>jt-oe),Jt=Ot[Ot.length>>1],It=null;for(let jt=0;jt<ct.C.length;jt+=Math.max(1,ct.C.length>>7)){let oe=ct.C[jt],ne=oe[0]*at;if(ne<Wt||ne>St)continue;let be=(St-ne)*.3+Math.abs(oe[1]-Jt)*.12;for(let ge of dt){let ze=Math.hypot(ge[0]-oe[0],ge[1]-oe[1]);if(ze<34&&(be+=(34-ze)*6),ge[3]===at){let Se=Math.abs(ge[1]-oe[1]);Se<15&&(be+=(15-Se)*7)}}(!It||be<It[0])&&(It=[be,oe])}let me=It?It[1]:ct.C[0];ct.p=me[2],dt.push([me[0],me[1],0,at])}return mt}let I=0;function F(){if(clearTimeout(I),M.v===3){E.pokaz(L.filter((nt,mt)=>g.w>=700||mt<5).map(([nt,mt,G])=>({id:"p-"+nt,t:nt,p:G,kl:"okolica niemy",s:g.rzut(...G)[0]<g.w*(.5+g.prz.x)?-1:1})));return}let Y=M.wyb?[M.wyb]:g.w<700?R[M.v].filter(nt=>!["j-gb","w-sklep","j-hip"].includes(nt)):R[M.v];E.pokaz(z(Y).map(nt=>({id:nt.id,t:o[nt.id][0].toLowerCase(),la:M.wyb?o[nt.id][1]:null,p:nt.p,s:nt.s,kl:M.wyb?"wybrany":"jadro"})))}g.sluch.push(()=>{clearTimeout(I),I=setTimeout(F,150)});let O=$("aside",{class:"karta mleko"}),U=Y=>{let nt=o[Y];O.replaceChildren($("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>q(null)},ue("zamknij")),$("h2",{},nt[0]),$("p",{class:"la",lang:"la"},nt[1]),$("div",{class:"tresc"},[$("p",{class:"opis"},nt[2]),...(nt[3]||[]).map(([mt,G])=>$("section",{class:"co",html:`<svg class="znak" viewBox="0 0 26 26"><circle cx="13" cy="13" r="8.5" fill="${Dc[Y]}" stroke="#fff" stroke-width="2"/></svg>`},$("h3",{},mt),$("ul",{},G.map(ot=>$("li",{},ot))))),$("p",{class:"zrodlo"},"Bochenek, s. "+nt[4])])),O.classList.add("jest")};function q(Y){M.wyb=Y,v();let nt=g.h>g.w;E.prawy=Y&&!nt?340:0,E.dol=Y?g.h*.47+14:70,E.nic=Y?0:166;let mt=Y&&!nt?-.13:0,G=g.prz.x,ot=performance.now();g.anim.add(dt=>{let ct=Math.min(1,(dt-ot)/600),at=ct*ct*(3-2*ct);return g.prz.x=G+(mt-G)*at,ct<1}),Y?U(Y):O.classList.remove("jest"),F(),g.odrysuj()}_s(g,c,{klik:(Y,nt)=>{let mt=null;for(let G in o)if(R[M.v].includes(G)){for(let ot of b.o)if(Es(ot.id)===G)for(let dt of p[ot.id]){let ct=g.rzut(...dt);Math.hypot(ct[0]-Y,ct[1]-nt)<16&&(!mt||ct[2]<mt[0])&&(mt=[ct[2],G])}}q(mt?mt[1]:null)},dMin:240,dMax:1500});let j=$("div",{class:"glebokosc trzy",role:"slider","aria-label":"G\u0142\u0119boko\u015B\u0107"},$("i"),lx.map(([Y,nt])=>$("button",{"data-v":nt,onclick:()=>it(nt)},$("span",{},Y))));function it(Y){M.v=Y,j.dataset.v=Y,M.wyb&&q(null),v(),F()}return a.append($("header",{class:"gora"},$("button",{class:"guzik sam szklo","aria-label":"Wr\xF3\u0107",onclick:n},ue("wroc")),$("div",{class:"tytul-ekranu"},$("h1",{},"M\xF3zgowie"),$("p",{lang:"la"},"encephalon")),Ze("schemat","Drogi",s,{class:"guzik szklo pod-kciuk","aria-label":"Drogi nerwowe"}),Ze("szukaj","",r,{"aria-label":"Szukaj"})),j,O),Object.assign(g.k,{cx:0,cy:10,cz:1628,az:47,el:13,d:g.h>g.w?1180:640}),j.dataset.v=1,v(),F(),g.odrysuj(),{el:a,S:g,wybierz:q,ustaw:it}}var re=Math.PI,Uc=3.45,Nc=2*re-1.72,hx=re-.56;function An(i,t=0,e=2*re,n=72,s=null){let r=0;i.forEach((u,x)=>{let S=i[(x+1)%i.length];r+=u[0]*S[1]-S[0]*u[1]});let o=r<0?i.slice().reverse():i,a=o.length,c=e>2*re-.01,l=[],h=[],f=[],d=[],m=o.map((u,x)=>{let S=o[(x+a-1)%a],M=o[(x+1)%a],_=M[1]-S[1],v=-(M[0]-S[0]),p=Math.hypot(_,v)||1;return[_/p,v/p]}),g=[];for(let u=0;u<a;u++){let x=o[(u+a-1)%a],S=o[u],M=o[(u+1)%a],_=[S[0]-x[0],S[1]-x[1]],v=[M[0]-S[0],M[1]-S[1]],p=Math.hypot(..._)||1,w=Math.hypot(...v)||1;(_[0]*v[0]+_[1]*v[1])/p/w<.6?(g.push([S,[_[1]/p,-_[0]/p],1]),g.push([S,[v[1]/w,-v[0]/w],0])):g.push([S,m[u],0])}let b=g.length;for(let u=0;u<=n;u++){let x=t+e*u/n,S=Math.cos(x),M=Math.sin(x);for(let[_,v]of g){let p=_[0]+(s?s(x,_):0);l.push(p*S,p*M,_[1]),h.push(v[0]*S,v[0]*M,v[1]),f.push(x,_[0])}}for(let u=0;u<n;u++)for(let x=0;x<b;x++){if(g[x][2])continue;let S=u*b+x,M=u*b+(x+1)%b,_=S+b,v=M+b;d.push(S,_,M,M,_,v)}if(!c)for(let[u,x]of[[t,-1],[t+e,1]]){let S=Math.cos(u),M=Math.sin(u),_=l.length/3;for(let v of o)l.push(v[0]*S,v[0]*M,v[1]),h.push(-M*x,S*x,0),f.push(u,v[0]);for(let v of ux(o))x>0?d.push(_+v[0],_+v[1],_+v[2]):d.push(_+v[0],_+v[2],_+v[1])}let y=new xe;return y.setAttribute("position",new Yt(new Float32Array(l),3)),y.setAttribute("normal",new Yt(new Float32Array(h),3)),y.setAttribute("uv",new Yt(new Float32Array(f),2)),y.setIndex(d),y}function ux(i){let t=i.map((a,c)=>c),e=[],n=(a,c,l)=>(i[c][0]-i[a][0])*(i[l][1]-i[a][1])-(i[c][1]-i[a][1])*(i[l][0]-i[a][0]),s=0;i.forEach((a,c)=>{let l=i[(c+1)%i.length];s+=a[0]*l[1]-l[0]*a[1]});let r=Math.sign(s)||1,o=0;for(;t.length>3&&o++<5e3;){let a=!1;for(let c=0;c<t.length;c++){let l=t[(c+t.length-1)%t.length],h=t[c],f=t[(c+1)%t.length];if(!(n(l,h,f)*r<=1e-9)&&!t.some(d=>d!==l&&d!==h&&d!==f&&n(l,h,d)*r>=0&&n(h,f,d)*r>=0&&n(f,l,d)*r>=0)){e.push([l,h,f]),t.splice(c,1),a=!0;break}}if(!a)break}return t.length===3&&e.push([t[0],t[1],t[2]]),r>0?e:e.map(a=>[a[0],a[2],a[1]])}var vr=(i,t,e,n,s)=>Array.from({length:s+1},(r,o)=>{let a=e+(n-e)*o/s;return[Math.max(0,i*Math.sin(a)),t+i*Math.cos(a)]}),Cd=(i,t,e,n,s=44,r=0)=>[...vr(i,r,e,n,s),...vr(t,r,n,e,s)],Fc=(i,t,e)=>[An(Cd(i,t,e,re-.003,56),Uc,Nc,96),An(Cd(i,t,hx,re-.003,14),Uc+Nc,2*re-Nc,36)],kd=(i,t=1)=>new Vt(i).convertLinearToSRGB().multiplyScalar(t);function zd(i,{mcap:t,barwa:e="#fff",krycie:n=1,szklo:s=0,wzor:r=0,jasnosc:o=1,wnetrze:a=.7}){let c=new Me({transparent:n<1||s>0,depthWrite:!s,side:dn,uniforms:{mcap:{value:t},barwa:{value:kd(e,o)},kr:{value:n},zgas:{value:0},wne:{value:a}},vertexShader:"varying vec3 vN, vV; varying vec2 vU; varying vec3 vP; varying float vI; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -p.xyz; vU = uv; vP = position; vI = step(dot(normal, position), 0.); gl_Position = projectionMatrix * p; }",fragmentShader:`uniform sampler2D mcap; uniform vec3 barwa; uniform float kr, zgas, wne; varying vec3 vN, vV, vP; varying vec2 vU; varying float vI;
      vec2 mcUV(vec3 n, vec3 v){ vec3 x = normalize(vec3(v.z, 0., -v.x)), y = cross(v, x); return vec2(dot(x, n), dot(y, n)) * .492 + .5; }
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float dn = dot(n, v); if (dn < 0.) n = normalize(n - 2. * dn * v); float nv = abs(dn); vec3 m = texture2D(mcap, mcUV(n, v)).rgb; vec3 c = m * barwa; float a = kr;
        ${s?"":"c *= mix(vec3(1.), mix(vec3(wne, wne * .90, wne * 1.06), vec3(1.), smoothstep(-13., 7., vP.z)), vI);"}
        ${r===1?"float f = vU.x * 30.; float w = sin(f * 2.7 + sin(vU.y * 1.7 + f) * .8) * .5 + sin(f * 6.1 + vU.y * 1.3) * .3 + sin(f * 13.7) * .2; float k = smoothstep(3.1, 3.6, vU.y); c *= mix(1.16 + w * .34, .94 + w * .24, k); c = mix(c, c * .55, smoothstep(2.4, 1.9, vU.y)); c *= mix(1., .72, smoothstep(5.4, 6.1, vU.y)); c = mix(c, vec3(1., .80, .78), .30 * exp(-pow((vU.y - 3.3) / .34, 2.)) * (.7 + .5 * w));":""}
        ${r===2?"float w = sin(vU.x * 26. + sin(vP.z * .8) * 1.5) * .5 + sin(vU.x * 61. + vP.z * .7) * .3; c *= 1. + w * .09;":""}
        ${r===3?"float an = atan(vP.y, vP.x); float w = sin(an * 23. + sin(vP.z * 1.1 + an * 3.) * 1.4) * .5 + sin(an * 51. + sin(vP.z * 1.9 + an * 5.) * 1.1) * .35; c *= 1. + w * .13;":""}
        ${r===4?"vec2 q = vP.xy * 3.2; vec2 g = fract(q + vec2(.5 * mod(floor(q.y), 2.), 0.)) - .5; float kr2 = smoothstep(.46, .30, length(g)) * step(vP.z, -14.7); c *= mix(1., .78, step(vP.z, -14.7)); c += kr2 * .20;":""}
        ${s?"float fr = pow(1. - nv, 2.4); float bl = smoothstep(.84, 1., dot(m, vec3(.3, .5, .2))); a = clamp(kr * (.20 + 1.7 * fr) + bl * .5, 0., .96); c = mix(barwa * (.72 + .28 * m), vec3(1.), clamp(bl + fr * .10, 0., 1.));":""}
        gl_FragColor = vec4(mix(c, vec3(.87, .83, .94), zgas * .62), a * mix(1., .20, zgas)); }`});return c.userData.szklo=c.transparent,c}var Rd=(i,t,e=10.33)=>{let n=Math.hypot(i,t),s=n/e;return new H(n?e*Math.sin(s)*i/n:0,n?e*Math.sin(s)*t/n:0,-e*Math.cos(s))};function Pd(i){let t=i.mc,e=[],n=new Ie,s=new Ie;n.add(s);let r=(E,D,R,z=1)=>{let I=new ve(D,zd(i,R));return I.renderOrder=z,E.add(I),I},o=(E,D,R,z)=>{let I=new Ie;for(let[F,O,U]of z)for(let q of[F].flat())r(I,q,O,U);return s.add(I),e.push({id:E,g:I,rozsun:D,r:R}),I},a={mcap:t.porcelana},c=.515;o("rogowka",43,5.8,[[An([...vr(7.8,4.75,0,.845,26),...vr(7.1,4.73,.862,0,26)],0,2*re,90),{mcap:t.porcelana,barwa:"#A9D8EA",krycie:.62,szklo:1},9]]),o("teczowka",34.5,6,[[An([[6.05,8.15],[5.2,8.62],[3.4,8.95],[2.2,9.05],[1.85,8.9],[1.95,8.62],[3.3,8.45],[5.2,8.1],[6.05,7.85]],0,2*re,120),{...a,barwa:"#C9789C",wzor:1,jasnosc:1.08}]]),o("rzeskowe",25.5,9.9,[[An([[7.5,8.1],[8.7,6.75],[9.6,5.35],[10.22,3.85],[9.92,3.75],[9.1,5.05],[8.2,6.05],[7.1,6.75],[6.6,7.4],[6.85,8]],0,2*re,288,(E,D)=>D[0]<8.4&&D[1]<7.6?Math.pow(Math.max(0,Math.sin(E*36)),.7)*.9*Math.min(1,(8.7-D[0])/1.4):0),{...a,barwa:"#B9638A",jasnosc:1.06,wzor:2}]]);let f=[...Array.from({length:19},(E,D)=>{let R=D/18*re/2;return[4.7*Math.sin(R),7.05+1.65*Math.pow(Math.cos(R),.9)]}),...Array.from({length:18},(E,D)=>{let R=re/2-(D+1)/18*re/2;return[4.7*Math.sin(R),7.05-2.35*Math.pow(Math.cos(R),.85)]})],d=o("soczewka",12.5,4.9,[[An(f,0,2*re,90),{mcap:t.porcelana,barwa:"#C3D8F2",krycie:.8,szklo:1},8]]);{let E=[];for(let z=0;z<108;z++){let I=z/108*2*re+z%3*.008,F=4.6,O=6.75,U=7.05+[.34,0,-.34][z%3];E.push(F*Math.cos(I),F*Math.sin(I),U,O*Math.cos(I),O*Math.sin(I),7+[.25,0,-.35][z%3])}let D=new xe;D.setAttribute("position",new Yt(new Float32Array(E),3));let R=new js(D,new ls({color:kd("#9F8CC8"),transparent:!0,opacity:.8}));R.renderOrder=7,d.add(R)}let m=[...vr(10.3,0,.62,re,46),[0,4.35],...Array.from({length:12},(E,D)=>{let R=(D+1)/12;return[5.6*Math.sin(R*re/2),7-2.65*Math.cos(R*re/2)]})];o("szkliste",2,10.3,[[An(m,0,2*re,96),{mcap:t.porcelana,barwa:"#CFE4F1",krycie:.3,szklo:1},7]]);let g=o("siatkowka",-11.5,10.8,[[Fc(10.78,10.38,1.02),{mcap:t.ametyst,barwa:"#ffffff",jasnosc:1.16,wnetrze:.82}]]);o("naczyniowka",-23.5,11.2,[[Fc(11.2,10.82,.98),{...a,barwa:"#A34B70",wzor:3}]]),o("twardowka",-35.5,12,[[Fc(12,11.24,c),{...a,barwa:"#FFFFFF"}]]);let b=1.75,y=-.75,u=new Ie,x=new Ie;r(u,An([[0,0],[1.5,0],[1.5,-14.9],[1.42,-15],[0,-15]],0,2*re,48),{mcap:t.zloto,barwa:"#fff",wzor:4}),r(u,An([[1.62,-.5],[2.3,-.9],[2.3,-11.4],[2.2,-11.55],[1.62,-11.55]],0,2*re,48),{...a,barwa:"#FBF6FF"}),u.position.set(b*1.06,y*1.06,-11),u.rotation.set(-.07,-.16,0),x.add(u),s.add(x),e.push({id:"nerw",g:x,rozsun:-43,r:2.3});let S=(E,D,R,z,I=.1)=>{let F=r(g,An([[0,I],[R*.82,I],[R,0],[0,0]],0,2*re,40),z);return F.position.copy(Rd(E,D,10.36)),F.lookAt(0,0,0),F};S(b,y,.95,{mcap:t.zloto,barwa:"#FFF3D6"}),S(-1.9,.8,1.35,{...a,barwa:"#F2CF62"},.05),S(-1.9,.8,.38,{...a,barwa:"#8A4B22"},.09);let M=Math.atan2(y,b),_=(E,D)=>{let R=Math.cos(M+re),z=Math.sin(M+re);return[b+E*R-D*z,y+E*z+D*R]},v=(E,D,R,z)=>{let I=E.map(([Y,nt])=>Rd(..._(Y,nt))),F=new hs(I),O=46,U=new Js(F,O,1,6),q=U.attributes.position,j=U.attributes.normal,it=new H;for(let Y=0;Y<=O;Y++){F.getPointAt(Y/O,it);let nt=D+(R-D)*Y/O;for(let mt=0;mt<=6;mt++){let G=Y*7+mt;q.setXYZ(G,it.x+j.getX(G)*nt,it.y+j.getY(G)*nt,it.z+j.getZ(G)*nt)}}r(g,U,{...a,barwa:z,wnetrze:.95},2)};for(let[E,D,R]of[[1,"#C8324F",0],[1,"#5B4FB4",.42]])for(let z of[1,-1])v([[0,.2*z],[.35+R,1.6*z],[1.7+R,(3.5+R)*z],[4.6,(4.5+R)*z],[8,(4.1+R)*z],[11,(3.2+R)*z]],.17,.06,D),v([[1.7+R,(3.5+R)*z],[3.4,(5.6+R)*z],[6.4,(7.4+R)*z],[9.5,(8.4+R)*z]],.11,.045,D),v([[4.6,(4.5+R)*z],[5.6,(3.3+R*.6)*z],[6,(2+R*.6)*z]],.07,.03,D),v([[2.6+R,(3.95+R)*z],[3.2+R,2.7*z],[3.35+R*.5,1.7*z]],.06,.03,D),v([[0,.2*z],[-.9-R,1.5*z],[-3-R,(3.2+R)*z],[-6,(5.2+R)*z],[-9,(6.6+R)*z]],.14,.05,D),v([[-3-R,(3.2+R)*z],[-5.4,(2.5+R)*z],[-8.4,(2.3+R)*z]],.09,.04,D);let p=new ve(An([[0,-62],[.055,-62],[.055,58],[0,58]],0,2*re,8),zd(i,{...a,barwa:"#A995D6"}));p.renderOrder=0,n.add(p);let w=e.map(E=>{let D=new ve(new Pi(1,1),new Me({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float k; varying vec2 u; void main(){ float r = length(u); gl_FragColor = vec4(.27, .17, .50, .24 * k * pow(max(0., 1. - r), 1.7)); }"}));return D.rotation.x=-re/2,D.renderOrder=-1,i.sc.add(D),D});i.sc.add(n);let L={G:n,W:e,os:p,pion:!1,SR:{rogowka:11,teczowka:8.5,rzeskowe:6.2,soczewka:6.6,szkliste:0,siatkowka:-4,naczyniowka:-4,twardowka:-3,nerw:-18},uloz(E){L.pion=E,n.rotation.set(E?-re/2:0,E?0:re/2,0),s.rotation.z=E?2.05:0,w.forEach(D=>D.visible=!E)},krawedz(E,D,R=Uc){let z=new H(E*Math.sin(D)*Math.cos(R),E*Math.sin(D)*Math.sin(R),E*Math.cos(D));return n.updateMatrixWorld(!0),s.localToWorld(z),[z.x,-z.z,z.y]},miejsce(E,D){let R=L.SR[E.id]+E.g.position.z;return L.pion?[E.r*D,0,R]:[R,0,E.r*D]},rozloz(E){for(let[D,R]of e.entries()){R.g.position.z=R.rozsun*E;let z=w[D],I=L.SR[R.id]+R.g.position.z,F=["rogowka","teczowka","soczewka","rzeskowe"].includes(R.id)?.55:1.25;z.position.set(I,-17,1.5),z.scale.set((R.id==="nerw"?17:R.r*2*F)+5,R.r*2.1+4,1),z.material.uniforms.k.value=.35+.65*E}p.material.uniforms.kr.value=E,p.visible=E>.06,p.material.transparent=!0,i.odrysuj()}};return L.uloz(!1),L}var wr={rogowka:["Rog\xF3wka","cornea","b\u0142ona w\u0142\xF3knista, cz\u0119\u015B\u0107 przednia",["przezroczysta, wprawiona w tward\xF3wk\u0119 jak szkie\u0142ko zegarka","po\u015Brodku ok. 0,6 mm, na obwodzie 1 mm","\u0142amie \u015Bwiat\u0142o mocniej ni\u017C soczewka","nie ma w\u0142asnych naczy\u0144, jest obficie unerwiona"],"509\u2013512"],teczowka:["T\u0119cz\xF3wka","iris","b\u0142ona naczyniowa",["po\u015Brodku otw\xF3r \u2013 \u017Arenica"],"515\u2013524"],rzeskowe:["Cia\u0142o rz\u0119skowe","corpus ciliare","b\u0142ona naczyniowa",["wyrostki rz\u0119skowe tworz\u0105 wieniec rz\u0119skowy","zawiera mi\u0119sie\u0144 rz\u0119skowy"],"515\u2013524"],soczewka:["Soczewka","lens","zawarto\u015B\u0107 ga\u0142ki",["torebka, kora i j\u0105dro","zawieszona na w\u0142\xF3knach obw\xF3dki rz\u0119skowej"],"544\u2013551"],szkliste:["Cia\u0142o szkliste","corpus vitreum","zawarto\u015B\u0107 ga\u0142ki",["z przodu ma d\xF3\u0142, w kt\xF3rym le\u017Cy soczewka"],"551\u2013557"],siatkowka:["Siatk\xF3wka","retina","b\u0142ona wewn\u0119trzna, nerwowa",["w\u0142\xF3kna nerwu wzrokowego i elementy \u015Bwiat\u0142oczu\u0142e \u2013 czopki i pr\u0119ciki","plamka \u017C\xF3\u0142ta z do\u0142kiem \u015Brodkowym","tarcza nerwu wzrokowego"],"509, 524\u2013541"],naczyniowka:["Naczyni\xF3wka","choroidea","b\u0142ona naczyniowa",["\u015Brodkowa warstwa \u015Bciany: naczynia i barwnik"],"515\u2013520"],twardowka:["Tward\xF3wka","sclera","b\u0142ona w\u0142\xF3knista, cz\u0119\u015B\u0107 tylna",["nieprzezroczysta, bia\u0142a, kszta\u0142t kuli o \u015Brednicy ok. 24 mm","przyczepiaj\u0105 si\u0119 do niej mi\u0119\u015Bnie ga\u0142ki"],"509, 512\u2013514"],nerw:["Nerw wzrokowy","nervus opticus","droga do m\xF3zgowia",["\u0142\u0105czy ga\u0142k\u0119 oczn\u0105 z m\xF3zgiem"],"507"]},Oc=wr,Id=[["blona-w","b\u0142ona w\u0142\xF3knista","tunica fibrosa",11.62,1.33],["blona-n","b\u0142ona naczyniowa","tunica vasculosa",11,1.4],["blona-s","b\u0142ona nerwowa","tunica interna",10.56,1.47]],dx=[["oko","Oko"],["ucho","Ucho"],["wech","W\u0119ch"],["kubek","Smak"],["skora","Sk\xF3ra"]],Bc="http://www.w3.org/2000/svg";async function Ld(i,{dane:t,motyw:e="dzien",wroc:n,uklad:s}){let r=$("div",{class:"warstwa scena-"+e}),o=$("div",{class:"warstwa plotno-host"}),a=e[0];r.append($("div",{class:"podloga podloga-oka"}),o),i.append(r);let[c,l,h,f]=await Promise.all(["porcelana","zloto","ametyst","miesien"].map(R=>xs(`${t}matcap/${R}-${a}.webp`))),d=new di(o,{motyw:e,mc:{porcelana:c,zloto:l,ametyst:h,miesien:f}}),m=Pd(d);d.kam.near=1;let g={k:1,wyb:null};d.kMin=1;let b=()=>d.w<700||d.h>d.w*1.15,y={az:31,el:17},u=$("div",{class:"podpisy"}),x=document.createElementNS(Bc,"svg");u.append(x),r.append(u);let S={},M=["rogowka","teczowka","rzeskowe","soczewka","szkliste","siatkowka","naczyniowka","twardowka","nerw"];for(let R of M){let z=$("button",{class:"podpis warstwa-oka",onclick:()=>w(g.wyb===R?null:R)},$("span",{},Oc[R][0].toLowerCase()),$("i",{lang:"la"},Oc[R][1])),I=document.createElementNS(Bc,"g");I.setAttribute("class","odn okolica"),I.innerHTML='<path class="t"/><path/><circle r="4"/>',x.append(I),u.append(z),S[R]={b:z,g:I}}function _(){let R=m.pion,z=g.k>.45;M.forEach((I,F)=>{let O=m.W.find(G=>G.id===I),U=F%2===0,q=d.rzut(...m.miejsce(O,R?U||g.wyb&&d.w>=700?-1:1:U?1:-1)),j=S[I],it=z&&(!g.wyb||g.wyb===I);if(j.b.classList.toggle("poza",!it),j.g.classList.toggle("poza",!it),!it)return;let Y=j.b.offsetWidth,nt=j.b.offsetHeight,mt;if(R){let G=d.w<700?10:60,ot=U||g.wyb&&d.w>=700,dt=ot?G:d.w-G-Y;j.b.style.transform=`translate(${Math.round(dt)}px, ${Math.round(q[1]-nt/2)}px)`,j.b.style.textAlign=ot?"left":"right",mt=`M${ot?dt+Y+5:dt-5} ${q[1].toFixed(1)}H${q[0].toFixed(1)}`}else{let G=d.h*(U?.2:.785),ot=Math.max(10,Math.min(d.w-Y-10-(g.wyb?340:0),q[0]-Y/2));j.b.style.textAlign="",j.b.style.transform=`translate(${Math.round(ot)}px, ${Math.round(U?G-nt:G)}px)`,mt=`M${q[0].toFixed(1)} ${U?G+4:G-3}V${q[1].toFixed(1)}`}for(let G of j.g.children)G.tagName==="path"?G.setAttribute("d",mt):(G.setAttribute("cx",q[0].toFixed(1)),G.setAttribute("cy",q[1].toFixed(1)))})}for(let[R,z,I]of Id){let F=$("div",{class:"podpis warstwa-oka blona "+R},$("span",{},z),$("i",{lang:"la"},I)),O=document.createElementNS(Bc,"g");O.setAttribute("class","odn okolica"),O.innerHTML='<path class="t"/><path/><circle r="4"/>',x.append(O),u.append(F),S[R]={b:F,g:O}}function v(){let R=g.k<.12;Id.forEach(([z,,,I,F],O)=>{let U=S[z];if(U.b.classList.toggle("poza",!R),U.g.classList.toggle("poza",!R),!R)return;let q=d.rzut(...m.krawedz(I,F)),j=U.b.offsetWidth,it=U.b.offsetHeight,Y="";if(m.pion){U.b.style.textAlign="left",U.b.style.transform=`translate(${d.w<700?22:84}px, ${Math.round(d.h*(d.w<700?.715:.74)+O*(it+6))}px)`,U.g.classList.add("poza");return}else{let nt=d.w*.775,mt=d.h*(.735-.092*O);U.b.style.textAlign="left",U.b.style.transform=`translate(${Math.round(nt)}px, ${Math.round(mt-it/2)}px)`,Y=`M${nt-7} ${mt}H${nt-26}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`}for(let nt of U.g.children)nt.tagName==="path"?nt.setAttribute("d",Y):(nt.setAttribute("cx",q[0].toFixed(1)),nt.setAttribute("cy",q[1].toFixed(1)))})}d.sluch.push(_,v);let p=$("aside",{class:"karta mleko"});function w(R){g.wyb=R;for(let q of m.W)q.g.traverse(j=>{if(j.material&&j.material.uniforms){let it=R&&q.id!==R;j.material.uniforms.zgas.value=it?1:0,j.material.transparent=it||j.material.userData.szklo,j.material.depthWrite=!it&&!j.material.userData.szklo}else j.material&&(j.material.opacity=R&&q.id!==R?.15:.8)});let z=R&&d.w>=700&&!m.pion?-.13:0,I=d.prz.x,F=d.prz.y,O=R&&d.w<700?Math.max(0,Math.min(.5,F+(d.rzut(...m.miejsce(m.W.find(q=>q.id===R),0))[1]-d.h*.36)/d.h)):0,U=performance.now();if(d.anim.add(q=>{let j=Math.min(1,(q-U)/600),it=j*j*(3-2*j);return d.prz.x=I+(z-I)*it,d.prz.y=F+(O-F)*it,j<1}),R){let q=Oc[R];p.replaceChildren($("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>w(null)},ue("zamknij")),$("h2",{},q[0]),$("p",{class:"la",lang:"la"},q[1]),$("div",{class:"tresc"},$("p",{class:"opis"},q[2][0].toUpperCase()+q[2].slice(1)),$("ul",{class:"kropy"},q[3].map(j=>$("li",{},j))),$("p",{class:"zrodlo"},"Bochenek, s. "+q[4]))),p.classList.add("jest")}else p.classList.remove("jest");d.odrysuj()}let L=$("input",{type:"range",min:0,max:1e3,value:1e3,"aria-label":"Roz\u0142\xF3\u017C ga\u0142k\u0119 oczn\u0105",oninput:()=>E(L.value/1e3)});function E(R){g.k=R,L.value=R*1e3,L.style.setProperty("--k",R);let z=R*R*(3-2*R),I=b();m.uloz(I),m.rozloz(z);let F=I?Math.max(.62*d.h/d.w*1.05,1):Math.max(1,1.6*d.h/d.w),O=24*d.h/(.3527*d.w*(d.w<700?.74:.58));d.k.d=I?O+((d.w<700?455:405)-O)*z:(128+112*z)*F,I?Object.assign(d.k,{cx:0,cy:0,cz:d.w<700?-4+5*z:-4.5-.5*z}):Object.assign(d.k,{cx:-3.2-1.2*z,cy:0,cz:-.4}),d.odrysuj()}let D=()=>{Object.assign(d.k,b()?{az:0,el:24}:y),E(g.k)};return new ResizeObserver(()=>{o.offsetWidth&&D()}).observe(o),_s(d,o,{klik:(R,z)=>{let I=null;for(let F of m.W){let O=d.rzut(...m.miejsce(F,0)),U=F.r/d.mmPx,q=Math.hypot((O[0]-R)*(m.pion?1:1.6),(O[1]-z)*(m.pion?1.6:1));q<Math.max(U,24)&&(!I||q/U<I[0])&&(I=[q/U,F.id])}w(I&&g.k>.45?I[1]:null)},dMin:90,dMax:900}),r.append($("header",{class:"gora"},$("button",{class:"guzik sam szklo","aria-label":"Wr\xF3\u0107",onclick:n},ue("wroc")),$("div",{class:"tryby szklo",role:"tablist"},$("button",{role:"tab","aria-selected":"false",onclick:s},"Uk\u0142ad nerwowy"),$("button",{role:"tab","aria-selected":"true"},"Zmys\u0142y")),$("span",{class:"rozporka"}),$("nav",{class:"zmysly","aria-label":"Zmys\u0142y"},dx.map(([R,z],I)=>$("button",{"aria-current":I?null:"page","aria-label":z},$("i",{class:"medal m-"+R}),$("span",{},z))))),$("div",{class:"rozkladanie"},$("span",{},"z\u0142o\u017Cona"),L,$("span",{},"roz\u0142o\u017Cona")),p),D(),{el:r,S:d,O:m,wybierz:w,rozloz:E}}var Dd=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l").replace(/Ł/g,"l").toLowerCase(),fx=i=>i[0].toUpperCase()+i.slice(1),Nd=(i,t)=>`<svg class="znak" viewBox="0 0 26 26"><circle cx="13" cy="13" r="8" fill="${i}" stroke="${t}" stroke-width="1.4"/><circle cx="10.4" cy="10" r="2.4" fill="#fff" opacity=".75"/></svg>`,px='<svg class="znak" viewBox="0 0 26 26"><path d="M3 18C9 18 10 8 23 8" fill="none" stroke="#9A640F" stroke-width="5" stroke-linecap="round"/><path d="M3 18C9 18 10 8 23 8" fill="none" stroke="#F1BE4C" stroke-width="3" stroke-linecap="round"/></svg>';function Fd(i,{pozycje:t,wybierz:e}){let n=$("input",{type:"search",placeholder:"Polska albo \u0142aci\u0144ska nazwa","aria-label":"Szukaj",autocomplete:"off",spellcheck:"false",enterkeyhint:"search"}),s=$("div",{class:"wyniki"}),r=$("div",{class:"okno-szukania mleko",role:"dialog","aria-label":"Szukaj"},$("div",{class:"pole-szukania"},ue("szukaj"),n,$("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>h()},ue("zamknij"))),s),o=$("div",{class:"warstwa zaslona",hidden:!0,onclick:f=>f.target===o&&h()},r);i.append(o);let a=null,c=f=>$("button",{class:"wynik",html:f.rodzaj==="nerw"?px:f.rodzaj==="mozg"?Nd(f.kolor||"#A98BDD","#5B3C92"):f.rodzaj==="oko"?Nd("#F2ECF9","#8E7BB5"):"",onclick:()=>{h(),e(f)}},f.rodzaj==="okolica"?ue("postac"):f.rodzaj==="schemat"?ue("schemat"):null,$("span",{},fx(f.pl),f.la?$("i",{lang:"la"},f.la):null));function l(){let f=Dd(n.value.trim()),d=[];if(f){let m=f.split(/\s+/),g=[];for(let b of a){let y=b.k||(b.k=Dd(b.pl+" "+(b.la||"")));m.every(u=>y.includes(u))&&g.push([(y.startsWith(f)?0:m.every(u=>(" "+y).includes(" "+u))?1:2)*100+(b.waga||0)*10+y.length*.05,b])}g.sort((b,y)=>b[0]-y[0]),g.length||d.push($("p",{class:"nic-nie-ma"},"Nie ma takiej nazwy w atlasie. Spr\xF3buj samego pocz\u0105tku s\u0142owa, np. \u201Epromien\u201D.")),d.push(...g.slice(0,40).map(b=>c(b[1])))}else for(let[m,g]of[["Okolice","okolica"],["Schematy","schemat"]])d.push($("h3",{},m),...a.filter(b=>b.rodzaj===g).map(c));s.replaceChildren(...d),s.scrollTop=0}n.addEventListener("input",l),o.addEventListener("keydown",f=>{f.key==="Escape"&&h(),f.key==="Enter"&&f.target===n&&s.querySelector(".wynik")?.click()});let h=()=>{o.classList.remove("jest"),setTimeout(()=>{o.hidden=!0},220)};return{el:o,otworz(){a||(a=t()),i.append(o),o.hidden=!1,n.value="",l(),o.getBoundingClientRect(),o.classList.add("jest"),innerWidth>=700&&n.focus()},zamknij:h,wpisz(f){n.value=f,l()}}}var Bi=84,Mr=6,Ud=i=>{let t=[0];for(let e=1;e<i.length;e++){let n=0;for(let s=0;s<i[e].length;s++)n+=(i[e][s]-i[e-1][s])**2;t.push(t[e-1]+Math.sqrt(n))}return t},Od=(i,t,e)=>{let n=0,s=t.length-1;for(;s-n>1;){let o=n+s>>1;t[o]<=e?n=o:s=o}let r=Math.min(1,Math.max(0,(e-t[n])/(t[s]-t[n]||1)));return i[n].map((o,a)=>o+(i[s][a]-o)*r)};function Bd(i,t,e){let n=t.length*Bi*(Mr+1),s=p=>new Float32Array(n*p),r=s(3),o=s(3),a=s(2),c=s(2),l=s(4),h=s(3),f=s(3),d=s(3),m=[],g=0,b=new H,y=new H,u=new H,x=(p,w)=>{let L=p.length-1,E=w*L,D=Math.min(L-1,Math.floor(E));return p[D]+(p[D+1]-p[D])*(E-D)};for(let p of t){let w=Ud(p.P3),L=w[w.length-1],E=Ud(p.P2),D=E[E.length-1],R=[],z=[];for(let O=0;O<Bi;O++){let U=O/(Bi-1);R.push(new H(...Od(p.P3,w,x(p.w3,U)*L))),z.push(Od(p.P2,E,x(p.w2,U)*D))}let I=null,F=[p.ton.g,p.ton.b,p.ton.j].map(O=>{let U=new Vt(O).convertLinearToSRGB();return[U.r,U.g,U.b]});for(let O=0;O<Bi;O++){b.copy(R[Math.min(Bi-1,O+1)]).sub(R[Math.max(0,O-1)]),b.lengthSq()<1e-6&&b.set(0,0,-1),b.normalize(),I?y.copy(I):y.set(Math.abs(b.x)>.8?0:1,0,Math.abs(b.x)>.8?1:0),y.addScaledVector(b,-y.dot(b)).normalize(),I=y.clone(),u.crossVectors(b,y);let U=z[Math.max(0,O-1)],q=z[Math.min(Bi-1,O+1)],j=Math.hypot(q[0]-U[0],q[1]-U[1])||1,it=-(q[1]-U[1])/j,Y=(q[0]-U[0])/j,nt=p.przes,mt=R[O].x+(y.x*Math.cos(nt[0])+u.x*Math.sin(nt[0]))*nt[1],G=R[O].y+(y.y*Math.cos(nt[0])+u.y*Math.sin(nt[0]))*nt[1],ot=R[O].z+(y.z*Math.cos(nt[0])+u.z*Math.sin(nt[0]))*nt[1];for(let dt=0;dt<=Mr;dt++){let ct=dt/Mr*Math.PI*2,at=Math.cos(ct),bt=Math.sin(ct);if(r.set([mt,G,ot],g*3),o.set([y.x*at+u.x*bt,y.y*at+u.y*bt,y.z*at+u.z*bt],g*3),a.set(z[O],g*2),c.set([it,Y],g*2),l.set([p.r3,p.r2,ct,p.war*100+p.nr],g*4),h.set(F[0],g*3),f.set(F[1],g*3),d.set(F[2],g*3),O<Bi-1&&dt<Mr){let Wt=g,St=g+Mr+1;m.push(Wt,Wt+1,St,Wt+1,St+1,St)}g++}}}let S=new xe;for(let[p,w,L]of[["position",r,3],["nn",o,3],["c2",a,2],["n2",c,2],["rr",l,4],["kg",h,3],["kb",f,3],["kj",d,3]])S.setAttribute(p,new Yt(w,L));S.setIndex(m);let M=new Me({side:2,uniforms:{...i.wsp,zloto:{value:i.mc.zloto},k:{value:0},ek:{value:new kt(i.w,i.h)},plan:{value:new H(1,0,0)}},vertexShader:`attribute vec3 nn, kg, kb, kj; attribute vec2 c2, n2; attribute vec4 rr; uniform float k, pxMm; uniform vec2 ek, rozm; uniform vec3 plan; varying vec3 vN, a1, a2, a3; varying float vB, vQ;
      void main(){ float op = fract(rr.w * .0731) * .28, q = clamp((k - op) / .72, 0., 1.); q = q * q * q * (q * (q * 6. - 15.) + 10.); vec4 p = modelViewMatrix * vec4(position, 1.); vec4 c = projectionMatrix * p; vec2 a = c.xy / c.w; float px = -p.z * pxMm * (rozm.x / ek.x); float r3 = max(rr.x / px, .8); vec3 n = normalize(normalMatrix * nn);
        vec2 s = plan.yz + c2 * plan.x, b = vec2(s.x / ek.x * 2. - 1., 1. - s.y / ek.y * 2.); float cs = cos(rr.z), sn = sin(rr.z); vec3 m = vec3(n2.x * cs, -n2.y * cs, sn); vN = normalize(mix(n, m, q)); vB = cs; vQ = q; a1 = kg; a2 = kb; a3 = kj;
        float r = mix(r3, rr.y * plan.x, q); vec2 o = mix(a, b, q) + vN.xy * r * 2. / ek; float z2 = .3 - rr.w * .0009 - (sn > 0. ? .0003 : 0.); gl_Position = vec4(o, mix(c.z / c.w - vN.z * .0006, z2, smoothstep(.1, .5, q)), 1.); }`,fragmentShader:"uniform sampler2D zloto; varying vec3 vN, a1, a2, a3; varying float vB, vQ; void main(){ vec3 n = normalize(vN); vec3 z = texture2D(zloto, n.xy * .49 + .5).rgb; z *= mix(1., .62, pow(1. - abs(n.z), 2.4)); float b = abs(vB); vec3 s = mix(a1, a2, smoothstep(.68, .84, b)); s = mix(s, a3, .8 * (1. - smoothstep(.16, .30, abs(vB + .24)))); gl_FragColor = vec4(mix(z, s, smoothstep(.35, .95, vQ)), 1.); }"}),_=new ve(S,M);_.frustumCulled=!1,_.renderOrder=30,i.root.add(_);let v=()=>{let p=e.getScreenCTM(),w=i.el.getBoundingClientRect();p&&M.uniforms.plan.value.set(p.a,p.e-w.left,p.f-w.top),M.uniforms.ek.value.set(i.w,i.h)};return{s:_,m:M,ustaw(p){v(),M.uniforms.k.value=p,i.odrysuj()},usun(){i.root.remove(_),S.dispose(),M.dispose(),i.odrysuj()}}}var mx={C5:1490,C6:1473,C7:1458,C8:1448,Th1:1435},Vd={pg:"sr-pien-g",ps:"sr-pien-s",pd:"sr-pien-d",pgp:"sr-cz-pg",psp:"sr-cz-ps",pdp:"sr-cz-pd",pgt:"sr-cz-tg",pst:"sr-cz-ts",pdt:"sr-cz-td",pt:"sr-pecz-t",ms:"n-mskorny",po:"n-posrodkowy",prom:"n-promieniowy",pach:"n-pachowy",lok:"n-lokciowy",skp:"n-sk-prz-przed",skr:"n-sk-prz-ram",nadl:"n-nadlop",podob:"n-podobojcz",grzb:"n-grzb-lop",dlugi:"n-piers-dl",pb:"n-piers-b",pp:"n-piers-p",podl:"n-podlop-g",pgrz:"n-piers-grzb"},Gd=i=>getComputedStyle(document.documentElement).getPropertyValue(i).trim(),gx={z1:"#FFF6D8",z2:"#FFE9AE",z3:"#FBD58C",z4:"#ECB56C",z5:"#DDA270"};function yx(i){let t=new On({classList:{toggle(){}}},{szer:5.4,przerwa:.3,odcinki:Cc(),nici:Ec()}),e=[],n=o=>i.e.find(a=>a.i===o&&a.s==="L"&&!a.gal),s=o=>i.e.find(a=>a.i==="sr-korzenie"&&a.s==="L"&&Math.abs(i.P[a.o*3+2]-mx[o])<4&&i.P[a.o*3]<20),r=o=>Array.from({length:o.n},(a,c)=>[i.P[(o.o+c)*3],i.P[(o.o+c)*3+1],i.P[(o.o+c)*3+2]]);return t.o.nici.forEach((o,a)=>{let c=[],l=[0],h=[0],f=()=>{let y=0;for(let u=1;u<c.length;u++)y+=Math.hypot(c[u][0]-c[u-1][0],c[u][1]-c[u-1][1],c[u][2]-c[u-1][2]);return y},d=2;o.droga.forEach((y,u)=>{let x=u===0?s(o.korzen):Vd[y]&&n(Vd[y]);if(!x)return;let S=r(x);if(u===o.droga.length-1){let M=0,_=1;for(;_<S.length&&M<330;)M+=Math.hypot(S[_][0]-S[_-1][0],S[_][1]-S[_-1][1],S[_][2]-S[_-1][2]),_++;S=S.slice(0,_)}if(c.length>2){let M=1e9,_=c.length-1;for(let v=Math.max(1,c.length-30);v<c.length;v++){let p=Math.hypot(c[v][0]-S[0][0],c[v][1]-S[0][1],c[v][2]-S[0][2]);p<M&&(M=p,_=v)}M<40&&(c.length=_,l[l.length-1]=f())}c.push(...S),d=Math.max(1.2,x.r[0]),u<o.droga.length-1&&(l.push(f()),h.push(o.S[o.znacz[y][1]]/o.dl))});for(let y=0;y<4;y++)for(let u=1;u<c.length-1;u++)c[u]=c[u].map((x,S)=>(c[u-1][S]+2*x+c[u+1][S])/4);let m=f();for(let y=0;y<l.length;y++)l[y]/=m;l.push(1),h.push(1);let g=o.cel,b=t.o.nici.filter(y=>y.cel===g).length;e.push({P3:c,w3:l,P2:o.P,w2:h,r3:.82,r2:(5.4+.5)/2,przes:[a*2.39996,1.35*Math.sqrt((a%b+.4)/b)],ton:{g:Gd("--"+o.ton),b:Gd("--"+o.ton+"b"),j:gx[o.ton]},war:o.war||0,nr:a})}),e}var Ya=(i,t,e)=>Bd(i,yx(t),e);async function Hd(i,{dane:t="dane/",motyw:e="dzien"}={}){let n={},s={E:n},r=null,o=!1,a=matchMedia("(prefers-reduced-motion: reduce)").matches,c=(M,_=!0)=>{let v=n[M];v&&(v.el.style.visibility=_?"":"hidden")};async function l(M,_){if(r===M){_&&_(n[M]);return}let v=r;r=M,n[M]||await h(M);let p=n[M].el;i.append(p),c(M),p.style.transition="none",p.style.opacity=0,_&&_(n[M]),p.getBoundingClientRect(),p.style.transition="opacity .32s",p.style.opacity=1,setTimeout(()=>{v&&r===M&&c(v,!1)},340),location.hash=M}async function h(M){let _=()=>l("postac"),v={dane:t,motyw:e,wroc:_,szukaj:()=>y.otworz(),naPostaci:p=>b(M,p)};M==="postac"&&(n.postac=await ud(i,{...v,schemat:g,zmysly:()=>l("oko"),mozg:()=>l("mozgowie"),wroc:()=>{}})),M==="splot"&&(n.splot=gd(i,v)),M==="vii"&&(n.vii=xd(i,v)),M==="droga"&&(n.droga=Ad(i,v)),M==="spis"&&(n.spis=Td(i,{...v,otworz:p=>l(p)})),M==="mozgowie"&&(n.mozgowie=await Ed(i,{...v,droga:()=>l("droga")})),M==="oko"&&(n.oko=await Ld(i,{...v,uklad:()=>l("postac")}))}let f=M=>new Promise(_=>setTimeout(_,M)),d={ms:"n-mskorny",pach:"n-pachowy",prom:"n-promieniowy",po:"n-posrodkowy",lok:"n-lokciowy",skp:"n-sk-prz-przed",skr:"n-sk-prz-ram",grzb:"n-grzb-lop",podob:"n-podobojcz",nadl:"n-nadlop",dlugi:"n-piers-dl",pb:"n-piers-b",pp:"n-piers-p",podl:"n-podlop-g",pgrz:"n-piers-grzb"},m=(M,_,v)=>new Promise(p=>{let w=performance.now(),L=E=>{let D=Math.min(1,(E-w)/_);return v(D),D>=1&&p(),D<1};M.anim.add(L),M.odrysuj()});async function g(M,_){if(M!=="splot"||a){await l(M==="splot"?"splot":M,D=>M==="splot"&&_&&setTimeout(()=>D.pokaz("cel",_),60));return}if(o)return;o=!0;let v=n.postac,p=v.S;n.splot||await h("splot"),c("splot",!1),await v.doRozwiniecia();let w=Ya(p,v.D,n.splot.svg);w.ustaw(0),v.znikaj(!0),await m(p,2100,E=>{v.cialo(1-Math.min(1,E*2.2)),w.ustaw(E)});let L=n.splot.el;i.append(L),n.splot.pokaz(null),L.style.transition="none",L.style.opacity=0,c("splot"),L.getBoundingClientRect(),L.style.transition="opacity .3s",L.style.opacity=1,await f(330),c("postac",!1),w.usun(),r="splot",location.hash="splot",o=!1,_&&n.splot.pokaz("cel",_)}async function b(M,_){if(M!=="splot"||a||!n.postac){await l("postac",E=>{M==="vii"?(E.okolica("glowa",0),E.wybierz("n7",{lot:!1})):_&&d[_]&&(E.okolica("splot-ramienny",0),E.wybierz(d[_],{lot:!1}))});return}if(o)return;o=!0;let v=n.postac,p=v.S;n.splot.pokaz(null),await f(360),c("postac"),await v.doRozwiniecia(!0);let w=Ya(p,v.D,n.splot.svg);v.znikaj(!0),v.cialo(0),w.ustaw(1),await f(60);let L=n.splot.el;i.insertBefore(v.el,L),L.style.transition="opacity .25s",L.style.opacity=0,await f(260),c("splot",!1),await m(p,1900,E=>{w.ustaw(1-E),v.cialo(Math.max(0,E*2-1))}),w.usun(),v.znikaj(!1),r="postac",location.hash="postac",o=!1,_&&d[_]?v.wybierz(d[_],{lot:!1}):v.napisy()}let y=Fd(i,{pozycje:()=>{let M=[],_=new Set;for(let v in ke)v!=="calosc"&&M.push({rodzaj:"okolica",id:v,pl:ke[v].n,la:ke[v].la,waga:-1});for(let[v,p,w]of[["splot","Splot ramienny","plexus brachialis"],["vii","Nerw twarzowy","nervus facialis"],["droga","Droga korowo-rdzeniowa","tractus corticospinalis"]])M.push({rodzaj:"schemat",id:v,pl:p,la:w,waga:1});if(n.postac){let v=new Set(n.postac.D.e.map(p=>p.i));for(let[p,[w,L,,E]]of Object.entries(n.postac.D.nazwy))_.has(w)||!v.has(p)||(_.add(w),M.push({rodzaj:"nerw",id:p,pl:w,la:L,waga:E-1}))}for(let v in _r)M.push({rodzaj:"mozg",id:v,pl:_r[v][0],la:_r[v][1]});for(let v in wr)M.push({rodzaj:"oko",id:v,pl:wr[v][0],la:wr[v][1],waga:1});return M},wybierz:M=>M.rodzaj==="schemat"?l(M.id):M.rodzaj==="oko"?l("oko",_=>{_.rozloz(1),_.wybierz(M.id)}):M.rodzaj==="mozg"?l("mozgowie",_=>{_.ustaw(M.id[0]==="k"?0:1),_.wybierz(M.id)}):M.id==="mozgowie"?l("mozgowie"):l("postac",_=>M.rodzaj==="okolica"?_.okolica(M.id):_.wybierz(M.id))}),u=null;async function x(M){let _=n.postac,v=_.S;n.splot||await h("splot"),c("splot",!1),u||(await _.doRozwiniecia(!0),u=Ya(v,_.D,n.splot.svg),_.znikaj(!0)),_.cialo(1-Math.min(1,M*2.2)),u.ustaw(M),v.rysuj()}Object.assign(s,{okno:y,pokaz:l,naSchemat:g,naPostac:b,kadrRozwijania:x}),Object.defineProperty(s,"akt",{get:()=>r});let S=location.hash.slice(1);return await l(["splot","vii","droga","spis","mozgowie","oko"].includes(S)?S:"postac"),r==="postac"&&!a&&!new URLSearchParams(location.search).has("bez")&&n.postac.wzrost(),s}var Wd=document.getElementById("atlas"),Vc=Wd.querySelector(".wczytanie"),xx=new URLSearchParams(location.search);Hd(Wd,{dane:"dane/",motyw:xx.get("m")||"dzien"}).then(async i=>{window.A=i,Vc&&(Vc.style.opacity=0,setTimeout(()=>Vc.remove(),450)),i.E.postac&&await i.E.postac.pozniej,await document.fonts.ready,setTimeout(()=>window.gotowe=1,200)});})();
