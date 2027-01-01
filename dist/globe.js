(()=>{var Uu=0,th=1,Fu=2;var Ps=1,Ou=2,Mr=3,us=0,Nn=1,On=2,Ls=0,Sr=1,eh=2,nh=3,ih=4,Bu=5;var Ds=100,zu=101,ku=102,Gu=103,Vu=104,Hu=200,Wu=201,Xu=202,qu=203,sh=204,rh=205,Yu=206,Zu=207,Ju=208,$u=209,Ku=210,Qu=211,ju=212,tf=213,ef=214,wo=0,Ao=1,To=2,nr=3,Eo=4,Ro=5,Co=6,Io=7,sl=0,nf=1,sf=2,Ci=0,ah=1,oh=2,lh=3,ch=4,hh=5,uh=6,fh=7;var dh=300,qi=301,fs=302,Ma=303,Sa=304,Po=1e3,Si=1001,Lo=1002,hn=1003,rl=1004;var ph=1005;var Ln=1006,rf=1007;var Ns=1008;var Bn=1009,mh=1010,gh=1011,br=1012,al=1013,pi=1014,Un=1015,mi=1016,ol=1017,ll=1018,Us=1020,_h=35902,xh=35899,yh=1021,vh=1022,gi=1023,bi=1026,Ii=1027,cl=1028,hl=1029,ds=1030,ul=1031;var fl=1033,ba=33776,wa=33777,Aa=33778,Ta=33779,dl=35840,pl=35841,ml=35842,gl=35843,_l=36196,xl=37492,yl=37496,vl=37488,Ml=37489,Ea=37490,Sl=37491,bl=37808,wl=37809,Al=37810,Tl=37811,El=37812,Rl=37813,Cl=37814,Il=37815,Pl=37816,Ll=37817,Dl=37818,Nl=37819,Ul=37820,Fl=37821,Ol=36492,Bl=36494,zl=36495,kl=36283,Gl=36284,Ra=36285,Vl=36286;var qr=2300,Do=2301,So=2302,Vc=2303,Hc=2400,Wc=2401,Xc=2402;var af=3200;var Ca=0,of=1,Yi="",An="srgb",Yr="srgb-linear",Zr="linear",He="srgb";var bo=7680;var lf=519,cf=512,hf=513,uf=514,Mh=515,ff=516,df=517,Sh=518,bh=519,pf=35044;var wh="300 es",ei=2e3,ir=2001;function Id(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Pd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pd.Float16Array=Float16Array);function Ld(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mf(){let i=Jr("canvas");return i.style.display="block",i}var jh={},sr=null;function Ah(...i){let t="THREE."+i.shift();sr?sr("log",t,...i):console.log(t,...i)}function gf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function me(...i){i=gf(i);let t="THREE."+i.shift();if(sr)sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function de(...i){i=gf(i);let t="THREE."+i.shift();if(sr)sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ni(...i){let t=i.join(" ");t in jh||(jh[t]=!0,me(...i))}function _f(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xf={[wo]:wo,[To]:Co,[Eo]:Eo,[nr]:Ro,[Ao]:Ao,[Co]:To,[Io]:Io,[Ro]:nr},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,No=180/Math.PI;function wr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function Dd(i,t){return(i%t+t)%t}function gc(i,t,e){return(1-e)*i+e*t}function Hl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ud(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],m=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||l!==m||c!==f||h!==g){let d=l*m+c*f+h*g+u*y;d<0&&(m=-m,f=-f,g=-g,y=-y,d=-d);let p=1-o;if(d<.9995){let v=Math.acos(d),E=Math.sin(v);p=Math.sin(p*v)/E,o=Math.sin(o*v)/E,l=l*p+m*o,c=c*p+f*o,h=h*p+g*o,u=u*p+y*o}else{l=l*p+m*o,c=c*p+f*o,h=h*p+g*o,u=u*p+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],m=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*m,t[e+1]=l*g+h*m+c*u-o*f,t[e+2]=c*g+h*f+o*m-l*u,t[e+3]=h*g-o*u-l*m-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),m=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=m*h*u+c*f*g,this._y=c*f*u-m*h*g,this._z=c*h*g+m*f*u,this._w=c*h*u-m*f*g;break;case"YXZ":this._x=m*h*u+c*f*g,this._y=c*f*u-m*h*g,this._z=c*h*g-m*f*u,this._w=c*h*u+m*f*g;break;case"ZXY":this._x=m*h*u-c*f*g,this._y=c*f*u+m*h*g,this._z=c*h*g+m*f*u,this._w=c*h*u-m*f*g;break;case"ZYX":this._x=m*h*u-c*f*g,this._y=c*f*u+m*h*g,this._z=c*h*g-m*f*u,this._w=c*h*u+m*f*g;break;case"YZX":this._x=m*h*u+c*f*g,this._y=c*f*u+m*h*g,this._z=c*h*g-m*f*u,this._w=c*h*u-m*f*g;break;case"XZY":this._x=m*h*u-c*f*g,this._y=c*f*u-m*h*g,this._z=c*h*g+m*f*u,this._w=c*h*u+m*f*g;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],m=n+o+u;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new z,tu=new ii,Se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],m=n[2],f=n[5],g=n[8],y=s[0],d=s[3],p=s[6],v=s[1],E=s[4],b=s[7],L=s[2],A=s[5],_=s[8];return r[0]=a*y+o*v+l*L,r[3]=a*d+o*E+l*A,r[6]=a*p+o*b+l*_,r[1]=c*y+h*v+u*L,r[4]=c*d+h*E+u*A,r[7]=c*p+h*b+u*_,r[2]=m*y+f*v+g*L,r[5]=m*d+f*E+g*A,r[8]=m*p+f*b+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,m=o*l-h*r,f=c*r-a*l,g=e*u+n*m+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=m*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xc=new Se,eu=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){let i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:t,whitePoint:n,transfer:Zr,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:n,transfer:He,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}var Fe=Fd();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,Uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=Jr("canvas")),Gs.width=t.width,Gs.height=t.height;let s=Gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Od=0,rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var Bd=0,vc=new z,Dn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,r=Ln,a=Ns,o=gi,l=Bn,c=i.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=wr(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Po:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Po:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=dh;Dn.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],m=l[1],f=l[5],g=l[9],y=l[2],d=l[6],p=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-y)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+y)<.1&&Math.abs(g+d)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(f+1)/2,L=(p+1)/2,A=(h+m)/4,_=(u+y)/4,S=(g+d)/4;return E>b&&E>L?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=_/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=S/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=_/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((d-g)*(d-g)+(u-y)*(u-y)+(m-h)*(m-h));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(u-y)/v,this.z=(m-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fo=class extends wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$r=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,m,f,g,y,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,m,f,g,y,d)}set(t,e,n,s,r,a,o,l,c,h,u,m,f,g,y,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=m,p[3]=f,p[7]=g,p[11]=y,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let m=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=m-y*c,e[9]=-o*l,e[2]=y-m*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*h,f=l*u,g=c*h,y=c*u;e[0]=m+y*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*h,f=l*u,g=c*h,y=c*u;e[0]=m-y*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=m*c+y,e[1]=l*u,e[5]=y*c+m,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-m*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=m-y*u}else if(t.order==="XZY"){let m=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=m*u+y,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=y*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,kd)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ji.crossVectors(n,Hn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ji.crossVectors(n,Hn)),ji.normalize(),Ya.crossVectors(Hn,ji),s[0]=ji.x,s[4]=Ya.x,s[8]=Hn.x,s[1]=ji.y,s[5]=Ya.y,s[9]=Hn.y,s[2]=ji.z,s[6]=Ya.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],m=n[9],f=n[13],g=n[2],y=n[6],d=n[10],p=n[14],v=n[3],E=n[7],b=n[11],L=n[15],A=s[0],_=s[4],S=s[8],B=s[12],D=s[1],O=s[5],Y=s[9],k=s[13],W=s[2],K=s[6],U=s[10],Z=s[14],st=s[3],Q=s[7],q=s[11],Nt=s[15];return r[0]=a*A+o*D+l*W+c*st,r[4]=a*_+o*O+l*K+c*Q,r[8]=a*S+o*Y+l*U+c*q,r[12]=a*B+o*k+l*Z+c*Nt,r[1]=h*A+u*D+m*W+f*st,r[5]=h*_+u*O+m*K+f*Q,r[9]=h*S+u*Y+m*U+f*q,r[13]=h*B+u*k+m*Z+f*Nt,r[2]=g*A+y*D+d*W+p*st,r[6]=g*_+y*O+d*K+p*Q,r[10]=g*S+y*Y+d*U+p*q,r[14]=g*B+y*k+d*Z+p*Nt,r[3]=v*A+E*D+b*W+L*st,r[7]=v*_+E*O+b*K+L*Q,r[11]=v*S+E*Y+b*U+L*q,r[15]=v*B+E*k+b*Z+L*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],m=t[10],f=t[14],g=t[3],y=t[7],d=t[11],p=t[15],v=l*f-c*m,E=o*f-c*u,b=o*m-l*u,L=a*f-c*h,A=a*m-l*h,_=a*u-o*h;return e*(y*v-d*E+p*b)-n*(g*v-d*L+p*A)+s*(g*E-y*L+p*_)-r*(g*b-y*A+d*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],m=t[10],f=t[11],g=t[12],y=t[13],d=t[14],p=t[15],v=e*o-n*a,E=e*l-s*a,b=e*c-r*a,L=n*l-s*o,A=n*c-r*o,_=s*c-r*l,S=h*y-u*g,B=h*d-m*g,D=h*p-f*g,O=u*d-m*y,Y=u*p-f*y,k=m*p-f*d,W=v*k-E*Y+b*O+L*D-A*B+_*S;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/W;return t[0]=(o*k-l*Y+c*O)*K,t[1]=(s*Y-n*k-r*O)*K,t[2]=(y*_-d*A+p*L)*K,t[3]=(m*A-u*_-f*L)*K,t[4]=(l*D-a*k-c*B)*K,t[5]=(e*k-s*D+r*B)*K,t[6]=(d*b-g*_-p*E)*K,t[7]=(h*_-m*b+f*E)*K,t[8]=(a*Y-o*D+c*S)*K,t[9]=(n*D-e*Y-r*S)*K,t[10]=(g*A-y*b+p*v)*K,t[11]=(u*b-h*A-f*v)*K,t[12]=(o*B-a*O-l*S)*K,t[13]=(e*O-n*B+s*S)*K,t[14]=(y*E-g*L-d*v)*K,t[15]=(h*L-u*E+m*v)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,m=r*c,f=r*h,g=r*u,y=a*h,d=a*u,p=o*u,v=l*c,E=l*h,b=l*u,L=n.x,A=n.y,_=n.z;return s[0]=(1-(y+p))*L,s[1]=(f+b)*L,s[2]=(g-E)*L,s[3]=0,s[4]=(f-b)*A,s[5]=(1-(m+p))*A,s[6]=(d+v)*A,s[7]=0,s[8]=(g+E)*_,s[9]=(d-v)*_,s[10]=(1-(m+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,h=1/o,u=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ei,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),m=(e+t)/(e-t),f=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===ei)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ir)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ei,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),m=-(e+t)/(e-t),f=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===ei)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===ir)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new z,li=new Ge,zd=new z(0,0,0),kd=new z(1,1,1),ji=new z,Ya=new z,Hn=new z,iu=new Ge,su=new ii,Ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],m=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gd=0,ru=new z,Hs=new ii,Bi=new Ge,Za=new z,Or=new z,Vd=new z,Hd=new ii,au=new z(1,0,0),ou=new z(0,1,0),lu=new z(0,0,1),cu={type:"added"},Wd={type:"removed"},Ws={type:"childadded",child:null},Mc={type:"childremoved",child:null},Sc=!0,bc=!0,Tn=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Ai,n=new ii,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Se}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=Sc,this.matrixWorldAutoUpdate=bc,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Za.copy(t):Za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Or,Za,this.up):Bi.lookAt(Za,Or,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Bi),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,Vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),m=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc=t}};Tn.DEFAULT_UP=new z(0,1,0);var le=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xd={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let d=e.getJointPose(y,n),p=this._getHandJoint(c,y);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&m>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},_s={h:0,s:0,l:0};function wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=Dd(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function n(r){r!==void 0&&parseFloat(r)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let n=yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return Fe.workingToColorSpace(wn.copy(this),t),Math.round(Ee(wn.r*255,0,255))*65536+Math.round(Ee(wn.g*255,0,255))*256+Math.round(Ee(wn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=An){Fe.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(_s),ci.s===0&&(ci.h=_s.h),_s.s===0&&(_s.h=ci.h);let n=gc(ci.h,_s.h,e),s=gc(ci.s,_s.s,e),r=gc(ci.l,_s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new ce;ce.NAMES=yf;var bs=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new z,zi=new z,Ac=new z,ki=new z,Xs=new z,qs=new z,hu=new z,Tc=new z,Ec=new z,Rc=new z,Cc=new Ke,Ic=new Ke,Pc=new Ke,Kr=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),zi.subVectors(n,e),Ac.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(zi),l=hi.dot(Ac),c=zi.dot(zi),h=zi.dot(Ac),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let m=1/u,f=(c*l-o*h)*m,g=(a*h-o*l)*m;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Cc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,n),Pc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Ic,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),zi.subVectors(t,e),hi.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),hi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),qs.subVectors(r,n),Tc.subVectors(t,n);let l=Xs.dot(Tc),c=qs.dot(Tc);if(l<=0&&c<=0)return e.copy(n);Ec.subVectors(t,s);let h=Xs.dot(Ec),u=qs.dot(Ec);if(h>=0&&u<=h)return e.copy(s);let m=l*u-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Xs,a);Rc.subVectors(t,r);let f=Xs.dot(Rc),g=qs.dot(Rc);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(qs,o);let d=h*g-f*u;if(d<=0&&u-h>=0&&f-g>=0)return hu.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(hu,o);let p=1/(d+y+m);return a=y*p,o=m*p,e.copy(n).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Br),$a.subVectors(this.max,Br),Ys.subVectors(t.a,Br),Zs.subVectors(t.b,Br),Js.subVectors(t.c,Br),!Lc(qd,Ys,Zs,Js,$a)))return!1;ts.subVectors(Zs,Ys),es.subVectors(Js,Zs),xs.subVectors(Ys,Js);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-xs.z,xs.y,ts.z,0,-ts.x,es.z,0,-es.x,xs.z,0,-xs.x,-ts.y,ts.x,0,-es.y,es.x,0,-xs.y,xs.x,0];return Lc(e,Ys,Zs,Js,$a)?(Ka.crossVectors(ts,es),e=[Ka.x,Ka.y,Ka.z],Lc(e,Ys,Zs,Js,$a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new z,new z,new z,new z,new z,new z,new z,new z],ui=new z,Ja=new Ti,Ys=new z,Zs=new z,Js=new z,ts=new z,es=new z,xs=new z,Br=new z,$a=new z,Ka=new z,ys=new z,qd=[1,0,0,0,1,0,0,0,1];function Lc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ys.fromArray(i,r);let o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pn=new z,Qa=new vt,Yd=0,Pn=class extends wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pf,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ud(t,this.array)}};var lr=class extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cr=class extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zd=new Ti,zr=new z,Dc=new z,is=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Dc)),this.expandByPoint(zr.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jd=0,ti=new Ge,Nc=new Tn,$s=new z,Wn=new Ti,kr=new Ti,vi=new z,ja=new z,to=new z,_n=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Id(t)?cr:lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,Wn.min),to.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint(to)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(ja.addVectors(Wn.min,kr.min),to.addVectors(Wn.max,kr.max),Wn.expandByPoint(ja),Wn.expandByPoint(to)):(Wn.expandByPoint(kr.min),Wn.expandByPoint(kr.max))}Wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(t,c),vi.add($s)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new z,l[B]=new z;let h=new z,u=new z,m=new z,f=new vt,g=new vt,y=new vt,d=new z,p=new z;function v(B,D,O){c[B]=c[D]=c[O]=1,h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,D),m.fromBufferAttribute(n,O),f.fromBufferAttribute(r,B),g.fromBufferAttribute(r,D),y.fromBufferAttribute(r,O),u.sub(h),m.sub(h),g.sub(f),y.sub(f);let Y=1/(g.x*y.y-y.x*g.y);isFinite(Y)&&(d.copy(u).multiplyScalar(y.y).addScaledVector(m,-g.y).multiplyScalar(Y),p.copy(m).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(Y),o[B].add(d),o[D].add(d),o[O].add(d),l[B].add(p),l[D].add(p),l[O].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let B=0,D=E.length;B<D;++B){let O=E[B],Y=O.start,k=O.count;for(let W=Y,K=Math.min(t.count,Y+k);W<K;W+=3)v(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let b=new z,L=new z,A=new z,_=new z;function S(B){A.fromBufferAttribute(s,B),_.copy(A);let D=o[B];b.copy(D),b.sub(A.multiplyScalar(A.dot(D))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),L.crossVectors(_,D);let Y=L.dot(l[B])<0?-1:1;a.setXYZW(B,b.x,b.y,b.z,Y)}for(let B=0,D=n.count;B<D;++B)c[B]&&S(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let m=0,f=t.count;m<f;m+=3){let g=t.getX(m+0),y=t.getX(m+1),d=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let m=0,f=e.count;m<f;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,m=new c.constructor(l.length*h),f=0,g=0;for(let y=0,d=l.length;y<d;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)m[g++]=c[f++]}return new Pn(m,h,u)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let m=c[h],f=t(m,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let m=0,f=u.length;m<f;m++)h.push(u[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new z,$d=new z,Kd=new Se,fi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uc.subVectors(n,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kd.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qd=0,Wi=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=Sr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new z,Fc=new z,eo=new z,no=new z,Qr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fc.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),no.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(eo),o=no.dot(this.direction),l=-no.dot(eo),c=no.lengthSq(),h=Math.abs(1-a*a),u,m,f,g;if(h>0)if(u=a*l-o,m=a*o-l,g=r*h,u>=0)if(m>=-g)if(m<=g){let y=1/h;u*=y,m*=y,f=u*(u+a*m+2*o)+m*(a*u+m+2*l)+c}else m=r,u=Math.max(0,-(a*m+o)),f=-u*u+m*(m+2*l)+c;else m=-r,u=Math.max(0,-(a*m+o)),f=-u*u+m*(m+2*l)+c;else m<=-g?(u=Math.max(0,-(-a*r+o)),m=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+m*(m+2*l)+c):m<=g?(u=0,m=Math.min(Math.max(-r,-l),r),f=m*(m+2*l)+c):(u=Math.max(0,-(a*r+o)),m=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+m*(m+2*l)+c);else m=a>0?-r:r,u=Math.max(0,-(a*m+o)),f=-u*u+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fc).addScaledVector(eo,m),f}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),h>=0?(r=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-m.z)*u,l=(t.max.z-m.z)*u):(o=(t.max.z-m.z)*u,l=(t.min.z-m.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,m=t.y-a.y,f=t.z-a.z,g=e.x-a.x,y=e.y-a.y,d=e.z-a.z,p=n.x-a.x,v=n.y-a.y,E=n.z-a.z,b=Math.abs(l),L=Math.abs(c),A=Math.abs(h),_,S,B,D,O,Y,k,W,K,U,Z,st;if(b>=L&&b>=A?(B=l,Y=u,K=g,st=p,l>=0?(_=c,S=h,D=m,O=f,k=y,W=d,U=v,Z=E):(_=h,S=c,D=f,O=m,k=d,W=y,U=E,Z=v)):L>=A?(B=c,Y=m,K=y,st=v,c>=0?(_=h,S=l,D=f,O=u,k=d,W=g,U=E,Z=p):(_=l,S=h,D=u,O=f,k=g,W=d,U=p,Z=E)):(B=h,Y=f,K=d,st=E,h>=0?(_=l,S=c,D=u,O=m,k=g,W=y,U=p,Z=v):(_=c,S=l,D=m,O=u,k=y,W=g,U=v,Z=p)),B===0)return null;let Q=_/B,q=S/B,Nt=1/B,St=D-Q*Y,ie=O-q*Y,ot=k-Q*K,Bt=W-q*K,Rt=U-Q*st,ne=Z-q*st,_t=Rt*Bt-ne*ot,Xt=St*ne-ie*Rt,ke=ot*ie-Bt*St;if(s){if(_t<0||Xt<0||ke<0)return null}else if((_t<0||Xt<0||ke<0)&&(_t>0||Xt>0||ke>0))return null;let Ht=_t+Xt+ke;if(Ht===0)return null;let _e=Nt*(_t*Y+Xt*K+ke*st);return(Ht>0?_e<0:_e>0)?null:this.at(_e/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uu=new Ge,vs=new Qr,io=new is,fu=new z,so=new z,ro=new z,ao=new z,du=new z,pu=new z,mu=new z,oo=new vt,lo=new vt,co=new vt,Oc=new Ke,ho=new Ke,gu=new z,uo=new z,rn=class extends Tn{constructor(t=new _n,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ho.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Oc.fromBufferAttribute(a[c],e),o?ho.addScaledVector(Oc,u):ho.addScaledVector(Oc.sub(n),u))}n.add(ho)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(io.containsPoint(vs.origin)===!1&&(vs.intersectSphere(io,fu)===null||vs.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(uu.copy(r).invert(),vs.copy(t.ray).applyMatrix4(uu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=m.length;g<y;g++){let d=m[g],p=a[d.materialIndex],v=Math.max(d.start,f.start),E=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let b=v,L=E;b<L;b+=3){let A=o.getX(b),_=o.getX(b+1),S=o.getX(b+2);s=fo(this,p,t,n,c,h,u,A,_,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let d=g,p=y;d<p;d+=3){let v=o.getX(d),E=o.getX(d+1),b=o.getX(d+2);s=fo(this,a,t,n,c,h,u,v,E,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=m.length;g<y;g++){let d=m[g],p=a[d.materialIndex],v=Math.max(d.start,f.start),E=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let b=v,L=E;b<L;b+=3){let A=b,_=b+1,S=b+2;s=fo(this,p,t,n,c,h,u,A,_,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let d=g,p=y;d<p;d+=3){let v=d,E=d+1,b=d+2;s=fo(this,a,t,n,c,h,u,v,E,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function jd(i,t,e,n,s,r,a,o){let l;if(t.side===Nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===us,o),l===null)return null;uo.copy(o),uo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(uo);return c<e.near||c>e.far?null:{distance:c,point:uo.clone(),object:i}}function fo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,so),i.getVertexAttribute("position",l,ro),i.getVertexAttribute("position",c,ao);let h=jd(i,t,e,n,so,ro,ao,gu);if(h){let u=new z;Kr.getBarycoord(gu,so,ro,ao,u),s&&(i.getVertexAttribute("uv",o,oo),i.getVertexAttribute("uv",l,lo),i.getVertexAttribute("uv",c,co),h.uv=new vt().addScaledVector(oo,u.x).addScaledVector(lo,u.y).addScaledVector(co,u.z)),r&&(i.getVertexAttribute("uv1",o,oo),i.getVertexAttribute("uv1",l,lo),i.getVertexAttribute("uv1",c,co),h.uv1=new vt().addScaledVector(oo,u.x).addScaledVector(lo,u.y).addScaledVector(co,u.z)),a&&(i.getVertexAttribute("normal",o,du),i.getVertexAttribute("normal",l,pu),i.getVertexAttribute("normal",c,mu),h.normal=new z().addScaledVector(du,u.x).addScaledVector(pu,u.y).addScaledVector(mu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new z,materialIndex:0};Kr.getNormal(so,ro,ao,m.normal),h.face=m,h.barycoord=u}return h}var jr=class extends Dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=hn,h=hn,u,m){super(null,a,o,l,c,h,s,r,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=class extends Pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new Ge,_u=new Ge,po=[],xu=new Ti,tp=new Ge,Gr=new rn,Vr=new is,ur=class extends rn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),xu.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Vr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),_u.multiplyMatrices(n,Ks),Gr.matrixWorld=_u,Gr.raycast(t,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,e.push(l)}po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jr(new Float32Array(s*this.count),s,this.count,cl,Un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new is,ep=new vt(.5,.5),mo=new z,ss=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],m=r[6],f=r[7],g=r[8],y=r[9],d=r[10],p=r[11],v=r[12],E=r[13],b=r[14],L=r[15];if(s[0].setComponents(c-a,f-h,p-g,L-v).normalize(),s[1].setComponents(c+a,f+h,p+g,L+v).normalize(),s[2].setComponents(c+o,f+u,p+y,L+E).normalize(),s[3].setComponents(c-o,f-u,p-y,L-E).normalize(),n)s[4].setComponents(l,m,d,b).normalize(),s[5].setComponents(c-l,f-m,p-d,L-b).normalize();else if(s[4].setComponents(c-l,f-m,p-d,L-b).normalize(),e===ei)s[5].setComponents(c+l,f+m,p+d,L+b).normalize();else if(e===ir)s[5].setComponents(l,m,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=ep.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new Ge,Bo=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ta=class extends Dn{constructor(t=[],e=qi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fr=class extends Dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Dn{constructor(t,e,n=pi,s,r,a,o=hn,l=hn,c,h=bi,u=1){if(h!==bi&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:u};super(m,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ea=class extends Xi{constructor(t,e=pi,n=qi,s,r,a=hn,o=hn,l,c=bi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ri=class i extends _n{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],m=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2));function g(y,d,p,v,E,b,L,A,_,S,B){let D=b/_,O=L/S,Y=b/2,k=L/2,W=A/2,K=_+1,U=S+1,Z=0,st=0,Q=new z;for(let q=0;q<U;q++){let Nt=q*O-k;for(let St=0;St<K;St++){let ie=St*D-Y;Q[y]=ie*v,Q[d]=Nt*E,Q[p]=W,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[d]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(St/_),u.push(1-q/S),Z+=1}}for(let q=0;q<S;q++)for(let Nt=0;Nt<_;Nt++){let St=m+Nt+K*q,ie=m+Nt+K*(q+1),ot=m+(Nt+1)+K*(q+1),Bt=m+(Nt+1)+K*q;l.push(St,ie,Bt),l.push(ie,ot,Bt),st+=6}o.addGroup(f,st,B),f+=st,m+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dr=class i extends _n{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,m=e,f=2*u+m,g=n*2+r,y=s+1,d=new z,p=new z;for(let v=0;v<=g;v++){let E=0,b=0,L=0,A=0;if(v<=n){let B=v/n,D=B*Math.PI/2;b=-h-t*Math.cos(D),L=t*Math.sin(D),A=-t*Math.cos(D),E=B*u}else if(v<=n+r){let B=(v-n)/r;b=-h+B*e,L=t,A=0,E=u+B*m}else{let B=(v-n-r)/n,D=B*Math.PI/2;b=h+t*Math.sin(D),L=t*Math.cos(D),A=t*Math.sin(D),E=u+m+B*u}let _=Math.max(0,Math.min(1,E/f)),S=0;v===0?S=-.5/s:v===g&&(S=.5/s);for(let B=0;B<=s;B++){let D=B/s,O=D*Math.PI*2,Y=Math.sin(O),k=Math.cos(O);p.x=-L*k,p.y=b,p.z=L*Y,o.push(p.x,p.y,p.z),d.set(-L*k,A,L*Y),d.normalize(),l.push(d.x,d.y,d.z),c.push(D+S,_)}if(v>0){let B=(v-1)*y;for(let D=0;D<s;D++){let O=B+D,Y=B+D+1,k=v*y+D,W=v*y+D+1;a.push(O,Y,k),a.push(Y,W,k)}}}this.setIndex(a),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ia=class i extends _n{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,m=3;u<=e;u++,m+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[m]/t+1)/2,h.y=(a[m+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ei=class i extends _n{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],m=[],f=[],g=0,y=[],d=n/2,p=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(m,3)),this.setAttribute("uv",new Le(f,2));function v(){let b=new z,L=new z,A=0,_=(e-t)/n;for(let S=0;S<=r;S++){let B=[],D=S/r,O=D*(e-t)+t;for(let Y=0;Y<=s;Y++){let k=Y/s,W=k*l+o,K=Math.sin(W),U=Math.cos(W);L.x=O*K,L.y=-D*n+d,L.z=O*U,u.push(L.x,L.y,L.z),b.set(K,_,U).normalize(),m.push(b.x,b.y,b.z),f.push(k,1-D),B.push(g++)}y.push(B)}for(let S=0;S<s;S++)for(let B=0;B<r;B++){let D=y[B][S],O=y[B+1][S],Y=y[B+1][S+1],k=y[B][S+1];(t>0||B!==0)&&(h.push(D,O,k),A+=3),(e>0||B!==r-1)&&(h.push(O,Y,k),A+=3)}c.addGroup(p,A,0),p+=A}function E(b){let L=g,A=new vt,_=new z,S=0,B=b===!0?t:e,D=b===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,d*D,0),m.push(0,D,0),f.push(.5,.5),g++;let O=g;for(let Y=0;Y<=s;Y++){let W=Y/s*l+o,K=Math.cos(W),U=Math.sin(W);_.x=B*U,_.y=d*D,_.z=B*K,u.push(_.x,_.y,_.z),m.push(0,D,0),A.x=K*.5+.5,A.y=U*.5*D+.5,f.push(A.x,A.y),g++}for(let Y=0;Y<s;Y++){let k=L+Y,W=O+Y;b===!0?h.push(W,W+1,k):h.push(W+1,W,k),S+=3}c.addGroup(p,S,b===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pr=class i extends Ei{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],m=n[s+1]-h,f=(a-h)/m;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new Ge;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=l-this.aX,f=c-this.aY;l=m*h-f*u+this.aX,c=m*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zo=class extends mr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let m=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;m*=h,f*=h,s(a,o,m,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var vu=new z,Mu=new z,Bc=new Eh,zc=new Eh,kc=new Eh,ws=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Mu.subVectors(s[0],s[1]).add(s[0]),c=Mu);let u=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(m),f),d=Math.pow(m.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),d<1e-4&&(d=y),Bc.initNonuniformCatmullRom(c.x,u.x,m.x,h.x,g,y,d),zc.initNonuniformCatmullRom(c.y,u.y,m.y,h.y,g,y,d),kc.initNonuniformCatmullRom(c.z,u.z,m.z,h.z,g,y,d)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,u.x,m.x,h.x,this.tension),zc.initCatmullRom(c.y,u.y,m.y,h.y,this.tension),kc.initCatmullRom(c.z,u.z,m.z,h.z,this.tension));return n.set(Bc.calc(l),zc.calc(l),kc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Su(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function np(i,t){let e=1-i;return e*e*t}function ip(i,t){return 2*(1-i)*i*t}function sp(i,t){return i*i*t}function Wr(i,t,e,n){return np(i,t)+ip(i,e)+sp(i,n)}function rp(i,t){let e=1-i;return e*e*e*t}function ap(i,t){let e=1-i;return 3*e*e*i*t}function op(i,t){return 3*(1-i)*i*i*t}function lp(i,t){return i*i*i*t}function Xr(i,t,e,n,s){return rp(i,t)+ap(i,e)+op(i,n)+lp(i,s)}var sa=class extends qn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends qn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y),Xr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends qn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends qn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends qn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends qn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y),Wr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},As=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Su(o,l.x,c.x,h.x,u.x),Su(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Vo=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:ws,CubicBezierCurve:sa,CubicBezierCurve3:ko,EllipseCurve:mr,LineCurve:ra,LineCurve3:Go,QuadraticBezierCurve:aa,QuadraticBezierCurve3:oa,SplineCurve:As}),Ho=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Vo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},la=class extends Ho{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ra(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new aa(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new sa(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new As(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new mr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ts=class extends la{constructor(t){super(t),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new la().fromJSON(s))}return this}};function cp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=pp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let m=e;m<s;m+=e){let f=i[m],g=i[m+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ca(r,a,e,o,l,c,0),a}function vf(i,t,e,n,s){let r;if(s===Ap(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=bu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=bu(a/n|0,i[a],i[a+1],r);return r&&gr(r,r.next)&&(ua(r),r=r.next),r}function Es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gr(e,e.next)||cn(e.prev,e,e.next)===0)){if(ua(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ca(i,t,e,n,s,r,a){if(!i)return;!a&&r&&yp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?up(i,n,s,r):hp(i)){t.push(l.i,i.i,c.i),ua(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=fp(Es(i),t),ca(i,t,e,n,s,r,2)):a===2&&dp(i,t,e,n,s,r):ca(Es(i),t,e,n,s,r,1);break}}}function hp(i){let t=i.prev,e=i,n=i.next;if(cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),m=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=m&&g.y>=u&&g.y<=f&&Hr(s,o,r,l,a,c,g.x,g.y)&&cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function up(i,t,e,n){let s=i.prev,r=i,a=i.next;if(cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,m=a.y,f=Math.min(o,l,c),g=Math.min(h,u,m),y=Math.max(o,l,c),d=Math.max(h,u,m),p=qc(f,g,t,e,n),v=qc(y,d,t,e,n),E=i.prevZ,b=i.nextZ;for(;E&&E.z>=p&&b&&b.z<=v;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=d&&E!==s&&E!==a&&Hr(o,h,l,u,c,m,E.x,E.y)&&cn(E.prev,E,E.next)>=0||(E=E.prevZ,b.x>=f&&b.x<=y&&b.y>=g&&b.y<=d&&b!==s&&b!==a&&Hr(o,h,l,u,c,m,b.x,b.y)&&cn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=d&&E!==s&&E!==a&&Hr(o,h,l,u,c,m,E.x,E.y)&&cn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=y&&b.y>=g&&b.y<=d&&b!==s&&b!==a&&Hr(o,h,l,u,c,m,b.x,b.y)&&cn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function fp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!gr(n,s)&&Sf(n,e,e.next,s)&&ha(n,s)&&ha(s,n)&&(t.push(n.i,e.i,s.i),ua(e),ua(e.next),e=i=s),e=e.next}while(e!==i);return Es(e)}function dp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sp(a,o)){let l=bf(a,o);a=Es(a,a.next),l=Es(l,l.next),ca(a,t,e,n,s,r,0),ca(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function pp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=vf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mp(c))}s.sort(mp);for(let r=0;r<s.length;r++)e=gp(s[r],e);return e}function mp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gp(i,t){let e=_p(i,t);if(!e)return t;let n=bf(e,i);return Es(n,n.next),Es(e,e.next)}function _p(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(gr(i,e))return e;do{if(gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Mf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ha(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&xp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function xp(i,t){return cn(i.prev,i,t.prev)<0&&cn(t.next,i,i.next)<0}function yp(i,t,e,n){let s=i;do s.z===0&&(s.z=qc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vp(s)}function vp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function qc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Mp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Hr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Mf(i,t,e,n,s,r,a,o)}function Sp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bp(i,t)&&(ha(i,t)&&ha(t,i)&&wp(i,t)&&(cn(i.prev,i,t.prev)||cn(i,t.prev,t))||gr(i,t)&&cn(i.prev,i,i.next)>0&&cn(t.prev,t,t.next)>0)}function cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gr(i,t){return i.x===t.x&&i.y===t.y}function Sf(i,t,e,n){let s=_o(cn(i,t,e)),r=_o(cn(i,t,n)),a=_o(cn(e,n,i)),o=_o(cn(e,n,t));return!!(s!==r&&a!==o||s===0&&go(i,e,t)||r===0&&go(i,n,t)||a===0&&go(e,i,n)||o===0&&go(e,t,n))}function go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _o(i){return i>0?1:i<0?-1:0}function bp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ha(i,t){return cn(i.prev,i,i.next)<0?cn(i,t,i.next)>=0&&cn(i,i.prev,t)>=0:cn(i,t,i.prev)<0||cn(i,i.next,t)<0}function wp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bf(i,t){let e=Yc(i.i,i.x,i.y),n=Yc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bu(i,t,e,n){let s=Yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ap(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Zc=class{static triangulate(t,e,n=2){return cp(t,e,n)}},Ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wu(t),Au(n,t);let a=t.length;e.forEach(wu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Au(n,e[l]);let o=Zc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Au(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var _r=class i extends _n{constructor(t=new Ts([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Tp,E,b=!1,L,A,_,S;if(p){E=p.getSpacedPoints(h),b=!0,m=!1;let at=p.isCatmullRomCurve3?p.closed:!1;L=p.computeFrenetFrames(h,at),A=new z,_=new z,S=new z}m||(d=0,f=0,g=0,y=0);let B=o.extractPoints(c),D=B.shape,O=B.holes;!Ss.isClockWise(D)&&(D=D.reverse());for(let at=0,Ct=O.length;at<Ct;at++){let yt=O[at];Ss.isClockWise(yt)&&(O[at]=yt.reverse())}function k(at){let yt=10000000000000001e-36,qt=at[0];for(let bt=1;bt<=at.length;bt++){let xe=bt%at.length,Yt=at[xe],we=Yt.x-qt.x,De=Yt.y-qt.y,Ie=we*we+De*De,V=Math.max(Math.abs(Yt.x),Math.abs(Yt.y),Math.abs(qt.x),Math.abs(qt.y)),je=yt*V*V;if(Ie<=je){at.splice(xe,1),bt--;continue}qt=Yt}}k(D),O.forEach(k);let W=O.length,K=D;for(let at=0;at<W;at++){let Ct=O[at];D=D.concat(Ct)}function U(at,Ct,yt){return Ct||de("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(Ct,yt)}let Z=D.length;function st(at,Ct,yt){let qt,bt,xe,Yt=at.x-Ct.x,we=at.y-Ct.y,De=yt.x-at.x,Ie=yt.y-at.y,V=Yt*Yt+we*we,je=Yt*Ie-we*De;if(Math.abs(je)>Number.EPSILON){let ye=Math.sqrt(V),Xe=Math.sqrt(De*De+Ie*Ie),gt=Ct.x-we/ye,Ze=Ct.y+Yt/ye,se=yt.x-Ie/Xe,ae=yt.y+De/Xe,C=((se-gt)*Ie-(ae-Ze)*De)/(Yt*Ie-we*De);qt=gt+Yt*C-at.x,bt=Ze+we*C-at.y;let M=qt*qt+bt*bt;if(M<=2)return new vt(qt,bt);xe=Math.sqrt(M/2)}else{let ye=!1;Yt>Number.EPSILON?De>Number.EPSILON&&(ye=!0):Yt<-Number.EPSILON?De<-Number.EPSILON&&(ye=!0):Math.sign(we)===Math.sign(Ie)&&(ye=!0),ye?(qt=-we,bt=Yt,xe=Math.sqrt(V)):(qt=Yt,bt=we,xe=Math.sqrt(V/2))}return new vt(qt/xe,bt/xe)}let Q=[];for(let at=0,Ct=K.length,yt=Ct-1,qt=at+1;at<Ct;at++,yt++,qt++)yt===Ct&&(yt=0),qt===Ct&&(qt=0),Q[at]=st(K[at],K[yt],K[qt]);let q=[],Nt,St=Q.concat();for(let at=0,Ct=W;at<Ct;at++){let yt=O[at];Nt=[];for(let qt=0,bt=yt.length,xe=bt-1,Yt=qt+1;qt<bt;qt++,xe++,Yt++)xe===bt&&(xe=0),Yt===bt&&(Yt=0),Nt[qt]=st(yt[qt],yt[xe],yt[Yt]);q.push(Nt),St=St.concat(Nt)}let ie;if(d===0)ie=Ss.triangulateShape(K,O);else{let at=[],Ct=[];for(let yt=0;yt<d;yt++){let qt=yt/d,bt=f*Math.cos(qt*Math.PI/2),xe=g*Math.sin(qt*Math.PI/2)+y;for(let Yt=0,we=K.length;Yt<we;Yt++){let De=U(K[Yt],Q[Yt],xe);Xt(De.x,De.y,-bt),qt===0&&at.push(De)}for(let Yt=0,we=W;Yt<we;Yt++){let De=O[Yt];Nt=q[Yt];let Ie=[];for(let V=0,je=De.length;V<je;V++){let ye=U(De[V],Nt[V],xe);Xt(ye.x,ye.y,-bt),qt===0&&Ie.push(ye)}qt===0&&Ct.push(Ie)}}ie=Ss.triangulateShape(at,Ct)}let ot=ie.length,Bt=g+y;for(let at=0;at<Z;at++){let Ct=m?U(D[at],St[at],Bt):D[at];b?(_.copy(L.normals[0]).multiplyScalar(Ct.x),A.copy(L.binormals[0]).multiplyScalar(Ct.y),S.copy(E[0]).add(_).add(A),Xt(S.x,S.y,S.z)):Xt(Ct.x,Ct.y,0)}for(let at=1;at<=h;at++)for(let Ct=0;Ct<Z;Ct++){let yt=m?U(D[Ct],St[Ct],Bt):D[Ct];b?(_.copy(L.normals[at]).multiplyScalar(yt.x),A.copy(L.binormals[at]).multiplyScalar(yt.y),S.copy(E[at]).add(_).add(A),Xt(S.x,S.y,S.z)):Xt(yt.x,yt.y,u/h*at)}for(let at=d-1;at>=0;at--){let Ct=at/d,yt=f*Math.cos(Ct*Math.PI/2),qt=g*Math.sin(Ct*Math.PI/2)+y;for(let bt=0,xe=K.length;bt<xe;bt++){let Yt=U(K[bt],Q[bt],qt);Xt(Yt.x,Yt.y,u+yt)}for(let bt=0,xe=O.length;bt<xe;bt++){let Yt=O[bt];Nt=q[bt];for(let we=0,De=Yt.length;we<De;we++){let Ie=U(Yt[we],Nt[we],qt);b?Xt(Ie.x,Ie.y+E[h-1].y,E[h-1].x+yt):Xt(Ie.x,Ie.y,u+yt)}}}Rt(),ne();function Rt(){let at=s.length/3;if(m){let Ct=0,yt=Z*Ct;for(let qt=0;qt<ot;qt++){let bt=ie[qt];ke(bt[2]+yt,bt[1]+yt,bt[0]+yt)}Ct=h+d*2,yt=Z*Ct;for(let qt=0;qt<ot;qt++){let bt=ie[qt];ke(bt[0]+yt,bt[1]+yt,bt[2]+yt)}}else{for(let Ct=0;Ct<ot;Ct++){let yt=ie[Ct];ke(yt[2],yt[1],yt[0])}for(let Ct=0;Ct<ot;Ct++){let yt=ie[Ct];ke(yt[0]+Z*h,yt[1]+Z*h,yt[2]+Z*h)}}n.addGroup(at,s.length/3-at,0)}function ne(){let at=s.length/3,Ct=0;_t(K,Ct),Ct+=K.length;for(let yt=0,qt=O.length;yt<qt;yt++){let bt=O[yt];_t(bt,Ct),Ct+=bt.length}n.addGroup(at,s.length/3-at,1)}function _t(at,Ct){let yt=at.length;for(;--yt>=0;){let qt=yt,bt=yt-1;bt<0&&(bt=at.length-1);for(let xe=0,Yt=h+d*2;xe<Yt;xe++){let we=Z*xe,De=Z*(xe+1),Ie=Ct+qt+we,V=Ct+bt+we,je=Ct+bt+De,ye=Ct+qt+De;Ht(Ie,V,je,ye)}}}function Xt(at,Ct,yt){l.push(at),l.push(Ct),l.push(yt)}function ke(at,Ct,yt){_e(at),_e(Ct),_e(yt);let qt=s.length/3,bt=v.generateTopUV(n,s,qt-3,qt-2,qt-1);$t(bt[0]),$t(bt[1]),$t(bt[2])}function Ht(at,Ct,yt,qt){_e(at),_e(Ct),_e(qt),_e(Ct),_e(yt),_e(qt);let bt=s.length/3,xe=v.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);$t(xe[0]),$t(xe[1]),$t(xe[3]),$t(xe[1]),$t(xe[2]),$t(xe[3])}function _e(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function $t(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ep(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vo[s.type]().fromJSON(s)),new i(n,t.options)}},Tp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],m=t[s*3],f=t[s*3+1],g=t[s*3+2],y=t[r*3],d=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-u),new vt(m,1-g),new vt(y,1-p)]:[new vt(o,1-l),new vt(h,1-u),new vt(f,1-g),new vt(d,1-p)]}};function Ep(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fa=class i extends _n{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new z,m=new vt,f=new z,g=new z,y=new z,d=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:d=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-d,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:d=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-d,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let v=0;v<=e;v++){let E=n+v*h*s,b=Math.sin(E),L=Math.cos(E);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*b,u.y=t[A].y,u.z=t[A].x*L,a.push(u.x,u.y,u.z),m.x=v/e,m.y=A/(t.length-1),o.push(m.x,m.y);let _=l[3*A+0]*b,S=l[3*A+1],B=l[3*A+0]*L;c.push(_,S,B)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){let b=E+v*t.length,L=b,A=b+t.length,_=b+t.length+1,S=b+1;r.push(L,A,S),r.push(_,S,A)}this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var rs=class i extends _n{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,m=e/l,f=[],g=[],y=[],d=[];for(let p=0;p<h;p++){let v=p*m-a;for(let E=0;E<c;E++){let b=E*u-r;g.push(b,-v,0),y.push(0,0,1),d.push(E/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let E=v+c*p,b=v+c*(p+1),L=v+1+c*(p+1),A=v+1+c*p;f.push(E,b,A),f.push(b,L,A)}this.setIndex(f),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(y,3)),this.setAttribute("uv",new Le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},as=class i extends _n{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,m=(e-t)/s,f=new z,g=new vt;for(let y=0;y<=s;y++){for(let d=0;d<=n;d++){let p=r+d/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=m}for(let y=0;y<s;y++){let d=y*(n+1);for(let p=0;p<n;p++){let v=p+d,E=v,b=v+n+1,L=v+n+2,A=v+1;o.push(E,b,A),o.push(b,L,A)}}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var os=class i extends _n{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new z,m=new z,f=[],g=[],y=[],d=[];for(let p=0;p<=n;p++){let v=[],E=p/n,b=a+E*o,L=t*Math.cos(b),A=Math.sqrt(t*t-L*L),_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let B=S/e,D=s+B*r;u.x=-A*Math.cos(D),u.y=L,u.z=A*Math.sin(D),g.push(u.x,u.y,u.z),m.copy(u).normalize(),y.push(m.x,m.y,m.z),d.push(B+_,1-E),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let E=h[p][v+1],b=h[p][v],L=h[p+1][v],A=h[p+1][v+1];(p!==0||a>0)&&f.push(E,b,A),(p!==n-1||l<Math.PI)&&f.push(b,L,A)}this.setIndex(f),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(y,3)),this.setAttribute("uv",new Le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var da=class i extends _n{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],m=new z,f=new z,g=new z;for(let y=0;y<=n;y++){let d=a+y/n*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(d))*Math.cos(v),f.y=(t+e*Math.cos(d))*Math.sin(v),f.z=e*Math.sin(d),c.push(f.x,f.y,f.z),m.x=t*Math.cos(v),m.y=t*Math.sin(v),g.subVectors(f,m).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let d=1;d<=s;d++){let p=(s+1)*y+d-1,v=(s+1)*(y-1)+d-1,E=(s+1)*(y-1)+d,b=(s+1)*y+d;l.push(p,v,b),l.push(v,E,b)}this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var xr=class i extends _n{constructor(t=new oa(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new vt,h=new z,u=[],m=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(m,3)),this.setAttribute("uv",new Le(f,2));function y(){for(let E=0;E<e;E++)d(E);d(r===!1?e:0),v(),p()}function d(E){h=t.getPointAt(E/e,h);let b=a.normals[E],L=a.binormals[E];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,S=Math.sin(_),B=-Math.cos(_);l.x=B*b.x+S*L.x,l.y=B*b.y+S*L.y,l.z=B*b.z+S*L.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let E=1;E<=e;E++)for(let b=1;b<=s;b++){let L=(s+1)*(E-1)+(b-1),A=(s+1)*E+(b-1),_=(s+1)*E+b,S=(s+1)*(E-1)+b;g.push(L,A,S),g.push(A,_,S)}}function v(){for(let E=0;E<=e;E++)for(let b=0;b<=s;b++)c.x=E/e,c.y=b/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Vo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Tu(s))s.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var wf={clone:Fs,merge:En},Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ri=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wo=class extends Ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rs=class extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pa=class extends Rs{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var di=class extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xo=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yo=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=t,o=2*e-n;break;case Xc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:a=t,l=2*n-e;break;case Xc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,d=y*g,p=-m*d+2*m*y-m*g,v=(1+m)*d+(-1.5-2*m)*y+(-.5+m)*g+1,E=(-1-f)*d+(1.5+f)*y+.5*g,b=f*d-f*y;for(let L=0;L!==o;++L)r[L]=p*a[h+L]+v*a[c+L]+E*a[l+L]+b*a[u+L];return r}},Zo=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let m=0;m!==o;++m)r[m]=a[c+m]*u+a[l+m]*h;return r}},Jo=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$o=class extends ls{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let d=0;d!==o;++d)r[d]=a[c+d]*y+a[l+d]*g;return r}let m=o*2,f=t-1;for(let g=0;g!==o;++g){let y=a[c+g],d=a[l+g],p=f*m+g*2,v=u[p],E=u[p+1],b=t*m+g*2,L=h[b],A=h[b+1],_=Lp(n,e,v,L,s);r[g]=Af(_,y,E,A,d)}return r}};function Af(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Pp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Lp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Af(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Pp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xo(t.settings)&&(n.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case Vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return me("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xo(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xo(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){de("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ld(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){de("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,m=u-n,f=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[m+g]||y!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,m=a*n;for(let f=0;f!==n;++f)e[m+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Do;var cs=class extends Yn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=qr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="color";var Qo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="number";var jo=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ii.slerpFlat(r,0,a,c-o,a,c,l);return r}},ma=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Yn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=qr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="vector";var el=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=c.length;u<m;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tf=new el,nl=class{constructor(t){this.manager=t!==void 0?t:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends Tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Cs=class extends yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gc=new Ge,Cu=new z,Iu=new z,ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yo=new z,vo=new ii,Mi=new z,_a=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yo,vo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,vo,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(yo,vo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,vo,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ns=new z,Pu=new vt,Lu=new vt,gn=class extends _a{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Lu),e.subVectors(Lu,Pu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jc=class extends ga{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},xa=class extends yr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ya=class extends _a{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$c=class extends ga{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var js=-90,tr=1,vr=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(js,tr,t,e);s.layers=this.layers,this.add(s);let r=new gn(js,tr,t,e);r.layers=this.layers,this.add(r);let a=new gn(js,tr,t,e);a.layers=this.layers,this.add(a);let o=new gn(js,tr,t,e);o.layers=this.layers,this.add(o);let l=new gn(js,tr,t,e);l.layers=this.layers,this.add(l);let c=new gn(js,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,m,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},il=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ch="\\[\\]\\.:\\/",Dp=new RegExp("["+Ch+"]","g"),Ih="[^"+Ch+"]",Np="[^"+Ch.replace("\\.","")+"]",Up=/((?:WC+[\/:])*)/.source.replace("WC",Ih),Fp=/(WCOD+)?/.source.replace("WCOD",Np),Op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),Bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),zp=new RegExp("^"+Up+Fp+Op+Bp+"$"),kp=["material","materials","bones","map"],Mo=["__proto__","constructor","prototype"],Kc=class{constructor(t,e,n){let s=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dp,"")}static parseTrackName(t){let e=zp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mo.includes(n)||Mo.includes(e.objectIndex)||Mo.includes(s)||Mo.includes(r)){de("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;de("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){de("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Kc;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);var Du=new Ge,va=class{constructor(t,e,n=0,s=1/0){this.ray=new Qr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):de("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Du.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Du),this}intersectObject(t,e=!0,n=[]){return Qc(t,this,n,e),n.sort(Nu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Qc(t[s],this,n,e);return n.sort(Nu),n}};function Nu(i,t){return i.distance-t.distance}function Qc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Qc(r[a],t,e,!0)}}var jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ph(i,t,e,n){let s=Gp(n);switch(e){case yh:return i*t;case cl:return i*t/s.components*s.byteLength;case hl:return i*t/s.components*s.byteLength;case ds:return i*t*2/s.components*s.byteLength;case ul:return i*t*2/s.components*s.byteLength;case vh:return i*t*3/s.components*s.byteLength;case gi:return i*t*4/s.components*s.byteLength;case fl:return i*t*4/s.components*s.byteLength;case ba:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(t,8)/4;case dl:case ml:return Math.max(i,8)*Math.max(t,8)/2;case _l:case xl:case vl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yl:case Ea:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ol:case Bl:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ra:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gp(i){switch(i){case Bn:case mh:return{byteLength:1,components:1};case br:case gh:case mi:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case pi:case al:case Un:return{byteLength:4,components:1};case _h:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jp(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,m=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:m}}function n(l,c,h){let u=c.array,m=c.updateRanges;if(i.bindBuffer(h,l),m.length===0)i.bufferSubData(h,0,u);else{m.sort(s);let f=0;for(let g=1;g<m.length;g++){let y=m[f],d=m[g];d.start<=y.start+y.count+1?y.count=Math.max(y.count,d.start+d.count-y.start):(++f,m[f]=d)}m.length=f+1;for(let g=0,y=m.length;g<y;g++){let d=m[g];i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,km=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gm=`#ifdef USE_ANISOTROPY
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,Ym=`uniform sampler2D dfgLUT;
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
}`,Zm=`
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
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
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform float backgroundBlurriness;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,xg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,Sg=`#define TOON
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
}`,bg=`uniform float size;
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
}`,Ag=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:$p,alphahash_pars_fragment:Kp,alphamap_fragment:Qp,alphamap_pars_fragment:jp,alphatest_fragment:tm,alphatest_pars_fragment:em,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:am,beginnormal_vertex:om,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:_m,color_vertex:xm,common:ym,defaultnormal_vertex:vm,displacementmap_pars_vertex:Mm,displacementmap_vertex:Sm,emissivemap_fragment:bm,emissivemap_pars_fragment:wm,colorspace_fragment:Am,colorspace_pars_fragment:Tm,envmap_fragment:Em,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Cm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Gm,envmap_vertex:Pm,fog_vertex:Lm,fog_pars_vertex:Dm,fog_fragment:Nm,fog_pars_fragment:Um,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Om,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:zm,lights_pars_begin:km,lights_toon_fragment:Vm,lights_toon_pars_fragment:Hm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:Ym,lights_fragment_begin:Zm,lights_fragment_maps:Jm,lights_fragment_end:$m,lightprobes_pars_fragment:Km,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:o0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:f0,normal_fragment_begin:d0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:_0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:S0,opaque_fragment:b0,packing:w0,premultiplied_alpha_fragment:A0,project_vertex:T0,dithering_fragment:E0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:L0,shadowmap_vertex:D0,shadowmask_pars_fragment:N0,skinbase_vertex:U0,skinning_pars_vertex:F0,skinning_vertex:O0,skinnormal_vertex:B0,specularmap_fragment:z0,specularmap_pars_fragment:k0,tonemapping_fragment:G0,tonemapping_pars_fragment:V0,transmission_fragment:H0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:Z0,background_vert:J0,background_frag:$0,backgroundCube_vert:K0,backgroundCube_frag:Q0,cube_vert:j0,cube_frag:tg,depth_vert:eg,depth_frag:ng,distance_vert:ig,distance_frag:sg,equirect_vert:rg,equirect_frag:ag,linedashed_vert:og,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:fg,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:_g,meshphong_frag:xg,meshphysical_vert:yg,meshphysical_frag:vg,meshtoon_vert:Mg,meshtoon_frag:Sg,points_vert:bg,points_frag:wg,shadow_vert:Ag,shadow_frag:Tg,sprite_vert:Eg,sprite_frag:Rg},La=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Ls});r.uniforms.tEquirect.value=e;let a=new rn(s,r),o=e.minFilter;return e.minFilter===Ns&&(e.minFilter=Ln),new vr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ql=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vr(1,10,null),this._boxMesh=new rn(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===qi||t.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ef(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yl(i,t,e){return new La(i,{minFilter:Ns,generateMipmaps:t,type:mi,colorSpace:Yr,depthBuffer:e})}function Tr(i,t,e){return new Ri({name:i,uniforms:t,vertexShader:Re.cube_vert,fragmentShader:e,side:Nn,blending:Ls,depthTest:!1,depthWrite:!1})}function Ef(i){return Tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rf(i){return Tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cg=256,Cf=256,Ig=512,Nh=class{constructor(t){this._cubeMapGenerator=new ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hl(6/r),16),Cg),o=Math.min(2*a,Cf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yl(a,!1,!1),n.texture.minFilter=Ln);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Pg());let m=this._blurMaterial.uniforms;return m.envMap.value=u.texture,m.falloff.value=-.5/(h*h),m.level.value=Math.log2(u.width/o),m.sourceSize.value=o,m.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===qi||t.mapping===fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hl(s),Cf),Ig);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Pg(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Li={basic:{uniforms:En([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:En([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:En([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:En([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:En([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new ce(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:En([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:En([Wt.points,Wt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:En([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:En([Wt.common,Wt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:En([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:En([Wt.sprite,Wt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:En([Wt.common,Wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:En([Wt.lights,Wt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Li.physical={uniforms:En([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var Wl={r:0,b:0,g:0},Lg=new Ge,Jf=new Se;Jf.set(-1,0,0,0,1,0,0,0,1);function Dg(i,t,e,n,s,r){let a=new ce(0),o=s===!0?0:1,l,c,h=null,u=0,m=null,f=new WeakMap,g=null;function y(L){let A=L.isScene===!0?L.background:null;if(A&&A.isTexture){let _=A.mapping;(_===qi||_===fs||_===Ma||_===Sa)&&L.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=d(L):A=t.get(A)}return A}function d(L){let A=L.background,_=f.get(L);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(L,_));let S=L.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==S){let B=A.image;if(!(B&&(A.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;g===null&&(g=new Nh(i)),_.renderTarget=g.fromTexture(A,S,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function p(L){let A=!1,_=y(L);_===null?E(a,o):_&&_.isColor&&(E(_,1),A=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(L,A){let _=y(A);_&&_.isCubeTexture?(c===void 0&&(c=new rn(new ri(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:Fs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,B,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=Fe.getTransfer(_.colorSpace)!==He,(h!==_||u!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,m=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new rn(new rs(2,2),new Ri({name:"BackgroundMaterial",uniforms:Fs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(_.colorSpace)!==He,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,m=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function E(L,A){L.getRGB(Wl,Rh(i)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,A,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(L,A=1){a.set(L),o=A,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,E(a,o)},render:p,addToRenderList:v,dispose:b}}function Ng(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(O,Y,k,W,K){let U=!1,Z=u(O,W,k,Y);r!==Z&&(r=Z,c(r.object)),U=f(O,W,k,K),U&&g(O,W,k,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(O,Y,k,W),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,Y,k,W){let K=W.wireframe===!0,U=n[Y.id];U===void 0&&(U={},n[Y.id]=U);let Z=O.isInstancedMesh===!0?O.id:0,st=U[Z];st===void 0&&(st={},U[Z]=st);let Q=st[k.id];Q===void 0&&(Q={},st[k.id]=Q);let q=Q[K];return q===void 0&&(q=m(l()),Q[K]=q),q}function m(O){let Y=[],k=[],W=[];for(let K=0;K<e;K++)Y[K]=0,k[K]=0,W[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:k,attributeDivisors:W,object:O,attributes:{},index:null}}function f(O,Y,k,W){let K=r.attributes,U=Y.attributes,Z=0,st=k.getAttributes();for(let Q in st)if(st[Q].location>=0){let Nt=K[Q],St=U[Q];if(St===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(St=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(St=O.instanceColor)),Nt===void 0||Nt.attribute!==St||St&&Nt.data!==St.data)return!0;Z++}return r.attributesNum!==Z||r.index!==W}function g(O,Y,k,W){let K={},U=Y.attributes,Z=0,st=k.getAttributes();for(let Q in st)if(st[Q].location>=0){let Nt=U[Q];Nt===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(Nt=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(Nt=O.instanceColor));let St={};St.attribute=Nt,Nt&&Nt.data&&(St.data=Nt.data),K[Q]=St,Z++}r.attributes=K,r.attributesNum=Z,r.index=W}function y(){let O=r.newAttributes;for(let Y=0,k=O.length;Y<k;Y++)O[Y]=0}function d(O){p(O,0)}function p(O,Y){let k=r.newAttributes,W=r.enabledAttributes,K=r.attributeDivisors;k[O]=1,W[O]===0&&(i.enableVertexAttribArray(O),W[O]=1),K[O]!==Y&&(i.vertexAttribDivisor(O,Y),K[O]=Y)}function v(){let O=r.newAttributes,Y=r.enabledAttributes;for(let k=0,W=Y.length;k<W;k++)Y[k]!==O[k]&&(i.disableVertexAttribArray(k),Y[k]=0)}function E(O,Y,k,W,K,U,Z){Z===!0?i.vertexAttribIPointer(O,Y,k,K,U):i.vertexAttribPointer(O,Y,k,W,K,U)}function b(O,Y,k,W){y();let K=W.attributes,U=k.getAttributes(),Z=Y.defaultAttributeValues;for(let st in U){let Q=U[st];if(Q.location>=0){let q=K[st];if(q===void 0&&(st==="instanceMatrix"&&O.instanceMatrix&&(q=O.instanceMatrix),st==="instanceColor"&&O.instanceColor&&(q=O.instanceColor)),q!==void 0){let Nt=q.normalized,St=q.itemSize,ie=t.get(q);if(ie===void 0)continue;let ot=ie.buffer,Bt=ie.type,Rt=ie.bytesPerElement,ne=Bt===i.INT||Bt===i.UNSIGNED_INT||q.gpuType===al;if(q.isInterleavedBufferAttribute){let _t=q.data,Xt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ke=q.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Ht=0;Ht<Q.locationSize;Ht++)p(Q.location+Ht,_t.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ht=0;Ht<Q.locationSize;Ht++)d(Q.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Ht=0;Ht<Q.locationSize;Ht++)E(Q.location+Ht,St/Q.locationSize,Bt,Nt,Xt*Rt,(ke+St/Q.locationSize*Ht)*Rt,ne)}else{if(q.isInstancedBufferAttribute){for(let _t=0;_t<Q.locationSize;_t++)p(Q.location+_t,q.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let _t=0;_t<Q.locationSize;_t++)d(Q.location+_t);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let _t=0;_t<Q.locationSize;_t++)E(Q.location+_t,St/Q.locationSize,Bt,Nt,St*Rt,St/Q.locationSize*_t*Rt,ne)}}else if(Z!==void 0){let Nt=Z[st];if(Nt!==void 0)switch(Nt.length){case 2:i.vertexAttrib2fv(Q.location,Nt);break;case 3:i.vertexAttrib3fv(Q.location,Nt);break;case 4:i.vertexAttrib4fv(Q.location,Nt);break;default:i.vertexAttrib1fv(Q.location,Nt)}}}}v()}function L(){B();for(let O in n){let Y=n[O];for(let k in Y){let W=Y[k];for(let K in W){let U=W[K];for(let Z in U)h(U[Z].object),delete U[Z];delete W[K]}}delete n[O]}}function A(O){if(n[O.id]===void 0)return;let Y=n[O.id];for(let k in Y){let W=Y[k];for(let K in W){let U=W[K];for(let Z in U)h(U[Z].object),delete U[Z];delete W[K]}}delete n[O.id]}function _(O){for(let Y in n){let k=n[Y];for(let W in k){let K=k[W];if(K[O.id]===void 0)continue;let U=K[O.id];for(let Z in U)h(U[Z].object),delete U[Z];delete K[O.id]}}}function S(O){for(let Y in n){let k=n[Y],W=O.isInstancedMesh===!0?O.id:0,K=k[W];if(K!==void 0){for(let U in K){let Z=K[U];for(let st in Z)h(Z[st].object),delete Z[st];delete K[U]}delete k[W],Object.keys(k).length===0&&delete n[Y]}}}function B(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:D,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:d,disableUnusedAttributes:v}}function Ug(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let f=0;f<h;f++)m+=c[f];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Fg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==gi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Bn&&_!==Un&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:b,maxSamples:L,samples:A}}function Og(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let f=u.length!==0||m||n!==0||s;return s=m,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){e=h(u,m,0)},this.setState=function(u,m,f){let g=u.clippingPlanes,y=u.clipIntersection,d=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let v=r?0:n,E=v*4,b=p.clippingState||null;l.value=b,b=h(g,m,E,f);for(let L=0;L!==E;++L)b[L]=e[L];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,m,f,g){let y=u!==null?u.length:0,d=null;if(y!==0){if(d=l.value,g!==!0||d===null){let p=f+y*4,v=m.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<p)&&(d=new Float32Array(p));for(let E=0,b=f;E!==y;++E,b+=4)a.copy(u[E]).applyMatrix4(v,o),a.normal.toArray(d,b),d[b+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,d}}var If=256,Bg=3,zg=20,$f=256,Kf=16,kg=3,Gg=new z,Vg=new ce,Zl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Gg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,m=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Vg));let d=new vr(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=u,l.autoClearColor=m,l.autoClearDepth=f,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(If,Hl(t))}_fromTexture(t,e){t.mapping===qi||t.mapping===fs?this._setSize(t.image.length===0?If:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yl(t,!1,!1),n=Math.log2(t)-Bg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hg(),this._integrationMaterial=Wg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-kg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/($f*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Hg(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Wg(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kf}},`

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
	`)}function Xg(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zg}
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
	`)}function qg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,f=!1){return m==null?null:f?a(m):r(m)}function r(m){if(m&&m.isTexture){let f=m.mapping;if(f===Ma||f===Sa)if(t.has(m)){let g=t.get(m).texture;return o(g,m.mapping)}else{let g=m.image;if(g&&g.height>0){let y=new La(g.height);return y.fromEquirectangularTexture(i,m),t.set(m,y),m.addEventListener("dispose",c),o(y.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let f=m.mapping,g=f===Ma||f===Sa,y=f===qi||f===fs;if(g||y){let d=e.get(m),p=d!==void 0?d.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==p)return n===null&&(n=new Zl(i)),d=g?n.fromEquirectangular(m,d):n.fromCubemap(m,d),d.texture.pmremVersion=m.pmremVersion,e.set(m,d),d.texture;if(d!==void 0)return d.texture;{let v=m.image;return g&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Zl(i)),d=g?n.fromEquirectangular(m):n.fromCubemap(m),d.texture.pmremVersion=m.pmremVersion,e.set(m,d),m.addEventListener("dispose",h),d.texture):null}}}return m}function o(m,f){return f===Ma?m.mapping=qi:f===Sa&&(m.mapping=fs),m}function l(m){let f=0,g=6;for(let y=0;y<g;y++)m[y]!==void 0&&f++;return f===g}function c(m){let f=m.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(m){let f=m.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Yg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function Zg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let d in y)t.update(y[d],i.ARRAY_BUFFER)}function u(g){let y=g.index,d=g.attributes.position,p=0;if(d===void 0)return;let v=y!==null?y.count:d.count-1,E=d.count>=65535?cr:lr,b=new E(Math.ceil(v/3)*6,1),L=b.array;if(y!==null){let _=y.array;p=y.version;for(let S=0,B=0;S<v;S+=3){let D=_[S+0],O=_[S+1],Y=_[S+2];L[B++]=D,L[B++]=O,L[B++]=O,L[B++]=Y,L[B++]=Y,L[B++]=D}}else{p=d.version;for(let _=0,S=0;_<v;_+=3){let B=_+0,D=_+1,O=_+2;L[S++]=B,L[S++]=D,L[S++]=D,L[S++]=O,L[S++]=O,L[S++]=B}}b.version=p;let A=r.get(g);A&&t.remove(A),r.set(g,b)}function m(g){let y=r.get(g);if(y){let d=g.index;d!==null&&y.version<d.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:m,dispose:f}}function Jg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){i.drawElements(n,m,r,u*a),e.update(m,n,1)}function c(u,m,f){f!==0&&(i.drawElementsInstanced(n,m,r,u*a,f),e.update(m,n,f))}function h(u,m,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,f);let y=0;for(let d=0;d<f;d++)y+=m[d];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $g(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:de("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kg(i,t,e){let n=new WeakMap,s=new Ke;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==u){let B=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",B)};m!==void 0&&m.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let b=o.attributes.position.count*E,L=1;b>t.maxTextureSize&&(L=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*L*4*u),_=new $r(A,b,L,u);_.type=Un,_.needsUpdate=!0;let S=E*4;for(let D=0;D<u;D++){let O=d[D],Y=p[D],k=v[D],W=b*L*4*D;for(let K=0;K<O.count;K++){let U=K*S;f===!0&&(s.fromBufferAttribute(O,K),A[W+U+0]=s.x,A[W+U+1]=s.y,A[W+U+2]=s.z,A[W+U+3]=0),g===!0&&(s.fromBufferAttribute(Y,K),A[W+U+4]=s.x,A[W+U+5]=s.y,A[W+U+6]=s.z,A[W+U+7]=0),y===!0&&(s.fromBufferAttribute(k,K),A[W+U+8]=s.x,A[W+U+9]=s.y,A[W+U+10]=s.z,A[W+U+11]=k.itemSize===4?s.w:1)}}m={count:u,texture:_,size:new vt(b,L)},n.set(o,m),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Qg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,m=t.get(c,u);if(r.get(m)!==h&&(t.update(m),r.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return m}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var jg={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ch]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function t_(i,t,e,n,s,r){let a=new Xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _n;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let u=new Wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new rn(h,u),f=new ya(-1,1,1,-1,0,1),g=null,y=null,d=!1,p,v=null,E=[],b=!1,L=performance.now();this.setSize=function(A,_){a.setSize(A,_),o!==null&&o.setSize(A,_),l!==null&&l.setSize(A,_);for(let S=0;S<E.length;S++){let B=E[S];B.setSize&&B.setSize(A,_)}},this.setEffects=function(A){E=A,b=E.length>0&&E[0].isRenderPass===!0;let _=a.width,S=a.height;E.length>0&&o===null&&(o=new Xn(_,S,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(_,S,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&E.some(D=>D.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new Xi(_,S),r===!0&&(c.format=Ii,c.type=Us)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let D=0;D<E.length;D++){let O=E[D];O.setSize&&O.setSize(_,S),B&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(A,_){if(d||A.toneMapping===Ci&&E.length===0)return!1;if(v=_,_!==null){let S=_.width,B=_.height;(a.width!==S||a.height!==B)&&this.setSize(S,B)}return b===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Ci,!0},this.hasRenderPass=function(){return b},this.end=function(A){A.toneMapping=p,d=!0;let _=performance.now(),S=(_-L)/1e3;L=_;let B=a,D=o;for(let O=0;O<E.length;O++){let Y=E[O];Y.enabled!==!1&&(Y.render(A,D,B,S),Y.needsSwap!==!1&&(B=D,D=D===o?l:o))}if(g!==A.outputColorSpace||y!==A.toneMapping){g=A.outputColorSpace,y=A.toneMapping,u.defines={},Fe.getTransfer(g)===He&&(u.defines.SRGB_TRANSFER="");let O=jg[y];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=B.texture,A.setRenderTarget(v),A.render(m,f),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Qf=new Dn,jf=new Xi(1,1),td=new ea(1),ed=new $r,nd=new Oo,id=new ta,Pf=[],Lf=[],Df=new Float32Array(16),Nf=new Float32Array(9),Uf=new Float32Array(4);function Er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pf[s];if(r===void 0&&(r=new Float32Array(s),Pf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $l(i,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function r_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),yn(e,n)}}function a_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;Nf.set(n),i.uniformMatrix3fv(this.addr,!1,Nf),yn(e,n)}}function o_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;Df.set(n),i.uniformMatrix4fv(this.addr,!1,Df),yn(e,n)}}function l_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function f_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function Kl(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kl(jf):r=Qf,e.setTexture2D(t||r,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nd,s)}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kl(td):r=id,e.setTextureCube(t||r,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ed,s)}function v_(i){switch(i){case 5126:return e_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return a_;case 35676:return o_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return f_;case 36294:return d_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return y_}}function M_(i,t){i.uniform1fv(this.addr,t)}function S_(i,t){let e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function b_(i,t){let e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function w_(i,t){let e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function A_(i,t){let e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function T_(i,t){let e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function E_(i,t){let e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function R_(i,t){i.uniform1iv(this.addr,t)}function C_(i,t){i.uniform2iv(this.addr,t)}function I_(i,t){i.uniform3iv(this.addr,t)}function P_(i,t){i.uniform4iv(this.addr,t)}function L_(i,t){i.uniform1uiv(this.addr,t)}function D_(i,t){i.uniform2uiv(this.addr,t)}function N_(i,t){i.uniform3uiv(this.addr,t)}function U_(i,t){i.uniform4uiv(this.addr,t)}function F_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kl(jf):a=Qf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function O_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||nd,r[a])}function B_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Kl(td):a=id;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function z_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ed,r[a])}function k_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return b_;case 35666:return w_;case 35674:return A_;case 35675:return T_;case 35676:return E_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return I_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return D_;case 36295:return N_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return z_}}var Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v_(e.type)}},Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k_(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Ff(i,t){i.seq.push(t),i.map[t.id]=t}function G_(i,t,e){let n=i.name,s=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),a=Lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ff(e,c===void 0?new Uh(o,i,t):new Fh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Oh(o),Ff(e,u)),e=u}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);G_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Of(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var V_=37297,H_=0;function W_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Bf=new Se;function X_(i){Fe._getMatrix(Bf,Fe.workingColorSpace,i);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case Zr:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+W_(i.getShaderSource(t),o)}else return r}function q_(i,t){let e=X_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y_={[ah]:"Linear",[oh]:"Reinhard",[lh]:"Cineon",[ch]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[hh]:"Custom"};function Z_(i,t){let e=Y_[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xl=new z;function J_(){Fe.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),t=Xl.y.toFixed(4),e=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function K_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Q_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pa(i){return i!==""}function kf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(i){return i.replace(j_,tx)}function tx(i,t){let e=Re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bh(e)}var ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(i){return i.replace(ex,nx)}function nx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ix={[Ps]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function sx(i){return ix[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rx={[fs]:"ENVMAP_MODE_REFRACTION"};function ax(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ox={[sl]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function lx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ox[i.combine]||"ENVMAP_BLENDING_NONE"}function cx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ax(e),u=lx(e),m=$_(e),f=K_(r),g=s.createProgram(),y,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pa).join(`
`),y.length>0&&(y+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pa).join(`
`),d.length>0&&(d+=`
`)):(y=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),d=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Re.tonemapping_pars_fragment:"",e.toneMapping!==Ci?Z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,q_("linearToOutputTexel",e.outputColorSpace),J_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),a=Bh(a),a=kf(a,e),a=Gf(a,e),o=Bh(o),o=kf(o,e),o=Gf(o,e),a=Vf(a),o=Vf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=p+y+a,E=p+d+o,b=Of(s,s.VERTEX_SHADER,v),L=Of(s,s.FRAGMENT_SHADER,E);s.attachShader(g,b),s.attachShader(g,L),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(D){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",Y=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(L)||"",W=O.trim(),K=Y.trim(),U=k.trim(),Z=!0,st=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,L);else{let Q=zf(s,b,"vertex"),q=zf(s,L,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+Q+`
`+q)}else W!==""?me("WebGLProgram: Program Info Log:",W):(K===""||U==="")&&(st=!1);st&&(D.diagnostics={runnable:Z,programLog:W,vertexShader:{log:K,prefix:y},fragmentShader:{log:U,prefix:d}})}s.deleteShader(b),s.deleteShader(L),_=new Ar(s,g),S=Q_(s,g)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(g,V_)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=L,this}var hx=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kh(t),e.set(t,n)),n}},kh=class{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}};function ux(i){return i===ds||i===Ea||i===Ra}function fx(i,t,e,n,s,r){let a=new ar,o=new zh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,B,D,O,Y){let k=D.fog,W=O.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Z=t.get(_.envMap||K,U),st=m[_.type],Q=n.precision;_.precision!==null&&(Q=n.getMaxPrecision(_.precision),Q!==_.precision&&me("WebGLProgram.getParameters:",_.precision,"not supported, using",Q,"instead."));let q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Nt=q!==void 0?q.length:0,St=0;W.morphAttributes.position!==void 0&&(St=1),W.morphAttributes.normal!==void 0&&(St=2),W.morphAttributes.color!==void 0&&(St=3);let ie,ot,Bt,Rt;if(st){let Ot=Li[st];ie=Ot.vertexShader,ot=Ot.fragmentShader}else{ie=_.vertexShader,ot=_.fragmentShader;let Ot=o.getVertexShaderStage(_),be=o.getFragmentShaderStage(_);o.update(_,Ot,be),Bt=Ot.id,Rt=be.id}let ne=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Xt=O.isInstancedMesh===!0,ke=O.isBatchedMesh===!0,Ht=!!_.map,_e=!!_.matcap,$t=!!Z,at=$t&&Z.isPMREMTexture===!0,Ct=!!_.aoMap,yt=!!_.lightMap,qt=!!_.bumpMap&&_.wireframe===!1,bt=!!_.normalMap,xe=!!_.displacementMap,Yt=!!_.emissiveMap,we=!!_.metalnessMap,De=!!_.roughnessMap,Ie=_.anisotropy>0,V=_.clearcoat>0,je=_.diffuseRoughness>0,ye=_.dispersion>0,Xe=_.retroreflectivity>0,gt=_.iridescence>0,Ze=_.sheen>0,se=_.transmission>0,ae=Ie&&!!_.anisotropyMap,C=V&&!!_.clearcoatMap,M=V&&!!_.clearcoatNormalMap,J=V&&!!_.clearcoatRoughnessMap,pt=je&&!!_.diffuseRoughnessMap,ht=gt&&!!_.iridescenceMap,Lt=gt&&!!_.iridescenceThicknessMap,Pt=Ze&&!!_.sheenColorMap,rt=Ze&&!!_.sheenRoughnessMap,lt=!!_.specularMap,wt=!!_.specularColorMap,zt=!!_.specularIntensityMap,F=se&&!!_.transmissionMap,it=se&&!!_.thicknessMap,dt=!!_.gradientMap,Mt=!!_.alphaMap,Ft=_.alphaTest>0,kt=!!_.alphaHash,ue=!!_.extensions,ft=Ci;_.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ft=i.toneMapping);let Me=at?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Kt={shaderID:st,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:ot,defines:_.defines,customVertexShaderID:Bt,customFragmentShaderID:Rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Q,batching:ke,batchingColor:ke&&O._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&O.instanceColor!==null,instancingMorph:Xt&&O.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ht,matcap:_e,envMap:$t,envMapMode:$t&&Z.mapping,envMapPMREM:at,envMapMaxLod:at?Me.length-1:null,envMapSize:at?Me[0].width:null,aoMap:Ct,lightMap:yt,bumpMap:qt,normalMap:bt,displacementMap:xe,emissiveMap:Yt,normalMapObjectSpace:bt&&_.normalMapType===of,normalMapTangentSpace:bt&&_.normalMapType===Ca,packedNormalMap:bt&&_.normalMapType===Ca&&ux(_.normalMap.format),metalnessMap:we,roughnessMap:De,anisotropy:Ie,anisotropyMap:ae,clearcoat:V,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:J,diffuseRoughness:je,diffuseRoughnessMap:pt,dispersion:ye,retroreflection:Xe,iridescence:gt,iridescenceMap:ht,iridescenceThicknessMap:Lt,sheen:Ze,sheenColorMap:Pt,sheenRoughnessMap:rt,specularMap:lt,specularColorMap:wt,specularIntensityMap:zt,transmission:se,transmissionMap:F,thicknessMap:it,gradientMap:dt,opaque:_.transparent===!1&&_.blending===Sr&&_.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Ft,alphaHash:kt,combine:_.combine,mapUv:Ht&&f(_.map.channel),aoMapUv:Ct&&f(_.aoMap.channel),lightMapUv:yt&&f(_.lightMap.channel),bumpMapUv:qt&&f(_.bumpMap.channel),normalMapUv:bt&&f(_.normalMap.channel),displacementMapUv:xe&&f(_.displacementMap.channel),emissiveMapUv:Yt&&f(_.emissiveMap.channel),metalnessMapUv:we&&f(_.metalnessMap.channel),roughnessMapUv:De&&f(_.roughnessMap.channel),anisotropyMapUv:ae&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(_.sheenRoughnessMap.channel),specularMapUv:lt&&f(_.specularMap.channel),specularColorMapUv:wt&&f(_.specularColorMap.channel),specularIntensityMapUv:zt&&f(_.specularIntensityMap.channel),transmissionMapUv:F&&f(_.transmissionMap.channel),thicknessMapUv:it&&f(_.thicknessMap.channel),alphaMapUv:Mt&&f(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(bt||Ie),vertexNormals:!!W.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(Ht||Mt),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||W.attributes.normal===void 0&&bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Ht&&_.map.isVideoTexture===!0&&Fe.getTransfer(_.map.colorSpace)===He,decodeVideoTextureEmissive:Yt&&_.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(_.emissiveMap.colorSpace)===He,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===On,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ue&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&_.extensions.multiDraw===!0||ke)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function y(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let B in _.defines)S.push(B),S.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(d(S,_),p(S,_)),S.push(_.customProgramCacheKey),S.join()}function d(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function p(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=m[_.type],B;if(S){let D=Li[S];B=wf.clone(D.uniforms)}else B=_.uniforms;return B}function E(_,S){let B=h.get(S);return B!==void 0?++B.usedTimes:(B=new cx(i,S,_,s),c.push(B),h.set(S,B)),B}function b(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function L(_){o.remove(_)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:E,releaseProgram:b,releaseShaderCache:L,programs:c,dispose:A}}function dx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let f=0;return m.isInstancedMesh&&(f+=2),m.isSkinnedMesh&&(f+=1),f}function o(m,f,g,y,d,p){let v=i[t];return v===void 0?(v={id:m.id,object:m,geometry:f,material:g,materialVariant:a(m),groupOrder:y,renderOrder:m.renderOrder,z:d,group:p},i[t]=v):(v.id=m.id,v.object=m,v.geometry=f,v.material=g,v.materialVariant=a(m),v.groupOrder=y,v.renderOrder=m.renderOrder,v.z=d,v.group=p),t++,v}function l(m,f,g,y,d,p,v){v.reversedDepth===!0&&(d=-d);let E=o(m,f,g,y,d,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(m,f,g,y,d,p){let v=o(m,f,g,y,d,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(m,f){e.length>1&&e.sort(m||px),n.length>1&&n.sort(f||Wf),s.length>1&&s.sort(f||Wf)}function u(){for(let m=t,f=i.length;m<f;m++){let g=i[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function mx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Xf,i.set(n,[a])):s>=r.length?(a=new Xf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new ce};break;case"SpotLight":e={position:new z,direction:new z,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function _x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xx=0;function yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vx(i){let t=new gx,e=_x(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Ge,a=new Ge;function o(c){let h=0,u=0,m=0,f=0,g=0,y=0,d=0,p=0,v=0,E=0,b=0,L=0,A=0,_=0,S=0,B=0;c.sort(yx);for(let O=0,Y=c.length;O<Y;O++){let k=c[O],W=k.color,K=k.intensity,U=k.distance,Z=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ds?Z=k.shadow.map.texture:Z=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=W.r*K,u+=W.g*K,m+=W.b*K;else if(k.isSunLight){let st=t.get(k);if(st.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Q=k.shadow,q=e.get(k);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=Z;let Nt=Q.getViewportCount();for(let St=0;St<Nt;St++)n.sunShadowMatrix[y+St]=Q.getMatrix(St),n.sunShadowCascade[y+St]=Q._cascadeData[St];y+=Nt,g++}n.sun[f]=st,f++}else if(k.isDirectionalLight){let st=t.get(k);if(st.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Q=k.shadow,q=e.get(k);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=k.shadow.matrix,L++}n.directional[d]=st,d++}else if(k.isSpotLight){let st=t.get(k);st.position.setFromMatrixPosition(k.matrixWorld),st.color.copy(W).multiplyScalar(K),st.distance=U,st.coneCos=Math.cos(k.angle),st.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),st.decay=k.decay,n.spot[v]=st;let Q=k.shadow;if(k.map&&(n.spotLightMap[S]=k.map,S++,Q.updateMatrices(k),k.castShadow&&B++),n.spotLightMatrix[v]=Q.matrix,k.castShadow){let q=e.get(k);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=Z,_++}v++}else if(k.isRectAreaLight){let st=t.get(k);st.color.copy(W).multiplyScalar(K),st.halfWidth.set(k.width*.5,0,0),st.halfHeight.set(0,k.height*.5,0),n.rectArea[E]=st,E++}else if(k.isPointLight){let st=t.get(k);if(st.color.copy(k.color).multiplyScalar(k.intensity),st.distance=k.distance,st.decay=k.decay,k.castShadow){let Q=k.shadow,q=e.get(k);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,q.shadowCameraNear=Q.camera.near,q.shadowCameraFar=Q.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=Z,n.pointShadowMatrix[p]=k.shadow.matrix,A++}n.point[p]=st,p++}else if(k.isHemisphereLight){let st=t.get(k);st.skyColor.copy(k.color).multiplyScalar(K),st.groundColor.copy(k.groundColor).multiplyScalar(K),n.hemi[b]=st,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=m;let D=n.hash;(D.sunLength!==f||D.directionalLength!==d||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==E||D.hemiLength!==b||D.numSunShadows!==g||D.numDirectionalShadows!==L||D.numPointShadows!==A||D.numSpotShadows!==_||D.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=d,n.spot.length=v,n.rectArea.length=E,n.point.length=p,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-B,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=B,D.sunLength=f,D.directionalLength=d,D.pointLength=p,D.spotLength=v,D.rectAreaLength=E,D.hemiLength=b,D.numSunShadows=g,D.numDirectionalShadows=L,D.numPointShadows=A,D.numSpotShadows=_,D.numSpotMaps=S,n.version=xx++)}function l(c,h){let u=0,m=0,f=0,g=0,y=0,d=0,p=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let b=c[v];if(b.isSunLight){let L=n.sun[u];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(p),u++}else if(b.isDirectionalLight){let L=n.directional[m];L.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),m++}else if(b.isSpotLight){let L=n.spot[g];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let L=n.rectArea[y];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let L=n.point[f];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let L=n.hemi[d];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function qf(i){let t=new vx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,m)=>u.priority-m.priority||u.id-m.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qf(i),t.set(s,[o])):r>=a.length?(o=new qf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
}`,wx=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Ax=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Yf=new Ge,Ia=new z,Dh=new z;function Tx(i,t,e){let n=new ss,s=new vt,r=new vt,a=new Ke,o=new Xo,l=new qo,c={},h=e.maxTextureSize,u={[us]:Nn,[Nn]:us,[On]:On},m=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Sx,fragmentShader:bx}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let g=new _n;g.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new rn(g,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let p=this.type;this.render=function(A,_,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;this.type===Ou&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let B=i.getRenderTarget(),D=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Ls),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let k=p!==this.type;k&&_.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(K=>K.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,K=A.length;W<K;W++){let U=A[W],Z=U.shadow;if(Z===void 0){me("WebGLShadowMap:",U,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let st=Z.getFrameExtents();s.multiply(st),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,Z.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=Q,Z.map===null||k===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Mr){if(U.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Xn(s.x,s.y,{format:ds,type:mi,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),Z.map.texture.name=U.name+".shadowMap",Z.map.depthTexture=new Xi(s.x,s.y,Un),Z.map.depthTexture.name=U.name+".shadowMapDepth",Z.map.depthTexture.format=bi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=hn,Z.map.depthTexture.magFilter=hn}else U.isPointLight?(Z.map=new La(s.x),Z.map.depthTexture=new ea(s.x,pi)):(Z.map=new Xn(s.x,s.y),Z.map.depthTexture=new Xi(s.x,s.y,pi)),Z.map.depthTexture.name=U.name+".shadowMap",Z.map.depthTexture.format=bi,this.type===Ps?(Z.map.depthTexture.compareFunction=Q?Sh:Mh,Z.map.depthTexture.minFilter=Ln,Z.map.depthTexture.magFilter=Ln):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=hn,Z.map.depthTexture.magFilter=hn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let q=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();U.isPointLight!==!0&&Z.updateMatrices(U,S);let Nt=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:S.layers;for(let St=0;St<q;St++){let ie=Z.getCamera(St);if(U.isPointLight){let ot=Z.camera,Bt=Z.matrix,Rt=U.distance||ot.far;Rt!==ot.far&&(ot.far=Rt,ot.updateProjectionMatrix()),Ia.setFromMatrixPosition(U.matrixWorld),ot.position.copy(Ia),Dh.copy(ot.position),Dh.add(wx[St]),ot.up.copy(Ax[St]),ot.lookAt(Dh),ot.updateMatrixWorld(),Bt.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Yf.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Yf,ot.coordinateSystem,ot.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,St),i.clear();else{St===0&&(i.setRenderTarget(Z.map),i.clear());let ot=Z.getViewport(St);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),Y.viewport(a)}n=Z.getFrustum(St),b(_,S,ie,U,Nt,this.type)}Z.isPointLightShadow!==!0&&this.type===Mr&&v(Z,S),Z.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(B,D,O)};function v(A,_){let S=t.update(y);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Xn(s.x,s.y,{format:ds,type:mi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),m.uniforms.shadow_pass.value=A.map.depthTexture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,S,m,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,S,f,y,null)}function E(A,_,S,B){let D=null,O=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)D=O;else if(D=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Y=D.uuid,k=_.uuid,W=c[Y];W===void 0&&(W={},c[Y]=W);let K=W[k];K===void 0&&(K=D.clone(),W[k]=K,_.addEventListener("dispose",L)),D=K}if(D.visible=_.visible,D.wireframe=_.wireframe,B===Mr?D.side=_.shadowSide!==null?_.shadowSide:_.side:D.side=_.shadowSide!==null?_.shadowSide:u[_.side],D.alphaMap=_.alphaMap,D.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,D.map=_.map,D.clipShadows=_.clipShadows,D.clippingPlanes=_.clippingPlanes,D.clipIntersection=_.clipIntersection,D.displacementMap=_.displacementMap,D.displacementScale=_.displacementScale,D.displacementBias=_.displacementBias,D.wireframeLinewidth=_.wireframeLinewidth,D.linewidth=_.linewidth,S.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Y=i.properties.get(D);Y.light=S}return D}function b(A,_,S,B,D,O){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&O===Mr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let W=t.update(A),K=A.material;if(Array.isArray(K)){let U=W.groups;for(let Z=0,st=U.length;Z<st;Z++){let Q=U[Z],q=K[Q.materialIndex];if(q&&q.visible){let Nt=E(A,q,B,O);A.onBeforeShadow(i,A,_,S,W,Nt,Q),i.renderBufferDirect(S,null,W,Nt,A,Q),A.onAfterShadow(i,A,_,S,W,Nt,Q)}}}else if(K.visible){let U=E(A,K,B,O);A.onBeforeShadow(i,A,_,S,W,U,null),i.renderBufferDirect(S,null,W,U,A,null),A.onAfterShadow(i,A,_,S,W,U,null)}}let k=A.children;for(let W=0,K=k.length;W<K;W++)b(k[W],_,S,B,D,O)}function L(A){A.target.removeEventListener("dispose",L);for(let S in c){let B=c[S],D=A.target.uuid;D in B&&(B[D].dispose(),delete B[D])}}}function Ex(i,t){function e(){let F=!1,it=new Ke,dt=null,Mt=new Ke(0,0,0,0);return{setMask:function(Ft){dt!==Ft&&!F&&(i.colorMask(Ft,Ft,Ft,Ft),dt=Ft)},setLocked:function(Ft){F=Ft},setClear:function(Ft,kt,ue,ft,Me){Me===!0&&(Ft*=ft,kt*=ft,ue*=ft),it.set(Ft,kt,ue,ft),Mt.equals(it)===!1&&(i.clearColor(Ft,kt,ue,ft),Mt.copy(it))},reset:function(){F=!1,dt=null,Mt.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,dt=null,Mt=null,Ft=null;return{setReversed:function(kt){if(it!==kt){let ue=t.get("EXT_clip_control");kt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),it=kt;let ft=Ft;Ft=null,this.setClear(ft)}},getReversed:function(){return it},setTest:function(kt){kt?_t(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(kt){dt!==kt&&!F&&(i.depthMask(kt),dt=kt)},setFunc:function(kt){if(it&&(kt=xf[kt]),Mt!==kt){switch(kt){case wo:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=kt}},setLocked:function(kt){F=kt},setClear:function(kt){Ft!==kt&&(Ft=kt,it&&(kt=1-kt),i.clearDepth(kt))},reset:function(){F=!1,dt=null,Mt=null,Ft=null,it=!1}}}function s(){let F=!1,it=null,dt=null,Mt=null,Ft=null,kt=null,ue=null,ft=null,Me=null;return{setTest:function(Kt){F||(Kt?_t(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Kt){it!==Kt&&!F&&(i.stencilMask(Kt),it=Kt)},setFunc:function(Kt,Ot,be){(dt!==Kt||Mt!==Ot||Ft!==be)&&(i.stencilFunc(Kt,Ot,be),dt=Kt,Mt=Ot,Ft=be)},setOp:function(Kt,Ot,be){(kt!==Kt||ue!==Ot||ft!==be)&&(i.stencilOp(Kt,Ot,be),kt=Kt,ue=Ot,ft=be)},setLocked:function(Kt){F=Kt},setClear:function(Kt){Me!==Kt&&(i.clearStencil(Kt),Me=Kt)},reset:function(){F=!1,it=null,dt=null,Mt=null,Ft=null,kt=null,ue=null,ft=null,Me=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},m={},f=new WeakMap,g=[],y=null,d=!1,p=null,v=null,E=null,b=null,L=null,A=null,_=null,S=new ce(0,0,0),B=0,D=!1,O=null,Y=null,k=null,W=null,K=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,st=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=st>=1):Q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=st>=2);let q=null,Nt={},St=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),ot=new Ke().fromArray(St),Bt=new Ke().fromArray(ie);function Rt(F,it,dt,Mt){let Ft=new Uint8Array(4),kt=i.createTexture();i.bindTexture(F,kt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<dt;ue++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(it+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return kt}let ne={};ne[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(nr),bt(!1),xe(th),_t(i.CULL_FACE),yt(Ls);function _t(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Xt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ke(F,it){return F===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===it&&m[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),m[i.DRAW_FRAMEBUFFER]=it,m[i.READ_FRAMEBUFFER]=it,!0):m[F]===it?!1:(i.bindFramebuffer(F,it),m[F]=it,!0)}function Ht(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),m[F]||null}function _e(F,it){let dt=g,Mt=!1;if(F){dt=f.get(it),dt===void 0&&(dt=[],f.set(it,dt));let Ft=F.textures;if(dt.length!==Ft.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,ue=Ft.length;kt<ue;kt++)dt[kt]=i.COLOR_ATTACHMENT0+kt;dt.length=Ft.length,Mt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(dt)}function $t(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let at={[Ds]:i.FUNC_ADD,[zu]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};at[Gu]=i.MIN,at[Vu]=i.MAX;let Ct={[Hu]:i.ZERO,[Wu]:i.ONE,[Xu]:i.SRC_COLOR,[sh]:i.SRC_ALPHA,[Ku]:i.SRC_ALPHA_SATURATE,[Ju]:i.DST_COLOR,[Yu]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[rh]:i.ONE_MINUS_SRC_ALPHA,[$u]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[Qu]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[tf]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(F,it,dt,Mt,Ft,kt,ue,ft,Me,Kt){if(F===Ls){d===!0&&(Xt(i.BLEND),d=!1);return}if(d===!1&&(_t(i.BLEND),d=!0),F!==Bu){if(F!==p||Kt!==D){if((v!==Ds||L!==Ds)&&(i.blendEquation(i.FUNC_ADD),v=Ds,L=Ds),Kt)switch(F){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eh:i.blendFunc(i.ONE,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:de("WebGLState: Invalid blending: ",F);break}else switch(F){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nh:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",F);break}E=null,b=null,A=null,_=null,S.set(0,0,0),B=0,p=F,D=Kt}return}Ft=Ft||it,kt=kt||dt,ue=ue||Mt,(it!==v||Ft!==L)&&(i.blendEquationSeparate(at[it],at[Ft]),v=it,L=Ft),(dt!==E||Mt!==b||kt!==A||ue!==_)&&(i.blendFuncSeparate(Ct[dt],Ct[Mt],Ct[kt],Ct[ue]),E=dt,b=Mt,A=kt,_=ue),(ft.equals(S)===!1||Me!==B)&&(i.blendColor(ft.r,ft.g,ft.b,Me),S.copy(ft),B=Me),p=F,D=!1}function qt(F,it){F.side===On?Xt(i.CULL_FACE):_t(i.CULL_FACE);let dt=F.side===Nn;it&&(dt=!dt),bt(dt),F.blending===Sr&&F.transparent===!1?yt(Ls):yt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Mt=F.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),we(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(F){O!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),O=F)}function xe(F){F!==Uu?(_t(i.CULL_FACE),F!==Y&&(F===th?i.cullFace(i.BACK):F===Fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),Y=F}function Yt(F){F!==k&&(Z&&i.lineWidth(F),k=F)}function we(F,it,dt){F?(_t(i.POLYGON_OFFSET_FILL),(W!==it||K!==dt)&&(W=it,K=dt,a.getReversed()&&(it=-it,dt=-dt),i.polygonOffset(it,dt))):Xt(i.POLYGON_OFFSET_FILL)}function De(F){F?_t(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function Ie(F){F===void 0&&(F=i.TEXTURE0+U-1),q!==F&&(i.activeTexture(F),q=F)}function V(F,it,dt){dt===void 0&&(q===null?dt=i.TEXTURE0+U-1:dt=q);let Mt=Nt[dt];Mt===void 0&&(Mt={type:void 0,texture:void 0},Nt[dt]=Mt),(Mt.type!==F||Mt.texture!==it)&&(q!==dt&&(i.activeTexture(dt),q=dt),i.bindTexture(F,it||ne[F]),Mt.type=F,Mt.texture=it)}function je(){let F=Nt[q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(F){de("WebGLState:",F)}}function Xe(){try{i.compressedTexImage3D(...arguments)}catch(F){de("WebGLState:",F)}}function gt(){try{i.texSubImage2D(...arguments)}catch(F){de("WebGLState:",F)}}function Ze(){try{i.texSubImage3D(...arguments)}catch(F){de("WebGLState:",F)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(F){de("WebGLState:",F)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(F){de("WebGLState:",F)}}function C(){try{i.texStorage2D(...arguments)}catch(F){de("WebGLState:",F)}}function M(){try{i.texStorage3D(...arguments)}catch(F){de("WebGLState:",F)}}function J(){try{i.texImage2D(...arguments)}catch(F){de("WebGLState:",F)}}function pt(){try{i.texImage3D(...arguments)}catch(F){de("WebGLState:",F)}}function ht(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function Lt(F,it){u[F]!==it&&(i.pixelStorei(F,it),u[F]=it)}function Pt(F){ot.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ot.copy(F))}function rt(F){Bt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Bt.copy(F))}function lt(F,it){let dt=c.get(it);dt===void 0&&(dt=new WeakMap,c.set(it,dt));let Mt=dt.get(F);Mt===void 0&&(Mt=i.getUniformBlockIndex(it,F.name),i.uniformBlockBinding(it,Mt,Mt),dt.set(F,Mt))}function wt(F,it,dt){let Ft=c.get(it).get(F);l[Ft]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,dt),l[Ft]=dt)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,Nt={},m={},l={},f=new WeakMap,g=[],y=null,d=!1,p=null,v=null,E=null,b=null,L=null,A=null,_=null,S=new ce(0,0,0),B=0,D=!1,O=null,Y=null,k=null,W=null,K=null,ot.set(0,0,i.canvas.width,i.canvas.height),Bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Xt,bindFramebuffer:ke,getBoundFramebuffer:Ht,drawBuffers:_e,useProgram:$t,setBlending:yt,setMaterial:qt,setFlipSided:bt,setCullFace:xe,setLineWidth:Yt,setPolygonOffset:we,setScissorTest:De,activeTexture:Ie,bindTexture:V,unbindTexture:je,compressedTexImage2D:ye,compressedTexImage3D:Xe,texImage2D:J,texImage3D:pt,pixelStorei:Lt,getParameter:ht,updateUBOMapping:lt,uniformBlockBinding:wt,texStorage2D:C,texStorage3D:M,texSubImage2D:gt,texSubImage3D:Ze,compressedTexSubImage2D:se,compressedTexSubImage3D:ae,scissor:Pt,viewport:rt,reset:zt}}function Rx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u=new Set,m,f=new WeakMap,g=new Set,y=new FinalizationRegistry(C=>g.delete(C)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,M){return d?new OffscreenCanvas(C,M):Jr("canvas")}function v(C,M,J){let pt=1,ht=ae(C);if((ht.width>J||ht.height>J)&&(pt=J/Math.max(ht.width,ht.height)),pt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Lt=Math.floor(pt*ht.width),Pt=Math.floor(pt*ht.height);m===void 0&&(m=p(Lt,Pt));let rt=M?p(Lt,Pt):m;return rt.width=Lt,rt.height=Pt,rt.getContext("2d").drawImage(C,0,0,Lt,Pt),me("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Lt+"x"+Pt+")."),rt}else return"data"in C&&me("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),C;return C}function E(C){return C.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){i.generateMipmap(C)}function L(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,M,J,pt,ht,Lt=!1){if(C!==null){if(i[C]!==void 0)return i[C];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Pt;pt&&(Pt=t.get("EXT_texture_norm16"),Pt||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=M;if(M===i.RED&&(J===i.FLOAT&&(rt=i.R32F),J===i.HALF_FLOAT&&(rt=i.R16F),J===i.UNSIGNED_BYTE&&(rt=i.R8),J===i.UNSIGNED_SHORT&&Pt&&(rt=Pt.R16_EXT),J===i.SHORT&&Pt&&(rt=Pt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(rt=i.R8UI),J===i.UNSIGNED_SHORT&&(rt=i.R16UI),J===i.UNSIGNED_INT&&(rt=i.R32UI),J===i.BYTE&&(rt=i.R8I),J===i.SHORT&&(rt=i.R16I),J===i.INT&&(rt=i.R32I)),M===i.RG&&(J===i.FLOAT&&(rt=i.RG32F),J===i.HALF_FLOAT&&(rt=i.RG16F),J===i.UNSIGNED_BYTE&&(rt=i.RG8),J===i.UNSIGNED_SHORT&&Pt&&(rt=Pt.RG16_EXT),J===i.SHORT&&Pt&&(rt=Pt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(rt=i.RG8UI),J===i.UNSIGNED_SHORT&&(rt=i.RG16UI),J===i.UNSIGNED_INT&&(rt=i.RG32UI),J===i.BYTE&&(rt=i.RG8I),J===i.SHORT&&(rt=i.RG16I),J===i.INT&&(rt=i.RG32I)),M===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),J===i.UNSIGNED_INT&&(rt=i.RGB32UI),J===i.BYTE&&(rt=i.RGB8I),J===i.SHORT&&(rt=i.RGB16I),J===i.INT&&(rt=i.RGB32I)),M===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),J===i.UNSIGNED_INT&&(rt=i.RGBA32UI),J===i.BYTE&&(rt=i.RGBA8I),J===i.SHORT&&(rt=i.RGBA16I),J===i.INT&&(rt=i.RGBA32I)),M===i.RGB&&(J===i.UNSIGNED_SHORT&&Pt&&(rt=Pt.RGB16_EXT),J===i.SHORT&&Pt&&(rt=Pt.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),M===i.RGBA){let lt=Lt?Zr:Fe.getTransfer(ht);J===i.FLOAT&&(rt=i.RGBA32F),J===i.HALF_FLOAT&&(rt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(rt=lt===He?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Pt&&(rt=Pt.RGBA16_EXT),J===i.SHORT&&Pt&&(rt=Pt.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(C,M){let J;return C?M===null||M===pi||M===Us?J=i.DEPTH24_STENCIL8:M===Un?J=i.DEPTH32F_STENCIL8:M===br&&(J=i.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===pi||M===Us?J=i.DEPTH_COMPONENT24:M===Un?J=i.DEPTH_COMPONENT32F:M===br&&(J=i.DEPTH_COMPONENT16),J}function S(C,M){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==hn&&C.minFilter!==Ln?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function B(C){let M=new WeakRef(C);n.get(C).__ref=M,g.add(M),y.register(C,M,M)}function D(C){let M=n.get(C).__ref;M!==void 0&&(g.delete(M),y.unregister(M))}function O(C){k(C.target)}function Y(C){W(C.target)}function k(C){C.removeEventListener("dispose",O),D(C),U(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function W(C){C.removeEventListener("dispose",Y),D(C),st(C)}function K(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?W(M):k(M))}g.clear(),u.clear()}function U(C){let M=n.get(C);if(M.__webglInit===void 0)return;let J=C.source,pt=f.get(J);if(pt){let ht=pt[M.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&Z(C),Object.keys(pt).length===0&&f.delete(J)}n.remove(C)}function Z(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let J=C.source,pt=f.get(J);delete pt[M.__cacheKey],a.memory.textures--}function st(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let J=C.depthTexture;if(J&&J.renderTarget===C&&k(J),C.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(M.__webglFramebuffer[ht]))for(let Lt=0;Lt<M.__webglFramebuffer[ht].length;Lt++)i.deleteFramebuffer(M.__webglFramebuffer[ht][Lt]);else i.deleteFramebuffer(M.__webglFramebuffer[ht]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ht])}else{if(Array.isArray(M.__webglFramebuffer))for(let ht=0;ht<M.__webglFramebuffer.length;ht++)i.deleteFramebuffer(M.__webglFramebuffer[ht]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ht=0;ht<M.__webglColorRenderbuffer.length;ht++)M.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ht]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let pt=C.textures;for(let ht=0,Lt=pt.length;ht<Lt;ht++){let Pt=n.get(pt[ht]);Pt.__webglTexture&&(i.deleteTexture(Pt.__webglTexture),a.memory.textures--),n.remove(pt[ht])}n.remove(C)}let Q=0;function q(){Q=0}function Nt(){return Q}function St(C){Q=C}function ie(){let C=Q;return C>=s.maxTextures&&me("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,C}function ot(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Bt(C,M){let J=n.get(C);if(C.isVideoTexture&&Ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&J.__version!==C.version){let pt=C.image;if(pt===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(J,C,M);return}}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+M)}function Rt(C,M){let J=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){yt(J,C,M);return}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+M)}function ne(C,M){let J=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){yt(J,C,M);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+M)}function _t(C,M){let J=n.get(C);if(C.version>0&&J.__version!==C.version){qt(J,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+M)}let Xt={[Po]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},ke={[hn]:i.NEAREST,[rl]:i.NEAREST_MIPMAP_NEAREST,[ph]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[rf]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},Ht={[cf]:i.NEVER,[bh]:i.ALWAYS,[hf]:i.LESS,[Mh]:i.LEQUAL,[uf]:i.EQUAL,[Sh]:i.GEQUAL,[ff]:i.GREATER,[df]:i.NOTEQUAL};function _e(C,M){let J=M.magFilter,pt=M.minFilter;if(M.type===Un&&M.format!==bi&&M.format!==Ii&&t.has("OES_texture_float_linear")===!1&&((J!==hn||pt!==hn&&pt!==rl)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=hn,pt=pt!==hn&&pt!==Ln&&M.mipmaps.length>0?rl:hn),i.texParameteri(C,i.TEXTURE_WRAP_S,Xt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Xt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Xt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ke[J]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ke[pt]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ht[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===hn||M.minFilter!==ph&&M.minFilter!==Ns||M.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function $t(C,M){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",O),B(M));let pt=M.source,ht=f.get(pt);ht===void 0&&(ht={},f.set(pt,ht));let Lt=ot(M);if(Lt!==C.__cacheKey){ht[Lt]===void 0&&(ht[Lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ht[Lt].usedTimes++;let Pt=ht[C.__cacheKey];Pt!==void 0&&(ht[C.__cacheKey].usedTimes--,Pt.usedTimes===0&&Z(M)),C.__cacheKey=Lt,C.__webglTexture=ht[Lt].texture}return J}function at(C,M,J){return Math.floor(Math.floor(C/J)/M)}function Ct(C,M,J,pt){let Lt=C.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,J,pt,M.data);else{Lt.sort((zt,F)=>zt.start-F.start);let Pt=0;for(let zt=1;zt<Lt.length;zt++){let F=Lt[Pt],it=Lt[zt],dt=F.start+F.count,Mt=at(it.start,M.width,4),Ft=at(F.start,M.width,4);it.start<=dt+1&&Mt===Ft&&at(it.start+it.count-1,M.width,4)===Mt?F.count=Math.max(F.count,it.start+it.count-F.start):(++Pt,Lt[Pt]=it)}Lt.length=Pt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let zt=0,F=Lt.length;zt<F;zt++){let it=Lt[zt],dt=Math.floor(it.start/4),Mt=Math.ceil(it.count/4),Ft=dt%M.width,kt=Math.floor(dt/M.width),ue=Mt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(i.TEXTURE_2D,0,Ft,kt,ue,ft,J,pt,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function yt(C,M,J){let pt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(pt=i.TEXTURE_3D);let ht=$t(C,M),Lt=M.source;e.bindTexture(pt,C.__webglTexture,i.TEXTURE0+J);let Pt=n.get(Lt);if(Lt.version!==Pt.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ft=Fe.getPrimaries(Fe.workingColorSpace),Me=M.colorSpace===Yi?null:Fe.getPrimaries(M.colorSpace),Kt=M.colorSpace===Yi||ft===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let lt=v(M.image,!1,s.maxTextureSize);lt=se(M,lt);let wt=r.convert(M.format,M.colorSpace),zt=r.convert(M.type),F=A(M.internalFormat,wt,zt,M.normalized,M.colorSpace,M.isVideoTexture);_e(pt,M);let it,dt=M.mipmaps,Mt=M.isVideoTexture!==!0,Ft=Pt.__version===void 0||ht===!0,kt=Lt.dataReady,ue=S(M,lt);if(M.isDepthTexture)F=_(M.format===Ii,M.type),Ft&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,F,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,F,lt.width,lt.height,0,wt,zt,null));else if(M.isDataTexture)if(dt.length>0){Mt&&Ft&&e.texStorage2D(i.TEXTURE_2D,ue,F,dt[0].width,dt[0].height);for(let ft=0,Me=dt.length;ft<Me;ft++)it=dt[ft],Mt?kt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,it.width,it.height,wt,zt,it.data):e.texImage2D(i.TEXTURE_2D,ft,F,it.width,it.height,0,wt,zt,it.data);M.generateMipmaps=!1}else Mt?(Ft&&e.texStorage2D(i.TEXTURE_2D,ue,F,lt.width,lt.height),kt&&Ct(M,lt,wt,zt)):e.texImage2D(i.TEXTURE_2D,0,F,lt.width,lt.height,0,wt,zt,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Mt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,F,dt[0].width,dt[0].height,lt.depth);for(let ft=0,Me=dt.length;ft<Me;ft++)if(it=dt[ft],M.format!==gi)if(wt!==null)if(Mt){if(kt)if(M.layerUpdates.size>0){let Kt=Ph(it.width,it.height,M.format,M.type);for(let Ot of M.layerUpdates){let be=it.data.subarray(Ot*Kt/it.data.BYTES_PER_ELEMENT,(Ot+1)*Kt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Ot,it.width,it.height,1,wt,be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,it.width,it.height,lt.depth,wt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,F,it.width,it.height,lt.depth,0,it.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,it.width,it.height,lt.depth,wt,zt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,F,it.width,it.height,lt.depth,0,wt,zt,it.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Mt&&Ft&&e.texStorage2D(i.TEXTURE_2D,ue,F,dt[0].width,dt[0].height);for(let ft=0,Me=dt.length;ft<Me;ft++)it=dt[ft],M.format!==gi?wt!==null?Mt?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,it.width,it.height,wt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,F,it.width,it.height,0,it.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?kt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,it.width,it.height,wt,zt,it.data):e.texImage2D(i.TEXTURE_2D,ft,F,it.width,it.height,0,wt,zt,it.data)}else if(M.isDataArrayTexture)if(Mt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,F,lt.width,lt.height,lt.depth),kt)if(M.layerUpdates.size>0){let ft=Ph(lt.width,lt.height,M.format,M.type);for(let Me of M.layerUpdates){let Kt=lt.data.subarray(Me*ft/lt.data.BYTES_PER_ELEMENT,(Me+1)*ft/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Me,lt.width,lt.height,1,wt,zt,Kt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,wt,zt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,lt.width,lt.height,lt.depth,0,wt,zt,lt.data);else if(M.isData3DTexture)Mt?(Ft&&e.texStorage3D(i.TEXTURE_3D,ue,F,lt.width,lt.height,lt.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,wt,zt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,F,lt.width,lt.height,lt.depth,0,wt,zt,lt.data);else if(M.isFramebufferTexture){if(Ft)if(Mt)e.texStorage2D(i.TEXTURE_2D,ue,F,lt.width,lt.height);else{let ft=lt.width,Me=lt.height;for(let Kt=0;Kt<ue;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,F,ft,Me,0,wt,zt,null),ft>>=1,Me>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==ft){ft.appendChild(lt),u.add(M),ft.onpaint=be=>{let nn=be.changedElements;for(let Cn of u)nn.includes(Cn.image)&&(Cn.needsUpdate=!0)},ft.requestPaint();return}let Me;try{Me=ft.getElementImageDefaultSize(lt)}catch(be){if(be.name!=="InvalidStateError")throw be;ft.requestPaint();return}let Kt=Math.ceil(Me.width),Ot=Math.ceil(Me.height);if(Kt===0||Ot===0)return;(Ft||C.__width!==Kt||C.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Kt,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Kt,C.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:Kt,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(Mt&&Ft){let ft=ae(dt[0]);e.texStorage2D(i.TEXTURE_2D,ue,F,ft.width,ft.height)}for(let ft=0,Me=dt.length;ft<Me;ft++)it=dt[ft],Mt?kt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,wt,zt,it):e.texImage2D(i.TEXTURE_2D,ft,F,wt,zt,it);M.generateMipmaps=!1}else if(Mt){if(Ft){let ft=ae(lt);e.texStorage2D(i.TEXTURE_2D,ue,F,ft.width,ft.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,zt,lt)}else e.texImage2D(i.TEXTURE_2D,0,F,wt,zt,lt);E(M)&&M.mipmapsAutoUpdate===!0&&b(pt),Pt.__version=Lt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function qt(C,M,J){if(M.image.length!==6)return;let pt=$t(C,M),ht=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+J);let Lt=n.get(ht);if(ht.version!==Lt.__version||pt===!0){e.activeTexture(i.TEXTURE0+J);let Pt=Fe.getPrimaries(Fe.workingColorSpace),rt=M.colorSpace===Yi?null:Fe.getPrimaries(M.colorSpace),lt=M.colorSpace===Yi||Pt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let wt=M.isCompressedTexture||M.image[0].isCompressedTexture,zt=M.image[0]&&M.image[0].isDataTexture,F=[];for(let Ot=0;Ot<6;Ot++)!wt&&!zt?F[Ot]=v(M.image[Ot],!0,s.maxCubemapSize):F[Ot]=zt?M.image[Ot].image:M.image[Ot],F[Ot]=se(M,F[Ot]);let it=F[0],dt=r.convert(M.format,M.colorSpace),Mt=r.convert(M.type),Ft=A(M.internalFormat,dt,Mt,M.normalized,M.colorSpace),kt=M.isVideoTexture!==!0,ue=Lt.__version===void 0||pt===!0,ft=ht.dataReady,Me=S(M,it);_e(i.TEXTURE_CUBE_MAP,M);let Kt;if(M.isDepthTexture){if(Ft=_(M.format===Ii,M.type),ue)if(kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,it.width,it.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ft,it.width,it.height,0,dt,Mt,null)}else if(wt){kt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ft,it.width,it.height);for(let Ot=0;Ot<6;Ot++){Kt=F[Ot].mipmaps;for(let be=0;be<Kt.length;be++){let nn=Kt[be];M.format!==gi?dt!==null?kt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be,0,0,nn.width,nn.height,dt,nn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be,Ft,nn.width,nn.height,0,nn.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be,0,0,nn.width,nn.height,dt,Mt,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be,Ft,nn.width,nn.height,0,dt,Mt,nn.data)}}}else{if(Kt=M.mipmaps,kt&&ue){Kt.length>0&&Me++;let Ot=ae(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ft,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(zt){kt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,F[Ot].width,F[Ot].height,dt,Mt,F[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ft,F[Ot].width,F[Ot].height,0,dt,Mt,F[Ot].data);for(let be=0;be<Kt.length;be++){let Cn=Kt[be].image[Ot].image;kt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be+1,0,0,Cn.width,Cn.height,dt,Mt,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be+1,Ft,Cn.width,Cn.height,0,dt,Mt,Cn.data)}}else{kt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,dt,Mt,F[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ft,dt,Mt,F[Ot]);for(let be=0;be<Kt.length;be++){let nn=Kt[be];kt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be+1,0,0,dt,Mt,nn.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be+1,Ft,dt,Mt,nn.image[Ot])}}}E(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Lt.__version=ht.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function bt(C,M,J,pt,ht,Lt){let Pt=r.convert(J.format,J.colorSpace),rt=r.convert(J.type),lt=A(J.internalFormat,Pt,rt,J.normalized,J.colorSpace),wt=n.get(M),zt=n.get(J);if(zt.__renderTarget=M,!wt.__hasExternalTextures){let F=Math.max(1,M.width>>Lt),it=Math.max(1,M.height>>Lt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,Lt,lt,F,it,M.depth,0,Pt,rt,null):e.texImage2D(ht,Lt,lt,F,it,0,Pt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),gt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,ht,zt.__webglTexture,0,Xe(M)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,ht,zt.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(C,M,J){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let pt=M.depthTexture,ht=pt&&pt.isDepthTexture?pt.type:null,Lt=_(M.stencilBuffer,ht),Pt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(M),Lt,M.width,M.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(M),Lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,C)}else{let pt=M.textures;for(let ht=0;ht<pt.length;ht++){let Lt=pt[ht],Pt=r.convert(Lt.format,Lt.colorSpace),rt=r.convert(Lt.type),lt=A(Lt.internalFormat,Pt,rt,Lt.normalized,Lt.colorSpace);gt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(M),lt,M.width,M.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(M),lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(C,M,J){let pt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(M.depthTexture);ht.__renderTarget=M;let Lt=pt?M.depthTexture.image[0]:M.depthTexture.image;(!ht.__webglTexture||Lt.width!==M.width||Lt.height!==M.height)&&(Lt.width=M.width,Lt.height=M.height,M.depthTexture.needsUpdate=!0),pt?_t(M.depthTexture,0):Bt(M.depthTexture,0);let Pt=ht.__webglTexture,rt=Xe(M),lt=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,wt=M.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===bi)gt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,lt,Pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,wt,lt,Pt,0);else if(M.depthTexture.format===Ii)gt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,lt,Pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,wt,lt,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(C){let M=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let pt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),pt){let ht=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,pt.removeEventListener("dispose",ht)};pt.addEventListener("dispose",ht),M.__depthDisposeCallback=ht}M.__boundDepthTexture=pt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(J)for(let pt=0;pt<6;pt++)Yt(M.__webglFramebuffer[pt],C,pt);else C.texture.mipmaps.length>0?Yt(M.__webglFramebuffer[0],C,0):Yt(M.__webglFramebuffer,C,0);else if(J){M.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[pt]),M.__webglDepthbuffer[pt]===void 0)M.__webglDepthbuffer[pt]=i.createRenderbuffer(),xe(M.__webglDepthbuffer[pt],C,!1);else{let ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=M.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),xe(M.__webglDepthbuffer,C,!1);else{let ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function De(C,M,J){let pt=n.get(C);M!==void 0&&bt(pt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&we(C)}function Ie(C){let M=C.texture,J=n.get(C),pt=n.get(M);C.addEventListener("dispose",Y),B(C);let ht=C.textures,Lt=C.isWebGLCubeRenderTarget===!0,Pt=ht.length>1;if(Pt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=M.version,a.memory.textures++),Lt){J.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(M.mipmaps.length>0){J.__webglFramebuffer[rt]=[];for(let lt=0;lt<M.mipmaps.length;lt++)J.__webglFramebuffer[rt][lt]=i.createFramebuffer()}else J.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){J.__webglFramebuffer=[];for(let rt=0;rt<M.mipmaps.length;rt++)J.__webglFramebuffer[rt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let rt=0,lt=ht.length;rt<lt;rt++){let wt=n.get(ht[rt]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&gt(C)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let rt=0;rt<ht.length;rt++){let lt=ht[rt];J.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[rt]);let wt=r.convert(lt.format,lt.colorSpace),zt=r.convert(lt.type),F=A(lt.internalFormat,wt,zt,lt.normalized,lt.colorSpace,C.isXRRenderTarget===!0),it=Xe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,F,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,J.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(J.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),_e(i.TEXTURE_CUBE_MAP,M);for(let rt=0;rt<6;rt++)if(M.mipmaps.length>0)for(let lt=0;lt<M.mipmaps.length;lt++)bt(J.__webglFramebuffer[rt][lt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,lt);else bt(J.__webglFramebuffer[rt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);E(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let rt=0,lt=ht.length;rt<lt;rt++){let wt=ht[rt],zt=n.get(wt),F=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,zt.__webglTexture),_e(F,wt),bt(J.__webglFramebuffer,C,wt,i.COLOR_ATTACHMENT0+rt,F,0),E(wt)&&b(F)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,pt.__webglTexture),_e(rt,M),M.mipmaps.length>0)for(let lt=0;lt<M.mipmaps.length;lt++)bt(J.__webglFramebuffer[lt],C,M,i.COLOR_ATTACHMENT0,rt,lt);else bt(J.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,rt,0);E(M)?b(rt):M.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&we(C)}function V(C){let M=C.textures;for(let J=0,pt=M.length;J<pt;J++){let ht=M[J];if(E(ht)&&ht.mipmapsAutoUpdate===!0){let Lt=L(C),Pt=n.get(ht).__webglTexture;e.bindTexture(Lt,Pt),b(Lt),e.unbindTexture()}}}let je=[];function ye(C){if(C.samples>0){if(gt(C)===!1){let M=C.textures,J=C.width,pt=C.height,ht=i.COLOR_BUFFER_BIT,Lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(C),rt=M.length>1;if(rt)for(let wt=0;wt<M.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let wt=0;wt<M.length;wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[wt]);let zt=n.get(M[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,J,pt,0,0,J,pt,ht,i.NEAREST),l===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+wt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&je.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let wt=0;wt<M.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[wt]);let zt=n.get(M[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Xe(C){return Math.min(s.maxSamples,C.samples)}function gt(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ze(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function se(C,M){let J=C.colorSpace,pt=C.format,ht=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Yr&&J!==Yi&&(Fe.getTransfer(J)===He?(pt!==gi||ht!==Bn)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",J)),M}function ae(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=q,this.getTextureUnits=Nt,this.setTextureUnits=St,this.setTexture2D=Bt,this.setTexture2DArray=Rt,this.setTexture3D=ne,this.setTextureCube=_t,this.rebindTextures=De,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=gt,this.dispose=K}function Cx(i,t){function e(n,s=Yi){let r,a=Fe.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===vh)return i.RGB;if(n===gi)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===ba||n===wa||n===Aa||n===Ta)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===xl||n===yl||n===vl||n===Ml||n===Ea||n===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===xl)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vl)return r.COMPRESSED_R11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return r.COMPRESSED_RG11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===wl||n===Al||n===Tl||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Bl||n===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Gl||n===Ra||n===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ri({vertexShader:Ix,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rn(new rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,m=null,f=null,g=null,y=typeof XRWebGLBinding<"u",d=new Gh,p={},v=e.getContextAttributes(),E=null,b=null,L=[],A=[],_=new vt,S=null,B=null,D=new gn;D.viewport=new Ke;let O=new gn;O.viewport=new Ke;let Y=[D,O],k=new il,W=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let Bt=L[ot];return Bt===void 0&&(Bt=new or,L[ot]=Bt),Bt.getTargetRaySpace()},this.getControllerGrip=function(ot){let Bt=L[ot];return Bt===void 0&&(Bt=new or,L[ot]=Bt),Bt.getGripSpace()},this.getHand=function(ot){let Bt=L[ot];return Bt===void 0&&(Bt=new or,L[ot]=Bt),Bt.getHandSpace()};function U(ot){let Bt=A.indexOf(ot.inputSource);if(Bt===-1)return;let Rt=L[Bt];Rt!==void 0&&(Rt.update(ot.inputSource,ot.frame,c||a),Rt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function Z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",st);for(let ot=0;ot<L.length;ot++){let Bt=A[ot];Bt!==null&&(A[ot]=null,L[ot].disconnect(Bt))}W=null,K=null,d.reset();for(let ot in p)delete p[ot];if(t.setRenderTarget(E),f=null,m=null,u=null,s=null,b=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),B!==null){let ot=B.camera;ot.fov=B.fov,ot.zoom=B.zoom,ot.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,n.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",st),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,ne=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=v.stencil?Ii:bi,ne=v.stencil?Us:pi);let Xt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(Xt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),b=new Xn(m.textureWidth,m.textureHeight,{format:gi,type:Bn,depthTexture:new Xi(m.textureWidth,m.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Xn(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function st(ot){for(let Bt=0;Bt<ot.removed.length;Bt++){let Rt=ot.removed[Bt],ne=A.indexOf(Rt);ne>=0&&(A[ne]=null,L[ne].disconnect(Rt))}for(let Bt=0;Bt<ot.added.length;Bt++){let Rt=ot.added[Bt],ne=A.indexOf(Rt);if(ne===-1){for(let Xt=0;Xt<L.length;Xt++)if(Xt>=A.length){A.push(Rt),ne=Xt;break}else if(A[Xt]===null){A[Xt]=Rt,ne=Xt;break}if(ne===-1)break}let _t=L[ne];_t&&_t.connect(Rt)}}function Q(ot,Bt){Bt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(Bt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let Bt=ot.near,Rt=ot.far;d.texture!==null&&(d.depthNear>0&&(Bt=d.depthNear),d.depthFar>0&&(Rt=d.depthFar)),k.near=O.near=D.near=Bt,k.far=O.far=D.far=Rt,(W!==k.near||K!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),W=k.near,K=k.far),k.layers.mask=ot.layers.mask|6,D.layers.mask=k.layers.mask&-5,O.layers.mask=k.layers.mask&-3;let ne=ot.parent,_t=k.cameras;Q(k,ne);for(let Xt=0;Xt<_t.length;Xt++)Q(_t[Xt],ne);k.projectionMatrix.copy(D.projectionMatrix),k.projectionMatrixInverse.copy(D.projectionMatrixInverse),B===null&&ot.isPerspectiveCamera&&(B={camera:ot,fov:ot.fov,zoom:ot.zoom}),q(ot,k,ne)};function q(ot,Bt,Rt){Rt===null?ot.matrix.copy(Bt.matrixWorld):(ot.matrix.copy(Rt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(Bt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(Bt.projectionMatrix),ot.projectionMatrixInverse.copy(Bt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=No*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(m===null&&f===null))return l},this.setFoveation=function(ot){l=ot,m!==null&&(m.fixedFoveation=ot),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ot)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(k)},this.getCameraTexture=function(ot){return p[ot]};let Nt=null;function St(ot,Bt){if(h=Bt.getViewerPose(c||a),g=Bt,h!==null){let Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let ne=!1;Rt.length!==k.cameras.length&&(k.cameras.length=0,ne=!0);for(let Ht=0;Ht<Rt.length;Ht++){let _e=Rt[Ht],$t=null;if(f!==null)$t=f.getViewport(_e);else{let Ct=u.getViewSubImage(m,_e);$t=Ct.viewport,Ht===0&&(t.setRenderTargetTextures(b,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(b))}let at=Y[Ht];at===void 0&&(at=new gn,at.layers.enable(Ht),at.viewport=new Ke,Y[Ht]=at),at.matrix.fromArray(_e.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(_e.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set($t.x,$t.y,$t.width,$t.height),Ht===0&&(k.matrix.copy(at.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ne===!0&&k.cameras.push(at)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Ht=u.getDepthInformation(Rt[0]);Ht&&Ht.isValid&&Ht.texture&&d.init(Ht,s.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Ht=0;Ht<Rt.length;Ht++){let _e=Rt[Ht].camera;if(_e){let $t=p[_e];$t||($t=new na,p[_e]=$t);let at=u.getCameraImage(_e);$t.sourceTexture=at}}}}for(let Rt=0;Rt<L.length;Rt++){let ne=A[Rt],_t=L[Rt];ne!==null&&_t!==void 0&&_t.update(ne,Bt,c||a)}Nt&&Nt(ot,Bt),Bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Bt}),g=null}let ie=new Zf;ie.setAnimationLoop(St),this.setAnimationLoop=function(ot){Nt=ot},this.dispose=function(){}}},Lx=new Ge,sd=new Se;sd.set(-1,0,0,0,1,0,0,0,1);function Dx(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,Rh(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,v,E,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),u(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),m(d,p),p.isMeshPhysicalMaterial&&f(d,p,b)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),y(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,v,E):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Nn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Nn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let v=t.get(p),E=v.envMap,b=v.envMapRotation;E&&(d.envMap.value=E,d.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(sd),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,v,E){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*v,d.scale.value=E*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function u(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function m(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function f(d,p,v){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function y(d,p){let v=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nx(i,t,e,n){let s={},r={};function a(v,E){let b=E.program;n.uniformBlockBinding(v,b,s[v.id])}function o(v,E){let b=s[v.id];b===void 0&&(g(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",d));let L=E.program;n.updateUBOMapping(v,L);let A=t.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let E=i.createBuffer(),b=v.__size,L=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,L),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],b=v.uniforms,L=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,_=b.length;A<_;A++){let S=b[A];if(Array.isArray(S))for(let B=0,D=S.length;B<D;B++)h(S[B],A,B,L);else h(S,A,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,b,L){if(m(v,E,b,L)===!0){let A=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let B=0;B<_.length;B++){let D=_[B],O=y(D,!0);u(D,v.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function u(v,E,b){typeof v=="number"||typeof v=="boolean"?E[b]=v:v.isMatrix3?(E[b]=v.elements[0],E[b+1]=v.elements[1],E[b+2]=v.elements[2],E[b+3]=0,E[b+4]=v.elements[3],E[b+5]=v.elements[4],E[b+6]=v.elements[5],E[b+7]=0,E[b+8]=v.elements[6],E[b+9]=v.elements[7],E[b+10]=v.elements[8],E[b+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-b),b):v.toArray(E,b)}function m(v,E,b,L){let A=v.value,_=E+"_"+b;if(Array.isArray(A)){L[_]===void 0&&(L[_]=[]);let S=L[_],B=!1;for(let D=0;D<A.length;D++)f(A[D],S,D)===!0&&(B=!0);return B}return f(A,L,_)}function f(v,E,b){if(E[b]===void 0)return typeof v=="number"||typeof v=="boolean"?E[b]=v:ArrayBuffer.isView(v)?E[b]=v.slice():E[b]=v.clone(),!0;{let L=E[b];if(typeof v=="number"||typeof v=="boolean"){if(L!==v)return E[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(L.equals(v)===!1)return L.copy(v),!0}}return!1}function g(v){let E=v.uniforms,b=0,L=16;for(let _=0,S=E.length;_<S;_++){let B=Array.isArray(E[_])?E[_]:[E[_]];for(let D=0,O=B.length;D<O;D++){let Y=B[D],k=Array.isArray(Y.value)?Y.value:[Y.value],W=Array.isArray(E[_])||Array.isArray(Y.value),K=b;for(let Z=0,st=k.length;Z<st;Z++){let Q=k[Z],q=y(Q,W),Nt=b%L,St=Nt%q.boundary,ie=Nt+St;b+=St,ie!==0&&L-ie<q.storage&&(b+=L-ie),Z===0&&(K=b),b+=q.storage}let U=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new U((b-K)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=K}}let A=b%L;return A>0&&(b+=L-A),v.__size=b,v.__cache={},this}function y(v,E){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):me("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(v){let E=v.target;E.removeEventListener("dispose",d),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var Ux=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Fx(){return Pi===null&&(Pi=new jr(Ux,16,16,ds,mi),Pi.name="DFG_LUT",Pi.minFilter=Ln,Pi.magFilter=Ln,Pi.wrapS=Si,Pi.wrapT=Si,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Jl=class{constructor(t={}){let{canvas:e=mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1,outputBufferType:f=Bn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,d=new Set([fl,ul,hl]),p=new Set([Bn,pi,br,Us,ol,ll]),v=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,A=null,_=[],S=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,Y=null,k=null,W=null,K=null;this._outputColorSpace=An;let U=0,Z=0,st=null,Q=-1,q=null,Nt=new Ke,St=new Ke,ie=null,ot=new ce(0),Bt=0,Rt=e.width,ne=e.height,_t=1,Xt=null,ke=null,Ht=new Ke(0,0,Rt,ne),_e=new Ke(0,0,Rt,ne),$t=!1,at=new ss,Ct=new Bo,yt=!1,qt=!1,bt=new Ge,xe=new z,Yt=new Ke,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Ie(){return st===null?_t:1}let V=n;function je(x,P){return e.getContext(x,P)}let ye,Xe,gt,Ze,se,ae,C,M,J,pt,ht,Lt,Pt,rt,lt,wt,zt,F,it,dt,Mt,Ft,kt;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Me,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),V===null){let P="webgl2";if(V=je(P,x),V===null)throw je(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(x){throw e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),de("WebGLRenderer: "+x.message),x}function ue(){ye=new Yg(V),ye.init(),Mt=new Cx(V,ye),Xe=new Fg(V,ye,t,Mt),gt=new Ex(V,ye),Xe.reversedDepthBuffer&&m&&gt.buffers.depth.setReversed(!0),k=V.createFramebuffer(),W=V.createFramebuffer(),K=V.createFramebuffer(),Ze=new $g(V),se=new dx,ae=new Rx(V,ye,gt,se,Xe,Mt,Ze),C=new qg(D),M=new Jp(V),Ft=new Ng(V,M),J=new Zg(V,M,Ze,Ft),pt=new Qg(V,J,M,Ft,Ze),F=new Kg(V,Xe,ae),lt=new Og(se),ht=new fx(D,C,ye,Xe,Ft,lt),Lt=new Dx(D,se),Pt=new mx,rt=new Mx(ye),zt=new Dg(D,C,gt,pt,g,l),wt=new Tx(D,pt,Xe),kt=new Nx(V,Ze,Xe,gt),it=new Ug(V,ye,Ze),dt=new Jg(V,ye,Ze),Ze.programs=ht.programs,D.capabilities=Xe,D.extensions=ye,D.properties=se,D.renderLists=Pt,D.shadowMap=wt,D.state=gt,D.info=Ze}y!==Bn&&(B=new t_(y,e.width,e.height,o,s,r));let ft=new Vh(D,V);this.xr=ft,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let x=ye.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ye.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(x){x===void 0||x===_t||(_t=x,this.setSize(Rt,ne,!1))},this.getSize=function(x){return x.set(Rt,ne)},this.setSize=function(x,P,R=!0){if(ft.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=x,ne=P,e.width=Math.floor(x*_t),e.height=Math.floor(P*_t),R===!0&&(e.style.width=x+"px",e.style.height=P+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(Rt*_t,ne*_t).floor()},this.setDrawingBufferSize=function(x,P,R){Rt=x,ne=P,_t=R,e.width=Math.floor(x*R),e.height=Math.floor(P*R),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,x,P)},this.setEffects=function(x){if(y===Bn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let P=0;P<x.length;P++)if(x[P].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(Nt)},this.getViewport=function(x){return x.copy(Ht)},this.setViewport=function(x,P,R,I){x.isVector4?Ht.set(x.x,x.y,x.z,x.w):Ht.set(x,P,R,I),gt.viewport(Nt.copy(Ht).multiplyScalar(Ie()).round())},this.getScissor=function(x){return x.copy(_e)},this.setScissor=function(x,P,R,I){x.isVector4?_e.set(x.x,x.y,x.z,x.w):_e.set(x,P,R,I),gt.scissor(St.copy(_e).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(x){gt.setScissorTest($t=x)},this.setOpaqueSort=function(x){Xt=x},this.setTransparentSort=function(x){ke=x},this.getClearColor=function(x){return x.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(x=!0,P=!0,R=!0){let I=0;if(x){let w=!1;if(st!==null){let G=st.texture.format;w=d.has(G)}if(w){let G=st.texture.type,ct=p.has(G),et=zt.getClearColor(),ut=zt.getClearAlpha(),It=et.r,At=et.g,Zt=et.b;ct?(v[0]=It,v[1]=At,v[2]=Zt,v[3]=ut,V.clearBufferuiv(V.COLOR,0,v)):(E[0]=It,E[1]=At,E[2]=Zt,E[3]=ut,V.clearBufferiv(V.COLOR,0,E))}else I|=V.COLOR_BUFFER_BIT}P&&(I|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),R&&(I|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&V.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),Y=x},this.dispose=function(){e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),B!==null&&B.dispose(),zt.dispose(),Pt.dispose(),rt.dispose(),ae.dispose(),se.dispose(),C.dispose(),pt.dispose(),J.dispose(),Ft.dispose(),kt.dispose(),ht.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",zs),ft.removeEventListener("sessionend",ka),Oi.stop()};function Me(x){x.preventDefault(),Ah("WebGLRenderer: Context Lost."),O=!0}function Kt(){Ah("WebGLRenderer: Context Restored."),O=!1;let x=Ze.autoReset,P=wt.enabled,R=wt.autoUpdate,I=wt.needsUpdate,w=wt.type;ue(),Ze.autoReset=x,wt.enabled=P,wt.autoUpdate=R,wt.needsUpdate=I,wt.type=w}function Ot(x){de("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function be(x){let P=x.target;P.removeEventListener("dispose",be),nn(P)}function nn(x){Cn(x),se.remove(x)}function Cn(x){let P=se.get(x).programs;P!==void 0&&(P.forEach(function(R){ht.releaseProgram(R)}),(x.isShaderMaterial||x.isNodeMaterial)&&ht.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,R,I,w,G){P===null&&(P=we);let ct=w.isMesh&&w.matrixWorld.determinantAffine()<0,et=N(x,P,R,I,w);gt.setMaterial(I,ct);let ut=R.index,It=1;if(I.wireframe===!0){if(ut=J.getWireframeAttribute(R),ut===void 0)return;It=2}let At=R.drawRange,Zt=R.attributes.position,Ut=At.start*It,jt=(At.start+At.count)*It;G!==null&&(Ut=Math.max(Ut,G.start*It),jt=Math.min(jt,(G.start+G.count)*It)),ut!==null?(Ut=Math.max(Ut,0),jt=Math.min(jt,ut.count)):Zt!=null&&(Ut=Math.max(Ut,0),jt=Math.min(jt,Zt.count));let te=jt-Ut;if(te<0||te===1/0)return;Ft.setup(w,I,et,R,ut);let nt,Gt=it;if(ut!==null&&(nt=M.get(ut),Gt=dt,Gt.setIndex(nt)),w.isMesh)I.wireframe===!0?(gt.setLineWidth(I.wireframeLinewidth*Ie()),Gt.setMode(V.LINES)):Gt.setMode(V.TRIANGLES);else if(w.isLine){let Qt=I.linewidth;Qt===void 0&&(Qt=1),gt.setLineWidth(Qt*Ie()),w.isLineSegments?Gt.setMode(V.LINES):w.isLineLoop?Gt.setMode(V.LINE_LOOP):Gt.setMode(V.LINE_STRIP)}else w.isPoints?Gt.setMode(V.POINTS):w.isSprite&&Gt.setMode(V.TRIANGLES);if(w.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Gt.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{let Qt=w._multiDrawStarts,Dt=w._multiDrawCounts,Ae=w._multiDrawCount,fe=ut?M.get(ut).bytesPerElement:1,Oe=se.get(I).currentProgram.getUniforms();for(let Je=0;Je<Ae;Je++)Oe.setValue(V,"_gl_DrawID",Je),Gt.render(Qt[Je]/fe,Dt[Je])}else if(w.isInstancedMesh)Gt.renderInstances(Ut,te,w.count);else if(R.isInstancedBufferGeometry){let Qt=R._maxInstanceCount!==void 0?R._maxInstanceCount:1/0,Dt=Math.min(R.instanceCount,Qt);Gt.renderInstances(Ut,te,Dt)}else Gt.render(Ut,te)};function Pr(x,P,R,I){Y!==null&&x.isNodeMaterial&&Y.setObject(I,x),yt===!0&&lt.setState(x,R,!1),x.transparent===!0&&x.side===On&&x.forceSinglePass===!1?(x.side=Nn,x.needsUpdate=!0,ze(x,P,I),x.side=us,x.needsUpdate=!0,ze(x,P,I),x.side=On):ze(x,P,I)}this.compile=function(x,P,R=null){R===null&&(R=x),Y!==null&&Y.renderStart(x,P,R),A=rt.get(R),A.init(P),S.push(A),R.traverseVisible(function(w){w.isLight&&w.layers.test(P.layers)&&(A.pushLight(w),w.castShadow&&A.pushShadow(w))}),x!==R&&x.traverseVisible(function(w){w.isLight&&w.layers.test(P.layers)&&(A.pushLight(w),w.castShadow&&A.pushShadow(w))}),A.setupLights(),Y!==null&&Y.updateLights(A.state.lightsArray),qt=this.localClippingEnabled,yt=lt.init(this.clippingPlanes,qt),yt===!0&&lt.setGlobalState(this.clippingPlanes,P),Y!==null&&wt.render(A.state.shadowsArray,R,P);let I=new Set;return x.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;let G=w.material;if(G)if(Array.isArray(G))for(let ct=0;ct<G.length;ct++){let et=G[ct];Pr(et,R,P,w),I.add(et)}else Pr(G,R,P,w),I.add(G)}),A=S.pop(),Y!==null&&Y.renderEnd(),I},this.compileAsync=function(x,P,R=null){let I=this.compile(x,P,R);return new Promise(w=>{function G(){if(I.forEach(function(ct){let ut=se.get(ct).currentProgram;(ut===void 0||ut.isReady())&&I.delete(ct)}),I.size===0){w(x);return}setTimeout(G,10)}ye.get("KHR_parallel_shader_compile")!==null?G():setTimeout(G,10)})};let Lr=null;function Bs(x){Lr&&Lr(x)}function zs(){Oi.stop()}function ka(){Oi.start()}let Oi=new Zf;Oi.setAnimationLoop(Bs),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(x){Lr=x,ft.setAnimationLoop(x),x===null?Oi.stop():Oi.start()},ft.addEventListener("sessionstart",zs),ft.addEventListener("sessionend",ka),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;Y!==null&&Y.renderStart(x,P);let R=ft.enabled===!0&&ft.isPresenting===!0,I=B!==null&&(st===null||R)&&B.begin(D,st);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(P),P=ft.getCamera()),x.isScene===!0&&x.onBeforeRender(D,x,P,st),A=rt.get(x,S.length),A.init(P),A.state.textureUnits=ae.getTextureUnits(),S.push(A),bt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Ct.setFromArrayCamera(P):at.setFromProjectionMatrix(bt,ei,P.reversedDepth),qt=this.localClippingEnabled,yt=lt.init(this.clippingPlanes,qt),L=Pt.get(x,_.length),L.init(),_.push(L),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let ct=D.xr.getDepthSensingMesh();ct!==null&&Dr(ct,P,-1/0,D.sortObjects)}Dr(x,P,0,D.sortObjects),L.finish(),Y!==null&&Y.updateLights(A.state.lightsArray),D.sortObjects===!0&&L.sort(Xt,ke),De=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,De&&zt.addToRenderList(L,x),this.info.autoReset===!0&&this.info.reset(),yt===!0&&lt.beginShadows();let w=A.state.shadowsArray;if(wt.render(w,x,P),yt===!0&&lt.endShadows(),(I&&B.hasRenderPass())===!1){let ct=L.opaque,et=L.transmissive;if(A.setupLights(),P.isArrayCamera){let ut=P.cameras;if(et.length>0)for(let It=0,At=ut.length;It<At;It++){let Zt=ut[It];Nr(ct,et,x,Zt)}De&&zt.render(x);for(let It=0,At=ut.length;It<At;It++){let Zt=ut[It];Ga(L,x,Zt,Zt.viewport)}}else et.length>0&&Nr(ct,et,x,P),De&&zt.render(x),Ga(L,x,P)}st!==null&&Z===0&&(ae.updateMultisampleRenderTarget(st),ae.updateRenderTargetMipmap(st)),I&&B.end(D),x.isScene===!0&&x.onAfterRender(D,x,P),Ft.resetDefaultState(),Q=-1,q=null,S.pop(),S.length>0?(A=S[S.length-1],ae.setTextureUnits(A.state.textureUnits),yt===!0&&lt.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?L=_[_.length-1]:L=null,Y!==null&&Y.renderEnd()};function Dr(x,P,R,I){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)R=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)A.pushLight(x),x.castShadow&&A.pushShadow(x);else if(x.isSprite){let ct=P.isArrayCamera?Ct:at;if(!x.frustumCulled||x.intersectsFrustum(ct)){I&&Yt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(bt);let et=pt.update(x),ut=x.material;ut.visible&&L.push(x,et,ut,R,Yt.z,null,P)}}else if(x.isMesh||x.isLine||x.isPoints){let ct=P.isArrayCamera?Ct:at;if(!x.frustumCulled||x.intersectsFrustum(ct)){let et=pt.update(x),ut=x.material;if(I&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Yt.copy(x.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),Yt.copy(et.boundingSphere.center)),Yt.applyMatrix4(x.matrixWorld).applyMatrix4(bt)),Array.isArray(ut)){let It=et.groups;for(let At=0,Zt=It.length;At<Zt;At++){let Ut=It[At],jt=ut[Ut.materialIndex];jt&&jt.visible&&L.push(x,et,jt,R,Yt.z,Ut,P)}}else ut.visible&&L.push(x,et,ut,R,Yt.z,null,P)}}}let G=x.children;for(let ct=0,et=G.length;ct<et;ct++)Dr(G[ct],P,R,I)}function Ga(x,P,R,I){let{opaque:w,transmissive:G,transparent:ct}=x;A.setupLightsView(R),yt===!0&&lt.setGlobalState(D.clippingPlanes,R),I&&gt.viewport(Nt.copy(I)),w.length>0&&ks(w,P,R),G.length>0&&ks(G,P,R),ct.length>0&&ks(ct,P,R),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Nr(x,P,R,I){if((R.isScene===!0?R.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[I.id]===void 0){let Ut=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[I.id]=new Xn(1,1,{generateMipmaps:!0,type:Ut?mi:Bn,minFilter:Ns,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let G=A.state.transmissionRenderTarget[I.id],ct=I.viewport||Nt;G.setSize(ct.z*D.transmissionResolutionScale,ct.w*D.transmissionResolutionScale);let et=D.getRenderTarget(),ut=D.getActiveCubeFace(),It=D.getActiveMipmapLevel();D.setRenderTarget(G),D.getClearColor(ot),Bt=D.getClearAlpha(),Bt<1&&D.setClearColor(16777215,.5),D.clear(),De&&zt.render(R);let At=D.toneMapping;D.toneMapping=Ci;let Zt=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),A.setupLightsView(I),yt===!0&&lt.setGlobalState(D.clippingPlanes,I),ks(x,R,I),ae.updateMultisampleRenderTarget(G),ae.updateRenderTargetMipmap(G),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let jt=0,te=P.length;jt<te;jt++){let nt=P[jt],{object:Gt,geometry:Qt,material:Dt,group:Ae}=nt;if(Dt.side===On&&Gt.layers.test(I.layers)){let fe=Dt.side;Dt.side=Nn,Dt.needsUpdate=!0,Va(Gt,R,I,Qt,Dt,Ae),Dt.side=fe,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(ae.updateMultisampleRenderTarget(G),ae.updateRenderTargetMipmap(G))}D.setRenderTarget(et,ut,It),D.setClearColor(ot,Bt),Zt!==void 0&&(I.viewport=Zt),D.toneMapping=At}function ks(x,P,R){let I=P.isScene===!0?P.overrideMaterial:null;for(let w=0,G=x.length;w<G;w++){let ct=x[w],{object:et,geometry:ut,group:It}=ct,At=ct.material;At.allowOverride===!0&&I!==null&&(At=I),et.layers.test(R.layers)&&Va(et,P,R,ut,At,It)}}function Va(x,P,R,I,w,G){Y!==null&&w.isNodeMaterial&&Y.setObject(x,w),x.onBeforeRender(D,P,R,I,w,G),x.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),w.onBeforeRender(D,P,R,I,x,G),w.transparent===!0&&w.side===On&&w.forceSinglePass===!1?(w.side=Nn,w.needsUpdate=!0,D.renderBufferDirect(R,P,I,w,x,G),w.side=us,w.needsUpdate=!0,D.renderBufferDirect(R,P,I,w,x,G),w.side=On):D.renderBufferDirect(R,P,I,w,x,G),x.onAfterRender(D,P,R,I,w,G)}function Qi(x){let P=0;for(let R of x)R.texture!==null&&P++;return P}function ze(x,P,R){P.isScene!==!0&&(P=we);let I=se.get(x),w=A.state.lights,G=A.state.shadowsArray,ct=w.state.version,et=ht.getParameters(x,w.state,G,P,R,A.state.lightProbeGridArray),ut=ht.getProgramCacheKey(et),It=I.programs;I.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,I.fog=P.fog;let At=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;I.envMap=C.get(x.envMap||I.environment,At),I.envMapRotation=I.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,It===void 0&&(x.addEventListener("dispose",be),It=new Map,I.programs=It,I.programVariants=new Map);let Zt=It.get(ut);if(Zt!==void 0){if(I.currentProgram===Zt&&I.lightsStateVersion===ct)return T(x,et),Zt}else et.uniforms=ht.getUniforms(x),Y!==null&&x.isNodeMaterial&&Y.build(x,R,et),x.onBeforeCompile(et,D),Zt=ht.acquireProgram(et,ut),It.set(ut,Zt),I.uniforms=et.uniforms;let Ut=I.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ut.clippingPlanes=lt.uniform),T(x,et),I.needsLights=j(x),I.lightsStateVersion=ct,I.needsLights&&(Ut.ambientLightColor.value=w.state.ambient,Ut.sunLights.value=w.state.sun,Ut.sunLightShadows.value=w.state.sunShadow,Ut.directionalLights.value=w.state.directional,Ut.directionalLightShadows.value=w.state.directionalShadow,Ut.spotLights.value=w.state.spot,Ut.spotLightShadows.value=w.state.spotShadow,Ut.rectAreaLights.value=w.state.rectArea,Ut.ltc_1.value=w.state.rectAreaLTC1,Ut.ltc_2.value=w.state.rectAreaLTC2,Ut.pointLights.value=w.state.point,Ut.pointLightShadows.value=w.state.pointShadow,Ut.hemisphereLights.value=w.state.hemi,Ut.sunShadowMatrix.value=w.state.sunShadowMatrix,Ut.sunShadowCascade.value=w.state.sunShadowCascade,Ut.directionalShadowMatrix.value=w.state.directionalShadowMatrix,Ut.spotLightMatrix.value=w.state.spotLightMatrix,Ut.spotLightMap.value=w.state.spotLightMap,Ut.pointShadowMatrix.value=w.state.pointShadowMatrix),I.numLightProbeGrids=Qi(A.state.lightProbeGridArray),I.currentProgram=Zt,I.uniformsList=null,Zt}function hc(x,P,R,I,w){let G=se.get(x),ct=G.currentProgram.id+","+I+","+w,et=G.programVariants.get(ct);return et===void 0?(et=ze(x,P,R),G.programVariants.set(ct,et)):(G.currentProgram=et,G.uniformsList=null,G.outputColorSpace=I,G.toneMapping=w),et}function zn(x){if(x.uniformsList===null){let P=x.currentProgram.getUniforms();x.uniformsList=Ar.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function T(x,P){let R=se.get(x);R.outputColorSpace=P.outputColorSpace,R.batching=P.batching,R.batchingColor=P.batchingColor,R.instancing=P.instancing,R.instancingColor=P.instancingColor,R.instancingMorph=P.instancingMorph,R.skinning=P.skinning,R.morphTargets=P.morphTargets,R.morphNormals=P.morphNormals,R.morphColors=P.morphColors,R.morphTargetsCount=P.morphTargetsCount,R.numClippingPlanes=P.numClippingPlanes,R.numIntersection=P.numClipIntersection,R.vertexAlphas=P.vertexAlphas,R.vertexTangents=P.vertexTangents,R.toneMapping=P.toneMapping}function N(x,P,R,I,w){P.isScene!==!0&&(P=we),ae.resetTextureUnits();let G=P.fog,ct=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?P.environment:null,et=st===null?D.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Fe.workingColorSpace,ut=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,It=C.get(I.envMap||ct,ut),At=I.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,Zt=!!R.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Ut=!!R.morphAttributes.position,jt=!!R.morphAttributes.normal,te=!!R.morphAttributes.color,nt=Ci;I.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(nt=D.toneMapping);let Gt=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Qt=Gt!==void 0?Gt.length:0,Dt=se.get(I),Ae=A.state.lights;if(yt===!0&&(qt===!0||x!==q)){let $e=x===q&&I.id===Q;lt.setState(I,x,$e)}let fe=!1,Oe=!1;I.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Ae.state.version||w.isBatchedMesh&&Dt.batching===!1||!w.isBatchedMesh&&Dt.batching===!0||w.isBatchedMesh&&Dt.batchingColor===!0&&w._colorsTexture===null||w.isBatchedMesh&&Dt.batchingColor===!1&&w._colorsTexture!==null||w.isInstancedMesh&&Dt.instancing===!1||!w.isInstancedMesh&&Dt.instancing===!0||w.isSkinnedMesh&&Dt.skinning===!1||!w.isSkinnedMesh&&Dt.skinning===!0||w.isInstancedMesh&&Dt.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&Dt.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&Dt.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&Dt.instancingMorph===!1&&w.morphTexture!==null||Dt.envMap!==It||I.fog===!0&&Dt.fog!==G||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==lt.numPlanes||Dt.numIntersection!==lt.numIntersection)||Dt.vertexAlphas!==At||Dt.vertexTangents!==Zt||Dt.morphTargets!==Ut||Dt.morphNormals!==jt||Dt.morphColors!==te||Dt.morphTargetsCount!==Qt||Dt.numLightProbeGrids!==Qi(A.state.lightProbeGridArray)?fe=!0:(Dt.outputColorSpace!==et||Dt.toneMapping!==nt)&&(Oe=!0):(fe=!0,Dt.__version=I.version);let Je=Dt.currentProgram;(fe===!0||Oe===!0)&&(Je=Oe===!0?hc(I,P,w,et,nt):ze(I,P,w),Y&&I.isNodeMaterial&&Y.onUpdateProgram(I,Je,Dt));let kn=!1,Kn=!1,yi=!1,Ne=Je.getUniforms(),Te=Dt.uniforms;if(gt.useProgram(Je.program)&&(kn=!0,Kn=!0,yi=!0),I.id!==Q&&(Q=I.id,Kn=!0),kn||q!==x){gt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Ne.setValue(V,"projectionMatrix",x.projectionMatrix),Ne.setValue(V,"viewMatrix",x.matrixWorldInverse);let fn=Ne.map.cameraPosition;fn!==void 0&&fn.setValue(V,xe.setFromMatrixPosition(x.matrixWorld)),Xe.logarithmicDepthBuffer&&Ne.setValue(V,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&Ne.setValue(V,"isOrthographic",x.isOrthographicCamera===!0),q!==x&&(q=x,Kn=!0,yi=!0)}if(Dt.needsLights&&(Ae.state.sunShadowMap.length>0&&Ne.setValue(V,"sunShadowMap",Ae.state.sunShadowMap,ae),Ae.state.directionalShadowMap.length>0&&Ne.setValue(V,"directionalShadowMap",Ae.state.directionalShadowMap,ae),Ae.state.spotShadowMap.length>0&&Ne.setValue(V,"spotShadowMap",Ae.state.spotShadowMap,ae),Ae.state.pointShadowMap.length>0&&Ne.setValue(V,"pointShadowMap",Ae.state.pointShadowMap,ae)),w.isSkinnedMesh){Ne.setOptional(V,w,"bindMatrix"),Ne.setOptional(V,w,"bindMatrixInverse");let $e=w.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Ne.setValue(V,"boneTexture",$e.boneTexture,ae))}w.isBatchedMesh&&(Ne.setOptional(V,w,"batchingTexture"),Ne.setValue(V,"batchingTexture",w._matricesTexture,ae),Ne.setOptional(V,w,"batchingIdTexture"),Ne.setValue(V,"batchingIdTexture",w._indirectTexture,ae),Ne.setOptional(V,w,"batchingColorTexture"),w._colorsTexture!==null&&Ne.setValue(V,"batchingColorTexture",w._colorsTexture,ae));let Gn=R.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&F.update(w,R,Je),(Kn||Dt.receiveShadow!==w.receiveShadow)&&(Dt.receiveShadow=w.receiveShadow,Ne.setValue(V,"receiveShadow",w.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&P.environment!==null&&(Te.envMapIntensity.value=P.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=Fx()),Kn){if(Ne.setValue(V,"toneMappingExposure",D.toneMappingExposure),Dt.needsLights&&tt(Te,yi),G&&I.fog===!0&&Lt.refreshFogUniforms(Te,G),Lt.refreshMaterialUniforms(Te,I,_t,ne,A.state.transmissionRenderTarget[x.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let $e=b,fn=0;for(let Qn of A.state.lightProbeGridArray)Qn.texture!==null&&($e.textures[fn]=Qn.texture,$e.min[fn]=Qn.boundingBox.min,$e.max[fn]=Qn.boundingBox.max,$e.resolution[fn]=Qn.resolution,$e.intensity[fn]=Qn.intensity,fn++);for(let Qn in $e)$e[Qn].length=fn;Te.probesSH.value=$e.textures,Te.probesMin.value=$e.min,Te.probesMax.value=$e.max,Te.probesResolution.value=$e.resolution,Te.probesIntensity.value=$e.intensity}Ar.upload(V,zn(Dt),Te,ae)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Ar.upload(V,zn(Dt),Te,ae),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&Ne.setValue(V,"center",w.center),Ne.setValue(V,"modelViewMatrix",w.modelViewMatrix),Ne.setValue(V,"normalMatrix",w.normalMatrix),Ne.setValue(V,"modelMatrix",w.matrixWorld),I.uniformsGroups!==void 0){let $e=I.uniformsGroups;for(let fn=0,Qn=$e.length;fn<Qn;fn++){let Ha=$e[fn];kt.update(Ha,Je),kt.bind(Ha,Je)}}return Je}function tt(x,P){x.ambientLightColor.needsUpdate=P,x.sunLights.needsUpdate=P,x.sunLightShadows.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function j(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(x,P,R){let I=se.get(x);I.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),se.get(x.texture).__webglTexture=P,se.get(x.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:R,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,P){let R=se.get(x);R.__webglFramebuffer=P,R.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,R=0){st=x,U=P,Z=R;let I=null,w=!1,G=!1;if(x){let et=se.get(x);if(et.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(V.FRAMEBUFFER,et.__webglFramebuffer),Nt.copy(x.viewport),St.copy(x.scissor),ie=x.scissorTest,gt.viewport(Nt),gt.scissor(St),gt.setScissorTest(ie),Q=-1;return}else if(et.__webglFramebuffer===void 0)ae.setupRenderTarget(x);else if(et.__hasExternalTextures)ae.rebindTextures(x,se.get(x.texture).__webglTexture,se.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let At=x.depthTexture;if(et.__boundDepthTexture!==At){if(At!==null&&se.has(At)&&(x.width!==At.image.width||x.height!==At.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(x)}}let ut=x.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(G=!0);let It=se.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(It[P])?I=It[P][R]:I=It[P],w=!0):x.samples>0&&ae.useMultisampledRTT(x)===!1?I=se.get(x).__webglMultisampledFramebuffer:Array.isArray(It)?I=It[R]:I=It,Nt.copy(x.viewport),St.copy(x.scissor),ie=x.scissorTest}else Nt.copy(Ht).multiplyScalar(_t).round(),St.copy(_e).multiplyScalar(_t).round(),ie=$t;if(R!==0&&(I=k),gt.bindFramebuffer(V.FRAMEBUFFER,I)&&gt.drawBuffers(x,I),gt.viewport(Nt),gt.scissor(St),gt.setScissorTest(ie),w){let et=se.get(x.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+P,et.__webglTexture,R)}else if(G){let et=P;for(let ut=0;ut<x.textures.length;ut++){let It=se.get(x.textures[ut]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ut,It.__webglTexture,R,et)}}else if(x!==null&&R!==0){let et=se.get(x.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,et.__webglTexture,R)}Q=-1};function $(x){let P=se.get(x);return(P.__readFormat!==x.format||P.__readType!==x.type)&&(P.__readFormat=x.format,P.__readType=x.type,P.__formatReadable=Xe.textureFormatReadable(x.format),P.__typeReadable=Xe.textureTypeReadable(x.type)),P}this.readRenderTargetPixels=function(x,P,R,I,w,G,ct,et=0){if(!(x&&x.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(ut=ut[ct]),Array.isArray(ut)&&(ut=ut[0]),ut){let It=gt.getBoundFramebuffer(V.READ_FRAMEBUFFER);gt.bindFramebuffer(V.READ_FRAMEBUFFER,ut);try{let At=x.textures[et],Zt=At.format,Ut=At.type;x.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+et);let jt=$(At);if(jt.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-I&&R>=0&&R<=x.height-w&&V.readPixels(P,R,I,w,Mt.convert(Zt),Mt.convert(Ut),G)}finally{gt.bindFramebuffer(V.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(x,P,R,I,w,G,ct,et=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(ut=ut[ct]),Array.isArray(ut)&&(ut=ut[0]),ut)if(P>=0&&P<=x.width-I&&R>=0&&R<=x.height-w){let It=gt.getBoundFramebuffer(V.READ_FRAMEBUFFER);gt.bindFramebuffer(V.READ_FRAMEBUFFER,ut);let At=x.textures[et],Zt=At.format,Ut=At.type;x.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+et);let jt=$(At);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,te),V.bufferData(V.PIXEL_PACK_BUFFER,G.byteLength,V.STREAM_READ),V.readPixels(P,R,I,w,Mt.convert(Zt),Mt.convert(Ut),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(V.READ_FRAMEBUFFER,It);let nt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await _f(V,nt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,te),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,G),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(te),V.deleteSync(nt),G}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,P=null,R=0){let I=Math.pow(2,-R),w=Math.floor(x.image.width*I),G=Math.floor(x.image.height*I),ct=P!==null?P.x:0,et=P!==null?P.y:0;ae.setTexture2D(x,0),gt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,R,0,0,ct,et,w,G),gt.unbindTexture()},this.copyTextureToTexture=function(x,P,R=null,I=null,w=0,G=0){let ct,et,ut,It,At,Zt,Ut,jt,te,nt=x.isCompressedTexture?x.mipmaps[G]:x.image;if(R!==null)ct=R.max.x-R.min.x,et=R.max.y-R.min.y,ut=R.isBox3?R.max.z-R.min.z:1,It=R.min.x,At=R.min.y,Zt=R.isBox3?R.min.z:0;else{let Ne=Math.pow(2,-w);ct=Math.floor(x.width*Ne),et=Math.floor(x.height*Ne),x.isDataArrayTexture?ut=nt.depth:x.isData3DTexture?ut=Math.floor(nt.depth*Ne):ut=1,It=0,At=0,Zt=0}I!==null?(Ut=I.x,jt=I.y,te=I.z):(Ut=0,jt=0,te=0);let Gt=Mt.convert(P.format),Qt=Mt.convert(P.type),Dt;P.isData3DTexture?(ae.setTexture3D(P,0),Dt=V.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ae.setTexture2DArray(P,0),Dt=V.TEXTURE_2D_ARRAY):(ae.setTexture2D(P,0),Dt=V.TEXTURE_2D),gt.activeTexture(V.TEXTURE0),gt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,P.flipY),gt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),gt.pixelStorei(V.UNPACK_ALIGNMENT,P.unpackAlignment);let Ae=gt.getParameter(V.UNPACK_ROW_LENGTH),fe=gt.getParameter(V.UNPACK_IMAGE_HEIGHT),Oe=gt.getParameter(V.UNPACK_SKIP_PIXELS),Je=gt.getParameter(V.UNPACK_SKIP_ROWS),kn=gt.getParameter(V.UNPACK_SKIP_IMAGES);gt.pixelStorei(V.UNPACK_ROW_LENGTH,nt.width),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,nt.height),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,It),gt.pixelStorei(V.UNPACK_SKIP_ROWS,At),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,Zt);let Kn=x.isDataArrayTexture||x.isData3DTexture,yi=P.isDataArrayTexture||P.isData3DTexture;if(x.isDepthTexture){let Ne=se.get(x),Te=se.get(P),Gn=se.get(Ne.__renderTarget),$e=se.get(Te.__renderTarget);gt.bindFramebuffer(V.READ_FRAMEBUFFER,Gn.__webglFramebuffer),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let fn=0;fn<ut;fn++)Kn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,se.get(x).__webglTexture,w,Zt+fn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,se.get(P).__webglTexture,G,te+fn)),V.blitFramebuffer(It,At,It+ct,At+et,Ut,jt,Ut+ct,jt+et,V.DEPTH_BUFFER_BIT,V.NEAREST);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(w!==0||x.isRenderTargetTexture||se.has(x)){let Ne=se.get(x),Te=se.get(P);gt.bindFramebuffer(V.READ_FRAMEBUFFER,W),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,K);for(let Gn=0;Gn<ut;Gn++)Kn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ne.__webglTexture,w,Zt+Gn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ne.__webglTexture,w),yi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Te.__webglTexture,G,te+Gn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Te.__webglTexture,G),w!==0?V.blitFramebuffer(It,At,It+ct,At+et,Ut,jt,Ut+ct,jt+et,V.COLOR_BUFFER_BIT,V.NEAREST):yi?V.copyTexSubImage3D(Dt,G,Ut,jt,te+Gn,It,At,ct,et):V.copyTexSubImage2D(Dt,G,Ut,jt,It,At,ct,et);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else yi?x.isDataTexture||x.isData3DTexture?V.texSubImage3D(Dt,G,Ut,jt,te,ct,et,ut,Gt,Qt,nt.data):P.isCompressedArrayTexture?V.compressedTexSubImage3D(Dt,G,Ut,jt,te,nt.width,nt.height,ut,Gt,nt.data):V.texSubImage3D(Dt,G,Ut,jt,te,ct,et,ut,Gt,Qt,nt):x.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,G,Ut,jt,ct,et,Gt,Qt,nt.data):x.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,G,Ut,jt,nt.width,nt.height,Gt,nt.data):V.texSubImage2D(V.TEXTURE_2D,G,Ut,jt,ct,et,Gt,Qt,nt);gt.pixelStorei(V.UNPACK_ROW_LENGTH,Ae),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,fe),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,Oe),gt.pixelStorei(V.UNPACK_SKIP_ROWS,Je),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,kn),G===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&V.generateMipmap(Dt),gt.unbindTexture()},this.initRenderTarget=function(x){se.get(x).__webglFramebuffer===void 0&&ae.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?ae.setTextureCube(x,0):x.isData3DTexture?ae.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?ae.setTexture2DArray(x,0):ae.setTexture2D(x,0),gt.unbindTexture()},this.resetState=function(){U=0,Z=0,st=null,gt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var Da=new z;function ai(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Da.copy(t),Da[n]=0,Da.normalize();let c=.5*a/(a+o),h=1-Da.angleTo(i)/l;return Math.sign(Da[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ql=class i extends ri{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,m=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,y=new z,d=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,m[p+0]=c.x,m[p+1]=c.y,m[p+2]=c.z,Math.floor(p/g)){case 0:y.set(1,0,0),f[v+0]=ai(y,c,"z","y",r,n),f[v+1]=1-ai(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[v+0]=1-ai(y,c,"z","y",r,n),f[v+1]=1-ai(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[v+0]=1-ai(y,c,"x","z",r,t),f[v+1]=ai(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[v+0]=1-ai(y,c,"x","z",r,t),f[v+1]=1-ai(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[v+0]=1-ai(y,c,"x","y",r,t),f[v+1]=1-ai(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[v+0]=ai(y,c,"x","y",r,t),f[v+1]=1-ai(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function ad(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new _n;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],m=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let m=0;m<i.length;++m){let f=i[m].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[m].attributes.position.count}l.setIndex(u)}for(let h in r){let u=rd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<u;++m){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][m]);let g=rd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function rd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Un:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Pn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let m=0,f=h.count;m<f;m++)for(let g=0;g<e;g++){let y=h.getComponent(m,g);o.setComponent(m+u,g,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ox=new Float64Array(1),aM=new Int32Array(Ox.buffer);var Jt={Mesh:rn,Group:le,Shape:Ts,SphereGeometry:os,BoxGeometry:ri,CylinderGeometry:Ei,CapsuleGeometry:dr,ConeGeometry:pr,TorusGeometry:class extends da{constructor(i,t,e,n){super(i,t,8,Math.min(n,28))}},TubeGeometry:xr,ExtrudeGeometry:_r,LatheGeometry:class extends fa{constructor(i,t,...e){super(i,Math.min(t,26),...e)}},PlaneGeometry:rs,CatmullRomCurve3:ws,SplineCurve:As,Vector2:vt,Vector3:z,Color:ce,MeshPhysicalMaterial:pa,MeshStandardMaterial:Rs,MeshBasicMaterial:si,DoubleSide:On},sc=class extends Ql{constructor(t,e,n,s,r){super(t,e,n,Math.min(t,e,n)<8?1:2,r)}},rc=!1,Bx={},Ve=(i,t={})=>Bx[i+JSON.stringify(t)]??=Object.assign(new Rs({color:i,transparent:!!t.transparent,opacity:t.opacity??1}),{glow:!!t.emissive}),un=(i,t)=>Ve(i,t),Ue=(i,t,e=0,n=0,s=0,r)=>{let a=new rn(i,typeof t=="string"?Ve(t):t);return a.position.set(e,n,s),r?.add(a),a},X=(i,t,e,n,s,r,a=r,o=r)=>{let l=Math.max(r,a,o),c=Math.max(6,Math.min(rc?24:17,Math.round(3.5+Math.sqrt(l)*(rc?3:2.1)))),h=Ue(new os(1,c,Math.max(5,Math.round(c*.7))),t,e,n,s,i);return h.scale.set(r,a,o),h},H=(i,t,e,n,s,r,a,o,l=4)=>Ue(new sc(r,a,o,2,Math.min(l,r/2.01,a/2.01,o/2.01)),t,e,n+a/2,s,i),xt=(i,t,e,n,s,r,a,o,l=22)=>Ue(new Ei(r,a,o,Math.min(l,22)),t,e,n+o/2,s,i),Rn=(i,t,e,n,s,r,a,o=0,l=0,c=0)=>{let h=Ue(new dr(r,a,4,12),t,e,n,s,i);return h.rotation.set(o,l,c),h},ve=(i,t,e,n,s)=>Ue(new xr(new ws(e.map(r=>new z(...r)),s),e.length>4?20:9,n,7,s),t,0,0,0,i),Ir=(i,t,e,n,s,r,a,o,l="#fffaf0")=>{let c=document.createElement("canvas");c.width=r*8,c.height=a*8;let h=c.getContext("2d");h.fillStyle=o,h.fillRect(0,0,c.width,c.height),h.fillStyle=l,h.font=`800 ${a*5.4}px Nunito,sans-serif`,h.textAlign="center",h.textBaseline="middle",h.fillText(t,c.width/2,c.height*.54,c.width*.9);let u=new fr(c);u.colorSpace=An,u.anisotropy=4,H(i,o,e,n,s,r+5,a+5,5,3),Ue(new rs(r,a),new di({map:u}),e,n+(a+5)/2,s+2.8,i)},xd="#fbfaf6",oi=(i,t,e,n,s,r,a,o=2)=>Ue(new Jt.ExtrudeGeometry(e,{depth:n,bevelSize:o,bevelThickness:o,bevelSegments:5,curveSegments:32}),t,s,r,a,i),lc=i=>{let t=new Jt.Shape;return i.forEach(([e,n],s)=>s?t.lineTo(e,n):t.moveTo(e,n)),t},Fa=i=>{let t=new Jt.Shape;return t.moveTo(0,-9*i),t.bezierCurveTo(-13*i,0,-10*i,10*i,-4*i,9*i),t.bezierCurveTo(-1*i,8.6*i,0,6*i,0,5*i),t.bezierCurveTo(0,6*i,1*i,8.6*i,4*i,9*i),t.bezierCurveTo(10*i,10*i,13*i,0,0,-9*i),t},cc={bunny:["#fbeee2","#f0b9b6","#4a342c"],cat:["#eba864","#fbe3c6","#43291d"],bear:["#b07d52","#efd6b5","#36231a"],frog:["#93c46a","#e3f1c6","#2b3d24"],fox:["#e07b3f","#fff4e6","#40241a"],capy:["#b28457","#d6b58f","#35241a"],penguin:["#4d6178","#fffaf2","#1f2a36"],panda:["#c4623a","#fff3e2","#3a2218"],axo:["#f6bcc8","#fde6e6","#5a2f40"]};function Yh(i,t){let[e,n,s]=cc[i],r=new Jt.Group,a=y=>{y(-1),y(1)};if(X(r,e,0,4,0,45,38,38),i==="bunny"&&a(y=>{let d=new Jt.Group;X(d,e,0,0,0,11.5,31,8),X(d,n,0,-1,4.6,6.5,23,5),d.position.set(y*17,54,-3),d.rotation.z=-y*.17,r.add(d)}),(i==="cat"||i==="fox")&&a(y=>{let d=new Jt.Group,p=i==="fox"?36:30,v=Ue(new Jt.ConeGeometry(17,p,48),e,0,0,0,d);v.scale.z=.55;let E=Ue(new Jt.ConeGeometry(10.5,p*.68,48),i==="fox"?s:n,0,-2,5.4,d);E.scale.z=.4,d.position.set(y*27,38,-2),d.rotation.z=-y*.3,r.add(d)}),i==="bear"&&a(y=>{X(r,e,y*32,34,-4,14.5,14.5,9),X(r,n,y*32,34,3.5,8.5,8.5,4)}),i==="capy"&&a(y=>{X(r,e,y*30,36,-6,9,9.5,6),X(r,s,y*30,35.5,-2,4.5,5,3)}),i==="frog"&&a(y=>X(r,e,y*22,35,6,16,15.5,15)),i==="penguin"){a(d=>X(r,n,d*15,3,9,22,26,27)),X(r,n,0,-12,10,27,17,27),ve(r,e,[[0,40,2],[2,50,-2],[9,55,-5]],3.2);let y=X(r,"#f2a33c",0,-3,41,9,5.4,9);y.rotation.x=.2,X(r,"#d9822b",0,-8,38,6.5,3,6)}if(i==="panda"&&a(y=>{X(r,e,y*32,32,-4,15.5,16,9),X(r,n,y*32.5,32,3.5,10,10.5,4.5),X(r,s,y*32,30.5,7,4.6,5.5,2);let d=X(r,n,y*27,-7,16,16,13,19);d.rotation.z=y*.5;let p=X(r,n,y*18,24,27,7.5,4.6,5);p.rotation.z=-y*.35,ve(r,"#9c4526",[[y*20,2,36.5],[y*25,-7,35.5],[y*29,-17,31]],2.6)}),i==="axo"){let y="#e06f8b";a(d=>[[30,30,.95],[40,12,.35],[40,-8,-.25]].forEach(([p,v,E],b)=>{let L=[30,34,28][b],A=Math.cos(E),_=Math.sin(E);ve(r,y,[[d*p,v,-8],[d*(p+A*L*.55),v+_*L*.55+3,-11],[d*(p+A*L),v+_*L+5,-14]],4);for(let S=1;S<5;S++)for(let B of[-1,1])X(r,y,d*(p+A*L*S/4.4-_*B*5),v+_*L*S/4.4+A*B*5+3,-11,4.4,4.4,3)})),X(r,n,0,-12,12,33,18,25)}if(i==="frog")X(r,n,0,-10,8,36,21,29);else if(i==="capy"){let y=Ue(new sc(47,31,30,8,14),n,0,-8,30,r)}else i==="fox"?(a(y=>{let d=X(r,n,y*20,-12,15,21,14.5,20);d.rotation.z=y*.3}),X(r,n,0,-10,27,14,11,15)):i!=="penguin"&&i!=="axo"&&X(r,i==="bunny"?"#fffaf4":n,0,-9,31,i==="bear"?19:17,12.5,10);let o=i==="frog"?36:11,l=i==="frog"?22:i==="axo"?24:18,c=i==="frog"?21.2:i==="axo"?31.4:i==="penguin"?34.6:33.6,h=un(s);a(t==="ok"?y=>{let d=X(r,h,y*l,o,c,5.8,7.4,3.6);d.rotation.y=i==="frog"?0:y*.42,X(r,un("#fff"),y*l+(i==="frog"?1.8:y*1+1.5),o+3,c+3.1,1.9,2.2,1.1)}:y=>{let d=t==="happy"?1:-1,p=[];for(let v=0;v<=12;v++){let E=v/12*Math.PI;p.push([y*l-Math.cos(E)*7,o-1+d*(Math.sin(E)*5-2),c+2.2-(i==="frog"?0:Math.abs(y*l-Math.cos(E)*7)-l)*.42-Math.abs(Math.sin(E)-.5)*.2])}ve(r,h,p,1.55)});let u=i==="capy"?1:-3,m=i==="capy"?45.5:i==="fox"?42:41;/^(frog|axo|penguin)$/.test(i)||X(r,un(i==="bunny"||i==="cat"?"#c97a78":s),0,u,m,i==="capy"?7:5.4,i==="capy"?4:3.8,3);let f=i==="frog"?37.4:i==="capy"?45.6:i==="fox"?41.6:41.2,g=i==="frog"?-4:i==="capy"?-9:-10.5;if(i==="frog"?ve(r,h,[[-15,0,34.6],[-8,-6,36.6],[0,-8,37.2],[8,-6,36.6],[15,0,34.6]],1.35):i==="axo"?ve(r,h,[[-14,-3,36.4],[-7,-8,38.4],[0,-9.5,39],[7,-8,38.4],[14,-3,36.4]],1.35):i!=="penguin"&&a(y=>ve(r,h,[[0,g+2,f],[y*2,g-1.4,f-.2],[y*5,g-1.8,f-.9],[y*7.6,g+1,f-2.2]],1.2)),i==="cat"){let y="#b0652c",d=(p,v,E=.6)=>{let b=1-(p/45)**2-((v-4)/38)**2;return[p,v,38*Math.sqrt(Math.max(.02,b))+E]};[[0,40,24,3],[-11,38,27,2.5],[11,38,27,2.5]].forEach(([p,v,E,b])=>ve(r,y,[0,1,2,3].map(L=>d(p*(1-L*.06),v-(v-E)*L/3)),b)),a(p=>{[[4,0],[-5,1]].forEach(([v,E])=>ve(r,y,[0,1,2,3].map(b=>d(p*(42.5-b*2.6-E*1.5),v+b*.5)),2.1)),[[-7,1.5],[-11,-1.5],[-15,-5]].forEach(([v,E])=>ve(r,"#fffaf0",[[p*15,v,40],[p*32,v+E*.7,39],[p*51,v+E*1.9,31]],.95))})}return a(y=>{let d=X(r,Ve("#ee8f86",{transparent:!0,opacity:.62}),y*31,-4,25,6.6,4.4,3);d.rotation.y=y*.8}),r}var od=(i,t,e,n,s,r=0,a=0,o=0)=>{let l=new Jt.Group;for(let c=0;c<9;c++){let h=c/9*Math.PI*2,u=X(l,"#fffdf7",Math.cos(h)*7,Math.sin(h)*7,0,5.6,2.9,1.4);u.rotation.z=h}return X(l,"#e9b23a",0,0,1.4,4,4,2.4),l.position.set(t,e,n),l.scale.setScalar(s),l.rotation.set(a,o,r),i.add(l),l},zx=(i,t,e)=>{let n=Ve(t);[-1,1].forEach(s=>{let r=X(i,n,s*11.5,-32,29.5,11,7.6,4);r.rotation.z=s*.24}),X(i,e,0,-32,33,4.6,4.6,3.4)},kx={sprout(i){ve(i,"#5f8a45",[[0,38,2],[-1,46,2],[1,54,2]],1.7),[[-1,.5],[1,.62]].forEach(([t,e])=>{let n=X(i,"#7fb05a",t*10,58+(t>0?2:0),2,11,5.4,2.6);n.rotation.z=t*e})},daisy(i){od(i,26,33,20,1.25,0,-.5,.55)},crown(i){for(let t=0;t<7;t++){let e=(t-3)*.34;od(i,Math.sin(e)*37,33+Math.cos(e)*7.5-Math.abs(t-3)*1.5,Math.cos(e)*20+2,.88,t,-.55,e)}},bow2(i){zx(i,"#5b8fc4","#3f6f9f")},bow(i){let t=Ve("#d9596e");[-1,1].forEach(e=>{let n=X(i,t,e*11.5,-32,29.5,11,7.6,4);n.rotation.z=e*.24}),X(i,"#b53e55",0,-32,33,4.6,4.6,3.4)},badge(i){let t=new Jt.Shape;for(let n=0;n<10;n++){let s=n%2?4.4:9.4,r=n/10*Math.PI*2+Math.PI/2;t[n?"lineTo":"moveTo"](Math.cos(r)*s,Math.sin(r)*s)}let e=oi(i,Ve("#efb735",{metalness:.35,roughness:.3,sheen:0}),t,1.6,-20,-60,26,1.4);e.rotation.y=-.6},goggles(i){ld(i,18,11,33)},goggles2(i){ld(i,22,36,20)}},ld=(i,t,e,n)=>{let s=un("#56718a");[-1,1].forEach(r=>{let a=Ue(new Jt.TorusGeometry(12.6,2.5,20,64),s,r*(t-1),e,n+5,i);a.rotation.y=r*.3;let o=X(i,new Jt.MeshPhysicalMaterial({color:"#cfeaf0",transparent:!0,opacity:.3,roughness:.05}),r*(t-1),e,n+4.5,12,12,2.4);o.rotation.y=r*.3;let l=Rn(i,new Jt.MeshBasicMaterial({color:"#fff",transparent:!0,opacity:.8}),r*(t-1)-4,e+5,n+8,1.1,4);l.rotation.z=-.7,ve(i,s,[[r*(t+10),e,n+2],[r*(t+22),e+1,n-14],[r*(t+25),e+2,n-32]],2)}),ve(i,s,[[-6,e+1,n+7],[0,e+3,n+8],[6,e+1,n+7]],2)},Gx={matcha:["#8db56b","#7aa45b"],strawberry:["#efb0bf","#e39bae"],blueberry:["#7fae93","#6d9c82"],taro:["#7c8fb0","#6c7e9f"],espresso:["#e0913f","#cd7a32"],snow:["#f1f7f9","#d8e6ea"]},ps="#c9705f",Hh="#6f9aae",Wh="#fbf1dd",$i=(i,t,e,n,s=22,r=26,a="#ffe2a0")=>{H(i,"#fffaf0",t,e,n,s,r,5,3),H(i,Ve(a,{emissive:a,emissiveIntensity:.16,roughness:.3}),t,e+3.4,n+1.6,s-7,r-7,4,2),H(i,"#fffaf0",t,e+2,n+2.6,2.2,r-4,3,1),H(i,"#fffaf0",t,e+r/2-1,n+2.6,s-4,2.2,3,1)},Fi=(i,t,e,n,s,r)=>{H(i,"#fffaf0",t,0,e-1,n+8,s+6,5,4),H(i,r,t,0,e+1,n,s,5,3),X(i,un("#f0c04a"),t+n/2-5,s*.48,e+4.6,1.9)},Jn=(i,...t)=>t.forEach(([e,n,s])=>{X(i,"#86ad66",e,7*s,n,12*s,9*s,10*s),X(i,"#93ba72",e+8*s,5*s,n+3,8*s,7*s,8*s)}),ac=(i,t,e,n,s,r,a=0,o=0)=>oi(i,t,lc([[-e/2,0],[e/2,0],[0,n]]),s,o,r,a-s/2,4),$n={hospital(i){H(i,"#f3e8d4",-86,0,0,82,122,74,7),H(i,"#f3e8d4",88,0,0,82,122,74,7),H(i,ps,-86,120,0,92,13,84,6),H(i,ps,88,120,0,92,13,84,6),H(i,Wh,0,0,6,120,186,88,8),H(i,ps,0,184,6,132,15,100,7);let t=xt(i,"#fffdf6",0,0,0,31,31,12);t.rotation.x=Math.PI/2,t.position.set(0,226,22),oi(i,"#dd6a62",Fa(1.75),5,0,224,28,2),xt(i,"#fffaf0",0,196,22,9,14,10),[-104,-68,70,106].forEach(e=>[24,74].forEach(n=>$i(i,e,n,37))),[-38,0,38].forEach(e=>$i(i,e,142,50)),Ir(i,"HOSPITAL",0,104,52,92,19,"#5f8352"),H(i,"#fffaf0",0,0,49,72,74,6,5),H(i,Ve("#a9d4dc",{roughness:.12,sheen:0}),-16,0,51,30,66,5,2),H(i,Ve("#a9d4dc",{roughness:.12,sheen:0}),16,0,51,30,66,5,2),H(i,ps,0,76,64,88,9,34,4),[-38,38].forEach(e=>xt(i,"#fffaf0",e,0,76,3.4,3.4,78)),Jn(i,[-112,46,1],[-72,48,.9],[74,48,.9],[112,46,1])},school(i){H(i,"#f5ead4",0,0,-8,226,82,74,7),H(i,Hh,0,80,-8,238,13,84,6),H(i,Wh,0,0,6,120,104,86,5),ac(i,Hh,138,44,84,106,8),X(i,"#e9b23a",0,150,0,33,33,33),xt(i,"#fffaf0",0,140,0,35,35,8),xt(i,"#a07c57",0,178,0,2,2,40);let t=H(i,"#dd6a62",17,200,0,32,18,3,1.4);t.rotation.y=-.15;let e=xt(i,"#fffaf0",0,0,0,10,10,4);e.rotation.x=Math.PI/2,e.position.set(0,122,56),oi(i,"#dd6a62",Fa(.6),2,0,121.5,57,.8),[-46,-23,23,46].forEach(n=>{xt(i,"#fffaf0",n,8,56,5,5.6,84),H(i,"#fffaf0",n,0,56,17,8,17,2),H(i,"#fffaf0",n,90,56,16,7,16,2)}),H(i,"#e8dcc2",0,-2,62,128,8,30,3),Fi(i,0,48,26,56,"#6f8f5c"),Ir(i,"MED SCHOOL",0,92,64,104,16,"#5f8352"),[-94,-72,72,94].forEach(n=>$i(i,n,28,29,19,30)),Jn(i,[-104,38,.9],[-78,40,.8],[80,40,.8],[104,38,.9])},center(i){H(i,"#f3e6cc",0,0,-4,206,76,72,7),H(i,ps,0,74,-4,218,13,82,6),H(i,Wh,0,0,8,74,152,72,7);let t=Ue(new Jt.ConeGeometry(62,48,4),ps,0,178,8,i);t.rotation.y=Math.PI/4,X(i,un("#f0c04a"),0,205,8,4.5);let e=xt(i,"#fffdf6",0,0,0,23,23,8);e.rotation.x=Math.PI/2,e.position.set(0,122,45);let n=Ue(new Jt.TorusGeometry(23,3,16,64),"#a07c57",0,122,49,i);Rn(i,"#4a3a2c",0,128,51,1.6,11);let s=Rn(i,"#4a3a2c",5,120,51,1.6,8);s.rotation.z=1.2,Ir(i,"TEST",0,68,46,50,17,"#5f8352"),Fi(i,0,46,28,50,"#6f8f5c"),[-82,-54,54,82].forEach(r=>$i(i,r,24,32,21,30)),Jn(i,[-84,42,.9],[-54,44,.7],[60,44,.8],[88,42,.9])},library(i){H(i,"#f7ecd6",0,0,0,186,98,82,8),H(i,"#e6d6b6",0,0,2,192,12,86,4),[-1,1].forEach(t=>{let e=n=>{let s=new Jt.Shape;return s.moveTo(0,0),s.quadraticCurveTo(t*48,38+n,t*114,16+n),s.lineTo(t*114,6+n),s.quadraticCurveTo(t*48,24+n,0,-12),s};oi(i,ps,e(0),100,0,104,-50,2),oi(i,"#fffaf0",e(6),90,0,110,-45,2)}),H(i,ps,0,96,0,12,22,104,4),[-80,-36,36,80].forEach(t=>{xt(i,"#fffaf0",t,6,46,5.4,6,82),H(i,"#fffaf0",t,86,46,17,7,15,2)}),Fi(i,0,42,34,56,"#6f8f5c"),[-58,58].forEach(t=>{H(i,"#fffaf0",t,24,41,34,44,5,3),H(i,"#ffe2a0",t,28,43,27,36,4,2),["#7fa3bd","#cb8468","#86ad66","#a48bbb"].forEach((e,n)=>H(i,e,t-9+n*6,28,45,5,26-n%2*5,3,1))}),Jn(i,[-92,54,.8],[92,54,.8])},lab(i){H(i,"#eef1ec",0,0,0,164,88,78,8),H(i,Hh,0,86,0,178,14,90,7);let t=[[0,0],[44,0],[49,5],[46,12],[16,56],[14,64],[14,88],[17,90]].map(n=>new Jt.Vector2(...n)),e=Ue(new Jt.LatheGeometry(t,64),new Jt.MeshPhysicalMaterial({color:"#eefaf8",transparent:!0,opacity:.34,roughness:.06,side:Jt.DoubleSide}),0,100,0,i);e.castShadow=!1,Ue(new Jt.LatheGeometry([[0,1],[42,1],[46,5],[43,12],[27,36],[0,36]].map(n=>new Jt.Vector2(...n)),64),Ve("#66b9a6",{roughness:.2}),0,100,0,i),[[-12,18,42],[8,26,34],[16,12,42]].forEach(([n,s,r])=>X(i,un("#bfe8dd"),n,100+s,r*.75,3.6)),Ue(new Jt.TorusGeometry(16,3,14,48),"#f4fbfa",0,190,0,i).rotation.x=Math.PI/2,[[4,204,7],[-7,216,5],[6,226,4]].forEach(([n,s,r])=>X(i,new Jt.MeshPhysicalMaterial({color:"#fff",transparent:!0,opacity:.75}),n,s,0,r)),Fi(i,0,40,34,56,"#6f97b3"),[-54,54].forEach(n=>$i(i,n,26,39,32,34)),Jn(i,[-80,48,.8],[78,48,.8])},clinic(i){H(i,"#fbeee0",0,0,0,140,86,76,8),ac(i,"#dc8b7f",176,60,92,86);let t=xt(i,"#fffdf6",0,0,0,19,19,6);t.rotation.x=Math.PI/2,t.position.set(0,108,50),oi(i,"#dd6a62",Fa(1),3,0,107,53,1),Fi(i,0,39,34,54,"#6f97b3"),[-46,46].forEach(e=>$i(i,e,28,38,28,32)),Jn(i,[-64,46,.8],[64,46,.8])},cafe(i){H(i,"#f8e5c8",0,0,0,108,78,72,8),H(i,"#8a6248",0,76,0,120,12,82,5);for(let n=0;n<6;n++){let s=H(i,n%2?"#fffaf0":"#dd6a62",-45+n*18,50,48,18,5,30,2);s.rotation.x=.42,X(i,n%2?"#fffaf0":"#dd6a62",-45+n*18,46,61,9,6,4)}H(i,"#fffaf0",-20,14,37,52,32,5,3),H(i,Ve("#bfe3e8",{roughness:.1}),-20,17,39,45,26,4,2),Fi(i,32,37,24,46,"#8a6248");let t=new Jt.Group;xt(t,un("#fffdf6"),0,0,0,16,12,24),xt(t,"#6b4630",0,22,0,13.5,13.5,2.4);let e=Ue(new Jt.TorusGeometry(7,2.6,14,40),un("#fffdf6"),18,12,0,t);t.position.set(0,88,8),i.add(t),Jn(i,[-52,44,.7])},house(i){cd(i,"#cb6b5c","#6f97b3")},house2(i){cd(i,"#6f9aae","#c98a50")},lamp(i){xt(i,"#6e6258",0,0,0,8,10,6),xt(i,"#6e6258",0,4,0,2.8,3.4,76),xt(i,Ve("#ffe9ae",{emissive:"#ffd873",emissiveIntensity:.55}),0,80,0,12,8,24,6),Ue(new Jt.ConeGeometry(18,14,6),"#6e6258",0,111,0,i),X(i,"#6e6258",0,119,0,2.6)},bench(i){[[18,-4],[18,4],[18,12]].forEach(([t,e])=>H(i,"#c08e5e",0,t,e,82,4,7,1.6)),[[28,-10],[37,-12]].forEach(([t,e])=>H(i,"#c08e5e",0,t,e,82,7,4,1.6)),[-32,32].forEach(t=>{H(i,"#6e6258",t,0,10,5,20,5,1.5),H(i,"#6e6258",t,0,-9,5,44,5,1.5)})},flowers(i){let t=X(i,"#8a6248",0,0,0,52,7,22);for(let e=0;e<13;e++){let n=-40+e*6.6,s=(e%3-1)*10,r=16+e*7%5*2.6,a=["#dd6a62","#f0b93c","#a48bbb","#ee9fae","#fffaf0"][e%5];xt(i,"#6d9a4f",n,4,s,1.1,1.1,r);for(let o=0;o<5;o++){let l=o/5*Math.PI*2;X(i,a,n+Math.cos(l)*4,r+7+Math.sin(l)*4,s+1,3.3,3.3,2.2)}X(i,e%5===1?"#c9782c":"#f0b93c",n,r+7,s+3,2.4,2.4,1.8),X(i,"#86ad66",n+3,6,s+2,4,5,3)}},fountain(i){xt(i,"#d8cbb0",0,0,0,58,60,14),xt(i,Ve("#8fcbdc",{roughness:.08,sheen:0}),0,13,0,51,51,2),Ue(new Jt.TorusGeometry(54,5,16,72),"#e8dcc4",0,14,0,i).rotation.x=Math.PI/2,xt(i,"#e8dcc4",0,12,0,6,10,34),xt(i,"#e8dcc4",0,44,0,27,10,9),xt(i,Ve("#8fcbdc",{roughness:.08,sheen:0}),0,52,0,23,23,1.4);let t=new Jt.MeshPhysicalMaterial({color:"#c8ecf4",transparent:!0,opacity:.75,roughness:.05});for(let e=0;e<8;e++){let n=e/8*Math.PI*2,s=[0,.3,.6,1].map(r=>[Math.cos(n)*24*r,54+(r<.5?r*50:24-(r-.5)*70),Math.sin(n)*24*r]);ve(i,t,s,1.7)}X(i,t,0,76,0,5,8,5)},ambulance(i){H(i,"#fffdf6",-24,12,0,92,62,52,8),H(i,"#fffdf6",42,12,0,46,34,50,8);let t=H(i,Ve("#a9d4dc",{roughness:.1,sheen:0}),30,40,0,36,27,47,8);H(i,"#fffdf6",22,62,0,32,7,48,3),H(i,"#dd6a62",-2,28,0,136,9,53,2),H(i,"#dd6a62",16,74,0,16,8,30,3);let e=xt(i,"#fffdf6",0,0,0,13,13,3);e.rotation.x=Math.PI/2,e.position.set(-32,55,27),oi(i,"#dd6a62",Fa(.72),2,-32,54,28.5,.8),[-46,36].forEach(n=>[-24,24].forEach(s=>{let r=xt(i,"#4a4440",0,0,0,13,13,10);r.rotation.x=Math.PI/2,r.position.set(n,13,s);let a=xt(i,"#d5d9d8",0,0,0,6,6,11.5);a.rotation.x=Math.PI/2,a.position.set(n,13,s)})),X(i,Ve("#ffe9ae",{emissive:"#ffd873",emissiveIntensity:.5}),65,26,17,3,5,5)},helix(i){xt(i,"#d8cbb0",0,0,0,32,36,9);let t,e;for(let n=0;n<26;n++){let s=n*.34,r=20+n*7.2,a=Math.cos(s)*24,o=Math.sin(s)*24;if(X(i,un("#9a7fba"),a,r,o,6.6),X(i,un("#dd8296"),-a,r,-o,6.6),n%2===0){let l=Rn(i,["#f0b93c","#7fa3bd","#86ad66","#dd8296"][n/2%4],0,r,0,2.5,42);l.rotation.set(0,0,Math.PI/2),l.rotation.order="YXZ",l.rotation.y=-s}}},atom(i){xt(i,"#d8cbb0",0,0,0,28,32,9),xt(i,"#b5a688",0,8,0,5,6,44),[0,1,2].forEach(t=>{let e=Ue(new Jt.TorusGeometry(48,2.6,16,96),un("#7894a6"),0,102,0,i);e.rotation.set(1.25,0,0);let n=new Jt.Group;n.position.set(0,102,0),e.position.set(0,0,0),n.add(e),n.rotation.z=t*Math.PI/3,X(n,un("#f0b93c"),46,14*(t-1),0,6),i.add(n)}),[[0,0,8],[8,6,2],[-8,5,3],[0,-8,4],[3,9,-3]].forEach(([t,e,n],s)=>X(i,un(s%2?"#7fa3bd":"#dd6a62"),t,102+e,n,9))},brain(i){ve(i,"#94694a",[[0,0,0],[2,26,0],[-1,52,0],[0,76,0]],9),ve(i,"#94694a",[[0,46,0],[18,66,2],[30,84,4]],4.6);let t=[];for(let e=0;e<54;e++){let n=1-e/53*2,s=Math.sqrt(1-n*n),r=e*2.39996,a=Math.cos(r)*s,o=Math.sin(r)*s;X(i,e%2?"#eeb0b8":"#e8a3ad",a*50+(a>0?3:-3),124+n*39,o*38,14.5,12.5,13)}},mail(i){xt(i,"#94694a",0,0,0,4,4.6,42);let t=H(i,"#d5826a",0,40,0,30,18,44,3),e=xt(i,"#d5826a",0,0,0,15,15,44);e.rotation.x=Math.PI/2,e.position.set(0,58,0),H(i,"#f0b93c",17,56,8,3,16,4,1),H(i,"#fffaf0",0,48,22,20,3,1.5,.5)}},cd=(i,t,e)=>{H(i,"#fcf0da",0,0,0,92,56,68,7),ac(i,t,118,48,80,56),H(i,"#cfa98a",26,82,-12,14,34,14,3),Fi(i,0,35,24,42,e),[-29,29].forEach(s=>$i(i,s,22,34,20,22,"#bfe3e8"));let n=xt(i,"#bfe3e8",0,0,0,7,7,5);n.rotation.x=Math.PI/2,n.position.set(0,74,41),Ue(new Jt.TorusGeometry(7.6,2,14,40),"#fffaf0",0,74,43.5,i),Jn(i,[-44,42,.7],[42,42,.7])};Object.entries(Gx).forEach(([i,[t,e]])=>{$n["tree-"+i]=n=>{ve(n,"#94694a",[[0,0,0],[2,24,0],[-1,52,0],[0,84,0]],8),[[0,122,0,42,e],[-28,96,8,31,t],[29,98,6,32,t],[0,98,24,32,t],[-15,124,14,30,t],[17,126,12,29,t],[0,146,0,29,t],[0,100,-20,34,e]].forEach(([s,r,a,o,l])=>X(n,l,s,r,a,o,o*.94,o)),i==="matcha"&&[[-24,104,34],[24,96,34],[4,132,40]].forEach(([s,r,a])=>X(n,un("#dd6a62"),s,r,a,5.4))},$n["bush-"+i]=n=>{[[0,14,0,20],[-19,9,4,15],[20,9,4,15],[8,20,6,13],[-9,19,6,13]].forEach(([s,r,a,o],l)=>X(n,l%2?t:e,s,r,a,o,o*.9,o))}});$n.cloud=i=>{[[-52,0,0,26],[-20,16,4,36],[20,22,-2,40],[56,4,0,29],[0,-2,14,32],[34,-6,12,27],[-34,-8,12,24]].forEach(([t,e,n,s])=>X(i,"#ffffff",t,e,n,s,s*.8,s))};$n.desk=i=>{let t="#d3a06c",e="#b9824f";H(i,t,0,0,0,300,11,104,5),[-132,132].forEach(a=>H(i,e,a,-92,34,15,94,15,4)),H(i,e,0,-34,30,262,34,8,3),X(i,un("#f0c04a"),0,-17,36,4.4);let n=new Jt.Group;[-1,1].forEach(a=>{let o=H(n,"#6f8fa3",a*24,0,0,49,2.4,60,1.2),l=H(n,"#fffaf0",a*23.4,2,0,45,3.4,55,1.4);for(let c=0;c<6;c++)H(n,"#c9bfa4",a*23.4-(c%3===2?5:0),5.3,-19+c*7.6,a<0||c<3?34-(c%3===2?10:0):.1,.5,1.2,.2)}),n.position.set(0,11,20),i.add(n),[["#d5826a",0,46,60],["#86ad66",-.12,42,56],["#e9b23a",.1,38,52]].forEach(([a,o,l,c],h)=>{let u=new Jt.Group;H(u,a,0,0,0,l,10,c*.72,2),H(u,"#fffaf0",2.4,1.6,1.4,l-3,6.8,c*.72-1,1),u.rotation.y=o,u.position.set(-110,11+h*10,-8),i.add(u)});let s=new Jt.Group;xt(s,un("#fffdf6"),0,0,0,12,10,22),xt(s,"#6b4630",0,21,0,10.4,10.4,1.4),Ue(new Jt.TorusGeometry(6.4,2.2,14,40),un("#fffdf6"),13,11,0,s),oi(s,"#dd6a62",Fa(.5),1,0,11,10.8,.6),s.position.set(82,11,22),i.add(s),xt(i,"#5f7f6a",118,11,-20,15,17,5),ve(i,"#5f7f6a",[[118,14,-20],[124,48,-24],[112,84,-20],[96,96,-10]],2.8);let r=Ue(new Jt.ConeGeometry(20,24,48,1,!0),Ve("#5f7f6a",{side:Jt.DoubleSide}),90,92,-6,i);r.rotation.z=-.5,r.rotation.x=.25,X(i,Ve("#ffe9ae",{emissive:"#ffd873",emissiveIntensity:1}),86,86,-4,8)};var Vx=(i,t)=>{let[e,n,s]=cc[i];if(i==="bunny"&&X(t,"#fffaf4",0,-72,-33,10,10,9),i==="bear"&&X(t,e,0,-72,-32,7,7,6),i==="cat"&&ve(t,e,[[0,-74,-28],[4,-76,-42],[10,-66,-52],[12,-50,-52],[8,-40,-50]],4.6),i==="fox"){let r=X(t,e,5,-62,-44,12,22,12);r.rotation.x=-.75,r.rotation.z=-.2;let a=X(t,n,8,-47,-58,8,11,8.5);a.rotation.x=-.75}if(i==="capy"&&X(t,e,0,-74,-31,5,5,4),i==="penguin"&&X(t,e,0,-78,-27,8,4,9),i==="panda")for(let r=0;r<6;r++)X(t,r===5?s:r%2?n:e,4+r*1.5,-74+r*6.5-(r>3?2:0),-34-r*4.4,11.5,9,10);if(i==="axo")for(let r=0;r<5;r++)X(t,e,0,-74+r*3,-30-r*7,5-r*.6,11-r*1.2,7)};function Hx(i,t){let[e,n]=cc[i],s=new Jt.Group,r=d=>{d(-1),d(1)},a=xd,o=t!=null,l=o?t*Math.PI*2:0,c=o?Math.sin(l):0,h=o?Math.abs(Math.cos(l))*3.4:0,u=new Jt.Group;X(u,e,0,-54,0,29,29,24),X(u,n,0,-56,8,19,22,18);let m=[[23,-24],[28,-32],[32,-46],[34.5,-62],[35.5,-77]].map(([d,p])=>new Jt.Vector2(d,p)),f=Ue(new Jt.LatheGeometry(new Jt.SplineCurve(m).getPoints(28).reverse(),80,.36,Math.PI*2-.72),Ve(a,{side:Jt.DoubleSide}),0,0,0,u);f.scale.z=.84,r(d=>{ve(u,a,m.map(v=>[Math.sin(d*.36)*v.x,v.y,Math.cos(.36)*v.x*.84]),1.7);let p=oi(u,"#eef0ec",lc([[0,0],[d*15,3],[d*17,-10],[d*5,-24]]),1.6,d*6,-27,22.6,.9);p.rotation.y=d*.42,p.rotation.x=-.1});let g=H(u,"#eef0ec",19,-71,23.6,12,11,2.4,1.2);if(g.rotation.y=.55,H(u,"#e7e9e4",0,-60,-30.4,24,4.4,2,1.2),i==="axo"){let d=X(u,"#fff6e2",0,-58,9,24,26,20.5);d.scale.y=25,H(u,"#e9d8b4",0,-74,28.4,20,12,2.4,1.2),ve(u,"#fff6e2",[[-17,-26,17],[-15,-38,25],[-12,-46,28]],2.2),ve(u,"#fff6e2",[[17,-26,17],[15,-38,25],[12,-46,28]],2.2),X(u,"#6b8a50",-9,-52,29.6,4,4,1.6)}else{let d=un("#35473c");ve(u,d,[[-21,-25,12],[-21,-34,22.5],[-13,-49,27.8],[0,-55,29],[13,-49,27.8],[21,-34,22.5],[21,-25,12]],2),ve(u,d,[[-21,-25,12],[-20,-22,-6],[-10,-22,-20],[0,-23,-23],[10,-22,-20],[20,-22,-6],[21,-25,12]],2),ve(u,d,[[0,-55,29],[0,-61,29.4],[0,-66,29.6]],2);let p=xt(u,Ve("#c9ced0",{metalness:.75,roughness:.28,sheen:0}),0,0,0,7.4,7.4,4.2);p.rotation.x=Math.PI/2,p.position.set(0,-71,29.6)}r(d=>{let p=new Jt.Group;p.position.set(d*30,-37,2),Rn(p,a,d*6,-12,1,8,16,0,0,d*.36),X(p,e,d*11,-26,3,8,8,8),p.rotation.x=d*c*.75,u.add(p)}),Vx(i,u);let y=Yh(i,"ok");return y.rotation.z=c*.035,u.add(y),u.position.y=h,s.add(u),r(d=>{let p=-d*c,v=o?Math.max(0,d*-Math.cos(l))*8:0,E=X(s,e,d*16,-82+v,5+p*17,13,8,16);E.rotation.x=v*.05,X(s,n,d*16,-83+v,15.5+p*17,8,5,7)}),s}var yd=i=>t=>{[-48,48].forEach(n=>xt(t,"#94694a",n,0,0,4,5,92)),H(t,"#b9824f",0,30,0,112,60,8,4),H(t,"#e8cfa2",0,35,3,100,50,5,3);let e=H(t,"#c9705f",0,92,2,128,9,26,4);for(let n=0;n<i;n++){let s=i<4,r=["#fffaf0","#f6d98a","#cfe3e4","#f6c9c4","#dfe9c6","#fffaf0"][n],a=s?(n-(i-1)/2)*32:(n%3-1)*32,o=s?[46,50,44][n]:n<3?61:38,l=s?26:25,c=s?27:19,h=[.06,-.08,.05,-.05,.07,-.06][n],u=H(t,r,a,o,6,l,c,1.6,.7);u.rotation.z=h,X(t,"#dd6a62",a,o+c-3.5,8,2.4);for(let m=0;m<(s?3:2);m++){let f=H(t,"#b9a988",a-2,o+5+m*5,7.6,l-10-(m?0:6),1.4,.6,.2);f.rotation.z=h}}Jn(t,[-60,6,.7],[58,8,.7])};$n.board=yd(3);for(let i=0;i<7;i++)$n["board"+i]=yd(i);$n.rock=i=>{[[0,12,0,26,17,18],[24,7,6,14,10,12],[-22,7,8,13,9,11]].forEach(([t,e,n,s,r,a])=>X(i,"#c3bfb2",t,e,n,s,r,a)),X(i,"#9db981",-4,26,-2,17,5,11)};$n.bridge=i=>{for(let t=0;t<13;t++){let e=(t-6)/6,n=H(i,t%2?"#c99a66":"#bd8d5a",e*108,22*(1-e*e)-2,0,17,6,96,2);n.rotation.z=-e*.36}[-1,1].forEach(t=>{let e=[];for(let n=0;n<=12;n++){let s=(n-6)/6;e.push([s*112,22*(1-s*s)+30,t*46])}ve(i,"#a97848",e,4),[-1,-.5,0,.5,1].forEach(n=>{xt(i,"#a97848",n*110,22*(1-n*n)-4,t*46,4,4.6,38),X(i,"#d9ae7a",n*110,22*(1-n*n)+37,t*46,5.4)})})};$n.plant=i=>{xt(i,un("#fffaf0"),0,0,0,27,20,36),xt(i,"#6b4630",0,35.4,0,24,24,2);for(let t=0;t<11;t++){let e=t*2.4;X(i,t%2?"#7fae62":"#6c9a52",Math.cos(e)*15,58+t%4*9,Math.sin(e)*11,9,27,4).rotation.set(Math.sin(e)*.5,e,-Math.cos(e)*.75)}};$n.post=i=>{xt(i,"#94694a",0,0,0,4.6,5.6,128),X(i,"#d9ae7a",0,130,0,6.5);let t=oi(i,"#e2685c",lc([[0,0],[58,-15],[0,-34]]),3,4,122,-1,1.6);X(i,"#c3bfb2",-9,5,5,12,8,10),X(i,"#c3bfb2",9,4,7,10,7,9)};var Di=(i,t,e)=>({c:i,d:t,k:e}),Ni=(i,t,e,n,s=1,r=14)=>{let a="#2f2624";[-1,1].forEach(o=>{n==="sleep"?ve(i,a,[[o*r-6*s,t+1,e],[o*r,t-3*s,e+1],[o*r+6*s,t+1,e]],1.5):(X(i,a,o*r,t,e,5*s,6.8*s,3),X(i,"#fffdf8",o*r+1.6*s,t+2.6*s,e+2.6,1.7*s,2*s,1)),X(i,"#f08d8d",o*(r+10*s),t-9*s,e-3,5*s,3*s,2)}),ve(i,a,[[-6*s,t-9*s,e+1],[-3*s,t-12*s,e+2],[0,t-9.5*s,e+2],[3*s,t-12*s,e+2],[6*s,t-9*s,e+1]],1.4)},oc={mitch:Di("#ee8f5c","#b9482f",(i,t)=>{X(i,"#ee8f5c",0,-6,0,54,38,32);let e=[];for(let n=0;n<=12;n++)e.push([-33+n*5.5,15+(n%2?6:-4),30-(n%2?6:0)-((n-6)/6)**2*8]);ve(i,"#b9482f",e,2.8),Ni(i,-9,31,t)}),rudy:Di("#dc4f4f","#a83238",(i,t)=>{X(i,"#dc4f4f",0,-4,0,52,48,21),X(i,"#c23c42",0,-4,9,33,30,15),Ni(i,0,24,t)}),sal:Di("#f2c14e","#d99a2b",(i,t)=>{X(i,"#f2c14e",0,0,0,46,44,40),X(i,"#fbe6a6",-15,26,23,9,6,4),Ni(i,-2,39,t)}),sid:Di("#b8505e","#8a3443",(i,t)=>{let e="#b8505e";for(let n=0;n<=8;n++){let s=(n-4)/4*1.35;X(i,e,Math.cos(s)*-34+22,Math.sin(s)*30-3,0,31,29,29)}[[34,6,"#e8c15a"],[36,-3,"#6f9ed0"],[34,-12,"#e06a6a"]].forEach(([n,s,r],a)=>ve(i,r,[[14,s,4],[n,s+(a-1)*-3,6],[n+14,s+(a-1)*-8,6]],3.4)),Ni(i,-4,27,t,1,13)}),penny:Di("#fff8ec","#e2647c",(i,t)=>{let e="#e2647c",n="#fff8ec";X(i,n,0,-22,0,37,32,35),xt(i,n,0,-24,0,37,37,28),X(i,e,0,24,0,37.6,34,35.6),xt(i,e,0,2,0,37.6,37.6,24),X(i,"#f7a6b6",-15,38,24,7,9,4),Ni(i,-8,36,t)}),eli:Di("#8fc46b","#5f9a48",(i,t)=>{let e="#8fc46b";X(i,e,-22,-6,0,34,34,32),X(i,e,22,-6,0,34,34,32);let n=xt(i,e,0,0,0,33.5,33.5,44);n.rotation.z=Math.PI/2,n.position.set(0,-6,0);for(let s=0;s<9;s++){let r=-44+s*11,a=Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(r)-22)/34)**2))*33;ve(i,"#5f9a48",[[r,a-8,0],[r+(s%2?3:-3),a+3,0],[r,a+10,0]],1.7)}ve(i,"#5f9a48",[[48,-10,-8],[62,-2,-14],[70,-14,-18],[82,-4,-22],[90,-14,-26]],2.4),Ni(i,-7,32,t)}),pip:Di("#f6e2b4","#dcb366",(i,t)=>{let e="#f6e2b4";X(i,e,0,-5,0,43,37,30);for(let s=0;s<9;s++){let r=s/9*6.283+.3,a=Math.cos(r),o=Math.sin(r);if(o<-.75)continue;let l=Rn(i,e,a*41,-5+o*36,-2,6.5,13);l.rotation.z=r-Math.PI/2,X(i,"#dcb366",a*52,-5+o*47,-2,5.5,5.5,5.5)}let n=new Jt.Group;H(n,"#e39a78",0,-5.5,0,31,11,3,2.6),H(n,"#f7c9ab",0,-4.5,1,11,9,3,1.5),n.position.set(13,20,25),n.rotation.set(-.5,.25,-.35),i.add(n),Ni(i,-9,28.5,t)}),phoebe:Di("#5fb0a8","#3c7f86",(i,t)=>{let e="#5fb0a8",n=new Jt.Group,s=Ue(new Jt.ConeGeometry(45,34,6),"#7cc7bb",0,33,0,n),r=xt(n,e,0,-20,0,45,45,36,6),a=Ue(new Jt.ConeGeometry(45,24,6),"#4b988f",0,-32,0,n);a.rotation.x=Math.PI,n.rotation.y=Math.PI/6,i.add(n),X(i,"#f2c14e",0,52,0,5.5,5.5,5.5),H(i,"#3c7f86",0,-50,0,26,7,26,3),Ni(i,2,40,t)}),gary:Di("#eae6f6","#8f86c9",(i,t)=>{let e="#eae6f6";X(i,e,0,-2,0,42,41,38);for(let n=0;n<22;n++){let s=1-(n+.5)/11,r=Math.sqrt(1-s*s),a=n*2.4,o=Math.cos(a)*r,l=Math.sin(a)*r;l>.55&&s<.5||X(i,e,o*41,s*40-2,l*37,10,10,10)}[[-12,25],[4,30],[17,23]].forEach(([n,s])=>X(i,"#9d94d6",n,s,30,10,8,6)),Ni(i,-6,37,t)}),nora:Di("#b592d8","#7f5bb0",(i,t)=>{let e="#b592d8",n="#9a75c4";X(i,e,0,-6,0,42,40,36),[[-52,40,-.2],[-26,60,.2],[2,66,0],[30,58,-.2],[54,38,.2]].forEach(([s,r])=>{ve(i,e,[[s*.45,22,0],[s*.8,r*.72,0],[s,r,0]],4),ve(i,e,[[s*.85,r*.8,0],[s*.85+(s>0?-9:9),r+4,3]],2.6),X(i,n,s,r,0,6,6,6),X(i,n,s*.85+(s>0?-9:9),r+5,3,4.4,4.4,4.4)}),ve(i,e,[[30,-24,-14],[52,-40,-20],[72,-34,-24],[92,-46,-26]],3),[[50,-39,-20],[70,-35,-24]].forEach(([s,r,a])=>X(i,"#fbe6a6",s,r,a,8.5,6.5,6.5)),Ni(i,-8,35,t)})};Object.assign($n,{store(i){H(i,"#f8ecd2",0,0,0,150,86,76,8),H(i,"#5f8352",0,84,0,164,13,88,6),ac(i,"#6f9660",150,40,76,96,0),H(i,"#f8ecd2",0,96,36,60,34,8,6),Ir(i,"STORE",0,99,42,48,17,"#c9705f");for(let e=0;e<8;e++){let n=H(i,e%2?"#fffaf0":"#86ad66",-63+e*18,54,54,18,5,34,2);n.rotation.x=.42,X(i,e%2?"#fffaf0":"#86ad66",-63+e*18,49,69,9,6,4)}H(i,"#fffaf0",-30,14,38,66,36,5,3),H(i,Ve("#ffe2a0",{emissive:"#ffe2a0",emissiveIntensity:.16}),-30,17,40,59,30,4,2),H(i,"#c08e5e",-30,17,43,59,3,6,1),[["#dd6a62",-50],["#7fa3bd",-38],["#f0b93c",-25],["#a48bbb",-12]].forEach(([e,n],s)=>{s%2?X(i,e,n,26,44,6,7,4):H(i,e,n,20,44,9,13,5,2)}),Fi(i,40,39,30,50,"#c98a50"),((e,n,s)=>{H(i,"#c08e5e",e,0,n,26,15,20,2);for(let r=0;r<6;r++)X(i,s,e-8+r%3*8,17,n-4+(r>2?8:0),5,5,5)})(-58,58,"#dd6a62");{let e=Ve("#8fd0d6",{transparent:!0,opacity:.62}),n=Ue(new Jt.BoxGeometry(34,22,20),e,-27,17,60,i);n.castShadow=!1,H(i,"#c08e5e",-27,0,60,38,6,24,2),H(i,"#fffaf0",-27,28,60,37,3,23,1),H(i,"#e9cf93",-27,6,60,32,3,18,1),X(i,"#f6bcc8",-30,16,61,7,5,5),X(i,"#e06f8b",-23,18,61,2.5,2.5,2),X(i,"#e06f8b",-23,14,61,2.5,2.5,2),X(i,"#86ad66",-15,13,58,2.5,7,2.5);for(let[s,r]of[[-36,20],[-20,24],[-38,25]])X(i,"#ffffff",s,r,69,1.5,1.5,1.5)}for(let[e,n]of[[-2,"#f6bcc8"],[12,"#b9d9a0"]])xt(i,"#fffaf0",e,0,64,6.5,6.5,3),xt(i,n,e,3,64,5.4,5.4,.8);xt(i,"#94694a",66,0,50,11,9,18),X(i,"#86ad66",66,26,50,13,13,12),Jn(i,[86,34,.8],[-88,36,.8])},beach(i){let t=xt(i,"#fffaf0",0,0,0,2.6,2.6,118);t.rotation.z=-.1;let e=new Jt.Group;for(let r=0;r<8;r++){let a=r/8*6.283,o=Ue(new Jt.ConeGeometry(62,26,8,1,!1),r%2?"#fffaf0":"#e2685c",0,0,0),l=X(e,r%2?"#fffaf0":"#e2685c",Math.cos(a)*30,-3,Math.sin(a)*30,31,9,15);l.rotation.y=-a,l.rotation.z=0}X(e,"#e2685c",0,5,0,22,8,22),X(e,"#fffaf0",0,13,0,4,4,4),e.position.set(11,116,0),e.rotation.z=-.1,i.add(e),H(i,"#7fb4c9",-6,0,28,46,2.5,84,2);for(let r=0;r<4;r++)H(i,"#fffaf0",-6,1,0+r*19,46.5,2.2,6,1);H(i,"#fffaf0",-6,2,-4,34,9,16,4);let n="#e9cf93";xt(i,n,62,0,30,24,28,13),[[46,18],[78,18],[62,46]].forEach(([r,a])=>{xt(i,n,r,10,a,8,9,20),Ue(new Jt.ConeGeometry(10,13,10),n,r,36,a,i)}),xt(i,n,62,12,28,10,11,26),xt(i,"#a07c57",62,36,28,.9,.9,18),H(i,"#e2685c",68,46,28,12,8,1.2,.5),H(i,"#a9744a",62,0,55,10,11,4,2),X(i,"#f2b8a2",-58,4,40,9,5,8),X(i,"#fffaf0",-70,3,18,6,3.5,5),X(i,"#f0b93c",-52,3,66,5,2,5);let s=X(i,"#fffaf0",-62,13,-12,15,15,15);[["#e2685c",0],["#f0b93c",2.1],["#7fa3bd",4.2]].forEach(([r,a])=>X(i,r,-62+Math.cos(a)*7,15+Math.sin(a)*6,-5,7.5,7,9))},garden(i){let t=new Jt.MeshPhysicalMaterial({color:"#e2f6f0",transparent:!0,opacity:.34,side:Jt.DoubleSide}),e="#fffaf0";H(i,"#d8cbb0",0,0,-14,128,8,70,4);let n=Ue(new Jt.BoxGeometry(116,58,58),t,0,37,-14,i);n.castShadow=!1,oi(i,t,lc([[-60,0],[60,0],[0,42]]),60,0,66,-44,.5);for(let r of[-58,-20,20,58])for(let a of[-43,15])H(i,e,r,8,a,4,58,4,1);for(let r of[-43,15])H(i,e,0,64,r,122,4,4,1),ve(i,e,[[-60,66,r],[0,108,r],[60,66,r]],2.4);H(i,e,0,106,-14,5,5,64,2),H(i,e,0,8,16,30,48,3,2),H(i,"#86ad66",0,11,17,22,40,3,2),[-42,-26,26,42].forEach((r,a)=>{xt(i,"#c98a50",r,8,-4,8,6,11),X(i,"#7fae62",r,27,-4,10,12,10),X(i,["#dd6a62","#f0b93c","#a48bbb","#ee9fae"][a],r+2,36,2,5,5,5)}),[[-46,44,"#dd6a62"],[46,44,"#f0b93c"]].forEach(([r,a,o])=>{H(i,"#a9744a",r,0,a,62,11,26,3),H(i,"#6b4630",r,8,a,56,5,20,2);for(let l=0;l<5;l++){let c=r-22+l*11;X(i,"#86ad66",c,17,a,6,8,6),X(i,o,c,25,a+2,4.6,4.6,4.6)}});let s=xt(i,"#7fa3bd",0,0,58,9,10,15);ve(i,"#7fa3bd",[[8,6,58],[18,12,58],[22,18,58]],2.2),ve(i,"#7fa3bd",[[-8,13,58],[-15,14,58],[-14,4,58],[-9,3,58]],1.6)},observatory(i){xt(i,"#efe6d8",0,0,0,58,62,74),xt(i,"#6f86a8",0,72,0,65,65,8);let t=X(i,"#8aa0c0",0,80,0,58,50,58);H(i,"#39435c",0,96,30,20,34,34,4);let e=new Jt.Group;xt(e,"#fffaf0",0,0,0,11,13,52),xt(e,"#c9a04a",0,48,0,14,14,8),xt(e,"#7fb4c9",0,55,0,11,11,2),e.position.set(0,100,24),e.rotation.x=.75,i.add(e),Fi(i,0,60,28,48,"#6f86a8"),[-38,38].forEach(n=>{let s=new Jt.Group;$i(s,0,0,0,18,24),s.position.set(n,30,47),s.rotation.y=n>0?.7:-.7,i.add(s)});for(let[n,s]of[[-30,104],[34,98],[-12,122]])X(i,Ve("#ffe9ae",{emissive:"#ffd873",emissiveIntensity:.5}),n,s,Math.sqrt(Math.max(0,1-(n/58)**2-((s-80)/50)**2))*58,3,3,2);Jn(i,[-66,34,.9],[66,34,.9]),xt(i,"#94694a",-84,0,40,2,2,30),Ir(i,"STARS",-84,26,41,34,12,"#6f86a8")},plot(i){let t="#d9ae7a";for(let e of[-1,1]){for(let n=0;n<8;n++)H(i,t,e*72,0,-42+n*12,4,24,5,1.5);H(i,t,e*72,12,0,3,4,90,1)}for(let e=0;e<13;e++)H(i,t,-72+e*12,0,-46,5,24,4,1.5),(e<4||e>8)&&H(i,t,-72+e*12,0,46,5,24,4,1.5);H(i,t,0,12,-46,146,4,3,1),H(i,t,-54,12,46,40,4,3,1),H(i,t,54,12,46,40,4,3,1),xt(i,"#94694a",0,0,0,3.4,4,40),H(i,"#fffaf0",0,34,1,58,30,5,3),X(i,"#f0b93c",-14,49,4,7,7,3),H(i,"#c9bfa4",8,50,4,24,3,1,.5),H(i,"#c9bfa4",8,43,4,18,3,1,.5),Jn(i,[-44,-20,.8],[40,-16,.9]),X(i,"#b6a98a",34,3,22,9,6,8)},picnic(i){let t="#e2685c",e="#fff6e6";for(let n=0;n<5;n++)for(let s=0;s<4;s++)H(i,(n+s)%2?t:e,-36+n*18,0,-27+s*18,18.2,2.2,18.2,.6);H(i,"#b9824f",-20,2,-12,30,17,20,4),ve(i,"#8f6040",[[-33,16,-12],[-20,34,-12],[-7,16,-12]],2),xt(i,"#fffaf0",14,2,6,13,11,2.4),X(i,"#e8b766",10,8,4,6,4.4,6),X(i,"#dd6a62",19,8,8,4.6,4.6,4.6),X(i,"#86ad66",14,8,11,4,4,4),xt(i,un("#fffdf6"),32,2,-10,6,5,10),xt(i,"#86ad66",32,11,-10,5,5,1.4)},camp(i){for(let e=0;e<9;e++){let n=e/9*6.283;X(i,"#b9b3a4",Math.cos(n)*21,4,Math.sin(n)*21,7,6,7)}[0,1,2].forEach(e=>{Rn(i,"#8a5a3a",0,7,0,4,28,0,0,Math.PI/2).rotation.set(0,e*1.05,Math.PI/2,"YXZ")});let t=(e,n,s,r)=>Ue(new Jt.ConeGeometry(n,s,9),Ve(e,{emissive:e}),0,r,0,i);t("#f08a3c",13,38,26),t("#ffc94f",8.5,26,22),X(i,Ve("#ffc94f",{emissive:1}),0,13,0,12,8,12);for(let e of[-1,1]){let n=Rn(i,"#a9744a",e*52,8,6,8.5,34,Math.PI/2,0,0);X(i,"#e0b684",e*52,8,31.6,7.6,7.6,1)}},stand(i){H(i,"#c08e5e",0,0,0,86,42,36,5),H(i,"#e0b684",0,42,2,96,6,44,3);for(let t of[-40,40])H(i,"#94694a",t,46,-12,5,58,5,1.5);for(let t=0;t<6;t++){let e=H(i,t%2?"#fffaf0":"#86ad66",-42+t*17,100,2,17,5,52,2);e.rotation.x=.22,X(i,t%2?"#fffaf0":"#86ad66",-42+t*17,94,27,8.5,6,4)}Ir(i,"MATCHA",0,13,19.5,58,15,"#5f8352"),[-28,-12].forEach(t=>{xt(i,un("#fffdf6"),t,48,8,7,5.6,13),xt(i,"#86ad66",t,60,8,6,6,1.4)}),xt(i,"#5f8352",14,48,2,10,10,17),xt(i,"#fffaf0",14,55,2,10.4,10.4,5),xt(i,"#fffaf0",34,48,6,11,11,2),X(i,"#a9c98a",34,54,6,7,4,7)},hammock(i){for(let e of[-1,1])ve(i,"#94694a",[[e*62,0,0],[e*60,42,0],[e*66,84,0]],6),X(i,"#8db56b",e*66,100,0,28,24,26),X(i,"#7aa45b",e*52,92,8,18,15,16);let t=Ve("#7fb4c9",{side:Jt.DoubleSide});for(let e=0;e<9;e++){let n=(e-4)/4,s=20+n*n*26;H(i,e%2?"#fffaf0":"#7fb4c9",n*44,s,0,12,3,34-Math.abs(n)*12,1.4).rotation.z=n*.9}ve(i,"#e8dcc4",[[-48,48,0],[-60,60,0]],1.6),ve(i,"#e8dcc4",[[48,48,0],[60,60,0]],1.6)},cottage(i){xt(i,"#fbeedd",0,0,0,42,45,48);let e=X(i,"#d9705f",0,50,0,62,40,62);[[-26,70,40,9],[14,80,38,8],[36,62,34,7],[-44,58,26,6],[2,62,56,8]].forEach(([n,s,r,a])=>X(i,"#fff6e6",n,s,r,a,a*.8,a*.6)),Fi(i,0,42,24,36,"#6f8f5c"),[-1,1].forEach(n=>{let s=new Jt.Group;$i(s,0,0,0,15,17),s.position.set(n*29,18,32),s.rotation.y=n*.75,i.add(s)}),H(i,"#cfa98a",26,76,-16,11,28,11,3),H(i,"#d9a86a",0,0,58,30,2.4,14,1),Jn(i,[-52,26,.6],[52,26,.6])},lights(i){for(let e of[-1,1])xt(i,"#94694a",e*54,0,0,3,3.6,88);let t=[];for(let e=0;e<=10;e++){let n=e/10*2-1;t.push([n*54,84-(1-n*n)*24,0])}ve(i,"#6e6258",t,1.2),t.slice(1,10).forEach(([e,n],s)=>X(i,Ve(["#ffd873","#ff9f8c","#bfe3a0"][s%3],{emissive:1}),e,n-5,0,5,6.4,5))},books(i){let t=0;[["#cb6f5b",84,14,58,.1],["#7fa3bd",76,16,54,-.12],["#86ad66",80,13,50,.16],["#e9b23a",66,15,48,-.05],["#a48bbb",58,12,44,.2]].forEach(([e,n,s,r,a])=>{let o=new Jt.Group;H(o,e,0,0,0,n,s,r,2.5),H(o,"#fffaf0",3,2.2,2,n-2,s-4.4,r-1,1),o.rotation.y=a,o.position.y=t,i.add(o),t+=s}),xt(i,un("#fffdf6"),6,t,0,12,10,18),xt(i,"#86ad66",6,t+16.5,0,10.5,10.5,1.6)},bones(i){let t="#fffaf0",e="#e9dfca";xt(i,"#a07c57",0,0,0,30,33,8),xt(i,"#a07c57",0,8,-7,2.6,2.6,70),X(i,t,0,132,0,24,23,22),H(i,t,0,104,4,24,13,20,6),[-1,1].forEach(s=>{X(i,"#3b3430",s*9,130,19.5,6.4,7.4,4),X(i,"#3b3430",s*3-0,118,21,1.5,2.4,2),Rn(i,t,s*24,92,0,3.2,16,0,0,1.25*s),Rn(i,t,s*9,24,0,3.6,24),X(i,t,s*9,39,0,5,5,5),X(i,t,s*9,10,4,7,4,10)});for(let s=-2;s<3;s++)H(i,e,s*4,106,14.3,.9,5,1,.3);for(let s=0;s<7;s++)X(i,t,0,46+s*8.5,0,5,4.4,5);for(let s=0;s<4;s++){let r=Ue(new Jt.TorusGeometry(16-s*1.4,2.3,8,24),t,0,88-s*9,3,i);r.rotation.x=Math.PI/2,r.scale.y=.72}let n=X(i,t,0,44,0,17,7,10);Rn(i,t,-33,76,0,3.2,18,0,0,-.15),X(i,t,-35,62,2,5,6,4),Rn(i,t,35,104,2,3.2,18,0,0,-.35),X(i,t,39,120,3,5,6,4)},scope(i){let t="#4f6b7c",e="#f4f1e8";H(i,t,0,0,2,62,9,52,4),ve(i,e,[[0,8,-18],[0,46,-28],[0,92,-12]],8),H(i,t,0,38,6,46,5,34,2),H(i,"#bfe3e8",0,43,8,18,1.4,8,.5),X(i,"#a48bbb",0,45,8,3,1,2);let n=new Jt.Group;xt(n,e,0,0,0,10,10,44),xt(n,t,0,44,0,7,7,20),xt(n,"#2f2a26",0,63,0,8.5,7.5,5),xt(n,t,0,-12,0,6,8,13),xt(n,"#c9a04a",0,-21,0,3.4,5,10),n.position.set(0,74,-1),n.rotation.x=-.28,i.add(n);for(let s of[-1,1]){let r=xt(i,"#2f2a26",0,0,0,8,8,5);r.rotation.z=Math.PI/2,r.position.set(s*11,30,-25)}}});var Wx=new di({vertexColors:!0}),Xx=new di({vertexColors:!0,side:On}),Zh=new di({vertexColors:!0,emissive:"#ffcf70",emissiveIntensity:.12}),qx=new di({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1}),Qe=i=>{i.updateMatrixWorld(!0);let t={a:[],l:[],t:[],d:[]},e=new le,n=[];i.traverse(s=>{if(!s.isMesh)return;if(s.material.map){n.push(s);return}let r=s.geometry.clone();for(let c of Object.keys(r.attributes))/^(position|normal)$/.test(c)||r.deleteAttribute(c);r.index&&(r=r.toNonIndexed()),r.applyMatrix4(s.matrixWorld);let a=r.attributes.position.count,o=new Float32Array(a*3),l=s.material.color;for(let c=0;c<a;c++)o[c*3]=l.r,o[c*3+1]=l.g,o[c*3+2]=l.b;r.setAttribute("color",new Pn(o,3)),t[s.material.transparent?"t":s.material.glow?"l":s.material.side===On?"d":"a"].push(r)});for(let[s,r]of[["a",Wx],["d",Xx],["l",Zh],["t",qx]])if(t[s].length){let a=new rn(ad(t[s]),r);a.castShadow=s!=="t",a.receiveShadow=s!=="t",e.add(a)}for(let s of n){let r=new rn(s.geometry,s.material);r.applyMatrix4(s.matrixWorld),e.add(r)}return e},Oa={},vd=i=>Oa[i]??=(()=>{let t=new le;return $n[i](t),Qe(t)})(),Na=i=>vd(i).clone(),Yx={},Zx=(i,t="#fbfaf6")=>Yx[i+t]??=(()=>{rc=!0,xd=t;try{if(oc[i]){let f=oc[i],g=p=>{let v=new le;return p(v),Qe(v)},y=p=>g(v=>{Rn(v,f.c,p*15,-2,1,6.5,18,0,0,p*.6),X(v,f.d,p*22,-14,3,7.5,7.5,7.5)}),d=p=>g(v=>{i==="sal"?ve(v,f.d,[[0,26,0],[p*6,14,0],[p*-3,2,0],[p*5,-10,0],[0,-20,2]],5):(Rn(v,f.c,0,5,0,7,34),X(v,f.d,0,-20,5,12,7.5,15))});return{body:new le,head:g(p=>f.k(p,"ok")),sleep:g(p=>f.k(p,"sleep")),arm:{"-1":y(-1),1:y(1)},leg:{"-1":d(-1),1:d(1)}}}let[e,n]=cc[i],s=t,r=f=>{let g=new le;return f(g),Qe(g)},a=Hx(i,null),o=a.children[0],l=o.children.filter(f=>f.isGroup&&Math.abs(f.position.x)===30),c=o.children[o.children.length-1],h=new le;[...o.children].forEach(f=>{!l.includes(f)&&f!==c&&h.add(f)});let u=f=>r(g=>{Rn(g,s,f*6,-12,1,8,16,0,0,f*.36),X(g,e,f*11,-26,3,8,8,8)}),m=f=>r(g=>{X(g,e,0,-20,5,13,8,16),X(g,n,0,-21,15.5,8,5,7),Rn(g,e,0,-8,0,8,12)});return{body:Qe(h),head:r(f=>f.add(Yh(i,"ok"))),sleep:r(f=>f.add(Yh(i,"sleep"))),arm:{"-1":u(-1),1:u(1)},leg:{"-1":m(-1),1:m(1)}}}finally{rc=!1}})(),Jx={},jl=i=>Jx[i]??=(()=>{let t=new le;return kx[i](t),Qe(t)})(),Rr=(i,t=0,e,n)=>{let s=Zx(i,e),r=new le,a=new le,o=new le,l=new le;a.add(s.body.clone());let c=s.head.clone(),h=s.sleep.clone();h.visible=!1,o.add(c,h);let u={},m={};for(let g of[-1,1]){let y=s.arm[g].clone();y.position.set(g*30,-37,2),a.add(y),u[g]=y;let d=s.leg[g].clone();d.position.set(g*16,-62,0),l.add(d),m[g]=d}let f=t>=4?"crown":t===3?"daisy":t>=1?"sprout":"";if(f){let g=jl(f).clone();i==="frog"&&(g.position.y=13),o.add(g)}return n&&i==="bunny"?a.add(jl("bow2").clone()):t>=2&&a.add(jl("bow").clone()),t>=5&&a.add(jl("badge").clone()),a.add(o),l.add(a),l.position.y=90,r.add(l),r.scale.setScalar(.86),{k:i,g:r,up:a,hd:o,h:c,z:h,arms:u,legs:m,sh:l}},hd={read(i){let t=new le;for(let n of[-1,1]){let s=new le;H(s,"#6b8a50",n*17,-21,0,34,44,3,1.4),H(s,"#fffaf0",n*16,-19.5,-3.4,30,40,5,1.4),H(s,"#f3e6cc",n*18,-6,2,16,12,1.2,.5),s.rotation.y=n*.3,t.add(s)}H(t,"#4d6638",0,-21,1,5,44,4,1.5),i.add(Qe(t));let e=new le;return H(e,"#fffdf6",15,-18,0,29,38,.8,.3),e.position.z=-6,i.add(e),i.rotation.x=.42,{y:-42,z:50,up:8,arm:[-1.2,-.12],t(n,s){let r=(n*.16+s*.3)%1,a=r<.13?r/.13:0;e.visible=a>0,e.rotation.y=.35+(Math.PI-.7)*a}}},write(i){let t=new le;H(t,"#c08e5e",0,-24,0,46,56,3,2),H(t,"#fffdf6",0,-22,-2.4,39,48,2,.6),H(t,"#8d959a",0,27,-2.5,17,6,5,1.5);for(let s=0;s<5;s++)H(t,"#a9bccb",-3+s%2*-3,12-s*7,-4,26-s%3*5,1.4,.8,.3);i.add(Qe(t));let e=new le;xt(e,"#f0b93c",0,3,0,2.2,2.2,25,8),xt(e,"#f3d9b4",0,0,0,2.2,.5,4,8),xt(e,"#dd8296",0,28,0,2.3,2.3,4,8);let n=Qe(e);return i.add(n),i.rotation.x=1.4,{y:-46,z:46,arm:[-1.1,-.2],w:1,t(s,r){let a=(s*.55+r)%1,o=Math.floor((s*.55+r)%4);n.position.set(14-a*24,8-o*7+Math.sin(s*16)*1.2,-5),n.rotation.set(-1,0,-.5)}}},cards(i){let t=["#cb6f5b","#7fa3bd","#e9b23a","#86ad66"],e=new le;t.forEach((r,a)=>{let o=new le;H(o,"#fffdf6",0,-17,-a*1.8,27,36,1.4,1),H(o,r,0,-13,-a*1.8+1,19,28,1,1),o.position.x=(a-1.5)*9-10,o.rotation.z=(1.5-a)*.2,e.add(o)}),i.add(Qe(e));let n=new le;H(n,"#fffdf6",0,-18,0,29,38,2,1),H(n,"#6b8a50",0,-14,1.3,21,30,1,1),X(n,"#fffdf6",0,1,2,6,6,.8),H(n,"#c9bfa4",0,4,-1.4,19,2,1,.4),H(n,"#c9bfa4",0,-2,-1.4,15,2,1,.4);let s=Qe(n);return s.position.set(29,2,3),i.add(s),i.rotation.x=.25,{y:-43,z:50,up:20,arm:[-1.25,-.02],t(r,a){let o=(r*.32+a*.3)%1,l=o<.16?o/.16:o<.5?1:o<.66?1-(o-.5)/.16:0;s.rotation.y=Math.PI*l,s.position.y=2+Math.sin(Math.PI*(l%1))*7}}},laptop(i){let t=new le;H(t,"#d5dadd",0,0,0,66,4,42,1.8);for(let n=0;n<3;n++)H(t,"#8d959a",0,3.6,-12+n*8,54,1.4,5.5,.6);let e=new le;return H(e,"#d5dadd",0,0,0,66,44,3.4,1.8),H(e,Ve("#dfeefa",{emissive:1}),0,3,-1.7,59,37,1,.6),X(e,"#6b8a50",-5,23,2,7,4,1),X(e,"#86ad66",6,25,2,8,4.5,1),e.position.set(0,3,21),e.rotation.x=.3,t.add(e),i.add(Qe(t)),{y:-60,z:50,table:1,arm:[-1.1,-.18],type:1,t(){}}},matcha(i){let t=new le;xt(t,"#fffaf0",0,-14,0,13,10,25,20),xt(t,"#86ad66",0,8.5,0,11.6,11.6,2,18);let e=[];for(let s=0;s<=8;s++){let r=-1.4+s*.35;e.push([12+Math.cos(r)*8,-2+Math.sin(r)*8,0])}ve(t,"#fffaf0",e,2.3),H(t,"#cb6f5b",0,-6,11.5,7,6,1.6,.7),i.add(Qe(t));let n=[0,1,2].map(s=>{let r=X(i,Ve("#ffffff",{transparent:!0,opacity:.5}),0,18,0,3.4);return r.castShadow=!1,r});return{y:-44,z:46,arm:[-1.35,-.62],sip:1,t(s,r,a){n.forEach((o,l)=>{let c=(s*.35+l/3)%1;o.position.set(Math.sin(s*1.6+l*2)*3,14+c*26,0),o.scale.setScalar(3.6*(1-c)+.6),o.visible=a})}}}},ud=(i,t,e,n,s,r)=>{if(i.pr&&i.pk!==t&&(i.up.remove(i.pr),i.pr=null),!hd[t]||!n)return i.pr&&(i.pr.visible=!1),null;if(!i.pr){let l=new le;i.pi=hd[t](l),i.pr=l,i.pk=t,i.up.add(l)}let a=i.pi,o=a.sip?Math.max(0,Math.sin(s*.55+r)-.72)/.28:0;return i.pr.visible=!0,i.pr.position.set(0,a.y+(e?a.table?10:a.up||13:0)+o*15,a.z+(e?a.table?26:4:0)+o*2),a.t(s,r,s>0),{...a,s:o}},Ua=(i,t,e,n,s)=>{i.b.pr&&(i.b.pr.visible=!1);let r=e/13,a=t?Math.sin(r):0,o=t?Math.abs(Math.cos(r))*5:Math.sin(n*2+i.o)*.8;for(let l of[-1,1])i.b.arms[l].rotation.x=l*a*.85,i.b.legs[l].rotation.x=-l*-a*-.8,i.b.legs[l].position.y=-62+(t?Math.max(0,l*-Math.cos(r))*5:0);i.b.up.position.y=o,i.b.up.rotation.z=t?a*.05:0,i.b.up.rotation.x=t?.06:0,i.b.hd.rotation.z=t?-a*.06:Math.sin(n*.9+i.o)*.03,i.b.h.visible=!s,i.b.z.visible=s},Ui=1e3,Ce=Math.PI/180,tn=Ui*Ce,We=i=>(i%360+540)%360-180,Zn=i=>-8+2*Math.sin(3*i*Ce),_i=i=>28+2*Math.sin(2*i*Ce+1),Jh=i=>-31+3*Math.sin(2*i*Ce)+1.8*Math.sin(5*i*Ce+1),Ba=i=>-52+4*Math.sin(i*Ce*7),Xh=[17,109,-140,-17],$x=[["bench","bench",-25,-15.5,1.5],["room","house",-30,37,1.5],["library","library",0,2.6,1.45],["cafe","cafe",44,37,1.5]],fd={beach:[72,-22.5,1.25],garden:[78,3.5,1.3],observatory:[-78,38,1.35]},tc=[45.6,-19.6],dd=["bunny","cat","bear","frog","fox","capy"],ec={bench:[[-19,9,5,0,"sit"],[19,9,5,0,"sit"]],picnic:[[-54,-17,4,1.2,"eat"],[54,-17,4,-1.2,"eat"]],camp:[[-52,-4,6,1.57,"warm"],[52,-4,6,-1.57,"warm"]],stand:[[-22,0,58,3.14,"sip"],[26,0,58,3.14,"sip"]],hammock:[[0,8,2,0,"nap"]],cottage:[[0,0,62,3.14,"in"]],flowers:[[0,0,38,3.14,"smell"]],fountain:[[0,0,84,3.14,"look"]]},Kx=[["store","store",39,-15.5,1.35],["hospital","hospital",-33,2.6,1.05],["today","board",-3,-15.5,1.75],["progress","center",36,2.6,1.15],["school","school",6,38.5,1.3]];var Zi={store:[84,58],beach:[80,60],garden:[74,56],observatory:[84,58],plot:[78,48],picnic:[46,36],camp:[58,28],stand:[48,26],hammock:[74,22],cottage:[56,50],lights:[56,8],books:[42,30],bones:[40,24],scope:[32,28],atom:[30,28],helix:[34,30],brain:[16,14],tutorb:[26,16],post:[14,12],house:[58,42],house2:[58,42],mail:[14,12],desk:[165,66],board:[68,12],hospital:[134,48],library:[116,48],center:[114,46],school:[126,44],flowers:[52,22],tree:[12,12],lamp:[8,8],bench:[42,16],fountain:[62,46],ambulance:[74,28],cafe:[62,46],clinic:[80,44],lab:[92,44],rock:[34,18],bush:[26,16]},pd={store:140,beach:130,garden:112,observatory:150,plot:60,picnic:36,camp:60,stand:115,hammock:115,cottage:105,lights:90,books:90,bones:150,scope:130,atom:150,helix:205,brain:140,tutorb:168,post:128,house:150,house2:150,mail:80,desk:90,board:110,hospital:260,library:150,center:215,school:200,flowers:36,tree:170,lamp:120,bench:46,fountain:90,ambulance:90,cafe:130,clinic:150,lab:235},Ki=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),Cr=(i,t)=>{let e=Math.cos(t*Ce),n=Math.abs(We(i-Ba(t)))*tn*e,s=(t-Jh(i))*tn,r=-150*Ki(60,-420,s);return t<56&&(r-=62*Ki(94,38,n)*(1-Ki(50,56,t))),r+=330*Math.pow(Ki(56,90,t),1.3)+(t>50?16*Math.sin(i*Ce*5)*Ki(50,60,t)*e:0),r},ic=(i,t,e=new z)=>{let n=i*Ce,s=t*Ce;return e.set(Math.sin(n)*Math.cos(s),Math.sin(s),Math.cos(n)*Math.cos(s))},nc=i=>{let t=i.length();return[Math.atan2(i.x,i.z)/Ce,Math.asin(i.y/t)/Ce]},qh=new z,md=new z,za=new z,gd=new Ge,xi=(i,t,e,n=0,s)=>(ic(t,e,za),qh.set(Math.cos(t*Ce),0,-Math.sin(t*Ce)),md.crossVectors(za,qh),gd.makeBasis(qh,za,md.negate()),i.quaternion.setFromRotationMatrix(gd),n&&i.rotateY(n),i.position.copy(za).multiplyScalar(Ui+(s??Cr(t,e))),i),Qx="uniform float uT;uniform vec3 cG,cG2,cP,cS,cW,cW2;varying vec3 vP;const float DD=.01745329;float md(float x){return mod(x+540.,360.)-180.;}float pA(float o){return -8.+2.*sin(3.*o*DD);}float pB(float o){return 28.+2.*sin(2.*o*DD+1.);}float shr(float o){return -31.+3.*sin(2.*o*DD)+1.8*sin(5.*o*DD+1.);}float rv(float l){return -52.+4.*sin(l*DD*7.);}float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=0.;for(int k=0;k<8;k++){vec3 o=vec3(k&1,(k>>1)&1,(k>>2)&1);vec3 w=mix(1.-f,f,o);n+=w.x*w.y*w.z*hs(i.xy+o.xy+(i.z+o.z)*17.);}return n;}",_d=(i,t,e)=>{i.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Qx+(e.st?"uniform vec3 st[24];":"")).replace("#include <color_fragment>",`#include <color_fragment>
`+t)}},jx="float r=length(vP),lat=asin(vP.y/r)/DD,lon=atan(vP.x,vP.z)/DD,c=cos(lat*DD),u=17.453;float n=ns(vP/150.),n2=ns(vP/38.);float w=(n2-.5)*9.;float d=min(abs(lat-pA(lon)),abs(lat-pB(lon)))*u;for(int i=0;i<24;i++){vec3 s=st[i];if(s.x>900.)break;float a=abs(md(lon-s.x))*u*c;float b=max(s.y-lat,lat-s.z)*u;d=min(d,length(vec2(a,max(b,0.)))+(s.z-s.y<14.?9.:0.));}float ds=(lat-shr(lon))*u,dr=abs(md(lon-rv(lat)))*u*c;vec3 g=mix(cG,cG2,smoothstep(.35,.7,n)*.55);vec2 q=vec2(lon*u*c,lat*u)/44.;vec2 qi=floor(q);vec2 qf=fract(vec2(q.x+mod(qi.y,2.)*.5,q.y))-.5;float tri=step(max(abs(qf.x)*1.7+qf.y*1.0,-qf.y),.17);g*=1.-.05*tri*step(abs(lat),50.);float pt=smoothstep(47.,41.,d+w);float rim=smoothstep(56.,50.,d+w)-pt;g=mix(g,g*.86,rim);vec3 pc=cP*(.95+.09*n2);pc*=1.-.1*step(.77,ns(vP/11.));g=mix(g,pc,pt*step(lat,48.));float sand=smoothstep(150.,120.,ds+w*2.);sand=max(sand,smoothstep(92.,84.,dr+w)*step(lat,57.));g=mix(g,cS*(.96+.07*n2),sand);g=mix(g,cS*.8,smoothstep(20.,-60.,ds)*.6);float sn=smoothstep(66.,70.,lat+n2*4.);g=mix(g,vec3(.93,.96,.98),sn);diffuseColor.rgb=g;",ty="float r=length(vP),lat=asin(vP.y/r)/DD,lon=atan(vP.x,vP.z)/DD,c=cos(lat*DD),u=17.453;float ds=-(lat-shr(lon))*u-14.,dr=abs(md(lon-rv(lat)))*u*c;float k=lat>shr(lon)?64.-dr:ds;float wv=ns(vP/26.+vec3(0.,uT*.5,uT*.2));vec3 g=mix(cW,cW2,smoothstep(0.,420.,ds));float f=smoothstep(16.,8.,k+wv*9.)+smoothstep(4.,0.,abs(mod(k-uT*11.,70.)-6.+wv*8.)-1.5)*smoothstep(150.,30.,k)*.55;g=mix(g,vec3(1.),clamp(f,0.,1.)*.75);g+=.09*smoothstep(.72,.8,ns(vP/vec3(34.,12.,34.)+vec3(uT*.35,0.,0.)));diffuseColor.rgb=g;",an=360,Os=-34,Ji=86;window.Globe=(()=>{let i=-1,t=0,e=-3,n=0,s=0,r=0,a=()=>{let T=Math.min(devicePixelRatio||1,1.75);g.setPixelRatio([T,Math.min(T,1.25),1,.75][n]),n>1&&g.shadowMap.enabled&&(g.shadowMap.enabled=!1,p.castShadow=!1,y.traverse(N=>{N.material&&[].concat(N.material).forEach(tt=>tt.needsUpdate=!0)}))},o,l,c=null,h=new Map,u,m="",f,g,y,d,p,v,E,b,L,A=[],_,S=0,B=0,D=()=>{},O={},Y="",k=[],W,K,U,Z=[],st=null,Q,q="far",Nt=1150,St=3e3,ie=1150,ot=0,Bt=0,Rt={lon:0,lat:-8},ne=0,_t=null,Xt=new Map,ke=0,Ht={},_e=null,$t=null,at=null,Ct=new z,yt="",qt=[],bt=!1,xe=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Yt=0,we=0,De=null,Ie=(T,N)=>T+Math.random()*(N-T),V=T=>getComputedStyle(document.body).getPropertyValue("--"+T).trim()||"#c3d3a2",je=T=>new ce(V(T)),ye=(T,N)=>{let tt=((Math.floor(T)+180)%360+360)%360,j=Math.floor(N-Os);return j<0||j>=Ji||!!K[j*an+tt]},Xe=()=>{let T=new Uint8Array(an*Ji);for(let N=0;N<Ji;N++)for(let tt=0;tt<an;tt++){let j=Os+N+.5,$=tt-179.5,x=Math.cos(j*Ce);(j<Jh($)+1.6||j>51)&&(T[N*an+tt]=1),Math.abs(We($-Ba(j)))*tn*x<96&&Math.min(Math.abs(j-Zn($)),Math.abs(j-_i($)))>1.1&&(T[N*an+tt]=1)}for(let N of k){if(!N.f)continue;let tt=Math.cos(N.lat*Ce),j=(N.f[0]*N.s+16)/tn/tt,$=(N.f[1]*N.s+14)/tn,x=N.lat+N.s*N.f[1]*0/tn;for(let P=x-$;P<=x+$;P+=.5)for(let R=N.lon-j;R<=N.lon+j;R+=.5){let I=((Math.floor(R)+180)%360+360)%360,w=Math.floor(P-Os);w>=0&&w<Ji&&(T[w*an+I]=1)}}return T},gt=(T,N)=>{if(N=Math.max(Os+1,Math.min(50,N)),!ye(T,N))return[T,N];for(let tt=1;tt<50;tt++){let j=null,$=1e9;for(let x=0;x<tt*8;x++){let P=x/(tt*8)*6.283,R=T+Math.cos(P)*tt/Math.max(.5,Math.cos(N*Ce)),I=N+Math.sin(P)*tt;if(!ye(R,I)){let w=((R-T)*Math.cos(N*Ce))**2+(I-N)**2;w<$&&($=w,j=[We(R),I])}}if(j)return j}return[0,-8]},Ze=(T,N,tt,j=0)=>{let[$,x]=Zi[T]||[20,20],P=Bs[T]||1.2,R=Math.abs(Math.cos(j)),I=Math.abs(Math.sin(j)),w=($*R+x*I)*P/tn,G=($*I+x*R)*P/tn,ct=(et,ut)=>{let It=Math.cos(ut*Ce);if(Math.min(Math.abs(ut-Zn(et)),Math.abs(ut-_i(et)))<G+2.6||ut>-9&&ut<30&&Xh.some(At=>Math.abs(We(et-At))*It<w+2.6))return!1;for(let At=-1;At<=1;At+=.5)for(let Zt=-1;Zt<=1;Zt+=.5)if(ye(et+At*w/It,ut+Zt*G))return!1;return!0};if(ct(N,tt))return[We(N),tt];for(let et=.8;et<26;et+=.8)for(let ut=0,It=Math.max(8,et*6|0);ut<It;ut++){let At=ut/It*6.283,Zt=N+Math.cos(At)*et/Math.max(.5,Math.cos(tt*Ce)),Ut=tt+Math.sin(At)*et;if(ct(Zt,Ut))return[We(Zt),Ut]}return gt(N,tt)},se=(T,N)=>{let tt=We(N[0]-T[0]),j=N[1]-T[1],$=Math.ceil(Math.hypot(tt,j)/.35);if(Math.abs(tt)>60)return!1;for(let x=1;x<$;x++)if(ye(T[0]+tt*x/$,T[1]+j*x/$))return!1;return!0},ae=(T,N)=>{if(T=gt(...T),N=gt(...N),se(T,N))return[N];let tt=te=>Math.floor(te[1]-Os)*an+((Math.floor(te[0])+180)%360+360)%360,j=tt(T),$=tt(N),x=new Float64Array(an*Ji).fill(1e9),P=new Int32Array(an*Ji).fill(-1),R=[],I=$%an,w=$/an|0,G=[...Array(Ji)].map((te,nt)=>Math.cos((Os+nt+.5)*Ce)),ct=te=>{let nt=Math.abs(te%an-I);return nt=Math.min(nt,an-nt),Math.hypot(nt*.62,(te/an|0)-w)},et=(te,nt)=>{let Gt=R.length;for(R.push([nt,te]);Gt;){let Qt=Gt-1>>1;if(R[Qt][0]<=R[Gt][0])break;[R[Qt],R[Gt]]=[R[Gt],R[Qt]],Gt=Qt}},ut=()=>{let te=R[0],nt=R.pop();if(R.length){R[0]=nt;let Gt=0;for(;;){let Qt=Gt*2+1;if(Qt>=R.length||(Qt+1<R.length&&R[Qt+1][0]<R[Qt][0]&&Qt++,R[Gt][0]<=R[Qt][0]))break;[R[Qt],R[Gt]]=[R[Gt],R[Qt]],Gt=Qt}}return te[1]};x[j]=0,et(j,ct(j));let It=new Uint8Array(an*Ji);for(;R.length;){let te=ut();if(te===$)break;if(It[te])continue;It[te]=1;let nt=te%an,Gt=te/an|0;for(let Qt=-1;Qt<2;Qt++)for(let Dt=-1;Dt<2;Dt++){if(!Dt&&!Qt)continue;let Ae=Gt+Qt,fe=(nt+Dt+an)%an;if(Ae<0||Ae>=Ji)continue;let Oe=Ae*an+fe;if(K[Oe]||Dt&&Qt&&(K[Gt*an+fe]||K[Ae*an+nt]))continue;let Je=x[te]+Math.hypot(Dt*G[Gt],Qt);Je<x[Oe]&&(x[Oe]=Je,P[Oe]=te,et(Oe,Je+ct(Oe)))}}if(P[$]<0)return[];let At=[N];for(let te=P[$];te!==j&&te>=0;te=P[te])At.push([te%an-179.5,Os+(te/an|0)+.5]);At.reverse();let Zt=[],Ut=T,jt=0;for(;jt<At.length;){let te=jt;for(let nt=jt+1;nt<Math.min(At.length,jt+45);nt++)se(Ut,At[nt])&&(te=nt);Zt.push(Ut=At[te]),jt=te+1}return Zt},C=(T,N,tt,j,$={})=>{let x=Na(T);x.scale.setScalar(j),xi(x,N,tt,$.yaw||0,$.h),W.add(x);let P={n:T,lon:N,lat:tt,s:j,f:$.solid===!1?null:Zi[T],g:x,...$};return k.push(P),P},M=(T,N)=>{let tt=vd(T),j=new Ge,$=new le;for(let x of tt.children){let P=new ur(x.geometry,x.material,N.length);P.castShadow=x.castShadow&&!/^(grass|f[wby]|flowers|bush)/.test(T),P.receiveShadow=!0,N.forEach(([R,I,w,G=0],ct)=>{xi($,R,I,G),$.scale.setScalar(w),$.updateMatrix(),P.setMatrixAt(ct,$.matrix)}),P.computeBoundingSphere(),W.add(P)}if(Zi[T])for(let[x,P,R]of N)k.push({n:T,lon:x,lat:P,s:R,f:Zi[T]})},J=T=>{let N=29,tt=()=>(N=N*16807%2147483647)/2147483647,j=(w,G,ct)=>{let et=Math.cos(G*Ce);return G<Jh(w)+6||Math.abs(We(w-Ba(G)))*tn*et<150||ct>40&&(G<Zn(w)&&G>Zn(w)-11||G<_i(w)&&G>_i(w)-9)||G<50&&(Math.min(Math.abs(G-Zn(w)),Math.abs(G-_i(w)))*tn<ct+52||Xh.some(ut=>G>-9&&G<30&&Math.abs(We(w-ut))*tn*et<ct+52))?!1:!T.some(([ut,It,At,Zt])=>Math.abs(We(w-ut))*tn*et<At+ct&&G>It-Zt&&G<It+3+ct/tn)},$=(w,G,ct,et,ut,It)=>{let At=[];for(let Zt=0;Zt<w*14&&At.length<w;Zt++){let Ut=ct+tt()*(et-ct),jt=tt()*360-180;j(jt,Ut,G)&&!At.some(te=>Math.hypot(We(te[0]-jt)*Math.cos(Ut*Ce),te[1]-Ut)*tn<G*2.2)&&At.push([jt,Ut,ut+tt()*(It-ut),tt()*6.28])}for(let Zt of At)T.push([Zt[0],Zt[1],G*.8,3]);return At},x=O.theme;M("tree-"+x,$(bt?13:17,52,-24,50,1.15,1.7)),M("tree-"+(x==="snow"?"snow":x),$(5,46,50,63,1,1.4)),M("tree-snow",$(6,44,66,80,.8,1.2)),M("bush-"+x,$(9,28,-26,50,.9,1.35)),M("rock",$(4,34,-27,58,.8,1.5)),M("flowers",$(bt?6:9,44,-22,48,.8,1.1));let P=new le;for(let w=0;w<5;w++){let G=w*1.257,ct=Ue(new pr(2.1,13+w%2*5,4),V("stem"),Math.cos(G)*4,6,Math.sin(G)*4,P);ct.rotation.z=-Math.cos(G)*.35,ct.rotation.x=Math.sin(G)*.35}Oa.grass=Qe(P);let R=w=>{let G=new le;Ue(new Ei(.9,.9,14,4),V("stem"),0,7,0,G);for(let ct=0;ct<5;ct++){let et=ct*1.257;X(G,w,Math.cos(et)*4.4,15,Math.sin(et)*4.4,3.4,2,3.4)}return X(G,"#f0b93c",0,16,0,2.7,2.2,2.7),Qe(G)};Oa.fw=R("#fffaf0"),Oa.fb=R(V("bloom")),Oa.fy=R("#f0c95a");let I=w=>{let G=[];for(let ct=0;ct<w*4&&G.length<w;ct++){let et=tt()*360-180,ut=-25+tt()*84;j(et,ut,4)&&G.push([et,ut,.9+tt()*.8,tt()*6.28])}return G};M("grass",I(bt?130:210)),M("fw",I(bt?26:44)),M("fb",I(bt?14:24))},pt=()=>{W&&(y.remove(W),W.traverse($=>$.isInstancedMesh&&$.dispose())),W=new le,y.add(W),k=[];let T=[],N=($,x)=>T.push(x<Zn($)?[$,x+1.5,Zn($)]:[$,x<20?Zn($):_i($),x-1]);for(let[$,x,P,R,I]of Kx)C(x,P,R,I,{id:$,h:x==="desk"?66:void 0}),N(P,R);for(let[$,x,P,R,I]of $x){if(x!=="bench"&&N(P,R),O.built[$]){C(x,P,R,I,{id:"sp-"+$});continue}let w=new le,G=new rn(new as(96,108,40),new si({color:"#fffaf0",transparent:!0,opacity:.85}));G.rotation.x=-Math.PI/2,G.position.y=5;let ct=new rn(new as(0,96,40),new si({color:"#fffaf0",transparent:!0,opacity:.28}));ct.rotation.x=-Math.PI/2,ct.position.y=4,w.add(G,ct),xi(w,P,R),W.add(w),k.push({n:"spot",lon:P,lat:R,s:1,f:null,g:w,id:"sp-"+$,lk:1})}o||(o={k:"tutor",b:Rr("bunny",2),o:1.7,hop:0,say:0},y.add(o.b.g));{let $={n:"tutorb",lon:19,lat:-17,s:1.12,f:Zi.tutorb,g:o.b.g,id:"tutor"};o.b.g.scale.setScalar(1.12),o.at=$,k.push($)}l||(l={k:"axo",b:Rr("axo",0,"#9db878"),o:.6,hop:0,say:0},y.add(l.b.g),l.b.g.scale.setScalar(1.05));{let $={n:"tutorb",lon:tc[0],lat:tc[1],s:1.05,f:[24,14],g:l.b.g,id:"keep"};l.at=$,k.push($)}for(let $ in fd){let[x,P,R]=fd[$],I=(O.land||[]).includes($);C(I?$:"plot",x,P,R,{id:"ld-"+$}),N(x,P)}for(let[$,x,P,R,I=0]of O.deco||[]){let w=(x==="ambulance"?.5:0)+I,G=Math.abs(Math.cos(I)),ct=Math.abs(Math.sin(I)),[et,ut]=Zi[x]||[20,20];C(x,P,R,Bs[x]||1.2,{id:"dc-"+$,yaw:w,f:[et*G+ut*ct,et*ct+ut*G]})}for(let $ of Xh)T.push([$,Zn($),_i($)]);L.st.value=[...T,...Array(24)].slice(0,24).map($=>new z(...$||[999,0,0]));for(let $ of[Zn(-52),_i(-52)]){let x=Ba($),P=C("bridge",x,$,1.12,{solid:!1,h:-2})}let tt=[[-19,1],[19,1],[-60,1],[120,-1],[-150,1],[-10,2],[24,2]].map(([$,x])=>[$,x===2?_i($)+3:Zn($)+x*3,1.45,0]);M("lamp",tt),M("bench",[[75,Zn(75)-5,1.4,Math.PI],[30,_i(30)+5,1.4,0]]);let j=k.filter($=>$.n!=="bridge"&&$.id).map($=>[$.lon,$.lat,Math.max(100,(Zi[$.n]?.[0]||90)*$.s),14]);J(j),K=Xe()},ht=()=>{L&&(L.cG.value.copy(je("gnd")).offsetHSL(.01,.2,-.08),L.cG2.value.copy(je("stem")).offsetHSL(.005,.16,.04),L.cP.value.copy(je("path")).offsetHSL(0,.08,-.06),L.cW.value.copy(je("water")).lerp(new ce("#4fcfe6"),.7),L.cW2.value.copy(je("water2")).lerp(new ce("#2f9ccf"),.75))},Lt=T=>{f=T,bt=Math.min(innerWidth,innerHeight)<700,g=new Jl({antialias:!0,alpha:!0,powerPreference:"high-performance"}),g.setPixelRatio(Math.min(devicePixelRatio||1,1.75)),g.shadowMap.enabled=!0;try{n=+localStorage["matcha-mcat-plan-q2"]||0}catch{}n=Math.max(n,(navigator.hardwareConcurrency||8)<=2?2:1),g.domElement.addEventListener("webglcontextlost",w=>{w.preventDefault(),D({id:"slow",lost:1})}),g.shadowMap.type=Ps,f.append(g.domElement),_=document.createElement("div"),_.className="pins",f.append(_),y=new bs,d=new gn(36,1,20,14e3),v=new Cs("#ffffff","#cfd8a8",2.5),p=new Is("#fff1d6",2.1),p.castShadow=!0,p.shadow.mapSize.setScalar(bt?1024:1536),Object.assign(p.shadow.camera,{left:-1150,right:1150,top:1150,bottom:-1150,near:200,far:4200}),p.shadow.bias=-6e-4,p.shadow.normalBias=3,p.shadow.radius=4,y.add(v,p,p.target),L={uT:{value:0},cG:{value:new ce},cG2:{value:new ce},cP:{value:new ce},cS:{value:new ce("#f7e3b2")},cW:{value:new ce},cW2:{value:new ce},st:{value:[]}},ht();let N=new os(Ui,bt?200:256,bt?124:160),tt=N.attributes.position,j=new z;for(let w=0;w<tt.count;w++){j.fromBufferAttribute(tt,w);let[G,ct]=nc(j);j.normalize().multiplyScalar(Ui+Cr(G,ct)),tt.setXYZ(w,j.x,j.y,j.z)}N.computeVertexNormals();let $=new di;_d($,jx,L),E=new rn(N,$),E.receiveShadow=!0,y.add(E);let x=new di({transparent:!0,opacity:.9}),{st:P,...R}=L;_d(x,ty,R),x.customProgramCacheKey=()=>"w",b=new rn(new os(Ui-24,96,60),x),b.receiveShadow=!0,y.add(b);for(let w=0;w<6;w++){let G=Na("cloud");G.traverse(ut=>{ut.castShadow=!1,ut.receiveShadow=!1}),G.material=null;let ct=1+w%4*.35;G.scale.setScalar(ct),new le().add(G),A.push({c:G,lon:w*60-180,lat:[30,52,-30,44,-40,58][w],h:820+w%3*140,v:.25+w%3*.1}),y.add(G)}Q=new rn(new as(22,30,28),new si({color:"#fffaf0",transparent:!0})),Q.visible=!1,y.add(Q),u=new ur(new ia(7,16),new si({color:"#fffaf0"}),60),u.count=0,u.frustumCulled=!1,y.add(u);let I=g.domElement;I.addEventListener("pointerdown",Ft),I.addEventListener("pointermove",kt);for(let w of["pointerup","pointercancel"])I.addEventListener(w,ue);f.addEventListener("wheel",w=>{q!=="title"&&(w.preventDefault(),rt(Math.exp(Math.max(-60,Math.min(60,w.deltaY*(w.deltaMode?18:1)))*(w.ctrlKey?.012:.0028))))},{passive:!1}),addEventListener("resize",Pt),document.addEventListener("visibilitychange",()=>{B=performance.now(),ze()}),Pt()},Pt=()=>{if(!g||!f.clientWidth)return;let T=f.clientWidth,N=f.clientHeight;g.setSize(T,N,!1),d.aspect=T/N,d.updateProjectionMatrix()},rt=T=>{if(q==="lib"){at.zoom(T);return}ie=Math.max(480,Math.min(wt()*1.06,ie*T)),Yt=0,ze()},lt=()=>wt()*(d.aspect<.9?.86:1.06),wt=()=>3850*Math.max(1,1.06*f.clientHeight/Math.max(200,f.clientWidth-(q==="go"&&O.inset||0))),zt=new va,F=new vt,it=T=>{let N=g.domElement.getBoundingClientRect();F.set((T.clientX-N.left)/N.width*2-1,1-(T.clientY-N.top)/N.height*2),zt.setFromCamera(F,d)},dt=()=>{let T=zt.ray.origin,N=zt.ray.direction,tt=T.dot(N),j=T.lengthSq()-Ui*Ui,$=tt*tt-j;return $<0?null:-tt-Math.sqrt($)},Mt=T=>{it(T);let N=dt(),tt=null,j=(N??1e9)+130,$=new z,x=(R,I,w,G)=>{for(let ct of[.22,.6,1]){$.copy(R).normalize().multiplyScalar(R.length()+w*ct*.85);let et=zt.ray.distanceToPoint($),ut=$.sub(zt.ray.origin).dot(zt.ray.direction);if(et<G&&ut>0&&ut<j+G){j=ut,tt=I;return}}};for(let R of k)R.id&&(R.n==="spot"?N!=null&&(zt.ray.at(N,new z).distanceTo(R.g.position)<100&&(tt={o:R})):x(R.g.position,{o:R},(pd[R.n.split("-")[0]]||60)*R.s,Math.max(38,(Zi[R.n.split("-")[0]]?.[0]||40)*R.s*.85)));for(let R of h.values())x(R.b.g.position,{f:R},150,52);for(let R of Z)R.b.g.visible&&x(R.b.g.position,{f:R},150,52);if(tt)return tt;if(N==null)return null;let P=zt.ray.at(N,new z);return{p:nc(P)}},Ft=T=>{g.domElement.setPointerCapture?.(T.pointerId),Xt.set(T.pointerId,[T.clientX,T.clientY]),ke=0,_e={x:T.clientX,y:T.clientY,t:performance.now(),n:Xt.size}},kt=T=>{if(!Xt.has(T.pointerId)){if(q==="go"&&T.pointerType==="mouse"){let x=Mt(T);g.domElement.style.cursor=x&&!x.p?"pointer":"default"}return}let N=Xt.get(T.pointerId),tt=T.clientX-N[0],j=T.clientY-N[1];if(Xt.size===2){let x=[...Xt.keys()].find(w=>w!==T.pointerId),P=Xt.get(x),R=Math.hypot(N[0]-P[0],N[1]-P[1]),I=Math.hypot(T.clientX-P[0],T.clientY-P[1]);R>10&&q!=="title"&&rt(R/I),ke=99}if(Xt.set(T.pointerId,[T.clientX,T.clientY]),ke+=Math.abs(tt)+Math.abs(j),ke<8||Xt.size>1)return;if(q==="lib"){at.turn(tt,j);return}let $=St/1500/innerHeight*62;_t??={lon:Rt.lon,lat:Rt.lat},_t.lon=We(_t.lon-tt*$/Math.max(.45,Math.cos(_t.lat*Ce))),_t.lat=Math.max(-62,Math.min(72,_t.lat+j*$)),ze()},ue=T=>{if(Xt.delete(T.pointerId),q==="lib"){ke<8&&_e&&T.type==="pointerup"&&at.click(T),_e=null;return}if(!_e||ke>=8||Xt.size||_e.n>1){Xt.size||(_e=null);return}if(_e=null,T.type==="pointercancel"||q!=="go")return;if(c){it(T);let tt=dt();if(tt!=null){let j=nc(zt.ray.at(tt,new z));ft(...Ze(c.n,j[0],Math.min(50,j[1]),c.y)),D({id:"held"})}ze();return}let N=Mt(T);if(D({id:"close"}),!!N){if(N.p){let tt=gt(...N.p);st=null,$t=null,U.path=ae([U.lon,U.lat],tt),xi(Q,...tt,0,9),Q.rotateX(-Math.PI/2),Q.t=performance.now(),Q.visible=!0,_t=null,D({id:"walked"})}else Ot(N);ze()}},ft=(T,N)=>{c.at=[T,N],c.t=performance.now(),xi(c.g,T,N,c.y+(c.n==="ambulance"?.5:0)),xi(c.r,T,N,0,Cr(T,N)+7),c.r.rotateX(-Math.PI/2)},Me=T=>T.id==="keep"||T.id==="store"?[tc[0]-6.4,tc[1]-2.6]:T.yaw&&/^dc/.test(T.id)?[T.lon+Math.sin(T.yaw)*(T.f[1]*T.s+34)/tn/Math.cos(T.lat*Ce),T.lat-Math.cos(T.yaw)*(T.f[1]*T.s+34)/tn]:T.f&&T.n!=="mail"?[T.lon,T.lat-(T.f[1]*T.s+34)/tn]:T.n==="mail"?[T.lon,T.lat-2.4]:[T.lon,T.lat-1],Kt=T=>{let N=We(U.lon-T.lon)<0?-1:1;return ae([U.lon,U.lat],[T.lon+N*3.4/Math.cos(T.lat*Ce),T.lat-.2])},Ot=T=>{st=T,$t=null,_t=null,U.path=T.f?Kt(T.f):ae([U.lon,U.lat],Me(T.o)),D({id:"walked"}),U.path.length||nn(),ze()},be=(T,N,tt)=>{Math.hypot(N,tt)>1e-4&&(T.yw=Math.atan2(N,-tt))},nn=()=>{let T=st;if(st=null,!!T)if(T.f){let N=T.f;if(N.path=[],N.wait=performance.now()+7e3,N.use&&(N.until=Math.max(N.until,performance.now()+7e3)),be(U,We(N.lon-U.lon),N.lat-U.lat),be(N,We(U.lon-N.lon),U.lat-N.lat),N.hop=1,N.gid){D({id:"guest",who:N.gid});return}let tt=O.talk(N.line++,N.k,N.use?.o.n);$t={a:N,t:tt,end:performance.now()+5600},D({id:"say",who:N.k,text:tt})}else U.yw=Math.PI,/^(keep|store)$/.test(T.o.id)&&(U.yw=1.95,l.hop=1,l.say=performance.now()+1800),D({id:T.o.id,i:T.o.i})},Cn=(T,N,tt)=>{let j=N*tt/tn;for(;j>0&&T.path.length;){let[$,x]=T.path[0],P=Math.cos(T.lat*Ce),R=We($-T.lon)*P,I=x-T.lat,w=Math.hypot(R,I);w>.03&&be(T,R,I),w<=j?(T.lon=$,T.lat=x,T.path.shift(),j-=w,T.w+=w*tn):(T.lon=We(T.lon+R/w*j/P),T.lat+=I/w*j,T.w+=j*tn,j=0)}return T.path.length>0},Pr=(T,N)=>{let tt=Math.cos(N*Ce),j=We(T-Ba(N))*tn*tt,$=j/125;return Math.abs($)<1&&Math.min(Math.abs(N-Zn(T)),Math.abs(N-_i(T)))<2.4?25*(1-$*$)+2:Cr(T,N)},Lr=0,Bs={flowers:1.3,lamp:1.5,mail:1.4,bench:1.4,fountain:1.25,atom:1.15,helix:1.05,brain:1.2,ambulance:1.15,lab:1.1,clinic:1.1,picnic:1.3,camp:1.2,stand:1.3,hammock:1.3,cottage:1.5,lights:1.35,books:1.15,bones:1.2,scope:1.2},zs=(T,N)=>{let tt=(T.yw-T.y+Math.PI*3)%(Math.PI*2)-Math.PI;T.y+=tt*.2,xi(T.b.g,T.lon,T.lat,T.y,Pr(T.lon,T.lat)+(T.hop>0?Math.sin(T.hop*Math.PI)*34:0));let j=!T.mv&&(N+T.o*2.3)%4.4<.13;Ua(T,T.mv,T.w,N,j)},ka=(T,N)=>{let tt=T.use.o;T.use=null,T.b.g.visible=!0;for(let $ of[-1,1])T.b.arms[$].rotation.z=0;T.b.hd.rotation.set(0,0,0),T.b.up.rotation.set(0,0,0),T.b.pr&&(T.b.pr.visible=!1);let j=gt(...Me(tt));T.lon=j[0],T.lat=j[1],T.path=[],T.wait=N+Ie(5e3,14e3)},Oi=new ii,Dr=new z(0,1,0),Ga=(T,N)=>{let{o:tt,j}=T.use,[$,x,P,R,I]=ec[tt.n][j],w=T.b.g,G=T.b;if(T.mv=!1,tt.g.updateMatrixWorld(),w.position.set($,x,P),tt.g.localToWorld(w.position),w.quaternion.copy(tt.g.quaternion).multiply(Oi.setFromAxisAngle(Dr,R)),T.hop>0&&w.position.addScaledVector(za.copy(w.position).normalize(),Math.sin(T.hop*Math.PI)*24),[T.lon,T.lat]=nc(w.position),w.visible=I!=="in",I!=="in")if(/sit|eat|warm|nap/.test(I)){if(at.pose(G,N,"on",T.o,"",0),I==="eat")for(let ct of[-1,1])G.arms[ct].rotation.x=-1.1-Math.max(0,Math.sin(N*1.7+T.o+ct))*.95;if(I==="warm")for(let ct of[-1,1])G.arms[ct].rotation.x=-1.5+Math.sin(N*2+ct)*.06,G.arms[ct].rotation.z=ct*-.2;I==="nap"&&(G.h.visible=!1,G.z.visible=!0,G.arms[1].rotation.x=G.arms[-1].rotation.x=-.5,G.hd.rotation.set(.1,0,.12+Math.sin(N*1.1)*.03),w.rotateZ(Math.sin(N*1.1)*.05))}else{Ua({b:G,o:T.o},!1,0,N,(N+T.o*2.3)%4.4<.13);for(let ct of[-1,1])G.arms[ct].rotation.z=0;if(I==="sip"){let ct=ud(G,"matcha",0,!0,N,T.o);for(let et of[-1,1])G.arms[et].rotation.x=ct.arm[0]-(ct.s||0)*.45,G.arms[et].rotation.z=et*ct.arm[1]}else G.up.rotation.x=.12+Math.sin(N*.8+T.o)*.08,G.hd.rotation.x=.12+Math.sin(N*.8+T.o)*.1}},Nr=()=>{let T={day:0,sunset:1,night:2}[O.time]??0;f.dataset.sky=["day","dusk","night"][T],v.intensity=[2.5,2.1,1.35][T],v.color.set(["#ffffff","#ffe2cc","#a9bcff"][T]),p.intensity=[2.35,2.2,.8][T],p.color.set(["#fff0d0","#ffb880","#c3d0ff"][T]),Zh.emissiveIntensity=[.12,.6,1.15][T]},ks=()=>{let T=O.quest&&q==="go"&&!U.path.length&&k.find(P=>P.id===O.quest),N=T?O.quest+U.lon.toFixed(1)+U.lat.toFixed(1):U.path.length?"walk":"";if(N===m||(m=N,N==="walk")||(u.count=0,!T))return;let tt=[[U.lon,U.lat],...ae([U.lon,U.lat],Me(T))],j=new Tn,$=0,x=60;for(let P=1;P<tt.length;P++){let[R,I]=tt[P-1],[w,G]=tt[P],ct=Math.cos(I*Ce),et=We(w-R),ut=G-I,It=Math.hypot(et*ct,ut)*tn,At=x;for(;At<It&&$<60;At+=44){let Zt=R+et*At/It,Ut=I+ut*At/It;xi(j,We(Zt),Ut,0,Pr(Zt,Ut)+7),j.rotateX(-Math.PI/2),j.updateMatrix(),u.setMatrixAt($++,j.matrix)}x=At-It}u.count=$,u.instanceMatrix.needsUpdate=!0},Va=()=>{if(q==="lib")return;ks();let T=O.labels||{},N=[...k.filter(R=>R.id).map(R=>({o:R,k:R.id,t:T[R.id],h:R.n==="spot"?34:(pd[R.n]||60)*R.s+22,p:R.g.position,a:""})),...Z.map(R=>({f:R,k:"f"+R.k,t:"",a:`Say hi to the ${R.k==="capy"?"capybara":R.k}`,h:176,p:R.b.g.position})),...[...h.values()].map(R=>({g:R,k:"g"+R.gid,t:R.n,h:172,p:R.b.g.position}))].filter(R=>R.f||R.t),tt=N.map(R=>R.k+R.t).join()+O.now+O.quest;if(yt!==tt){yt=tt,_.innerHTML="";for(let R of N){let I=document.createElement("button");I.type="button",I.className="pin"+(R.g?" gst":R.o?.lk?" lk":R.f?" hi":""),I.dataset.k=R.k,I.textContent=R.t,R.o&&R.o.id===O.now&&I.classList.add("now"),R.o&&R.o.id===O.quest&&I.classList.add("qst"),R.a&&I.setAttribute("aria-label",R.a),_.append(I)}_.onclick=R=>{let I=R.target.closest(".pin");if(!I||q!=="go")return;let w=I.dataset.k[0]==="g"&&I.classList.contains("gst")?h.get(I.dataset.k.slice(1)):I.dataset.k[0]==="f"&&Z.find(G=>"f"+G.k===I.dataset.k);D({id:"close"}),Ot(w?{f:w}:{o:k.find(G=>G.id+(G.i??"")===I.dataset.k)})},$t&&($t.el=null)}let j=f.clientWidth,$=f.clientHeight,x=new z,P=d.position;for(let R of N){let I=_.children[N.indexOf(R)];x.copy(R.p).normalize();let w=x.dot(Ct.copy(P).sub(R.p).normalize());x.multiplyScalar(R.p.length()+R.h).project(d);let G=q==="go"&&w>-.2&&Math.abs(x.x)<1.05&&Math.abs(x.y)<1.05&&!R.f&&!(R.o?.id?.startsWith("ld-")&&(j<700&&St>1900||$t));I.style.visibility=G?"":"hidden",R.f&&(I.style.visibility=q==="go"&&R.f.b.g.visible&&w>.12&&St<2600&&Math.abs(x.x)<1&&Math.abs(x.y)<1?"":"hidden"),I.style.visibility!=="hidden"&&(I.style.transform=`translate(-50%,-100%) translate(${((x.x+1)*j/2).toFixed(1)}px,${((1-x.y)*$/2).toFixed(1)}px)`)}if($t)if(performance.now()>$t.end||q!=="go")_.querySelector(".sayb")?.remove(),$t=null;else{$t.el?.isConnected||(_.querySelector(".sayb")?.remove(),$t.el=document.createElement("p"),$t.el.className="sayb",$t.el.setAttribute("role","status"),$t.el.textContent=$t.t,_.append($t.el));let R=($t.a||U).b.g.position;x.copy(R).normalize().multiplyScalar(R.length()+190).project(d);let I=Math.max(j<700&&document.querySelector(".mm")?Math.min(j-122,246):150,Math.min(j-(j<700?122:150),(x.x+1)*j/2));$t.el.style.transform=`translate(-50%,-100%) translate(${I.toFixed(1)}px,${Math.max(150,(1-x.y)*$/2).toFixed(1)}px)`}else _.querySelector(".sayb")?.remove()},Qi=T=>{if(S=0,!g||q==="off")return;if(q==="lib"){if(T-B<30){S=requestAnimationFrame(Qi);return}return g.shadowMap.autoUpdate=!0,hc(T)}if(T-B<(q==="back"?45:n>1||q==="title"||q==="chat"||!(Xt.size||Object.keys(Ht).length||U?.path.length||Yt||Math.abs(St-ie)>4&&q==="go")?30:0)){S=requestAnimationFrame(Qi);return}let N=(T-B)/1e3||0,tt=Math.max(0,Math.min(.05,N));B=T;let j=T/1e3,$=!xe();$&&(L.uT.value=j%1e3);let x=(Ht.arrowright||Ht.d?1:0)-(Ht.arrowleft||Ht.a?1:0),P=(Ht.arrowup||Ht.w?1:0)-(Ht.arrowdown||Ht.s?1:0);if(q!=="go"&&(x=P=0),x||P){st=null,U.path=[],_t=null;let nt=Math.hypot(x,P),Gt=390*tt/tn,Qt=Math.cos(U.lat*Ce),Dt=U.lon+x/nt*Gt/Qt,Ae=U.lat+P/nt*Gt;be(U,x,P),ye(Dt,Ae)&&(!ye(Dt,U.lat)&&x?Ae=U.lat:!ye(U.lon,Ae)&&P?Dt=U.lon:(Dt=U.lon,Ae=U.lat));let fe=Math.hypot(We(Dt-U.lon)*Qt,Ae-U.lat)*tn;U.mv=fe>.2,U.w+=fe,U.lon=We(Dt),U.lat=Ae}else st?.f&&T-(st.r||0)>500&&(st.r=T,U.path=Kt(st.f)),U.mv=U.path.length>0,U.mv&&Cn(U,U.path.length>3||st?450:390,tt),!U.path.length&&st&&nn();for(let nt of Z){if(nt.hop>0&&(nt.hop=Math.max(0,nt.hop-tt*2.4)),nt.use)if(T>nt.until||!k.includes(nt.use.o))ka(nt,T);else{Ga(nt,$?j:0);continue}if(nt.to&&!nt.path.length){if(k.includes(nt.to.o)&&!Z.some(Gt=>Gt!==nt&&Gt.use&&Gt.use.o===nt.to.o&&Gt.use.j===nt.to.j)){nt.use=nt.to,nt.until=T+Ie(14e3,28e3),nt.to=null,nt.mv=!1,Math.hypot(We(U.lon-nt.lon),U.lat-nt.lat)<26&&!$t&&q==="go"&&Math.random()<.5&&($t={a:nt,t:O.talk(nt.line++,nt.k,nt.use.o.n),end:T+4600});continue}nt.to=null}if(!nt.path.length&&$&&T>nt.wait&&st?.f!==nt&&Math.random()<.6){let Gt=[];for(let Qt of k)Qt.id&&Qt.id[0]==="d"&&ec[Qt.n]&&Math.abs(We(Qt.lon-nt.lon))<80&&ec[Qt.n].forEach((Dt,Ae)=>{Z.some(fe=>fe.use?.o===Qt&&fe.use.j===Ae||fe.to?.o===Qt&&fe.to.j===Ae)||Gt.push({o:Qt,j:Ae})});if(Gt.length){let Qt=Gt[Math.random()*Gt.length|0],Dt=ae([nt.lon,nt.lat],Me(Qt.o));Dt.length&&(nt.to=Qt,nt.path=Dt,nt.hx=Qt.o.lon,nt.hy=Qt.o.lat-5)}}if(nt.path.length)nt.mv=!0,Cn(nt,nt.to?170:130,tt);else if(nt.mv=!1,$&&T>nt.wait&&(nt.wait=T+Ie(7e3,18e3),st?.f!==nt)){let Gt=gt(nt.hx+Ie(-13,13),nt.hy+Ie(-7,8));nt.path=se([nt.lon,nt.lat],Gt)?[Gt]:[]}zs(nt,j)}if(o){o.hop>0&&(o.hop=Math.max(0,o.hop-tt*2.2));let nt=T<o.say;xi(o.b.g,o.at.lon,o.at.lat,0,Cr(o.at.lon,o.at.lat)+(o.hop>0?Math.sin(o.hop*Math.PI)*22:0)),Ua(o,!1,0,$?j:0,(j+3)%4.6<.13),o.b.arms[1].rotation.z=$&&nt?2.3+Math.sin(j*9)*.28:0,$&&nt?o.b.hd.rotation.x=Math.sin(j*10)*.05:o.b.hd.rotation.x=0}if(l){l.hop>0&&(l.hop=Math.max(0,l.hop-tt*2.2));let nt=T<l.say;xi(l.b.g,l.at.lon,l.at.lat,-.35,Cr(l.at.lon,l.at.lat)+(l.hop>0?Math.sin(l.hop*Math.PI)*22:0)),Ua(l,!1,0,$?j:0,(j+1.4)%4.1<.13);{let Gt=j%44-9,Qt=!$||Gt<0||Gt>8?1:Gt<.4?1-Gt*2.2:Gt<2?.12:Math.min(1,.12+.88*Ki(2,7,Gt));l.b.arms[-1].scale.setScalar(Qt)}l.b.arms[1].rotation.z=$&&(nt||j%19<1.8)?2.3+Math.sin(j*9)*.28:0}if(c){let nt=$?Math.max(0,1-(T-c.t)/420):0;c.g.scale.setScalar((Bs[c.n]||1.2)*(1+Math.sin(nt*9)*.12*nt)),c.r.material.opacity=.55+($?Math.sin(j*5)*.25:.2)}for(let nt of h.values())nt.hop>0&&(nt.hop=Math.max(0,nt.hop-tt*2.4)),nt.mv=nt.path.length>0,nt.mv&&Cn(nt,nt.sp||440,tt),zs(nt,j);if(zs(U,j),q==="sit"&&(U.b.g.position.addScaledVector(ic(U.lon,U.lat),15),at.pose(U.b,$?j:0,O.state,1,O.act,0)),Q.visible){let nt=(T-Q.t)/650;nt>1?Q.visible=!1:(Q.scale.setScalar(.6+nt),Q.material.opacity=1-nt)}for(let nt of A)xi(nt.c,nt.lon+($?j*nt.v:0),nt.lat,0,nt.h);let R=q==="title",I=ie;q==="sit"&&(I=d.aspect>1.1?520:760),q==="board"&&(I=330),q==="chat"&&(I=d.aspect>1.1?430:860),q==="back"&&(I=d.aspect>1.1?1500:1900),R&&(I=wt()*.98,$&&!Xt.size&&(ne+=tt*7));let w=$?1-Math.pow(Yt?.16:.012,tt):1;St+=(I-St)*w,Yt&&Math.abs(St-ie)<60&&(Yt=0);let G=R?{lon:We((_t?.lon??0)+0),lat:_t?.lat??6}:_t||{lon:U.lon,lat:U.lat};R&&!_t&&(G.lon=We(ne)),q==="go"&&!_t&&(G.lat+=9*Ki(1200,2900,St));let ct=$?1-Math.pow(.004,tt):1;q==="sit"&&(G.lat=-15.5),q==="board"&&(G.lon=-3,G.lat=-15.5),q==="chat"&&(G.lon=o.at.lon,G.lat=o.at.lat),Rt.lon=We(Rt.lon+We(G.lon-Rt.lon)*ct),Rt.lat+=(G.lat-Rt.lat)*ct;let et=Lr=Ki(1200,2900,St),ut=(33+et*20-Ki(900,480,St)*11)*Ce,It=ic(Rt.lon,Rt.lat),At=new z(Math.sin(Rt.lat*Ce)*Math.sin(Rt.lon*Ce),-Math.cos(Rt.lat*Ce),Math.sin(Rt.lat*Ce)*Math.cos(Rt.lon*Ce)),Zt=It.clone().multiplyScalar(Ui+95+(d.aspect<.8?-30:0)),Ut=Zt.clone().addScaledVector(At,St*Math.cos(ut)).addScaledVector(It,St*Math.sin(ut)),jt=It.clone().multiplyScalar(St*.9+Ui*.1).addScaledVector(At,St*.44);d.position.lerpVectors(Ut,jt,et),Ct.copy(Zt).multiplyScalar(1-et),(R||et>0)&&(Ct.y+=0),d.up.copy(It).multiplyScalar(1-et).addScaledVector(At,-et*.999-1e-4).normalize(),d.lookAt(Ct),d.setViewOffset(f.clientWidth,f.clientHeight,q==="chat"?d.aspect>1.1?f.clientWidth*.24:0:q==="sit"&&d.aspect>1.1?f.clientWidth*.13:q==="go"?-(O.shift||0):0,R?-f.clientHeight*.2:q==="chat"?d.aspect>1.1?-f.clientHeight*.04:f.clientHeight*.27:q==="sit"&&d.aspect<=1.1?f.clientHeight*.22:q==="go"?f.clientHeight*.055*et:0,f.clientWidth,f.clientHeight);let te=new z(Math.cos(Rt.lon*Ce),0,-Math.sin(Rt.lon*Ce));if(p.target.position.copy(It).multiplyScalar(Ui),p.position.copy(p.target.position).addScaledVector(It,1500).addScaledVector(te,-900).addScaledVector(At,900),p.target.updateMatrixWorld(),g.shadowMap.autoUpdate=!1,g.shadowMap.needsUpdate=!(e=(e+1)%(U.path.length||Yt||q==="title"?2:4))||e<0,g.render(y,d),Va(),t&&--t<3&&document.visibilityState==="visible"){let nt=new Uint8Array(4),Gt=g.getContext(),Qt=()=>Gt.readPixels(0,0,1,1,Gt.RGBA,Gt.UNSIGNED_BYTE,nt);Qt();let Dt=performance.now();g.shadowMap.needsUpdate=!1,g.render(y,d),Qt();let Ae=performance.now()-Dt;if(zn.ms=Ae,t<2){let fe=Ae>45?3:Ae>22?2:n;fe>n?(n=fe,a(),Pt(),t=3):n>2&&Ae>55&&(t=0,D({id:"slow"}))}B=performance.now()}if(document.visibilityState==="visible"&&q!=="back")if(N>.042&&N<1.5){if(we+=N>.12?3:1,we>=45)if(we=0,n<3){n++;try{localStorage["matcha-mcat-plan-q2"]=n}catch{}a(),Pt()}else N>.1&&++s>1&&D({id:"slow"})}else we=Math.max(0,we-1.5);!document.hidden&&!zn.pause&&(S=requestAnimationFrame(Qi))},ze=()=>{!S&&g&&q!=="off"&&(S=requestAnimationFrame(Qi))};addEventListener("keydown",T=>{let N=T.key.toLowerCase();!/^(go|lib)$/.test(q)||T.metaKey||T.ctrlKey||T.altKey||/^(input|textarea|select)$/i.test(T.target.tagName)||(/^(arrow(up|down|left|right)|[wasd])$/.test(N)?(T.preventDefault(),Ht[N]||(D({id:"close"}),D({id:"walked"})),Ht[N]=1,ze()):N==="+"||N==="="?rt(.8):N==="-"&&rt(1.25))}),addEventListener("keyup",T=>delete Ht[T.key.toLowerCase()]),addEventListener("blur",()=>{Ht={},Xt.clear()}),at=(()=>{let T=[],N,tt,j,$,x="",P,R=[],I=[],w={x:0,z:420,path:[],w:0,yw:Math.PI,y:Math.PI,o:1},G=null,ct="idle",et=1,ut=1,It=0,At=0,Zt=0,Ut=[],jt,te,nt,Gt,Qt="",Dt=0,Ae=-760,fe=-440,Oe=38,Je=24,kn=40,Kn=[[-430,-150],[0,-150],[430,-150],[-235,150],[235,150]],yi=mt=>mt.flatMap(([Et,Tt])=>[[Et-85,Tt-92],[Et+85,Tt-92]]),Ne=Kn,Te=yi(Kn),Gn={cat:0,bunny:3,bear:5,frog:6,fox:9,capy:4},$e={shelfw:"#8a5a3a",wall:"#a5785a",wall2:"#8f6448",floor:"#d3a273",rug:"#6b8a50",tab:"#b97f50",chair:"#9a6540"},fn={shelfw:"#e9d3b0",wall:"#f3dcd0",wall2:"#e6c3b6",floor:"#e2b98c",rug:"#d98f86",tab:"#e0b684",chair:"#cf9d6c"},Qn={shelfw:"#7a4f35",wall:"#dfe6cf",wall2:"#7f9a6a",floor:"#c4946a",rug:"#c98a5f",tab:"#a8744d",chair:"#6f8f5c"},Ha=(mt,Et=430,Tt=190)=>{let ee=new le;H(ee,mt,0,0,0,Tt,Et,60,5);let re=Math.floor(Et/72);for(let he=0;he<re;he++){H(ee,"#5d3c28",0,14+he*70,6,Tt-18,60,50,2);let Pe=-Tt/2+16,Be=0,qe=["#7fa3bd","#cb6f5b","#86ad66","#a48bbb","#e9b23a","#dd8296","#f3e6cc","#5f8f8a"];for(;Pe<Tt/2-18;){let vn=9+(Be*5+he*3)%8,Vn=36+(Be*7+he*5)%18;if((Be*3+he)%11===7)X(ee,"#86ad66",Pe+12,26+he*70+12,22,13,13,11),xt(ee,"#fffaf0",Pe+12,14+he*70,22,8,6,12),Pe+=30;else{let In=Ue(new ri(vn-1,Vn,34),qe[(Be+he*2)%8],Pe+vn/2,14+he*70+Vn/2,16,ee);Be%9===4&&(In.rotation.z=.12),Pe+=vn}Be++}}return H(ee,mt,0,Et,0,Tt+14,16,68,4),Qe(ee)},Md=mt=>{let Et=new le;H(Et,mt.tab,0,64,0,350,12,120,5);for(let[ee,re]of[[-155,-42],[155,-42],[-155,42],[155,42]])xt(Et,mt.chair,ee,0,re,6,8,66);xt(Et,"#c9a04a",0,76,-14,13,15,5),xt(Et,"#c9a04a",0,80,-14,2.6,2.6,34);let Tt=Ue(new Ei(9,24,19,18),"#3f8f63",0,121,-14,Et);return X(Et,Ve("#ffe9ae",{emissive:1}),0,112,-14,13,6,13),H(Et,"#cb6f5b",-150,76,20,40,9,28,2),H(Et,"#7fa3bd",-148,85,18,36,8,26,2),H(Et,"#e9b23a",148,76,-10,36,9,28,2),Qe(Et)},Sd=()=>{let mt=new le;for(let Et of[-1,1]){let Tt=H(mt,"#fffaf0",Et*18,0,0,35,4,46,1.4);Tt.rotation.z=Et*.07;for(let ee=0;ee<5;ee++)H(mt,"#c9bfa4",Et*18,4.6,-15+ee*7,24-ee%3*4,.8,1.6,.3)}return H(mt,"#6f8fa3",0,-1.5,0,76,2.5,50,1),Qe(mt)},bd=mt=>{let Et=new le;H(Et,mt.chair,0,34,0,66,8,58,4),H(Et,mt.chair,0,44,-28,66,52,8,5);for(let Tt of[-27,27])for(let ee of[-22,22])xt(Et,mt.chair,Tt,0,ee,4,4.6,36);return H(Et,"#d8836f",0,41,0,58,7,50,4),Qe(Et)},$h=()=>{let mt=O.place==="library",Et=O.place==="cafe",Tt=mt?$e:Et?Qn:fn,ee=O.place+"|"+O.theme;if(ee===x)return;let re=x.split("|")[0];x=ee,Ne=mt||Et?Kn:[[0,-60]],Te=yi(Ne),re!==O.place&&(G=null),P&&N.remove(P),P=new le,N.add(P);let he=(Vt,oe,pe,ln,jn=0)=>(Vt.position.set(oe,pe,ln),Vt.rotation.y=jn,P.add(Vt),Vt),Pe=new le;H(Pe,Tt.floor,0,-20,0,1640,20,1e3,3);for(let Vt=0;Vt<17;Vt++)Ue(new ri(1640,1,3),("#00000022".slice(0,7)==="#000000","#b98a5e"),0,.6,-480+Vt*60,Pe);H(Pe,Tt.wall,0,0,-510,1640,620,20,2),H(Pe,Tt.wall,-820,0,0,20,620,1e3,2),H(Pe,Tt.wall,820,0,0,20,620,1e3,2),H(Pe,Tt.wall2,0,0,-498,1620,40,10,2),H(Pe,Tt.wall2,0,596,-498,1640,24,26,4),H(Pe,Tt.wall2,-806,0,0,10,40,1e3,2),H(Pe,Tt.wall2,806,0,0,10,40,1e3,2),he(Qe(Pe),0,0,0);let Be=new le,qe=xt(Be,Tt.rug,0,1,0,420,420,3,22);qe.scale.z=.5;let vn=xt(Be,"#fbeedd",0,2,0,370,370,3,22);vn.scale.z=.48;let Vn=xt(Be,Tt.rug,0,3,0,340,340,3,22);Vn.scale.z=.47,he(Qe(Be),0,0,20);let In=Ha(Tt.shelfw);for(let Vt of mt?[-700,-490,-140,140,490,700]:Et?[]:[-700,700])he(In.clone(),Vt,0,-468);for(let Vt of mt?[-330,-120,90,300]:Et?[]:[-300])for(let oe of[-1,1])he(In.clone(),oe*782,0,Vt,-oe*Math.PI/2);R=[];for(let Vt of mt?[-315,315]:[-380,0,380]){let oe=new Ts,pe=mt?66:115,ln=mt?210:190;oe.moveTo(-pe,0),oe.lineTo(pe,0),oe.lineTo(pe,ln),oe.absarc(0,ln,pe,0,Math.PI),oe.lineTo(-pe,0);let jn=new rn(new _r(oe,{depth:1,bevelEnabled:!1,curveSegments:20}),new si({map:Gt})),ms=jn.geometry.attributes.uv,qa=jn.geometry.attributes.position;for(let Fr=0;Fr<ms.count;Fr++)ms.setXY(Fr,(qa.getX(Fr)+pe)/(2*pe),qa.getY(Fr)/(ln+pe));jn.position.set(Vt,170,-499),P.add(jn),R.push(jn);let gs=new le;ve(gs,"#fffaf0",[[-pe,0,0],[-pe,ln*.5,0],[-pe,ln,0],[-pe*.71,ln+pe*.71,0],[0,ln+pe,0],[pe*.71,ln+pe*.71,0],[pe,ln,0],[pe,ln*.5,0],[pe,0,0]],8),H(gs,"#fffaf0",0,-12,8,pe*2+44,14,30,4),H(gs,"#fffaf0",0,0,0,7,ln+pe-4,7,2),H(gs,"#fffaf0",0,ln*.55,0,pe*2,7,7,2),he(Qe(gs),Vt,170,-492)}let mn=Md(Tt),Fn=bd(Tt),ge=Sd();Ne.forEach(([Vt,oe])=>he(mn.clone(),Vt,0,oe)),pc=[],Te.forEach(([Vt,oe])=>{{let pe=he(Fn.clone(),Vt,0,oe-6);pe.scale.y=1.3}pc.push(he(ge.clone(),Vt,77,oe+62))});let on=()=>{let Vt=new le;return $n.plant(Vt),Qe(Vt)},Sn=on();for(let[Vt,oe]of[[-690,400],[690,400],...mt?[]:[[-560,-430],[560,-430]]])he(Sn.clone(),Vt,0,oe).scale.setScalar(1.5);let sn=new le;xt(sn,"#5d4a3a",0,40,0,2,2,190),Ue(new Ei(20,58,42,18),mt?"#3f8f63":"#fffaf0",0,20,0,sn),X(sn,Ve("#fff0c0",{emissive:1}),0,2,0,20,14,20);let Ye=Qe(sn);for(let Vt of[-430,0,430])he(Ye.clone(),Vt,430,0);if(Et){let Vt=new le;H(Vt,"#7a4f35",0,0,0,560,104,86,6),H(Vt,"#f3e6cc",0,104,0,590,12,104,4);for(let pe=0;pe<9;pe++)H(Vt,"#8f6448",-248+pe*62,14,44,50,76,4,3);H(Vt,"#c9ced0",-170,116,-8,120,78,60,8),H(Vt,"#5b6468",-170,132,24,92,34,10,4),xt(Vt,"#40392b",-196,116,30,7,7,16),xt(Vt,"#40392b",-144,116,30,7,7,16);for(let pe=0;pe<4;pe++)xt(Vt,"#fffaf0",-60+pe*30,116,10,11,8,18);H(Vt,"#fffaf0",150,116,0,150,6,60,3),[["#d99a55",104],["#b9713f",150],["#e2b56f",196]].forEach(([pe,ln])=>X(Vt,pe,ln,132,0,22,13,18)),he(Qe(Vt),0,0,-418);let oe=new le;for(let pe of[-190,190]){H(oe,"#5b4636",pe,0,0,150,170,8,4),H(oe,"#33403a",pe,10,4,130,150,6,3);for(let ln=0;ln<5;ln++)H(oe,"#f3efe0",pe-8,30+ln*25,8,86-ln%3*18,5,1,.4)}he(Qe(oe),0,250,-494)}if(!mt&&!Et){let Vt=new le;H(Vt,"#b97f50",0,0,0,240,46,380,8),H(Vt,"#fffaf0",0,46,0,228,34,366,14),H(Vt,"#d98f86",0,58,60,236,34,250,14),H(Vt,"#fbeedd",0,80,-52,236,14,34,7),X(Vt,"#fffdf6",-52,92,-140,50,20,34),X(Vt,"#fffdf6",52,92,-140,50,20,34),H(Vt,"#a8744d",0,0,-196,256,150,16,10),he(Qe(Vt),-560,0,-150)}if(!mt&&!Et){let Vt=new le;for(let oe=0;oe<34;oe++){let pe=-790+oe*48;X(Vt,Ve(["#ffd873","#ffb3a1","#fff0c0"][oe%3],{emissive:1}),pe,560-Math.abs(Math.sin(oe/34*Math.PI*4))*46,-488,7)}he(Qe(Vt),0,0,0)}jt=new Uint8Array(Oe*Je);let dn=(Vt,oe,pe,ln)=>{for(let jn=0;jn<Je;jn++)for(let ms=0;ms<Oe;ms++){let qa=Ae+ms*kn+20,gs=fe+jn*kn+20;Math.abs(qa-Vt)<pe&&Math.abs(gs-oe)<ln&&(jt[jn*Oe+ms]=1)}};Ne.forEach(([Vt,oe])=>dn(Vt,oe-10,195,88));for(let Vt of[-1,1])dn(Vt*760,0,60,440);Et&&dn(0,-418,300,70),!mt&&!Et&&dn(-560,-150,150,220),Kh()},Kh=()=>{let mt=O.place==="room",Et=mt?[]:dd.filter(Tt=>Tt!==O.pet).slice(0,Math.max(3,O.folk||0));for(let Tt of Ut)N.remove(Tt.b.g);Ut=Et.map((Tt,ee)=>{let re=Rr(Tt,0),he=Gn[Tt];return re.g.position.set(Te[he][0],48,Te[he][1]-3),N.add(re.g),{k:Tt,b:re,i:he,o:ee*1.7}}),G&&(Ut.some(Tt=>Tt.i===G.i)||!Te[G.i])&&(G=null)},Wa=(mt,Et)=>[Math.max(0,Math.min(Oe-1,(mt-Ae)/kn|0)),Math.max(0,Math.min(Je-1,(Et-fe)/kn|0))],Xa=(mt,Et)=>mt>Ae&&Et>fe&&mt<Ae+Oe*kn&&Et<fe+Je*kn&&!jt[Wa(mt,Et)[1]*Oe+Wa(mt,Et)[0]],Qh=(mt,Et)=>{let Tt=Wa(w.x,w.z),ee=Wa(mt,Et),re=ge=>!jt[ge[1]*Oe+ge[0]],he=ge=>{if(re(ge))return ge;let on=ge,Sn=1e9;for(let sn=0;sn<Je;sn++)for(let Ye=0;Ye<Oe;Ye++)if(!jt[sn*Oe+Ye]){let dn=(Ye-ge[0])**2+(sn-ge[1])**2;dn<Sn&&(Sn=dn,on=[Ye,sn])}return on};Tt=he(Tt),ee=he(ee);let Pe=new Int32Array(Oe*Je).fill(-1),Be=[Tt[1]*Oe+Tt[0]],qe=ee[1]*Oe+ee[0];Pe[Be[0]]=Be[0];for(let ge=0;ge<Be.length;ge++){let on=Be[ge];if(on===qe)break;let Sn=on%Oe,sn=on/Oe|0;for(let[Ye,dn]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let Vt=Sn+Ye,oe=sn+dn;if(Vt<0||oe<0||Vt>=Oe||oe>=Je)continue;let pe=oe*Oe+Vt;Pe[pe]>=0||jt[pe]||Ye&&dn&&(jt[sn*Oe+Vt]||jt[oe*Oe+Sn])||(Pe[pe]=on,Be.push(pe))}}if(Pe[qe]<0)return[];let vn=[];for(let ge=qe;ge!==Be[0];ge=Pe[ge])vn.push([Ae+ge%Oe*kn+20,fe+(ge/Oe|0)*kn+20]);vn.reverse();let Vn=[],In=(ge,on)=>{let Sn=Math.hypot(on[0]-ge[0],on[1]-ge[1]);for(let sn=1;sn<Sn/12;sn++)if(!Xa(ge[0]+(on[0]-ge[0])*sn*12/Sn,ge[1]+(on[1]-ge[1])*sn*12/Sn))return!1;return!0},mn=[w.x,w.z],Fn=0;for(;Fn<vn.length;){let ge=Fn;for(let on=Fn+1;on<vn.length;on++)In(mn,vn[on])&&(ge=on);Vn.push(mn=vn[ge]),Fn=ge+1}return Vn},uc=()=>Te.map((mt,Et)=>Et).filter(mt=>!Ut.some(Et=>Et.i===mt)),fc=mt=>{D({id:"close"}),G={i:mt,go:1},w.path=[...Qh(Te[mt][0],Te[mt][1]-70),[Te[mt][0],Te[mt][1]-52],[Te[mt][0],Te[mt][1]-3]],ze()},dc=(mt,Et,Tt,ee,re="",he=1)=>{let Pe=Tt==="on",Be=Tt==="break",qe=Be?Et%22/22:0,vn=Be&&qe<.45,Vn=Be&&qe>.5&&qe<.8?Math.sin((qe-.5)/.3*Math.PI):0,In=Vn*Vn*(3-2*Vn),mn=ud(mt,Be?"matcha":re,he,!Be||vn,Et,ee);for(let ge of[-1,1])mt.legs[ge].rotation.x=he?-.95:-1.35,mt.legs[ge].position.y=he?-86:-70,mn?(mt.arms[ge].rotation.x=mn.arm[0]-(mn.s||0)*.45+(mn.type?Math.sin(Et*9+ge*1.4+ee)*.07:mn.w&&ge>0?Math.sin(Et*8+ee)*.07:0)-(he&&!mn.table?.15:0),mt.arms[ge].rotation.z=ge*mn.arm[1]+(mn.w&&ge>0?Math.sin(Et*3.4+ee)*.08:0)):(mt.arms[ge].rotation.x=-1.15,mt.arms[ge].rotation.z=0);if(mt.up.position.y=Math.sin(Et*1.8+ee)*.9,mt.up.rotation.set(.06-In*.16,0,In*Math.sin(Et*1.5)*.16),In)for(let ge of[-1,1])mt.arms[ge].rotation.x=-1.15-In*1.75,mt.arms[ge].rotation.z=ge*-.28*In;mt.hd.rotation.set(Be?vn?.08:.24-In*.42:Pe?.2+Math.sin(Et*.7+ee)*.05:.05,Be?0:Math.sin(Et*.35+ee)*.14,Math.sin(Et*.9+ee)*.03);let Fn=Be&&!vn||(Et+ee*2.3)%4.4<.13;mt.h.visible=!Fn,mt.z.visible=Fn},wd=mt=>{let Et={day:["#8fd0ee","#eef8ef"],sunset:["#f29a8b","#fde1b0"],night:["#1b2550","#55629c"]}[O.time||"day"],Tt=nt.getContext("2d"),ee=Tt.createLinearGradient(0,0,0,160);if(ee.addColorStop(0,Et[0]),ee.addColorStop(1,Et[1]),Tt.fillStyle=ee,Tt.fillRect(0,0,96,160),O.time==="night"){Tt.fillStyle="#fff";for(let re=0;re<14;re++)Tt.fillRect(re*37%96,re*23%90,1.6,1.6)}else{Tt.fillStyle="#ffffffc0";let re=mt*3%150-30;Tt.beginPath(),Tt.arc(re,44,12,0,7),Tt.arc(re+14,40,15,0,7),Tt.arc(re+30,46,11,0,7),Tt.fill()}if(Tt.fillStyle={day:"#8fbf6d",sunset:"#8a8f5e",night:"#33446a"}[O.time||"day"],Tt.beginPath(),Tt.ellipse(30,168,70,44,0,0,7),Tt.ellipse(90,172,60,36,0,0,7),Tt.fill(),O.wx==="rain"){Tt.fillStyle="#5b73874a",Tt.fillRect(0,0,96,160),Tt.strokeStyle="#ffffffb0",Tt.lineWidth=1.3;for(let re=0;re<34;re++){let he=(re*47+mt*230)%180-10,Pe=(re*29+he*-.15+200)%96;Tt.beginPath(),Tt.moveTo(Pe,he),Tt.lineTo(Pe-1.6,he+9),Tt.stroke()}}else if(O.wx==="snow"){Tt.fillStyle="#fff";for(let re=0;re<40;re++){let he=(re*41+mt*22)%170;Tt.beginPath(),Tt.arc((re*31+Math.sin(mt+re)*6+96)%96,he,1.7+re%2*.8,0,7),Tt.fill()}}Gt.needsUpdate=!0},Ur=0,pc=[],Ad=["read","laptop","write","cards","matcha"],Td=mt=>{S=0;let Et=Math.max(0,Math.min(.05,(mt-B)/1e3||0)),Tt=mt/1e3,ee=!xe();B=mt,(!Ur||ee&&mt-Ur>(O.wx&&O.wx!=="clear"?60:400))&&(Ur=mt,wd(Tt));let re=(Ht.arrowright||Ht.d?1:0)-(Ht.arrowleft||Ht.a?1:0),he=(Ht.arrowdown||Ht.s?1:0)-(Ht.arrowup||Ht.w?1:0),Pe=U.b,Be=!1;if((re||he)&&!(G&&!G.go&&O.state==="on")){G&&(G.go||(w.z=Te[G.i][1]-64,D({id:"stand"})),G=null),w.path=[];let Ye=Math.hypot(re,he),dn=330*Et,Vt=w.x+re/Ye*dn,oe=w.z+he/Ye*dn;Xa(Vt,oe)||(Xa(Vt,w.z)?oe=w.z:Xa(w.x,oe)?Vt=w.x:(Vt=w.x,oe=w.z)),Be=Math.hypot(Vt-w.x,oe-w.z)>.1,w.w+=Math.hypot(Vt-w.x,oe-w.z),w.x=Vt,w.z=oe,w.yw=Math.atan2(re,he)}else if(w.path.length){Be=!0;let Ye=340*Et;for(;Ye>0&&w.path.length;){let[dn,Vt]=w.path[0],oe=Math.hypot(dn-w.x,Vt-w.z);oe>2&&(w.yw=Math.atan2(dn-w.x,Vt-w.z)),oe<=Ye?(w.x=dn,w.z=Vt,w.path.shift(),Ye-=oe,w.w+=oe):(w.x+=(dn-w.x)/oe*Ye,w.z+=(Vt-w.z)/oe*Ye,w.w+=Ye,Ye=0)}!w.path.length&&G?.go&&(G={i:G.i},w.yw=0,D({id:"seat",i:G.i}))}let qe=G&&!G.go,vn=(w.yw-w.y+Math.PI*3)%(Math.PI*2)-Math.PI;if(w.y+=vn*Math.min(1,Et*11),Pe.g.position.set(w.x,qe?48:0,w.z),Pe.g.rotation.set(0,qe?w.y*0:w.y,0),qe)dc(Pe,ee?Tt:0,O.state,1,O.act);else{for(let Ye of[-1,1])Pe.arms[Ye].rotation.z=0;Pe.hd.rotation.set(0,0,0),Ua({b:Pe,o:1},Be,w.w,Tt,!Be&&Tt%4.4<.13)}T[0].position.set(qe?Te[G.i][0]+(G.i%2?-85:85):0,170,qe?Te[G.i][1]+150:60),T[1].position.set(w.x*.2,380,-120),pc.forEach((Ye,dn)=>Ye.visible=!Ut.some(Vt=>Vt.i===dn)&&!(qe&&G.i===dn&&O.act&&O.act!=="none"));for(let Ye of Ut)dc(Ye.b,ee?Tt:0,"on",Ye.o,Ad[Ye.i%5]);let Vn=qe?Te[G.i][0]:w.x*.55,In=qe?Te[G.i][1]:w.z*.4-60,mn=ee?1-Math.pow(.03,Et):1,Fn=d.aspect>1.1,ge=qe?Fn?460:640:Fn?800:1080;Mn.x+=(Vn-Mn.x)*mn,Mn.z+=(In-Mn.z)*mn,Mn.d+=(ge*et-Mn.d)*mn,Mn.p+=((qe?17:29)-Mn.p)*mn,It+=(At-It)*mn;let on=(Mn.p+Zt)*Ce;tt.position.set(Mn.x+Math.sin(It)*Mn.d*Math.cos(on),96+Math.sin(on)*Mn.d,Mn.z+Math.cos(It)*Mn.d*Math.cos(on)),tt.lookAt(Mn.x,qe?112:90,Mn.z);let Sn=f.clientWidth,sn=f.clientHeight;tt.aspect=Sn/sn,tt.setViewOffset(Sn,sn,Fn&&qe?Sn*.13:0,Fn?0:qe?sn*.2:sn*.04,Sn,sn),g.render(N,tt),Ed(),!document.hidden&&!zn.pause&&(S=requestAnimationFrame(Qi))},Mn={x:0,z:200,d:1500,p:30},Ed=()=>{let mt=G?[]:uc(),Et="s"+mt.join();if(yt!==Et){yt=Et,_.innerHTML="";for(let ee of mt){let re=document.createElement("button");re.type="button",re.className="pin seat",re.textContent="Sit",re.setAttribute("aria-label",`Sit in seat ${ee+1}`),re.dataset.i=ee,_.append(re)}_.onclick=ee=>{let re=ee.target.closest(".seat");re&&fc(+re.dataset.i)}}let Tt=new z;[..._.children].forEach(ee=>{let re=Te[ee.dataset.i];Tt.set(re[0],128,re[1]).project(tt),ee.style.visibility=Math.abs(Tt.x)<1&&Math.abs(Tt.y)<1?"":"hidden",ee.style.transform=`translate(-50%,-50%) translate(${((Tt.x+1)*f.clientWidth/2).toFixed(1)}px,${((1-Tt.y)*f.clientHeight/2).toFixed(1)}px)`})},Rd=()=>{N=new bs,tt=new gn(36,1,20,6e3),$=new Cs("#fff7ea","#c79a74",2.3),j=new Is("#ffe9c4",1.9),j.position.set(-500,1100,700),j.castShadow=!0,j.shadow.mapSize.setScalar(bt?1024:2048),Object.assign(j.shadow.camera,{left:-1100,right:1100,top:900,bottom:-900,near:100,far:2600}),j.shadow.bias=-6e-4,j.shadow.normalBias=3,j.shadow.radius=4,N.add($,j),T=[0,1].map(()=>{let mt=new xa("#ffc46b",0,900,1.1);return N.add(mt),mt}),nt=document.createElement("canvas"),nt.width=96,nt.height=160,Gt=new fr(nt),Gt.colorSpace=An};return{frame:Td,pose:dc,enter(){N||Rd(),$h(),N.add(U.b.g),U.b.g.scale.setScalar(.86),Kh(),G?.go&&(G=null),G||(w.x=0,w.z=430,w.y=w.yw=Math.PI,w.path=[[0,330]],Object.assign(Mn,{x:0,z:240,d:1100,p:26})),Ur=0},leave(){U.b.pr&&(U.b.pr.visible=!1),N&&N.remove(U.b.g),y.add(U.b.g),U.b.arms[1].rotation.z=U.b.arms[-1].rotation.z=0,U.b.hd.rotation.set(0,0,0)},dress(){$h();let mt=O.time||"day";$.intensity={day:2.3,sunset:1.95,night:1.25}[mt],$.color.set({day:"#fff7ea",sunset:"#ffe0c4",night:"#b9b8e6"}[mt]),j.intensity={day:1.9,sunset:1.7,night:.8}[mt],j.color.set({day:"#ffe9c4",sunset:"#ffb27a",night:"#ffcf8a"}[mt]),Zh.emissiveIntensity={day:.35,sunset:.7,night:1.2}[mt],T[0].intensity={day:0,sunset:330,night:850}[mt],T[1].intensity={day:0,sunset:200,night:620}[mt],Ur=0,f.dataset.sky=mt},turn(mt,Et){At=Math.max(-.7,Math.min(.7,At-mt*.0035)),Zt=Math.max(-9,Math.min(26,Zt+Et*.08)),ze()},zoom(mt){et=Math.max(.55,Math.min(1.5,et*mt)),ze()},click(mt){if(G&&!G.go)return;Cd(mt);let Et=zt.ray.origin,Tt=zt.ray.direction,ee=-1,re=70;for(let Pe of uc()){let Be=new z(Te[Pe][0],80,Te[Pe][1]),qe=zt.ray.distanceToPoint(Be);qe<re&&(re=qe,ee=Pe)}if(ee>=0)return fc(ee);let he=-Et.y/Tt.y;he>0&&(G=null,w.path=Qh(Et.x+Tt.x*he,Et.z+Tt.z*he),ze())},sit(mt){let Et=uc();fc(mt??Et[Math.floor(Math.random()*Et.length)])},stand(){G&&!G.go&&(w.z=Te[G.i][1]-64,w.yw=Math.PI),G=null,ze()},get seated(){return!!(G&&!G.go)},get a(){return w}};function Cd(mt){let Et=g.domElement.getBoundingClientRect();F.set((mt.clientX-Et.left)/Et.width*2-1,1-(mt.clientY-Et.top)/Et.height*2),zt.setFromCamera(F,tt)}})();let hc=T=>at.frame(T),zn={ok(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},show(T,N){D=N.on,O=N,g||(Lt(T),a(),t=4);let tt=N.theme+JSON.stringify(N.built)+JSON.stringify([N.deco||[],N.land||[]]);tt!==Y&&(Y=tt,ht(),pt(),U&&([U.lon,U.lat]=gt(U.lon,U.lat),U.path=[]),Z.forEach(I=>{[I.lon,I.lat]=gt(I.lon,I.lat),I.path=[],I.to=null}),i=-1);let j=N.left==null?3:Math.min(6,N.left);if(j!==i){i=j;let I=k.find(w=>w.id==="today");if(I){let w=Na("board"+j);w.position.copy(I.g.position),w.quaternion.copy(I.g.quaternion),w.scale.copy(I.g.scale),W.remove(I.g),W.add(w),I.g=w}}let $=(I,w,G,ct,et)=>{let ut=Rr(I,ct,et,et!==void 0);y.add(ut.g);let[It,At]=gt(w,G);return{k:I,b:ut,st:ct,lon:It,lat:At,hx:It,hy:At,path:[],w:0,y:0,yw:0,o:Math.random()*6,hop:0,wait:performance.now()+Ie(300,2500),line:Math.floor(Math.random()*9)}};if(!U||U.k!==N.pet||U.st!==N.stage||U.cw!==N.coat){let I=U;I&&I.b.g.removeFromParent(),U=$(N.pet,I?.lon??5,I?.lat??-17.5,N.stage,N.coat),U.cw=N.coat,I&&q==="lib"&&N.mode==="lib"&&at.enter()}let x=[[-24,-12],[44,-12],[-14,29],[60,-9],[-70,-9]],P=[[-8,-19],[30,-13],[-40,10],[20,24],[64,14],[-62,28],[86,-12],[-96,-10],[36,20],[-22,14]],R=[...dd.filter(I=>I!==N.pet&&I!=="bunny").slice(0,N.folk),...(N.vg||[]).slice(0,n>1?5:10)];if(Z=Z.filter(I=>R.includes(I.k)||y.remove(I.b.g)&&0),R.forEach((I,w)=>Z.some(G=>G.k===I)||Z.push($(I,...oc[I]?P[Object.keys(oc).indexOf(I)]:x[w%5],0))),q!==N.mode){let I=q;if(q=N.mode,e=-3,_t=null,st=null,I==="sit"){U.lat=-18.5,U.lon=-25,U.path=[];for(let w of[-1,1])U.b.arms[w].rotation.z=0;U.b.hd.rotation.set(0,0,0),U.b.up.rotation.set(0,0,0)}q==="sit"&&(Object.assign(U,{lon:-25,lat:-15.5-7/tn,path:[],yw:0,y:0}),Rt={lon:-25,lat:-16}),Ht={},_.innerHTML="",yt="",$t=null,q==="lib"?at.enter():I==="lib"&&at.leave(),q==="go"?(N.at&&Object.assign(U,{lon:N.at[0],lat:N.at[1],path:[]}),I!=="go"&&!zn.been&&(zn.been=1,I==="title"?St=Math.max(St,3e3):(St=wt()*1.3,Rt={lon:U.lon-50,lat:U.lat+12}),Yt=1),ie=lt()):q==="title"&&(ne=Rt.lon,(I==="far"||I==="off")&&(St=wt()*1.25))}q==="chat"&&N.walk!==zn.wk&&(zn.wk=N.walk,o.hop=1,o.say=performance.now()+1700),q==="lib"&&at.dress(),f.dataset.mode=q,Pt(),Nr(),B=performance.now(),ze()},off(){q!=="off"&&(q="off",f&&(f.dataset.mode="off"),Ht={},S&&cancelAnimationFrame(S),S=0)},hold(T,N,tt=0){zn.drop(),c={n:T,y:tt,at:N,g:new le,r:new rn(new as(.86,1,40),new si({color:"#fffaf0",transparent:!0,opacity:.7,depthWrite:!1}))},c.g.add(Na(T));let[j,$]=Zi[T]||[20,20];c.r.scale.setScalar((Math.max(j,$)+14)*(Bs[T]||1.2)),y.add(c.g,c.r),U.path=[],st=null,$t=null;let x=Ze(T,...N||[U.lon+6,U.lat+1],tt);return ft(...x),_t={lon:x[0],lat:x[1]},ie=1050,Yt=0,ze(),c.at},turnIt(){c&&(c.y=(c.y+Math.PI/4)%(Math.PI*2),ft(...Ze(c.n,...c.at,c.y)),ze())},get held(){return c&&{n:c.n,at:[+c.at[0].toFixed(2),+c.at[1].toFixed(2),+c.y.toFixed(2)]}},drop(){c&&(y.remove(c.g,c.r),c=null,_t=null,ze())},guest(T,N){zn.out(T);let tt=Rr(N.pet,0,N.coat?"#fbfaf6":"#8cc3c8",!0);y.add(tt.g);let[j,$]=gt(...N.p||[8,-18]),x={gid:T,k:N.pet,n:N.n,b:tt,st:0,lon:j,lat:$,hx:j,hy:$,path:[],w:0,y:0,yw:0,o:Math.random()*6,hop:1,line:0};h.set(T,x),ze()},walk(T,N,tt){let j=h.get(T);j&&(tt&&tt.length?(Math.hypot(We(N[0]-j.lon),N[1]-j.lat)>12&&(j.lon=N[0],j.lat=N[1]),j.sp=450,j.path=tt.map($=>[...$])):(j.sp=Math.max(390,Math.hypot(We(N[0]-j.lon)*Math.cos(N[1]*Ce),N[1]-j.lat)*tn*3),j.path=[[...N]]),ze())},out(T){let N=h.get(T);N&&($t?.a===N&&($t=null),y.remove(N.b.g),h.delete(T),st?.f===N&&(st=null,U.path=[]),ze())},guests(){return[...h.keys()]},saysG(T,N,tt=5e3){let j=T==="me"?U:h.get(T);j&&(j.hop=T==="me"?0:1,$t={a:j,t:N,end:performance.now()+tt},ze())},put(T,N){let tt=gt(T,N);U.lon=tt[0],U.lat=tt[1],U.path=[],st=null,_t=null,Rt={lon:U.lon,lat:U.lat},ze()},get mine(){return{p:[+U.lon.toFixed(2),+U.lat.toFixed(2)],w:U.path.slice(0,40).map(T=>[+T[0].toFixed(2),+T[1].toFixed(2)]),id:U.path}},talkTo(T,N=6e3){l&&(l.hop=1,l.say=performance.now()+1800,$t={a:l,t:T,end:performance.now()+N},ze())},zoom:rt,sit:T=>at.sit(T),stand:()=>at.stand(),get seated(){return at.seated},snap(T,N){let tt=q,j=_.style.display,$=St,x={...Rt},P=g.getSize(new vt),R=g.getPixelRatio();g.setPixelRatio(1),g.setSize(T,N,!1);let I=new gn(36,T/N,20,14e3),w=ic(U.lon,U.lat+6),G=new z(0,-1,0);I.position.copy(w).multiplyScalar(6300*Math.max(1,1.04*N/T)),I.up.set(0,1,0),I.lookAt(0,0,0);let ct=p.position.clone(),et=p.target.position.clone();g.render(y,I);let ut=document.createElement("canvas");return ut.width=T,ut.height=N,ut.getContext("2d").drawImage(g.domElement,0,0),g.setPixelRatio(R),g.setSize(P.x,P.y,!1),ze(),ut},far:()=>{ie=ie>wt()*.75?Nt:wt(),_t=null,ze()},visit(T,N){let tt=k.find(j=>j.id===T&&(N==null||j.i===N));tt&&Ot({o:tt})},say(T,N=6e3){$t={a:U,t:T,end:performance.now()+N},ze()},hour(T){De=T,Nr(),ze()},spot(T="lamp"){return Ze(T,U.lon+7,U.lat+1)},hi(T){let N=Z.find(tt=>tt.k===T);N&&([N.lon,N.lat]=gt(U.lon+6,U.lat),N.hx=N.lon,N.hy=N.lat,N.path=[],N.hop=1,st={f:N},nn(),ze())},get at(){return U?[U.lon,U.lat]:[0,0]},get dbg(){return{animal:Rr,copyOf:Na,Scene:bs,PerspectiveCamera:gn,HemisphereLight:Cs,DirectionalLight:Is,get lvl(){return n},room:at,room4:Ze,gs:h,keep:l,using:ec,me:U,folk:Z,items:k,cam:d,rd:g,sc:y,route:ae,near:gt,blocked:ye,get dist(){return St},set dist(T){St=ie=T},look:Rt,mode:q}}};return zn})();})();
