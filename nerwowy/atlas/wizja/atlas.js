/* Wzorzec atlasu układu nerwowego. three.js (MIT). Modele: patrz dane/LICENCJE.md */
(()=>{var Ch=0,Cl=1,zh=2;var er=1,Rh=2,fs=3,hn=0,je=1,un=2,Ln=0,ci=1,zl=2,Rl=3,kl=4,kh=5;var Ii=100,Ph=101,Ih=102,Lh=103,Dh=104,Nh=200,Fh=201,Uh=202,Oh=203,Pl=204,Il=205,Bh=206,Vh=207,Gh=208,Hh=209,Wh=210,Xh=211,jh=212,qh=213,$h=214,to=0,eo=1,no=2,ns=3,io=4,so=5,is=6,ro=7,Ll=0,Yh=1,Zh=2,Dn=0,Dl=1,Nl=2,Fl=3,Ul=4,Ol=5,Bl=6,Vl=7;var Gl=300,Yn=301,hi=302,nr=303,ir=304,oo=1e3,zn=1001,ao=1002,ce=1003,Vo=1004;var Hl=1005;var Le=1006,Kh=1007;var Li=1008;var rn=1009,Wl=1010,Xl=1011,ps=1012,Go=1013,on=1014,Be=1015,wn=1016,Ho=1017,Wo=1018,Di=1020,jl=35902,ql=35899,$l=1021,Yl=1022,qe=1023,kn=1026,Nn=1027,Zl=1028,Xo=1029,ui=1030,jo=1031;var qo=1033,sr=33776,rr=33777,or=33778,ar=33779,$o=35840,Yo=35841,Zo=35842,Ko=35843,Jo=36196,Qo=37492,ta=37496,ea=37488,na=37489,lr=37490,ia=37491,sa=37808,ra=37809,oa=37810,aa=37811,la=37812,ca=37813,ha=37814,ua=37815,da=37816,fa=37817,pa=37818,ma=37819,ga=37820,ya=37821,xa=36492,_a=36494,va=36495,wa=36283,Ma=36284,cr=36285,ba=36286;var Ns=2300,lo=2301,Kr=2302,Ml=2303,bl=2400,Sl=2401,Al=2402;var Jh=3200;var Kl=0,Qh=1,Mn="",nn="srgb",Ci="srgb-linear",Fs="linear",re="srgb";var Jr=7680;var tu=519,eu=512,nu=513,iu=514,Jl=515,su=516,ru=517,Ql=518,tc=519,ou=35044;var ec="300 es",ln=2e3,Us=2001;function $d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Yd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yd.Float16Array=Float16Array);function Zd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function au(){let i=ss("canvas");return i.style.display="block",i}var Zc={},rs=null;function nc(...i){let t="THREE."+i.shift();rs?rs("log",t,...i):console.log(t,...i)}function lu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=lu(i);let t="THREE."+i.shift();if(rs)rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=lu(i);let t="THREE."+i.shift();if(rs)rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Rn(...i){let t=i.join(" ");t in Zc||(Zc[t]=!0,Ut(...i))}function cu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hu={[to]:to,[no]:is,[io]:io,[ns]:so,[eo]:eo,[is]:no,[ro]:ro,[so]:ns},Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ya=Math.PI/180,co=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Kd(i,t){return(i%t+t)%t}function Za(i,t,e){return(1-e)*i+e*t}function Sa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var It=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],y=r[o+2],M=r[o+3];if(f!==M||c!==u||l!==m||h!==y){let d=c*u+l*m+h*y+f*M;d<0&&(u=-u,m=-m,y=-y,M=-M,d=-d);let p=1-a;if(d<.9995){let x=Math.acos(d),b=Math.sin(x);p=Math.sin(p*x)/b,a=Math.sin(a*x)/b,c=c*p+u*a,l=l*p+m*a,h=h*p+y*a,f=f*p+M*a}else{c=c*p+u*a,l=l*p+m*a,h=h*p+y*a,f=f*p+M*a;let x=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=x,l*=x,h*=x,f*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],y=r[o+3];return t[e]=a*y+h*f+c*m-l*u,t[e+1]=c*y+h*u+l*f-a*m,t[e+2]=l*y+h*m+a*u-c*f,t[e+3]=h*y-a*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),m=c(s/2),y=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*m*y,this._y=l*m*f-u*h*y,this._z=l*h*y+u*m*f,this._w=l*h*f-u*m*y;break;case"YXZ":this._x=u*h*f+l*m*y,this._y=l*m*f-u*h*y,this._z=l*h*y-u*m*f,this._w=l*h*f+u*m*y;break;case"ZXY":this._x=u*h*f-l*m*y,this._y=l*m*f+u*h*y,this._z=l*h*y+u*m*f,this._w=l*h*f-u*m*y;break;case"ZYX":this._x=u*h*f-l*m*y,this._y=l*m*f+u*h*y,this._z=l*h*y-u*m*f,this._w=l*h*f+u*m*y;break;case"YZX":this._x=u*h*f+l*m*y,this._y=l*m*f+u*h*y,this._z=l*h*y-u*m*f,this._w=l*h*f-u*m*y;break;case"XZY":this._x=u*h*f-l*m*y,this._y=l*m*f-u*h*y,this._z=l*h*y+u*m*f,this._w=l*h*f+u*m*y;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ka=new U,Kc=new In,Wt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],y=n[8],M=s[0],d=s[3],p=s[6],x=s[1],b=s[4],w=s[7],v=s[2],A=s[5],g=s[8];return r[0]=o*M+a*x+c*v,r[3]=o*d+a*b+c*A,r[6]=o*p+a*w+c*g,r[1]=l*M+h*x+f*v,r[4]=l*d+h*b+f*A,r[7]=l*p+h*w+f*g,r[2]=u*M+m*x+y*v,r[5]=u*d+m*b+y*A,r[8]=u*p+m*w+y*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,m=l*r-o*c,y=e*f+n*u+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/y;return t[0]=f*M,t[1]=(s*l-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=m*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ja.makeScale(t,e)),this}rotate(t){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ja.makeRotation(-t)),this}translate(t,e){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new Wt,Jc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tf(){let i={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mn?Fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ci]:{primaries:t,whitePoint:n,transfer:Fs,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var Qt=tf();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vi,ho=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vi===void 0&&(Vi=ss("canvas")),Vi.width=t.width,Vi.height=t.height;let s=Vi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ss("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ef=0,os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qa(s[o].image)):r.push(Qa(s[o]))}else r=Qa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var nf=0,tl=new U,Xe=class i extends Pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,r=Le,o=Li,a=qe,c=rn,l=i.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=hr(),this.name="",this.source=new os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Gl;Xe.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],y=c[9],M=c[2],d=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(y-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(y+d)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,w=(m+1)/2,v=(p+1)/2,A=(h+u)/4,g=(f+M)/4,_=(y+d)/4;return b>w&&b>v?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=g/n):w>v?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=A/s,r=_/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=g/r,s=_/r),this.set(n,s,r,e),this}let x=Math.sqrt((d-y)*(d-y)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(d-y)/x,this.y=(f-M)/x,this.z=(u-h)/x,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uo=class extends Pn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new os(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},De=class extends uo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Os=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ce,this.minFilter=ce,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fo=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ce,this.minFilter=ce,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,f,u,m,y,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,m,y,M,d)}set(t,e,n,s,r,o,a,c,l,h,f,u,m,y,M,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=y,p[11]=M,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),o=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,y=a*h,M=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+y*l,e[5]=u-M*l,e[9]=-a*c,e[2]=M-u*l,e[6]=y+m*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,y=l*h,M=l*f;e[0]=u+M*a,e[4]=y*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-y,e[6]=M+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,y=l*h,M=l*f;e[0]=u-M*a,e[4]=-o*f,e[8]=y+m*a,e[1]=m+y*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,m=o*f,y=a*h,M=a*f;e[0]=c*h,e[4]=y*l-m,e[8]=u*l+M,e[1]=c*f,e[5]=M*l+u,e[9]=m*l-y,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,m=o*l,y=a*c,M=a*l;e[0]=c*h,e[4]=M-u*f,e[8]=y*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+y,e[10]=u-M*f}else if(t.order==="XZY"){let u=o*c,m=o*l,y=a*c,M=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+M,e[5]=o*h,e[9]=m*f-y,e[2]=y*f-m,e[6]=a*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sf,t,rf)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Jn.crossVectors(n,tn),Jn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Jn.crossVectors(n,tn)),Jn.normalize(),Sr.crossVectors(tn,Jn),s[0]=Jn.x,s[4]=Sr.x,s[8]=tn.x,s[1]=Jn.y,s[5]=Sr.y,s[9]=tn.y,s[2]=Jn.z,s[6]=Sr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],y=n[2],M=n[6],d=n[10],p=n[14],x=n[3],b=n[7],w=n[11],v=n[15],A=s[0],g=s[4],_=s[8],P=s[12],E=s[1],I=s[5],R=s[9],z=s[13],k=s[2],D=s[6],V=s[10],N=s[14],G=s[3],W=s[7],K=s[11],j=s[15];return r[0]=o*A+a*E+c*k+l*G,r[4]=o*g+a*I+c*D+l*W,r[8]=o*_+a*R+c*V+l*K,r[12]=o*P+a*z+c*N+l*j,r[1]=h*A+f*E+u*k+m*G,r[5]=h*g+f*I+u*D+m*W,r[9]=h*_+f*R+u*V+m*K,r[13]=h*P+f*z+u*N+m*j,r[2]=y*A+M*E+d*k+p*G,r[6]=y*g+M*I+d*D+p*W,r[10]=y*_+M*R+d*V+p*K,r[14]=y*P+M*z+d*N+p*j,r[3]=x*A+b*E+w*k+v*G,r[7]=x*g+b*I+w*D+v*W,r[11]=x*_+b*R+w*V+v*K,r[15]=x*P+b*z+w*N+v*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],y=t[3],M=t[7],d=t[11],p=t[15],x=c*m-l*u,b=a*m-l*f,w=a*u-c*f,v=o*m-l*h,A=o*u-c*h,g=o*f-a*h;return e*(M*x-d*b+p*w)-n*(y*x-d*v+p*A)+s*(y*b-M*v+p*g)-r*(y*w-M*A+d*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],y=t[12],M=t[13],d=t[14],p=t[15],x=e*a-n*o,b=e*c-s*o,w=e*l-r*o,v=n*c-s*a,A=n*l-r*a,g=s*l-r*c,_=h*M-f*y,P=h*d-u*y,E=h*p-m*y,I=f*d-u*M,R=f*p-m*M,z=u*p-m*d,k=x*z-b*R+w*I+v*E-A*P+g*_;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/k;return t[0]=(a*z-c*R+l*I)*D,t[1]=(s*R-n*z-r*I)*D,t[2]=(M*g-d*A+p*v)*D,t[3]=(u*A-f*g-m*v)*D,t[4]=(c*E-o*z-l*P)*D,t[5]=(e*z-s*E+r*P)*D,t[6]=(d*w-y*g-p*b)*D,t[7]=(h*g-u*w+m*b)*D,t[8]=(o*R-a*E+l*_)*D,t[9]=(n*E-e*R-r*_)*D,t[10]=(y*A-M*w+p*x)*D,t[11]=(f*w-h*A-m*x)*D,t[12]=(a*P-o*I-c*_)*D,t[13]=(e*I-n*P+s*_)*D,t[14]=(M*b-y*v-d*x)*D,t[15]=(h*v-f*b+u*x)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,m=r*h,y=r*f,M=o*h,d=o*f,p=a*f,x=c*l,b=c*h,w=c*f,v=n.x,A=n.y,g=n.z;return s[0]=(1-(M+p))*v,s[1]=(m+w)*v,s[2]=(y-b)*v,s[3]=0,s[4]=(m-w)*A,s[5]=(1-(u+p))*A,s[6]=(d+x)*A,s[7]=0,s[8]=(y+b)*g,s[9]=(d-x)*g,s[10]=(1-(u+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Gi.set(s[0],s[1],s[2]).length(),a=Gi.set(s[4],s[5],s[6]).length(),c=Gi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pn.copy(this);let l=1/o,h=1/a,f=1/c;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=f,pn.elements[9]*=f,pn.elements[10]*=f,e.setFromRotationMatrix(pn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=ln,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),y,M;if(c)y=r/(o-r),M=o*r/(o-r);else if(a===ln)y=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Us)y=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ln,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),y,M;if(c)y=1/(o-r),M=o/(o-r);else if(a===ln)y=-2/(o-r),M=-(o+r)/(o-r);else if(a===Us)y=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=y,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gi=new U,pn=new ye,sf=new U(0,0,0),rf=new U(1,1,1),Jn=new U,Sr=new U,tn=new U,th=new ye,eh=new In,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},of=0,nh=new U,Hi=new In,Hn=new ye,Ar=new U,zs=new U,af=new U,lf=new In,ih=new U(1,0,0),sh=new U(0,1,0),rh=new U(0,0,1),oh={type:"added"},cf={type:"removed"},Wi={type:"childadded",child:null},el={type:"childremoved",child:null},nl=!0,il=!0,_n=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new ni,n=new In,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Wt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=il,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ar.copy(t):Ar.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(zs,Ar,this.up):Hn.lookAt(Ar,zs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oh),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cf),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oh),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),y=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il=t}};_n.DEFAULT_UP=new U(0,1,0);var Pe=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},hf={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let d=e.getJointPose(M,n),p=this._getHandJoint(l,M);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,y=.005;l.inputState.pinching&&u>m+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},bi={h:0,s:0,l:0};function sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=Kd(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sl(o,r,t+1/3),this.g=sl(o,r,t),this.b=sl(o,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Qt.workingToColorSpace(Oe.copy(this),t),Math.round(Zt(Oe.r*255,0,255))*65536+Math.round(Zt(Oe.g*255,0,255))*256+Math.round(Zt(Oe.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Oe.copy(this),e);let n=Oe.r,s=Oe.g,r=Oe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=nn){Qt.workingToColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,s=Oe.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mn),t.getHSL(bi),mn.s===0&&(mn.h=bi.h),bi.s===0&&(bi.h=mn.h);let n=Za(mn.h,bi.h,e),s=Za(mn.s,bi.s,e),r=Za(mn.l,bi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new Ht;Ht.NAMES=uu;var zi=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gn=new U,Wn=new U,rl=new U,Xn=new U,Xi=new U,ji=new U,ah=new U,ol=new U,al=new U,ll=new U,cl=new ge,hl=new ge,ul=new ge,Vs=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Wn.subVectors(n,e),rl.subVectors(t,e);let o=gn.dot(gn),a=gn.dot(Wn),c=gn.dot(rl),l=Wn.dot(Wn),h=Wn.dot(rl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-a*h)*u,y=(o*h-a*c)*u;return r.set(1-m-y,y,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return cl.setScalar(0),hl.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,n),ul.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cl,r.x),o.addScaledVector(hl,r.y),o.addScaledVector(ul,r.z),o}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Wn.subVectors(t,e),gn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),gn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Xi.subVectors(s,n),ji.subVectors(r,n),ol.subVectors(t,n);let c=Xi.dot(ol),l=ji.dot(ol);if(c<=0&&l<=0)return e.copy(n);al.subVectors(t,s);let h=Xi.dot(al),f=ji.dot(al);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Xi,o);ll.subVectors(t,r);let m=Xi.dot(ll),y=ji.dot(ll);if(y>=0&&m<=y)return e.copy(r);let M=m*l-c*y;if(M<=0&&l>=0&&y<=0)return a=l/(l-y),e.copy(n).addScaledVector(ji,a);let d=h*y-m*f;if(d<=0&&f-h>=0&&m-y>=0)return ah.subVectors(r,s),a=(f-h)/(f-h+(m-y)),e.copy(s).addScaledVector(ah,a);let p=1/(d+M+u);return o=M*p,a=u*p,e.copy(n).addScaledVector(Xi,o).addScaledVector(ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ii=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rs),Er.subVectors(this.max,Rs),qi.subVectors(t.a,Rs),$i.subVectors(t.b,Rs),Yi.subVectors(t.c,Rs),!dl(uf,qi,$i,Yi,Er)))return!1;Qn.subVectors($i,qi),ti.subVectors(Yi,$i),Si.subVectors(qi,Yi);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-Si.z,Si.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,Si.z,0,-Si.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-Si.y,Si.x,0];return dl(e,qi,$i,Yi,Er)?(Cr.crossVectors(Qn,ti),e=[Cr.x,Cr.y,Cr.z],dl(e,qi,$i,Yi,Er)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},jn=[new U,new U,new U,new U,new U,new U,new U,new U],yn=new U,Tr=new ii,qi=new U,$i=new U,Yi=new U,Qn=new U,ti=new U,Si=new U,Rs=new U,Er=new U,Cr=new U,Ai=new U,uf=[1,0,0,0,1,0,0,0,1];function dl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ai.fromArray(i,r);let a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),c=t.dot(Ai),l=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Se=new U,zr=new It,df=0,te=class extends Pn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:df++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=Be,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qd(t,this.array)}};var Gs=class extends te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hs=class extends te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends te{constructor(t,e,n){super(new Float32Array(t),e,n)}},ff=new ii,ks=new U,fl=new U,Ri=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(fl)),this.expandByPoint(ks.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pf=0,an=new ye,pl=new _n,Zi=new U,en=new ii,Ps=new ii,En=new U,Rr=new U,kr=new U,ve=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?Hs:Gs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Rr.addVectors(this.boundingBox.min,en.min),kr.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Rr),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Rr.addVectors(en.min,Ps.min),kr.addVectors(en.max,Ps.max),en.expandByPoint(Rr),en.expandByPoint(kr)):(en.expandByPoint(Ps.min),en.expandByPoint(Ps.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)En.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(En));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)En.fromBufferAttribute(a,l),c&&(Zi.fromBufferAttribute(t,l),En.add(Zi)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new te(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new U,c[P]=new U;let h=new U,f=new U,u=new U,m=new It,y=new It,M=new It,d=new U,p=new U;function x(P,E,I){l[P]=l[E]=l[I]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),m.fromBufferAttribute(r,P),y.fromBufferAttribute(r,E),M.fromBufferAttribute(r,I),f.sub(h),u.sub(h),y.sub(m),M.sub(m);let R=1/(y.x*M.y-M.x*y.y);isFinite(R)&&(d.copy(f).multiplyScalar(M.y).addScaledVector(u,-y.y).multiplyScalar(R),p.copy(u).multiplyScalar(y.x).addScaledVector(f,-M.x).multiplyScalar(R),a[P].add(d),a[E].add(d),a[I].add(d),c[P].add(p),c[E].add(p),c[I].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,E=b.length;P<E;++P){let I=b[P],R=I.start,z=I.count;for(let k=R,D=Math.min(t.count,R+z);k<D;k+=3)x(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let w=new U,v=new U,A=new U,g=new U;function _(P){A.fromBufferAttribute(s,P),g.copy(A);let E=a[P];w.copy(E),w.sub(A.multiplyScalar(A.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),v.crossVectors(g,E);let R=v.dot(c[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,R)}for(let P=0,E=n.count;P<E;++P)l[P]&&_(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,f=new U;if(t)for(let u=0,m=t.count;u<m;u+=3){let y=t.getX(u+0),M=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,d),a.add(h),c.add(h),l.add(h),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),m=0,y=0;for(let M=0,d=c.length;M<d;M++){a.isInterleavedBufferAttribute?m=c[M]*a.data.stride+a.offset:m=c[M]*h;for(let p=0;p<h;p++)u[y++]=l[m++]}return new te(u,h,f)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ml=new U,mf=new U,gf=new Wt,xn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ml.subVectors(n,e).cross(mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gf.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yf=0,si=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=ci,this.side=hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Il,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qn=new U,gl=new U,Pr=new U,Ir=new U,Ws=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gl.copy(t).add(e).multiplyScalar(.5),Pr.copy(e).sub(t).normalize(),Ir.copy(this.origin).sub(gl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pr),a=Ir.dot(this.direction),c=-Ir.dot(Pr),l=Ir.lengthSq(),h=Math.abs(1-o*o),f,u,m,y;if(h>0)if(f=o*c-a,u=o*a-c,y=r*h,f>=0)if(u>=-y)if(u<=y){let M=1/h;f*=M,u*=M,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-y?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=y?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(gl).addScaledVector(Pr,u),m}intersectSphere(t,e){if(t.radius<0)return null;qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,m=t.z-o.z,y=e.x-o.x,M=e.y-o.y,d=e.z-o.z,p=n.x-o.x,x=n.y-o.y,b=n.z-o.z,w=Math.abs(c),v=Math.abs(l),A=Math.abs(h),g,_,P,E,I,R,z,k,D,V,N,G;if(w>=v&&w>=A?(P=c,R=f,D=y,G=p,c>=0?(g=l,_=h,E=u,I=m,z=M,k=d,V=x,N=b):(g=h,_=l,E=m,I=u,z=d,k=M,V=b,N=x)):v>=A?(P=l,R=u,D=M,G=x,l>=0?(g=h,_=c,E=m,I=f,z=d,k=y,V=b,N=p):(g=c,_=h,E=f,I=m,z=y,k=d,V=p,N=b)):(P=h,R=m,D=d,G=b,h>=0?(g=c,_=l,E=f,I=u,z=y,k=M,V=p,N=x):(g=l,_=c,E=u,I=f,z=M,k=y,V=x,N=p)),P===0)return null;let W=g/P,K=_/P,j=1/P,tt=E-W*R,ht=I-K*R,B=z-W*D,ot=k-K*D,ct=V-W*G,lt=N-K*G,rt=ct*ot-lt*B,bt=tt*lt-ht*ct,Xt=B*ht-ot*tt;if(s){if(rt<0||bt<0||Xt<0)return null}else if((rt<0||bt<0||Xt<0)&&(rt>0||bt>0||Xt>0))return null;let vt=rt+bt+Xt;if(vt===0)return null;let Ot=j*(rt*R+bt*D+Xt*G);return(vt>0?Ot<0:Ot>0)?null:this.at(Ot/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},po=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lh=new ye,Ti=new Ws,Lr=new Ri,ch=new U,Dr=new U,Nr=new U,Fr=new U,hh=new U,uh=new U,dh=new U,Ur=new It,Or=new It,Br=new It,yl=new ge,Vr=new ge,fh=new U,Gr=new U,we=class extends _n{constructor(t=new ve,e=new po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Vr.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(yl.fromBufferAttribute(o[l],e),a?Vr.addScaledVector(yl,f):Vr.addScaledVector(yl.sub(n),f))}n.add(Vr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Lr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Lr,ch)===null||Ti.origin.distanceToSquared(ch)>(t.far-t.near)**2))&&(lh.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(lh),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,M=u.length;y<M;y++){let d=u[y],p=o[d.materialIndex],x=Math.max(d.start,m.start),b=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let w=x,v=b;w<v;w+=3){let A=a.getX(w),g=a.getX(w+1),_=a.getX(w+2);s=Hr(this,p,t,n,l,h,f,A,g,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let d=y,p=M;d<p;d+=3){let x=a.getX(d),b=a.getX(d+1),w=a.getX(d+2);s=Hr(this,o,t,n,l,h,f,x,b,w),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,M=u.length;y<M;y++){let d=u[y],p=o[d.materialIndex],x=Math.max(d.start,m.start),b=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let w=x,v=b;w<v;w+=3){let A=w,g=w+1,_=w+2;s=Hr(this,p,t,n,l,h,f,A,g,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let d=y,p=M;d<p;d+=3){let x=d,b=d+1,w=d+2;s=Hr(this,o,t,n,l,h,f,x,b,w),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function xf(i,t,e,n,s,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===hn,a),c===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Gr);return l<e.near||l>e.far?null:{distance:l,point:Gr.clone(),object:i}}function Hr(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Dr),i.getVertexAttribute("position",c,Nr),i.getVertexAttribute("position",l,Fr);let h=xf(i,t,e,n,Dr,Nr,Fr,fh);if(h){let f=new U;Vs.getBarycoord(fh,Dr,Nr,Fr,f),s&&(i.getVertexAttribute("uv",a,Ur),i.getVertexAttribute("uv",c,Or),i.getVertexAttribute("uv",l,Br),h.uv=new It().addScaledVector(Ur,f.x).addScaledVector(Or,f.y).addScaledVector(Br,f.z)),r&&(i.getVertexAttribute("uv1",a,Ur),i.getVertexAttribute("uv1",c,Or),i.getVertexAttribute("uv1",l,Br),h.uv1=new It().addScaledVector(Ur,f.x).addScaledVector(Or,f.y).addScaledVector(Br,f.z)),o&&(i.getVertexAttribute("normal",a,hh),i.getVertexAttribute("normal",c,uh),i.getVertexAttribute("normal",l,dh),h.normal=new U().addScaledVector(hh,f.x).addScaledVector(uh,f.y).addScaledVector(dh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new U,materialIndex:0};Vs.getNormal(Dr,Nr,Fr,u.normal),h.face=u,h.barycoord=f}return h}var ri=class extends Xe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ce,h=ce,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=new Ri,_f=new It(.5,.5),Wr=new U,ki=class{constructor(t=new xn,e=new xn,n=new xn,s=new xn,r=new xn,o=new xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ln,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],y=r[8],M=r[9],d=r[10],p=r[11],x=r[12],b=r[13],w=r[14],v=r[15];if(s[0].setComponents(l-o,m-h,p-y,v-x).normalize(),s[1].setComponents(l+o,m+h,p+y,v+x).normalize(),s[2].setComponents(l+a,m+f,p+M,v+b).normalize(),s[3].setComponents(l-a,m-f,p-M,v-b).normalize(),n)s[4].setComponents(c,u,d,w).normalize(),s[5].setComponents(l-c,m-u,p-d,v-w).normalize();else if(s[4].setComponents(l-c,m-u,p-d,v-w).normalize(),e===ln)s[5].setComponents(l+c,m+u,p+d,v+w).normalize();else if(e===Us)s[5].setComponents(c,u,d,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);let e=_f.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ph=new ye,mo=class i{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ph.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(ph,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ls=class extends si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},go=new U,yo=new U,mh=new ye,Is=new Ws,Xr=new Ri,xl=new U,gh=new U,xo=class extends _n{constructor(t=new ve,e=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)go.fromBufferAttribute(e,s-1),yo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=go.distanceTo(yo);t.setAttribute("lineDistance",new Ie(n,1))}else Ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;mh.copy(s).invert(),Is.copy(t.ray).applyMatrix4(mh);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let M=m,d=y-1;M<d;M+=l){let p=h.getX(M),x=h.getX(M+1),b=jr(this,t,Is,c,p,x,M);b&&e.push(b)}if(this.isLineLoop){let M=h.getX(y-1),d=h.getX(m),p=jr(this,t,Is,c,M,d,y-1);p&&e.push(p)}}else{let m=Math.max(0,o.start),y=Math.min(u.count,o.start+o.count);for(let M=m,d=y-1;M<d;M+=l){let p=jr(this,t,Is,c,M,M+1,M);p&&e.push(p)}if(this.isLineLoop){let M=jr(this,t,Is,c,y-1,m,y-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jr(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(go.fromBufferAttribute(a,s),yo.fromBufferAttribute(a,r),e.distanceSqToSegment(go,yo,xl,gh)>n)return;xl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xl);if(!(l<t.near||l>t.far))return{distance:l,point:gh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var yh=new U,xh=new U,Xs=class extends xo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)yh.fromBufferAttribute(e,s),xh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yh.distanceTo(xh);t.setAttribute("lineDistance",new Ie(n,1))}else Ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var js=class extends Xe{constructor(t=[],e=Yn,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var vn=class extends Xe{constructor(t,e,n=on,s,r,o,a=ce,c=ce,l,h=kn,f=1){if(h!==kn&&h!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qs=class extends vn{constructor(t,e=on,n=Yn,s,r,o=ce,a=ce,c,l=kn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$s=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cs=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,m=0;y("z","y","x",-1,-1,n,e,t,o,r,0),y("z","y","x",1,-1,n,e,-t,o,r,1),y("x","z","y",1,1,t,n,e,s,o,2),y("x","z","y",1,-1,t,n,-e,s,o,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2));function y(M,d,p,x,b,w,v,A,g,_,P){let E=w/g,I=v/_,R=w/2,z=v/2,k=A/2,D=g+1,V=_+1,N=0,G=0,W=new U;for(let K=0;K<V;K++){let j=K*I-z;for(let tt=0;tt<D;tt++){let ht=tt*E-R;W[M]=ht*x,W[d]=j*b,W[p]=k,l.push(W.x,W.y,W.z),W[M]=0,W[d]=0,W[p]=A>0?1:-1,h.push(W.x,W.y,W.z),f.push(tt/g),f.push(1-K/_),N+=1}}for(let K=0;K<_;K++)for(let j=0;j<g;j++){let tt=u+j+D*K,ht=u+j+D*(K+1),B=u+(j+1)+D*(K+1),ot=u+(j+1)+D*K;c.push(tt,ht,ot),c.push(ht,B,ot),G+=6}a.addGroup(m,G,P),m+=G,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(o-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new It:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,c=new ye;for(let m=0;m<=t;m++){let y=m/t;s[m]=this.getTangentAt(y,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(Zt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,y))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Zt(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],m*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ys=class extends cn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,m=l-this.aY;c=u*h-m*f+this.aX,l=u*f+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_o=class extends Ys{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var _h=new U,vh=new U,_l=new sc,vl=new sc,wl=new sc,hs=class extends cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(vh.subVectors(s[0],s[1]).add(s[0]),l=vh);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_h.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_h),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(l.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(u),m),d=Math.pow(u.distanceToSquared(h),m);M<1e-4&&(M=1),y<1e-4&&(y=M),d<1e-4&&(d=M),_l.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,y,M,d),vl.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,y,M,d),wl.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,y,M,d)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),vl.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),wl.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(_l.calc(c),vl.calc(c),wl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function vf(i,t){let e=1-i;return e*e*t}function wf(i,t){return 2*(1-i)*i*t}function Mf(i,t){return i*i*t}function Ls(i,t,e,n){return vf(i,t)+wf(i,e)+Mf(i,n)}function bf(i,t){let e=1-i;return e*e*e*t}function Sf(i,t){let e=1-i;return 3*e*e*i*t}function Af(i,t){return 3*(1-i)*i*i*t}function Tf(i,t){return i*i*i*t}function Ds(i,t,e,n,s){return bf(i,t)+Sf(i,e)+Af(i,n)+Tf(i,s)}var vo=class extends cn{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ds(t,s.x,r.x,o.x,a.x),Ds(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends cn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ds(t,s.x,r.x,o.x,a.x),Ds(t,s.y,r.y,o.y,a.y),Ds(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mo=class extends cn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends cn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends cn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ls(t,s.x,r.x,o.x),Ls(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zs=class extends cn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ls(t,s.x,r.x,o.x),Ls(t,s.y,r.y,o.y),Ls(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(wh(a,c.x,l.x,h.x,f.x),wh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},Ef=Object.freeze({__proto__:null,ArcCurve:_o,CatmullRomCurve3:hs,CubicBezierCurve:vo,CubicBezierCurve3:wo,EllipseCurve:Ys,LineCurve:Mo,LineCurve3:bo,QuadraticBezierCurve:So,QuadraticBezierCurve3:Zs,SplineCurve:Ao});var Pi=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,m=[],y=[],M=[],d=[];for(let p=0;p<h;p++){let x=p*u-o;for(let b=0;b<l;b++){let w=b*f-r;y.push(w,-x,0),M.push(0,0,1),d.push(b/a),d.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let b=x+l*p,w=x+l*(p+1),v=x+1+l*(p+1),A=x+1+l*p;m.push(b,w,A),m.push(w,v,A)}this.setIndex(m),this.setAttribute("position",new Ie(y,3)),this.setAttribute("normal",new Ie(M,3)),this.setAttribute("uv",new Ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ks=class i extends ve{constructor(t=new Zs(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new It,h=new U,f=[],u=[],m=[],y=[];M(),this.setIndex(y),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(m,2));function M(){for(let b=0;b<e;b++)d(b);d(r===!1?e:0),x(),p()}function d(b){h=t.getPointAt(b/e,h);let w=o.normals[b],v=o.binormals[b];for(let A=0;A<=s;A++){let g=A/s*Math.PI*2,_=Math.sin(g),P=-Math.cos(g);c.x=P*w.x+_*v.x,c.y=P*w.y+_*v.y,c.z=P*w.z+_*v.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let w=1;w<=s;w++){let v=(s+1)*(b-1)+(w-1),A=(s+1)*b+(w-1),g=(s+1)*b+w,_=(s+1)*(b-1)+w;y.push(v,A,_),y.push(A,g,_)}}function x(){for(let b=0;b<=e;b++)for(let w=0;w<=s;w++)l.x=b/e,l.y=w/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ef[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mh(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ve(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function Mh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var du={clone:Ni,merge:Ve},zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zf,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=Cf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},To=class extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Eo=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Co=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ki(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sl:r=t,a=2*e-n;break;case Al:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sl:o=t,c=2*n-e;break;case Al:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,y=(n-e)/(s-e),M=y*y,d=M*y,p=-u*d+2*u*M-u*y,x=(1+u)*d+(-1.5-2*u)*M+(-.5+u)*y+1,b=(-1-m)*d+(1.5+m)*M+.5*y,w=m*d-m*M;for(let v=0;v!==a;++v)r[v]=p*o[h+v]+x*o[l+v]+b*o[c+v]+w*o[f+v];return r}},Ro=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},ko=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Po=class extends oi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let y=(n-e)/(s-e),M=1-y;for(let d=0;d!==a;++d)r[d]=o[l+d]*M+o[c+d]*y;return r}let u=a*2,m=t-1;for(let y=0;y!==a;++y){let M=o[l+y],d=o[c+y],p=m*u+y*2,x=f[p],b=f[p+1],w=t*u+y*2,v=h[w],A=h[w+1],g=Pf(n,e,x,v,s);r[y]=fu(g,M,b,A,d)}return r}};function fu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pf(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=fu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=kf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ki(e,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ki(t.times,Array),values:Ki(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),qr(t.settings)&&(n.settings={inTangents:Ki(t.settings.inTangents,Array),outTangents:Ki(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Po(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ns:e=this.InterpolantFactoryMethodDiscrete;break;case lo:e=this.InterpolantFactoryMethodLinear;break;case Kr:e=this.InterpolantFactoryMethodSmooth;break;case Ml:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return Kr;case this.InterpolantFactoryMethodBezier:return Ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;qr(this.settings)&&(bh(this.settings.inTangents,t),bh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;qr(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Vt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Vt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Zd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Vt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,m=f+n;for(let y=0;y!==n;++y){let M=e[f+y];if(M!==e[u+y]||M!==e[m+y]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,qr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=lo;var ai=class extends sn{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Ns;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};Io.prototype.ValueTypeName="color";var Lo=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};Lo.prototype.ValueTypeName="number";var Do=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)In.slerpFlat(r,0,o,l-a,o,l,c);return r}},Js=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends sn{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Ns;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};No.prototype.ValueTypeName="vector";var Qr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ah(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ah(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ah(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Fo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],y=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pu=new Fo,us=class{constructor(t){this.manager=t!==void 0?t:pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};us.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji=new WeakMap,Uo=class extends us{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Qr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Ji.get(o);f===void 0&&(f=[],Ji.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=ss("img");function c(){h(),e&&e(this);let f=Ji.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onLoad&&m.onLoad(this)}Ji.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),Qr.remove(`image:${t}`);let u=Ji.get(this)||[];for(let m=0;m<u.length;m++){let y=u[m];y.onError&&y.onError(f)}Ji.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Qs=class extends us{constructor(t){super(t)}load(t,e,n,s){let r=new Xe,o=new Uo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var $r=new U,Yr=new In,Cn=new U,tr=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($r,Yr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Yr,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose($r,Yr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Yr,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ei=new U,Th=new It,Eh=new It,We=class extends tr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return co*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Eh),e.subVectors(Eh,Th)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ya*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Oo=class extends tr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Qi=-90,ts=1,ds=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Qi,ts,t,e);s.layers=this.layers,this.add(s);let r=new We(Qi,ts,t,e);r.layers=this.layers,this.add(r);let o=new We(Qi,ts,t,e);o.layers=this.layers,this.add(o);let a=new We(Qi,ts,t,e);a.layers=this.layers,this.add(a);let c=new We(Qi,ts,t,e);c.layers=this.layers,this.add(c);let l=new We(Qi,ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Bo=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var oc="\\[\\]\\.:\\/",If=new RegExp("["+oc+"]","g"),ac="[^"+oc+"]",Lf="[^"+oc.replace("\\.","")+"]",Df=/((?:WC+[\/:])*)/.source.replace("WC",ac),Nf=/(WCOD+)?/.source.replace("WCOD",Lf),Ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),Uf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),Of=new RegExp("^"+Df+Nf+Ff+Uf+"$"),Bf=["material","materials","bones","map"],Zr=["__proto__","constructor","prototype"],Tl=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(If,"")}static parseTrackName(t){let e=Of.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zr.includes(n)||Zr.includes(e.objectIndex)||Zr.includes(s)||Zr.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Tl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gx=new Float32Array(1);var El=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function lc(i,t,e,n){let s=Vf(n);switch(e){case $l:return i*t;case Zl:return i*t/s.components*s.byteLength;case Xo:return i*t/s.components*s.byteLength;case ui:return i*t*2/s.components*s.byteLength;case jo:return i*t*2/s.components*s.byteLength;case Yl:return i*t*3/s.components*s.byteLength;case qe:return i*t*4/s.components*s.byteLength;case qo:return i*t*4/s.components*s.byteLength;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case or:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:case Ko:return Math.max(i,16)*Math.max(t,8)/4;case $o:case Zo:return Math.max(i,8)*Math.max(t,8)/2;case Jo:case Qo:case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ta:case lr:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xa:case _a:case va:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wa:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cr:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vf(i){switch(i){case rn:case Wl:return{byteLength:1,components:1};case ps:case Xl:case wn:return{byteLength:2,components:1};case Ho:case Wo:return{byteLength:2,components:4};case on:case Go:case Be:return{byteLength:4,components:1};case jl:case ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hf(i){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,f),c.onUploadCallback();let y;if(h instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)y=i.HALF_FLOAT;else if(h instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=i.SHORT;else if(h instanceof Uint32Array)y=i.UNSIGNED_INT;else if(h instanceof Int32Array)y=i.INT;else if(h instanceof Int8Array)y=i.BYTE;else if(h instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let y=1;y<u.length;y++){let M=u[m],d=u[y];d.start<=M.start+M.count+1?M.count=Math.max(M.count,d.start+d.count-M.start):(++m,u[m]=d)}u.length=m+1;for(let y=0,M=u.length;y<M;y++){let d=u[y];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zf=`#ifdef USE_AOMAP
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
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dp=`#ifdef USE_ANISOTROPY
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,Vp=`uniform sampler2D dfgLUT;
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
}`,Gp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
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
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform float backgroundBlurriness;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,og=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,dg=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,yg=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,wg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Wf,alphahash_pars_fragment:Xf,alphamap_fragment:jf,alphamap_pars_fragment:qf,alphatest_fragment:$f,alphatest_pars_fragment:Yf,aomap_fragment:Zf,aomap_pars_fragment:Kf,batching_pars_vertex:Jf,batching_vertex:Qf,begin_vertex:tp,beginnormal_vertex:ep,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:ap,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:dp,common:fp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:yp,emissivemap_pars_fragment:xp,colorspace_fragment:_p,colorspace_pars_fragment:vp,envmap_fragment:wp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:bp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Dp,envmap_vertex:Ap,fog_vertex:Tp,fog_pars_vertex:Ep,fog_fragment:Cp,fog_pars_fragment:zp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:kp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Lp,lights_toon_fragment:Np,lights_toon_pars_fragment:Fp,lights_phong_fragment:Up,lights_phong_pars_fragment:Op,lights_physical_fragment:Bp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Gp,lights_fragment_maps:Hp,lights_fragment_end:Wp,lightprobes_pars_fragment:Xp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Yp,map_fragment:Zp,map_pars_fragment:Kp,map_particle_fragment:Jp,map_particle_pars_fragment:Qp,metalnessmap_fragment:tm,metalnessmap_pars_fragment:em,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:om,normal_fragment_begin:am,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:ym,packing:xm,premultiplied_alpha_fragment:_m,project_vertex:vm,dithering_fragment:wm,dithering_pars_fragment:Mm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Tm,shadowmap_vertex:Em,shadowmask_pars_fragment:Cm,skinbase_vertex:zm,skinning_pars_vertex:Rm,skinning_vertex:km,skinnormal_vertex:Pm,specularmap_fragment:Im,specularmap_pars_fragment:Lm,tonemapping_fragment:Dm,tonemapping_pars_fragment:Nm,transmission_fragment:Fm,transmission_pars_fragment:Um,uv_pars_fragment:Om,uv_pars_vertex:Bm,uv_vertex:Vm,worldpos_vertex:Gm,background_vert:Hm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:jm,cube_vert:qm,cube_frag:$m,depth_vert:Ym,depth_frag:Zm,distance_vert:Km,distance_frag:Jm,equirect_vert:Qm,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:og,meshmatcap_vert:ag,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:dg,meshphysical_vert:fg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:yg,points_frag:xg,shadow_vert:_g,shadow_frag:vg,sprite_vert:wg,sprite_frag:Mg},fr=class extends De{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new js(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cs(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Ln});r.uniforms.tEquirect.value=e;let o=new we(s,r),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=Le),new ds(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ea=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ds(1,10,null),this._boxMesh=new we(new cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yn||t.mapping===hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ca(i,t,e){return new fr(i,{minFilter:Li,generateMipmaps:t,type:wn,colorSpace:Ci,depthBuffer:e})}function gs(i,t,e){return new Me({name:i,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:je,blending:Ln,depthTest:!1,depthWrite:!1})}function mu(i){return gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gu(i){return gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bg=256,yu=256,Sg=512,uc=class{constructor(t){this._cubeMapGenerator=new Ea(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Sa(6/r),16),bg),a=Math.min(2*o,yu),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ca(o,!1,!1),n.texture.minFilter=Le);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ag());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yn||t.mapping===hi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Sa(s),yu),Sg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ca(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ag(){return gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Un={basic:{uniforms:Ve([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ve([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ve([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ve([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ve([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ve([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ve([zt.points,zt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ve([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ve([zt.common,zt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ve([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ve([zt.sprite,zt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Ve([zt.common,zt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Ve([zt.lights,zt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Un.physical={uniforms:Ve([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Aa={r:0,b:0,g:0},Tg=new ye,Fu=new Wt;Fu.set(-1,0,0,0,1,0,0,0,1);function Eg(i,t,e,n,s,r){let o=new Ht(0),a=s===!0?0:1,c,l,h=null,f=0,u=null,m=new WeakMap,y=null;function M(v){let A=v.isScene===!0?v.background:null;if(A&&A.isTexture){let g=A.mapping;(g===Yn||g===hi||g===nr||g===ir)&&v.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=d(v):A=t.get(A)}return A}function d(v){let A=v.background,g=m.get(v);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(v,g));let _=v.backgroundBlurriness;if(g.texture!==A||g.version!==A.pmremVersion||g.blurriness!==_){let P=A.image;if(!(P&&(A.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;y===null&&(y=new uc(i)),g.renderTarget=y.fromTexture(A,_,g.renderTarget),g.texture!==A&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),A.addEventListener("dispose",g.onTextureDispose),g.texture=A),g.version=A.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function p(v){let A=!1,g=M(v);g===null?b(o,a):g&&g.isColor&&(b(g,1),A=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,A){let g=M(A);g&&g.isCubeTexture?(l===void 0&&(l=new we(new cs(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:Ni(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(A.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fu),l.material.toneMapped=Qt.getTransfer(g.colorSpace)!==re,(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new we(new Pi(2,2),new Me({name:"BackgroundMaterial",uniforms:Ni(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(g.colorSpace)!==re,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function b(v,A){v.getRGB(Aa,rc(i)),e.buffers.color.setClear(Aa.r,Aa.g,Aa.b,A,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return o},setClearColor:function(v,A=1){o.set(v),a=A,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,b(o,a)},render:p,addToRenderList:x,dispose:w}}function Cg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(I,R,z,k,D){let V=!1,N=f(I,k,z,R);r!==N&&(r=N,l(r.object)),V=m(I,k,z,D),V&&y(I,k,z,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,w(I,R,z,k),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,R,z,k){let D=k.wireframe===!0,V=n[R.id];V===void 0&&(V={},n[R.id]=V);let N=I.isInstancedMesh===!0?I.id:0,G=V[N];G===void 0&&(G={},V[N]=G);let W=G[z.id];W===void 0&&(W={},G[z.id]=W);let K=W[D];return K===void 0&&(K=u(c()),W[D]=K),K}function u(I){let R=[],z=[],k=[];for(let D=0;D<e;D++)R[D]=0,z[D]=0,k[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:k,object:I,attributes:{},index:null}}function m(I,R,z,k){let D=r.attributes,V=R.attributes,N=0,G=z.getAttributes();for(let W in G)if(G[W].location>=0){let j=D[W],tt=V[W];if(tt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),j===void 0||j.attribute!==tt||tt&&j.data!==tt.data)return!0;N++}return r.attributesNum!==N||r.index!==k}function y(I,R,z,k){let D={},V=R.attributes,N=0,G=z.getAttributes();for(let W in G)if(G[W].location>=0){let j=V[W];j===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let tt={};tt.attribute=j,j&&j.data&&(tt.data=j.data),D[W]=tt,N++}r.attributes=D,r.attributesNum=N,r.index=k}function M(){let I=r.newAttributes;for(let R=0,z=I.length;R<z;R++)I[R]=0}function d(I){p(I,0)}function p(I,R){let z=r.newAttributes,k=r.enabledAttributes,D=r.attributeDivisors;z[I]=1,k[I]===0&&(i.enableVertexAttribArray(I),k[I]=1),D[I]!==R&&(i.vertexAttribDivisor(I,R),D[I]=R)}function x(){let I=r.newAttributes,R=r.enabledAttributes;for(let z=0,k=R.length;z<k;z++)R[z]!==I[z]&&(i.disableVertexAttribArray(z),R[z]=0)}function b(I,R,z,k,D,V,N){N===!0?i.vertexAttribIPointer(I,R,z,D,V):i.vertexAttribPointer(I,R,z,k,D,V)}function w(I,R,z,k){M();let D=k.attributes,V=z.getAttributes(),N=R.defaultAttributeValues;for(let G in V){let W=V[G];if(W.location>=0){let K=D[G];if(K===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let j=K.normalized,tt=K.itemSize,ht=t.get(K);if(ht===void 0)continue;let B=ht.buffer,ot=ht.type,ct=ht.bytesPerElement,lt=ot===i.INT||ot===i.UNSIGNED_INT||K.gpuType===Go;if(K.isInterleavedBufferAttribute){let rt=K.data,bt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Xt=K.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let vt=0;vt<W.locationSize;vt++)p(W.location+vt,rt.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let vt=0;vt<W.locationSize;vt++)d(W.location+vt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let vt=0;vt<W.locationSize;vt++)b(W.location+vt,tt/W.locationSize,ot,j,bt*ct,(Xt+tt/W.locationSize*vt)*ct,lt)}else{if(K.isInstancedBufferAttribute){for(let rt=0;rt<W.locationSize;rt++)p(W.location+rt,K.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let rt=0;rt<W.locationSize;rt++)d(W.location+rt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let rt=0;rt<W.locationSize;rt++)b(W.location+rt,tt/W.locationSize,ot,j,tt*ct,tt/W.locationSize*rt*ct,lt)}}else if(N!==void 0){let j=N[G];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(W.location,j);break;case 3:i.vertexAttrib3fv(W.location,j);break;case 4:i.vertexAttrib4fv(W.location,j);break;default:i.vertexAttrib1fv(W.location,j)}}}}x()}function v(){P();for(let I in n){let R=n[I];for(let z in R){let k=R[z];for(let D in k){let V=k[D];for(let N in V)h(V[N].object),delete V[N];delete k[D]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;let R=n[I.id];for(let z in R){let k=R[z];for(let D in k){let V=k[D];for(let N in V)h(V[N].object),delete V[N];delete k[D]}}delete n[I.id]}function g(I){for(let R in n){let z=n[R];for(let k in z){let D=z[k];if(D[I.id]===void 0)continue;let V=D[I.id];for(let N in V)h(V[N].object),delete V[N];delete D[I.id]}}}function _(I){for(let R in n){let z=n[R],k=I.isInstancedMesh===!0?I.id:0,D=z[k];if(D!==void 0){for(let V in D){let N=D[V];for(let G in N)h(N[G].object),delete N[G];delete D[V]}delete z[k],Object.keys(z).length===0&&delete n[R]}}}function P(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:v,releaseStatesOfGeometry:A,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:d,disableUnusedAttributes:x}}function zg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Rg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==qe&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let _=g===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==rn&&g!==Be&&!_&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ut("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:w,maxSamples:v,samples:A}}function kg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new xn,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let y=f.clippingPlanes,M=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!s||y===null||y.length===0||r&&!d)r?h(null):l();else{let x=r?0:n,b=x*4,w=p.clippingState||null;c.value=w,w=h(y,u,b,m);for(let v=0;v!==b;++v)w[v]=e[v];p.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,y){let M=f!==null?f.length:0,d=null;if(M!==0){if(d=c.value,y!==!0||d===null){let p=m+M*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(d===null||d.length<p)&&(d=new Float32Array(p));for(let b=0,w=m;b!==M;++b,w+=4)o.copy(f[b]).applyMatrix4(x,a),o.normal.toArray(d,w),d[w+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,d}}var xu=256,Pg=3,Ig=20,Uu=256,Ou=16,Lg=3,Dg=new U,Ng=new Ht,za=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ea(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Dg}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,y=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(Ng));let d=new ds(n,s,h);return d.position.copy(a),d.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=y,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xu,Sa(t))}_fromTexture(t,e){t.mapping===Yn||t.mapping===hi?this._setSize(t.image.length===0?xu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ca(t,!1,!1),n=Math.log2(t)-Pg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ca(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fg(),this._integrationMaterial=Ug());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ou);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Lg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Uu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Og());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Fg(){return gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uu}u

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
	`)}function Ug(){return gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ou}},`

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
	`)}function Og(){return gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ig}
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
	`)}function Bg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===nr||m===ir)if(t.has(u)){let y=t.get(u).texture;return a(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let M=new fr(y.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",l),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,y=m===nr||m===ir,M=m===Yn||m===hi;if(y||M){let d=e.get(u),p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new za(i)),d=y?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let x=u.image;return y&&x&&x.height>0||M&&x&&c(x)?(n===null&&(n=new za(i)),d=y?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function a(u,m){return m===nr?u.mapping=Yn:m===ir&&(u.mapping=hi),u}function c(u){let m=0,y=6;for(let M=0;M<y;M++)u[M]!==void 0&&m++;return m===y}function l(u){let m=u.target;m.removeEventListener("dispose",l);let y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let y=e.get(m);y!==void 0&&(e.delete(m),y.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Vg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rn("WebGLRenderer: "+n+" extension not supported."),s}}}function Gg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function a(y){c(y.target)}function c(y){y.index!==null&&t.remove(y.index);for(let d in y.attributes)t.remove(y.attributes[d]);y.removeEventListener("dispose",a),delete s[y.id],o.unregister(y);let M=r.get(y);M&&(t.remove(M),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function l(y,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(y){let M=y.attributes;for(let d in M)t.update(M[d],i.ARRAY_BUFFER)}function f(y){let M=y.index,d=y.attributes.position,p=0;if(d===void 0)return;let x=M!==null?M.count:d.count-1,b=d.count>=65535?Hs:Gs,w=new b(Math.ceil(x/3)*6,1),v=w.array;if(M!==null){let g=M.array;p=M.version;for(let _=0,P=0;_<x;_+=3){let E=g[_+0],I=g[_+1],R=g[_+2];v[P++]=E,v[P++]=I,v[P++]=I,v[P++]=R,v[P++]=R,v[P++]=E}}else{p=d.version;for(let g=0,_=0;g<x;g+=3){let P=g+0,E=g+1,I=g+2;v[_++]=P,v[_++]=E,v[_++]=E,v[_++]=I,v[_++]=I,v[_++]=P}}w.version=p;let A=r.get(y);A&&t.remove(A),r.set(y,w)}function u(y){let M=r.get(y);if(M){let d=y.index;d!==null&&M.version<d.version&&f(y)}else f(y);return r.get(y)}function m(){for(let y in s){let M=s[y].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function Hg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*o,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let M=0;for(let d=0;d<m;d++)M+=u[d];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Wg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xg(i,t,e){let n=new WeakMap,s=new ge;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let P=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;m===!0&&(b=1),y===!0&&(b=2),M===!0&&(b=3);let w=a.attributes.position.count*b,v=1;w>t.maxTextureSize&&(v=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let A=new Float32Array(w*v*4*f),g=new Os(A,w,v,f);g.type=Be,g.needsUpdate=!0;let _=b*4;for(let E=0;E<f;E++){let I=d[E],R=p[E],z=x[E],k=w*v*4*E;for(let D=0;D<I.count;D++){let V=D*_;m===!0&&(s.fromBufferAttribute(I,D),A[k+V+0]=s.x,A[k+V+1]=s.y,A[k+V+2]=s.z,A[k+V+3]=0),y===!0&&(s.fromBufferAttribute(R,D),A[k+V+4]=s.x,A[k+V+5]=s.y,A[k+V+6]=s.z,A[k+V+7]=0),M===!0&&(s.fromBufferAttribute(z,D),A[k+V+8]=s.x,A[k+V+9]=s.y,A[k+V+10]=s.z,A[k+V+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new It(w,v)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let y=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function jg(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var qg={[Dl]:"LINEAR_TONE_MAPPING",[Nl]:"REINHARD_TONE_MAPPING",[Fl]:"CINEON_TONE_MAPPING",[Ul]:"ACES_FILMIC_TONE_MAPPING",[Bl]:"AGX_TONE_MAPPING",[Vl]:"NEUTRAL_TONE_MAPPING",[Ol]:"CUSTOM_TONE_MAPPING"};function $g(i,t,e,n,s,r){let o=new De(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ve;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let f=new To({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new we(h,f),m=new Oo(-1,1,1,-1,0,1),y=null,M=null,d=!1,p,x=null,b=[],w=!1,v=performance.now();this.setSize=function(A,g){o.setSize(A,g),a!==null&&a.setSize(A,g),c!==null&&c.setSize(A,g);for(let _=0;_<b.length;_++){let P=b[_];P.setSize&&P.setSize(A,g)}},this.setEffects=function(A){b=A,w=b.length>0&&b[0].isRenderPass===!0;let g=o.width,_=o.height;b.length>0&&a===null&&(a=new De(g,_,{type:wn,depthBuffer:!1,stencilBuffer:!1}),c=new De(g,_,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&b.some(E=>E.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&l===null&&(l=new vn(g,_),r===!0&&(l.format=Nn,l.type=Di)),o.dispose(),o.depthTexture=P?l:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let E=0;E<b.length;E++){let I=b[E];I.setSize&&I.setSize(g,_),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(A,g){if(d||A.toneMapping===Dn&&b.length===0)return!1;if(x=g,g!==null){let _=g.width,P=g.height;(o.width!==_||o.height!==P)&&this.setSize(_,P)}return w===!1&&A.setRenderTarget(o),p=A.toneMapping,A.toneMapping=Dn,!0},this.hasRenderPass=function(){return w},this.end=function(A){A.toneMapping=p,d=!0;let g=performance.now(),_=(g-v)/1e3;v=g;let P=o,E=a;for(let I=0;I<b.length;I++){let R=b[I];R.enabled!==!1&&(R.render(A,E,P,_),R.needsSwap!==!1&&(P=E,E=E===a?c:a))}if(y!==A.outputColorSpace||M!==A.toneMapping){y=A.outputColorSpace,M=A.toneMapping,f.defines={},Qt.getTransfer(y)===re&&(f.defines.SRGB_TRANSFER="");let I=qg[M];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,A.setRenderTarget(x),A.render(u,m),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Bu=new Xe,Vu=new vn(1,1),Gu=new qs(1),Hu=new Os,Wu=new fo,Xu=new js,_u=[],vu=[],wu=new Float32Array(16),Mu=new Float32Array(9),bu=new Float32Array(4);function ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_u[s];if(r===void 0&&(r=new Float32Array(s),_u[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ka(i,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),Ce(e,n)}}function t0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),Ce(e,n)}}function e0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),Ce(e,n)}}function n0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function i0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function s0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function o0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Pa(i){return i.version===0&&(i.compareFunction=tc,i.needsUpdate=!0),i}function h0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Pa(Vu):r=Bu,e.setTexture2D(t||r,s)}function u0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wu,s)}function d0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Pa(Gu):r=Xu,e.setTextureCube(t||r,s)}function f0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hu,s)}function p0(i){switch(i){case 5126:return Yg;case 35664:return Zg;case 35665:return Kg;case 35666:return Jg;case 35674:return Qg;case 35675:return t0;case 35676:return e0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return o0;case 36294:return a0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}function m0(i,t){i.uniform1fv(this.addr,t)}function g0(i,t){let e=ys(t,this.size,2);i.uniform2fv(this.addr,e)}function y0(i,t){let e=ys(t,this.size,3);i.uniform3fv(this.addr,e)}function x0(i,t){let e=ys(t,this.size,4);i.uniform4fv(this.addr,e)}function _0(i,t){let e=ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v0(i,t){let e=ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w0(i,t){let e=ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function M0(i,t){i.uniform1iv(this.addr,t)}function b0(i,t){i.uniform2iv(this.addr,t)}function S0(i,t){i.uniform3iv(this.addr,t)}function A0(i,t){i.uniform4iv(this.addr,t)}function T0(i,t){i.uniform1uiv(this.addr,t)}function E0(i,t){i.uniform2uiv(this.addr,t)}function C0(i,t){i.uniform3uiv(this.addr,t)}function z0(i,t){i.uniform4uiv(this.addr,t)}function R0(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Pa(Vu):o=Bu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function k0(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wu,r[o])}function P0(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Pa(Gu):o=Xu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function I0(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hu,r[o])}function L0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return y0;case 35666:return x0;case 35674:return _0;case 35675:return v0;case 35676:return w0;case 5124:case 35670:return M0;case 35667:case 35671:return b0;case 35668:case 35672:return S0;case 35669:case 35673:return A0;case 5125:return T0;case 36294:return E0;case 36295:return C0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return I0}}var dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p0(e.type)}},fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L0(e.type)}},pc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},cc=/(\w+)(\])?(\[|\.)?/g;function Su(i,t){i.seq.push(t),i.map[t.id]=t}function D0(i,t,e){let n=i.name,s=n.length;for(cc.lastIndex=0;;){let r=cc.exec(n),o=cc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Su(e,l===void 0?new dc(a,i,t):new fc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new pc(a),Su(e,f)),e=f}}}var ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);D0(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Au(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var N0=37297,F0=0;function U0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Tu=new Wt;function O0(i){Qt._getMatrix(Tu,Qt.workingColorSpace,i);let t=`mat3( ${Tu.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case Fs:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+U0(i.getShaderSource(t),a)}else return r}function B0(i,t){let e=O0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V0={[Dl]:"Linear",[Nl]:"Reinhard",[Fl]:"Cineon",[Ul]:"ACESFilmic",[Bl]:"AgX",[Vl]:"Neutral",[Ol]:"Custom"};function G0(i,t){let e=V0[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ta=new U;function H0(){Qt.getLuminanceCoefficients(Ta);let i=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function X0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function dr(i){return i!==""}function Cu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(i){return i.replace(q0,$0)}function $0(i,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mc(e)}var Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(i){return i.replace(Y0,Z0)}function Z0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var K0={[er]:"SHADOWMAP_TYPE_PCF",[fs]:"SHADOWMAP_TYPE_VSM"};function J0(i){return K0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q0={[hi]:"ENVMAP_MODE_REFRACTION"};function ty(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ey={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[Yh]:"ENVMAP_BLENDING_MIX",[Zh]:"ENVMAP_BLENDING_ADD"};function ny(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ey[i.combine]||"ENVMAP_BLENDING_NONE"}function iy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=J0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ty(e),f=ny(e),u=W0(e),m=X0(r),y=s.createProgram(),M,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(dr).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(dr).join(`
`),d.length>0&&(d+=`
`)):(M=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),d=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Dn?G0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,B0("linearToOutputTexel",e.outputColorSpace),H0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),o=mc(o),o=Cu(o,e),o=zu(o,e),a=mc(a),a=Cu(a,e),a=zu(a,e),o=Ru(o),a=Ru(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=p+M+o,b=p+d+a,w=Au(s,s.VERTEX_SHADER,x),v=Au(s,s.FRAGMENT_SHADER,b);s.attachShader(y,w),s.attachShader(y,v),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(y)||"",R=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(v)||"",k=I.trim(),D=R.trim(),V=z.trim(),N=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,w,v);else{let W=Eu(s,w,"vertex"),K=Eu(s,v,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+W+`
`+K)}else k!==""?Ut("WebGLProgram: Program Info Log:",k):(D===""||V==="")&&(G=!1);G&&(E.diagnostics={runnable:N,programLog:k,vertexShader:{log:D,prefix:M},fragmentShader:{log:V,prefix:d}})}s.deleteShader(w),s.deleteShader(v),g=new ms(s,y),_=j0(s,y)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(y,N0)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F0++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=v,this}var sy=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yc(t),e.set(t,n)),n}},yc=class{constructor(t){this.id=sy++,this.code=t,this.usedTimes=0}};function ry(i){return i===ui||i===lr||i===cr}function oy(i,t,e,n,s,r){let o=new Bs,a=new gc,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function y(g,_,P,E,I,R){let z=E.fog,k=I.geometry,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=t.get(g.envMap||D,V),G=u[g.type],W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&Ut("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let K=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,j=K!==void 0?K.length:0,tt=0;k.morphAttributes.position!==void 0&&(tt=1),k.morphAttributes.normal!==void 0&&(tt=2),k.morphAttributes.color!==void 0&&(tt=3);let ht,B,ot,ct;if(G){let Et=Un[G];ht=Et.vertexShader,B=Et.fragmentShader}else{ht=g.vertexShader,B=g.fragmentShader;let Et=a.getVertexShaderStage(g),qt=a.getFragmentShaderStage(g);a.update(g,Et,qt),ot=Et.id,ct=qt.id}let lt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),bt=I.isInstancedMesh===!0,Xt=I.isBatchedMesh===!0,vt=!!g.map,Ot=!!g.matcap,ee=!!N,Ft=ee&&N.isPMREMTexture===!0,ae=!!g.aoMap,Kt=!!g.lightMap,he=!!g.bumpMap&&g.wireframe===!1,ne=!!g.normalMap,ze=!!g.displacementMap,ue=!!g.emissiveMap,Ae=!!g.metalnessMap,xe=!!g.roughnessMap,Je=g.anisotropy>0,H=g.clearcoat>0,Qe=g.diffuseRoughness>0,Q=g.dispersion>0,ut=g.retroreflectivity>0,q=g.iridescence>0,At=g.sheen>0,mt=g.transmission>0,_t=Je&&!!g.anisotropyMap,C=H&&!!g.clearcoatMap,S=H&&!!g.clearcoatNormalMap,O=H&&!!g.clearcoatRoughnessMap,at=Qe&&!!g.diffuseRoughnessMap,et=q&&!!g.iridescenceMap,gt=q&&!!g.iridescenceThicknessMap,pt=At&&!!g.sheenColorMap,it=At&&!!g.sheenRoughnessMap,nt=!!g.specularMap,yt=!!g.specularColorMap,Ct=!!g.specularIntensityMap,L=mt&&!!g.transmissionMap,st=mt&&!!g.thicknessMap,dt=!!g.gradientMap,xt=!!g.alphaMap,St=g.alphaTest>0,Tt=!!g.alphaHash,Bt=!!g.extensions,ft=Dn;g.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ft=i.toneMapping);let jt=Ft?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Dt={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:ht,fragmentShader:B,defines:g.defines,customVertexShaderID:ot,customFragmentShaderID:ct,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:Xt,batchingColor:Xt&&I._colorsTexture!==null,instancing:bt,instancingColor:bt&&I.instanceColor!==null,instancingMorph:bt&&I.morphTexture!==null,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:vt,matcap:Ot,envMap:ee,envMapMode:ee&&N.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?jt.length-1:null,envMapSize:Ft?jt[0].width:null,aoMap:ae,lightMap:Kt,bumpMap:he,normalMap:ne,displacementMap:ze,emissiveMap:ue,normalMapObjectSpace:ne&&g.normalMapType===Qh,normalMapTangentSpace:ne&&g.normalMapType===Kl,packedNormalMap:ne&&g.normalMapType===Kl&&ry(g.normalMap.format),metalnessMap:Ae,roughnessMap:xe,anisotropy:Je,anisotropyMap:_t,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:O,diffuseRoughness:Qe,diffuseRoughnessMap:at,dispersion:Q,retroreflection:ut,iridescence:q,iridescenceMap:et,iridescenceThicknessMap:gt,sheen:At,sheenColorMap:pt,sheenRoughnessMap:it,specularMap:nt,specularColorMap:yt,specularIntensityMap:Ct,transmission:mt,transmissionMap:L,thicknessMap:st,gradientMap:dt,opaque:g.transparent===!1&&g.blending===ci&&g.alphaToCoverage===!1,alphaMap:xt,alphaTest:St,alphaHash:Tt,combine:g.combine,mapUv:vt&&m(g.map.channel),aoMapUv:ae&&m(g.aoMap.channel),lightMapUv:Kt&&m(g.lightMap.channel),bumpMapUv:he&&m(g.bumpMap.channel),normalMapUv:ne&&m(g.normalMap.channel),displacementMapUv:ze&&m(g.displacementMap.channel),emissiveMapUv:ue&&m(g.emissiveMap.channel),metalnessMapUv:Ae&&m(g.metalnessMap.channel),roughnessMapUv:xe&&m(g.roughnessMap.channel),anisotropyMapUv:_t&&m(g.anisotropyMap.channel),clearcoatMapUv:C&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:it&&m(g.sheenRoughnessMap.channel),specularMapUv:nt&&m(g.specularMap.channel),specularColorMapUv:yt&&m(g.specularColorMap.channel),specularIntensityMapUv:Ct&&m(g.specularIntensityMap.channel),transmissionMapUv:L&&m(g.transmissionMap.channel),thicknessMapUv:st&&m(g.thicknessMap.channel),alphaMapUv:xt&&m(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ne||Je),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(vt||xt),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&ne===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:tt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:vt&&g.map.isVideoTexture===!0&&Qt.getTransfer(g.map.colorSpace)===re,decodeVideoTextureEmissive:ue&&g.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(g.emissiveMap.colorSpace)===re,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===un,flipSided:g.side===je,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Bt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&g.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function M(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)_.push(P),_.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(d(_,g),p(_,g)),_.push(g.customProgramCacheKey),_.join()}function d(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function p(g,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function x(g){let _=u[g.type],P;if(_){let E=Un[_];P=du.clone(E.uniforms)}else P=g.uniforms;return P}function b(g,_){let P=h.get(_);return P!==void 0?++P.usedTimes:(P=new iy(i,_,g,s),l.push(P),h.set(_,P)),P}function w(g){if(--g.usedTimes===0){let _=l.indexOf(g);l[_]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function v(g){a.remove(g)}function A(){a.dispose()}return{getParameters:y,getProgramCacheKey:M,getUniforms:x,acquireProgram:b,releaseProgram:w,releaseShaderCache:v,programs:l,dispose:A}}function ay(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ly(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Iu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,y,M,d,p){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:m,material:y,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:d,group:p},i[t]=x):(x.id=u.id,x.object=u,x.geometry=m,x.material=y,x.materialVariant=o(u),x.groupOrder=M,x.renderOrder=u.renderOrder,x.z=d,x.group=p),t++,x}function c(u,m,y,M,d,p,x){x.reversedDepth===!0&&(d=-d);let b=a(u,m,y,M,d,p);y.transmission>0?n.push(b):y.transparent===!0?s.push(b):e.push(b)}function l(u,m,y,M,d,p){let x=a(u,m,y,M,d,p);y.transmission>0?n.unshift(x):y.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,m){e.length>1&&e.sort(u||ly),n.length>1&&n.sort(m||Pu),s.length>1&&s.sort(m||Pu)}function f(){for(let u=t,m=i.length;u<m;u++){let y=i[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function cy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Iu,i.set(n,[o])):s>=r.length?(o=new Iu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Ht};break;case"SpotLight":e={position:new U,direction:new U,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dy=0;function fy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function py(i){let t=new hy,e=uy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new ye,o=new ye;function a(l){let h=0,f=0,u=0,m=0,y=0,M=0,d=0,p=0,x=0,b=0,w=0,v=0,A=0,g=0,_=0,P=0;l.sort(fy);for(let I=0,R=l.length;I<R;I++){let z=l[I],k=z.color,D=z.intensity,V=z.distance,N=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===ui?N=z.shadow.map.texture:N=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=k.r*D,f+=k.g*D,u+=k.b*D;else if(z.isSunLight){let G=t.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let W=z.shadow,K=e.get(z);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[y]=K,n.sunShadowMap[y]=N;let j=W.getViewportCount();for(let tt=0;tt<j;tt++)n.sunShadowMatrix[M+tt]=W.getMatrix(tt),n.sunShadowCascade[M+tt]=W._cascadeData[tt];M+=j,y++}n.sun[m]=G,m++}else if(z.isDirectionalLight){let G=t.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let W=z.shadow,K=e.get(z);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=z.shadow.matrix,v++}n.directional[d]=G,d++}else if(z.isSpotLight){let G=t.get(z);G.position.setFromMatrixPosition(z.matrixWorld),G.color.copy(k).multiplyScalar(D),G.distance=V,G.coneCos=Math.cos(z.angle),G.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),G.decay=z.decay,n.spot[x]=G;let W=z.shadow;if(z.map&&(n.spotLightMap[_]=z.map,_++,W.updateMatrices(z),z.castShadow&&P++),n.spotLightMatrix[x]=W.matrix,z.castShadow){let K=e.get(z);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=N,g++}x++}else if(z.isRectAreaLight){let G=t.get(z);G.color.copy(k).multiplyScalar(D),G.halfWidth.set(z.width*.5,0,0),G.halfHeight.set(0,z.height*.5,0),n.rectArea[b]=G,b++}else if(z.isPointLight){let G=t.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),G.distance=z.distance,G.decay=z.decay,z.castShadow){let W=z.shadow,K=e.get(z);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=z.shadow.matrix,A++}n.point[p]=G,p++}else if(z.isHemisphereLight){let G=t.get(z);G.skyColor.copy(z.color).multiplyScalar(D),G.groundColor.copy(z.groundColor).multiplyScalar(D),n.hemi[w]=G,w++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==m||E.directionalLength!==d||E.pointLength!==p||E.spotLength!==x||E.rectAreaLength!==b||E.hemiLength!==w||E.numSunShadows!==y||E.numDirectionalShadows!==v||E.numPointShadows!==A||E.numSpotShadows!==g||E.numSpotMaps!==_)&&(n.sun.length=m,n.directional.length=d,n.spot.length=x,n.rectArea.length=b,n.point.length=p,n.hemi.length=w,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+_-P,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=P,E.sunLength=m,E.directionalLength=d,E.pointLength=p,E.spotLength=x,E.rectAreaLength=b,E.hemiLength=w,E.numSunShadows=y,E.numDirectionalShadows=v,E.numPointShadows=A,E.numSpotShadows=g,E.numSpotMaps=_,n.version=dy++)}function c(l,h){let f=0,u=0,m=0,y=0,M=0,d=0,p=h.matrixWorldInverse;for(let x=0,b=l.length;x<b;x++){let w=l[x];if(w.isSunLight){let v=n.sun[f];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(p),f++}else if(w.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(w.isSpotLight){let v=n.spot[y];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),y++}else if(w.isRectAreaLight){let v=n.rectArea[M];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),M++}else if(w.isPointLight){let v=n.point[m];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),m++}else if(w.isHemisphereLight){let v=n.hemi[d];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(p),d++}}}return{setup:a,setupView:c,state:n}}function Lu(i){let t=new py(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function my(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lu(i),t.set(s,[a])):r>=o.length?(a=new Lu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
}`,xy=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],_y=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Du=new ye,ur=new U,hc=new U;function vy(i,t,e){let n=new ki,s=new It,r=new It,o=new ge,a=new Eo,c=new Co,l={},h=e.maxTextureSize,f={[hn]:je,[je]:hn,[un]:un},u=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:gy,fragmentShader:yy}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let y=new ve;y.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new we(y,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let p=this.type;this.render=function(A,g,_){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;this.type===Rh&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let P=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Ln),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let z=p!==this.type;z&&g.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(D=>D.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,D=A.length;k<D;k++){let V=A[k],N=V.shadow;if(N===void 0){Ut("WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let G=N.getFrameExtents();s.multiply(G),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,N.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=W,N.map===null||z===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===fs){if(V.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new De(s.x,s.y,{format:ui,type:wn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),N.map.texture.name=V.name+".shadowMap",N.map.depthTexture=new vn(s.x,s.y,Be),N.map.depthTexture.name=V.name+".shadowMapDepth",N.map.depthTexture.format=kn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ce,N.map.depthTexture.magFilter=ce}else V.isPointLight?(N.map=new fr(s.x),N.map.depthTexture=new qs(s.x,on)):(N.map=new De(s.x,s.y),N.map.depthTexture=new vn(s.x,s.y,on)),N.map.depthTexture.name=V.name+".shadowMap",N.map.depthTexture.format=kn,this.type===er?(N.map.depthTexture.compareFunction=W?Ql:Jl,N.map.depthTexture.minFilter=Le,N.map.depthTexture.magFilter=Le):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ce,N.map.depthTexture.magFilter=ce);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let K=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();V.isPointLight!==!0&&N.updateMatrices(V,_);let j=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:_.layers;for(let tt=0;tt<K;tt++){let ht=N.getCamera(tt);if(V.isPointLight){let B=N.camera,ot=N.matrix,ct=V.distance||B.far;ct!==B.far&&(B.far=ct,B.updateProjectionMatrix()),ur.setFromMatrixPosition(V.matrixWorld),B.position.copy(ur),hc.copy(B.position),hc.add(xy[tt]),B.up.copy(_y[tt]),B.lookAt(hc),B.updateMatrixWorld(),ot.makeTranslation(-ur.x,-ur.y,-ur.z),Du.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Du,B.coordinateSystem,B.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(N.map),i.clear());let B=N.getViewport(tt);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),R.viewport(o)}n=N.getFrustum(tt),w(g,_,ht,V,j,this.type)}N.isPointLightShadow!==!0&&this.type===fs&&x(N,_),N.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(P,E,I)};function x(A,g){let _=t.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new De(s.x,s.y,{format:ui,type:wn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(g,null,_,u,M,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(g,null,_,m,M,null)}function b(A,g,_,P){let E=null,I=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)E=I;else if(E=_.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let R=E.uuid,z=g.uuid,k=l[R];k===void 0&&(k={},l[R]=k);let D=k[z];D===void 0&&(D=E.clone(),k[z]=D,g.addEventListener("dispose",v)),E=D}if(E.visible=g.visible,E.wireframe=g.wireframe,P===fs?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:f[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=i.properties.get(E);R.light=_}return E}function w(A,g,_,P,E,I){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===fs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);let k=t.update(A),D=A.material;if(Array.isArray(D)){let V=k.groups;for(let N=0,G=V.length;N<G;N++){let W=V[N],K=D[W.materialIndex];if(K&&K.visible){let j=b(A,K,P,I);A.onBeforeShadow(i,A,g,_,k,j,W),i.renderBufferDirect(_,null,k,j,A,W),A.onAfterShadow(i,A,g,_,k,j,W)}}}else if(D.visible){let V=b(A,D,P,I);A.onBeforeShadow(i,A,g,_,k,V,null),i.renderBufferDirect(_,null,k,V,A,null),A.onAfterShadow(i,A,g,_,k,V,null)}}let z=A.children;for(let k=0,D=z.length;k<D;k++)w(z[k],g,_,P,E,I)}function v(A){A.target.removeEventListener("dispose",v);for(let _ in l){let P=l[_],E=A.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function wy(i,t){function e(){let L=!1,st=new ge,dt=null,xt=new ge(0,0,0,0);return{setMask:function(St){dt!==St&&!L&&(i.colorMask(St,St,St,St),dt=St)},setLocked:function(St){L=St},setClear:function(St,Tt,Bt,ft,jt){jt===!0&&(St*=ft,Tt*=ft,Bt*=ft),st.set(St,Tt,Bt,ft),xt.equals(st)===!1&&(i.clearColor(St,Tt,Bt,ft),xt.copy(st))},reset:function(){L=!1,dt=null,xt.set(-1,0,0,0)}}}function n(){let L=!1,st=!1,dt=null,xt=null,St=null;return{setReversed:function(Tt){if(st!==Tt){let Bt=t.get("EXT_clip_control");Tt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),st=Tt;let ft=St;St=null,this.setClear(ft)}},getReversed:function(){return st},setTest:function(Tt){Tt?rt(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(Tt){dt!==Tt&&!L&&(i.depthMask(Tt),dt=Tt)},setFunc:function(Tt){if(st&&(Tt=hu[Tt]),xt!==Tt){switch(Tt){case to:i.depthFunc(i.NEVER);break;case eo:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case so:i.depthFunc(i.GEQUAL);break;case is:i.depthFunc(i.GREATER);break;case ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Tt}},setLocked:function(Tt){L=Tt},setClear:function(Tt){St!==Tt&&(St=Tt,st&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){L=!1,dt=null,xt=null,St=null,st=!1}}}function s(){let L=!1,st=null,dt=null,xt=null,St=null,Tt=null,Bt=null,ft=null,jt=null;return{setTest:function(Dt){L||(Dt?rt(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(Dt){st!==Dt&&!L&&(i.stencilMask(Dt),st=Dt)},setFunc:function(Dt,Et,qt){(dt!==Dt||xt!==Et||St!==qt)&&(i.stencilFunc(Dt,Et,qt),dt=Dt,xt=Et,St=qt)},setOp:function(Dt,Et,qt){(Tt!==Dt||Bt!==Et||ft!==qt)&&(i.stencilOp(Dt,Et,qt),Tt=Dt,Bt=Et,ft=qt)},setLocked:function(Dt){L=Dt},setClear:function(Dt){jt!==Dt&&(i.clearStencil(Dt),jt=Dt)},reset:function(){L=!1,st=null,dt=null,xt=null,St=null,Tt=null,Bt=null,ft=null,jt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},m=new WeakMap,y=[],M=null,d=!1,p=null,x=null,b=null,w=null,v=null,A=null,g=null,_=new Ht(0,0,0),P=0,E=!1,I=null,R=null,z=null,k=null,D=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=G>=1):W.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=G>=2);let K=null,j={},tt=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),B=new ge().fromArray(tt),ot=new ge().fromArray(ht);function ct(L,st,dt,xt){let St=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(L,Tt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<dt;Bt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(st+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Tt}let lt={};lt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(ns),ne(!1),ze(Cl),rt(i.CULL_FACE),Kt(Ln);function rt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function bt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Xt(L,st){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===st&&u[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),u[i.DRAW_FRAMEBUFFER]=st,u[i.READ_FRAMEBUFFER]=st,!0):u[L]===st?!1:(i.bindFramebuffer(L,st),u[L]=st,!0)}function vt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function Ot(L,st){let dt=y,xt=!1;if(L){dt=m.get(st),dt===void 0&&(dt=[],m.set(st,dt));let St=L.textures;if(dt.length!==St.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Bt=St.length;Tt<Bt;Tt++)dt[Tt]=i.COLOR_ATTACHMENT0+Tt;dt.length=St.length,xt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(dt)}function ee(L){return M!==L?(i.useProgram(L),M=L,!0):!1}let Ft={[Ii]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};Ft[Lh]=i.MIN,Ft[Dh]=i.MAX;let ae={[Nh]:i.ZERO,[Fh]:i.ONE,[Uh]:i.SRC_COLOR,[Pl]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[Bh]:i.DST_ALPHA,[Oh]:i.ONE_MINUS_SRC_COLOR,[Il]:i.ONE_MINUS_SRC_ALPHA,[Hh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[Xh]:i.CONSTANT_COLOR,[jh]:i.ONE_MINUS_CONSTANT_COLOR,[qh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(L,st,dt,xt,St,Tt,Bt,ft,jt,Dt){if(L===Ln){d===!0&&(bt(i.BLEND),d=!1);return}if(d===!1&&(rt(i.BLEND),d=!0),L!==kh){if(L!==p||Dt!==E){if((x!==Ii||v!==Ii)&&(i.blendEquation(i.FUNC_ADD),x=Ii,v=Ii),Dt)switch(L){case ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zl:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",L);break}else switch(L){case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rl:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",L);break}b=null,w=null,A=null,g=null,_.set(0,0,0),P=0,p=L,E=Dt}return}St=St||st,Tt=Tt||dt,Bt=Bt||xt,(st!==x||St!==v)&&(i.blendEquationSeparate(Ft[st],Ft[St]),x=st,v=St),(dt!==b||xt!==w||Tt!==A||Bt!==g)&&(i.blendFuncSeparate(ae[dt],ae[xt],ae[Tt],ae[Bt]),b=dt,w=xt,A=Tt,g=Bt),(ft.equals(_)===!1||jt!==P)&&(i.blendColor(ft.r,ft.g,ft.b,jt),_.copy(ft),P=jt),p=L,E=!1}function he(L,st){L.side===un?bt(i.CULL_FACE):rt(i.CULL_FACE);let dt=L.side===je;st&&(dt=!dt),ne(dt),L.blending===ci&&L.transparent===!1?Kt(Ln):Kt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let xt=L.stencilWrite;a.setTest(xt),xt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ae(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function ze(L){L!==Ch?(rt(i.CULL_FACE),L!==R&&(L===Cl?i.cullFace(i.BACK):L===zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),R=L}function ue(L){L!==z&&(N&&i.lineWidth(L),z=L)}function Ae(L,st,dt){L?(rt(i.POLYGON_OFFSET_FILL),(k!==st||D!==dt)&&(k=st,D=dt,o.getReversed()&&(st=-st,dt=-dt),i.polygonOffset(st,dt))):bt(i.POLYGON_OFFSET_FILL)}function xe(L){L?rt(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function Je(L){L===void 0&&(L=i.TEXTURE0+V-1),K!==L&&(i.activeTexture(L),K=L)}function H(L,st,dt){dt===void 0&&(K===null?dt=i.TEXTURE0+V-1:dt=K);let xt=j[dt];xt===void 0&&(xt={type:void 0,texture:void 0},j[dt]=xt),(xt.type!==L||xt.texture!==st)&&(K!==dt&&(i.activeTexture(dt),K=dt),i.bindTexture(L,st||lt[L]),xt.type=L,xt.texture=st)}function Qe(){let L=j[K];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Q(){try{i.compressedTexImage2D(...arguments)}catch(L){Vt("WebGLState:",L)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(L){Vt("WebGLState:",L)}}function q(){try{i.texSubImage2D(...arguments)}catch(L){Vt("WebGLState:",L)}}function At(){try{i.texSubImage3D(...arguments)}catch(L){Vt("WebGLState:",L)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Vt("WebGLState:",L)}}function _t(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Vt("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){Vt("WebGLState:",L)}}function S(){try{i.texStorage3D(...arguments)}catch(L){Vt("WebGLState:",L)}}function O(){try{i.texImage2D(...arguments)}catch(L){Vt("WebGLState:",L)}}function at(){try{i.texImage3D(...arguments)}catch(L){Vt("WebGLState:",L)}}function et(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function gt(L,st){f[L]!==st&&(i.pixelStorei(L,st),f[L]=st)}function pt(L){B.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),B.copy(L))}function it(L){ot.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ot.copy(L))}function nt(L,st){let dt=l.get(st);dt===void 0&&(dt=new WeakMap,l.set(st,dt));let xt=dt.get(L);xt===void 0&&(xt=i.getUniformBlockIndex(st,L.name),i.uniformBlockBinding(st,xt,xt),dt.set(L,xt))}function yt(L,st,dt){let St=l.get(st).get(L);c[St]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,dt),c[St]=dt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,j={},u={},c={},m=new WeakMap,y=[],M=null,d=!1,p=null,x=null,b=null,w=null,v=null,A=null,g=null,_=new Ht(0,0,0),P=0,E=!1,I=null,R=null,z=null,k=null,D=null,B.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:bt,bindFramebuffer:Xt,getBoundFramebuffer:vt,drawBuffers:Ot,useProgram:ee,setBlending:Kt,setMaterial:he,setFlipSided:ne,setCullFace:ze,setLineWidth:ue,setPolygonOffset:Ae,setScissorTest:xe,activeTexture:Je,bindTexture:H,unbindTexture:Qe,compressedTexImage2D:Q,compressedTexImage3D:ut,texImage2D:O,texImage3D:at,pixelStorei:gt,getParameter:et,updateUBOMapping:nt,uniformBlockBinding:yt,texStorage2D:C,texStorage3D:S,texSubImage2D:q,texSubImage3D:At,compressedTexSubImage2D:mt,compressedTexSubImage3D:_t,scissor:pt,viewport:it,reset:Ct}}function My(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,h=new WeakMap,f=new Set,u,m=new WeakMap,y=new Set,M=new FinalizationRegistry(C=>y.delete(C)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return d?new OffscreenCanvas(C,S):ss("canvas")}function x(C,S,O){let at=1,et=_t(C);if((et.width>O||et.height>O)&&(at=O/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let gt=Math.floor(at*et.width),pt=Math.floor(at*et.height);u===void 0&&(u=p(gt,pt));let it=S?p(gt,pt):u;return it.width=gt,it.height=pt,it.getContext("2d").drawImage(C,0,0,gt,pt),Ut("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+gt+"x"+pt+")."),it}else return"data"in C&&Ut("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function b(C){return C.type===Be&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function w(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,S,O,at,et,gt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;at&&(pt=t.get("EXT_texture_norm16"),pt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=S;if(S===i.RED&&(O===i.FLOAT&&(it=i.R32F),O===i.HALF_FLOAT&&(it=i.R16F),O===i.UNSIGNED_BYTE&&(it=i.R8),O===i.UNSIGNED_SHORT&&pt&&(it=pt.R16_EXT),O===i.SHORT&&pt&&(it=pt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(it=i.R8UI),O===i.UNSIGNED_SHORT&&(it=i.R16UI),O===i.UNSIGNED_INT&&(it=i.R32UI),O===i.BYTE&&(it=i.R8I),O===i.SHORT&&(it=i.R16I),O===i.INT&&(it=i.R32I)),S===i.RG&&(O===i.FLOAT&&(it=i.RG32F),O===i.HALF_FLOAT&&(it=i.RG16F),O===i.UNSIGNED_BYTE&&(it=i.RG8),O===i.UNSIGNED_SHORT&&pt&&(it=pt.RG16_EXT),O===i.SHORT&&pt&&(it=pt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(it=i.RG8UI),O===i.UNSIGNED_SHORT&&(it=i.RG16UI),O===i.UNSIGNED_INT&&(it=i.RG32UI),O===i.BYTE&&(it=i.RG8I),O===i.SHORT&&(it=i.RG16I),O===i.INT&&(it=i.RG32I)),S===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(it=i.RGB8UI),O===i.UNSIGNED_SHORT&&(it=i.RGB16UI),O===i.UNSIGNED_INT&&(it=i.RGB32UI),O===i.BYTE&&(it=i.RGB8I),O===i.SHORT&&(it=i.RGB16I),O===i.INT&&(it=i.RGB32I)),S===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),O===i.UNSIGNED_INT&&(it=i.RGBA32UI),O===i.BYTE&&(it=i.RGBA8I),O===i.SHORT&&(it=i.RGBA16I),O===i.INT&&(it=i.RGBA32I)),S===i.RGB&&(O===i.UNSIGNED_SHORT&&pt&&(it=pt.RGB16_EXT),O===i.SHORT&&pt&&(it=pt.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),S===i.RGBA){let nt=gt?Fs:Qt.getTransfer(et);O===i.FLOAT&&(it=i.RGBA32F),O===i.HALF_FLOAT&&(it=i.RGBA16F),O===i.UNSIGNED_BYTE&&(it=nt===re?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&pt&&(it=pt.RGBA16_EXT),O===i.SHORT&&pt&&(it=pt.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function g(C,S){let O;return C?S===null||S===on||S===Di?O=i.DEPTH24_STENCIL8:S===Be?O=i.DEPTH32F_STENCIL8:S===ps&&(O=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===on||S===Di?O=i.DEPTH_COMPONENT24:S===Be?O=i.DEPTH_COMPONENT32F:S===ps&&(O=i.DEPTH_COMPONENT16),O}function _(C,S){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==ce&&C.minFilter!==Le?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function P(C){let S=new WeakRef(C);n.get(C).__ref=S,y.add(S),M.register(C,S,S)}function E(C){let S=n.get(C).__ref;S!==void 0&&(y.delete(S),M.unregister(S))}function I(C){z(C.target)}function R(C){k(C.target)}function z(C){C.removeEventListener("dispose",I),E(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function k(C){C.removeEventListener("dispose",R),E(C),G(C)}function D(){for(let C of y){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?k(S):z(S))}y.clear(),f.clear()}function V(C){let S=n.get(C);if(S.__webglInit===void 0)return;let O=C.source,at=m.get(O);if(at){let et=at[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&N(C),Object.keys(at).length===0&&m.delete(O)}n.remove(C)}function N(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let O=C.source,at=m.get(O);delete at[S.__cacheKey],o.memory.textures--}function G(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let O=C.depthTexture;if(O&&O.renderTarget===C&&z(O),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let gt=0;gt<S.__webglFramebuffer[et].length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[et][gt]);else i.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)i.deleteFramebuffer(S.__webglFramebuffer[et]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let at=C.textures;for(let et=0,gt=at.length;et<gt;et++){let pt=n.get(at[et]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(at[et])}n.remove(C)}let W=0;function K(){W=0}function j(){return W}function tt(C){W=C}function ht(){let C=W;return C>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function B(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function ot(C,S){let O=n.get(C);if(C.isVideoTexture&&At(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let at=C.image;if(at===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(O,C,S);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function ct(C,S){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){Kt(O,C,S);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function lt(C,S){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){Kt(O,C,S);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function rt(C,S){let O=n.get(C);if(C.version>0&&O.__version!==C.version){he(O,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}let bt={[oo]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},Xt={[ce]:i.NEAREST,[Vo]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[Kh]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},vt={[eu]:i.NEVER,[tc]:i.ALWAYS,[nu]:i.LESS,[Jl]:i.LEQUAL,[iu]:i.EQUAL,[Ql]:i.GEQUAL,[su]:i.GREATER,[ru]:i.NOTEQUAL};function Ot(C,S){let O=S.magFilter,at=S.minFilter;if(S.type===Be&&S.format!==kn&&S.format!==Nn&&t.has("OES_texture_float_linear")===!1&&((O!==ce||at!==ce&&at!==Vo)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=ce,at=at!==ce&&at!==Le&&S.mipmaps.length>0?Vo:ce),i.texParameteri(C,i.TEXTURE_WRAP_S,bt[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,bt[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,bt[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Xt[O]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Xt[at]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,vt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ce||S.minFilter!==Hl&&S.minFilter!==Li||S.type===Be&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ee(C,S){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",I),P(S));let at=S.source,et=m.get(at);et===void 0&&(et={},m.set(at,et));let gt=B(S);if(gt!==C.__cacheKey){et[gt]===void 0&&(et[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),et[gt].usedTimes++;let pt=et[C.__cacheKey];pt!==void 0&&(et[C.__cacheKey].usedTimes--,pt.usedTimes===0&&N(S)),C.__cacheKey=gt,C.__webglTexture=et[gt].texture}return O}function Ft(C,S,O){return Math.floor(Math.floor(C/O)/S)}function ae(C,S,O,at){let gt=C.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,O,at,S.data);else{gt.sort((Ct,L)=>Ct.start-L.start);let pt=0;for(let Ct=1;Ct<gt.length;Ct++){let L=gt[pt],st=gt[Ct],dt=L.start+L.count,xt=Ft(st.start,S.width,4),St=Ft(L.start,S.width,4);st.start<=dt+1&&xt===St&&Ft(st.start+st.count-1,S.width,4)===xt?L.count=Math.max(L.count,st.start+st.count-L.start):(++pt,gt[pt]=st)}gt.length=pt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ct=0,L=gt.length;Ct<L;Ct++){let st=gt[Ct],dt=Math.floor(st.start/4),xt=Math.ceil(st.count/4),St=dt%S.width,Tt=Math.floor(dt/S.width),Bt=xt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,St,Tt,Bt,ft,O,at,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function Kt(C,S,O){let at=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=i.TEXTURE_3D);let et=ee(C,S),gt=S.source;e.bindTexture(at,C.__webglTexture,i.TEXTURE0+O);let pt=n.get(gt);if(gt.version!==pt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=Qt.getPrimaries(Qt.workingColorSpace),jt=S.colorSpace===Mn?null:Qt.getPrimaries(S.colorSpace),Dt=S.colorSpace===Mn||ft===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=x(S.image,!1,s.maxTextureSize);nt=mt(S,nt);let yt=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type),L=A(S.internalFormat,yt,Ct,S.normalized,S.colorSpace,S.isVideoTexture);Ot(at,S);let st,dt=S.mipmaps,xt=S.isVideoTexture!==!0,St=pt.__version===void 0||et===!0,Tt=gt.dataReady,Bt=_(S,nt);if(S.isDepthTexture)L=g(S.format===Nn,S.type),St&&(xt?e.texStorage2D(i.TEXTURE_2D,1,L,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,L,nt.width,nt.height,0,yt,Ct,null));else if(S.isDataTexture)if(dt.length>0){xt&&St&&e.texStorage2D(i.TEXTURE_2D,Bt,L,dt[0].width,dt[0].height);for(let ft=0,jt=dt.length;ft<jt;ft++)st=dt[ft],xt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,st.width,st.height,yt,Ct,st.data):e.texImage2D(i.TEXTURE_2D,ft,L,st.width,st.height,0,yt,Ct,st.data);S.generateMipmaps=!1}else xt?(St&&e.texStorage2D(i.TEXTURE_2D,Bt,L,nt.width,nt.height),Tt&&ae(S,nt,yt,Ct)):e.texImage2D(i.TEXTURE_2D,0,L,nt.width,nt.height,0,yt,Ct,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,dt[0].width,dt[0].height,nt.depth);for(let ft=0,jt=dt.length;ft<jt;ft++)if(st=dt[ft],S.format!==qe)if(yt!==null)if(xt){if(Tt)if(S.layerUpdates.size>0){let Dt=lc(st.width,st.height,S.format,S.type);for(let Et of S.layerUpdates){let qt=st.data.subarray(Et*Dt/st.data.BYTES_PER_ELEMENT,(Et+1)*Dt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Et,st.width,st.height,1,yt,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,st.width,st.height,nt.depth,yt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,L,st.width,st.height,nt.depth,0,st.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,st.width,st.height,nt.depth,yt,Ct,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,L,st.width,st.height,nt.depth,0,yt,Ct,st.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xt&&St&&e.texStorage2D(i.TEXTURE_2D,Bt,L,dt[0].width,dt[0].height);for(let ft=0,jt=dt.length;ft<jt;ft++)st=dt[ft],S.format!==qe?yt!==null?xt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,st.width,st.height,yt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,L,st.width,st.height,0,st.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,st.width,st.height,yt,Ct,st.data):e.texImage2D(i.TEXTURE_2D,ft,L,st.width,st.height,0,yt,Ct,st.data)}else if(S.isDataArrayTexture)if(xt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,nt.width,nt.height,nt.depth),Tt)if(S.layerUpdates.size>0){let ft=lc(nt.width,nt.height,S.format,S.type);for(let jt of S.layerUpdates){let Dt=nt.data.subarray(jt*ft/nt.data.BYTES_PER_ELEMENT,(jt+1)*ft/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,nt.width,nt.height,1,yt,Ct,Dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,yt,Ct,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,nt.width,nt.height,nt.depth,0,yt,Ct,nt.data);else if(S.isData3DTexture)xt?(St&&e.texStorage3D(i.TEXTURE_3D,Bt,L,nt.width,nt.height,nt.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,yt,Ct,nt.data)):e.texImage3D(i.TEXTURE_3D,0,L,nt.width,nt.height,nt.depth,0,yt,Ct,nt.data);else if(S.isFramebufferTexture){if(St)if(xt)e.texStorage2D(i.TEXTURE_2D,Bt,L,nt.width,nt.height);else{let ft=nt.width,jt=nt.height;for(let Dt=0;Dt<Bt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,L,ft,jt,0,yt,Ct,null),ft>>=1,jt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ft){ft.appendChild(nt),f.add(S),ft.onpaint=qt=>{let be=qt.changedElements;for(let dn of f)be.includes(dn.image)&&(dn.needsUpdate=!0)},ft.requestPaint();return}let jt;try{jt=ft.getElementImageDefaultSize(nt)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;ft.requestPaint();return}let Dt=Math.ceil(jt.width),Et=Math.ceil(jt.height);if(Dt===0||Et===0)return;(St||C.__width!==Dt||C.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Dt,C.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Dt,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(xt&&St){let ft=_t(dt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,L,ft.width,ft.height)}for(let ft=0,jt=dt.length;ft<jt;ft++)st=dt[ft],xt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,yt,Ct,st):e.texImage2D(i.TEXTURE_2D,ft,L,yt,Ct,st);S.generateMipmaps=!1}else if(xt){if(St){let ft=_t(nt);e.texStorage2D(i.TEXTURE_2D,Bt,L,ft.width,ft.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Ct,nt)}else e.texImage2D(i.TEXTURE_2D,0,L,yt,Ct,nt);b(S)&&S.mipmapsAutoUpdate===!0&&w(at),pt.__version=gt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function he(C,S,O){if(S.image.length!==6)return;let at=ee(C,S),et=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);let gt=n.get(et);if(et.version!==gt.__version||at===!0){e.activeTexture(i.TEXTURE0+O);let pt=Qt.getPrimaries(Qt.workingColorSpace),it=S.colorSpace===Mn?null:Qt.getPrimaries(S.colorSpace),nt=S.colorSpace===Mn||pt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let yt=S.isCompressedTexture||S.image[0].isCompressedTexture,Ct=S.image[0]&&S.image[0].isDataTexture,L=[];for(let Et=0;Et<6;Et++)!yt&&!Ct?L[Et]=x(S.image[Et],!0,s.maxCubemapSize):L[Et]=Ct?S.image[Et].image:S.image[Et],L[Et]=mt(S,L[Et]);let st=L[0],dt=r.convert(S.format,S.colorSpace),xt=r.convert(S.type),St=A(S.internalFormat,dt,xt,S.normalized,S.colorSpace),Tt=S.isVideoTexture!==!0,Bt=gt.__version===void 0||at===!0,ft=et.dataReady,jt=_(S,st);Ot(i.TEXTURE_CUBE_MAP,S);let Dt;if(S.isDepthTexture){if(St=g(S.format===Nn,S.type),Bt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,st.width,st.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,St,st.width,st.height,0,dt,xt,null)}else if(yt){Tt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,St,st.width,st.height);for(let Et=0;Et<6;Et++){Dt=L[Et].mipmaps;for(let qt=0;qt<Dt.length;qt++){let be=Dt[qt];S.format!==qe?dt!==null?Tt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,0,0,be.width,be.height,dt,be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,St,be.width,be.height,0,be.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,0,0,be.width,be.height,dt,xt,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,St,be.width,be.height,0,dt,xt,be.data)}}}else{if(Dt=S.mipmaps,Tt&&Bt){Dt.length>0&&jt++;let Et=_t(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,St,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Ct){Tt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,L[Et].width,L[Et].height,dt,xt,L[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,St,L[Et].width,L[Et].height,0,dt,xt,L[Et].data);for(let qt=0;qt<Dt.length;qt++){let dn=Dt[qt].image[Et].image;Tt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,0,0,dn.width,dn.height,dt,xt,dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,St,dn.width,dn.height,0,dt,xt,dn.data)}}else{Tt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,dt,xt,L[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,St,dt,xt,L[Et]);for(let qt=0;qt<Dt.length;qt++){let be=Dt[qt];Tt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,0,0,dt,xt,be.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,St,dt,xt,be.image[Et])}}}b(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),gt.__version=et.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ne(C,S,O,at,et,gt){let pt=r.convert(O.format,O.colorSpace),it=r.convert(O.type),nt=A(O.internalFormat,pt,it,O.normalized,O.colorSpace),yt=n.get(S),Ct=n.get(O);if(Ct.__renderTarget=S,!yt.__hasExternalTextures){let L=Math.max(1,S.width>>gt),st=Math.max(1,S.height>>gt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,gt,nt,L,st,S.depth,0,pt,it,null):e.texImage2D(et,gt,nt,L,st,0,pt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),q(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,et,Ct.__webglTexture,0,ut(S)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,et,Ct.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(C,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let at=S.depthTexture,et=at&&at.isDepthTexture?at.type:null,gt=g(S.stencilBuffer,et),pt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;q(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(S),gt,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(S),gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,gt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,C)}else{let at=S.textures;for(let et=0;et<at.length;et++){let gt=at[et],pt=r.convert(gt.format,gt.colorSpace),it=r.convert(gt.type),nt=A(gt.internalFormat,pt,it,gt.normalized,gt.colorSpace);q(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(S),nt,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(S),nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,nt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(C,S,O){let at=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(S.depthTexture);et.__renderTarget=S;let gt=at?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||gt.width!==S.width||gt.height!==S.height)&&(gt.width=S.width,gt.height=S.height,S.depthTexture.needsUpdate=!0),at?rt(S.depthTexture,0):ot(S.depthTexture,0);let pt=et.__webglTexture,it=ut(S),nt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,yt=S.depthTexture.format===Nn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===kn)q(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,nt,pt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,yt,nt,pt,0);else if(S.depthTexture.format===Nn)q(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,nt,pt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,yt,nt,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(C){let S=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let at=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=at}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(O)for(let at=0;at<6;at++)ue(S.__webglFramebuffer[at],C,at);else C.texture.mipmaps.length>0?ue(S.__webglFramebuffer[0],C,0):ue(S.__webglFramebuffer,C,0);else if(O){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=i.createRenderbuffer(),ze(S.__webglDepthbuffer[at],C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,gt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ze(S.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(C,S,O){let at=n.get(C);S!==void 0&&ne(at.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ae(C)}function Je(C){let S=C.texture,O=n.get(C),at=n.get(S);C.addEventListener("dispose",R),P(C);let et=C.textures,gt=C.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=S.version,o.memory.textures++),gt){O.__webglFramebuffer=[];for(let it=0;it<6;it++)if(S.mipmaps.length>0){O.__webglFramebuffer[it]=[];for(let nt=0;nt<S.mipmaps.length;nt++)O.__webglFramebuffer[it][nt]=i.createFramebuffer()}else O.__webglFramebuffer[it]=i.createFramebuffer()}else{if(S.mipmaps.length>0){O.__webglFramebuffer=[];for(let it=0;it<S.mipmaps.length;it++)O.__webglFramebuffer[it]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(pt)for(let it=0,nt=et.length;it<nt;it++){let yt=n.get(et[it]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&q(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let it=0;it<et.length;it++){let nt=et[it];O.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[it]);let yt=r.convert(nt.format,nt.colorSpace),Ct=r.convert(nt.type),L=A(nt.internalFormat,yt,Ct,nt.normalized,nt.colorSpace,C.isXRRenderTarget===!0),st=ut(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,O.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,S);for(let it=0;it<6;it++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)ne(O.__webglFramebuffer[it][nt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,nt);else ne(O.__webglFramebuffer[it],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);b(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let it=0,nt=et.length;it<nt;it++){let yt=et[it],Ct=n.get(yt),L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Ct.__webglTexture),Ot(L,yt),ne(O.__webglFramebuffer,C,yt,i.COLOR_ATTACHMENT0+it,L,0),b(yt)&&w(L)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,at.__webglTexture),Ot(it,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)ne(O.__webglFramebuffer[nt],C,S,i.COLOR_ATTACHMENT0,it,nt);else ne(O.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,it,0);b(S)?w(it):S.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ae(C)}function H(C){let S=C.textures;for(let O=0,at=S.length;O<at;O++){let et=S[O];if(b(et)&&et.mipmapsAutoUpdate===!0){let gt=v(C),pt=n.get(et).__webglTexture;e.bindTexture(gt,pt),w(gt),e.unbindTexture()}}}let Qe=[];function Q(C){if(C.samples>0){if(q(C)===!1){let S=C.textures,O=C.width,at=C.height,et=i.COLOR_BUFFER_BIT,gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(C),it=S.length>1;if(it)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[yt]);let Ct=n.get(S[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,O,at,0,0,O,at,et,i.NEAREST),c===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Qe.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[yt]);let Ct=n.get(S[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ut(C){return Math.min(s.maxSamples,C.samples)}function q(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function mt(C,S){let O=C.colorSpace,at=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Ci&&O!==Mn&&(Qt.getTransfer(O)===re?(at!==qe||et!==rn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",O)),S}function _t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=ht,this.resetTextureUnits=K,this.getTextureUnits=j,this.setTextureUnits=tt,this.setTexture2D=ot,this.setTexture2DArray=ct,this.setTexture3D=lt,this.setTextureCube=rt,this.rebindTextures=xe,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=q,this.dispose=D}function by(i,t){function e(n,s=Mn){let r,o=Qt.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wl)return i.BYTE;if(n===Xl)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===on)return i.UNSIGNED_INT;if(n===Be)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===Yl)return i.RGB;if(n===qe)return i.RGBA;if(n===kn)return i.DEPTH_COMPONENT;if(n===Nn)return i.DEPTH_STENCIL;if(n===Zl)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===ui)return i.RG;if(n===jo)return i.RG_INTEGER;if(n===qo)return i.RGBA_INTEGER;if(n===sr||n===rr||n===or||n===ar)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Yo||n===Zo||n===Ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===Qo||n===ta||n===ea||n===na||n===lr||n===ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jo||n===Qo)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ta)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ea)return r.COMPRESSED_R11_EAC;if(n===na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===lr)return r.COMPRESSED_RG11_EAC;if(n===ia)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===ya)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ra)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===aa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===la)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ca)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ha)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ua)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===da)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ma)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ga)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===_a||n===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xa)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wa||n===Ma||n===cr||n===ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`,xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $s(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Me({vertexShader:Sy,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends Pn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,y=null,M=typeof XRWebGLBinding<"u",d=new xc,p={},x=e.getContextAttributes(),b=null,w=null,v=[],A=[],g=new It,_=null,P=null,E=new We;E.viewport=new ge;let I=new We;I.viewport=new ge;let R=[E,I],z=new Bo,k=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let ot=v[B];return ot===void 0&&(ot=new as,v[B]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(B){let ot=v[B];return ot===void 0&&(ot=new as,v[B]=ot),ot.getGripSpace()},this.getHand=function(B){let ot=v[B];return ot===void 0&&(ot=new as,v[B]=ot),ot.getHandSpace()};function V(B){let ot=A.indexOf(B.inputSource);if(ot===-1)return;let ct=v[ot];ct!==void 0&&(ct.update(B.inputSource,B.frame,l||o),ct.dispatchEvent({type:B.type,data:B.inputSource}))}function N(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let B=0;B<v.length;B++){let ot=A[B];ot!==null&&(A[B]=null,v[B].disconnect(ot))}k=null,D=null,d.reset();for(let B in p)delete p[B];if(t.setRenderTarget(b),m=null,u=null,f=null,s=null,w=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(g.width,g.height,!1),P!==null){let B=P.camera;B.fov=P.fov,B.zoom=P.zoom,B.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,lt=null,rt=null;x.depth&&(rt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=x.stencil?Nn:kn,lt=x.stencil?Di:on);let bt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new De(u.textureWidth,u.textureHeight,{format:qe,type:rn,depthTexture:new vn(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ct={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new De(m.framebufferWidth,m.framebufferHeight,{format:qe,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function G(B){for(let ot=0;ot<B.removed.length;ot++){let ct=B.removed[ot],lt=A.indexOf(ct);lt>=0&&(A[lt]=null,v[lt].disconnect(ct))}for(let ot=0;ot<B.added.length;ot++){let ct=B.added[ot],lt=A.indexOf(ct);if(lt===-1){for(let bt=0;bt<v.length;bt++)if(bt>=A.length){A.push(ct),lt=bt;break}else if(A[bt]===null){A[bt]=ct,lt=bt;break}if(lt===-1)break}let rt=v[lt];rt&&rt.connect(ct)}}function W(B,ot){ot===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(ot.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let ot=B.near,ct=B.far;d.texture!==null&&(d.depthNear>0&&(ot=d.depthNear),d.depthFar>0&&(ct=d.depthFar)),z.near=I.near=E.near=ot,z.far=I.far=E.far=ct,(k!==z.near||D!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),k=z.near,D=z.far),z.layers.mask=B.layers.mask|6,E.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;let lt=B.parent,rt=z.cameras;W(z,lt);for(let bt=0;bt<rt.length;bt++)W(rt[bt],lt);z.projectionMatrix.copy(E.projectionMatrix),z.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&B.isPerspectiveCamera&&(P={camera:B,fov:B.fov,zoom:B.zoom}),K(B,z,lt)};function K(B,ot,ct){ct===null?B.matrix.copy(ot.matrixWorld):(B.matrix.copy(ct.matrixWorld),B.matrix.invert(),B.matrix.multiply(ot.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(ot.projectionMatrix),B.projectionMatrixInverse.copy(ot.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=co*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(B){c=B,u!==null&&(u.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(z)},this.getCameraTexture=function(B){return p[B]};let j=null;function tt(B,ot){if(h=ot.getViewerPose(l||o),y=ot,h!==null){let ct=h.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let lt=!1;ct.length!==z.cameras.length&&(z.cameras.length=0,lt=!0);for(let vt=0;vt<ct.length;vt++){let Ot=ct[vt],ee=null;if(m!==null)ee=m.getViewport(Ot);else{let ae=f.getViewSubImage(u,Ot);ee=ae.viewport,vt===0&&(t.setRenderTargetTextures(w,ae.colorTexture,ae.depthStencilTexture),t.setRenderTarget(w))}let Ft=R[vt];Ft===void 0&&(Ft=new We,Ft.layers.enable(vt),Ft.viewport=new ge,R[vt]=Ft),Ft.matrix.fromArray(Ot.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Ot.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(ee.x,ee.y,ee.width,ee.height),vt===0&&(z.matrix.copy(Ft.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),lt===!0&&z.cameras.push(Ft)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let vt=f.getDepthInformation(ct[0]);vt&&vt.isValid&&vt.texture&&d.init(vt,s.renderState)}if(rt&&rt.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let vt=0;vt<ct.length;vt++){let Ot=ct[vt].camera;if(Ot){let ee=p[Ot];ee||(ee=new $s,p[Ot]=ee);let Ft=f.getCameraImage(Ot);ee.sourceTexture=Ft}}}}for(let ct=0;ct<v.length;ct++){let lt=A[ct],rt=v[ct];lt!==null&&rt!==void 0&&rt.update(lt,ot,l||o)}j&&j(B,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),y=null}let ht=new Nu;ht.setAnimationLoop(tt),this.setAnimationLoop=function(B){j=B},this.dispose=function(){}}},Ty=new ye,ju=new Wt;ju.set(-1,0,0,0,1,0,0,0,1);function Ey(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,rc(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,x,b,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&m(d,p,w)):p.isMeshMatcapMaterial?(r(d,p),y(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),M(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?c(d,p,x,b):p.isSpriteMaterial?l(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===je&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===je&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let x=t.get(p),b=x.envMap,w=x.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(ju),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function c(d,p,x,b){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*x,d.scale.value=b*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function l(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,x){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,p){p.matcap&&(d.matcap.value=p.matcap)}function M(d,p){let x=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cy(i,t,e,n){let s={},r={};function o(x,b){let w=b.program;n.uniformBlockBinding(x,w,s[x.id])}function a(x,b){let w=s[x.id];w===void 0&&(y(x),w=c(x),s[x.id]=w,x.addEventListener("dispose",d));let v=b.program;n.updateUBOMapping(x,v);let A=t.render.frame;r[x.id]!==A&&(l(x),r[x.id]=A)}function c(x){let b=i.createBuffer(),w=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,w,v),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(x){let b=s[x.id],w=x.uniforms,v=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,g=w.length;A<g;A++){let _=w[A];if(Array.isArray(_))for(let P=0,E=_.length;P<E;P++)h(_[P],A,P,v);else h(_,A,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,b,w,v){if(u(x,b,w,v)===!0){let A=x.__offset,g=x.value;if(Array.isArray(g)){let _=0;for(let P=0;P<g.length;P++){let E=g[P],I=M(E,!0);f(E,x.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,x.__data)}}function f(x,b,w){typeof x=="number"||typeof x=="boolean"?b[w]=x:x.isMatrix3?(b[w]=x.elements[0],b[w+1]=x.elements[1],b[w+2]=x.elements[2],b[w+3]=0,b[w+4]=x.elements[3],b[w+5]=x.elements[4],b[w+6]=x.elements[5],b[w+7]=0,b[w+8]=x.elements[6],b[w+9]=x.elements[7],b[w+10]=x.elements[8],b[w+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-w),w):x.toArray(b,w)}function u(x,b,w,v){let A=x.value,g=b+"_"+w;if(Array.isArray(A)){v[g]===void 0&&(v[g]=[]);let _=v[g],P=!1;for(let E=0;E<A.length;E++)m(A[E],_,E)===!0&&(P=!0);return P}return m(A,v,g)}function m(x,b,w){if(b[w]===void 0)return typeof x=="number"||typeof x=="boolean"?b[w]=x:ArrayBuffer.isView(x)?b[w]=x.slice():b[w]=x.clone(),!0;{let v=b[w];if(typeof x=="number"||typeof x=="boolean"){if(v!==x)return b[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(v.equals(x)===!1)return v.copy(x),!0}}return!1}function y(x){let b=x.uniforms,w=0,v=16;for(let g=0,_=b.length;g<_;g++){let P=Array.isArray(b[g])?b[g]:[b[g]];for(let E=0,I=P.length;E<I;E++){let R=P[E],z=Array.isArray(R.value)?R.value:[R.value],k=Array.isArray(b[g])||Array.isArray(R.value),D=w;for(let N=0,G=z.length;N<G;N++){let W=z[N],K=M(W,k),j=w%v,tt=j%K.boundary,ht=j+tt;w+=tt,ht!==0&&v-ht<K.storage&&(w+=v-ht),N===0&&(D=w),w+=K.storage}let V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((w-D)/Float32Array.BYTES_PER_ELEMENT),R.__offset=D}}let A=w%v;return A>0&&(w+=v-A),x.__size=w,x.__cache={},this}function M(x,b){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function d(x){let b=x.target;b.removeEventListener("dispose",d),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}var zy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function Ry(){return Fn===null&&(Fn=new ri(zy,16,16,ui,wn),Fn.name="DFG_LUT",Fn.minFilter=Le,Fn.magFilter=Le,Fn.wrapS=zn,Fn.wrapT=zn,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var Ra=class{constructor(t={}){let{canvas:e=au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=rn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=o;let M=m,d=new Set([qo,jo,Xo]),p=new Set([rn,on,ps,Di,Ho,Wo]),x=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,A=null,g=[],_=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,R=null,z=null,k=null,D=null;this._outputColorSpace=nn;let V=0,N=0,G=null,W=-1,K=null,j=new ge,tt=new ge,ht=null,B=new Ht(0),ot=0,ct=e.width,lt=e.height,rt=1,bt=null,Xt=null,vt=new ge(0,0,ct,lt),Ot=new ge(0,0,ct,lt),ee=!1,Ft=new ki,ae=new mo,Kt=!1,he=!1,ne=new ye,ze=new U,ue=new ge,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Je(){return G===null?rt:1}let H=n;function Qe(T,F){return e.getContext(T,F)}let Q,ut,q,At,mt,_t,C,S,O,at,et,gt,pt,it,nt,yt,Ct,L,st,dt,xt,St,Tt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),H===null){let F="webgl2";if(H=Qe(F,T),H===null)throw Qe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(T){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Vt("WebGLRenderer: "+T.message),T}function Bt(){Q=new Vg(H),Q.init(),xt=new by(H,Q),ut=new Rg(H,Q,t,xt),q=new wy(H,Q),ut.reversedDepthBuffer&&u&&q.buffers.depth.setReversed(!0),z=H.createFramebuffer(),k=H.createFramebuffer(),D=H.createFramebuffer(),At=new Wg(H),mt=new ay,_t=new My(H,Q,q,mt,ut,xt,At),C=new Bg(E),S=new Hf(H),St=new Cg(H,S),O=new Gg(H,S,At,St),at=new jg(H,O,S,St,At),L=new Xg(H,ut,_t),nt=new kg(mt),et=new oy(E,C,Q,ut,St,nt),gt=new Ey(E,mt),pt=new cy,it=new my(Q),Ct=new Eg(E,C,q,at,y,c),yt=new vy(E,at,ut),Tt=new Cy(H,At,ut,q),st=new zg(H,Q,At),dt=new Hg(H,Q,At),At.programs=et.programs,E.capabilities=ut,E.extensions=Q,E.properties=mt,E.renderLists=pt,E.shadowMap=yt,E.state=q,E.info=At}M!==rn&&(P=new $g(M,e.width,e.height,a,s,r));let ft=new _c(E,H);this.xr=ft,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=Q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(T){T===void 0||T===rt||(rt=T,this.setSize(ct,lt,!1))},this.getSize=function(T){return T.set(ct,lt)},this.setSize=function(T,F,J=!0){if(ft.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=T,lt=F,e.width=Math.floor(T*rt),e.height=Math.floor(F*rt),J===!0&&(e.style.width=T+"px",e.style.height=F+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(ct*rt,lt*rt).floor()},this.setDrawingBufferSize=function(T,F,J){ct=T,lt=F,rt=J,e.width=Math.floor(T*J),e.height=Math.floor(F*J),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(M===rn){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(vt)},this.setViewport=function(T,F,J,Y){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,F,J,Y),q.viewport(j.copy(vt).multiplyScalar(Je()).round())},this.getScissor=function(T){return T.copy(Ot)},this.setScissor=function(T,F,J,Y){T.isVector4?Ot.set(T.x,T.y,T.z,T.w):Ot.set(T,F,J,Y),q.scissor(tt.copy(Ot).multiplyScalar(Je()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(T){q.setScissorTest(ee=T)},this.setOpaqueSort=function(T){bt=T},this.setTransparentSort=function(T){Xt=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,J=!0){let Y=0;if(T){let Z=!1;if(G!==null){let wt=G.texture.format;Z=d.has(wt)}if(Z){let wt=G.texture.type,kt=p.has(wt),Mt=Ct.getClearColor(),Rt=Ct.getClearAlpha(),Nt=Mt.r,Gt=Mt.g,Jt=Mt.b;kt?(x[0]=Nt,x[1]=Gt,x[2]=Jt,x[3]=Rt,H.clearBufferuiv(H.COLOR,0,x)):(b[0]=Nt,b[1]=Gt,b[2]=Jt,b[3]=Rt,H.clearBufferiv(H.COLOR,0,b))}else Y|=H.COLOR_BUFFER_BIT}F&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),R=T},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),P!==null&&P.dispose(),Ct.dispose(),pt.dispose(),it.dispose(),_t.dispose(),mt.dispose(),C.dispose(),at.dispose(),O.dispose(),St.dispose(),Tt.dispose(),et.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Bc),ft.removeEventListener("sessionend",Vc),vi.stop()};function jt(T){T.preventDefault(),nc("WebGLRenderer: Context Lost."),I=!0}function Dt(){nc("WebGLRenderer: Context Restored."),I=!1;let T=At.autoReset,F=yt.enabled,J=yt.autoUpdate,Y=yt.needsUpdate,Z=yt.type;Bt(),At.autoReset=T,yt.enabled=F,yt.autoUpdate=J,yt.needsUpdate=Y,yt.type=Z}function Et(T){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qt(T){let F=T.target;F.removeEventListener("dispose",qt),be(F)}function be(T){dn(T),mt.remove(T)}function dn(T){let F=mt.get(T).programs;F!==void 0&&(F.forEach(function(J){et.releaseProgram(J)}),(T.isShaderMaterial||T.isNodeMaterial)&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,J,Y,Z,wt){F===null&&(F=Ae);let kt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Mt=Xd(T,F,J,Y,Z);q.setMaterial(Y,kt);let Rt=J.index,Nt=1;if(Y.wireframe===!0){if(Rt=O.getWireframeAttribute(J),Rt===void 0)return;Nt=2}let Gt=J.drawRange,Jt=J.attributes.position,Lt=Gt.start*Nt,Yt=(Gt.start+Gt.count)*Nt;wt!==null&&(Lt=Math.max(Lt,wt.start*Nt),Yt=Math.min(Yt,(wt.start+wt.count)*Nt)),Rt!==null?(Lt=Math.max(Lt,0),Yt=Math.min(Yt,Rt.count)):Jt!=null&&(Lt=Math.max(Lt,0),Yt=Math.min(Yt,Jt.count));let _e=Yt-Lt;if(_e<0||_e===1/0)return;St.setup(Z,Y,Mt,J,Rt);let de,le=st;if(Rt!==null&&(de=S.get(Rt),le=dt,le.setIndex(de)),Z.isMesh)Y.wireframe===!0?(q.setLineWidth(Y.wireframeLinewidth*Je()),le.setMode(H.LINES)):le.setMode(H.TRIANGLES);else if(Z.isLine){let Ne=Y.linewidth;Ne===void 0&&(Ne=1),q.setLineWidth(Ne*Je()),Z.isLineSegments?le.setMode(H.LINES):Z.isLineLoop?le.setMode(H.LINE_LOOP):le.setMode(H.LINE_STRIP)}else Z.isPoints?le.setMode(H.POINTS):Z.isSprite&&le.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(Q.get("WEBGL_multi_draw"))le.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ne=Z._multiDrawStarts,Pt=Z._multiDrawCounts,He=Z._multiDrawCount,se=Rt?S.get(Rt).bytesPerElement:1,wi=mt.get(Y).currentProgram.getUniforms();for(let Fe=0;Fe<He;Fe++)wi.setValue(H,"_gl_DrawID",Fe),le.render(Ne[Fe]/se,Pt[Fe])}else if(Z.isInstancedMesh)le.renderInstances(Lt,_e,Z.count);else if(J.isInstancedBufferGeometry){let Ne=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pt=Math.min(J.instanceCount,Ne);le.renderInstances(Lt,_e,Pt)}else le.render(Lt,_e)};function Oc(T,F,J,Y){R!==null&&T.isNodeMaterial&&R.setObject(Y,T),Kt===!0&&nt.setState(T,J,!1),T.transparent===!0&&T.side===un&&T.forceSinglePass===!1?(T.side=je,T.needsUpdate=!0,Cs(T,F,Y),T.side=hn,T.needsUpdate=!0,Cs(T,F,Y),T.side=un):Cs(T,F,Y)}this.compile=function(T,F,J=null){J===null&&(J=T),R!==null&&R.renderStart(T,F,J),A=it.get(J),A.init(F),_.push(A),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(A.pushLight(Z),Z.castShadow&&A.pushShadow(Z))}),T!==J&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(A.pushLight(Z),Z.castShadow&&A.pushShadow(Z))}),A.setupLights(),R!==null&&R.updateLights(A.state.lightsArray),he=this.localClippingEnabled,Kt=nt.init(this.clippingPlanes,he),Kt===!0&&nt.setGlobalState(this.clippingPlanes,F),R!==null&&yt.render(A.state.shadowsArray,J,F);let Y=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let wt=Z.material;if(wt)if(Array.isArray(wt))for(let kt=0;kt<wt.length;kt++){let Mt=wt[kt];Oc(Mt,J,F,Z),Y.add(Mt)}else Oc(wt,J,F,Z),Y.add(wt)}),A=_.pop(),R!==null&&R.renderEnd(),Y},this.compileAsync=function(T,F,J=null){let Y=this.compile(T,F,J);return new Promise(Z=>{function wt(){if(Y.forEach(function(kt){let Rt=mt.get(kt).currentProgram;(Rt===void 0||Rt.isReady())&&Y.delete(kt)}),Y.size===0){Z(T);return}setTimeout(wt,10)}Q.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let qa=null;function Hd(T){qa&&qa(T)}function Bc(){vi.stop()}function Vc(){vi.start()}let vi=new Nu;vi.setAnimationLoop(Hd),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(T){qa=T,ft.setAnimationLoop(T),T===null?vi.stop():vi.start()},ft.addEventListener("sessionstart",Bc),ft.addEventListener("sessionend",Vc),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;R!==null&&R.renderStart(T,F);let J=ft.enabled===!0&&ft.isPresenting===!0,Y=P!==null&&(G===null||J)&&P.begin(E,G);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(F),F=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,F,G),A=it.get(T,_.length),A.init(F),A.state.textureUnits=_t.getTextureUnits(),_.push(A),ne.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ae.setFromArrayCamera(F):Ft.setFromProjectionMatrix(ne,ln,F.reversedDepth),he=this.localClippingEnabled,Kt=nt.init(this.clippingPlanes,he),v=pt.get(T,g.length),v.init(),g.push(v),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let kt=E.xr.getDepthSensingMesh();kt!==null&&$a(kt,F,-1/0,E.sortObjects)}$a(T,F,0,E.sortObjects),v.finish(),R!==null&&R.updateLights(A.state.lightsArray),E.sortObjects===!0&&v.sort(bt,Xt),xe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,xe&&Ct.addToRenderList(v,T),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&nt.beginShadows();let Z=A.state.shadowsArray;if(yt.render(Z,T,F),Kt===!0&&nt.endShadows(),(Y&&P.hasRenderPass())===!1){let kt=v.opaque,Mt=v.transmissive;if(A.setupLights(),F.isArrayCamera){let Rt=F.cameras;if(Mt.length>0)for(let Nt=0,Gt=Rt.length;Nt<Gt;Nt++){let Jt=Rt[Nt];Hc(kt,Mt,T,Jt)}xe&&Ct.render(T);for(let Nt=0,Gt=Rt.length;Nt<Gt;Nt++){let Jt=Rt[Nt];Gc(v,T,Jt,Jt.viewport)}}else Mt.length>0&&Hc(kt,Mt,T,F),xe&&Ct.render(T),Gc(v,T,F)}G!==null&&N===0&&(_t.updateMultisampleRenderTarget(G),_t.updateRenderTargetMipmap(G)),Y&&P.end(E),T.isScene===!0&&T.onAfterRender(E,T,F),St.resetDefaultState(),W=-1,K=null,_.pop(),_.length>0?(A=_[_.length-1],_t.setTextureUnits(A.state.textureUnits),Kt===!0&&nt.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?v=g[g.length-1]:v=null,R!==null&&R.renderEnd()};function $a(T,F,J,Y){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let kt=F.isArrayCamera?ae:Ft;if(!T.frustumCulled||T.intersectsFrustum(kt)){Y&&ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ne);let Mt=at.update(T),Rt=T.material;Rt.visible&&v.push(T,Mt,Rt,J,ue.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let kt=F.isArrayCamera?ae:Ft;if(!T.frustumCulled||T.intersectsFrustum(kt)){let Mt=at.update(T),Rt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ue.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ue.copy(Mt.boundingSphere.center)),ue.applyMatrix4(T.matrixWorld).applyMatrix4(ne)),Array.isArray(Rt)){let Nt=Mt.groups;for(let Gt=0,Jt=Nt.length;Gt<Jt;Gt++){let Lt=Nt[Gt],Yt=Rt[Lt.materialIndex];Yt&&Yt.visible&&v.push(T,Mt,Yt,J,ue.z,Lt,F)}}else Rt.visible&&v.push(T,Mt,Rt,J,ue.z,null,F)}}}let wt=T.children;for(let kt=0,Mt=wt.length;kt<Mt;kt++)$a(wt[kt],F,J,Y)}function Gc(T,F,J,Y){let{opaque:Z,transmissive:wt,transparent:kt}=T;A.setupLightsView(J),Kt===!0&&nt.setGlobalState(E.clippingPlanes,J),Y&&q.viewport(j.copy(Y)),Z.length>0&&Mr(Z,F,J),wt.length>0&&Mr(wt,F,J),kt.length>0&&Mr(kt,F,J),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Hc(T,F,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Y.id]===void 0){let Lt=Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Y.id]=new De(1,1,{generateMipmaps:!0,type:Lt?wn:rn,minFilter:Li,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let wt=A.state.transmissionRenderTarget[Y.id],kt=Y.viewport||j;wt.setSize(kt.z*E.transmissionResolutionScale,kt.w*E.transmissionResolutionScale);let Mt=E.getRenderTarget(),Rt=E.getActiveCubeFace(),Nt=E.getActiveMipmapLevel();E.setRenderTarget(wt),E.getClearColor(B),ot=E.getClearAlpha(),ot<1&&E.setClearColor(16777215,.5),E.clear(),xe&&Ct.render(J);let Gt=E.toneMapping;E.toneMapping=Dn;let Jt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),A.setupLightsView(Y),Kt===!0&&nt.setGlobalState(E.clippingPlanes,Y),Mr(T,J,Y),_t.updateMultisampleRenderTarget(wt),_t.updateRenderTargetMipmap(wt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Yt=0,_e=F.length;Yt<_e;Yt++){let de=F[Yt],{object:le,geometry:Ne,material:Pt,group:He}=de;if(Pt.side===un&&le.layers.test(Y.layers)){let se=Pt.side;Pt.side=je,Pt.needsUpdate=!0,Wc(le,J,Y,Ne,Pt,He),Pt.side=se,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&(_t.updateMultisampleRenderTarget(wt),_t.updateRenderTargetMipmap(wt))}E.setRenderTarget(Mt,Rt,Nt),E.setClearColor(B,ot),Jt!==void 0&&(Y.viewport=Jt),E.toneMapping=Gt}function Mr(T,F,J){let Y=F.isScene===!0?F.overrideMaterial:null;for(let Z=0,wt=T.length;Z<wt;Z++){let kt=T[Z],{object:Mt,geometry:Rt,group:Nt}=kt,Gt=kt.material;Gt.allowOverride===!0&&Y!==null&&(Gt=Y),Mt.layers.test(J.layers)&&Wc(Mt,F,J,Rt,Gt,Nt)}}function Wc(T,F,J,Y,Z,wt){R!==null&&Z.isNodeMaterial&&R.setObject(T,Z),T.onBeforeRender(E,F,J,Y,Z,wt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(E,F,J,Y,T,wt),Z.transparent===!0&&Z.side===un&&Z.forceSinglePass===!1?(Z.side=je,Z.needsUpdate=!0,E.renderBufferDirect(J,F,Y,Z,T,wt),Z.side=hn,Z.needsUpdate=!0,E.renderBufferDirect(J,F,Y,Z,T,wt),Z.side=un):E.renderBufferDirect(J,F,Y,Z,T,wt),T.onAfterRender(E,F,J,Y,Z,wt)}function Xc(T){let F=0;for(let J of T)J.texture!==null&&F++;return F}function Cs(T,F,J){F.isScene!==!0&&(F=Ae);let Y=mt.get(T),Z=A.state.lights,wt=A.state.shadowsArray,kt=Z.state.version,Mt=et.getParameters(T,Z.state,wt,F,J,A.state.lightProbeGridArray),Rt=et.getProgramCacheKey(Mt),Nt=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,Y.fog=F.fog;let Gt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=C.get(T.envMap||Y.environment,Gt),Y.envMapRotation=Y.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",qt),Nt=new Map,Y.programs=Nt,Y.programVariants=new Map);let Jt=Nt.get(Rt);if(Jt!==void 0){if(Y.currentProgram===Jt&&Y.lightsStateVersion===kt)return qc(T,Mt),Jt}else Mt.uniforms=et.getUniforms(T),R!==null&&T.isNodeMaterial&&R.build(T,J,Mt),T.onBeforeCompile(Mt,E),Jt=et.acquireProgram(Mt,Rt),Nt.set(Rt,Jt),Y.uniforms=Mt.uniforms;let Lt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=nt.uniform),qc(T,Mt),Y.needsLights=qd(T),Y.lightsStateVersion=kt,Y.needsLights&&(Lt.ambientLightColor.value=Z.state.ambient,Lt.sunLights.value=Z.state.sun,Lt.sunLightShadows.value=Z.state.sunShadow,Lt.directionalLights.value=Z.state.directional,Lt.directionalLightShadows.value=Z.state.directionalShadow,Lt.spotLights.value=Z.state.spot,Lt.spotLightShadows.value=Z.state.spotShadow,Lt.rectAreaLights.value=Z.state.rectArea,Lt.ltc_1.value=Z.state.rectAreaLTC1,Lt.ltc_2.value=Z.state.rectAreaLTC2,Lt.pointLights.value=Z.state.point,Lt.pointLightShadows.value=Z.state.pointShadow,Lt.hemisphereLights.value=Z.state.hemi,Lt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Lt.sunShadowCascade.value=Z.state.sunShadowCascade,Lt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Lt.spotLightMatrix.value=Z.state.spotLightMatrix,Lt.spotLightMap.value=Z.state.spotLightMap,Lt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Xc(A.state.lightProbeGridArray),Y.currentProgram=Jt,Y.uniformsList=null,Jt}function Wd(T,F,J,Y,Z){let wt=mt.get(T),kt=wt.currentProgram.id+","+Y+","+Z,Mt=wt.programVariants.get(kt);return Mt===void 0?(Mt=Cs(T,F,J),wt.programVariants.set(kt,Mt)):(wt.currentProgram=Mt,wt.uniformsList=null,wt.outputColorSpace=Y,wt.toneMapping=Z),Mt}function jc(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=ms.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function qc(T,F){let J=mt.get(T);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function Xd(T,F,J,Y,Z){F.isScene!==!0&&(F=Ae),_t.resetTextureUnits();let wt=F.fog,kt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?F.environment:null,Mt=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Qt.workingColorSpace,Rt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Nt=C.get(Y.envMap||kt,Rt),Gt=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Jt=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Lt=!!J.morphAttributes.position,Yt=!!J.morphAttributes.normal,_e=!!J.morphAttributes.color,de=Dn;Y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(de=E.toneMapping);let le=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ne=le!==void 0?le.length:0,Pt=mt.get(Y),He=A.state.lights;if(Kt===!0&&(he===!0||T!==K)){let pe=T===K&&Y.id===W;nt.setState(Y,T,pe)}let se=!1,wi=!1;Y.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==He.state.version||Z.isBatchedMesh&&Pt.batching===!1||!Z.isBatchedMesh&&Pt.batching===!0||Z.isBatchedMesh&&Pt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Pt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Pt.instancing===!1||!Z.isInstancedMesh&&Pt.instancing===!0||Z.isSkinnedMesh&&Pt.skinning===!1||!Z.isSkinnedMesh&&Pt.skinning===!0||Z.isInstancedMesh&&Pt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Pt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Pt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Pt.instancingMorph===!1&&Z.morphTexture!==null||Pt.envMap!==Nt||Y.fog===!0&&Pt.fog!==wt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==nt.numPlanes||Pt.numIntersection!==nt.numIntersection)||Pt.vertexAlphas!==Gt||Pt.vertexTangents!==Jt||Pt.morphTargets!==Lt||Pt.morphNormals!==Yt||Pt.morphColors!==_e||Pt.morphTargetsCount!==Ne||Pt.numLightProbeGrids!==Xc(A.state.lightProbeGridArray)?se=!0:(Pt.outputColorSpace!==Mt||Pt.toneMapping!==de)&&(wi=!0):(se=!0,Pt.__version=Y.version);let Fe=Pt.currentProgram;(se===!0||wi===!0)&&(Fe=wi===!0?Wd(Y,F,Z,Mt,de):Cs(Y,F,Z),R&&Y.isNodeMaterial&&R.onUpdateProgram(Y,Fe,Pt));let br=!1,Kn=!1,Mi=!1,ie=Fe.getUniforms(),Re=Pt.uniforms;if(q.useProgram(Fe.program)&&(br=!0,Kn=!0,Mi=!0),Y.id!==W&&(W=Y.id,Kn=!0),br||K!==T){q.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ie.setValue(H,"projectionMatrix",T.projectionMatrix),ie.setValue(H,"viewMatrix",T.matrixWorldInverse);let Te=ie.map.cameraPosition;Te!==void 0&&Te.setValue(H,ze.setFromMatrixPosition(T.matrixWorld)),ut.logarithmicDepthBuffer&&ie.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ie.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,Kn=!0,Mi=!0)}if(Pt.needsLights&&(He.state.sunShadowMap.length>0&&ie.setValue(H,"sunShadowMap",He.state.sunShadowMap,_t),He.state.directionalShadowMap.length>0&&ie.setValue(H,"directionalShadowMap",He.state.directionalShadowMap,_t),He.state.spotShadowMap.length>0&&ie.setValue(H,"spotShadowMap",He.state.spotShadowMap,_t),He.state.pointShadowMap.length>0&&ie.setValue(H,"pointShadowMap",He.state.pointShadowMap,_t)),Z.isSkinnedMesh){ie.setOptional(H,Z,"bindMatrix"),ie.setOptional(H,Z,"bindMatrixInverse");let pe=Z.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),ie.setValue(H,"boneTexture",pe.boneTexture,_t))}Z.isBatchedMesh&&(ie.setOptional(H,Z,"batchingTexture"),ie.setValue(H,"batchingTexture",Z._matricesTexture,_t),ie.setOptional(H,Z,"batchingIdTexture"),ie.setValue(H,"batchingIdTexture",Z._indirectTexture,_t),ie.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ie.setValue(H,"batchingColorTexture",Z._colorsTexture,_t));let fn=J.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&L.update(Z,J,Fe),(Kn||Pt.receiveShadow!==Z.receiveShadow)&&(Pt.receiveShadow=Z.receiveShadow,ie.setValue(H,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&F.environment!==null&&(Re.envMapIntensity.value=F.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=Ry()),Kn){if(ie.setValue(H,"toneMappingExposure",E.toneMappingExposure),Pt.needsLights&&jd(Re,Mi),wt&&Y.fog===!0&&gt.refreshFogUniforms(Re,wt),gt.refreshMaterialUniforms(Re,Y,rt,lt,A.state.transmissionRenderTarget[T.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let pe=w,Te=0;for(let Tn of A.state.lightProbeGridArray)Tn.texture!==null&&(pe.textures[Te]=Tn.texture,pe.min[Te]=Tn.boundingBox.min,pe.max[Te]=Tn.boundingBox.max,pe.resolution[Te]=Tn.resolution,pe.intensity[Te]=Tn.intensity,Te++);for(let Tn in pe)pe[Tn].length=Te;Re.probesSH.value=pe.textures,Re.probesMin.value=pe.min,Re.probesMax.value=pe.max,Re.probesResolution.value=pe.resolution,Re.probesIntensity.value=pe.intensity}ms.upload(H,jc(Pt),Re,_t)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ms.upload(H,jc(Pt),Re,_t),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ie.setValue(H,"center",Z.center),ie.setValue(H,"modelViewMatrix",Z.modelViewMatrix),ie.setValue(H,"normalMatrix",Z.normalMatrix),ie.setValue(H,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let pe=Y.uniformsGroups;for(let Te=0,Tn=pe.length;Te<Tn;Te++){let Yc=pe[Te];Tt.update(Yc,Fe),Tt.bind(Yc,Fe)}}return Fe}function jd(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function qd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(T,F,J){let Y=mt.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),mt.get(T.texture).__webglTexture=F,mt.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let J=mt.get(T);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,J=0){G=T,V=F,N=J;let Y=null,Z=!1,wt=!1;if(T){let Mt=mt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(H.FRAMEBUFFER,Mt.__webglFramebuffer),j.copy(T.viewport),tt.copy(T.scissor),ht=T.scissorTest,q.viewport(j),q.scissor(tt),q.setScissorTest(ht),W=-1;return}else if(Mt.__webglFramebuffer===void 0)_t.setupRenderTarget(T);else if(Mt.__hasExternalTextures)_t.rebindTextures(T,mt.get(T.texture).__webglTexture,mt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(Mt.__boundDepthTexture!==Gt){if(Gt!==null&&mt.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(T)}}let Rt=T.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(wt=!0);let Nt=mt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[F])?Y=Nt[F][J]:Y=Nt[F],Z=!0):T.samples>0&&_t.useMultisampledRTT(T)===!1?Y=mt.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?Y=Nt[J]:Y=Nt,j.copy(T.viewport),tt.copy(T.scissor),ht=T.scissorTest}else j.copy(vt).multiplyScalar(rt).round(),tt.copy(Ot).multiplyScalar(rt).round(),ht=ee;if(J!==0&&(Y=z),q.bindFramebuffer(H.FRAMEBUFFER,Y)&&q.drawBuffers(T,Y),q.viewport(j),q.scissor(tt),q.setScissorTest(ht),Z){let Mt=mt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+F,Mt.__webglTexture,J)}else if(wt){let Mt=F;for(let Rt=0;Rt<T.textures.length;Rt++){let Nt=mt.get(T.textures[Rt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Rt,Nt.__webglTexture,J,Mt)}}else if(T!==null&&J!==0){let Mt=mt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mt.__webglTexture,J)}W=-1};function $c(T){let F=mt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=ut.textureFormatReadable(T.format),F.__typeReadable=ut.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,J,Y,Z,wt,kt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(Rt=Rt[kt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Nt=q.getBoundFramebuffer(H.READ_FRAMEBUFFER);q.bindFramebuffer(H.READ_FRAMEBUFFER,Rt);try{let Gt=T.textures[Mt],Jt=Gt.format,Lt=Gt.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Mt);let Yt=$c(Gt);if(Yt.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-Y&&J>=0&&J<=T.height-Z&&H.readPixels(F,J,Y,Z,xt.convert(Jt),xt.convert(Lt),wt)}finally{q.bindFramebuffer(H.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,F,J,Y,Z,wt,kt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(Rt=Rt[kt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(F>=0&&F<=T.width-Y&&J>=0&&J<=T.height-Z){let Nt=q.getBoundFramebuffer(H.READ_FRAMEBUFFER);q.bindFramebuffer(H.READ_FRAMEBUFFER,Rt);let Gt=T.textures[Mt],Jt=Gt.format,Lt=Gt.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Mt);let Yt=$c(Gt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,_e),H.bufferData(H.PIXEL_PACK_BUFFER,wt.byteLength,H.STREAM_READ),H.readPixels(F,J,Y,Z,xt.convert(Jt),xt.convert(Lt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),q.bindFramebuffer(H.READ_FRAMEBUFFER,Nt);let de=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await cu(H,de,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,_e),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,wt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(_e),H.deleteSync(de),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(T.image.width*Y),wt=Math.floor(T.image.height*Y),kt=F!==null?F.x:0,Mt=F!==null?F.y:0;_t.setTexture2D(T,0),q.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,kt,Mt,Z,wt),q.unbindTexture()},this.copyTextureToTexture=function(T,F,J=null,Y=null,Z=0,wt=0){let kt,Mt,Rt,Nt,Gt,Jt,Lt,Yt,_e,de=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(J!==null)kt=J.max.x-J.min.x,Mt=J.max.y-J.min.y,Rt=J.isBox3?J.max.z-J.min.z:1,Nt=J.min.x,Gt=J.min.y,Jt=J.isBox3?J.min.z:0;else{let ie=Math.pow(2,-Z);kt=Math.floor(T.width*ie),Mt=Math.floor(T.height*ie),T.isDataArrayTexture?Rt=de.depth:T.isData3DTexture?Rt=Math.floor(de.depth*ie):Rt=1,Nt=0,Gt=0,Jt=0}Y!==null?(Lt=Y.x,Yt=Y.y,_e=Y.z):(Lt=0,Yt=0,_e=0);let le=xt.convert(F.format),Ne=xt.convert(F.type),Pt;F.isData3DTexture?(_t.setTexture3D(F,0),Pt=H.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(_t.setTexture2DArray(F,0),Pt=H.TEXTURE_2D_ARRAY):(_t.setTexture2D(F,0),Pt=H.TEXTURE_2D),q.activeTexture(H.TEXTURE0),q.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,F.flipY),q.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),q.pixelStorei(H.UNPACK_ALIGNMENT,F.unpackAlignment);let He=q.getParameter(H.UNPACK_ROW_LENGTH),se=q.getParameter(H.UNPACK_IMAGE_HEIGHT),wi=q.getParameter(H.UNPACK_SKIP_PIXELS),Fe=q.getParameter(H.UNPACK_SKIP_ROWS),br=q.getParameter(H.UNPACK_SKIP_IMAGES);q.pixelStorei(H.UNPACK_ROW_LENGTH,de.width),q.pixelStorei(H.UNPACK_IMAGE_HEIGHT,de.height),q.pixelStorei(H.UNPACK_SKIP_PIXELS,Nt),q.pixelStorei(H.UNPACK_SKIP_ROWS,Gt),q.pixelStorei(H.UNPACK_SKIP_IMAGES,Jt);let Kn=T.isDataArrayTexture||T.isData3DTexture,Mi=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let ie=mt.get(T),Re=mt.get(F),fn=mt.get(ie.__renderTarget),pe=mt.get(Re.__renderTarget);q.bindFramebuffer(H.READ_FRAMEBUFFER,fn.__webglFramebuffer),q.bindFramebuffer(H.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Te=0;Te<Rt;Te++)Kn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mt.get(T).__webglTexture,Z,Jt+Te),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mt.get(F).__webglTexture,wt,_e+Te)),H.blitFramebuffer(Nt,Gt,Nt+kt,Gt+Mt,Lt,Yt,Lt+kt,Yt+Mt,H.DEPTH_BUFFER_BIT,H.NEAREST);q.bindFramebuffer(H.READ_FRAMEBUFFER,null),q.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||mt.has(T)){let ie=mt.get(T),Re=mt.get(F);q.bindFramebuffer(H.READ_FRAMEBUFFER,k),q.bindFramebuffer(H.DRAW_FRAMEBUFFER,D);for(let fn=0;fn<Rt;fn++)Kn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ie.__webglTexture,Z,Jt+fn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ie.__webglTexture,Z),Mi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Re.__webglTexture,wt,_e+fn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Re.__webglTexture,wt),Z!==0?H.blitFramebuffer(Nt,Gt,Nt+kt,Gt+Mt,Lt,Yt,Lt+kt,Yt+Mt,H.COLOR_BUFFER_BIT,H.NEAREST):Mi?H.copyTexSubImage3D(Pt,wt,Lt,Yt,_e+fn,Nt,Gt,kt,Mt):H.copyTexSubImage2D(Pt,wt,Lt,Yt,Nt,Gt,kt,Mt);q.bindFramebuffer(H.READ_FRAMEBUFFER,null),q.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Mi?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Pt,wt,Lt,Yt,_e,kt,Mt,Rt,le,Ne,de.data):F.isCompressedArrayTexture?H.compressedTexSubImage3D(Pt,wt,Lt,Yt,_e,de.width,de.height,Rt,le,de.data):H.texSubImage3D(Pt,wt,Lt,Yt,_e,kt,Mt,Rt,le,Ne,de):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,wt,Lt,Yt,kt,Mt,le,Ne,de.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,wt,Lt,Yt,de.width,de.height,le,de.data):H.texSubImage2D(H.TEXTURE_2D,wt,Lt,Yt,kt,Mt,le,Ne,de);q.pixelStorei(H.UNPACK_ROW_LENGTH,He),q.pixelStorei(H.UNPACK_IMAGE_HEIGHT,se),q.pixelStorei(H.UNPACK_SKIP_PIXELS,wi),q.pixelStorei(H.UNPACK_SKIP_ROWS,Fe),q.pixelStorei(H.UNPACK_SKIP_IMAGES,br),wt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&H.generateMipmap(Pt),q.unbindTexture()},this.initRenderTarget=function(T){mt.get(T).__webglFramebuffer===void 0&&_t.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?_t.setTextureCube(T,0):T.isData3DTexture?_t.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?_t.setTexture2DArray(T,0):_t.setTexture2D(T,0),q.unbindTexture()},this.resetState=function(){V=0,N=0,G=null,q.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Ia="vec2 mcUV(vec3 n, vec3 v){ vec3 x = normalize(vec3(v.z, 0., -v.x)), y = cross(v, x); return vec2(dot(x, n), dot(y, n)) * .492 + .5; }",ky=`uniform highp sampler2D glebia; uniform vec2 rozm; uniform vec2 zakres;
float gl(vec2 u){ float d = texture2D(glebia, u).r; return zakres.x * zakres.y / (zakres.y - d * (zakres.y - zakres.x)); }
// mi\u0119kki cie\u0144, kt\xF3ry nerw rzuca na to, co pod nim le\u017Cy (liczony z g\u0142\u0119bi, wi\u0119c dzia\u0142a przy ka\u017Cdym obrocie)
float cienNerwu(float z, float px){ vec2 u = gl_FragCoord.xy / rozm; float R = clamp(5.5 / px, 1.4, 30.), s = 0.; vec2 o = vec2(-.42, .62) * R;
  for (int i = 0; i < 12; i++){ float f = float(i) + .5, a = f * 2.39996, q = sqrt(f / 12.) * R; float d = z - gl(u + (o + vec2(cos(a), sin(a)) * q) / rozm); s += smoothstep(.1, 1.6, d) * exp(-max(d, 0.) / 38.); }
  return s / 12.; }`,La={dzien:{cien:"#8D74BE",cienN:"#7A5A86",skora:"#7E5FBF",skoraSila:.62,duch:"#B79BE0",napis:"#2A1A47",linia:"#7C69A6",silaCienia:.62},noc:{cien:"#140A2C",cienN:"#0A0418",skora:"#9C7BFF",skoraSila:.55,duch:"#6E57A8",napis:"#F1EAFF",linia:"#A794D6",silaCienia:.75}};function vc({mcap:i,motyw:t,wspolne:e,stan:n,wst:s,szklo:r=!1,barwa:o="#ffffff",cienAO:a,jasnosc:c=1,wlokna:l=0,lustro:h=0}){let f=La[t];return new Me({transparent:r,depthWrite:!0,side:hn,uniforms:{...e,mcap:{value:i},uMin:{value:new U},uSk:{value:1},cien:{value:new Ht(a||f.cien).convertLinearToSRGB()},silaC:{value:f.silaCienia},stan:{value:n},wst:{value:new It(...s)},barwa:{value:new Ht(o).convertLinearToSRGB().multiplyScalar(c)},cienN:{value:new Ht(f.cienN).convertLinearToSRGB()}},vertexShader:`attribute vec2 oc; attribute float ao, ob; uniform vec3 uMin; uniform float uSk; uniform sampler2D stan; uniform vec2 wst; varying vec3 vN, vV, vP; varying float vA; varying vec4 vS;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vS = texture2D(stan, (vec2(mod(ob, wst.x), floor(ob / wst.x)) + .5) / wst); vP = uMin + position * uSk; vec4 p = modelViewMatrix * vec4(vP, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; vA = ao; gl_Position = projectionMatrix * p; if (vS.x < .004) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`uniform sampler2D mcap; uniform vec3 cien, barwa, cienN; uniform float silaC, pxMm; varying vec3 vN, vV, vP; varying float vA; varying vec4 vS; ${Ia} ${ky}
      void main(){ ${r?"if (vS.x > .995) discard;":"if (vS.x <= .995) discard;"}
        vec3 n = normalize(vN), v = normalize(vV); vec3 c = texture2D(mcap, mcUV(n, v)).rgb * barwa * vS.yzw; float z = vV.z, nv = clamp(dot(n, v), 0., 1.);
        float a = smoothstep(.04, .86, vA); c *= mix(cien, vec3(1.), mix(1., a, .92)); 
        ${l?"float w = sin(vP.y * 3.4 + sin(vP.x * .35) * .9 + sin(vP.y * .7) * 2.) * .5 + sin(vP.y * 8.1 + vP.x * .12 + 1.) * .35; c *= 1. + w * .085;":""}
        float s = cienNerwu(z, z * pxMm); c *= mix(vec3(1.), cienN, s * silaC);
        ${r?`float f = pow(1. - nv, 2.2);${h?" float bl = smoothstep(.80, 1., dot(texture2D(mcap, mcUV(n, v)).rgb, vec3(.3, .5, .2))); gl_FragColor = vec4(mix(c, vec3(1.), bl * "+(t==="noc"?".12":".7")+"), clamp(vS.x * (.30 + 1.5 * f + .5 * (1. - a)) + bl * "+(t==="noc"?".10":".30")+" * smoothstep(0., .12, vS.x), 0., 1.));":" gl_FragColor = vec4(c, clamp(vS.x * (.35 + 1.2 * f), 0., 1.));"}`:"gl_FragColor = vec4(c, 1.);"} }`})}function Da({zloto:i,porcelana:t,motyw:e,wspolne:n,stan:s,wst:r,przeswit:o=!1,glebia:a=!1}){let c=La[e];return new Me({transparent:o,depthWrite:!o,...o?{depthFunc:is}:{},side:hn,uniforms:{...n,zloto:{value:i},porc:{value:t},stan:{value:s},wst:{value:new It(...r)},duch:{value:new Ht(c.duch).convertLinearToSRGB()},noc:{value:e==="noc"?1:0}},vertexShader:`attribute vec4 nn, tt, dd; uniform sampler2D stan; uniform vec2 wst; uniform float pxMm, minPx, grub, wzrost; varying vec3 vN, vV, vT; varying vec4 vS; varying float vS0, vK, vR, vPx;
      void main(){ vS = texture2D(stan, (vec2(mod(dd.z, wst.x), floor(dd.z / wst.x)) + .5) / wst); vec4 p = modelViewMatrix * vec4(position, 1.); float px = -p.z * pxMm; vec3 n = normalize(normalMatrix * nn.xyz);
        float r = dd.x * grub * mix(1., .72, vS.z) * mix(1., 1.16, vS.y); r = max(r, minPx * px * mix(1., .6, vS.z) * (dd.x > 1.4 ? 1.25 : dd.x > .8 ? 1. : .72)) * vS.x * smoothstep(wzrost, wzrost - 90., dd.y);
        ${a?"r = max(r, px * 1.1);":""}
        p.xyz += n * r; vN = n; vV = -p.xyz; vT = normalMatrix * tt.xyz; vS0 = dd.y; vK = dd.w; vR = r / px; vPx = px; gl_Position = projectionMatrix * p; if (vS.x < .01 || dd.y > wzrost) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:a?"void main(){ gl_FragColor = vec4(1.); }":`uniform sampler2D zloto, porc; uniform vec3 duch; uniform float noc, impuls; varying vec3 vN, vV, vT; varying vec4 vS; varying float vS0, vK, vR, vPx; ${Ia}
      void main(){ vec3 n = normalize(vN), v = normalize(vV), t = normalize(vT), b = cross(t, n);
        float blisko = smoothstep(3.2, 9., vR), k = vK * 6.28318;                                   // p\u0119czki w\u0142\xF3kien: dopiero z bliska
        float w = sin(k * 7. + vS0 * .035) * .55 + sin(k * 13. - vS0 * .05 + 1.7) * .3 + sin(k * 23. + vS0 * .02) * .15; float dw = cos(k * 7. + vS0 * .035) * .55 + cos(k * 13. - vS0 * .05 + 1.7) * .45 + cos(k * 23. + vS0 * .02) * .4;
        n = normalize(n + b * dw * .30 * blisko); n = normalize(mix(n, normalize(v + vec3(-.12, .22, 0.)), smoothstep(1.7, .7, vR) * .75));   // bardzo cienkie nitki: r\xF3wny kolor zamiast migotania
        vec3 z = texture2D(zloto, mcUV(n, v)).rgb, p = texture2D(porc, mcUV(n, v)).rgb;
        z *= 1. - .16 * blisko * (.5 - .5 * w); z += .045 * blisko * smoothstep(.2, 1., sin(vS0 * .55 + sin(k * 3. + vS0 * .04) * 1.6 + sin(vS0 * .13) * 2.));   // poprzeczny po\u0142ysk jedwabiu
        float nv = clamp(dot(normalize(vN), v), 0., 1.); z *= mix(1., mix(.62, .9, noc), pow(1. - nv, 2.6));                 // ciemniejszy brzeg trzyma nerw na jasnym tle
        p = mix(p, duch, noc > .5 ? .55 : .42);
        vec3 c = mix(z, p, vS.z); float fi = exp(-pow((vS0 - impuls) / 26., 2.)) * vS.y; c = mix(c, vec3(1., .98, .88), fi * .85);
        ${o?"gl_FragColor = vec4(mix(c, duch, .55), mix(.20, .46, vS.y) * (1. - vS.z * .7));":"gl_FragColor = vec4(c, 1.);"} }`})}function qu({szklo:i,motyw:t,wspolne:e}){let n=La[t];return new Me({transparent:!0,depthWrite:!1,side:hn,blending:ci,uniforms:{...e,szklo:{value:i},uMin:{value:new U},uSk:{value:1},barwa:{value:new Ht(n.skora).convertLinearToSRGB()},sila:{value:n.skoraSila},noc:{value:t==="noc"?1:0}},vertexShader:`attribute vec2 oc; uniform vec3 uMin; uniform float uSk; varying vec3 vN, vV;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform sampler2D szklo; uniform vec3 barwa; uniform float sila, noc, skoraK; varying vec3 vN, vV; ${Ia}
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float nv = clamp(dot(n, v), 0., 1.), f = pow(1. - nv, 2.4), g = pow(1. - nv, 9.);
        vec3 s = texture2D(szklo, mcUV(n, v)).rgb; float bl = smoothstep(.78, 1., dot(s, vec3(.3, .5, .2)));
        float a = (f * .62 + g * .35 + .035) * sila; vec3 c = mix(barwa, vec3(1.), noc > .5 ? bl * .5 : bl * .85); a = max(a, bl * mix(.22, .12, noc));
        gl_FragColor = vec4(c, a * skoraK); }`})}function $u({wspolne:i,szklo:t}){return new Me({transparent:!0,depthWrite:!1,uniforms:{...i,szklo:{value:t},uMin:{value:new U},uSk:{value:1},kr:{value:0},wypel:{value:.22},lin:{value:4.5},barwa:{value:new Ht("#2C6BC9").convertLinearToSRGB()}},vertexShader:`attribute vec2 oc; attribute float waga; uniform vec3 uMin; uniform float uSk; varying vec3 vN, vV; varying float vW;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; vW = waga; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform sampler2D szklo; uniform vec3 barwa; uniform float kr, wypel, lin; varying vec3 vN, vV; varying float vW; ${Ia}
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float nv = clamp(dot(n, v), 0., 1.), fw = max(fwidth(vW), 1e-4), w = smoothstep(.5 - fw, .5 + fw, vW), b = 1. - smoothstep(lin * .55, lin * .55 + 1., abs(vW - .5) / fw); if (w + b < .01) discard;
        vec3 s = texture2D(szklo, mcUV(n, v)).rgb; float bl = smoothstep(.8, 1., dot(s, vec3(.3, .5, .2))); vec3 c = mix(barwa, vec3(1.), max(bl * .5 * w, 0.)); float a = w * wypel * (.42 + .5 * pow(1. - nv, 1.8)) + b * mix(.62, .85, wypel) + w * bl * .12; gl_FragColor = vec4(c, clamp(a, 0., .9) * kr); }`})}function Yu({wspolne:i,stan:t,wst:e}){return new Me({uniforms:{...i,stan:{value:t},wst:{value:new It(...e)},uMin:{value:new U},uSk:{value:1}},vertexShader:"attribute float ob; uniform vec3 uMin; uniform float uSk; uniform sampler2D stan; uniform vec2 wst; varying float vZ; void main(){ vec4 S = texture2D(stan, (vec2(mod(ob, wst.x), floor(ob / wst.x)) + .5) / wst); vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vZ = -p.z; gl_Position = projectionMatrix * p; if (S.x < .8) gl_Position = vec4(2., 2., 2., 1.); }",fragmentShader:"varying float vZ; void main(){ float v = clamp(vZ / 8192., 0., .9999) * 255.; float a = floor(v), b = floor(fract(v) * 255.); gl_FragColor = vec4(a / 255., b / 255., 0., 1.); }"})}function Zu(i){let t=i.e,e=t.length,n=_=>_.r[0]>1.8?9:_.r[0]>.85?7:5,s=0,r=0;for(let _ of t){let P=n(_);s+=_.n*(P+1)+1,r+=(_.n-1)*P*2+P}let o=new Float32Array(s*3),a=new Int8Array(s*4),c=new Int8Array(s*4),l=new Float32Array(s*4),h=new Uint32Array(r*3),f=0,u=0,m=new U,y=new U,M=new U,d=new U,p=new U,x=new U;for(let _ of t)_.s0=_.od?t[_.od[0]].s0+_.od[1]*t[_.od[0]].dl:0;for(let _ of t){let P=n(_),E=D=>d.fromArray(i.P,(_.o+D)*3).clone(),I=f,R=null;for(let D=0;D<_.n;D++){let V=E(D),N=E(Math.max(0,D-1)),G=E(Math.min(_.n-1,D+1));m.copy(G).sub(N).normalize(),R?y.copy(R).addScaledVector(m,-R.dot(m)).normalize():(y.set(Math.abs(m.x)>.8?0:1,0,Math.abs(m.x)>.8?1:0),y.addScaledVector(m,-y.dot(m)).normalize()),R=y.clone(),M.crossVectors(m,y);let W=i.U[_.o+D]/65535,K=_.r[0]+(_.r[1]-_.r[0])*Math.pow(W,.8),j=_.r[2]?Math.exp(-W*_.dl/9):0,tt=K+((_.r[2]||0)-K)*j;for(let ht=0;ht<=P;ht++){let B=ht/P*Math.PI*2,ot=Math.cos(B),ct=Math.sin(B);o.set([V.x,V.y,V.z],f*3),a.set([(y.x*ot+M.x*ct)*127,(y.y*ot+M.y*ct)*127,(y.z*ot+M.z*ct)*127,0],f*4),c.set([m.x*127,m.y*127,m.z*127,0],f*4),l.set([tt,_.s0+W*_.dl,_.nr,ht/P],f*4),f++}}let z=E(_.n-1);o.set([z.x,z.y,z.z],f*3),a.set([m.x*127,m.y*127,m.z*127,127],f*4),c.set([m.x*127,m.y*127,m.z*127,0],f*4),l.set([_.r[1],_.s0+_.dl,_.nr,0],f*4);let k=f++;_.t0=u;for(let D=0;D<_.n-1;D++)for(let V=0;V<P;V++){let N=I+D*(P+1)+V,G=N+P+1;h.set([N,N+1,G,N+1,G+1,G],u),u+=6}for(let D=0;D<P;D++){let V=I+(_.n-1)*(P+1)+D;h.set([V,V+1,k],u),u+=3}_.t1=u}let b=new ve;b.setAttribute("position",new te(o,3)),b.setAttribute("nn",new te(a,4,!0)),b.setAttribute("tt",new te(c,4,!0)),b.setAttribute("dd",new te(l,4)),b.setIndex(new te(h,1)),b.computeBoundingSphere();let w=64,v=Math.ceil(e/w),A=new Float32Array(w*v*4);for(let _=0;_<e;_++)A.set([1,0,0,1],_*4);let g=new ri(A,w,v,qe,Be);return g.minFilter=g.magFilter=ce,g.needsUpdate=!0,{g:b,st:A,tex:g,wym:[w,v],tr:r}}var Py=new Qs,xs=i=>new Promise((t,e)=>Py.load(i,n=>{n.colorSpace=Mn,n.generateMipmaps=!1,n.minFilter=n.magFilter=Le,t(n)},void 0,e)),di=class{constructor(t,{motyw:e="dzien",mc:n,dpr:s}={}){this.el=t,this.motyw=e,this.mc=n;let r=this.g=new Ra({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});r.outputColorSpace=Ci,r.autoClear=!1,r.setClearColor(0,0),r.info.autoReset=!1,this.dprMax=s||Math.min(devicePixelRatio||1,2),this.dprRuch=Math.min(this.dprMax,Math.max(1,this.dprMax*.62)),t.appendChild(r.domElement),r.domElement.className="plotno",this.sc=new zi,this.sc3=new zi,this.root=new Pe,this.root.rotation.x=-Math.PI/2,this.root.updateMatrixWorld(!0),this.sc.add(this.root),this.kam=new We(20,1,40,14e3),this.rt=new De(4,4,{depthBuffer:!0}),this.rt.depthTexture=new vn(4,4,on),this.wsp={glebia:{value:this.rt.depthTexture},rozm:{value:new It(1,1)},zakres:{value:new It(40,14e3)},pxMm:{value:1},minPx:{value:.8},grub:{value:1},skoraK:{value:1},wzrost:{value:1e5},impuls:{value:-1e4}},this.sc4=new zi,this.rt2=new De(320,200),this.k={cx:0,cy:10,cz:850,az:-14,el:4,d:4700},this.kc={...this.k},this.prz={x:0,y:0},this.brud=!0,this.sluch=[],this.anim=new Set,this.w=this.h=1,this.paczki={},new ResizeObserver(()=>this.rozmiar()).observe(t),this.rozmiar(),this.petla=this.petla.bind(this),requestAnimationFrame(this.petla)}rozmiar(){let t=this.el.getBoundingClientRect();!t.width||!t.height||(this.w=t.width,this.h=t.height,this.ustDpr(this.dpr||this.dprMax))}ustDpr(t){this.dpr=t,this.g.setPixelRatio(t),this.pole&&(this.pole.m.uniforms.lin.value=2.6*t),this.g.setSize(this.w,this.h);let e=Math.max(2,Math.round(this.w*t/2)),n=Math.max(2,Math.round(this.h*t/2));this.rt.setSize(e,n),this.wsp.rozm.value.set(this.w*t,this.h*t),this.odrysuj()}odrysuj(){this.brud=!0}bryly(t,e,{mcap:n="porcelana",skora:s=!1,tylkoSzklo:r=!1,barwa:o,cienAO:a,jasnosc:c=1,zaslania:l=!1,jednaWarstwa:h=!1,wlokna:f=0}={}){let u=new ve;u.setAttribute("position",new te(e.poz,3,!0)),u.setAttribute("oc",new te(e.nor,2,!0)),u.setAttribute("ao",new te(e.ao,1,!0)),u.setIndex(new te(e.idx.slice(),1));let m=new Float32Array(e.n);e.o.forEach((v,A)=>m.fill(A,v.v[0],v.v[0]+v.v[1])),u.setAttribute("ob",new te(m,1));let y=e.o.length,M=32,d=Math.ceil(y/M),p=new Float32Array(M*d*4);for(let v=0;v<y;v++)p.set([1,1,1,1],v*4);let x=new ri(p,M,d,qe,Be);x.minFilter=x.magFilter=ce,x.needsUpdate=!0;let b={p:e,st:p,tex:x,siatki:[]};this.paczki[t]=b;let w=(v,A,g=u)=>{v.uniforms.uMin.value.fromArray(e.min),v.uniforms.uSk.value=e.skala;let _=new we(g,v);return _.frustumCulled=!1,_.renderOrder=A,this.root.add(_),b.siatki.push(_),_};if(s){let v=qu({szklo:this.mc.ametyst,motyw:this.motyw,wspolne:this.wsp}),A=v.clone();A.uniforms=v.uniforms,A.colorWrite=!1,A.depthWrite=!0,A.blending=Ln,b.przed=w(A,20),w(v,21)}else{let v={mcap:this.mc[n],motyw:this.motyw,wspolne:this.wsp,stan:x,wst:[M,d],barwa:o,cienAO:a,jasnosc:c,wlokna:f,lustro:h},A=new ve;for(let g of["position","oc","ao","ob"])A.setAttribute(g,u.getAttribute(g));if(A.setIndex(new te(new Uint32Array(e.idx.length),1)),r||(b.pel=w(vc(v),1)),b.szkl=w(vc({...v,szklo:!0}),h?15:12,A),b.szkl.visible=!1,h){let g=b.szkl.material.clone();g.uniforms=b.szkl.material.uniforms,g.colorWrite=!1,g.depthWrite=!0,g.blending=Ln,b.przed=w(g,14,A),b.przed.visible=!1}if(l){let g=new ve;for(let z of["position","ob"])g.setAttribute(z,u.getAttribute(z));let _=new Uint32Array(e.o.reduce((z,k)=>z+k.t[1]*3,0)),P=0;for(let z of e.o)_.set(e.idx.subarray(z.t[0]*3,(z.t[0]+z.t[1])*3),P),P+=z.t[1]*3;g.setIndex(new te(_,1));let E=Yu(v),I=new we(g,E),R=new Pe;E.uniforms.uMin.value.fromArray(e.min),E.uniforms.uSk.value=e.skala,I.frustumCulled=!1,R.rotation.x=-Math.PI/2,R.add(I),this.sc4.add(R)}}return this.odrysuj(),b}nerwy(t){let e=this.N=Zu(t);e.D=t;let n={zloto:this.mc.zloto,porcelana:this.mc.porcelana,motyw:this.motyw,wspolne:this.wsp,stan:e.tex,wst:e.wym},s=(r,o,a)=>{let c=new we(e.g,r);if(c.frustumCulled=!1,c.renderOrder=o,a){let l=new Pe;l.rotation.x=-Math.PI/2,l.add(c),a.add(l)}else this.root.add(c);return c};return e.s=s(Da(n),2),e.x=s(Da({...n,przeswit:!0}),6),e.g3=s(Da({...n,glebia:!0}),0,this.sc3),this.odrysuj(),e}barwy(t,e){let n=this.paczki[t];n.p.o.forEach((s,r)=>{let o=e(s);if(!o){n.st.set([1,1,1],r*4+1);return}let a=new Ht(o).convertLinearToSRGB();n.st.set([a.r,a.g,a.b],r*4+1)}),n.tex.needsUpdate=!0,this.odrysuj()}pola(t,e){let n=new ve;n.setAttribute("position",new te(t.poz,3,!0)),n.setAttribute("oc",new te(t.nor,2,!0)),n.setIndex(new te(t.idx,1));let s=new Float32Array(t.n),r=new te(s,1);n.setAttribute("waga",r);let o=$u({wspolne:this.wsp,szklo:this.mc.ametyst});o.uniforms.uMin.value.fromArray(t.min),o.uniforms.uSk.value=t.skala;let a=new we(n,o);a.frustumCulled=!1,a.renderOrder=23,a.visible=!1,this.root.add(a);let c=t.idx;o.uniforms.lin.value=2.6*this.dpr,this.pole={s:a,m:o,ustaw:l=>{let h=new Uint8Array(256);l.forEach(m=>h[m]=1);let f=Float32Array.from(e,m=>h[m]),u=new Float32Array(t.n);for(let m=0;m<16;m++){let y=new Float32Array(t.n);u.fill(0);for(let M=0;M<c.length;M+=3){let d=c[M],p=c[M+1],x=c[M+2],b=f[d]+f[p]+f[x];y[d]+=b,y[p]+=b,y[x]+=b,u[d]+=3,u[p]+=3,u[x]+=3}for(let M=0;M<t.n;M++)y[M]=u[M]?y[M]/u[M]:f[M];f=y}s.set(f),r.needsUpdate=!0}}}wartosc(t,e,n=500,s){let r=t.value,o=performance.now(),a=c=>{let l=Math.min(1,(c-o)/n),h=l*l*(3-2*l);return t.value=r+(e-r)*h,l>=1&&s&&s(),l<1};return this.anim.add(a),this.odrysuj(),a}mapaGlebi(){let t=this.g,e=320,n=200,s=new Uint8Array(e*n*4);this.ustawKamere(),t.setRenderTarget(this.rt2);let r=t.getClearColor(new Ht),o=t.getClearAlpha();return t.setClearColor(0,0),t.clear(),t.render(this.sc4,this.kam),t.readRenderTargetPixels(this.rt2,0,0,e,n,s),t.setRenderTarget(null),t.setClearColor(r,o),(a,c)=>{let l=Math.floor(a/this.w*e),h=Math.floor((1-c/this.h)*n);if(l<0||h<0||l>=e||h>=n)return 1/0;let f=(h*e+l)*4;return s[f+3]?(s[f]+s[f+1]/255)/255*8192:1/0}}zajetosc(){let t=this.g,e=128,n=Math.max(32,Math.round(e*this.h/this.w)),s=this.rt3&&this.rt3.height===n?this.rt3:this.rt3=new De(e,n),r=new Uint8Array(e*n*4),o=new Float32Array((e+1)*(n+1));this.ustawKamere();let a=this.wsp.pxMm.value,c=this.wsp.rozm.value.clone();this.wsp.pxMm.value=a*c.y/n,this.wsp.rozm.value.set(e,n),t.setRenderTarget(s),t.clear(!0,!0,!1),t.render(this.sc,this.kam),t.readRenderTargetPixels(s,0,0,e,n,r),t.setRenderTarget(null),this.wsp.pxMm.value=a,this.wsp.rozm.value.copy(c);for(let u=0;u<n;u++){let m=0;for(let y=0;y<e;y++)m+=r[((n-1-u)*e+y)*4+3]>120?1:0,o[(u+1)*(e+1)+y+1]=o[u*(e+1)+y+1]+m}let l=e/this.w,h=n/this.h,f=(u,m)=>Math.max(0,Math.min(m,Math.round(u)));return(u,m,y,M)=>{let d=f(u*l,e),p=f(y*l,e),x=f(m*h,n),b=f(M*h,n),w=(p-d)*(b-x);return w?(o[b*(e+1)+p]-o[x*(e+1)+p]-o[b*(e+1)+d]+o[x*(e+1)+d])/w:1}}krycie(t,e){let n=this.paczki[t];if(!n)return;let s=0,r=0,o=n.p.idx,a=n.pel&&n.pel.geometry.index,c=n.szkl&&n.szkl.geometry.index;n.p.o.forEach((l,h)=>{let f=e(l),u=l.t[0]*3,m=u+l.t[1]*3;n.st[h*4]=f,!(f<=.003)&&(f>=.996&&a?(a.array.set(o.subarray(u,m),s),s+=m-u):c&&(c.array.set(o.subarray(u,m),r),r+=m-u))}),n.tex.needsUpdate=!0,a&&(a.needsUpdate=!0,n.pel.geometry.setDrawRange(0,s),n.pel.visible=s>0),c&&(c.needsUpdate=!0,n.szkl.geometry.setDrawRange(0,r),n.szkl.visible=r>0,n.przed&&(n.przed.visible=r>0)),this.odrysuj()}stanNerwow(t,e=0){let n=this.N,s=new Float32Array(n.st.length);if(n.D.e.forEach((a,c)=>{let l=t(a);s.set([l[0],l[1],l[2],1],c*4)}),!e){n.st.set(s),n.tex.needsUpdate=!0,this.odrysuj();return}let r=n.st.slice(),o=performance.now();this.anim.delete(this.aN),this.aN=a=>{let c=Math.min(1,(a-o)/e),l=c*c*(3-2*c);for(let h=0;h<s.length;h++)n.st[h]=r[h]+(s[h]-r[h])*l;return n.tex.needsUpdate=!0,c<1},this.anim.add(this.aN),this.odrysuj()}lec(t,e=900){let n={...this.k},s=performance.now();Object.assign(this.kc,this.k,t);let r=this.kc.az-n.az;r=((r+180)%360+360)%360-180;let o={...this.kc,az:n.az+r};if(this.anim.delete(this.aK),!e){Object.assign(this.k,this.kc),this.odrysuj();return}this.aK=a=>{let c=Math.min(1,(a-s)/e),l=c<.5?4*c*c*c:1-Math.pow(-2*c+2,3)/2;for(let h of["cx","cy","cz","az","el"])this.k[h]=n[h]+(o[h]-n[h])*l;return this.k.d=Math.exp(Math.log(n.d)+(Math.log(o.d)-Math.log(n.d))*l),c<1},this.anim.add(this.aK),this.odrysuj()}ustawKamere(){let{cx:t,cy:e,cz:n,az:s,el:r,d:o}=this.k,a=s*Math.PI/180,c=r*Math.PI/180,l=this.cel=new U(t,n,-e),h=this.kam;h.aspect=this.w/this.h,h.position.set(l.x+o*Math.sin(a)*Math.cos(c),l.y+o*Math.sin(c),l.z+o*Math.cos(a)*Math.cos(c)),h.lookAt(l),h.near=Math.max(this.kMin||8,o*.12),h.far=o+2600,h.setViewOffset(this.w,this.h,-this.prz.x*this.w,this.prz.y*this.h,this.w,this.h),h.updateProjectionMatrix(),h.updateMatrixWorld(!0),this.wsp.zakres.value.set(h.near,h.far),this.wsp.pxMm.value=2*Math.tan(h.fov*Math.PI/360)/(this.h*this.dpr),this.mmPx=o*2*Math.tan(h.fov*Math.PI/360)/this.h}rysuj(){let t=this.g;this.ustawKamere(),t.info.reset(),this.N&&(this.wsp.glebia.value=null,t.setRenderTarget(this.rt),t.clear(!0,!0,!1),t.render(this.sc3,this.kam),this.wsp.glebia.value=this.rt.depthTexture),t.setRenderTarget(null),t.clear(!0,!0,!1),t.render(this.sc,this.kam),this.klatek=(this.klatek||0)+1;for(let e of this.sluch)e(this)}petla(t){requestAnimationFrame(this.petla);for(let n of[...this.anim])this.brud=!0,n(t)||this.anim.delete(n);if(!this.brud){this.dpr<this.dprMax&&t-this.tR>130&&(this.ustDpr(this.dprMax),this.brud=!1,this.rysuj());return}this.brud=!1;let e=t-(this.tR||0);e<90&&this.dpr===this.dprMax&&this.dprMax>this.dprRuch?(this.srk=(this.srk||e)*.8+e*.2,this.srk>20&&this.ustDpr(this.dprRuch)):e>130&&(this.srk=0),this.brud=!1,this.tR=t,this.rysuj()}rzut(t,e,n){let s=new U(t,n,-e),r=s.clone().applyMatrix4(this.kam.matrixWorldInverse).z;return s.project(this.kam),[(s.x*.5+.5)*this.w,(-s.y*.5+.5)*this.h,-r]}};var Iy=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e};async function Na(i){return new Response(new Blob([Iy(i)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function fi(i){let t=await Na(i.z),e=i.n,n=new Uint16Array(t,0,e*3),s=new Int8Array(t,e*6,e*2),r=new Uint8Array(t,e*8,e),o=e*9;return o+=(4-o%4)%4,{...i,poz:n,nor:s,ao:r,idx:new Uint32Array(t,o,i.t*3)}}async function Ku(i){let t=await Na(i.z),e=new Int32Array(t,0,i.n*3),n=new Uint16Array(t,i.n*12,i.n),s=new Float32Array(i.n*3);for(let r=0;r<e.length;r++)s[r]=e[r]/20;return{P:s,U:n,nazwy:i.nazwy,e:i.e.map(([r,o,a,c,l,h,f,u,m],y)=>({nr:y,i:r,s:o,p:a,od:c,gal:l,r:h,dl:f,o:u,n:m,g:i.nazwy[r][2]}))}}function _s(i,t,{klik:e,ruch:n,dMin:s=260,dMax:r=5600}={}){let o=new Map,a=0,c=0,l=0,h=0,f=0,u=0,m=0,y=null,M=null,d=0,p=(g,_)=>{let P=180/Math.max(520,Math.min(i.w,i.h)*1.15);i.k.az-=g*P,i.k.el=Math.max(-75,Math.min(80,i.k.el+_*P)),i.odrysuj()},x=(g,_)=>{let P=i.mmPx||1,E=i.k.az*Math.PI/180,I=i.k.el*Math.PI/180;i.k.cx-=g*P*Math.cos(E),i.k.cy-=g*P*Math.sin(E),i.k.cz+=_*P*Math.cos(I),i.odrysuj()},b=(g,_,P)=>{let E=Math.max(s,Math.min(r,i.k.d*g)),I=E/i.k.d,R=i.mmPx||1,z=i.k.az*Math.PI/180,k=(_-i.w*(.5+i.prz.x))*R*(1-I),D=(P-i.h*(.5-i.prz.y))*R*(1-I);i.k.cx+=k*Math.cos(z),i.k.cy+=k*Math.sin(z),i.k.cz-=D,i.k.d=E,i.odrysuj()};t.style.touchAction="none";let w=()=>{i.anim.delete(i.aK),i.anim.delete(v)},v=g=>{let _=Math.min(40,g-(v.t||g));v.t=g;let P=Math.exp(-_/260);return f*=P,u*=P,p(f*_,u*_),Math.hypot(f,u)>.012};t.addEventListener("pointerdown",g=>{t.setPointerCapture?.(g.pointerId),o.set(g.pointerId,[g.clientX,g.clientY]),w(),o.size===1?(a=performance.now(),c=g.clientX,l=g.clientY,h=0,f=u=0,m=a):M=null}),t.addEventListener("pointermove",g=>{if(!o.has(g.pointerId))return;let _=o.get(g.pointerId),P=[g.clientX,g.clientY],E=P[0]-_[0],I=P[1]-_[1];if(o.set(g.pointerId,P),o.size===1){if(h=Math.max(h,Math.hypot(P[0]-c,P[1]-l)),h<6)return;if(g.buttons===2||g.shiftKey)x(E,I);else{p(E,I);let R=performance.now(),z=Math.max(4,R-m);m=R,f=f*.6+E/z*.4,u=u*.6+I/z*.4}n&&n()}else if(o.size===2){h=99;let[R,z]=[...o.values()],k=Math.hypot(R[0]-z[0],R[1]-z[1]),D=[(R[0]+z[0])/2,(R[1]+z[1])/2];M&&(b(M.d/k,D[0],D[1]),x(D[0]-M.m[0],D[1]-M.m[1])),M={d:k,m:D},n&&n()}});let A=g=>{if(!o.delete(g.pointerId))return;M=null;let _=performance.now();if(o.size===0)if(h<6&&_-a<420)if(y&&_-y.t<300&&Math.hypot(y.x-g.clientX,y.y-g.clientY)<30)b(.62,g.clientX,g.clientY),y=null;else{y={t:_,x:g.clientX,y:g.clientY};let P=t.getBoundingClientRect();e&&e(g.clientX-P.left,g.clientY-P.top)}else _-m<60&&Math.hypot(f,u)>.05&&(v.t=0,i.anim.add(v),i.odrysuj())};return t.addEventListener("pointerup",A),t.addEventListener("pointercancel",g=>{o.delete(g.pointerId),M=null}),t.addEventListener("contextmenu",g=>g.preventDefault()),t.addEventListener("wheel",g=>{g.preventDefault(),w(),b(Math.exp(g.deltaY*.0012),g.clientX,g.clientY),n&&n()},{passive:!1}),{zoom:b,stop:w}}var Ju="http://www.w3.org/2000/svg",Qu=(i,t,e,n)=>{let s=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]);return s(i,t,e)*s(i,t,n)<0&&s(e,n,i)*s(e,n,t)<0},td=(i,t,e)=>{let n=e.x-5,s=e.x+e.w+5,r=e.y-e.h/2-1,o=e.y+e.h/2+1,a=0,c=1;for(let[l,h,f,u]of[[i[0],t[0]-i[0],n,s],[i[1],t[1]-i[1],r,o]]){if(Math.abs(h)<1e-6){if(l<f||l>u)return!1;continue}let m=(f-l)/h,y=(u-l)/h;if(m>y&&([m,y]=[y,m]),a=Math.max(a,m),c=Math.min(c,y),a>c)return!1}return!0},vs=class{constructor(t,e,{klik:n}={}){this.S=t,this.klik=n,this.w=document.createElement("div"),this.w.className="podpisy",this.svg=document.createElementNS(Ju,"svg"),this.w.append(this.svg),e.append(this.w),this.E=new Map,this.lista=[],this.prawy=0,this.L=[[],[]],t.sluch.push(()=>{let s=Object.values(t.k).join()+t.prz.x+t.prz.y;s!==this.kam&&(this.kam&&(this.w.classList.add("ruch"),clearTimeout(this.cz),this.cz=setTimeout(()=>this.w.classList.remove("ruch"),170)),this.kam=s),this.ustaw()})}pokaz(t){this.lista=t;let e=new Set(t.map(n=>n.id));for(let[n,s]of this.E)e.has(n)||(s.b.classList.add("znika"),s.g.classList.add("znika"),this.E.delete(n),setTimeout(()=>{s.b.remove(),s.g.remove()},260));for(let n of t){let s=this.E.get(n.id);if(!s){let r=document.createElement("button");r.className="podpis "+(n.kl||""),r.innerHTML=`<span>${n.t}</span>`+(n.la?`<i lang="la">${n.la}</i>`:""),r.addEventListener("click",()=>this.klik&&this.klik(n.id,n));let o=document.createElementNS(Ju,"g");o.setAttribute("class","odn "+(n.kl||"")),o.innerHTML='<path class="t"/><path/><circle r="4"/>',this.svg.append(o),this.w.append(r),s={b:r,g:o},this.E.set(n.id,s)}s.l=n,s.szer=s.b.offsetWidth,s.wys=s.b.offsetHeight}this.w.classList.remove("ruch"),this.uloz()}uloz(){let t=this.S,e=t.w-this.prawy,n=this.L=[[],[]],s=t.w<700,r=s?10:26,o=this.gora||84;if(!this.lista.length)return;if(s){this.ulozTel();return}for(let c of this.lista){let l=this.E.get(c.id);if(!l)continue;let h=l.a=t.rzut(...c.p);if(h[0]<4||h[0]>e-4||h[1]<4||h[1]>t.h-4)continue;let f=c.s?0:t.rzut(0,c.p[1],c.p[2])[0];n[(c.s||0)<0||!c.s&&h[0]<f-4?0:1].push(l)}let a=s?5:7;n[1].length>a&&!this.lista[0].s&&(n[1].sort((c,l)=>c.a[0]-l.a[0]),n[0].push(...n[1].splice(0,n[1].length-a)));for(let c of[0,1]){let d=function(){m=l.map(x=>Math.max(o,Math.min(t.h-30,x.a[1]))).sort((x,b)=>x-b);for(let x=0;x<30;x++){for(let v=1;v<h;v++){let A=(l[v].wys+l[v-1].wys)/2+f,g=m[v]-m[v-1];if(g<A){let _=(A-g)/2;m[v-1]-=_,m[v]+=_}}let b=o-m[0];b>0&&(m[0]+=b);let w=m[h-1]-(t.h-26);w>0&&(m[h-1]-=w)}},l=n[c].sort((p,x)=>p.a[1]-x.a[1]),h=l.length,f=s?5:9;if(!h)continue;let u=this.kol?this.kol(c,e,l):c?e-r:r,m,y=()=>{m=l.map(p=>Math.max(o,Math.min(t.h-30,p.a[1])));for(let p=0;p<30;p++){for(let w=1;w<h;w++){let v=(l[w].wys+l[w-1].wys)/2+f,A=m[w]-m[w-1];if(A<v){let g=(v-A)/2;m[w-1]-=g,m[w]+=g}}let x=o-m[0];x>0&&(m[0]+=x);let b=m[h-1]-(t.h-26);b>0&&(m[h-1]-=b)}},M=p=>this.kol?c?u-24:u+24:c?u-p.szer-24:u+p.szer+24;y();for(let p=0;p<14;p++){let x=!1;for(let w=0;w<h&&!x;w++)for(let v=w+1;v<h&&!x;v++)Qu([M(l[w]),m[w]],l[w].a,[M(l[v]),m[v]],l[v].a)&&([l[w],l[v]]=[l[v],l[w]],x=!0);if(!x)break;let b=l.map(w=>w.a[1]);m=null,d(b)}l.forEach((p,x)=>{let b=this.kol?u:c?u-p.szer:u;p.k=c,p.x=b,p.y=m[x],p.b.style.transform=`translate(${Math.round(this.kol&&!c?b-p.szer:b)}px, ${Math.round(p.y-p.wys/2)}px)`,p.b.classList.toggle("lewy",!c&&!!this.kol)})}this.ustaw()}ulozTel(){let t=this.S,e=t.zajetosc(),n=this.gora||82,s=t.h-(this.dol||24),r=10,o=[],a=this.L=[[],[]];for(let l of this.lista){let h=this.E.get(l.id);if(!h)continue;h.a=t.rzut(...l.p);let f=h.szer,u=h.wys,m=[];for(let y of[0,1]){let M=l.lustro?[Math.abs(l.p[0])*(y?1:-1),l.p[1],l.p[2]]:l.p,d=l.lustro?t.rzut(...M):h.a;if(!(d[0]<4||d[0]>t.w-4||d[1]<60||d[1]>s+10))for(let p=n+u/2;p<=s-u/2;p+=7){if(!y&&this.nic&&p+u/2>t.h-this.nic)continue;let x=y?t.w-r-f:r,b=y?x-6:x+f+6;m.push({k:y,x,y:p,w:f,h:u,kx:b,a:d,pk:M,ko:e(x-4,p-u/2+3,x+f+4,p+u/2-3)*520+Math.abs(p-d[1])*.8+Math.abs(b-d[0])*.3+((y?d[0]>x-14:d[0]<x+f+14)?200:0)+(l.s&&l.s>0!=!!y?30:0)})}}o.push({e:h,K:m,w:null})}let c=(l,h)=>{let f=l.ko;for(let u of o){let m=u.w;if(!(u===h||!m)){if(m.k===l.k?Math.abs(m.y-l.y)<(m.h+l.h)/2+5:Math.abs(m.y-l.y)<(m.h+l.h)/2+2&&(l.k?m.x+m.w>l.x-8:l.x+l.w>m.x-8))return 1e9;Qu([l.kx,l.y],l.a,[m.kx,m.y],m.a)&&(f+=420),td([l.kx,l.y],l.a,m)&&(f+=420),td([m.kx,m.y],m.a,l)&&(f+=420),Math.hypot(m.a[0]-Math.max(l.x,Math.min(l.x+l.w,m.a[0])),m.a[1]-l.y)<l.h/2+7&&(f+=260)}}return f};for(let l=0;l<5;l++)for(let h of o){let f=1e9,u=null;h.w=null;for(let m of h.K){if(m.ko>=f)continue;let y=c(m,h);y<f&&(f=y,u=m)}h.w=u}for(let l=0;l<o.length;l++)for(let h=l+1;h<o.length;h++){let f=o[l],u=o[h];if(!f.w||!u.w)continue;let m=f.w,y=u.w,M=c(m,f)+c(y,u),d=f.K.find(x=>x.k===y.k&&Math.abs(x.y-y.y)<7),p=u.K.find(x=>x.k===m.k&&Math.abs(x.y-m.y)<7);!d||!p||(f.w=d,u.w=p,c(d,f)+c(p,u)>=M&&(f.w=m,u.w=y))}for(let{e:l,w:h}of o)h&&(a[h.k].push(l),l.l.p=h.pk,l.k=h.k,l.x=h.x,l.y=h.y,l.b.style.transform=`translate(${Math.round(h.x)}px, ${Math.round(h.y-h.h/2)}px)`,l.b.classList.toggle("lewy",!!h.k));this.ustaw()}ustaw(){let t=this.S,e=t.w-this.prawy;if(!this.lista.length)return;let n=new Set([...this.L[0],...this.L[1]]);for(let s of this.lista){let r=this.E.get(s.id);if(!r)continue;let o=r.a=t.rzut(...s.p),a=!n.has(r)||o[0]<4||o[0]>e-4||o[1]<4||o[1]>t.h-4;if(r.b.classList.toggle("poza",a),r.g.classList.toggle("poza",a),a)continue;let c=r.k,l=t.w<700,h=l?c?r.x-4:r.x+r.szer+4:this.kol?c?r.x-8:r.x+8:c?r.x-8:r.x+r.szer+8,f=h+(c?-1:1)*(l?7:16),u=`M${h} ${r.y}H${f}L${o[0].toFixed(1)} ${o[1].toFixed(1)}`;for(let m of r.g.children)m.tagName==="path"?m.setAttribute("d",u):(m.setAttribute("cx",o[0].toFixed(1)),m.setAttribute("cy",o[1].toFixed(1)))}}};var X=(i,t={},...e)=>{let n=document.createElement(i);for(let s in t)s==="class"?n.className=t[s]:s.startsWith("on")?n.addEventListener(s.slice(2),t[s]):s==="html"?n.innerHTML=t[s]:t[s]!=null&&t[s]!==!1&&n.setAttribute(s,t[s]===!0?"":t[s]);for(let s of e.flat())s!=null&&s!==!1&&n.append(s.nodeType?s:document.createTextNode(s));return n},Ly={wroc:'<path d="M15 4.5 7.5 12l7.5 7.5"/>',szukaj:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',zamknij:'<path d="M6 6l12 12M18 6 6 18"/>',postac:'<circle cx="12" cy="4.6" r="2.4"/><path d="M12 9v6M7 10.5c2-.9 3.3-1.4 5-1.4s3 .5 5 1.4M9.3 21 12 15l2.7 6"/>',nozyczki:'<circle cx="6" cy="6.5" r="2.7"/><circle cx="6" cy="17.5" r="2.7"/><path d="M8.3 8 20 17M8.3 16 20 7"/>',schemat:'<path d="M3 6c5 0 5 6 9 6s4-6 9-6M3 18c5 0 5-6 9-6s4 6 9 6"/>',spis:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',oko:'<path d="M4 12h16"/>',dalej:'<path d="m9 5 7 7-7 7"/>',warstwy:'<path d="M12 4 3.5 8.5 12 13l8.5-4.5zM3.5 13 12 17.5 20.5 13"/>',wyzej:'<path d="m5 14.500 7-7 7 7"/>',nizej:'<path d="m5 9.500 7 7 7-7"/>',impuls:'<path d="M3 12h5l2.500-6 4 12 2.500-6h4"/>',calosc:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'},fe=i=>{let t=document.createElementNS("http://www.w3.org/2000/svg","svg");return t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("class","ik"),t.setAttribute("aria-hidden","true"),t.innerHTML=Ly[i],t},Fi={ruch:'<svg class="znak" viewBox="0 0 26 26"><path d="M13 1.5c5 4.6 6.4 8 6.4 11.5S18 19.9 13 24.500C8 19.900 6.600 16.500 6.600 13S8 6.100 13 1.500Z" fill="#D9486F" stroke="#8A1839" stroke-width="1.100"/><path d="M13 4c-2.300 4-2.300 14 0 18M13 4c2.300 4 2.300 14 0 18" stroke="#FBC4D1" stroke-width="1" fill="none" opacity=".85"/></svg>',czucie:'<svg class="znak" viewBox="0 0 26 26"><path d="M2.500 9.500q5.200-4 10.500 0t10.500 0V18q-5.200 4-10.500 0T2.500 18Z" fill="#4384DC" stroke="#194690" stroke-width="1.100"/><path d="M4.500 13q4.200-3.200 8.500 0t8.500 0" stroke="#C9DEFA" stroke-width="1.200" fill="none"/></svg>',galaz:'<svg class="znak" viewBox="0 0 26 26"><path d="M3 13h7c5 0 5-7 13-7M10 13c5 0 5 7 13 7" fill="none" stroke="#9A640F" stroke-width="4.600" stroke-linecap="round"/><path d="M3 13h7c5 0 5-7 13-7M10 13c5 0 5 7 13 7" fill="none" stroke="#F1BE4C" stroke-width="2.700" stroke-linecap="round"/></svg>',gruczol:'<svg class="znak" viewBox="0 0 26 26"><path d="M13 2.500c4.500 6 7 9.200 7 13a7 7 0 0 1-14 0c0-3.800 2.500-7 7-13Z" fill="#F08C2E" stroke="#9A4C08" stroke-width="1.100"/><path d="M9.500 15.500a3.600 3.600 0 0 0 2.600 3.500" stroke="#FFE6CC" stroke-width="1.500" fill="none" stroke-linecap="round"/></svg>',trasa:'<svg class="znak" viewBox="0 0 26 26"><path d="M6 21c0-7 14-4 14-10 0-3.500-2.800-6-6-6" fill="none" stroke="#8E7BB5" stroke-width="2.200" stroke-dasharray="1 4.200" stroke-linecap="round"/><circle cx="6" cy="21" r="3" fill="#F1BE4C" stroke="#9A640F"/><circle cx="13" cy="5" r="3" fill="#F1BE4C" stroke="#9A640F"/></svg>',brak:'<svg class="znak" viewBox="0 0 26 26"><path d="M2 13h7M17 13h7" stroke="#8E7BB5" stroke-width="4" stroke-linecap="round"/><path d="m10.500 8 1.500 10M15.500 8 14 18" stroke="#8E7BB5" stroke-width="1.400" stroke-linecap="round"/></svg>'};function pi({tytul:i,la:t,wroc:e,prawe:n=[]}){return X("header",{class:"gora"},X("button",{class:"guzik sam szklo","aria-label":"Wr\xF3\u0107",onclick:e},fe("wroc")),X("div",{class:"tytul-ekranu"},X("h1",{class:i.length>16?"dlugi":null},i),t&&X("p",{lang:"la"},t)),X("div",{class:"prawe"},n))}var $e=(i,t,e,n={})=>X("button",{class:"guzik szklo"+(t?"":" sam"),onclick:e,...n},fe(i),t);function Fa(i,t){if(i.scrollWidth<i.clientWidth+8&&innerWidth>=700)return;let e=innerWidth>=700?352:18;requestAnimationFrame(()=>{let n=[...t.querySelectorAll(".cel.wyb[data-cel], .cel-n[data-cel]:not(.cichy)")];if(!n.length||n.length>7)return;let s=n.map(o=>o.getBoundingClientRect()).sort((o,a)=>a.right-o.right)[0],r=i.getBoundingClientRect();i.scrollTo({left:i.scrollLeft+s.right-r.right+e,top:i.scrollTop+s.top-r.top-innerHeight*(innerWidth>=700?.42:.27),behavior:"smooth"})})}var Ze={calosc:{n:"Ca\u0142a posta\u0107",k:{cx:0,cy:10,cz:836,d:5420,az:0,el:2}},"splot-ramienny":{n:"Splot ramienny",la:"plexus brachialis",k:{cx:118,cy:8,cz:1372,d:1010,az:14,el:3},sch:"splot",gr:["kg"],nerwy:["n-mskorny","n-posrodkowy","n-promieniowy","n-lokciowy","n-pachowy","n-nadlop","n-piers-dl","sr-pien-g","sr-pien-s","sr-pien-d","n-piers-b","n-piers-grzb","n-sk-prz-przed","n-grzb-lop"]},"nerwy-reki":{n:"Nerwy ko\u0144czyny g\xF3rnej",k:{cx:232,cy:5,cz:1060,d:2350,az:10,el:2},sch:"splot",gr:["kg"],nerwy:["n-posrodkowy","n-lokciowy","n-promieniowy","n-mskorny","n-mskorny-s","n-sk-prz-przed","n-promieniowy-p","n-posrodkowy-mk"]},glowa:{n:"Nerwy czaszkowe",la:"nervi craniales",k:{cx:6,cy:-4,cz:1592,d:930,az:66,el:4},sch:"vii",gr:["glowa"],kol:[.24,.74],nerwy:["n7","n5-3-zeb","n5-2","n5-1","n5-3-jez","n10","n11","n12","n9","n2","n5"]},mozgowie:{n:"M\xF3zgowie",la:"encephalon",k:{cx:0,cy:8,cz:1628,d:760,az:66,el:8},gr:[]},tulow:{n:"Nerwy mi\u0119dzy\u017Cebrowe",la:"nervi intercostales",k:{cx:0,cy:0,cz:1290,d:1560,az:-24,el:4},gr:["tulow"],nerwy:["nn-miedzyzebr","pien-wsp","korz-brz","korz-grz"]},wspolczulny:{n:"Pie\u0144 wsp\xF3\u0142czulny",la:"truncus sympathicus",k:{cx:0,cy:20,cz:1240,d:1150,az:-26,el:5},gr:["tulow"],nerwy:["pien-wsp","nn-wsp","nn-miedzyzebr","korz-brz","korz-grz"]},ledzwie:{n:"Splot l\u0119d\u017Awiowo-krzy\u017Cowy",la:"plexus lumbosacralis",k:{cx:24,cy:0,cz:950,d:1180,az:8,el:6},gr:["kd"],nerwy:["n-udowy","n-zaslonowy","n-sk-b-uda","n-bp","n-bpach","n-pu","n-kulszowy","n-sromowy","n-posl-g"]},noga:{n:"Nerw kulszowy",k:{cx:90,cy:20,cz:500,d:2800,az:158,el:3},gr:["kd"],nerwy:["n-kulszowy","n-piszcz","n-strz-wsp","n-sk-t-uda","n-lydkowy","n-sk-pr-lydki","n-posl-g"]}},ed=[["m\xF3zgowie","mozgowie",[26,-42,1672],1],["splot ramienny","splot-ramienny",[92,4,1432],1],["nerwy mi\u0119dzy\u017Cebrowe","tulow",[104,-34,1262],1],["nerwy ko\u0144czyny g\xF3rnej","nerwy-reki",[246,0,1010],1],["nerw kulszowy","noga",[76,34,640],1],["nerwy czaszkowe","glowa",[-44,-46,1556],-1],["rdze\u0144 kr\u0119gowy","wspolczulny",[0,24,1330],-1],["pie\u0144 wsp\xF3\u0142czulny","wspolczulny",[-22,8,1196],-1],["splot l\u0119d\u017Awiowo-krzy\u017Cowy","ledzwie",[-40,16,985],-1]],nd={"n-promieniowy":{seg:["C5","C6","C7","C8","Th1"],z:"p\u0119czek tylny splotu ramiennego",cel:"prom",ruch:["mi\u0119\u015Bnie tylne ramienia i przedramienia",["m. tr\xF3jg\u0142owy ramienia, m. \u0142okciowy","m. ramienno-promieniowy","mm. prostowniki promieniowe nadgarstka","m. odwracacz i wszystkie prostowniki"]],czucie:["ty\u0142 ramienia i przedramienia, bok grzbietu r\u0119ki",null],galezie:["n-promieniowy-m","n-promieniowy-st","n-promieniowy-g","n-promieniowy-p"],droga:["w jamie pachowej \u2013 za t\u0119tnic\u0105 pachow\u0105","na tyle ramienia \u2013 w bru\u017Adzie n. promieniowego ko\u015Bci ramiennej","przebija przegrod\u0119 mi\u0119dzymi\u0119\u015Bniow\u0105 boczn\u0105","w dole \u0142okciowym dzieli si\u0119 na ga\u0142\u0105\u017A g\u0142\u0119bok\u0105 i powierzchown\u0105"],uszk:"r\u0119ka opadaj\u0105ca \u2013 nie da si\u0119 wyprostowa\u0107 r\u0119ki i palc\xF3w",str:"72\u201382"},"n-posrodkowy":{seg:["C5","C6","C7","C8","Th1"],z:"p\u0119czek boczny i przy\u015Brodkowy",cel:"po",ruch:["zginacze przedramienia, k\u0142\u0105b kciuka",["mi\u0119\u015Bnie przednie przedramienia (bez zginacza \u0142okciowego nadgarstka)","mi\u0119\u015Bnie k\u0142\u0119bu kciuka (bez przywodziciela)","mm. glistowate I i II"]],czucie:["boczna cz\u0119\u015B\u0107 d\u0142oni",null],galezie:["n-posrodkowy-m","n-posrodkowy-mk","n-posrodkowy-d","n-posrodkowy-pw"],droga:["dwa korzenie obejmuj\u0105 od przodu t\u0119tnic\u0119 pachow\u0105","na ramieniu \u2013 w bru\u017Adzie przy\u015Brodkowej m. dwug\u0142owego, przy t. ramiennej","przechodzi przez d\xF3\u0142 \u0142okciowy, mi\u0119dzy g\u0142owami m. nawrotnego ob\u0142ego","przez kana\u0142 nadgarstka na d\u0142o\u0144"],uszk:"r\u0119ka b\u0142ogos\u0142awi\u0105ca \u2013 nie da si\u0119 zacisn\u0105\u0107 pi\u0119\u015Bci po stronie kciuka",str:"51\u201361"},"n-lokciowy":{seg:["C8","Th1"],z:"p\u0119czek przy\u015Brodkowy splotu ramiennego",cel:"lok",ruch:["drobne mi\u0119\u015Bnie r\u0119ki",["m. zginacz \u0142okciowy nadgarstka","przy\u015Brodkowa cz\u0119\u015B\u0107 zginacza g\u0142\u0119bokiego palc\xF3w","mi\u0119\u015Bnie k\u0142\u0119bu palca V, mm. mi\u0119dzykostne","m. przywodziciel kciuka, mm. glistowate III i IV"]],czucie:["przy\u015Brodkowa cz\u0119\u015B\u0107 r\u0119ki",null],galezie:["n-lokciowy-m","n-lokciowy-g","n-lokciowy-gl","n-lokciowy-pw"],droga:["po przy\u015Brodkowej stronie t\u0119tnicy pachowej","przebija przegrod\u0119 mi\u0119dzymi\u0119\u015Bniow\u0105 przy\u015Brodkow\u0105","w bru\u017Adzie za nadk\u0142ykciem przy\u015Brodkowym","mi\u0119dzy g\u0142owami zginacza \u0142okciowego, dalej przy t. \u0142okciowej na r\u0119k\u0119"],uszk:"r\u0119ka szponiasta",str:"62\u201368"},"n-mskorny":{seg:["C5","C6","C7"],z:"p\u0119czek boczny splotu ramiennego",cel:"ms",ruch:["przednie mi\u0119\u015Bnie ramienia",["m. kruczo-ramienny","m. dwug\u0142owy ramienia","m. ramienny"]],czucie:["boczna strona przedramienia",null],galezie:["n-mskorny-s"],droga:["przebija m. kruczo-ramienny","biegnie mi\u0119dzy m. dwug\u0142owym a m. ramiennym","nad \u0142okciem wychodzi pod sk\xF3r\u0119 jako n. sk\xF3rny boczny przedramienia"],uszk:"s\u0142absze zginanie w \u0142okciu",str:"47\u201351"},"n-pachowy":{seg:["C5","C6"],z:"p\u0119czek tylny splotu ramiennego",cel:"pach",ruch:["m. naramienny, m. ob\u0142y mniejszy",null],czucie:["sk\xF3ra nad m. naramiennym",null],galezie:["n-pachowy-m","n-pachowy-s"],droga:["przed m. pod\u0142opatkowym","przez otw\xF3r czworoboczny, z t. tyln\u0105 okalaj\u0105c\u0105 rami\u0119","wok\xF3\u0142 szyjki chirurgicznej ko\u015Bci ramiennej"],uszk:"nie da si\u0119 odwie\u015B\u0107 ramienia",str:"45\u201346"},"n-kulszowy":{seg:[],segt:"L4\u2013S3",z:"przed\u0142u\u017Cenie splotu krzy\u017Cowego",ruch:["wszystkie zginacze uda",["m. dwug\u0142owy uda","m. p\xF3\u0142\u015Bci\u0119gnisty","m. p\xF3\u0142b\u0142oniasty","m. przywodziciel wielki (z n. zas\u0142onowym)"]],czucie:["przez ga\u0142\u0119zie ko\u0144cowe: podudzie i stopa",null],galezie:["n-piszcz","n-strz-wsp"],droga:["wychodzi z miednicy przez otw\xF3r podgruszkowy","mi\u0119dzy guzem kulszowym a kr\u0119tarzem wi\u0119kszym","na m. przywodzicielu wielkim, przykryty zginaczami uda","nad do\u0142em podkolanowym dzieli si\u0119 na dwa nerwy ko\u0144cowe"],str:"120\u2013125"},"n-piszcz":{seg:[],segt:"L4\u2013S3",z:"silniejsza ga\u0142\u0105\u017A ko\u0144cowa n. kulszowego",ruch:["zginacze podudzia i mi\u0119\u015Bnie podeszwy",null],czucie:["ty\u0142 podudzia, pi\u0119ta i podeszwa",null],galezie:["n-sk-pr-lydki","n-lydkowy","n-pod-prz","n-pod-b"],droga:["pionowo przez d\xF3\u0142 podkolanowy","pod \u0142ukiem \u015Bci\u0119gnistym m. p\u0142aszczkowatego","mi\u0119dzy powierzchown\u0105 a g\u0142\u0119bok\u0105 grup\u0105 zginaczy","w kanale kostki przy\u015Brodkowej dzieli si\u0119 na nerwy podeszwowe"],str:"126\u2013134"},"n-strz-wsp":{seg:[],segt:"L4\u2013S2",z:"s\u0142absza ga\u0142\u0105\u017A ko\u0144cowa n. kulszowego",ruch:["mi\u0119\u015Bnie boczne i przednie goleni, grzbiet stopy",null],czucie:["przednio-boczna strona podudzia, grzbiet stopy",null],galezie:["n-strz-p","n-strz-g","n-strz-lacz"],droga:["bocznie w dole podkolanowym","owija si\u0119 wok\xF3\u0142 szyjki strza\u0142ki","w m. strza\u0142kowym d\u0142ugim dzieli si\u0119 na nerw powierzchowny i g\u0142\u0119boki"],uszk:"stopa opadaj\u0105ca",str:"134\u2013141"},n7:{seg:[],segt:"nerw czaszkowy VII",z:"most, k\u0105t mostowo-m\xF3\u017Cd\u017Ckowy",cel:"n7",ruch:["mi\u0119\u015Bnie wyrazowe",["m. strzemi\u0105czkowy","brzusiec tylny m. dwubrzu\u015Bcowego, m. rylcowo-gnykowy","mi\u0119\u015Bnie wyrazowe i m. szeroki szyi"]],czucie:["smak z przednich 2/3 j\u0119zyka",null],galezie:["n7-struna"],droga:["otw\xF3r s\u0142uchowy wewn\u0119trzny","kana\u0142 nerwu twarzowego: kolanko, potem w d\xF3\u0142","otw\xF3r rylcowo-sutkowy","w \u015Bliniance przyusznej dzieli si\u0119 na splot przyuszniczy"],uszk:"oko si\u0119 nie zamyka, k\u0105t ust opada",str:"212\u2013220",sch:"vii"}};var ws=/^(Frontal|Parietal|Occipital|Temporal|Sphenoid|Ethmoid|Vomer|Palatine|Lacrimal|Inferior nasal)/,id=/^(Maxilla|Mandible|Zygomatic|Nasal|Upper|Lower|Major alar|Lateral process)/,sd=/(rib|sternum|Xiphoid)/,rd=/^(Vertebra|Atlas|Axis|Sacrum|Coccyx)/,od=/^Scapula/,ad=/^Clavicle/,Ms=i=>fetch(i).then(t=>t.json()),ld=i=>i[0].toUpperCase()+i.slice(1),Dy=i=>i==="Th1"?"Th\u2081":"C"+"\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089"[i[1]];async function cd(i,{dane:t="dane/",motyw:e="dzien",schemat:n,zmysly:s,mozg:r,wroc:o,szukaj:a}={}){let c=X("div",{class:"warstwa scena-"+e}),l=X("div",{class:"warstwa plotno-host"}),h=e[0],f=X("div",{class:"warstwa kartka kartka-tlo"});c.append(X("div",{class:"podloga"}),f,l),i.append(c);let[u,m,y,M]=await Promise.all(["porcelana","zloto","ametyst","miesien"].map(Q=>xs(`${t}matcap/${Q}-${h}.webp`))),d=new di(l,{motyw:e,mc:{porcelana:u,zloto:m,ametyst:y,miesien:M}}),p={ok:"calosc",wyb:null,str:"L",gleb:1},[x,b,w,v]=await Promise.all([Ms(t+"nerwy.json").then(Ku),Ms(t+"mozgowie.json").then(fi),Ms(t+"skora.json").then(fi),Ms(t+"kosci.json").then(fi)]);d.bryly("kosci",v,{zaslania:!0}),d.bryly("mozg",b,{mcap:"ametyst",cienAO:e==="noc"?"#4A2A9A":"#7E5CC6",barwa:"#ffffff",jasnosc:e==="noc"?1.3:1.1});let A=d.nerwy(x),g=x.e;d.bryly("skora",w,{skora:!0});let _=Promise.all([Ms(t+"miesnie.json").then(fi).then(Q=>{d.bryly("miesnie",Q,{mcap:"miesien",tylkoSzklo:!0,barwa:e==="noc"?"#E8607F":"#E9809A"}),d.krycie("miesnie",()=>0)}),Ms(t+"pola.json").then(async Q=>{let ut=await fi(Q);d.pola(ut,new Uint8Array(await Na(Q.pole))),p.pola=Q.pola})]).then(()=>{p.wyb&&vt(p.wyb,{lot:!1})}),P=Q=>[...new Set(g.filter(ut=>ut.od&&g[ut.od[0]].i===Q&&ut.i!==Q).map(ut=>ut.i))],E=Q=>{let ut=[],q=Q;for(;q&&q.od;)q=g[q.od[0]],ut.push(q.nr);return ut},I=(Q,ut)=>{let q=new Set(g.filter(mt=>mt.i===Q&&(!ut||mt.s===ut)).map(mt=>mt.nr)),At=!0;for(;At;){At=!1;for(let mt of g)!q.has(mt.nr)&&mt.od&&q.has(mt.od[0])&&(q.add(mt.nr),At=!0)}return q},R=()=>{let Q=p.ok,ut=p.gleb;d.krycie("kosci",q=>{let At=q.id;return ut===0?0:Q==="calosc"||Q==="noga"||Q==="nerwy-reki"?ws.test(At)?.13:id.test(At)?.34:sd.test(At)?.24:rd.test(At)?.42:od.test(At)?.3:ad.test(At)?.55:1:Q==="mozgowie"?ws.test(At)?.1:id.test(At)?.3:1:Q==="glowa"?ws.test(At)?.2:1:Q==="splot-ramienny"?ad.test(At)?.42:ws.test(At)?.13:1:Q==="wspolczulny"||Q==="tulow"?sd.test(At)||od.test(At)?.2:rd.test(At)?.5:ws.test(At)?.13:1:ws.test(At)?.13:1})},z=()=>{let Q=d.k.d;return Q>3300?1.5:Q>1500?2:Q>760?3:4},k=null,D=null,V=null;function N(Q=0){let ut=z();k=ut,d.stanNerwow(q=>{let At=q.p<=ut&&!(ut===1.5&&q.p>1&&q.g==="glowa")||ut===1.5&&q.p===2&&q.g!=="glowa";if(D&&D.has(q.nr))return[1,1,0];if(V&&V.has(q.nr))return[1,.5,0];if(q.i==="n1"&&ut<4)return[0,0,0];if(p.wyb)return[At&&q.p<=2?1:0,0,1];let mt=Ze[p.ok].gr;return[At?1:0,0,mt&&!mt.includes(q.g)?.9:0]},Q)}let G=new vs(d,c,{klik:(Q,ut)=>ut.ok==="mozgowie"&&r?r():ut.ok?bt(ut.ok):vt(Q)}),W=()=>{let Q=p.ok==="calosc"?0:d.k.d<Ze[p.ok].k.d*.72?2:1;return d.w<700?[5,4,5][Q]:d.w<1400&&d.h<1e3||d.w<1e3?[9,7,8][Q]:[9,10,14][Q]};G.nic=214,G.dol=70,G.kol=(Q,ut,q)=>{let At=d.w<700?8:22;if(p.ok!=="calosc"||p.wyb){let S=Ze[p.ok].kol;if(S&&d.w>=700&&p.ok!=="calosc")return d.w*(S[Q]+d.prz.x*(Q?.9:.5));let O=q.map(et=>et.a[0]),at=Math.max(...q.map(et=>et.szer));return Q?Math.min(ut-At-at,Math.max(...O)+(d.w<700?26:74)):Math.max(At+at,Math.min(...O)-(d.w<700?26:74))}let mt=d.w*(.5+d.prz.x),_t=Math.max(150,330/d.mmPx),C=Math.max(...q.map(S=>S.szer));return Q?Math.min(d.w-At-C,mt+_t):Math.max(At+C,mt-_t)};let K=Q=>x.nazwy[Q],j=new Map;function tt(Q,ut,q="L",At=[]){let mt=null,_t=d.w*(.5+d.prz.x),C=d.h*.5,S=d.w-G.prawy;for(let O of g)if(!(O.i!==Q||O.s!==q))for(let at=1;at<O.n;at++){let et=(O.o+at)*3,gt=[x.P[et],x.P[et+1],x.P[et+2]],pt=d.rzut(...gt);if(pt[0]<90||pt[0]>S-90||pt[1]<96||pt[1]>d.h-46||ut&&ut(pt[0],pt[1])<pt[2]-7)continue;let it=150;for(let yt of At)it=Math.min(it,Math.hypot(yt[0]-pt[0],(yt[1]-pt[1])*1.4));let nt=Math.abs(pt[0]-_t)*.35+Math.abs(pt[1]-C)*.55-it*2.2+(j.get(Q)===et?-70:0);(!mt||nt<mt[0])&&(mt=[nt,gt,et])}return mt&&(j.set(Q,mt[2]),At.push(d.rzut(...mt[1]))),mt&&mt[1]}let ht=0;function B(){if(clearTimeout(ht),c.classList.contains("rozwijanie"))return;if(p.ok==="calosc"&&!p.wyb&&d.k.d>3e3){let _t=ed.slice(0,9).filter((C,S)=>d.w>=700||["m\xF3zgowie","splot ramienny","rdze\u0144 kr\u0119gowy","nerwy mi\u0119dzy\u017Cebrowe","nerw kulszowy"].includes(C[0]));G.pokaz(_t.map(([C,S,O,at])=>({id:"o-"+C,t:C,p:O,s:at,ok:S,kl:"okolica",lustro:Math.abs(O[0])>12})));return}let Q=d.mapaGlebi(),ut=[],q=[],At=W(),mt=(_t,C)=>{if(ut.length>=At||ut.some(O=>O.id===_t))return;let S=tt(_t,Q,p.str,q);S&&ut.push({id:_t,t:C==="galaz"?ot(K(_t)[0]).replace(/ n(erwu|\.) \S+(ego|owego)$/,""):ot(K(_t)[0]),la:C==="wybrany"?K(_t)[1]:null,p:S,kl:C})};if(p.wyb){mt(p.wyb,"wybrany");for(let _t of P(p.wyb))mt(_t,"galaz")}else{for(let S of Ze[p.ok].nerwy||[])mt(S);let _t=Ze[p.ok].gr,C=[...new Set(g.filter(S=>S.p<=Math.min(3,z())&&!S.gal&&(!_t||_t.includes(S.g))).sort((S,O)=>S.p-O.p||O.r[0]-S.r[0]).map(S=>S.i))];for(let S of C){if(ut.length>=At)break;mt(S)}}G.pokaz(ut)}let ot=Q=>Q.replace(/^nerwy /,"nn. ").replace(/^nerw /,"n. ").replace(/^gałęzie /,"gg. ").replace(/^gałąź /,"g. ");d.sluch.push(()=>{c.classList.contains("rozwijanie")||(k!==z()&&N(260),clearTimeout(ht),ht=setTimeout(B,140))});let ct=()=>d.w<700,lt=Q=>{d.wsp;let ut=ct()?{x:0,y:Q?.24:0}:{x:Q?-.13:0,y:0},q={...d.prz},At=performance.now();d.anim.add(mt=>{let _t=Math.min(1,(mt-At)/700),C=_t*_t*(3-2*_t);return d.prz.x=q.x+(ut.x-q.x)*C,d.prz.y=q.y+(ut.y-q.y)*C,_t<1}),G.prawy=Q&&!ct()?340:0,G.dol=Q?d.h*.47+14:70,G.nic=Q?0:214,d.odrysuj()},rt=Q=>{let ut=d.h>d.w;return{...Q,d:Q.d*(ut?Math.max(1,.62*d.h/d.w):1)}};function bt(Q,ut=1300){p.ok=Q,p.wyb&&vt(null,{lot:!1}),R(),N(ut?420:0),d.lec(rt(Ze[Q].k),ut),G.pokaz([]),ne(),d.wartosc(d.wsp.skoraK,Q==="calosc"?1:.5,600)}let Xt=(Q="oba")=>{if(!p.wyb||p.str!=="L")return;let ut=new Set([p.wyb,...[...D].map(q=>g[q].i)]);d.krycie("miesnie",q=>ut.has(q.g)?Q==="czucie"?.14:.5:0),d.pole&&d.wartosc(d.pole.m.uniforms.wypel,Q==="czucie"?1:.22,350)};function vt(Q,{lot:ut=!0,str:q="L"}={}){if(p.wyb=Q,p.str=q,!Q){D=V=null,Ft.classList.remove("jest"),lt(!1),d.krycie("miesnie",()=>0),d.pole&&d.wartosc(d.pole.m.uniforms.kr,0,350,()=>{d.pole.s.visible=!1}),N(420),B(),ne();return}D=I(Q,q);let At=g.filter(S=>S.i===Q&&S.s===q).sort((S,O)=>O.dl-S.dl)[0];V=new Set;for(let S of D)for(let O of E(g[S]))D.has(O)||V.add(O);N(420);let mt=new Set([Q,...[...D].map(S=>g[S].i)]);if(q==="L"&&(d.krycie("miesnie",S=>mt.has(S.g)?.5:0),d.pole&&p.pola)){let S=p.pola.map((O,at)=>O&&mt.has(O)?at:0).filter(Boolean);S.length?(d.pole.ustaw(S),d.pole.s.visible=!0,d.pole.m.uniforms.wypel.value=.22,d.wartosc(d.pole.m.uniforms.kr,1,700)):d.pole.s.visible=!1}if(Kt(Q),lt(!0),ut&&At){let S=[1e9,1e9,1e9],O=[-1e9,-1e9,-1e9];for(let it of D){let nt=g[it];for(let yt=0;yt<nt.n;yt++)for(let Ct=0;Ct<3;Ct++){let L=x.P[(nt.o+yt)*3+Ct];S[Ct]=Math.min(S[Ct],L),O[Ct]=Math.max(O[Ct],L)}}let at=O[2]-S[2],et=Math.max(O[0]-S[0],O[1]-S[1]),gt={cx:(S[0]+O[0])/2,cy:(S[1]+O[1])/2,cz:(S[2]+O[2])/2},pt=Math.max(880,Math.min(5e3,Math.max(at*3.35,et*3.35*d.h/(d.w*(ct()?1:.6)))));d.lec({...gt,d:ct()?pt*1.7:pt,az:Ot[Q]??d.k.az,el:4},1300)}let _t=Math.min(...[...D].map(S=>g[S].s0)),C=Math.max(...[...D].map(S=>g[S].s0+g[S].dl));d.wsp.impuls.value=_t-120,setTimeout(()=>d.wartosc(d.wsp.impuls,C+160,1700,()=>{d.wsp.impuls.value=-1e4}),ut?900:100),ne()}let Ot={"n-promieniowy":128,"n-kulszowy":168,"n-piszcz":168,"n-strz-wsp":58,"n-pachowy":150,"n-udowy":12,"n-posrodkowy":4,"n-lokciowy":-34,"n-mskorny":12,n7:74,n10:40,"n-zaslonowy":6,"n-nadlop":160,"n-piers-dl":70};function ee(Q,ut){let q=d.mapaGlebi(),At=ct()?26:20,mt=null;for(let _t of g){let C=_t.nr*4;if(A.st[C]<.5)continue;let S=null;for(let O=0;O<_t.n;O++){let at=(_t.o+O)*3,et=d.rzut(x.P[at],x.P[at+1],x.P[at+2]);if(S){let gt=et[0]-S[0],pt=et[1]-S[1],it=gt*gt+pt*pt||1,nt=Math.max(0,Math.min(1,((Q-S[0])*gt+(ut-S[1])*pt)/it)),yt=Math.hypot(S[0]+gt*nt-Q,S[1]+pt*nt-ut);if(yt<At){let Ct=S[2]+(et[2]-S[2])*nt,L=q(Q,ut)<Ct-8?14:0,st=yt+L-_t.r[0]*1.6+Ct*.004;(!mt||st<mt[0])&&(mt=[st,_t])}}S=et}}return mt&&mt[1]}d.traf=ee,_s(d,l,{klik:(Q,ut)=>{let q=ee(Q,ut);q?vt(q.i,{str:q.s,lot:p.ok==="calosc"}):p.wyb&&vt(null,{lot:!1})}});let Ft=X("aside",{class:"karta mleko","aria-live":"polite"}),ae=(Q,ut,q,At,mt)=>q?X("details",{class:"co war",open:mt||null,onclick:Q==="czucie"||Q==="ruch"?()=>Xt(Q):null},X("summary",{html:Fi[Q]||""},X("h3",{},ut),X("p",{},q),At&&At.length?fe("nizej"):null),At&&At.length?X("ul",{},At.map(_t=>X("li",{},_t))):null):null;function Kt(Q){let ut=K(Q),q=nd[Q],At=P(Q),mt=_t=>X("button",{class:"do-galezi",onclick:()=>vt(_t,{str:p.str})},ld(K(_t)[0]));Ft.replaceChildren(...[X("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>vt(null)},fe("zamknij")),X("h2",{},ld(ut[0])),X("p",{class:"la",lang:"la"},ut[1].replace(/^n\. /,"nervus ").replace(/^nn\. /,"nervi ").replace(/^rr\. /,"rami ").replace(/^r\. /,"ramus ")),X("div",{class:"tresc"},[q&&X("div",{class:"skad"},q.seg.length?X("div",{class:"segmenty"},q.seg.map((_t,C)=>X("b",{class:"s-z"+(["C5","C6","C7","C8","Th1"].indexOf(_t)+1)},Dy(_t)))):X("div",{class:"segmenty"},X("b",{class:"s-z2"},q.segt)),X("p",{},q.z)),q&&ae("ruch","Porusza",q.ruch[0],q.ruch[1]),q&&ae("czucie","Czuje",q.czucie[0],q.czucie[1]),At.length?ae("galaz","Ga\u0142\u0119zie",At.length===1?K(At[0])[0]:At.length+(At.length<5?" ga\u0142\u0119zie":" ga\u0142\u0119zi"),At.map(mt)):null,q&&ae("trasa","Kt\xF3r\u0119dy biegnie",q.droga[0]+"\u2026",q.droga),q&&q.uszk&&ae("brak","Po uszkodzeniu",q.uszk),q&&X("p",{class:"zrodlo"},"Bochenek, s. "+q.str)]),q&&(q.cel||q.sch)?X("div",{class:"przejscia"},X("button",{class:"przejscie",onclick:()=>n&&n(q.sch||"splot",q.cel)},fe("schemat"),"Roz\u0142\xF3\u017C na schemat")):null].filter(Boolean)),Ft.classList.add("jest")}let he=X("header",{class:"gora"}),ne=()=>{let Q=Ze[p.ok],ut=p.ok==="calosc";c.classList.toggle("w-okolicy",!ut),he.replaceChildren(...[X("button",{class:"guzik sam szklo","aria-label":ut?"Wr\xF3\u0107":"Ca\u0142a posta\u0107",onclick:()=>ut?o&&o():p.wyb?vt(null):bt("calosc")},fe("wroc")),ut?X("div",{class:"tryby szklo",role:"tablist"},X("button",{role:"tab","aria-selected":"true"},"Uk\u0142ad nerwowy"),X("button",{role:"tab","aria-selected":"false",onclick:()=>s&&s()},"Zmys\u0142y")):X("div",{class:"tytul-ekranu"},X("h1",{class:Q.n.length>16?"dlugi":null},Q.n),Q.la&&X("p",{lang:"la"},Q.la)),X("span",{class:"rozporka"}),p.wyb?null:ut||!Q.sch?$e("schemat","Schematy",()=>n&&n("spis"),{class:"guzik szklo pod-kciuk"}):$e("schemat","Schemat",()=>n&&n(Q.sch),{class:"guzik szklo pod-kciuk"}),p.wyb&&!ct()?null:$e("szukaj","",a,{"aria-label":"Szukaj"})].filter(Boolean))},ze=[["sk\xF3ra",3],["mi\u0119\u015Bnie",2],["ko\u015Bci",1],["nerwy",0]],ue=X("div",{class:"glebokosc",role:"slider","aria-label":"G\u0142\u0119boko\u015B\u0107","aria-valuetext":"ko\u015Bci"},X("i"),ze.map(([Q,ut])=>X("button",{"data-v":ut,onclick:()=>Ae(ut)},X("span",{},Q))));function Ae(Q){p.gleb=Q,ue.dataset.v=Q,R(),d.wartosc(d.wsp.skoraK,Q===3?2.1:Q===0?.55:p.ok==="calosc"?1:.5,400)}c.append(he,ue,Ft),ue.dataset.v=1,ne(),R(),N(),Object.assign(d.k,rt(Ze.calosc.k)),d.odrysuj();let xe=null;return{el:c,S:d,D:x,cialo:Q=>{if(!xe){xe=new Map;for(let ut of["kosci","mozg"])xe.set(ut,d.paczki[ut].p.o.map((q,At)=>d.paczki[ut].st[At*4]));xe.sk=d.wsp.skoraK.value}for(let ut of["kosci","mozg"]){let q=xe.get(ut),At=0;d.krycie(ut,()=>{let mt=q[At++];return Q>=.999?mt:mt*Q*(mt>.99?.92:1)})}d.wsp.skoraK.value=xe.sk*Q,f.style.opacity=1-Q,Q>=.999&&(xe=null)},znikaj:Q=>{c.classList.toggle("rozwijanie",Q),Q?(d.stanNerwow(()=>[0,0,0]),G.pokaz([])):N()},doRozwiniecia:async Q=>{let ut=p.ok!=="splot-ramienny"||Q;if(p.wyb&&vt(null,{lot:!1}),Q){p.ok="splot-ramienny",d.k={...d.k,...rt(Ze["splot-ramienny"].k)},d.prz.x=d.prz.y=0,R(),d.wsp.skoraK.value=.5,ne(),d.rysuj();return}ut&&bt("splot-ramienny",900),await new Promise(q=>setTimeout(q,ut?950:720))},st:p,wybierz:vt,okolica:bt,ustGleb:Ae,napisy:B,pozniej:_,P:G,wzrost(Q=2400){d.wsp.wzrost.value=0,d.wartosc(d.wsp.wzrost,2300,Q,()=>{d.wsp.wzrost.value=1e5})}}}var Ny="http://www.w3.org/2000/svg",$=(i,t={},e)=>{let n=document.createElementNS(Ny,i);for(let s in t)t[s]!=null&&n.setAttribute(s,t[s]);return e&&e.appendChild(n),n},gi=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),wc=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],mi=i=>Math.round(i*10)/10;function Mc(i,t=4){if(i.length===2){let s=Math.max(2,Math.round(gi(i[0],i[1])/t));return Array.from({length:s+1},(r,o)=>wc(i[0],i[1],o/s))}let e=[wc(i[1],i[0],2).map((s,r)=>2*i[0][r]-i[1][r]),...i,i[i.length-1].map((s,r)=>2*s-i[i.length-2][r])],n=[];for(let s=1;s<e.length-2;s++){let[r,o,a,c]=[e[s-1],e[s],e[s+1],e[s+2]],l=0,h=l+Math.sqrt(gi(r,o))||.001,f=h+Math.sqrt(gi(o,a)),u=f+Math.sqrt(gi(a,c)),m=Math.max(2,Math.round(gi(o,a)/t));for(let y=0;y<m;y++){let M=h+(f-h)*y/m,d=(A,g,_,P)=>A.map((E,I)=>(P-M)/(P-_)*E+(M-_)/(P-_)*g[I]),p=d(r,o,l,h),x=d(o,a,h,f),b=d(a,c,f,u),w=d(p,x,l,f),v=d(x,b,h,u);n.push(d(w,v,h,f))}}return n.push(i[i.length-1]),n}function bs(i){if(i.length<3)return"M"+i.map(e=>mi(e[0])+" "+mi(e[1])).join("L");let t=`M${mi(i[0][0])} ${mi(i[0][1])}`;for(let e=1;e<i.length-1;e++){let n=e===i.length-2?i[e+1]:wc(i[e],i[e+1],.5);t+=`Q${mi(i[e][0])} ${mi(i[e][1])} ${mi(n[0])} ${mi(n[1])}`}return t}var Ui=(i,t)=>{let e=i[Math.max(0,t-1)],n=i[Math.min(i.length-1,t+1)],s=gi(e,n)||1;return[(n[0]-e[0])/s,(n[1]-e[1])/s]},hd=(i,t,e,n,s,r=.42)=>{let o=gi(i,e),a=o*r,c=[i[0]+t[0]*a,i[1]+t[1]*a],l=[e[0]-n[0]*a,e[1]-n[1]*a],h=Math.max(3,Math.round(o/s)),f=[];for(let u=1;u<h;u++){let m=u/h,y=1-m;f.push([y*y*y*i[0]+3*y*y*m*c[0]+3*y*m*m*l[0]+m*m*m*e[0],y*y*y*i[1]+3*y*y*m*c[1]+3*y*m*m*l[1]+m*m*m*e[1]])}return f},On=class{constructor(t,e){this.svg=t,this.o={szer:5.2,przerwa:.5,krok:5,...e},this.grupy={},this.policz()}get skok(){return this.o.szer+this.o.przerwa}policz(){let{odcinki:t,nici:e,krok:n}=this.o,s=this.skok;for(let r in t){let o=t[r];o.id=r,o.P=Mc(o.os,n),o.N=e.filter(l=>l.droga.includes(r));let a=o.kol||[],c=l=>{let h=a.indexOf(l.id);if(h>=0)return h;let f=a.indexOf(l.cel);return f<0?999:f};o.N.sort((l,h)=>c(l)-c(h)||(o.odwr?-1:1)*((l.nr??0)-(h.nr??0))),o.n=o.N.length,o.szer=o.n*s,o.poz=new Map(o.N.map((l,h)=>[l.id,(h-(o.n-1)/2)*s*(o.ciasno||1)])),o.szer*=1}for(let r of e){let o=[];r.znacz={},r.droga.forEach((c,l)=>{let h=t[c],f=h.poz.get(r.id),u=h.P.map((m,y)=>{let M=Ui(h.P,y);return[m[0]-M[1]*f,m[1]+M[0]*f]});if(o.length){let m=o[o.length-1],y=Ui(o,o.length-1);o.push(...hd(m,y,u[0],Ui(u,0),n,h.sila||.42))}r.znacz[c]=[o.length,o.length+u.length-1],o.push(...u)}),r.P=o;let a=0;r.S=o.map((c,l)=>a+=l?gi(c,o[l-1]):0),r.dl=a,r.d=bs(o)}}rysuj(t=this.svg){let{nici:e,szer:n}=this.o,s={};this.r=t;for(let r of e)(s[r.war||0]||=[]).push(r);for(let r of Object.keys(s).map(Number).sort((o,a)=>o-a)){let o=this.grupy[r]=$("g",{class:"nici","data-w":r},t),a=$("g",{class:"nici-cien"},o);for(let c of s[r])c.ec=$("path",{d:c.d,"stroke-width":n+7},a),c.ec2=$("path",{d:c.d,"stroke-width":n+2.5},a);for(let c of s[r]){let l=c.e=$("g",{class:`nic ton-${c.ton}`+(c.kl?" "+c.kl:""),"data-cel":c.cel,"data-id":c.id},o);$("path",{class:"nb",d:c.d,"stroke-width":n+.5},l),$("path",{class:"ns",d:c.d,"stroke-width":n-1.1},l),$("path",{class:"nj",d:c.d,"stroke-width":n*.26},l)}}return this}wybierz(t){this.svg.classList.toggle("jest-wybor",!!t);for(let e of this.o.nici){let n=!t||t(e);e.wyb=!!t&&n,e.e.classList.toggle("cicha",!n),e.e.classList.toggle("wyb",!!t&&n),e.ec.classList.toggle("cicha",!n),e.ec2.classList.toggle("cicha",!n)}}osDrogi(t){let{odcinki:e,krok:n}=this.o,s=[];for(let r of t){let o=e[r].P;s.length&&s.push(...hd(s[s.length-1],Ui(s,s.length-1),o[0],Ui(o,0),n,e[r].sila||.42)),s.push(...o)}return s}przetnij(t,e=.5){for(let h of this.o.nici)if(h.em){h.em.remove(),h.em=null;for(let f of h.e.children)f.setAttribute("d",h.d)}if(this.svg.querySelectorAll(".ciecie").forEach(h=>h.remove()),!t)return null;let n=this.o.nici.filter(h=>h.droga.includes(t));for(let h of n){let[f,u]=h.znacz[t],m=Math.round(f+(u-f)*e),y=h.P.slice(0,m),M=h.P.slice(m+1);if(y.length>1){let d=bs(y);for(let p of h.e.children)p.setAttribute("d",d)}if(M.length>1){let d=bs(M),p=h.em=$("g",{class:"nic martwa"});$("path",{class:"nb",d,"stroke-width":this.o.szer+.5},p),$("path",{class:"ns",d,"stroke-width":this.o.szer-1.1},p),$("path",{class:"nj",d,"stroke-width":this.o.szer*.26},p),h.e.before(p)}}let s=this.punkt(t,e,0,0),r=this.o.odcinki[t],o=r.szer*(r.ciasno||1)/2+7,a=$("g",{class:"ciecie",transform:`translate(${s.x} ${s.y}) rotate(${s.k})`},this.r||this.svg);$("rect",{x:-4.5,y:-o,width:9,height:2*o,fill:"#FBF9FE"},a);for(let h of[-4.5,4.5])$("path",{d:`M${h} ${-o}V${o}`,stroke:"#6A4BA3","stroke-width":1.7,"stroke-dasharray":"3.2 3.2",fill:"none"},a);let c=[...new Set(n.map(h=>h.cel))],l=c.filter(h=>this.o.nici.every(f=>f.cel!==h||n.includes(f)));return{cale:l,czesc:c.filter(h=>!l.includes(h)),nici:n}}punkt(t,e,n=0,s=0){let r=this.o.odcinki[t],o=Math.min(r.P.length-1,Math.max(0,Math.round(e*(r.P.length-1)))),a=r.P[o],c=Ui(r.P,o),l=n*(r.szer/2+s);return{x:a[0]-c[1]*l,y:a[1]+c[0]*l,k:Math.atan2(c[1],c[0])*180/Math.PI}}wzdluz(t,e=-1,n=6){let s=this.o.odcinki[t],r=e*(s.szer/2+n);return bs(s.P.map((o,a)=>{let c=Ui(s.P,a);return[o[0]-c[1]*r,o[1]+c[0]*r]}))}};function Ss(i){let t=$("defs",{},i);return t.innerHTML=`
  <radialGradient id="g-zwoj" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#F4EEFC"/><stop offset=".28" stop-color="#C5B0EA"/><stop offset=".7" stop-color="#8F72C9"/><stop offset="1" stop-color="#5F4296"/></radialGradient>
  <radialGradient id="g-ruch" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#FCE6EA"/><stop offset=".3" stop-color="#EE8FA4"/><stop offset=".72" stop-color="#C42B55"/><stop offset="1" stop-color="#861437"/></radialGradient>
  <radialGradient id="g-czucie" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#E6F0FC"/><stop offset=".3" stop-color="#8FB8EE"/><stop offset=".72" stop-color="#2C6BC9"/><stop offset="1" stop-color="#163F86"/></radialGradient>
  <radialGradient id="g-pw" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#FFF0DF"/><stop offset=".3" stop-color="#F9BE86"/><stop offset=".72" stop-color="#E57A18"/><stop offset="1" stop-color="#A24E07"/></radialGradient>
  <radialGradient id="g-ws" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#E2F6EF"/><stop offset=".3" stop-color="#83D0B7"/><stop offset=".72" stop-color="#1F9470"/><stop offset="1" stop-color="#0D5A43"/></radialGradient>
  <linearGradient id="g-porc" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#F3EEFA"/><stop offset="1" stop-color="#D5C8EA"/></linearGradient>
  <linearGradient id="g-ametyst" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#7A5CB8"/><stop offset=".35" stop-color="#B49CE2"/><stop offset=".55" stop-color="#A58AD9"/><stop offset="1" stop-color="#5E4196"/></linearGradient>
  <linearGradient id="g-tetnica" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6D3D6"/><stop offset=".3" stop-color="#FBE9EA"/><stop offset="1" stop-color="#DDA0A8"/></linearGradient>
  <filter id="f-cien" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3.2" flood-color="#4A2E88" flood-opacity=".28"/></filter>
  <filter id="f-cien2" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="9" flood-color="#4A2E88" flood-opacity=".22"/></filter>`,t}var Oi=["C5","C6","C7","C8","Th1"],Ke={grzb:{pl:"n. grzbietowy \u0142opatki",la:"n. dorsalis scapulae",seg:["C5"],rzadko:"C4, C6",m:["m. d\u017Awigacz \u0142opatki","mm. r\xF3wnoleg\u0142oboczne"],sk:[],str:42},podob:{pl:"n. podobojczykowy",la:"n. subclavius",seg:["C5"],rzadko:"C4, C6",m:["m. podobojczykowy"],sk:[],str:42},nadl:{pl:"n. nad\u0142opatkowy",la:"n. suprascapularis",seg:["C5","C6"],rzadko:"C4",m:["m. nadgrzebieniowy","m. podgrzebieniowy"],sk:[],str:43},dlugi:{pl:"n. piersiowy d\u0142ugi",la:"n. thoracicus longus",seg:["C5","C6","C7"],m:["m. z\u0119baty przedni"],sk:[],str:42},pb:{pl:"n. piersiowy boczny",la:"n. pectoralis lateralis",seg:["C5","C6","C7"],m:["m. piersiowy wi\u0119kszy","m. piersiowy mniejszy"],sk:[],str:44},pp:{pl:"n. piersiowy przy\u015Brodkowy",la:"n. pectoralis medialis",seg:["C8","Th1"],m:["m. piersiowy mniejszy","m. piersiowy wi\u0119kszy"],sk:[],str:44},podl:{pl:"nn. pod\u0142opatkowe",la:"nn. subscapulares",seg:["C5","C6","C7"],m:["m. pod\u0142opatkowy","m. ob\u0142y wi\u0119kszy"],sk:[],str:44},pgrz:{pl:"n. piersiowo-grzbietowy",la:"n. thoracodorsalis",seg:["C6","C7","C8"],m:["m. najszerszy grzbietu"],sk:[],str:44},ms:{pl:"n. mi\u0119\u015Bniowo-sk\xF3rny",la:"n. musculocutaneus",seg:["C5","C6","C7"],m:["m. kruczo-ramienny","m. dwug\u0142owy ramienia","m. ramienny"],sk:["boczna strona przedramienia"],str:47},pach:{pl:"n. pachowy",la:"n. axillaris",seg:["C5","C6"],m:["m. naramienny","m. ob\u0142y mniejszy"],sk:["nad m. naramiennym"],str:45},prom:{pl:"n. promieniowy",la:"n. radialis",seg:["C5","C6","C7","C8","Th1"],m:["mi\u0119\u015Bnie tylne ramienia i przedramienia","m. ramienno-promieniowy","mm. prostowniki promieniowe nadgarstka","m. odwracacz","m. odwodziciel d\u0142ugi kciuka"],sk:["ty\u0142 ramienia i przedramienia","boczna cz\u0119\u015B\u0107 grzbietu r\u0119ki"],str:76},po:{pl:"n. po\u015Brodkowy",la:"n. medianus",seg:["C5","C6","C7","C8","Th1"],m:["mi\u0119\u015Bnie przednie przedramienia (bez \u0142okciowych)","mi\u0119\u015Bnie k\u0142\u0119bu kciuka (bez przywodziciela)","mm. glistowate I i II"],sk:["boczna cz\u0119\u015B\u0107 d\u0142oni"],str:51},lok:{pl:"n. \u0142okciowy",la:"n. ulnaris",seg:["C7","C8","Th1"],m:["m. zginacz \u0142okciowy nadgarstka","przy\u015Brodkowa cz\u0119\u015B\u0107 zginacza g\u0142\u0119bokiego palc\xF3w","mi\u0119\u015Bnie k\u0142\u0119bu palca V","mm. mi\u0119dzykostne","m. przywodziciel kciuka","mm. glistowate III i IV"],sk:["przy\u015Brodkowa cz\u0119\u015B\u0107 r\u0119ki"],str:62},skp:{pl:"n. sk\xF3rny przy\u015Brodkowy przedramienia",la:"n. cutaneus antebrachii medialis",seg:["C8","Th1"],m:[],sk:["przy\u015Brodkowa strona przedramienia"],str:61},skr:{pl:"n. sk\xF3rny przy\u015Brodkowy ramienia",la:"n. cutaneus brachii medialis",seg:["C8","Th1"],m:[],sk:["przy\u015Brodkowa strona ramienia"],str:60}},Fy={C5:"z1",C6:"z2",C7:"z3",C8:"z4",Th1:"z5"},Uy={"C5>pach":2,"C6>ms":2,"C5>ms":1,"C7>prom":2,"C8>lok":2,"C6>prom":1,"C7>po":2,"C8>po":1,"C6>nadl":1,"C5>nadl":1,"Th1>lok":1};var fd=["pach","prom","podl","pgrz"];function Oy(i,t){let e={C5:"pg",C6:"pg",C7:"ps",C8:"pd",Th1:"pd"}[i],n="C5C6C7".includes(i)?[i,i+"b"]:[i];return t==="grzb"?["C5","C5b","grzb"]:t==="dlugi"?[i,"dl"+i,"dlugi"]:t==="podob"?[...n,"pg","podob"]:t==="nadl"?[...n,"pg","nadl"]:fd.includes(t)?[...n,e,e+"t","pt",...t==="pach"||t==="prom"?[t]:[t]]:t==="po"?e==="pd"?[i,"pd","pdp","pp_","pp2","poP","po"]:[...n,e,e+"p","pb_","poB","po"]:t==="pb"||t==="ms"?[...n,e,e+"p","pb_",t]:t==="lok"&&i==="C7"?["C7","C7b","ps","psp","pb_","lokC7","lok"]:[i,"pd","pdp","pp_",...t==="pp"?[]:["pp2"],t]}function bc(){let i=[],t=0;for(let e in Ke)for(let n of Ke[e].seg){let s=Uy[n+">"+e]||1;for(let r=0;r<s;r++)i.push({id:`${n}-${e}${r||""}`,cel:e,korzen:n,nr:t++,ton:Fy[n],droga:Oy(n,e),war:e==="dlugi"?-2:fd.includes(e)?-1:1})}return i}function Sc(){let t={C5:200,C6:292,C7:402,C8:518,Th1:604};return{C5b:{os:[[244,t.C5+4],[304,216]],kol:["grzb","podob","nadl","pb","ms","po","pach","prom","podl"]},C6b:{os:[[244,t.C6-6],[304,266]],kol:["nadl","pb","ms","po","pach","prom","podl","pgrz"]},C7b:{os:[[244,t.C7-1],[304,t.C7-2]],kol:["pb","ms","po","lok","prom","podl","pgrz"]},C5:{os:[[98,t.C5],[192,t.C5+1]],kol:["grzb","podob","nadl","pb","ms","po","pach","prom","podl","dlugi"]},C6:{os:[[98,t.C6],[192,t.C6-1]],kol:["nadl","pb","ms","po","pach","prom","podl","pgrz","dlugi"]},C7:{os:[[98,t.C7],[192,t.C7]],kol:["pb","ms","po","lok","prom","podl","pgrz","dlugi"]},C8:{os:[[98,t.C8],[214,t.C8+4],[300,538]],kol:["prom","pgrz","po","lok","skp","skr","pp"]},Th1:{os:[[98,t.Th1],[214,t.Th1-4],[300,584]],kol:["prom","po","lok","skp","skr","pp"]},pg:{os:[[366,240],[446,243]],kol:["podob","nadl","pb","ms","po","pach","prom","podl","pgrz"]},ps:{os:[[366,400],[446,399]],kol:["pb","ms","po","lok","prom","podl","pgrz"]},pd:{os:[[366,562],[446,564]],kol:["prom","pgrz","po","lok","skp","skr","pp"]},pgp:{os:[[530,238],[576,240]],kol:["pb","ms","po"]},pgt:{os:[[522,286],[572,326]],kol:["pach","prom","podl","pgrz"]},psp:{os:[[522,370],[572,320]],kol:["pb","ms","po","lok"]},pst:{os:[[530,411],[576,410]],kol:["prom","podl","pgrz"]},pdt:{os:[[524,528],[574,480]],kol:["prom","pgrz"]},pdp:{os:[[530,574],[576,582]],kol:["po","lok","skp","skr","pp"]},pb_:{os:[[670,252],[776,252]],kol:["pb","ms","po","lok"]},pt:{os:[[670,396],[744,392]],kol:["pach","prom","podl","pgrz"]},pp_:{os:[[640,592],[700,594]],kol:["po","lok","skp","skr","pp"]},pp2:{os:[[748,588],[800,588]],kol:["po","lok","skp","skr"]},ms:{os:[[880,200],[940,178],[1e3,170]],kol:["C5-ms","C6-ms","C6-ms1","C7-ms"]},pach:{os:[[850,346],[930,288],[1e3,268]]},prom:{os:[[846,386],[930,376],[1e3,372]]},poB:{os:[[862,344],[896,404]],kol:["C5-po","C6-po","C7-po","C7-po1"]},poP:{os:[[866,552],[896,524]],kol:["C8-po","Th1-po"]},po:{os:[[952,480],[1e3,478]],kol:["C5-po","C6-po","C7-po","C7-po1","C8-po","Th1-po"]},lokC7:{os:[[856,412],[884,500]]},lok:{os:[[930,576],[1e3,575]],kol:["C7-lok","C8-lok","C8-lok1","Th1-lok"]},skp:{os:[[886,620],[940,634],[1e3,638]]},skr:{os:[[880,636],[940,678],[1e3,694]]},grzb:{os:[[322,176],[350,142]]},podob:{os:[[480,190],[506,142]]},nadl:{os:[[512,208],[590,182],[636,142]]},pb:{os:[[814,212],[838,176],[846,142]]},dlC5:{os:[[262,304],[296,392]]},dlC6:{os:[[254,352],[294,440]]},dlC7:{os:[[250,460],[292,530]]},dlugi:{os:[[316,640],[322,724]]},pp:{os:[[712,638],[722,680],[723,724]]},podl:{os:[[790,470],[806,560],[818,680],[820,724]]},pgrz:{os:[[812,452],[862,540],[918,640],[944,724]]}}}var By=[["pg",-1,"pie\u0144 g\xF3rny"],["ps",-1,"pie\u0144 \u015Brodkowy"],["pd",1,"pie\u0144 dolny"],["pb_",-1,"p\u0119czek boczny"],["pt",-1,"p\u0119czek tylny"],["pp_",1,"p\u0119czek przy\u015Brodkowy"]],Vy={ms:[1032,170],pach:[1032,268],prom:[1032,372],po:[1032,478],lok:[1032,575],skp:[1032,638],skr:[1032,694],grzb:[350,116,"middle"],podob:[506,116,"middle"],nadl:[636,116,"middle"],pb:[846,116,"middle"],dlugi:[322,762,"middle"],pp:[676,762,"middle"],podl:[828,762,"middle"],pgrz:[980,762,"middle"]},ud=["ms","pach","prom","po","lok","skp","skr"];function Gy(i,t,e,n,s){let r=n.length,o=r===1?[[0,0]]:r<=6?Array.from({length:r},(h,f)=>{let u=-Math.PI/2+f/r*2*Math.PI,m=r===2?4.4:r===3?4.8:r===4?5.2:5.9;return[Math.cos(u)*m,Math.sin(u)*m]}):[[0,0],...Array.from({length:r-1},(h,f)=>{let u=f/(r-1)*2*Math.PI;return[Math.cos(u)*6.8,Math.sin(u)*6.8]})],a=s/9.8,c=Math.max(2.3,s*.25),l=$("g",{class:"przekroj",transform:`translate(${t} ${e})`},i);return $("circle",{r:s+3.2,fill:"#fff",filter:"url(#f-cien)"},l),$("circle",{r:s+1.6,fill:"#FBF3DF",stroke:"#B98A2C","stroke-width":1.5},l),o.forEach((h,f)=>$("circle",{cx:h[0]*a*1.02,cy:h[1]*a*1.02,r:c,class:"pk-"+n[f]},l)),l}function Ua(i){let t=$("svg",{viewBox:"0 0 1280 800",class:"schemat splot",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Schemat splotu ramiennego lewego od przodu"},i);Ss(t);let e=new On(t,{szer:5.4,przerwa:.3,odcinki:Sc(),nici:bc()}),n=e.o.odcinki,s=$("g",{class:"tlo-schematu"},t),r=[200,292,402,518,604],o=$("g",{filter:"url(#f-cien2)"},s);$("path",{d:"M40 92C40 76 108 76 108 92L108 704C108 720 40 720 40 704Z",fill:"url(#g-ametyst)"},o),$("path",{d:"M58 88C64 84 72 84 74 90L74 706C72 712 62 712 58 706Z",fill:"#fff",opacity:.16},o);for(let d=0;d<4;d++)$("path",{d:`M41 ${(r[d]+r[d+1])/2}q33 9 66 0`,stroke:"#fff","stroke-opacity":.45,fill:"none","stroke-width":1.2},s);e.rysuj($("g",{},t)),t.appendChild(s);let a=$("g",{class:"tetnica tlem"});t.querySelector('[data-w="1"]').before(a);let c=dd([[596,512],[680,494],[800,496],[920,520],[1010,540]]);$("linearGradient",{id:"g-tzanik",x1:0,x2:1},t.querySelector("defs")).innerHTML='<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".08" stop-color="#fff" stop-opacity=".12"/><stop offset=".3" stop-color="#fff"/><stop offset=".72" stop-color="#fff"/><stop offset=".93" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>',$("mask",{id:"m-tet",maskUnits:"userSpaceOnUse",x:590,y:440,width:430,height:140},t.querySelector("defs")).innerHTML='<rect x="590" y="440" width="430" height="140" fill="url(#g-tzanik)"/>';let l=$("g",{mask:"url(#m-tet)"},a);for(let[d,p,x]of[[46,"#A94A5C",.22],[43,"#F3C9CE",.92],[30,"#F9DDE0",.9],[13,"#FFF4F4",.8]])$("path",{d:c,fill:"none",stroke:p,"stroke-width":d,opacity:x,transform:d<30?"translate(0 -6)":null},l);$("path",{id:"p-tet",d:dd([[596,517],[680,499],[800,501],[920,525]]),fill:"none"},a);let h=$("text",{class:"nap-os",style:"fill:#9A4453;font-weight:500"},a);$("textPath",{href:"#p-tet",startOffset:"20%"},h).textContent="t\u0119tnica pachowa";let f=$("g",{class:"korzenie"},t);r.forEach((d,p)=>{let x=$("g",{class:"cel korzen","data-korzen":Oi[p],tabindex:0,role:"button"},f);$("rect",{x:34,y:d-26,width:80,height:52,class:"traf"},x);let b=$("text",{x:70,y:d+6,"text-anchor":"middle",class:"nap-kor"},x);b.innerHTML=Oi[p][0]==="T"?'Th<tspan dy="4" font-size="12">1</tspan>':`C<tspan dy="4" font-size="12">${Oi[p][1]}</tspan>`});let u=$("g",{class:"rzeki"},t);for(let[d,p,x]of By){let b=$("g",{class:"cel odcinek","data-odcinek":d,tabindex:0,role:"button"},u),w=e.wzdluz(d,p,p<0?8:19),v=n[d],A=v.P[0],g=v.P[v.P.length-1],_=Math.hypot(g[0]-A[0],g[1]-A[1]),P=Math.atan2(g[1]-A[1],g[0]-A[0])*180/Math.PI,E=e.punkt(d,.5,p,p<0?8:19);$("text",{x:E.x,y:E.y,"text-anchor":"middle",transform:`rotate(${Math.round(P*10)/10} ${E.x} ${E.y})`,class:"nap-os obrys"},b).textContent=x}let m=$("g",{class:"linijka"},t);for(let[d,p,x]of[[112,330,"korzenie"],[330,486,"pnie"],[486,616,"cz\u0119\u015Bci"],[616,846,"p\u0119czki"],[846,1016,"nerwy"]])$("text",{x:(d+p)/2,y:84,"text-anchor":"middle",class:"nap-cz"},m).textContent=x,d>112&&$("path",{d:`M${d} 70V92`},m);let y=$("g",{class:"nerwy"},t);for(let d in Ke){let p=$("g",{class:"cel nerw"+(ud.includes(d)?" dlugi":" krotki"),"data-cel":d,tabindex:0,role:"button","aria-label":Ke[d].pl},y),x=n[d],b=x.P[x.P.length-1],w=x.N.map(E=>E.ton).sort(),[v,A,g]=Vy[d],_=ud.includes(d),P=[0,4.4,6.6,8.6,11.2,13.6,16.4][w.length]||16.4;Gy(p,b[0]+(_?5:0),b[1],w,P),_?($("text",{x:v,y:A-1,class:"nap"},p).textContent=Ke[d].pl.replace("n. sk\xF3rny przy\u015Brodkowy","n. sk\xF3rny przy\u015Br."),$("text",{x:v,y:A+17,class:"nap-la"},p).textContent=Ke[d].la,$("rect",{x:985,y:A-26,width:285,height:54,class:"traf"},p)):($("text",{x:v,y:A,"text-anchor":g,class:"nap-m"},p).textContent=Ke[d].pl,$("rect",{x:v-72,y:A>400?A-50:A-18,width:144,height:56,class:"traf"},p))}let M=$("g",{class:"pola"});t.querySelector(".korzenie").before(M);for(let d in Ke)for(let p of new Set(e.o.nici.filter(x=>x.cel===d).flatMap(x=>x.droga.slice(-1))))$("path",{d:e.wzdluz(p,0,0),class:"traf-l","data-cel":d,"stroke-width":Math.max(26,n[p].szer+12)},M);return{svg:t,S:e}}function dd(i){let t=`M${i[0]}`,e=[i[0],...i,i[i.length-1]];for(let n=1;n<e.length-2;n++){let[s,r,o,a]=[e[n-1],e[n],e[n+1],e[n+2]];t+=`C${r[0]+(o[0]-s[0])/6} ${r[1]+(o[1]-s[1])/6} ${o[0]-(a[0]-r[0])/6} ${o[1]-(a[1]-r[1])/6} ${o[0]} ${o[1]}`}return t}var Ac=i=>i==="Th1"?"Th\u2081":"C"+"\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089"[i[1]],Hy=i=>i&&i.charAt(0).toUpperCase()+i.slice(1),Wy=i=>i.replace(/^nn\. /,"Nerwy ").replace(/^n\. /,"Nerw "),Xy=i=>i.replace(/^nn\. /,"nervi ").replace(/^n\. /,"nervus "),Tc={pg:["Pie\u0144 g\xF3rny","truncus superior","z korzeni C5 i C6"],ps:["Pie\u0144 \u015Brodkowy","truncus medius","przed\u0142u\u017Cenie C7"],pd:["Pie\u0144 dolny","truncus inferior","z korzeni C8 i Th1"],pb_:["P\u0119czek boczny","fasciculus lateralis","z cz\u0119\u015Bci przednich pnia g\xF3rnego i \u015Brodkowego"],pt:["P\u0119czek tylny","fasciculus posterior","z cz\u0119\u015Bci tylnych wszystkich trzech pni"],pp_:["P\u0119czek przy\u015Brodkowy","fasciculus medialis","z cz\u0119\u015Bci przedniej pnia dolnego"]},jy={pg:["Zesp\xF3\u0142 g\xF3rny (Erba-Duchenne\u2019a)",["m. naramienny","przednia grupa mi\u0119\u015Bni ramienia","niekiedy m. nadgrzebieniowy, m. ob\u0142y mniejszy i m. odwracacz"],"boczna strona ramienia i przedramienia","R\u0119ka zwisa przywiedziona i nawr\xF3cona."],ps:["Zesp\xF3\u0142 \u015Brodkowy",["s\u0142absze prostowanie w \u0142okciu","s\u0142absze prostowniki r\u0119ki i palc\xF3w"],"w\u0105ski pas na grzbiecie przedramienia i r\u0119ki","Sam zdarza si\u0119 rzadko \u2013 zwykle razem z pniem g\xF3rnym albo dolnym."],pd:["Zesp\xF3\u0142 dolny (Klumpkego)",["mi\u0119\u015Bnie przedramienia i palc\xF3w, zginacze bardziej ni\u017C prostowniki"],"przy\u015Brodkowa strona ramienia, przedramienia i r\u0119ki","Podobny do pora\u017Cenia n. po\u015Brodkowego i n. \u0142okciowego naraz; r\u0119ka zasiniona, zmiany paznokci."]};function pd(i,{naPostaci:t,wroc:e}={}){let n=X("div",{class:"warstwa kartka"}),s=X("div",{class:"warstwa plansza"}),{svg:r,S:o}=Ua(s),a=X("aside",{class:"karta mleko","aria-live":"polite"}),c="ogladaj",l=$e("nozyczki","Przetnij",()=>y(c==="tnij"?"ogladaj":"tnij"),{"aria-pressed":"false"});n.append(s,pi({tytul:"Splot ramienny",la:"plexus brachialis",wroc:e,prawe:[l,$e("postac","Na postaci",()=>t&&t(h.cel))]}),a),i.append(n);let h={cel:null},f=()=>M(null),u=(p,x,b)=>b&&b.length?X("section",{class:"co",html:Fi[p]},X("h3",{},x),X("ul",{},b.map(w=>X("li",{},w)))):null,m=p=>X("div",{class:"segmenty"},p.map(x=>X("b",{class:"s-z"+(Oi.indexOf(x)+1)},Ac(x))));function y(p){c=p,l.setAttribute("aria-pressed",p==="tnij"),r.classList.toggle("tnie",p==="tnij"),M(null)}function M(p,x){if(r.querySelectorAll(".wyb").forEach(v=>v.classList.remove("wyb")),o.przetnij(null),h.cel=p==="cel"?x:null,!p){o.wybierz(null),a.classList.remove("jest"),s.classList.remove("z-karta");return}if(c==="tnij"&&p!=="cel"){let v=x;o.wybierz(null);let{cale:A,czesc:g}=o.przetnij(v,p==="korzen"?.4:.55),_=jy[v];d(_?_[0]:"Przeci\u0119cie: "+(Tc[v]?Tc[v][0].toLowerCase():"korze\u0144 "+Ac(v)),null,[_?u("ruch","Nie dzia\u0142aj\u0105",_[1]):null,_?u("czucie","Gorzej czuje",[_[2]]):null,_?u("brak","Jak to wida\u0107",[_[3]]):null,!_&&A.length?u("brak","Zostaj\u0105 bez w\u0142\xF3kien",A.map(P=>Ke[P].pl)):null,!_&&g.length?u("galaz","Trac\u0105 cz\u0119\u015B\u0107 w\u0142\xF3kien",g.map(P=>Ke[P].pl)):null],_?"s. 39\u201340":null);return}let b=p==="cel"?v=>v.cel===x:p==="korzen"?v=>v.korzen===x:v=>v.droga.includes(x);o.wybierz(b);let w=new Set(o.o.nici.filter(b).map(v=>v.cel));if(r.querySelectorAll(".cel").forEach(v=>{let A=v.dataset;(A.cel?w.has(A.cel):A.korzen?o.o.nici.some(g=>b(g)&&g.korzen===A.korzen):p!=="cel"||o.o.nici.some(g=>b(g)&&g.droga.includes(A.odcinek)))&&v.classList.add("wyb")}),p==="cel"){let v=Ke[x];d(Wy(v.pl),Xy(v.la),[m(v.seg),u("ruch","Porusza",v.m),u("czucie","Czuje",v.sk)],"s. "+v.str+(v.m.length?", 83\u201384":""),!0)}else if(p==="korzen")d("Korze\u0144 "+Ac(x),"radix plexus brachialis",[m([x]),u("galaz","W\u0142\xF3kna biegn\u0105 do",[...w].map(v=>Ke[v].pl))],"s. 36\u201337, 83\u201384");else{let v=Tc[x];d(v[0],v[1],[m([...new Set(o.o.nici.filter(b).map(A=>A.korzen))].sort((A,g)=>Oi.indexOf(A)-Oi.indexOf(g))),X("p",{style:"margin:8px 0 0;font-size:15.5px;color:#3A2A5A"},Hy(v[2])+"."),u("galaz","W\u0142\xF3kna biegn\u0105 do",[...w].map(A=>Ke[A].pl))],"s. 36\u201338")}}function d(p,x,b,w,v){a.replaceChildren(X("button",{class:"zamknij","aria-label":"Zamknij",onclick:f},fe("zamknij")),X("h2",{},p),...x?[X("p",{class:"la",lang:"la"},x)]:[],X("div",{class:"tresc"},b.filter(Boolean),w&&X("p",{class:"zrodlo"},"Bochenek, "+w)),...v?[X("div",{class:"przejscia"},X("button",{class:"przejscie",onclick:()=>t&&t(h.cel)},fe("postac"),"Poka\u017C na postaci"))]:[]),a.classList.add("jest"),s.classList.add("z-karta"),Fa(s,r)}return r.addEventListener("click",p=>{let x=p.target.closest("[data-cel],[data-korzen],[data-odcinek]");if(!x){f();return}let b=x.dataset;b.korzen?M("korzen",b.korzen):b.odcinek?M("odcinek",b.odcinek):M("cel",b.cel)}),{el:n,svg:r,S:o,pokaz:M,ustTryb:y}}function md(i,t,e,n,s,r,o=7){let a=`translate(${e} ${n}) rotate(${s})`,c=r/2+5,l=Math.max(5,c*.3),h=$("g",{transform:a,class:"pierscien"},i),f=$("g",{transform:a,class:"pierscien"},t);return $("path",{d:`M0 ${-c}A${l} ${c} 0 0 1 0 ${c}`,fill:"none",stroke:"#8E78BC","stroke-width":o+1.6},h),$("path",{d:`M0 ${-c}A${l} ${c} 0 0 1 0 ${c}`,fill:"none",stroke:"#CFC2E6","stroke-width":o-.6},h),$("path",{d:`M0 ${-c}A${l} ${c} 0 0 0 0 ${c}`,fill:"none",stroke:"#8E78BC","stroke-width":o+1.8},f),$("path",{d:`M0 ${-c}A${l} ${c} 0 0 0 0 ${c}`,fill:"none",stroke:"#F7F3FC","stroke-width":o},f),$("path",{d:`M-1.2 ${-c+2}A${l} ${c} 0 0 0 -1.2 ${c-6}`,fill:"none",stroke:"#fff","stroke-width":o*.34,"stroke-linecap":"round"},f),[h,f]}var bn=(i,t,e,n,s="zwoj",r={})=>{let o=$("g",{transform:`translate(${t} ${e}) rotate(${r.kat||0})`,class:"zwoj"},i);return $("ellipse",{rx:n,ry:n*(r.sp||.82),fill:`url(#g-${s})`,filter:"url(#f-cien)",opacity:r.kr||1},o),$("ellipse",{cx:-n*.28,cy:-n*.34,rx:n*.36,ry:n*.17,fill:"#fff",opacity:.62,transform:"rotate(-18)"},o),o},Oa=(i,t,e,n=1,s=90)=>{let r=$("g",{transform:`translate(${t} ${e}) rotate(${s}) scale(${n})`,class:"wrzeciono",filter:"url(#f-cien)"},i);return $("path",{d:"M0-19C7-9 8.500-4 8.500 0S7 9 0 19C-7 9-8.500 4-8.500 0S-7-9 0-19Z",fill:"url(#g-miesien)",stroke:"#8A1839","stroke-width":1.1},r),$("path",{d:"M0-15C-3.600-6-3.600 6 0 15M0-15C3.600-6 3.600 6 0 15",stroke:"#FBC4D1","stroke-width":1,fill:"none",opacity:.85},r),r},pr=(i,t,e,n=1)=>{let s=$("g",{transform:`translate(${t} ${e}) scale(${n})`,class:"kropla",filter:"url(#f-cien)"},i);return $("path",{d:"M0-14C6-6 10-1.500 10 4a10 10 0 0 1-20 0C-10-1.500-6-6 0-14Z",fill:"url(#g-gruczol)",stroke:"#9A4C08","stroke-width":1.1},s),$("path",{d:"M-5.600 4.500a5.600 5.600 0 0 0 4 5.400",stroke:"#FFEBD6","stroke-width":2,fill:"none","stroke-linecap":"round"},s),s},Ec=(i,t,e,n=1)=>{let s=$("g",{transform:`translate(${t} ${e}) scale(${n})`,class:"platek",filter:"url(#f-cien)"},i);return $("path",{d:"M-14-7Q-7-12 0-7T14-7V7Q7 12 0 7T-14 7Z",fill:"url(#g-skora)",stroke:"#194690","stroke-width":1.1},s),$("path",{d:"M-12-1.500Q-6-6 0-1.500T12-1.500",stroke:"#D6E6FC","stroke-width":1.5,fill:"none"},s),s};function Ba(i){i.insertAdjacentHTML("beforeend",`
  <linearGradient id="g-miesien" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F08CA4"/><stop offset=".4" stop-color="#DC4B71"/><stop offset="1" stop-color="#A8234A"/></linearGradient>
  <linearGradient id="g-gruczol" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC287"/><stop offset=".5" stop-color="#F08C2E"/><stop offset="1" stop-color="#C45F08"/></linearGradient>
  <linearGradient id="g-skora" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86B3F0"/><stop offset=".5" stop-color="#4384DC"/><stop offset="1" stop-color="#245BB0"/></linearGradient>`)}function Bn(i,t,e,n,s,r,o={}){let a=$("text",{x:t,y:e,class:n,"text-anchor":r,...o},i),c=[].concat(s);return c.length===1?a.textContent=c[0]:c.forEach((l,h)=>{$("tspan",{x:t,dy:h?o.wys||16:0},a).textContent=l}),a}var mr={skal:["gruczol","sucho w nosie po tej stronie, s\u0142abszy w\u0119ch"],strzem:["ruch","d\u017Awi\u0119ki s\u0105 zbyt g\u0142o\u015Bne, zw\u0142aszcza niskie"],struna:["czucie","brak smaku z przodu j\u0119zyka (dotyk zostaje \u2013 czuje go n. j\u0119zykowy)"],twarz:["ruch","oko si\u0119 nie zamyka, k\u0105t ust opada, policzek wydyma si\u0119 przy dmuchaniu"]},gr={skal:{pl:"nerw skalisty wi\u0119kszy",la:"nervus petrosus major",gr:"w kanale",opis:"Od kolanka przez rozw\xF3r kana\u0142u i otw\xF3r poszarpany do kana\u0142u skrzyd\u0142owego; razem z n. skalistym g\u0142\u0119bokim tworzy n. kana\u0142u skrzyd\u0142owego i dochodzi do zwoju skrzyd\u0142owo-podniebiennego.",przyw:["gruczo\u0142 \u0142zowy","gruczo\u0142y nosowe i podniebienne"],czucie:["b\u0142ona \u015Bluzowa tylnej cz\u0119\u015Bci jamy nosowej i podniebienia"],str:"215\u2013216"},strzem:{pl:"nerw strzemi\u0105czkowy",la:"nervus stapedius",gr:"w kanale",opis:"Od odcinka zst\u0119puj\u0105cego, przy wynios\u0142o\u015Bci piramidowej jamy b\u0119benkowej.",ruch:["m. strzemi\u0105czkowy"],str:"216"},struna:{pl:"struna b\u0119benkowa",la:"chorda tympani",gr:"w kanale",opis:"Odchodzi tu\u017C nad otworem rylcowo-sutkowym i cofa si\u0119 do jamy b\u0119benkowej; biegnie mi\u0119dzy r\u0119koje\u015Bci\u0105 m\u0142oteczka a odnog\u0105 d\u0142ug\u0105 kowade\u0142ka, przez szczelin\u0119 skalisto-b\u0119benkow\u0105 wychodzi do do\u0142u podskroniowego i \u0142\u0105czy si\u0119 z n. j\u0119zykowym.",czucie:["smak z przednich 2/3 j\u0119zyka"],przyw:["\u015Blinianka pod\u017Cuchwowa","\u015Blinianka podj\u0119zykowa","gruczo\u0142y j\u0119zykowe"],str:"216\u2013217"},uszny:{pl:"nerw uszny tylny",la:"nervus auricularis posterior",gr:"po wyj\u015Bciu",opis:"Tu\u017C za otworem rylcowo-sutkowym, przed wyrostkiem sutkowatym ku g\xF3rze i ku ty\u0142owi. Ga\u0142\u0105\u017A uszna i ga\u0142\u0105\u017A potyliczna.",ruch:["mi\u0119\u015Bnie ma\u0142\u017Cowiny usznej","brzusiec potyliczny m. potyliczno-czo\u0142owego"],str:"217\u2013218"},dwub:{pl:"ga\u0142\u0105\u017A dwubrzu\u015Bcowa",la:"ramus digastricus",gr:"po wyj\u015Bciu",opis:"Ku do\u0142owi; oddaje ga\u0142\u0105\u017A rylcowo-gnykow\u0105 i ga\u0142\u0105\u017A \u0142\u0105cz\u0105c\u0105 z n. j\u0119zykowo-gard\u0142owym.",ruch:["brzusiec tylny m. dwubrzu\u015Bcowego","m. rylcowo-gnykowy"],str:"218"},skron:{pl:"ga\u0142\u0119zie skroniowe",la:"rami temporales",gr:"splot przyuszniczy, ga\u0142\u0105\u017A g\xF3rna",ruch:["m. uszny przedni i cz\u0119\u015Bciowo g\xF3rny","brzusiec czo\u0142owy m. potyliczno-czo\u0142owego","g\xF3rna cz\u0119\u015B\u0107 m. okr\u0119\u017Cnego oka","m. marszcz\u0105cy brwi"],str:"218"},jarz:{pl:"ga\u0142\u0119zie jarzmowe",la:"rami zygomatici",gr:"splot przyuszniczy, ga\u0142\u0105\u017A g\xF3rna",ruch:["boczna i dolna cz\u0119\u015B\u0107 m. okr\u0119\u017Cnego oka","m. jarzmowy wi\u0119kszy i mniejszy"],str:"218"},polic:{pl:"ga\u0142\u0119zie policzkowe",la:"rami buccales",gr:"splot przyuszniczy, ga\u0142\u0105\u017A g\xF3rna",ruch:["m. policzkowy","mi\u0119\u015Bnie nosa i wargi g\xF3rnej"],str:"218\u2013219"},brzez:{pl:"ga\u0142\u0105\u017A brze\u017Cna \u017Cuchwy",la:"ramus marginalis mandibulae",gr:"splot przyuszniczy, ga\u0142\u0105\u017A dolna",ruch:["m. obni\u017Cacz wargi dolnej","m. br\xF3dkowy"],str:"219"},szyi:{pl:"ga\u0142\u0105\u017A szyi",la:"ramus colli",gr:"splot przyuszniczy, ga\u0142\u0105\u017A dolna",ruch:["m. szeroki szyi"],str:"219"}},yi=(i,t,e)=>Array.from({length:t},(n,s)=>({id:`m-${i}-${s}`,cel:i,ton:"ruch",nr:s,war:2,droga:["jr","kol","mR","mR2","pw",...e(s)]})),Va=(i,t,e,n)=>Array.from({length:e},(s,r)=>({id:`${t[0]}-${i}-${r}`,cel:i,ton:t,nr:r,war:2,droga:[t==="czucie"?"jc":"jp","pos","pw",...n(r)]}));function qy(){let i=["pw","gen","zst1"],t=["gen","zst1","zst2","zst3","otw"];return[...Va("skal","przyw",2,e=>["skal","skal2","skz"]),...Va("skal","czucie",1,e=>["skal","skal2","skz"]),...Va("struna","czucie",2,e=>["gen","zst1","zst2","zst3","str1","str2","jez","jezS"]),...Va("struna","przyw",2,e=>["gen","zst1","zst2","zst3","str1","str2","jez","jezZ"]),...yi("strzem",1,()=>["gen","zst1","strz"]),...yi("skron",2,()=>[...t,"pien","gora","skron"]),...yi("jarz",2,()=>[...t,"pien","gora","jarz"]),...yi("polic",2,()=>[...t,"pien","gora","polic"]),...yi("brzez",1,()=>[...t,"pien","dol","brzez"]),...yi("szyi",1,()=>[...t,"pien","dol","szyi"]),...yi("dwub",2,e=>[...t,"dwub",e?"dw2":"dw1"]),...yi("uszny",2,e=>[...t,"uszny",e?"usz2":"usz1"])]}var $y=["skal","struna","strzem","skron","jarz","polic","brzez","szyi","dwub","uszny"];function Yy(){let i=$y;return{jr:{os:[[148,292],[136,246],[112,196]],kol:i,ciasno:.3,sila:.4},kol:{os:[[98,158],[112,132],[138,136],[160,164]],kol:i,ciasno:.3,sila:.5},mR:{os:[[190,226],[222,280],[252,300]],kol:i,ciasno:.42},mR2:{os:[[286,304],[316,296]],kol:i,ciasno:.8},jc:{os:[[212,184],[230,206]],kol:i,ciasno:.8},jp:{os:[[196,236],[220,242]],kol:i,ciasno:.8},pos:{os:[[262,252],[312,238]],kol:["p-skal","skal","struna"],ciasno:1},pw:{os:[[384,244],[440,226],[472,218]],kol:i},gen:{os:[[552,240],[562,262],[556,290]],kol:i,sila:.5},zst1:{os:[[540,322],[530,344]],kol:i},zst2:{os:[[512,396],[506,436]],kol:i},zst3:{os:[[502,466],[501,492]],kol:i},otw:{os:[[502,548],[510,584]],kol:i},skal:{os:[[580,178],[660,166]],kol:["p-skal-0","p-skal-1","c-skal-0"]},skal2:{os:[[720,164],[860,164]],kol:["p-skal-0","p-skal-1","c-skal-0"]},skz:{os:[[906,164],[924,164]],kol:["p-skal-0","p-skal-1","c-skal-0"]},strz:{os:[[588,372],[612,372],[634,368]],sila:.5},str1:{os:[[556,484],[588,436],[634,408]],kol:["c-struna-0","c-struna-1","p-struna-0","p-struna-1"],sila:.5},str2:{os:[[700,396],[760,400]],kol:["c-struna-0","c-struna-1","p-struna-0","p-struna-1"]},jez:{os:[[812,412],[858,430]],kol:["c-struna-0","c-struna-1","p-struna-0","p-struna-1"]},jezS:{os:[[920,420],[1e3,384]]},jezZ:{os:[[900,456],[922,466]]},pien:{os:[[578,648],[650,658],[700,652]],kol:i},gora:{os:[[762,632],[806,612]],kol:i},dol:{os:[[762,672],[806,690]],kol:i},skron:{os:[[884,566],[1e3,548]]},jarz:{os:[[884,602],[1e3,597]]},polic:{os:[[884,641],[1e3,646]]},brzez:{os:[[884,698],[1e3,695]]},szyi:{os:[[876,728],[1e3,744]]},dwub:{os:[[530,658],[534,684]],kol:i},dw1:{os:[[554,706],[566,726]]},dw2:{os:[[508,706],[492,726]]},uszny:{os:[[462,622],[424,626]],kol:i},usz1:{os:[[382,598],[370,566]]},usz2:{os:[[354,640],[318,626]]}}}function Ga(i){let t=$("svg",{viewBox:"0 0 1280 800",class:"schemat drzewko",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Drzewko nerwu twarzowego prawego, widok z boku"},i),e=Ss(t);Ba(e);let n=new On(t,{szer:4.1,przerwa:.25,krok:4,odcinki:Yy(),nici:qy()}),s=n.o.odcinki;e.insertAdjacentHTML("beforeend",'<linearGradient id="g-kosc" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#FDFBFF"/><stop offset=".55" stop-color="#EFE8F8"/><stop offset="1" stop-color="#D9CCEC"/></linearGradient><filter id="f-wglab" filterUnits="userSpaceOnUse" x="0" y="0" width="1280" height="800"><feOffset dx="0" dy="3" in="SourceAlpha" result="o"/><feGaussianBlur stdDeviation="3" in="o" result="b"/><feComposite in="SourceAlpha" in2="b" operator="out" result="c"/><feFlood flood-color="#4A2E88" flood-opacity=".5"/><feComposite in2="c" operator="in" result="d"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="d"/></feMerge></filter>');let r=$("g",{class:"tlo-schematu"},t),o=(v,A)=>{let g=$("g",{filter:"url(#f-cien2)"},r);$("path",{d:v,fill:A,stroke:"#fff","stroke-width":3.2,"stroke-linejoin":"round"},g),$("path",{d:v,fill:"none",stroke:"#C2B0DE","stroke-width":1},r)};o("M44 112C84 84 140 84 182 104C226 126 252 160 262 206C272 262 262 316 232 350C196 390 118 408 44 402Z","url(#g-porc)"),$("path",{d:"M52 122V392",stroke:"#B9A6DA","stroke-width":1.3,"stroke-dasharray":"1 5","stroke-linecap":"round"},r);let a="M376 158C402 114 490 92 582 102C664 110 726 132 736 192C744 240 734 300 738 356C742 420 726 468 670 498C624 522 580 528 554 552C538 570 476 570 460 548C436 516 418 470 400 420C374 350 348 220 376 158Z";o(a,"url(#g-kosc)"),$("path",{d:"M592 318C620 298 682 302 706 332C722 358 712 420 682 438C644 456 604 442 588 410C576 382 576 334 592 318Z",fill:"#E1D5F1",filter:"url(#f-wglab)"},r),$("clipPath",{id:"c-kosc"},e).innerHTML=`<path d="${a}"/>`;let c=n.osDrogi(["pw","gen","zst1","zst2","zst3","otw"]);$("path",{d:c.map((v,A)=>(A?"L":"M")+v[0].toFixed(1)+" "+v[1].toFixed(1)).join(""),fill:"none",stroke:"#D0C0E8","stroke-width":106,"stroke-linejoin":"round",filter:"url(#f-wglab)","clip-path":"url(#c-kosc)"},r),$("path",{d:"M632 592C690 560 782 562 826 588C860 612 860 668 842 706C818 744 730 744 678 722C622 700 588 628 632 592Z",fill:"url(#g-porc)",opacity:.92,stroke:"#fff","stroke-width":2,filter:"url(#f-cien2)"},r);let l=$("g",{class:"obcy"},r);for(let[v,A]of[[17,"#A995CE"],[14.5,"#E6DDF3"],[5,"#FFFFFF"]])$("path",{d:"M868 300C862 350 868 400 902 422C934 440 966 424 1004 398",fill:"none",stroke:A,"stroke-width":v,"stroke-linecap":"round",opacity:v<6?.8:1,transform:v<6?"translate(-2 -2)":null},l);let h=$("g",{},t),f=$("g",{},t),u=$("g",{},t),m=$("g",{class:"napisy"},t),y=$("g",{class:"pola"},t),M=$("g",{class:"jadra"},h);bn(M,150,306,25,"ruch",{sp:.7,kat:-20}),bn(M,124,166,12,"zwoj",{sp:.95});let d=$("g",{},f),p=(v,A,g,_)=>{let P=$("g",{class:`nic ton-${A}${_?" zazwojowe":""}`,"data-cel":g},d);return _||$("path",{class:"nb",d:v,"stroke-width":4.6},P),$("path",{class:"ns",d:v,"stroke-width":_?3.3:3},P),_||$("path",{class:"nj",d:v,"stroke-width":1.1},P),P},x=[p("M752 268C768 214 786 180 836 176L922 175","wspol","skal"),p("M922 170C962 188 982 222 1002 228","czucie","skal"),p("M950 156C976 138 988 124 1002 121","przyw","skal",1),p("M954 166C976 170 988 174 1002 175","przyw","skal",1),p("M950 466C970 466 984 456 1002 453","przyw","struna",1),p("M948 474C968 484 984 498 1002 502","przyw","struna",1)];n.rysuj(f);for(let v of[[356,250,-17,88,8],[502,556,88,74,8],[734,164,0,17,5.5],[812,166,0,22,5.5],[724,397,4,20,5.5]])md(h,u,...v);bn(u,574,214,27,"czucie",{kr:.76,kat:42,sp:.74}),bn(u,938,164,19,"pw"),bn(u,936,470,15,"pw"),bn(u,204,174,14,"czucie",{sp:.8,kat:30}),bn(u,182,232,13,"pw",{sp:.8,kat:10}),pr(u,1016,122,.82),pr(u,1016,176,.82),Ec(u,1016,229,.86),Ec(u,1016,382,.86),pr(u,1016,454,.82),pr(u,1016,504,.82);for(let[v,A,g]of[[1012,548,90],[1012,597,90],[1012,646,90],[1012,695,90],[1012,744,90],[648,367,90],[570,738,24],[487,738,-24],[366,552,-16],[304,621,-72]])Oa(u,v,A,.8,g);let b=(v,A,g,_,P,E,I)=>{let R=Bn(m,v,A,g,_,P,I);return E&&(R.dataset.cel=E,R.classList.add("cel-n")),R};b(1040,127,"nap-m ciemny","gruczo\u0142 \u0142zowy",null,"skal"),b(1040,181,"nap-m ciemny","gruczo\u0142y nosa i podniebienia",null,"skal"),b(1040,234,"nap-m ciemny","b\u0142ona \u015Bluzowa nosa i podniebienia",null,"skal"),b(1040,387,"nap-m ciemny","smak: przednie 2/3 j\u0119zyka",null,"struna"),b(1040,459,"nap-m ciemny","\u015Blinianka pod\u017Cuchwowa",null,"struna"),b(1040,509,"nap-m ciemny","\u015Blinianka podj\u0119zykowa",null,"struna");for(let[v,A,g,_]of[[548,"skron","gg. skroniowe","czo\u0142o, m. okr\u0119\u017Cny oka u g\xF3ry"],[597,"jarz","gg. jarzmowe","m. okr\u0119\u017Cny oka, mm. jarzmowe"],[646,"polic","gg. policzkowe","m. policzkowy, nos, warga g\xF3rna"],[695,"brzez","g. brze\u017Cna \u017Cuchwy","warga dolna, m. br\xF3dkowy"],[744,"szyi","g. szyi","m. szeroki szyi"]])b(1040,v-2,"nap",g,null,A),b(1040,v+15,"nap-m",_,null,A);b(790,140,"nap","n. skalisty wi\u0119kszy","middle","skal"),b(938,116,"nap-cz",["zw\xF3j skrzyd\u0142owo-","podniebienny"],"middle"),b(744,290,"nap-cz","n. skalisty g\u0142\u0119boki","middle"),b(884,314,"nap-cz","n. j\u0119zykowy","start"),b(798,385,"nap","struna b\u0119benkowa","middle","struna",{transform:"rotate(4 798 385)"}),b(918,502,"nap-cz","zw\xF3j pod\u017Cuchwowy","middle"),b(650,346,"nap","n. strzemi\u0105czkowy","middle","strzem",{style:"font-size:14.5px"}),b(676,464,"nap-cz","jama b\u0119benkowa","middle"),b(612,236,"nap-cz","zw\xF3j kolanka","start"),b(338,338,"nap-cz",["otw\xF3r s\u0142uchowy","wewn\u0119trzny"],"middle"),b(560,566,"nap-cz","otw\xF3r rylcowo-sutkowy","start"),b(740,716,"nap-cz","splot przyuszniczy","middle"),b(470,132,"nap-cz","ko\u015B\u0107 skroniowa","middle"),b(68,384,"nap-cz","most"),b(436,666,"nap","n. uszny tylny","end","uszny"),b(588,772,"nap-m ciemny",["m. dwubrzu\u015Bcowy,","brzusiec tylny"],"middle","dwub",{wys:15,y:766}),b(476,766,"nap-m ciemny",["m. rylcowo-","-gnykowy"],"middle","dwub",{wys:15}),b(508,692,"nap","g. dwubrzu\u015Bcowa","end","dwub");let w=$("g",{class:"legenda"},m);[["ruch","j\u0105dro n. twarzowego","ruch"],["czucie","j\u0105dro pasma samotnego","czucie i smak"],["pw","j\u0105dro \u015Blinowe g\xF3rne","gruczo\u0142y (przywsp\xF3\u0142czulne)"],["zwoj","j\u0105dro n. odwodz\u0105cego","w\u0142\xF3kna ruchowe okr\u0105\u017Caj\u0105 je"]].forEach(([v,A,g],_)=>{bn(w,58,444+_*41,8.5,v,{sp:1}),Bn(w,77,442+_*41,"nap-m ciemny",A),Bn(w,77,458+_*41,"nap-m",g)});for(let v in gr)for(let A of new Set(n.o.nici.filter(g=>g.cel===v).flatMap(g=>g.droga.slice(v==="struna"?-4:v==="skal"?-3:v==="uszny"||v==="dwub"?-2:-1))))s[A]&&$("path",{d:n.wzdluz(A,0,0),class:"traf-l","data-cel":v,"stroke-width":30},y);return{svg:t,S:n,O:s,dod:x}}function gd(i,{naPostaci:t,wroc:e}={}){let n=X("div",{class:"warstwa kartka"}),s=X("div",{class:"warstwa plansza"}),{svg:r,S:o,dod:a}=Ga(s),c="ogladaj",l=X("aside",{class:"karta mleko","aria-live":"polite"}),h=$e("nozyczki","Przetnij",()=>m(c==="tnij"?"ogladaj":"tnij"),{"aria-pressed":"false"});n.append(s,pi({tytul:"Nerw twarzowy",la:"nervus facialis (VII)",wroc:e,prawe:[h,$e("postac","Na postaci",()=>t&&t("n7"))]}),l),i.append(n);let f=(x,b,w)=>w&&w.length?X("section",{class:"co",html:Fi[x]},X("h3",{},b),X("ul",{},w.map(v=>X("li",{},v)))):null,u=(x,b,w,v)=>{l.replaceChildren(X("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>M(null)},fe("zamknij")),X("h2",{},x),...b?[X("p",{class:"la",lang:"la"},b)]:[],X("div",{class:"tresc"},w.filter(Boolean),v&&X("p",{class:"zrodlo"},"Bochenek, s. "+v))),l.classList.add("jest"),s.classList.add("z-karta"),Fa(s,r)};function m(x){c=x,h.setAttribute("aria-pressed",x==="tnij"),r.classList.toggle("tnie",x==="tnij"),M(null)}function y(){o.przetnij(null),o.wybierz(null),a.forEach(x=>x.classList.remove("cicha","zgaszona")),r.querySelectorAll(".cel-n").forEach(x=>x.classList.remove("cichy"))}function M(x){if(y(),!x){l.classList.remove("jest"),s.classList.remove("z-karta");return}o.wybierz(w=>w.cel===x),a.forEach(w=>w.classList.toggle("cicha",w.dataset.cel!==x)),r.querySelectorAll(".cel-n").forEach(w=>w.classList.toggle("cichy",w.dataset.cel!==x));let b=gr[x];u(b.pl[0].toUpperCase()+b.pl.slice(1),b.la,[b.opis&&X("p",{class:"opis"},b.opis),f("ruch","Porusza",b.ruch),f("czucie","Czuje",b.czucie),f("gruczol","Pobudza",b.przyw)],b.str)}function d(x,b){y();let w=o.przetnij(x,b),v=w.cale,A=["skron","jarz","polic","brzez","szyi"].filter(_=>v.includes(_)),g=[];A.length&&g.push(["ruch","Mi\u0119\u015Bnie wyrazowe",A.length===5?mr.twarz[1]:gr[A[0]].ruch.join(", ")]),v.includes("struna")&&g.push(["czucie","Smak i \u015Blina",mr.struna[1]+"; s\u0142absze wydzielanie \u015Blinianek"]),v.includes("strzem")&&g.push(["ruch","M. strzemi\u0105czkowy",mr.strzem[1]]),v.includes("skal")&&g.push(["gruczol","\u0141zy i nos","bez pobudzenia gruczo\u0142u \u0142zowego; "+mr.skal[1]]),g.length||g.push(["ruch","Nie dzia\u0142a",v.flatMap(_=>gr[_].ruch||[]).join(", ")]),a.forEach(_=>_.classList.toggle("zgaszona",v.includes(_.dataset.cel)&&!_.classList.contains("ton-wspol"))),r.querySelectorAll(".cel-n").forEach(_=>_.classList.toggle("cichy",!v.includes(_.dataset.cel))),u("Czego zabraknie",null,g.map(([_,P,E])=>X("section",{class:"co",html:Fi[_]},X("h3",{},P),X("p",{},E))),"219\u2013220")}function p(x,b){let w=[1e9];for(let v in o.o.odcinki){let A=o.o.odcinki[v];A.P.forEach((g,_)=>{let P=Math.max(0,Math.hypot(g[0]-x,g[1]-b)-A.szer/2);P<w[0]&&(w=[P,v,_/(A.P.length-1)])})}return w}return r.addEventListener("click",x=>{let b=new DOMPoint(x.clientX,x.clientY).matrixTransform(r.getScreenCTM().inverse());if(c==="tnij"){let v=p(b.x,b.y);v[0]<22?d(v[1],Math.min(.9,Math.max(.1,v[2]))):M(null);return}let w=x.target.closest("[data-cel]");M(w?w.dataset.cel:null)}),{el:n,svg:r,S:o,pokaz:M,tnij:d,ustTryb:m}}function Vn(i,t=1){let e=i.length,n=`M${i[0][0]} ${i[0][1]}`;for(let s=0;s<e;s++){let r=i[(s-1+e)%e],o=i[s],a=i[(s+1)%e],c=i[(s+2)%e],l=t/6;n+=`C${Ha(o[0]+(a[0]-r[0])*l)} ${Ha(o[1]+(a[1]-r[1])*l)} ${Ha(a[0]-(c[0]-o[0])*l)} ${Ha(a[1]-(c[1]-o[1])*l)} ${a[0]} ${a[1]}`}return n+"Z"}var Ha=i=>Math.round(i*10)/10,yd=i=>i.map(([t,e])=>[-t,e]).reverse(),Zn=i=>[...i,...yd(i).filter(([t])=>t<-.5)],Ye=(i,t,e,n,s=0)=>({e:[i,t,e,n,s]}),xi={srod:{n:"\u015Ar\xF3dm\xF3zgowie",poz:"na wysoko\u015Bci wzg\xF3rk\xF3w g\xF3rnych",la:"mesencephalon",str:"239\u2013248",w:340,obrys:Zn([[0,-84],[18,-96],[52,-100],[86,-84],[112,-52],[140,-22],[160,14],[160,56],[138,92],[104,112],[70,112],[42,92],[22,66],[0,56]]),cz:[["wzg","sz",[[14,-74],[40,-84],[74,-70],[92,-46],[74,-40],[44,-58],[18,-62]],"wzg\xF3rek g\xF3rny"],["szs","sz2",[[0,-76],[22,-66],[30,-44],[18,-22],[0,-12]],"istota szara \u015Brodkowa",1],["wod","pl",[[0,-58],[7,-46],[0,-32]],"wodoci\u0105g m\xF3zgu",1],["okr","ru",Ye(9,-14,6,10,-28),"j\u0105dro n. okoruchowego"],["czer","rubin",Ye(42,26,25,25),"j\u0105dro czerwienne"],["wst","cz",[[72,8],[90,-20],[98,-44],[106,-40],[104,-10],[84,24],[72,26]],"wst\u0119ga przy\u015Brodkowa"],["ist","ci",[[38,66],[66,62],[98,36],[122,2],[132,12],[122,46],[92,78],[58,88],[40,82]],"istota czarna"],["odn","odn",[[134,8],[154,20],[152,54],[132,84],[102,102],[72,102],[50,86],[64,90],[96,82],[126,50]],"odnoga m\xF3zgu"]],droga:[[132,34],[146,50],[130,78],[104,94],[80,96],[92,82],[118,60]],os:[106,74],nap:{czer:-1,ist:-1,odn:-1,wzg:1,wod:1,szs:1,wst:1,okr:1}},most:{n:"Most",poz:"na wysoko\u015Bci wzg\xF3rka twarzowego",la:"pons",str:"159\u2013170",w:380,obrys:Zn([[0,-66],[16,-76],[48,-80],[66,-64],[84,-92],[140,-96],[152,-60],[150,-6],[166,22],[148,62],[104,100],[58,120],[22,118],[0,104]]),cz:[["kom","pl",[[0,-70],[22,-84],[54,-86],[76,-98],[40,-112],[0,-106]],"komora czwarta",1],["odw","ru",Ye(17,-54,9,7),"j\u0105dro n. odwodz\u0105cego"],["twa","ru",Ye(58,-18,11,9),"j\u0105dro n. twarzowego"],["v","cz",Ye(76,-40,10,14,20),"j\u0105dro pasma rdzeniowego n.\xA0V"],["wst","cz",[[4,6],[30,2],[64,12],[74,22],[40,26],[6,22]],"wst\u0119ga przy\u015Brodkowa"],["jm","sz2",[[8,36],[40,34],[80,42],[96,58],[74,88],[34,102],[8,92]],"j\u0105dra mostu"],["konar","wl",[[108,-84],[138,-84],[140,-20],[128,10],[112,-20]],"konar \u015Brodkowy m\xF3\u017Cd\u017Cku"]],peczki:[[34,56,15,11],[64,58,13,11],[48,76,13,9],[84,68,8,8],[22,76,8,8]],os:[50,64],nap:{odw:-1,wst:-1,jm:-1,kom:1,v:1,twa:1,konar:1}},oliw:{n:"Rdze\u0144 przed\u0142u\u017Cony",poz:"przez j\u0105dra oliwki",la:"medulla oblongata",str:"152\u2013158",w:300,obrys:Zn([[0,-62],[14,-82],[44,-98],[72,-92],[104,-76],[122,-44],[118,-8],[128,24],[122,58],[92,78],[66,96],[34,104],[8,96],[0,58]]),cz:[["pod","ru",Ye(14,-56,8,10),"j\u0105dro n. podj\u0119zykowego"],["gb","pw",Ye(33,-66,8,7),"j\u0105dro grzbietowe n. b\u0142\u0119dnego"],["sam","cz",Ye(52,-62,8,8),"j\u0105dro pasma samotnego"],["v","cz",Ye(88,-36,11,18,-14),"j\u0105dro pasma rdzeniowego n.\xA0V"],["dwu","ru",Ye(62,-10,5,6),"j\u0105dro dwuznaczne"],["wst","cz",[[3,-34],[15,-34],[18,10],[16,50],[4,52]],"wst\u0119ga przy\u015Brodkowa"],["oli","oliwka",null,"j\u0105dro oliwki"],["pir","odn",[[8,64],[30,60],[58,74],[54,90],[32,98],[10,92]],"piramida"],["kon","wl",[[92,-72],[108,-58],[112,-34],[104,-22],[100,-48]],"konar dolny m\xF3\u017Cd\u017Cku"]],droga:[[10,67],[30,64],[54,75],[50,87],[32,94],[12,89]],os:[32,80],nap:{gb:-1,wst:-1,oli:-1,pir:-1,pod:1,sam:1,v:1,dwu:1}},skrz:{n:"Skrzy\u017Cowanie piramid",poz:"granica rdzenia przed\u0142u\u017Conego i kr\u0119gowego",la:"decussatio pyramidum",str:"105, 147\u2013148",w:240,obrys:Zn([[0,-84],[10,-94],[44,-92],[80,-72],[102,-34],[106,8],[92,50],[62,82],[28,94],[6,86],[0,48]]),cz:[["smu","cz",[[8,-74],[20,-80],[24,-56],[18,-30],[10,-34]],"j\u0105dro smuk\u0142e"],["kli","cz",[[36,-76],[50,-68],[44,-42],[30,-26],[30,-48]],"j\u0105dro klinowate"],["v","cz",Ye(80,-28,14,12,18),"j\u0105dro pasma rdzeniowego n.\xA0V"],["szs","sz2",[[0,-28],[26,-24],[48,-12],[40,2],[18,2],[0,6]],"istota szara \u015Brodkowa",1],["kan","pl",Ye(0,-12,3.4,5),"kana\u0142 \u015Brodkowy",1],["rog","sz",[[30,14],[48,12],[60,26],[54,46],[38,50],[28,32]],"r\xF3g przedni"]],krzyz:1,os:[16,68],nap:{kan:-1,rog:-1,skrz:-1,smu:1,kli:1,v:1}},szyj:{n:"Rdze\u0144, cz\u0119\u015B\u0107 szyjna",poz:"zgrubienie szyjne",la:"pars cervicalis",str:"69\u201373, 106",w:270,obrys:Zn([[0,-78],[8,-84],[48,-84],[94,-62],[122,-22],[120,20],[92,58],[52,80],[16,84],[3,74],[0,26]]),cz:[["h","szH",[[0,-10],[14,-12],[28,-28],[46,-54],[60,-66],[66,-60],[58,-42],[42,-18],[44,-2],[66,6],[84,22],[80,44],[58,52],[38,46],[26,28],[16,12],[0,8]],"r\xF3g tylny|r\xF3g przedni",1],["kan","pl",Ye(0,-1,3,3.6),"kana\u0142 \u015Brodkowy",1],["smu","cz",[[3,-76],[16,-78],[16,-44],[8,-18],[3,-18]],"p\u0119czek smuk\u0142y"],["kli","cz",[[20,-78],[46,-74],[40,-52],[24,-28],[12,-18],[20,-46]],"p\u0119czek klinowaty"],["rw","cz",[[98,26],[110,20],[100,44],[86,56],[82,50]],"droga rdzeniowo-wzg\xF3rzowa boczna"]],droga:[[62,-30],[82,-44],[100,-26],[98,-4],[78,-4],[60,-14]],droga2:[[3,34],[12,40],[16,66],[12,78],[4,72]],os:[80,-22],os2:[9,58],rog:[66,32],nap:{smu:-1,rw:-1,h1:-1,dp:-1,kli:1,h2:1,db:1}},pier:{n:"Rdze\u0144, cz\u0119\u015B\u0107 piersiowa",poz:"segment Th5",la:"pars thoracica",str:"73, 106",w:210,obrys:Zn([[0,-72],[8,-78],[44,-74],[76,-48],[88,-8],[80,32],[52,64],[18,76],[3,68],[0,24]]),cz:[["h","szH",[[0,-8],[12,-10],[22,-30],[32,-56],[40,-64],[44,-56],[36,-32],[28,-8],[38,-2],[32,8],[38,24],[34,38],[22,36],[16,16],[0,8]],"r\xF3g boczny",1],["kan","pl",Ye(0,0,3,3.4),"kana\u0142 \u015Brodkowy",1],["smu","cz",[[3,-70],[24,-70],[20,-40],[8,-16],[3,-16]],"sznur tylny"]],droga:[[44,-28],[60,-34],[70,-16],[66,0],[48,-2],[42,-12]],droga2:[[3,32],[11,38],[13,58],[4,66]],os:[57,-16],os2:[8,50],rog:[30,28],nap:{smu:-1,dp:-1,h:1,db:1}},ledz:{n:"Rdze\u0144, cz\u0119\u015B\u0107 l\u0119d\u017Awiowa",poz:"zgrubienie l\u0119d\u017Awiowe",la:"pars lumbalis",str:"73, 106",w:230,obrys:Zn([[0,-74],[8,-80],[46,-76],[82,-50],[98,-8],[88,36],[56,70],[18,80],[3,70],[0,30]]),cz:[["h","szH",[[0,-10],[16,-14],[28,-34],[38,-58],[54,-64],[62,-52],[52,-30],[40,-10],[52,0],[70,12],[72,36],[54,50],[34,46],[22,28],[14,12],[0,10]],"r\xF3g przedni",1],["kan","pl",Ye(0,0,3,3.6),"kana\u0142 \u015Brodkowy",1],["smu","cz",[[3,-72],[28,-72],[24,-44],[10,-18],[3,-18]],"p\u0119czek smuk\u0142y"]],droga:[[60,-32],[78,-34],[88,-14],[80,0],[64,-4],[56,-16]],os:[74,-18],rog:[56,26],nap:{smu:-1,h:1,db:1}}},Zy={sz:"url(#p-sz)",sz2:"url(#p-sz2)",szH:"url(#p-szH)",cz:"url(#p-cz)",ru:"url(#p-ru)",pw:"url(#p-pw)",pl:"url(#p-pl)",ci:"url(#p-ci)",wl:"url(#p-wl)",odn:"#FFFDF6",rubin:"url(#p-rubin)"};function xd(i){let t=(e,n,s,r)=>`<linearGradient id="${e}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${n}"/><stop offset="${r?.5:1}" stop-color="${s}"/>${r?`<stop offset="1" stop-color="${r}"/>`:""}</linearGradient>`;i.insertAdjacentHTML("beforeend",t("p-plyta","#FFFFFF","#F8F4FC","#E9E0F5")+t("p-sz","#D3C3EE","#B49FDD")+t("p-sz2","#E4DAF5","#CDBCEA")+t("p-szH","#CDBBEC","#A98FD8")+t("p-cz","#9CC1F3","#5E95E2")+t("p-ru","#EE8BA3","#D04A70")+t("p-pw","#FAC08A","#EE8F37")+t("p-pl","#C9ECF5","#86CADF")+t("p-ci","#6F5798","#3F2A63")+t("p-wl","#FBEBC4","#EFCB7C")+t("p-rubin","#E2BBD3","#B987B4")+'<radialGradient id="p-droga"><stop offset="0" stop-color="#E0456D"/><stop offset="1" stop-color="#C42B55"/></radialGradient>')}var yr=(i,t,e)=>t.e?$("ellipse",{cx:t.e[0],cy:t.e[1],rx:t.e[2],ry:t.e[3],transform:t.e[4]?`rotate(${t.e[4]} ${t.e[0]} ${t.e[1]})`:null,...e},i):$("path",{d:Vn(t),...e},i),Cc=i=>i.e?{e:[-i.e[0],i.e[1],i.e[2],i.e[3],-i.e[4]]}:yd(i);function Ky(i){let t=[],n=(r,o)=>[i*(82+Math.cos(r)*o*1.05),31+Math.sin(r)*o*.86],s=r=>-2.62+r/46*5.1;for(let r=0;r<=46;r++){let o=s(r);t.push(n(o,27+3.6*Math.sin(o*7.5)))}for(let r=46;r>=0;r--){let o=s(r);t.push(n(o,20.5+3.6*Math.sin(o*7.5)))}return t}function Wa(i,t,{strona:e=1,duzy:n=!1,droga:s=!0}={}){let r=xi[t],o=$("g",{class:"przekroj-tkanki","data-poziom":t},i);$("path",{d:Vn(r.obrys),fill:"url(#p-plyta)",stroke:"#fff","stroke-width":n?5:4,class:"plyta"},o),$("path",{d:Vn(r.obrys),fill:"none",stroke:"#A893CF","stroke-width":n?1.4:2},o);for(let[l,h,f,,u]of r.cz){let m={fill:Zy[h]||"#ddd",stroke:h==="odn"?"#E3D3A6":"#fff","stroke-opacity":.85,"stroke-width":h==="odn"?1:1.3,class:"st","data-st":l};if(l==="oli"){for(let y of[-1,1])$("path",{d:Vn(Ky(y),.9),fill:"url(#p-sz)",stroke:"#8E74C4","stroke-width":.9,class:"st","data-st":l},o);continue}u?(yr(o,f.e?f:Zn(f),m),h==="szH"&&n&&$("path",{d:Vn(Zn(f)),fill:"none",stroke:"#8E74C4","stroke-width":.8},o)):(yr(o,f,m),yr(o,Cc(f),m))}let a=$("g",{class:"droga-w-przekroju"},o),c=l=>s&&l===e?{fill:"url(#p-droga)",stroke:"#fff","stroke-width":1.4}:{fill:"#F3C6D1",stroke:"#fff","stroke-width":1.2,opacity:.75};if(r.droga)for(let l of[-e,e])yr(a,l>0?r.droga:Cc(r.droga),c(l));if(r.droga2)for(let l of[e,-e])yr(a,l>0?r.droga2:Cc(r.droga2),l===-e&&s?{fill:"url(#p-droga)",stroke:"#fff","stroke-width":1.2}:c(0));if(r.peczki)for(let l of[-e,e])for(let[h,f,u,m]of r.peczki)$("ellipse",{cx:h*l,cy:f,rx:u,ry:m,...c(l)},a);if(r.krzyz){for(let l of[e,-e])for(let h=0;h<6;h++){let f=h*5.2;for(let[u,m]of l===e&&s?[[4.4,"#fff"],[3.3,"#C42B55"]]:[[4.4,"#fff"],[3.3,"#F0B9C7"]])$("path",{d:`M${-l*(31-f*.55)} ${80-f*.5}C${-l*(16-f*.3)} ${56-f} ${l*(2+f*.4)} ${40-f*.8} ${l*(50+f*.8)} ${14-f*1.05}`,fill:"none",stroke:m,"stroke-width":u,"stroke-linecap":"round"},a)}for(let l of[-1,1])$("ellipse",{cx:l*22,cy:76,rx:15,ry:10,...l===-e&&s?{fill:"url(#p-droga)",stroke:"#fff"}:{fill:"#F3C6D1",stroke:"#fff",opacity:.8}},a)}return o}var _d=i=>i.map(([t,e])=>[-t,e]).reverse(),vd=i=>[...i,..._d(i).filter(([t])=>t<-.5)],Jy=[[6,-46],[6,-74],[14,-100],[44,-113],[84,-108],[122,-90],[152,-60],[169,-24],[170,10]],Qy=[[166,44],[168,66],[154,90],[126,103],[94,100],[66,86]];function wd(i,t){let e=Mc(i,2),n=e.length,s=[],r=l=>{let h=e[Math.max(0,l-3)],f=e[Math.min(n-1,l+3)],u=Math.hypot(f[0]-h[0],f[1]-h[1])||1;return[(f[1]-h[1])/u,-(f[0]-h[0])/u]},o=(l,h)=>{let f=Math.max(0,Math.min(n-1,Math.round(l*(n-1)))),u=r(f);return[e[f][0]+u[0]*h,e[f][1]+u[1]*h]},a=0,c=(l,h)=>{let f=h-l;s.push(o(l+f*.24,3.6),o(l+f*.5,5.4),o(l+f*.76,3.6))};for(let[l,h]of t)c(a,l),s.push(o(l-.011,-1),o(l-.006,-h*.6),o(l,-h),o(l+.006,-h*.6),o(l+.011,-1)),a=l;return c(a,1),{W:s,p:o}}var Md=wd(Jy,[[.15,6],[.28,13],[.385,17],[.49,24],[.6,17],[.705,21],[.81,15],[.91,12]]),tx=wd(Qy,[[.27,11],[.52,13],[.8,7]]),ex=vd([[0,-40],...Md.W,[158,22],[134,14],[112,8],[101,8],[103,17],[120,22],[144,30],[160,36],...tx.W,[56,78],[46,66],[40,74],[30,78],[14,71],[0,67]]),zc=(i,t=7)=>Md.p(i,-t),Rc=[["cialo","#FFF7E3",[[0,-40],[30,-42],[58,-54],[74,-56],[60,-44],[36,-33],[0,-30]],"cia\u0142o modzelowate",1],["komb","url(#p-pl)",[[4,-27],[22,-30],[44,-39],[53,-35],[40,-22],[20,-13],[5,-15]],"komora boczna"],["kom3","url(#p-pl)",[[0,-6],[3.4,6],[3,26],[0,34]],"komora trzecia",1],["ogon","url(#p-sz)",{e:[60,-27,8,12,34]},"j\u0105dro ogoniaste"],["wzg","url(#p-sz)",[[5,-8],[22,-14],[38,-8],[43,8],[32,24],[14,22],[5,12]],"wzg\xF3rze"],["gb","url(#p-sz2)",[[62,10],[76,-8],[82,6],[80,24],[68,24]],"ga\u0142ka blada"],["skor","url(#p-sz)",[[80,-14],[92,-20],[101,-8],[101,10],[92,28],[84,24],[86,6]],"skorupa"],["hip","url(#p-sz)",[[56,56],[68,50],[80,56],[78,68],[66,68],[70,60],[60,63]],"hipokamp"]];function Xa(i,{duzy:t=!1}={}){let e=Vn(ex,.92),n="c-pol"+(t?"d":""),s=$("g",{class:"przekroj-tkanki","data-poziom":"kora"},i);$("clipPath",{id:n},s).innerHTML=`<path d="${e}"/>`,$("path",{d:e,fill:"#fff",stroke:"#fff","stroke-width":5,class:"plyta"},s),$("path",{d:e,fill:"url(#p-plyta)"},s),$("path",{d:e,fill:"none",stroke:"url(#p-szH)","stroke-width":15,"clip-path":`url(#${n})`,class:"st","data-st":"kora"},s),$("path",{d:e,fill:"none",stroke:"#8E74C4","stroke-width":1.2},s);for(let[r,o,a,,c]of Rc){let l={fill:o,stroke:"#fff","stroke-width":1.2,class:"st","data-st":r};for(let h of c?[0]:[1,-1])a.e?$("ellipse",{cx:a.e[0]*h,cy:a.e[1],rx:a.e[2],ry:a.e[3],transform:`rotate(${a.e[4]*h} ${a.e[0]*h} ${a.e[1]})`,...l},s):$("path",{d:Vn(h===0?vd(a):h>0?a:_d(a)),...l},s)}return s}var Ge=392,Sn=.62,As=.37,_i=["kora","srod","most","oliw","skrz","szyj","pier","ledz"],ke={kora:202,srod:350,most:416,oliw:483,skrz:554,szyj:627,pier:690,ledz:746},Ts={kora:["Kora i torebka wewn\u0119trzna","przekr\xF3j czo\u0142owy p\xF3\u0142kul",["Wi\u0119kszo\u015B\u0107 w\u0142\xF3kien zaczyna si\u0119 w **zakr\u0119cie przed\u015Brodkowym**.","Przez **wieniec promienisty** schodz\u0105 do **torebki wewn\u0119trznej** \u2013 w przedniej cz\u0119\u015Bci jej tylnej odnogi."],"104, 391"],srod:["\u015Ar\xF3dm\xF3zgowie","na wysoko\u015Bci wzg\xF3rk\xF3w g\xF3rnych",["Droga zajmuje **\u015Brodkowe 3/5 odnogi m\xF3zgu**.","Po obu jej stronach biegn\u0105 w\u0142\xF3kna korowo-mostowe."],"239"],most:["Most","na wysoko\u015Bci wzg\xF3rka twarzowego",["W cz\u0119\u015Bci brzusznej wi\u0105zka rozdziela si\u0119 na **p\u0119czki pod\u0142u\u017Cne**, mi\u0119dzy kt\xF3rymi le\u017C\u0105 j\u0105dra mostu."],"104, 159\u2013161"],oliw:["Rdze\u0144 przed\u0142u\u017Cony","przez j\u0105dra oliwki",["W\u0142\xF3kna zbieraj\u0105 si\u0119 z powrotem w jedn\u0105 wi\u0105zk\u0119 \u2013 tworzy ona **piramid\u0119** na przedniej powierzchni."],"105"],skrz:["Skrzy\u017Cowanie piramid","na granicy z rdzeniem kr\u0119gowym",["**80\u201390%** w\u0142\xF3kien przechodzi na drug\u0105 stron\u0119 \u2013 to droga **boczna**.","**10\u201320%** zostaje po swojej stronie \u2013 to droga **przednia**.","Uszkodzenie powy\u017Cej tego miejsca os\u0142abia przeciwn\u0105 stron\u0119 cia\u0142a, a w rdzeniu \u2013 t\u0119 sam\u0105."],"105, 108"],szyj:["Rdze\u0144, cz\u0119\u015B\u0107 szyjna","zgrubienie szyjne",["Droga boczna le\u017Cy w tylnej cz\u0119\u015Bci sznura bocznego. Tu ko\u0144czy si\u0119 **55%** jej w\u0142\xF3kien.","Droga przednia le\u017Cy przy szczelinie po\u015Brodkowej; zwykle ko\u0144czy si\u0119 tutaj albo w cz\u0119\u015Bci piersiowej."],"106\u2013107"],pier:["Rdze\u0144, cz\u0119\u015B\u0107 piersiowa","",["Ko\u0144czy si\u0119 **20%** w\u0142\xF3kien drogi bocznej.","Od zewn\u0105trz przykrywa j\u0105 droga rdzeniowo-m\xF3\u017Cd\u017Ckowa tylna."],"106"],ledz:["Rdze\u0144, cz\u0119\u015B\u0107 l\u0119d\u017Awiowa","zgrubienie l\u0119d\u017Awiowe",["Zosta\u0142o **25%** w\u0142\xF3kien. Droga boczna le\u017Cy tu najbli\u017Cej powierzchni.","Jej koniec wypada zwykle na wysoko\u015Bci **trzeciego segmentu krzy\u017Cowego**."],"106"]},Gn=(i,t,e="os")=>{let n=xi[i][e];return[Ge+t*n[0]*Sn,ke[i]+n[1]*Sn*As]};function nx(){let i=[],t={},e=([a,c],l,h=9)=>({os:[[a,c-h],[a,c+h]],ciasno:l,sila:.46});for(let a=0;a<23;a++){let c=a<3?"przod":a<14?"szyj":a<18?"pier":"ledz",l=c==="ledz"?.3+(a-18)*.022:c==="pier"?.425+(a-14)*.022:c==="szyj"?.52+(a-3)*.022:.78+a*.022,h=zc(l,7),f=zc(l,24);t["k"+a]={os:[[Ge-h[0],ke.kora+h[1]],[Ge-f[0],ke.kora+f[1]]],sila:.5},i.push({id:"n"+a,nr:a,cel:c,ton:c==="ledz"?"ruch3":c==="pier"?"ruch2":"ruch",droga:["k"+a,"tor","srod","most","oliw",...c==="przod"?["skrzP","szyjP",...a===0?["pierP"]:[]]:["skrzA","skrz","szyj",...c==="szyj"?[]:["pier"],...c==="ledz"?["ledz"]:[]]]})}let n=i.map(a=>a.id),s=[...n].reverse();t.tor={os:[[Ge-62,ke.kora-18],[Ge-53,ke.kora+6],[Ge-47,ke.kora+34]],kol:s,ciasno:.66,sila:.5},t.srod={...e(Gn("srod",-1),.82),kol:s},t.most={...e(Gn("most",-1),1),kol:s},t.oliw={...e(Gn("oliw",-1),.62),kol:s};let[r,o]=Gn("oliw",-1);return t.skrzA={os:[[r+2,ke.skrz-26],[Ge-10,ke.skrz-6]],kol:s,ciasno:.62},t.skrz={os:[[Ge+10,ke.skrz+7],[Ge+24,ke.skrz+20]],kol:s,ciasno:.62},t.skrzP={os:[[r+6,ke.skrz+2],[Ge-8,ke.skrz+24]],kol:n,ciasno:.8},t.szyj={...e(Gn("szyj",1),.5),kol:s},t.pier={...e(Gn("pier",1),.62),kol:s},t.ledz={...e(Gn("ledz",1),1),kol:s},t.szyjP={...e(Gn("szyj",-1,"os2"),.8,7),kol:n},t.pierP={...e(Gn("pier",-1,"os2"),1,6)},{nici:i,odcinki:t}}function ja(i){let t=$("svg",{viewBox:"0 0 1280 800",class:"schemat pietra",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":"Droga korowo-rdzeniowa przez pi\u0119tra o\u015Brodkowego uk\u0142adu nerwowego"},i),e=Ss(t);Ba(e),xd(e),e.insertAdjacentHTML("beforeend",'<linearGradient id="p-bok" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C3B1E0"/><stop offset=".35" stop-color="#EDE5F7"/><stop offset=".6" stop-color="#DDD0EF"/><stop offset="1" stop-color="#B29DD6"/></linearGradient>');let n=new On(t,{szer:2.3,przerwa:.2,krok:4,...nx()}),s=$("g",{class:"stos"},t),r={};n.kaw=[];let o=(h,f,u)=>{let m=$("g",{class:"nici"},h),y=$("g",{class:"nici-cien"},m);for(let M of n.o.nici){let d=f.map(A=>M.znacz[A]).find(Boolean),p=u.map(A=>M.znacz[A]).find(Boolean);if(!p&&!u.includes("*"))continue;let x=d?Math.round((d[0]+d[1])/2):0,b=p?Math.round((p[0]+p[1])/2):M.P.length-1;if(b-x<2||!d&&f[0]!=="*")continue;let w=bs(M.P.slice(x,b+1));$("path",{d:w,"stroke-width":n.o.szer+6},y);let v=$("g",{class:`nic ton-${M.ton}`,"data-cel":M.cel},m);$("path",{class:"nb",d:w,"stroke-width":n.o.szer+.5},v),$("path",{class:"ns",d:w,"stroke-width":n.o.szer-.8},v),$("path",{class:"nj",d:w,"stroke-width":n.o.szer*.26},v),n.kaw.push({n:M,e:v,k:u[0]})}return m},a=h=>{let f=$("g",{class:"pietro","data-poziom":h,tabindex:0,role:"button","aria-label":Ts[h][0]},s),u=`translate(${Ge} ${ke[h]}) scale(${Sn} ${Sn*As})`,m=Vn(xi[h].obrys);return $("path",{d:m,transform:`translate(${Ge} ${ke[h]+13}) scale(${Sn*1.05} ${Sn*As*1.12})`,fill:"#5A3E9A",opacity:.13,class:"cien-p"},f),$("path",{d:m,transform:`translate(${Ge} ${ke[h]+7}) scale(${Sn} ${Sn*As})`,fill:"url(#p-bok)",stroke:"#A893CF","stroke-width":1.6},f),Wa($("g",{transform:u},f),h,{strona:["szyj","pier","ledz","skrz"].includes(h)?1:-1}),r[h]=f},c=(h,f,u)=>{let m=xi[h].rog,y=Ge+m[0]*Sn,M=ke[h]+m[1]*Sn*As,d=$("g",{class:"neuron2","data-cel":h},s),p=`M${y} ${M}C${y+26} ${M+16} ${y+52} ${u} ${f-74} ${u}L${f-14} ${u}`,x=$("g",{class:"nic ton-ruch3","data-cel":h},d);return $("path",{class:"nb",d:p,"stroke-width":5.6},x),$("path",{class:"ns",d:p,"stroke-width":4},x),$("path",{class:"nj",d:p,"stroke-width":1.3},x),bn(d,y,M,6.5,"ruch",{sp:.8}),Oa(d,f,u,.82,90),d};a("ledz"),c("ledz",566,756),o(s,["pier"],["ledz"]),a("pier"),c("pier",566,701),o(s,["szyj"],["pier"]),o(s,["szyjP"],["pierP"]),a("szyj"),c("szyj",566,640),o(s,["skrzP"],["szyjP"]),o(s,["skrz"],["szyj"]),a("skrz"),o(s,["oliw"],["skrzP"]),o(s,["oliw"],["skrz"]),a("oliw"),o(s,["most"],["oliw"]),a("most"),o(s,["srod"],["most"]),a("srod");let l=r.kora=$("g",{class:"pietro","data-poziom":"kora",tabindex:0,role:"button","aria-label":Ts.kora[0],filter:"url(#f-cien2)"},s);return Xa($("g",{transform:`translate(${Ge} ${ke.kora})`},l)),o(s,["*"],["srod"]),{svg:t,S:n,E:r,stos:s,Y:ke,CX:Ge,SK:Sn,KAT:As,poz:Gn}}var ix=i=>i.split("**").map((t,e)=>e%2?X("b",{},t):t);function bd(i,{naPostaci:t,wroc:e}={}){let n=X("div",{class:"warstwa kartka ekran-droga"}),s=X("div",{class:"warstwa plansza"}),r=ja(s),{svg:o,S:a,E:c,Y:l,CX:h}=r,f="skrz",u=X("div",{class:"opis-pietra"}),m=k=>I(_i[Math.min(_i.length-1,Math.max(0,_i.indexOf(f)+k))]),y=X("div",{class:"ster-pietra"},X("button",{class:"guzik szklo",onclick:()=>m(-1)},fe("wyzej"),"Wy\u017Cej"),X("button",{class:"guzik szklo",onclick:()=>m(1)},fe("nizej"),"Ni\u017Cej"));n.append(s,pi({tytul:"Droga korowo-rdzeniowa",la:"tractus corticospinalis",wroc:e,prawe:[$e("impuls","Pu\u015B\u0107 impuls",z)]}),u,y),i.append(n);let M=$("g",{class:"winda"},o),d={};$("path",{d:`M40 ${l.kora}V${l.ledz}`,class:"winda-nic"},M);let p=$("path",{d:"",class:"winda-oslonka"},M);for(let k of _i){let D=l[k],V=d[k]=$("g",{class:"przystanek","data-poziom":k,tabindex:0,role:"button"},M);$("circle",{cx:40,cy:D,r:8},V),Bn(V,60,D+5,"nap-pietro",k==="kora"?"kora":k==="szyj"?"cz\u0119\u015B\u0107 szyjna":k==="pier"?"cz\u0119\u015B\u0107 piersiowa":k==="ledz"?"cz\u0119\u015B\u0107 l\u0119d\u017Awiowa":Ts[k][0].toLowerCase()),$("rect",{x:22,y:D-27,width:190,height:54,class:"traf"},V)}let x=$("g",{class:"konce"},o);for(let[k,D,V]of[[640,"55%","mi\u0119\u015Bnie ko\u0144czyny g\xF3rnej"],[701,"20%","mi\u0119\u015Bnie tu\u0142owia"],[756,"25%","mi\u0119\u015Bnie ko\u0144czyny dolnej"]])Bn(x,590,k+6,"nap-ile",D),Bn(x,640,k+5,"nap-m ciemny",V);let b=X("div",{class:"warstwa plansza-duza"}),w=$("svg",{viewBox:"0 0 1280 800",class:"schemat"},b),v=$("g",{class:"duzy"},w);s.after(b);let A=X("nav",{class:"lista-pieter","aria-label":"Pi\u0119tra"},_i.map(k=>X("button",{"data-id":k,onclick:()=>I(k)},X("span",{},k==="kora"?"kora":k==="szyj"?"cz\u0119\u015B\u0107 szyjna":k==="pier"?"cz\u0119\u015B\u0107 piersiowa":k==="ledz"?"cz\u0119\u015B\u0107 l\u0119d\u017Awiowa":Ts[k][0].toLowerCase()),{szyj:"55%",pier:"20%",ledz:"25%"}[k]?X("i",{},{szyj:"55%",pier:"20%",ledz:"25%"}[k]):null)));b.after(A);let g=matchMedia("(max-width: 699px), (max-aspect-ratio: 1/1)"),_=()=>{o.setAttribute("viewBox",g.matches?"196 58 400 742":"0 0 1280 800"),w.setAttribute("viewBox",g.matches?"702 126 574 372":"0 0 1280 800")};g.addEventListener("change",_),_();function P(k){v.replaceChildren();let D=852,V=292,N=1046,G=k==="kora"?.84:1.02,W=$("g",{transform:`translate(${D} ${V}) scale(${G})`,filter:"url(#f-cien2)"},v),K=["szyj","pier","ledz","skrz"].includes(k)?1:-1,j,tt=k==="kora"?0:Math.max(...xi[k].obrys.map(lt=>lt[1]))*G,ht=(lt,[rt,bt])=>{let Xt=D+rt*G,vt=V+bt*G,Ot=V+tt+20;$("path",{d:`M${Xt} ${vt}V${Ot}`,class:"odnosnik wazny"},v),$("circle",{cx:Xt,cy:vt,r:3.6,class:"kropka wazna"},v),Bn(v,Xt,Ot+18,"nap droga-n",lt,"middle")};if(k==="kora"){Xa(W,{duzy:!0});let lt=Rc.map(([rt,,bt,Xt])=>[Xt,bt.e?[bt.e[0],bt.e[1]]:E(bt)]);j=[["zakr\u0119t przed\u015Brodkowy",[88,-100],1],["wieniec promienisty",[92,-56],1],...lt.filter(rt=>["komora boczna","j\u0105dro ogoniaste","wzg\xF3rze","skorupa","ga\u0142ka blada"].includes(rt[0])),["torebka wewn\u0119trzna",[55,4],1]],j.sort((rt,bt)=>rt[1][1]-bt[1][1]);for(let rt of[1])$("path",{d:"M96 -92C92 -66 80 -44 62 -22C56 -6 52 14 47 40",fill:"none",stroke:"#C42B55","stroke-width":7,opacity:.16,"stroke-linecap":"round"},W)}else{let lt=xi[k];Wa(W,k,{strona:K,duzy:!0}),j=[];for(let[bt,Xt,vt,Ot]of lt.cz)if(Ot){if(bt==="oli"){j.push([Ot,[100,14]]);continue}if(Ot.includes("|")){let[ee,Ft]=Ot.split("|");j.push([ee,[52,-54]],[Ft,[66,36]]);continue}bt==="odn"||bt==="pir"||j.push([Ot,vt.e?[vt.e[0],vt.e[1]]:E(vt)])}let rt={srod:["odnoga m\xF3zgu",[124,68]],most:["p\u0119czki pod\u0142u\u017Cne",[64,60]],oliw:["piramida",[34,80]],skrz:["skrzy\u017Cowanie",[40,18]],szyj:["droga boczna",[82,-24]],pier:["droga boczna",[57,-16]],ledz:["droga boczna",[74,-18]]}[k];K<0||k==="skrz"?ht(rt[0],k==="skrz"?[0,40]:[-rt[1][0],rt[1][1]]):j.push([rt[0],rt[1],1]),(k==="szyj"||k==="pier")&&j.push(["droga przednia",[-9,60],1]),(k==="ledz"||k==="szyj")&&(j=j.filter(bt=>bt[0]!=="kana\u0142 \u015Brodkowy"))}j.sort((lt,rt)=>lt[1][1]-rt[1][1]);let B=j.length,ot=Math.min(38,296/B),ct=V-(B-1)/2*ot;j.forEach(([lt,[rt,bt],Xt],vt)=>{let Ot=D+rt*G,ee=V+bt*G,Ft=ct+vt*ot;$("path",{d:`M${Ot} ${ee}L${N-16} ${Ft}H${N-8}`,class:"odnosnik"+(Xt?" wazny":"")},v),$("circle",{cx:Ot,cy:ee,r:Xt?3.6:2.8,class:"kropka"+(Xt?" wazna":"")},v),Bn(v,N,Ft+(lt.length>26?-3:5),Xt?"nap droga-n":"nap-m ciemny",lt.length>26?[lt.slice(0,lt.lastIndexOf(" ",26)),lt.slice(lt.lastIndexOf(" ",26)+1)]:lt,null,{wys:15})})}let E=k=>{let D=k,V=0,N=0;for(let G of D)V+=G[0],N+=G[1];return[Math.max(3,V/D.length),N/D.length]};function I(k){f=k;for(let V in c)c[V].classList.toggle("akt",V===k);for(let V in d)d[V].classList.toggle("akt",V===k);p.setAttribute("d",`M40 ${l.kora}V${l[k]}`),P(k);let D=Ts[k];u.replaceChildren(X("h2",{},D[0]),X("p",{class:"gdzie"},D[1]),...D[2].map(V=>X("p",{},ix(V))),X("p",{class:"zrodlo"},"Bochenek, s. "+D[3])),A.querySelectorAll("button").forEach(V=>V.setAttribute("aria-current",V.dataset.id===k?"step":"false")),y.children[0].disabled=k==="kora",y.children[1].disabled=k==="ledz"}let R=0;function z(){let k=++R,D=$("g",{class:"iskry"},o),V=["szyj","pier","ledz"].map(j=>{let tt=a.o.nici.filter(lt=>lt.cel===j),ht=tt[tt.length>>1],B=o.querySelector(`.neuron2[data-cel=${j}] .ns`),ot=B.getTotalLength(),ct=$("g",{},D);return $("circle",{r:11,fill:"#FFF3C4",opacity:.5},ct),$("circle",{r:5,fill:"#fff",stroke:"#F1BE4C","stroke-width":1.5},ct),{n:ht,q:B,d2:ot,e:ct,c:j}}),N=performance.now(),G=.115,W=j=>_i.findIndex(tt=>tt===j),K=j=>{if(k!==R){D.remove();return}let tt=(j-N)*G,ht=!1,B=0;for(let ct of V){let lt;if(tt<ct.n.dl){let rt=1;for(;rt<ct.n.S.length-1&&ct.n.S[rt]<tt;)rt++;lt=ct.n.P[rt],B=Math.max(B,lt[1]),ht=!0}else if(tt<ct.n.dl+ct.d2){let rt=ct.q.getPointAtLength(tt-ct.n.dl);lt=[rt.x,rt.y],ht=!0}else{ct.e.setAttribute("opacity",0),o.querySelector(`.neuron2[data-cel=${ct.c}] .wrzeciono`)?.classList.add("drgnal");continue}ct.e.setAttribute("transform",`translate(${lt[0]} ${lt[1]})`)}let ot="kora";for(let ct of _i)B>=l[ct]-6&&(ot=ct);B&&ot!==f&&I(ot),ht?requestAnimationFrame(K):(D.remove(),setTimeout(()=>o.querySelectorAll(".drgnal").forEach(ct=>ct.classList.remove("drgnal")),700))};I("kora"),requestAnimationFrame(K)}return o.addEventListener("click",k=>{let D=k.target.closest("[data-poziom]");D&&!D.closest(".duzy")&&I(D.dataset.poziom)}),I(f),{el:n,svg:o,S:a,ustaw:I,impuls:z}}var sx=[["Sploty",[["splot","Splot ramienny",Ua],["","Splot szyjny"],["","Splot l\u0119d\u017Awiowy"],["","Splot krzy\u017Cowy"]]],["Nerwy czaszkowe",[["vii","Nerw twarzowy",Ga],["","Nerw tr\xF3jdzielny"],["","Nerw j\u0119zykowo-gard\u0142owy"],["","Nerw b\u0142\u0119dny"]]],["Drogi",[["droga","Droga korowo-rdzeniowa",ja],["","Drogi rdzeniowo-wzg\xF3rzowe"],["","Drogi sznura tylnego"],["","Droga wzrokowa"]]]];function Sd(i,{wroc:t,otworz:e}){let n=X("div",{class:"warstwa kartka spis"}),s=X("div",{class:"spis-kolumny"});n.append(pi({tytul:"Schematy",wroc:t}),s),i.append(n);for(let[r,o]of sx){let a=X("section",{},X("h2",{},r));for(let[c,l,h]of o)if(h){let f=X("span",{class:"mini"}),u=X("button",{class:"mleko mini-karta",onclick:()=>e(c)},f,X("b",{},l));a.append(u),h(f),f.querySelector("svg").removeAttribute("role")}else a.append(X("p",{class:"przyszly"},l));s.append(a)}return{el:n}}var kc={"j-ogon":"#9A78EA","j-skorupa":"#C584DF","j-gb":"#EFB3DC","j-wzgorze":"#8088EA","j-hip":"#B4A9F1","j-migd":"#A85BB0","j-podw":"#D6B9EF","j-sutk":"#B384D6","j-czerw":"#D891B6","w-cm":"#ffffff","w-sklep":"#FFE9C2","w-spo":"#FFE2B0","k-boczna":"#6CC3DC","k-trzecia":"#4FB1D0","k-czwarta":"#7FD0E2","k-wod":"#4FB1D0",splot:"#D98AA0",przegroda:"#EDE4F7","n-pasmo":"#ffffff","n-skrz":"#ffffff"},xr={"j-ogon":["J\u0105dro ogoniaste","nucleus caudatus","Zatacza \u0142uk w \u015Bcianie komory bocznej.",[["Cz\u0119\u015Bci",["g\u0142owa \u2013 w \u015Bcianie rogu przedniego","trzon \u2013 w \u015Bcianie cz\u0119\u015Bci \u015Brodkowej","ogon \u2013 w rogu dolnym"]],["Razem ze skorup\u0105",["tworzy pr\u0105\u017Ckowie"]]],"400","j\u0105dro podkorowe"],"j-skorupa":["Skorupa","putamen","Boczna cz\u0119\u015B\u0107 j\u0105dra soczewkowatego.",[["Razem z j\u0105drem ogoniastym",["tworzy pr\u0105\u017Ckowie \u2013 maj\u0105 tak\u0105 sam\u0105 budow\u0119"]]],"400","j\u0105dro podkorowe"],"j-gb":["Ga\u0142ka blada","globus pallidus","Przy\u015Brodkowa cz\u0119\u015B\u0107 j\u0105dra soczewkowatego.",null,"400","j\u0105dro podkorowe"],"j-wzgorze":["Wzg\xF3rze","thalamus","Najwi\u0119ksze skupisko istoty szarej mi\u0119dzym\xF3zgowia.",[["Powierzchnie",["g\xF3rna i przy\u015Brodkowa","dolna","boczna \u2013 pokryta blaszk\u0105 rdzenn\u0105 zewn\u0119trzn\u0105"]]],"272","mi\u0119dzym\xF3zgowie"],"j-hip":["Hipokamp","hippocampus","Kora wpuklona do rogu dolnego komory bocznej przez bruzd\u0119 hipokampa.",[["Nale\u017Cy do",["uk\u0142adu limbicznego"]]],"400","uk\u0142ad limbiczny"],"j-migd":["Cia\u0142o migda\u0142owate","corpus amygdaloideum","W p\u0142acie skroniowym, ku g\xF3rze i do przodu od rogu dolnego komory bocznej.",[["Nale\u017Cy do",["uk\u0142adu limbicznego"]]],"400\u2013401","j\u0105dro podkorowe"],"k-boczna":["Komora boczna","ventriculus lateralis","Wewn\u0105trz p\xF3\u0142kuli.",[["Cz\u0119\u015Bci",["cz\u0119\u015B\u0107 \u015Brodkowa","r\xF3g przedni, dolny i tylny"]],["\u0141\u0105czy si\u0119",["z komor\u0105 trzeci\u0105 przez otw\xF3r mi\u0119dzykomorowy"]]],"400","uk\u0142ad komorowy"],"k-trzecia":["Komora trzecia","ventriculus tertius","W\u0105ska, czworoboczna szczelina w p\u0142aszczy\u017Anie po\u015Brodkowej.",null,"268","uk\u0142ad komorowy"],"w-cm":["Cia\u0142o modzelowate","corpus callosum","Najwi\u0119ksze spoid\u0142o \u2013 \u0142\u0105czy kor\u0119 now\u0105 obu p\xF3\u0142kul.",null,"401","w\u0142\xF3kna spoid\u0142owe"],"w-sklep":["Sklepienie","fornix","Zaczyna si\u0119 strz\u0119pkiem hipokampa, dalej odnoga i trzon, z przodu zagina si\u0119 w d\xF3\u0142 jako s\u0142upy.",null,"400","uk\u0142ad limbiczny"]},rx=[["kora",3],["j\u0105dra",1],["komory",0]],ox=i=>fetch(i).then(t=>t.json()),Es=i=>i.replace(/-[LP]$/,"");async function Ad(i,{dane:t,motyw:e="dzien",wroc:n,droga:s,szukaj:r}){let o=xr,a=X("div",{class:"warstwa w-okolicy scena-"+e}),c=X("div",{class:"warstwa plotno-host"}),l=e[0];a.append(c),i.append(a);let[h,f,u,m]=await Promise.all(["porcelana","zloto","ametyst","miesien"].map(j=>xs(`${t}matcap/${j}-${l}.webp`))),y=new di(c,{motyw:e,mc:{porcelana:h,zloto:f,ametyst:u,miesien:m}}),M=await ox(t+"srodek.json").then(fi),d=j=>({...M,o:M.o.filter(j)}),p=j=>/^(kora|mozdzek|pien)/.test(j.id),x=j=>/^[wn]-/.test(j.id),b=e==="noc";y.bryly("srodek",d(j=>!p(j)&&!x(j)),{mcap:"porcelana",cienAO:b?"#6A55A8":"#8F78C8",jasnosc:b?1.75:1.1,zaslania:!0}),y.bryly("wlokna",d(x),{mcap:"zloto",cienAO:b?"#6A3A10":"#C98A3A",wlokna:1,zaslania:!0}),y.bryly("kora",d(p),{mcap:"ametyst",cienAO:b?"#4A2A9A":"#7E5CC6",jasnosc:1.12,jednaWarstwa:!0}),y.barwy("srodek",j=>kc[Es(j.id)]),y.barwy("wlokna",j=>kc[Es(j.id)]);let w={v:1,wyb:null},v={3:{kora:1,moz:1,pien:1,j:1,w:1,k:1},2:{kora:.3,moz:.5,pien:.62,j:1,w:1,k:.75},1:{kora:.2,moz:.24,pien:.4,j:1,w:1,k:.55},0:{kora:.15,moz:.18,pien:.28,j:.16,w:.1,k:1}};function A(){let j=v[w.v],tt=ht=>{let B=Es(ht.id);return w.v===3?0:w.wyb?B===w.wyb?1:.14:w.v===0?B==="w-cm"?.16:.12:1};y.krycie("kora",ht=>{let B=ht.id.startsWith("kora")?j.kora:ht.id==="mozdzek"?j.moz:j.pien;return w.wyb?Math.min(B,.12):B}),y.krycie("wlokna",tt),y.krycie("srodek",ht=>{let B=Es(ht.id),ot=B[0]==="j"?j.j:B[0]==="k"||B==="splot"?j.k:.25;return w.v===3?0:w.wyb?B===w.wyb?1:ot>.5?.2:ot*.6:ot})}let g={};for(let j of M.o){let tt=g[j.id]=[],ht=j.v[1]>9e3?23:3;for(let B=j.v[0];B<j.v[0]+j.v[1];B+=ht)tt.push([M.min[0]+M.poz[B*3]/65535*M.skala,M.min[1]+M.poz[B*3+1]/65535*M.skala,M.min[2]+M.poz[B*3+2]/65535*M.skala])}let _=(j,tt)=>{let ht=null,B=-1e9;for(let ot of g[j]){let ct=ot[0]*tt[0]+ot[1]*tt[1]+ot[2]*tt[2];ct>B&&(B=ct,ht=ot)}return ht},P=[["p\u0142at czo\u0142owy","lobus frontalis",_("kora-L",[.8,-.9,.5])],["p\u0142at ciemieniowy","lobus parietalis",_("kora-L",[.45,.3,1])],["p\u0142at skroniowy","lobus temporalis",_("kora-L",[1,-.16,-.34])],["p\u0142at potyliczny","lobus occipitalis",_("kora-L",[.42,1,-.05])],["m\xF3\u017Cd\u017Cek","cerebellum",_("mozdzek",[1,.55,-.35])],["pie\u0144 m\xF3zgu","truncus cerebri",_("pien",[.6,-.5,-.7])]],E=new vs(y,a,{klik:j=>o[j]&&G(j===w.wyb?null:j)});E.nic=166,E.dol=70,E.kol=(j,tt,ht)=>{let B=y.w<700?8:26,ot=Math.max(...ht.map(lt=>lt.szer)),ct=ht.map(lt=>lt.a[0]);return j?Math.min(tt-B-ot,Math.max(...ct,y.w*(.5+y.prz.x)+I())+(y.w<700?18:34)):Math.max(B+ot,Math.min(...ct,y.w*(.5+y.prz.x)-I())-(y.w<700?18:34))};let I=()=>y.w<700?0:92/y.mmPx,R={3:[],2:["w-cm","j-ogon","j-skorupa","j-wzgorze","j-hip","j-migd"],1:["w-cm","j-ogon","j-skorupa","j-gb","j-wzgorze","w-sklep","j-hip","j-migd"],0:["k-boczna","k-trzecia"]};function z(j){let tt=y.mapaGlebi(),ht=[];for(let lt of j){let rt=[];for(let bt of M.o)if(Es(bt.id)===lt)for(let Xt of g[bt.id]){let vt=y.rzut(...Xt);tt(vt[0],vt[1])>vt[2]-3.2&&rt.push([vt[0],vt[1],Xt])}rt.length>6&&ht.push({id:lt,C:rt,mx:rt.reduce((bt,Xt)=>bt+Xt[0],0)/rt.length})}ht.sort((lt,rt)=>lt.mx-rt.mx);let B=ht.length,ot=y.w>=700&&w.wyb,ct=[];ht.forEach((lt,rt)=>{lt.s=ot?1:rt<B/2?-1:1}),ht.sort((lt,rt)=>lt.C.length-rt.C.length);for(let lt of ht){let rt=lt.s,bt=lt.C.map(Kt=>Kt[0]*rt).sort((Kt,he)=>he-Kt),Xt=bt[Math.floor(bt.length*.55)],vt=bt[Math.floor(bt.length*.04)],Ot=lt.C.map(Kt=>Kt[1]).sort((Kt,he)=>Kt-he),ee=Ot[Ot.length>>1],Ft=null;for(let Kt=0;Kt<lt.C.length;Kt+=Math.max(1,lt.C.length>>7)){let he=lt.C[Kt],ne=he[0]*rt;if(ne<Xt||ne>vt)continue;let ze=(vt-ne)*.3+Math.abs(he[1]-ee)*.12;for(let ue of ct){let Ae=Math.hypot(ue[0]-he[0],ue[1]-he[1]);if(Ae<34&&(ze+=(34-Ae)*6),ue[3]===rt){let xe=Math.abs(ue[1]-he[1]);xe<15&&(ze+=(15-xe)*7)}}(!Ft||ze<Ft[0])&&(Ft=[ze,he])}let ae=Ft?Ft[1]:lt.C[0];lt.p=ae[2],ct.push([ae[0],ae[1],0,rt])}return ht}let k=0;function D(){if(clearTimeout(k),w.v===3){E.pokaz(P.filter((tt,ht)=>y.w>=700||ht<5).map(([tt,ht,B])=>({id:"p-"+tt,t:tt,p:B,kl:"okolica niemy",s:y.rzut(...B)[0]<y.w*(.5+y.prz.x)?-1:1})));return}let j=w.wyb?[w.wyb]:y.w<700?R[w.v].filter(tt=>!["j-gb","w-sklep","j-hip"].includes(tt)):R[w.v];E.pokaz(z(j).map(tt=>({id:tt.id,t:o[tt.id][0].toLowerCase(),la:w.wyb?o[tt.id][1]:null,p:tt.p,s:tt.s,kl:w.wyb?"wybrany":"jadro"})))}y.sluch.push(()=>{clearTimeout(k),k=setTimeout(D,150)});let V=X("aside",{class:"karta mleko"}),N=j=>{let tt=o[j];V.replaceChildren(X("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>G(null)},fe("zamknij")),X("h2",{},tt[0]),X("p",{class:"la",lang:"la"},tt[1]),X("div",{class:"tresc"},[X("p",{class:"opis"},tt[2]),...(tt[3]||[]).map(([ht,B])=>X("section",{class:"co",html:`<svg class="znak" viewBox="0 0 26 26"><circle cx="13" cy="13" r="8.5" fill="${kc[j]}" stroke="#fff" stroke-width="2"/></svg>`},X("h3",{},ht),X("ul",{},B.map(ot=>X("li",{},ot))))),X("p",{class:"zrodlo"},"Bochenek, s. "+tt[4])])),V.classList.add("jest")};function G(j){w.wyb=j,A();let tt=y.h>y.w;E.prawy=j&&!tt?340:0,E.dol=j?y.h*.47+14:70,E.nic=j?0:166;let ht=j&&!tt?-.13:0,B=y.prz.x,ot=performance.now();y.anim.add(ct=>{let lt=Math.min(1,(ct-ot)/600),rt=lt*lt*(3-2*lt);return y.prz.x=B+(ht-B)*rt,lt<1}),j?N(j):V.classList.remove("jest"),D(),y.odrysuj()}_s(y,c,{klik:(j,tt)=>{let ht=null;for(let B in o)if(R[w.v].includes(B)){for(let ot of M.o)if(Es(ot.id)===B)for(let ct of g[ot.id]){let lt=y.rzut(...ct);Math.hypot(lt[0]-j,lt[1]-tt)<16&&(!ht||lt[2]<ht[0])&&(ht=[lt[2],B])}}G(ht?ht[1]:null)},dMin:240,dMax:1500});let W=X("div",{class:"glebokosc trzy",role:"slider","aria-label":"G\u0142\u0119boko\u015B\u0107"},X("i"),rx.map(([j,tt])=>X("button",{"data-v":tt,onclick:()=>K(tt)},X("span",{},j))));function K(j){w.v=j,W.dataset.v=j,w.wyb&&G(null),A(),D()}return a.append(X("header",{class:"gora"},X("button",{class:"guzik sam szklo","aria-label":"Wr\xF3\u0107",onclick:n},fe("wroc")),X("div",{class:"tytul-ekranu"},X("h1",{},"M\xF3zgowie"),X("p",{lang:"la"},"encephalon")),$e("schemat","Drogi",s,{class:"guzik szklo pod-kciuk","aria-label":"Drogi nerwowe"}),$e("szukaj","",r,{"aria-label":"Szukaj"})),W,V),Object.assign(y.k,{cx:0,cy:10,cz:1628,az:47,el:13,d:y.h>y.w?1180:640}),W.dataset.v=1,A(),D(),y.odrysuj(),{el:a,S:y,wybierz:G,ustaw:K}}var oe=Math.PI,Lc=3.45,Pc=2*oe-1.72,ax=oe-.56;function An(i,t=0,e=2*oe,n=72,s=null){let r=0;i.forEach((p,x)=>{let b=i[(x+1)%i.length];r+=p[0]*b[1]-b[0]*p[1]});let o=r<0?i.slice().reverse():i,a=o.length,c=e>2*oe-.01,l=[],h=[],f=[],u=[],m=o.map((p,x)=>{let b=o[(x+a-1)%a],w=o[(x+1)%a],v=w[1]-b[1],A=-(w[0]-b[0]),g=Math.hypot(v,A)||1;return[v/g,A/g]}),y=[];for(let p=0;p<a;p++){let x=o[(p+a-1)%a],b=o[p],w=o[(p+1)%a],v=[b[0]-x[0],b[1]-x[1]],A=[w[0]-b[0],w[1]-b[1]],g=Math.hypot(...v)||1,_=Math.hypot(...A)||1;(v[0]*A[0]+v[1]*A[1])/g/_<.6?(y.push([b,[v[1]/g,-v[0]/g],1]),y.push([b,[A[1]/_,-A[0]/_],0])):y.push([b,m[p],0])}let M=y.length;for(let p=0;p<=n;p++){let x=t+e*p/n,b=Math.cos(x),w=Math.sin(x);for(let[v,A]of y){let g=v[0]+(s?s(x,v):0);l.push(g*b,g*w,v[1]),h.push(A[0]*b,A[0]*w,A[1]),f.push(x,v[0])}}for(let p=0;p<n;p++)for(let x=0;x<M;x++){if(y[x][2])continue;let b=p*M+x,w=p*M+(x+1)%M,v=b+M,A=w+M;u.push(b,v,w,w,v,A)}if(!c)for(let[p,x]of[[t,-1],[t+e,1]]){let b=Math.cos(p),w=Math.sin(p),v=l.length/3;for(let A of o)l.push(A[0]*b,A[0]*w,A[1]),h.push(-w*x,b*x,0),f.push(p,A[0]);for(let A of lx(o))x>0?u.push(v+A[0],v+A[1],v+A[2]):u.push(v+A[0],v+A[2],v+A[1])}let d=new ve;return d.setAttribute("position",new te(new Float32Array(l),3)),d.setAttribute("normal",new te(new Float32Array(h),3)),d.setAttribute("uv",new te(new Float32Array(f),2)),d.setIndex(u),d}function lx(i){let t=i.map((a,c)=>c),e=[],n=(a,c,l)=>(i[c][0]-i[a][0])*(i[l][1]-i[a][1])-(i[c][1]-i[a][1])*(i[l][0]-i[a][0]),s=0;i.forEach((a,c)=>{let l=i[(c+1)%i.length];s+=a[0]*l[1]-l[0]*a[1]});let r=Math.sign(s)||1,o=0;for(;t.length>3&&o++<5e3;){let a=!1;for(let c=0;c<t.length;c++){let l=t[(c+t.length-1)%t.length],h=t[c],f=t[(c+1)%t.length];if(!(n(l,h,f)*r<=1e-9)&&!t.some(u=>u!==l&&u!==h&&u!==f&&n(l,h,u)*r>=0&&n(h,f,u)*r>=0&&n(f,l,u)*r>=0)){e.push([l,h,f]),t.splice(c,1),a=!0;break}}if(!a)break}return t.length===3&&e.push([t[0],t[1],t[2]]),r>0?e:e.map(a=>[a[0],a[2],a[1]])}var _r=(i,t,e,n,s)=>Array.from({length:s+1},(r,o)=>{let a=e+(n-e)*o/s;return[Math.max(0,i*Math.sin(a)),t+i*Math.cos(a)]}),Td=(i,t,e,n,s=44,r=0)=>[..._r(i,r,e,n,s),..._r(t,r,n,e,s)],Ic=(i,t,e)=>[An(Td(i,t,e,oe-.003,56),Lc,Pc,96),An(Td(i,t,ax,oe-.003,14),Lc+Pc,2*oe-Pc,36)],zd=(i,t=1)=>new Ht(i).convertLinearToSRGB().multiplyScalar(t);function Ed(i,{mcap:t,barwa:e="#fff",krycie:n=1,szklo:s=0,wzor:r=0,jasnosc:o=1,wnetrze:a=.7}){let c=new Me({transparent:n<1||s>0,depthWrite:!s,side:un,uniforms:{mcap:{value:t},barwa:{value:zd(e,o)},kr:{value:n},zgas:{value:0},wne:{value:a}},vertexShader:"varying vec3 vN, vV; varying vec2 vU; varying vec3 vP; varying float vI; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -p.xyz; vU = uv; vP = position; vI = step(dot(normal, position), 0.); gl_Position = projectionMatrix * p; }",fragmentShader:`uniform sampler2D mcap; uniform vec3 barwa; uniform float kr, zgas, wne; varying vec3 vN, vV, vP; varying vec2 vU; varying float vI;
      vec2 mcUV(vec3 n, vec3 v){ vec3 x = normalize(vec3(v.z, 0., -v.x)), y = cross(v, x); return vec2(dot(x, n), dot(y, n)) * .492 + .5; }
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float dn = dot(n, v); if (dn < 0.) n = normalize(n - 2. * dn * v); float nv = abs(dn); vec3 m = texture2D(mcap, mcUV(n, v)).rgb; vec3 c = m * barwa; float a = kr;
        ${s?"":"c *= mix(vec3(1.), mix(vec3(wne, wne * .90, wne * 1.06), vec3(1.), smoothstep(-13., 7., vP.z)), vI);"}
        ${r===1?"float f = vU.x * 30.; float w = sin(f * 2.7 + sin(vU.y * 1.7 + f) * .8) * .5 + sin(f * 6.1 + vU.y * 1.3) * .3 + sin(f * 13.7) * .2; float k = smoothstep(3.1, 3.6, vU.y); c *= mix(1.16 + w * .34, .94 + w * .24, k); c = mix(c, c * .55, smoothstep(2.4, 1.9, vU.y)); c *= mix(1., .72, smoothstep(5.4, 6.1, vU.y)); c = mix(c, vec3(1., .80, .78), .30 * exp(-pow((vU.y - 3.3) / .34, 2.)) * (.7 + .5 * w));":""}
        ${r===2?"float w = sin(vU.x * 26. + sin(vP.z * .8) * 1.5) * .5 + sin(vU.x * 61. + vP.z * .7) * .3; c *= 1. + w * .09;":""}
        ${r===3?"float an = atan(vP.y, vP.x); float w = sin(an * 23. + sin(vP.z * 1.1 + an * 3.) * 1.4) * .5 + sin(an * 51. + sin(vP.z * 1.9 + an * 5.) * 1.1) * .35; c *= 1. + w * .13;":""}
        ${r===4?"vec2 q = vP.xy * 3.2; vec2 g = fract(q + vec2(.5 * mod(floor(q.y), 2.), 0.)) - .5; float kr2 = smoothstep(.46, .30, length(g)) * step(vP.z, -14.7); c *= mix(1., .78, step(vP.z, -14.7)); c += kr2 * .20;":""}
        ${s?"float fr = pow(1. - nv, 2.4); float bl = smoothstep(.84, 1., dot(m, vec3(.3, .5, .2))); a = clamp(kr * (.20 + 1.7 * fr) + bl * .5, 0., .96); c = mix(barwa * (.72 + .28 * m), vec3(1.), clamp(bl + fr * .10, 0., 1.));":""}
        gl_FragColor = vec4(mix(c, vec3(.87, .83, .94), zgas * .62), a * mix(1., .20, zgas)); }`});return c.userData.szklo=c.transparent,c}var Cd=(i,t,e=10.33)=>{let n=Math.hypot(i,t),s=n/e;return new U(n?e*Math.sin(s)*i/n:0,n?e*Math.sin(s)*t/n:0,-e*Math.cos(s))};function Rd(i){let t=i.mc,e=[],n=new Pe,s=new Pe;n.add(s);let r=(E,I,R,z=1)=>{let k=new we(I,Ed(i,R));return k.renderOrder=z,E.add(k),k},o=(E,I,R,z)=>{let k=new Pe;for(let[D,V,N]of z)for(let G of[D].flat())r(k,G,V,N);return s.add(k),e.push({id:E,g:k,rozsun:I,r:R}),k},a={mcap:t.porcelana},c=.515;o("rogowka",43,5.8,[[An([..._r(7.8,4.75,0,.845,26),..._r(7.1,4.73,.862,0,26)],0,2*oe,90),{mcap:t.porcelana,barwa:"#A9D8EA",krycie:.62,szklo:1},9]]),o("teczowka",34.5,6,[[An([[6.05,8.15],[5.2,8.62],[3.4,8.95],[2.2,9.05],[1.85,8.9],[1.95,8.62],[3.3,8.45],[5.2,8.1],[6.05,7.85]],0,2*oe,120),{...a,barwa:"#C9789C",wzor:1,jasnosc:1.08}]]),o("rzeskowe",25.5,9.9,[[An([[7.5,8.1],[8.7,6.75],[9.6,5.35],[10.22,3.85],[9.92,3.75],[9.1,5.05],[8.2,6.05],[7.1,6.75],[6.6,7.4],[6.85,8]],0,2*oe,288,(E,I)=>I[0]<8.4&&I[1]<7.6?Math.pow(Math.max(0,Math.sin(E*36)),.7)*.9*Math.min(1,(8.7-I[0])/1.4):0),{...a,barwa:"#B9638A",jasnosc:1.06,wzor:2}]]);let f=[...Array.from({length:19},(E,I)=>{let R=I/18*oe/2;return[4.7*Math.sin(R),7.05+1.65*Math.pow(Math.cos(R),.9)]}),...Array.from({length:18},(E,I)=>{let R=oe/2-(I+1)/18*oe/2;return[4.7*Math.sin(R),7.05-2.35*Math.pow(Math.cos(R),.85)]})],u=o("soczewka",12.5,4.9,[[An(f,0,2*oe,90),{mcap:t.porcelana,barwa:"#C3D8F2",krycie:.8,szklo:1},8]]);{let E=[];for(let z=0;z<108;z++){let k=z/108*2*oe+z%3*.008,D=4.6,V=6.75,N=7.05+[.34,0,-.34][z%3];E.push(D*Math.cos(k),D*Math.sin(k),N,V*Math.cos(k),V*Math.sin(k),7+[.25,0,-.35][z%3])}let I=new ve;I.setAttribute("position",new te(new Float32Array(E),3));let R=new Xs(I,new ls({color:zd("#9F8CC8"),transparent:!0,opacity:.8}));R.renderOrder=7,u.add(R)}let m=[..._r(10.3,0,.62,oe,46),[0,4.35],...Array.from({length:12},(E,I)=>{let R=(I+1)/12;return[5.6*Math.sin(R*oe/2),7-2.65*Math.cos(R*oe/2)]})];o("szkliste",2,10.3,[[An(m,0,2*oe,96),{mcap:t.porcelana,barwa:"#CFE4F1",krycie:.3,szklo:1},7]]);let y=o("siatkowka",-11.5,10.8,[[Ic(10.78,10.38,1.02),{mcap:t.ametyst,barwa:"#ffffff",jasnosc:1.16,wnetrze:.82}]]);o("naczyniowka",-23.5,11.2,[[Ic(11.2,10.82,.98),{...a,barwa:"#A34B70",wzor:3}]]),o("twardowka",-35.5,12,[[Ic(12,11.24,c),{...a,barwa:"#FFFFFF"}]]);let M=1.75,d=-.75,p=new Pe,x=new Pe;r(p,An([[0,0],[1.5,0],[1.5,-14.9],[1.42,-15],[0,-15]],0,2*oe,48),{mcap:t.zloto,barwa:"#fff",wzor:4}),r(p,An([[1.62,-.5],[2.3,-.9],[2.3,-11.4],[2.2,-11.55],[1.62,-11.55]],0,2*oe,48),{...a,barwa:"#FBF6FF"}),p.position.set(M*1.06,d*1.06,-11),p.rotation.set(-.07,-.16,0),x.add(p),s.add(x),e.push({id:"nerw",g:x,rozsun:-43,r:2.3});let b=(E,I,R,z,k=.1)=>{let D=r(y,An([[0,k],[R*.82,k],[R,0],[0,0]],0,2*oe,40),z);return D.position.copy(Cd(E,I,10.36)),D.lookAt(0,0,0),D};b(M,d,.95,{mcap:t.zloto,barwa:"#FFF3D6"}),b(-1.9,.8,1.35,{...a,barwa:"#F2CF62"},.05),b(-1.9,.8,.38,{...a,barwa:"#8A4B22"},.09);let w=Math.atan2(d,M),v=(E,I)=>{let R=Math.cos(w+oe),z=Math.sin(w+oe);return[M+E*R-I*z,d+E*z+I*R]},A=(E,I,R,z)=>{let k=E.map(([j,tt])=>Cd(...v(j,tt))),D=new hs(k),V=46,N=new Ks(D,V,1,6),G=N.attributes.position,W=N.attributes.normal,K=new U;for(let j=0;j<=V;j++){D.getPointAt(j/V,K);let tt=I+(R-I)*j/V;for(let ht=0;ht<=6;ht++){let B=j*7+ht;G.setXYZ(B,K.x+W.getX(B)*tt,K.y+W.getY(B)*tt,K.z+W.getZ(B)*tt)}}r(y,N,{...a,barwa:z,wnetrze:.95},2)};for(let[E,I,R]of[[1,"#C8324F",0],[1,"#5B4FB4",.42]])for(let z of[1,-1])A([[0,.2*z],[.35+R,1.6*z],[1.7+R,(3.5+R)*z],[4.6,(4.5+R)*z],[8,(4.1+R)*z],[11,(3.2+R)*z]],.17,.06,I),A([[1.7+R,(3.5+R)*z],[3.4,(5.6+R)*z],[6.4,(7.4+R)*z],[9.5,(8.4+R)*z]],.11,.045,I),A([[4.6,(4.5+R)*z],[5.6,(3.3+R*.6)*z],[6,(2+R*.6)*z]],.07,.03,I),A([[2.6+R,(3.95+R)*z],[3.2+R,2.7*z],[3.35+R*.5,1.7*z]],.06,.03,I),A([[0,.2*z],[-.9-R,1.5*z],[-3-R,(3.2+R)*z],[-6,(5.2+R)*z],[-9,(6.6+R)*z]],.14,.05,I),A([[-3-R,(3.2+R)*z],[-5.4,(2.5+R)*z],[-8.4,(2.3+R)*z]],.09,.04,I);let g=new we(An([[0,-62],[.055,-62],[.055,58],[0,58]],0,2*oe,8),Ed(i,{...a,barwa:"#A995D6"}));g.renderOrder=0,n.add(g);let _=e.map(E=>{let I=new we(new Pi(1,1),new Me({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float k; varying vec2 u; void main(){ float r = length(u); gl_FragColor = vec4(.27, .17, .50, .24 * k * pow(max(0., 1. - r), 1.7)); }"}));return I.rotation.x=-oe/2,I.renderOrder=-1,i.sc.add(I),I});i.sc.add(n);let P={G:n,W:e,os:g,pion:!1,SR:{rogowka:11,teczowka:8.5,rzeskowe:6.2,soczewka:6.6,szkliste:0,siatkowka:-4,naczyniowka:-4,twardowka:-3,nerw:-18},uloz(E){P.pion=E,n.rotation.set(E?-oe/2:0,E?0:oe/2,0),s.rotation.z=E?2.05:0,_.forEach(I=>I.visible=!E)},krawedz(E,I,R=Lc){let z=new U(E*Math.sin(I)*Math.cos(R),E*Math.sin(I)*Math.sin(R),E*Math.cos(I));return n.updateMatrixWorld(!0),s.localToWorld(z),[z.x,-z.z,z.y]},miejsce(E,I){let R=P.SR[E.id]+E.g.position.z;return P.pion?[E.r*I,0,R]:[R,0,E.r*I]},rozloz(E){for(let[I,R]of e.entries()){R.g.position.z=R.rozsun*E;let z=_[I],k=P.SR[R.id]+R.g.position.z,D=["rogowka","teczowka","soczewka","rzeskowe"].includes(R.id)?.55:1.25;z.position.set(k,-17,1.5),z.scale.set((R.id==="nerw"?17:R.r*2*D)+5,R.r*2.1+4,1),z.material.uniforms.k.value=.35+.65*E}g.material.uniforms.kr.value=E,g.visible=E>.06,g.material.transparent=!0,i.odrysuj()}};return P.uloz(!1),P}var vr={rogowka:["Rog\xF3wka","cornea","b\u0142ona w\u0142\xF3knista, cz\u0119\u015B\u0107 przednia",["przezroczysta, wprawiona w tward\xF3wk\u0119 jak szkie\u0142ko zegarka","po\u015Brodku ok. 0,6 mm, na obwodzie 1 mm","\u0142amie \u015Bwiat\u0142o mocniej ni\u017C soczewka","nie ma w\u0142asnych naczy\u0144, jest obficie unerwiona"],"509\u2013512"],teczowka:["T\u0119cz\xF3wka","iris","b\u0142ona naczyniowa",["po\u015Brodku otw\xF3r \u2013 \u017Arenica"],"515\u2013524"],rzeskowe:["Cia\u0142o rz\u0119skowe","corpus ciliare","b\u0142ona naczyniowa",["wyrostki rz\u0119skowe tworz\u0105 wieniec rz\u0119skowy","zawiera mi\u0119sie\u0144 rz\u0119skowy"],"515\u2013524"],soczewka:["Soczewka","lens","zawarto\u015B\u0107 ga\u0142ki",["torebka, kora i j\u0105dro","zawieszona na w\u0142\xF3knach obw\xF3dki rz\u0119skowej"],"544\u2013551"],szkliste:["Cia\u0142o szkliste","corpus vitreum","zawarto\u015B\u0107 ga\u0142ki",["z przodu ma d\xF3\u0142, w kt\xF3rym le\u017Cy soczewka"],"551\u2013557"],siatkowka:["Siatk\xF3wka","retina","b\u0142ona wewn\u0119trzna, nerwowa",["w\u0142\xF3kna nerwu wzrokowego i elementy \u015Bwiat\u0142oczu\u0142e \u2013 czopki i pr\u0119ciki","plamka \u017C\xF3\u0142ta z do\u0142kiem \u015Brodkowym","tarcza nerwu wzrokowego"],"509, 524\u2013541"],naczyniowka:["Naczyni\xF3wka","choroidea","b\u0142ona naczyniowa",["\u015Brodkowa warstwa \u015Bciany: naczynia i barwnik"],"515\u2013520"],twardowka:["Tward\xF3wka","sclera","b\u0142ona w\u0142\xF3knista, cz\u0119\u015B\u0107 tylna",["nieprzezroczysta, bia\u0142a, kszta\u0142t kuli o \u015Brednicy ok. 24 mm","przyczepiaj\u0105 si\u0119 do niej mi\u0119\u015Bnie ga\u0142ki"],"509, 512\u2013514"],nerw:["Nerw wzrokowy","nervus opticus","droga do m\xF3zgowia",["\u0142\u0105czy ga\u0142k\u0119 oczn\u0105 z m\xF3zgiem"],"507"]},Dc=vr,kd=[["blona-w","b\u0142ona w\u0142\xF3knista","tunica fibrosa",11.62,1.33],["blona-n","b\u0142ona naczyniowa","tunica vasculosa",11,1.4],["blona-s","b\u0142ona nerwowa","tunica interna",10.56,1.47]],cx=[["oko","Oko"],["ucho","Ucho"],["wech","W\u0119ch"],["kubek","Smak"],["skora","Sk\xF3ra"]],Nc="http://www.w3.org/2000/svg";async function Pd(i,{dane:t,motyw:e="dzien",wroc:n,uklad:s}){let r=X("div",{class:"warstwa scena-"+e}),o=X("div",{class:"warstwa plotno-host"}),a=e[0];r.append(X("div",{class:"podloga podloga-oka"}),o),i.append(r);let[c,l,h,f]=await Promise.all(["porcelana","zloto","ametyst","miesien"].map(R=>xs(`${t}matcap/${R}-${a}.webp`))),u=new di(o,{motyw:e,mc:{porcelana:c,zloto:l,ametyst:h,miesien:f}}),m=Rd(u);u.kam.near=1;let y={k:1,wyb:null};u.kMin=1;let M=()=>u.w<700||u.h>u.w*1.15,d={az:31,el:17},p=X("div",{class:"podpisy"}),x=document.createElementNS(Nc,"svg");p.append(x),r.append(p);let b={},w=["rogowka","teczowka","rzeskowe","soczewka","szkliste","siatkowka","naczyniowka","twardowka","nerw"];for(let R of w){let z=X("button",{class:"podpis warstwa-oka",onclick:()=>_(y.wyb===R?null:R)},X("span",{},Dc[R][0].toLowerCase()),X("i",{lang:"la"},Dc[R][1])),k=document.createElementNS(Nc,"g");k.setAttribute("class","odn okolica"),k.innerHTML='<path class="t"/><path/><circle r="4"/>',x.append(k),p.append(z),b[R]={b:z,g:k}}function v(){let R=m.pion,z=y.k>.45;w.forEach((k,D)=>{let V=m.W.find(B=>B.id===k),N=D%2===0,G=u.rzut(...m.miejsce(V,R?N||y.wyb&&u.w>=700?-1:1:N?1:-1)),W=b[k],K=z&&(!y.wyb||y.wyb===k);if(W.b.classList.toggle("poza",!K),W.g.classList.toggle("poza",!K),!K)return;let j=W.b.offsetWidth,tt=W.b.offsetHeight,ht;if(R){let B=u.w<700?10:60,ot=N||y.wyb&&u.w>=700,ct=ot?B:u.w-B-j;W.b.style.transform=`translate(${Math.round(ct)}px, ${Math.round(G[1]-tt/2)}px)`,W.b.style.textAlign=ot?"left":"right",ht=`M${ot?ct+j+5:ct-5} ${G[1].toFixed(1)}H${G[0].toFixed(1)}`}else{let B=u.h*(N?.2:.785),ot=Math.max(10,Math.min(u.w-j-10-(y.wyb?340:0),G[0]-j/2));W.b.style.textAlign="",W.b.style.transform=`translate(${Math.round(ot)}px, ${Math.round(N?B-tt:B)}px)`,ht=`M${G[0].toFixed(1)} ${N?B+4:B-3}V${G[1].toFixed(1)}`}for(let B of W.g.children)B.tagName==="path"?B.setAttribute("d",ht):(B.setAttribute("cx",G[0].toFixed(1)),B.setAttribute("cy",G[1].toFixed(1)))})}for(let[R,z,k]of kd){let D=X("div",{class:"podpis warstwa-oka blona "+R},X("span",{},z),X("i",{lang:"la"},k)),V=document.createElementNS(Nc,"g");V.setAttribute("class","odn okolica"),V.innerHTML='<path class="t"/><path/><circle r="4"/>',x.append(V),p.append(D),b[R]={b:D,g:V}}function A(){let R=y.k<.12;kd.forEach(([z,,,k,D],V)=>{let N=b[z];if(N.b.classList.toggle("poza",!R),N.g.classList.toggle("poza",!R),!R)return;let G=u.rzut(...m.krawedz(k,D)),W=N.b.offsetWidth,K=N.b.offsetHeight,j="";if(m.pion){N.b.style.textAlign="left",N.b.style.transform=`translate(${u.w<700?22:84}px, ${Math.round(u.h*(u.w<700?.715:.74)+V*(K+6))}px)`,N.g.classList.add("poza");return}else{let tt=u.w*.775,ht=u.h*(.735-.092*V);N.b.style.textAlign="left",N.b.style.transform=`translate(${Math.round(tt)}px, ${Math.round(ht-K/2)}px)`,j=`M${tt-7} ${ht}H${tt-26}L${G[0].toFixed(1)} ${G[1].toFixed(1)}`}for(let tt of N.g.children)tt.tagName==="path"?tt.setAttribute("d",j):(tt.setAttribute("cx",G[0].toFixed(1)),tt.setAttribute("cy",G[1].toFixed(1)))})}u.sluch.push(v,A);let g=X("aside",{class:"karta mleko"});function _(R){y.wyb=R;for(let G of m.W)G.g.traverse(W=>{if(W.material&&W.material.uniforms){let K=R&&G.id!==R;W.material.uniforms.zgas.value=K?1:0,W.material.transparent=K||W.material.userData.szklo,W.material.depthWrite=!K&&!W.material.userData.szklo}else W.material&&(W.material.opacity=R&&G.id!==R?.15:.8)});let z=R&&u.w>=700&&!m.pion?-.13:0,k=u.prz.x,D=u.prz.y,V=R&&u.w<700?Math.max(0,Math.min(.5,D+(u.rzut(...m.miejsce(m.W.find(G=>G.id===R),0))[1]-u.h*.36)/u.h)):0,N=performance.now();if(u.anim.add(G=>{let W=Math.min(1,(G-N)/600),K=W*W*(3-2*W);return u.prz.x=k+(z-k)*K,u.prz.y=D+(V-D)*K,W<1}),R){let G=Dc[R];g.replaceChildren(X("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>_(null)},fe("zamknij")),X("h2",{},G[0]),X("p",{class:"la",lang:"la"},G[1]),X("div",{class:"tresc"},X("p",{class:"opis"},G[2][0].toUpperCase()+G[2].slice(1)),X("ul",{class:"kropy"},G[3].map(W=>X("li",{},W))),X("p",{class:"zrodlo"},"Bochenek, s. "+G[4]))),g.classList.add("jest")}else g.classList.remove("jest");u.odrysuj()}let P=X("input",{type:"range",min:0,max:1e3,value:1e3,"aria-label":"Roz\u0142\xF3\u017C ga\u0142k\u0119 oczn\u0105",oninput:()=>E(P.value/1e3)});function E(R){y.k=R,P.value=R*1e3,P.style.setProperty("--k",R);let z=R*R*(3-2*R),k=M();m.uloz(k),m.rozloz(z);let D=k?Math.max(.62*u.h/u.w*1.05,1):Math.max(1,1.6*u.h/u.w),V=24*u.h/(.3527*u.w*(u.w<700?.74:.58));u.k.d=k?V+((u.w<700?455:405)-V)*z:(128+112*z)*D,k?Object.assign(u.k,{cx:0,cy:0,cz:u.w<700?-4+5*z:-4.5-.5*z}):Object.assign(u.k,{cx:-3.2-1.2*z,cy:0,cz:-.4}),u.odrysuj()}let I=()=>{Object.assign(u.k,M()?{az:0,el:24}:d),E(y.k)};return new ResizeObserver(()=>{o.offsetWidth&&I()}).observe(o),_s(u,o,{klik:(R,z)=>{let k=null;for(let D of m.W){let V=u.rzut(...m.miejsce(D,0)),N=D.r/u.mmPx,G=Math.hypot((V[0]-R)*(m.pion?1:1.6),(V[1]-z)*(m.pion?1.6:1));G<Math.max(N,24)&&(!k||G/N<k[0])&&(k=[G/N,D.id])}_(k&&y.k>.45?k[1]:null)},dMin:90,dMax:900}),r.append(X("header",{class:"gora"},X("button",{class:"guzik sam szklo","aria-label":"Wr\xF3\u0107",onclick:n},fe("wroc")),X("div",{class:"tryby szklo",role:"tablist"},X("button",{role:"tab","aria-selected":"false",onclick:s},"Uk\u0142ad nerwowy"),X("button",{role:"tab","aria-selected":"true"},"Zmys\u0142y")),X("span",{class:"rozporka"}),X("nav",{class:"zmysly","aria-label":"Zmys\u0142y"},cx.map(([R,z],k)=>X("button",{"aria-current":k?null:"page","aria-label":z},X("i",{class:"medal m-"+R}),X("span",{},z))))),X("div",{class:"rozkladanie"},X("span",{},"z\u0142o\u017Cona"),P,X("span",{},"roz\u0142o\u017Cona")),g),I(),{el:r,S:u,O:m,wybierz:_,rozloz:E}}var Id=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l").replace(/Ł/g,"l").toLowerCase(),hx=i=>i[0].toUpperCase()+i.slice(1),Ld=(i,t)=>`<svg class="znak" viewBox="0 0 26 26"><circle cx="13" cy="13" r="8" fill="${i}" stroke="${t}" stroke-width="1.4"/><circle cx="10.4" cy="10" r="2.4" fill="#fff" opacity=".75"/></svg>`,ux='<svg class="znak" viewBox="0 0 26 26"><path d="M3 18C9 18 10 8 23 8" fill="none" stroke="#9A640F" stroke-width="5" stroke-linecap="round"/><path d="M3 18C9 18 10 8 23 8" fill="none" stroke="#F1BE4C" stroke-width="3" stroke-linecap="round"/></svg>';function Dd(i,{pozycje:t,wybierz:e}){let n=X("input",{type:"search",placeholder:"Polska albo \u0142aci\u0144ska nazwa","aria-label":"Szukaj",autocomplete:"off",spellcheck:"false",enterkeyhint:"search"}),s=X("div",{class:"wyniki"}),r=X("div",{class:"okno-szukania mleko",role:"dialog","aria-label":"Szukaj"},X("div",{class:"pole-szukania"},fe("szukaj"),n,X("button",{class:"zamknij","aria-label":"Zamknij",onclick:()=>h()},fe("zamknij"))),s),o=X("div",{class:"warstwa zaslona",hidden:!0,onclick:f=>f.target===o&&h()},r);i.append(o);let a=null,c=f=>X("button",{class:"wynik",html:f.rodzaj==="nerw"?ux:f.rodzaj==="mozg"?Ld(f.kolor||"#A98BDD","#5B3C92"):f.rodzaj==="oko"?Ld("#F2ECF9","#8E7BB5"):"",onclick:()=>{h(),e(f)}},f.rodzaj==="okolica"?fe("postac"):f.rodzaj==="schemat"?fe("schemat"):null,X("span",{},hx(f.pl),f.la?X("i",{lang:"la"},f.la):null));function l(){let f=Id(n.value.trim()),u=[];if(f){let m=f.split(/\s+/),y=[];for(let M of a){let d=M.k||(M.k=Id(M.pl+" "+(M.la||"")));m.every(p=>d.includes(p))&&y.push([(d.startsWith(f)?0:m.every(p=>(" "+d).includes(" "+p))?1:2)*100+(M.waga||0)*10+d.length*.05,M])}y.sort((M,d)=>M[0]-d[0]),y.length||u.push(X("p",{class:"nic-nie-ma"},"Nie ma takiej nazwy w atlasie. Spr\xF3buj samego pocz\u0105tku s\u0142owa, np. \u201Epromien\u201D.")),u.push(...y.slice(0,40).map(M=>c(M[1])))}else for(let[m,y]of[["Okolice","okolica"],["Schematy","schemat"]])u.push(X("h3",{},m),...a.filter(M=>M.rodzaj===y).map(c));s.replaceChildren(...u),s.scrollTop=0}n.addEventListener("input",l),o.addEventListener("keydown",f=>{f.key==="Escape"&&h(),f.key==="Enter"&&f.target===n&&s.querySelector(".wynik")?.click()});let h=()=>{o.classList.remove("jest"),setTimeout(()=>{o.hidden=!0},220)};return{el:o,otworz(){a||(a=t()),i.append(o),o.hidden=!1,n.value="",l(),o.getBoundingClientRect(),o.classList.add("jest"),innerWidth>=700&&n.focus()},zamknij:h,wpisz(f){n.value=f,l()}}}var Bi=84,wr=6,Nd=i=>{let t=[0];for(let e=1;e<i.length;e++){let n=0;for(let s=0;s<i[e].length;s++)n+=(i[e][s]-i[e-1][s])**2;t.push(t[e-1]+Math.sqrt(n))}return t},Fd=(i,t,e)=>{let n=0,s=t.length-1;for(;s-n>1;){let o=n+s>>1;t[o]<=e?n=o:s=o}let r=Math.min(1,Math.max(0,(e-t[n])/(t[s]-t[n]||1)));return i[n].map((o,a)=>o+(i[s][a]-o)*r)};function Ud(i,t,{szer:e=1280,wys:n=800}={}){let s=t.length*Bi*(wr+1),r=_=>new Float32Array(s*_),o=r(3),a=r(3),c=r(2),l=r(2),h=r(4),f=r(3),u=r(3),m=r(3),y=[],M=0,d=new U,p=new U,x=new U,b=(_,P)=>{let E=_.length-1,I=P*E,R=Math.min(E-1,Math.floor(I));return _[R]+(_[R+1]-_[R])*(I-R)};for(let _ of t){let P=Nd(_.P3),E=P[P.length-1],I=Nd(_.P2),R=I[I.length-1],z=[],k=[];for(let N=0;N<Bi;N++){let G=N/(Bi-1);z.push(new U(...Fd(_.P3,P,b(_.w3,G)*E))),k.push(Fd(_.P2,I,b(_.w2,G)*R))}let D=null,V=[_.ton.g,_.ton.b,_.ton.j].map(N=>{let G=new Ht(N).convertLinearToSRGB();return[G.r,G.g,G.b]});for(let N=0;N<Bi;N++){d.copy(z[Math.min(Bi-1,N+1)]).sub(z[Math.max(0,N-1)]),d.lengthSq()<1e-6&&d.set(0,0,-1),d.normalize(),D?p.copy(D):p.set(Math.abs(d.x)>.8?0:1,0,Math.abs(d.x)>.8?1:0),p.addScaledVector(d,-p.dot(d)).normalize(),D=p.clone(),x.crossVectors(d,p);let G=k[Math.max(0,N-1)],W=k[Math.min(Bi-1,N+1)],K=Math.hypot(W[0]-G[0],W[1]-G[1])||1,j=-(W[1]-G[1])/K,tt=(W[0]-G[0])/K,ht=_.przes,B=z[N].x+(p.x*Math.cos(ht[0])+x.x*Math.sin(ht[0]))*ht[1],ot=z[N].y+(p.y*Math.cos(ht[0])+x.y*Math.sin(ht[0]))*ht[1],ct=z[N].z+(p.z*Math.cos(ht[0])+x.z*Math.sin(ht[0]))*ht[1];for(let lt=0;lt<=wr;lt++){let rt=lt/wr*Math.PI*2,bt=Math.cos(rt),Xt=Math.sin(rt);if(o.set([B,ot,ct],M*3),a.set([p.x*bt+x.x*Xt,p.y*bt+x.y*Xt,p.z*bt+x.z*Xt],M*3),c.set(k[N],M*2),l.set([j,tt],M*2),h.set([_.r3,_.r2,rt,_.war*100+_.nr],M*4),f.set(V[0],M*3),u.set(V[1],M*3),m.set(V[2],M*3),N<Bi-1&&lt<wr){let vt=M,Ot=M+wr+1;y.push(vt,vt+1,Ot,vt+1,Ot+1,Ot)}M++}}}let w=new ve;for(let[_,P,E]of[["position",o,3],["nn",a,3],["c2",c,2],["n2",l,2],["rr",h,4],["kg",f,3],["kb",u,3],["kj",m,3]])w.setAttribute(_,new te(P,E));w.setIndex(y);let v=new Me({side:2,uniforms:{...i.wsp,zloto:{value:i.mc.zloto},k:{value:0},ek:{value:new It(i.w,i.h)},plan:{value:new U(1,0,0)}},vertexShader:`attribute vec3 nn, kg, kb, kj; attribute vec2 c2, n2; attribute vec4 rr; uniform float k, pxMm; uniform vec2 ek, rozm; uniform vec3 plan; varying vec3 vN, a1, a2, a3; varying float vB, vQ;
      void main(){ float op = fract(rr.w * .0731) * .28, q = clamp((k - op) / .72, 0., 1.); q = q * q * q * (q * (q * 6. - 15.) + 10.); vec4 p = modelViewMatrix * vec4(position, 1.); vec4 c = projectionMatrix * p; vec2 a = c.xy / c.w; float px = -p.z * pxMm * (rozm.x / ek.x); float r3 = max(rr.x / px, .8); vec3 n = normalize(normalMatrix * nn);
        vec2 s = plan.yz + c2 * plan.x, b = vec2(s.x / ek.x * 2. - 1., 1. - s.y / ek.y * 2.); float cs = cos(rr.z), sn = sin(rr.z); vec3 m = vec3(n2.x * cs, -n2.y * cs, sn); vN = normalize(mix(n, m, q)); vB = cs; vQ = q; a1 = kg; a2 = kb; a3 = kj;
        float r = mix(r3, rr.y * plan.x, q); vec2 o = mix(a, b, q) + vN.xy * r * 2. / ek; float z2 = .3 - rr.w * .0009 - (sn > 0. ? .0003 : 0.); gl_Position = vec4(o, mix(c.z / c.w - vN.z * .0006, z2, smoothstep(.1, .5, q)), 1.); }`,fragmentShader:"uniform sampler2D zloto; varying vec3 vN, a1, a2, a3; varying float vB, vQ; void main(){ vec3 n = normalize(vN); vec3 z = texture2D(zloto, n.xy * .49 + .5).rgb; z *= mix(1., .62, pow(1. - abs(n.z), 2.4)); float b = abs(vB); vec3 s = mix(a1, a2, smoothstep(.68, .84, b)); s = mix(s, a3, .8 * (1. - smoothstep(.16, .30, abs(vB + .24)))); gl_FragColor = vec4(mix(z, s, smoothstep(.35, .95, vQ)), 1.); }"}),A=new we(w,v);A.frustumCulled=!1,A.renderOrder=30,i.root.add(A);let g=()=>{let _=Math.min(i.w/e,i.h/n);v.uniforms.plan.value.set(_,(i.w-e*_)/2,(i.h-n*_)/2),v.uniforms.ek.value.set(i.w,i.h)};return{s:A,m:v,ustaw(_){g(),v.uniforms.k.value=_,i.odrysuj()},usun(){i.root.remove(A),w.dispose(),v.dispose(),i.odrysuj()}}}var dx={C5:1490,C6:1473,C7:1458,C8:1448,Th1:1435},Od={pg:"sr-pien-g",ps:"sr-pien-s",pd:"sr-pien-d",pgp:"sr-cz-pg",psp:"sr-cz-ps",pdp:"sr-cz-pd",pgt:"sr-cz-tg",pst:"sr-cz-ts",pdt:"sr-cz-td",pt:"sr-pecz-t",ms:"n-mskorny",po:"n-posrodkowy",prom:"n-promieniowy",pach:"n-pachowy",lok:"n-lokciowy",skp:"n-sk-prz-przed",skr:"n-sk-prz-ram",nadl:"n-nadlop",podob:"n-podobojcz",grzb:"n-grzb-lop",dlugi:"n-piers-dl",pb:"n-piers-b",pp:"n-piers-p",podl:"n-podlop-g",pgrz:"n-piers-grzb"},Bd=i=>getComputedStyle(document.documentElement).getPropertyValue(i).trim(),fx={z1:"#FFF6D8",z2:"#FFE9AE",z3:"#FBD58C",z4:"#ECB56C",z5:"#DDA270"};function px(i){let t=new On({classList:{toggle(){}}},{szer:5.4,przerwa:.3,odcinki:Sc(),nici:bc()}),e=[],n=o=>i.e.find(a=>a.i===o&&a.s==="L"&&!a.gal),s=o=>i.e.find(a=>a.i==="sr-korzenie"&&a.s==="L"&&Math.abs(i.P[a.o*3+2]-dx[o])<4&&i.P[a.o*3]<20),r=o=>Array.from({length:o.n},(a,c)=>[i.P[(o.o+c)*3],i.P[(o.o+c)*3+1],i.P[(o.o+c)*3+2]]);return t.o.nici.forEach((o,a)=>{let c=[],l=[0],h=[0],f=()=>{let d=0;for(let p=1;p<c.length;p++)d+=Math.hypot(c[p][0]-c[p-1][0],c[p][1]-c[p-1][1],c[p][2]-c[p-1][2]);return d},u=2;o.droga.forEach((d,p)=>{let x=p===0?s(o.korzen):Od[d]&&n(Od[d]);if(!x)return;let b=r(x);if(p===o.droga.length-1){let w=0,v=1;for(;v<b.length&&w<330;)w+=Math.hypot(b[v][0]-b[v-1][0],b[v][1]-b[v-1][1],b[v][2]-b[v-1][2]),v++;b=b.slice(0,v)}c.push(...b),u=Math.max(1.2,x.r[0]),p<o.droga.length-1&&(l.push(f()),h.push(o.S[o.znacz[d][1]]/o.dl))});let m=f();for(let d=0;d<l.length;d++)l[d]/=m;l.push(1),h.push(1);let y=o.cel,M=t.o.nici.filter(d=>d.cel===y).length;e.push({P3:c,w3:l,P2:o.P,w2:h,r3:.82,r2:(5.4+.5)/2,przes:[a*2.39996,1.35*Math.sqrt((a%M+.4)/M)],ton:{g:Bd("--"+o.ton),b:Bd("--"+o.ton+"b"),j:fx[o.ton]},war:o.war||0,nr:a})}),e}var Fc=(i,t)=>Ud(i,px(t));async function Vd(i,{dane:t="dane/",motyw:e="dzien"}={}){let n={},s={E:n},r=null,o=!1,a=matchMedia("(prefers-reduced-motion: reduce)").matches,c=(x,b=!0)=>{let w=n[x];w&&(w.el.style.visibility=b?"":"hidden")};async function l(x,b){if(r===x){b&&b(n[x]);return}let w=r;r=x,n[x]||await h(x);let v=n[x].el;i.append(v),c(x),v.style.transition="none",v.style.opacity=0,b&&b(n[x]),v.getBoundingClientRect(),v.style.transition="opacity .32s",v.style.opacity=1,setTimeout(()=>{w&&r===x&&c(w,!1)},340),location.hash=x}async function h(x){let b=()=>l("postac"),w={dane:t,motyw:e,wroc:b,szukaj:()=>d.otworz(),naPostaci:v=>M(x,v)};x==="postac"&&(n.postac=await cd(i,{...w,schemat:y,zmysly:()=>l("oko"),mozg:()=>l("mozgowie"),wroc:()=>{}})),x==="splot"&&(n.splot=pd(i,w)),x==="vii"&&(n.vii=gd(i,w)),x==="droga"&&(n.droga=bd(i,w)),x==="spis"&&(n.spis=Sd(i,{...w,otworz:v=>l(v)})),x==="mozgowie"&&(n.mozgowie=await Ad(i,{...w,droga:()=>l("droga")})),x==="oko"&&(n.oko=await Pd(i,{...w,uklad:()=>l("postac")}))}let f=x=>new Promise(b=>setTimeout(b,x)),u={ms:"n-mskorny",pach:"n-pachowy",prom:"n-promieniowy",po:"n-posrodkowy",lok:"n-lokciowy",skp:"n-sk-prz-przed",skr:"n-sk-prz-ram",grzb:"n-grzb-lop",podob:"n-podobojcz",nadl:"n-nadlop",dlugi:"n-piers-dl",pb:"n-piers-b",pp:"n-piers-p",podl:"n-podlop-g",pgrz:"n-piers-grzb"},m=(x,b,w)=>new Promise(v=>{let A=performance.now(),g=_=>{let P=Math.min(1,(_-A)/b);return w(P),P>=1&&v(),P<1};x.anim.add(g),x.odrysuj()});async function y(x,b){if(x!=="splot"||a){await l(x==="splot"?"splot":x,P=>x==="splot"&&b&&setTimeout(()=>P.pokaz("cel",b),60));return}if(o)return;o=!0;let w=n.postac,v=w.S;n.splot||await h("splot"),c("splot",!1),await w.doRozwiniecia();let A=Fc(v,w.D);A.ustaw(0),w.znikaj(!0),await m(v,2100,_=>{w.cialo(1-Math.min(1,_*2.2)),A.ustaw(_)});let g=n.splot.el;i.append(g),n.splot.pokaz(null),g.style.transition="none",g.style.opacity=0,c("splot"),g.getBoundingClientRect(),g.style.transition="opacity .3s",g.style.opacity=1,await f(330),c("postac",!1),A.usun(),r="splot",location.hash="splot",o=!1,b&&n.splot.pokaz("cel",b)}async function M(x,b){if(x!=="splot"||a||!n.postac){await l("postac",_=>{x==="vii"?(_.okolica("glowa",0),_.wybierz("n7",{lot:!1})):b&&u[b]&&(_.okolica("splot-ramienny",0),_.wybierz(u[b],{lot:!1}))});return}if(o)return;o=!0;let w=n.postac,v=w.S;n.splot.pokaz(null),await f(360),c("postac"),await w.doRozwiniecia(!0);let A=Fc(v,w.D);w.znikaj(!0),w.cialo(0),A.ustaw(1),await f(60);let g=n.splot.el;i.insertBefore(w.el,g),g.style.transition="opacity .25s",g.style.opacity=0,await f(260),c("splot",!1),await m(v,1900,_=>{A.ustaw(1-_),w.cialo(Math.max(0,_*2-1))}),A.usun(),w.znikaj(!1),r="postac",location.hash="postac",o=!1,b&&u[b]?w.wybierz(u[b],{lot:!1}):w.napisy()}let d=Dd(i,{pozycje:()=>{let x=[],b=new Set;for(let w in Ze)w!=="calosc"&&x.push({rodzaj:"okolica",id:w,pl:Ze[w].n,la:Ze[w].la,waga:-1});for(let[w,v,A]of[["splot","Splot ramienny","plexus brachialis"],["vii","Nerw twarzowy","nervus facialis"],["droga","Droga korowo-rdzeniowa","tractus corticospinalis"]])x.push({rodzaj:"schemat",id:w,pl:v,la:A,waga:1});if(n.postac){let w=new Set(n.postac.D.e.map(v=>v.i));for(let[v,[A,g,,_]]of Object.entries(n.postac.D.nazwy))b.has(A)||!w.has(v)||(b.add(A),x.push({rodzaj:"nerw",id:v,pl:A,la:g,waga:_-1}))}for(let w in xr)x.push({rodzaj:"mozg",id:w,pl:xr[w][0],la:xr[w][1]});for(let w in vr)x.push({rodzaj:"oko",id:w,pl:vr[w][0],la:vr[w][1],waga:1});return x},wybierz:x=>x.rodzaj==="schemat"?l(x.id):x.rodzaj==="oko"?l("oko",b=>{b.rozloz(1),b.wybierz(x.id)}):x.rodzaj==="mozg"?l("mozgowie",b=>{b.ustaw(x.id[0]==="k"?0:1),b.wybierz(x.id)}):x.id==="mozgowie"?l("mozgowie"):l("postac",b=>x.rodzaj==="okolica"?b.okolica(x.id):b.wybierz(x.id))});Object.assign(s,{okno:d,pokaz:l,naSchemat:y,naPostac:M,get akt(){return r}});let p=location.hash.slice(1);return await l(["splot","vii","droga","spis","mozgowie","oko"].includes(p)?p:"postac"),r==="postac"&&!a&&!new URLSearchParams(location.search).has("bez")&&n.postac.wzrost(),s}var Gd=document.getElementById("atlas"),Uc=Gd.querySelector(".wczytanie"),mx=new URLSearchParams(location.search);Vd(Gd,{dane:"dane/",motyw:mx.get("m")||"dzien"}).then(async i=>{window.A=i,Uc&&(Uc.style.opacity=0,setTimeout(()=>Uc.remove(),450)),i.E.postac&&await i.E.postac.pozniej,await document.fonts.ready,setTimeout(()=>window.gotowe=1,200)});})();
