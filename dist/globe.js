(()=>{var Uu=0,th=1,Fu=2;var Ns=1,Ou=2,br=3,us=0,On=1,kn=2,Us=0,wr=1,eh=2,nh=3,ih=4,Bu=5;var Fs=100,zu=101,ku=102,Gu=103,Vu=104,Hu=200,Wu=201,Xu=202,qu=203,sh=204,rh=205,Yu=206,Zu=207,Ju=208,$u=209,Ku=210,Qu=211,ju=212,tf=213,ef=214,bo=0,wo=1,Ao=2,sr=3,To=4,Eo=5,Ro=6,Co=7,il=0,nf=1,sf=2,Pi=0,ah=1,oh=2,lh=3,ch=4,hh=5,uh=6,fh=7;var dh=300,Zi=301,fs=302,xa=303,ya=304,Io=1e3,wi=1001,Po=1002,cn=1003,sl=1004;var ph=1005;var Un=1006,rf=1007;var Os=1008;var Gn=1009,mh=1010,gh=1011,Ar=1012,rl=1013,gi=1014,Bn=1015,_i=1016,al=1017,ol=1018,Bs=1020,_h=35902,xh=35899,yh=1021,vh=1022,xi=1023,Ai=1026,Li=1027,ll=1028,cl=1029,ds=1030,hl=1031;var ul=1033,va=33776,Ma=33777,Sa=33778,ba=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,_l=37492,xl=37496,yl=37488,vl=37489,wa=37490,Ml=37491,Sl=37808,bl=37809,wl=37810,Al=37811,Tl=37812,El=37813,Rl=37814,Cl=37815,Il=37816,Pl=37817,Ll=37818,Dl=37819,Nl=37820,Ul=37821,Fl=36492,Ol=36494,Bl=36495,zl=36283,kl=36284,Aa=36285,Gl=36286;var Hr=2300,Lo=2301,Mo=2302,Vc=2303,Hc=2400,Wc=2401,Xc=2402;var af=3200;var Ta=0,of=1,Ji="",Rn="srgb",Wr="srgb-linear",Xr="linear",He="srgb";var So=7680;var lf=519,cf=512,hf=513,uf=514,Mh=515,ff=516,df=517,Sh=518,bh=519,pf=35044;var wh="300 es",ni=2e3,rr=2001;function Ed(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Rd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rd.Float16Array=Float16Array);function Cd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mf(){let n=qr("canvas");return n.style.display="block",n}var jh={},ar=null;function Ah(...n){let t="THREE."+n.shift();ar?ar("log",t,...n):console.log(t,...n)}function gf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function me(...n){n=gf(n);let t="THREE."+n.shift();if(ar)ar("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ue(...n){n=gf(n);let t="THREE."+n.shift();if(ar)ar("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ii(...n){let t=n.join(" ");t in jh||(jh[t]=!0,me(...n))}function _f(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var xf={[bo]:bo,[Ao]:Ro,[To]:To,[sr]:Eo,[wo]:wo,[Ro]:Ao,[Co]:Co,[Eo]:sr},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,Do=180/Math.PI;function Tr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function Re(n,t,e){return Math.max(t,Math.min(e,n))}function Id(n,t){return(n%t+t)%t}function gc(n,t,e){return(1-e)*n+e*t}function Vl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Th(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ld(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},si=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],_=r[a+2],y=r[a+3];if(u!==y||l!==f||c!==d||h!==_){let p=l*f+c*d+h*_+u*y;p<0&&(f=-f,d=-d,_=-_,y=-y,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),A=Math.sin(v);m=Math.sin(m*v)/A,o=Math.sin(o*v)/A,l=l*m+f*o,c=c*m+d*o,h=h*m+_*o,u=u*m+y*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+_*o,u=u*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return t[e]=o*_+h*u+l*d-c*f,t[e+1]=l*_+h*f+c*u-o*d,t[e+2]=c*_+h*d+o*f-l*u,t[e+3]=h*_-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"YZX":this._x=f*h*u+c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u-f*d*_;break;case"XZY":this._x=f*h*u-c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u+f*d*_;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new B,tu=new si,ve=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],_=i[8],y=s[0],p=s[3],m=s[6],v=s[1],A=s[4],b=s[7],I=s[2],w=s[5],x=s[8];return r[0]=a*y+o*v+l*I,r[3]=a*p+o*A+l*w,r[6]=a*m+o*b+l*x,r[1]=c*y+h*v+u*I,r[4]=c*p+h*A+u*w,r[7]=c*m+h*b+u*x,r[2]=f*y+d*v+_*I,r[5]=f*p+d*A+_*w,r[8]=f*m+d*b+_*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,_=e*u+i*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xc=new ve,eu=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){let n={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wr]:{primaries:t,whitePoint:i,transfer:Xr,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:i,transfer:He,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}var Fe=Dd();function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hs,No=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hs===void 0&&(Hs=qr("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Hs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xi(e[i]/255)*255):e[i]=Xi(e[i]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nd=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?No.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var Ud=0,vc=new B,Fn=class n extends Ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=wi,s=wi,r=Un,a=Os,o=xi,l=Gn,c=n.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Tr(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Io:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Io:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=dh;Fn.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],_=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(d+1)/2,I=(m+1)/2,w=(h+f)/4,x=(u+y)/4,S=(_+p)/4;return A>b&&A>I?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=w/i,r=x/i):b>I?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=S/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=x/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-_)*(p-_)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(u-y)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uo=class extends Ti{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Uo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Yr=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ge=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,_,y,p)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,_,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=_,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),a=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,_=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+_*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=_+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,_=c*h,y=c*u;e[0]=f+y*o,e[4]=_*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-_,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,_=c*h,y=c*u;e[0]=f-y*o,e[4]=-a*u,e[8]=_+d*o,e[1]=d+_*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,_=o*h,y=o*u;e[0]=l*h,e[4]=_*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-f*u,e[8]=_*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+_,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*l,d=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-_,e[2]=_*u-d,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fd,t,Od)}lookAt(t,e,i){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ji.crossVectors(i,qn),ji.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ji.crossVectors(i,qn)),ji.normalize(),qa.crossVectors(qn,ji),s[0]=ji.x,s[4]=qa.x,s[8]=qn.x,s[1]=ji.y,s[5]=qa.y,s[9]=qn.y,s[2]=ji.z,s[6]=qa.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],_=i[2],y=i[6],p=i[10],m=i[14],v=i[3],A=i[7],b=i[11],I=i[15],w=s[0],x=s[4],S=s[8],N=s[12],D=s[1],k=s[5],H=s[9],G=s[13],L=s[2],Z=s[6],K=s[10],q=s[14],W=s[3],j=s[7],it=s[11],Mt=s[15];return r[0]=a*w+o*D+l*L+c*W,r[4]=a*x+o*k+l*Z+c*j,r[8]=a*S+o*H+l*K+c*it,r[12]=a*N+o*G+l*q+c*Mt,r[1]=h*w+u*D+f*L+d*W,r[5]=h*x+u*k+f*Z+d*j,r[9]=h*S+u*H+f*K+d*it,r[13]=h*N+u*G+f*q+d*Mt,r[2]=_*w+y*D+p*L+m*W,r[6]=_*x+y*k+p*Z+m*j,r[10]=_*S+y*H+p*K+m*it,r[14]=_*N+y*G+p*q+m*Mt,r[3]=v*w+A*D+b*L+I*W,r[7]=v*x+A*k+b*Z+I*j,r[11]=v*S+A*H+b*K+I*it,r[15]=v*N+A*G+b*q+I*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],_=t[3],y=t[7],p=t[11],m=t[15],v=l*d-c*f,A=o*d-c*u,b=o*f-l*u,I=a*d-c*h,w=a*f-l*h,x=a*u-o*h;return e*(y*v-p*A+m*b)-i*(_*v-p*I+m*w)+s*(_*A-y*I+m*x)-r*(_*b-y*w+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],_=t[12],y=t[13],p=t[14],m=t[15],v=e*o-i*a,A=e*l-s*a,b=e*c-r*a,I=i*l-s*o,w=i*c-r*o,x=s*c-r*l,S=h*y-u*_,N=h*p-f*_,D=h*m-d*_,k=u*p-f*y,H=u*m-d*y,G=f*m-d*p,L=v*G-A*H+b*k+I*D-w*N+x*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/L;return t[0]=(o*G-l*H+c*k)*Z,t[1]=(s*H-i*G-r*k)*Z,t[2]=(y*x-p*w+m*I)*Z,t[3]=(f*w-u*x-d*I)*Z,t[4]=(l*D-a*G-c*N)*Z,t[5]=(e*G-s*D+r*N)*Z,t[6]=(p*b-_*x-m*A)*Z,t[7]=(h*x-f*b+d*A)*Z,t[8]=(a*H-o*D+c*S)*Z,t[9]=(i*D-e*H-r*S)*Z,t[10]=(_*w-y*b+m*v)*Z,t[11]=(u*b-h*w-d*v)*Z,t[12]=(o*N-a*k-l*S)*Z,t[13]=(e*k-i*N+s*S)*Z,t[14]=(y*A-_*I-p*v)*Z,t[15]=(h*I-u*A+f*v)*Z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,_=r*u,y=a*h,p=a*u,m=o*u,v=l*c,A=l*h,b=l*u,I=i.x,w=i.y,x=i.z;return s[0]=(1-(y+m))*I,s[1]=(d+b)*I,s[2]=(_-A)*I,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(f+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(_+A)*x,s[9]=(p-v)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),l=Ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,h=1/o,u=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ni,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===ni)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===rr)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ni,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===ni)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===rr)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ws=new B,hi=new Ge,Fd=new B(0,0,0),Od=new B(1,1,1),ji=new B,qa=new B,qn=new B,iu=new Ge,su=new si,Ei=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bd=0,ru=new B,Xs=new si,ki=new Ge,Ya=new B,Nr=new B,zd=new B,kd=new si,au=new B(1,0,0),ou=new B(0,1,0),lu=new B(0,0,1),cu={type:"added"},Gd={type:"removed"},qs={type:"childadded",child:null},Mc={type:"childremoved",child:null},Sc=!0,bc=!0,Cn=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Ei,i=new si,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new ve}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=Sc,this.matrixWorldAutoUpdate=bc,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ya.copy(t):Ya.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Nr,Ya,this.up):ki.lookAt(Ya,Nr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(ki),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),qs.child=t,this.dispatchEvent(qs),qs.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gd),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc=t}};Cn.DEFAULT_UP=new B(0,1,0);var le=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vd={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},vs={h:0,s:0,l:0};function wc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ce=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Fe.workingColorSpace){if(t=Id(t,1),e=Re(e,0,1),i=Re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let i=yf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Fe.workingToColorSpace(En.copy(this),t),Math.round(Re(En.r*255,0,255))*65536+Math.round(Re(En.g*255,0,255))*256+Math.round(Re(En.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(En.copy(this),e);let i=En.r,s=En.g,r=En.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Rn){Fe.workingToColorSpace(En.copy(this),t);let e=En.r,i=En.g,s=En.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(vs),ui.s===0&&(ui.h=vs.h),vs.s===0&&(vs.h=ui.h);let i=gc(ui.h,vs.h,e),s=gc(ui.s,vs.s,e),r=gc(ui.l,vs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new ce;ce.NAMES=yf;var Ts=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fi=new B,Gi=new B,Ac=new B,Vi=new B,Ys=new B,Zs=new B,hu=new B,Tc=new B,Ec=new B,Rc=new B,Cc=new $e,Ic=new $e,Pc=new $e,Zr=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){fi.subVectors(s,e),Gi.subVectors(i,e),Ac.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(Gi),l=fi.dot(Ac),c=Gi.dot(Gi),h=Gi.dot(Ac),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Cc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,i),Pc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Ic,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(t,e,i,s){return fi.subVectors(i,e),Gi.subVectors(t,e),fi.cross(Gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),fi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,i),Zs.subVectors(r,i),Tc.subVectors(t,i);let l=Ys.dot(Tc),c=Zs.dot(Tc);if(l<=0&&c<=0)return e.copy(i);Ec.subVectors(t,s);let h=Ys.dot(Ec),u=Zs.dot(Ec);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ys,a);Rc.subVectors(t,r);let d=Ys.dot(Rc),_=Zs.dot(Rc);if(_>=0&&d<=_)return e.copy(r);let y=d*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(Zs,o);let p=h*_-d*u;if(p<=0&&u-h>=0&&d-_>=0)return hu.subVectors(r,s),o=(u-h)/(u-h+(d-_)),e.copy(s).addScaledVector(hu,o);let m=1/(p+y+f);return a=y*m,o=f*m,e.copy(i).addScaledVector(Ys,a).addScaledVector(Zs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Za.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Za.copy(i.boundingBox)),Za.applyMatrix4(t.matrixWorld),this.union(Za)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ur),Ja.subVectors(this.max,Ur),Js.subVectors(t.a,Ur),$s.subVectors(t.b,Ur),Ks.subVectors(t.c,Ur),!Lc(Hd,Js,$s,Ks,Ja)))return!1;ts.subVectors($s,Js),es.subVectors(Ks,$s),Ms.subVectors(Js,Ks);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Ms.z,Ms.y,ts.z,0,-ts.x,es.z,0,-es.x,Ms.z,0,-Ms.x,-ts.y,ts.x,0,-es.y,es.x,0,-Ms.y,Ms.x,0];return Lc(e,Js,$s,Ks,Ja)?($a.crossVectors(ts,es),e=[$a.x,$a.y,$a.z],Lc(e,Js,$s,Ks,Ja)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new B,new B,new B,new B,new B,new B,new B,new B],di=new B,Za=new Ri,Js=new B,$s=new B,Ks=new B,ts=new B,es=new B,Ms=new B,Ur=new B,Ja=new B,$a=new B,Ss=new B,Hd=[1,0,0,0,1,0,0,0,1];function Lc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ss.fromArray(n,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),h=i.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gn=new B,Ka=new vt,Wd=0,Nn=class extends Ti{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pf,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ka.fromBufferAttribute(this,e),Ka.applyMatrix3(t),this.setXY(e,Ka.x,Ka.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ld(t,this.array)}};var hr=class extends Nn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ur=class extends Nn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Le=class extends Nn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xd=new Ri,Fr=new B,Dc=new B,is=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Xd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Dc)),this.expandByPoint(Fr.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qd=0,ei=new Ge,Nc=new Cn,Qs=new B,Yn=new Ri,Or=new Ri,Si=new B,Qa=new B,ja=new B,yn=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ed(t)?ur:hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ve().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,i){return ei.makeTranslation(t,e,i),this.applyMatrix4(ei),this}scale(t,e,i){return ei.makeScale(t,e,i),this.applyMatrix4(ei),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qa.addVectors(this.boundingBox.min,Yn.min),ja.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Qa),this.boundingBox.expandByPoint(ja)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(Qa.addVectors(Yn.min,Or.min),ja.addVectors(Yn.max,Or.max),Yn.expandByPoint(Qa),Yn.expandByPoint(ja)):(Yn.expandByPoint(Or.min),Yn.expandByPoint(Or.max))}Yn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Si.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Si));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Si.fromBufferAttribute(o,c),l&&(Qs.fromBufferAttribute(t,c),Si.add(Qs)),s=Math.max(s,i.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new B,l[N]=new B;let h=new B,u=new B,f=new B,d=new vt,_=new vt,y=new vt,p=new B,m=new B;function v(N,D,k){c[N]=c[D]=c[k]=1,h.fromBufferAttribute(i,N),u.fromBufferAttribute(i,D),f.fromBufferAttribute(i,k),d.fromBufferAttribute(r,N),_.fromBufferAttribute(r,D),y.fromBufferAttribute(r,k),u.sub(h),f.sub(h),_.sub(d),y.sub(d);let H=1/(_.x*y.y-y.x*_.y);isFinite(H)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(f,-_.y).multiplyScalar(H),m.copy(f).multiplyScalar(_.x).addScaledVector(u,-y.x).multiplyScalar(H),o[N].add(p),o[D].add(p),o[k].add(p),l[N].add(m),l[D].add(m),l[k].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let N=0,D=A.length;N<D;++N){let k=A[N],H=k.start,G=k.count;for(let L=H,Z=Math.min(t.count,H+G);L<Z;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new B,I=new B,w=new B,x=new B;function S(N){w.fromBufferAttribute(s,N),x.copy(w);let D=o[N];b.copy(D),b.sub(w.multiplyScalar(w.dot(D))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),I.crossVectors(x,D);let H=I.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,H)}for(let N=0,D=i.count;N<D;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let _=t.getX(f+0),y=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Si.fromBufferAttribute(t,e),Si.normalize(),t.setXYZ(e,Si.x,Si.y,Si.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,_=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let m=0;m<h;m++)f[_++]=c[d++]}return new Nn(f,h,u)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new B,Yd=new B,Zd=new ve,pi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Uc.subVectors(i,e).cross(Yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zd.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jd=0,qi=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=wr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wi=new B,Fc=new B,to=new B,eo=new B,Jr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fc.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),eo.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(to),o=eo.dot(this.direction),l=-eo.dot(to),c=eo.lengthSq(),h=Math.abs(1-a*a),u,f,d,_;if(h>0)if(u=a*l-o,f=a*o-l,_=r*h,u>=0)if(f>=-_)if(f<=_){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fc).addScaledVector(to,f),d}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);let i=Wi.dot(this.direction),s=Wi.dot(Wi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,_=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=i.x-a.x,v=i.y-a.y,A=i.z-a.z,b=Math.abs(l),I=Math.abs(c),w=Math.abs(h),x,S,N,D,k,H,G,L,Z,K,q,W;if(b>=I&&b>=w?(N=l,H=u,Z=_,W=m,l>=0?(x=c,S=h,D=f,k=d,G=y,L=p,K=v,q=A):(x=h,S=c,D=d,k=f,G=p,L=y,K=A,q=v)):I>=w?(N=c,H=f,Z=y,W=v,c>=0?(x=h,S=l,D=d,k=u,G=p,L=_,K=A,q=m):(x=l,S=h,D=u,k=d,G=_,L=p,K=m,q=A)):(N=h,H=d,Z=p,W=A,h>=0?(x=l,S=c,D=u,k=f,G=_,L=y,K=m,q=v):(x=c,S=l,D=f,k=u,G=y,L=_,K=v,q=m)),N===0)return null;let j=x/N,it=S/N,Mt=1/N,Xt=D-j*H,ye=k-it*H,$=G-j*Z,Ft=L-it*Z,It=K-j*W,qt=q-it*W,Pt=It*Ft-qt*$,kt=Xt*qt-ye*It,ze=$*ye-Ft*Xt;if(s){if(Pt<0||kt<0||ze<0)return null}else if((Pt<0||kt<0||ze<0)&&(Pt>0||kt>0||ze>0))return null;let Vt=Pt+kt+ze;if(Vt===0)return null;let se=Mt*(Pt*H+kt*Z+ze*W);return(Vt>0?se<0:se>0)?null:this.at(se/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ri=class extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uu=new Ge,bs=new Jr,no=new is,fu=new B,io=new B,so=new B,ro=new B,du=new B,pu=new B,mu=new B,ao=new vt,oo=new vt,lo=new vt,Oc=new $e,co=new $e,gu=new B,ho=new B,nn=class extends Cn{constructor(t=new yn,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){co.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Oc.fromBufferAttribute(a[c],e),o?co.addScaledVector(Oc,u):co.addScaledVector(Oc.sub(i),u))}i.add(co)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),no.copy(i.boundingSphere),no.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(no.containsPoint(bs.origin)===!1&&(bs.intersectSphere(no,fu)===null||bs.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(uu.copy(r).invert(),bs.copy(t.ray).applyMatrix4(uu),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){let p=f[_],m=a[p.materialIndex],v=Math.max(p.start,d.start),A=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=v,I=A;b<I;b+=3){let w=o.getX(b),x=o.getX(b+1),S=o.getX(b+2);s=uo(this,m,t,i,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=_,m=y;p<m;p+=3){let v=o.getX(p),A=o.getX(p+1),b=o.getX(p+2);s=uo(this,a,t,i,c,h,u,v,A,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){let p=f[_],m=a[p.materialIndex],v=Math.max(p.start,d.start),A=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=v,I=A;b<I;b+=3){let w=b,x=b+1,S=b+2;s=uo(this,m,t,i,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=_,m=y;p<m;p+=3){let v=p,A=p+1,b=p+2;s=uo(this,a,t,i,c,h,u,v,A,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function $d(n,t,e,i,s,r,a,o){let l;if(t.side===On?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===us,o),l===null)return null;ho.copy(o),ho.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ho);return c<e.near||c>e.far?null:{distance:c,point:ho.clone(),object:n}}function uo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,io),n.getVertexAttribute("position",l,so),n.getVertexAttribute("position",c,ro);let h=$d(n,t,e,i,io,so,ro,gu);if(h){let u=new B;Zr.getBarycoord(gu,io,so,ro,u),s&&(n.getVertexAttribute("uv",o,ao),n.getVertexAttribute("uv",l,oo),n.getVertexAttribute("uv",c,lo),h.uv=new vt().addScaledVector(ao,u.x).addScaledVector(oo,u.y).addScaledVector(lo,u.z)),r&&(n.getVertexAttribute("uv1",o,ao),n.getVertexAttribute("uv1",l,oo),n.getVertexAttribute("uv1",c,lo),h.uv1=new vt().addScaledVector(ao,u.x).addScaledVector(oo,u.y).addScaledVector(lo,u.z)),a&&(n.getVertexAttribute("normal",o,du),n.getVertexAttribute("normal",l,pu),n.getVertexAttribute("normal",c,mu),h.normal=new B().addScaledVector(du,u.x).addScaledVector(pu,u.y).addScaledVector(mu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};Zr.getNormal(io,so,ro,f.normal),h.face=f,h.barycoord=u}return h}var $r=class extends Fn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=cn,h=cn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends Nn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new Ge,_u=new Ge,fo=[],xu=new Ri,Kd=new Ge,Br=new nn,zr=new is,dr=class extends nn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Kd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),xu.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),zr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(i),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),_u.multiplyMatrices(i,js),Br.matrixWorld=_u,Br.raycast(t,fo);for(let a=0,o=fo.length;a<o;a++){let l=fo[a];l.instanceId=r,l.object=this,e.push(l)}fo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(s*this.count),s,this.count,ll,Bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new is,Qd=new vt(.5,.5),po=new B,ss=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],_=r[8],y=r[9],p=r[10],m=r[11],v=r[12],A=r[13],b=r[14],I=r[15];if(s[0].setComponents(c-a,d-h,m-_,I-v).normalize(),s[1].setComponents(c+a,d+h,m+_,I+v).normalize(),s[2].setComponents(c+o,d+u,m+y,I+A).normalize(),s[3].setComponents(c-o,d-u,m-y,I-A).normalize(),i)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,d-f,m-p,I-b).normalize();else if(s[4].setComponents(c-l,d-f,m-p,I-b).normalize(),e===ni)s[5].setComponents(c+l,d+f,m+p,I+b).normalize();else if(e===rr)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=Qd.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(po.x=s.normal.x>0?t.max.x:t.min.x,po.y=s.normal.y>0?t.max.y:t.min.y,po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new Ge,Oo=class n{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ss),i[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Kr=class extends Fn{constructor(t=[],e=Zi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pr=class extends Fn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends Fn{constructor(t,e,i=gi,s,r,a,o=cn,l=cn,c,h=Ai,u=1){if(h!==Ai&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends Yi{constructor(t,e=gi,i=Zi,s,r,a=cn,o=cn,l,c=Ai){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ai=class n extends yn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2));function _(y,p,m,v,A,b,I,w,x,S,N){let D=b/x,k=I/S,H=b/2,G=I/2,L=w/2,Z=x+1,K=S+1,q=0,W=0,j=new B;for(let it=0;it<K;it++){let Mt=it*k-G;for(let Xt=0;Xt<Z;Xt++){let ye=Xt*D-H;j[y]=ye*v,j[p]=Mt*A,j[m]=L,c.push(j.x,j.y,j.z),j[y]=0,j[p]=0,j[m]=w>0?1:-1,h.push(j.x,j.y,j.z),u.push(Xt/x),u.push(1-it/S),q+=1}}for(let it=0;it<S;it++)for(let Mt=0;Mt<x;Mt++){let Xt=f+Mt+Z*it,ye=f+Mt+Z*(it+1),$=f+(Mt+1)+Z*(it+1),Ft=f+(Mt+1)+Z*it;l.push(Xt,ye,Ft),l.push(ye,$,Ft),W+=6}o.addGroup(d,W,N),d+=W,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mr=class n extends yn{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,_=i*2+r,y=s+1,p=new B,m=new B;for(let v=0;v<=_;v++){let A=0,b=0,I=0,w=0;if(v<=i){let N=v/i,D=N*Math.PI/2;b=-h-t*Math.cos(D),I=t*Math.sin(D),w=-t*Math.cos(D),A=N*u}else if(v<=i+r){let N=(v-i)/r;b=-h+N*e,I=t,w=0,A=u+N*f}else{let N=(v-i-r)/i,D=N*Math.PI/2;b=h+t*Math.sin(D),I=t*Math.cos(D),w=t*Math.sin(D),A=u+f+N*u}let x=Math.max(0,Math.min(1,A/d)),S=0;v===0?S=-.5/s:v===_&&(S=.5/s);for(let N=0;N<=s;N++){let D=N/s,k=D*Math.PI*2,H=Math.sin(k),G=Math.cos(k);m.x=-I*G,m.y=b,m.z=I*H,o.push(m.x,m.y,m.z),p.set(-I*G,w,I*H),p.normalize(),l.push(p.x,p.y,p.z),c.push(D+S,x)}if(v>0){let N=(v-1)*y;for(let D=0;D<s;D++){let k=N+D,H=N+D+1,G=v*y+D,L=v*y+D+1;a.push(k,H,G),a.push(H,L,G)}}}this.setIndex(a),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ta=class n extends yn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ci=class n extends yn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],_=0,y=[],p=i/2,m=0;v(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(d,2));function v(){let b=new B,I=new B,w=0,x=(e-t)/i;for(let S=0;S<=r;S++){let N=[],D=S/r,k=D*(e-t)+t;for(let H=0;H<=s;H++){let G=H/s,L=G*l+o,Z=Math.sin(L),K=Math.cos(L);I.x=k*Z,I.y=-D*i+p,I.z=k*K,u.push(I.x,I.y,I.z),b.set(Z,x,K).normalize(),f.push(b.x,b.y,b.z),d.push(G,1-D),N.push(_++)}y.push(N)}for(let S=0;S<s;S++)for(let N=0;N<r;N++){let D=y[N][S],k=y[N+1][S],H=y[N+1][S+1],G=y[N][S+1];(t>0||N!==0)&&(h.push(D,k,G),w+=3),(e>0||N!==r-1)&&(h.push(k,H,G),w+=3)}c.addGroup(m,w,0),m+=w}function A(b){let I=_,w=new vt,x=new B,S=0,N=b===!0?t:e,D=b===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,p*D,0),f.push(0,D,0),d.push(.5,.5),_++;let k=_;for(let H=0;H<=s;H++){let L=H/s*l+o,Z=Math.cos(L),K=Math.sin(L);x.x=N*K,x.y=p*D,x.z=N*Z,u.push(x.x,x.y,x.z),f.push(0,D,0),w.x=Z*.5+.5,w.y=K*.5*D+.5,d.push(w.x,w.y),_++}for(let H=0;H<s;H++){let G=I+H,L=k+H;b===!0?h.push(L,L+1,G):h.push(L+1,L,G),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gr=class n extends Ci{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new Ge;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends Jn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bo=class extends _r{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var vu=new B,Mu=new B,Bc=new Eh,zc=new Eh,kc=new Eh,Es=class extends Jn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Mu.subVectors(s[0],s[1]).add(s[0]),c=Mu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),_<1e-4&&(_=y),p<1e-4&&(p=y),Bc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,y,p),zc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,y,p),kc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,y,p)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),zc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),kc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Bc.calc(l),zc.calc(l),kc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Su(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function jd(n,t){let e=1-n;return e*e*t}function tp(n,t){return 2*(1-n)*n*t}function ep(n,t){return n*n*t}function Gr(n,t,e,i){return jd(n,t)+tp(n,e)+ep(n,i)}function np(n,t){let e=1-n;return e*e*e*t}function ip(n,t){let e=1-n;return 3*e*e*n*t}function sp(n,t){return 3*(1-n)*n*n*t}function rp(n,t){return n*n*n*t}function Vr(n,t,e,i,s){return np(n,t)+ip(n,e)+sp(n,i)+rp(n,s)}var ea=class extends Jn{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends Jn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y),Vr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},na=class extends Jn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends Jn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Jn{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Jn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y),Gr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Su(o,l.x,c.x,h.x,u.x),Su(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Go=Object.freeze({__proto__:null,ArcCurve:Bo,CatmullRomCurve3:Es,CubicBezierCurve:ea,CubicBezierCurve3:zo,EllipseCurve:_r,LineCurve:na,LineCurve3:ko,QuadraticBezierCurve:ia,QuadraticBezierCurve3:sa,SplineCurve:Rs}),Vo=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Go[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ra=class extends Vo{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new na(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ia(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new ea(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Rs(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new _r(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cs=class extends ra{constructor(t){super(t),this.uuid=Tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ra().fromJSON(s))}return this}};function ap(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=vf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=up(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=n[f],_=n[f+1];d<o&&(o=d),_<l&&(l=_),d>h&&(h=d),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return aa(r,a,e,o,l,c,0),a}function vf(n,t,e,i,s){let r;if(s===Sp(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=bu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=bu(a/i|0,n[a],n[a+1],r);return r&&xr(r,r.next)&&(la(r),r=r.next),r}function Is(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(xr(e,e.next)||ln(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function aa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&gp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?lp(n,i,s,r):op(n)){t.push(l.i,n.i,c.i),la(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=cp(Is(n),t),aa(n,t,e,i,s,r,2)):a===2&&hp(n,t,e,i,s,r):aa(Is(n),t,e,i,s,r,1);break}}}function op(n){let t=n.prev,e=n,i=n.next;if(ln(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),_=i.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=d&&kr(s,o,r,l,a,c,_.x,_.y)&&ln(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function lp(n,t,e,i){let s=n.prev,r=n,a=n.next;if(ln(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),_=Math.min(h,u,f),y=Math.max(o,l,c),p=Math.max(h,u,f),m=qc(d,_,t,e,i),v=qc(y,p,t,e,i),A=n.prevZ,b=n.nextZ;for(;A&&A.z>=m&&b&&b.z<=v;){if(A.x>=d&&A.x<=y&&A.y>=_&&A.y<=p&&A!==s&&A!==a&&kr(o,h,l,u,c,f,A.x,A.y)&&ln(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=d&&b.x<=y&&b.y>=_&&b.y<=p&&b!==s&&b!==a&&kr(o,h,l,u,c,f,b.x,b.y)&&ln(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=m;){if(A.x>=d&&A.x<=y&&A.y>=_&&A.y<=p&&A!==s&&A!==a&&kr(o,h,l,u,c,f,A.x,A.y)&&ln(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=v;){if(b.x>=d&&b.x<=y&&b.y>=_&&b.y<=p&&b!==s&&b!==a&&kr(o,h,l,u,c,f,b.x,b.y)&&ln(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function cp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!xr(i,s)&&Sf(i,e,e.next,s)&&oa(i,s)&&oa(s,i)&&(t.push(i.i,e.i,s.i),la(e),la(e.next),e=n=s),e=e.next}while(e!==n);return Is(e)}function hp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yp(a,o)){let l=bf(a,o);a=Is(a,a.next),l=Is(l,l.next),aa(a,t,e,i,s,r,0),aa(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function up(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=vf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(xp(c))}s.sort(fp);for(let r=0;r<s.length;r++)e=dp(s[r],e);return e}function fp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function dp(n,t){let e=pp(n,t);if(!e)return t;let i=bf(e,n);return Is(i,i.next),Is(e,e.next)}function pp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(xr(n,e))return e;do{if(xr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Mf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);oa(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&mp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function mp(n,t){return ln(n.prev,n,t.prev)<0&&ln(t.next,n,n.next)<0}function gp(n,t,e,i){let s=n;do s.z===0&&(s.z=qc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_p(s)}function _p(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function qc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function xp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function kr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Mf(n,t,e,i,s,r,a,o)}function yp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!vp(n,t)&&(oa(n,t)&&oa(t,n)&&Mp(n,t)&&(ln(n.prev,n,t.prev)||ln(n,t.prev,t))||xr(n,t)&&ln(n.prev,n,n.next)>0&&ln(t.prev,t,t.next)>0)}function ln(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function xr(n,t){return n.x===t.x&&n.y===t.y}function Sf(n,t,e,i){let s=go(ln(n,t,e)),r=go(ln(n,t,i)),a=go(ln(e,i,n)),o=go(ln(e,i,t));return!!(s!==r&&a!==o||s===0&&mo(n,e,t)||r===0&&mo(n,i,t)||a===0&&mo(e,n,i)||o===0&&mo(e,t,i))}function mo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function go(n){return n>0?1:n<0?-1:0}function vp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Sf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function oa(n,t){return ln(n.prev,n,n.next)<0?ln(n,t,n.next)>=0&&ln(n,n.prev,t)>=0:ln(n,t,n.prev)<0||ln(n,n.next,t)<0}function Mp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function bf(n,t){let e=Yc(n.i,n.x,n.y),i=Yc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function bu(n,t,e,i){let s=Yc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function la(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sp(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Zc=class{static triangulate(t,e,i=2){return ap(t,e,i)}},As=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];wu(t),Au(i,t);let a=t.length;e.forEach(wu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Au(i,e[l]);let o=Zc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Au(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var yr=class n extends yn{constructor(t=new Cs([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:bp,A,b=!1,I,w,x,S;if(m){A=m.getSpacedPoints(h),b=!0,f=!1;let lt=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(h,lt),w=new B,x=new B,S=new B}f||(p=0,d=0,_=0,y=0);let N=o.extractPoints(c),D=N.shape,k=N.holes;!As.isClockWise(D)&&(D=D.reverse());for(let lt=0,Lt=k.length;lt<Lt;lt++){let _t=k[lt];As.isClockWise(_t)&&(k[lt]=_t.reverse())}function G(lt){let _t=10000000000000001e-36,Yt=lt[0];for(let At=1;At<=lt.length;At++){let fe=At%lt.length,jt=lt[fe],Me=jt.x-Yt.x,Ee=jt.y-Yt.y,Ne=Me*Me+Ee*Ee,z=Math.max(Math.abs(jt.x),Math.abs(jt.y),Math.abs(Yt.x),Math.abs(Yt.y)),un=_t*z*z;if(Ne<=un){lt.splice(fe,1),At--;continue}Yt=jt}}G(D),k.forEach(G);let L=k.length,Z=D;for(let lt=0;lt<L;lt++){let Lt=k[lt];D=D.concat(Lt)}function K(lt,Lt,_t){return Lt||ue("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(Lt,_t)}let q=D.length;function W(lt,Lt,_t){let Yt,At,fe,jt=lt.x-Lt.x,Me=lt.y-Lt.y,Ee=_t.x-lt.x,Ne=_t.y-lt.y,z=jt*jt+Me*Me,un=jt*Ne-Me*Ee;if(Math.abs(un)>Number.EPSILON){let de=Math.sqrt(z),ke=Math.sqrt(Ee*Ee+Ne*Ne),Et=Lt.x-Me/de,We=Lt.y+jt/de,ne=_t.x-Ne/ke,te=_t.y+Ee/ke,P=((ne-Et)*Ne-(te-We)*Ee)/(jt*Ne-Me*Ee);Yt=Et+jt*P-lt.x,At=We+Me*P-lt.y;let M=Yt*Yt+At*At;if(M<=2)return new vt(Yt,At);fe=Math.sqrt(M/2)}else{let de=!1;jt>Number.EPSILON?Ee>Number.EPSILON&&(de=!0):jt<-Number.EPSILON?Ee<-Number.EPSILON&&(de=!0):Math.sign(Me)===Math.sign(Ne)&&(de=!0),de?(Yt=-Me,At=jt,fe=Math.sqrt(z)):(Yt=jt,At=Me,fe=Math.sqrt(z/2))}return new vt(Yt/fe,At/fe)}let j=[];for(let lt=0,Lt=Z.length,_t=Lt-1,Yt=lt+1;lt<Lt;lt++,_t++,Yt++)_t===Lt&&(_t=0),Yt===Lt&&(Yt=0),j[lt]=W(Z[lt],Z[_t],Z[Yt]);let it=[],Mt,Xt=j.concat();for(let lt=0,Lt=L;lt<Lt;lt++){let _t=k[lt];Mt=[];for(let Yt=0,At=_t.length,fe=At-1,jt=Yt+1;Yt<At;Yt++,fe++,jt++)fe===At&&(fe=0),jt===At&&(jt=0),Mt[Yt]=W(_t[Yt],_t[fe],_t[jt]);it.push(Mt),Xt=Xt.concat(Mt)}let ye;if(p===0)ye=As.triangulateShape(Z,k);else{let lt=[],Lt=[];for(let _t=0;_t<p;_t++){let Yt=_t/p,At=d*Math.cos(Yt*Math.PI/2),fe=_*Math.sin(Yt*Math.PI/2)+y;for(let jt=0,Me=Z.length;jt<Me;jt++){let Ee=K(Z[jt],j[jt],fe);kt(Ee.x,Ee.y,-At),Yt===0&&lt.push(Ee)}for(let jt=0,Me=L;jt<Me;jt++){let Ee=k[jt];Mt=it[jt];let Ne=[];for(let z=0,un=Ee.length;z<un;z++){let de=K(Ee[z],Mt[z],fe);kt(de.x,de.y,-At),Yt===0&&Ne.push(de)}Yt===0&&Lt.push(Ne)}}ye=As.triangulateShape(lt,Lt)}let $=ye.length,Ft=_+y;for(let lt=0;lt<q;lt++){let Lt=f?K(D[lt],Xt[lt],Ft):D[lt];b?(x.copy(I.normals[0]).multiplyScalar(Lt.x),w.copy(I.binormals[0]).multiplyScalar(Lt.y),S.copy(A[0]).add(x).add(w),kt(S.x,S.y,S.z)):kt(Lt.x,Lt.y,0)}for(let lt=1;lt<=h;lt++)for(let Lt=0;Lt<q;Lt++){let _t=f?K(D[Lt],Xt[Lt],Ft):D[Lt];b?(x.copy(I.normals[lt]).multiplyScalar(_t.x),w.copy(I.binormals[lt]).multiplyScalar(_t.y),S.copy(A[lt]).add(x).add(w),kt(S.x,S.y,S.z)):kt(_t.x,_t.y,u/h*lt)}for(let lt=p-1;lt>=0;lt--){let Lt=lt/p,_t=d*Math.cos(Lt*Math.PI/2),Yt=_*Math.sin(Lt*Math.PI/2)+y;for(let At=0,fe=Z.length;At<fe;At++){let jt=K(Z[At],j[At],Yt);kt(jt.x,jt.y,u+_t)}for(let At=0,fe=k.length;At<fe;At++){let jt=k[At];Mt=it[At];for(let Me=0,Ee=jt.length;Me<Ee;Me++){let Ne=K(jt[Me],Mt[Me],Yt);b?kt(Ne.x,Ne.y+A[h-1].y,A[h-1].x+_t):kt(Ne.x,Ne.y,u+_t)}}}It(),qt();function It(){let lt=s.length/3;if(f){let Lt=0,_t=q*Lt;for(let Yt=0;Yt<$;Yt++){let At=ye[Yt];ze(At[2]+_t,At[1]+_t,At[0]+_t)}Lt=h+p*2,_t=q*Lt;for(let Yt=0;Yt<$;Yt++){let At=ye[Yt];ze(At[0]+_t,At[1]+_t,At[2]+_t)}}else{for(let Lt=0;Lt<$;Lt++){let _t=ye[Lt];ze(_t[2],_t[1],_t[0])}for(let Lt=0;Lt<$;Lt++){let _t=ye[Lt];ze(_t[0]+q*h,_t[1]+q*h,_t[2]+q*h)}}i.addGroup(lt,s.length/3-lt,0)}function qt(){let lt=s.length/3,Lt=0;Pt(Z,Lt),Lt+=Z.length;for(let _t=0,Yt=k.length;_t<Yt;_t++){let At=k[_t];Pt(At,Lt),Lt+=At.length}i.addGroup(lt,s.length/3-lt,1)}function Pt(lt,Lt){let _t=lt.length;for(;--_t>=0;){let Yt=_t,At=_t-1;At<0&&(At=lt.length-1);for(let fe=0,jt=h+p*2;fe<jt;fe++){let Me=q*fe,Ee=q*(fe+1),Ne=Lt+Yt+Me,z=Lt+At+Me,un=Lt+At+Ee,de=Lt+Yt+Ee;Vt(Ne,z,un,de)}}}function kt(lt,Lt,_t){l.push(lt),l.push(Lt),l.push(_t)}function ze(lt,Lt,_t){se(lt),se(Lt),se(_t);let Yt=s.length/3,At=v.generateTopUV(i,s,Yt-3,Yt-2,Yt-1);Ie(At[0]),Ie(At[1]),Ie(At[2])}function Vt(lt,Lt,_t,Yt){se(lt),se(Lt),se(Yt),se(Lt),se(_t),se(Yt);let At=s.length/3,fe=v.generateSideWallUV(i,s,At-6,At-3,At-2,At-1);Ie(fe[0]),Ie(fe[1]),Ie(fe[3]),Ie(fe[1]),Ie(fe[2]),Ie(fe[3])}function se(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function Ie(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return wp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Go[s.type]().fromJSON(s)),new n(i,t.options)}},bp={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],_=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-u),new vt(f,1-_),new vt(y,1-m)]:[new vt(o,1-l),new vt(h,1-u),new vt(d,1-_),new vt(p,1-m)]}};function wp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ca=class n extends yn{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new B,f=new vt,d=new B,_=new B,y=new B,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(_)}for(let v=0;v<=e;v++){let A=i+v*h*s,b=Math.sin(A),I=Math.cos(A);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*b,u.y=t[w].y,u.z=t[w].x*I,a.push(u.x,u.y,u.z),f.x=v/e,f.y=w/(t.length-1),o.push(f.x,f.y);let x=l[3*w+0]*b,S=l[3*w+1],N=l[3*w+0]*I;c.push(x,S,N)}}for(let v=0;v<e;v++)for(let A=0;A<t.length-1;A++){let b=A+v*t.length,I=b,w=b+t.length,x=b+t.length+1,S=b+1;r.push(I,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var rs=class n extends yn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],_=[],y=[],p=[];for(let m=0;m<h;m++){let v=m*f-a;for(let A=0;A<c;A++){let b=A*u-r;_.push(b,-v,0),y.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let A=v+c*m,b=v+c*(m+1),I=v+1+c*(m+1),w=v+1+c*m;d.push(A,b,w),d.push(b,I,w)}this.setIndex(d),this.setAttribute("position",new Le(_,3)),this.setAttribute("normal",new Le(y,3)),this.setAttribute("uv",new Le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},as=class n extends yn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new B,_=new vt;for(let y=0;y<=s;y++){for(let p=0;p<=i;p++){let m=r+p/i*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,h.push(_.x,_.y)}u+=f}for(let y=0;y<s;y++){let p=y*(i+1);for(let m=0;m<i;m++){let v=m+p,A=v,b=v+i+1,I=v+i+2,w=v+1;o.push(A,b,w),o.push(b,I,w)}}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var os=class n extends yn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,f=new B,d=[],_=[],y=[],p=[];for(let m=0;m<=i;m++){let v=[],A=m/i,b=a+A*o,I=t*Math.cos(b),w=Math.sqrt(t*t-I*I),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let N=S/e,D=s+N*r;u.x=-w*Math.cos(D),u.y=I,u.z=w*Math.sin(D),_.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),p.push(N+x,1-A),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let A=h[m][v+1],b=h[m][v],I=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&d.push(A,b,w),(m!==i-1||l<Math.PI)&&d.push(b,I,w)}this.setIndex(d),this.setAttribute("position",new Le(_,3)),this.setAttribute("normal",new Le(y,3)),this.setAttribute("uv",new Le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ha=class n extends yn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new B,d=new B,_=new B;for(let y=0;y<=i;y++){let p=a+y/i*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),_.subVectors(d,f).normalize(),h.push(_.x,_.y,_.z),u.push(m/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,A=(s+1)*(y-1)+p,b=(s+1)*y+p;l.push(m,v,b),l.push(v,A,b)}this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var vr=class n extends yn{constructor(t=new sa(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new vt,h=new B,u=[],f=[],d=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(d,2));function y(){for(let A=0;A<e;A++)p(A);p(r===!1?e:0),v(),m()}function p(A){h=t.getPointAt(A/e,h);let b=a.normals[A],I=a.binormals[A];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),N=-Math.cos(x);l.x=N*b.x+S*I.x,l.y=N*b.y+S*I.y,l.z=N*b.z+S*I.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let b=1;b<=s;b++){let I=(s+1)*(A-1)+(b-1),w=(s+1)*A+(b-1),x=(s+1)*A+b,S=(s+1)*(A-1)+b;_.push(I,w,S),_.push(w,x,S)}}function v(){for(let A=0;A<=e;A++)for(let b=0;b<=s;b++)c.x=A/e,c.y=b/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Tu(s))s.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function In(n){let t={};for(let e=0;e<n.length;e++){let i=zs(n[e]);for(let s in i)t[s]=i[s]}return t}function Tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ap(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var wf={clone:zs,merge:In},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ce().setHex(s.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ho=class extends Ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ps=class extends qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ua=class extends Ps{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var mi=class extends qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=il,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wo=class extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xo=class extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function _o(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ls=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends ls{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=t,o=2*e-i;break;case Xc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:a=t,l=2*i-e;break;case Xc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(i-e)/(s-e),y=_*_,p=y*_,m=-f*p+2*f*y-f*_,v=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*_+1,A=(-1-d)*p+(1.5+d)*y+.5*_,b=d*p-d*y;for(let I=0;I!==o;++I)r[I]=m*a[h+I]+v*a[c+I]+A*a[l+I]+b*a[u+I];return r}},Yo=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Zo=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jo=class extends ls{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(i-e)/(s-e),y=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*_;return r}let f=o*2,d=t-1;for(let _=0;_!==o;++_){let y=a[c+_],p=a[l+_],m=d*f+_*2,v=u[m],A=u[m+1],b=t*f+_*2,I=h[b],w=h[b+1],x=Cp(i,e,v,I,s);r[_]=Af(x,y,A,w,p)}return r}};function Af(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Rp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Cp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Af(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Rp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),_o(t.settings)&&(i.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case Mo:e=this.InterpolantFactoryMethodSmooth;break;case Vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return me("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return Mo;case this.InterpolantFactoryMethodBezier:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;_o(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;_o(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ue("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Cd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Mo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let _=0;_!==i;++_){let y=e[u+_];if(y!==e[f+_]||y!==e[d+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ru(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Lo;var cs=class extends $n{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Hr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};$o.prototype.ValueTypeName="color";var Ko=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};Ko.prototype.ValueTypeName="number";var Qo=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)si.slerpFlat(r,0,a,c-o,a,c,l);return r}},fa=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends $n{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Hr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};jo.prototype.ValueTypeName="vector";var tl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],_=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tf=new tl,el=class{constructor(t){this.manager=t!==void 0?t:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=class extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ls=class extends Mr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gc=new Ge,Cu=new B,Iu=new B,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xo=new B,yo=new si,bi=new B,pa=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xo,yo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,yo,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(xo,yo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,yo,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ns=new B,Pu=new vt,Lu=new vt,xn=class extends pa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Lu),e.subVectors(Lu,Pu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jc=class extends da{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},ma=class extends Mr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ga=class extends pa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$c=class extends da{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends Mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var er=-90,nr=1,Sr=class extends Cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new xn(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new xn(er,nr,t,e);a.layers=this.layers,this.add(a);let o=new xn(er,nr,t,e);o.layers=this.layers,this.add(o);let l=new xn(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new xn(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},nl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ch="\\[\\]\\.:\\/",Ip=new RegExp("["+Ch+"]","g"),Ih="[^"+Ch+"]",Pp="[^"+Ch.replace("\\.","")+"]",Lp=/((?:WC+[\/:])*)/.source.replace("WC",Ih),Dp=/(WCOD+)?/.source.replace("WCOD",Pp),Np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),Up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),Fp=new RegExp("^"+Lp+Dp+Np+Up+"$"),Op=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"],Kc=class{constructor(t,e,i){let s=i||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ip,"")}static parseTrackName(t){let e=Fp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Op.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(i)||vo.includes(e.objectIndex)||vo.includes(s)||vo.includes(r)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=Kc;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qx=new Float32Array(1);var Du=new Ge,_a=class{constructor(t,e,i=0,s=1/0){this.ray=new Jr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ue("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Du.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Du),this}intersectObject(t,e=!0,i=[]){return Qc(t,this,i,e),i.sort(Nu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Qc(t[s],this,i,e);return i.sort(Nu),i}};function Nu(n,t){return n.distance-t.distance}function Qc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Qc(r[a],t,e,!0)}}var jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Ph(n,t,e,i){let s=Bp(i);switch(e){case yh:return n*t;case ll:return n*t/s.components*s.byteLength;case cl:return n*t/s.components*s.byteLength;case ds:return n*t*2/s.components*s.byteLength;case hl:return n*t*2/s.components*s.byteLength;case vh:return n*t*3/s.components*s.byteLength;case xi:return n*t*4/s.components*s.byteLength;case ul:return n*t*4/s.components*s.byteLength;case va:case Ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:case ml:return Math.max(n,16)*Math.max(t,8)/4;case fl:case pl:return Math.max(n,8)*Math.max(t,8)/2;case gl:case _l:case yl:case vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xl:case wa:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fl:case Ol:case Bl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zl:case kl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Aa:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bp(n){switch(n){case Gn:case mh:return{byteLength:1,components:1};case Ar:case gh:case _i:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case gi:case rl:case Bn:return{byteLength:4,components:1};case _h:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function qp(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=n.HALF_FLOAT;else if(h instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let _=1;_<f.length;_++){let y=f[d],p=f[_];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++d,f[d]=p)}f.length=d+1;for(let _=0,y=f.length;_<y;_++){let p=f[_];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zp=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gm=`#define PI 3.141592653589793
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
} // validated`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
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
}`,Nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bm=`#ifdef USE_ANISOTROPY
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
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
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
#endif`,Wm=`uniform sampler2D dfgLUT;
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
}`,Xm=`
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n0=`#if defined( USE_POINTS_UV )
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
#endif`,i0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a0=`#if defined( USE_MORPHCOLORS )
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
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m0=`#ifdef USE_NORMALMAP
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
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P0=`float getShadowMask() {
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
}`,L0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`uniform float backgroundBlurriness;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
}`,ag=`#include <common>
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
}`,fg=`#define NORMAL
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
}`,_g=`#define STANDARD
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
}`,yg=`#define TOON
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,Ce={alphahash_fragment:Yp,alphahash_pars_fragment:Zp,alphamap_fragment:Jp,alphamap_pars_fragment:$p,alphatest_fragment:Kp,alphatest_pars_fragment:Qp,aomap_fragment:jp,aomap_pars_fragment:tm,batching_pars_vertex:em,batching_vertex:nm,begin_vertex:im,beginnormal_vertex:sm,bsdfs:rm,iridescence_fragment:am,bumpmap_pars_fragment:om,clipping_planes_fragment:lm,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:hm,clipping_planes_vertex:um,color_fragment:fm,color_pars_fragment:dm,color_pars_vertex:pm,color_vertex:mm,common:gm,defaultnormal_vertex:_m,displacementmap_pars_vertex:xm,displacementmap_vertex:ym,emissivemap_fragment:vm,emissivemap_pars_fragment:Mm,colorspace_fragment:Sm,colorspace_pars_fragment:bm,envmap_fragment:wm,envmap_common_pars_fragment:Am,envmap_pars_fragment:Tm,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Bm,envmap_vertex:Rm,fog_vertex:Cm,fog_pars_vertex:Im,fog_fragment:Pm,fog_pars_fragment:Lm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Fm,lights_pars_begin:Om,lights_toon_fragment:zm,lights_toon_pars_fragment:km,lights_phong_fragment:Gm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:Ym,lightprobes_pars_fragment:Zm,logdepthbuf_fragment:Jm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:Qm,map_fragment:jm,map_pars_fragment:t0,map_particle_fragment:e0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:s0,morphinstance_vertex:r0,morphcolor_vertex:a0,morphnormal_vertex:o0,morphtarget_pars_vertex:l0,morphtarget_vertex:c0,normal_fragment_begin:h0,normal_fragment_maps:u0,normal_pars_fragment:f0,normal_pars_vertex:d0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:y0,opaque_fragment:v0,packing:M0,premultiplied_alpha_fragment:S0,project_vertex:b0,dithering_fragment:w0,dithering_pars_fragment:A0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:E0,shadowmap_pars_fragment:R0,shadowmap_pars_vertex:C0,shadowmap_vertex:I0,shadowmask_pars_fragment:P0,skinbase_vertex:L0,skinning_pars_vertex:D0,skinning_vertex:N0,skinnormal_vertex:U0,specularmap_fragment:F0,specularmap_pars_fragment:O0,tonemapping_fragment:B0,tonemapping_pars_fragment:z0,transmission_fragment:k0,transmission_pars_fragment:G0,uv_pars_fragment:V0,uv_pars_vertex:H0,uv_vertex:W0,worldpos_vertex:X0,background_vert:q0,background_frag:Y0,backgroundCube_vert:Z0,backgroundCube_frag:J0,cube_vert:$0,cube_frag:K0,depth_vert:Q0,depth_frag:j0,distance_vert:tg,distance_frag:eg,equirect_vert:ng,equirect_frag:ig,linedashed_vert:sg,linedashed_frag:rg,meshbasic_vert:ag,meshbasic_frag:og,meshlambert_vert:lg,meshlambert_frag:cg,meshmatcap_vert:hg,meshmatcap_frag:ug,meshnormal_vert:fg,meshnormal_frag:dg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:_g,meshtoon_vert:xg,meshtoon_frag:yg,points_vert:vg,points_frag:Mg,shadow_vert:Sg,shadow_frag:bg,sprite_vert:wg,sprite_frag:Ag},Ca=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:Us});r.uniforms.tEquirect.value=e;let a=new nn(s,r),o=e.minFilter;return e.minFilter===Os&&(e.minFilter=Un),new Sr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new nn(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Zi||t.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ef(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ql(n,t,e){return new Ca(n,{minFilter:Os,generateMipmaps:t,type:_i,colorSpace:Wr,depthBuffer:e})}function Rr(n,t,e){return new Ii({name:n,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:On,blending:Us,depthTest:!1,depthWrite:!1})}function Ef(n){return Rr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rf(n){return Rr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tg=256,Cf=256,Eg=512,Nh=class{constructor(t){this._cubeMapGenerator=new Xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vl(6/r),16),Tg),o=Math.min(2*a,Cf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ql(a,!1,!1),i.texture.minFilter=Un);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Rg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Zi||t.mapping===fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Vl(s),Cf),Eg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Rg(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ht={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Ni={basic:{uniforms:In([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:In([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:In([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:In([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:In([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:In([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:In([Ht.points,Ht.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:In([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:In([Ht.common,Ht.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:In([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:In([Ht.sprite,Ht.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:In([Ht.common,Ht.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:In([Ht.lights,Ht.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};Ni.physical={uniforms:In([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var Hl={r:0,b:0,g:0},Cg=new Ge,Jf=new ve;Jf.set(-1,0,0,0,1,0,0,0,1);function Ig(n,t,e,i,s,r){let a=new ce(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,_=null;function y(I){let w=I.isScene===!0?I.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Zi||x===fs||x===xa||x===ya)&&I.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(I):w=t.get(w)}return w}function p(I){let w=I.background,x=d.get(I);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(I,x));let S=I.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let N=w.image;if(!(N&&(w.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;_===null&&(_=new Nh(n)),x.renderTarget=_.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(I){let w=!1,x=y(I);x===null?A(a,o):x&&x.isColor&&(A(x,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(I,w){let x=y(w);x&&x.isCubeTexture?(c===void 0&&(c=new nn(new ai(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:zs(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,N,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=Fe.getTransfer(x.colorSpace)!==He,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new nn(new rs(2,2),new Ii({name:"BackgroundMaterial",uniforms:zs(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(x.colorSpace)!==He,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function A(I,w){I.getRGB(Hl,Rh(n)),e.buffers.color.setClear(Hl.r,Hl.g,Hl.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(I,w=1){a.set(I),o=w,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,A(a,o)},render:m,addToRenderList:v,dispose:b}}function Pg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(k,H,G,L,Z){let K=!1,q=u(k,L,G,H);r!==q&&(r=q,c(r.object)),K=d(k,L,G,Z),K&&_(k,L,G,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,b(k,H,G,L),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function h(k){return n.deleteVertexArray(k)}function u(k,H,G,L){let Z=L.wireframe===!0,K=i[H.id];K===void 0&&(K={},i[H.id]=K);let q=k.isInstancedMesh===!0?k.id:0,W=K[q];W===void 0&&(W={},K[q]=W);let j=W[G.id];j===void 0&&(j={},W[G.id]=j);let it=j[Z];return it===void 0&&(it=f(l()),j[Z]=it),it}function f(k){let H=[],G=[],L=[];for(let Z=0;Z<e;Z++)H[Z]=0,G[Z]=0,L[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:G,attributeDivisors:L,object:k,attributes:{},index:null}}function d(k,H,G,L){let Z=r.attributes,K=H.attributes,q=0,W=G.getAttributes();for(let j in W)if(W[j].location>=0){let Mt=Z[j],Xt=K[j];if(Xt===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(Xt=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(Xt=k.instanceColor)),Mt===void 0||Mt.attribute!==Xt||Xt&&Mt.data!==Xt.data)return!0;q++}return r.attributesNum!==q||r.index!==L}function _(k,H,G,L){let Z={},K=H.attributes,q=0,W=G.getAttributes();for(let j in W)if(W[j].location>=0){let Mt=K[j];Mt===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(Mt=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(Mt=k.instanceColor));let Xt={};Xt.attribute=Mt,Mt&&Mt.data&&(Xt.data=Mt.data),Z[j]=Xt,q++}r.attributes=Z,r.attributesNum=q,r.index=L}function y(){let k=r.newAttributes;for(let H=0,G=k.length;H<G;H++)k[H]=0}function p(k){m(k,0)}function m(k,H){let G=r.newAttributes,L=r.enabledAttributes,Z=r.attributeDivisors;G[k]=1,L[k]===0&&(n.enableVertexAttribArray(k),L[k]=1),Z[k]!==H&&(n.vertexAttribDivisor(k,H),Z[k]=H)}function v(){let k=r.newAttributes,H=r.enabledAttributes;for(let G=0,L=H.length;G<L;G++)H[G]!==k[G]&&(n.disableVertexAttribArray(G),H[G]=0)}function A(k,H,G,L,Z,K,q){q===!0?n.vertexAttribIPointer(k,H,G,Z,K):n.vertexAttribPointer(k,H,G,L,Z,K)}function b(k,H,G,L){y();let Z=L.attributes,K=G.getAttributes(),q=H.defaultAttributeValues;for(let W in K){let j=K[W];if(j.location>=0){let it=Z[W];if(it===void 0&&(W==="instanceMatrix"&&k.instanceMatrix&&(it=k.instanceMatrix),W==="instanceColor"&&k.instanceColor&&(it=k.instanceColor)),it!==void 0){let Mt=it.normalized,Xt=it.itemSize,ye=t.get(it);if(ye===void 0)continue;let $=ye.buffer,Ft=ye.type,It=ye.bytesPerElement,qt=Ft===n.INT||Ft===n.UNSIGNED_INT||it.gpuType===rl;if(it.isInterleavedBufferAttribute){let Pt=it.data,kt=Pt.isInterleavedBuffer===!0?Pt.stride:Pt.itemSize,ze=it.offset;if(Pt.isInstancedInterleavedBuffer||Pt.isInstancedBufferAttribute){for(let Vt=0;Vt<j.locationSize;Vt++)m(j.location+Vt,Pt.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let Vt=0;Vt<j.locationSize;Vt++)p(j.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Vt=0;Vt<j.locationSize;Vt++)A(j.location+Vt,Xt/j.locationSize,Ft,Mt,kt*It,(ze+Xt/j.locationSize*Vt)*It,qt)}else{if(it.isInstancedBufferAttribute){for(let Pt=0;Pt<j.locationSize;Pt++)m(j.location+Pt,it.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Pt=0;Pt<j.locationSize;Pt++)p(j.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Pt=0;Pt<j.locationSize;Pt++)A(j.location+Pt,Xt/j.locationSize,Ft,Mt,Xt*It,Xt/j.locationSize*Pt*It,qt)}}else if(q!==void 0){let Mt=q[W];if(Mt!==void 0)switch(Mt.length){case 2:n.vertexAttrib2fv(j.location,Mt);break;case 3:n.vertexAttrib3fv(j.location,Mt);break;case 4:n.vertexAttrib4fv(j.location,Mt);break;default:n.vertexAttrib1fv(j.location,Mt)}}}}v()}function I(){N();for(let k in i){let H=i[k];for(let G in H){let L=H[G];for(let Z in L){let K=L[Z];for(let q in K)h(K[q].object),delete K[q];delete L[Z]}}delete i[k]}}function w(k){if(i[k.id]===void 0)return;let H=i[k.id];for(let G in H){let L=H[G];for(let Z in L){let K=L[Z];for(let q in K)h(K[q].object),delete K[q];delete L[Z]}}delete i[k.id]}function x(k){for(let H in i){let G=i[H];for(let L in G){let Z=G[L];if(Z[k.id]===void 0)continue;let K=Z[k.id];for(let q in K)h(K[q].object),delete K[q];delete Z[k.id]}}}function S(k){for(let H in i){let G=i[H],L=k.isInstancedMesh===!0?k.id:0,Z=G[L];if(Z!==void 0){for(let K in Z){let q=Z[K];for(let W in q)h(q[W].object),delete q[W];delete Z[K]}delete G[L],Object.keys(G).length===0&&delete i[H]}}}function N(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function Lg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==xi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==Bn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:b,maxSamples:I,samples:w}}function Ng(n){let t=this,e=null,i=0,s=!1,r=!1,a=new pi,o=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let _=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,A=v*4,b=m.clippingState||null;l.value=b,b=h(_,f,A,d);for(let I=0;I!==A;++I)b[I]=e[I];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,_){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let m=d+y*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,b=d;A!==y;++A,b+=4)a.copy(u[A]).applyMatrix4(v,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var If=256,Ug=3,Fg=20,$f=256,Kf=16,Og=3,Bg=new B,zg=new ce,Yl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Bg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(zg));let p=new Sr(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(If,Vl(t))}_fromTexture(t,e){t.mapping===Zi||t.mapping===fs?this._setSize(t.image.length===0?If:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ql(t,!1,!1),i=Math.log2(t)-Ug;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kg(),this._integrationMaterial=Gg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Og)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/($f*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function kg(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$f}u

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
	`)}function Gg(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kf}},`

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
	`)}function Vg(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fg}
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
	`)}function Hg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===xa||d===ya)if(t.has(f)){let _=t.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let y=new Ca(_.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,_=d===xa||d===ya,y=d===Zi||d===fs;if(_||y){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Yl(n)),p=_?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return _&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Yl(n)),p=_?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===xa?f.mapping=Zi:d===ya&&(f.mapping=fs),f}function l(f){let d=0,_=6;for(let y=0;y<_;y++)f[y]!==void 0&&d++;return d===_}function c(f){let d=f.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Wg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ii("WebGLRenderer: "+i+" extension not supported."),s}}}function Xg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let p in y)t.update(y[p],n.ARRAY_BUFFER)}function u(_){let y=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,A=p.count>=65535?ur:hr,b=new A(Math.ceil(v/3)*6,1),I=b.array;if(y!==null){let x=y.array;m=y.version;for(let S=0,N=0;S<v;S+=3){let D=x[S+0],k=x[S+1],H=x[S+2];I[N++]=D,I[N++]=k,I[N++]=k,I[N++]=H,I[N++]=H,I[N++]=D}}else{m=p.version;for(let x=0,S=0;x<v;x+=3){let N=x+0,D=x+1,k=x+2;I[S++]=N,I[S++]=D,I[S++]=D,I[S++]=k,I[S++]=k,I[S++]=N}}b.version=m;let w=r.get(_);w&&t.remove(w),r.set(_,b)}function f(_){let y=r.get(_);if(y){let p=_.index;p!==null&&y.version<p.version&&u(_)}else u(_);return r.get(_)}function d(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function qg(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let y=0;for(let p=0;p<d;p++)y+=f[p];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Yg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Zg(n,t,e){let i=new WeakMap,s=new $e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let N=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;d===!0&&(A=1),_===!0&&(A=2),y===!0&&(A=3);let b=o.attributes.position.count*A,I=1;b>t.maxTextureSize&&(I=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*I*4*u),x=new Yr(w,b,I,u);x.type=Bn,x.needsUpdate=!0;let S=A*4;for(let D=0;D<u;D++){let k=p[D],H=m[D],G=v[D],L=b*I*4*D;for(let Z=0;Z<k.count;Z++){let K=Z*S;d===!0&&(s.fromBufferAttribute(k,Z),w[L+K+0]=s.x,w[L+K+1]=s.y,w[L+K+2]=s.z,w[L+K+3]=0),_===!0&&(s.fromBufferAttribute(H,Z),w[L+K+4]=s.x,w[L+K+5]=s.y,w[L+K+6]=s.z,w[L+K+7]=0),y===!0&&(s.fromBufferAttribute(G,Z),w[L+K+8]=s.x,w[L+K+9]=s.y,w[L+K+10]=s.z,w[L+K+11]=G.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new vt(b,I)},i.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Jg(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var $g={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ch]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function Kg(n,t,e,i,s,r){let a=new Zn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new yn;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let u=new Ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nn(h,u),d=new ga(-1,1,1,-1,0,1),_=null,y=null,p=!1,m,v=null,A=[],b=!1,I=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let S=0;S<A.length;S++){let N=A[S];N.setSize&&N.setSize(w,x)}},this.setEffects=function(w){A=w,b=A.length>0&&A[0].isRenderPass===!0;let x=a.width,S=a.height;A.length>0&&o===null&&(o=new Zn(x,S,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(x,S,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&A.some(D=>D.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Yi(x,S),r===!0&&(c.format=Li,c.type=Bs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let D=0;D<A.length;D++){let k=A[D];k.setSize&&k.setSize(x,S),N&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(w,x){if(p||w.toneMapping===Pi&&A.length===0)return!1;if(v=x,x!==null){let S=x.width,N=x.height;(a.width!==S||a.height!==N)&&this.setSize(S,N)}return b===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Pi,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=m,p=!0;let x=performance.now(),S=(x-I)/1e3;I=x;let N=a,D=o;for(let k=0;k<A.length;k++){let H=A[k];H.enabled!==!1&&(H.render(w,D,N,S),H.needsSwap!==!1&&(N=D,D=D===o?l:o))}if(_!==w.outputColorSpace||y!==w.toneMapping){_=w.outputColorSpace,y=w.toneMapping,u.defines={},Fe.getTransfer(_)===He&&(u.defines.SRGB_TRANSFER="");let k=$g[y];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,w.setRenderTarget(v),w.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Qf=new Fn,jf=new Yi(1,1),td=new Qr(1),ed=new Yr,nd=new Fo,id=new Kr,Pf=[],Lf=[],Df=new Float32Array(16),Nf=new Float32Array(9),Uf=new Float32Array(4);function Cr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pf[s];if(r===void 0&&(r=new Float32Array(s),Pf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Jl(n,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Qg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),Mn(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),Mn(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),Mn(e,t)}}function n_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,i))return;Uf.set(i),n.uniformMatrix2fv(this.addr,!1,Uf),Mn(e,i)}}function i_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,i))return;Nf.set(i),n.uniformMatrix3fv(this.addr,!1,Nf),Mn(e,i)}}function s_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,i))return;Df.set(i),n.uniformMatrix4fv(this.addr,!1,Df),Mn(e,i)}}function r_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),Mn(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),Mn(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),Mn(e,t)}}function c_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),Mn(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),Mn(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),Mn(e,t)}}function $l(n){return n.version===0&&(n.compareFunction=bh,n.needsUpdate=!0),n}function d_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=$l(jf):r=Qf,e.setTexture2D(t||r,s)}function p_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||nd,s)}function m_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=$l(td):r=id,e.setTextureCube(t||r,s)}function g_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ed,s)}function __(n){switch(n){case 5126:return Qg;case 35664:return jg;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function x_(n,t){n.uniform1fv(this.addr,t)}function y_(n,t){let e=Cr(t,this.size,2);n.uniform2fv(this.addr,e)}function v_(n,t){let e=Cr(t,this.size,3);n.uniform3fv(this.addr,e)}function M_(n,t){let e=Cr(t,this.size,4);n.uniform4fv(this.addr,e)}function S_(n,t){let e=Cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function b_(n,t){let e=Cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function w_(n,t){let e=Cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function A_(n,t){n.uniform1iv(this.addr,t)}function T_(n,t){n.uniform2iv(this.addr,t)}function E_(n,t){n.uniform3iv(this.addr,t)}function R_(n,t){n.uniform4iv(this.addr,t)}function C_(n,t){n.uniform1uiv(this.addr,t)}function I_(n,t){n.uniform2uiv(this.addr,t)}function P_(n,t){n.uniform3uiv(this.addr,t)}function L_(n,t){n.uniform4uiv(this.addr,t)}function D_(n,t,e){let i=this.cache,s=t.length,r=Jl(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=$l(jf):a=Qf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function N_(n,t,e){let i=this.cache,s=t.length,r=Jl(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||nd,r[a])}function U_(n,t,e){let i=this.cache,s=t.length,r=Jl(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=$l(td):a=id;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function F_(n,t,e){let i=this.cache,s=t.length,r=Jl(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ed,r[a])}function O_(n){switch(n){case 5126:return x_;case 35664:return y_;case 35665:return v_;case 35666:return M_;case 35674:return S_;case 35675:return b_;case 35676:return w_;case 5124:case 35670:return A_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return I_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}var Uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=__(e.type)}},Fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O_(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Ff(n,t){n.seq.push(t),n.map[t.id]=t}function B_(n,t,e){let i=n.name,s=i.length;for(Lh.lastIndex=0;;){let r=Lh.exec(i),a=Lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ff(e,c===void 0?new Uh(o,n,t):new Fh(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Oh(o),Ff(e,u)),e=u}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);B_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Of(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var z_=37297,k_=0;function G_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Bf=new ve;function V_(n){Fe._getMatrix(Bf,Fe.workingColorSpace,n);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(n)){case Xr:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+G_(n.getShaderSource(t),o)}else return r}function H_(n,t){let e=V_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W_={[ah]:"Linear",[oh]:"Reinhard",[lh]:"Cineon",[ch]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[hh]:"Custom"};function X_(n,t){let e=W_[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wl=new B;function q_(){Fe.getLuminanceCoefficients(Wl);let n=Wl.x.toFixed(4),t=Wl.y.toFixed(4),e=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function Z_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function J_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ra(n){return n!==""}function kf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(n){return n.replace($_,K_)}function K_(n,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bh(e)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(n){return n.replace(Q_,j_)}function j_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var tx={[Ns]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function ex(n){return tx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nx={[fs]:"ENVMAP_MODE_REFRACTION"};function ix(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sx={[il]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function rx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sx[n.combine]||"ENVMAP_BLENDING_NONE"}function ax(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ex(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ix(e),u=rx(e),f=Y_(e),d=Z_(r),_=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ra).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ra).join(`
`),p.length>0&&(p+=`
`)):(y=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),p=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?Ce.tonemapping_pars_fragment:"",e.toneMapping!==Pi?X_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,H_("linearToOutputTexel",e.outputColorSpace),q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Bh(a),a=kf(a,e),a=Gf(a,e),o=Bh(o),o=kf(o,e),o=Gf(o,e),a=Vf(a),o=Vf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+y+a,A=m+p+o,b=Of(s,s.VERTEX_SHADER,v),I=Of(s,s.FRAGMENT_SHADER,A);s.attachShader(_,b),s.attachShader(_,I),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(D){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(b)||"",G=s.getShaderInfoLog(I)||"",L=k.trim(),Z=H.trim(),K=G.trim(),q=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,b,I);else{let j=zf(s,b,"vertex"),it=zf(s,I,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+L+`
`+j+`
`+it)}else L!==""?me("WebGLProgram: Program Info Log:",L):(Z===""||K==="")&&(W=!1);W&&(D.diagnostics={runnable:q,programLog:L,vertexShader:{log:Z,prefix:y},fragmentShader:{log:K,prefix:p}})}s.deleteShader(b),s.deleteShader(I),x=new Er(s,_),S=J_(s,_)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,z_)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=I,this}var ox=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kh(t),e.set(t,i)),i}},kh=class{constructor(t){this.id=ox++,this.code=t,this.usedTimes=0}};function lx(n){return n===ds||n===wa||n===Aa}function cx(n,t,e,i,s,r){let a=new lr,o=new zh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,S,N,D,k,H){let G=D.fog,L=k.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||Z,K),W=f[x.type],j=i.precision;x.precision!==null&&(j=i.getMaxPrecision(x.precision),j!==x.precision&&me("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let it=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Mt=it!==void 0?it.length:0,Xt=0;L.morphAttributes.position!==void 0&&(Xt=1),L.morphAttributes.normal!==void 0&&(Xt=2),L.morphAttributes.color!==void 0&&(Xt=3);let ye,$,Ft,It;if(W){let zt=Ni[W];ye=zt.vertexShader,$=zt.fragmentShader}else{ye=x.vertexShader,$=x.fragmentShader;let zt=o.getVertexShaderStage(x),be=o.getFragmentShaderStage(x);o.update(x,zt,be),Ft=zt.id,It=be.id}let qt=n.getRenderTarget(),Pt=n.state.buffers.depth.getReversed(),kt=k.isInstancedMesh===!0,ze=k.isBatchedMesh===!0,Vt=!!x.map,se=!!x.matcap,Ie=!!q,lt=Ie&&q.isPMREMTexture===!0,Lt=!!x.aoMap,_t=!!x.lightMap,Yt=!!x.bumpMap&&x.wireframe===!1,At=!!x.normalMap,fe=!!x.displacementMap,jt=!!x.emissiveMap,Me=!!x.metalnessMap,Ee=!!x.roughnessMap,Ne=x.anisotropy>0,z=x.clearcoat>0,un=x.diffuseRoughness>0,de=x.dispersion>0,ke=x.retroreflectivity>0,Et=x.iridescence>0,We=x.sheen>0,ne=x.transmission>0,te=Ne&&!!x.anisotropyMap,P=z&&!!x.clearcoatMap,M=z&&!!x.clearcoatNormalMap,Y=z&&!!x.clearcoatRoughnessMap,pt=un&&!!x.diffuseRoughnessMap,at=Et&&!!x.iridescenceMap,bt=Et&&!!x.iridescenceThicknessMap,Dt=We&&!!x.sheenColorMap,nt=We&&!!x.sheenRoughnessMap,Q=!!x.specularMap,Rt=!!x.specularColorMap,Jt=!!x.specularIntensityMap,U=ne&&!!x.transmissionMap,st=ne&&!!x.thicknessMap,mt=!!x.gradientMap,St=!!x.alphaMap,Ot=x.alphaTest>0,Bt=!!x.alphaHash,ae=!!x.extensions,dt=Pi;x.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(dt=n.toneMapping);let Se=lt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Kt={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:ye,fragmentShader:$,defines:x.defines,customVertexShaderID:Ft,customFragmentShaderID:It,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:ze,batchingColor:ze&&k._colorsTexture!==null,instancing:kt,instancingColor:kt&&k.instanceColor!==null,instancingMorph:kt&&k.morphTexture!==null,outputColorSpace:qt===null?n.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Vt,matcap:se,envMap:Ie,envMapMode:Ie&&q.mapping,envMapPMREM:lt,envMapMaxLod:lt?Se.length-1:null,envMapSize:lt?Se[0].width:null,aoMap:Lt,lightMap:_t,bumpMap:Yt,normalMap:At,displacementMap:fe,emissiveMap:jt,normalMapObjectSpace:At&&x.normalMapType===of,normalMapTangentSpace:At&&x.normalMapType===Ta,packedNormalMap:At&&x.normalMapType===Ta&&lx(x.normalMap.format),metalnessMap:Me,roughnessMap:Ee,anisotropy:Ne,anisotropyMap:te,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:Y,diffuseRoughness:un,diffuseRoughnessMap:pt,dispersion:de,retroreflection:ke,iridescence:Et,iridescenceMap:at,iridescenceThicknessMap:bt,sheen:We,sheenColorMap:Dt,sheenRoughnessMap:nt,specularMap:Q,specularColorMap:Rt,specularIntensityMap:Jt,transmission:ne,transmissionMap:U,thicknessMap:st,gradientMap:mt,opaque:x.transparent===!1&&x.blending===wr&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:Ot,alphaHash:Bt,combine:x.combine,mapUv:Vt&&d(x.map.channel),aoMapUv:Lt&&d(x.aoMap.channel),lightMapUv:_t&&d(x.lightMap.channel),bumpMapUv:Yt&&d(x.bumpMap.channel),normalMapUv:At&&d(x.normalMap.channel),displacementMapUv:fe&&d(x.displacementMap.channel),emissiveMapUv:jt&&d(x.emissiveMap.channel),metalnessMapUv:Me&&d(x.metalnessMap.channel),roughnessMapUv:Ee&&d(x.roughnessMap.channel),anisotropyMapUv:te&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(x.sheenRoughnessMap.channel),specularMapUv:Q&&d(x.specularMap.channel),specularColorMapUv:Rt&&d(x.specularColorMap.channel),specularIntensityMapUv:Jt&&d(x.specularIntensityMap.channel),transmissionMapUv:U&&d(x.transmissionMap.channel),thicknessMapUv:st&&d(x.thicknessMap.channel),alphaMapUv:St&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(At||Ne),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!L.attributes.uv&&(Vt||St),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&At===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Xt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:Vt&&x.map.isVideoTexture===!0&&Fe.getTransfer(x.map.colorSpace)===He,decodeVideoTextureEmissive:jt&&x.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(x.emissiveMap.colorSpace)===He,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===kn,flipSided:x.side===On,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)S.push(N),S.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(p(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=f[x.type],N;if(S){let D=Ni[S];N=wf.clone(D.uniforms)}else N=x.uniforms;return N}function A(x,S){let N=h.get(S);return N!==void 0?++N.usedTimes:(N=new ax(n,S,x,s),c.push(N),h.set(S,N)),N}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function I(x){o.remove(x)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:I,programs:c,dispose:w}}function hx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ux(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Wf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,y,p,m){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:m},n[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=_,v.materialVariant=a(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=p,v.group=m),t++,v}function l(f,d,_,y,p,m,v){v.reversedDepth===!0&&(p=-p);let A=o(f,d,_,y,p,m);_.transmission>0?i.push(A):_.transparent===!0?s.push(A):e.push(A)}function c(f,d,_,y,p,m){let v=o(f,d,_,y,p,m);_.transmission>0?i.unshift(v):_.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||ux),i.length>1&&i.sort(d||Wf),s.length>1&&s.sort(d||Wf)}function u(){for(let f=t,d=n.length;f<d;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function fx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Xf,n.set(i,[a])):s>=r.length?(a=new Xf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function dx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new ce};break;case"SpotLight":e={position:new B,direction:new B,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function px(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var mx=0;function gx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _x(n){let t=new dx,e=px(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Ge,a=new Ge;function o(c){let h=0,u=0,f=0,d=0,_=0,y=0,p=0,m=0,v=0,A=0,b=0,I=0,w=0,x=0,S=0,N=0;c.sort(gx);for(let k=0,H=c.length;k<H;k++){let G=c[k],L=G.color,Z=G.intensity,K=G.distance,q=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===ds?q=G.shadow.map.texture:q=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)h+=L.r*Z,u+=L.g*Z,f+=L.b*Z;else if(G.isSunLight){let W=t.get(G);if(W.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let j=G.shadow,it=e.get(G);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[_]=it,i.sunShadowMap[_]=q;let Mt=j.getViewportCount();for(let Xt=0;Xt<Mt;Xt++)i.sunShadowMatrix[y+Xt]=j.getMatrix(Xt),i.sunShadowCascade[y+Xt]=j._cascadeData[Xt];y+=Mt,_++}i.sun[d]=W,d++}else if(G.isDirectionalLight){let W=t.get(G);if(W.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let j=G.shadow,it=e.get(G);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,i.directionalShadow[p]=it,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=G.shadow.matrix,I++}i.directional[p]=W,p++}else if(G.isSpotLight){let W=t.get(G);W.position.setFromMatrixPosition(G.matrixWorld),W.color.copy(L).multiplyScalar(Z),W.distance=K,W.coneCos=Math.cos(G.angle),W.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),W.decay=G.decay,i.spot[v]=W;let j=G.shadow;if(G.map&&(i.spotLightMap[S]=G.map,S++,j.updateMatrices(G),G.castShadow&&N++),i.spotLightMatrix[v]=j.matrix,G.castShadow){let it=e.get(G);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,i.spotShadow[v]=it,i.spotShadowMap[v]=q,x++}v++}else if(G.isRectAreaLight){let W=t.get(G);W.color.copy(L).multiplyScalar(Z),W.halfWidth.set(G.width*.5,0,0),W.halfHeight.set(0,G.height*.5,0),i.rectArea[A]=W,A++}else if(G.isPointLight){let W=t.get(G);if(W.color.copy(G.color).multiplyScalar(G.intensity),W.distance=G.distance,W.decay=G.decay,G.castShadow){let j=G.shadow,it=e.get(G);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,it.shadowCameraNear=j.camera.near,it.shadowCameraFar=j.camera.far,i.pointShadow[m]=it,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=G.shadow.matrix,w++}i.point[m]=W,m++}else if(G.isHemisphereLight){let W=t.get(G);W.skyColor.copy(G.color).multiplyScalar(Z),W.groundColor.copy(G.groundColor).multiplyScalar(Z),i.hemi[b]=W,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ht.LTC_FLOAT_1,i.rectAreaLTC2=Ht.LTC_FLOAT_2):(i.rectAreaLTC1=Ht.LTC_HALF_1,i.rectAreaLTC2=Ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let D=i.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==A||D.hemiLength!==b||D.numSunShadows!==_||D.numDirectionalShadows!==I||D.numPointShadows!==w||D.numSpotShadows!==x||D.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=A,i.point.length=m,i.hemi.length=b,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-N,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=N,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=v,D.rectAreaLength=A,D.hemiLength=b,D.numSunShadows=_,D.numDirectionalShadows=I,D.numPointShadows=w,D.numSpotShadows=x,D.numSpotMaps=S,i.version=mx++)}function l(c,h){let u=0,f=0,d=0,_=0,y=0,p=0,m=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let b=c[v];if(b.isSunLight){let I=i.sun[u];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let I=i.directional[f];I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),f++}else if(b.isSpotLight){let I=i.spot[_];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),_++}else if(b.isRectAreaLight){let I=i.rectArea[y];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let I=i.point[d];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let I=i.hemi[p];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function qf(n){let t=new _x(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qf(n),t.set(s,[o])):r>=a.length?(o=new qf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`,Mx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Sx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Yf=new Ge,Ea=new B,Dh=new B;function bx(n,t,e){let i=new ss,s=new vt,r=new vt,a=new $e,o=new Wo,l=new Xo,c={},h=e.maxTextureSize,u={[us]:On,[On]:us,[kn]:kn},f=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:yx,fragmentShader:vx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new yn;_.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new nn(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let m=this.type;this.render=function(w,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Ou&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let N=n.getRenderTarget(),D=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Us),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let G=m!==this.type;G&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(Z=>Z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,Z=w.length;L<Z;L++){let K=w[L],q=K.shadow;if(q===void 0){me("WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let W=q.getFrameExtents();s.multiply(W),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,q.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=j,q.map===null||G===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===br){if(K.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Zn(s.x,s.y,{format:ds,type:_i,minFilter:Un,magFilter:Un,generateMipmaps:!1}),q.map.texture.name=K.name+".shadowMap",q.map.depthTexture=new Yi(s.x,s.y,Bn),q.map.depthTexture.name=K.name+".shadowMapDepth",q.map.depthTexture.format=Ai,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=cn,q.map.depthTexture.magFilter=cn}else K.isPointLight?(q.map=new Ca(s.x),q.map.depthTexture=new Qr(s.x,gi)):(q.map=new Zn(s.x,s.y),q.map.depthTexture=new Yi(s.x,s.y,gi)),q.map.depthTexture.name=K.name+".shadowMap",q.map.depthTexture.format=Ai,this.type===Ns?(q.map.depthTexture.compareFunction=j?Sh:Mh,q.map.depthTexture.minFilter=Un,q.map.depthTexture.magFilter=Un):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=cn,q.map.depthTexture.magFilter=cn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let it=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();K.isPointLight!==!0&&q.updateMatrices(K,S);let Mt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let Xt=0;Xt<it;Xt++){let ye=q.getCamera(Xt);if(K.isPointLight){let $=q.camera,Ft=q.matrix,It=K.distance||$.far;It!==$.far&&($.far=It,$.updateProjectionMatrix()),Ea.setFromMatrixPosition(K.matrixWorld),$.position.copy(Ea),Dh.copy($.position),Dh.add(Mx[Xt]),$.up.copy(Sx[Xt]),$.lookAt(Dh),$.updateMatrixWorld(),Ft.makeTranslation(-Ea.x,-Ea.y,-Ea.z),Yf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Yf,$.coordinateSystem,$.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,Xt),n.clear();else{Xt===0&&(n.setRenderTarget(q.map),n.clear());let $=q.getViewport(Xt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),H.viewport(a)}i=q.getFrustum(Xt),b(x,S,ye,K,Mt,this.type)}q.isPointLightShadow!==!0&&this.type===br&&v(q,S),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(N,D,k)};function v(w,x){let S=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Zn(s.x,s.y,{format:ds,type:_i}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,S,d,y,null)}function A(w,x,S,N){let D=null,k=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)D=k;else if(D=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=D.uuid,G=x.uuid,L=c[H];L===void 0&&(L={},c[H]=L);let Z=L[G];Z===void 0&&(Z=D.clone(),L[G]=Z,x.addEventListener("dispose",I)),D=Z}if(D.visible=x.visible,D.wireframe=x.wireframe,N===br?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:u[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,S.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let H=n.properties.get(D);H.light=S}return D}function b(w,x,S,N,D,k){if(w.visible===!1)return;if(w.layers.test(D)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&k===br)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let L=t.update(w),Z=w.material;if(Array.isArray(Z)){let K=L.groups;for(let q=0,W=K.length;q<W;q++){let j=K[q],it=Z[j.materialIndex];if(it&&it.visible){let Mt=A(w,it,N,k);w.onBeforeShadow(n,w,x,S,L,Mt,j),n.renderBufferDirect(S,null,L,Mt,w,j),w.onAfterShadow(n,w,x,S,L,Mt,j)}}}else if(Z.visible){let K=A(w,Z,N,k);w.onBeforeShadow(n,w,x,S,L,K,null),n.renderBufferDirect(S,null,L,K,w,null),w.onAfterShadow(n,w,x,S,L,K,null)}}let G=w.children;for(let L=0,Z=G.length;L<Z;L++)b(G[L],x,S,N,D,k)}function I(w){w.target.removeEventListener("dispose",I);for(let S in c){let N=c[S],D=w.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}function wx(n,t){function e(){let U=!1,st=new $e,mt=null,St=new $e(0,0,0,0);return{setMask:function(Ot){mt!==Ot&&!U&&(n.colorMask(Ot,Ot,Ot,Ot),mt=Ot)},setLocked:function(Ot){U=Ot},setClear:function(Ot,Bt,ae,dt,Se){Se===!0&&(Ot*=dt,Bt*=dt,ae*=dt),st.set(Ot,Bt,ae,dt),St.equals(st)===!1&&(n.clearColor(Ot,Bt,ae,dt),St.copy(st))},reset:function(){U=!1,mt=null,St.set(-1,0,0,0)}}}function i(){let U=!1,st=!1,mt=null,St=null,Ot=null;return{setReversed:function(Bt){if(st!==Bt){let ae=t.get("EXT_clip_control");Bt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),st=Bt;let dt=Ot;Ot=null,this.setClear(dt)}},getReversed:function(){return st},setTest:function(Bt){Bt?Pt(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(Bt){mt!==Bt&&!U&&(n.depthMask(Bt),mt=Bt)},setFunc:function(Bt){if(st&&(Bt=xf[Bt]),St!==Bt){switch(Bt){case bo:n.depthFunc(n.NEVER);break;case wo:n.depthFunc(n.ALWAYS);break;case Ao:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case To:n.depthFunc(n.EQUAL);break;case Eo:n.depthFunc(n.GEQUAL);break;case Ro:n.depthFunc(n.GREATER);break;case Co:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=Bt}},setLocked:function(Bt){U=Bt},setClear:function(Bt){Ot!==Bt&&(Ot=Bt,st&&(Bt=1-Bt),n.clearDepth(Bt))},reset:function(){U=!1,mt=null,St=null,Ot=null,st=!1}}}function s(){let U=!1,st=null,mt=null,St=null,Ot=null,Bt=null,ae=null,dt=null,Se=null;return{setTest:function(Kt){U||(Kt?Pt(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(Kt){st!==Kt&&!U&&(n.stencilMask(Kt),st=Kt)},setFunc:function(Kt,zt,be){(mt!==Kt||St!==zt||Ot!==be)&&(n.stencilFunc(Kt,zt,be),mt=Kt,St=zt,Ot=be)},setOp:function(Kt,zt,be){(Bt!==Kt||ae!==zt||dt!==be)&&(n.stencilOp(Kt,zt,be),Bt=Kt,ae=zt,dt=be)},setLocked:function(Kt){U=Kt},setClear:function(Kt){Se!==Kt&&(n.clearStencil(Kt),Se=Kt)},reset:function(){U=!1,st=null,mt=null,St=null,Ot=null,Bt=null,ae=null,dt=null,Se=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,_=[],y=null,p=!1,m=null,v=null,A=null,b=null,I=null,w=null,x=null,S=new ce(0,0,0),N=0,D=!1,k=null,H=null,G=null,L=null,Z=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,W=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(j)[1]),q=W>=1):j.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),q=W>=2);let it=null,Mt={},Xt=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),$=new $e().fromArray(Xt),Ft=new $e().fromArray(ye);function It(U,st,mt,St){let Ot=new Uint8Array(4),Bt=n.createTexture();n.bindTexture(U,Bt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<mt;ae++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,Ot):n.texImage2D(st+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ot);return Bt}let qt={};qt[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),qt[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qt[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pt(n.DEPTH_TEST),a.setFunc(sr),At(!1),fe(th),Pt(n.CULL_FACE),_t(Us);function Pt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function kt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function ze(U,st){return U===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===st&&f[n.READ_FRAMEBUFFER]===st?!1:(n.bindFramebuffer(n.FRAMEBUFFER,st),f[n.DRAW_FRAMEBUFFER]=st,f[n.READ_FRAMEBUFFER]=st,!0):f[U]===st?!1:(n.bindFramebuffer(U,st),f[U]=st,!0)}function Vt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),f[U]||null}function se(U,st){let mt=_,St=!1;if(U){mt=d.get(st),mt===void 0&&(mt=[],d.set(st,mt));let Ot=U.textures;if(mt.length!==Ot.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Bt=0,ae=Ot.length;Bt<ae;Bt++)mt[Bt]=n.COLOR_ATTACHMENT0+Bt;mt.length=Ot.length,St=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,St=!0);St&&n.drawBuffers(mt)}function Ie(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let lt={[Fs]:n.FUNC_ADD,[zu]:n.FUNC_SUBTRACT,[ku]:n.FUNC_REVERSE_SUBTRACT};lt[Gu]=n.MIN,lt[Vu]=n.MAX;let Lt={[Hu]:n.ZERO,[Wu]:n.ONE,[Xu]:n.SRC_COLOR,[sh]:n.SRC_ALPHA,[Ku]:n.SRC_ALPHA_SATURATE,[Ju]:n.DST_COLOR,[Yu]:n.DST_ALPHA,[qu]:n.ONE_MINUS_SRC_COLOR,[rh]:n.ONE_MINUS_SRC_ALPHA,[$u]:n.ONE_MINUS_DST_COLOR,[Zu]:n.ONE_MINUS_DST_ALPHA,[Qu]:n.CONSTANT_COLOR,[ju]:n.ONE_MINUS_CONSTANT_COLOR,[tf]:n.CONSTANT_ALPHA,[ef]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(U,st,mt,St,Ot,Bt,ae,dt,Se,Kt){if(U===Us){p===!0&&(kt(n.BLEND),p=!1);return}if(p===!1&&(Pt(n.BLEND),p=!0),U!==Bu){if(U!==m||Kt!==D){if((v!==Fs||I!==Fs)&&(n.blendEquation(n.FUNC_ADD),v=Fs,I=Fs),Kt)switch(U){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case eh:n.blendFunc(n.ONE,n.ONE);break;case nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ue("WebGLState: Invalid blending: ",U);break}else switch(U){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case eh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nh:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",U);break}A=null,b=null,w=null,x=null,S.set(0,0,0),N=0,m=U,D=Kt}return}Ot=Ot||st,Bt=Bt||mt,ae=ae||St,(st!==v||Ot!==I)&&(n.blendEquationSeparate(lt[st],lt[Ot]),v=st,I=Ot),(mt!==A||St!==b||Bt!==w||ae!==x)&&(n.blendFuncSeparate(Lt[mt],Lt[St],Lt[Bt],Lt[ae]),A=mt,b=St,w=Bt,x=ae),(dt.equals(S)===!1||Se!==N)&&(n.blendColor(dt.r,dt.g,dt.b,Se),S.copy(dt),N=Se),m=U,D=!1}function Yt(U,st){U.side===kn?kt(n.CULL_FACE):Pt(n.CULL_FACE);let mt=U.side===On;st&&(mt=!mt),At(mt),U.blending===wr&&U.transparent===!1?_t(Us):_t(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let St=U.stencilWrite;o.setTest(St),St&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Me(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Pt(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(U){k!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),k=U)}function fe(U){U!==Uu?(Pt(n.CULL_FACE),U!==H&&(U===th?n.cullFace(n.BACK):U===Fu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),H=U}function jt(U){U!==G&&(q&&n.lineWidth(U),G=U)}function Me(U,st,mt){U?(Pt(n.POLYGON_OFFSET_FILL),(L!==st||Z!==mt)&&(L=st,Z=mt,a.getReversed()&&(st=-st,mt=-mt),n.polygonOffset(st,mt))):kt(n.POLYGON_OFFSET_FILL)}function Ee(U){U?Pt(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function Ne(U){U===void 0&&(U=n.TEXTURE0+K-1),it!==U&&(n.activeTexture(U),it=U)}function z(U,st,mt){mt===void 0&&(it===null?mt=n.TEXTURE0+K-1:mt=it);let St=Mt[mt];St===void 0&&(St={type:void 0,texture:void 0},Mt[mt]=St),(St.type!==U||St.texture!==st)&&(it!==mt&&(n.activeTexture(mt),it=mt),n.bindTexture(U,st||qt[U]),St.type=U,St.texture=st)}function un(){let U=Mt[it];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function de(){try{n.compressedTexImage2D(...arguments)}catch(U){ue("WebGLState:",U)}}function ke(){try{n.compressedTexImage3D(...arguments)}catch(U){ue("WebGLState:",U)}}function Et(){try{n.texSubImage2D(...arguments)}catch(U){ue("WebGLState:",U)}}function We(){try{n.texSubImage3D(...arguments)}catch(U){ue("WebGLState:",U)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(U){ue("WebGLState:",U)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(U){ue("WebGLState:",U)}}function P(){try{n.texStorage2D(...arguments)}catch(U){ue("WebGLState:",U)}}function M(){try{n.texStorage3D(...arguments)}catch(U){ue("WebGLState:",U)}}function Y(){try{n.texImage2D(...arguments)}catch(U){ue("WebGLState:",U)}}function pt(){try{n.texImage3D(...arguments)}catch(U){ue("WebGLState:",U)}}function at(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function bt(U,st){u[U]!==st&&(n.pixelStorei(U,st),u[U]=st)}function Dt(U){$.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function nt(U){Ft.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Ft.copy(U))}function Q(U,st){let mt=c.get(st);mt===void 0&&(mt=new WeakMap,c.set(st,mt));let St=mt.get(U);St===void 0&&(St=n.getUniformBlockIndex(st,U.name),n.uniformBlockBinding(st,St,St),mt.set(U,St))}function Rt(U,st,mt){let Ot=c.get(st).get(U);l[Ot]!==mt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ot,mt),l[Ot]=mt)}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},it=null,Mt={},f={},l={},d=new WeakMap,_=[],y=null,p=!1,m=null,v=null,A=null,b=null,I=null,w=null,x=null,S=new ce(0,0,0),N=0,D=!1,k=null,H=null,G=null,L=null,Z=null,$.set(0,0,n.canvas.width,n.canvas.height),Ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Pt,disable:kt,bindFramebuffer:ze,getBoundFramebuffer:Vt,drawBuffers:se,useProgram:Ie,setBlending:_t,setMaterial:Yt,setFlipSided:At,setCullFace:fe,setLineWidth:jt,setPolygonOffset:Me,setScissorTest:Ee,activeTexture:Ne,bindTexture:z,unbindTexture:un,compressedTexImage2D:de,compressedTexImage3D:ke,texImage2D:Y,texImage3D:pt,pixelStorei:bt,getParameter:at,updateUBOMapping:Q,uniformBlockBinding:Rt,texStorage2D:P,texStorage3D:M,texSubImage2D:Et,texSubImage3D:We,compressedTexSubImage2D:ne,compressedTexSubImage3D:te,scissor:Dt,viewport:nt,reset:Jt}}function Ax(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u=new Set,f,d=new WeakMap,_=new Set,y=new FinalizationRegistry(P=>_.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,M){return p?new OffscreenCanvas(P,M):qr("canvas")}function v(P,M,Y){let pt=1,at=te(P);if((at.width>Y||at.height>Y)&&(pt=Y/Math.max(at.width,at.height)),pt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let bt=Math.floor(pt*at.width),Dt=Math.floor(pt*at.height);f===void 0&&(f=m(bt,Dt));let nt=M?m(bt,Dt):f;return nt.width=bt,nt.height=Dt,nt.getContext("2d").drawImage(P,0,0,bt,Dt),me("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+bt+"x"+Dt+")."),nt}else return"data"in P&&me("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function A(P){return P.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){n.generateMipmap(P)}function I(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,M,Y,pt,at,bt=!1){if(P!==null){if(n[P]!==void 0)return n[P];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Dt;pt&&(Dt=t.get("EXT_texture_norm16"),Dt||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=M;if(M===n.RED&&(Y===n.FLOAT&&(nt=n.R32F),Y===n.HALF_FLOAT&&(nt=n.R16F),Y===n.UNSIGNED_BYTE&&(nt=n.R8),Y===n.UNSIGNED_SHORT&&Dt&&(nt=Dt.R16_EXT),Y===n.SHORT&&Dt&&(nt=Dt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.R8UI),Y===n.UNSIGNED_SHORT&&(nt=n.R16UI),Y===n.UNSIGNED_INT&&(nt=n.R32UI),Y===n.BYTE&&(nt=n.R8I),Y===n.SHORT&&(nt=n.R16I),Y===n.INT&&(nt=n.R32I)),M===n.RG&&(Y===n.FLOAT&&(nt=n.RG32F),Y===n.HALF_FLOAT&&(nt=n.RG16F),Y===n.UNSIGNED_BYTE&&(nt=n.RG8),Y===n.UNSIGNED_SHORT&&Dt&&(nt=Dt.RG16_EXT),Y===n.SHORT&&Dt&&(nt=Dt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RG16UI),Y===n.UNSIGNED_INT&&(nt=n.RG32UI),Y===n.BYTE&&(nt=n.RG8I),Y===n.SHORT&&(nt=n.RG16I),Y===n.INT&&(nt=n.RG32I)),M===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),Y===n.UNSIGNED_INT&&(nt=n.RGB32UI),Y===n.BYTE&&(nt=n.RGB8I),Y===n.SHORT&&(nt=n.RGB16I),Y===n.INT&&(nt=n.RGB32I)),M===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(nt=n.RGBA32UI),Y===n.BYTE&&(nt=n.RGBA8I),Y===n.SHORT&&(nt=n.RGBA16I),Y===n.INT&&(nt=n.RGBA32I)),M===n.RGB&&(Y===n.UNSIGNED_SHORT&&Dt&&(nt=Dt.RGB16_EXT),Y===n.SHORT&&Dt&&(nt=Dt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),M===n.RGBA){let Q=bt?Xr:Fe.getTransfer(at);Y===n.FLOAT&&(nt=n.RGBA32F),Y===n.HALF_FLOAT&&(nt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(nt=Q===He?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Dt&&(nt=Dt.RGBA16_EXT),Y===n.SHORT&&Dt&&(nt=Dt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(P,M){let Y;return P?M===null||M===gi||M===Bs?Y=n.DEPTH24_STENCIL8:M===Bn?Y=n.DEPTH32F_STENCIL8:M===Ar&&(Y=n.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===gi||M===Bs?Y=n.DEPTH_COMPONENT24:M===Bn?Y=n.DEPTH_COMPONENT32F:M===Ar&&(Y=n.DEPTH_COMPONENT16),Y}function S(P,M){return A(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==Un?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function N(P){let M=new WeakRef(P);i.get(P).__ref=M,_.add(M),y.register(P,M,M)}function D(P){let M=i.get(P).__ref;M!==void 0&&(_.delete(M),y.unregister(M))}function k(P){G(P.target)}function H(P){L(P.target)}function G(P){P.removeEventListener("dispose",k),D(P),K(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function L(P){P.removeEventListener("dispose",H),D(P),W(P)}function Z(){for(let P of _){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):G(M))}_.clear(),u.clear()}function K(P){let M=i.get(P);if(M.__webglInit===void 0)return;let Y=P.source,pt=d.get(Y);if(pt){let at=pt[M.__cacheKey];at.usedTimes--,at.usedTimes===0&&q(P),Object.keys(pt).length===0&&d.delete(Y)}i.remove(P)}function q(P){let M=i.get(P);n.deleteTexture(M.__webglTexture);let Y=P.source,pt=d.get(Y);delete pt[M.__cacheKey],a.memory.textures--}function W(P){let M=i.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&G(Y),P.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(M.__webglFramebuffer[at]))for(let bt=0;bt<M.__webglFramebuffer[at].length;bt++)n.deleteFramebuffer(M.__webglFramebuffer[at][bt]);else n.deleteFramebuffer(M.__webglFramebuffer[at]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[at])}else{if(Array.isArray(M.__webglFramebuffer))for(let at=0;at<M.__webglFramebuffer.length;at++)n.deleteFramebuffer(M.__webglFramebuffer[at]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let at=0;at<M.__webglColorRenderbuffer.length;at++)M.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[at]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let pt=P.textures;for(let at=0,bt=pt.length;at<bt;at++){let Dt=i.get(pt[at]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),a.memory.textures--),i.remove(pt[at])}i.remove(P)}let j=0;function it(){j=0}function Mt(){return j}function Xt(P){j=P}function ye(){let P=j;return P>=s.maxTextures&&me("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function $(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function Ft(P,M){let Y=i.get(P);if(P.isVideoTexture&&We(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let pt=P.image;if(pt===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(Y,P,M);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+M)}function It(P,M){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){_t(Y,P,M);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+M)}function qt(P,M){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){_t(Y,P,M);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+M)}function Pt(P,M){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){Yt(Y,P,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+M)}let kt={[Io]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[Po]:n.MIRRORED_REPEAT},ze={[cn]:n.NEAREST,[sl]:n.NEAREST_MIPMAP_NEAREST,[ph]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[rf]:n.LINEAR_MIPMAP_NEAREST,[Os]:n.LINEAR_MIPMAP_LINEAR},Vt={[cf]:n.NEVER,[bh]:n.ALWAYS,[hf]:n.LESS,[Mh]:n.LEQUAL,[uf]:n.EQUAL,[Sh]:n.GEQUAL,[ff]:n.GREATER,[df]:n.NOTEQUAL};function se(P,M){let Y=M.magFilter,pt=M.minFilter;if(M.type===Bn&&M.format!==Ai&&M.format!==Li&&t.has("OES_texture_float_linear")===!1&&((Y!==cn||pt!==cn&&pt!==sl)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=cn,pt=pt!==cn&&pt!==Un&&M.mipmaps.length>0?sl:cn),n.texParameteri(P,n.TEXTURE_WRAP_S,kt[M.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,kt[M.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,kt[M.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ze[Y]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ze[pt]),M.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Vt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===cn||M.minFilter!==ph&&M.minFilter!==Os||M.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ie(P,M){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",k),N(M));let pt=M.source,at=d.get(pt);at===void 0&&(at={},d.set(pt,at));let bt=$(M);if(bt!==P.__cacheKey){at[bt]===void 0&&(at[bt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),at[bt].usedTimes++;let Dt=at[P.__cacheKey];Dt!==void 0&&(at[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&q(M)),P.__cacheKey=bt,P.__webglTexture=at[bt].texture}return Y}function lt(P,M,Y){return Math.floor(Math.floor(P/Y)/M)}function Lt(P,M,Y,pt){let bt=P.updateRanges;if(bt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,Y,pt,M.data);else{bt.sort((Jt,U)=>Jt.start-U.start);let Dt=0;for(let Jt=1;Jt<bt.length;Jt++){let U=bt[Dt],st=bt[Jt],mt=U.start+U.count,St=lt(st.start,M.width,4),Ot=lt(U.start,M.width,4);st.start<=mt+1&&St===Ot&&lt(st.start+st.count-1,M.width,4)===St?U.count=Math.max(U.count,st.start+st.count-U.start):(++Dt,bt[Dt]=st)}bt.length=Dt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),Rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Jt=0,U=bt.length;Jt<U;Jt++){let st=bt[Jt],mt=Math.floor(st.start/4),St=Math.ceil(st.count/4),Ot=mt%M.width,Bt=Math.floor(mt/M.width),ae=St,dt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(n.TEXTURE_2D,0,Ot,Bt,ae,dt,Y,pt,M.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function _t(P,M,Y){let pt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(pt=n.TEXTURE_3D);let at=Ie(P,M),bt=M.source;e.bindTexture(pt,P.__webglTexture,n.TEXTURE0+Y);let Dt=i.get(bt);if(bt.version!==Dt.__version||at===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let dt=Fe.getPrimaries(Fe.workingColorSpace),Se=M.colorSpace===Ji?null:Fe.getPrimaries(M.colorSpace),Kt=M.colorSpace===Ji||dt===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=v(M.image,!1,s.maxTextureSize);Q=ne(M,Q);let Rt=r.convert(M.format,M.colorSpace),Jt=r.convert(M.type),U=w(M.internalFormat,Rt,Jt,M.normalized,M.colorSpace,M.isVideoTexture);se(pt,M);let st,mt=M.mipmaps,St=M.isVideoTexture!==!0,Ot=Dt.__version===void 0||at===!0,Bt=bt.dataReady,ae=S(M,Q);if(M.isDepthTexture)U=x(M.format===Li,M.type),Ot&&(St?e.texStorage2D(n.TEXTURE_2D,1,U,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,U,Q.width,Q.height,0,Rt,Jt,null));else if(M.isDataTexture)if(mt.length>0){St&&Ot&&e.texStorage2D(n.TEXTURE_2D,ae,U,mt[0].width,mt[0].height);for(let dt=0,Se=mt.length;dt<Se;dt++)st=mt[dt],St?Bt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,st.width,st.height,Rt,Jt,st.data):e.texImage2D(n.TEXTURE_2D,dt,U,st.width,st.height,0,Rt,Jt,st.data);M.generateMipmaps=!1}else St?(Ot&&e.texStorage2D(n.TEXTURE_2D,ae,U,Q.width,Q.height),Bt&&Lt(M,Q,Rt,Jt)):e.texImage2D(n.TEXTURE_2D,0,U,Q.width,Q.height,0,Rt,Jt,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){St&&Ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,U,mt[0].width,mt[0].height,Q.depth);for(let dt=0,Se=mt.length;dt<Se;dt++)if(st=mt[dt],M.format!==xi)if(Rt!==null)if(St){if(Bt)if(M.layerUpdates.size>0){let Kt=Ph(st.width,st.height,M.format,M.type);for(let zt of M.layerUpdates){let be=st.data.subarray(zt*Kt/st.data.BYTES_PER_ELEMENT,(zt+1)*Kt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,zt,st.width,st.height,1,Rt,be)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,Q.depth,Rt,st.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,U,st.width,st.height,Q.depth,0,st.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,Q.depth,Rt,Jt,st.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,U,st.width,st.height,Q.depth,0,Rt,Jt,st.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{St&&Ot&&e.texStorage2D(n.TEXTURE_2D,ae,U,mt[0].width,mt[0].height);for(let dt=0,Se=mt.length;dt<Se;dt++)st=mt[dt],M.format!==xi?Rt!==null?St?Bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,st.width,st.height,Rt,st.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,U,st.width,st.height,0,st.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Bt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,st.width,st.height,Rt,Jt,st.data):e.texImage2D(n.TEXTURE_2D,dt,U,st.width,st.height,0,Rt,Jt,st.data)}else if(M.isDataArrayTexture)if(St){if(Ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,U,Q.width,Q.height,Q.depth),Bt)if(M.layerUpdates.size>0){let dt=Ph(Q.width,Q.height,M.format,M.type);for(let Se of M.layerUpdates){let Kt=Q.data.subarray(Se*dt/Q.data.BYTES_PER_ELEMENT,(Se+1)*dt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,Q.width,Q.height,1,Rt,Jt,Kt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Rt,Jt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,Rt,Jt,Q.data);else if(M.isData3DTexture)St?(Ot&&e.texStorage3D(n.TEXTURE_3D,ae,U,Q.width,Q.height,Q.depth),Bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Rt,Jt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,Rt,Jt,Q.data);else if(M.isFramebufferTexture){if(Ot)if(St)e.texStorage2D(n.TEXTURE_2D,ae,U,Q.width,Q.height);else{let dt=Q.width,Se=Q.height;for(let Kt=0;Kt<ae;Kt++)e.texImage2D(n.TEXTURE_2D,Kt,U,dt,Se,0,Rt,Jt,null),dt>>=1,Se>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let dt=n.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==dt){dt.appendChild(Q),u.add(M),dt.onpaint=be=>{let rn=be.changedElements;for(let Vn of u)rn.includes(Vn.image)&&(Vn.needsUpdate=!0)},dt.requestPaint();return}let Se;try{Se=dt.getElementImageDefaultSize(Q)}catch(be){if(be.name!=="InvalidStateError")throw be;dt.requestPaint();return}let Kt=Math.ceil(Se.width),zt=Math.ceil(Se.height);if(Kt===0||zt===0)return;(Ot||P.__width!==Kt||P.__height!==zt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Kt,zt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Kt,P.__height=zt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Kt,height:zt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(St&&Ot){let dt=te(mt[0]);e.texStorage2D(n.TEXTURE_2D,ae,U,dt.width,dt.height)}for(let dt=0,Se=mt.length;dt<Se;dt++)st=mt[dt],St?Bt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Rt,Jt,st):e.texImage2D(n.TEXTURE_2D,dt,U,Rt,Jt,st);M.generateMipmaps=!1}else if(St){if(Ot){let dt=te(Q);e.texStorage2D(n.TEXTURE_2D,ae,U,dt.width,dt.height)}Bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,Jt,Q)}else e.texImage2D(n.TEXTURE_2D,0,U,Rt,Jt,Q);A(M)&&M.mipmapsAutoUpdate===!0&&b(pt),Dt.__version=bt.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Yt(P,M,Y){if(M.image.length!==6)return;let pt=Ie(P,M),at=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let bt=i.get(at);if(at.version!==bt.__version||pt===!0){e.activeTexture(n.TEXTURE0+Y);let Dt=Fe.getPrimaries(Fe.workingColorSpace),nt=M.colorSpace===Ji?null:Fe.getPrimaries(M.colorSpace),Q=M.colorSpace===Ji||Dt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Rt=M.isCompressedTexture||M.image[0].isCompressedTexture,Jt=M.image[0]&&M.image[0].isDataTexture,U=[];for(let zt=0;zt<6;zt++)!Rt&&!Jt?U[zt]=v(M.image[zt],!0,s.maxCubemapSize):U[zt]=Jt?M.image[zt].image:M.image[zt],U[zt]=ne(M,U[zt]);let st=U[0],mt=r.convert(M.format,M.colorSpace),St=r.convert(M.type),Ot=w(M.internalFormat,mt,St,M.normalized,M.colorSpace),Bt=M.isVideoTexture!==!0,ae=bt.__version===void 0||pt===!0,dt=at.dataReady,Se=S(M,st);se(n.TEXTURE_CUBE_MAP,M);let Kt;if(M.isDepthTexture){if(Ot=x(M.format===Li,M.type),ae)if(Bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ot,st.width,st.height);else for(let zt=0;zt<6;zt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ot,st.width,st.height,0,mt,St,null)}else if(Rt){Bt&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ot,st.width,st.height);for(let zt=0;zt<6;zt++){Kt=U[zt].mipmaps;for(let be=0;be<Kt.length;be++){let rn=Kt[be];M.format!==xi?mt!==null?Bt?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be,0,0,rn.width,rn.height,mt,rn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be,Ot,rn.width,rn.height,0,rn.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be,0,0,rn.width,rn.height,mt,St,rn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be,Ot,rn.width,rn.height,0,mt,St,rn.data)}}}else{if(Kt=M.mipmaps,Bt&&ae){Kt.length>0&&Se++;let zt=te(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ot,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(Jt){Bt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,U[zt].width,U[zt].height,mt,St,U[zt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ot,U[zt].width,U[zt].height,0,mt,St,U[zt].data);for(let be=0;be<Kt.length;be++){let Vn=Kt[be].image[zt].image;Bt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be+1,0,0,Vn.width,Vn.height,mt,St,Vn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be+1,Ot,Vn.width,Vn.height,0,mt,St,Vn.data)}}else{Bt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,mt,St,U[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ot,mt,St,U[zt]);for(let be=0;be<Kt.length;be++){let rn=Kt[be];Bt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be+1,0,0,mt,St,rn.image[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be+1,Ot,mt,St,rn.image[zt])}}}A(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),bt.__version=at.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function At(P,M,Y,pt,at,bt){let Dt=r.convert(Y.format,Y.colorSpace),nt=r.convert(Y.type),Q=w(Y.internalFormat,Dt,nt,Y.normalized,Y.colorSpace),Rt=i.get(M),Jt=i.get(Y);if(Jt.__renderTarget=M,!Rt.__hasExternalTextures){let U=Math.max(1,M.width>>bt),st=Math.max(1,M.height>>bt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,bt,Q,U,st,M.depth,0,Dt,nt,null):e.texImage2D(at,bt,Q,U,st,0,Dt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Et(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,at,Jt.__webglTexture,0,ke(M)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,at,Jt.__webglTexture,bt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(P,M,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),M.depthBuffer){let pt=M.depthTexture,at=pt&&pt.isDepthTexture?pt.type:null,bt=x(M.stencilBuffer,at),Dt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Et(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(M),bt,M.width,M.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(M),bt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,bt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,P)}else{let pt=M.textures;for(let at=0;at<pt.length;at++){let bt=pt[at],Dt=r.convert(bt.format,bt.colorSpace),nt=r.convert(bt.type),Q=w(bt.internalFormat,Dt,nt,bt.normalized,bt.colorSpace);Et(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(M),Q,M.width,M.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(M),Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(P,M,Y){let pt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(M.depthTexture);at.__renderTarget=M;let bt=pt?M.depthTexture.image[0]:M.depthTexture.image;(!at.__webglTexture||bt.width!==M.width||bt.height!==M.height)&&(bt.width=M.width,bt.height=M.height,M.depthTexture.needsUpdate=!0),pt?Pt(M.depthTexture,0):Ft(M.depthTexture,0);let Dt=at.__webglTexture,nt=ke(M),Q=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,Rt=M.depthTexture.format===Li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ai)Et(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,Q,Dt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,Q,Dt,0);else if(M.depthTexture.format===Li)Et(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,Q,Dt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,Q,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(P){let M=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let pt=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),pt){let at=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,pt.removeEventListener("dispose",at)};pt.addEventListener("dispose",at),M.__depthDisposeCallback=at}M.__boundDepthTexture=pt}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(Y)for(let pt=0;pt<6;pt++)jt(M.__webglFramebuffer[pt],P,pt);else P.texture.mipmaps.length>0?jt(M.__webglFramebuffer[0],P,0):jt(M.__webglFramebuffer,P,0);else if(Y){M.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[pt]),M.__webglDepthbuffer[pt]===void 0)M.__webglDepthbuffer[pt]=n.createRenderbuffer(),fe(M.__webglDepthbuffer[pt],P,!1);else{let at=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=M.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,bt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),fe(M.__webglDepthbuffer,P,!1);else{let at=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,bt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(P,M,Y){let pt=i.get(P);M!==void 0&&At(pt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Me(P)}function Ne(P){let M=P.texture,Y=i.get(P),pt=i.get(M);P.addEventListener("dispose",H),N(P);let at=P.textures,bt=P.isWebGLCubeRenderTarget===!0,Dt=at.length>1;if(Dt||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=M.version,a.memory.textures++),bt){Y.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(M.mipmaps.length>0){Y.__webglFramebuffer[nt]=[];for(let Q=0;Q<M.mipmaps.length;Q++)Y.__webglFramebuffer[nt][Q]=n.createFramebuffer()}else Y.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let nt=0;nt<M.mipmaps.length;nt++)Y.__webglFramebuffer[nt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let nt=0,Q=at.length;nt<Q;nt++){let Rt=i.get(at[nt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Et(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let nt=0;nt<at.length;nt++){let Q=at[nt];Y.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[nt]);let Rt=r.convert(Q.format,Q.colorSpace),Jt=r.convert(Q.type),U=w(Q.internalFormat,Rt,Jt,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),st=ke(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,U,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(bt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),se(n.TEXTURE_CUBE_MAP,M);for(let nt=0;nt<6;nt++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)At(Y.__webglFramebuffer[nt][Q],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Q);else At(Y.__webglFramebuffer[nt],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);A(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let nt=0,Q=at.length;nt<Q;nt++){let Rt=at[nt],Jt=i.get(Rt),U=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,Jt.__webglTexture),se(U,Rt),At(Y.__webglFramebuffer,P,Rt,n.COLOR_ATTACHMENT0+nt,U,0),A(Rt)&&b(U)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,pt.__webglTexture),se(nt,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)At(Y.__webglFramebuffer[Q],P,M,n.COLOR_ATTACHMENT0,nt,Q);else At(Y.__webglFramebuffer,P,M,n.COLOR_ATTACHMENT0,nt,0);A(M)?b(nt):M.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Me(P)}function z(P){let M=P.textures;for(let Y=0,pt=M.length;Y<pt;Y++){let at=M[Y];if(A(at)&&at.mipmapsAutoUpdate===!0){let bt=I(P),Dt=i.get(at).__webglTexture;e.bindTexture(bt,Dt),b(bt),e.unbindTexture()}}}let un=[];function de(P){if(P.samples>0){if(Et(P)===!1){let M=P.textures,Y=P.width,pt=P.height,at=n.COLOR_BUFFER_BIT,bt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(P),nt=M.length>1;if(nt)for(let Rt=0;Rt<M.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Rt=0;Rt<M.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let Jt=i.get(M[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Jt,0)}n.blitFramebuffer(0,0,Y,pt,0,0,Y,pt,at,n.NEAREST),l===!0&&(un.length=0,un.push(n.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&un.push(bt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let Rt=0;Rt<M.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let Jt=i.get(M[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ke(P){return Math.min(s.maxSamples,P.samples)}function Et(P){let M=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function We(P){let M=a.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function ne(P,M){let Y=P.colorSpace,pt=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Wr&&Y!==Ji&&(Fe.getTransfer(Y)===He?(pt!==xi||at!==Gn)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",Y)),M}function te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ye,this.resetTextureUnits=it,this.getTextureUnits=Mt,this.setTextureUnits=Xt,this.setTexture2D=Ft,this.setTexture2DArray=It,this.setTexture3D=qt,this.setTextureCube=Pt,this.rebindTextures=Ee,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Et,this.dispose=Z}function Tx(n,t){function e(i,s=Ji){let r,a=Fe.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mh)return n.BYTE;if(i===gh)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===rl)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===_i)return n.HALF_FLOAT;if(i===yh)return n.ALPHA;if(i===vh)return n.RGB;if(i===xi)return n.RGBA;if(i===Ai)return n.DEPTH_COMPONENT;if(i===Li)return n.DEPTH_STENCIL;if(i===ll)return n.RED;if(i===cl)return n.RED_INTEGER;if(i===ds)return n.RG;if(i===hl)return n.RG_INTEGER;if(i===ul)return n.RGBA_INTEGER;if(i===va||i===Ma||i===Sa||i===ba)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fl||i===dl||i===pl||i===ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gl||i===_l||i===xl||i===yl||i===vl||i===wa||i===Ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gl||i===_l)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yl)return r.COMPRESSED_R11_EAC;if(i===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wa)return r.COMPRESSED_RG11_EAC;if(i===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sl||i===bl||i===wl||i===Al||i===Tl||i===El||i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Dl||i===Nl||i===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===El)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Il)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ll)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ul)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fl||i===Ol||i===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fl)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zl||i===kl||i===Aa||i===Gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ii({vertexShader:Ex,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nn(new rs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Ti{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,_=null,y=typeof XRWebGLBinding<"u",p=new Gh,m={},v=e.getContextAttributes(),A=null,b=null,I=[],w=[],x=new vt,S=null,N=null,D=new xn;D.viewport=new $e;let k=new xn;k.viewport=new $e;let H=[D,k],G=new nl,L=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Ft=I[$];return Ft===void 0&&(Ft=new cr,I[$]=Ft),Ft.getTargetRaySpace()},this.getControllerGrip=function($){let Ft=I[$];return Ft===void 0&&(Ft=new cr,I[$]=Ft),Ft.getGripSpace()},this.getHand=function($){let Ft=I[$];return Ft===void 0&&(Ft=new cr,I[$]=Ft),Ft.getHandSpace()};function K($){let Ft=w.indexOf($.inputSource);if(Ft===-1)return;let It=I[Ft];It!==void 0&&(It.update($.inputSource,$.frame,c||a),It.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",W);for(let $=0;$<I.length;$++){let Ft=w[$];Ft!==null&&(w[$]=null,I[$].disconnect(Ft))}L=null,Z=null,p.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(A),d=null,f=null,u=null,s=null,b=null,ye.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),N!==null){let $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",q),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,qt=null,Pt=null;v.depth&&(Pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=v.stencil?Li:Ai,qt=v.stencil?Bs:gi);let kt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Zn(f.textureWidth,f.textureHeight,{format:xi,type:Gn,depthTexture:new Yi(f.textureWidth,f.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Zn(d.framebufferWidth,d.framebufferHeight,{format:xi,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ye.setContext(s),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W($){for(let Ft=0;Ft<$.removed.length;Ft++){let It=$.removed[Ft],qt=w.indexOf(It);qt>=0&&(w[qt]=null,I[qt].disconnect(It))}for(let Ft=0;Ft<$.added.length;Ft++){let It=$.added[Ft],qt=w.indexOf(It);if(qt===-1){for(let kt=0;kt<I.length;kt++)if(kt>=w.length){w.push(It),qt=kt;break}else if(w[kt]===null){w[kt]=It,qt=kt;break}if(qt===-1)break}let Pt=I[qt];Pt&&Pt.connect(It)}}function j($,Ft){Ft===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Ft.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Ft=$.near,It=$.far;p.texture!==null&&(p.depthNear>0&&(Ft=p.depthNear),p.depthFar>0&&(It=p.depthFar)),G.near=k.near=D.near=Ft,G.far=k.far=D.far=It,(L!==G.near||Z!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,Z=G.far),G.layers.mask=$.layers.mask|6,D.layers.mask=G.layers.mask&-5,k.layers.mask=G.layers.mask&-3;let qt=$.parent,Pt=G.cameras;j(G,qt);for(let kt=0;kt<Pt.length;kt++)j(Pt[kt],qt);G.projectionMatrix.copy(D.projectionMatrix),G.projectionMatrixInverse.copy(D.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),it($,G,qt)};function it($,Ft,It){It===null?$.matrix.copy(Ft.matrixWorld):($.matrix.copy(It.matrixWorld),$.matrix.invert(),$.matrix.multiply(Ft.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Ft.projectionMatrix),$.projectionMatrixInverse.copy(Ft.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Do*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function($){return m[$]};let Mt=null;function Xt($,Ft){if(h=Ft.getViewerPose(c||a),_=Ft,h!==null){let It=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let qt=!1;It.length!==G.cameras.length&&(G.cameras.length=0,qt=!0);for(let Vt=0;Vt<It.length;Vt++){let se=It[Vt],Ie=null;if(d!==null)Ie=d.getViewport(se);else{let Lt=u.getViewSubImage(f,se);Ie=Lt.viewport,Vt===0&&(t.setRenderTargetTextures(b,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(b))}let lt=H[Vt];lt===void 0&&(lt=new xn,lt.layers.enable(Vt),lt.viewport=new $e,H[Vt]=lt),lt.matrix.fromArray(se.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(se.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Vt===0&&(G.matrix.copy(lt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),qt===!0&&G.cameras.push(lt)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Vt=u.getDepthInformation(It[0]);Vt&&Vt.isValid&&Vt.texture&&p.init(Vt,s.renderState)}if(Pt&&Pt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Vt=0;Vt<It.length;Vt++){let se=It[Vt].camera;if(se){let Ie=m[se];Ie||(Ie=new jr,m[se]=Ie);let lt=u.getCameraImage(se);Ie.sourceTexture=lt}}}}for(let It=0;It<I.length;It++){let qt=w[It],Pt=I[It];qt!==null&&Pt!==void 0&&Pt.update(qt,Ft,c||a)}Mt&&Mt($,Ft),Ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ft}),_=null}let ye=new Zf;ye.setAnimationLoop(Xt),this.setAnimationLoop=function($){Mt=$},this.dispose=function(){}}},Cx=new Ge,sd=new ve;sd.set(-1,0,0,0,1,0,0,0,1);function Ix(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Rh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,A,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===On&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===On&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),A=v.envMap,b=v.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===On&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Px(n,t,e,i){let s={},r={};function a(v,A){let b=A.program;i.uniformBlockBinding(v,b,s[v.id])}function o(v,A){let b=s[v.id];b===void 0&&(_(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",p));let I=A.program;i.updateUBOMapping(v,I);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let A=n.createBuffer(),b=v.__size,I=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,I),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],b=v.uniforms,I=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let w=0,x=b.length;w<x;w++){let S=b[w];if(Array.isArray(S))for(let N=0,D=S.length;N<D;N++)h(S[N],w,N,I);else h(S,w,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,A,b,I){if(f(v,A,b,I)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let N=0;N<x.length;N++){let D=x[N],k=y(D,!0);u(D,v.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function u(v,A,b){typeof v=="number"||typeof v=="boolean"?A[b]=v:v.isMatrix3?(A[b]=v.elements[0],A[b+1]=v.elements[1],A[b+2]=v.elements[2],A[b+3]=0,A[b+4]=v.elements[3],A[b+5]=v.elements[4],A[b+6]=v.elements[5],A[b+7]=0,A[b+8]=v.elements[6],A[b+9]=v.elements[7],A[b+10]=v.elements[8],A[b+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-b),b):v.toArray(A,b)}function f(v,A,b,I){let w=v.value,x=A+"_"+b;if(Array.isArray(w)){I[x]===void 0&&(I[x]=[]);let S=I[x],N=!1;for(let D=0;D<w.length;D++)d(w[D],S,D)===!0&&(N=!0);return N}return d(w,I,x)}function d(v,A,b){if(A[b]===void 0)return typeof v=="number"||typeof v=="boolean"?A[b]=v:ArrayBuffer.isView(v)?A[b]=v.slice():A[b]=v.clone(),!0;{let I=A[b];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return A[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function _(v){let A=v.uniforms,b=0,I=16;for(let x=0,S=A.length;x<S;x++){let N=Array.isArray(A[x])?A[x]:[A[x]];for(let D=0,k=N.length;D<k;D++){let H=N[D],G=Array.isArray(H.value)?H.value:[H.value],L=Array.isArray(A[x])||Array.isArray(H.value),Z=b;for(let q=0,W=G.length;q<W;q++){let j=G[q],it=y(j,L),Mt=b%I,Xt=Mt%it.boundary,ye=Mt+Xt;b+=Xt,ye!==0&&I-ye<it.storage&&(b+=I-ye),q===0&&(Z=b),b+=it.storage}let K=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new K((b-Z)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Z}}let w=b%I;return w>0&&(b+=I-w),v.__size=b,v.__cache={},this}function y(v,A){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):me("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(v){let A=v.target;A.removeEventListener("dispose",p),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function Dx(){return Di===null&&(Di=new $r(Lx,16,16,ds,_i),Di.name="DFG_LUT",Di.minFilter=Un,Di.magFilter=Un,Di.wrapS=wi,Di.wrapT=wi,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Zl=class{constructor(t={}){let{canvas:e=mf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Gn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let y=d,p=new Set([ul,hl,cl]),m=new Set([Gn,gi,Ar,Bs,al,ol]),v=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,w=null,x=[],S=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,k=!1,H=null,G=null,L=null,Z=null;this._outputColorSpace=Rn;let K=0,q=0,W=null,j=-1,it=null,Mt=new $e,Xt=new $e,ye=null,$=new ce(0),Ft=0,It=e.width,qt=e.height,Pt=1,kt=null,ze=null,Vt=new $e(0,0,It,qt),se=new $e(0,0,It,qt),Ie=!1,lt=new ss,Lt=new Oo,_t=!1,Yt=!1,At=new Ge,fe=new B,jt=new $e,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Ne(){return W===null?Pt:1}let z=i;function un(g,R){return e.getContext(g,R)}let de,ke,Et,We,ne,te,P,M,Y,pt,at,bt,Dt,nt,Q,Rt,Jt,U,st,mt,St,Ot,Bt;try{let g={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),z===null){let R="webgl2";if(z=un(R,g),z===null)throw un(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(g){throw e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),ue("WebGLRenderer: "+g.message),g}function ae(){de=new Wg(z),de.init(),St=new Tx(z,de),ke=new Dg(z,de,t,St),Et=new wx(z,de),ke.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),G=z.createFramebuffer(),L=z.createFramebuffer(),Z=z.createFramebuffer(),We=new Yg(z),ne=new hx,te=new Ax(z,de,Et,ne,ke,St,We),P=new Hg(D),M=new qp(z),Ot=new Pg(z,M),Y=new Xg(z,M,We,Ot),pt=new Jg(z,Y,M,Ot,We),U=new Zg(z,ke,te),Q=new Ng(ne),at=new cx(D,P,de,ke,Ot,Q),bt=new Ix(D,ne),Dt=new fx,nt=new xx(de),Jt=new Ig(D,P,Et,pt,_,l),Rt=new bx(D,pt,ke),Bt=new Px(z,We,ke,Et),st=new Lg(z,de,We),mt=new qg(z,de,We),We.programs=at.programs,D.capabilities=ke,D.extensions=de,D.properties=ne,D.renderLists=Dt,D.shadowMap=Rt,D.state=Et,D.info=We}y!==Gn&&(N=new Kg(y,e.width,e.height,o,s,r));let dt=new Vh(D,z);this.xr=dt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let g=de.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){let g=de.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return Pt},this.setPixelRatio=function(g){g===void 0||g===Pt||(Pt=g,this.setSize(It,qt,!1))},this.getSize=function(g){return g.set(It,qt)},this.setSize=function(g,R,T=!0){if(dt.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}It=g,qt=R,e.width=Math.floor(g*Pt),e.height=Math.floor(R*Pt),T===!0&&(e.style.width=g+"px",e.style.height=R+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,g,R)},this.getDrawingBufferSize=function(g){return g.set(It*Pt,qt*Pt).floor()},this.setDrawingBufferSize=function(g,R,T){It=g,qt=R,Pt=T,e.width=Math.floor(g*T),e.height=Math.floor(R*T),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,g,R)},this.setEffects=function(g){if(y===Gn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(g){for(let R=0;R<g.length;R++)if(g[R].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(g||[])},this.getCurrentViewport=function(g){return g.copy(Mt)},this.getViewport=function(g){return g.copy(Vt)},this.setViewport=function(g,R,T,E){g.isVector4?Vt.set(g.x,g.y,g.z,g.w):Vt.set(g,R,T,E),Et.viewport(Mt.copy(Vt).multiplyScalar(Ne()).round())},this.getScissor=function(g){return g.copy(se)},this.setScissor=function(g,R,T,E){g.isVector4?se.set(g.x,g.y,g.z,g.w):se.set(g,R,T,E),Et.scissor(Xt.copy(se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(g){Et.setScissorTest(Ie=g)},this.setOpaqueSort=function(g){kt=g},this.setTransparentSort=function(g){ze=g},this.getClearColor=function(g){return g.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(g=!0,R=!0,T=!0){let E=0;if(g){let O=!1;if(W!==null){let et=W.texture.format;O=p.has(et)}if(O){let et=W.texture.type,ft=m.has(et),ct=Jt.getClearColor(),ut=Jt.getClearAlpha(),Ut=ct.r,Wt=ct.g,ie=ct.b;ft?(v[0]=Ut,v[1]=Wt,v[2]=ie,v[3]=ut,z.clearBufferuiv(z.COLOR,0,v)):(A[0]=Ut,A[1]=Wt,A[2]=ie,A[3]=ut,z.clearBufferiv(z.COLOR,0,A))}else E|=z.COLOR_BUFFER_BIT}R&&(E|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),T&&(E|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E!==0&&z.clear(E)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(g){g.setRenderer(this),H=g},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),N!==null&&N.dispose(),Jt.dispose(),Dt.dispose(),nt.dispose(),te.dispose(),ne.dispose(),P.dispose(),pt.dispose(),Y.dispose(),Ot.dispose(),Bt.dispose(),at.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Oa),dt.removeEventListener("sessionend",Ba),zi.stop()};function Se(g){g.preventDefault(),Ah("WebGLRenderer: Context Lost."),k=!0}function Kt(){Ah("WebGLRenderer: Context Restored."),k=!1;let g=We.autoReset,R=Rt.enabled,T=Rt.autoUpdate,E=Rt.needsUpdate,O=Rt.type;ae(),We.autoReset=g,Rt.enabled=R,Rt.autoUpdate=T,Rt.needsUpdate=E,Rt.type=O}function zt(g){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function be(g){let R=g.target;R.removeEventListener("dispose",be),rn(R)}function rn(g){Vn(g),ne.remove(g)}function Vn(g){let R=ne.get(g).programs;R!==void 0&&(R.forEach(function(T){at.releaseProgram(T)}),(g.isShaderMaterial||g.isNodeMaterial)&&at.releaseShaderCache(g))}this.renderBufferDirect=function(g,R,T,E,O,et){R===null&&(R=Me);let ft=O.isMesh&&O.matrixWorld.determinantAffine()<0,ct=ot(g,R,T,E,O);Et.setMaterial(E,ft);let ut=T.index,Ut=1;if(E.wireframe===!0){if(ut=Y.getWireframeAttribute(T),ut===void 0)return;Ut=2}let Wt=T.drawRange,ie=T.attributes.position,xt=Wt.start*Ut,tt=(Wt.start+Wt.count)*Ut;et!==null&&(xt=Math.max(xt,et.start*Ut),tt=Math.min(tt,(et.start+et.count)*Ut)),ut!==null?(xt=Math.max(xt,0),tt=Math.min(tt,ut.count)):ie!=null&&(xt=Math.max(xt,0),tt=Math.min(tt,ie.count));let $t=tt-xt;if($t<0||$t===1/0)return;Ot.setup(O,E,ct,T,ut);let Zt,ge=st;if(ut!==null&&(Zt=M.get(ut),ge=mt,ge.setIndex(Zt)),O.isMesh)E.wireframe===!0?(Et.setLineWidth(E.wireframeLinewidth*Ne()),ge.setMode(z.LINES)):ge.setMode(z.TRIANGLES);else if(O.isLine){let we=E.linewidth;we===void 0&&(we=1),Et.setLineWidth(we*Ne()),O.isLineSegments?ge.setMode(z.LINES):O.isLineLoop?ge.setMode(z.LINE_LOOP):ge.setMode(z.LINE_STRIP)}else O.isPoints?ge.setMode(z.POINTS):O.isSprite&&ge.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(de.get("WEBGL_multi_draw"))ge.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let we=O._multiDrawStarts,Nt=O._multiDrawCounts,Ae=O._multiDrawCount,Te=ut?M.get(ut).bytesPerElement:1,wn=ne.get(E).currentProgram.getUniforms();for(let pn=0;pn<Ae;pn++)wn.setValue(z,"_gl_DrawID",pn),ge.render(we[pn]/Te,Nt[pn])}else if(O.isInstancedMesh)ge.renderInstances(xt,$t,O.count);else if(T.isInstancedBufferGeometry){let we=T._maxInstanceCount!==void 0?T._maxInstanceCount:1/0,Nt=Math.min(T.instanceCount,we);ge.renderInstances(xt,$t,Nt)}else ge.render(xt,$t)};function gs(g,R,T,E){H!==null&&g.isNodeMaterial&&H.setObject(E,g),_t===!0&&Q.setState(g,T,!1),g.transparent===!0&&g.side===kn&&g.forceSinglePass===!1?(g.side=On,g.needsUpdate=!0,Ln(g,R,E),g.side=us,g.needsUpdate=!0,Ln(g,R,E),g.side=kn):Ln(g,R,E)}this.compile=function(g,R,T=null){T===null&&(T=g),H!==null&&H.renderStart(g,R,T),w=nt.get(T),w.init(R),S.push(w),T.traverseVisible(function(O){O.isLight&&O.layers.test(R.layers)&&(w.pushLight(O),O.castShadow&&w.pushShadow(O))}),g!==T&&g.traverseVisible(function(O){O.isLight&&O.layers.test(R.layers)&&(w.pushLight(O),O.castShadow&&w.pushShadow(O))}),w.setupLights(),H!==null&&H.updateLights(w.state.lightsArray),Yt=this.localClippingEnabled,_t=Q.init(this.clippingPlanes,Yt),_t===!0&&Q.setGlobalState(this.clippingPlanes,R),H!==null&&Rt.render(w.state.shadowsArray,T,R);let E=new Set;return g.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let et=O.material;if(et)if(Array.isArray(et))for(let ft=0;ft<et.length;ft++){let ct=et[ft];gs(ct,T,R,O),E.add(ct)}else gs(et,T,R,O),E.add(et)}),w=S.pop(),H!==null&&H.renderEnd(),E},this.compileAsync=function(g,R,T=null){let E=this.compile(g,R,T);return new Promise(O=>{function et(){if(E.forEach(function(ft){let ut=ne.get(ft).currentProgram;(ut===void 0||ut.isReady())&&E.delete(ft)}),E.size===0){O(g);return}setTimeout(et,10)}de.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Gs=null;function hc(g){Gs&&Gs(g)}function Oa(){zi.stop()}function Ba(){zi.start()}let zi=new Zf;zi.setAnimationLoop(hc),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(g){Gs=g,dt.setAnimationLoop(g),g===null?zi.stop():zi.start()},dt.addEventListener("sessionstart",Oa),dt.addEventListener("sessionend",Ba),this.render=function(g,R){if(R!==void 0&&R.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;H!==null&&H.renderStart(g,R);let T=dt.enabled===!0&&dt.isPresenting===!0,E=N!==null&&(W===null||T)&&N.begin(D,W);if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(R),R=dt.getCamera()),g.isScene===!0&&g.onBeforeRender(D,g,R,W),w=nt.get(g,S.length),w.init(R),w.state.textureUnits=te.getTextureUnits(),S.push(w),At.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?Lt.setFromArrayCamera(R):lt.setFromProjectionMatrix(At,ni,R.reversedDepth),Yt=this.localClippingEnabled,_t=Q.init(this.clippingPlanes,Yt),I=Dt.get(g,x.length),I.init(),x.push(I),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let ft=D.xr.getDepthSensingMesh();ft!==null&&Vs(ft,R,-1/0,D.sortObjects)}Vs(g,R,0,D.sortObjects),I.finish(),H!==null&&H.updateLights(w.state.lightsArray),D.sortObjects===!0&&I.sort(kt,ze),Ee=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Ee&&Jt.addToRenderList(I,g),this.info.autoReset===!0&&this.info.reset(),_t===!0&&Q.beginShadows();let O=w.state.shadowsArray;if(Rt.render(O,g,R),_t===!0&&Q.endShadows(),(E&&N.hasRenderPass())===!1){let ft=I.opaque,ct=I.transmissive;if(w.setupLights(),R.isArrayCamera){let ut=R.cameras;if(ct.length>0)for(let Ut=0,Wt=ut.length;Ut<Wt;Ut++){let ie=ut[Ut];ka(ft,ct,g,ie)}Ee&&Jt.render(g);for(let Ut=0,Wt=ut.length;Ut<Wt;Ut++){let ie=ut[Ut];za(I,g,ie,ie.viewport)}}else ct.length>0&&ka(ft,ct,g,R),Ee&&Jt.render(g),za(I,g,R)}W!==null&&q===0&&(te.updateMultisampleRenderTarget(W),te.updateRenderTargetMipmap(W)),E&&N.end(D),g.isScene===!0&&g.onAfterRender(D,g,R),Ot.resetDefaultState(),j=-1,it=null,S.pop(),S.length>0?(w=S[S.length-1],te.setTextureUnits(w.state.textureUnits),_t===!0&&Q.setGlobalState(D.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,H!==null&&H.renderEnd()};function Vs(g,R,T,E){if(g.visible===!1)return;if(g.layers.test(R.layers)){if(g.isGroup)T=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(R);else if(g.isLight)w.pushLight(g),g.castShadow&&w.pushShadow(g);else if(g.isSprite){let ft=R.isArrayCamera?Lt:lt;if(!g.frustumCulled||g.intersectsFrustum(ft)){E&&jt.setFromMatrixPosition(g.matrixWorld).applyMatrix4(At);let ct=pt.update(g),ut=g.material;ut.visible&&I.push(g,ct,ut,T,jt.z,null,R)}}else if(g.isMesh||g.isLine||g.isPoints){let ft=R.isArrayCamera?Lt:lt;if(!g.frustumCulled||g.intersectsFrustum(ft)){let ct=pt.update(g),ut=g.material;if(E&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),jt.copy(g.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),jt.copy(ct.boundingSphere.center)),jt.applyMatrix4(g.matrixWorld).applyMatrix4(At)),Array.isArray(ut)){let Ut=ct.groups;for(let Wt=0,ie=Ut.length;Wt<ie;Wt++){let xt=Ut[Wt],tt=ut[xt.materialIndex];tt&&tt.visible&&I.push(g,ct,tt,T,jt.z,xt,R)}}else ut.visible&&I.push(g,ct,ut,T,jt.z,null,R)}}}let et=g.children;for(let ft=0,ct=et.length;ft<ct;ft++)Vs(et[ft],R,T,E)}function za(g,R,T,E){let{opaque:O,transmissive:et,transparent:ft}=g;w.setupLightsView(T),_t===!0&&Q.setGlobalState(D.clippingPlanes,T),E&&Et.viewport(Mt.copy(E)),O.length>0&&Mi(O,R,T),et.length>0&&Mi(et,R,T),ft.length>0&&Mi(ft,R,T),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ka(g,R,T,E){if((T.isScene===!0?T.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[E.id]===void 0){let xt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[E.id]=new Zn(1,1,{generateMipmaps:!0,type:xt?_i:Gn,minFilter:Os,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let et=w.state.transmissionRenderTarget[E.id],ft=E.viewport||Mt;et.setSize(ft.z*D.transmissionResolutionScale,ft.w*D.transmissionResolutionScale);let ct=D.getRenderTarget(),ut=D.getActiveCubeFace(),Ut=D.getActiveMipmapLevel();D.setRenderTarget(et),D.getClearColor($),Ft=D.getClearAlpha(),Ft<1&&D.setClearColor(16777215,.5),D.clear(),Ee&&Jt.render(T);let Wt=D.toneMapping;D.toneMapping=Pi;let ie=E.viewport;if(E.viewport!==void 0&&(E.viewport=void 0),w.setupLightsView(E),_t===!0&&Q.setGlobalState(D.clippingPlanes,E),Mi(g,T,E),te.updateMultisampleRenderTarget(et),te.updateRenderTargetMipmap(et),de.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let tt=0,$t=R.length;tt<$t;tt++){let Zt=R[tt],{object:ge,geometry:we,material:Nt,group:Ae}=Zt;if(Nt.side===kn&&ge.layers.test(E.layers)){let Te=Nt.side;Nt.side=On,Nt.needsUpdate=!0,Qe(ge,T,E,we,Nt,Ae),Nt.side=Te,Nt.needsUpdate=!0,xt=!0}}xt===!0&&(te.updateMultisampleRenderTarget(et),te.updateRenderTargetMipmap(et))}D.setRenderTarget(ct,ut,Ut),D.setClearColor($,Ft),ie!==void 0&&(E.viewport=ie),D.toneMapping=Wt}function Mi(g,R,T){let E=R.isScene===!0?R.overrideMaterial:null;for(let O=0,et=g.length;O<et;O++){let ft=g[O],{object:ct,geometry:ut,group:Ut}=ft,Wt=ft.material;Wt.allowOverride===!0&&E!==null&&(Wt=E),ct.layers.test(T.layers)&&Qe(ct,R,T,ut,Wt,Ut)}}function Qe(g,R,T,E,O,et){H!==null&&O.isNodeMaterial&&H.setObject(g,O),g.onBeforeRender(D,R,T,E,O,et),g.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),O.onBeforeRender(D,R,T,E,g,et),O.transparent===!0&&O.side===kn&&O.forceSinglePass===!1?(O.side=On,O.needsUpdate=!0,D.renderBufferDirect(T,R,E,O,g,et),O.side=us,O.needsUpdate=!0,D.renderBufferDirect(T,R,E,O,g,et),O.side=kn):D.renderBufferDirect(T,R,E,O,g,et),g.onAfterRender(D,R,T,E,O,et)}function Ga(g){let R=0;for(let T of g)T.texture!==null&&R++;return R}function Ln(g,R,T){R.isScene!==!0&&(R=Me);let E=ne.get(g),O=w.state.lights,et=w.state.shadowsArray,ft=O.state.version,ct=at.getParameters(g,O.state,et,R,T,w.state.lightProbeGridArray),ut=at.getProgramCacheKey(ct),Ut=E.programs;E.environment=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,E.fog=R.fog;let Wt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap;E.envMap=P.get(g.envMap||E.environment,Wt),E.envMapRotation=E.environment!==null&&g.envMap===null?R.environmentRotation:g.envMapRotation,Ut===void 0&&(g.addEventListener("dispose",be),Ut=new Map,E.programs=Ut,E.programVariants=new Map);let ie=Ut.get(ut);if(ie!==void 0){if(E.currentProgram===ie&&E.lightsStateVersion===ft)return rt(g,ct),ie}else ct.uniforms=at.getUniforms(g),H!==null&&g.isNodeMaterial&&H.build(g,T,ct),g.onBeforeCompile(ct,D),ie=at.acquireProgram(ct,ut),Ut.set(ut,ie),E.uniforms=ct.uniforms;let xt=E.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(xt.clippingPlanes=Q.uniform),rt(g,ct),E.needsLights=ht(g),E.lightsStateVersion=ft,E.needsLights&&(xt.ambientLightColor.value=O.state.ambient,xt.sunLights.value=O.state.sun,xt.sunLightShadows.value=O.state.sunShadow,xt.directionalLights.value=O.state.directional,xt.directionalLightShadows.value=O.state.directionalShadow,xt.spotLights.value=O.state.spot,xt.spotLightShadows.value=O.state.spotShadow,xt.rectAreaLights.value=O.state.rectArea,xt.ltc_1.value=O.state.rectAreaLTC1,xt.ltc_2.value=O.state.rectAreaLTC2,xt.pointLights.value=O.state.point,xt.pointLightShadows.value=O.state.pointShadow,xt.hemisphereLights.value=O.state.hemi,xt.sunShadowMatrix.value=O.state.sunShadowMatrix,xt.sunShadowCascade.value=O.state.sunShadowCascade,xt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,xt.spotLightMatrix.value=O.state.spotLightMatrix,xt.spotLightMap.value=O.state.spotLightMap,xt.pointShadowMatrix.value=O.state.pointShadowMatrix),E.numLightProbeGrids=Ga(w.state.lightProbeGridArray),E.currentProgram=ie,E.uniformsList=null,ie}function C(g,R,T,E,O){let et=ne.get(g),ft=et.currentProgram.id+","+E+","+O,ct=et.programVariants.get(ft);return ct===void 0?(ct=Ln(g,R,T),et.programVariants.set(ft,ct)):(et.currentProgram=ct,et.uniformsList=null,et.outputColorSpace=E,et.toneMapping=O),ct}function F(g){if(g.uniformsList===null){let R=g.currentProgram.getUniforms();g.uniformsList=Er.seqWithValue(R.seq,g.uniforms)}return g.uniformsList}function rt(g,R){let T=ne.get(g);T.outputColorSpace=R.outputColorSpace,T.batching=R.batching,T.batchingColor=R.batchingColor,T.instancing=R.instancing,T.instancingColor=R.instancingColor,T.instancingMorph=R.instancingMorph,T.skinning=R.skinning,T.morphTargets=R.morphTargets,T.morphNormals=R.morphNormals,T.morphColors=R.morphColors,T.morphTargetsCount=R.morphTargetsCount,T.numClippingPlanes=R.numClippingPlanes,T.numIntersection=R.numClipIntersection,T.vertexAlphas=R.vertexAlphas,T.vertexTangents=R.vertexTangents,T.toneMapping=R.toneMapping}function ot(g,R,T,E,O){R.isScene!==!0&&(R=Me),te.resetTextureUnits();let et=R.fog,ft=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?R.environment:null,ct=W===null?D.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Fe.workingColorSpace,ut=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,Ut=P.get(E.envMap||ft,ut),Wt=E.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,ie=!!T.attributes.tangent&&(!!E.normalMap||E.anisotropy>0),xt=!!T.morphAttributes.position,tt=!!T.morphAttributes.normal,$t=!!T.morphAttributes.color,Zt=Pi;E.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Zt=D.toneMapping);let ge=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,we=ge!==void 0?ge.length:0,Nt=ne.get(E),Ae=w.state.lights;if(_t===!0&&(Yt===!0||g!==it)){let Je=g===it&&E.id===j;Q.setState(E,g,Je)}let Te=!1,wn=!1;E.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Ae.state.version||O.isBatchedMesh&&Nt.batching===!1||!O.isBatchedMesh&&Nt.batching===!0||O.isBatchedMesh&&Nt.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Nt.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Nt.instancing===!1||!O.isInstancedMesh&&Nt.instancing===!0||O.isSkinnedMesh&&Nt.skinning===!1||!O.isSkinnedMesh&&Nt.skinning===!0||O.isInstancedMesh&&Nt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Nt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Nt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Nt.instancingMorph===!1&&O.morphTexture!==null||Nt.envMap!==Ut||E.fog===!0&&Nt.fog!==et||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Q.numPlanes||Nt.numIntersection!==Q.numIntersection)||Nt.vertexAlphas!==Wt||Nt.vertexTangents!==ie||Nt.morphTargets!==xt||Nt.morphNormals!==tt||Nt.morphColors!==$t||Nt.morphTargetsCount!==we||Nt.numLightProbeGrids!==Ga(w.state.lightProbeGridArray)?Te=!0:(Nt.outputColorSpace!==ct||Nt.toneMapping!==Zt)&&(wn=!0):(Te=!0,Nt.__version=E.version);let pn=Nt.currentProgram;(Te===!0||wn===!0)&&(pn=wn===!0?C(E,R,O,ct,Zt):Ln(E,R,O),H&&E.isNodeMaterial&&H.onUpdateProgram(E,pn,Nt));let _s=!1,Hn=!1,Xe=!1,Oe=pn.getUniforms(),mn=Nt.uniforms;if(Et.useProgram(pn.program)&&(_s=!0,Hn=!0,Xe=!0),E.id!==j&&(j=E.id,Hn=!0),_s||it!==g){Et.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),Oe.setValue(z,"projectionMatrix",g.projectionMatrix),Oe.setValue(z,"viewMatrix",g.matrixWorldInverse);let fn=Oe.map.cameraPosition;fn!==void 0&&fn.setValue(z,fe.setFromMatrixPosition(g.matrixWorld)),ke.logarithmicDepthBuffer&&Oe.setValue(z,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(E.isMeshPhongMaterial||E.isMeshToonMaterial||E.isMeshLambertMaterial||E.isMeshBasicMaterial||E.isMeshStandardMaterial||E.isShaderMaterial)&&Oe.setValue(z,"isOrthographic",g.isOrthographicCamera===!0),it!==g&&(it=g,Hn=!0,Xe=!0)}if(Nt.needsLights&&(Ae.state.sunShadowMap.length>0&&Oe.setValue(z,"sunShadowMap",Ae.state.sunShadowMap,te),Ae.state.directionalShadowMap.length>0&&Oe.setValue(z,"directionalShadowMap",Ae.state.directionalShadowMap,te),Ae.state.spotShadowMap.length>0&&Oe.setValue(z,"spotShadowMap",Ae.state.spotShadowMap,te),Ae.state.pointShadowMap.length>0&&Oe.setValue(z,"pointShadowMap",Ae.state.pointShadowMap,te)),O.isSkinnedMesh){Oe.setOptional(z,O,"bindMatrix"),Oe.setOptional(z,O,"bindMatrixInverse");let Je=O.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Oe.setValue(z,"boneTexture",Je.boneTexture,te))}O.isBatchedMesh&&(Oe.setOptional(z,O,"batchingTexture"),Oe.setValue(z,"batchingTexture",O._matricesTexture,te),Oe.setOptional(z,O,"batchingIdTexture"),Oe.setValue(z,"batchingIdTexture",O._indirectTexture,te),Oe.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&Oe.setValue(z,"batchingColorTexture",O._colorsTexture,te));let Wn=T.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&U.update(O,T,pn),(Hn||Nt.receiveShadow!==O.receiveShadow)&&(Nt.receiveShadow=O.receiveShadow,Oe.setValue(z,"receiveShadow",O.receiveShadow)),(E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial)&&E.envMap===null&&R.environment!==null&&(mn.envMapIntensity.value=R.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=Dx()),Hn){if(Oe.setValue(z,"toneMappingExposure",D.toneMappingExposure),Nt.needsLights&&J(mn,Xe),et&&E.fog===!0&&bt.refreshFogUniforms(mn,et),bt.refreshMaterialUniforms(mn,E,Pt,qt,w.state.transmissionRenderTarget[g.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Je=b,fn=0;for(let jn of w.state.lightProbeGridArray)jn.texture!==null&&(Je.textures[fn]=jn.texture,Je.min[fn]=jn.boundingBox.min,Je.max[fn]=jn.boundingBox.max,Je.resolution[fn]=jn.resolution,Je.intensity[fn]=jn.intensity,fn++);for(let jn in Je)Je[jn].length=fn;mn.probesSH.value=Je.textures,mn.probesMin.value=Je.min,mn.probesMax.value=Je.max,mn.probesResolution.value=Je.resolution,mn.probesIntensity.value=Je.intensity}Er.upload(z,F(Nt),mn,te)}if(E.isShaderMaterial&&E.uniformsNeedUpdate===!0&&(Er.upload(z,F(Nt),mn,te),E.uniformsNeedUpdate=!1),E.isSpriteMaterial&&Oe.setValue(z,"center",O.center),Oe.setValue(z,"modelViewMatrix",O.modelViewMatrix),Oe.setValue(z,"normalMatrix",O.normalMatrix),Oe.setValue(z,"modelMatrix",O.matrixWorld),E.uniformsGroups!==void 0){let Je=E.uniformsGroups;for(let fn=0,jn=Je.length;fn<jn;fn++){let Va=Je[fn];Bt.update(Va,pn),Bt.bind(Va,pn)}}return pn}function J(g,R){g.ambientLightColor.needsUpdate=R,g.sunLights.needsUpdate=R,g.sunLightShadows.needsUpdate=R,g.directionalLights.needsUpdate=R,g.directionalLightShadows.needsUpdate=R,g.pointLights.needsUpdate=R,g.pointLightShadows.needsUpdate=R,g.spotLights.needsUpdate=R,g.spotLightShadows.needsUpdate=R,g.rectAreaLights.needsUpdate=R,g.hemisphereLights.needsUpdate=R}function ht(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(g,R,T){let E=ne.get(g);E.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,E.__autoAllocateDepthBuffer===!1&&(E.__useRenderToTexture=!1),ne.get(g.texture).__webglTexture=R,ne.get(g.depthTexture).__webglTexture=E.__autoAllocateDepthBuffer?void 0:T,E.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,R){let T=ne.get(g);T.__webglFramebuffer=R,T.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(g,R=0,T=0){W=g,K=R,q=T;let E=null,O=!1,et=!1;if(g){let ct=ne.get(g);if(ct.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(z.FRAMEBUFFER,ct.__webglFramebuffer),Mt.copy(g.viewport),Xt.copy(g.scissor),ye=g.scissorTest,Et.viewport(Mt),Et.scissor(Xt),Et.setScissorTest(ye),j=-1;return}else if(ct.__webglFramebuffer===void 0)te.setupRenderTarget(g);else if(ct.__hasExternalTextures)te.rebindTextures(g,ne.get(g.texture).__webglTexture,ne.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let Wt=g.depthTexture;if(ct.__boundDepthTexture!==Wt){if(Wt!==null&&ne.has(Wt)&&(g.width!==Wt.image.width||g.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(g)}}let ut=g.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(et=!0);let Ut=ne.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Ut[R])?E=Ut[R][T]:E=Ut[R],O=!0):g.samples>0&&te.useMultisampledRTT(g)===!1?E=ne.get(g).__webglMultisampledFramebuffer:Array.isArray(Ut)?E=Ut[T]:E=Ut,Mt.copy(g.viewport),Xt.copy(g.scissor),ye=g.scissorTest}else Mt.copy(Vt).multiplyScalar(Pt).round(),Xt.copy(se).multiplyScalar(Pt).round(),ye=Ie;if(T!==0&&(E=G),Et.bindFramebuffer(z.FRAMEBUFFER,E)&&Et.drawBuffers(g,E),Et.viewport(Mt),Et.scissor(Xt),Et.setScissorTest(ye),O){let ct=ne.get(g.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+R,ct.__webglTexture,T)}else if(et){let ct=R;for(let ut=0;ut<g.textures.length;ut++){let Ut=ne.get(g.textures[ut]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ut,Ut.__webglTexture,T,ct)}}else if(g!==null&&T!==0){let ct=ne.get(g.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ct.__webglTexture,T)}j=-1};function Ct(g){let R=ne.get(g);return(R.__readFormat!==g.format||R.__readType!==g.type)&&(R.__readFormat=g.format,R.__readType=g.type,R.__formatReadable=ke.textureFormatReadable(g.format),R.__typeReadable=ke.textureTypeReadable(g.type)),R}this.readRenderTargetPixels=function(g,R,T,E,O,et,ft,ct=0){if(!(g&&g.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=ne.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&ft!==void 0&&(ut=ut[ft]),Array.isArray(ut)&&(ut=ut[0]),ut){let Ut=Et.getBoundFramebuffer(z.READ_FRAMEBUFFER);Et.bindFramebuffer(z.READ_FRAMEBUFFER,ut);try{let Wt=g.textures[ct],ie=Wt.format,xt=Wt.type;g.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ct);let tt=Ct(Wt);if(tt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=g.width-E&&T>=0&&T<=g.height-O&&z.readPixels(R,T,E,O,St.convert(ie),St.convert(xt),et)}finally{Et.bindFramebuffer(z.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(g,R,T,E,O,et,ft,ct=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=ne.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&ft!==void 0&&(ut=ut[ft]),Array.isArray(ut)&&(ut=ut[0]),ut)if(R>=0&&R<=g.width-E&&T>=0&&T<=g.height-O){let Ut=Et.getBoundFramebuffer(z.READ_FRAMEBUFFER);Et.bindFramebuffer(z.READ_FRAMEBUFFER,ut);let Wt=g.textures[ct],ie=Wt.format,xt=Wt.type;g.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ct);let tt=Ct(Wt);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.bufferData(z.PIXEL_PACK_BUFFER,et.byteLength,z.STREAM_READ),z.readPixels(R,T,E,O,St.convert(ie),St.convert(xt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(z.READ_FRAMEBUFFER,Ut);let Zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await _f(z,Zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,et),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer($t),z.deleteSync(Zt),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,R=null,T=0){let E=Math.pow(2,-T),O=Math.floor(g.image.width*E),et=Math.floor(g.image.height*E),ft=R!==null?R.x:0,ct=R!==null?R.y:0;te.setTexture2D(g,0),Et.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,T,0,0,ft,ct,O,et),Et.unbindTexture()},this.copyTextureToTexture=function(g,R,T=null,E=null,O=0,et=0){let ft,ct,ut,Ut,Wt,ie,xt,tt,$t,Zt=g.isCompressedTexture?g.mipmaps[et]:g.image;if(T!==null)ft=T.max.x-T.min.x,ct=T.max.y-T.min.y,ut=T.isBox3?T.max.z-T.min.z:1,Ut=T.min.x,Wt=T.min.y,ie=T.isBox3?T.min.z:0;else{let Oe=Math.pow(2,-O);ft=Math.floor(g.width*Oe),ct=Math.floor(g.height*Oe),g.isDataArrayTexture?ut=Zt.depth:g.isData3DTexture?ut=Math.floor(Zt.depth*Oe):ut=1,Ut=0,Wt=0,ie=0}E!==null?(xt=E.x,tt=E.y,$t=E.z):(xt=0,tt=0,$t=0);let ge=St.convert(R.format),we=St.convert(R.type),Nt;R.isData3DTexture?(te.setTexture3D(R,0),Nt=z.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(te.setTexture2DArray(R,0),Nt=z.TEXTURE_2D_ARRAY):(te.setTexture2D(R,0),Nt=z.TEXTURE_2D),Et.activeTexture(z.TEXTURE0),Et.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,R.flipY),Et.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),Et.pixelStorei(z.UNPACK_ALIGNMENT,R.unpackAlignment);let Ae=Et.getParameter(z.UNPACK_ROW_LENGTH),Te=Et.getParameter(z.UNPACK_IMAGE_HEIGHT),wn=Et.getParameter(z.UNPACK_SKIP_PIXELS),pn=Et.getParameter(z.UNPACK_SKIP_ROWS),_s=Et.getParameter(z.UNPACK_SKIP_IMAGES);Et.pixelStorei(z.UNPACK_ROW_LENGTH,Zt.width),Et.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Zt.height),Et.pixelStorei(z.UNPACK_SKIP_PIXELS,Ut),Et.pixelStorei(z.UNPACK_SKIP_ROWS,Wt),Et.pixelStorei(z.UNPACK_SKIP_IMAGES,ie);let Hn=g.isDataArrayTexture||g.isData3DTexture,Xe=R.isDataArrayTexture||R.isData3DTexture;if(g.isDepthTexture){let Oe=ne.get(g),mn=ne.get(R),Wn=ne.get(Oe.__renderTarget),Je=ne.get(mn.__renderTarget);Et.bindFramebuffer(z.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let fn=0;fn<ut;fn++)Hn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(g).__webglTexture,O,ie+fn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(R).__webglTexture,et,$t+fn)),z.blitFramebuffer(Ut,Wt,Ut+ft,Wt+ct,xt,tt,xt+ft,tt+ct,z.DEPTH_BUFFER_BIT,z.NEAREST);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(O!==0||g.isRenderTargetTexture||ne.has(g)){let Oe=ne.get(g),mn=ne.get(R);Et.bindFramebuffer(z.READ_FRAMEBUFFER,L),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,Z);for(let Wn=0;Wn<ut;Wn++)Hn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.__webglTexture,O,ie+Wn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Oe.__webglTexture,O),Xe?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,mn.__webglTexture,et,$t+Wn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,mn.__webglTexture,et),O!==0?z.blitFramebuffer(Ut,Wt,Ut+ft,Wt+ct,xt,tt,xt+ft,tt+ct,z.COLOR_BUFFER_BIT,z.NEAREST):Xe?z.copyTexSubImage3D(Nt,et,xt,tt,$t+Wn,Ut,Wt,ft,ct):z.copyTexSubImage2D(Nt,et,xt,tt,Ut,Wt,ft,ct);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Xe?g.isDataTexture||g.isData3DTexture?z.texSubImage3D(Nt,et,xt,tt,$t,ft,ct,ut,ge,we,Zt.data):R.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,et,xt,tt,$t,Zt.width,Zt.height,ut,ge,Zt.data):z.texSubImage3D(Nt,et,xt,tt,$t,ft,ct,ut,ge,we,Zt):g.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,et,xt,tt,ft,ct,ge,we,Zt.data):g.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,et,xt,tt,Zt.width,Zt.height,ge,Zt.data):z.texSubImage2D(z.TEXTURE_2D,et,xt,tt,ft,ct,ge,we,Zt);Et.pixelStorei(z.UNPACK_ROW_LENGTH,Ae),Et.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Te),Et.pixelStorei(z.UNPACK_SKIP_PIXELS,wn),Et.pixelStorei(z.UNPACK_SKIP_ROWS,pn),Et.pixelStorei(z.UNPACK_SKIP_IMAGES,_s),et===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&z.generateMipmap(Nt),Et.unbindTexture()},this.initRenderTarget=function(g){ne.get(g).__webglFramebuffer===void 0&&te.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?te.setTextureCube(g,0):g.isData3DTexture?te.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?te.setTexture2DArray(g,0):te.setTexture2D(g,0),Et.unbindTexture()},this.resetState=function(){K=0,q=0,W=null,Et.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var Ia=new B;function oi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ia.copy(t),Ia[i]=0,Ia.normalize();let c=.5*a/(a+o),h=1-Ia.angleTo(n)/l;return Math.sign(Ia[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Kl=class n extends ai{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,h=new B(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,_=u.length/6,y=new B,p=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/_)){case 0:y.set(1,0,0),d[v+0]=oi(y,c,"z","y",r,i),d[v+1]=1-oi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),d[v+0]=1-oi(y,c,"z","y",r,i),d[v+1]=1-oi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),d[v+0]=1-oi(y,c,"x","z",r,t),d[v+1]=oi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),d[v+0]=1-oi(y,c,"x","z",r,t),d[v+1]=1-oi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),d[v+0]=1-oi(y,c,"x","y",r,t),d[v+1]=1-oi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),d[v+0]=oi(y,c,"x","y",r,t),d[v+1]=1-oi(y,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function ad(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new yn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in u.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(u.attributes[_]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in u.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[_].length!==n[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(u.morphAttributes[_]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=u.index.count;else if(u.attributes.position!==void 0)_=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,h),c+=_}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let _=0;_<d.count;++_)u.push(d.getX(_)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=rd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][f]);let _=rd(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}}return l}function rd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Bn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Nn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let _=0;_<e;_++){let y=h.getComponent(f,_);o.setComponent(f+u,_,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Nx=new Float64Array(1),iM=new Int32Array(Nx.buffer);var Qt={Mesh:nn,Group:le,Shape:Cs,SphereGeometry:os,BoxGeometry:ai,CylinderGeometry:Ci,CapsuleGeometry:mr,ConeGeometry:gr,TorusGeometry:class extends ha{constructor(n,t,e,i){super(n,t,8,Math.min(i,28))}},TubeGeometry:vr,ExtrudeGeometry:yr,LatheGeometry:class extends ca{constructor(n,t,...e){super(n,Math.min(t,26),...e)}},PlaneGeometry:rs,CatmullRomCurve3:Es,SplineCurve:Rs,Vector2:vt,Vector3:B,Color:ce,MeshPhysicalMaterial:ua,MeshStandardMaterial:Ps,MeshBasicMaterial:ri,DoubleSide:kn},sc=class extends Kl{constructor(t,e,i,s,r){super(t,e,i,Math.min(t,e,i)<8?1:2,r)}},rc=!1,Ux={},Ve=(n,t={})=>Ux[n+JSON.stringify(t)]??=Object.assign(new Ps({color:n,transparent:!!t.transparent,opacity:t.opacity??1}),{glow:!!t.emissive}),hn=(n,t)=>Ve(n,t),Ue=(n,t,e=0,i=0,s=0,r)=>{let a=new nn(n,typeof t=="string"?Ve(t):t);return a.position.set(e,i,s),r?.add(a),a},X=(n,t,e,i,s,r,a=r,o=r)=>{let l=Math.max(r,a,o),c=Math.max(6,Math.min(rc?24:17,Math.round(3.5+Math.sqrt(l)*(rc?3:2.1)))),h=Ue(new os(1,c,Math.max(5,Math.round(c*.7))),t,e,i,s,n);return h.scale.set(r,a,o),h},V=(n,t,e,i,s,r,a,o,l=4)=>Ue(new sc(r,a,o,2,Math.min(l,r/2.01,a/2.01,o/2.01)),t,e,i+a/2,s,n),yt=(n,t,e,i,s,r,a,o,l=22)=>Ue(new Ci(r,a,o,Math.min(l,22)),t,e,i+o/2,s,n),Pn=(n,t,e,i,s,r,a,o=0,l=0,c=0)=>{let h=Ue(new mr(r,a,4,12),t,e,i,s,n);return h.rotation.set(o,l,c),h},xe=(n,t,e,i,s)=>Ue(new vr(new Es(e.map(r=>new B(...r)),s),e.length>4?20:9,i,7,s),t,0,0,0,n),Pr=(n,t,e,i,s,r,a,o,l="#fffaf0")=>{let c=document.createElement("canvas");c.width=r*8,c.height=a*8;let h=c.getContext("2d");h.fillStyle=o,h.fillRect(0,0,c.width,c.height),h.fillStyle=l,h.font=`800 ${a*5.4}px Nunito,sans-serif`,h.textAlign="center",h.textBaseline="middle",h.fillText(t,c.width/2,c.height*.54,c.width*.9);let u=new pr(c);u.colorSpace=Rn,u.anisotropy=4,V(n,o,e,i,s,r+5,a+5,5,3),Ue(new rs(r,a),new mi({map:u}),e,i+(a+5)/2,s+2.8,n)},xd="#fbfaf6",li=(n,t,e,i,s,r,a,o=2)=>Ue(new Qt.ExtrudeGeometry(e,{depth:i,bevelSize:o,bevelThickness:o,bevelSegments:5,curveSegments:32}),t,s,r,a,n),lc=n=>{let t=new Qt.Shape;return n.forEach(([e,i],s)=>s?t.lineTo(e,i):t.moveTo(e,i)),t},Da=n=>{let t=new Qt.Shape;return t.moveTo(0,-9*n),t.bezierCurveTo(-13*n,0,-10*n,10*n,-4*n,9*n),t.bezierCurveTo(-1*n,8.6*n,0,6*n,0,5*n),t.bezierCurveTo(0,6*n,1*n,8.6*n,4*n,9*n),t.bezierCurveTo(10*n,10*n,13*n,0,0,-9*n),t},cc={bunny:["#fbeee2","#f0b9b6","#4a342c"],cat:["#eba864","#fbe3c6","#43291d"],bear:["#b07d52","#efd6b5","#36231a"],frog:["#93c46a","#e3f1c6","#2b3d24"],fox:["#e07b3f","#fff4e6","#40241a"],capy:["#b28457","#d6b58f","#35241a"],penguin:["#4d6178","#fffaf2","#1f2a36"],panda:["#c4623a","#fff3e2","#3a2218"],axo:["#f6bcc8","#fde6e6","#5a2f40"]};function Yh(n,t){let[e,i,s]=cc[n],r=new Qt.Group,a=y=>{y(-1),y(1)};if(X(r,e,0,4,0,45,38,38),n==="bunny"&&a(y=>{let p=new Qt.Group;X(p,e,0,0,0,11.5,31,8),X(p,i,0,-1,4.6,6.5,23,5),p.position.set(y*17,54,-3),p.rotation.z=-y*.17,r.add(p)}),(n==="cat"||n==="fox")&&a(y=>{let p=new Qt.Group,m=n==="fox"?36:30,v=Ue(new Qt.ConeGeometry(17,m,48),e,0,0,0,p);v.scale.z=.55;let A=Ue(new Qt.ConeGeometry(10.5,m*.68,48),n==="fox"?s:i,0,-2,5.4,p);A.scale.z=.4,p.position.set(y*27,38,-2),p.rotation.z=-y*.3,r.add(p)}),n==="bear"&&a(y=>{X(r,e,y*32,34,-4,14.5,14.5,9),X(r,i,y*32,34,3.5,8.5,8.5,4)}),n==="capy"&&a(y=>{X(r,e,y*30,36,-6,9,9.5,6),X(r,s,y*30,35.5,-2,4.5,5,3)}),n==="frog"&&a(y=>X(r,e,y*22,35,6,16,15.5,15)),n==="penguin"){a(p=>X(r,i,p*15,3,9,22,26,27)),X(r,i,0,-12,10,27,17,27),xe(r,e,[[0,40,2],[2,50,-2],[9,55,-5]],3.2);let y=X(r,"#f2a33c",0,-3,41,9,5.4,9);y.rotation.x=.2,X(r,"#d9822b",0,-8,38,6.5,3,6)}if(n==="panda"&&a(y=>{X(r,e,y*32,32,-4,15.5,16,9),X(r,i,y*32.5,32,3.5,10,10.5,4.5),X(r,s,y*32,30.5,7,4.6,5.5,2);let p=X(r,i,y*27,-7,16,16,13,19);p.rotation.z=y*.5;let m=X(r,i,y*18,24,27,7.5,4.6,5);m.rotation.z=-y*.35,xe(r,"#9c4526",[[y*20,2,36.5],[y*25,-7,35.5],[y*29,-17,31]],2.6)}),n==="axo"){let y="#e06f8b";a(p=>[[30,30,.95],[40,12,.35],[40,-8,-.25]].forEach(([m,v,A],b)=>{let I=[30,34,28][b],w=Math.cos(A),x=Math.sin(A);xe(r,y,[[p*m,v,-8],[p*(m+w*I*.55),v+x*I*.55+3,-11],[p*(m+w*I),v+x*I+5,-14]],4);for(let S=1;S<5;S++)for(let N of[-1,1])X(r,y,p*(m+w*I*S/4.4-x*N*5),v+x*I*S/4.4+w*N*5+3,-11,4.4,4.4,3)})),X(r,i,0,-12,12,33,18,25)}if(n==="frog")X(r,i,0,-10,8,36,21,29);else if(n==="capy"){let y=Ue(new sc(47,31,30,8,14),i,0,-8,30,r)}else n==="fox"?(a(y=>{let p=X(r,i,y*20,-12,15,21,14.5,20);p.rotation.z=y*.3}),X(r,i,0,-10,27,14,11,15)):n!=="penguin"&&n!=="axo"&&X(r,n==="bunny"?"#fffaf4":i,0,-9,31,n==="bear"?19:17,12.5,10);let o=n==="frog"?36:11,l=n==="frog"?22:n==="axo"?24:18,c=n==="frog"?21.2:n==="axo"?31.4:n==="penguin"?34.6:33.6,h=hn(s);a(t==="ok"?y=>{let p=X(r,h,y*l,o,c,5.8,7.4,3.6);p.rotation.y=n==="frog"?0:y*.42,X(r,hn("#fff"),y*l+(n==="frog"?1.8:y*1+1.5),o+3,c+3.1,1.9,2.2,1.1)}:y=>{let p=t==="happy"?1:-1,m=[];for(let v=0;v<=12;v++){let A=v/12*Math.PI;m.push([y*l-Math.cos(A)*7,o-1+p*(Math.sin(A)*5-2),c+2.2-(n==="frog"?0:Math.abs(y*l-Math.cos(A)*7)-l)*.42-Math.abs(Math.sin(A)-.5)*.2])}xe(r,h,m,1.55)});let u=n==="capy"?1:-3,f=n==="capy"?45.5:n==="fox"?42:41;/^(frog|axo|penguin)$/.test(n)||X(r,hn(n==="bunny"||n==="cat"?"#c97a78":s),0,u,f,n==="capy"?7:5.4,n==="capy"?4:3.8,3);let d=n==="frog"?37.4:n==="capy"?45.6:n==="fox"?41.6:41.2,_=n==="frog"?-4:n==="capy"?-9:-10.5;if(n==="frog"?xe(r,h,[[-15,0,34.6],[-8,-6,36.6],[0,-8,37.2],[8,-6,36.6],[15,0,34.6]],1.35):n==="axo"?xe(r,h,[[-14,-3,36.4],[-7,-8,38.4],[0,-9.5,39],[7,-8,38.4],[14,-3,36.4]],1.35):n!=="penguin"&&a(y=>xe(r,h,[[0,_+2,d],[y*2,_-1.4,d-.2],[y*5,_-1.8,d-.9],[y*7.6,_+1,d-2.2]],1.2)),n==="cat"){let y="#b0652c",p=(m,v,A=.6)=>{let b=1-(m/45)**2-((v-4)/38)**2;return[m,v,38*Math.sqrt(Math.max(.02,b))+A]};[[0,40,24,3],[-11,38,27,2.5],[11,38,27,2.5]].forEach(([m,v,A,b])=>xe(r,y,[0,1,2,3].map(I=>p(m*(1-I*.06),v-(v-A)*I/3)),b)),a(m=>{[[4,0],[-5,1]].forEach(([v,A])=>xe(r,y,[0,1,2,3].map(b=>p(m*(42.5-b*2.6-A*1.5),v+b*.5)),2.1)),[[-7,1.5],[-11,-1.5],[-15,-5]].forEach(([v,A])=>xe(r,"#fffaf0",[[m*15,v,40],[m*32,v+A*.7,39],[m*51,v+A*1.9,31]],.95))})}return a(y=>{let p=X(r,Ve("#ee8f86",{transparent:!0,opacity:.62}),y*31,-4,25,6.6,4.4,3);p.rotation.y=y*.8}),r}var od=(n,t,e,i,s,r=0,a=0,o=0)=>{let l=new Qt.Group;for(let c=0;c<9;c++){let h=c/9*Math.PI*2,u=X(l,"#fffdf7",Math.cos(h)*7,Math.sin(h)*7,0,5.6,2.9,1.4);u.rotation.z=h}return X(l,"#e9b23a",0,0,1.4,4,4,2.4),l.position.set(t,e,i),l.scale.setScalar(s),l.rotation.set(a,o,r),n.add(l),l},Fx=(n,t,e)=>{let i=Ve(t);[-1,1].forEach(s=>{let r=X(n,i,s*11.5,-32,29.5,11,7.6,4);r.rotation.z=s*.24}),X(n,e,0,-32,33,4.6,4.6,3.4)},Ox={sprout(n){xe(n,"#5f8a45",[[0,38,2],[-1,46,2],[1,54,2]],1.7),[[-1,.5],[1,.62]].forEach(([t,e])=>{let i=X(n,"#7fb05a",t*10,58+(t>0?2:0),2,11,5.4,2.6);i.rotation.z=t*e})},daisy(n){od(n,26,33,20,1.25,0,-.5,.55)},crown(n){for(let t=0;t<7;t++){let e=(t-3)*.34;od(n,Math.sin(e)*37,33+Math.cos(e)*7.5-Math.abs(t-3)*1.5,Math.cos(e)*20+2,.88,t,-.55,e)}},bow2(n){Fx(n,"#5b8fc4","#3f6f9f")},bow(n){let t=Ve("#d9596e");[-1,1].forEach(e=>{let i=X(n,t,e*11.5,-32,29.5,11,7.6,4);i.rotation.z=e*.24}),X(n,"#b53e55",0,-32,33,4.6,4.6,3.4)},badge(n){let t=new Qt.Shape;for(let i=0;i<10;i++){let s=i%2?4.4:9.4,r=i/10*Math.PI*2+Math.PI/2;t[i?"lineTo":"moveTo"](Math.cos(r)*s,Math.sin(r)*s)}let e=li(n,Ve("#efb735",{metalness:.35,roughness:.3,sheen:0}),t,1.6,-20,-60,26,1.4);e.rotation.y=-.6},goggles(n){ld(n,18,11,33)},goggles2(n){ld(n,22,36,20)}},ld=(n,t,e,i)=>{let s=hn("#56718a");[-1,1].forEach(r=>{let a=Ue(new Qt.TorusGeometry(12.6,2.5,20,64),s,r*(t-1),e,i+5,n);a.rotation.y=r*.3;let o=X(n,new Qt.MeshPhysicalMaterial({color:"#cfeaf0",transparent:!0,opacity:.3,roughness:.05}),r*(t-1),e,i+4.5,12,12,2.4);o.rotation.y=r*.3;let l=Pn(n,new Qt.MeshBasicMaterial({color:"#fff",transparent:!0,opacity:.8}),r*(t-1)-4,e+5,i+8,1.1,4);l.rotation.z=-.7,xe(n,s,[[r*(t+10),e,i+2],[r*(t+22),e+1,i-14],[r*(t+25),e+2,i-32]],2)}),xe(n,s,[[-6,e+1,i+7],[0,e+3,i+8],[6,e+1,i+7]],2)},Bx={matcha:["#8db56b","#7aa45b"],strawberry:["#efb0bf","#e39bae"],blueberry:["#7fae93","#6d9c82"],taro:["#7c8fb0","#6c7e9f"],espresso:["#e0913f","#cd7a32"],snow:["#f1f7f9","#d8e6ea"]},ps="#c9705f",Hh="#6f9aae",Wh="#fbf1dd",Qi=(n,t,e,i,s=22,r=26,a="#ffe2a0")=>{V(n,"#fffaf0",t,e,i,s,r,5,3),V(n,Ve(a,{emissive:a,emissiveIntensity:.16,roughness:.3}),t,e+3.4,i+1.6,s-7,r-7,4,2),V(n,"#fffaf0",t,e+2,i+2.6,2.2,r-4,3,1),V(n,"#fffaf0",t,e+r/2-1,i+2.6,s-4,2.2,3,1)},Bi=(n,t,e,i,s,r)=>{V(n,"#fffaf0",t,0,e-1,i+8,s+6,5,4),V(n,r,t,0,e+1,i,s,5,3),X(n,hn("#f0c04a"),t+i/2-5,s*.48,e+4.6,1.9)},Qn=(n,...t)=>t.forEach(([e,i,s])=>{X(n,"#86ad66",e,7*s,i,12*s,9*s,10*s),X(n,"#93ba72",e+8*s,5*s,i+3,8*s,7*s,8*s)}),ac=(n,t,e,i,s,r,a=0,o=0)=>li(n,t,lc([[-e/2,0],[e/2,0],[0,i]]),s,o,r,a-s/2,4),ci={hospital(n){V(n,"#f3e8d4",-86,0,0,82,122,74,7),V(n,"#f3e8d4",88,0,0,82,122,74,7),V(n,ps,-86,120,0,92,13,84,6),V(n,ps,88,120,0,92,13,84,6),V(n,Wh,0,0,6,120,186,88,8),V(n,ps,0,184,6,132,15,100,7);let t=yt(n,"#fffdf6",0,0,0,31,31,12);t.rotation.x=Math.PI/2,t.position.set(0,226,22),li(n,"#dd6a62",Da(1.75),5,0,224,28,2),yt(n,"#fffaf0",0,196,22,9,14,10),[-104,-68,70,106].forEach(e=>[24,74].forEach(i=>Qi(n,e,i,37))),[-38,0,38].forEach(e=>Qi(n,e,142,50)),Pr(n,"HOSPITAL",0,104,52,92,19,"#5f8352"),V(n,"#fffaf0",0,0,49,72,74,6,5),V(n,Ve("#a9d4dc",{roughness:.12,sheen:0}),-16,0,51,30,66,5,2),V(n,Ve("#a9d4dc",{roughness:.12,sheen:0}),16,0,51,30,66,5,2),V(n,ps,0,76,64,88,9,34,4),[-38,38].forEach(e=>yt(n,"#fffaf0",e,0,76,3.4,3.4,78)),Qn(n,[-112,46,1],[-72,48,.9],[74,48,.9],[112,46,1])},school(n){V(n,"#f5ead4",0,0,-8,226,82,74,7),V(n,Hh,0,80,-8,238,13,84,6),V(n,Wh,0,0,6,120,104,86,5),ac(n,Hh,138,44,84,106,8),X(n,"#e9b23a",0,150,0,33,33,33),yt(n,"#fffaf0",0,140,0,35,35,8),yt(n,"#a07c57",0,178,0,2,2,40);let t=V(n,"#dd6a62",17,200,0,32,18,3,1.4);t.rotation.y=-.15;let e=yt(n,"#fffaf0",0,0,0,10,10,4);e.rotation.x=Math.PI/2,e.position.set(0,122,56),li(n,"#dd6a62",Da(.6),2,0,121.5,57,.8),[-46,-23,23,46].forEach(i=>{yt(n,"#fffaf0",i,8,56,5,5.6,84),V(n,"#fffaf0",i,0,56,17,8,17,2),V(n,"#fffaf0",i,90,56,16,7,16,2)}),V(n,"#e8dcc2",0,-2,62,128,8,30,3),Bi(n,0,48,26,56,"#6f8f5c"),Pr(n,"MED SCHOOL",0,92,64,104,16,"#5f8352"),[-94,-72,72,94].forEach(i=>Qi(n,i,28,29,19,30)),Qn(n,[-104,38,.9],[-78,40,.8],[80,40,.8],[104,38,.9])},center(n){V(n,"#f3e6cc",0,0,-4,206,76,72,7),V(n,ps,0,74,-4,218,13,82,6),V(n,Wh,0,0,8,74,152,72,7);let t=Ue(new Qt.ConeGeometry(62,48,4),ps,0,178,8,n);t.rotation.y=Math.PI/4,X(n,hn("#f0c04a"),0,205,8,4.5);let e=yt(n,"#fffdf6",0,0,0,23,23,8);e.rotation.x=Math.PI/2,e.position.set(0,122,45);let i=Ue(new Qt.TorusGeometry(23,3,16,64),"#a07c57",0,122,49,n);Pn(n,"#4a3a2c",0,128,51,1.6,11);let s=Pn(n,"#4a3a2c",5,120,51,1.6,8);s.rotation.z=1.2,Pr(n,"TEST",0,68,46,50,17,"#5f8352"),Bi(n,0,46,28,50,"#6f8f5c"),[-82,-54,54,82].forEach(r=>Qi(n,r,24,32,21,30)),Qn(n,[-84,42,.9],[-54,44,.7],[60,44,.8],[88,42,.9])},library(n){V(n,"#f7ecd6",0,0,0,186,98,82,8),V(n,"#e6d6b6",0,0,2,192,12,86,4),[-1,1].forEach(t=>{let e=i=>{let s=new Qt.Shape;return s.moveTo(0,0),s.quadraticCurveTo(t*48,38+i,t*114,16+i),s.lineTo(t*114,6+i),s.quadraticCurveTo(t*48,24+i,0,-12),s};li(n,ps,e(0),100,0,104,-50,2),li(n,"#fffaf0",e(6),90,0,110,-45,2)}),V(n,ps,0,96,0,12,22,104,4),[-80,-36,36,80].forEach(t=>{yt(n,"#fffaf0",t,6,46,5.4,6,82),V(n,"#fffaf0",t,86,46,17,7,15,2)}),Bi(n,0,42,34,56,"#6f8f5c"),[-58,58].forEach(t=>{V(n,"#fffaf0",t,24,41,34,44,5,3),V(n,"#ffe2a0",t,28,43,27,36,4,2),["#7fa3bd","#cb8468","#86ad66","#a48bbb"].forEach((e,i)=>V(n,e,t-9+i*6,28,45,5,26-i%2*5,3,1))}),Qn(n,[-92,54,.8],[92,54,.8])},lab(n){V(n,"#eef1ec",0,0,0,164,88,78,8),V(n,Hh,0,86,0,178,14,90,7);let t=[[0,0],[44,0],[49,5],[46,12],[16,56],[14,64],[14,88],[17,90]].map(i=>new Qt.Vector2(...i)),e=Ue(new Qt.LatheGeometry(t,64),new Qt.MeshPhysicalMaterial({color:"#eefaf8",transparent:!0,opacity:.34,roughness:.06,side:Qt.DoubleSide}),0,100,0,n);e.castShadow=!1,Ue(new Qt.LatheGeometry([[0,1],[42,1],[46,5],[43,12],[27,36],[0,36]].map(i=>new Qt.Vector2(...i)),64),Ve("#66b9a6",{roughness:.2}),0,100,0,n),[[-12,18,42],[8,26,34],[16,12,42]].forEach(([i,s,r])=>X(n,hn("#bfe8dd"),i,100+s,r*.75,3.6)),Ue(new Qt.TorusGeometry(16,3,14,48),"#f4fbfa",0,190,0,n).rotation.x=Math.PI/2,[[4,204,7],[-7,216,5],[6,226,4]].forEach(([i,s,r])=>X(n,new Qt.MeshPhysicalMaterial({color:"#fff",transparent:!0,opacity:.75}),i,s,0,r)),Bi(n,0,40,34,56,"#6f97b3"),[-54,54].forEach(i=>Qi(n,i,26,39,32,34)),Qn(n,[-80,48,.8],[78,48,.8])},clinic(n){V(n,"#fbeee0",0,0,0,140,86,76,8),ac(n,"#dc8b7f",176,60,92,86);let t=yt(n,"#fffdf6",0,0,0,19,19,6);t.rotation.x=Math.PI/2,t.position.set(0,108,50),li(n,"#dd6a62",Da(1),3,0,107,53,1),Bi(n,0,39,34,54,"#6f97b3"),[-46,46].forEach(e=>Qi(n,e,28,38,28,32)),Qn(n,[-64,46,.8],[64,46,.8])},cafe(n){V(n,"#f8e5c8",0,0,0,108,78,72,8),V(n,"#8a6248",0,76,0,120,12,82,5);for(let i=0;i<6;i++){let s=V(n,i%2?"#fffaf0":"#dd6a62",-45+i*18,50,48,18,5,30,2);s.rotation.x=.42,X(n,i%2?"#fffaf0":"#dd6a62",-45+i*18,46,61,9,6,4)}V(n,"#fffaf0",-20,14,37,52,32,5,3),V(n,Ve("#bfe3e8",{roughness:.1}),-20,17,39,45,26,4,2),Bi(n,32,37,24,46,"#8a6248");let t=new Qt.Group;yt(t,hn("#fffdf6"),0,0,0,16,12,24),yt(t,"#6b4630",0,22,0,13.5,13.5,2.4);let e=Ue(new Qt.TorusGeometry(7,2.6,14,40),hn("#fffdf6"),18,12,0,t);t.position.set(0,88,8),n.add(t),Qn(n,[-52,44,.7])},house(n){cd(n,"#cb6b5c","#6f97b3")},house2(n){cd(n,"#6f9aae","#c98a50")},lamp(n){yt(n,"#6e6258",0,0,0,8,10,6),yt(n,"#6e6258",0,4,0,2.8,3.4,76),yt(n,Ve("#ffe9ae",{emissive:"#ffd873",emissiveIntensity:.55}),0,80,0,12,8,24,6),Ue(new Qt.ConeGeometry(18,14,6),"#6e6258",0,111,0,n),X(n,"#6e6258",0,119,0,2.6)},bench(n){[[18,-4],[18,4],[18,12]].forEach(([t,e])=>V(n,"#c08e5e",0,t,e,82,4,7,1.6)),[[28,-10],[37,-12]].forEach(([t,e])=>V(n,"#c08e5e",0,t,e,82,7,4,1.6)),[-32,32].forEach(t=>{V(n,"#6e6258",t,0,10,5,20,5,1.5),V(n,"#6e6258",t,0,-9,5,44,5,1.5)})},flowers(n){let t=X(n,"#8a6248",0,0,0,52,7,22);for(let e=0;e<13;e++){let i=-40+e*6.6,s=(e%3-1)*10,r=16+e*7%5*2.6,a=["#dd6a62","#f0b93c","#a48bbb","#ee9fae","#fffaf0"][e%5];yt(n,"#6d9a4f",i,4,s,1.1,1.1,r);for(let o=0;o<5;o++){let l=o/5*Math.PI*2;X(n,a,i+Math.cos(l)*4,r+7+Math.sin(l)*4,s+1,3.3,3.3,2.2)}X(n,e%5===1?"#c9782c":"#f0b93c",i,r+7,s+3,2.4,2.4,1.8),X(n,"#86ad66",i+3,6,s+2,4,5,3)}},fountain(n){yt(n,"#d8cbb0",0,0,0,58,60,14),yt(n,Ve("#8fcbdc",{roughness:.08,sheen:0}),0,13,0,51,51,2),Ue(new Qt.TorusGeometry(54,5,16,72),"#e8dcc4",0,14,0,n).rotation.x=Math.PI/2,yt(n,"#e8dcc4",0,12,0,6,10,34),yt(n,"#e8dcc4",0,44,0,27,10,9),yt(n,Ve("#8fcbdc",{roughness:.08,sheen:0}),0,52,0,23,23,1.4);let t=new Qt.MeshPhysicalMaterial({color:"#c8ecf4",transparent:!0,opacity:.75,roughness:.05});for(let e=0;e<8;e++){let i=e/8*Math.PI*2,s=[0,.3,.6,1].map(r=>[Math.cos(i)*24*r,54+(r<.5?r*50:24-(r-.5)*70),Math.sin(i)*24*r]);xe(n,t,s,1.7)}X(n,t,0,76,0,5,8,5)},ambulance(n){V(n,"#fffdf6",-24,12,0,92,62,52,8),V(n,"#fffdf6",42,12,0,46,34,50,8);let t=V(n,Ve("#a9d4dc",{roughness:.1,sheen:0}),30,40,0,36,27,47,8);V(n,"#fffdf6",22,62,0,32,7,48,3),V(n,"#dd6a62",-2,28,0,136,9,53,2),V(n,"#dd6a62",16,74,0,16,8,30,3);let e=yt(n,"#fffdf6",0,0,0,13,13,3);e.rotation.x=Math.PI/2,e.position.set(-32,55,27),li(n,"#dd6a62",Da(.72),2,-32,54,28.5,.8),[-46,36].forEach(i=>[-24,24].forEach(s=>{let r=yt(n,"#4a4440",0,0,0,13,13,10);r.rotation.x=Math.PI/2,r.position.set(i,13,s);let a=yt(n,"#d5d9d8",0,0,0,6,6,11.5);a.rotation.x=Math.PI/2,a.position.set(i,13,s)})),X(n,Ve("#ffe9ae",{emissive:"#ffd873",emissiveIntensity:.5}),65,26,17,3,5,5)},helix(n){yt(n,"#d8cbb0",0,0,0,32,36,9);let t,e;for(let i=0;i<26;i++){let s=i*.34,r=20+i*7.2,a=Math.cos(s)*24,o=Math.sin(s)*24;if(X(n,hn("#9a7fba"),a,r,o,6.6),X(n,hn("#dd8296"),-a,r,-o,6.6),i%2===0){let l=Pn(n,["#f0b93c","#7fa3bd","#86ad66","#dd8296"][i/2%4],0,r,0,2.5,42);l.rotation.set(0,0,Math.PI/2),l.rotation.order="YXZ",l.rotation.y=-s}}},atom(n){yt(n,"#d8cbb0",0,0,0,28,32,9),yt(n,"#b5a688",0,8,0,5,6,44),[0,1,2].forEach(t=>{let e=Ue(new Qt.TorusGeometry(48,2.6,16,96),hn("#7894a6"),0,102,0,n);e.rotation.set(1.25,0,0);let i=new Qt.Group;i.position.set(0,102,0),e.position.set(0,0,0),i.add(e),i.rotation.z=t*Math.PI/3,X(i,hn("#f0b93c"),46,14*(t-1),0,6),n.add(i)}),[[0,0,8],[8,6,2],[-8,5,3],[0,-8,4],[3,9,-3]].forEach(([t,e,i],s)=>X(n,hn(s%2?"#7fa3bd":"#dd6a62"),t,102+e,i,9))},brain(n){xe(n,"#94694a",[[0,0,0],[2,26,0],[-1,52,0],[0,76,0]],9),xe(n,"#94694a",[[0,46,0],[18,66,2],[30,84,4]],4.6);let t=[];for(let e=0;e<54;e++){let i=1-e/53*2,s=Math.sqrt(1-i*i),r=e*2.39996,a=Math.cos(r)*s,o=Math.sin(r)*s;X(n,e%2?"#eeb0b8":"#e8a3ad",a*50+(a>0?3:-3),124+i*39,o*38,14.5,12.5,13)}},mail(n){yt(n,"#94694a",0,0,0,4,4.6,42);let t=V(n,"#d5826a",0,40,0,30,18,44,3),e=yt(n,"#d5826a",0,0,0,15,15,44);e.rotation.x=Math.PI/2,e.position.set(0,58,0),V(n,"#f0b93c",17,56,8,3,16,4,1),V(n,"#fffaf0",0,48,22,20,3,1.5,.5)}},cd=(n,t,e)=>{V(n,"#fcf0da",0,0,0,92,56,68,7),ac(n,t,118,48,80,56),V(n,"#cfa98a",26,82,-12,14,34,14,3),Bi(n,0,35,24,42,e),[-29,29].forEach(s=>Qi(n,s,22,34,20,22,"#bfe3e8"));let i=yt(n,"#bfe3e8",0,0,0,7,7,5);i.rotation.x=Math.PI/2,i.position.set(0,74,41),Ue(new Qt.TorusGeometry(7.6,2,14,40),"#fffaf0",0,74,43.5,n),Qn(n,[-44,42,.7],[42,42,.7])};Object.entries(Bx).forEach(([n,[t,e]])=>{ci["tree-"+n]=i=>{xe(i,"#94694a",[[0,0,0],[2,24,0],[-1,52,0],[0,84,0]],8),[[0,122,0,42,e],[-28,96,8,31,t],[29,98,6,32,t],[0,98,24,32,t],[-15,124,14,30,t],[17,126,12,29,t],[0,146,0,29,t],[0,100,-20,34,e]].forEach(([s,r,a,o,l])=>X(i,l,s,r,a,o,o*.94,o)),n==="matcha"&&[[-24,104,34],[24,96,34],[4,132,40]].forEach(([s,r,a])=>X(i,hn("#dd6a62"),s,r,a,5.4))},ci["bush-"+n]=i=>{[[0,14,0,20],[-19,9,4,15],[20,9,4,15],[8,20,6,13],[-9,19,6,13]].forEach(([s,r,a,o],l)=>X(i,l%2?t:e,s,r,a,o,o*.9,o))}});ci.cloud=n=>{[[-52,0,0,26],[-20,16,4,36],[20,22,-2,40],[56,4,0,29],[0,-2,14,32],[34,-6,12,27],[-34,-8,12,24]].forEach(([t,e,i,s])=>X(n,"#ffffff",t,e,i,s,s*.8,s))};ci.desk=n=>{let t="#d3a06c",e="#b9824f";V(n,t,0,0,0,300,11,104,5),[-132,132].forEach(a=>V(n,e,a,-92,34,15,94,15,4)),V(n,e,0,-34,30,262,34,8,3),X(n,hn("#f0c04a"),0,-17,36,4.4);let i=new Qt.Group;[-1,1].forEach(a=>{let o=V(i,"#6f8fa3",a*24,0,0,49,2.4,60,1.2),l=V(i,"#fffaf0",a*23.4,2,0,45,3.4,55,1.4);for(let c=0;c<6;c++)V(i,"#c9bfa4",a*23.4-(c%3===2?5:0),5.3,-19+c*7.6,a<0||c<3?34-(c%3===2?10:0):.1,.5,1.2,.2)}),i.position.set(0,11,20),n.add(i),[["#d5826a",0,46,60],["#86ad66",-.12,42,56],["#e9b23a",.1,38,52]].forEach(([a,o,l,c],h)=>{let u=new Qt.Group;V(u,a,0,0,0,l,10,c*.72,2),V(u,"#fffaf0",2.4,1.6,1.4,l-3,6.8,c*.72-1,1),u.rotation.y=o,u.position.set(-110,11+h*10,-8),n.add(u)});let s=new Qt.Group;yt(s,hn("#fffdf6"),0,0,0,12,10,22),yt(s,"#6b4630",0,21,0,10.4,10.4,1.4),Ue(new Qt.TorusGeometry(6.4,2.2,14,40),hn("#fffdf6"),13,11,0,s),li(s,"#dd6a62",Da(.5),1,0,11,10.8,.6),s.position.set(82,11,22),n.add(s),yt(n,"#5f7f6a",118,11,-20,15,17,5),xe(n,"#5f7f6a",[[118,14,-20],[124,48,-24],[112,84,-20],[96,96,-10]],2.8);let r=Ue(new Qt.ConeGeometry(20,24,48,1,!0),Ve("#5f7f6a",{side:Qt.DoubleSide}),90,92,-6,n);r.rotation.z=-.5,r.rotation.x=.25,X(n,Ve("#ffe9ae",{emissive:"#ffd873",emissiveIntensity:1}),86,86,-4,8)};var zx=(n,t)=>{let[e,i,s]=cc[n];if(n==="bunny"&&X(t,"#fffaf4",0,-72,-33,10,10,9),n==="bear"&&X(t,e,0,-72,-32,7,7,6),n==="cat"&&xe(t,e,[[0,-74,-28],[4,-76,-42],[10,-66,-52],[12,-50,-52],[8,-40,-50]],4.6),n==="fox"){let r=X(t,e,5,-62,-44,12,22,12);r.rotation.x=-.75,r.rotation.z=-.2;let a=X(t,i,8,-47,-58,8,11,8.5);a.rotation.x=-.75}if(n==="capy"&&X(t,e,0,-74,-31,5,5,4),n==="penguin"&&X(t,e,0,-78,-27,8,4,9),n==="panda")for(let r=0;r<6;r++)X(t,r===5?s:r%2?i:e,4+r*1.5,-74+r*6.5-(r>3?2:0),-34-r*4.4,11.5,9,10);if(n==="axo")for(let r=0;r<5;r++)X(t,e,0,-74+r*3,-30-r*7,5-r*.6,11-r*1.2,7)};function kx(n,t){let[e,i]=cc[n],s=new Qt.Group,r=p=>{p(-1),p(1)},a=xd,o=t!=null,l=o?t*Math.PI*2:0,c=o?Math.sin(l):0,h=o?Math.abs(Math.cos(l))*3.4:0,u=new Qt.Group;X(u,e,0,-54,0,29,29,24),X(u,i,0,-56,8,19,22,18);let f=[[23,-24],[28,-32],[32,-46],[34.5,-62],[35.5,-77]].map(([p,m])=>new Qt.Vector2(p,m)),d=Ue(new Qt.LatheGeometry(new Qt.SplineCurve(f).getPoints(28).reverse(),80,.36,Math.PI*2-.72),Ve(a,{side:Qt.DoubleSide}),0,0,0,u);d.scale.z=.84,r(p=>{xe(u,a,f.map(v=>[Math.sin(p*.36)*v.x,v.y,Math.cos(.36)*v.x*.84]),1.7);let m=li(u,"#eef0ec",lc([[0,0],[p*15,3],[p*17,-10],[p*5,-24]]),1.6,p*6,-27,22.6,.9);m.rotation.y=p*.42,m.rotation.x=-.1});let _=V(u,"#eef0ec",19,-71,23.6,12,11,2.4,1.2);if(_.rotation.y=.55,V(u,"#e7e9e4",0,-60,-30.4,24,4.4,2,1.2),n==="axo"){let p=X(u,"#fff6e2",0,-58,9,24,26,20.5);p.scale.y=25,V(u,"#e9d8b4",0,-74,28.4,20,12,2.4,1.2),xe(u,"#fff6e2",[[-17,-26,17],[-15,-38,25],[-12,-46,28]],2.2),xe(u,"#fff6e2",[[17,-26,17],[15,-38,25],[12,-46,28]],2.2),X(u,"#6b8a50",-9,-52,29.6,4,4,1.6)}else{let p=hn("#35473c");xe(u,p,[[-21,-25,12],[-21,-34,22.5],[-13,-49,27.8],[0,-55,29],[13,-49,27.8],[21,-34,22.5],[21,-25,12]],2),xe(u,p,[[-21,-25,12],[-20,-22,-6],[-10,-22,-20],[0,-23,-23],[10,-22,-20],[20,-22,-6],[21,-25,12]],2),xe(u,p,[[0,-55,29],[0,-61,29.4],[0,-66,29.6]],2);let m=yt(u,Ve("#c9ced0",{metalness:.75,roughness:.28,sheen:0}),0,0,0,7.4,7.4,4.2);m.rotation.x=Math.PI/2,m.position.set(0,-71,29.6)}r(p=>{let m=new Qt.Group;m.position.set(p*30,-37,2),Pn(m,a,p*6,-12,1,8,16,0,0,p*.36),X(m,e,p*11,-26,3,8,8,8),m.rotation.x=p*c*.75,u.add(m)}),zx(n,u);let y=Yh(n,"ok");return y.rotation.z=c*.035,u.add(y),u.position.y=h,s.add(u),r(p=>{let m=-p*c,v=o?Math.max(0,p*-Math.cos(l))*8:0,A=X(s,e,p*16,-82+v,5+m*17,13,8,16);A.rotation.x=v*.05,X(s,i,p*16,-83+v,15.5+m*17,8,5,7)}),s}ci.board=n=>{[-48,48].forEach(e=>yt(n,"#94694a",e,0,0,4,5,92)),V(n,"#b9824f",0,30,0,112,60,8,4),V(n,"#e8cfa2",0,35,3,100,50,5,3);let t=V(n,"#c9705f",0,92,2,128,9,26,4);[["#fffaf0",-30,46,26,28,.06],["#f6d98a",2,50,24,24,-.08],["#cfe3e4",31,44,24,30,.05]].forEach(([e,i,s,r,a,o])=>{let l=V(n,e,i,s,6,r,a,1.6,.7);l.rotation.z=o,X(n,"#dd6a62",i,s+a-4,8,2.4);for(let c=0;c<3;c++){let h=V(n,"#b9a988",i-2,s+7+c*5,7.6,r-10-(c?0:6),1.4,.6,.2);h.rotation.z=o}}),Qn(n,[-60,6,.7],[58,8,.7])};ci.rock=n=>{[[0,12,0,26,17,18],[24,7,6,14,10,12],[-22,7,8,13,9,11]].forEach(([t,e,i,s,r,a])=>X(n,"#c3bfb2",t,e,i,s,r,a)),X(n,"#9db981",-4,26,-2,17,5,11)};ci.bridge=n=>{for(let t=0;t<13;t++){let e=(t-6)/6,i=V(n,t%2?"#c99a66":"#bd8d5a",e*108,22*(1-e*e)-2,0,17,6,96,2);i.rotation.z=-e*.36}[-1,1].forEach(t=>{let e=[];for(let i=0;i<=12;i++){let s=(i-6)/6;e.push([s*112,22*(1-s*s)+30,t*46])}xe(n,"#a97848",e,4),[-1,-.5,0,.5,1].forEach(i=>{yt(n,"#a97848",i*110,22*(1-i*i)-4,t*46,4,4.6,38),X(n,"#d9ae7a",i*110,22*(1-i*i)+37,t*46,5.4)})})};ci.plant=n=>{yt(n,hn("#fffaf0"),0,0,0,27,20,36),yt(n,"#6b4630",0,35.4,0,24,24,2);for(let t=0;t<11;t++){let e=t*2.4;X(n,t%2?"#7fae62":"#6c9a52",Math.cos(e)*15,58+t%4*9,Math.sin(e)*11,9,27,4).rotation.set(Math.sin(e)*.5,e,-Math.cos(e)*.75)}};ci.post=n=>{yt(n,"#94694a",0,0,0,4.6,5.6,128),X(n,"#d9ae7a",0,130,0,6.5);let t=li(n,"#e2685c",lc([[0,0],[58,-15],[0,-34]]),3,4,122,-1,1.6);X(n,"#c3bfb2",-9,5,5,12,8,10),X(n,"#c3bfb2",9,4,7,10,7,9)};var Ui=(n,t,e)=>({c:n,d:t,k:e}),Fi=(n,t,e,i,s=1,r=14)=>{let a="#2f2624";[-1,1].forEach(o=>{i==="sleep"?xe(n,a,[[o*r-6*s,t+1,e],[o*r,t-3*s,e+1],[o*r+6*s,t+1,e]],1.5):(X(n,a,o*r,t,e,5*s,6.8*s,3),X(n,"#fffdf8",o*r+1.6*s,t+2.6*s,e+2.6,1.7*s,2*s,1)),X(n,"#f08d8d",o*(r+10*s),t-9*s,e-3,5*s,3*s,2)}),xe(n,a,[[-6*s,t-9*s,e+1],[-3*s,t-12*s,e+2],[0,t-9.5*s,e+2],[3*s,t-12*s,e+2],[6*s,t-9*s,e+1]],1.4)},oc={mitch:Ui("#ee8f5c","#b9482f",(n,t)=>{X(n,"#ee8f5c",0,-6,0,54,38,32);let e=[];for(let i=0;i<=12;i++)e.push([-33+i*5.5,15+(i%2?6:-4),30-(i%2?6:0)-((i-6)/6)**2*8]);xe(n,"#b9482f",e,2.8),Fi(n,-9,31,t)}),rudy:Ui("#dc4f4f","#a83238",(n,t)=>{X(n,"#dc4f4f",0,-4,0,52,48,21),X(n,"#c23c42",0,-4,9,33,30,15),Fi(n,0,24,t)}),sal:Ui("#f2c14e","#d99a2b",(n,t)=>{X(n,"#f2c14e",0,0,0,46,44,40),X(n,"#fbe6a6",-15,26,23,9,6,4),Fi(n,-2,39,t)}),sid:Ui("#b8505e","#8a3443",(n,t)=>{let e="#b8505e";for(let i=0;i<=8;i++){let s=(i-4)/4*1.35;X(n,e,Math.cos(s)*-34+22,Math.sin(s)*30-3,0,31,29,29)}[[34,6,"#e8c15a"],[36,-3,"#6f9ed0"],[34,-12,"#e06a6a"]].forEach(([i,s,r],a)=>xe(n,r,[[14,s,4],[i,s+(a-1)*-3,6],[i+14,s+(a-1)*-8,6]],3.4)),Fi(n,-4,27,t,1,13)}),penny:Ui("#fff8ec","#e2647c",(n,t)=>{let e="#e2647c",i="#fff8ec";X(n,i,0,-22,0,37,32,35),yt(n,i,0,-24,0,37,37,28),X(n,e,0,24,0,37.6,34,35.6),yt(n,e,0,2,0,37.6,37.6,24),X(n,"#f7a6b6",-15,38,24,7,9,4),Fi(n,-8,36,t)}),eli:Ui("#8fc46b","#5f9a48",(n,t)=>{let e="#8fc46b";X(n,e,-22,-6,0,34,34,32),X(n,e,22,-6,0,34,34,32);let i=yt(n,e,0,0,0,33.5,33.5,44);i.rotation.z=Math.PI/2,i.position.set(0,-6,0);for(let s=0;s<9;s++){let r=-44+s*11,a=Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(r)-22)/34)**2))*33;xe(n,"#5f9a48",[[r,a-8,0],[r+(s%2?3:-3),a+3,0],[r,a+10,0]],1.7)}xe(n,"#5f9a48",[[48,-10,-8],[62,-2,-14],[70,-14,-18],[82,-4,-22],[90,-14,-26]],2.4),Fi(n,-7,32,t)}),pip:Ui("#f6e2b4","#dcb366",(n,t)=>{let e="#f6e2b4";X(n,e,0,-5,0,43,37,30);for(let s=0;s<9;s++){let r=s/9*6.283+.3,a=Math.cos(r),o=Math.sin(r);if(o<-.75)continue;let l=Pn(n,e,a*41,-5+o*36,-2,6.5,13);l.rotation.z=r-Math.PI/2,X(n,"#dcb366",a*52,-5+o*47,-2,5.5,5.5,5.5)}let i=new Qt.Group;V(i,"#e39a78",0,-5.5,0,31,11,3,2.6),V(i,"#f7c9ab",0,-4.5,1,11,9,3,1.5),i.position.set(13,20,25),i.rotation.set(-.5,.25,-.35),n.add(i),Fi(n,-9,28.5,t)}),phoebe:Ui("#5fb0a8","#3c7f86",(n,t)=>{let e="#5fb0a8",i=new Qt.Group,s=Ue(new Qt.ConeGeometry(45,34,6),"#7cc7bb",0,33,0,i),r=yt(i,e,0,-20,0,45,45,36,6),a=Ue(new Qt.ConeGeometry(45,24,6),"#4b988f",0,-32,0,i);a.rotation.x=Math.PI,i.rotation.y=Math.PI/6,n.add(i),X(n,"#f2c14e",0,52,0,5.5,5.5,5.5),V(n,"#3c7f86",0,-50,0,26,7,26,3),Fi(n,2,40,t)}),gary:Ui("#eae6f6","#8f86c9",(n,t)=>{let e="#eae6f6";X(n,e,0,-2,0,42,41,38);for(let i=0;i<22;i++){let s=1-(i+.5)/11,r=Math.sqrt(1-s*s),a=i*2.4,o=Math.cos(a)*r,l=Math.sin(a)*r;l>.55&&s<.5||X(n,e,o*41,s*40-2,l*37,10,10,10)}[[-12,25],[4,30],[17,23]].forEach(([i,s])=>X(n,"#9d94d6",i,s,30,10,8,6)),Fi(n,-6,37,t)}),nora:Ui("#b592d8","#7f5bb0",(n,t)=>{let e="#b592d8",i="#9a75c4";X(n,e,0,-6,0,42,40,36),[[-52,40,-.2],[-26,60,.2],[2,66,0],[30,58,-.2],[54,38,.2]].forEach(([s,r])=>{xe(n,e,[[s*.45,22,0],[s*.8,r*.72,0],[s,r,0]],4),xe(n,e,[[s*.85,r*.8,0],[s*.85+(s>0?-9:9),r+4,3]],2.6),X(n,i,s,r,0,6,6,6),X(n,i,s*.85+(s>0?-9:9),r+5,3,4.4,4.4,4.4)}),xe(n,e,[[30,-24,-14],[52,-40,-20],[72,-34,-24],[92,-46,-26]],3),[[50,-39,-20],[70,-35,-24]].forEach(([s,r,a])=>X(n,"#fbe6a6",s,r,a,8.5,6.5,6.5)),Fi(n,-8,35,t)})};Object.assign(ci,{store(n){V(n,"#f8ecd2",0,0,0,150,86,76,8),V(n,"#5f8352",0,84,0,164,13,88,6),ac(n,"#6f9660",150,40,76,96,0),V(n,"#f8ecd2",0,96,36,60,34,8,6),Pr(n,"STORE",0,99,42,48,17,"#c9705f");for(let e=0;e<8;e++){let i=V(n,e%2?"#fffaf0":"#86ad66",-63+e*18,54,54,18,5,34,2);i.rotation.x=.42,X(n,e%2?"#fffaf0":"#86ad66",-63+e*18,49,69,9,6,4)}V(n,"#fffaf0",-30,14,38,66,36,5,3),V(n,Ve("#ffe2a0",{emissive:"#ffe2a0",emissiveIntensity:.16}),-30,17,40,59,30,4,2),V(n,"#c08e5e",-30,17,43,59,3,6,1),[["#dd6a62",-50],["#7fa3bd",-38],["#f0b93c",-25],["#a48bbb",-12]].forEach(([e,i],s)=>{s%2?X(n,e,i,26,44,6,7,4):V(n,e,i,20,44,9,13,5,2)}),Bi(n,40,39,30,50,"#c98a50");let t=(e,i,s)=>{V(n,"#c08e5e",e,0,i,26,15,20,2);for(let r=0;r<6;r++)X(n,s,e-8+r%3*8,17,i-4+(r>2?8:0),5,5,5)};t(-58,58,"#dd6a62"),t(-30,60,"#f0b93c"),yt(n,"#94694a",66,0,50,11,9,18),X(n,"#86ad66",66,26,50,13,13,12),Qn(n,[86,34,.8],[-88,36,.8])},beach(n){let t=yt(n,"#fffaf0",0,0,0,2.6,2.6,118);t.rotation.z=-.1;let e=new Qt.Group;for(let r=0;r<8;r++){let a=r/8*6.283,o=Ue(new Qt.ConeGeometry(62,26,8,1,!1),r%2?"#fffaf0":"#e2685c",0,0,0),l=X(e,r%2?"#fffaf0":"#e2685c",Math.cos(a)*30,-3,Math.sin(a)*30,31,9,15);l.rotation.y=-a,l.rotation.z=0}X(e,"#e2685c",0,5,0,22,8,22),X(e,"#fffaf0",0,13,0,4,4,4),e.position.set(11,116,0),e.rotation.z=-.1,n.add(e),V(n,"#7fb4c9",-6,0,28,46,2.5,84,2);for(let r=0;r<4;r++)V(n,"#fffaf0",-6,1,0+r*19,46.5,2.2,6,1);V(n,"#fffaf0",-6,2,-4,34,9,16,4);let i="#e9cf93";yt(n,i,62,0,30,24,28,13),[[46,18],[78,18],[62,46]].forEach(([r,a])=>{yt(n,i,r,10,a,8,9,20),Ue(new Qt.ConeGeometry(10,13,10),i,r,36,a,n)}),yt(n,i,62,12,28,10,11,26),yt(n,"#a07c57",62,36,28,.9,.9,18),V(n,"#e2685c",68,46,28,12,8,1.2,.5),V(n,"#a9744a",62,0,55,10,11,4,2),X(n,"#f2b8a2",-58,4,40,9,5,8),X(n,"#fffaf0",-70,3,18,6,3.5,5),X(n,"#f0b93c",-52,3,66,5,2,5);let s=X(n,"#fffaf0",-62,13,-12,15,15,15);[["#e2685c",0],["#f0b93c",2.1],["#7fa3bd",4.2]].forEach(([r,a])=>X(n,r,-62+Math.cos(a)*7,15+Math.sin(a)*6,-5,7.5,7,9))},garden(n){let t=new Qt.MeshPhysicalMaterial({color:"#e2f6f0",transparent:!0,opacity:.34,side:Qt.DoubleSide}),e="#fffaf0";V(n,"#d8cbb0",0,0,-14,128,8,70,4);let i=Ue(new Qt.BoxGeometry(116,58,58),t,0,37,-14,n);i.castShadow=!1,li(n,t,lc([[-60,0],[60,0],[0,42]]),60,0,66,-44,.5);for(let r of[-58,-20,20,58])for(let a of[-43,15])V(n,e,r,8,a,4,58,4,1);for(let r of[-43,15])V(n,e,0,64,r,122,4,4,1),xe(n,e,[[-60,66,r],[0,108,r],[60,66,r]],2.4);V(n,e,0,106,-14,5,5,64,2),V(n,e,0,8,16,30,48,3,2),V(n,"#86ad66",0,11,17,22,40,3,2),[-42,-26,26,42].forEach((r,a)=>{yt(n,"#c98a50",r,8,-4,8,6,11),X(n,"#7fae62",r,27,-4,10,12,10),X(n,["#dd6a62","#f0b93c","#a48bbb","#ee9fae"][a],r+2,36,2,5,5,5)}),[[-46,44,"#dd6a62"],[46,44,"#f0b93c"]].forEach(([r,a,o])=>{V(n,"#a9744a",r,0,a,62,11,26,3),V(n,"#6b4630",r,8,a,56,5,20,2);for(let l=0;l<5;l++){let c=r-22+l*11;X(n,"#86ad66",c,17,a,6,8,6),X(n,o,c,25,a+2,4.6,4.6,4.6)}});let s=yt(n,"#7fa3bd",0,0,58,9,10,15);xe(n,"#7fa3bd",[[8,6,58],[18,12,58],[22,18,58]],2.2),xe(n,"#7fa3bd",[[-8,13,58],[-15,14,58],[-14,4,58],[-9,3,58]],1.6)},observatory(n){yt(n,"#efe6d8",0,0,0,58,62,74),yt(n,"#6f86a8",0,72,0,65,65,8);let t=X(n,"#8aa0c0",0,80,0,58,50,58);V(n,"#39435c",0,96,30,20,34,34,4);let e=new Qt.Group;yt(e,"#fffaf0",0,0,0,11,13,52),yt(e,"#c9a04a",0,48,0,14,14,8),yt(e,"#7fb4c9",0,55,0,11,11,2),e.position.set(0,100,24),e.rotation.x=.75,n.add(e),Bi(n,0,60,28,48,"#6f86a8"),[-38,38].forEach(i=>{let s=new Qt.Group;Qi(s,0,0,0,18,24),s.position.set(i,30,47),s.rotation.y=i>0?.7:-.7,n.add(s)});for(let[i,s]of[[-30,104],[34,98],[-12,122]])X(n,Ve("#ffe9ae",{emissive:"#ffd873",emissiveIntensity:.5}),i,s,Math.sqrt(Math.max(0,1-(i/58)**2-((s-80)/50)**2))*58,3,3,2);Qn(n,[-66,34,.9],[66,34,.9]),yt(n,"#94694a",-84,0,40,2,2,30),Pr(n,"STARS",-84,26,41,34,12,"#6f86a8")},plot(n){let t="#d9ae7a";for(let e of[-1,1]){for(let i=0;i<8;i++)V(n,t,e*72,0,-42+i*12,4,24,5,1.5);V(n,t,e*72,12,0,3,4,90,1)}for(let e=0;e<13;e++)V(n,t,-72+e*12,0,-46,5,24,4,1.5),(e<4||e>8)&&V(n,t,-72+e*12,0,46,5,24,4,1.5);V(n,t,0,12,-46,146,4,3,1),V(n,t,-54,12,46,40,4,3,1),V(n,t,54,12,46,40,4,3,1),yt(n,"#94694a",0,0,0,3.4,4,40),V(n,"#fffaf0",0,34,1,58,30,5,3),X(n,"#f0b93c",-14,49,4,7,7,3),V(n,"#c9bfa4",8,50,4,24,3,1,.5),V(n,"#c9bfa4",8,43,4,18,3,1,.5),Qn(n,[-44,-20,.8],[40,-16,.9]),X(n,"#b6a98a",34,3,22,9,6,8)},picnic(n){let t="#e2685c",e="#fff6e6";for(let i=0;i<5;i++)for(let s=0;s<4;s++)V(n,(i+s)%2?t:e,-36+i*18,0,-27+s*18,18.2,2.2,18.2,.6);V(n,"#b9824f",-20,2,-12,30,17,20,4),xe(n,"#8f6040",[[-33,16,-12],[-20,34,-12],[-7,16,-12]],2),yt(n,"#fffaf0",14,2,6,13,11,2.4),X(n,"#e8b766",10,8,4,6,4.4,6),X(n,"#dd6a62",19,8,8,4.6,4.6,4.6),X(n,"#86ad66",14,8,11,4,4,4),yt(n,hn("#fffdf6"),32,2,-10,6,5,10),yt(n,"#86ad66",32,11,-10,5,5,1.4)},camp(n){for(let e=0;e<9;e++){let i=e/9*6.283;X(n,"#b9b3a4",Math.cos(i)*21,4,Math.sin(i)*21,7,6,7)}[0,1,2].forEach(e=>{Pn(n,"#8a5a3a",0,7,0,4,28,0,0,Math.PI/2).rotation.set(0,e*1.05,Math.PI/2,"YXZ")});let t=(e,i,s,r)=>Ue(new Qt.ConeGeometry(i,s,9),Ve(e,{emissive:e}),0,r,0,n);t("#f08a3c",13,38,26),t("#ffc94f",8.5,26,22),X(n,Ve("#ffc94f",{emissive:1}),0,13,0,12,8,12);for(let e of[-1,1]){let i=Pn(n,"#a9744a",e*52,8,6,8.5,34,Math.PI/2,0,0);X(n,"#e0b684",e*52,8,31.6,7.6,7.6,1)}},stand(n){V(n,"#c08e5e",0,0,0,86,42,36,5),V(n,"#e0b684",0,42,2,96,6,44,3);for(let t of[-40,40])V(n,"#94694a",t,46,-12,5,58,5,1.5);for(let t=0;t<6;t++){let e=V(n,t%2?"#fffaf0":"#86ad66",-42+t*17,100,2,17,5,52,2);e.rotation.x=.22,X(n,t%2?"#fffaf0":"#86ad66",-42+t*17,94,27,8.5,6,4)}Pr(n,"MATCHA",0,13,19.5,58,15,"#5f8352"),[-28,-12].forEach(t=>{yt(n,hn("#fffdf6"),t,48,8,7,5.6,13),yt(n,"#86ad66",t,60,8,6,6,1.4)}),yt(n,"#5f8352",14,48,2,10,10,17),yt(n,"#fffaf0",14,55,2,10.4,10.4,5),yt(n,"#fffaf0",34,48,6,11,11,2),X(n,"#a9c98a",34,54,6,7,4,7)},hammock(n){for(let e of[-1,1])xe(n,"#94694a",[[e*62,0,0],[e*60,42,0],[e*66,84,0]],6),X(n,"#8db56b",e*66,100,0,28,24,26),X(n,"#7aa45b",e*52,92,8,18,15,16);let t=Ve("#7fb4c9",{side:Qt.DoubleSide});for(let e=0;e<9;e++){let i=(e-4)/4,s=20+i*i*26;V(n,e%2?"#fffaf0":"#7fb4c9",i*44,s,0,12,3,34-Math.abs(i)*12,1.4).rotation.z=i*.9}xe(n,"#e8dcc4",[[-48,48,0],[-60,60,0]],1.6),xe(n,"#e8dcc4",[[48,48,0],[60,60,0]],1.6)},cottage(n){yt(n,"#fbeedd",0,0,0,42,45,48);let e=X(n,"#d9705f",0,50,0,62,40,62);[[-26,70,40,9],[14,80,38,8],[36,62,34,7],[-44,58,26,6],[2,62,56,8]].forEach(([i,s,r,a])=>X(n,"#fff6e6",i,s,r,a,a*.8,a*.6)),Bi(n,0,42,24,36,"#6f8f5c"),[-1,1].forEach(i=>{let s=new Qt.Group;Qi(s,0,0,0,15,17),s.position.set(i*29,18,32),s.rotation.y=i*.75,n.add(s)}),V(n,"#cfa98a",26,76,-16,11,28,11,3),V(n,"#d9a86a",0,0,58,30,2.4,14,1),Qn(n,[-52,26,.6],[52,26,.6])},lights(n){for(let e of[-1,1])yt(n,"#94694a",e*54,0,0,3,3.6,88);let t=[];for(let e=0;e<=10;e++){let i=e/10*2-1;t.push([i*54,84-(1-i*i)*24,0])}xe(n,"#6e6258",t,1.2),t.slice(1,10).forEach(([e,i],s)=>X(n,Ve(["#ffd873","#ff9f8c","#bfe3a0"][s%3],{emissive:1}),e,i-5,0,5,6.4,5))},books(n){let t=0;[["#cb6f5b",84,14,58,.1],["#7fa3bd",76,16,54,-.12],["#86ad66",80,13,50,.16],["#e9b23a",66,15,48,-.05],["#a48bbb",58,12,44,.2]].forEach(([e,i,s,r,a])=>{let o=new Qt.Group;V(o,e,0,0,0,i,s,r,2.5),V(o,"#fffaf0",3,2.2,2,i-2,s-4.4,r-1,1),o.rotation.y=a,o.position.y=t,n.add(o),t+=s}),yt(n,hn("#fffdf6"),6,t,0,12,10,18),yt(n,"#86ad66",6,t+16.5,0,10.5,10.5,1.6)},bones(n){let t="#fffaf0",e="#e9dfca";yt(n,"#a07c57",0,0,0,30,33,8),yt(n,"#a07c57",0,8,-7,2.6,2.6,70),X(n,t,0,132,0,24,23,22),V(n,t,0,104,4,24,13,20,6),[-1,1].forEach(s=>{X(n,"#3b3430",s*9,130,19.5,6.4,7.4,4),X(n,"#3b3430",s*3-0,118,21,1.5,2.4,2),Pn(n,t,s*24,92,0,3.2,16,0,0,1.25*s),Pn(n,t,s*9,24,0,3.6,24),X(n,t,s*9,39,0,5,5,5),X(n,t,s*9,10,4,7,4,10)});for(let s=-2;s<3;s++)V(n,e,s*4,106,14.3,.9,5,1,.3);for(let s=0;s<7;s++)X(n,t,0,46+s*8.5,0,5,4.4,5);for(let s=0;s<4;s++){let r=Ue(new Qt.TorusGeometry(16-s*1.4,2.3,8,24),t,0,88-s*9,3,n);r.rotation.x=Math.PI/2,r.scale.y=.72}let i=X(n,t,0,44,0,17,7,10);Pn(n,t,-33,76,0,3.2,18,0,0,-.15),X(n,t,-35,62,2,5,6,4),Pn(n,t,35,104,2,3.2,18,0,0,-.35),X(n,t,39,120,3,5,6,4)},scope(n){let t="#4f6b7c",e="#f4f1e8";V(n,t,0,0,2,62,9,52,4),xe(n,e,[[0,8,-18],[0,46,-28],[0,92,-12]],8),V(n,t,0,38,6,46,5,34,2),V(n,"#bfe3e8",0,43,8,18,1.4,8,.5),X(n,"#a48bbb",0,45,8,3,1,2);let i=new Qt.Group;yt(i,e,0,0,0,10,10,44),yt(i,t,0,44,0,7,7,20),yt(i,"#2f2a26",0,63,0,8.5,7.5,5),yt(i,t,0,-12,0,6,8,13),yt(i,"#c9a04a",0,-21,0,3.4,5,10),i.position.set(0,74,-1),i.rotation.x=-.28,n.add(i);for(let s of[-1,1]){let r=yt(n,"#2f2a26",0,0,0,8,8,5);r.rotation.z=Math.PI/2,r.position.set(s*11,30,-25)}}});var Gx=new mi({vertexColors:!0}),Vx=new mi({vertexColors:!0,side:kn}),Zh=new mi({vertexColors:!0,emissive:"#ffcf70",emissiveIntensity:.12}),Hx=new mi({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1}),Ke=n=>{n.updateMatrixWorld(!0);let t={a:[],l:[],t:[],d:[]},e=new le,i=[];n.traverse(s=>{if(!s.isMesh)return;if(s.material.map){i.push(s);return}let r=s.geometry.clone();for(let c of Object.keys(r.attributes))/^(position|normal)$/.test(c)||r.deleteAttribute(c);r.index&&(r=r.toNonIndexed()),r.applyMatrix4(s.matrixWorld);let a=r.attributes.position.count,o=new Float32Array(a*3),l=s.material.color;for(let c=0;c<a;c++)o[c*3]=l.r,o[c*3+1]=l.g,o[c*3+2]=l.b;r.setAttribute("color",new Nn(o,3)),t[s.material.transparent?"t":s.material.glow?"l":s.material.side===kn?"d":"a"].push(r)});for(let[s,r]of[["a",Gx],["d",Vx],["l",Zh],["t",Hx]])if(t[s].length){let a=new nn(ad(t[s]),r);a.castShadow=s!=="t",a.receiveShadow=s!=="t",e.add(a)}for(let s of i){let r=new nn(s.geometry,s.material);r.applyMatrix4(s.matrixWorld),e.add(r)}return e},Na={},yd=n=>Na[n]??=(()=>{let t=new le;return ci[n](t),Ke(t)})(),Ql=n=>yd(n).clone(),Wx={},Xx=(n,t="#fbfaf6")=>Wx[n+t]??=(()=>{rc=!0,xd=t;try{if(oc[n]){let d=oc[n],_=m=>{let v=new le;return m(v),Ke(v)},y=m=>_(v=>{Pn(v,d.c,m*15,-2,1,6.5,18,0,0,m*.6),X(v,d.d,m*22,-14,3,7.5,7.5,7.5)}),p=m=>_(v=>{n==="sal"?xe(v,d.d,[[0,26,0],[m*6,14,0],[m*-3,2,0],[m*5,-10,0],[0,-20,2]],5):(Pn(v,d.c,0,5,0,7,34),X(v,d.d,0,-20,5,12,7.5,15))});return{body:new le,head:_(m=>d.k(m,"ok")),sleep:_(m=>d.k(m,"sleep")),arm:{"-1":y(-1),1:y(1)},leg:{"-1":p(-1),1:p(1)}}}let[e,i]=cc[n],s=t,r=d=>{let _=new le;return d(_),Ke(_)},a=kx(n,null),o=a.children[0],l=o.children.filter(d=>d.isGroup&&Math.abs(d.position.x)===30),c=o.children[o.children.length-1],h=new le;[...o.children].forEach(d=>{!l.includes(d)&&d!==c&&h.add(d)});let u=d=>r(_=>{Pn(_,s,d*6,-12,1,8,16,0,0,d*.36),X(_,e,d*11,-26,3,8,8,8)}),f=d=>r(_=>{X(_,e,0,-20,5,13,8,16),X(_,i,0,-21,15.5,8,5,7),Pn(_,e,0,-8,0,8,12)});return{body:Ke(h),head:r(d=>d.add(Yh(n,"ok"))),sleep:r(d=>d.add(Yh(n,"sleep"))),arm:{"-1":u(-1),1:u(1)},leg:{"-1":f(-1),1:f(1)}}}finally{rc=!1}})(),qx={},jl=n=>qx[n]??=(()=>{let t=new le;return Ox[n](t),Ke(t)})(),Pa=(n,t=0,e,i)=>{let s=Xx(n,e),r=new le,a=new le,o=new le,l=new le;a.add(s.body.clone());let c=s.head.clone(),h=s.sleep.clone();h.visible=!1,o.add(c,h);let u={},f={};for(let _ of[-1,1]){let y=s.arm[_].clone();y.position.set(_*30,-37,2),a.add(y),u[_]=y;let p=s.leg[_].clone();p.position.set(_*16,-62,0),l.add(p),f[_]=p}let d=t>=4?"crown":t===3?"daisy":t>=1?"sprout":"";if(d){let _=jl(d).clone();n==="frog"&&(_.position.y=13),o.add(_)}return i&&n==="bunny"?a.add(jl("bow2").clone()):t>=2&&a.add(jl("bow").clone()),t>=5&&a.add(jl("badge").clone()),a.add(o),l.add(a),l.position.y=90,r.add(l),r.scale.setScalar(.86),{k:n,g:r,up:a,hd:o,h:c,z:h,arms:u,legs:f,sh:l}},hd={read(n){let t=new le;for(let i of[-1,1]){let s=new le;V(s,"#6b8a50",i*17,-21,0,34,44,3,1.4),V(s,"#fffaf0",i*16,-19.5,-3.4,30,40,5,1.4),V(s,"#f3e6cc",i*18,-6,2,16,12,1.2,.5),s.rotation.y=i*.3,t.add(s)}V(t,"#4d6638",0,-21,1,5,44,4,1.5),n.add(Ke(t));let e=new le;return V(e,"#fffdf6",15,-18,0,29,38,.8,.3),e.position.z=-6,n.add(e),n.rotation.x=.42,{y:-42,z:50,up:8,arm:[-1.2,-.12],t(i,s){let r=(i*.16+s*.3)%1,a=r<.13?r/.13:0;e.visible=a>0,e.rotation.y=.35+(Math.PI-.7)*a}}},write(n){let t=new le;V(t,"#c08e5e",0,-24,0,46,56,3,2),V(t,"#fffdf6",0,-22,-2.4,39,48,2,.6),V(t,"#8d959a",0,27,-2.5,17,6,5,1.5);for(let s=0;s<5;s++)V(t,"#a9bccb",-3+s%2*-3,12-s*7,-4,26-s%3*5,1.4,.8,.3);n.add(Ke(t));let e=new le;yt(e,"#f0b93c",0,3,0,2.2,2.2,25,8),yt(e,"#f3d9b4",0,0,0,2.2,.5,4,8),yt(e,"#dd8296",0,28,0,2.3,2.3,4,8);let i=Ke(e);return n.add(i),n.rotation.x=1.4,{y:-46,z:46,arm:[-1.1,-.2],w:1,t(s,r){let a=(s*.55+r)%1,o=Math.floor((s*.55+r)%4);i.position.set(14-a*24,8-o*7+Math.sin(s*16)*1.2,-5),i.rotation.set(-1,0,-.5)}}},cards(n){let t=["#cb6f5b","#7fa3bd","#e9b23a","#86ad66"],e=new le;t.forEach((r,a)=>{let o=new le;V(o,"#fffdf6",0,-17,-a*1.8,27,36,1.4,1),V(o,r,0,-13,-a*1.8+1,19,28,1,1),o.position.x=(a-1.5)*9-10,o.rotation.z=(1.5-a)*.2,e.add(o)}),n.add(Ke(e));let i=new le;V(i,"#fffdf6",0,-18,0,29,38,2,1),V(i,"#6b8a50",0,-14,1.3,21,30,1,1),X(i,"#fffdf6",0,1,2,6,6,.8),V(i,"#c9bfa4",0,4,-1.4,19,2,1,.4),V(i,"#c9bfa4",0,-2,-1.4,15,2,1,.4);let s=Ke(i);return s.position.set(29,2,3),n.add(s),n.rotation.x=.25,{y:-43,z:50,up:20,arm:[-1.25,-.02],t(r,a){let o=(r*.32+a*.3)%1,l=o<.16?o/.16:o<.5?1:o<.66?1-(o-.5)/.16:0;s.rotation.y=Math.PI*l,s.position.y=2+Math.sin(Math.PI*(l%1))*7}}},laptop(n){let t=new le;V(t,"#d5dadd",0,0,0,66,4,42,1.8);for(let i=0;i<3;i++)V(t,"#8d959a",0,3.6,-12+i*8,54,1.4,5.5,.6);let e=new le;return V(e,"#d5dadd",0,0,0,66,44,3.4,1.8),V(e,Ve("#dfeefa",{emissive:1}),0,3,-1.7,59,37,1,.6),X(e,"#6b8a50",-5,23,2,7,4,1),X(e,"#86ad66",6,25,2,8,4.5,1),e.position.set(0,3,21),e.rotation.x=.3,t.add(e),n.add(Ke(t)),{y:-60,z:50,table:1,arm:[-1.1,-.18],type:1,t(){}}},matcha(n){let t=new le;yt(t,"#fffaf0",0,-14,0,13,10,25,20),yt(t,"#86ad66",0,8.5,0,11.6,11.6,2,18);let e=[];for(let s=0;s<=8;s++){let r=-1.4+s*.35;e.push([12+Math.cos(r)*8,-2+Math.sin(r)*8,0])}xe(t,"#fffaf0",e,2.3),V(t,"#cb6f5b",0,-6,11.5,7,6,1.6,.7),n.add(Ke(t));let i=[0,1,2].map(s=>{let r=X(n,Ve("#ffffff",{transparent:!0,opacity:.5}),0,18,0,3.4);return r.castShadow=!1,r});return{y:-44,z:46,arm:[-1.35,-.62],sip:1,t(s,r,a){i.forEach((o,l)=>{let c=(s*.35+l/3)%1;o.position.set(Math.sin(s*1.6+l*2)*3,14+c*26,0),o.scale.setScalar(3.6*(1-c)+.6),o.visible=a})}}}},ud=(n,t,e,i,s,r)=>{if(n.pr&&n.pk!==t&&(n.up.remove(n.pr),n.pr=null),!hd[t]||!i)return n.pr&&(n.pr.visible=!1),null;if(!n.pr){let l=new le;n.pi=hd[t](l),n.pr=l,n.pk=t,n.up.add(l)}let a=n.pi,o=a.sip?Math.max(0,Math.sin(s*.55+r)-.72)/.28:0;return n.pr.visible=!0,n.pr.position.set(0,a.y+(e?a.table?10:a.up||13:0)+o*15,a.z+(e?a.table?26:4:0)+o*2),a.t(s,r,s>0),{...a,s:o}},La=(n,t,e,i,s)=>{n.b.pr&&(n.b.pr.visible=!1);let r=e/13,a=t?Math.sin(r):0,o=t?Math.abs(Math.cos(r))*5:Math.sin(i*2+n.o)*.8;for(let l of[-1,1])n.b.arms[l].rotation.x=l*a*.85,n.b.legs[l].rotation.x=-l*-a*-.8,n.b.legs[l].position.y=-62+(t?Math.max(0,l*-Math.cos(r))*5:0);n.b.up.position.y=o,n.b.up.rotation.z=t?a*.05:0,n.b.up.rotation.x=t?.06:0,n.b.hd.rotation.z=t?-a*.06:Math.sin(i*.9+n.o)*.03,n.b.h.visible=!s,n.b.z.visible=s},Oi=1e3,De=Math.PI/180,tn=Oi*De,Ze=n=>(n%360+540)%360-180,Kn=n=>-8+2*Math.sin(3*n*De),yi=n=>28+2*Math.sin(2*n*De+1),Jh=n=>-31+3*Math.sin(2*n*De)+1.8*Math.sin(5*n*De+1),Ua=n=>-52+4*Math.sin(n*De*7),Xh=[17,109,-140,-17],Yx=[["bench","bench",-25,-15.5,1.5],["room","house",-30,37,1.5],["library","library",0,2.6,1.45],["cafe","cafe",44,37,1.5]],fd={beach:[72,-22.5,1.25],garden:[78,3.5,1.3],observatory:[-78,38,1.35]},tc=[45.6,-19.6],dd=["bunny","cat","bear","frog","fox","capy"],ec={bench:[[-19,9,5,0,"sit"],[19,9,5,0,"sit"]],picnic:[[-54,-17,4,1.2,"eat"],[54,-17,4,-1.2,"eat"]],camp:[[-52,-4,6,1.57,"warm"],[52,-4,6,-1.57,"warm"]],stand:[[-22,0,58,3.14,"sip"],[26,0,58,3.14,"sip"]],hammock:[[0,8,2,0,"nap"]],cottage:[[0,0,62,3.14,"in"]],flowers:[[0,0,38,3.14,"smell"]],fountain:[[0,0,84,3.14,"look"]]},Zx=[["store","store",39,-15.5,1.35],["hospital","hospital",-33,2.6,1.05],["today","board",-3,-15.5,1.75],["progress","center",36,2.6,1.15],["school","school",6,38.5,1.3]];var $i={store:[84,58],beach:[80,60],garden:[74,56],observatory:[84,58],plot:[78,48],picnic:[46,36],camp:[58,28],stand:[48,26],hammock:[74,22],cottage:[56,50],lights:[56,8],books:[42,30],bones:[40,24],scope:[32,28],atom:[30,28],helix:[34,30],brain:[16,14],tutorb:[26,16],post:[14,12],house:[58,42],house2:[58,42],mail:[14,12],desk:[165,66],board:[68,12],hospital:[134,48],library:[116,48],center:[114,46],school:[126,44],flowers:[52,22],tree:[12,12],lamp:[8,8],bench:[42,16],fountain:[62,46],ambulance:[74,28],cafe:[62,46],clinic:[80,44],lab:[92,44],rock:[34,18],bush:[26,16]},pd={store:140,beach:130,garden:112,observatory:150,plot:60,picnic:36,camp:60,stand:115,hammock:115,cottage:105,lights:90,books:90,bones:150,scope:130,atom:150,helix:205,brain:140,tutorb:168,post:128,house:150,house2:150,mail:80,desk:90,board:110,hospital:260,library:150,center:215,school:200,flowers:36,tree:170,lamp:120,bench:46,fountain:90,ambulance:90,cafe:130,clinic:150,lab:235},ms=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),Ir=(n,t)=>{let e=Math.cos(t*De),i=Math.abs(Ze(n-Ua(t)))*tn*e,s=(t-Jh(n))*tn,r=-150*ms(60,-420,s);return t<56&&(r-=62*ms(94,38,i)*(1-ms(50,56,t))),r+=330*Math.pow(ms(56,90,t),1.3)+(t>50?16*Math.sin(n*De*5)*ms(50,60,t)*e:0),r},ic=(n,t,e=new B)=>{let i=n*De,s=t*De;return e.set(Math.sin(i)*Math.cos(s),Math.sin(s),Math.cos(i)*Math.cos(s))},nc=n=>{let t=n.length();return[Math.atan2(n.x,n.z)/De,Math.asin(n.y/t)/De]},qh=new B,md=new B,Fa=new B,gd=new Ge,vi=(n,t,e,i=0,s)=>(ic(t,e,Fa),qh.set(Math.cos(t*De),0,-Math.sin(t*De)),md.crossVectors(Fa,qh),gd.makeBasis(qh,Fa,md.negate()),n.quaternion.setFromRotationMatrix(gd),i&&n.rotateY(i),n.position.copy(Fa).multiplyScalar(Oi+(s??Ir(t,e))),n),Jx="uniform float uT;uniform vec3 cG,cG2,cP,cS,cW,cW2;varying vec3 vP;const float DD=.01745329;float md(float x){return mod(x+540.,360.)-180.;}float pA(float o){return -8.+2.*sin(3.*o*DD);}float pB(float o){return 28.+2.*sin(2.*o*DD+1.);}float shr(float o){return -31.+3.*sin(2.*o*DD)+1.8*sin(5.*o*DD+1.);}float rv(float l){return -52.+4.*sin(l*DD*7.);}float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=0.;for(int k=0;k<8;k++){vec3 o=vec3(k&1,(k>>1)&1,(k>>2)&1);vec3 w=mix(1.-f,f,o);n+=w.x*w.y*w.z*hs(i.xy+o.xy+(i.z+o.z)*17.);}return n;}",_d=(n,t,e)=>{n.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+Jx+(e.st?"uniform vec3 st[24];":"")).replace("#include <color_fragment>",`#include <color_fragment>
`+t)}},$x="float r=length(vP),lat=asin(vP.y/r)/DD,lon=atan(vP.x,vP.z)/DD,c=cos(lat*DD),u=17.453;float n=ns(vP/150.),n2=ns(vP/38.);float w=(n2-.5)*9.;float d=min(abs(lat-pA(lon)),abs(lat-pB(lon)))*u;for(int i=0;i<24;i++){vec3 s=st[i];if(s.x>900.)break;float a=abs(md(lon-s.x))*u*c;float b=max(s.y-lat,lat-s.z)*u;d=min(d,length(vec2(a,max(b,0.)))+(s.z-s.y<14.?9.:0.));}float ds=(lat-shr(lon))*u,dr=abs(md(lon-rv(lat)))*u*c;vec3 g=mix(cG,cG2,smoothstep(.35,.7,n)*.55);vec2 q=vec2(lon*u*c,lat*u)/44.;vec2 qi=floor(q);vec2 qf=fract(vec2(q.x+mod(qi.y,2.)*.5,q.y))-.5;float tri=step(max(abs(qf.x)*1.7+qf.y*1.0,-qf.y),.17);g*=1.-.05*tri*step(abs(lat),50.);float pt=smoothstep(47.,41.,d+w);float rim=smoothstep(56.,50.,d+w)-pt;g=mix(g,g*.86,rim);vec3 pc=cP*(.95+.09*n2);pc*=1.-.1*step(.77,ns(vP/11.));g=mix(g,pc,pt*step(lat,48.));float sand=smoothstep(150.,120.,ds+w*2.);sand=max(sand,smoothstep(92.,84.,dr+w)*step(lat,57.));g=mix(g,cS*(.96+.07*n2),sand);g=mix(g,cS*.8,smoothstep(20.,-60.,ds)*.6);float sn=smoothstep(66.,70.,lat+n2*4.);g=mix(g,vec3(.93,.96,.98),sn);diffuseColor.rgb=g;",Kx="float r=length(vP),lat=asin(vP.y/r)/DD,lon=atan(vP.x,vP.z)/DD,c=cos(lat*DD),u=17.453;float ds=-(lat-shr(lon))*u-14.,dr=abs(md(lon-rv(lat)))*u*c;float k=lat>shr(lon)?64.-dr:ds;float wv=ns(vP/26.+vec3(0.,uT*.5,uT*.2));vec3 g=mix(cW,cW2,smoothstep(0.,420.,ds));float f=smoothstep(16.,8.,k+wv*9.)+smoothstep(4.,0.,abs(mod(k-uT*11.,70.)-6.+wv*8.)-1.5)*smoothstep(150.,30.,k)*.55;g=mix(g,vec3(1.),clamp(f,0.,1.)*.75);g+=.09*smoothstep(.72,.8,ns(vP/vec3(34.,12.,34.)+vec3(uT*.35,0.,0.)));diffuseColor.rgb=g;",sn=360,ks=-34,Ki=86;window.Globe=(()=>{let n=0,t=-3,e=0,i=0,s=0,r=()=>{let C=Math.min(devicePixelRatio||1,1.75);f.setPixelRatio([C,Math.min(C,1.25),1,.75][e]),e>1&&f.shadowMap.enabled&&(f.shadowMap.enabled=!1,y.castShadow=!1,d.traverse(F=>{F.material&&[].concat(F.material).forEach(rt=>rt.needsUpdate=!0)}))},a,o,l=null,c,h="",u,f,d,_,y,p,m,v,A,b=[],I,w=0,x=0,S=()=>{},N={},D="",k=[],H,G,L,Z=[],K=null,q,W="far",j=1150,it=3e3,Mt=1150,Xt=0,ye=0,$={lon:0,lat:-8},Ft=0,It=null,qt=new Map,Pt=0,kt={},ze=null,Vt=null,se=null,Ie=new B,lt="",Lt=[],_t=!1,Yt=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,At=0,fe=0,jt=null,Me=(C,F)=>C+Math.random()*(F-C),Ee=C=>getComputedStyle(document.body).getPropertyValue("--"+C).trim()||"#c3d3a2",Ne=C=>new ce(Ee(C)),z=(C,F)=>{let rt=((Math.floor(C)+180)%360+360)%360,ot=Math.floor(F-ks);return ot<0||ot>=Ki||!!G[ot*sn+rt]},un=()=>{let C=new Uint8Array(sn*Ki);for(let F=0;F<Ki;F++)for(let rt=0;rt<sn;rt++){let ot=ks+F+.5,J=rt-179.5,ht=Math.cos(ot*De);(ot<Jh(J)+1.6||ot>51)&&(C[F*sn+rt]=1),Math.abs(Ze(J-Ua(ot)))*tn*ht<96&&Math.min(Math.abs(ot-Kn(J)),Math.abs(ot-yi(J)))>1.1&&(C[F*sn+rt]=1)}for(let F of k){if(!F.f)continue;let rt=Math.cos(F.lat*De),ot=(F.f[0]*F.s+16)/tn/rt,J=(F.f[1]*F.s+14)/tn,ht=F.lat+F.s*F.f[1]*0/tn;for(let Ct=ht-J;Ct<=ht+J;Ct+=.5)for(let g=F.lon-ot;g<=F.lon+ot;g+=.5){let R=((Math.floor(g)+180)%360+360)%360,T=Math.floor(Ct-ks);T>=0&&T<Ki&&(C[T*sn+R]=1)}}return C},de=(C,F)=>{if(F=Math.max(ks+1,Math.min(50,F)),!z(C,F))return[C,F];for(let rt=1;rt<50;rt++){let ot=null,J=1e9;for(let ht=0;ht<rt*8;ht++){let Ct=ht/(rt*8)*6.283,g=C+Math.cos(Ct)*rt/Math.max(.5,Math.cos(F*De)),R=F+Math.sin(Ct)*rt;if(!z(g,R)){let T=((g-C)*Math.cos(F*De))**2+(R-F)**2;T<J&&(J=T,ot=[Ze(g),R])}}if(ot)return ot}return[0,-8]},ke=(C,F,rt,ot=0)=>{let[J,ht]=$i[C]||[20,20],Ct=gs[C]||1.2,g=Math.abs(Math.cos(ot)),R=Math.abs(Math.sin(ot)),T=(J*g+ht*R)*Ct/tn,E=(J*R+ht*g)*Ct/tn,O=(et,ft)=>{let ct=Math.cos(ft*De);if(Math.min(Math.abs(ft-Kn(et)),Math.abs(ft-yi(et)))<E+2.6||ft>-9&&ft<30&&Xh.some(ut=>Math.abs(Ze(et-ut))*ct<T+2.6))return!1;for(let ut=-1;ut<=1;ut+=.5)for(let Ut=-1;Ut<=1;Ut+=.5)if(z(et+ut*T/ct,ft+Ut*E))return!1;return!0};if(O(F,rt))return[Ze(F),rt];for(let et=.8;et<26;et+=.8)for(let ft=0,ct=Math.max(8,et*6|0);ft<ct;ft++){let ut=ft/ct*6.283,Ut=F+Math.cos(ut)*et/Math.max(.5,Math.cos(rt*De)),Wt=rt+Math.sin(ut)*et;if(O(Ut,Wt))return[Ze(Ut),Wt]}return de(F,rt)},Et=(C,F)=>{let rt=Ze(F[0]-C[0]),ot=F[1]-C[1],J=Math.ceil(Math.hypot(rt,ot)/.35);if(Math.abs(rt)>60)return!1;for(let ht=1;ht<J;ht++)if(z(C[0]+rt*ht/J,C[1]+ot*ht/J))return!1;return!0},We=(C,F)=>{if(C=de(...C),F=de(...F),Et(C,F))return[F];let rt=xt=>Math.floor(xt[1]-ks)*sn+((Math.floor(xt[0])+180)%360+360)%360,ot=rt(C),J=rt(F),ht=new Float64Array(sn*Ki).fill(1e9),Ct=new Int32Array(sn*Ki).fill(-1),g=[],R=J%sn,T=J/sn|0,E=[...Array(Ki)].map((xt,tt)=>Math.cos((ks+tt+.5)*De)),O=xt=>{let tt=Math.abs(xt%sn-R);return tt=Math.min(tt,sn-tt),Math.hypot(tt*.62,(xt/sn|0)-T)},et=(xt,tt)=>{let $t=g.length;for(g.push([tt,xt]);$t;){let Zt=$t-1>>1;if(g[Zt][0]<=g[$t][0])break;[g[Zt],g[$t]]=[g[$t],g[Zt]],$t=Zt}},ft=()=>{let xt=g[0],tt=g.pop();if(g.length){g[0]=tt;let $t=0;for(;;){let Zt=$t*2+1;if(Zt>=g.length||(Zt+1<g.length&&g[Zt+1][0]<g[Zt][0]&&Zt++,g[$t][0]<=g[Zt][0]))break;[g[Zt],g[$t]]=[g[$t],g[Zt]],$t=Zt}}return xt[1]};ht[ot]=0,et(ot,O(ot));let ct=new Uint8Array(sn*Ki);for(;g.length;){let xt=ft();if(xt===J)break;if(ct[xt])continue;ct[xt]=1;let tt=xt%sn,$t=xt/sn|0;for(let Zt=-1;Zt<2;Zt++)for(let ge=-1;ge<2;ge++){if(!ge&&!Zt)continue;let we=$t+Zt,Nt=(tt+ge+sn)%sn;if(we<0||we>=Ki)continue;let Ae=we*sn+Nt;if(G[Ae]||ge&&Zt&&(G[$t*sn+Nt]||G[we*sn+tt]))continue;let Te=ht[xt]+Math.hypot(ge*E[$t],Zt);Te<ht[Ae]&&(ht[Ae]=Te,Ct[Ae]=xt,et(Ae,Te+O(Ae)))}}if(Ct[J]<0)return[];let ut=[F];for(let xt=Ct[J];xt!==ot&&xt>=0;xt=Ct[xt])ut.push([xt%sn-179.5,ks+(xt/sn|0)+.5]);ut.reverse();let Ut=[],Wt=C,ie=0;for(;ie<ut.length;){let xt=ie;for(let tt=ie+1;tt<Math.min(ut.length,ie+45);tt++)Et(Wt,ut[tt])&&(xt=tt);Ut.push(Wt=ut[xt]),ie=xt+1}return Ut},ne=(C,F,rt,ot,J={})=>{let ht=Ql(C);ht.scale.setScalar(ot),vi(ht,F,rt,J.yaw||0,J.h),H.add(ht);let Ct={n:C,lon:F,lat:rt,s:ot,f:J.solid===!1?null:$i[C],g:ht,...J};return k.push(Ct),Ct},te=(C,F)=>{let rt=yd(C),ot=new Ge,J=new le;for(let ht of rt.children){let Ct=new dr(ht.geometry,ht.material,F.length);Ct.castShadow=ht.castShadow&&!/^(grass|f[wby]|flowers|bush)/.test(C),Ct.receiveShadow=!0,F.forEach(([g,R,T,E=0],O)=>{vi(J,g,R,E),J.scale.setScalar(T),J.updateMatrix(),Ct.setMatrixAt(O,J.matrix)}),Ct.computeBoundingSphere(),H.add(Ct)}if($i[C])for(let[ht,Ct,g]of F)k.push({n:C,lon:ht,lat:Ct,s:g,f:$i[C]})},P=C=>{let F=29,rt=()=>(F=F*16807%2147483647)/2147483647,ot=(T,E,O)=>{let et=Math.cos(E*De);return E<Jh(T)+6||Math.abs(Ze(T-Ua(E)))*tn*et<150||O>40&&(E<Kn(T)&&E>Kn(T)-11||E<yi(T)&&E>yi(T)-9)||E<50&&(Math.min(Math.abs(E-Kn(T)),Math.abs(E-yi(T)))*tn<O+52||Xh.some(ft=>E>-9&&E<30&&Math.abs(Ze(T-ft))*tn*et<O+52))?!1:!C.some(([ft,ct,ut,Ut])=>Math.abs(Ze(T-ft))*tn*et<ut+O&&E>ct-Ut&&E<ct+3+O/tn)},J=(T,E,O,et,ft,ct)=>{let ut=[];for(let Ut=0;Ut<T*14&&ut.length<T;Ut++){let Wt=O+rt()*(et-O),ie=rt()*360-180;ot(ie,Wt,E)&&!ut.some(xt=>Math.hypot(Ze(xt[0]-ie)*Math.cos(Wt*De),xt[1]-Wt)*tn<E*2.2)&&ut.push([ie,Wt,ft+rt()*(ct-ft),rt()*6.28])}for(let Ut of ut)C.push([Ut[0],Ut[1],E*.8,3]);return ut},ht=N.theme;te("tree-"+ht,J(_t?13:17,52,-24,50,1.15,1.7)),te("tree-"+(ht==="snow"?"snow":ht),J(5,46,50,63,1,1.4)),te("tree-snow",J(6,44,66,80,.8,1.2)),te("bush-"+ht,J(9,28,-26,50,.9,1.35)),te("rock",J(4,34,-27,58,.8,1.5)),te("flowers",J(_t?6:9,44,-22,48,.8,1.1));let Ct=new le;for(let T=0;T<5;T++){let E=T*1.257,O=Ue(new gr(2.1,13+T%2*5,4),Ee("stem"),Math.cos(E)*4,6,Math.sin(E)*4,Ct);O.rotation.z=-Math.cos(E)*.35,O.rotation.x=Math.sin(E)*.35}Na.grass=Ke(Ct);let g=T=>{let E=new le;Ue(new Ci(.9,.9,14,4),Ee("stem"),0,7,0,E);for(let O=0;O<5;O++){let et=O*1.257;X(E,T,Math.cos(et)*4.4,15,Math.sin(et)*4.4,3.4,2,3.4)}return X(E,"#f0b93c",0,16,0,2.7,2.2,2.7),Ke(E)};Na.fw=g("#fffaf0"),Na.fb=g(Ee("bloom")),Na.fy=g("#f0c95a");let R=T=>{let E=[];for(let O=0;O<T*4&&E.length<T;O++){let et=rt()*360-180,ft=-25+rt()*84;ot(et,ft,4)&&E.push([et,ft,.9+rt()*.8,rt()*6.28])}return E};te("grass",R(_t?130:210)),te("fw",R(_t?26:44)),te("fb",R(_t?14:24))},M=()=>{H&&(d.remove(H),H.traverse(J=>J.isInstancedMesh&&J.dispose())),H=new le,d.add(H),k=[];let C=[],F=(J,ht)=>C.push(ht<Kn(J)?[J,ht+1.5,Kn(J)]:[J,ht<20?Kn(J):yi(J),ht-1]);for(let[J,ht,Ct,g,R]of Zx)ne(ht,Ct,g,R,{id:J,h:ht==="desk"?66:void 0}),F(Ct,g);for(let[J,ht,Ct,g,R]of Yx){if(ht!=="bench"&&F(Ct,g),N.built[J]){ne(ht,Ct,g,R,{id:"sp-"+J});continue}let T=new le,E=new nn(new as(96,108,40),new ri({color:"#fffaf0",transparent:!0,opacity:.85}));E.rotation.x=-Math.PI/2,E.position.y=5;let O=new nn(new as(0,96,40),new ri({color:"#fffaf0",transparent:!0,opacity:.28}));O.rotation.x=-Math.PI/2,O.position.y=4,T.add(E,O),vi(T,Ct,g),H.add(T),k.push({n:"spot",lon:Ct,lat:g,s:1,f:null,g:T,id:"sp-"+J,lk:1})}a||(a={k:"tutor",b:Pa("bunny",2),o:1.7,hop:0,say:0},d.add(a.b.g));{let J={n:"tutorb",lon:19,lat:-17,s:1.12,f:$i.tutorb,g:a.b.g,id:"tutor"};a.b.g.scale.setScalar(1.12),a.at=J,k.push(J)}o||(o={k:"axo",b:Pa("axo",0,"#9db878"),o:.6,hop:0,say:0},d.add(o.b.g),o.b.g.scale.setScalar(1.05));{let J={n:"tutorb",lon:tc[0],lat:tc[1],s:1.05,f:[24,14],g:o.b.g,id:"keep"};o.at=J,k.push(J)}for(let J in fd){let[ht,Ct,g]=fd[J],R=(N.land||[]).includes(J);ne(R?J:"plot",ht,Ct,g,{id:"ld-"+J}),F(ht,Ct)}for(let[J,ht,Ct,g,R=0]of N.deco||[]){let T=(ht==="ambulance"?.5:0)+R,E=Math.abs(Math.cos(R)),O=Math.abs(Math.sin(R)),[et,ft]=$i[ht]||[20,20];ne(ht,Ct,g,gs[ht]||1.2,{id:"dc-"+J,yaw:T,f:[et*E+ft*O,et*O+ft*E]})}for(let J of Xh)C.push([J,Kn(J),yi(J)]);A.st.value=[...C,...Array(24)].slice(0,24).map(J=>new B(...J||[999,0,0]));for(let J of[Kn(-52),yi(-52)]){let ht=Ua(J),Ct=ne("bridge",ht,J,1.12,{solid:!1,h:-2})}let rt=[[-19,1],[19,1],[-60,1],[120,-1],[-150,1],[-10,2],[24,2]].map(([J,ht])=>[J,ht===2?yi(J)+3:Kn(J)+ht*3,1.45,0]);te("lamp",rt),te("bench",[[75,Kn(75)-5,1.4,Math.PI],[30,yi(30)+5,1.4,0]]);let ot=k.filter(J=>J.n!=="bridge"&&J.id).map(J=>[J.lon,J.lat,Math.max(100,($i[J.n]?.[0]||90)*J.s),14]);P(ot),G=un()},Y=()=>{A&&(A.cG.value.copy(Ne("gnd")).offsetHSL(.01,.2,-.08),A.cG2.value.copy(Ne("stem")).offsetHSL(.005,.16,.04),A.cP.value.copy(Ne("path")).offsetHSL(0,.08,-.06),A.cW.value.copy(Ne("water")).lerp(new ce("#4fcfe6"),.7),A.cW2.value.copy(Ne("water2")).lerp(new ce("#2f9ccf"),.75))},pt=C=>{u=C,_t=Math.min(innerWidth,innerHeight)<700,f=new Zl({antialias:!0,alpha:!0,powerPreference:"high-performance"}),f.setPixelRatio(Math.min(devicePixelRatio||1,1.75)),f.shadowMap.enabled=!0;try{e=+localStorage["matcha-mcat-plan-q2"]||0}catch{}e=Math.max(e,(navigator.hardwareConcurrency||8)<=2?2:1),f.domElement.addEventListener("webglcontextlost",T=>{T.preventDefault(),S({id:"slow",lost:1})}),f.shadowMap.type=Ns,u.append(f.domElement),I=document.createElement("div"),I.className="pins",u.append(I),d=new Ts,_=new xn(36,1,20,14e3),p=new Ls("#ffffff","#cfd8a8",2.5),y=new Ds("#fff1d6",2.1),y.castShadow=!0,y.shadow.mapSize.setScalar(_t?1024:1536),Object.assign(y.shadow.camera,{left:-1150,right:1150,top:1150,bottom:-1150,near:200,far:4200}),y.shadow.bias=-6e-4,y.shadow.normalBias=3,y.shadow.radius=4,d.add(p,y,y.target),A={uT:{value:0},cG:{value:new ce},cG2:{value:new ce},cP:{value:new ce},cS:{value:new ce("#f7e3b2")},cW:{value:new ce},cW2:{value:new ce},st:{value:[]}},Y();let F=new os(Oi,_t?200:256,_t?124:160),rt=F.attributes.position,ot=new B;for(let T=0;T<rt.count;T++){ot.fromBufferAttribute(rt,T);let[E,O]=nc(ot);ot.normalize().multiplyScalar(Oi+Ir(E,O)),rt.setXYZ(T,ot.x,ot.y,ot.z)}F.computeVertexNormals();let J=new mi;_d(J,$x,A),m=new nn(F,J),m.receiveShadow=!0,d.add(m);let ht=new mi({transparent:!0,opacity:.9}),{st:Ct,...g}=A;_d(ht,Kx,g),ht.customProgramCacheKey=()=>"w",v=new nn(new os(Oi-24,96,60),ht),v.receiveShadow=!0,d.add(v);for(let T=0;T<6;T++){let E=Ql("cloud");E.traverse(ft=>{ft.castShadow=!1,ft.receiveShadow=!1}),E.material=null;let O=1+T%4*.35;E.scale.setScalar(O),new le().add(E),b.push({c:E,lon:T*60-180,lat:[30,52,-30,44,-40,58][T],h:820+T%3*140,v:.25+T%3*.1}),d.add(E)}q=new nn(new as(22,30,28),new ri({color:"#fffaf0",transparent:!0})),q.visible=!1,d.add(q),c=new dr(new ta(7,16),new ri({color:"#fffaf0"}),60),c.count=0,c.frustumCulled=!1,d.add(c);let R=f.domElement;R.addEventListener("pointerdown",mt),R.addEventListener("pointermove",St);for(let T of["pointerup","pointercancel"])R.addEventListener(T,Ot);u.addEventListener("wheel",T=>{W!=="title"&&(T.preventDefault(),bt(Math.exp(Math.max(-60,Math.min(60,T.deltaY*(T.deltaMode?18:1)))*(T.ctrlKey?.012:.0028))))},{passive:!1}),addEventListener("resize",at),document.addEventListener("visibilitychange",()=>{x=performance.now(),Qe()}),at()},at=()=>{if(!f||!u.clientWidth)return;let C=u.clientWidth,F=u.clientHeight;f.setSize(C,F,!1),_.aspect=C/F,_.updateProjectionMatrix()},bt=C=>{if(W==="lib"){se.zoom(C);return}Mt=Math.max(480,Math.min(nt()*1.06,Mt*C)),At=0,Qe()},Dt=()=>nt()*(_.aspect<.9?.86:1.06),nt=()=>3850*Math.max(1,1.06*u.clientHeight/Math.max(200,u.clientWidth-(W==="go"&&N.inset||0))),Q=new _a,Rt=new vt,Jt=C=>{let F=f.domElement.getBoundingClientRect();Rt.set((C.clientX-F.left)/F.width*2-1,1-(C.clientY-F.top)/F.height*2),Q.setFromCamera(Rt,_)},U=()=>{let C=Q.ray.origin,F=Q.ray.direction,rt=C.dot(F),ot=C.lengthSq()-Oi*Oi,J=rt*rt-ot;return J<0?null:-rt-Math.sqrt(J)},st=C=>{Jt(C);let F=U(),rt=null,ot=(F??1e9)+130,J=new B,ht=(g,R,T,E)=>{for(let O of[.22,.6,1]){J.copy(g).normalize().multiplyScalar(g.length()+T*O*.85);let et=Q.ray.distanceToPoint(J),ft=J.sub(Q.ray.origin).dot(Q.ray.direction);if(et<E&&ft>0&&ft<ot+E){ot=ft,rt=R;return}}};for(let g of k)g.id&&(g.n==="spot"?F!=null&&(Q.ray.at(F,new B).distanceTo(g.g.position)<100&&(rt={o:g})):ht(g.g.position,{o:g},(pd[g.n.split("-")[0]]||60)*g.s,Math.max(38,($i[g.n.split("-")[0]]?.[0]||40)*g.s*.85)));for(let g of Z)g.b.g.visible&&ht(g.b.g.position,{f:g},150,52);if(rt)return rt;if(F==null)return null;let Ct=Q.ray.at(F,new B);return{p:nc(Ct)}},mt=C=>{f.domElement.setPointerCapture?.(C.pointerId),qt.set(C.pointerId,[C.clientX,C.clientY]),Pt=0,ze={x:C.clientX,y:C.clientY,t:performance.now(),n:qt.size}},St=C=>{if(!qt.has(C.pointerId)){if(W==="go"&&C.pointerType==="mouse"){let ht=st(C);f.domElement.style.cursor=ht&&!ht.p?"pointer":"default"}return}let F=qt.get(C.pointerId),rt=C.clientX-F[0],ot=C.clientY-F[1];if(qt.size===2){let ht=[...qt.keys()].find(T=>T!==C.pointerId),Ct=qt.get(ht),g=Math.hypot(F[0]-Ct[0],F[1]-Ct[1]),R=Math.hypot(C.clientX-Ct[0],C.clientY-Ct[1]);g>10&&W!=="title"&&bt(g/R),Pt=99}if(qt.set(C.pointerId,[C.clientX,C.clientY]),Pt+=Math.abs(rt)+Math.abs(ot),Pt<8||qt.size>1)return;if(W==="lib"){se.turn(rt,ot);return}let J=it/1500/innerHeight*62;It??={lon:$.lon,lat:$.lat},It.lon=Ze(It.lon-rt*J/Math.max(.45,Math.cos(It.lat*De))),It.lat=Math.max(-62,Math.min(72,It.lat+ot*J)),Qe()},Ot=C=>{if(qt.delete(C.pointerId),W==="lib"){Pt<8&&ze&&C.type==="pointerup"&&se.click(C),ze=null;return}if(!ze||Pt>=8||qt.size||ze.n>1){qt.size||(ze=null);return}if(ze=null,C.type==="pointercancel"||W!=="go")return;if(l){Jt(C);let rt=U();if(rt!=null){let ot=nc(Q.ray.at(rt,new B));Bt(...ke(l.n,ot[0],Math.min(50,ot[1]),l.y)),S({id:"held"})}Qe();return}let F=st(C);if(S({id:"close"}),!!F){if(F.p){let rt=de(...F.p);K=null,Vt=null,L.path=We([L.lon,L.lat],rt),vi(q,...rt,0,9),q.rotateX(-Math.PI/2),q.t=performance.now(),q.visible=!0,It=null,S({id:"walked"})}else Se(F);Qe()}},Bt=(C,F)=>{l.at=[C,F],l.t=performance.now(),vi(l.g,C,F,l.y+(l.n==="ambulance"?.5:0)),vi(l.r,C,F,0,Ir(C,F)+7),l.r.rotateX(-Math.PI/2)},ae=C=>C.id==="keep"||C.id==="store"?[tc[0]-2.2,tc[1]-3.4]:C.yaw&&/^dc/.test(C.id)?[C.lon+Math.sin(C.yaw)*(C.f[1]*C.s+34)/tn/Math.cos(C.lat*De),C.lat-Math.cos(C.yaw)*(C.f[1]*C.s+34)/tn]:C.f&&C.n!=="mail"?[C.lon,C.lat-(C.f[1]*C.s+34)/tn]:C.n==="mail"?[C.lon,C.lat-2.4]:[C.lon,C.lat-1],dt=C=>{let F=Ze(L.lon-C.lon)<0?-1:1;return We([L.lon,L.lat],[C.lon+F*3.4/Math.cos(C.lat*De),C.lat-.2])},Se=C=>{K=C,Vt=null,It=null,L.path=C.f?dt(C.f):We([L.lon,L.lat],ae(C.o)),S({id:"walked"}),L.path.length||zt(),Qe()},Kt=(C,F,rt)=>{Math.hypot(F,rt)>1e-4&&(C.yw=Math.atan2(F,-rt))},zt=()=>{let C=K;if(K=null,!!C)if(C.f){let F=C.f;F.path=[],F.wait=performance.now()+7e3,F.use&&(F.until=Math.max(F.until,performance.now()+7e3)),Kt(L,Ze(F.lon-L.lon),F.lat-L.lat),Kt(F,Ze(L.lon-F.lon),L.lat-F.lat),F.hop=1;let rt=N.talk(F.line++,F.k,F.use?.o.n);Vt={a:F,t:rt,end:performance.now()+5600},S({id:"say",who:F.k,text:rt})}else L.yw=Math.PI,/^(keep|store)$/.test(C.o.id)&&(L.yw=2.4,o.hop=1,o.say=performance.now()+1800),S({id:C.o.id,i:C.o.i})},be=(C,F,rt)=>{let ot=F*rt/tn;for(;ot>0&&C.path.length;){let[J,ht]=C.path[0],Ct=Math.cos(C.lat*De),g=Ze(J-C.lon)*Ct,R=ht-C.lat,T=Math.hypot(g,R);T>.03&&Kt(C,g,R),T<=ot?(C.lon=J,C.lat=ht,C.path.shift(),ot-=T,C.w+=T*tn):(C.lon=Ze(C.lon+g/T*ot/Ct),C.lat+=R/T*ot,C.w+=ot*tn,ot=0)}return C.path.length>0},rn=(C,F)=>{let rt=Math.cos(F*De),ot=Ze(C-Ua(F))*tn*rt,J=ot/125;return Math.abs(J)<1&&Math.min(Math.abs(F-Kn(C)),Math.abs(F-yi(C)))<2.4?25*(1-J*J)+2:Ir(C,F)},Vn=0,gs={flowers:1.3,lamp:1.5,mail:1.4,bench:1.4,fountain:1.25,atom:1.15,helix:1.05,brain:1.2,ambulance:1.15,lab:1.1,clinic:1.1,picnic:1.3,camp:1.2,stand:1.3,hammock:1.3,cottage:1.5,lights:1.35,books:1.15,bones:1.2,scope:1.2},Gs=(C,F)=>{let rt=(C.yw-C.y+Math.PI*3)%(Math.PI*2)-Math.PI;C.y+=rt*.2,vi(C.b.g,C.lon,C.lat,C.y,rn(C.lon,C.lat)+(C.hop>0?Math.sin(C.hop*Math.PI)*34:0));let ot=!C.mv&&(F+C.o*2.3)%4.4<.13;La(C,C.mv,C.w,F,ot)},hc=(C,F)=>{let rt=C.use.o;C.use=null,C.b.g.visible=!0;for(let J of[-1,1])C.b.arms[J].rotation.z=0;C.b.hd.rotation.set(0,0,0),C.b.up.rotation.set(0,0,0),C.b.pr&&(C.b.pr.visible=!1);let ot=de(...ae(rt));C.lon=ot[0],C.lat=ot[1],C.path=[],C.wait=F+Me(5e3,14e3)},Oa=new si,Ba=new B(0,1,0),zi=(C,F)=>{let{o:rt,j:ot}=C.use,[J,ht,Ct,g,R]=ec[rt.n][ot],T=C.b.g,E=C.b;if(C.mv=!1,rt.g.updateMatrixWorld(),T.position.set(J,ht,Ct),rt.g.localToWorld(T.position),T.quaternion.copy(rt.g.quaternion).multiply(Oa.setFromAxisAngle(Ba,g)),C.hop>0&&T.position.addScaledVector(Fa.copy(T.position).normalize(),Math.sin(C.hop*Math.PI)*24),[C.lon,C.lat]=nc(T.position),T.visible=R!=="in",R!=="in")if(/sit|eat|warm|nap/.test(R)){if(se.pose(E,F,"on",C.o,"",0),R==="eat")for(let O of[-1,1])E.arms[O].rotation.x=-1.1-Math.max(0,Math.sin(F*1.7+C.o+O))*.95;if(R==="warm")for(let O of[-1,1])E.arms[O].rotation.x=-1.5+Math.sin(F*2+O)*.06,E.arms[O].rotation.z=O*-.2;R==="nap"&&(E.h.visible=!1,E.z.visible=!0,E.arms[1].rotation.x=E.arms[-1].rotation.x=-.5,E.hd.rotation.set(.1,0,.12+Math.sin(F*1.1)*.03),T.rotateZ(Math.sin(F*1.1)*.05))}else{La({b:E,o:C.o},!1,0,F,(F+C.o*2.3)%4.4<.13);for(let O of[-1,1])E.arms[O].rotation.z=0;if(R==="sip"){let O=ud(E,"matcha",0,!0,F,C.o);for(let et of[-1,1])E.arms[et].rotation.x=O.arm[0]-(O.s||0)*.45,E.arms[et].rotation.z=et*O.arm[1]}else E.up.rotation.x=.12+Math.sin(F*.8+C.o)*.08,E.hd.rotation.x=.12+Math.sin(F*.8+C.o)*.1}},Vs=()=>{let C={day:0,sunset:1,night:2}[N.time]??0;u.dataset.sky=["day","dusk","night"][C],p.intensity=[2.5,2.1,1.35][C],p.color.set(["#ffffff","#ffe2cc","#a9bcff"][C]),y.intensity=[2.35,2.2,.8][C],y.color.set(["#fff0d0","#ffb880","#c3d0ff"][C]),Zh.emissiveIntensity=[.12,.6,1.15][C]},za=()=>{let C=N.quest&&W==="go"&&!L.path.length&&k.find(Ct=>Ct.id===N.quest),F=C?N.quest+L.lon.toFixed(1)+L.lat.toFixed(1):L.path.length?"walk":"";if(F===h||(h=F,F==="walk")||(c.count=0,!C))return;let rt=[[L.lon,L.lat],...We([L.lon,L.lat],ae(C))],ot=new Cn,J=0,ht=60;for(let Ct=1;Ct<rt.length;Ct++){let[g,R]=rt[Ct-1],[T,E]=rt[Ct],O=Math.cos(R*De),et=Ze(T-g),ft=E-R,ct=Math.hypot(et*O,ft)*tn,ut=ht;for(;ut<ct&&J<60;ut+=44){let Ut=g+et*ut/ct,Wt=R+ft*ut/ct;vi(ot,Ze(Ut),Wt,0,rn(Ut,Wt)+7),ot.rotateX(-Math.PI/2),ot.updateMatrix(),c.setMatrixAt(J++,ot.matrix)}ht=ut-ct}c.count=J,c.instanceMatrix.needsUpdate=!0},ka=()=>{if(W==="lib")return;za();let C=N.labels||{},F=[...k.filter(g=>g.id).map(g=>({o:g,k:g.id,t:C[g.id],h:g.n==="spot"?34:(pd[g.n]||60)*g.s+22,p:g.g.position,a:""})),...Z.map(g=>({f:g,k:"f"+g.k,t:"",a:`Say hi to the ${g.k==="capy"?"capybara":g.k}`,h:176,p:g.b.g.position}))].filter(g=>g.f||g.t),rt=F.map(g=>g.k+g.t).join()+N.now+N.quest;if(lt!==rt){lt=rt,I.innerHTML="";for(let g of F){let R=document.createElement("button");R.type="button",R.className="pin"+(g.o?.lk?" lk":g.f?" hi":""),R.dataset.k=g.k,R.textContent=g.t,g.o&&g.o.id===N.now&&R.classList.add("now"),g.o&&g.o.id===N.quest&&R.classList.add("qst"),g.a&&R.setAttribute("aria-label",g.a),I.append(R)}I.onclick=g=>{let R=g.target.closest(".pin");if(!R||W!=="go")return;let T=R.dataset.k[0]==="f"&&Z.find(E=>"f"+E.k===R.dataset.k);S({id:"close"}),Se(T?{f:T}:{o:k.find(E=>E.id+(E.i??"")===R.dataset.k)})},Vt&&(Vt.el=null)}let ot=u.clientWidth,J=u.clientHeight,ht=new B,Ct=_.position;for(let g of F){let R=I.children[F.indexOf(g)];ht.copy(g.p).normalize();let T=ht.dot(Ie.copy(Ct).sub(g.p).normalize());ht.multiplyScalar(g.p.length()+g.h).project(_);let E=W==="go"&&T>-.2&&Math.abs(ht.x)<1.05&&Math.abs(ht.y)<1.05&&!g.f&&!(g.o?.id?.startsWith("ld-")&&(ot<700&&it>1900||Vt));R.style.visibility=E?"":"hidden",g.f&&(R.style.visibility=W==="go"&&g.f.b.g.visible&&T>.12&&it<2600&&Math.abs(ht.x)<1&&Math.abs(ht.y)<1?"":"hidden"),R.style.visibility!=="hidden"&&(R.style.transform=`translate(-50%,-100%) translate(${((ht.x+1)*ot/2).toFixed(1)}px,${((1-ht.y)*J/2).toFixed(1)}px)`)}if(Vt)if(performance.now()>Vt.end||W!=="go")I.querySelector(".sayb")?.remove(),Vt=null;else{Vt.el?.isConnected||(I.querySelector(".sayb")?.remove(),Vt.el=document.createElement("p"),Vt.el.className="sayb",Vt.el.setAttribute("role","status"),Vt.el.textContent=Vt.t,I.append(Vt.el));let g=(Vt.a||L).b.g.position;ht.copy(g).normalize().multiplyScalar(g.length()+190).project(_);let R=Math.max(ot<700&&document.querySelector(".mm")?Math.min(ot-122,246):150,Math.min(ot-(ot<700?122:150),(ht.x+1)*ot/2));Vt.el.style.transform=`translate(-50%,-100%) translate(${R.toFixed(1)}px,${Math.max(150,(1-ht.y)*J/2).toFixed(1)}px)`}else I.querySelector(".sayb")?.remove()},Mi=C=>{if(w=0,!f||W==="off")return;if(W==="lib"){if(C-x<30){w=requestAnimationFrame(Mi);return}return f.shadowMap.autoUpdate=!0,Ga(C)}if(C-x<(W==="back"?45:e>1||W==="title"||W==="chat"||!(qt.size||Object.keys(kt).length||L?.path.length||At||Math.abs(it-Mt)>4&&W==="go")?30:0)){w=requestAnimationFrame(Mi);return}let F=(C-x)/1e3||0,rt=Math.max(0,Math.min(.05,F));x=C;let ot=C/1e3,J=!Yt();J&&(A.uT.value=ot%1e3);let ht=(kt.arrowright||kt.d?1:0)-(kt.arrowleft||kt.a?1:0),Ct=(kt.arrowup||kt.w?1:0)-(kt.arrowdown||kt.s?1:0);if(W!=="go"&&(ht=Ct=0),ht||Ct){K=null,L.path=[],It=null;let tt=Math.hypot(ht,Ct),$t=390*rt/tn,Zt=Math.cos(L.lat*De),ge=L.lon+ht/tt*$t/Zt,we=L.lat+Ct/tt*$t;Kt(L,ht,Ct),z(ge,we)&&(!z(ge,L.lat)&&ht?we=L.lat:!z(L.lon,we)&&Ct?ge=L.lon:(ge=L.lon,we=L.lat));let Nt=Math.hypot(Ze(ge-L.lon)*Zt,we-L.lat)*tn;L.mv=Nt>.2,L.w+=Nt,L.lon=Ze(ge),L.lat=we}else K?.f&&C-(K.r||0)>500&&(K.r=C,L.path=dt(K.f)),L.mv=L.path.length>0,L.mv&&be(L,L.path.length>3||K?450:390,rt),!L.path.length&&K&&zt();for(let tt of Z){if(tt.hop>0&&(tt.hop=Math.max(0,tt.hop-rt*2.4)),tt.use)if(C>tt.until||!k.includes(tt.use.o))hc(tt,C);else{zi(tt,J?ot:0);continue}if(tt.to&&!tt.path.length){if(k.includes(tt.to.o)&&!Z.some($t=>$t!==tt&&$t.use&&$t.use.o===tt.to.o&&$t.use.j===tt.to.j)){tt.use=tt.to,tt.until=C+Me(14e3,28e3),tt.to=null,tt.mv=!1,Math.hypot(Ze(L.lon-tt.lon),L.lat-tt.lat)<26&&!Vt&&W==="go"&&Math.random()<.5&&(Vt={a:tt,t:N.talk(tt.line++,tt.k,tt.use.o.n),end:C+4600});continue}tt.to=null}if(!tt.path.length&&J&&C>tt.wait&&K?.f!==tt&&Math.random()<.6){let $t=[];for(let Zt of k)Zt.id&&Zt.id[0]==="d"&&ec[Zt.n]&&Math.abs(Ze(Zt.lon-tt.lon))<80&&ec[Zt.n].forEach((ge,we)=>{Z.some(Nt=>Nt.use?.o===Zt&&Nt.use.j===we||Nt.to?.o===Zt&&Nt.to.j===we)||$t.push({o:Zt,j:we})});if($t.length){let Zt=$t[Math.random()*$t.length|0],ge=We([tt.lon,tt.lat],ae(Zt.o));ge.length&&(tt.to=Zt,tt.path=ge,tt.hx=Zt.o.lon,tt.hy=Zt.o.lat-5)}}if(tt.path.length)tt.mv=!0,be(tt,tt.to?170:130,rt);else if(tt.mv=!1,J&&C>tt.wait&&(tt.wait=C+Me(7e3,18e3),K?.f!==tt)){let $t=de(tt.hx+Me(-13,13),tt.hy+Me(-7,8));tt.path=Et([tt.lon,tt.lat],$t)?[$t]:[]}Gs(tt,ot)}if(a){a.hop>0&&(a.hop=Math.max(0,a.hop-rt*2.2));let tt=C<a.say;vi(a.b.g,a.at.lon,a.at.lat,0,Ir(a.at.lon,a.at.lat)+(a.hop>0?Math.sin(a.hop*Math.PI)*22:0)),La(a,!1,0,J?ot:0,(ot+3)%4.6<.13),a.b.arms[1].rotation.z=J&&tt?2.3+Math.sin(ot*9)*.28:0,J&&tt?a.b.hd.rotation.x=Math.sin(ot*10)*.05:a.b.hd.rotation.x=0}if(o){o.hop>0&&(o.hop=Math.max(0,o.hop-rt*2.2));let tt=C<o.say;vi(o.b.g,o.at.lon,o.at.lat,-.35,Ir(o.at.lon,o.at.lat)+(o.hop>0?Math.sin(o.hop*Math.PI)*22:0)),La(o,!1,0,J?ot:0,(ot+1.4)%4.1<.13),o.b.arms[1].rotation.z=J&&(tt||ot%19<1.8)?2.3+Math.sin(ot*9)*.28:0}if(l){let tt=J?Math.max(0,1-(C-l.t)/420):0;l.g.scale.setScalar((gs[l.n]||1.2)*(1+Math.sin(tt*9)*.12*tt)),l.r.material.opacity=.55+(J?Math.sin(ot*5)*.25:.2)}if(Gs(L,ot),W==="sit"&&(L.b.g.position.addScaledVector(ic(L.lon,L.lat),15),se.pose(L.b,J?ot:0,N.state,1,N.act,0)),q.visible){let tt=(C-q.t)/650;tt>1?q.visible=!1:(q.scale.setScalar(.6+tt),q.material.opacity=1-tt)}for(let tt of b)vi(tt.c,tt.lon+(J?ot*tt.v:0),tt.lat,0,tt.h);let g=W==="title",R=Mt;W==="sit"&&(R=_.aspect>1.1?520:760),W==="board"&&(R=330),W==="chat"&&(R=_.aspect>1.1?430:860),W==="back"&&(R=_.aspect>1.1?1500:1900),g&&(R=nt()*.98,J&&!qt.size&&(Ft+=rt*7));let T=J?1-Math.pow(At?.16:.012,rt):1;it+=(R-it)*T,At&&Math.abs(it-Mt)<60&&(At=0);let E=g?{lon:Ze((It?.lon??0)+0),lat:It?.lat??6}:It||{lon:L.lon,lat:L.lat};g&&!It&&(E.lon=Ze(Ft)),W==="go"&&!It&&(E.lat+=9*ms(1200,2900,it));let O=J?1-Math.pow(.004,rt):1;W==="sit"&&(E.lat=-15.5),W==="board"&&(E.lon=-3,E.lat=-15.5),W==="chat"&&(E.lon=a.at.lon,E.lat=a.at.lat),$.lon=Ze($.lon+Ze(E.lon-$.lon)*O),$.lat+=(E.lat-$.lat)*O;let et=Vn=ms(1200,2900,it),ft=(33+et*20-ms(900,480,it)*11)*De,ct=ic($.lon,$.lat),ut=new B(Math.sin($.lat*De)*Math.sin($.lon*De),-Math.cos($.lat*De),Math.sin($.lat*De)*Math.cos($.lon*De)),Ut=ct.clone().multiplyScalar(Oi+95+(_.aspect<.8?-30:0)),Wt=Ut.clone().addScaledVector(ut,it*Math.cos(ft)).addScaledVector(ct,it*Math.sin(ft)),ie=ct.clone().multiplyScalar(it*.9+Oi*.1).addScaledVector(ut,it*.44);_.position.lerpVectors(Wt,ie,et),Ie.copy(Ut).multiplyScalar(1-et),(g||et>0)&&(Ie.y+=0),_.up.copy(ct).multiplyScalar(1-et).addScaledVector(ut,-et*.999-1e-4).normalize(),_.lookAt(Ie),_.setViewOffset(u.clientWidth,u.clientHeight,W==="chat"?_.aspect>1.1?u.clientWidth*.24:0:W==="sit"&&_.aspect>1.1?u.clientWidth*.13:W==="go"?-(N.shift||0):0,g?-u.clientHeight*.2:W==="chat"?_.aspect>1.1?-u.clientHeight*.04:u.clientHeight*.27:W==="sit"&&_.aspect<=1.1?u.clientHeight*.22:W==="go"?u.clientHeight*.055*et:0,u.clientWidth,u.clientHeight);let xt=new B(Math.cos($.lon*De),0,-Math.sin($.lon*De));if(y.target.position.copy(ct).multiplyScalar(Oi),y.position.copy(y.target.position).addScaledVector(ct,1500).addScaledVector(xt,-900).addScaledVector(ut,900),y.target.updateMatrixWorld(),f.shadowMap.autoUpdate=!1,f.shadowMap.needsUpdate=!(t=(t+1)%(L.path.length||At||W==="title"?2:4))||t<0,f.render(d,_),ka(),n&&--n<3&&document.visibilityState==="visible"){let tt=new Uint8Array(4),$t=f.getContext(),Zt=()=>$t.readPixels(0,0,1,1,$t.RGBA,$t.UNSIGNED_BYTE,tt);Zt();let ge=performance.now();f.shadowMap.needsUpdate=!1,f.render(d,_),Zt();let we=performance.now()-ge;if(Ln.ms=we,n<2){let Nt=we>45?3:we>22?2:e;Nt>e?(e=Nt,r(),at(),n=3):e>2&&we>55&&(n=0,S({id:"slow"}))}x=performance.now()}if(document.visibilityState==="visible"&&W!=="back")if(F>.042&&F<1.5){if(fe+=F>.12?3:1,fe>=45)if(fe=0,e<3){e++;try{localStorage["matcha-mcat-plan-q2"]=e}catch{}r(),at()}else F>.1&&++i>1&&S({id:"slow"})}else fe=Math.max(0,fe-1.5);!document.hidden&&!Ln.pause&&(w=requestAnimationFrame(Mi))},Qe=()=>{!w&&f&&W!=="off"&&(w=requestAnimationFrame(Mi))};addEventListener("keydown",C=>{let F=C.key.toLowerCase();!/^(go|lib)$/.test(W)||C.metaKey||C.ctrlKey||C.altKey||/^(input|textarea|select)$/i.test(C.target.tagName)||(/^(arrow(up|down|left|right)|[wasd])$/.test(F)?(C.preventDefault(),kt[F]||(S({id:"close"}),S({id:"walked"})),kt[F]=1,Qe()):F==="+"||F==="="?bt(.8):F==="-"&&bt(1.25))}),addEventListener("keyup",C=>delete kt[C.key.toLowerCase()]),addEventListener("blur",()=>{kt={},qt.clear()}),se=(()=>{let C=[],F,rt,ot,J,ht="",Ct,g=[],R=[],T={x:0,z:420,path:[],w:0,yw:Math.PI,y:Math.PI,o:1},E=null,O="idle",et=1,ft=1,ct=0,ut=0,Ut=0,Wt=[],ie,xt,tt,$t,Zt="",ge=0,we=-760,Nt=-440,Ae=38,Te=24,wn=40,pn=[[-430,-150],[0,-150],[430,-150],[-235,150],[235,150]],_s=gt=>gt.flatMap(([Tt,wt])=>[[Tt-85,wt-92],[Tt+85,wt-92]]),Hn=pn,Xe=_s(pn),Oe={cat:0,bunny:3,bear:5,frog:6,fox:9,capy:4},mn={shelfw:"#8a5a3a",wall:"#a5785a",wall2:"#8f6448",floor:"#d3a273",rug:"#6b8a50",tab:"#b97f50",chair:"#9a6540"},Wn={shelfw:"#e9d3b0",wall:"#f3dcd0",wall2:"#e6c3b6",floor:"#e2b98c",rug:"#d98f86",tab:"#e0b684",chair:"#cf9d6c"},Je={shelfw:"#7a4f35",wall:"#dfe6cf",wall2:"#7f9a6a",floor:"#c4946a",rug:"#c98a5f",tab:"#a8744d",chair:"#6f8f5c"},fn=(gt,Tt=430,wt=190)=>{let ee=new le;V(ee,gt,0,0,0,wt,Tt,60,5);let re=Math.floor(Tt/72);for(let he=0;he<re;he++){V(ee,"#5d3c28",0,14+he*70,6,wt-18,60,50,2);let Pe=-wt/2+16,Be=0,qe=["#7fa3bd","#cb6f5b","#86ad66","#a48bbb","#e9b23a","#dd8296","#f3e6cc","#5f8f8a"];for(;Pe<wt/2-18;){let Sn=9+(Be*5+he*3)%8,Xn=36+(Be*7+he*5)%18;if((Be*3+he)%11===7)X(ee,"#86ad66",Pe+12,26+he*70+12,22,13,13,11),yt(ee,"#fffaf0",Pe+12,14+he*70,22,8,6,12),Pe+=30;else{let Dn=Ue(new ai(Sn-1,Xn,34),qe[(Be+he*2)%8],Pe+Sn/2,14+he*70+Xn/2,16,ee);Be%9===4&&(Dn.rotation.z=.12),Pe+=Sn}Be++}}return V(ee,gt,0,Tt,0,wt+14,16,68,4),Ke(ee)},jn=gt=>{let Tt=new le;V(Tt,gt.tab,0,64,0,350,12,120,5);for(let[ee,re]of[[-155,-42],[155,-42],[-155,42],[155,42]])yt(Tt,gt.chair,ee,0,re,6,8,66);yt(Tt,"#c9a04a",0,76,-14,13,15,5),yt(Tt,"#c9a04a",0,80,-14,2.6,2.6,34);let wt=Ue(new Ci(9,24,19,18),"#3f8f63",0,121,-14,Tt);return X(Tt,Ve("#ffe9ae",{emissive:1}),0,112,-14,13,6,13),V(Tt,"#cb6f5b",-150,76,20,40,9,28,2),V(Tt,"#7fa3bd",-148,85,18,36,8,26,2),V(Tt,"#e9b23a",148,76,-10,36,9,28,2),Ke(Tt)},Va=()=>{let gt=new le;for(let Tt of[-1,1]){let wt=V(gt,"#fffaf0",Tt*18,0,0,35,4,46,1.4);wt.rotation.z=Tt*.07;for(let ee=0;ee<5;ee++)V(gt,"#c9bfa4",Tt*18,4.6,-15+ee*7,24-ee%3*4,.8,1.6,.3)}return V(gt,"#6f8fa3",0,-1.5,0,76,2.5,50,1),Ke(gt)},vd=gt=>{let Tt=new le;V(Tt,gt.chair,0,34,0,66,8,58,4),V(Tt,gt.chair,0,44,-28,66,52,8,5);for(let wt of[-27,27])for(let ee of[-22,22])yt(Tt,gt.chair,wt,0,ee,4,4.6,36);return V(Tt,"#d8836f",0,41,0,58,7,50,4),Ke(Tt)},$h=()=>{let gt=N.place==="library",Tt=N.place==="cafe",wt=gt?mn:Tt?Je:Wn,ee=N.place+"|"+N.theme;if(ee===ht)return;let re=ht.split("|")[0];ht=ee,Hn=gt||Tt?pn:[[0,-60]],Xe=_s(Hn),re!==N.place&&(E=null),Ct&&F.remove(Ct),Ct=new le,F.add(Ct);let he=(Gt,oe,pe,on,ti=0)=>(Gt.position.set(oe,pe,on),Gt.rotation.y=ti,Ct.add(Gt),Gt),Pe=new le;V(Pe,wt.floor,0,-20,0,1640,20,1e3,3);for(let Gt=0;Gt<17;Gt++)Ue(new ai(1640,1,3),("#00000022".slice(0,7)==="#000000","#b98a5e"),0,.6,-480+Gt*60,Pe);V(Pe,wt.wall,0,0,-510,1640,620,20,2),V(Pe,wt.wall,-820,0,0,20,620,1e3,2),V(Pe,wt.wall,820,0,0,20,620,1e3,2),V(Pe,wt.wall2,0,0,-498,1620,40,10,2),V(Pe,wt.wall2,0,596,-498,1640,24,26,4),V(Pe,wt.wall2,-806,0,0,10,40,1e3,2),V(Pe,wt.wall2,806,0,0,10,40,1e3,2),he(Ke(Pe),0,0,0);let Be=new le,qe=yt(Be,wt.rug,0,1,0,420,420,3,22);qe.scale.z=.5;let Sn=yt(Be,"#fbeedd",0,2,0,370,370,3,22);Sn.scale.z=.48;let Xn=yt(Be,wt.rug,0,3,0,340,340,3,22);Xn.scale.z=.47,he(Ke(Be),0,0,20);let Dn=fn(wt.shelfw);for(let Gt of gt?[-700,-490,-140,140,490,700]:Tt?[]:[-700,700])he(Dn.clone(),Gt,0,-468);for(let Gt of gt?[-330,-120,90,300]:Tt?[]:[-300])for(let oe of[-1,1])he(Dn.clone(),oe*782,0,Gt,-oe*Math.PI/2);g=[];for(let Gt of gt?[-315,315]:[-380,0,380]){let oe=new Cs,pe=gt?66:115,on=gt?210:190;oe.moveTo(-pe,0),oe.lineTo(pe,0),oe.lineTo(pe,on),oe.absarc(0,on,pe,0,Math.PI),oe.lineTo(-pe,0);let ti=new nn(new yr(oe,{depth:1,bevelEnabled:!1,curveSegments:20}),new ri({map:$t})),xs=ti.geometry.attributes.uv,Xa=ti.geometry.attributes.position;for(let Dr=0;Dr<xs.count;Dr++)xs.setXY(Dr,(Xa.getX(Dr)+pe)/(2*pe),Xa.getY(Dr)/(on+pe));ti.position.set(Gt,170,-499),Ct.add(ti),g.push(ti);let ys=new le;xe(ys,"#fffaf0",[[-pe,0,0],[-pe,on*.5,0],[-pe,on,0],[-pe*.71,on+pe*.71,0],[0,on+pe,0],[pe*.71,on+pe*.71,0],[pe,on,0],[pe,on*.5,0],[pe,0,0]],8),V(ys,"#fffaf0",0,-12,8,pe*2+44,14,30,4),V(ys,"#fffaf0",0,0,0,7,on+pe-4,7,2),V(ys,"#fffaf0",0,on*.55,0,pe*2,7,7,2),he(Ke(ys),Gt,170,-492)}let _n=jn(wt),zn=vd(wt),_e=Va();Hn.forEach(([Gt,oe])=>he(_n.clone(),Gt,0,oe)),pc=[],Xe.forEach(([Gt,oe])=>{{let pe=he(zn.clone(),Gt,0,oe-6);pe.scale.y=1.3}pc.push(he(_e.clone(),Gt,77,oe+62))});let an=()=>{let Gt=new le;return ci.plant(Gt),Ke(Gt)},An=an();for(let[Gt,oe]of[[-690,400],[690,400],...gt?[]:[[-560,-430],[560,-430]]])he(An.clone(),Gt,0,oe).scale.setScalar(1.5);let en=new le;yt(en,"#5d4a3a",0,40,0,2,2,190),Ue(new Ci(20,58,42,18),gt?"#3f8f63":"#fffaf0",0,20,0,en),X(en,Ve("#fff0c0",{emissive:1}),0,2,0,20,14,20);let Ye=Ke(en);for(let Gt of[-430,0,430])he(Ye.clone(),Gt,430,0);if(Tt){let Gt=new le;V(Gt,"#7a4f35",0,0,0,560,104,86,6),V(Gt,"#f3e6cc",0,104,0,590,12,104,4);for(let pe=0;pe<9;pe++)V(Gt,"#8f6448",-248+pe*62,14,44,50,76,4,3);V(Gt,"#c9ced0",-170,116,-8,120,78,60,8),V(Gt,"#5b6468",-170,132,24,92,34,10,4),yt(Gt,"#40392b",-196,116,30,7,7,16),yt(Gt,"#40392b",-144,116,30,7,7,16);for(let pe=0;pe<4;pe++)yt(Gt,"#fffaf0",-60+pe*30,116,10,11,8,18);V(Gt,"#fffaf0",150,116,0,150,6,60,3),[["#d99a55",104],["#b9713f",150],["#e2b56f",196]].forEach(([pe,on])=>X(Gt,pe,on,132,0,22,13,18)),he(Ke(Gt),0,0,-418);let oe=new le;for(let pe of[-190,190]){V(oe,"#5b4636",pe,0,0,150,170,8,4),V(oe,"#33403a",pe,10,4,130,150,6,3);for(let on=0;on<5;on++)V(oe,"#f3efe0",pe-8,30+on*25,8,86-on%3*18,5,1,.4)}he(Ke(oe),0,250,-494)}if(!gt&&!Tt){let Gt=new le;V(Gt,"#b97f50",0,0,0,240,46,380,8),V(Gt,"#fffaf0",0,46,0,228,34,366,14),V(Gt,"#d98f86",0,58,60,236,34,250,14),V(Gt,"#fbeedd",0,80,-52,236,14,34,7),X(Gt,"#fffdf6",-52,92,-140,50,20,34),X(Gt,"#fffdf6",52,92,-140,50,20,34),V(Gt,"#a8744d",0,0,-196,256,150,16,10),he(Ke(Gt),-560,0,-150)}if(!gt&&!Tt){let Gt=new le;for(let oe=0;oe<34;oe++){let pe=-790+oe*48;X(Gt,Ve(["#ffd873","#ffb3a1","#fff0c0"][oe%3],{emissive:1}),pe,560-Math.abs(Math.sin(oe/34*Math.PI*4))*46,-488,7)}he(Ke(Gt),0,0,0)}ie=new Uint8Array(Ae*Te);let dn=(Gt,oe,pe,on)=>{for(let ti=0;ti<Te;ti++)for(let xs=0;xs<Ae;xs++){let Xa=we+xs*wn+20,ys=Nt+ti*wn+20;Math.abs(Xa-Gt)<pe&&Math.abs(ys-oe)<on&&(ie[ti*Ae+xs]=1)}};Hn.forEach(([Gt,oe])=>dn(Gt,oe-10,195,88));for(let Gt of[-1,1])dn(Gt*760,0,60,440);Tt&&dn(0,-418,300,70),!gt&&!Tt&&dn(-560,-150,150,220),Kh()},Kh=()=>{let gt=N.place==="room",Tt=gt?[]:dd.filter(wt=>wt!==N.pet).slice(0,Math.max(3,N.folk||0));for(let wt of Wt)F.remove(wt.b.g);Wt=Tt.map((wt,ee)=>{let re=Pa(wt,0),he=Oe[wt];return re.g.position.set(Xe[he][0],48,Xe[he][1]-3),F.add(re.g),{k:wt,b:re,i:he,o:ee*1.7}}),E&&(Wt.some(wt=>wt.i===E.i)||!Xe[E.i])&&(E=null)},Ha=(gt,Tt)=>[Math.max(0,Math.min(Ae-1,(gt-we)/wn|0)),Math.max(0,Math.min(Te-1,(Tt-Nt)/wn|0))],Wa=(gt,Tt)=>gt>we&&Tt>Nt&&gt<we+Ae*wn&&Tt<Nt+Te*wn&&!ie[Ha(gt,Tt)[1]*Ae+Ha(gt,Tt)[0]],Qh=(gt,Tt)=>{let wt=Ha(T.x,T.z),ee=Ha(gt,Tt),re=_e=>!ie[_e[1]*Ae+_e[0]],he=_e=>{if(re(_e))return _e;let an=_e,An=1e9;for(let en=0;en<Te;en++)for(let Ye=0;Ye<Ae;Ye++)if(!ie[en*Ae+Ye]){let dn=(Ye-_e[0])**2+(en-_e[1])**2;dn<An&&(An=dn,an=[Ye,en])}return an};wt=he(wt),ee=he(ee);let Pe=new Int32Array(Ae*Te).fill(-1),Be=[wt[1]*Ae+wt[0]],qe=ee[1]*Ae+ee[0];Pe[Be[0]]=Be[0];for(let _e=0;_e<Be.length;_e++){let an=Be[_e];if(an===qe)break;let An=an%Ae,en=an/Ae|0;for(let[Ye,dn]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let Gt=An+Ye,oe=en+dn;if(Gt<0||oe<0||Gt>=Ae||oe>=Te)continue;let pe=oe*Ae+Gt;Pe[pe]>=0||ie[pe]||Ye&&dn&&(ie[en*Ae+Gt]||ie[oe*Ae+An])||(Pe[pe]=an,Be.push(pe))}}if(Pe[qe]<0)return[];let Sn=[];for(let _e=qe;_e!==Be[0];_e=Pe[_e])Sn.push([we+_e%Ae*wn+20,Nt+(_e/Ae|0)*wn+20]);Sn.reverse();let Xn=[],Dn=(_e,an)=>{let An=Math.hypot(an[0]-_e[0],an[1]-_e[1]);for(let en=1;en<An/12;en++)if(!Wa(_e[0]+(an[0]-_e[0])*en*12/An,_e[1]+(an[1]-_e[1])*en*12/An))return!1;return!0},_n=[T.x,T.z],zn=0;for(;zn<Sn.length;){let _e=zn;for(let an=zn+1;an<Sn.length;an++)Dn(_n,Sn[an])&&(_e=an);Xn.push(_n=Sn[_e]),zn=_e+1}return Xn},uc=()=>Xe.map((gt,Tt)=>Tt).filter(gt=>!Wt.some(Tt=>Tt.i===gt)),fc=gt=>{S({id:"close"}),E={i:gt,go:1},T.path=[...Qh(Xe[gt][0],Xe[gt][1]-70),[Xe[gt][0],Xe[gt][1]-52],[Xe[gt][0],Xe[gt][1]-3]],Qe()},dc=(gt,Tt,wt,ee,re="",he=1)=>{let Pe=wt==="on",Be=wt==="break",qe=Be?Tt%22/22:0,Sn=Be&&qe<.45,Xn=Be&&qe>.5&&qe<.8?Math.sin((qe-.5)/.3*Math.PI):0,Dn=Xn*Xn*(3-2*Xn),_n=ud(gt,Be?"matcha":re,he,!Be||Sn,Tt,ee);for(let _e of[-1,1])gt.legs[_e].rotation.x=he?-.95:-1.35,gt.legs[_e].position.y=he?-86:-70,_n?(gt.arms[_e].rotation.x=_n.arm[0]-(_n.s||0)*.45+(_n.type?Math.sin(Tt*9+_e*1.4+ee)*.07:_n.w&&_e>0?Math.sin(Tt*8+ee)*.07:0)-(he&&!_n.table?.15:0),gt.arms[_e].rotation.z=_e*_n.arm[1]+(_n.w&&_e>0?Math.sin(Tt*3.4+ee)*.08:0)):(gt.arms[_e].rotation.x=-1.15,gt.arms[_e].rotation.z=0);if(gt.up.position.y=Math.sin(Tt*1.8+ee)*.9,gt.up.rotation.set(.06-Dn*.16,0,Dn*Math.sin(Tt*1.5)*.16),Dn)for(let _e of[-1,1])gt.arms[_e].rotation.x=-1.15-Dn*1.75,gt.arms[_e].rotation.z=_e*-.28*Dn;gt.hd.rotation.set(Be?Sn?.08:.24-Dn*.42:Pe?.2+Math.sin(Tt*.7+ee)*.05:.05,Be?0:Math.sin(Tt*.35+ee)*.14,Math.sin(Tt*.9+ee)*.03);let zn=Be&&!Sn||(Tt+ee*2.3)%4.4<.13;gt.h.visible=!zn,gt.z.visible=zn},Md=gt=>{let Tt={day:["#8fd0ee","#eef8ef"],sunset:["#f29a8b","#fde1b0"],night:["#1b2550","#55629c"]}[N.time||"day"],wt=tt.getContext("2d"),ee=wt.createLinearGradient(0,0,0,160);if(ee.addColorStop(0,Tt[0]),ee.addColorStop(1,Tt[1]),wt.fillStyle=ee,wt.fillRect(0,0,96,160),N.time==="night"){wt.fillStyle="#fff";for(let re=0;re<14;re++)wt.fillRect(re*37%96,re*23%90,1.6,1.6)}else{wt.fillStyle="#ffffffc0";let re=gt*3%150-30;wt.beginPath(),wt.arc(re,44,12,0,7),wt.arc(re+14,40,15,0,7),wt.arc(re+30,46,11,0,7),wt.fill()}if(wt.fillStyle={day:"#8fbf6d",sunset:"#8a8f5e",night:"#33446a"}[N.time||"day"],wt.beginPath(),wt.ellipse(30,168,70,44,0,0,7),wt.ellipse(90,172,60,36,0,0,7),wt.fill(),N.wx==="rain"){wt.fillStyle="#5b73874a",wt.fillRect(0,0,96,160),wt.strokeStyle="#ffffffb0",wt.lineWidth=1.3;for(let re=0;re<34;re++){let he=(re*47+gt*230)%180-10,Pe=(re*29+he*-.15+200)%96;wt.beginPath(),wt.moveTo(Pe,he),wt.lineTo(Pe-1.6,he+9),wt.stroke()}}else if(N.wx==="snow"){wt.fillStyle="#fff";for(let re=0;re<40;re++){let he=(re*41+gt*22)%170;wt.beginPath(),wt.arc((re*31+Math.sin(gt+re)*6+96)%96,he,1.7+re%2*.8,0,7),wt.fill()}}$t.needsUpdate=!0},Lr=0,pc=[],Sd=["read","laptop","write","cards","matcha"],bd=gt=>{w=0;let Tt=Math.max(0,Math.min(.05,(gt-x)/1e3||0)),wt=gt/1e3,ee=!Yt();x=gt,(!Lr||ee&&gt-Lr>(N.wx&&N.wx!=="clear"?60:400))&&(Lr=gt,Md(wt));let re=(kt.arrowright||kt.d?1:0)-(kt.arrowleft||kt.a?1:0),he=(kt.arrowdown||kt.s?1:0)-(kt.arrowup||kt.w?1:0),Pe=L.b,Be=!1;if((re||he)&&!(E&&!E.go&&N.state==="on")){E&&(E.go||(T.z=Xe[E.i][1]-64,S({id:"stand"})),E=null),T.path=[];let Ye=Math.hypot(re,he),dn=330*Tt,Gt=T.x+re/Ye*dn,oe=T.z+he/Ye*dn;Wa(Gt,oe)||(Wa(Gt,T.z)?oe=T.z:Wa(T.x,oe)?Gt=T.x:(Gt=T.x,oe=T.z)),Be=Math.hypot(Gt-T.x,oe-T.z)>.1,T.w+=Math.hypot(Gt-T.x,oe-T.z),T.x=Gt,T.z=oe,T.yw=Math.atan2(re,he)}else if(T.path.length){Be=!0;let Ye=340*Tt;for(;Ye>0&&T.path.length;){let[dn,Gt]=T.path[0],oe=Math.hypot(dn-T.x,Gt-T.z);oe>2&&(T.yw=Math.atan2(dn-T.x,Gt-T.z)),oe<=Ye?(T.x=dn,T.z=Gt,T.path.shift(),Ye-=oe,T.w+=oe):(T.x+=(dn-T.x)/oe*Ye,T.z+=(Gt-T.z)/oe*Ye,T.w+=Ye,Ye=0)}!T.path.length&&E?.go&&(E={i:E.i},T.yw=0,S({id:"seat",i:E.i}))}let qe=E&&!E.go,Sn=(T.yw-T.y+Math.PI*3)%(Math.PI*2)-Math.PI;if(T.y+=Sn*Math.min(1,Tt*11),Pe.g.position.set(T.x,qe?48:0,T.z),Pe.g.rotation.set(0,qe?T.y*0:T.y,0),qe)dc(Pe,ee?wt:0,N.state,1,N.act);else{for(let Ye of[-1,1])Pe.arms[Ye].rotation.z=0;Pe.hd.rotation.set(0,0,0),La({b:Pe,o:1},Be,T.w,wt,!Be&&wt%4.4<.13)}C[0].position.set(qe?Xe[E.i][0]+(E.i%2?-85:85):0,170,qe?Xe[E.i][1]+150:60),C[1].position.set(T.x*.2,380,-120),pc.forEach((Ye,dn)=>Ye.visible=!Wt.some(Gt=>Gt.i===dn)&&!(qe&&E.i===dn&&N.act&&N.act!=="none"));for(let Ye of Wt)dc(Ye.b,ee?wt:0,"on",Ye.o,Sd[Ye.i%5]);let Xn=qe?Xe[E.i][0]:T.x*.55,Dn=qe?Xe[E.i][1]:T.z*.4-60,_n=ee?1-Math.pow(.03,Tt):1,zn=_.aspect>1.1,_e=qe?zn?460:640:zn?800:1080;bn.x+=(Xn-bn.x)*_n,bn.z+=(Dn-bn.z)*_n,bn.d+=(_e*et-bn.d)*_n,bn.p+=((qe?17:29)-bn.p)*_n,ct+=(ut-ct)*_n;let an=(bn.p+Ut)*De;rt.position.set(bn.x+Math.sin(ct)*bn.d*Math.cos(an),96+Math.sin(an)*bn.d,bn.z+Math.cos(ct)*bn.d*Math.cos(an)),rt.lookAt(bn.x,qe?112:90,bn.z);let An=u.clientWidth,en=u.clientHeight;rt.aspect=An/en,rt.setViewOffset(An,en,zn&&qe?An*.13:0,zn?0:qe?en*.2:en*.04,An,en),f.render(F,rt),wd(),!document.hidden&&!Ln.pause&&(w=requestAnimationFrame(Mi))},bn={x:0,z:200,d:1500,p:30},wd=()=>{let gt=E?[]:uc(),Tt="s"+gt.join();if(lt!==Tt){lt=Tt,I.innerHTML="";for(let ee of gt){let re=document.createElement("button");re.type="button",re.className="pin seat",re.textContent="Sit",re.setAttribute("aria-label",`Sit in seat ${ee+1}`),re.dataset.i=ee,I.append(re)}I.onclick=ee=>{let re=ee.target.closest(".seat");re&&fc(+re.dataset.i)}}let wt=new B;[...I.children].forEach(ee=>{let re=Xe[ee.dataset.i];wt.set(re[0],128,re[1]).project(rt),ee.style.visibility=Math.abs(wt.x)<1&&Math.abs(wt.y)<1?"":"hidden",ee.style.transform=`translate(-50%,-50%) translate(${((wt.x+1)*u.clientWidth/2).toFixed(1)}px,${((1-wt.y)*u.clientHeight/2).toFixed(1)}px)`})},Ad=()=>{F=new Ts,rt=new xn(36,1,20,6e3),J=new Ls("#fff7ea","#c79a74",2.3),ot=new Ds("#ffe9c4",1.9),ot.position.set(-500,1100,700),ot.castShadow=!0,ot.shadow.mapSize.setScalar(_t?1024:2048),Object.assign(ot.shadow.camera,{left:-1100,right:1100,top:900,bottom:-900,near:100,far:2600}),ot.shadow.bias=-6e-4,ot.shadow.normalBias=3,ot.shadow.radius=4,F.add(J,ot),C=[0,1].map(()=>{let gt=new ma("#ffc46b",0,900,1.1);return F.add(gt),gt}),tt=document.createElement("canvas"),tt.width=96,tt.height=160,$t=new pr(tt),$t.colorSpace=Rn};return{frame:bd,pose:dc,enter(){F||Ad(),$h(),F.add(L.b.g),L.b.g.scale.setScalar(.86),Kh(),E?.go&&(E=null),E||(T.x=0,T.z=430,T.y=T.yw=Math.PI,T.path=[[0,330]],Object.assign(bn,{x:0,z:240,d:1100,p:26})),Lr=0},leave(){L.b.pr&&(L.b.pr.visible=!1),F&&F.remove(L.b.g),d.add(L.b.g),L.b.arms[1].rotation.z=L.b.arms[-1].rotation.z=0,L.b.hd.rotation.set(0,0,0)},dress(){$h();let gt=N.time||"day";J.intensity={day:2.3,sunset:1.95,night:1.25}[gt],J.color.set({day:"#fff7ea",sunset:"#ffe0c4",night:"#b9b8e6"}[gt]),ot.intensity={day:1.9,sunset:1.7,night:.8}[gt],ot.color.set({day:"#ffe9c4",sunset:"#ffb27a",night:"#ffcf8a"}[gt]),Zh.emissiveIntensity={day:.35,sunset:.7,night:1.2}[gt],C[0].intensity={day:0,sunset:330,night:850}[gt],C[1].intensity={day:0,sunset:200,night:620}[gt],Lr=0,u.dataset.sky=gt},turn(gt,Tt){ut=Math.max(-.7,Math.min(.7,ut-gt*.0035)),Ut=Math.max(-9,Math.min(26,Ut+Tt*.08)),Qe()},zoom(gt){et=Math.max(.55,Math.min(1.5,et*gt)),Qe()},click(gt){if(E&&!E.go)return;Td(gt);let Tt=Q.ray.origin,wt=Q.ray.direction,ee=-1,re=70;for(let Pe of uc()){let Be=new B(Xe[Pe][0],80,Xe[Pe][1]),qe=Q.ray.distanceToPoint(Be);qe<re&&(re=qe,ee=Pe)}if(ee>=0)return fc(ee);let he=-Tt.y/wt.y;he>0&&(E=null,T.path=Qh(Tt.x+wt.x*he,Tt.z+wt.z*he),Qe())},sit(gt){let Tt=uc();fc(gt??Tt[Math.floor(Math.random()*Tt.length)])},stand(){E&&!E.go&&(T.z=Xe[E.i][1]-64,T.yw=Math.PI),E=null,Qe()},get seated(){return!!(E&&!E.go)},get a(){return T}};function Td(gt){let Tt=f.domElement.getBoundingClientRect();Rt.set((gt.clientX-Tt.left)/Tt.width*2-1,1-(gt.clientY-Tt.top)/Tt.height*2),Q.setFromCamera(Rt,rt)}})();let Ga=C=>se.frame(C),Ln={ok(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},show(C,F){S=F.on,N=F,f||(pt(C),r(),n=4);let rt=F.theme+JSON.stringify(F.built)+JSON.stringify([F.deco||[],F.land||[]]);rt!==D&&(D=rt,Y(),M(),L&&([L.lon,L.lat]=de(L.lon,L.lat),L.path=[]),Z.forEach(g=>{[g.lon,g.lat]=de(g.lon,g.lat),g.path=[],g.to=null}));let ot=(g,R,T,E,O)=>{let et=Pa(g,E,O,O!==void 0);d.add(et.g);let[ft,ct]=de(R,T);return{k:g,b:et,st:E,lon:ft,lat:ct,hx:ft,hy:ct,path:[],w:0,y:0,yw:0,o:Math.random()*6,hop:0,wait:performance.now()+Me(300,2500),line:Math.floor(Math.random()*9)}};if(!L||L.k!==F.pet||L.st!==F.stage||L.cw!==F.coat){let g=L;g&&g.b.g.removeFromParent(),L=ot(F.pet,g?.lon??5,g?.lat??-17.5,F.stage,F.coat),L.cw=F.coat,g&&W==="lib"&&F.mode==="lib"&&se.enter()}let J=[[-24,-12],[44,-12],[-14,29],[60,-9],[-70,-9]],ht=[[-8,-19],[30,-13],[-40,10],[20,24],[64,14],[-62,28],[86,-12],[-96,-10],[36,20],[-22,14]],Ct=[...dd.filter(g=>g!==F.pet&&g!=="bunny").slice(0,F.folk),...(F.vg||[]).slice(0,e>1?5:10)];if(Z=Z.filter(g=>Ct.includes(g.k)||d.remove(g.b.g)&&0),Ct.forEach((g,R)=>Z.some(T=>T.k===g)||Z.push(ot(g,...oc[g]?ht[Object.keys(oc).indexOf(g)]:J[R%5],0))),W!==F.mode){let g=W;if(W=F.mode,t=-3,It=null,K=null,g==="sit"){L.lat=-18.5,L.lon=-25,L.path=[];for(let R of[-1,1])L.b.arms[R].rotation.z=0;L.b.hd.rotation.set(0,0,0),L.b.up.rotation.set(0,0,0)}W==="sit"&&(Object.assign(L,{lon:-25,lat:-15.5-7/tn,path:[],yw:0,y:0}),$={lon:-25,lat:-16}),kt={},I.innerHTML="",lt="",Vt=null,W==="lib"?se.enter():g==="lib"&&se.leave(),W==="go"?(F.at&&Object.assign(L,{lon:F.at[0],lat:F.at[1],path:[]}),g!=="go"&&!Ln.been&&(Ln.been=1,g==="title"?it=Math.max(it,3e3):(it=nt()*1.3,$={lon:L.lon-50,lat:L.lat+12}),At=1),Mt=Dt()):W==="title"&&(Ft=$.lon,(g==="far"||g==="off")&&(it=nt()*1.25))}W==="chat"&&F.walk!==Ln.wk&&(Ln.wk=F.walk,a.hop=1,a.say=performance.now()+1700),W==="lib"&&se.dress(),u.dataset.mode=W,at(),Vs(),x=performance.now(),Qe()},off(){W!=="off"&&(W="off",u&&(u.dataset.mode="off"),kt={},w&&cancelAnimationFrame(w),w=0)},hold(C,F,rt=0){Ln.drop(),l={n:C,y:rt,at:F,g:new le,r:new nn(new as(.86,1,40),new ri({color:"#fffaf0",transparent:!0,opacity:.7,depthWrite:!1}))},l.g.add(Ql(C));let[ot,J]=$i[C]||[20,20];l.r.scale.setScalar((Math.max(ot,J)+14)*(gs[C]||1.2)),d.add(l.g,l.r),L.path=[],K=null,Vt=null;let ht=ke(C,...F||[L.lon+6,L.lat+1],rt);return Bt(...ht),It={lon:ht[0],lat:ht[1]},Mt=1050,At=0,Qe(),l.at},turnIt(){l&&(l.y=(l.y+Math.PI/4)%(Math.PI*2),Bt(...ke(l.n,...l.at,l.y)),Qe())},get held(){return l&&{n:l.n,at:[+l.at[0].toFixed(2),+l.at[1].toFixed(2),+l.y.toFixed(2)]}},drop(){l&&(d.remove(l.g,l.r),l=null,It=null,Qe())},talkTo(C,F=6e3){o&&(o.hop=1,o.say=performance.now()+1800,Vt={a:o,t:C,end:performance.now()+F},Qe())},zoom:bt,sit:C=>se.sit(C),stand:()=>se.stand(),get seated(){return se.seated},snap(C,F){let rt=W,ot=I.style.display,J=it,ht={...$},Ct=f.getSize(new vt),g=f.getPixelRatio();f.setPixelRatio(1),f.setSize(C,F,!1);let R=new xn(36,C/F,20,14e3),T=ic(L.lon,L.lat+6),E=new B(0,-1,0);R.position.copy(T).multiplyScalar(6300*Math.max(1,1.04*F/C)),R.up.set(0,1,0),R.lookAt(0,0,0);let O=y.position.clone(),et=y.target.position.clone();f.render(d,R);let ft=document.createElement("canvas");return ft.width=C,ft.height=F,ft.getContext("2d").drawImage(f.domElement,0,0),f.setPixelRatio(g),f.setSize(Ct.x,Ct.y,!1),Qe(),ft},far:()=>{Mt=Mt>nt()*.75?j:nt(),It=null,Qe()},visit(C,F){let rt=k.find(ot=>ot.id===C&&(F==null||ot.i===F));rt&&Se({o:rt})},say(C,F=6e3){Vt={a:L,t:C,end:performance.now()+F},Qe()},hour(C){jt=C,Vs(),Qe()},spot(C="lamp"){return ke(C,L.lon+7,L.lat+1)},hi(C){let F=Z.find(rt=>rt.k===C);F&&([F.lon,F.lat]=de(L.lon+6,L.lat),F.hx=F.lon,F.hy=F.lat,F.path=[],F.hop=1,K={f:F},zt(),Qe())},get at(){return L?[L.lon,L.lat]:[0,0]},get dbg(){return{animal:Pa,copyOf:Ql,Scene:Ts,PerspectiveCamera:xn,HemisphereLight:Ls,DirectionalLight:Ds,get lvl(){return e},room:se,room4:ke,keep:o,using:ec,me:L,folk:Z,items:k,cam:_,rd:f,sc:d,route:We,near:de,blocked:z,get dist(){return it},set dist(C){it=Mt=C},look:$,mode:W}}};return Ln})();})();
