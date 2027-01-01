(()=>{var Uu=0,th=1,Fu=2;var Ns=1,Ou=2,Sr=3,fs=0,Nn=1,Bn=2,Us=0,br=1,eh=2,nh=3,ih=4,Bu=5;var Fs=100,zu=101,ku=102,Gu=103,Vu=104,Hu=200,Wu=201,Xu=202,qu=203,sh=204,rh=205,Yu=206,Zu=207,Ju=208,$u=209,Ku=210,Qu=211,ju=212,tf=213,ef=214,wo=0,Ao=1,To=2,ir=3,Eo=4,Ro=5,Co=6,Io=7,sl=0,nf=1,sf=2,Ci=0,ah=1,oh=2,lh=3,ch=4,hh=5,uh=6,fh=7;var dh=300,qi=301,ds=302,Ma=303,Sa=304,Po=1e3,Si=1001,Lo=1002,cn=1003,rl=1004;var ph=1005;var Ln=1006,rf=1007;var Os=1008;var zn=1009,mh=1010,gh=1011,wr=1012,al=1013,mi=1014,Un=1015,gi=1016,ol=1017,ll=1018,Bs=1020,_h=35902,xh=35899,yh=1021,vh=1022,_i=1023,bi=1026,Ii=1027,cl=1028,hl=1029,ps=1030,ul=1031;var fl=1033,ba=33776,wa=33777,Aa=33778,Ta=33779,dl=35840,pl=35841,ml=35842,gl=35843,_l=36196,xl=37492,yl=37496,vl=37488,Ml=37489,Ea=37490,Sl=37491,bl=37808,wl=37809,Al=37810,Tl=37811,El=37812,Rl=37813,Cl=37814,Il=37815,Pl=37816,Ll=37817,Dl=37818,Nl=37819,Ul=37820,Fl=37821,Ol=36492,Bl=36494,zl=36495,kl=36283,Gl=36284,Ra=36285,Vl=36286;var qr=2300,Do=2301,So=2302,Vc=2303,Hc=2400,Wc=2401,Xc=2402;var af=3200;var Ca=0,of=1,Yi="",Tn="srgb",Yr="srgb-linear",Zr="linear",He="srgb";var bo=7680;var lf=519,cf=512,hf=513,uf=514,Mh=515,ff=516,df=517,Sh=518,bh=519,pf=35044;var wh="300 es",ti=2e3,sr=2001;function Rd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Cd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cd.Float16Array=Float16Array);function Id(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mf(){let n=Jr("canvas");return n.style.display="block",n}var jh={},rr=null;function Ah(...n){let t="THREE."+n.shift();rr?rr("log",t,...n):console.log(t,...n)}function gf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function xe(...n){n=gf(n);let t="THREE."+n.shift();if(rr)rr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function pe(...n){n=gf(n);let t="THREE."+n.shift();if(rr)rr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ei(...n){let t=n.join(" ");t in jh||(jh[t]=!0,xe(...n))}function _f(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var xf={[wo]:wo,[To]:Co,[Eo]:Eo,[ir]:Ro,[Ao]:Ao,[Co]:To,[Io]:Io,[Ro]:ir},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,No=180/Math.PI;function Ar(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function Pd(n,t){return(n%t+t)%t}function gc(n,t,e){return(1-e)*n+e*t}function Hl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Th(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ld(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Dd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==f||c!==u||h!==g){let p=l*f+c*u+h*g+d*x;p<0&&(f=-f,u=-u,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),R=Math.sin(M);m=Math.sin(m*M)/R,o=Math.sin(o*M)/R,l=l*m+f*o,c=c*m+u*o,h=h*m+g*o,d=d*m+x*o}else{l=l*m+f*o,c=c*m+u*o,h=h*m+g*o,d=d*m+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-o*u,t[e+2]=c*g+h*u+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new B,tu=new ni,Se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],x=s[0],p=s[3],m=s[6],M=s[1],R=s[4],b=s[7],L=s[2],w=s[5],_=s[8];return r[0]=a*x+o*M+l*L,r[3]=a*p+o*R+l*w,r[6]=a*m+o*b+l*_,r[1]=c*x+h*M+d*L,r[4]=c*p+h*R+d*w,r[7]=c*m+h*b+d*_,r[2]=f*x+u*M+g*L,r[5]=f*p+u*R+g*w,r[8]=f*m+u*b+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=e*d+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xc=new Se,eu=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){let n={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Yr]:{primaries:t,whitePoint:i,transfer:Zr,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:i,transfer:He,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}var Oe=Nd();function Hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vs,Uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vs===void 0&&(Vs=Jr("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hi(e[i]/255)*255):e[i]=Hi(e[i]);return{data:e,width:t.width,height:t.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ud=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}var Fd=0,vc=new B,Dn=class n extends wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Si,s=Si,r=Ln,a=Os,o=_i,l=zn,c=n.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Ar(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Po:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Po:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=dh;Dn.DEFAULT_ANISOTROPY=1;var Je=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,b=(u+1)/2,L=(m+1)/2,w=(h+f)/4,_=(d+x)/4,A=(g+p)/4;return R>b&&R>L?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=w/i,r=_/i):b>L?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=A/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=_/r,s=A/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fo=class extends wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Fo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$r=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ke=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,f,u,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,f,u,g,x,p)}set(t,e,i,s,r,a,o,l,c,h,d,f,u,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,x=c*d;e[0]=f+x*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,x=c*d;e[0]=f-x*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*l,u=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,Bd)}lookAt(t,e,i){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ts.crossVectors(i,Vn),ts.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ts.crossVectors(i,Vn)),ts.normalize(),Ya.crossVectors(Vn,ts),s[0]=ts.x,s[4]=Ya.x,s[8]=Vn.x,s[1]=ts.y,s[5]=Ya.y,s[9]=Vn.y,s[2]=ts.z,s[6]=Ya.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],x=i[6],p=i[10],m=i[14],M=i[3],R=i[7],b=i[11],L=i[15],w=s[0],_=s[4],A=s[8],O=s[12],I=s[1],V=s[5],W=s[9],k=s[13],q=s[2],D=s[6],j=s[10],X=s[14],at=s[3],G=s[7],ut=s[11],gt=s[15];return r[0]=a*w+o*I+l*q+c*at,r[4]=a*_+o*V+l*D+c*G,r[8]=a*A+o*W+l*j+c*ut,r[12]=a*O+o*k+l*X+c*gt,r[1]=h*w+d*I+f*q+u*at,r[5]=h*_+d*V+f*D+u*G,r[9]=h*A+d*W+f*j+u*ut,r[13]=h*O+d*k+f*X+u*gt,r[2]=g*w+x*I+p*q+m*at,r[6]=g*_+x*V+p*D+m*G,r[10]=g*A+x*W+p*j+m*ut,r[14]=g*O+x*k+p*X+m*gt,r[3]=M*w+R*I+b*q+L*at,r[7]=M*_+R*V+b*D+L*G,r[11]=M*A+R*W+b*j+L*ut,r[15]=M*O+R*k+b*X+L*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],x=t[7],p=t[11],m=t[15],M=l*u-c*f,R=o*u-c*d,b=o*f-l*d,L=a*u-c*h,w=a*f-l*h,_=a*d-o*h;return e*(x*M-p*R+m*b)-i*(g*M-p*L+m*w)+s*(g*R-x*L+m*_)-r*(g*b-x*w+p*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],x=t[13],p=t[14],m=t[15],M=e*o-i*a,R=e*l-s*a,b=e*c-r*a,L=i*l-s*o,w=i*c-r*o,_=s*c-r*l,A=h*x-d*g,O=h*p-f*g,I=h*m-u*g,V=d*p-f*x,W=d*m-u*x,k=f*m-u*p,q=M*k-R*W+b*V+L*I-w*O+_*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/q;return t[0]=(o*k-l*W+c*V)*D,t[1]=(s*W-i*k-r*V)*D,t[2]=(x*_-p*w+m*L)*D,t[3]=(f*w-d*_-u*L)*D,t[4]=(l*I-a*k-c*O)*D,t[5]=(e*k-s*I+r*O)*D,t[6]=(p*b-g*_-m*R)*D,t[7]=(h*_-f*b+u*R)*D,t[8]=(a*W-o*I+c*A)*D,t[9]=(i*I-e*W-r*A)*D,t[10]=(g*w-x*b+m*M)*D,t[11]=(d*b-h*w-u*M)*D,t[12]=(o*O-a*V-l*A)*D,t[13]=(e*V-i*O+s*A)*D,t[14]=(x*R-g*L-p*M)*D,t[15]=(h*L-d*R+f*M)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,g=r*d,x=a*h,p=a*d,m=o*d,M=l*c,R=l*h,b=l*d,L=i.x,w=i.y,_=i.z;return s[0]=(1-(x+m))*L,s[1]=(u+b)*L,s[2]=(g-R)*L,s[3]=0,s[4]=(u-b)*w,s[5]=(1-(f+m))*w,s[6]=(p+M)*w,s[7]=0,s[8]=(g+R)*_,s[9]=(p-M)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,h=1/o,d=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,e.setFromRotationMatrix(ci),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ti,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ti)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===sr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ti,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ti)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===sr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Hs=new B,ci=new ke,Od=new B(0,0,0),Bd=new B(1,1,1),ts=new B,Ya=new B,Vn=new B,iu=new ke,su=new ni,Ai=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zd=0,ru=new B,Ws=new ni,Bi=new ke,Za=new B,Or=new B,kd=new B,Gd=new ni,au=new B(1,0,0),ou=new B(0,1,0),lu=new B(0,0,1),cu={type:"added"},Vd={type:"removed"},Xs={type:"childadded",child:null},Mc={type:"childremoved",child:null},Sc=!0,bc=!0,En=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Ai,i=new ni,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Se}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Sc,this.matrixWorldAutoUpdate=bc,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Za.copy(t):Za.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Or,Za,this.up):Bi.lookAt(Za,Or,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vd),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc=t}};En.DEFAULT_UP=new B(0,1,0);var ue=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hd={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},vs={h:0,s:0,l:0};function wc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var fe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Oe.workingColorSpace){if(t=Pd(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let i=yf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return Oe.workingToColorSpace(An.copy(this),t),Math.round(Ce(An.r*255,0,255))*65536+Math.round(Ce(An.g*255,0,255))*256+Math.round(Ce(An.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(An.copy(this),e);let i=An.r,s=An.g,r=An.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Tn){Oe.workingToColorSpace(An.copy(this),t);let e=An.r,i=An.g,s=An.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(vs),hi.s===0&&(hi.h=vs.h),vs.s===0&&(vs.h=hi.h);let i=gc(hi.h,vs.h,e),s=gc(hi.s,vs.s,e),r=gc(hi.l,vs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new fe;fe.NAMES=yf;var Ts=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new B,zi=new B,Ac=new B,ki=new B,qs=new B,Ys=new B,hu=new B,Tc=new B,Ec=new B,Rc=new B,Cc=new Je,Ic=new Je,Pc=new Je,Kr=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ui.subVectors(s,e),zi.subVectors(i,e),Ac.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(zi),l=ui.dot(Ac),c=zi.dot(zi),h=zi.dot(Ac),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Cc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,i),Pc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Ic,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(t,e,i,s){return ui.subVectors(i,e),zi.subVectors(t,e),ui.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ui.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;qs.subVectors(s,i),Ys.subVectors(r,i),Tc.subVectors(t,i);let l=qs.dot(Tc),c=Ys.dot(Tc);if(l<=0&&c<=0)return e.copy(i);Ec.subVectors(t,s);let h=qs.dot(Ec),d=Ys.dot(Ec);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(qs,a);Rc.subVectors(t,r);let u=qs.dot(Rc),g=Ys.dot(Rc);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ys,o);let p=h*g-u*d;if(p<=0&&d-h>=0&&u-g>=0)return hu.subVectors(r,s),o=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(hu,o);let m=1/(p+x+f);return a=x*m,o=f*m,e.copy(i).addScaledVector(qs,a).addScaledVector(Ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ja.copy(i.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Br),$a.subVectors(this.max,Br),Zs.subVectors(t.a,Br),Js.subVectors(t.b,Br),$s.subVectors(t.c,Br),!Lc(Wd,Zs,Js,$s,$a)))return!1;es.subVectors(Js,Zs),ns.subVectors($s,Js),Ms.subVectors(Zs,$s);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Ms.z,Ms.y,es.z,0,-es.x,ns.z,0,-ns.x,Ms.z,0,-Ms.x,-es.y,es.x,0,-ns.y,ns.x,0,-Ms.y,Ms.x,0];return Lc(e,Zs,Js,$s,$a)?(Ka.crossVectors(es,ns),e=[Ka.x,Ka.y,Ka.z],Lc(e,Zs,Js,$s,$a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new B,new B,new B,new B,new B,new B,new B,new B],fi=new B,Ja=new Ti,Zs=new B,Js=new B,$s=new B,es=new B,ns=new B,Ms=new B,Br=new B,$a=new B,Ka=new B,Ss=new B,Wd=[1,0,0,0,1,0,0,0,1];function Lc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ss.fromArray(n,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),h=i.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pn=new B,Qa=new bt,Xd=0,Pn=class extends wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pf,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ld(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dd(t,this.array)}};var cr=class extends Pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var hr=class extends Pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var De=class extends Pn{constructor(t,e,i){super(new Float32Array(t),e,i)}},qd=new Ti,zr=new B,Dc=new B,ss=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Dc)),this.expandByPoint(zr.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yd=0,jn=new ke,Nc=new En,Ks=new B,Hn=new Ti,kr=new Ti,vi=new B,ja=new B,to=new B,xn=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rd(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,i){return jn.makeTranslation(t,e,i),this.applyMatrix4(jn),this}scale(t,e,i){return jn.makeScale(t,e,i),this.applyMatrix4(jn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,Hn.min),to.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint(to)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(ja.addVectors(Hn.min,kr.min),to.addVectors(Hn.max,kr.max),Hn.expandByPoint(ja),Hn.expandByPoint(to)):(Hn.expandByPoint(kr.min),Hn.expandByPoint(kr.max))}Hn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(Ks.fromBufferAttribute(t,c),vi.add(Ks)),s=Math.max(s,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new B,l[O]=new B;let h=new B,d=new B,f=new B,u=new bt,g=new bt,x=new bt,p=new B,m=new B;function M(O,I,V){c[O]=c[I]=c[V]=1,h.fromBufferAttribute(i,O),d.fromBufferAttribute(i,I),f.fromBufferAttribute(i,V),u.fromBufferAttribute(r,O),g.fromBufferAttribute(r,I),x.fromBufferAttribute(r,V),d.sub(h),f.sub(h),g.sub(u),x.sub(u);let W=1/(g.x*x.y-x.x*g.y);isFinite(W)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(W),m.copy(f).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(W),o[O].add(p),o[I].add(p),o[V].add(p),l[O].add(m),l[I].add(m),l[V].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let O=0,I=R.length;O<I;++O){let V=R[O],W=V.start,k=V.count;for(let q=W,D=Math.min(t.count,W+k);q<D;q+=3)M(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let b=new B,L=new B,w=new B,_=new B;function A(O){w.fromBufferAttribute(s,O),_.copy(w);let I=o[O];b.copy(I),b.sub(w.multiplyScalar(w.dot(I))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),L.crossVectors(_,I);let W=L.dot(l[O])<0?-1:1;a.setXYZW(O,b.x,b.y,b.z,W)}for(let O=0,I=i.count;O<I;++O)c[O]&&A(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[u++]}return new Pn(f,h,d)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new B,Zd=new B,Jd=new Se,di=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Uc.subVectors(i,e).cross(Zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jd.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$d=0,Wi=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=br,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){xe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new B,Fc=new B,eo=new B,no=new B,Qr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fc.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),no.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(eo),o=no.dot(this.direction),l=-no.dot(eo),c=no.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fc).addScaledVector(eo,f),u}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=i.x-a.x,M=i.y-a.y,R=i.z-a.z,b=Math.abs(l),L=Math.abs(c),w=Math.abs(h),_,A,O,I,V,W,k,q,D,j,X,at;if(b>=L&&b>=w?(O=l,W=d,D=g,at=m,l>=0?(_=c,A=h,I=f,V=u,k=x,q=p,j=M,X=R):(_=h,A=c,I=u,V=f,k=p,q=x,j=R,X=M)):L>=w?(O=c,W=f,D=x,at=M,c>=0?(_=h,A=l,I=u,V=d,k=p,q=g,j=R,X=m):(_=l,A=h,I=d,V=u,k=g,q=p,j=m,X=R)):(O=h,W=u,D=p,at=R,h>=0?(_=l,A=c,I=d,V=f,k=g,q=x,j=m,X=M):(_=c,A=l,I=f,V=d,k=x,q=g,j=M,X=m)),O===0)return null;let G=_/O,ut=A/O,gt=1/O,Ot=I-G*W,Me=V-ut*W,rt=k-G*D,xt=q-ut*D,qt=j-G*at,Wt=X-ut*at,Mt=qt*xt-Wt*rt,jt=Ot*Wt-Me*qt,_e=rt*Me-xt*Ot;if(s){if(Mt<0||jt<0||_e<0)return null}else if((Mt<0||jt<0||_e<0)&&(Mt>0||jt>0||_e>0))return null;let te=Mt+jt+_e;if(te===0)return null;let Jt=gt*(Mt*W+jt*D+_e*at);return(te>0?Jt<0:Jt>0)?null:this.at(Jt/te,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ii=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uu=new ke,bs=new Qr,io=new ss,fu=new B,so=new B,ro=new B,ao=new B,du=new B,pu=new B,mu=new B,oo=new bt,lo=new bt,co=new bt,Oc=new Je,ho=new Je,gu=new B,uo=new B,sn=class extends En{constructor(t=new xn,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ho.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Oc.fromBufferAttribute(a[c],e),o?ho.addScaledVector(Oc,d):ho.addScaledVector(Oc.sub(i),d))}i.add(ho)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(io.containsPoint(bs.origin)===!1&&(bs.intersectSphere(io,fu)===null||bs.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(uu.copy(r).invert(),bs.copy(t.ray).applyMatrix4(uu),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],M=Math.max(p.start,u.start),R=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let b=M,L=R;b<L;b+=3){let w=o.getX(b),_=o.getX(b+1),A=o.getX(b+2);s=fo(this,m,t,i,c,h,d,w,_,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){let M=o.getX(p),R=o.getX(p+1),b=o.getX(p+2);s=fo(this,a,t,i,c,h,d,M,R,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],M=Math.max(p.start,u.start),R=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let b=M,L=R;b<L;b+=3){let w=b,_=b+1,A=b+2;s=fo(this,m,t,i,c,h,d,w,_,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){let M=p,R=p+1,b=p+2;s=fo(this,a,t,i,c,h,d,M,R,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Kd(n,t,e,i,s,r,a,o){let l;if(t.side===Nn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===fs,o),l===null)return null;uo.copy(o),uo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(uo);return c<e.near||c>e.far?null:{distance:c,point:uo.clone(),object:n}}function fo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,so),n.getVertexAttribute("position",l,ro),n.getVertexAttribute("position",c,ao);let h=Kd(n,t,e,i,so,ro,ao,gu);if(h){let d=new B;Kr.getBarycoord(gu,so,ro,ao,d),s&&(n.getVertexAttribute("uv",o,oo),n.getVertexAttribute("uv",l,lo),n.getVertexAttribute("uv",c,co),h.uv=new bt().addScaledVector(oo,d.x).addScaledVector(lo,d.y).addScaledVector(co,d.z)),r&&(n.getVertexAttribute("uv1",o,oo),n.getVertexAttribute("uv1",l,lo),n.getVertexAttribute("uv1",c,co),h.uv1=new bt().addScaledVector(oo,d.x).addScaledVector(lo,d.y).addScaledVector(co,d.z)),a&&(n.getVertexAttribute("normal",o,du),n.getVertexAttribute("normal",l,pu),n.getVertexAttribute("normal",c,mu),h.normal=new B().addScaledVector(du,d.x).addScaledVector(pu,d.y).addScaledVector(mu,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};Kr.getNormal(so,ro,ao,f.normal),h.face=f,h.barycoord=d}return h}var jr=class extends Dn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=cn,h=cn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends Pn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new ke,_u=new ke,po=[],xu=new Ti,Qd=new ke,Gr=new sn,Vr=new ss,fr=class extends sn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qs),xu.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qs),Vr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(i),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),_u.multiplyMatrices(i,Qs),Gr.matrixWorld=_u,Gr.raycast(t,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,e.push(l)}po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jr(new Float32Array(s*this.count),s,this.count,cl,Un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new ss,jd=new bt(.5,.5),mo=new B,rs=class{constructor(t=new di,e=new di,i=new di,s=new di,r=new di,a=new di){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],x=r[9],p=r[10],m=r[11],M=r[12],R=r[13],b=r[14],L=r[15];if(s[0].setComponents(c-a,u-h,m-g,L-M).normalize(),s[1].setComponents(c+a,u+h,m+g,L+M).normalize(),s[2].setComponents(c+o,u+d,m+x,L+R).normalize(),s[3].setComponents(c-o,u-d,m-x,L-R).normalize(),i)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,u-f,m-p,L-b).normalize();else if(s[4].setComponents(c-l,u-f,m-p,L-b).normalize(),e===ti)s[5].setComponents(c+l,u+f,m+p,L+b).normalize();else if(e===sr)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=jd.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new ke,Bo=class n{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new rs),i[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new rs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ta=class extends Dn{constructor(t=[],e=qi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dr=class extends Dn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Dn{constructor(t,e,i=mi,s,r,a,o=cn,l=cn,c,h=bi,d=1){if(h!==bi&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ea=class extends Xi{constructor(t,e=mi,i=qi,s,r,a=cn,o=cn,l,c=bi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},si=class n extends xn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(d,2));function g(x,p,m,M,R,b,L,w,_,A,O){let I=b/_,V=L/A,W=b/2,k=L/2,q=w/2,D=_+1,j=A+1,X=0,at=0,G=new B;for(let ut=0;ut<j;ut++){let gt=ut*V-k;for(let Ot=0;Ot<D;Ot++){let Me=Ot*I-W;G[x]=Me*M,G[p]=gt*R,G[m]=q,c.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[m]=w>0?1:-1,h.push(G.x,G.y,G.z),d.push(Ot/_),d.push(1-ut/A),X+=1}}for(let ut=0;ut<A;ut++)for(let gt=0;gt<_;gt++){let Ot=f+gt+D*ut,Me=f+gt+D*(ut+1),rt=f+(gt+1)+D*(ut+1),xt=f+(gt+1)+D*ut;l.push(Ot,Me,xt),l.push(Me,rt,xt),at+=6}o.addGroup(u,at,O),u+=at,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pr=class n extends xn{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,g=i*2+r,x=s+1,p=new B,m=new B;for(let M=0;M<=g;M++){let R=0,b=0,L=0,w=0;if(M<=i){let O=M/i,I=O*Math.PI/2;b=-h-t*Math.cos(I),L=t*Math.sin(I),w=-t*Math.cos(I),R=O*d}else if(M<=i+r){let O=(M-i)/r;b=-h+O*e,L=t,w=0,R=d+O*f}else{let O=(M-i-r)/i,I=O*Math.PI/2;b=h+t*Math.sin(I),L=t*Math.cos(I),w=t*Math.sin(I),R=d+f+O*d}let _=Math.max(0,Math.min(1,R/u)),A=0;M===0?A=-.5/s:M===g&&(A=.5/s);for(let O=0;O<=s;O++){let I=O/s,V=I*Math.PI*2,W=Math.sin(V),k=Math.cos(V);m.x=-L*k,m.y=b,m.z=L*W,o.push(m.x,m.y,m.z),p.set(-L*k,w,L*W),p.normalize(),l.push(p.x,p.y,p.z),c.push(I+A,_)}if(M>0){let O=(M-1)*x;for(let I=0;I<s;I++){let V=O+I,W=O+I+1,k=M*x+I,q=M*x+I+1;a.push(V,W,k),a.push(W,q,k)}}}this.setIndex(a),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ia=class n extends xn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ei=class n extends xn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,x=[],p=i/2,m=0;M(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(u,2));function M(){let b=new B,L=new B,w=0,_=(e-t)/i;for(let A=0;A<=r;A++){let O=[],I=A/r,V=I*(e-t)+t;for(let W=0;W<=s;W++){let k=W/s,q=k*l+o,D=Math.sin(q),j=Math.cos(q);L.x=V*D,L.y=-I*i+p,L.z=V*j,d.push(L.x,L.y,L.z),b.set(D,_,j).normalize(),f.push(b.x,b.y,b.z),u.push(k,1-I),O.push(g++)}x.push(O)}for(let A=0;A<s;A++)for(let O=0;O<r;O++){let I=x[O][A],V=x[O+1][A],W=x[O+1][A+1],k=x[O][A+1];(t>0||O!==0)&&(h.push(I,V,k),w+=3),(e>0||O!==r-1)&&(h.push(V,W,k),w+=3)}c.addGroup(m,w,0),m+=w}function R(b){let L=g,w=new bt,_=new B,A=0,O=b===!0?t:e,I=b===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,p*I,0),f.push(0,I,0),u.push(.5,.5),g++;let V=g;for(let W=0;W<=s;W++){let q=W/s*l+o,D=Math.cos(q),j=Math.sin(q);_.x=O*j,_.y=p*I,_.z=O*D,d.push(_.x,_.y,_.z),f.push(0,I,0),w.x=D*.5+.5,w.y=j*.5*I+.5,u.push(w.x,w.y),g++}for(let W=0;W<s;W++){let k=L+W,q=V+W;b===!0?h.push(q,q+1,k):h.push(q+1,q,k),A+=3}c.addGroup(m,A,b===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mr=class n extends Ei{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new ke;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ce(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ce(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Xn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zo=class extends gr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var vu=new B,Mu=new B,Bc=new Eh,zc=new Eh,kc=new Eh,Es=class extends Xn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Mu.subVectors(s[0],s[1]).add(s[0]),c=Mu);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Bc.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,x,p),zc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,x,p),kc.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),zc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),kc.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Bc.calc(l),zc.calc(l),kc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Su(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function tp(n,t){let e=1-n;return e*e*t}function ep(n,t){return 2*(1-n)*n*t}function np(n,t){return n*n*t}function Wr(n,t,e,i){return tp(n,t)+ep(n,e)+np(n,i)}function ip(n,t){let e=1-n;return e*e*e*t}function sp(n,t){let e=1-n;return 3*e*e*n*t}function rp(n,t){return 3*(1-n)*n*n*t}function ap(n,t){return n*n*n*t}function Xr(n,t,e,i,s){return ip(n,t)+sp(n,e)+rp(n,i)+ap(n,s)}var sa=class extends Xn{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends Xn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y),Xr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends Xn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends Xn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Xn{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Xn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y),Wr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Su(o,l.x,c.x,h.x,d.x),Su(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Vo=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:Es,CubicBezierCurve:sa,CubicBezierCurve3:ko,EllipseCurve:gr,LineCurve:ra,LineCurve3:Go,QuadraticBezierCurve:aa,QuadraticBezierCurve3:oa,SplineCurve:Rs}),Ho=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Vo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},la=class extends Ho{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ra(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new aa(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new sa(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Rs(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new gr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cs=class extends la{constructor(t){super(t),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new la().fromJSON(s))}return this}};function op(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=vf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=fp(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<s;f+=e){let u=n[f],g=n[f+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ca(r,a,e,o,l,c,0),a}function vf(n,t,e,i,s){let r;if(s===bp(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=bu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=bu(a/i|0,n[a],n[a+1],r);return r&&_r(r,r.next)&&(ua(r),r=r.next),r}function Is(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(_r(e,e.next)||ln(e.prev,e,e.next)===0)){if(ua(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ca(n,t,e,i,s,r,a){if(!n)return;!a&&r&&_p(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?cp(n,i,s,r):lp(n)){t.push(l.i,n.i,c.i),ua(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=hp(Is(n),t),ca(n,t,e,i,s,r,2)):a===2&&up(n,t,e,i,s,r):ca(Is(n),t,e,i,s,r,1);break}}}function lp(n){let t=n.prev,e=n,i=n.next;if(ln(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&Hr(s,o,r,l,a,c,g.x,g.y)&&ln(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cp(n,t,e,i){let s=n.prev,r=n,a=n.next;if(ln(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),g=Math.min(h,d,f),x=Math.max(o,l,c),p=Math.max(h,d,f),m=qc(u,g,t,e,i),M=qc(x,p,t,e,i),R=n.prevZ,b=n.nextZ;for(;R&&R.z>=m&&b&&b.z<=M;){if(R.x>=u&&R.x<=x&&R.y>=g&&R.y<=p&&R!==s&&R!==a&&Hr(o,h,l,d,c,f,R.x,R.y)&&ln(R.prev,R,R.next)>=0||(R=R.prevZ,b.x>=u&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Hr(o,h,l,d,c,f,b.x,b.y)&&ln(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;R&&R.z>=m;){if(R.x>=u&&R.x<=x&&R.y>=g&&R.y<=p&&R!==s&&R!==a&&Hr(o,h,l,d,c,f,R.x,R.y)&&ln(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;b&&b.z<=M;){if(b.x>=u&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Hr(o,h,l,d,c,f,b.x,b.y)&&ln(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function hp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!_r(i,s)&&Sf(i,e,e.next,s)&&ha(i,s)&&ha(s,i)&&(t.push(i.i,e.i,s.i),ua(e),ua(e.next),e=n=s),e=e.next}while(e!==n);return Is(e)}function up(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vp(a,o)){let l=bf(a,o);a=Is(a,a.next),l=Is(l,l.next),ca(a,t,e,i,s,r,0),ca(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function fp(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=vf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(yp(c))}s.sort(dp);for(let r=0;r<s.length;r++)e=pp(s[r],e);return e}function dp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function pp(n,t){let e=mp(n,t);if(!e)return t;let i=bf(e,n);return Is(i,i.next),Is(e,e.next)}function mp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(_r(n,e))return e;do{if(_r(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Mf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);ha(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&gp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function gp(n,t){return ln(n.prev,n,t.prev)<0&&ln(t.next,n,n.next)<0}function _p(n,t,e,i){let s=n;do s.z===0&&(s.z=qc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,xp(s)}function xp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function qc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function yp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Hr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Mf(n,t,e,i,s,r,a,o)}function vp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Mp(n,t)&&(ha(n,t)&&ha(t,n)&&Sp(n,t)&&(ln(n.prev,n,t.prev)||ln(n,t.prev,t))||_r(n,t)&&ln(n.prev,n,n.next)>0&&ln(t.prev,t,t.next)>0)}function ln(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function _r(n,t){return n.x===t.x&&n.y===t.y}function Sf(n,t,e,i){let s=_o(ln(n,t,e)),r=_o(ln(n,t,i)),a=_o(ln(e,i,n)),o=_o(ln(e,i,t));return!!(s!==r&&a!==o||s===0&&go(n,e,t)||r===0&&go(n,i,t)||a===0&&go(e,n,i)||o===0&&go(e,t,i))}function go(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function _o(n){return n>0?1:n<0?-1:0}function Mp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Sf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ha(n,t){return ln(n.prev,n,n.next)<0?ln(n,t,n.next)>=0&&ln(n,n.prev,t)>=0:ln(n,t,n.prev)<0||ln(n,n.next,t)<0}function Sp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function bf(n,t){let e=Yc(n.i,n.x,n.y),i=Yc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function bu(n,t,e,i){let s=Yc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ua(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bp(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Zc=class{static triangulate(t,e,i=2){return op(t,e,i)}},As=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];wu(t),Au(i,t);let a=t.length;e.forEach(wu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Au(i,e[l]);let o=Zc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Au(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var xr=class n extends xn{constructor(t=new Cs([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:wp,R,b=!1,L,w,_,A;if(m){R=m.getSpacedPoints(h),b=!0,f=!1;let lt=m.isCatmullRomCurve3?m.closed:!1;L=m.computeFrenetFrames(h,lt),w=new B,_=new B,A=new B}f||(p=0,u=0,g=0,x=0);let O=o.extractPoints(c),I=O.shape,V=O.holes;!As.isClockWise(I)&&(I=I.reverse());for(let lt=0,Ct=V.length;lt<Ct;lt++){let Pt=V[lt];As.isClockWise(Pt)&&(V[lt]=Pt.reverse())}function k(lt){let Pt=10000000000000001e-36,zt=lt[0];for(let Dt=1;Dt<=lt.length;Dt++){let oe=Dt%lt.length,$t=lt[oe],Ee=$t.x-zt.x,Ae=$t.y-zt.y,Ne=Ee*Ee+Ae*Ae,z=Math.max(Math.abs($t.x),Math.abs($t.y),Math.abs(zt.x),Math.abs(zt.y)),Xe=Pt*z*z;if(Ne<=Xe){lt.splice(oe,1),Dt--;continue}zt=$t}}k(I),V.forEach(k);let q=V.length,D=I;for(let lt=0;lt<q;lt++){let Ct=V[lt];I=I.concat(Ct)}function j(lt,Ct,Pt){return Ct||pe("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(Ct,Pt)}let X=I.length;function at(lt,Ct,Pt){let zt,Dt,oe,$t=lt.x-Ct.x,Ee=lt.y-Ct.y,Ae=Pt.x-lt.x,Ne=Pt.y-lt.y,z=$t*$t+Ee*Ee,Xe=$t*Ne-Ee*Ae;if(Math.abs(Xe)>Number.EPSILON){let Re=Math.sqrt(z),Te=Math.sqrt(Ae*Ae+Ne*Ne),At=Ct.x-Ee/Re,Ke=Ct.y+$t/Re,ie=Pt.x-Ne/Te,le=Pt.y+Ae/Te,C=((ie-At)*Ne-(le-Ke)*Ae)/($t*Ne-Ee*Ae);zt=At+$t*C-lt.x,Dt=Ke+Ee*C-lt.y;let S=zt*zt+Dt*Dt;if(S<=2)return new bt(zt,Dt);oe=Math.sqrt(S/2)}else{let Re=!1;$t>Number.EPSILON?Ae>Number.EPSILON&&(Re=!0):$t<-Number.EPSILON?Ae<-Number.EPSILON&&(Re=!0):Math.sign(Ee)===Math.sign(Ne)&&(Re=!0),Re?(zt=-Ee,Dt=$t,oe=Math.sqrt(z)):(zt=$t,Dt=Ee,oe=Math.sqrt(z/2))}return new bt(zt/oe,Dt/oe)}let G=[];for(let lt=0,Ct=D.length,Pt=Ct-1,zt=lt+1;lt<Ct;lt++,Pt++,zt++)Pt===Ct&&(Pt=0),zt===Ct&&(zt=0),G[lt]=at(D[lt],D[Pt],D[zt]);let ut=[],gt,Ot=G.concat();for(let lt=0,Ct=q;lt<Ct;lt++){let Pt=V[lt];gt=[];for(let zt=0,Dt=Pt.length,oe=Dt-1,$t=zt+1;zt<Dt;zt++,oe++,$t++)oe===Dt&&(oe=0),$t===Dt&&($t=0),gt[zt]=at(Pt[zt],Pt[oe],Pt[$t]);ut.push(gt),Ot=Ot.concat(gt)}let Me;if(p===0)Me=As.triangulateShape(D,V);else{let lt=[],Ct=[];for(let Pt=0;Pt<p;Pt++){let zt=Pt/p,Dt=u*Math.cos(zt*Math.PI/2),oe=g*Math.sin(zt*Math.PI/2)+x;for(let $t=0,Ee=D.length;$t<Ee;$t++){let Ae=j(D[$t],G[$t],oe);jt(Ae.x,Ae.y,-Dt),zt===0&&lt.push(Ae)}for(let $t=0,Ee=q;$t<Ee;$t++){let Ae=V[$t];gt=ut[$t];let Ne=[];for(let z=0,Xe=Ae.length;z<Xe;z++){let Re=j(Ae[z],gt[z],oe);jt(Re.x,Re.y,-Dt),zt===0&&Ne.push(Re)}zt===0&&Ct.push(Ne)}}Me=As.triangulateShape(lt,Ct)}let rt=Me.length,xt=g+x;for(let lt=0;lt<X;lt++){let Ct=f?j(I[lt],Ot[lt],xt):I[lt];b?(_.copy(L.normals[0]).multiplyScalar(Ct.x),w.copy(L.binormals[0]).multiplyScalar(Ct.y),A.copy(R[0]).add(_).add(w),jt(A.x,A.y,A.z)):jt(Ct.x,Ct.y,0)}for(let lt=1;lt<=h;lt++)for(let Ct=0;Ct<X;Ct++){let Pt=f?j(I[Ct],Ot[Ct],xt):I[Ct];b?(_.copy(L.normals[lt]).multiplyScalar(Pt.x),w.copy(L.binormals[lt]).multiplyScalar(Pt.y),A.copy(R[lt]).add(_).add(w),jt(A.x,A.y,A.z)):jt(Pt.x,Pt.y,d/h*lt)}for(let lt=p-1;lt>=0;lt--){let Ct=lt/p,Pt=u*Math.cos(Ct*Math.PI/2),zt=g*Math.sin(Ct*Math.PI/2)+x;for(let Dt=0,oe=D.length;Dt<oe;Dt++){let $t=j(D[Dt],G[Dt],zt);jt($t.x,$t.y,d+Pt)}for(let Dt=0,oe=V.length;Dt<oe;Dt++){let $t=V[Dt];gt=ut[Dt];for(let Ee=0,Ae=$t.length;Ee<Ae;Ee++){let Ne=j($t[Ee],gt[Ee],zt);b?jt(Ne.x,Ne.y+R[h-1].y,R[h-1].x+Pt):jt(Ne.x,Ne.y,d+Pt)}}}qt(),Wt();function qt(){let lt=s.length/3;if(f){let Ct=0,Pt=X*Ct;for(let zt=0;zt<rt;zt++){let Dt=Me[zt];_e(Dt[2]+Pt,Dt[1]+Pt,Dt[0]+Pt)}Ct=h+p*2,Pt=X*Ct;for(let zt=0;zt<rt;zt++){let Dt=Me[zt];_e(Dt[0]+Pt,Dt[1]+Pt,Dt[2]+Pt)}}else{for(let Ct=0;Ct<rt;Ct++){let Pt=Me[Ct];_e(Pt[2],Pt[1],Pt[0])}for(let Ct=0;Ct<rt;Ct++){let Pt=Me[Ct];_e(Pt[0]+X*h,Pt[1]+X*h,Pt[2]+X*h)}}i.addGroup(lt,s.length/3-lt,0)}function Wt(){let lt=s.length/3,Ct=0;Mt(D,Ct),Ct+=D.length;for(let Pt=0,zt=V.length;Pt<zt;Pt++){let Dt=V[Pt];Mt(Dt,Ct),Ct+=Dt.length}i.addGroup(lt,s.length/3-lt,1)}function Mt(lt,Ct){let Pt=lt.length;for(;--Pt>=0;){let zt=Pt,Dt=Pt-1;Dt<0&&(Dt=lt.length-1);for(let oe=0,$t=h+p*2;oe<$t;oe++){let Ee=X*oe,Ae=X*(oe+1),Ne=Ct+zt+Ee,z=Ct+Dt+Ee,Xe=Ct+Dt+Ae,Re=Ct+zt+Ae;te(Ne,z,Xe,Re)}}}function jt(lt,Ct,Pt){l.push(lt),l.push(Ct),l.push(Pt)}function _e(lt,Ct,Pt){Jt(lt),Jt(Ct),Jt(Pt);let zt=s.length/3,Dt=M.generateTopUV(i,s,zt-3,zt-2,zt-1);me(Dt[0]),me(Dt[1]),me(Dt[2])}function te(lt,Ct,Pt,zt){Jt(lt),Jt(Ct),Jt(zt),Jt(Ct),Jt(Pt),Jt(zt);let Dt=s.length/3,oe=M.generateSideWallUV(i,s,Dt-6,Dt-3,Dt-2,Dt-1);me(oe[0]),me(oe[1]),me(oe[3]),me(oe[1]),me(oe[2]),me(oe[3])}function Jt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function me(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ap(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vo[s.type]().fromJSON(s)),new n(i,t.options)}},wp={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,a),new bt(o,l),new bt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new bt(a,1-l),new bt(c,1-d),new bt(f,1-g),new bt(x,1-m)]:[new bt(o,1-l),new bt(h,1-d),new bt(u,1-g),new bt(p,1-m)]}};function Ap(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fa=class n extends xn{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new B,f=new bt,u=new B,g=new B,x=new B,p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-p,u.z=m*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(g)}for(let M=0;M<=e;M++){let R=i+M*h*s,b=Math.sin(R),L=Math.cos(R);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*b,d.y=t[w].y,d.z=t[w].x*L,a.push(d.x,d.y,d.z),f.x=M/e,f.y=w/(t.length-1),o.push(f.x,f.y);let _=l[3*w+0]*b,A=l[3*w+1],O=l[3*w+0]*L;c.push(_,A,O)}}for(let M=0;M<e;M++)for(let R=0;R<t.length-1;R++){let b=R+M*t.length,L=b,w=b+t.length,_=b+t.length+1,A=b+1;r.push(L,w,A),r.push(_,A,w)}this.setIndex(r),this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var as=class n extends xn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let M=m*f-a;for(let R=0;R<c;R++){let b=R*d-r;g.push(b,-M,0),x.push(0,0,1),p.push(R/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let R=M+c*m,b=M+c*(m+1),L=M+1+c*(m+1),w=M+1+c*m;u.push(R,b,w),u.push(b,L,w)}this.setIndex(u),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},os=class n extends xn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new B,g=new bt;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let m=r+p/i*a;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<s;x++){let p=x*(i+1);for(let m=0;m<i;m++){let M=m+p,R=M,b=M+i+1,L=M+i+2,w=M+1;o.push(R,b,w),o.push(b,L,w)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ls=class n extends xn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,f=new B,u=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let M=[],R=m/i,b=a+R*o,L=t*Math.cos(b),w=Math.sqrt(t*t-L*L),_=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let O=A/e,I=s+O*r;d.x=-w*Math.cos(I),d.y=L,d.z=w*Math.sin(I),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(O+_,1-R),M.push(c++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){let R=h[m][M+1],b=h[m][M],L=h[m+1][M],w=h[m+1][M+1];(m!==0||a>0)&&u.push(R,b,w),(m!==i-1||l<Math.PI)&&u.push(b,L,w)}this.setIndex(u),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var da=class n extends xn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new B,u=new B,g=new B;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let m=0;m<=s;m++){let M=m/s*r;u.x=(t+e*Math.cos(p))*Math.cos(M),u.y=(t+e*Math.cos(p))*Math.sin(M),u.z=e*Math.sin(p),c.push(u.x,u.y,u.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,M=(s+1)*(x-1)+p-1,R=(s+1)*(x-1)+p,b=(s+1)*x+p;l.push(m,M,b),l.push(M,R,b)}this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var yr=class n extends xn{constructor(t=new oa(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new bt,h=new B,d=[],f=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(u,2));function x(){for(let R=0;R<e;R++)p(R);p(r===!1?e:0),M(),m()}function p(R){h=t.getPointAt(R/e,h);let b=a.normals[R],L=a.binormals[R];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,A=Math.sin(_),O=-Math.cos(_);l.x=O*b.x+A*L.x,l.y=O*b.y+A*L.y,l.z=O*b.z+A*L.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let R=1;R<=e;R++)for(let b=1;b<=s;b++){let L=(s+1)*(R-1)+(b-1),w=(s+1)*R+(b-1),_=(s+1)*R+b,A=(s+1)*(R-1)+b;g.push(L,w,A),g.push(w,_,A)}}function M(){for(let R=0;R<=e;R++)for(let b=0;b<=s;b++)c.x=R/e,c.y=b/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Vo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Tu(s))s.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=zs(n[e]);for(let s in i)t[s]=i[s]}return t}function Tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Tp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var wf={clone:zs,merge:Rn},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ri=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new fe().setHex(s.value);break;case"v2":this.uniforms[i].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wo=class extends Ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ps=class extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pa=class extends Ps{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var pi=class extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xo=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function xo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yo=class extends cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=t,o=2*e-i;break;case Xc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:a=t,l=2*i-e;break;case Xc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,M=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,R=(-1-u)*p+(1.5+u)*x+.5*g,b=u*p-u*x;for(let L=0;L!==o;++L)r[L]=m*a[h+L]+M*a[c+L]+R*a[l+L]+b*a[d+L];return r}},Zo=class extends cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Jo=class extends cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$o=class extends cs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let f=o*2,u=t-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],m=u*f+g*2,M=d[m],R=d[m+1],b=t*f+g*2,L=h[b],w=h[b+1],_=Ip(i,e,M,L,s);r[g]=Af(_,x,R,w,p)}return r}};function Af(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Cp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Ip(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Af(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Cp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var qn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),xo(t.settings)&&(i.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case Vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return xe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;xo(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;xo(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){pe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){pe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Id(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){pe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[f+g]||x!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ru(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Do;var hs=class extends qn{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=qr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};Ko.prototype.ValueTypeName="color";var Qo=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};Qo.prototype.ValueTypeName="number";var jo=class extends cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ni.slerpFlat(r,0,a,c-o,a,c,l);return r}},ma=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends qn{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=qr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};tl.prototype.ValueTypeName="vector";var el=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tf=new el,nl=class{constructor(t){this.manager=t!==void 0?t:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends En{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ls=class extends vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gc=new ke,Cu=new B,Iu=new B,ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yo=new B,vo=new ni,Mi=new B,_a=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yo,vo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,vo,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(yo,vo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,vo,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},is=new B,Pu=new bt,Lu=new bt,_n=class extends _a{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Lu),e.subVectors(Lu,Pu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jc=class extends ga{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},xa=class extends vr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ya=class extends _a{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$c=class extends ga{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var tr=-90,er=1,Mr=class extends En{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(tr,er,t,e);s.layers=this.layers,this.add(s);let r=new _n(tr,er,t,e);r.layers=this.layers,this.add(r);let a=new _n(tr,er,t,e);a.layers=this.layers,this.add(a);let o=new _n(tr,er,t,e);o.layers=this.layers,this.add(o);let l=new _n(tr,er,t,e);l.layers=this.layers,this.add(l);let c=new _n(tr,er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},il=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ch="\\[\\]\\.:\\/",Pp=new RegExp("["+Ch+"]","g"),Ih="[^"+Ch+"]",Lp="[^"+Ch.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",Ih),Np=/(WCOD+)?/.source.replace("WCOD",Lp),Up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),Op=new RegExp("^"+Dp+Np+Up+Fp+"$"),Bp=["material","materials","bones","map"],Mo=["__proto__","constructor","prototype"],Kc=class{constructor(t,e,i){let s=i||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},tn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pp,"")}static parseTrackName(t){let e=Op.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Bp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mo.includes(i)||Mo.includes(e.objectIndex)||Mo.includes(s)||Mo.includes(r)){pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Kc;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jx=new Float32Array(1);var Du=new ke,va=class{constructor(t,e,i=0,s=1/0){this.ray=new Qr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Du.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Du),this}intersectObject(t,e=!0,i=[]){return Qc(t,this,i,e),i.sort(Nu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Qc(t[s],this,i,e);return i.sort(Nu),i}};function Nu(n,t){return n.distance-t.distance}function Qc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Qc(r[a],t,e,!0)}}var jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Ph(n,t,e,i){let s=zp(i);switch(e){case yh:return n*t;case cl:return n*t/s.components*s.byteLength;case hl:return n*t/s.components*s.byteLength;case ps:return n*t*2/s.components*s.byteLength;case ul:return n*t*2/s.components*s.byteLength;case vh:return n*t*3/s.components*s.byteLength;case _i:return n*t*4/s.components*s.byteLength;case fl:return n*t*4/s.components*s.byteLength;case ba:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(n,16)*Math.max(t,8)/4;case dl:case ml:return Math.max(n,8)*Math.max(t,8)/2;case _l:case xl:case vl:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yl:case Ea:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case El:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ol:case Bl:case zl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kl:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ra:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(n){switch(n){case zn:case mh:return{byteLength:1,components:1};case wr:case gh:case gi:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case mi:case al:case Un:return{byteLength:4,components:1};case _h:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Yp(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let d=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let g=1;g<f.length;g++){let x=f[u],p=f[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++u,f[u]=p)}f.length=u+1;for(let g=0,x=f.length;g<x;g++){let p=f[g];n.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,om=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zm=`#ifdef USE_ANISOTROPY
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
#endif`,km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wm=`PhysicalMaterial material;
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
#endif`,Xm=`uniform sampler2D dfgLUT;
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
}`,qm=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i0=`#if defined( USE_POINTS_UV )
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
#endif`,s0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o0=`#if defined( USE_MORPHCOLORS )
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
#endif`,l0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`#ifdef USE_MORPHTARGETS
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
#endif`,h0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,g0=`#ifdef USE_NORMALMAP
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L0=`float getShadowMask() {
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
}`,D0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,U0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`uniform float backgroundBlurriness;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`#include <common>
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
}`,tg=`#if DEPTH_PACKING == 3200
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
}`,eg=`#define DISTANCE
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
}`,ng=`#define DISTANCE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`uniform float scale;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#define LAMBERT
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
}`,hg=`#define LAMBERT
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
}`,ug=`#define MATCAP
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
}`,fg=`#define MATCAP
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
}`,pg=`#define NORMAL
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
}`,mg=`#define PHONG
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
}`,gg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,xg=`#define STANDARD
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
}`,vg=`#define TOON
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
}`,Mg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,wg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:Zp,alphahash_pars_fragment:Jp,alphamap_fragment:$p,alphamap_pars_fragment:Kp,alphatest_fragment:Qp,alphatest_pars_fragment:jp,aomap_fragment:tm,aomap_pars_fragment:em,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:am,iridescence_fragment:om,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:um,clipping_planes_vertex:fm,color_fragment:dm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:_m,defaultnormal_vertex:xm,displacementmap_pars_vertex:ym,displacementmap_vertex:vm,emissivemap_fragment:Mm,emissivemap_pars_fragment:Sm,colorspace_fragment:bm,colorspace_pars_fragment:wm,envmap_fragment:Am,envmap_common_pars_fragment:Tm,envmap_pars_fragment:Em,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:zm,envmap_vertex:Cm,fog_vertex:Im,fog_pars_vertex:Pm,fog_fragment:Lm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Um,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Om,lights_pars_begin:Bm,lights_toon_fragment:km,lights_toon_pars_fragment:Gm,lights_phong_fragment:Vm,lights_phong_pars_fragment:Hm,lights_physical_fragment:Wm,lights_physical_pars_fragment:Xm,lights_fragment_begin:qm,lights_fragment_maps:Ym,lights_fragment_end:Zm,lightprobes_pars_fragment:Jm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:jm,map_fragment:t0,map_pars_fragment:e0,map_particle_fragment:n0,map_particle_pars_fragment:i0,metalnessmap_fragment:s0,metalnessmap_pars_fragment:r0,morphinstance_vertex:a0,morphcolor_vertex:o0,morphnormal_vertex:l0,morphtarget_pars_vertex:c0,morphtarget_vertex:h0,normal_fragment_begin:u0,normal_fragment_maps:f0,normal_pars_fragment:d0,normal_pars_vertex:p0,normal_vertex:m0,normalmap_pars_fragment:g0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:x0,clearcoat_pars_fragment:y0,iridescence_pars_fragment:v0,opaque_fragment:M0,packing:S0,premultiplied_alpha_fragment:b0,project_vertex:w0,dithering_fragment:A0,dithering_pars_fragment:T0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:C0,shadowmap_pars_vertex:I0,shadowmap_vertex:P0,shadowmask_pars_fragment:L0,skinbase_vertex:D0,skinning_pars_vertex:N0,skinning_vertex:U0,skinnormal_vertex:F0,specularmap_fragment:O0,specularmap_pars_fragment:B0,tonemapping_fragment:z0,tonemapping_pars_fragment:k0,transmission_fragment:G0,transmission_pars_fragment:V0,uv_pars_fragment:H0,uv_pars_vertex:W0,uv_vertex:X0,worldpos_vertex:q0,background_vert:Y0,background_frag:Z0,backgroundCube_vert:J0,backgroundCube_frag:$0,cube_vert:K0,cube_frag:Q0,depth_vert:j0,depth_frag:tg,distance_vert:eg,distance_frag:ng,equirect_vert:ig,equirect_frag:sg,linedashed_vert:rg,linedashed_frag:ag,meshbasic_vert:og,meshbasic_frag:lg,meshlambert_vert:cg,meshlambert_frag:hg,meshmatcap_vert:ug,meshmatcap_frag:fg,meshnormal_vert:dg,meshnormal_frag:pg,meshphong_vert:mg,meshphong_frag:gg,meshphysical_vert:_g,meshphysical_frag:xg,meshtoon_vert:yg,meshtoon_frag:vg,points_vert:Mg,points_frag:Sg,shadow_vert:bg,shadow_frag:wg,sprite_vert:Ag,sprite_frag:Tg},La=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Us});r.uniforms.tEquirect.value=e;let a=new sn(s,r),o=e.minFilter;return e.minFilter===Os&&(e.minFilter=Ln),new Mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ql=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new sn(new si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===qi||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ef(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yl(n,t,e){return new La(n,{minFilter:Os,generateMipmaps:t,type:gi,colorSpace:Yr,depthBuffer:e})}function Er(n,t,e){return new Ri({name:n,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Nn,blending:Us,depthTest:!1,depthWrite:!1})}function Ef(n){return Er(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rf(n){return Er(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Eg=256,Cf=256,Rg=512,Nh=class{constructor(t){this._cubeMapGenerator=new ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hl(6/r),16),Eg),o=Math.min(2*a,Cf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Yl(a,!1,!1),i.texture.minFilter=Ln);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Cg());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===qi||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hl(s),Cf),Rg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Cg(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Vt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Li={basic:{uniforms:Rn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Rn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Rn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Rn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Rn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new fe(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Rn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Rn([Vt.points,Vt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Rn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Rn([Vt.common,Vt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Rn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Rn([Vt.sprite,Vt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Rn([Vt.common,Vt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Rn([Vt.lights,Vt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Li.physical={uniforms:Rn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Wl={r:0,b:0,g:0},Ig=new ke,Jf=new Se;Jf.set(-1,0,0,0,1,0,0,0,1);function Pg(n,t,e,i,s,r){let a=new fe(0),o=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,g=null;function x(L){let w=L.isScene===!0?L.background:null;if(w&&w.isTexture){let _=w.mapping;(_===qi||_===ds||_===Ma||_===Sa)&&L.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(L):w=t.get(w)}return w}function p(L){let w=L.background,_=u.get(L);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},u.set(L,_));let A=L.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==A){let O=w.image;if(!(O&&(w.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;g===null&&(g=new Nh(n)),_.renderTarget=g.fromTexture(w,A,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function m(L){let w=!1,_=x(L);_===null?R(a,o):_&&_.isColor&&(R(_,1),w=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(L,w){let _=x(w);_&&_.isCubeTexture?(c===void 0&&(c=new sn(new si(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:zs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,O,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=Oe.getTransfer(_.colorSpace)!==He,(h!==_||d!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=n.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new sn(new as(2,2),new Ri({name:"BackgroundMaterial",uniforms:zs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(_.colorSpace)!==He,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=n.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function R(L,w){L.getRGB(Wl,Rh(n)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(L,w=1){a.set(L),o=w,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,R(a,o)},render:m,addToRenderList:M,dispose:b}}function Lg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(V,W,k,q,D){let j=!1,X=d(V,q,k,W);r!==X&&(r=X,c(r.object)),j=u(V,q,k,D),j&&g(V,q,k,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,b(V,W,k,q),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(V){return n.bindVertexArray(V)}function h(V){return n.deleteVertexArray(V)}function d(V,W,k,q){let D=q.wireframe===!0,j=i[W.id];j===void 0&&(j={},i[W.id]=j);let X=V.isInstancedMesh===!0?V.id:0,at=j[X];at===void 0&&(at={},j[X]=at);let G=at[k.id];G===void 0&&(G={},at[k.id]=G);let ut=G[D];return ut===void 0&&(ut=f(l()),G[D]=ut),ut}function f(V){let W=[],k=[],q=[];for(let D=0;D<e;D++)W[D]=0,k[D]=0,q[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:k,attributeDivisors:q,object:V,attributes:{},index:null}}function u(V,W,k,q){let D=r.attributes,j=W.attributes,X=0,at=k.getAttributes();for(let G in at)if(at[G].location>=0){let gt=D[G],Ot=j[G];if(Ot===void 0&&(G==="instanceMatrix"&&V.instanceMatrix&&(Ot=V.instanceMatrix),G==="instanceColor"&&V.instanceColor&&(Ot=V.instanceColor)),gt===void 0||gt.attribute!==Ot||Ot&&gt.data!==Ot.data)return!0;X++}return r.attributesNum!==X||r.index!==q}function g(V,W,k,q){let D={},j=W.attributes,X=0,at=k.getAttributes();for(let G in at)if(at[G].location>=0){let gt=j[G];gt===void 0&&(G==="instanceMatrix"&&V.instanceMatrix&&(gt=V.instanceMatrix),G==="instanceColor"&&V.instanceColor&&(gt=V.instanceColor));let Ot={};Ot.attribute=gt,gt&&gt.data&&(Ot.data=gt.data),D[G]=Ot,X++}r.attributes=D,r.attributesNum=X,r.index=q}function x(){let V=r.newAttributes;for(let W=0,k=V.length;W<k;W++)V[W]=0}function p(V){m(V,0)}function m(V,W){let k=r.newAttributes,q=r.enabledAttributes,D=r.attributeDivisors;k[V]=1,q[V]===0&&(n.enableVertexAttribArray(V),q[V]=1),D[V]!==W&&(n.vertexAttribDivisor(V,W),D[V]=W)}function M(){let V=r.newAttributes,W=r.enabledAttributes;for(let k=0,q=W.length;k<q;k++)W[k]!==V[k]&&(n.disableVertexAttribArray(k),W[k]=0)}function R(V,W,k,q,D,j,X){X===!0?n.vertexAttribIPointer(V,W,k,D,j):n.vertexAttribPointer(V,W,k,q,D,j)}function b(V,W,k,q){x();let D=q.attributes,j=k.getAttributes(),X=W.defaultAttributeValues;for(let at in j){let G=j[at];if(G.location>=0){let ut=D[at];if(ut===void 0&&(at==="instanceMatrix"&&V.instanceMatrix&&(ut=V.instanceMatrix),at==="instanceColor"&&V.instanceColor&&(ut=V.instanceColor)),ut!==void 0){let gt=ut.normalized,Ot=ut.itemSize,Me=t.get(ut);if(Me===void 0)continue;let rt=Me.buffer,xt=Me.type,qt=Me.bytesPerElement,Wt=xt===n.INT||xt===n.UNSIGNED_INT||ut.gpuType===al;if(ut.isInterleavedBufferAttribute){let Mt=ut.data,jt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,_e=ut.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let te=0;te<G.locationSize;te++)m(G.location+te,Mt.meshPerAttribute);V.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let te=0;te<G.locationSize;te++)p(G.location+te);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let te=0;te<G.locationSize;te++)R(G.location+te,Ot/G.locationSize,xt,gt,jt*qt,(_e+Ot/G.locationSize*te)*qt,Wt)}else{if(ut.isInstancedBufferAttribute){for(let Mt=0;Mt<G.locationSize;Mt++)m(G.location+Mt,ut.meshPerAttribute);V.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Mt=0;Mt<G.locationSize;Mt++)p(G.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Mt=0;Mt<G.locationSize;Mt++)R(G.location+Mt,Ot/G.locationSize,xt,gt,Ot*qt,Ot/G.locationSize*Mt*qt,Wt)}}else if(X!==void 0){let gt=X[at];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(G.location,gt);break;case 3:n.vertexAttrib3fv(G.location,gt);break;case 4:n.vertexAttrib4fv(G.location,gt);break;default:n.vertexAttrib1fv(G.location,gt)}}}}M()}function L(){O();for(let V in i){let W=i[V];for(let k in W){let q=W[k];for(let D in q){let j=q[D];for(let X in j)h(j[X].object),delete j[X];delete q[D]}}delete i[V]}}function w(V){if(i[V.id]===void 0)return;let W=i[V.id];for(let k in W){let q=W[k];for(let D in q){let j=q[D];for(let X in j)h(j[X].object),delete j[X];delete q[D]}}delete i[V.id]}function _(V){for(let W in i){let k=i[W];for(let q in k){let D=k[q];if(D[V.id]===void 0)continue;let j=D[V.id];for(let X in j)h(j[X].object),delete j[X];delete D[V.id]}}}function A(V){for(let W in i){let k=i[W],q=V.isInstancedMesh===!0?V.id:0,D=k[q];if(D!==void 0){for(let j in D){let X=D[j];for(let at in X)h(X[at].object),delete X[at];delete D[j]}delete k[q],Object.keys(k).length===0&&delete i[W]}}}function O(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:I,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function Dg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ng(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==_i&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let A=_===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==zn&&_!==Un&&!A&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:b,maxSamples:L,samples:w}}function Ug(n){let t=this,e=null,i=0,s=!1,r=!1,a=new di,o=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:i,R=M*4,b=m.clippingState||null;l.value=b,b=h(g,f,R,u);for(let L=0;L!==R;++L)b[L]=e[L];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=u+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,b=u;R!==x;++R,b+=4)a.copy(d[R]).applyMatrix4(M,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var If=256,Fg=3,Og=20,$f=256,Kf=16,Bg=3,zg=new B,kg=new fe,Zl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=zg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(kg));let p=new Mr(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(If,Hl(t))}_fromTexture(t,e){t.mapping===qi||t.mapping===ds?this._setSize(t.image.length===0?If:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Yl(t,!1,!1),i=Math.log2(t)-Fg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gg(),this._integrationMaterial=Vg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Bg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/($f*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Gg(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Vg(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kf}},`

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
	`)}function Hg(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Og}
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
	`)}function Wg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Ma||u===Sa)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new La(g.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===Ma||u===Sa,x=u===qi||u===ds;if(g||x){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Zl(n)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let M=f.image;return g&&M&&M.height>0||x&&M&&l(M)?(i===null&&(i=new Zl(n)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,u){return u===Ma?f.mapping=qi:u===Sa&&(f.mapping=ds),f}function l(f){let u=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Xg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ei("WebGLRenderer: "+i+" extension not supported."),s}}}function qg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function d(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=x!==null?x.count:p.count-1,R=p.count>=65535?hr:cr,b=new R(Math.ceil(M/3)*6,1),L=b.array;if(x!==null){let _=x.array;m=x.version;for(let A=0,O=0;A<M;A+=3){let I=_[A+0],V=_[A+1],W=_[A+2];L[O++]=I,L[O++]=V,L[O++]=V,L[O++]=W,L[O++]=W,L[O++]=I}}else{m=p.version;for(let _=0,A=0;_<M;_+=3){let O=_+0,I=_+1,V=_+2;L[A++]=O,L[A++]=I,L[A++]=I,L[A++]=V,L[A++]=V,L[A++]=O}}b.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,b)}function f(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Yg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,u);let x=0;for(let p=0;p<u;p++)x+=f[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Jg(n,t,e){let i=new WeakMap,s=new Je;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let O=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],R=0;u===!0&&(R=1),g===!0&&(R=2),x===!0&&(R=3);let b=o.attributes.position.count*R,L=1;b>t.maxTextureSize&&(L=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*L*4*d),_=new $r(w,b,L,d);_.type=Un,_.needsUpdate=!0;let A=R*4;for(let I=0;I<d;I++){let V=p[I],W=m[I],k=M[I],q=b*L*4*I;for(let D=0;D<V.count;D++){let j=D*A;u===!0&&(s.fromBufferAttribute(V,D),w[q+j+0]=s.x,w[q+j+1]=s.y,w[q+j+2]=s.z,w[q+j+3]=0),g===!0&&(s.fromBufferAttribute(W,D),w[q+j+4]=s.x,w[q+j+5]=s.y,w[q+j+6]=s.z,w[q+j+7]=0),x===!0&&(s.fromBufferAttribute(k,D),w[q+j+8]=s.x,w[q+j+9]=s.y,w[q+j+10]=s.z,w[q+j+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:_,size:new bt(b,L)},i.set(o,f),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function $g(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Kg={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ch]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function Qg(n,t,e,i,s,r){let a=new Wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new xn;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let d=new Wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new sn(h,d),u=new ya(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,M=null,R=[],b=!1,L=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let A=0;A<R.length;A++){let O=R[A];O.setSize&&O.setSize(w,_)}},this.setEffects=function(w){R=w,b=R.length>0&&R[0].isRenderPass===!0;let _=a.width,A=a.height;R.length>0&&o===null&&(o=new Wn(_,A,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(_,A,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&R.some(I=>I.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new Xi(_,A),r===!0&&(c.format=Ii,c.type=Bs)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let I=0;I<R.length;I++){let V=R[I];V.setSize&&V.setSize(_,A),O&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(w,_){if(p||w.toneMapping===Ci&&R.length===0)return!1;if(M=_,_!==null){let A=_.width,O=_.height;(a.width!==A||a.height!==O)&&this.setSize(A,O)}return b===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Ci,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=m,p=!0;let _=performance.now(),A=(_-L)/1e3;L=_;let O=a,I=o;for(let V=0;V<R.length;V++){let W=R[V];W.enabled!==!1&&(W.render(w,I,O,A),W.needsSwap!==!1&&(O=I,I=I===o?l:o))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,d.defines={},Oe.getTransfer(g)===He&&(d.defines.SRGB_TRANSFER="");let V=Kg[x];V&&(d.defines[V]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=O.texture,w.setRenderTarget(M),w.render(f,u),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Qf=new Dn,jf=new Xi(1,1),td=new ea(1),ed=new $r,nd=new Oo,id=new ta,Pf=[],Lf=[],Df=new Float32Array(16),Nf=new Float32Array(9),Uf=new Float32Array(4);function Rr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pf[s];if(r===void 0&&(r=new Float32Array(s),Pf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function yn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function vn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $l(n,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function jg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2fv(this.addr,t),vn(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;n.uniform3fv(this.addr,t),vn(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4fv(this.addr,t),vn(e,t)}}function i_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(yn(e,i))return;Uf.set(i),n.uniformMatrix2fv(this.addr,!1,Uf),vn(e,i)}}function s_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(yn(e,i))return;Nf.set(i),n.uniformMatrix3fv(this.addr,!1,Nf),vn(e,i)}}function r_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(yn(e,i))return;Df.set(i),n.uniformMatrix4fv(this.addr,!1,Df),vn(e,i)}}function a_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2iv(this.addr,t),vn(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3iv(this.addr,t),vn(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4iv(this.addr,t),vn(e,t)}}function h_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2uiv(this.addr,t),vn(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3uiv(this.addr,t),vn(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4uiv(this.addr,t),vn(e,t)}}function Kl(n){return n.version===0&&(n.compareFunction=bh,n.needsUpdate=!0),n}function p_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Kl(jf):r=Qf,e.setTexture2D(t||r,s)}function m_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||nd,s)}function g_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Kl(td):r=id,e.setTextureCube(t||r,s)}function __(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ed,s)}function x_(n){switch(n){case 5126:return jg;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}function y_(n,t){n.uniform1fv(this.addr,t)}function v_(n,t){let e=Rr(t,this.size,2);n.uniform2fv(this.addr,e)}function M_(n,t){let e=Rr(t,this.size,3);n.uniform3fv(this.addr,e)}function S_(n,t){let e=Rr(t,this.size,4);n.uniform4fv(this.addr,e)}function b_(n,t){let e=Rr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function w_(n,t){let e=Rr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function A_(n,t){let e=Rr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function T_(n,t){n.uniform1iv(this.addr,t)}function E_(n,t){n.uniform2iv(this.addr,t)}function R_(n,t){n.uniform3iv(this.addr,t)}function C_(n,t){n.uniform4iv(this.addr,t)}function I_(n,t){n.uniform1uiv(this.addr,t)}function P_(n,t){n.uniform2uiv(this.addr,t)}function L_(n,t){n.uniform3uiv(this.addr,t)}function D_(n,t){n.uniform4uiv(this.addr,t)}function N_(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Kl(jf):a=Qf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function U_(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||nd,r[a])}function F_(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Kl(td):a=id;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function O_(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ed,r[a])}function B_(n){switch(n){case 5126:return y_;case 35664:return v_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return w_;case 35676:return A_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}var Uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=x_(e.type)}},Fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B_(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Ff(n,t){n.seq.push(t),n.map[t.id]=t}function z_(n,t,e){let i=n.name,s=i.length;for(Lh.lastIndex=0;;){let r=Lh.exec(i),a=Lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ff(e,c===void 0?new Uh(o,n,t):new Fh(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Oh(o),Ff(e,d)),e=d}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);z_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Of(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var k_=37297,G_=0;function V_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Bf=new Se;function H_(n){Oe._getMatrix(Bf,Oe.workingColorSpace,n);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(n)){case Zr:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+V_(n.getShaderSource(t),o)}else return r}function W_(n,t){let e=H_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X_={[ah]:"Linear",[oh]:"Reinhard",[lh]:"Cineon",[ch]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[hh]:"Custom"};function q_(n,t){let e=X_[t];return e===void 0?(xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xl=new B;function Y_(){Oe.getLuminanceCoefficients(Xl);let n=Xl.x.toFixed(4),t=Xl.y.toFixed(4),e=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function J_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Pa(n){return n!==""}function kf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(n){return n.replace(K_,Q_)}function Q_(n,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bh(e)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(n){return n.replace(j_,tx)}function tx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var ex={[Ns]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function nx(n){return ex[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ix={[ds]:"ENVMAP_MODE_REFRACTION"};function sx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ix[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rx={[sl]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function ax(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":rx[n.combine]||"ENVMAP_BLENDING_NONE"}function ox(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=nx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sx(e),d=ax(e),f=Z_(e),u=J_(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Pa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Pa).join(`
`),p.length>0&&(p+=`
`)):(x=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),p=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Ci?q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,W_("linearToOutputTexel",e.outputColorSpace),Y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),a=Bh(a),a=kf(a,e),a=Gf(a,e),o=Bh(o),o=kf(o,e),o=Gf(o,e),a=Vf(a),o=Vf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+x+a,R=m+p+o,b=Of(s,s.VERTEX_SHADER,M),L=Of(s,s.FRAGMENT_SHADER,R);s.attachShader(g,b),s.attachShader(g,L),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(I){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(g)||"",W=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(L)||"",q=V.trim(),D=W.trim(),j=k.trim(),X=!0,at=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,L);else{let G=zf(s,b,"vertex"),ut=zf(s,L,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+G+`
`+ut)}else q!==""?xe("WebGLProgram: Program Info Log:",q):(D===""||j==="")&&(at=!1);at&&(I.diagnostics={runnable:X,programLog:q,vertexShader:{log:D,prefix:x},fragmentShader:{log:j,prefix:p}})}s.deleteShader(b),s.deleteShader(L),_=new Tr(s,g),A=$_(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,k_)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=L,this}var lx=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kh(t),e.set(t,i)),i}},kh=class{constructor(t){this.id=lx++,this.code=t,this.usedTimes=0}};function cx(n){return n===ps||n===Ea||n===Ra}function hx(n,t,e,i,s,r){let a=new or,o=new zh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,A,O,I,V,W){let k=I.fog,q=V.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||D,j),at=f[_.type],G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&xe("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=ut!==void 0?ut.length:0,Ot=0;q.morphAttributes.position!==void 0&&(Ot=1),q.morphAttributes.normal!==void 0&&(Ot=2),q.morphAttributes.color!==void 0&&(Ot=3);let Me,rt,xt,qt;if(at){let Ut=Li[at];Me=Ut.vertexShader,rt=Ut.fragmentShader}else{Me=_.vertexShader,rt=_.fragmentShader;let Ut=o.getVertexShaderStage(_),we=o.getFragmentShaderStage(_);o.update(_,Ut,we),xt=Ut.id,qt=we.id}let Wt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),jt=V.isInstancedMesh===!0,_e=V.isBatchedMesh===!0,te=!!_.map,Jt=!!_.matcap,me=!!X,lt=me&&X.isPMREMTexture===!0,Ct=!!_.aoMap,Pt=!!_.lightMap,zt=!!_.bumpMap&&_.wireframe===!1,Dt=!!_.normalMap,oe=!!_.displacementMap,$t=!!_.emissiveMap,Ee=!!_.metalnessMap,Ae=!!_.roughnessMap,Ne=_.anisotropy>0,z=_.clearcoat>0,Xe=_.diffuseRoughness>0,Re=_.dispersion>0,Te=_.retroreflectivity>0,At=_.iridescence>0,Ke=_.sheen>0,ie=_.transmission>0,le=Ne&&!!_.anisotropyMap,C=z&&!!_.clearcoatMap,S=z&&!!_.clearcoatNormalMap,Z=z&&!!_.clearcoatRoughnessMap,pt=Xe&&!!_.diffuseRoughnessMap,ot=At&&!!_.iridescenceMap,Tt=At&&!!_.iridescenceThicknessMap,Lt=Ke&&!!_.sheenColorMap,it=Ke&&!!_.sheenRoughnessMap,tt=!!_.specularMap,yt=!!_.specularColorMap,Yt=!!_.specularIntensityMap,F=ie&&!!_.transmissionMap,et=ie&&!!_.thicknessMap,mt=!!_.gradientMap,wt=!!_.alphaMap,Nt=_.alphaTest>0,Bt=!!_.alphaHash,ce=!!_.extensions,ft=Ci;_.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(ft=n.toneMapping);let be=lt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Kt={shaderID:at,shaderType:_.type,shaderName:_.name,vertexShader:Me,fragmentShader:rt,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:qt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:_e,batchingColor:_e&&V._colorsTexture!==null,instancing:jt,instancingColor:jt&&V.instanceColor!==null,instancingMorph:jt&&V.morphTexture!==null,outputColorSpace:Wt===null?n.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:te,matcap:Jt,envMap:me,envMapMode:me&&X.mapping,envMapPMREM:lt,envMapMaxLod:lt?be.length-1:null,envMapSize:lt?be[0].width:null,aoMap:Ct,lightMap:Pt,bumpMap:zt,normalMap:Dt,displacementMap:oe,emissiveMap:$t,normalMapObjectSpace:Dt&&_.normalMapType===of,normalMapTangentSpace:Dt&&_.normalMapType===Ca,packedNormalMap:Dt&&_.normalMapType===Ca&&cx(_.normalMap.format),metalnessMap:Ee,roughnessMap:Ae,anisotropy:Ne,anisotropyMap:le,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:Z,diffuseRoughness:Xe,diffuseRoughnessMap:pt,dispersion:Re,retroreflection:Te,iridescence:At,iridescenceMap:ot,iridescenceThicknessMap:Tt,sheen:Ke,sheenColorMap:Lt,sheenRoughnessMap:it,specularMap:tt,specularColorMap:yt,specularIntensityMap:Yt,transmission:ie,transmissionMap:F,thicknessMap:et,gradientMap:mt,opaque:_.transparent===!1&&_.blending===br&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:Nt,alphaHash:Bt,combine:_.combine,mapUv:te&&u(_.map.channel),aoMapUv:Ct&&u(_.aoMap.channel),lightMapUv:Pt&&u(_.lightMap.channel),bumpMapUv:zt&&u(_.bumpMap.channel),normalMapUv:Dt&&u(_.normalMap.channel),displacementMapUv:oe&&u(_.displacementMap.channel),emissiveMapUv:$t&&u(_.emissiveMap.channel),metalnessMapUv:Ee&&u(_.metalnessMap.channel),roughnessMapUv:Ae&&u(_.roughnessMap.channel),anisotropyMapUv:le&&u(_.anisotropyMap.channel),clearcoatMapUv:C&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&u(_.sheenRoughnessMap.channel),specularMapUv:tt&&u(_.specularMap.channel),specularColorMapUv:yt&&u(_.specularColorMap.channel),specularIntensityMapUv:Yt&&u(_.specularIntensityMap.channel),transmissionMapUv:F&&u(_.transmissionMap.channel),thicknessMapUv:et&&u(_.thicknessMap.channel),alphaMapUv:wt&&u(_.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Dt||Ne),vertexNormals:!!q.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(te||wt),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||q.attributes.normal===void 0&&Dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Ot,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:te&&_.map.isVideoTexture===!0&&Oe.getTransfer(_.map.colorSpace)===He,decodeVideoTextureEmissive:$t&&_.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(_.emissiveMap.colorSpace)===He,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Bn,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ce&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&_.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function x(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)A.push(O),A.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(p(A,_),m(A,_)),A.push(_.customProgramCacheKey),A.join()}function p(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function m(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let A=f[_.type],O;if(A){let I=Li[A];O=wf.clone(I.uniforms)}else O=_.uniforms;return O}function R(_,A){let O=h.get(A);return O!==void 0?++O.usedTimes:(O=new ox(n,A,_,s),c.push(O),h.set(A,O)),O}function b(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function L(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:M,acquireProgram:R,releaseProgram:b,releaseShaderCache:L,programs:c,dispose:w}}function ux(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function fx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Wf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,x,p,m){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},n[t]=M):(M.id=f.id,M.object=f,M.geometry=u,M.material=g,M.materialVariant=a(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=p,M.group=m),t++,M}function l(f,u,g,x,p,m,M){M.reversedDepth===!0&&(p=-p);let R=o(f,u,g,x,p,m);g.transmission>0?i.push(R):g.transparent===!0?s.push(R):e.push(R)}function c(f,u,g,x,p,m){let M=o(f,u,g,x,p,m);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,u){e.length>1&&e.sort(f||fx),i.length>1&&i.sort(u||Wf),s.length>1&&s.sort(u||Wf)}function d(){for(let f=t,u=n.length;f<u;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function dx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Xf,n.set(i,[a])):s>=r.length?(a=new Xf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function px(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new fe};break;case"SpotLight":e={position:new B,direction:new B,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var gx=0;function _x(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function xx(n){let t=new px,e=mx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new ke,a=new ke;function o(c){let h=0,d=0,f=0,u=0,g=0,x=0,p=0,m=0,M=0,R=0,b=0,L=0,w=0,_=0,A=0,O=0;c.sort(_x);for(let V=0,W=c.length;V<W;V++){let k=c[V],q=k.color,D=k.intensity,j=k.distance,X=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ps?X=k.shadow.map.texture:X=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=q.r*D,d+=q.g*D,f+=q.b*D;else if(k.isSunLight){let at=t.get(k);if(at.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let G=k.shadow,ut=e.get(k);ut.shadowIntensity=G.intensity,ut.shadowBias=G.bias,ut.shadowNormalBias=G.normalBias,ut.shadowRadius=G.radius,ut.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=ut,i.sunShadowMap[g]=X;let gt=G.getViewportCount();for(let Ot=0;Ot<gt;Ot++)i.sunShadowMatrix[x+Ot]=G.getMatrix(Ot),i.sunShadowCascade[x+Ot]=G._cascadeData[Ot];x+=gt,g++}i.sun[u]=at,u++}else if(k.isDirectionalLight){let at=t.get(k);if(at.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let G=k.shadow,ut=e.get(k);ut.shadowIntensity=G.intensity,ut.shadowBias=G.bias,ut.shadowNormalBias=G.normalBias,ut.shadowRadius=G.radius,ut.shadowMapSize=G.mapSize,i.directionalShadow[p]=ut,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=k.shadow.matrix,L++}i.directional[p]=at,p++}else if(k.isSpotLight){let at=t.get(k);at.position.setFromMatrixPosition(k.matrixWorld),at.color.copy(q).multiplyScalar(D),at.distance=j,at.coneCos=Math.cos(k.angle),at.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),at.decay=k.decay,i.spot[M]=at;let G=k.shadow;if(k.map&&(i.spotLightMap[A]=k.map,A++,G.updateMatrices(k),k.castShadow&&O++),i.spotLightMatrix[M]=G.matrix,k.castShadow){let ut=e.get(k);ut.shadowIntensity=G.intensity,ut.shadowBias=G.bias,ut.shadowNormalBias=G.normalBias,ut.shadowRadius=G.radius,ut.shadowMapSize=G.mapSize,i.spotShadow[M]=ut,i.spotShadowMap[M]=X,_++}M++}else if(k.isRectAreaLight){let at=t.get(k);at.color.copy(q).multiplyScalar(D),at.halfWidth.set(k.width*.5,0,0),at.halfHeight.set(0,k.height*.5,0),i.rectArea[R]=at,R++}else if(k.isPointLight){let at=t.get(k);if(at.color.copy(k.color).multiplyScalar(k.intensity),at.distance=k.distance,at.decay=k.decay,k.castShadow){let G=k.shadow,ut=e.get(k);ut.shadowIntensity=G.intensity,ut.shadowBias=G.bias,ut.shadowNormalBias=G.normalBias,ut.shadowRadius=G.radius,ut.shadowMapSize=G.mapSize,ut.shadowCameraNear=G.camera.near,ut.shadowCameraFar=G.camera.far,i.pointShadow[m]=ut,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=k.shadow.matrix,w++}i.point[m]=at,m++}else if(k.isHemisphereLight){let at=t.get(k);at.skyColor.copy(k.color).multiplyScalar(D),at.groundColor.copy(k.groundColor).multiplyScalar(D),i.hemi[b]=at,b++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let I=i.hash;(I.sunLength!==u||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==R||I.hemiLength!==b||I.numSunShadows!==g||I.numDirectionalShadows!==L||I.numPointShadows!==w||I.numSpotShadows!==_||I.numSpotMaps!==A)&&(i.sun.length=u,i.directional.length=p,i.spot.length=M,i.rectArea.length=R,i.point.length=m,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+A-O,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=O,I.sunLength=u,I.directionalLength=p,I.pointLength=m,I.spotLength=M,I.rectAreaLength=R,I.hemiLength=b,I.numSunShadows=g,I.numDirectionalShadows=L,I.numPointShadows=w,I.numSpotShadows=_,I.numSpotMaps=A,i.version=gx++)}function l(c,h){let d=0,f=0,u=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let M=0,R=c.length;M<R;M++){let b=c[M];if(b.isSunLight){let L=i.sun[d];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let L=i.directional[f];L.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(m),f++}else if(b.isSpotLight){let L=i.spot[g];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(m),L.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let L=i.rectArea[x];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let L=i.point[u];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let L=i.hemi[p];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function qf(n){let t=new xx(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qf(n),t.set(s,[o])):r>=a.length?(o=new qf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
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
}`,Sx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],bx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Yf=new ke,Ia=new B,Dh=new B;function wx(n,t,e){let i=new rs,s=new bt,r=new bt,a=new Je,o=new Xo,l=new qo,c={},h=e.maxTextureSize,d={[fs]:Nn,[Nn]:fs,[Bn]:Bn},f=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:vx,fragmentShader:Mx}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new xn;g.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new sn(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let m=this.type;this.render=function(w,_,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Ou&&(xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let O=n.getRenderTarget(),I=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Us),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let k=m!==this.type;k&&_.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(D=>D.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,D=w.length;q<D;q++){let j=w[q],X=j.shadow;if(X===void 0){xe("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let at=X.getFrameExtents();s.multiply(at),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,X.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=G,X.map===null||k===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Sr){if(j.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Wn(s.x,s.y,{format:ps,type:gi,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new Xi(s.x,s.y,Un),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=bi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=cn,X.map.depthTexture.magFilter=cn}else j.isPointLight?(X.map=new La(s.x),X.map.depthTexture=new ea(s.x,mi)):(X.map=new Wn(s.x,s.y),X.map.depthTexture=new Xi(s.x,s.y,mi)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=bi,this.type===Ns?(X.map.depthTexture.compareFunction=G?Sh:Mh,X.map.depthTexture.minFilter=Ln,X.map.depthTexture.magFilter=Ln):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=cn,X.map.depthTexture.magFilter=cn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ut=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,A);let gt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:A.layers;for(let Ot=0;Ot<ut;Ot++){let Me=X.getCamera(Ot);if(j.isPointLight){let rt=X.camera,xt=X.matrix,qt=j.distance||rt.far;qt!==rt.far&&(rt.far=qt,rt.updateProjectionMatrix()),Ia.setFromMatrixPosition(j.matrixWorld),rt.position.copy(Ia),Dh.copy(rt.position),Dh.add(Sx[Ot]),rt.up.copy(bx[Ot]),rt.lookAt(Dh),rt.updateMatrixWorld(),xt.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Yf.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Yf,rt.coordinateSystem,rt.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ot),n.clear();else{Ot===0&&(n.setRenderTarget(X.map),n.clear());let rt=X.getViewport(Ot);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),W.viewport(a)}i=X.getFrustum(Ot),b(_,A,Me,j,gt,this.type)}X.isPointLightShadow!==!0&&this.type===Sr&&M(X,A),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(O,I,V)};function M(w,_){let A=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Wn(s.x,s.y,{format:ps,type:gi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,A,f,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,A,u,x,null)}function R(w,_,A,O){let I=null,V=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(V!==void 0)I=V;else if(I=A.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let W=I.uuid,k=_.uuid,q=c[W];q===void 0&&(q={},c[W]=q);let D=q[k];D===void 0&&(D=I.clone(),q[k]=D,_.addEventListener("dispose",L)),I=D}if(I.visible=_.visible,I.wireframe=_.wireframe,O===Sr?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:d[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let W=n.properties.get(I);W.light=A}return I}function b(w,_,A,O,I,V){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&V===Sr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let q=t.update(w),D=w.material;if(Array.isArray(D)){let j=q.groups;for(let X=0,at=j.length;X<at;X++){let G=j[X],ut=D[G.materialIndex];if(ut&&ut.visible){let gt=R(w,ut,O,V);w.onBeforeShadow(n,w,_,A,q,gt,G),n.renderBufferDirect(A,null,q,gt,w,G),w.onAfterShadow(n,w,_,A,q,gt,G)}}}else if(D.visible){let j=R(w,D,O,V);w.onBeforeShadow(n,w,_,A,q,j,null),n.renderBufferDirect(A,null,q,j,w,null),w.onAfterShadow(n,w,_,A,q,j,null)}}let k=w.children;for(let q=0,D=k.length;q<D;q++)b(k[q],_,A,O,I,V)}function L(w){w.target.removeEventListener("dispose",L);for(let A in c){let O=c[A],I=w.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function Ax(n,t){function e(){let F=!1,et=new Je,mt=null,wt=new Je(0,0,0,0);return{setMask:function(Nt){mt!==Nt&&!F&&(n.colorMask(Nt,Nt,Nt,Nt),mt=Nt)},setLocked:function(Nt){F=Nt},setClear:function(Nt,Bt,ce,ft,be){be===!0&&(Nt*=ft,Bt*=ft,ce*=ft),et.set(Nt,Bt,ce,ft),wt.equals(et)===!1&&(n.clearColor(Nt,Bt,ce,ft),wt.copy(et))},reset:function(){F=!1,mt=null,wt.set(-1,0,0,0)}}}function i(){let F=!1,et=!1,mt=null,wt=null,Nt=null;return{setReversed:function(Bt){if(et!==Bt){let ce=t.get("EXT_clip_control");Bt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),et=Bt;let ft=Nt;Nt=null,this.setClear(ft)}},getReversed:function(){return et},setTest:function(Bt){Bt?Mt(n.DEPTH_TEST):jt(n.DEPTH_TEST)},setMask:function(Bt){mt!==Bt&&!F&&(n.depthMask(Bt),mt=Bt)},setFunc:function(Bt){if(et&&(Bt=xf[Bt]),wt!==Bt){switch(Bt){case wo:n.depthFunc(n.NEVER);break;case Ao:n.depthFunc(n.ALWAYS);break;case To:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case Eo:n.depthFunc(n.EQUAL);break;case Ro:n.depthFunc(n.GEQUAL);break;case Co:n.depthFunc(n.GREATER);break;case Io:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=Bt}},setLocked:function(Bt){F=Bt},setClear:function(Bt){Nt!==Bt&&(Nt=Bt,et&&(Bt=1-Bt),n.clearDepth(Bt))},reset:function(){F=!1,mt=null,wt=null,Nt=null,et=!1}}}function s(){let F=!1,et=null,mt=null,wt=null,Nt=null,Bt=null,ce=null,ft=null,be=null;return{setTest:function(Kt){F||(Kt?Mt(n.STENCIL_TEST):jt(n.STENCIL_TEST))},setMask:function(Kt){et!==Kt&&!F&&(n.stencilMask(Kt),et=Kt)},setFunc:function(Kt,Ut,we){(mt!==Kt||wt!==Ut||Nt!==we)&&(n.stencilFunc(Kt,Ut,we),mt=Kt,wt=Ut,Nt=we)},setOp:function(Kt,Ut,we){(Bt!==Kt||ce!==Ut||ft!==we)&&(n.stencilOp(Kt,Ut,we),Bt=Kt,ce=Ut,ft=we)},setLocked:function(Kt){F=Kt},setClear:function(Kt){be!==Kt&&(n.clearStencil(Kt),be=Kt)},reset:function(){F=!1,et=null,mt=null,wt=null,Nt=null,Bt=null,ce=null,ft=null,be=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],x=null,p=!1,m=null,M=null,R=null,b=null,L=null,w=null,_=null,A=new fe(0,0,0),O=0,I=!1,V=null,W=null,k=null,q=null,D=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,at=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=at>=1):G.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=at>=2);let ut=null,gt={},Ot=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),rt=new Je().fromArray(Ot),xt=new Je().fromArray(Me);function qt(F,et,mt,wt){let Nt=new Uint8Array(4),Bt=n.createTexture();n.bindTexture(F,Bt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<mt;ce++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(et+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return Bt}let Wt={};Wt[n.TEXTURE_2D]=qt(n.TEXTURE_2D,n.TEXTURE_2D,1),Wt[n.TEXTURE_CUBE_MAP]=qt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[n.TEXTURE_2D_ARRAY]=qt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Wt[n.TEXTURE_3D]=qt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(ir),Dt(!1),oe(th),Mt(n.CULL_FACE),Pt(Us);function Mt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function jt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function _e(F,et){return F===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===et&&f[n.READ_FRAMEBUFFER]===et?!1:(n.bindFramebuffer(n.FRAMEBUFFER,et),f[n.DRAW_FRAMEBUFFER]=et,f[n.READ_FRAMEBUFFER]=et,!0):f[F]===et?!1:(n.bindFramebuffer(F,et),f[F]=et,!0)}function te(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),f[F]||null}function Jt(F,et){let mt=g,wt=!1;if(F){mt=u.get(et),mt===void 0&&(mt=[],u.set(et,mt));let Nt=F.textures;if(mt.length!==Nt.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Bt=0,ce=Nt.length;Bt<ce;Bt++)mt[Bt]=n.COLOR_ATTACHMENT0+Bt;mt.length=Nt.length,wt=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,wt=!0);wt&&n.drawBuffers(mt)}function me(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let lt={[Fs]:n.FUNC_ADD,[zu]:n.FUNC_SUBTRACT,[ku]:n.FUNC_REVERSE_SUBTRACT};lt[Gu]=n.MIN,lt[Vu]=n.MAX;let Ct={[Hu]:n.ZERO,[Wu]:n.ONE,[Xu]:n.SRC_COLOR,[sh]:n.SRC_ALPHA,[Ku]:n.SRC_ALPHA_SATURATE,[Ju]:n.DST_COLOR,[Yu]:n.DST_ALPHA,[qu]:n.ONE_MINUS_SRC_COLOR,[rh]:n.ONE_MINUS_SRC_ALPHA,[$u]:n.ONE_MINUS_DST_COLOR,[Zu]:n.ONE_MINUS_DST_ALPHA,[Qu]:n.CONSTANT_COLOR,[ju]:n.ONE_MINUS_CONSTANT_COLOR,[tf]:n.CONSTANT_ALPHA,[ef]:n.ONE_MINUS_CONSTANT_ALPHA};function Pt(F,et,mt,wt,Nt,Bt,ce,ft,be,Kt){if(F===Us){p===!0&&(jt(n.BLEND),p=!1);return}if(p===!1&&(Mt(n.BLEND),p=!0),F!==Bu){if(F!==m||Kt!==I){if((M!==Fs||L!==Fs)&&(n.blendEquation(n.FUNC_ADD),M=Fs,L=Fs),Kt)switch(F){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case eh:n.blendFunc(n.ONE,n.ONE);break;case nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pe("WebGLState: Invalid blending: ",F);break}else switch(F){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case eh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nh:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",F);break}R=null,b=null,w=null,_=null,A.set(0,0,0),O=0,m=F,I=Kt}return}Nt=Nt||et,Bt=Bt||mt,ce=ce||wt,(et!==M||Nt!==L)&&(n.blendEquationSeparate(lt[et],lt[Nt]),M=et,L=Nt),(mt!==R||wt!==b||Bt!==w||ce!==_)&&(n.blendFuncSeparate(Ct[mt],Ct[wt],Ct[Bt],Ct[ce]),R=mt,b=wt,w=Bt,_=ce),(ft.equals(A)===!1||be!==O)&&(n.blendColor(ft.r,ft.g,ft.b,be),A.copy(ft),O=be),m=F,I=!1}function zt(F,et){F.side===Bn?jt(n.CULL_FACE):Mt(n.CULL_FACE);let mt=F.side===Nn;et&&(mt=!mt),Dt(mt),F.blending===br&&F.transparent===!1?Pt(Us):Pt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let wt=F.stencilWrite;o.setTest(wt),wt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ee(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):jt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(F){V!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),V=F)}function oe(F){F!==Uu?(Mt(n.CULL_FACE),F!==W&&(F===th?n.cullFace(n.BACK):F===Fu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):jt(n.CULL_FACE),W=F}function $t(F){F!==k&&(X&&n.lineWidth(F),k=F)}function Ee(F,et,mt){F?(Mt(n.POLYGON_OFFSET_FILL),(q!==et||D!==mt)&&(q=et,D=mt,a.getReversed()&&(et=-et,mt=-mt),n.polygonOffset(et,mt))):jt(n.POLYGON_OFFSET_FILL)}function Ae(F){F?Mt(n.SCISSOR_TEST):jt(n.SCISSOR_TEST)}function Ne(F){F===void 0&&(F=n.TEXTURE0+j-1),ut!==F&&(n.activeTexture(F),ut=F)}function z(F,et,mt){mt===void 0&&(ut===null?mt=n.TEXTURE0+j-1:mt=ut);let wt=gt[mt];wt===void 0&&(wt={type:void 0,texture:void 0},gt[mt]=wt),(wt.type!==F||wt.texture!==et)&&(ut!==mt&&(n.activeTexture(mt),ut=mt),n.bindTexture(F,et||Wt[F]),wt.type=F,wt.texture=et)}function Xe(){let F=gt[ut];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Re(){try{n.compressedTexImage2D(...arguments)}catch(F){pe("WebGLState:",F)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(F){pe("WebGLState:",F)}}function At(){try{n.texSubImage2D(...arguments)}catch(F){pe("WebGLState:",F)}}function Ke(){try{n.texSubImage3D(...arguments)}catch(F){pe("WebGLState:",F)}}function ie(){try{n.compressedTexSubImage2D(...arguments)}catch(F){pe("WebGLState:",F)}}function le(){try{n.compressedTexSubImage3D(...arguments)}catch(F){pe("WebGLState:",F)}}function C(){try{n.texStorage2D(...arguments)}catch(F){pe("WebGLState:",F)}}function S(){try{n.texStorage3D(...arguments)}catch(F){pe("WebGLState:",F)}}function Z(){try{n.texImage2D(...arguments)}catch(F){pe("WebGLState:",F)}}function pt(){try{n.texImage3D(...arguments)}catch(F){pe("WebGLState:",F)}}function ot(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function Tt(F,et){d[F]!==et&&(n.pixelStorei(F,et),d[F]=et)}function Lt(F){rt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),rt.copy(F))}function it(F){xt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),xt.copy(F))}function tt(F,et){let mt=c.get(et);mt===void 0&&(mt=new WeakMap,c.set(et,mt));let wt=mt.get(F);wt===void 0&&(wt=n.getUniformBlockIndex(et,F.name),n.uniformBlockBinding(et,wt,wt),mt.set(F,wt))}function yt(F,et,mt){let Nt=c.get(et).get(F);l[Nt]!==mt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Nt,mt),l[Nt]=mt)}function Yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},ut=null,gt={},f={},l={},u=new WeakMap,g=[],x=null,p=!1,m=null,M=null,R=null,b=null,L=null,w=null,_=null,A=new fe(0,0,0),O=0,I=!1,V=null,W=null,k=null,q=null,D=null,rt.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:jt,bindFramebuffer:_e,getBoundFramebuffer:te,drawBuffers:Jt,useProgram:me,setBlending:Pt,setMaterial:zt,setFlipSided:Dt,setCullFace:oe,setLineWidth:$t,setPolygonOffset:Ee,setScissorTest:Ae,activeTexture:Ne,bindTexture:z,unbindTexture:Xe,compressedTexImage2D:Re,compressedTexImage3D:Te,texImage2D:Z,texImage3D:pt,pixelStorei:Tt,getParameter:ot,updateUBOMapping:tt,uniformBlockBinding:yt,texStorage2D:C,texStorage3D:S,texSubImage2D:At,texSubImage3D:Ke,compressedTexSubImage2D:ie,compressedTexSubImage3D:le,scissor:Lt,viewport:it,reset:Yt}}function Tx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,x=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return p?new OffscreenCanvas(C,S):Jr("canvas")}function M(C,S,Z){let pt=1,ot=le(C);if((ot.width>Z||ot.height>Z)&&(pt=Z/Math.max(ot.width,ot.height)),pt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Tt=Math.floor(pt*ot.width),Lt=Math.floor(pt*ot.height);f===void 0&&(f=m(Tt,Lt));let it=S?m(Tt,Lt):f;return it.width=Tt,it.height=Lt,it.getContext("2d").drawImage(C,0,0,Tt,Lt),xe("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Tt+"x"+Lt+")."),it}else return"data"in C&&xe("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),C;return C}function R(C){return C.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){n.generateMipmap(C)}function L(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,S,Z,pt,ot,Tt=!1){if(C!==null){if(n[C]!==void 0)return n[C];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Lt;pt&&(Lt=t.get("EXT_texture_norm16"),Lt||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=S;if(S===n.RED&&(Z===n.FLOAT&&(it=n.R32F),Z===n.HALF_FLOAT&&(it=n.R16F),Z===n.UNSIGNED_BYTE&&(it=n.R8),Z===n.UNSIGNED_SHORT&&Lt&&(it=Lt.R16_EXT),Z===n.SHORT&&Lt&&(it=Lt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.R8UI),Z===n.UNSIGNED_SHORT&&(it=n.R16UI),Z===n.UNSIGNED_INT&&(it=n.R32UI),Z===n.BYTE&&(it=n.R8I),Z===n.SHORT&&(it=n.R16I),Z===n.INT&&(it=n.R32I)),S===n.RG&&(Z===n.FLOAT&&(it=n.RG32F),Z===n.HALF_FLOAT&&(it=n.RG16F),Z===n.UNSIGNED_BYTE&&(it=n.RG8),Z===n.UNSIGNED_SHORT&&Lt&&(it=Lt.RG16_EXT),Z===n.SHORT&&Lt&&(it=Lt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RG8UI),Z===n.UNSIGNED_SHORT&&(it=n.RG16UI),Z===n.UNSIGNED_INT&&(it=n.RG32UI),Z===n.BYTE&&(it=n.RG8I),Z===n.SHORT&&(it=n.RG16I),Z===n.INT&&(it=n.RG32I)),S===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(it=n.RGB16UI),Z===n.UNSIGNED_INT&&(it=n.RGB32UI),Z===n.BYTE&&(it=n.RGB8I),Z===n.SHORT&&(it=n.RGB16I),Z===n.INT&&(it=n.RGB32I)),S===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),Z===n.UNSIGNED_INT&&(it=n.RGBA32UI),Z===n.BYTE&&(it=n.RGBA8I),Z===n.SHORT&&(it=n.RGBA16I),Z===n.INT&&(it=n.RGBA32I)),S===n.RGB&&(Z===n.UNSIGNED_SHORT&&Lt&&(it=Lt.RGB16_EXT),Z===n.SHORT&&Lt&&(it=Lt.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),S===n.RGBA){let tt=Tt?Zr:Oe.getTransfer(ot);Z===n.FLOAT&&(it=n.RGBA32F),Z===n.HALF_FLOAT&&(it=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(it=tt===He?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Lt&&(it=Lt.RGBA16_EXT),Z===n.SHORT&&Lt&&(it=Lt.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(C,S){let Z;return C?S===null||S===mi||S===Bs?Z=n.DEPTH24_STENCIL8:S===Un?Z=n.DEPTH32F_STENCIL8:S===wr&&(Z=n.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===mi||S===Bs?Z=n.DEPTH_COMPONENT24:S===Un?Z=n.DEPTH_COMPONENT32F:S===wr&&(Z=n.DEPTH_COMPONENT16),Z}function A(C,S){return R(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==Ln?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function O(C){let S=new WeakRef(C);i.get(C).__ref=S,g.add(S),x.register(C,S,S)}function I(C){let S=i.get(C).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function V(C){k(C.target)}function W(C){q(C.target)}function k(C){C.removeEventListener("dispose",V),I(C),j(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function q(C){C.removeEventListener("dispose",W),I(C),at(C)}function D(){for(let C of g){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?q(S):k(S))}g.clear(),d.clear()}function j(C){let S=i.get(C);if(S.__webglInit===void 0)return;let Z=C.source,pt=u.get(Z);if(pt){let ot=pt[S.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&X(C),Object.keys(pt).length===0&&u.delete(Z)}i.remove(C)}function X(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let Z=C.source,pt=u.get(Z);delete pt[S.__cacheKey],a.memory.textures--}function at(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Z=C.depthTexture;if(Z&&Z.renderTarget===C&&k(Z),C.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(S.__webglFramebuffer[ot]))for(let Tt=0;Tt<S.__webglFramebuffer[ot].length;Tt++)n.deleteFramebuffer(S.__webglFramebuffer[ot][Tt]);else n.deleteFramebuffer(S.__webglFramebuffer[ot]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ot])}else{if(Array.isArray(S.__webglFramebuffer))for(let ot=0;ot<S.__webglFramebuffer.length;ot++)n.deleteFramebuffer(S.__webglFramebuffer[ot]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ot=0;ot<S.__webglColorRenderbuffer.length;ot++)S.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ot]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let pt=C.textures;for(let ot=0,Tt=pt.length;ot<Tt;ot++){let Lt=i.get(pt[ot]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),a.memory.textures--),i.remove(pt[ot])}i.remove(C)}let G=0;function ut(){G=0}function gt(){return G}function Ot(C){G=C}function Me(){let C=G;return C>=s.maxTextures&&xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function rt(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function xt(C,S){let Z=i.get(C);if(C.isVideoTexture&&Ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Z.__version!==C.version){let pt=C.image;if(pt===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(Z,C,S);return}}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+S)}function qt(C,S){let Z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){Pt(Z,C,S);return}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+S)}function Wt(C,S){let Z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){Pt(Z,C,S);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+S)}function Mt(C,S){let Z=i.get(C);if(C.version>0&&Z.__version!==C.version){zt(Z,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+S)}let jt={[Po]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[Lo]:n.MIRRORED_REPEAT},_e={[cn]:n.NEAREST,[rl]:n.NEAREST_MIPMAP_NEAREST,[ph]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[rf]:n.LINEAR_MIPMAP_NEAREST,[Os]:n.LINEAR_MIPMAP_LINEAR},te={[cf]:n.NEVER,[bh]:n.ALWAYS,[hf]:n.LESS,[Mh]:n.LEQUAL,[uf]:n.EQUAL,[Sh]:n.GEQUAL,[ff]:n.GREATER,[df]:n.NOTEQUAL};function Jt(C,S){let Z=S.magFilter,pt=S.minFilter;if(S.type===Un&&S.format!==bi&&S.format!==Ii&&t.has("OES_texture_float_linear")===!1&&((Z!==cn||pt!==cn&&pt!==rl)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=cn,pt=pt!==cn&&pt!==Ln&&S.mipmaps.length>0?rl:cn),n.texParameteri(C,n.TEXTURE_WRAP_S,jt[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,jt[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,jt[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,_e[Z]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,_e[pt]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,te[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===cn||S.minFilter!==ph&&S.minFilter!==Os||S.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function me(C,S){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",V),O(S));let pt=S.source,ot=u.get(pt);ot===void 0&&(ot={},u.set(pt,ot));let Tt=rt(S);if(Tt!==C.__cacheKey){ot[Tt]===void 0&&(ot[Tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ot[Tt].usedTimes++;let Lt=ot[C.__cacheKey];Lt!==void 0&&(ot[C.__cacheKey].usedTimes--,Lt.usedTimes===0&&X(S)),C.__cacheKey=Tt,C.__webglTexture=ot[Tt].texture}return Z}function lt(C,S,Z){return Math.floor(Math.floor(C/Z)/S)}function Ct(C,S,Z,pt){let Tt=C.updateRanges;if(Tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Z,pt,S.data);else{Tt.sort((Yt,F)=>Yt.start-F.start);let Lt=0;for(let Yt=1;Yt<Tt.length;Yt++){let F=Tt[Lt],et=Tt[Yt],mt=F.start+F.count,wt=lt(et.start,S.width,4),Nt=lt(F.start,S.width,4);et.start<=mt+1&&wt===Nt&&lt(et.start+et.count-1,S.width,4)===wt?F.count=Math.max(F.count,et.start+et.count-F.start):(++Lt,Tt[Lt]=et)}Tt.length=Lt+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Yt=0,F=Tt.length;Yt<F;Yt++){let et=Tt[Yt],mt=Math.floor(et.start/4),wt=Math.ceil(et.count/4),Nt=mt%S.width,Bt=Math.floor(mt/S.width),ce=wt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(n.TEXTURE_2D,0,Nt,Bt,ce,ft,Z,pt,S.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function Pt(C,S,Z){let pt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(pt=n.TEXTURE_3D);let ot=me(C,S),Tt=S.source;e.bindTexture(pt,C.__webglTexture,n.TEXTURE0+Z);let Lt=i.get(Tt);if(Tt.version!==Lt.__version||ot===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=Oe.getPrimaries(Oe.workingColorSpace),be=S.colorSpace===Yi?null:Oe.getPrimaries(S.colorSpace),Kt=S.colorSpace===Yi||ft===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let tt=M(S.image,!1,s.maxTextureSize);tt=ie(S,tt);let yt=r.convert(S.format,S.colorSpace),Yt=r.convert(S.type),F=w(S.internalFormat,yt,Yt,S.normalized,S.colorSpace,S.isVideoTexture);Jt(pt,S);let et,mt=S.mipmaps,wt=S.isVideoTexture!==!0,Nt=Lt.__version===void 0||ot===!0,Bt=Tt.dataReady,ce=A(S,tt);if(S.isDepthTexture)F=_(S.format===Ii,S.type),Nt&&(wt?e.texStorage2D(n.TEXTURE_2D,1,F,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,F,tt.width,tt.height,0,yt,Yt,null));else if(S.isDataTexture)if(mt.length>0){wt&&Nt&&e.texStorage2D(n.TEXTURE_2D,ce,F,mt[0].width,mt[0].height);for(let ft=0,be=mt.length;ft<be;ft++)et=mt[ft],wt?Bt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,et.width,et.height,yt,Yt,et.data):e.texImage2D(n.TEXTURE_2D,ft,F,et.width,et.height,0,yt,Yt,et.data);S.generateMipmaps=!1}else wt?(Nt&&e.texStorage2D(n.TEXTURE_2D,ce,F,tt.width,tt.height),Bt&&Ct(S,tt,yt,Yt)):e.texImage2D(n.TEXTURE_2D,0,F,tt.width,tt.height,0,yt,Yt,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){wt&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,F,mt[0].width,mt[0].height,tt.depth);for(let ft=0,be=mt.length;ft<be;ft++)if(et=mt[ft],S.format!==_i)if(yt!==null)if(wt){if(Bt)if(S.layerUpdates.size>0){let Kt=Ph(et.width,et.height,S.format,S.type);for(let Ut of S.layerUpdates){let we=et.data.subarray(Ut*Kt/et.data.BYTES_PER_ELEMENT,(Ut+1)*Kt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Ut,et.width,et.height,1,yt,we)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,tt.depth,yt,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,F,et.width,et.height,tt.depth,0,et.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,tt.depth,yt,Yt,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,F,et.width,et.height,tt.depth,0,yt,Yt,et.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{wt&&Nt&&e.texStorage2D(n.TEXTURE_2D,ce,F,mt[0].width,mt[0].height);for(let ft=0,be=mt.length;ft<be;ft++)et=mt[ft],S.format!==_i?yt!==null?wt?Bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,et.width,et.height,yt,et.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,F,et.width,et.height,0,et.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Bt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,et.width,et.height,yt,Yt,et.data):e.texImage2D(n.TEXTURE_2D,ft,F,et.width,et.height,0,yt,Yt,et.data)}else if(S.isDataArrayTexture)if(wt){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,F,tt.width,tt.height,tt.depth),Bt)if(S.layerUpdates.size>0){let ft=Ph(tt.width,tt.height,S.format,S.type);for(let be of S.layerUpdates){let Kt=tt.data.subarray(be*ft/tt.data.BYTES_PER_ELEMENT,(be+1)*ft/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,tt.width,tt.height,1,yt,Yt,Kt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,yt,Yt,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,tt.width,tt.height,tt.depth,0,yt,Yt,tt.data);else if(S.isData3DTexture)wt?(Nt&&e.texStorage3D(n.TEXTURE_3D,ce,F,tt.width,tt.height,tt.depth),Bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,yt,Yt,tt.data)):e.texImage3D(n.TEXTURE_3D,0,F,tt.width,tt.height,tt.depth,0,yt,Yt,tt.data);else if(S.isFramebufferTexture){if(Nt)if(wt)e.texStorage2D(n.TEXTURE_2D,ce,F,tt.width,tt.height);else{let ft=tt.width,be=tt.height;for(let Kt=0;Kt<ce;Kt++)e.texImage2D(n.TEXTURE_2D,Kt,F,ft,be,0,yt,Yt,null),ft>>=1,be>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ft){ft.appendChild(tt),d.add(S),ft.onpaint=we=>{let en=we.changedElements;for(let Fn of d)en.includes(Fn.image)&&(Fn.needsUpdate=!0)},ft.requestPaint();return}let be;try{be=ft.getElementImageDefaultSize(tt)}catch(we){if(we.name!=="InvalidStateError")throw we;ft.requestPaint();return}let Kt=Math.ceil(be.width),Ut=Math.ceil(be.height);if(Kt===0||Ut===0)return;(Nt||C.__width!==Kt||C.__height!==Ut)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Kt,Ut,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Kt,C.__height=Ut),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:Kt,height:Ut}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(wt&&Nt){let ft=le(mt[0]);e.texStorage2D(n.TEXTURE_2D,ce,F,ft.width,ft.height)}for(let ft=0,be=mt.length;ft<be;ft++)et=mt[ft],wt?Bt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,yt,Yt,et):e.texImage2D(n.TEXTURE_2D,ft,F,yt,Yt,et);S.generateMipmaps=!1}else if(wt){if(Nt){let ft=le(tt);e.texStorage2D(n.TEXTURE_2D,ce,F,ft.width,ft.height)}Bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Yt,tt)}else e.texImage2D(n.TEXTURE_2D,0,F,yt,Yt,tt);R(S)&&S.mipmapsAutoUpdate===!0&&b(pt),Lt.__version=Tt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function zt(C,S,Z){if(S.image.length!==6)return;let pt=me(C,S),ot=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Z);let Tt=i.get(ot);if(ot.version!==Tt.__version||pt===!0){e.activeTexture(n.TEXTURE0+Z);let Lt=Oe.getPrimaries(Oe.workingColorSpace),it=S.colorSpace===Yi?null:Oe.getPrimaries(S.colorSpace),tt=S.colorSpace===Yi||Lt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let yt=S.isCompressedTexture||S.image[0].isCompressedTexture,Yt=S.image[0]&&S.image[0].isDataTexture,F=[];for(let Ut=0;Ut<6;Ut++)!yt&&!Yt?F[Ut]=M(S.image[Ut],!0,s.maxCubemapSize):F[Ut]=Yt?S.image[Ut].image:S.image[Ut],F[Ut]=ie(S,F[Ut]);let et=F[0],mt=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),Nt=w(S.internalFormat,mt,wt,S.normalized,S.colorSpace),Bt=S.isVideoTexture!==!0,ce=Tt.__version===void 0||pt===!0,ft=ot.dataReady,be=A(S,et);Jt(n.TEXTURE_CUBE_MAP,S);let Kt;if(S.isDepthTexture){if(Nt=_(S.format===Ii,S.type),ce)if(Bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Nt,et.width,et.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Nt,et.width,et.height,0,mt,wt,null)}else if(yt){Bt&&ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,be,Nt,et.width,et.height);for(let Ut=0;Ut<6;Ut++){Kt=F[Ut].mipmaps;for(let we=0;we<Kt.length;we++){let en=Kt[we];S.format!==_i?mt!==null?Bt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,we,0,0,en.width,en.height,mt,en.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,we,Nt,en.width,en.height,0,en.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,we,0,0,en.width,en.height,mt,wt,en.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,we,Nt,en.width,en.height,0,mt,wt,en.data)}}}else{if(Kt=S.mipmaps,Bt&&ce){Kt.length>0&&be++;let Ut=le(F[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,be,Nt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(Yt){Bt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,F[Ut].width,F[Ut].height,mt,wt,F[Ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Nt,F[Ut].width,F[Ut].height,0,mt,wt,F[Ut].data);for(let we=0;we<Kt.length;we++){let Fn=Kt[we].image[Ut].image;Bt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,we+1,0,0,Fn.width,Fn.height,mt,wt,Fn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,we+1,Nt,Fn.width,Fn.height,0,mt,wt,Fn.data)}}else{Bt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,mt,wt,F[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Nt,mt,wt,F[Ut]);for(let we=0;we<Kt.length;we++){let en=Kt[we];Bt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,we+1,0,0,mt,wt,en.image[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,we+1,Nt,mt,wt,en.image[Ut])}}}R(S)&&S.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Tt.__version=ot.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Dt(C,S,Z,pt,ot,Tt){let Lt=r.convert(Z.format,Z.colorSpace),it=r.convert(Z.type),tt=w(Z.internalFormat,Lt,it,Z.normalized,Z.colorSpace),yt=i.get(S),Yt=i.get(Z);if(Yt.__renderTarget=S,!yt.__hasExternalTextures){let F=Math.max(1,S.width>>Tt),et=Math.max(1,S.height>>Tt);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,Tt,tt,F,et,S.depth,0,Lt,it,null):e.texImage2D(ot,Tt,tt,F,et,0,Lt,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),At(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,ot,Yt.__webglTexture,0,Te(S)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,ot,Yt.__webglTexture,Tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(C,S,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let pt=S.depthTexture,ot=pt&&pt.isDepthTexture?pt.type:null,Tt=_(S.stencilBuffer,ot),Lt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(S),Tt,S.width,S.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(S),Tt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,C)}else{let pt=S.textures;for(let ot=0;ot<pt.length;ot++){let Tt=pt[ot],Lt=r.convert(Tt.format,Tt.colorSpace),it=r.convert(Tt.type),tt=w(Tt.internalFormat,Lt,it,Tt.normalized,Tt.colorSpace);At(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(S),tt,S.width,S.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(S),tt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,tt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(C,S,Z){let pt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=i.get(S.depthTexture);ot.__renderTarget=S;let Tt=pt?S.depthTexture.image[0]:S.depthTexture.image;(!ot.__webglTexture||Tt.width!==S.width||Tt.height!==S.height)&&(Tt.width=S.width,Tt.height=S.height,S.depthTexture.needsUpdate=!0),pt?Mt(S.depthTexture,0):xt(S.depthTexture,0);let Lt=ot.__webglTexture,it=Te(S),tt=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,yt=S.depthTexture.format===Ii?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===bi)At(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,tt,Lt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,yt,tt,Lt,0);else if(S.depthTexture.format===Ii)At(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,tt,Lt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,yt,tt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(C){let S=i.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let pt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),pt){let ot=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,pt.removeEventListener("dispose",ot)};pt.addEventListener("dispose",ot),S.__depthDisposeCallback=ot}S.__boundDepthTexture=pt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(Z)for(let pt=0;pt<6;pt++)$t(S.__webglFramebuffer[pt],C,pt);else C.texture.mipmaps.length>0?$t(S.__webglFramebuffer[0],C,0):$t(S.__webglFramebuffer,C,0);else if(Z){S.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[pt]),S.__webglDepthbuffer[pt]===void 0)S.__webglDepthbuffer[pt]=n.createRenderbuffer(),oe(S.__webglDepthbuffer[pt],C,!1);else{let ot=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=S.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,Tt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),oe(S.__webglDepthbuffer,C,!1);else{let ot=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,Tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(C,S,Z){let pt=i.get(C);S!==void 0&&Dt(pt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Ee(C)}function Ne(C){let S=C.texture,Z=i.get(C),pt=i.get(S);C.addEventListener("dispose",W),O(C);let ot=C.textures,Tt=C.isWebGLCubeRenderTarget===!0,Lt=ot.length>1;if(Lt||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=S.version,a.memory.textures++),Tt){Z.__webglFramebuffer=[];for(let it=0;it<6;it++)if(S.mipmaps.length>0){Z.__webglFramebuffer[it]=[];for(let tt=0;tt<S.mipmaps.length;tt++)Z.__webglFramebuffer[it][tt]=n.createFramebuffer()}else Z.__webglFramebuffer[it]=n.createFramebuffer()}else{if(S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let it=0;it<S.mipmaps.length;it++)Z.__webglFramebuffer[it]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let it=0,tt=ot.length;it<tt;it++){let yt=i.get(ot[it]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&At(C)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let it=0;it<ot.length;it++){let tt=ot[it];Z.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[it]);let yt=r.convert(tt.format,tt.colorSpace),Yt=r.convert(tt.type),F=w(tt.internalFormat,yt,Yt,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),et=Te(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,F,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,Z.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(Z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),Jt(n.TEXTURE_CUBE_MAP,S);for(let it=0;it<6;it++)if(S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)Dt(Z.__webglFramebuffer[it][tt],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,tt);else Dt(Z.__webglFramebuffer[it],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);R(S)?b(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let it=0,tt=ot.length;it<tt;it++){let yt=ot[it],Yt=i.get(yt),F=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,Yt.__webglTexture),Jt(F,yt),Dt(Z.__webglFramebuffer,C,yt,n.COLOR_ATTACHMENT0+it,F,0),R(yt)&&b(F)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,pt.__webglTexture),Jt(it,S),S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)Dt(Z.__webglFramebuffer[tt],C,S,n.COLOR_ATTACHMENT0,it,tt);else Dt(Z.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,it,0);R(S)?b(it):S.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ee(C)}function z(C){let S=C.textures;for(let Z=0,pt=S.length;Z<pt;Z++){let ot=S[Z];if(R(ot)&&ot.mipmapsAutoUpdate===!0){let Tt=L(C),Lt=i.get(ot).__webglTexture;e.bindTexture(Tt,Lt),b(Tt),e.unbindTexture()}}}let Xe=[];function Re(C){if(C.samples>0){if(At(C)===!1){let S=C.textures,Z=C.width,pt=C.height,ot=n.COLOR_BUFFER_BIT,Tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(C),it=S.length>1;if(it)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[yt]);let Yt=i.get(S[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,Z,pt,0,0,Z,pt,ot,n.NEAREST),l===!0&&(Xe.length=0,Xe.push(n.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Xe.push(Tt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[yt]);let Yt=i.get(S[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Te(C){return Math.min(s.maxSamples,C.samples)}function At(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ke(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function ie(C,S){let Z=C.colorSpace,pt=C.format,ot=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==Yr&&Z!==Yi&&(Oe.getTransfer(Z)===He?(pt!==_i||ot!==zn)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",Z)),S}function le(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Me,this.resetTextureUnits=ut,this.getTextureUnits=gt,this.setTextureUnits=Ot,this.setTexture2D=xt,this.setTexture2DArray=qt,this.setTexture3D=Wt,this.setTextureCube=Mt,this.rebindTextures=Ae,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=At,this.dispose=D}function Ex(n,t){function e(i,s=Yi){let r,a=Oe.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mh)return n.BYTE;if(i===gh)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===al)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===gi)return n.HALF_FLOAT;if(i===yh)return n.ALPHA;if(i===vh)return n.RGB;if(i===_i)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===Ii)return n.DEPTH_STENCIL;if(i===cl)return n.RED;if(i===hl)return n.RED_INTEGER;if(i===ps)return n.RG;if(i===ul)return n.RG_INTEGER;if(i===fl)return n.RGBA_INTEGER;if(i===ba||i===wa||i===Aa||i===Ta)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dl||i===pl||i===ml||i===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_l||i===xl||i===yl||i===vl||i===Ml||i===Ea||i===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_l||i===xl)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===vl)return r.COMPRESSED_R11_EAC;if(i===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ea)return r.COMPRESSED_RG11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bl||i===wl||i===Al||i===Tl||i===El||i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Al)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===El)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ll)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ul)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ol||i===Bl||i===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ol)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kl||i===Gl||i===Ra||i===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cx=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ri({vertexShader:Rx,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new as(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,x=typeof XRWebGLBinding<"u",p=new Gh,m={},M=e.getContextAttributes(),R=null,b=null,L=[],w=[],_=new bt,A=null,O=null,I=new _n;I.viewport=new Je;let V=new _n;V.viewport=new Je;let W=[I,V],k=new il,q=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let xt=L[rt];return xt===void 0&&(xt=new lr,L[rt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(rt){let xt=L[rt];return xt===void 0&&(xt=new lr,L[rt]=xt),xt.getGripSpace()},this.getHand=function(rt){let xt=L[rt];return xt===void 0&&(xt=new lr,L[rt]=xt),xt.getHandSpace()};function j(rt){let xt=w.indexOf(rt.inputSource);if(xt===-1)return;let qt=L[xt];qt!==void 0&&(qt.update(rt.inputSource,rt.frame,c||a),qt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",at);for(let rt=0;rt<L.length;rt++){let xt=w[rt];xt!==null&&(w[rt]=null,L[rt].disconnect(xt))}q=null,D=null,p.reset();for(let rt in m)delete m[rt];if(t.setRenderTarget(R),u=null,f=null,d=null,s=null,b=null,Me.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(_.width,_.height,!1),O!==null){let rt=O.camera;rt.fov=O.fov,rt.zoom=O.zoom,rt.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,i.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){o=rt,i.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",at),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let qt=null,Wt=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,qt=M.stencil?Ii:bi,Wt=M.stencil?Bs:mi);let jt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Wn(f.textureWidth,f.textureHeight,{format:_i,type:zn,depthTexture:new Xi(f.textureWidth,f.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,qt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let qt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,qt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Wn(u.framebufferWidth,u.framebufferHeight,{format:_i,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at(rt){for(let xt=0;xt<rt.removed.length;xt++){let qt=rt.removed[xt],Wt=w.indexOf(qt);Wt>=0&&(w[Wt]=null,L[Wt].disconnect(qt))}for(let xt=0;xt<rt.added.length;xt++){let qt=rt.added[xt],Wt=w.indexOf(qt);if(Wt===-1){for(let jt=0;jt<L.length;jt++)if(jt>=w.length){w.push(qt),Wt=jt;break}else if(w[jt]===null){w[jt]=qt,Wt=jt;break}if(Wt===-1)break}let Mt=L[Wt];Mt&&Mt.connect(qt)}}function G(rt,xt){xt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(xt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let xt=rt.near,qt=rt.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(qt=p.depthFar)),k.near=V.near=I.near=xt,k.far=V.far=I.far=qt,(q!==k.near||D!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),q=k.near,D=k.far),k.layers.mask=rt.layers.mask|6,I.layers.mask=k.layers.mask&-5,V.layers.mask=k.layers.mask&-3;let Wt=rt.parent,Mt=k.cameras;G(k,Wt);for(let jt=0;jt<Mt.length;jt++)G(Mt[jt],Wt);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&rt.isPerspectiveCamera&&(O={camera:rt,fov:rt.fov,zoom:rt.zoom}),ut(rt,k,Wt)};function ut(rt,xt,qt){qt===null?rt.matrix.copy(xt.matrixWorld):(rt.matrix.copy(qt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(xt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(xt.projectionMatrix),rt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=No*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(rt){l=rt,f!==null&&(f.fixedFoveation=rt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=rt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(rt){return m[rt]};let gt=null;function Ot(rt,xt){if(h=xt.getViewerPose(c||a),g=xt,h!==null){let qt=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let Wt=!1;qt.length!==k.cameras.length&&(k.cameras.length=0,Wt=!0);for(let te=0;te<qt.length;te++){let Jt=qt[te],me=null;if(u!==null)me=u.getViewport(Jt);else{let Ct=d.getViewSubImage(f,Jt);me=Ct.viewport,te===0&&(t.setRenderTargetTextures(b,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(b))}let lt=W[te];lt===void 0&&(lt=new _n,lt.layers.enable(te),lt.viewport=new Je,W[te]=lt),lt.matrix.fromArray(Jt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Jt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(me.x,me.y,me.width,me.height),te===0&&(k.matrix.copy(lt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Wt===!0&&k.cameras.push(lt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let te=d.getDepthInformation(qt[0]);te&&te.isValid&&te.texture&&p.init(te,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let te=0;te<qt.length;te++){let Jt=qt[te].camera;if(Jt){let me=m[Jt];me||(me=new na,m[Jt]=me);let lt=d.getCameraImage(Jt);me.sourceTexture=lt}}}}for(let qt=0;qt<L.length;qt++){let Wt=w[qt],Mt=L[qt];Wt!==null&&Mt!==void 0&&Mt.update(Wt,xt,c||a)}gt&&gt(rt,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),g=null}let Me=new Zf;Me.setAnimationLoop(Ot),this.setAnimationLoop=function(rt){gt=rt},this.dispose=function(){}}},Ix=new ke,sd=new Se;sd.set(-1,0,0,0,1,0,0,0,1);function Px(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Rh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,R,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,R):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Nn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Nn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m),R=M.envMap,b=M.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=R*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Lx(n,t,e,i){let s={},r={};function a(M,R){let b=R.program;i.uniformBlockBinding(M,b,s[M.id])}function o(M,R){let b=s[M.id];b===void 0&&(g(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",p));let L=R.program;i.updateUBOMapping(M,L);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let R=n.createBuffer(),b=M.__size,L=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,b,L),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(M){let R=s[M.id],b=M.uniforms,L=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let w=0,_=b.length;w<_;w++){let A=b[w];if(Array.isArray(A))for(let O=0,I=A.length;O<I;O++)h(A[O],w,O,L);else h(A,w,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,R,b,L){if(f(M,R,b,L)===!0){let w=M.__offset,_=M.value;if(Array.isArray(_)){let A=0;for(let O=0;O<_.length;O++){let I=_[O],V=x(I,!0);d(I,M.__data,A),A+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,M.__data)}}function d(M,R,b){typeof M=="number"||typeof M=="boolean"?R[b]=M:M.isMatrix3?(R[b]=M.elements[0],R[b+1]=M.elements[1],R[b+2]=M.elements[2],R[b+3]=0,R[b+4]=M.elements[3],R[b+5]=M.elements[4],R[b+6]=M.elements[5],R[b+7]=0,R[b+8]=M.elements[6],R[b+9]=M.elements[7],R[b+10]=M.elements[8],R[b+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-b),b):M.toArray(R,b)}function f(M,R,b,L){let w=M.value,_=R+"_"+b;if(Array.isArray(w)){L[_]===void 0&&(L[_]=[]);let A=L[_],O=!1;for(let I=0;I<w.length;I++)u(w[I],A,I)===!0&&(O=!0);return O}return u(w,L,_)}function u(M,R,b){if(R[b]===void 0)return typeof M=="number"||typeof M=="boolean"?R[b]=M:ArrayBuffer.isView(M)?R[b]=M.slice():R[b]=M.clone(),!0;{let L=R[b];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return R[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(L.equals(M)===!1)return L.copy(M),!0}}return!1}function g(M){let R=M.uniforms,b=0,L=16;for(let _=0,A=R.length;_<A;_++){let O=Array.isArray(R[_])?R[_]:[R[_]];for(let I=0,V=O.length;I<V;I++){let W=O[I],k=Array.isArray(W.value)?W.value:[W.value],q=Array.isArray(R[_])||Array.isArray(W.value),D=b;for(let X=0,at=k.length;X<at;X++){let G=k[X],ut=x(G,q),gt=b%L,Ot=gt%ut.boundary,Me=gt+Ot;b+=Ot,Me!==0&&L-Me<ut.storage&&(b+=L-Me),X===0&&(D=b),b+=ut.storage}let j=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new j((b-D)/Float32Array.BYTES_PER_ELEMENT),W.__offset=D}}let w=b%L;return w>0&&(b+=L-w),M.__size=b,M.__cache={},this}function x(M,R){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(M){let R=M.target;R.removeEventListener("dispose",p),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var Dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Nx(){return Pi===null&&(Pi=new jr(Dx,16,16,ps,gi),Pi.name="DFG_LUT",Pi.minFilter=Ln,Pi.magFilter=Ln,Pi.wrapS=Si,Pi.wrapT=Si,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Jl=class{constructor(t={}){let{canvas:e=mf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=zn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=u,p=new Set([fl,ul,hl]),m=new Set([zn,mi,wr,Bs,ol,ll]),M=new Uint32Array(4),R=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,w=null,_=[],A=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,V=!1,W=null,k=null,q=null,D=null;this._outputColorSpace=Tn;let j=0,X=0,at=null,G=-1,ut=null,gt=new Je,Ot=new Je,Me=null,rt=new fe(0),xt=0,qt=e.width,Wt=e.height,Mt=1,jt=null,_e=null,te=new Je(0,0,qt,Wt),Jt=new Je(0,0,qt,Wt),me=!1,lt=new rs,Ct=new Bo,Pt=!1,zt=!1,Dt=new ke,oe=new B,$t=new Je,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Ne(){return at===null?Mt:1}let z=i;function Xe(y,v){return e.getContext(y,v)}let Re,Te,At,Ke,ie,le,C,S,Z,pt,ot,Tt,Lt,it,tt,yt,Yt,F,et,mt,wt,Nt,Bt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),z===null){let v="webgl2";if(z=Xe(v,y),z===null)throw Xe(v)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(y){throw e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),pe("WebGLRenderer: "+y.message),y}function ce(){Re=new Xg(z),Re.init(),wt=new Ex(z,Re),Te=new Ng(z,Re,t,wt),At=new Ax(z,Re),Te.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),k=z.createFramebuffer(),q=z.createFramebuffer(),D=z.createFramebuffer(),Ke=new Zg(z),ie=new ux,le=new Tx(z,Re,At,ie,Te,wt,Ke),C=new Wg(I),S=new Yp(z),Nt=new Lg(z,S),Z=new qg(z,S,Ke,Nt),pt=new $g(z,Z,S,Nt,Ke),F=new Jg(z,Te,le),tt=new Ug(ie),ot=new hx(I,C,Re,Te,Nt,tt),Tt=new Px(I,ie),Lt=new dx,it=new yx(Re),Yt=new Pg(I,C,At,pt,g,l),yt=new wx(I,pt,Te),Bt=new Lx(z,Ke,Te,At),et=new Dg(z,Re,Ke),mt=new Yg(z,Re,Ke),Ke.programs=ot.programs,I.capabilities=Te,I.extensions=Re,I.properties=ie,I.renderLists=Lt,I.shadowMap=yt,I.state=At,I.info=Ke}x!==zn&&(O=new Qg(x,e.width,e.height,o,s,r));let ft=new Vh(I,z);this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let y=Re.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Re.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(y){y===void 0||y===Mt||(Mt=y,this.setSize(qt,Wt,!1))},this.getSize=function(y){return y.set(qt,Wt)},this.setSize=function(y,v,U=!0){if(ft.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}qt=y,Wt=v,e.width=Math.floor(y*Mt),e.height=Math.floor(v*Mt),U===!0&&(e.style.width=y+"px",e.style.height=v+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,y,v)},this.getDrawingBufferSize=function(y){return y.set(qt*Mt,Wt*Mt).floor()},this.setDrawingBufferSize=function(y,v,U){qt=y,Wt=v,Mt=U,e.width=Math.floor(y*U),e.height=Math.floor(v*U),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,y,v)},this.setEffects=function(y){if(x===zn){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let v=0;v<y.length;v++)if(y[v].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(gt)},this.getViewport=function(y){return y.copy(te)},this.setViewport=function(y,v,U,T){y.isVector4?te.set(y.x,y.y,y.z,y.w):te.set(y,v,U,T),At.viewport(gt.copy(te).multiplyScalar(Ne()).round())},this.getScissor=function(y){return y.copy(Jt)},this.setScissor=function(y,v,U,T){y.isVector4?Jt.set(y.x,y.y,y.z,y.w):Jt.set(y,v,U,T),At.scissor(Ot.copy(Jt).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(y){At.setScissorTest(me=y)},this.setOpaqueSort=function(y){jt=y},this.setTransparentSort=function(y){_e=y},this.getClearColor=function(y){return y.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(y=!0,v=!0,U=!0){let T=0;if(y){let P=!1;if(at!==null){let K=at.texture.format;P=p.has(K)}if(P){let K=at.texture.type,ht=m.has(K),st=Yt.getClearColor(),dt=Yt.getClearAlpha(),St=st.r,Gt=st.g,ee=st.b;ht?(M[0]=St,M[1]=Gt,M[2]=ee,M[3]=dt,z.clearBufferuiv(z.COLOR,0,M)):(R[0]=St,R[1]=Gt,R[2]=ee,R[3]=dt,z.clearBufferiv(z.COLOR,0,R))}else T|=z.COLOR_BUFFER_BIT}v&&(T|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),U&&(T|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T!==0&&z.clear(T)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),W=y},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),O!==null&&O.dispose(),Yt.dispose(),Lt.dispose(),it.dispose(),le.dispose(),ie.dispose(),C.dispose(),pt.dispose(),Z.dispose(),Nt.dispose(),Bt.dispose(),ot.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",ka),ft.removeEventListener("sessionend",Ga),Oi.stop()};function be(y){y.preventDefault(),Ah("WebGLRenderer: Context Lost."),V=!0}function Kt(){Ah("WebGLRenderer: Context Restored."),V=!1;let y=Ke.autoReset,v=yt.enabled,U=yt.autoUpdate,T=yt.needsUpdate,P=yt.type;ce(),Ke.autoReset=y,yt.enabled=v,yt.autoUpdate=U,yt.needsUpdate=T,yt.type=P}function Ut(y){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function we(y){let v=y.target;v.removeEventListener("dispose",we),en(v)}function en(y){Fn(y),ie.remove(y)}function Fn(y){let v=ie.get(y).programs;v!==void 0&&(v.forEach(function(U){ot.releaseProgram(U)}),(y.isShaderMaterial||y.isNodeMaterial)&&ot.releaseShaderCache(y))}this.renderBufferDirect=function(y,v,U,T,P,K){v===null&&(v=Ee);let ht=P.isMesh&&P.matrixWorld.determinantAffine()<0,st=Q(y,v,U,T,P);At.setMaterial(T,ht);let dt=U.index,St=1;if(T.wireframe===!0){if(dt=Z.getWireframeAttribute(U),dt===void 0)return;St=2}let Gt=U.drawRange,ee=U.attributes.position,Ft=Gt.start*St,Ht=(Gt.start+Gt.count)*St;K!==null&&(Ft=Math.max(Ft,K.start*St),Ht=Math.min(Ht,(K.start+K.count)*St)),dt!==null?(Ft=Math.max(Ft,0),Ht=Math.min(Ht,dt.count)):ee!=null&&(Ft=Math.max(Ft,0),Ht=Math.min(Ht,ee.count));let nt=Ht-Ft;if(nt<0||nt===1/0)return;Nt.setup(P,T,st,U,dt);let Zt,Xt=et;if(dt!==null&&(Zt=S.get(dt),Xt=mt,Xt.setIndex(Zt)),P.isMesh)T.wireframe===!0?(At.setLineWidth(T.wireframeLinewidth*Ne()),Xt.setMode(z.LINES)):Xt.setMode(z.TRIANGLES);else if(P.isLine){let Ue=T.linewidth;Ue===void 0&&(Ue=1),At.setLineWidth(Ue*Ne()),P.isLineSegments?Xt.setMode(z.LINES):P.isLineLoop?Xt.setMode(z.LINE_LOOP):Xt.setMode(z.LINE_STRIP)}else P.isPoints?Xt.setMode(z.POINTS):P.isSprite&&Xt.setMode(z.TRIANGLES);if(P.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))Xt.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let Ue=P._multiDrawStarts,Et=P._multiDrawCounts,Be=P._multiDrawCount,ne=dt?S.get(dt).bytesPerElement:1,mn=ie.get(T).currentProgram.getUniforms();for(let je=0;je<Be;je++)mn.setValue(z,"_gl_DrawID",je),Xt.render(Ue[je]/ne,Et[je])}else if(P.isInstancedMesh)Xt.renderInstances(Ft,nt,P.count);else if(U.isInstancedBufferGeometry){let Ue=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,Et=Math.min(U.instanceCount,Ue);Xt.renderInstances(Ft,nt,Et)}else Xt.render(Ft,nt)};function za(y,v,U,T){W!==null&&y.isNodeMaterial&&W.setObject(T,y),Pt===!0&&tt.setState(y,U,!1),y.transparent===!0&&y.side===Bn&&y.forceSinglePass===!1?(y.side=Nn,y.needsUpdate=!0,_s(y,v,T),y.side=fs,y.needsUpdate=!0,_s(y,v,T),y.side=Bn):_s(y,v,T)}this.compile=function(y,v,U=null){U===null&&(U=y),W!==null&&W.renderStart(y,v,U),w=it.get(U),w.init(v),A.push(w),U.traverseVisible(function(P){P.isLight&&P.layers.test(v.layers)&&(w.pushLight(P),P.castShadow&&w.pushShadow(P))}),y!==U&&y.traverseVisible(function(P){P.isLight&&P.layers.test(v.layers)&&(w.pushLight(P),P.castShadow&&w.pushShadow(P))}),w.setupLights(),W!==null&&W.updateLights(w.state.lightsArray),zt=this.localClippingEnabled,Pt=tt.init(this.clippingPlanes,zt),Pt===!0&&tt.setGlobalState(this.clippingPlanes,v),W!==null&&yt.render(w.state.shadowsArray,U,v);let T=new Set;return y.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let K=P.material;if(K)if(Array.isArray(K))for(let ht=0;ht<K.length;ht++){let st=K[ht];za(st,U,v,P),T.add(st)}else za(K,U,v,P),T.add(K)}),w=A.pop(),W!==null&&W.renderEnd(),T},this.compileAsync=function(y,v,U=null){let T=this.compile(y,v,U);return new Promise(P=>{function K(){if(T.forEach(function(ht){let dt=ie.get(ht).currentProgram;(dt===void 0||dt.isReady())&&T.delete(ht)}),T.size===0){P(y);return}setTimeout(K,10)}Re.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let Ki=null;function Lr(y){Ki&&Ki(y)}function ka(){Oi.stop()}function Ga(){Oi.start()}let Oi=new Zf;Oi.setAnimationLoop(Lr),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(y){Ki=y,ft.setAnimationLoop(y),y===null?Oi.stop():Oi.start()},ft.addEventListener("sessionstart",ka),ft.addEventListener("sessionend",Ga),this.render=function(y,v){if(v!==void 0&&v.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;W!==null&&W.renderStart(y,v);let U=ft.enabled===!0&&ft.isPresenting===!0,T=O!==null&&(at===null||U)&&O.begin(I,at);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(v),v=ft.getCamera()),y.isScene===!0&&y.onBeforeRender(I,y,v,at),w=it.get(y,A.length),w.init(v),w.state.textureUnits=le.getTextureUnits(),A.push(w),Dt.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera?Ct.setFromArrayCamera(v):lt.setFromProjectionMatrix(Dt,ti,v.reversedDepth),zt=this.localClippingEnabled,Pt=tt.init(this.clippingPlanes,zt),L=Lt.get(y,_.length),L.init(),_.push(L),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let ht=I.xr.getDepthSensingMesh();ht!==null&&Dr(ht,v,-1/0,I.sortObjects)}Dr(y,v,0,I.sortObjects),L.finish(),W!==null&&W.updateLights(w.state.lightsArray),I.sortObjects===!0&&L.sort(jt,_e),Ae=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Ae&&Yt.addToRenderList(L,y),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&tt.beginShadows();let P=w.state.shadowsArray;if(yt.render(P,y,v),Pt===!0&&tt.endShadows(),(T&&O.hasRenderPass())===!1){let ht=L.opaque,st=L.transmissive;if(w.setupLights(),v.isArrayCamera){let dt=v.cameras;if(st.length>0)for(let St=0,Gt=dt.length;St<Gt;St++){let ee=dt[St];Va(ht,st,y,ee)}Ae&&Yt.render(y);for(let St=0,Gt=dt.length;St<Gt;St++){let ee=dt[St];Nr(L,y,ee,ee.viewport)}}else st.length>0&&Va(ht,st,y,v),Ae&&Yt.render(y),Nr(L,y,v)}at!==null&&X===0&&(le.updateMultisampleRenderTarget(at),le.updateRenderTargetMipmap(at)),T&&O.end(I),y.isScene===!0&&y.onAfterRender(I,y,v),Nt.resetDefaultState(),G=-1,ut=null,A.pop(),A.length>0?(w=A[A.length-1],le.setTextureUnits(w.state.textureUnits),Pt===!0&&tt.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?L=_[_.length-1]:L=null,W!==null&&W.renderEnd()};function Dr(y,v,U,T){if(y.visible===!1)return;if(y.layers.test(v.layers)){if(y.isGroup)U=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(v);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let ht=v.isArrayCamera?Ct:lt;if(!y.frustumCulled||y.intersectsFrustum(ht)){T&&$t.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Dt);let st=pt.update(y),dt=y.material;dt.visible&&L.push(y,st,dt,U,$t.z,null,v)}}else if(y.isMesh||y.isLine||y.isPoints){let ht=v.isArrayCamera?Ct:lt;if(!y.frustumCulled||y.intersectsFrustum(ht)){let st=pt.update(y),dt=y.material;if(T&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),$t.copy(y.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),$t.copy(st.boundingSphere.center)),$t.applyMatrix4(y.matrixWorld).applyMatrix4(Dt)),Array.isArray(dt)){let St=st.groups;for(let Gt=0,ee=St.length;Gt<ee;Gt++){let Ft=St[Gt],Ht=dt[Ft.materialIndex];Ht&&Ht.visible&&L.push(y,st,Ht,U,$t.z,Ft,v)}}else dt.visible&&L.push(y,st,dt,U,$t.z,null,v)}}}let K=y.children;for(let ht=0,st=K.length;ht<st;ht++)Dr(K[ht],v,U,T)}function Nr(y,v,U,T){let{opaque:P,transmissive:K,transparent:ht}=y;w.setupLightsView(U),Pt===!0&&tt.setGlobalState(I.clippingPlanes,U),T&&At.viewport(gt.copy(T)),P.length>0&&Gs(P,v,U),K.length>0&&Gs(K,v,U),ht.length>0&&Gs(ht,v,U),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Va(y,v,U,T){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[T.id]===void 0){let Ft=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[T.id]=new Wn(1,1,{generateMipmaps:!0,type:Ft?gi:zn,minFilter:Os,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let K=w.state.transmissionRenderTarget[T.id],ht=T.viewport||gt;K.setSize(ht.z*I.transmissionResolutionScale,ht.w*I.transmissionResolutionScale);let st=I.getRenderTarget(),dt=I.getActiveCubeFace(),St=I.getActiveMipmapLevel();I.setRenderTarget(K),I.getClearColor(rt),xt=I.getClearAlpha(),xt<1&&I.setClearColor(16777215,.5),I.clear(),Ae&&Yt.render(U);let Gt=I.toneMapping;I.toneMapping=Ci;let ee=T.viewport;if(T.viewport!==void 0&&(T.viewport=void 0),w.setupLightsView(T),Pt===!0&&tt.setGlobalState(I.clippingPlanes,T),Gs(y,U,T),le.updateMultisampleRenderTarget(K),le.updateRenderTargetMipmap(K),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Ht=0,nt=v.length;Ht<nt;Ht++){let Zt=v[Ht],{object:Xt,geometry:Ue,material:Et,group:Be}=Zt;if(Et.side===Bn&&Xt.layers.test(T.layers)){let ne=Et.side;Et.side=Nn,Et.needsUpdate=!0,Qi(Xt,U,T,Ue,Et,Be),Et.side=ne,Et.needsUpdate=!0,Ft=!0}}Ft===!0&&(le.updateMultisampleRenderTarget(K),le.updateRenderTargetMipmap(K))}I.setRenderTarget(st,dt,St),I.setClearColor(rt,xt),ee!==void 0&&(T.viewport=ee),I.toneMapping=Gt}function Gs(y,v,U){let T=v.isScene===!0?v.overrideMaterial:null;for(let P=0,K=y.length;P<K;P++){let ht=y[P],{object:st,geometry:dt,group:St}=ht,Gt=ht.material;Gt.allowOverride===!0&&T!==null&&(Gt=T),st.layers.test(U.layers)&&Qi(st,v,U,dt,Gt,St)}}function Qi(y,v,U,T,P,K){W!==null&&P.isNodeMaterial&&W.setObject(y,P),y.onBeforeRender(I,v,U,T,P,K),y.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),P.onBeforeRender(I,v,U,T,y,K),P.transparent===!0&&P.side===Bn&&P.forceSinglePass===!1?(P.side=Nn,P.needsUpdate=!0,I.renderBufferDirect(U,v,T,P,y,K),P.side=fs,P.needsUpdate=!0,I.renderBufferDirect(U,v,T,P,y,K),P.side=Bn):I.renderBufferDirect(U,v,T,P,y,K),y.onAfterRender(I,v,U,T,P,K)}function Ve(y){let v=0;for(let U of y)U.texture!==null&&v++;return v}function _s(y,v,U){v.isScene!==!0&&(v=Ee);let T=ie.get(y),P=w.state.lights,K=w.state.shadowsArray,ht=P.state.version,st=ot.getParameters(y,P.state,K,v,U,w.state.lightProbeGridArray),dt=ot.getProgramCacheKey(st),St=T.programs;T.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?v.environment:null,T.fog=v.fog;let Gt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;T.envMap=C.get(y.envMap||T.environment,Gt),T.envMapRotation=T.environment!==null&&y.envMap===null?v.environmentRotation:y.envMapRotation,St===void 0&&(y.addEventListener("dispose",we),St=new Map,T.programs=St,T.programVariants=new Map);let ee=St.get(dt);if(ee!==void 0){if(T.currentProgram===ee&&T.lightsStateVersion===ht)return N(y,st),ee}else st.uniforms=ot.getUniforms(y),W!==null&&y.isNodeMaterial&&W.build(y,U,st),y.onBeforeCompile(st,I),ee=ot.acquireProgram(st,dt),St.set(dt,ee),T.uniforms=st.uniforms;let Ft=T.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ft.clippingPlanes=tt.uniform),N(y,st),T.needsLights=J(y),T.lightsStateVersion=ht,T.needsLights&&(Ft.ambientLightColor.value=P.state.ambient,Ft.sunLights.value=P.state.sun,Ft.sunLightShadows.value=P.state.sunShadow,Ft.directionalLights.value=P.state.directional,Ft.directionalLightShadows.value=P.state.directionalShadow,Ft.spotLights.value=P.state.spot,Ft.spotLightShadows.value=P.state.spotShadow,Ft.rectAreaLights.value=P.state.rectArea,Ft.ltc_1.value=P.state.rectAreaLTC1,Ft.ltc_2.value=P.state.rectAreaLTC2,Ft.pointLights.value=P.state.point,Ft.pointLightShadows.value=P.state.pointShadow,Ft.hemisphereLights.value=P.state.hemi,Ft.sunShadowMatrix.value=P.state.sunShadowMatrix,Ft.sunShadowCascade.value=P.state.sunShadowCascade,Ft.directionalShadowMatrix.value=P.state.directionalShadowMatrix,Ft.spotLightMatrix.value=P.state.spotLightMatrix,Ft.spotLightMap.value=P.state.spotLightMap,Ft.pointShadowMatrix.value=P.state.pointShadowMatrix),T.numLightProbeGrids=Ve(w.state.lightProbeGridArray),T.currentProgram=ee,T.uniformsList=null,ee}function Jn(y,v,U,T,P){let K=ie.get(y),ht=K.currentProgram.id+","+T+","+P,st=K.programVariants.get(ht);return st===void 0?(st=_s(y,v,U),K.programVariants.set(ht,st)):(K.currentProgram=st,K.uniformsList=null,K.outputColorSpace=T,K.toneMapping=P),st}function E(y){if(y.uniformsList===null){let v=y.currentProgram.getUniforms();y.uniformsList=Tr.seqWithValue(v.seq,y.uniforms)}return y.uniformsList}function N(y,v){let U=ie.get(y);U.outputColorSpace=v.outputColorSpace,U.batching=v.batching,U.batchingColor=v.batchingColor,U.instancing=v.instancing,U.instancingColor=v.instancingColor,U.instancingMorph=v.instancingMorph,U.skinning=v.skinning,U.morphTargets=v.morphTargets,U.morphNormals=v.morphNormals,U.morphColors=v.morphColors,U.morphTargetsCount=v.morphTargetsCount,U.numClippingPlanes=v.numClippingPlanes,U.numIntersection=v.numClipIntersection,U.vertexAlphas=v.vertexAlphas,U.vertexTangents=v.vertexTangents,U.toneMapping=v.toneMapping}function Q(y,v,U,T,P){v.isScene!==!0&&(v=Ee),le.resetTextureUnits();let K=v.fog,ht=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?v.environment:null,st=at===null?I.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Oe.workingColorSpace,dt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,St=C.get(T.envMap||ht,dt),Gt=T.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,ee=!!U.attributes.tangent&&(!!T.normalMap||T.anisotropy>0),Ft=!!U.morphAttributes.position,Ht=!!U.morphAttributes.normal,nt=!!U.morphAttributes.color,Zt=Ci;T.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Zt=I.toneMapping);let Xt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Ue=Xt!==void 0?Xt.length:0,Et=ie.get(T),Be=w.state.lights;if(Pt===!0&&(zt===!0||y!==ut)){let Ze=y===ut&&T.id===G;tt.setState(T,y,Ze)}let ne=!1,mn=!1;T.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Be.state.version||P.isBatchedMesh&&Et.batching===!1||!P.isBatchedMesh&&Et.batching===!0||P.isBatchedMesh&&Et.batchingColor===!0&&P._colorsTexture===null||P.isBatchedMesh&&Et.batchingColor===!1&&P._colorsTexture!==null||P.isInstancedMesh&&Et.instancing===!1||!P.isInstancedMesh&&Et.instancing===!0||P.isSkinnedMesh&&Et.skinning===!1||!P.isSkinnedMesh&&Et.skinning===!0||P.isInstancedMesh&&Et.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Et.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Et.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Et.instancingMorph===!1&&P.morphTexture!==null||Et.envMap!==St||T.fog===!0&&Et.fog!==K||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==tt.numPlanes||Et.numIntersection!==tt.numIntersection)||Et.vertexAlphas!==Gt||Et.vertexTangents!==ee||Et.morphTargets!==Ft||Et.morphNormals!==Ht||Et.morphColors!==nt||Et.morphTargetsCount!==Ue||Et.numLightProbeGrids!==Ve(w.state.lightProbeGridArray)?ne=!0:(Et.outputColorSpace!==st||Et.toneMapping!==Zt)&&(mn=!0):(ne=!0,Et.__version=T.version);let je=Et.currentProgram;(ne===!0||mn===!0)&&(je=mn===!0?Jn(T,v,P,st,Zt):_s(T,v,P),W&&T.isNodeMaterial&&W.onUpdateProgram(T,je,Et));let ji=!1,li=!1,$n=!1,re=je.getUniforms(),dn=Et.uniforms;if(At.useProgram(je.program)&&(ji=!0,li=!0,$n=!0),T.id!==G&&(G=T.id,li=!0),ji||ut!==y){At.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),re.setValue(z,"projectionMatrix",y.projectionMatrix),re.setValue(z,"viewMatrix",y.matrixWorldInverse);let un=re.map.cameraPosition;un!==void 0&&un.setValue(z,oe.setFromMatrixPosition(y.matrixWorld)),Te.logarithmicDepthBuffer&&re.setValue(z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(T.isMeshPhongMaterial||T.isMeshToonMaterial||T.isMeshLambertMaterial||T.isMeshBasicMaterial||T.isMeshStandardMaterial||T.isShaderMaterial)&&re.setValue(z,"isOrthographic",y.isOrthographicCamera===!0),ut!==y&&(ut=y,li=!0,$n=!0)}if(Et.needsLights&&(Be.state.sunShadowMap.length>0&&re.setValue(z,"sunShadowMap",Be.state.sunShadowMap,le),Be.state.directionalShadowMap.length>0&&re.setValue(z,"directionalShadowMap",Be.state.directionalShadowMap,le),Be.state.spotShadowMap.length>0&&re.setValue(z,"spotShadowMap",Be.state.spotShadowMap,le),Be.state.pointShadowMap.length>0&&re.setValue(z,"pointShadowMap",Be.state.pointShadowMap,le)),P.isSkinnedMesh){re.setOptional(z,P,"bindMatrix"),re.setOptional(z,P,"bindMatrixInverse");let Ze=P.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),re.setValue(z,"boneTexture",Ze.boneTexture,le))}P.isBatchedMesh&&(re.setOptional(z,P,"batchingTexture"),re.setValue(z,"batchingTexture",P._matricesTexture,le),re.setOptional(z,P,"batchingIdTexture"),re.setValue(z,"batchingIdTexture",P._indirectTexture,le),re.setOptional(z,P,"batchingColorTexture"),P._colorsTexture!==null&&re.setValue(z,"batchingColorTexture",P._colorsTexture,le));let kn=U.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&F.update(P,U,je),(li||Et.receiveShadow!==P.receiveShadow)&&(Et.receiveShadow=P.receiveShadow,re.setValue(z,"receiveShadow",P.receiveShadow)),(T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial)&&T.envMap===null&&v.environment!==null&&(dn.envMapIntensity.value=v.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Nx()),li){if(re.setValue(z,"toneMappingExposure",I.toneMappingExposure),Et.needsLights&&$(dn,$n),K&&T.fog===!0&&Tt.refreshFogUniforms(dn,K),Tt.refreshMaterialUniforms(dn,T,Mt,Wt,w.state.transmissionRenderTarget[y.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Ze=b,un=0;for(let Kn of w.state.lightProbeGridArray)Kn.texture!==null&&(Ze.textures[un]=Kn.texture,Ze.min[un]=Kn.boundingBox.min,Ze.max[un]=Kn.boundingBox.max,Ze.resolution[un]=Kn.resolution,Ze.intensity[un]=Kn.intensity,un++);for(let Kn in Ze)Ze[Kn].length=un;dn.probesSH.value=Ze.textures,dn.probesMin.value=Ze.min,dn.probesMax.value=Ze.max,dn.probesResolution.value=Ze.resolution,dn.probesIntensity.value=Ze.intensity}Tr.upload(z,E(Et),dn,le)}if(T.isShaderMaterial&&T.uniformsNeedUpdate===!0&&(Tr.upload(z,E(Et),dn,le),T.uniformsNeedUpdate=!1),T.isSpriteMaterial&&re.setValue(z,"center",P.center),re.setValue(z,"modelViewMatrix",P.modelViewMatrix),re.setValue(z,"normalMatrix",P.normalMatrix),re.setValue(z,"modelMatrix",P.matrixWorld),T.uniformsGroups!==void 0){let Ze=T.uniformsGroups;for(let un=0,Kn=Ze.length;un<Kn;un++){let Ha=Ze[un];Bt.update(Ha,je),Bt.bind(Ha,je)}}return je}function $(y,v){y.ambientLightColor.needsUpdate=v,y.sunLights.needsUpdate=v,y.sunLightShadows.needsUpdate=v,y.directionalLights.needsUpdate=v,y.directionalLightShadows.needsUpdate=v,y.pointLights.needsUpdate=v,y.pointLightShadows.needsUpdate=v,y.spotLights.needsUpdate=v,y.spotLightShadows.needsUpdate=v,y.rectAreaLights.needsUpdate=v,y.hemisphereLights.needsUpdate=v}function J(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(y,v,U){let T=ie.get(y);T.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,T.__autoAllocateDepthBuffer===!1&&(T.__useRenderToTexture=!1),ie.get(y.texture).__webglTexture=v,ie.get(y.depthTexture).__webglTexture=T.__autoAllocateDepthBuffer?void 0:U,T.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,v){let U=ie.get(y);U.__webglFramebuffer=v,U.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(y,v=0,U=0){at=y,j=v,X=U;let T=null,P=!1,K=!1;if(y){let st=ie.get(y);if(st.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(z.FRAMEBUFFER,st.__webglFramebuffer),gt.copy(y.viewport),Ot.copy(y.scissor),Me=y.scissorTest,At.viewport(gt),At.scissor(Ot),At.setScissorTest(Me),G=-1;return}else if(st.__webglFramebuffer===void 0)le.setupRenderTarget(y);else if(st.__hasExternalTextures)le.rebindTextures(y,ie.get(y.texture).__webglTexture,ie.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Gt=y.depthTexture;if(st.__boundDepthTexture!==Gt){if(Gt!==null&&ie.has(Gt)&&(y.width!==Gt.image.width||y.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(y)}}let dt=y.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(K=!0);let St=ie.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(St[v])?T=St[v][U]:T=St[v],P=!0):y.samples>0&&le.useMultisampledRTT(y)===!1?T=ie.get(y).__webglMultisampledFramebuffer:Array.isArray(St)?T=St[U]:T=St,gt.copy(y.viewport),Ot.copy(y.scissor),Me=y.scissorTest}else gt.copy(te).multiplyScalar(Mt).round(),Ot.copy(Jt).multiplyScalar(Mt).round(),Me=me;if(U!==0&&(T=k),At.bindFramebuffer(z.FRAMEBUFFER,T)&&At.drawBuffers(y,T),At.viewport(gt),At.scissor(Ot),At.setScissorTest(Me),P){let st=ie.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+v,st.__webglTexture,U)}else if(K){let st=v;for(let dt=0;dt<y.textures.length;dt++){let St=ie.get(y.textures[dt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+dt,St.__webglTexture,U,st)}}else if(y!==null&&U!==0){let st=ie.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,st.__webglTexture,U)}G=-1};function ct(y){let v=ie.get(y);return(v.__readFormat!==y.format||v.__readType!==y.type)&&(v.__readFormat=y.format,v.__readType=y.type,v.__formatReadable=Te.textureFormatReadable(y.format),v.__typeReadable=Te.textureTypeReadable(y.type)),v}this.readRenderTargetPixels=function(y,v,U,T,P,K,ht,st=0){if(!(y&&y.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=ie.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ht!==void 0&&(dt=dt[ht]),Array.isArray(dt)&&(dt=dt[0]),dt){let St=At.getBoundFramebuffer(z.READ_FRAMEBUFFER);At.bindFramebuffer(z.READ_FRAMEBUFFER,dt);try{let Gt=y.textures[st],ee=Gt.format,Ft=Gt.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+st);let Ht=ct(Gt);if(Ht.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=y.width-T&&U>=0&&U<=y.height-P&&z.readPixels(v,U,T,P,wt.convert(ee),wt.convert(Ft),K)}finally{At.bindFramebuffer(z.READ_FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(y,v,U,T,P,K,ht,st=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=ie.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ht!==void 0&&(dt=dt[ht]),Array.isArray(dt)&&(dt=dt[0]),dt)if(v>=0&&v<=y.width-T&&U>=0&&U<=y.height-P){let St=At.getBoundFramebuffer(z.READ_FRAMEBUFFER);At.bindFramebuffer(z.READ_FRAMEBUFFER,dt);let Gt=y.textures[st],ee=Gt.format,Ft=Gt.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+st);let Ht=ct(Gt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,nt),z.bufferData(z.PIXEL_PACK_BUFFER,K.byteLength,z.STREAM_READ),z.readPixels(v,U,T,P,wt.convert(ee),wt.convert(Ft),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(z.READ_FRAMEBUFFER,St);let Zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await _f(z,Zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,nt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,K),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(nt),z.deleteSync(Zt),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,v=null,U=0){let T=Math.pow(2,-U),P=Math.floor(y.image.width*T),K=Math.floor(y.image.height*T),ht=v!==null?v.x:0,st=v!==null?v.y:0;le.setTexture2D(y,0),At.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,U,0,0,ht,st,P,K),At.unbindTexture()},this.copyTextureToTexture=function(y,v,U=null,T=null,P=0,K=0){let ht,st,dt,St,Gt,ee,Ft,Ht,nt,Zt=y.isCompressedTexture?y.mipmaps[K]:y.image;if(U!==null)ht=U.max.x-U.min.x,st=U.max.y-U.min.y,dt=U.isBox3?U.max.z-U.min.z:1,St=U.min.x,Gt=U.min.y,ee=U.isBox3?U.min.z:0;else{let re=Math.pow(2,-P);ht=Math.floor(y.width*re),st=Math.floor(y.height*re),y.isDataArrayTexture?dt=Zt.depth:y.isData3DTexture?dt=Math.floor(Zt.depth*re):dt=1,St=0,Gt=0,ee=0}T!==null?(Ft=T.x,Ht=T.y,nt=T.z):(Ft=0,Ht=0,nt=0);let Xt=wt.convert(v.format),Ue=wt.convert(v.type),Et;v.isData3DTexture?(le.setTexture3D(v,0),Et=z.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(le.setTexture2DArray(v,0),Et=z.TEXTURE_2D_ARRAY):(le.setTexture2D(v,0),Et=z.TEXTURE_2D),At.activeTexture(z.TEXTURE0),At.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,v.flipY),At.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),At.pixelStorei(z.UNPACK_ALIGNMENT,v.unpackAlignment);let Be=At.getParameter(z.UNPACK_ROW_LENGTH),ne=At.getParameter(z.UNPACK_IMAGE_HEIGHT),mn=At.getParameter(z.UNPACK_SKIP_PIXELS),je=At.getParameter(z.UNPACK_SKIP_ROWS),ji=At.getParameter(z.UNPACK_SKIP_IMAGES);At.pixelStorei(z.UNPACK_ROW_LENGTH,Zt.width),At.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Zt.height),At.pixelStorei(z.UNPACK_SKIP_PIXELS,St),At.pixelStorei(z.UNPACK_SKIP_ROWS,Gt),At.pixelStorei(z.UNPACK_SKIP_IMAGES,ee);let li=y.isDataArrayTexture||y.isData3DTexture,$n=v.isDataArrayTexture||v.isData3DTexture;if(y.isDepthTexture){let re=ie.get(y),dn=ie.get(v),kn=ie.get(re.__renderTarget),Ze=ie.get(dn.__renderTarget);At.bindFramebuffer(z.READ_FRAMEBUFFER,kn.__webglFramebuffer),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let un=0;un<dt;un++)li&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ie.get(y).__webglTexture,P,ee+un),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ie.get(v).__webglTexture,K,nt+un)),z.blitFramebuffer(St,Gt,St+ht,Gt+st,Ft,Ht,Ft+ht,Ht+st,z.DEPTH_BUFFER_BIT,z.NEAREST);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(P!==0||y.isRenderTargetTexture||ie.has(y)){let re=ie.get(y),dn=ie.get(v);At.bindFramebuffer(z.READ_FRAMEBUFFER,q),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let kn=0;kn<dt;kn++)li?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,re.__webglTexture,P,ee+kn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,re.__webglTexture,P),$n?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,dn.__webglTexture,K,nt+kn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dn.__webglTexture,K),P!==0?z.blitFramebuffer(St,Gt,St+ht,Gt+st,Ft,Ht,Ft+ht,Ht+st,z.COLOR_BUFFER_BIT,z.NEAREST):$n?z.copyTexSubImage3D(Et,K,Ft,Ht,nt+kn,St,Gt,ht,st):z.copyTexSubImage2D(Et,K,Ft,Ht,St,Gt,ht,st);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else $n?y.isDataTexture||y.isData3DTexture?z.texSubImage3D(Et,K,Ft,Ht,nt,ht,st,dt,Xt,Ue,Zt.data):v.isCompressedArrayTexture?z.compressedTexSubImage3D(Et,K,Ft,Ht,nt,Zt.width,Zt.height,dt,Xt,Zt.data):z.texSubImage3D(Et,K,Ft,Ht,nt,ht,st,dt,Xt,Ue,Zt):y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,K,Ft,Ht,ht,st,Xt,Ue,Zt.data):y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,K,Ft,Ht,Zt.width,Zt.height,Xt,Zt.data):z.texSubImage2D(z.TEXTURE_2D,K,Ft,Ht,ht,st,Xt,Ue,Zt);At.pixelStorei(z.UNPACK_ROW_LENGTH,Be),At.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ne),At.pixelStorei(z.UNPACK_SKIP_PIXELS,mn),At.pixelStorei(z.UNPACK_SKIP_ROWS,je),At.pixelStorei(z.UNPACK_SKIP_IMAGES,ji),K===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0&&z.generateMipmap(Et),At.unbindTexture()},this.initRenderTarget=function(y){ie.get(y).__webglFramebuffer===void 0&&le.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?le.setTextureCube(y,0):y.isData3DTexture?le.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?le.setTexture2DArray(y,0):le.setTexture2D(y,0),At.unbindTexture()},this.resetState=function(){j=0,X=0,at=null,At.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var Da=new B;function ri(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Da.copy(t),Da[i]=0,Da.normalize();let c=.5*a/(a+o),h=1-Da.angleTo(n)/l;return Math.sign(Da[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ql=class n extends si{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,h=new B(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,x=new B,p=.5/a;for(let m=0,M=0;m<d.length;m+=3,M+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),u[M+0]=ri(x,c,"z","y",r,i),u[M+1]=1-ri(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[M+0]=1-ri(x,c,"z","y",r,i),u[M+1]=1-ri(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[M+0]=1-ri(x,c,"x","z",r,t),u[M+1]=ri(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),u[M+0]=1-ri(x,c,"x","z",r,t),u[M+1]=1-ri(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),u[M+0]=1-ri(x,c,"x","y",r,t),u[M+1]=1-ri(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[M+0]=ri(x,c,"x","y",r,t),u[M+1]=1-ri(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function ad(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new xn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=rd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][f]);let g=rd(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function rd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Un:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Pn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);o.setComponent(f+d,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ux=new Float64Array(1),sM=new Int32Array(Ux.buffer);var Qt={Mesh:sn,Group:ue,Shape:Cs,SphereGeometry:ls,BoxGeometry:si,CylinderGeometry:Ei,CapsuleGeometry:pr,ConeGeometry:mr,TorusGeometry:class extends da{constructor(n,t,e,i){super(n,t,8,Math.min(i,28))}},TubeGeometry:yr,ExtrudeGeometry:xr,LatheGeometry:class extends fa{constructor(n,t,...e){super(n,Math.min(t,26),...e)}},PlaneGeometry:as,CatmullRomCurve3:Es,SplineCurve:Rs,Vector2:bt,Vector3:B,Color:fe,MeshPhysicalMaterial:pa,MeshStandardMaterial:Ps,MeshBasicMaterial:ii,DoubleSide:Bn},rc=class extends Ql{constructor(t,e,i,s,r){super(t,e,i,Math.min(t,e,i)<8?1:2,r)}},ac=!1,Fx={},Ge=(n,t={})=>Fx[n+JSON.stringify(t)]??=Object.assign(new Ps({color:n,transparent:!!t.transparent,opacity:t.opacity??1}),{glow:!!t.emissive}),hn=(n,t)=>Ge(n,t),Fe=(n,t,e=0,i=0,s=0,r)=>{let a=new sn(n,typeof t=="string"?Ge(t):t);return a.position.set(e,i,s),r?.add(a),a},Y=(n,t,e,i,s,r,a=r,o=r)=>{let l=Math.max(r,a,o),c=Math.max(6,Math.min(ac?24:17,Math.round(3.5+Math.sqrt(l)*(ac?3:2.1)))),h=Fe(new ls(1,c,Math.max(5,Math.round(c*.7))),t,e,i,s,n);return h.scale.set(r,a,o),h},H=(n,t,e,i,s,r,a,o,l=4)=>Fe(new rc(r,a,o,2,Math.min(l,r/2.01,a/2.01,o/2.01)),t,e,i+a/2,s,n),vt=(n,t,e,i,s,r,a,o,l=22)=>Fe(new Ei(r,a,o,Math.min(l,22)),t,e,i+o/2,s,n),Cn=(n,t,e,i,s,r,a,o=0,l=0,c=0)=>{let h=Fe(new pr(r,a,4,12),t,e,i,s,n);return h.rotation.set(o,l,c),h},ve=(n,t,e,i,s)=>Fe(new yr(new Es(e.map(r=>new B(...r)),s),e.length>4?20:9,i,7,s),t,0,0,0,n),Pr=(n,t,e,i,s,r,a,o,l="#fffaf0")=>{let c=document.createElement("canvas");c.width=r*8,c.height=a*8;let h=c.getContext("2d");h.fillStyle=o,h.fillRect(0,0,c.width,c.height),h.fillStyle=l,h.font=`800 ${a*5.4}px Nunito,sans-serif`,h.textAlign="center",h.textBaseline="middle",h.fillText(t,c.width/2,c.height*.54,c.width*.9);let d=new dr(c);d.colorSpace=Tn,d.anisotropy=4,H(n,o,e,i,s,r+5,a+5,5,3),Fe(new as(r,a),new pi({map:d}),e,i+(a+5)/2,s+2.8,n)},xd="#fbfaf6",ai=(n,t,e,i,s,r,a,o=2)=>Fe(new Qt.ExtrudeGeometry(e,{depth:i,bevelSize:o,bevelThickness:o,bevelSegments:5,curveSegments:32}),t,s,r,a,n),cc=n=>{let t=new Qt.Shape;return n.forEach(([e,i],s)=>s?t.lineTo(e,i):t.moveTo(e,i)),t},Ua=n=>{let t=new Qt.Shape;return t.moveTo(0,-9*n),t.bezierCurveTo(-13*n,0,-10*n,10*n,-4*n,9*n),t.bezierCurveTo(-1*n,8.6*n,0,6*n,0,5*n),t.bezierCurveTo(0,6*n,1*n,8.6*n,4*n,9*n),t.bezierCurveTo(10*n,10*n,13*n,0,0,-9*n),t},hc={bunny:["#fbeee2","#f0b9b6","#4a342c"],cat:["#eba864","#fbe3c6","#43291d"],bear:["#b07d52","#efd6b5","#36231a"],frog:["#93c46a","#e3f1c6","#2b3d24"],fox:["#e07b3f","#fff4e6","#40241a"],capy:["#b28457","#d6b58f","#35241a"],penguin:["#4d6178","#fffaf2","#1f2a36"],panda:["#c4623a","#fff3e2","#3a2218"],axo:["#f6bcc8","#fde6e6","#5a2f40"]};function Yh(n,t){let[e,i,s]=hc[n],r=new Qt.Group,a=x=>{x(-1),x(1)};if(Y(r,e,0,4,0,45,38,38),n==="bunny"&&a(x=>{let p=new Qt.Group;Y(p,e,0,0,0,11.5,31,8),Y(p,i,0,-1,4.6,6.5,23,5),p.position.set(x*17,54,-3),p.rotation.z=-x*.17,r.add(p)}),(n==="cat"||n==="fox")&&a(x=>{let p=new Qt.Group,m=n==="fox"?36:30,M=Fe(new Qt.ConeGeometry(17,m,48),e,0,0,0,p);M.scale.z=.55;let R=Fe(new Qt.ConeGeometry(10.5,m*.68,48),n==="fox"?s:i,0,-2,5.4,p);R.scale.z=.4,p.position.set(x*27,38,-2),p.rotation.z=-x*.3,r.add(p)}),n==="bear"&&a(x=>{Y(r,e,x*32,34,-4,14.5,14.5,9),Y(r,i,x*32,34,3.5,8.5,8.5,4)}),n==="capy"&&a(x=>{Y(r,e,x*30,36,-6,9,9.5,6),Y(r,s,x*30,35.5,-2,4.5,5,3)}),n==="frog"&&a(x=>Y(r,e,x*22,35,6,16,15.5,15)),n==="penguin"){a(p=>Y(r,i,p*15,3,9,22,26,27)),Y(r,i,0,-12,10,27,17,27),ve(r,e,[[0,40,2],[2,50,-2],[9,55,-5]],3.2);let x=Y(r,"#f2a33c",0,-3,41,9,5.4,9);x.rotation.x=.2,Y(r,"#d9822b",0,-8,38,6.5,3,6)}if(n==="panda"&&a(x=>{Y(r,e,x*32,32,-4,15.5,16,9),Y(r,i,x*32.5,32,3.5,10,10.5,4.5),Y(r,s,x*32,30.5,7,4.6,5.5,2);let p=Y(r,i,x*27,-7,16,16,13,19);p.rotation.z=x*.5;let m=Y(r,i,x*18,24,27,7.5,4.6,5);m.rotation.z=-x*.35,ve(r,"#9c4526",[[x*20,2,36.5],[x*25,-7,35.5],[x*29,-17,31]],2.6)}),n==="axo"){let x="#e06f8b";a(p=>[[30,30,.95],[40,12,.35],[40,-8,-.25]].forEach(([m,M,R],b)=>{let L=[30,34,28][b],w=Math.cos(R),_=Math.sin(R);ve(r,x,[[p*m,M,-8],[p*(m+w*L*.55),M+_*L*.55+3,-11],[p*(m+w*L),M+_*L+5,-14]],4);for(let A=1;A<5;A++)for(let O of[-1,1])Y(r,x,p*(m+w*L*A/4.4-_*O*5),M+_*L*A/4.4+w*O*5+3,-11,4.4,4.4,3)})),Y(r,i,0,-12,12,33,18,25)}if(n==="frog")Y(r,i,0,-10,8,36,21,29);else if(n==="capy"){let x=Fe(new rc(47,31,30,8,14),i,0,-8,30,r)}else n==="fox"?(a(x=>{let p=Y(r,i,x*20,-12,15,21,14.5,20);p.rotation.z=x*.3}),Y(r,i,0,-10,27,14,11,15)):n!=="penguin"&&n!=="axo"&&Y(r,n==="bunny"?"#fffaf4":i,0,-9,31,n==="bear"?19:17,12.5,10);let o=n==="frog"?36:11,l=n==="frog"?22:n==="axo"?24:18,c=n==="frog"?21.2:n==="axo"?31.4:n==="penguin"?34.6:33.6,h=hn(s);a(t==="ok"?x=>{let p=Y(r,h,x*l,o,c,5.8,7.4,3.6);p.rotation.y=n==="frog"?0:x*.42,Y(r,hn("#fff"),x*l+(n==="frog"?1.8:x*1+1.5),o+3,c+3.1,1.9,2.2,1.1)}:x=>{let p=t==="happy"?1:-1,m=[];for(let M=0;M<=12;M++){let R=M/12*Math.PI;m.push([x*l-Math.cos(R)*7,o-1+p*(Math.sin(R)*5-2),c+2.2-(n==="frog"?0:Math.abs(x*l-Math.cos(R)*7)-l)*.42-Math.abs(Math.sin(R)-.5)*.2])}ve(r,h,m,1.55)});let d=n==="capy"?1:-3,f=n==="capy"?45.5:n==="fox"?42:41;/^(frog|axo|penguin)$/.test(n)||Y(r,hn(n==="bunny"||n==="cat"?"#c97a78":s),0,d,f,n==="capy"?7:5.4,n==="capy"?4:3.8,3);let u=n==="frog"?37.4:n==="capy"?45.6:n==="fox"?41.6:41.2,g=n==="frog"?-4:n==="capy"?-9:-10.5;if(n==="frog"?ve(r,h,[[-15,0,34.6],[-8,-6,36.6],[0,-8,37.2],[8,-6,36.6],[15,0,34.6]],1.35):n==="axo"?ve(r,h,[[-14,-3,36.4],[-7,-8,38.4],[0,-9.5,39],[7,-8,38.4],[14,-3,36.4]],1.35):n!=="penguin"&&a(x=>ve(r,h,[[0,g+2,u],[x*2,g-1.4,u-.2],[x*5,g-1.8,u-.9],[x*7.6,g+1,u-2.2]],1.2)),n==="cat"){let x="#b0652c",p=(m,M,R=.6)=>{let b=1-(m/45)**2-((M-4)/38)**2;return[m,M,38*Math.sqrt(Math.max(.02,b))+R]};[[0,40,24,3],[-11,38,27,2.5],[11,38,27,2.5]].forEach(([m,M,R,b])=>ve(r,x,[0,1,2,3].map(L=>p(m*(1-L*.06),M-(M-R)*L/3)),b)),a(m=>{[[4,0],[-5,1]].forEach(([M,R])=>ve(r,x,[0,1,2,3].map(b=>p(m*(42.5-b*2.6-R*1.5),M+b*.5)),2.1)),[[-7,1.5],[-11,-1.5],[-15,-5]].forEach(([M,R])=>ve(r,"#fffaf0",[[m*15,M,40],[m*32,M+R*.7,39],[m*51,M+R*1.9,31]],.95))})}return a(x=>{let p=Y(r,Ge("#ee8f86",{transparent:!0,opacity:.62}),x*31,-4,25,6.6,4.4,3);p.rotation.y=x*.8}),r}var od=(n,t,e,i,s,r=0,a=0,o=0)=>{let l=new Qt.Group;for(let c=0;c<9;c++){let h=c/9*Math.PI*2,d=Y(l,"#fffdf7",Math.cos(h)*7,Math.sin(h)*7,0,5.6,2.9,1.4);d.rotation.z=h}return Y(l,"#e9b23a",0,0,1.4,4,4,2.4),l.position.set(t,e,i),l.scale.setScalar(s),l.rotation.set(a,o,r),n.add(l),l},Ox=(n,t,e)=>{let i=Ge(t);[-1,1].forEach(s=>{let r=Y(n,i,s*11.5,-32,29.5,11,7.6,4);r.rotation.z=s*.24}),Y(n,e,0,-32,33,4.6,4.6,3.4)},Bx={sprout(n){ve(n,"#5f8a45",[[0,38,2],[-1,46,2],[1,54,2]],1.7),[[-1,.5],[1,.62]].forEach(([t,e])=>{let i=Y(n,"#7fb05a",t*10,58+(t>0?2:0),2,11,5.4,2.6);i.rotation.z=t*e})},daisy(n){od(n,26,33,20,1.25,0,-.5,.55)},crown(n){for(let t=0;t<7;t++){let e=(t-3)*.34;od(n,Math.sin(e)*37,33+Math.cos(e)*7.5-Math.abs(t-3)*1.5,Math.cos(e)*20+2,.88,t,-.55,e)}},bow2(n){Ox(n,"#5b8fc4","#3f6f9f")},bow(n){let t=Ge("#d9596e");[-1,1].forEach(e=>{let i=Y(n,t,e*11.5,-32,29.5,11,7.6,4);i.rotation.z=e*.24}),Y(n,"#b53e55",0,-32,33,4.6,4.6,3.4)},badge(n){let t=new Qt.Shape;for(let i=0;i<10;i++){let s=i%2?4.4:9.4,r=i/10*Math.PI*2+Math.PI/2;t[i?"lineTo":"moveTo"](Math.cos(r)*s,Math.sin(r)*s)}let e=ai(n,Ge("#efb735",{metalness:.35,roughness:.3,sheen:0}),t,1.6,-20,-60,26,1.4);e.rotation.y=-.6},goggles(n){ld(n,18,11,33)},goggles2(n){ld(n,22,36,20)}},ld=(n,t,e,i)=>{let s=hn("#56718a");[-1,1].forEach(r=>{let a=Fe(new Qt.TorusGeometry(12.6,2.5,20,64),s,r*(t-1),e,i+5,n);a.rotation.y=r*.3;let o=Y(n,new Qt.MeshPhysicalMaterial({color:"#cfeaf0",transparent:!0,opacity:.3,roughness:.05}),r*(t-1),e,i+4.5,12,12,2.4);o.rotation.y=r*.3;let l=Cn(n,new Qt.MeshBasicMaterial({color:"#fff",transparent:!0,opacity:.8}),r*(t-1)-4,e+5,i+8,1.1,4);l.rotation.z=-.7,ve(n,s,[[r*(t+10),e,i+2],[r*(t+22),e+1,i-14],[r*(t+25),e+2,i-32]],2)}),ve(n,s,[[-6,e+1,i+7],[0,e+3,i+8],[6,e+1,i+7]],2)},zx={matcha:["#8db56b","#7aa45b"],strawberry:["#efb0bf","#e39bae"],blueberry:["#7fae93","#6d9c82"],taro:["#7c8fb0","#6c7e9f"],espresso:["#e0913f","#cd7a32"],snow:["#f1f7f9","#d8e6ea"]},ms="#c9705f",Hh="#6f9aae",Wh="#fbf1dd",$i=(n,t,e,i,s=22,r=26,a="#ffe2a0")=>{H(n,"#fffaf0",t,e,i,s,r,5,3),H(n,Ge(a,{emissive:a,emissiveIntensity:.16,roughness:.3}),t,e+3.4,i+1.6,s-7,r-7,4,2),H(n,"#fffaf0",t,e+2,i+2.6,2.2,r-4,3,1),H(n,"#fffaf0",t,e+r/2-1,i+2.6,s-4,2.2,3,1)},Fi=(n,t,e,i,s,r)=>{H(n,"#fffaf0",t,0,e-1,i+8,s+6,5,4),H(n,r,t,0,e+1,i,s,5,3),Y(n,hn("#f0c04a"),t+i/2-5,s*.48,e+4.6,1.9)},Zn=(n,...t)=>t.forEach(([e,i,s])=>{Y(n,"#86ad66",e,7*s,i,12*s,9*s,10*s),Y(n,"#93ba72",e+8*s,5*s,i+3,8*s,7*s,8*s)}),oc=(n,t,e,i,s,r,a=0,o=0)=>ai(n,t,cc([[-e/2,0],[e/2,0],[0,i]]),s,o,r,a-s/2,4),oi={hospital(n){H(n,"#f3e8d4",-86,0,0,82,122,74,7),H(n,"#f3e8d4",88,0,0,82,122,74,7),H(n,ms,-86,120,0,92,13,84,6),H(n,ms,88,120,0,92,13,84,6),H(n,Wh,0,0,6,120,186,88,8),H(n,ms,0,184,6,132,15,100,7);let t=vt(n,"#fffdf6",0,0,0,31,31,12);t.rotation.x=Math.PI/2,t.position.set(0,226,22),ai(n,"#dd6a62",Ua(1.75),5,0,224,28,2),vt(n,"#fffaf0",0,196,22,9,14,10),[-104,-68,70,106].forEach(e=>[24,74].forEach(i=>$i(n,e,i,37))),[-38,0,38].forEach(e=>$i(n,e,142,50)),Pr(n,"HOSPITAL",0,104,52,92,19,"#5f8352"),H(n,"#fffaf0",0,0,49,72,74,6,5),H(n,Ge("#a9d4dc",{roughness:.12,sheen:0}),-16,0,51,30,66,5,2),H(n,Ge("#a9d4dc",{roughness:.12,sheen:0}),16,0,51,30,66,5,2),H(n,ms,0,76,64,88,9,34,4),[-38,38].forEach(e=>vt(n,"#fffaf0",e,0,76,3.4,3.4,78)),Zn(n,[-112,46,1],[-72,48,.9],[74,48,.9],[112,46,1])},school(n){H(n,"#f5ead4",0,0,-8,226,82,74,7),H(n,Hh,0,80,-8,238,13,84,6),H(n,Wh,0,0,6,120,104,86,5),oc(n,Hh,138,44,84,106,8),Y(n,"#e9b23a",0,150,0,33,33,33),vt(n,"#fffaf0",0,140,0,35,35,8),vt(n,"#a07c57",0,178,0,2,2,40);let t=H(n,"#dd6a62",17,200,0,32,18,3,1.4);t.rotation.y=-.15;let e=vt(n,"#fffaf0",0,0,0,10,10,4);e.rotation.x=Math.PI/2,e.position.set(0,122,56),ai(n,"#dd6a62",Ua(.6),2,0,121.5,57,.8),[-46,-23,23,46].forEach(i=>{vt(n,"#fffaf0",i,8,56,5,5.6,84),H(n,"#fffaf0",i,0,56,17,8,17,2),H(n,"#fffaf0",i,90,56,16,7,16,2)}),H(n,"#e8dcc2",0,-2,62,128,8,30,3),Fi(n,0,48,26,56,"#6f8f5c"),Pr(n,"MED SCHOOL",0,92,64,104,16,"#5f8352"),[-94,-72,72,94].forEach(i=>$i(n,i,28,29,19,30)),Zn(n,[-104,38,.9],[-78,40,.8],[80,40,.8],[104,38,.9])},center(n){H(n,"#f3e6cc",0,0,-4,206,76,72,7),H(n,ms,0,74,-4,218,13,82,6),H(n,Wh,0,0,8,74,152,72,7);let t=Fe(new Qt.ConeGeometry(62,48,4),ms,0,178,8,n);t.rotation.y=Math.PI/4,Y(n,hn("#f0c04a"),0,205,8,4.5);let e=vt(n,"#fffdf6",0,0,0,23,23,8);e.rotation.x=Math.PI/2,e.position.set(0,122,45);let i=Fe(new Qt.TorusGeometry(23,3,16,64),"#a07c57",0,122,49,n);Cn(n,"#4a3a2c",0,128,51,1.6,11);let s=Cn(n,"#4a3a2c",5,120,51,1.6,8);s.rotation.z=1.2,Pr(n,"TEST",0,68,46,50,17,"#5f8352"),Fi(n,0,46,28,50,"#6f8f5c"),[-82,-54,54,82].forEach(r=>$i(n,r,24,32,21,30)),Zn(n,[-84,42,.9],[-54,44,.7],[60,44,.8],[88,42,.9])},library(n){H(n,"#f7ecd6",0,0,0,186,98,82,8),H(n,"#e6d6b6",0,0,2,192,12,86,4),[-1,1].forEach(t=>{let e=i=>{let s=new Qt.Shape;return s.moveTo(0,0),s.quadraticCurveTo(t*48,38+i,t*114,16+i),s.lineTo(t*114,6+i),s.quadraticCurveTo(t*48,24+i,0,-12),s};ai(n,ms,e(0),100,0,104,-50,2),ai(n,"#fffaf0",e(6),90,0,110,-45,2)}),H(n,ms,0,96,0,12,22,104,4),[-80,-36,36,80].forEach(t=>{vt(n,"#fffaf0",t,6,46,5.4,6,82),H(n,"#fffaf0",t,86,46,17,7,15,2)}),Fi(n,0,42,34,56,"#6f8f5c"),[-58,58].forEach(t=>{H(n,"#fffaf0",t,24,41,34,44,5,3),H(n,"#ffe2a0",t,28,43,27,36,4,2),["#7fa3bd","#cb8468","#86ad66","#a48bbb"].forEach((e,i)=>H(n,e,t-9+i*6,28,45,5,26-i%2*5,3,1))}),Zn(n,[-92,54,.8],[92,54,.8])},lab(n){H(n,"#eef1ec",0,0,0,164,88,78,8),H(n,Hh,0,86,0,178,14,90,7);let t=[[0,0],[44,0],[49,5],[46,12],[16,56],[14,64],[14,88],[17,90]].map(i=>new Qt.Vector2(...i)),e=Fe(new Qt.LatheGeometry(t,64),new Qt.MeshPhysicalMaterial({color:"#eefaf8",transparent:!0,opacity:.34,roughness:.06,side:Qt.DoubleSide}),0,100,0,n);e.castShadow=!1,Fe(new Qt.LatheGeometry([[0,1],[42,1],[46,5],[43,12],[27,36],[0,36]].map(i=>new Qt.Vector2(...i)),64),Ge("#66b9a6",{roughness:.2}),0,100,0,n),[[-12,18,42],[8,26,34],[16,12,42]].forEach(([i,s,r])=>Y(n,hn("#bfe8dd"),i,100+s,r*.75,3.6)),Fe(new Qt.TorusGeometry(16,3,14,48),"#f4fbfa",0,190,0,n).rotation.x=Math.PI/2,[[4,204,7],[-7,216,5],[6,226,4]].forEach(([i,s,r])=>Y(n,new Qt.MeshPhysicalMaterial({color:"#fff",transparent:!0,opacity:.75}),i,s,0,r)),Fi(n,0,40,34,56,"#6f97b3"),[-54,54].forEach(i=>$i(n,i,26,39,32,34)),Zn(n,[-80,48,.8],[78,48,.8])},clinic(n){H(n,"#fbeee0",0,0,0,140,86,76,8),oc(n,"#dc8b7f",176,60,92,86);let t=vt(n,"#fffdf6",0,0,0,19,19,6);t.rotation.x=Math.PI/2,t.position.set(0,108,50),ai(n,"#dd6a62",Ua(1),3,0,107,53,1),Fi(n,0,39,34,54,"#6f97b3"),[-46,46].forEach(e=>$i(n,e,28,38,28,32)),Zn(n,[-64,46,.8],[64,46,.8])},cafe(n){H(n,"#f8e5c8",0,0,0,108,78,72,8),H(n,"#8a6248",0,76,0,120,12,82,5);for(let i=0;i<6;i++){let s=H(n,i%2?"#fffaf0":"#dd6a62",-45+i*18,50,48,18,5,30,2);s.rotation.x=.42,Y(n,i%2?"#fffaf0":"#dd6a62",-45+i*18,46,61,9,6,4)}H(n,"#fffaf0",-20,14,37,52,32,5,3),H(n,Ge("#bfe3e8",{roughness:.1}),-20,17,39,45,26,4,2),Fi(n,32,37,24,46,"#8a6248");let t=new Qt.Group;vt(t,hn("#fffdf6"),0,0,0,16,12,24),vt(t,"#6b4630",0,22,0,13.5,13.5,2.4);let e=Fe(new Qt.TorusGeometry(7,2.6,14,40),hn("#fffdf6"),18,12,0,t);t.position.set(0,88,8),n.add(t),Zn(n,[-52,44,.7])},house(n){cd(n,"#cb6b5c","#6f97b3")},house2(n){cd(n,"#6f9aae","#c98a50")},lamp(n){vt(n,"#6e6258",0,0,0,8,10,6),vt(n,"#6e6258",0,4,0,2.8,3.4,76),vt(n,Ge("#ffe9ae",{emissive:"#ffd873",emissiveIntensity:.55}),0,80,0,12,8,24,6),Fe(new Qt.ConeGeometry(18,14,6),"#6e6258",0,111,0,n),Y(n,"#6e6258",0,119,0,2.6)},bench(n){[[18,-4],[18,4],[18,12]].forEach(([t,e])=>H(n,"#c08e5e",0,t,e,82,4,7,1.6)),[[28,-10],[37,-12]].forEach(([t,e])=>H(n,"#c08e5e",0,t,e,82,7,4,1.6)),[-32,32].forEach(t=>{H(n,"#6e6258",t,0,10,5,20,5,1.5),H(n,"#6e6258",t,0,-9,5,44,5,1.5)})},flowers(n){let t=Y(n,"#8a6248",0,0,0,52,7,22);for(let e=0;e<13;e++){let i=-40+e*6.6,s=(e%3-1)*10,r=16+e*7%5*2.6,a=["#dd6a62","#f0b93c","#a48bbb","#ee9fae","#fffaf0"][e%5];vt(n,"#6d9a4f",i,4,s,1.1,1.1,r);for(let o=0;o<5;o++){let l=o/5*Math.PI*2;Y(n,a,i+Math.cos(l)*4,r+7+Math.sin(l)*4,s+1,3.3,3.3,2.2)}Y(n,e%5===1?"#c9782c":"#f0b93c",i,r+7,s+3,2.4,2.4,1.8),Y(n,"#86ad66",i+3,6,s+2,4,5,3)}},fountain(n){vt(n,"#d8cbb0",0,0,0,58,60,14),vt(n,Ge("#8fcbdc",{roughness:.08,sheen:0}),0,13,0,51,51,2),Fe(new Qt.TorusGeometry(54,5,16,72),"#e8dcc4",0,14,0,n).rotation.x=Math.PI/2,vt(n,"#e8dcc4",0,12,0,6,10,34),vt(n,"#e8dcc4",0,44,0,27,10,9),vt(n,Ge("#8fcbdc",{roughness:.08,sheen:0}),0,52,0,23,23,1.4);let t=new Qt.MeshPhysicalMaterial({color:"#c8ecf4",transparent:!0,opacity:.75,roughness:.05});for(let e=0;e<8;e++){let i=e/8*Math.PI*2,s=[0,.3,.6,1].map(r=>[Math.cos(i)*24*r,54+(r<.5?r*50:24-(r-.5)*70),Math.sin(i)*24*r]);ve(n,t,s,1.7)}Y(n,t,0,76,0,5,8,5)},ambulance(n){H(n,"#fffdf6",-24,12,0,92,62,52,8),H(n,"#fffdf6",42,12,0,46,34,50,8);let t=H(n,Ge("#a9d4dc",{roughness:.1,sheen:0}),30,40,0,36,27,47,8);H(n,"#fffdf6",22,62,0,32,7,48,3),H(n,"#dd6a62",-2,28,0,136,9,53,2),H(n,"#dd6a62",16,74,0,16,8,30,3);let e=vt(n,"#fffdf6",0,0,0,13,13,3);e.rotation.x=Math.PI/2,e.position.set(-32,55,27),ai(n,"#dd6a62",Ua(.72),2,-32,54,28.5,.8),[-46,36].forEach(i=>[-24,24].forEach(s=>{let r=vt(n,"#4a4440",0,0,0,13,13,10);r.rotation.x=Math.PI/2,r.position.set(i,13,s);let a=vt(n,"#d5d9d8",0,0,0,6,6,11.5);a.rotation.x=Math.PI/2,a.position.set(i,13,s)})),Y(n,Ge("#ffe9ae",{emissive:"#ffd873",emissiveIntensity:.5}),65,26,17,3,5,5)},helix(n){vt(n,"#d8cbb0",0,0,0,32,36,9);let t,e;for(let i=0;i<26;i++){let s=i*.34,r=20+i*7.2,a=Math.cos(s)*24,o=Math.sin(s)*24;if(Y(n,hn("#9a7fba"),a,r,o,6.6),Y(n,hn("#dd8296"),-a,r,-o,6.6),i%2===0){let l=Cn(n,["#f0b93c","#7fa3bd","#86ad66","#dd8296"][i/2%4],0,r,0,2.5,42);l.rotation.set(0,0,Math.PI/2),l.rotation.order="YXZ",l.rotation.y=-s}}},atom(n){vt(n,"#d8cbb0",0,0,0,28,32,9),vt(n,"#b5a688",0,8,0,5,6,44),[0,1,2].forEach(t=>{let e=Fe(new Qt.TorusGeometry(48,2.6,16,96),hn("#7894a6"),0,102,0,n);e.rotation.set(1.25,0,0);let i=new Qt.Group;i.position.set(0,102,0),e.position.set(0,0,0),i.add(e),i.rotation.z=t*Math.PI/3,Y(i,hn("#f0b93c"),46,14*(t-1),0,6),n.add(i)}),[[0,0,8],[8,6,2],[-8,5,3],[0,-8,4],[3,9,-3]].forEach(([t,e,i],s)=>Y(n,hn(s%2?"#7fa3bd":"#dd6a62"),t,102+e,i,9))},brain(n){ve(n,"#94694a",[[0,0,0],[2,26,0],[-1,52,0],[0,76,0]],9),ve(n,"#94694a",[[0,46,0],[18,66,2],[30,84,4]],4.6);let t=[];for(let e=0;e<54;e++){let i=1-e/53*2,s=Math.sqrt(1-i*i),r=e*2.39996,a=Math.cos(r)*s,o=Math.sin(r)*s;Y(n,e%2?"#eeb0b8":"#e8a3ad",a*50+(a>0?3:-3),124+i*39,o*38,14.5,12.5,13)}},mail(n){vt(n,"#94694a",0,0,0,4,4.6,42);let t=H(n,"#d5826a",0,40,0,30,18,44,3),e=vt(n,"#d5826a",0,0,0,15,15,44);e.rotation.x=Math.PI/2,e.position.set(0,58,0),H(n,"#f0b93c",17,56,8,3,16,4,1),H(n,"#fffaf0",0,48,22,20,3,1.5,.5)}},cd=(n,t,e)=>{H(n,"#fcf0da",0,0,0,92,56,68,7),oc(n,t,118,48,80,56),H(n,"#cfa98a",26,82,-12,14,34,14,3),Fi(n,0,35,24,42,e),[-29,29].forEach(s=>$i(n,s,22,34,20,22,"#bfe3e8"));let i=vt(n,"#bfe3e8",0,0,0,7,7,5);i.rotation.x=Math.PI/2,i.position.set(0,74,41),Fe(new Qt.TorusGeometry(7.6,2,14,40),"#fffaf0",0,74,43.5,n),Zn(n,[-44,42,.7],[42,42,.7])};Object.entries(zx).forEach(([n,[t,e]])=>{oi["tree-"+n]=i=>{ve(i,"#94694a",[[0,0,0],[2,24,0],[-1,52,0],[0,84,0]],8),[[0,122,0,42,e],[-28,96,8,31,t],[29,98,6,32,t],[0,98,24,32,t],[-15,124,14,30,t],[17,126,12,29,t],[0,146,0,29,t],[0,100,-20,34,e]].forEach(([s,r,a,o,l])=>Y(i,l,s,r,a,o,o*.94,o)),n==="matcha"&&[[-24,104,34],[24,96,34],[4,132,40]].forEach(([s,r,a])=>Y(i,hn("#dd6a62"),s,r,a,5.4))},oi["bush-"+n]=i=>{[[0,14,0,20],[-19,9,4,15],[20,9,4,15],[8,20,6,13],[-9,19,6,13]].forEach(([s,r,a,o],l)=>Y(i,l%2?t:e,s,r,a,o,o*.9,o))}});oi.cloud=n=>{[[-52,0,0,26],[-20,16,4,36],[20,22,-2,40],[56,4,0,29],[0,-2,14,32],[34,-6,12,27],[-34,-8,12,24]].forEach(([t,e,i,s])=>Y(n,"#ffffff",t,e,i,s,s*.8,s))};oi.desk=n=>{let t="#d3a06c",e="#b9824f";H(n,t,0,0,0,300,11,104,5),[-132,132].forEach(a=>H(n,e,a,-92,34,15,94,15,4)),H(n,e,0,-34,30,262,34,8,3),Y(n,hn("#f0c04a"),0,-17,36,4.4);let i=new Qt.Group;[-1,1].forEach(a=>{let o=H(i,"#6f8fa3",a*24,0,0,49,2.4,60,1.2),l=H(i,"#fffaf0",a*23.4,2,0,45,3.4,55,1.4);for(let c=0;c<6;c++)H(i,"#c9bfa4",a*23.4-(c%3===2?5:0),5.3,-19+c*7.6,a<0||c<3?34-(c%3===2?10:0):.1,.5,1.2,.2)}),i.position.set(0,11,20),n.add(i),[["#d5826a",0,46,60],["#86ad66",-.12,42,56],["#e9b23a",.1,38,52]].forEach(([a,o,l,c],h)=>{let d=new Qt.Group;H(d,a,0,0,0,l,10,c*.72,2),H(d,"#fffaf0",2.4,1.6,1.4,l-3,6.8,c*.72-1,1),d.rotation.y=o,d.position.set(-110,11+h*10,-8),n.add(d)});let s=new Qt.Group;vt(s,hn("#fffdf6"),0,0,0,12,10,22),vt(s,"#6b4630",0,21,0,10.4,10.4,1.4),Fe(new Qt.TorusGeometry(6.4,2.2,14,40),hn("#fffdf6"),13,11,0,s),ai(s,"#dd6a62",Ua(.5),1,0,11,10.8,.6),s.position.set(82,11,22),n.add(s),vt(n,"#5f7f6a",118,11,-20,15,17,5),ve(n,"#5f7f6a",[[118,14,-20],[124,48,-24],[112,84,-20],[96,96,-10]],2.8);let r=Fe(new Qt.ConeGeometry(20,24,48,1,!0),Ge("#5f7f6a",{side:Qt.DoubleSide}),90,92,-6,n);r.rotation.z=-.5,r.rotation.x=.25,Y(n,Ge("#ffe9ae",{emissive:"#ffd873",emissiveIntensity:1}),86,86,-4,8)};var kx=(n,t)=>{let[e,i,s]=hc[n];if(n==="bunny"&&Y(t,"#fffaf4",0,-72,-33,10,10,9),n==="bear"&&Y(t,e,0,-72,-32,7,7,6),n==="cat"&&ve(t,e,[[0,-74,-28],[4,-76,-42],[10,-66,-52],[12,-50,-52],[8,-40,-50]],4.6),n==="fox"){let r=Y(t,e,5,-62,-44,12,22,12);r.rotation.x=-.75,r.rotation.z=-.2;let a=Y(t,i,8,-47,-58,8,11,8.5);a.rotation.x=-.75}if(n==="capy"&&Y(t,e,0,-74,-31,5,5,4),n==="penguin"&&Y(t,e,0,-78,-27,8,4,9),n==="panda")for(let r=0;r<6;r++)Y(t,r===5?s:r%2?i:e,4+r*1.5,-74+r*6.5-(r>3?2:0),-34-r*4.4,11.5,9,10);if(n==="axo")for(let r=0;r<5;r++)Y(t,e,0,-74+r*3,-30-r*7,5-r*.6,11-r*1.2,7)};function Gx(n,t){let[e,i]=hc[n],s=new Qt.Group,r=p=>{p(-1),p(1)},a=xd,o=t!=null,l=o?t*Math.PI*2:0,c=o?Math.sin(l):0,h=o?Math.abs(Math.cos(l))*3.4:0,d=new Qt.Group;Y(d,e,0,-54,0,29,29,24),Y(d,i,0,-56,8,19,22,18);let f=[[23,-24],[28,-32],[32,-46],[34.5,-62],[35.5,-77]].map(([p,m])=>new Qt.Vector2(p,m)),u=Fe(new Qt.LatheGeometry(new Qt.SplineCurve(f).getPoints(28).reverse(),80,.36,Math.PI*2-.72),Ge(a,{side:Qt.DoubleSide}),0,0,0,d);u.scale.z=.84,r(p=>{ve(d,a,f.map(M=>[Math.sin(p*.36)*M.x,M.y,Math.cos(.36)*M.x*.84]),1.7);let m=ai(d,"#eef0ec",cc([[0,0],[p*15,3],[p*17,-10],[p*5,-24]]),1.6,p*6,-27,22.6,.9);m.rotation.y=p*.42,m.rotation.x=-.1});let g=H(d,"#eef0ec",19,-71,23.6,12,11,2.4,1.2);if(g.rotation.y=.55,H(d,"#e7e9e4",0,-60,-30.4,24,4.4,2,1.2),n==="axo"){let p=Y(d,"#fff6e2",0,-58,9,24,26,20.5);p.scale.y=25,H(d,"#e9d8b4",0,-74,28.4,20,12,2.4,1.2),ve(d,"#fff6e2",[[-17,-26,17],[-15,-38,25],[-12,-46,28]],2.2),ve(d,"#fff6e2",[[17,-26,17],[15,-38,25],[12,-46,28]],2.2),Y(d,"#6b8a50",-9,-52,29.6,4,4,1.6)}else{let p=hn("#35473c");ve(d,p,[[-21,-25,12],[-21,-34,22.5],[-13,-49,27.8],[0,-55,29],[13,-49,27.8],[21,-34,22.5],[21,-25,12]],2),ve(d,p,[[-21,-25,12],[-20,-22,-6],[-10,-22,-20],[0,-23,-23],[10,-22,-20],[20,-22,-6],[21,-25,12]],2),ve(d,p,[[0,-55,29],[0,-61,29.4],[0,-66,29.6]],2);let m=vt(d,Ge("#c9ced0",{metalness:.75,roughness:.28,sheen:0}),0,0,0,7.4,7.4,4.2);m.rotation.x=Math.PI/2,m.position.set(0,-71,29.6)}r(p=>{let m=new Qt.Group;m.position.set(p*30,-37,2),Cn(m,a,p*6,-12,1,8,16,0,0,p*.36),Y(m,e,p*11,-26,3,8,8,8),m.rotation.x=p*c*.75,d.add(m)}),kx(n,d);let x=Yh(n,"ok");return x.rotation.z=c*.035,d.add(x),d.position.y=h,s.add(d),r(p=>{let m=-p*c,M=o?Math.max(0,p*-Math.cos(l))*8:0,R=Y(s,e,p*16,-82+M,5+m*17,13,8,16);R.rotation.x=M*.05,Y(s,i,p*16,-83+M,15.5+m*17,8,5,7)}),s}oi.board=n=>{[-48,48].forEach(e=>vt(n,"#94694a",e,0,0,4,5,92)),H(n,"#b9824f",0,30,0,112,60,8,4),H(n,"#e8cfa2",0,35,3,100,50,5,3);let t=H(n,"#c9705f",0,92,2,128,9,26,4);[["#fffaf0",-30,46,26,28,.06],["#f6d98a",2,50,24,24,-.08],["#cfe3e4",31,44,24,30,.05]].forEach(([e,i,s,r,a,o])=>{let l=H(n,e,i,s,6,r,a,1.6,.7);l.rotation.z=o,Y(n,"#dd6a62",i,s+a-4,8,2.4);for(let c=0;c<3;c++){let h=H(n,"#b9a988",i-2,s+7+c*5,7.6,r-10-(c?0:6),1.4,.6,.2);h.rotation.z=o}}),Zn(n,[-60,6,.7],[58,8,.7])};oi.rock=n=>{[[0,12,0,26,17,18],[24,7,6,14,10,12],[-22,7,8,13,9,11]].forEach(([t,e,i,s,r,a])=>Y(n,"#c3bfb2",t,e,i,s,r,a)),Y(n,"#9db981",-4,26,-2,17,5,11)};oi.bridge=n=>{for(let t=0;t<13;t++){let e=(t-6)/6,i=H(n,t%2?"#c99a66":"#bd8d5a",e*108,22*(1-e*e)-2,0,17,6,96,2);i.rotation.z=-e*.36}[-1,1].forEach(t=>{let e=[];for(let i=0;i<=12;i++){let s=(i-6)/6;e.push([s*112,22*(1-s*s)+30,t*46])}ve(n,"#a97848",e,4),[-1,-.5,0,.5,1].forEach(i=>{vt(n,"#a97848",i*110,22*(1-i*i)-4,t*46,4,4.6,38),Y(n,"#d9ae7a",i*110,22*(1-i*i)+37,t*46,5.4)})})};oi.plant=n=>{vt(n,hn("#fffaf0"),0,0,0,27,20,36),vt(n,"#6b4630",0,35.4,0,24,24,2);for(let t=0;t<11;t++){let e=t*2.4;Y(n,t%2?"#7fae62":"#6c9a52",Math.cos(e)*15,58+t%4*9,Math.sin(e)*11,9,27,4).rotation.set(Math.sin(e)*.5,e,-Math.cos(e)*.75)}};oi.post=n=>{vt(n,"#94694a",0,0,0,4.6,5.6,128),Y(n,"#d9ae7a",0,130,0,6.5);let t=ai(n,"#e2685c",cc([[0,0],[58,-15],[0,-34]]),3,4,122,-1,1.6);Y(n,"#c3bfb2",-9,5,5,12,8,10),Y(n,"#c3bfb2",9,4,7,10,7,9)};var Di=(n,t,e)=>({c:n,d:t,k:e}),Ni=(n,t,e,i,s=1,r=14)=>{let a="#2f2624";[-1,1].forEach(o=>{i==="sleep"?ve(n,a,[[o*r-6*s,t+1,e],[o*r,t-3*s,e+1],[o*r+6*s,t+1,e]],1.5):(Y(n,a,o*r,t,e,5*s,6.8*s,3),Y(n,"#fffdf8",o*r+1.6*s,t+2.6*s,e+2.6,1.7*s,2*s,1)),Y(n,"#f08d8d",o*(r+10*s),t-9*s,e-3,5*s,3*s,2)}),ve(n,a,[[-6*s,t-9*s,e+1],[-3*s,t-12*s,e+2],[0,t-9.5*s,e+2],[3*s,t-12*s,e+2],[6*s,t-9*s,e+1]],1.4)},lc={mitch:Di("#ee8f5c","#b9482f",(n,t)=>{Y(n,"#ee8f5c",0,-6,0,54,38,32);let e=[];for(let i=0;i<=12;i++)e.push([-33+i*5.5,15+(i%2?6:-4),30-(i%2?6:0)-((i-6)/6)**2*8]);ve(n,"#b9482f",e,2.8),Ni(n,-9,31,t)}),rudy:Di("#dc4f4f","#a83238",(n,t)=>{Y(n,"#dc4f4f",0,-4,0,52,48,21),Y(n,"#c23c42",0,-4,9,33,30,15),Ni(n,0,24,t)}),sal:Di("#f2c14e","#d99a2b",(n,t)=>{Y(n,"#f2c14e",0,0,0,46,44,40),Y(n,"#fbe6a6",-15,26,23,9,6,4),Ni(n,-2,39,t)}),sid:Di("#b8505e","#8a3443",(n,t)=>{let e="#b8505e";for(let i=0;i<=8;i++){let s=(i-4)/4*1.35;Y(n,e,Math.cos(s)*-34+22,Math.sin(s)*30-3,0,31,29,29)}[[34,6,"#e8c15a"],[36,-3,"#6f9ed0"],[34,-12,"#e06a6a"]].forEach(([i,s,r],a)=>ve(n,r,[[14,s,4],[i,s+(a-1)*-3,6],[i+14,s+(a-1)*-8,6]],3.4)),Ni(n,-4,27,t,1,13)}),penny:Di("#fff8ec","#e2647c",(n,t)=>{let e="#e2647c",i="#fff8ec";Y(n,i,0,-22,0,37,32,35),vt(n,i,0,-24,0,37,37,28),Y(n,e,0,24,0,37.6,34,35.6),vt(n,e,0,2,0,37.6,37.6,24),Y(n,"#f7a6b6",-15,38,24,7,9,4),Ni(n,-8,36,t)}),eli:Di("#8fc46b","#5f9a48",(n,t)=>{let e="#8fc46b";Y(n,e,-22,-6,0,34,34,32),Y(n,e,22,-6,0,34,34,32);let i=vt(n,e,0,0,0,33.5,33.5,44);i.rotation.z=Math.PI/2,i.position.set(0,-6,0);for(let s=0;s<9;s++){let r=-44+s*11,a=Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(r)-22)/34)**2))*33;ve(n,"#5f9a48",[[r,a-8,0],[r+(s%2?3:-3),a+3,0],[r,a+10,0]],1.7)}ve(n,"#5f9a48",[[48,-10,-8],[62,-2,-14],[70,-14,-18],[82,-4,-22],[90,-14,-26]],2.4),Ni(n,-7,32,t)}),pip:Di("#f6e2b4","#dcb366",(n,t)=>{let e="#f6e2b4";Y(n,e,0,-5,0,43,37,30);for(let s=0;s<9;s++){let r=s/9*6.283+.3,a=Math.cos(r),o=Math.sin(r);if(o<-.75)continue;let l=Cn(n,e,a*41,-5+o*36,-2,6.5,13);l.rotation.z=r-Math.PI/2,Y(n,"#dcb366",a*52,-5+o*47,-2,5.5,5.5,5.5)}let i=new Qt.Group;H(i,"#e39a78",0,-5.5,0,31,11,3,2.6),H(i,"#f7c9ab",0,-4.5,1,11,9,3,1.5),i.position.set(13,20,25),i.rotation.set(-.5,.25,-.35),n.add(i),Ni(n,-9,28.5,t)}),phoebe:Di("#5fb0a8","#3c7f86",(n,t)=>{let e="#5fb0a8",i=new Qt.Group,s=Fe(new Qt.ConeGeometry(45,34,6),"#7cc7bb",0,33,0,i),r=vt(i,e,0,-20,0,45,45,36,6),a=Fe(new Qt.ConeGeometry(45,24,6),"#4b988f",0,-32,0,i);a.rotation.x=Math.PI,i.rotation.y=Math.PI/6,n.add(i),Y(n,"#f2c14e",0,52,0,5.5,5.5,5.5),H(n,"#3c7f86",0,-50,0,26,7,26,3),Ni(n,2,40,t)}),gary:Di("#eae6f6","#8f86c9",(n,t)=>{let e="#eae6f6";Y(n,e,0,-2,0,42,41,38);for(let i=0;i<22;i++){let s=1-(i+.5)/11,r=Math.sqrt(1-s*s),a=i*2.4,o=Math.cos(a)*r,l=Math.sin(a)*r;l>.55&&s<.5||Y(n,e,o*41,s*40-2,l*37,10,10,10)}[[-12,25],[4,30],[17,23]].forEach(([i,s])=>Y(n,"#9d94d6",i,s,30,10,8,6)),Ni(n,-6,37,t)}),nora:Di("#b592d8","#7f5bb0",(n,t)=>{let e="#b592d8",i="#9a75c4";Y(n,e,0,-6,0,42,40,36),[[-52,40,-.2],[-26,60,.2],[2,66,0],[30,58,-.2],[54,38,.2]].forEach(([s,r])=>{ve(n,e,[[s*.45,22,0],[s*.8,r*.72,0],[s,r,0]],4),ve(n,e,[[s*.85,r*.8,0],[s*.85+(s>0?-9:9),r+4,3]],2.6),Y(n,i,s,r,0,6,6,6),Y(n,i,s*.85+(s>0?-9:9),r+5,3,4.4,4.4,4.4)}),ve(n,e,[[30,-24,-14],[52,-40,-20],[72,-34,-24],[92,-46,-26]],3),[[50,-39,-20],[70,-35,-24]].forEach(([s,r,a])=>Y(n,"#fbe6a6",s,r,a,8.5,6.5,6.5)),Ni(n,-8,35,t)})};Object.assign(oi,{store(n){H(n,"#f8ecd2",0,0,0,150,86,76,8),H(n,"#5f8352",0,84,0,164,13,88,6),oc(n,"#6f9660",150,40,76,96,0),H(n,"#f8ecd2",0,96,36,60,34,8,6),Pr(n,"STORE",0,99,42,48,17,"#c9705f");for(let e=0;e<8;e++){let i=H(n,e%2?"#fffaf0":"#86ad66",-63+e*18,54,54,18,5,34,2);i.rotation.x=.42,Y(n,e%2?"#fffaf0":"#86ad66",-63+e*18,49,69,9,6,4)}H(n,"#fffaf0",-30,14,38,66,36,5,3),H(n,Ge("#ffe2a0",{emissive:"#ffe2a0",emissiveIntensity:.16}),-30,17,40,59,30,4,2),H(n,"#c08e5e",-30,17,43,59,3,6,1),[["#dd6a62",-50],["#7fa3bd",-38],["#f0b93c",-25],["#a48bbb",-12]].forEach(([e,i],s)=>{s%2?Y(n,e,i,26,44,6,7,4):H(n,e,i,20,44,9,13,5,2)}),Fi(n,40,39,30,50,"#c98a50");let t=(e,i,s)=>{H(n,"#c08e5e",e,0,i,26,15,20,2);for(let r=0;r<6;r++)Y(n,s,e-8+r%3*8,17,i-4+(r>2?8:0),5,5,5)};t(-58,58,"#dd6a62"),t(-30,60,"#f0b93c"),vt(n,"#94694a",66,0,50,11,9,18),Y(n,"#86ad66",66,26,50,13,13,12),Zn(n,[86,34,.8],[-88,36,.8])},beach(n){let t=vt(n,"#fffaf0",0,0,0,2.6,2.6,118);t.rotation.z=-.1;let e=new Qt.Group;for(let r=0;r<8;r++){let a=r/8*6.283,o=Fe(new Qt.ConeGeometry(62,26,8,1,!1),r%2?"#fffaf0":"#e2685c",0,0,0),l=Y(e,r%2?"#fffaf0":"#e2685c",Math.cos(a)*30,-3,Math.sin(a)*30,31,9,15);l.rotation.y=-a,l.rotation.z=0}Y(e,"#e2685c",0,5,0,22,8,22),Y(e,"#fffaf0",0,13,0,4,4,4),e.position.set(11,116,0),e.rotation.z=-.1,n.add(e),H(n,"#7fb4c9",-6,0,28,46,2.5,84,2);for(let r=0;r<4;r++)H(n,"#fffaf0",-6,1,0+r*19,46.5,2.2,6,1);H(n,"#fffaf0",-6,2,-4,34,9,16,4);let i="#e9cf93";vt(n,i,62,0,30,24,28,13),[[46,18],[78,18],[62,46]].forEach(([r,a])=>{vt(n,i,r,10,a,8,9,20),Fe(new Qt.ConeGeometry(10,13,10),i,r,36,a,n)}),vt(n,i,62,12,28,10,11,26),vt(n,"#a07c57",62,36,28,.9,.9,18),H(n,"#e2685c",68,46,28,12,8,1.2,.5),H(n,"#a9744a",62,0,55,10,11,4,2),Y(n,"#f2b8a2",-58,4,40,9,5,8),Y(n,"#fffaf0",-70,3,18,6,3.5,5),Y(n,"#f0b93c",-52,3,66,5,2,5);let s=Y(n,"#fffaf0",-62,13,-12,15,15,15);[["#e2685c",0],["#f0b93c",2.1],["#7fa3bd",4.2]].forEach(([r,a])=>Y(n,r,-62+Math.cos(a)*7,15+Math.sin(a)*6,-5,7.5,7,9))},garden(n){let t=new Qt.MeshPhysicalMaterial({color:"#e2f6f0",transparent:!0,opacity:.34,side:Qt.DoubleSide}),e="#fffaf0";H(n,"#d8cbb0",0,0,-14,128,8,70,4);let i=Fe(new Qt.BoxGeometry(116,58,58),t,0,37,-14,n);i.castShadow=!1,ai(n,t,cc([[-60,0],[60,0],[0,42]]),60,0,66,-44,.5);for(let r of[-58,-20,20,58])for(let a of[-43,15])H(n,e,r,8,a,4,58,4,1);for(let r of[-43,15])H(n,e,0,64,r,122,4,4,1),ve(n,e,[[-60,66,r],[0,108,r],[60,66,r]],2.4);H(n,e,0,106,-14,5,5,64,2),H(n,e,0,8,16,30,48,3,2),H(n,"#86ad66",0,11,17,22,40,3,2),[-42,-26,26,42].forEach((r,a)=>{vt(n,"#c98a50",r,8,-4,8,6,11),Y(n,"#7fae62",r,27,-4,10,12,10),Y(n,["#dd6a62","#f0b93c","#a48bbb","#ee9fae"][a],r+2,36,2,5,5,5)}),[[-46,44,"#dd6a62"],[46,44,"#f0b93c"]].forEach(([r,a,o])=>{H(n,"#a9744a",r,0,a,62,11,26,3),H(n,"#6b4630",r,8,a,56,5,20,2);for(let l=0;l<5;l++){let c=r-22+l*11;Y(n,"#86ad66",c,17,a,6,8,6),Y(n,o,c,25,a+2,4.6,4.6,4.6)}});let s=vt(n,"#7fa3bd",0,0,58,9,10,15);ve(n,"#7fa3bd",[[8,6,58],[18,12,58],[22,18,58]],2.2),ve(n,"#7fa3bd",[[-8,13,58],[-15,14,58],[-14,4,58],[-9,3,58]],1.6)},observatory(n){vt(n,"#efe6d8",0,0,0,58,62,74),vt(n,"#6f86a8",0,72,0,65,65,8);let t=Y(n,"#8aa0c0",0,80,0,58,50,58);H(n,"#39435c",0,96,30,20,34,34,4);let e=new Qt.Group;vt(e,"#fffaf0",0,0,0,11,13,52),vt(e,"#c9a04a",0,48,0,14,14,8),vt(e,"#7fb4c9",0,55,0,11,11,2),e.position.set(0,100,24),e.rotation.x=.75,n.add(e),Fi(n,0,60,28,48,"#6f86a8"),[-38,38].forEach(i=>{let s=new Qt.Group;$i(s,0,0,0,18,24),s.position.set(i,30,47),s.rotation.y=i>0?.7:-.7,n.add(s)});for(let[i,s]of[[-30,104],[34,98],[-12,122]])Y(n,Ge("#ffe9ae",{emissive:"#ffd873",emissiveIntensity:.5}),i,s,Math.sqrt(Math.max(0,1-(i/58)**2-((s-80)/50)**2))*58,3,3,2);Zn(n,[-66,34,.9],[66,34,.9]),vt(n,"#94694a",-84,0,40,2,2,30),Pr(n,"STARS",-84,26,41,34,12,"#6f86a8")},plot(n){let t="#d9ae7a";for(let e of[-1,1]){for(let i=0;i<8;i++)H(n,t,e*72,0,-42+i*12,4,24,5,1.5);H(n,t,e*72,12,0,3,4,90,1)}for(let e=0;e<13;e++)H(n,t,-72+e*12,0,-46,5,24,4,1.5),(e<4||e>8)&&H(n,t,-72+e*12,0,46,5,24,4,1.5);H(n,t,0,12,-46,146,4,3,1),H(n,t,-54,12,46,40,4,3,1),H(n,t,54,12,46,40,4,3,1),vt(n,"#94694a",0,0,0,3.4,4,40),H(n,"#fffaf0",0,34,1,58,30,5,3),Y(n,"#f0b93c",-14,49,4,7,7,3),H(n,"#c9bfa4",8,50,4,24,3,1,.5),H(n,"#c9bfa4",8,43,4,18,3,1,.5),Zn(n,[-44,-20,.8],[40,-16,.9]),Y(n,"#b6a98a",34,3,22,9,6,8)},picnic(n){let t="#e2685c",e="#fff6e6";for(let i=0;i<5;i++)for(let s=0;s<4;s++)H(n,(i+s)%2?t:e,-36+i*18,0,-27+s*18,18.2,2.2,18.2,.6);H(n,"#b9824f",-20,2,-12,30,17,20,4),ve(n,"#8f6040",[[-33,16,-12],[-20,34,-12],[-7,16,-12]],2),vt(n,"#fffaf0",14,2,6,13,11,2.4),Y(n,"#e8b766",10,8,4,6,4.4,6),Y(n,"#dd6a62",19,8,8,4.6,4.6,4.6),Y(n,"#86ad66",14,8,11,4,4,4),vt(n,hn("#fffdf6"),32,2,-10,6,5,10),vt(n,"#86ad66",32,11,-10,5,5,1.4)},camp(n){for(let e=0;e<9;e++){let i=e/9*6.283;Y(n,"#b9b3a4",Math.cos(i)*21,4,Math.sin(i)*21,7,6,7)}[0,1,2].forEach(e=>{Cn(n,"#8a5a3a",0,7,0,4,28,0,0,Math.PI/2).rotation.set(0,e*1.05,Math.PI/2,"YXZ")});let t=(e,i,s,r)=>Fe(new Qt.ConeGeometry(i,s,9),Ge(e,{emissive:e}),0,r,0,n);t("#f08a3c",13,38,26),t("#ffc94f",8.5,26,22),Y(n,Ge("#ffc94f",{emissive:1}),0,13,0,12,8,12);for(let e of[-1,1]){let i=Cn(n,"#a9744a",e*52,8,6,8.5,34,Math.PI/2,0,0);Y(n,"#e0b684",e*52,8,31.6,7.6,7.6,1)}},stand(n){H(n,"#c08e5e",0,0,0,86,42,36,5),H(n,"#e0b684",0,42,2,96,6,44,3);for(let t of[-40,40])H(n,"#94694a",t,46,-12,5,58,5,1.5);for(let t=0;t<6;t++){let e=H(n,t%2?"#fffaf0":"#86ad66",-42+t*17,100,2,17,5,52,2);e.rotation.x=.22,Y(n,t%2?"#fffaf0":"#86ad66",-42+t*17,94,27,8.5,6,4)}Pr(n,"MATCHA",0,13,19.5,58,15,"#5f8352"),[-28,-12].forEach(t=>{vt(n,hn("#fffdf6"),t,48,8,7,5.6,13),vt(n,"#86ad66",t,60,8,6,6,1.4)}),vt(n,"#5f8352",14,48,2,10,10,17),vt(n,"#fffaf0",14,55,2,10.4,10.4,5),vt(n,"#fffaf0",34,48,6,11,11,2),Y(n,"#a9c98a",34,54,6,7,4,7)},hammock(n){for(let e of[-1,1])ve(n,"#94694a",[[e*62,0,0],[e*60,42,0],[e*66,84,0]],6),Y(n,"#8db56b",e*66,100,0,28,24,26),Y(n,"#7aa45b",e*52,92,8,18,15,16);let t=Ge("#7fb4c9",{side:Qt.DoubleSide});for(let e=0;e<9;e++){let i=(e-4)/4,s=20+i*i*26;H(n,e%2?"#fffaf0":"#7fb4c9",i*44,s,0,12,3,34-Math.abs(i)*12,1.4).rotation.z=i*.9}ve(n,"#e8dcc4",[[-48,48,0],[-60,60,0]],1.6),ve(n,"#e8dcc4",[[48,48,0],[60,60,0]],1.6)},cottage(n){vt(n,"#fbeedd",0,0,0,42,45,48);let e=Y(n,"#d9705f",0,50,0,62,40,62);[[-26,70,40,9],[14,80,38,8],[36,62,34,7],[-44,58,26,6],[2,62,56,8]].forEach(([i,s,r,a])=>Y(n,"#fff6e6",i,s,r,a,a*.8,a*.6)),Fi(n,0,42,24,36,"#6f8f5c"),[-1,1].forEach(i=>{let s=new Qt.Group;$i(s,0,0,0,15,17),s.position.set(i*29,18,32),s.rotation.y=i*.75,n.add(s)}),H(n,"#cfa98a",26,76,-16,11,28,11,3),H(n,"#d9a86a",0,0,58,30,2.4,14,1),Zn(n,[-52,26,.6],[52,26,.6])},lights(n){for(let e of[-1,1])vt(n,"#94694a",e*54,0,0,3,3.6,88);let t=[];for(let e=0;e<=10;e++){let i=e/10*2-1;t.push([i*54,84-(1-i*i)*24,0])}ve(n,"#6e6258",t,1.2),t.slice(1,10).forEach(([e,i],s)=>Y(n,Ge(["#ffd873","#ff9f8c","#bfe3a0"][s%3],{emissive:1}),e,i-5,0,5,6.4,5))},books(n){let t=0;[["#cb6f5b",84,14,58,.1],["#7fa3bd",76,16,54,-.12],["#86ad66",80,13,50,.16],["#e9b23a",66,15,48,-.05],["#a48bbb",58,12,44,.2]].forEach(([e,i,s,r,a])=>{let o=new Qt.Group;H(o,e,0,0,0,i,s,r,2.5),H(o,"#fffaf0",3,2.2,2,i-2,s-4.4,r-1,1),o.rotation.y=a,o.position.y=t,n.add(o),t+=s}),vt(n,hn("#fffdf6"),6,t,0,12,10,18),vt(n,"#86ad66",6,t+16.5,0,10.5,10.5,1.6)},bones(n){let t="#fffaf0",e="#e9dfca";vt(n,"#a07c57",0,0,0,30,33,8),vt(n,"#a07c57",0,8,-7,2.6,2.6,70),Y(n,t,0,132,0,24,23,22),H(n,t,0,104,4,24,13,20,6),[-1,1].forEach(s=>{Y(n,"#3b3430",s*9,130,19.5,6.4,7.4,4),Y(n,"#3b3430",s*3-0,118,21,1.5,2.4,2),Cn(n,t,s*24,92,0,3.2,16,0,0,1.25*s),Cn(n,t,s*9,24,0,3.6,24),Y(n,t,s*9,39,0,5,5,5),Y(n,t,s*9,10,4,7,4,10)});for(let s=-2;s<3;s++)H(n,e,s*4,106,14.3,.9,5,1,.3);for(let s=0;s<7;s++)Y(n,t,0,46+s*8.5,0,5,4.4,5);for(let s=0;s<4;s++){let r=Fe(new Qt.TorusGeometry(16-s*1.4,2.3,8,24),t,0,88-s*9,3,n);r.rotation.x=Math.PI/2,r.scale.y=.72}let i=Y(n,t,0,44,0,17,7,10);Cn(n,t,-33,76,0,3.2,18,0,0,-.15),Y(n,t,-35,62,2,5,6,4),Cn(n,t,35,104,2,3.2,18,0,0,-.35),Y(n,t,39,120,3,5,6,4)},scope(n){let t="#4f6b7c",e="#f4f1e8";H(n,t,0,0,2,62,9,52,4),ve(n,e,[[0,8,-18],[0,46,-28],[0,92,-12]],8),H(n,t,0,38,6,46,5,34,2),H(n,"#bfe3e8",0,43,8,18,1.4,8,.5),Y(n,"#a48bbb",0,45,8,3,1,2);let i=new Qt.Group;vt(i,e,0,0,0,10,10,44),vt(i,t,0,44,0,7,7,20),vt(i,"#2f2a26",0,63,0,8.5,7.5,5),vt(i,t,0,-12,0,6,8,13),vt(i,"#c9a04a",0,-21,0,3.4,5,10),i.position.set(0,74,-1),i.rotation.x=-.28,n.add(i);for(let s of[-1,1]){let r=vt(n,"#2f2a26",0,0,0,8,8,5);r.rotation.z=Math.PI/2,r.position.set(s*11,30,-25)}}});var Vx=new pi({vertexColors:!0}),Hx=new pi({vertexColors:!0,side:Bn}),Zh=new pi({vertexColors:!0,emissive:"#ffcf70",emissiveIntensity:.12}),Wx=new pi({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1}),$e=n=>{n.updateMatrixWorld(!0);let t={a:[],l:[],t:[],d:[]},e=new ue,i=[];n.traverse(s=>{if(!s.isMesh)return;if(s.material.map){i.push(s);return}let r=s.geometry.clone();for(let c of Object.keys(r.attributes))/^(position|normal)$/.test(c)||r.deleteAttribute(c);r.index&&(r=r.toNonIndexed()),r.applyMatrix4(s.matrixWorld);let a=r.attributes.position.count,o=new Float32Array(a*3),l=s.material.color;for(let c=0;c<a;c++)o[c*3]=l.r,o[c*3+1]=l.g,o[c*3+2]=l.b;r.setAttribute("color",new Pn(o,3)),t[s.material.transparent?"t":s.material.glow?"l":s.material.side===Bn?"d":"a"].push(r)});for(let[s,r]of[["a",Vx],["d",Hx],["l",Zh],["t",Wx]])if(t[s].length){let a=new sn(ad(t[s]),r);a.castShadow=s!=="t",a.receiveShadow=s!=="t",e.add(a)}for(let s of i){let r=new sn(s.geometry,s.material);r.applyMatrix4(s.matrixWorld),e.add(r)}return e},Fa={},yd=n=>Fa[n]??=(()=>{let t=new ue;return oi[n](t),$e(t)})(),jl=n=>yd(n).clone(),Xx={},qx=(n,t="#fbfaf6")=>Xx[n+t]??=(()=>{ac=!0,xd=t;try{if(lc[n]){let u=lc[n],g=m=>{let M=new ue;return m(M),$e(M)},x=m=>g(M=>{Cn(M,u.c,m*15,-2,1,6.5,18,0,0,m*.6),Y(M,u.d,m*22,-14,3,7.5,7.5,7.5)}),p=m=>g(M=>{n==="sal"?ve(M,u.d,[[0,26,0],[m*6,14,0],[m*-3,2,0],[m*5,-10,0],[0,-20,2]],5):(Cn(M,u.c,0,5,0,7,34),Y(M,u.d,0,-20,5,12,7.5,15))});return{body:new ue,head:g(m=>u.k(m,"ok")),sleep:g(m=>u.k(m,"sleep")),arm:{"-1":x(-1),1:x(1)},leg:{"-1":p(-1),1:p(1)}}}let[e,i]=hc[n],s=t,r=u=>{let g=new ue;return u(g),$e(g)},a=Gx(n,null),o=a.children[0],l=o.children.filter(u=>u.isGroup&&Math.abs(u.position.x)===30),c=o.children[o.children.length-1],h=new ue;[...o.children].forEach(u=>{!l.includes(u)&&u!==c&&h.add(u)});let d=u=>r(g=>{Cn(g,s,u*6,-12,1,8,16,0,0,u*.36),Y(g,e,u*11,-26,3,8,8,8)}),f=u=>r(g=>{Y(g,e,0,-20,5,13,8,16),Y(g,i,0,-21,15.5,8,5,7),Cn(g,e,0,-8,0,8,12)});return{body:$e(h),head:r(u=>u.add(Yh(n,"ok"))),sleep:r(u=>u.add(Yh(n,"sleep"))),arm:{"-1":d(-1),1:d(1)},leg:{"-1":f(-1),1:f(1)}}}finally{ac=!1}})(),Yx={},tc=n=>Yx[n]??=(()=>{let t=new ue;return Bx[n](t),$e(t)})(),Cr=(n,t=0,e,i)=>{let s=qx(n,e),r=new ue,a=new ue,o=new ue,l=new ue;a.add(s.body.clone());let c=s.head.clone(),h=s.sleep.clone();h.visible=!1,o.add(c,h);let d={},f={};for(let g of[-1,1]){let x=s.arm[g].clone();x.position.set(g*30,-37,2),a.add(x),d[g]=x;let p=s.leg[g].clone();p.position.set(g*16,-62,0),l.add(p),f[g]=p}let u=t>=4?"crown":t===3?"daisy":t>=1?"sprout":"";if(u){let g=tc(u).clone();n==="frog"&&(g.position.y=13),o.add(g)}return i&&n==="bunny"?a.add(tc("bow2").clone()):t>=2&&a.add(tc("bow").clone()),t>=5&&a.add(tc("badge").clone()),a.add(o),l.add(a),l.position.y=90,r.add(l),r.scale.setScalar(.86),{k:n,g:r,up:a,hd:o,h:c,z:h,arms:d,legs:f,sh:l}},hd={read(n){let t=new ue;for(let i of[-1,1]){let s=new ue;H(s,"#6b8a50",i*17,-21,0,34,44,3,1.4),H(s,"#fffaf0",i*16,-19.5,-3.4,30,40,5,1.4),H(s,"#f3e6cc",i*18,-6,2,16,12,1.2,.5),s.rotation.y=i*.3,t.add(s)}H(t,"#4d6638",0,-21,1,5,44,4,1.5),n.add($e(t));let e=new ue;return H(e,"#fffdf6",15,-18,0,29,38,.8,.3),e.position.z=-6,n.add(e),n.rotation.x=.42,{y:-42,z:50,up:8,arm:[-1.2,-.12],t(i,s){let r=(i*.16+s*.3)%1,a=r<.13?r/.13:0;e.visible=a>0,e.rotation.y=.35+(Math.PI-.7)*a}}},write(n){let t=new ue;H(t,"#c08e5e",0,-24,0,46,56,3,2),H(t,"#fffdf6",0,-22,-2.4,39,48,2,.6),H(t,"#8d959a",0,27,-2.5,17,6,5,1.5);for(let s=0;s<5;s++)H(t,"#a9bccb",-3+s%2*-3,12-s*7,-4,26-s%3*5,1.4,.8,.3);n.add($e(t));let e=new ue;vt(e,"#f0b93c",0,3,0,2.2,2.2,25,8),vt(e,"#f3d9b4",0,0,0,2.2,.5,4,8),vt(e,"#dd8296",0,28,0,2.3,2.3,4,8);let i=$e(e);return n.add(i),n.rotation.x=1.4,{y:-46,z:46,arm:[-1.1,-.2],w:1,t(s,r){let a=(s*.55+r)%1,o=Math.floor((s*.55+r)%4);i.position.set(14-a*24,8-o*7+Math.sin(s*16)*1.2,-5),i.rotation.set(-1,0,-.5)}}},cards(n){let t=["#cb6f5b","#7fa3bd","#e9b23a","#86ad66"],e=new ue;t.forEach((r,a)=>{let o=new ue;H(o,"#fffdf6",0,-17,-a*1.8,27,36,1.4,1),H(o,r,0,-13,-a*1.8+1,19,28,1,1),o.position.x=(a-1.5)*9-10,o.rotation.z=(1.5-a)*.2,e.add(o)}),n.add($e(e));let i=new ue;H(i,"#fffdf6",0,-18,0,29,38,2,1),H(i,"#6b8a50",0,-14,1.3,21,30,1,1),Y(i,"#fffdf6",0,1,2,6,6,.8),H(i,"#c9bfa4",0,4,-1.4,19,2,1,.4),H(i,"#c9bfa4",0,-2,-1.4,15,2,1,.4);let s=$e(i);return s.position.set(29,2,3),n.add(s),n.rotation.x=.25,{y:-43,z:50,up:20,arm:[-1.25,-.02],t(r,a){let o=(r*.32+a*.3)%1,l=o<.16?o/.16:o<.5?1:o<.66?1-(o-.5)/.16:0;s.rotation.y=Math.PI*l,s.position.y=2+Math.sin(Math.PI*(l%1))*7}}},laptop(n){let t=new ue;H(t,"#d5dadd",0,0,0,66,4,42,1.8);for(let i=0;i<3;i++)H(t,"#8d959a",0,3.6,-12+i*8,54,1.4,5.5,.6);let e=new ue;return H(e,"#d5dadd",0,0,0,66,44,3.4,1.8),H(e,Ge("#dfeefa",{emissive:1}),0,3,-1.7,59,37,1,.6),Y(e,"#6b8a50",-5,23,2,7,4,1),Y(e,"#86ad66",6,25,2,8,4.5,1),e.position.set(0,3,21),e.rotation.x=.3,t.add(e),n.add($e(t)),{y:-60,z:50,table:1,arm:[-1.1,-.18],type:1,t(){}}},matcha(n){let t=new ue;vt(t,"#fffaf0",0,-14,0,13,10,25,20),vt(t,"#86ad66",0,8.5,0,11.6,11.6,2,18);let e=[];for(let s=0;s<=8;s++){let r=-1.4+s*.35;e.push([12+Math.cos(r)*8,-2+Math.sin(r)*8,0])}ve(t,"#fffaf0",e,2.3),H(t,"#cb6f5b",0,-6,11.5,7,6,1.6,.7),n.add($e(t));let i=[0,1,2].map(s=>{let r=Y(n,Ge("#ffffff",{transparent:!0,opacity:.5}),0,18,0,3.4);return r.castShadow=!1,r});return{y:-44,z:46,arm:[-1.35,-.62],sip:1,t(s,r,a){i.forEach((o,l)=>{let c=(s*.35+l/3)%1;o.position.set(Math.sin(s*1.6+l*2)*3,14+c*26,0),o.scale.setScalar(3.6*(1-c)+.6),o.visible=a})}}}},ud=(n,t,e,i,s,r)=>{if(n.pr&&n.pk!==t&&(n.up.remove(n.pr),n.pr=null),!hd[t]||!i)return n.pr&&(n.pr.visible=!1),null;if(!n.pr){let l=new ue;n.pi=hd[t](l),n.pr=l,n.pk=t,n.up.add(l)}let a=n.pi,o=a.sip?Math.max(0,Math.sin(s*.55+r)-.72)/.28:0;return n.pr.visible=!0,n.pr.position.set(0,a.y+(e?a.table?10:a.up||13:0)+o*15,a.z+(e?a.table?26:4:0)+o*2),a.t(s,r,s>0),{...a,s:o}},Na=(n,t,e,i,s)=>{n.b.pr&&(n.b.pr.visible=!1);let r=e/13,a=t?Math.sin(r):0,o=t?Math.abs(Math.cos(r))*5:Math.sin(i*2+n.o)*.8;for(let l of[-1,1])n.b.arms[l].rotation.x=l*a*.85,n.b.legs[l].rotation.x=-l*-a*-.8,n.b.legs[l].position.y=-62+(t?Math.max(0,l*-Math.cos(r))*5:0);n.b.up.position.y=o,n.b.up.rotation.z=t?a*.05:0,n.b.up.rotation.x=t?.06:0,n.b.hd.rotation.z=t?-a*.06:Math.sin(i*.9+n.o)*.03,n.b.h.visible=!s,n.b.z.visible=s},Ui=1e3,Pe=Math.PI/180,Qe=Ui*Pe,We=n=>(n%360+540)%360-180,Yn=n=>-8+2*Math.sin(3*n*Pe),xi=n=>28+2*Math.sin(2*n*Pe+1),Jh=n=>-31+3*Math.sin(2*n*Pe)+1.8*Math.sin(5*n*Pe+1),Oa=n=>-52+4*Math.sin(n*Pe*7),Xh=[17,109,-140,-17],Zx=[["bench","bench",-25,-15.5,1.5],["room","house",-30,37,1.5],["library","library",0,2.6,1.45],["cafe","cafe",44,37,1.5]],fd={beach:[72,-22.5,1.25],garden:[78,3.5,1.3],observatory:[-78,38,1.35]},ec=[45.6,-19.6],dd=["bunny","cat","bear","frog","fox","capy"],nc={bench:[[-19,9,5,0,"sit"],[19,9,5,0,"sit"]],picnic:[[-54,-17,4,1.2,"eat"],[54,-17,4,-1.2,"eat"]],camp:[[-52,-4,6,1.57,"warm"],[52,-4,6,-1.57,"warm"]],stand:[[-22,0,58,3.14,"sip"],[26,0,58,3.14,"sip"]],hammock:[[0,8,2,0,"nap"]],cottage:[[0,0,62,3.14,"in"]],flowers:[[0,0,38,3.14,"smell"]],fountain:[[0,0,84,3.14,"look"]]},Jx=[["store","store",39,-15.5,1.35],["hospital","hospital",-33,2.6,1.05],["today","board",-3,-15.5,1.75],["progress","center",36,2.6,1.15],["school","school",6,38.5,1.3]];var Zi={store:[84,58],beach:[80,60],garden:[74,56],observatory:[84,58],plot:[78,48],picnic:[46,36],camp:[58,28],stand:[48,26],hammock:[74,22],cottage:[56,50],lights:[56,8],books:[42,30],bones:[40,24],scope:[32,28],atom:[30,28],helix:[34,30],brain:[16,14],tutorb:[26,16],post:[14,12],house:[58,42],house2:[58,42],mail:[14,12],desk:[165,66],board:[68,12],hospital:[134,48],library:[116,48],center:[114,46],school:[126,44],flowers:[52,22],tree:[12,12],lamp:[8,8],bench:[42,16],fountain:[62,46],ambulance:[74,28],cafe:[62,46],clinic:[80,44],lab:[92,44],rock:[34,18],bush:[26,16]},pd={store:140,beach:130,garden:112,observatory:150,plot:60,picnic:36,camp:60,stand:115,hammock:115,cottage:105,lights:90,books:90,bones:150,scope:130,atom:150,helix:205,brain:140,tutorb:168,post:128,house:150,house2:150,mail:80,desk:90,board:110,hospital:260,library:150,center:215,school:200,flowers:36,tree:170,lamp:120,bench:46,fountain:90,ambulance:90,cafe:130,clinic:150,lab:235},gs=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),Ir=(n,t)=>{let e=Math.cos(t*Pe),i=Math.abs(We(n-Oa(t)))*Qe*e,s=(t-Jh(n))*Qe,r=-150*gs(60,-420,s);return t<56&&(r-=62*gs(94,38,i)*(1-gs(50,56,t))),r+=330*Math.pow(gs(56,90,t),1.3)+(t>50?16*Math.sin(n*Pe*5)*gs(50,60,t)*e:0),r},sc=(n,t,e=new B)=>{let i=n*Pe,s=t*Pe;return e.set(Math.sin(i)*Math.cos(s),Math.sin(s),Math.cos(i)*Math.cos(s))},ic=n=>{let t=n.length();return[Math.atan2(n.x,n.z)/Pe,Math.asin(n.y/t)/Pe]},qh=new B,md=new B,Ba=new B,gd=new ke,yi=(n,t,e,i=0,s)=>(sc(t,e,Ba),qh.set(Math.cos(t*Pe),0,-Math.sin(t*Pe)),md.crossVectors(Ba,qh),gd.makeBasis(qh,Ba,md.negate()),n.quaternion.setFromRotationMatrix(gd),i&&n.rotateY(i),n.position.copy(Ba).multiplyScalar(Ui+(s??Ir(t,e))),n),$x="uniform float uT;uniform vec3 cG,cG2,cP,cS,cW,cW2;varying vec3 vP;const float DD=.01745329;float md(float x){return mod(x+540.,360.)-180.;}float pA(float o){return -8.+2.*sin(3.*o*DD);}float pB(float o){return 28.+2.*sin(2.*o*DD+1.);}float shr(float o){return -31.+3.*sin(2.*o*DD)+1.8*sin(5.*o*DD+1.);}float rv(float l){return -52.+4.*sin(l*DD*7.);}float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=0.;for(int k=0;k<8;k++){vec3 o=vec3(k&1,(k>>1)&1,(k>>2)&1);vec3 w=mix(1.-f,f,o);n+=w.x*w.y*w.z*hs(i.xy+o.xy+(i.z+o.z)*17.);}return n;}",_d=(n,t,e)=>{n.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+$x+(e.st?"uniform vec3 st[24];":"")).replace("#include <color_fragment>",`#include <color_fragment>
`+t)}},Kx="float r=length(vP),lat=asin(vP.y/r)/DD,lon=atan(vP.x,vP.z)/DD,c=cos(lat*DD),u=17.453;float n=ns(vP/150.),n2=ns(vP/38.);float w=(n2-.5)*9.;float d=min(abs(lat-pA(lon)),abs(lat-pB(lon)))*u;for(int i=0;i<24;i++){vec3 s=st[i];if(s.x>900.)break;float a=abs(md(lon-s.x))*u*c;float b=max(s.y-lat,lat-s.z)*u;d=min(d,length(vec2(a,max(b,0.)))+(s.z-s.y<14.?9.:0.));}float ds=(lat-shr(lon))*u,dr=abs(md(lon-rv(lat)))*u*c;vec3 g=mix(cG,cG2,smoothstep(.35,.7,n)*.55);vec2 q=vec2(lon*u*c,lat*u)/44.;vec2 qi=floor(q);vec2 qf=fract(vec2(q.x+mod(qi.y,2.)*.5,q.y))-.5;float tri=step(max(abs(qf.x)*1.7+qf.y*1.0,-qf.y),.17);g*=1.-.05*tri*step(abs(lat),50.);float pt=smoothstep(47.,41.,d+w);float rim=smoothstep(56.,50.,d+w)-pt;g=mix(g,g*.86,rim);vec3 pc=cP*(.95+.09*n2);pc*=1.-.1*step(.77,ns(vP/11.));g=mix(g,pc,pt*step(lat,48.));float sand=smoothstep(150.,120.,ds+w*2.);sand=max(sand,smoothstep(92.,84.,dr+w)*step(lat,57.));g=mix(g,cS*(.96+.07*n2),sand);g=mix(g,cS*.8,smoothstep(20.,-60.,ds)*.6);float sn=smoothstep(66.,70.,lat+n2*4.);g=mix(g,vec3(.93,.96,.98),sn);diffuseColor.rgb=g;",Qx="float r=length(vP),lat=asin(vP.y/r)/DD,lon=atan(vP.x,vP.z)/DD,c=cos(lat*DD),u=17.453;float ds=-(lat-shr(lon))*u-14.,dr=abs(md(lon-rv(lat)))*u*c;float k=lat>shr(lon)?64.-dr:ds;float wv=ns(vP/26.+vec3(0.,uT*.5,uT*.2));vec3 g=mix(cW,cW2,smoothstep(0.,420.,ds));float f=smoothstep(16.,8.,k+wv*9.)+smoothstep(4.,0.,abs(mod(k-uT*11.,70.)-6.+wv*8.)-1.5)*smoothstep(150.,30.,k)*.55;g=mix(g,vec3(1.),clamp(f,0.,1.)*.75);g+=.09*smoothstep(.72,.8,ns(vP/vec3(34.,12.,34.)+vec3(uT*.35,0.,0.)));diffuseColor.rgb=g;",rn=360,ks=-34,Ji=86;window.Globe=(()=>{let n=0,t=-3,e=0,i=0,s=0,r=()=>{let E=Math.min(devicePixelRatio||1,1.75);u.setPixelRatio([E,Math.min(E,1.25),1,.75][e]),e>1&&u.shadowMap.enabled&&(u.shadowMap.enabled=!1,p.castShadow=!1,g.traverse(N=>{N.material&&[].concat(N.material).forEach(Q=>Q.needsUpdate=!0)}))},a,o,l=null,c=new Map,h,d="",f,u,g,x,p,m,M,R,b,L=[],w,_=0,A=0,O=()=>{},I={},V="",W=[],k,q,D,j=[],X=null,at,G="far",ut=1150,gt=3e3,Ot=1150,Me=0,rt=0,xt={lon:0,lat:-8},qt=0,Wt=null,Mt=new Map,jt=0,_e={},te=null,Jt=null,me=null,lt=new B,Ct="",Pt=[],zt=!1,Dt=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,oe=0,$t=0,Ee=null,Ae=(E,N)=>E+Math.random()*(N-E),Ne=E=>getComputedStyle(document.body).getPropertyValue("--"+E).trim()||"#c3d3a2",z=E=>new fe(Ne(E)),Xe=(E,N)=>{let Q=((Math.floor(E)+180)%360+360)%360,$=Math.floor(N-ks);return $<0||$>=Ji||!!q[$*rn+Q]},Re=()=>{let E=new Uint8Array(rn*Ji);for(let N=0;N<Ji;N++)for(let Q=0;Q<rn;Q++){let $=ks+N+.5,J=Q-179.5,ct=Math.cos($*Pe);($<Jh(J)+1.6||$>51)&&(E[N*rn+Q]=1),Math.abs(We(J-Oa($)))*Qe*ct<96&&Math.min(Math.abs($-Yn(J)),Math.abs($-xi(J)))>1.1&&(E[N*rn+Q]=1)}for(let N of W){if(!N.f)continue;let Q=Math.cos(N.lat*Pe),$=(N.f[0]*N.s+16)/Qe/Q,J=(N.f[1]*N.s+14)/Qe,ct=N.lat+N.s*N.f[1]*0/Qe;for(let y=ct-J;y<=ct+J;y+=.5)for(let v=N.lon-$;v<=N.lon+$;v+=.5){let U=((Math.floor(v)+180)%360+360)%360,T=Math.floor(y-ks);T>=0&&T<Ji&&(E[T*rn+U]=1)}}return E},Te=(E,N)=>{if(N=Math.max(ks+1,Math.min(50,N)),!Xe(E,N))return[E,N];for(let Q=1;Q<50;Q++){let $=null,J=1e9;for(let ct=0;ct<Q*8;ct++){let y=ct/(Q*8)*6.283,v=E+Math.cos(y)*Q/Math.max(.5,Math.cos(N*Pe)),U=N+Math.sin(y)*Q;if(!Xe(v,U)){let T=((v-E)*Math.cos(N*Pe))**2+(U-N)**2;T<J&&(J=T,$=[We(v),U])}}if($)return $}return[0,-8]},At=(E,N,Q,$=0)=>{let[J,ct]=Zi[E]||[20,20],y=Ki[E]||1.2,v=Math.abs(Math.cos($)),U=Math.abs(Math.sin($)),T=(J*v+ct*U)*y/Qe,P=(J*U+ct*v)*y/Qe,K=(ht,st)=>{let dt=Math.cos(st*Pe);if(Math.min(Math.abs(st-Yn(ht)),Math.abs(st-xi(ht)))<P+2.6||st>-9&&st<30&&Xh.some(St=>Math.abs(We(ht-St))*dt<T+2.6))return!1;for(let St=-1;St<=1;St+=.5)for(let Gt=-1;Gt<=1;Gt+=.5)if(Xe(ht+St*T/dt,st+Gt*P))return!1;return!0};if(K(N,Q))return[We(N),Q];for(let ht=.8;ht<26;ht+=.8)for(let st=0,dt=Math.max(8,ht*6|0);st<dt;st++){let St=st/dt*6.283,Gt=N+Math.cos(St)*ht/Math.max(.5,Math.cos(Q*Pe)),ee=Q+Math.sin(St)*ht;if(K(Gt,ee))return[We(Gt),ee]}return Te(N,Q)},Ke=(E,N)=>{let Q=We(N[0]-E[0]),$=N[1]-E[1],J=Math.ceil(Math.hypot(Q,$)/.35);if(Math.abs(Q)>60)return!1;for(let ct=1;ct<J;ct++)if(Xe(E[0]+Q*ct/J,E[1]+$*ct/J))return!1;return!0},ie=(E,N)=>{if(E=Te(...E),N=Te(...N),Ke(E,N))return[N];let Q=Ht=>Math.floor(Ht[1]-ks)*rn+((Math.floor(Ht[0])+180)%360+360)%360,$=Q(E),J=Q(N),ct=new Float64Array(rn*Ji).fill(1e9),y=new Int32Array(rn*Ji).fill(-1),v=[],U=J%rn,T=J/rn|0,P=[...Array(Ji)].map((Ht,nt)=>Math.cos((ks+nt+.5)*Pe)),K=Ht=>{let nt=Math.abs(Ht%rn-U);return nt=Math.min(nt,rn-nt),Math.hypot(nt*.62,(Ht/rn|0)-T)},ht=(Ht,nt)=>{let Zt=v.length;for(v.push([nt,Ht]);Zt;){let Xt=Zt-1>>1;if(v[Xt][0]<=v[Zt][0])break;[v[Xt],v[Zt]]=[v[Zt],v[Xt]],Zt=Xt}},st=()=>{let Ht=v[0],nt=v.pop();if(v.length){v[0]=nt;let Zt=0;for(;;){let Xt=Zt*2+1;if(Xt>=v.length||(Xt+1<v.length&&v[Xt+1][0]<v[Xt][0]&&Xt++,v[Zt][0]<=v[Xt][0]))break;[v[Xt],v[Zt]]=[v[Zt],v[Xt]],Zt=Xt}}return Ht[1]};ct[$]=0,ht($,K($));let dt=new Uint8Array(rn*Ji);for(;v.length;){let Ht=st();if(Ht===J)break;if(dt[Ht])continue;dt[Ht]=1;let nt=Ht%rn,Zt=Ht/rn|0;for(let Xt=-1;Xt<2;Xt++)for(let Ue=-1;Ue<2;Ue++){if(!Ue&&!Xt)continue;let Et=Zt+Xt,Be=(nt+Ue+rn)%rn;if(Et<0||Et>=Ji)continue;let ne=Et*rn+Be;if(q[ne]||Ue&&Xt&&(q[Zt*rn+Be]||q[Et*rn+nt]))continue;let mn=ct[Ht]+Math.hypot(Ue*P[Zt],Xt);mn<ct[ne]&&(ct[ne]=mn,y[ne]=Ht,ht(ne,mn+K(ne)))}}if(y[J]<0)return[];let St=[N];for(let Ht=y[J];Ht!==$&&Ht>=0;Ht=y[Ht])St.push([Ht%rn-179.5,ks+(Ht/rn|0)+.5]);St.reverse();let Gt=[],ee=E,Ft=0;for(;Ft<St.length;){let Ht=Ft;for(let nt=Ft+1;nt<Math.min(St.length,Ft+45);nt++)Ke(ee,St[nt])&&(Ht=nt);Gt.push(ee=St[Ht]),Ft=Ht+1}return Gt},le=(E,N,Q,$,J={})=>{let ct=jl(E);ct.scale.setScalar($),yi(ct,N,Q,J.yaw||0,J.h),k.add(ct);let y={n:E,lon:N,lat:Q,s:$,f:J.solid===!1?null:Zi[E],g:ct,...J};return W.push(y),y},C=(E,N)=>{let Q=yd(E),$=new ke,J=new ue;for(let ct of Q.children){let y=new fr(ct.geometry,ct.material,N.length);y.castShadow=ct.castShadow&&!/^(grass|f[wby]|flowers|bush)/.test(E),y.receiveShadow=!0,N.forEach(([v,U,T,P=0],K)=>{yi(J,v,U,P),J.scale.setScalar(T),J.updateMatrix(),y.setMatrixAt(K,J.matrix)}),y.computeBoundingSphere(),k.add(y)}if(Zi[E])for(let[ct,y,v]of N)W.push({n:E,lon:ct,lat:y,s:v,f:Zi[E]})},S=E=>{let N=29,Q=()=>(N=N*16807%2147483647)/2147483647,$=(T,P,K)=>{let ht=Math.cos(P*Pe);return P<Jh(T)+6||Math.abs(We(T-Oa(P)))*Qe*ht<150||K>40&&(P<Yn(T)&&P>Yn(T)-11||P<xi(T)&&P>xi(T)-9)||P<50&&(Math.min(Math.abs(P-Yn(T)),Math.abs(P-xi(T)))*Qe<K+52||Xh.some(st=>P>-9&&P<30&&Math.abs(We(T-st))*Qe*ht<K+52))?!1:!E.some(([st,dt,St,Gt])=>Math.abs(We(T-st))*Qe*ht<St+K&&P>dt-Gt&&P<dt+3+K/Qe)},J=(T,P,K,ht,st,dt)=>{let St=[];for(let Gt=0;Gt<T*14&&St.length<T;Gt++){let ee=K+Q()*(ht-K),Ft=Q()*360-180;$(Ft,ee,P)&&!St.some(Ht=>Math.hypot(We(Ht[0]-Ft)*Math.cos(ee*Pe),Ht[1]-ee)*Qe<P*2.2)&&St.push([Ft,ee,st+Q()*(dt-st),Q()*6.28])}for(let Gt of St)E.push([Gt[0],Gt[1],P*.8,3]);return St},ct=I.theme;C("tree-"+ct,J(zt?13:17,52,-24,50,1.15,1.7)),C("tree-"+(ct==="snow"?"snow":ct),J(5,46,50,63,1,1.4)),C("tree-snow",J(6,44,66,80,.8,1.2)),C("bush-"+ct,J(9,28,-26,50,.9,1.35)),C("rock",J(4,34,-27,58,.8,1.5)),C("flowers",J(zt?6:9,44,-22,48,.8,1.1));let y=new ue;for(let T=0;T<5;T++){let P=T*1.257,K=Fe(new mr(2.1,13+T%2*5,4),Ne("stem"),Math.cos(P)*4,6,Math.sin(P)*4,y);K.rotation.z=-Math.cos(P)*.35,K.rotation.x=Math.sin(P)*.35}Fa.grass=$e(y);let v=T=>{let P=new ue;Fe(new Ei(.9,.9,14,4),Ne("stem"),0,7,0,P);for(let K=0;K<5;K++){let ht=K*1.257;Y(P,T,Math.cos(ht)*4.4,15,Math.sin(ht)*4.4,3.4,2,3.4)}return Y(P,"#f0b93c",0,16,0,2.7,2.2,2.7),$e(P)};Fa.fw=v("#fffaf0"),Fa.fb=v(Ne("bloom")),Fa.fy=v("#f0c95a");let U=T=>{let P=[];for(let K=0;K<T*4&&P.length<T;K++){let ht=Q()*360-180,st=-25+Q()*84;$(ht,st,4)&&P.push([ht,st,.9+Q()*.8,Q()*6.28])}return P};C("grass",U(zt?130:210)),C("fw",U(zt?26:44)),C("fb",U(zt?14:24))},Z=()=>{k&&(g.remove(k),k.traverse(J=>J.isInstancedMesh&&J.dispose())),k=new ue,g.add(k),W=[];let E=[],N=(J,ct)=>E.push(ct<Yn(J)?[J,ct+1.5,Yn(J)]:[J,ct<20?Yn(J):xi(J),ct-1]);for(let[J,ct,y,v,U]of Jx)le(ct,y,v,U,{id:J,h:ct==="desk"?66:void 0}),N(y,v);for(let[J,ct,y,v,U]of Zx){if(ct!=="bench"&&N(y,v),I.built[J]){le(ct,y,v,U,{id:"sp-"+J});continue}let T=new ue,P=new sn(new os(96,108,40),new ii({color:"#fffaf0",transparent:!0,opacity:.85}));P.rotation.x=-Math.PI/2,P.position.y=5;let K=new sn(new os(0,96,40),new ii({color:"#fffaf0",transparent:!0,opacity:.28}));K.rotation.x=-Math.PI/2,K.position.y=4,T.add(P,K),yi(T,y,v),k.add(T),W.push({n:"spot",lon:y,lat:v,s:1,f:null,g:T,id:"sp-"+J,lk:1})}a||(a={k:"tutor",b:Cr("bunny",2),o:1.7,hop:0,say:0},g.add(a.b.g));{let J={n:"tutorb",lon:19,lat:-17,s:1.12,f:Zi.tutorb,g:a.b.g,id:"tutor"};a.b.g.scale.setScalar(1.12),a.at=J,W.push(J)}o||(o={k:"axo",b:Cr("axo",0,"#9db878"),o:.6,hop:0,say:0},g.add(o.b.g),o.b.g.scale.setScalar(1.05));{let J={n:"tutorb",lon:ec[0],lat:ec[1],s:1.05,f:[24,14],g:o.b.g,id:"keep"};o.at=J,W.push(J)}for(let J in fd){let[ct,y,v]=fd[J],U=(I.land||[]).includes(J);le(U?J:"plot",ct,y,v,{id:"ld-"+J}),N(ct,y)}for(let[J,ct,y,v,U=0]of I.deco||[]){let T=(ct==="ambulance"?.5:0)+U,P=Math.abs(Math.cos(U)),K=Math.abs(Math.sin(U)),[ht,st]=Zi[ct]||[20,20];le(ct,y,v,Ki[ct]||1.2,{id:"dc-"+J,yaw:T,f:[ht*P+st*K,ht*K+st*P]})}for(let J of Xh)E.push([J,Yn(J),xi(J)]);b.st.value=[...E,...Array(24)].slice(0,24).map(J=>new B(...J||[999,0,0]));for(let J of[Yn(-52),xi(-52)]){let ct=Oa(J),y=le("bridge",ct,J,1.12,{solid:!1,h:-2})}let Q=[[-19,1],[19,1],[-60,1],[120,-1],[-150,1],[-10,2],[24,2]].map(([J,ct])=>[J,ct===2?xi(J)+3:Yn(J)+ct*3,1.45,0]);C("lamp",Q),C("bench",[[75,Yn(75)-5,1.4,Math.PI],[30,xi(30)+5,1.4,0]]);let $=W.filter(J=>J.n!=="bridge"&&J.id).map(J=>[J.lon,J.lat,Math.max(100,(Zi[J.n]?.[0]||90)*J.s),14]);S($),q=Re()},pt=()=>{b&&(b.cG.value.copy(z("gnd")).offsetHSL(.01,.2,-.08),b.cG2.value.copy(z("stem")).offsetHSL(.005,.16,.04),b.cP.value.copy(z("path")).offsetHSL(0,.08,-.06),b.cW.value.copy(z("water")).lerp(new fe("#4fcfe6"),.7),b.cW2.value.copy(z("water2")).lerp(new fe("#2f9ccf"),.75))},ot=E=>{f=E,zt=Math.min(innerWidth,innerHeight)<700,u=new Jl({antialias:!0,alpha:!0,powerPreference:"high-performance"}),u.setPixelRatio(Math.min(devicePixelRatio||1,1.75)),u.shadowMap.enabled=!0;try{e=+localStorage["matcha-mcat-plan-q2"]||0}catch{}e=Math.max(e,(navigator.hardwareConcurrency||8)<=2?2:1),u.domElement.addEventListener("webglcontextlost",T=>{T.preventDefault(),O({id:"slow",lost:1})}),u.shadowMap.type=Ns,f.append(u.domElement),w=document.createElement("div"),w.className="pins",f.append(w),g=new Ts,x=new _n(36,1,20,14e3),m=new Ls("#ffffff","#cfd8a8",2.5),p=new Ds("#fff1d6",2.1),p.castShadow=!0,p.shadow.mapSize.setScalar(zt?1024:1536),Object.assign(p.shadow.camera,{left:-1150,right:1150,top:1150,bottom:-1150,near:200,far:4200}),p.shadow.bias=-6e-4,p.shadow.normalBias=3,p.shadow.radius=4,g.add(m,p,p.target),b={uT:{value:0},cG:{value:new fe},cG2:{value:new fe},cP:{value:new fe},cS:{value:new fe("#f7e3b2")},cW:{value:new fe},cW2:{value:new fe},st:{value:[]}},pt();let N=new ls(Ui,zt?200:256,zt?124:160),Q=N.attributes.position,$=new B;for(let T=0;T<Q.count;T++){$.fromBufferAttribute(Q,T);let[P,K]=ic($);$.normalize().multiplyScalar(Ui+Ir(P,K)),Q.setXYZ(T,$.x,$.y,$.z)}N.computeVertexNormals();let J=new pi;_d(J,Kx,b),M=new sn(N,J),M.receiveShadow=!0,g.add(M);let ct=new pi({transparent:!0,opacity:.9}),{st:y,...v}=b;_d(ct,Qx,v),ct.customProgramCacheKey=()=>"w",R=new sn(new ls(Ui-24,96,60),ct),R.receiveShadow=!0,g.add(R);for(let T=0;T<6;T++){let P=jl("cloud");P.traverse(st=>{st.castShadow=!1,st.receiveShadow=!1}),P.material=null;let K=1+T%4*.35;P.scale.setScalar(K),new ue().add(P),L.push({c:P,lon:T*60-180,lat:[30,52,-30,44,-40,58][T],h:820+T%3*140,v:.25+T%3*.1}),g.add(P)}at=new sn(new os(22,30,28),new ii({color:"#fffaf0",transparent:!0})),at.visible=!1,g.add(at),h=new fr(new ia(7,16),new ii({color:"#fffaf0"}),60),h.count=0,h.frustumCulled=!1,g.add(h);let U=u.domElement;U.addEventListener("pointerdown",wt),U.addEventListener("pointermove",Nt);for(let T of["pointerup","pointercancel"])U.addEventListener(T,Bt);f.addEventListener("wheel",T=>{G!=="title"&&(T.preventDefault(),Lt(Math.exp(Math.max(-60,Math.min(60,T.deltaY*(T.deltaMode?18:1)))*(T.ctrlKey?.012:.0028))))},{passive:!1}),addEventListener("resize",Tt),document.addEventListener("visibilitychange",()=>{A=performance.now(),Ve()}),Tt()},Tt=()=>{if(!u||!f.clientWidth)return;let E=f.clientWidth,N=f.clientHeight;u.setSize(E,N,!1),x.aspect=E/N,x.updateProjectionMatrix()},Lt=E=>{if(G==="lib"){me.zoom(E);return}Ot=Math.max(480,Math.min(tt()*1.06,Ot*E)),oe=0,Ve()},it=()=>tt()*(x.aspect<.9?.86:1.06),tt=()=>3850*Math.max(1,1.06*f.clientHeight/Math.max(200,f.clientWidth-(G==="go"&&I.inset||0))),yt=new va,Yt=new bt,F=E=>{let N=u.domElement.getBoundingClientRect();Yt.set((E.clientX-N.left)/N.width*2-1,1-(E.clientY-N.top)/N.height*2),yt.setFromCamera(Yt,x)},et=()=>{let E=yt.ray.origin,N=yt.ray.direction,Q=E.dot(N),$=E.lengthSq()-Ui*Ui,J=Q*Q-$;return J<0?null:-Q-Math.sqrt(J)},mt=E=>{F(E);let N=et(),Q=null,$=(N??1e9)+130,J=new B,ct=(v,U,T,P)=>{for(let K of[.22,.6,1]){J.copy(v).normalize().multiplyScalar(v.length()+T*K*.85);let ht=yt.ray.distanceToPoint(J),st=J.sub(yt.ray.origin).dot(yt.ray.direction);if(ht<P&&st>0&&st<$+P){$=st,Q=U;return}}};for(let v of W)v.id&&(v.n==="spot"?N!=null&&(yt.ray.at(N,new B).distanceTo(v.g.position)<100&&(Q={o:v})):ct(v.g.position,{o:v},(pd[v.n.split("-")[0]]||60)*v.s,Math.max(38,(Zi[v.n.split("-")[0]]?.[0]||40)*v.s*.85)));for(let v of c.values())ct(v.b.g.position,{f:v},150,52);for(let v of j)v.b.g.visible&&ct(v.b.g.position,{f:v},150,52);if(Q)return Q;if(N==null)return null;let y=yt.ray.at(N,new B);return{p:ic(y)}},wt=E=>{u.domElement.setPointerCapture?.(E.pointerId),Mt.set(E.pointerId,[E.clientX,E.clientY]),jt=0,te={x:E.clientX,y:E.clientY,t:performance.now(),n:Mt.size}},Nt=E=>{if(!Mt.has(E.pointerId)){if(G==="go"&&E.pointerType==="mouse"){let ct=mt(E);u.domElement.style.cursor=ct&&!ct.p?"pointer":"default"}return}let N=Mt.get(E.pointerId),Q=E.clientX-N[0],$=E.clientY-N[1];if(Mt.size===2){let ct=[...Mt.keys()].find(T=>T!==E.pointerId),y=Mt.get(ct),v=Math.hypot(N[0]-y[0],N[1]-y[1]),U=Math.hypot(E.clientX-y[0],E.clientY-y[1]);v>10&&G!=="title"&&Lt(v/U),jt=99}if(Mt.set(E.pointerId,[E.clientX,E.clientY]),jt+=Math.abs(Q)+Math.abs($),jt<8||Mt.size>1)return;if(G==="lib"){me.turn(Q,$);return}let J=gt/1500/innerHeight*62;Wt??={lon:xt.lon,lat:xt.lat},Wt.lon=We(Wt.lon-Q*J/Math.max(.45,Math.cos(Wt.lat*Pe))),Wt.lat=Math.max(-62,Math.min(72,Wt.lat+$*J)),Ve()},Bt=E=>{if(Mt.delete(E.pointerId),G==="lib"){jt<8&&te&&E.type==="pointerup"&&me.click(E),te=null;return}if(!te||jt>=8||Mt.size||te.n>1){Mt.size||(te=null);return}if(te=null,E.type==="pointercancel"||G!=="go")return;if(l){F(E);let Q=et();if(Q!=null){let $=ic(yt.ray.at(Q,new B));ce(...At(l.n,$[0],Math.min(50,$[1]),l.y)),O({id:"held"})}Ve();return}let N=mt(E);if(O({id:"close"}),!!N){if(N.p){let Q=Te(...N.p);X=null,Jt=null,D.path=ie([D.lon,D.lat],Q),yi(at,...Q,0,9),at.rotateX(-Math.PI/2),at.t=performance.now(),at.visible=!0,Wt=null,O({id:"walked"})}else Kt(N);Ve()}},ce=(E,N)=>{l.at=[E,N],l.t=performance.now(),yi(l.g,E,N,l.y+(l.n==="ambulance"?.5:0)),yi(l.r,E,N,0,Ir(E,N)+7),l.r.rotateX(-Math.PI/2)},ft=E=>E.id==="keep"||E.id==="store"?[ec[0]-2.2,ec[1]-3.4]:E.yaw&&/^dc/.test(E.id)?[E.lon+Math.sin(E.yaw)*(E.f[1]*E.s+34)/Qe/Math.cos(E.lat*Pe),E.lat-Math.cos(E.yaw)*(E.f[1]*E.s+34)/Qe]:E.f&&E.n!=="mail"?[E.lon,E.lat-(E.f[1]*E.s+34)/Qe]:E.n==="mail"?[E.lon,E.lat-2.4]:[E.lon,E.lat-1],be=E=>{let N=We(D.lon-E.lon)<0?-1:1;return ie([D.lon,D.lat],[E.lon+N*3.4/Math.cos(E.lat*Pe),E.lat-.2])},Kt=E=>{X=E,Jt=null,Wt=null,D.path=E.f?be(E.f):ie([D.lon,D.lat],ft(E.o)),O({id:"walked"}),D.path.length||we(),Ve()},Ut=(E,N,Q)=>{Math.hypot(N,Q)>1e-4&&(E.yw=Math.atan2(N,-Q))},we=()=>{let E=X;if(X=null,!!E)if(E.f){let N=E.f;if(N.path=[],N.wait=performance.now()+7e3,N.use&&(N.until=Math.max(N.until,performance.now()+7e3)),Ut(D,We(N.lon-D.lon),N.lat-D.lat),Ut(N,We(D.lon-N.lon),D.lat-N.lat),N.hop=1,N.gid){O({id:"guest",who:N.gid});return}let Q=I.talk(N.line++,N.k,N.use?.o.n);Jt={a:N,t:Q,end:performance.now()+5600},O({id:"say",who:N.k,text:Q})}else D.yw=Math.PI,/^(keep|store)$/.test(E.o.id)&&(D.yw=2.4,o.hop=1,o.say=performance.now()+1800),O({id:E.o.id,i:E.o.i})},en=(E,N,Q)=>{let $=N*Q/Qe;for(;$>0&&E.path.length;){let[J,ct]=E.path[0],y=Math.cos(E.lat*Pe),v=We(J-E.lon)*y,U=ct-E.lat,T=Math.hypot(v,U);T>.03&&Ut(E,v,U),T<=$?(E.lon=J,E.lat=ct,E.path.shift(),$-=T,E.w+=T*Qe):(E.lon=We(E.lon+v/T*$/y),E.lat+=U/T*$,E.w+=$*Qe,$=0)}return E.path.length>0},Fn=(E,N)=>{let Q=Math.cos(N*Pe),$=We(E-Oa(N))*Qe*Q,J=$/125;return Math.abs(J)<1&&Math.min(Math.abs(N-Yn(E)),Math.abs(N-xi(E)))<2.4?25*(1-J*J)+2:Ir(E,N)},za=0,Ki={flowers:1.3,lamp:1.5,mail:1.4,bench:1.4,fountain:1.25,atom:1.15,helix:1.05,brain:1.2,ambulance:1.15,lab:1.1,clinic:1.1,picnic:1.3,camp:1.2,stand:1.3,hammock:1.3,cottage:1.5,lights:1.35,books:1.15,bones:1.2,scope:1.2},Lr=(E,N)=>{let Q=(E.yw-E.y+Math.PI*3)%(Math.PI*2)-Math.PI;E.y+=Q*.2,yi(E.b.g,E.lon,E.lat,E.y,Fn(E.lon,E.lat)+(E.hop>0?Math.sin(E.hop*Math.PI)*34:0));let $=!E.mv&&(N+E.o*2.3)%4.4<.13;Na(E,E.mv,E.w,N,$)},ka=(E,N)=>{let Q=E.use.o;E.use=null,E.b.g.visible=!0;for(let J of[-1,1])E.b.arms[J].rotation.z=0;E.b.hd.rotation.set(0,0,0),E.b.up.rotation.set(0,0,0),E.b.pr&&(E.b.pr.visible=!1);let $=Te(...ft(Q));E.lon=$[0],E.lat=$[1],E.path=[],E.wait=N+Ae(5e3,14e3)},Ga=new ni,Oi=new B(0,1,0),Dr=(E,N)=>{let{o:Q,j:$}=E.use,[J,ct,y,v,U]=nc[Q.n][$],T=E.b.g,P=E.b;if(E.mv=!1,Q.g.updateMatrixWorld(),T.position.set(J,ct,y),Q.g.localToWorld(T.position),T.quaternion.copy(Q.g.quaternion).multiply(Ga.setFromAxisAngle(Oi,v)),E.hop>0&&T.position.addScaledVector(Ba.copy(T.position).normalize(),Math.sin(E.hop*Math.PI)*24),[E.lon,E.lat]=ic(T.position),T.visible=U!=="in",U!=="in")if(/sit|eat|warm|nap/.test(U)){if(me.pose(P,N,"on",E.o,"",0),U==="eat")for(let K of[-1,1])P.arms[K].rotation.x=-1.1-Math.max(0,Math.sin(N*1.7+E.o+K))*.95;if(U==="warm")for(let K of[-1,1])P.arms[K].rotation.x=-1.5+Math.sin(N*2+K)*.06,P.arms[K].rotation.z=K*-.2;U==="nap"&&(P.h.visible=!1,P.z.visible=!0,P.arms[1].rotation.x=P.arms[-1].rotation.x=-.5,P.hd.rotation.set(.1,0,.12+Math.sin(N*1.1)*.03),T.rotateZ(Math.sin(N*1.1)*.05))}else{Na({b:P,o:E.o},!1,0,N,(N+E.o*2.3)%4.4<.13);for(let K of[-1,1])P.arms[K].rotation.z=0;if(U==="sip"){let K=ud(P,"matcha",0,!0,N,E.o);for(let ht of[-1,1])P.arms[ht].rotation.x=K.arm[0]-(K.s||0)*.45,P.arms[ht].rotation.z=ht*K.arm[1]}else P.up.rotation.x=.12+Math.sin(N*.8+E.o)*.08,P.hd.rotation.x=.12+Math.sin(N*.8+E.o)*.1}},Nr=()=>{let E={day:0,sunset:1,night:2}[I.time]??0;f.dataset.sky=["day","dusk","night"][E],m.intensity=[2.5,2.1,1.35][E],m.color.set(["#ffffff","#ffe2cc","#a9bcff"][E]),p.intensity=[2.35,2.2,.8][E],p.color.set(["#fff0d0","#ffb880","#c3d0ff"][E]),Zh.emissiveIntensity=[.12,.6,1.15][E]},Va=()=>{let E=I.quest&&G==="go"&&!D.path.length&&W.find(y=>y.id===I.quest),N=E?I.quest+D.lon.toFixed(1)+D.lat.toFixed(1):D.path.length?"walk":"";if(N===d||(d=N,N==="walk")||(h.count=0,!E))return;let Q=[[D.lon,D.lat],...ie([D.lon,D.lat],ft(E))],$=new En,J=0,ct=60;for(let y=1;y<Q.length;y++){let[v,U]=Q[y-1],[T,P]=Q[y],K=Math.cos(U*Pe),ht=We(T-v),st=P-U,dt=Math.hypot(ht*K,st)*Qe,St=ct;for(;St<dt&&J<60;St+=44){let Gt=v+ht*St/dt,ee=U+st*St/dt;yi($,We(Gt),ee,0,Fn(Gt,ee)+7),$.rotateX(-Math.PI/2),$.updateMatrix(),h.setMatrixAt(J++,$.matrix)}ct=St-dt}h.count=J,h.instanceMatrix.needsUpdate=!0},Gs=()=>{if(G==="lib")return;Va();let E=I.labels||{},N=[...W.filter(v=>v.id).map(v=>({o:v,k:v.id,t:E[v.id],h:v.n==="spot"?34:(pd[v.n]||60)*v.s+22,p:v.g.position,a:""})),...j.map(v=>({f:v,k:"f"+v.k,t:"",a:`Say hi to the ${v.k==="capy"?"capybara":v.k}`,h:176,p:v.b.g.position})),...[...c.values()].map(v=>({g:v,k:"g"+v.gid,t:v.n,h:172,p:v.b.g.position}))].filter(v=>v.f||v.t),Q=N.map(v=>v.k+v.t).join()+I.now+I.quest;if(Ct!==Q){Ct=Q,w.innerHTML="";for(let v of N){let U=document.createElement("button");U.type="button",U.className="pin"+(v.g?" gst":v.o?.lk?" lk":v.f?" hi":""),U.dataset.k=v.k,U.textContent=v.t,v.o&&v.o.id===I.now&&U.classList.add("now"),v.o&&v.o.id===I.quest&&U.classList.add("qst"),v.a&&U.setAttribute("aria-label",v.a),w.append(U)}w.onclick=v=>{let U=v.target.closest(".pin");if(!U||G!=="go")return;let T=U.dataset.k[0]==="g"&&U.classList.contains("gst")?c.get(U.dataset.k.slice(1)):U.dataset.k[0]==="f"&&j.find(P=>"f"+P.k===U.dataset.k);O({id:"close"}),Kt(T?{f:T}:{o:W.find(P=>P.id+(P.i??"")===U.dataset.k)})},Jt&&(Jt.el=null)}let $=f.clientWidth,J=f.clientHeight,ct=new B,y=x.position;for(let v of N){let U=w.children[N.indexOf(v)];ct.copy(v.p).normalize();let T=ct.dot(lt.copy(y).sub(v.p).normalize());ct.multiplyScalar(v.p.length()+v.h).project(x);let P=G==="go"&&T>-.2&&Math.abs(ct.x)<1.05&&Math.abs(ct.y)<1.05&&!v.f&&!(v.o?.id?.startsWith("ld-")&&($<700&&gt>1900||Jt));U.style.visibility=P?"":"hidden",v.f&&(U.style.visibility=G==="go"&&v.f.b.g.visible&&T>.12&&gt<2600&&Math.abs(ct.x)<1&&Math.abs(ct.y)<1?"":"hidden"),U.style.visibility!=="hidden"&&(U.style.transform=`translate(-50%,-100%) translate(${((ct.x+1)*$/2).toFixed(1)}px,${((1-ct.y)*J/2).toFixed(1)}px)`)}if(Jt)if(performance.now()>Jt.end||G!=="go")w.querySelector(".sayb")?.remove(),Jt=null;else{Jt.el?.isConnected||(w.querySelector(".sayb")?.remove(),Jt.el=document.createElement("p"),Jt.el.className="sayb",Jt.el.setAttribute("role","status"),Jt.el.textContent=Jt.t,w.append(Jt.el));let v=(Jt.a||D).b.g.position;ct.copy(v).normalize().multiplyScalar(v.length()+190).project(x);let U=Math.max($<700&&document.querySelector(".mm")?Math.min($-122,246):150,Math.min($-($<700?122:150),(ct.x+1)*$/2));Jt.el.style.transform=`translate(-50%,-100%) translate(${U.toFixed(1)}px,${Math.max(150,(1-ct.y)*J/2).toFixed(1)}px)`}else w.querySelector(".sayb")?.remove()},Qi=E=>{if(_=0,!u||G==="off")return;if(G==="lib"){if(E-A<30){_=requestAnimationFrame(Qi);return}return u.shadowMap.autoUpdate=!0,_s(E)}if(E-A<(G==="back"?45:e>1||G==="title"||G==="chat"||!(Mt.size||Object.keys(_e).length||D?.path.length||oe||Math.abs(gt-Ot)>4&&G==="go")?30:0)){_=requestAnimationFrame(Qi);return}let N=(E-A)/1e3||0,Q=Math.max(0,Math.min(.05,N));A=E;let $=E/1e3,J=!Dt();J&&(b.uT.value=$%1e3);let ct=(_e.arrowright||_e.d?1:0)-(_e.arrowleft||_e.a?1:0),y=(_e.arrowup||_e.w?1:0)-(_e.arrowdown||_e.s?1:0);if(G!=="go"&&(ct=y=0),ct||y){X=null,D.path=[],Wt=null;let nt=Math.hypot(ct,y),Zt=390*Q/Qe,Xt=Math.cos(D.lat*Pe),Ue=D.lon+ct/nt*Zt/Xt,Et=D.lat+y/nt*Zt;Ut(D,ct,y),Xe(Ue,Et)&&(!Xe(Ue,D.lat)&&ct?Et=D.lat:!Xe(D.lon,Et)&&y?Ue=D.lon:(Ue=D.lon,Et=D.lat));let Be=Math.hypot(We(Ue-D.lon)*Xt,Et-D.lat)*Qe;D.mv=Be>.2,D.w+=Be,D.lon=We(Ue),D.lat=Et}else X?.f&&E-(X.r||0)>500&&(X.r=E,D.path=be(X.f)),D.mv=D.path.length>0,D.mv&&en(D,D.path.length>3||X?450:390,Q),!D.path.length&&X&&we();for(let nt of j){if(nt.hop>0&&(nt.hop=Math.max(0,nt.hop-Q*2.4)),nt.use)if(E>nt.until||!W.includes(nt.use.o))ka(nt,E);else{Dr(nt,J?$:0);continue}if(nt.to&&!nt.path.length){if(W.includes(nt.to.o)&&!j.some(Zt=>Zt!==nt&&Zt.use&&Zt.use.o===nt.to.o&&Zt.use.j===nt.to.j)){nt.use=nt.to,nt.until=E+Ae(14e3,28e3),nt.to=null,nt.mv=!1,Math.hypot(We(D.lon-nt.lon),D.lat-nt.lat)<26&&!Jt&&G==="go"&&Math.random()<.5&&(Jt={a:nt,t:I.talk(nt.line++,nt.k,nt.use.o.n),end:E+4600});continue}nt.to=null}if(!nt.path.length&&J&&E>nt.wait&&X?.f!==nt&&Math.random()<.6){let Zt=[];for(let Xt of W)Xt.id&&Xt.id[0]==="d"&&nc[Xt.n]&&Math.abs(We(Xt.lon-nt.lon))<80&&nc[Xt.n].forEach((Ue,Et)=>{j.some(Be=>Be.use?.o===Xt&&Be.use.j===Et||Be.to?.o===Xt&&Be.to.j===Et)||Zt.push({o:Xt,j:Et})});if(Zt.length){let Xt=Zt[Math.random()*Zt.length|0],Ue=ie([nt.lon,nt.lat],ft(Xt.o));Ue.length&&(nt.to=Xt,nt.path=Ue,nt.hx=Xt.o.lon,nt.hy=Xt.o.lat-5)}}if(nt.path.length)nt.mv=!0,en(nt,nt.to?170:130,Q);else if(nt.mv=!1,J&&E>nt.wait&&(nt.wait=E+Ae(7e3,18e3),X?.f!==nt)){let Zt=Te(nt.hx+Ae(-13,13),nt.hy+Ae(-7,8));nt.path=Ke([nt.lon,nt.lat],Zt)?[Zt]:[]}Lr(nt,$)}if(a){a.hop>0&&(a.hop=Math.max(0,a.hop-Q*2.2));let nt=E<a.say;yi(a.b.g,a.at.lon,a.at.lat,0,Ir(a.at.lon,a.at.lat)+(a.hop>0?Math.sin(a.hop*Math.PI)*22:0)),Na(a,!1,0,J?$:0,($+3)%4.6<.13),a.b.arms[1].rotation.z=J&&nt?2.3+Math.sin($*9)*.28:0,J&&nt?a.b.hd.rotation.x=Math.sin($*10)*.05:a.b.hd.rotation.x=0}if(o){o.hop>0&&(o.hop=Math.max(0,o.hop-Q*2.2));let nt=E<o.say;yi(o.b.g,o.at.lon,o.at.lat,-.35,Ir(o.at.lon,o.at.lat)+(o.hop>0?Math.sin(o.hop*Math.PI)*22:0)),Na(o,!1,0,J?$:0,($+1.4)%4.1<.13),o.b.arms[1].rotation.z=J&&(nt||$%19<1.8)?2.3+Math.sin($*9)*.28:0}if(l){let nt=J?Math.max(0,1-(E-l.t)/420):0;l.g.scale.setScalar((Ki[l.n]||1.2)*(1+Math.sin(nt*9)*.12*nt)),l.r.material.opacity=.55+(J?Math.sin($*5)*.25:.2)}for(let nt of c.values())nt.hop>0&&(nt.hop=Math.max(0,nt.hop-Q*2.4)),nt.mv=nt.path.length>0,nt.mv&&en(nt,nt.sp||440,Q),Lr(nt,$);if(Lr(D,$),G==="sit"&&(D.b.g.position.addScaledVector(sc(D.lon,D.lat),15),me.pose(D.b,J?$:0,I.state,1,I.act,0)),at.visible){let nt=(E-at.t)/650;nt>1?at.visible=!1:(at.scale.setScalar(.6+nt),at.material.opacity=1-nt)}for(let nt of L)yi(nt.c,nt.lon+(J?$*nt.v:0),nt.lat,0,nt.h);let v=G==="title",U=Ot;G==="sit"&&(U=x.aspect>1.1?520:760),G==="board"&&(U=330),G==="chat"&&(U=x.aspect>1.1?430:860),G==="back"&&(U=x.aspect>1.1?1500:1900),v&&(U=tt()*.98,J&&!Mt.size&&(qt+=Q*7));let T=J?1-Math.pow(oe?.16:.012,Q):1;gt+=(U-gt)*T,oe&&Math.abs(gt-Ot)<60&&(oe=0);let P=v?{lon:We((Wt?.lon??0)+0),lat:Wt?.lat??6}:Wt||{lon:D.lon,lat:D.lat};v&&!Wt&&(P.lon=We(qt)),G==="go"&&!Wt&&(P.lat+=9*gs(1200,2900,gt));let K=J?1-Math.pow(.004,Q):1;G==="sit"&&(P.lat=-15.5),G==="board"&&(P.lon=-3,P.lat=-15.5),G==="chat"&&(P.lon=a.at.lon,P.lat=a.at.lat),xt.lon=We(xt.lon+We(P.lon-xt.lon)*K),xt.lat+=(P.lat-xt.lat)*K;let ht=za=gs(1200,2900,gt),st=(33+ht*20-gs(900,480,gt)*11)*Pe,dt=sc(xt.lon,xt.lat),St=new B(Math.sin(xt.lat*Pe)*Math.sin(xt.lon*Pe),-Math.cos(xt.lat*Pe),Math.sin(xt.lat*Pe)*Math.cos(xt.lon*Pe)),Gt=dt.clone().multiplyScalar(Ui+95+(x.aspect<.8?-30:0)),ee=Gt.clone().addScaledVector(St,gt*Math.cos(st)).addScaledVector(dt,gt*Math.sin(st)),Ft=dt.clone().multiplyScalar(gt*.9+Ui*.1).addScaledVector(St,gt*.44);x.position.lerpVectors(ee,Ft,ht),lt.copy(Gt).multiplyScalar(1-ht),(v||ht>0)&&(lt.y+=0),x.up.copy(dt).multiplyScalar(1-ht).addScaledVector(St,-ht*.999-1e-4).normalize(),x.lookAt(lt),x.setViewOffset(f.clientWidth,f.clientHeight,G==="chat"?x.aspect>1.1?f.clientWidth*.24:0:G==="sit"&&x.aspect>1.1?f.clientWidth*.13:G==="go"?-(I.shift||0):0,v?-f.clientHeight*.2:G==="chat"?x.aspect>1.1?-f.clientHeight*.04:f.clientHeight*.27:G==="sit"&&x.aspect<=1.1?f.clientHeight*.22:G==="go"?f.clientHeight*.055*ht:0,f.clientWidth,f.clientHeight);let Ht=new B(Math.cos(xt.lon*Pe),0,-Math.sin(xt.lon*Pe));if(p.target.position.copy(dt).multiplyScalar(Ui),p.position.copy(p.target.position).addScaledVector(dt,1500).addScaledVector(Ht,-900).addScaledVector(St,900),p.target.updateMatrixWorld(),u.shadowMap.autoUpdate=!1,u.shadowMap.needsUpdate=!(t=(t+1)%(D.path.length||oe||G==="title"?2:4))||t<0,u.render(g,x),Gs(),n&&--n<3&&document.visibilityState==="visible"){let nt=new Uint8Array(4),Zt=u.getContext(),Xt=()=>Zt.readPixels(0,0,1,1,Zt.RGBA,Zt.UNSIGNED_BYTE,nt);Xt();let Ue=performance.now();u.shadowMap.needsUpdate=!1,u.render(g,x),Xt();let Et=performance.now()-Ue;if(Jn.ms=Et,n<2){let Be=Et>45?3:Et>22?2:e;Be>e?(e=Be,r(),Tt(),n=3):e>2&&Et>55&&(n=0,O({id:"slow"}))}A=performance.now()}if(document.visibilityState==="visible"&&G!=="back")if(N>.042&&N<1.5){if($t+=N>.12?3:1,$t>=45)if($t=0,e<3){e++;try{localStorage["matcha-mcat-plan-q2"]=e}catch{}r(),Tt()}else N>.1&&++i>1&&O({id:"slow"})}else $t=Math.max(0,$t-1.5);!document.hidden&&!Jn.pause&&(_=requestAnimationFrame(Qi))},Ve=()=>{!_&&u&&G!=="off"&&(_=requestAnimationFrame(Qi))};addEventListener("keydown",E=>{let N=E.key.toLowerCase();!/^(go|lib)$/.test(G)||E.metaKey||E.ctrlKey||E.altKey||/^(input|textarea|select)$/i.test(E.target.tagName)||(/^(arrow(up|down|left|right)|[wasd])$/.test(N)?(E.preventDefault(),_e[N]||(O({id:"close"}),O({id:"walked"})),_e[N]=1,Ve()):N==="+"||N==="="?Lt(.8):N==="-"&&Lt(1.25))}),addEventListener("keyup",E=>delete _e[E.key.toLowerCase()]),addEventListener("blur",()=>{_e={},Mt.clear()}),me=(()=>{let E=[],N,Q,$,J,ct="",y,v=[],U=[],T={x:0,z:420,path:[],w:0,yw:Math.PI,y:Math.PI,o:1},P=null,K="idle",ht=1,st=1,dt=0,St=0,Gt=0,ee=[],Ft,Ht,nt,Zt,Xt="",Ue=0,Et=-760,Be=-440,ne=38,mn=24,je=40,ji=[[-430,-150],[0,-150],[430,-150],[-235,150],[235,150]],li=_t=>_t.flatMap(([It,Rt])=>[[It-85,Rt-92],[It+85,Rt-92]]),$n=ji,re=li(ji),dn={cat:0,bunny:3,bear:5,frog:6,fox:9,capy:4},kn={shelfw:"#8a5a3a",wall:"#a5785a",wall2:"#8f6448",floor:"#d3a273",rug:"#6b8a50",tab:"#b97f50",chair:"#9a6540"},Ze={shelfw:"#e9d3b0",wall:"#f3dcd0",wall2:"#e6c3b6",floor:"#e2b98c",rug:"#d98f86",tab:"#e0b684",chair:"#cf9d6c"},un={shelfw:"#7a4f35",wall:"#dfe6cf",wall2:"#7f9a6a",floor:"#c4946a",rug:"#c98a5f",tab:"#a8744d",chair:"#6f8f5c"},Kn=(_t,It=430,Rt=190)=>{let se=new ue;H(se,_t,0,0,0,Rt,It,60,5);let ae=Math.floor(It/72);for(let de=0;de<ae;de++){H(se,"#5d3c28",0,14+de*70,6,Rt-18,60,50,2);let Le=-Rt/2+16,ze=0,qe=["#7fa3bd","#cb6f5b","#86ad66","#a48bbb","#e9b23a","#dd8296","#f3e6cc","#5f8f8a"];for(;Le<Rt/2-18;){let Mn=9+(ze*5+de*3)%8,Gn=36+(ze*7+de*5)%18;if((ze*3+de)%11===7)Y(se,"#86ad66",Le+12,26+de*70+12,22,13,13,11),vt(se,"#fffaf0",Le+12,14+de*70,22,8,6,12),Le+=30;else{let In=Fe(new si(Mn-1,Gn,34),qe[(ze+de*2)%8],Le+Mn/2,14+de*70+Gn/2,16,se);ze%9===4&&(In.rotation.z=.12),Le+=Mn}ze++}}return H(se,_t,0,It,0,Rt+14,16,68,4),$e(se)},Ha=_t=>{let It=new ue;H(It,_t.tab,0,64,0,350,12,120,5);for(let[se,ae]of[[-155,-42],[155,-42],[-155,42],[155,42]])vt(It,_t.chair,se,0,ae,6,8,66);vt(It,"#c9a04a",0,76,-14,13,15,5),vt(It,"#c9a04a",0,80,-14,2.6,2.6,34);let Rt=Fe(new Ei(9,24,19,18),"#3f8f63",0,121,-14,It);return Y(It,Ge("#ffe9ae",{emissive:1}),0,112,-14,13,6,13),H(It,"#cb6f5b",-150,76,20,40,9,28,2),H(It,"#7fa3bd",-148,85,18,36,8,26,2),H(It,"#e9b23a",148,76,-10,36,9,28,2),$e(It)},vd=()=>{let _t=new ue;for(let It of[-1,1]){let Rt=H(_t,"#fffaf0",It*18,0,0,35,4,46,1.4);Rt.rotation.z=It*.07;for(let se=0;se<5;se++)H(_t,"#c9bfa4",It*18,4.6,-15+se*7,24-se%3*4,.8,1.6,.3)}return H(_t,"#6f8fa3",0,-1.5,0,76,2.5,50,1),$e(_t)},Md=_t=>{let It=new ue;H(It,_t.chair,0,34,0,66,8,58,4),H(It,_t.chair,0,44,-28,66,52,8,5);for(let Rt of[-27,27])for(let se of[-22,22])vt(It,_t.chair,Rt,0,se,4,4.6,36);return H(It,"#d8836f",0,41,0,58,7,50,4),$e(It)},$h=()=>{let _t=I.place==="library",It=I.place==="cafe",Rt=_t?kn:It?un:Ze,se=I.place+"|"+I.theme;if(se===ct)return;let ae=ct.split("|")[0];ct=se,$n=_t||It?ji:[[0,-60]],re=li($n),ae!==I.place&&(P=null),y&&N.remove(y),y=new ue,N.add(y);let de=(kt,he,ge,on,Qn=0)=>(kt.position.set(he,ge,on),kt.rotation.y=Qn,y.add(kt),kt),Le=new ue;H(Le,Rt.floor,0,-20,0,1640,20,1e3,3);for(let kt=0;kt<17;kt++)Fe(new si(1640,1,3),("#00000022".slice(0,7)==="#000000","#b98a5e"),0,.6,-480+kt*60,Le);H(Le,Rt.wall,0,0,-510,1640,620,20,2),H(Le,Rt.wall,-820,0,0,20,620,1e3,2),H(Le,Rt.wall,820,0,0,20,620,1e3,2),H(Le,Rt.wall2,0,0,-498,1620,40,10,2),H(Le,Rt.wall2,0,596,-498,1640,24,26,4),H(Le,Rt.wall2,-806,0,0,10,40,1e3,2),H(Le,Rt.wall2,806,0,0,10,40,1e3,2),de($e(Le),0,0,0);let ze=new ue,qe=vt(ze,Rt.rug,0,1,0,420,420,3,22);qe.scale.z=.5;let Mn=vt(ze,"#fbeedd",0,2,0,370,370,3,22);Mn.scale.z=.48;let Gn=vt(ze,Rt.rug,0,3,0,340,340,3,22);Gn.scale.z=.47,de($e(ze),0,0,20);let In=Kn(Rt.shelfw);for(let kt of _t?[-700,-490,-140,140,490,700]:It?[]:[-700,700])de(In.clone(),kt,0,-468);for(let kt of _t?[-330,-120,90,300]:It?[]:[-300])for(let he of[-1,1])de(In.clone(),he*782,0,kt,-he*Math.PI/2);v=[];for(let kt of _t?[-315,315]:[-380,0,380]){let he=new Cs,ge=_t?66:115,on=_t?210:190;he.moveTo(-ge,0),he.lineTo(ge,0),he.lineTo(ge,on),he.absarc(0,on,ge,0,Math.PI),he.lineTo(-ge,0);let Qn=new sn(new xr(he,{depth:1,bevelEnabled:!1,curveSegments:20}),new ii({map:Zt})),xs=Qn.geometry.attributes.uv,qa=Qn.geometry.attributes.position;for(let Fr=0;Fr<xs.count;Fr++)xs.setXY(Fr,(qa.getX(Fr)+ge)/(2*ge),qa.getY(Fr)/(on+ge));Qn.position.set(kt,170,-499),y.add(Qn),v.push(Qn);let ys=new ue;ve(ys,"#fffaf0",[[-ge,0,0],[-ge,on*.5,0],[-ge,on,0],[-ge*.71,on+ge*.71,0],[0,on+ge,0],[ge*.71,on+ge*.71,0],[ge,on,0],[ge,on*.5,0],[ge,0,0]],8),H(ys,"#fffaf0",0,-12,8,ge*2+44,14,30,4),H(ys,"#fffaf0",0,0,0,7,on+ge-4,7,2),H(ys,"#fffaf0",0,on*.55,0,ge*2,7,7,2),de($e(ys),kt,170,-492)}let gn=Ha(Rt),On=Md(Rt),ye=vd();$n.forEach(([kt,he])=>de(gn.clone(),kt,0,he)),pc=[],re.forEach(([kt,he])=>{{let ge=de(On.clone(),kt,0,he-6);ge.scale.y=1.3}pc.push(de(ye.clone(),kt,77,he+62))});let an=()=>{let kt=new ue;return oi.plant(kt),$e(kt)},bn=an();for(let[kt,he]of[[-690,400],[690,400],..._t?[]:[[-560,-430],[560,-430]]])de(bn.clone(),kt,0,he).scale.setScalar(1.5);let nn=new ue;vt(nn,"#5d4a3a",0,40,0,2,2,190),Fe(new Ei(20,58,42,18),_t?"#3f8f63":"#fffaf0",0,20,0,nn),Y(nn,Ge("#fff0c0",{emissive:1}),0,2,0,20,14,20);let Ye=$e(nn);for(let kt of[-430,0,430])de(Ye.clone(),kt,430,0);if(It){let kt=new ue;H(kt,"#7a4f35",0,0,0,560,104,86,6),H(kt,"#f3e6cc",0,104,0,590,12,104,4);for(let ge=0;ge<9;ge++)H(kt,"#8f6448",-248+ge*62,14,44,50,76,4,3);H(kt,"#c9ced0",-170,116,-8,120,78,60,8),H(kt,"#5b6468",-170,132,24,92,34,10,4),vt(kt,"#40392b",-196,116,30,7,7,16),vt(kt,"#40392b",-144,116,30,7,7,16);for(let ge=0;ge<4;ge++)vt(kt,"#fffaf0",-60+ge*30,116,10,11,8,18);H(kt,"#fffaf0",150,116,0,150,6,60,3),[["#d99a55",104],["#b9713f",150],["#e2b56f",196]].forEach(([ge,on])=>Y(kt,ge,on,132,0,22,13,18)),de($e(kt),0,0,-418);let he=new ue;for(let ge of[-190,190]){H(he,"#5b4636",ge,0,0,150,170,8,4),H(he,"#33403a",ge,10,4,130,150,6,3);for(let on=0;on<5;on++)H(he,"#f3efe0",ge-8,30+on*25,8,86-on%3*18,5,1,.4)}de($e(he),0,250,-494)}if(!_t&&!It){let kt=new ue;H(kt,"#b97f50",0,0,0,240,46,380,8),H(kt,"#fffaf0",0,46,0,228,34,366,14),H(kt,"#d98f86",0,58,60,236,34,250,14),H(kt,"#fbeedd",0,80,-52,236,14,34,7),Y(kt,"#fffdf6",-52,92,-140,50,20,34),Y(kt,"#fffdf6",52,92,-140,50,20,34),H(kt,"#a8744d",0,0,-196,256,150,16,10),de($e(kt),-560,0,-150)}if(!_t&&!It){let kt=new ue;for(let he=0;he<34;he++){let ge=-790+he*48;Y(kt,Ge(["#ffd873","#ffb3a1","#fff0c0"][he%3],{emissive:1}),ge,560-Math.abs(Math.sin(he/34*Math.PI*4))*46,-488,7)}de($e(kt),0,0,0)}Ft=new Uint8Array(ne*mn);let fn=(kt,he,ge,on)=>{for(let Qn=0;Qn<mn;Qn++)for(let xs=0;xs<ne;xs++){let qa=Et+xs*je+20,ys=Be+Qn*je+20;Math.abs(qa-kt)<ge&&Math.abs(ys-he)<on&&(Ft[Qn*ne+xs]=1)}};$n.forEach(([kt,he])=>fn(kt,he-10,195,88));for(let kt of[-1,1])fn(kt*760,0,60,440);It&&fn(0,-418,300,70),!_t&&!It&&fn(-560,-150,150,220),Kh()},Kh=()=>{let _t=I.place==="room",It=_t?[]:dd.filter(Rt=>Rt!==I.pet).slice(0,Math.max(3,I.folk||0));for(let Rt of ee)N.remove(Rt.b.g);ee=It.map((Rt,se)=>{let ae=Cr(Rt,0),de=dn[Rt];return ae.g.position.set(re[de][0],48,re[de][1]-3),N.add(ae.g),{k:Rt,b:ae,i:de,o:se*1.7}}),P&&(ee.some(Rt=>Rt.i===P.i)||!re[P.i])&&(P=null)},Wa=(_t,It)=>[Math.max(0,Math.min(ne-1,(_t-Et)/je|0)),Math.max(0,Math.min(mn-1,(It-Be)/je|0))],Xa=(_t,It)=>_t>Et&&It>Be&&_t<Et+ne*je&&It<Be+mn*je&&!Ft[Wa(_t,It)[1]*ne+Wa(_t,It)[0]],Qh=(_t,It)=>{let Rt=Wa(T.x,T.z),se=Wa(_t,It),ae=ye=>!Ft[ye[1]*ne+ye[0]],de=ye=>{if(ae(ye))return ye;let an=ye,bn=1e9;for(let nn=0;nn<mn;nn++)for(let Ye=0;Ye<ne;Ye++)if(!Ft[nn*ne+Ye]){let fn=(Ye-ye[0])**2+(nn-ye[1])**2;fn<bn&&(bn=fn,an=[Ye,nn])}return an};Rt=de(Rt),se=de(se);let Le=new Int32Array(ne*mn).fill(-1),ze=[Rt[1]*ne+Rt[0]],qe=se[1]*ne+se[0];Le[ze[0]]=ze[0];for(let ye=0;ye<ze.length;ye++){let an=ze[ye];if(an===qe)break;let bn=an%ne,nn=an/ne|0;for(let[Ye,fn]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let kt=bn+Ye,he=nn+fn;if(kt<0||he<0||kt>=ne||he>=mn)continue;let ge=he*ne+kt;Le[ge]>=0||Ft[ge]||Ye&&fn&&(Ft[nn*ne+kt]||Ft[he*ne+bn])||(Le[ge]=an,ze.push(ge))}}if(Le[qe]<0)return[];let Mn=[];for(let ye=qe;ye!==ze[0];ye=Le[ye])Mn.push([Et+ye%ne*je+20,Be+(ye/ne|0)*je+20]);Mn.reverse();let Gn=[],In=(ye,an)=>{let bn=Math.hypot(an[0]-ye[0],an[1]-ye[1]);for(let nn=1;nn<bn/12;nn++)if(!Xa(ye[0]+(an[0]-ye[0])*nn*12/bn,ye[1]+(an[1]-ye[1])*nn*12/bn))return!1;return!0},gn=[T.x,T.z],On=0;for(;On<Mn.length;){let ye=On;for(let an=On+1;an<Mn.length;an++)In(gn,Mn[an])&&(ye=an);Gn.push(gn=Mn[ye]),On=ye+1}return Gn},uc=()=>re.map((_t,It)=>It).filter(_t=>!ee.some(It=>It.i===_t)),fc=_t=>{O({id:"close"}),P={i:_t,go:1},T.path=[...Qh(re[_t][0],re[_t][1]-70),[re[_t][0],re[_t][1]-52],[re[_t][0],re[_t][1]-3]],Ve()},dc=(_t,It,Rt,se,ae="",de=1)=>{let Le=Rt==="on",ze=Rt==="break",qe=ze?It%22/22:0,Mn=ze&&qe<.45,Gn=ze&&qe>.5&&qe<.8?Math.sin((qe-.5)/.3*Math.PI):0,In=Gn*Gn*(3-2*Gn),gn=ud(_t,ze?"matcha":ae,de,!ze||Mn,It,se);for(let ye of[-1,1])_t.legs[ye].rotation.x=de?-.95:-1.35,_t.legs[ye].position.y=de?-86:-70,gn?(_t.arms[ye].rotation.x=gn.arm[0]-(gn.s||0)*.45+(gn.type?Math.sin(It*9+ye*1.4+se)*.07:gn.w&&ye>0?Math.sin(It*8+se)*.07:0)-(de&&!gn.table?.15:0),_t.arms[ye].rotation.z=ye*gn.arm[1]+(gn.w&&ye>0?Math.sin(It*3.4+se)*.08:0)):(_t.arms[ye].rotation.x=-1.15,_t.arms[ye].rotation.z=0);if(_t.up.position.y=Math.sin(It*1.8+se)*.9,_t.up.rotation.set(.06-In*.16,0,In*Math.sin(It*1.5)*.16),In)for(let ye of[-1,1])_t.arms[ye].rotation.x=-1.15-In*1.75,_t.arms[ye].rotation.z=ye*-.28*In;_t.hd.rotation.set(ze?Mn?.08:.24-In*.42:Le?.2+Math.sin(It*.7+se)*.05:.05,ze?0:Math.sin(It*.35+se)*.14,Math.sin(It*.9+se)*.03);let On=ze&&!Mn||(It+se*2.3)%4.4<.13;_t.h.visible=!On,_t.z.visible=On},Sd=_t=>{let It={day:["#8fd0ee","#eef8ef"],sunset:["#f29a8b","#fde1b0"],night:["#1b2550","#55629c"]}[I.time||"day"],Rt=nt.getContext("2d"),se=Rt.createLinearGradient(0,0,0,160);if(se.addColorStop(0,It[0]),se.addColorStop(1,It[1]),Rt.fillStyle=se,Rt.fillRect(0,0,96,160),I.time==="night"){Rt.fillStyle="#fff";for(let ae=0;ae<14;ae++)Rt.fillRect(ae*37%96,ae*23%90,1.6,1.6)}else{Rt.fillStyle="#ffffffc0";let ae=_t*3%150-30;Rt.beginPath(),Rt.arc(ae,44,12,0,7),Rt.arc(ae+14,40,15,0,7),Rt.arc(ae+30,46,11,0,7),Rt.fill()}if(Rt.fillStyle={day:"#8fbf6d",sunset:"#8a8f5e",night:"#33446a"}[I.time||"day"],Rt.beginPath(),Rt.ellipse(30,168,70,44,0,0,7),Rt.ellipse(90,172,60,36,0,0,7),Rt.fill(),I.wx==="rain"){Rt.fillStyle="#5b73874a",Rt.fillRect(0,0,96,160),Rt.strokeStyle="#ffffffb0",Rt.lineWidth=1.3;for(let ae=0;ae<34;ae++){let de=(ae*47+_t*230)%180-10,Le=(ae*29+de*-.15+200)%96;Rt.beginPath(),Rt.moveTo(Le,de),Rt.lineTo(Le-1.6,de+9),Rt.stroke()}}else if(I.wx==="snow"){Rt.fillStyle="#fff";for(let ae=0;ae<40;ae++){let de=(ae*41+_t*22)%170;Rt.beginPath(),Rt.arc((ae*31+Math.sin(_t+ae)*6+96)%96,de,1.7+ae%2*.8,0,7),Rt.fill()}}Zt.needsUpdate=!0},Ur=0,pc=[],bd=["read","laptop","write","cards","matcha"],wd=_t=>{_=0;let It=Math.max(0,Math.min(.05,(_t-A)/1e3||0)),Rt=_t/1e3,se=!Dt();A=_t,(!Ur||se&&_t-Ur>(I.wx&&I.wx!=="clear"?60:400))&&(Ur=_t,Sd(Rt));let ae=(_e.arrowright||_e.d?1:0)-(_e.arrowleft||_e.a?1:0),de=(_e.arrowdown||_e.s?1:0)-(_e.arrowup||_e.w?1:0),Le=D.b,ze=!1;if((ae||de)&&!(P&&!P.go&&I.state==="on")){P&&(P.go||(T.z=re[P.i][1]-64,O({id:"stand"})),P=null),T.path=[];let Ye=Math.hypot(ae,de),fn=330*It,kt=T.x+ae/Ye*fn,he=T.z+de/Ye*fn;Xa(kt,he)||(Xa(kt,T.z)?he=T.z:Xa(T.x,he)?kt=T.x:(kt=T.x,he=T.z)),ze=Math.hypot(kt-T.x,he-T.z)>.1,T.w+=Math.hypot(kt-T.x,he-T.z),T.x=kt,T.z=he,T.yw=Math.atan2(ae,de)}else if(T.path.length){ze=!0;let Ye=340*It;for(;Ye>0&&T.path.length;){let[fn,kt]=T.path[0],he=Math.hypot(fn-T.x,kt-T.z);he>2&&(T.yw=Math.atan2(fn-T.x,kt-T.z)),he<=Ye?(T.x=fn,T.z=kt,T.path.shift(),Ye-=he,T.w+=he):(T.x+=(fn-T.x)/he*Ye,T.z+=(kt-T.z)/he*Ye,T.w+=Ye,Ye=0)}!T.path.length&&P?.go&&(P={i:P.i},T.yw=0,O({id:"seat",i:P.i}))}let qe=P&&!P.go,Mn=(T.yw-T.y+Math.PI*3)%(Math.PI*2)-Math.PI;if(T.y+=Mn*Math.min(1,It*11),Le.g.position.set(T.x,qe?48:0,T.z),Le.g.rotation.set(0,qe?T.y*0:T.y,0),qe)dc(Le,se?Rt:0,I.state,1,I.act);else{for(let Ye of[-1,1])Le.arms[Ye].rotation.z=0;Le.hd.rotation.set(0,0,0),Na({b:Le,o:1},ze,T.w,Rt,!ze&&Rt%4.4<.13)}E[0].position.set(qe?re[P.i][0]+(P.i%2?-85:85):0,170,qe?re[P.i][1]+150:60),E[1].position.set(T.x*.2,380,-120),pc.forEach((Ye,fn)=>Ye.visible=!ee.some(kt=>kt.i===fn)&&!(qe&&P.i===fn&&I.act&&I.act!=="none"));for(let Ye of ee)dc(Ye.b,se?Rt:0,"on",Ye.o,bd[Ye.i%5]);let Gn=qe?re[P.i][0]:T.x*.55,In=qe?re[P.i][1]:T.z*.4-60,gn=se?1-Math.pow(.03,It):1,On=x.aspect>1.1,ye=qe?On?460:640:On?800:1080;Sn.x+=(Gn-Sn.x)*gn,Sn.z+=(In-Sn.z)*gn,Sn.d+=(ye*ht-Sn.d)*gn,Sn.p+=((qe?17:29)-Sn.p)*gn,dt+=(St-dt)*gn;let an=(Sn.p+Gt)*Pe;Q.position.set(Sn.x+Math.sin(dt)*Sn.d*Math.cos(an),96+Math.sin(an)*Sn.d,Sn.z+Math.cos(dt)*Sn.d*Math.cos(an)),Q.lookAt(Sn.x,qe?112:90,Sn.z);let bn=f.clientWidth,nn=f.clientHeight;Q.aspect=bn/nn,Q.setViewOffset(bn,nn,On&&qe?bn*.13:0,On?0:qe?nn*.2:nn*.04,bn,nn),u.render(N,Q),Ad(),!document.hidden&&!Jn.pause&&(_=requestAnimationFrame(Qi))},Sn={x:0,z:200,d:1500,p:30},Ad=()=>{let _t=P?[]:uc(),It="s"+_t.join();if(Ct!==It){Ct=It,w.innerHTML="";for(let se of _t){let ae=document.createElement("button");ae.type="button",ae.className="pin seat",ae.textContent="Sit",ae.setAttribute("aria-label",`Sit in seat ${se+1}`),ae.dataset.i=se,w.append(ae)}w.onclick=se=>{let ae=se.target.closest(".seat");ae&&fc(+ae.dataset.i)}}let Rt=new B;[...w.children].forEach(se=>{let ae=re[se.dataset.i];Rt.set(ae[0],128,ae[1]).project(Q),se.style.visibility=Math.abs(Rt.x)<1&&Math.abs(Rt.y)<1?"":"hidden",se.style.transform=`translate(-50%,-50%) translate(${((Rt.x+1)*f.clientWidth/2).toFixed(1)}px,${((1-Rt.y)*f.clientHeight/2).toFixed(1)}px)`})},Td=()=>{N=new Ts,Q=new _n(36,1,20,6e3),J=new Ls("#fff7ea","#c79a74",2.3),$=new Ds("#ffe9c4",1.9),$.position.set(-500,1100,700),$.castShadow=!0,$.shadow.mapSize.setScalar(zt?1024:2048),Object.assign($.shadow.camera,{left:-1100,right:1100,top:900,bottom:-900,near:100,far:2600}),$.shadow.bias=-6e-4,$.shadow.normalBias=3,$.shadow.radius=4,N.add(J,$),E=[0,1].map(()=>{let _t=new xa("#ffc46b",0,900,1.1);return N.add(_t),_t}),nt=document.createElement("canvas"),nt.width=96,nt.height=160,Zt=new dr(nt),Zt.colorSpace=Tn};return{frame:wd,pose:dc,enter(){N||Td(),$h(),N.add(D.b.g),D.b.g.scale.setScalar(.86),Kh(),P?.go&&(P=null),P||(T.x=0,T.z=430,T.y=T.yw=Math.PI,T.path=[[0,330]],Object.assign(Sn,{x:0,z:240,d:1100,p:26})),Ur=0},leave(){D.b.pr&&(D.b.pr.visible=!1),N&&N.remove(D.b.g),g.add(D.b.g),D.b.arms[1].rotation.z=D.b.arms[-1].rotation.z=0,D.b.hd.rotation.set(0,0,0)},dress(){$h();let _t=I.time||"day";J.intensity={day:2.3,sunset:1.95,night:1.25}[_t],J.color.set({day:"#fff7ea",sunset:"#ffe0c4",night:"#b9b8e6"}[_t]),$.intensity={day:1.9,sunset:1.7,night:.8}[_t],$.color.set({day:"#ffe9c4",sunset:"#ffb27a",night:"#ffcf8a"}[_t]),Zh.emissiveIntensity={day:.35,sunset:.7,night:1.2}[_t],E[0].intensity={day:0,sunset:330,night:850}[_t],E[1].intensity={day:0,sunset:200,night:620}[_t],Ur=0,f.dataset.sky=_t},turn(_t,It){St=Math.max(-.7,Math.min(.7,St-_t*.0035)),Gt=Math.max(-9,Math.min(26,Gt+It*.08)),Ve()},zoom(_t){ht=Math.max(.55,Math.min(1.5,ht*_t)),Ve()},click(_t){if(P&&!P.go)return;Ed(_t);let It=yt.ray.origin,Rt=yt.ray.direction,se=-1,ae=70;for(let Le of uc()){let ze=new B(re[Le][0],80,re[Le][1]),qe=yt.ray.distanceToPoint(ze);qe<ae&&(ae=qe,se=Le)}if(se>=0)return fc(se);let de=-It.y/Rt.y;de>0&&(P=null,T.path=Qh(It.x+Rt.x*de,It.z+Rt.z*de),Ve())},sit(_t){let It=uc();fc(_t??It[Math.floor(Math.random()*It.length)])},stand(){P&&!P.go&&(T.z=re[P.i][1]-64,T.yw=Math.PI),P=null,Ve()},get seated(){return!!(P&&!P.go)},get a(){return T}};function Ed(_t){let It=u.domElement.getBoundingClientRect();Yt.set((_t.clientX-It.left)/It.width*2-1,1-(_t.clientY-It.top)/It.height*2),yt.setFromCamera(Yt,Q)}})();let _s=E=>me.frame(E),Jn={ok(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},show(E,N){O=N.on,I=N,u||(ot(E),r(),n=4);let Q=N.theme+JSON.stringify(N.built)+JSON.stringify([N.deco||[],N.land||[]]);Q!==V&&(V=Q,pt(),Z(),D&&([D.lon,D.lat]=Te(D.lon,D.lat),D.path=[]),j.forEach(v=>{[v.lon,v.lat]=Te(v.lon,v.lat),v.path=[],v.to=null}));let $=(v,U,T,P,K)=>{let ht=Cr(v,P,K,K!==void 0);g.add(ht.g);let[st,dt]=Te(U,T);return{k:v,b:ht,st:P,lon:st,lat:dt,hx:st,hy:dt,path:[],w:0,y:0,yw:0,o:Math.random()*6,hop:0,wait:performance.now()+Ae(300,2500),line:Math.floor(Math.random()*9)}};if(!D||D.k!==N.pet||D.st!==N.stage||D.cw!==N.coat){let v=D;v&&v.b.g.removeFromParent(),D=$(N.pet,v?.lon??5,v?.lat??-17.5,N.stage,N.coat),D.cw=N.coat,v&&G==="lib"&&N.mode==="lib"&&me.enter()}let J=[[-24,-12],[44,-12],[-14,29],[60,-9],[-70,-9]],ct=[[-8,-19],[30,-13],[-40,10],[20,24],[64,14],[-62,28],[86,-12],[-96,-10],[36,20],[-22,14]],y=[...dd.filter(v=>v!==N.pet&&v!=="bunny").slice(0,N.folk),...(N.vg||[]).slice(0,e>1?5:10)];if(j=j.filter(v=>y.includes(v.k)||g.remove(v.b.g)&&0),y.forEach((v,U)=>j.some(T=>T.k===v)||j.push($(v,...lc[v]?ct[Object.keys(lc).indexOf(v)]:J[U%5],0))),G!==N.mode){let v=G;if(G=N.mode,t=-3,Wt=null,X=null,v==="sit"){D.lat=-18.5,D.lon=-25,D.path=[];for(let U of[-1,1])D.b.arms[U].rotation.z=0;D.b.hd.rotation.set(0,0,0),D.b.up.rotation.set(0,0,0)}G==="sit"&&(Object.assign(D,{lon:-25,lat:-15.5-7/Qe,path:[],yw:0,y:0}),xt={lon:-25,lat:-16}),_e={},w.innerHTML="",Ct="",Jt=null,G==="lib"?me.enter():v==="lib"&&me.leave(),G==="go"?(N.at&&Object.assign(D,{lon:N.at[0],lat:N.at[1],path:[]}),v!=="go"&&!Jn.been&&(Jn.been=1,v==="title"?gt=Math.max(gt,3e3):(gt=tt()*1.3,xt={lon:D.lon-50,lat:D.lat+12}),oe=1),Ot=it()):G==="title"&&(qt=xt.lon,(v==="far"||v==="off")&&(gt=tt()*1.25))}G==="chat"&&N.walk!==Jn.wk&&(Jn.wk=N.walk,a.hop=1,a.say=performance.now()+1700),G==="lib"&&me.dress(),f.dataset.mode=G,Tt(),Nr(),A=performance.now(),Ve()},off(){G!=="off"&&(G="off",f&&(f.dataset.mode="off"),_e={},_&&cancelAnimationFrame(_),_=0)},hold(E,N,Q=0){Jn.drop(),l={n:E,y:Q,at:N,g:new ue,r:new sn(new os(.86,1,40),new ii({color:"#fffaf0",transparent:!0,opacity:.7,depthWrite:!1}))},l.g.add(jl(E));let[$,J]=Zi[E]||[20,20];l.r.scale.setScalar((Math.max($,J)+14)*(Ki[E]||1.2)),g.add(l.g,l.r),D.path=[],X=null,Jt=null;let ct=At(E,...N||[D.lon+6,D.lat+1],Q);return ce(...ct),Wt={lon:ct[0],lat:ct[1]},Ot=1050,oe=0,Ve(),l.at},turnIt(){l&&(l.y=(l.y+Math.PI/4)%(Math.PI*2),ce(...At(l.n,...l.at,l.y)),Ve())},get held(){return l&&{n:l.n,at:[+l.at[0].toFixed(2),+l.at[1].toFixed(2),+l.y.toFixed(2)]}},drop(){l&&(g.remove(l.g,l.r),l=null,Wt=null,Ve())},guest(E,N){Jn.out(E);let Q=Cr(N.pet,0,N.coat?"#fbfaf6":"#8cc3c8",!0);g.add(Q.g);let[$,J]=Te(...N.p||[8,-18]),ct={gid:E,k:N.pet,n:N.n,b:Q,st:0,lon:$,lat:J,hx:$,hy:J,path:[],w:0,y:0,yw:0,o:Math.random()*6,hop:1,line:0};c.set(E,ct),Ve()},walk(E,N,Q){let $=c.get(E);$&&(Q&&Q.length?(Math.hypot(We(N[0]-$.lon),N[1]-$.lat)>12&&($.lon=N[0],$.lat=N[1]),$.sp=450,$.path=Q.map(J=>[...J])):($.sp=Math.max(390,Math.hypot(We(N[0]-$.lon)*Math.cos(N[1]*Pe),N[1]-$.lat)*Qe*3),$.path=[[...N]]),Ve())},out(E){let N=c.get(E);N&&(Jt?.a===N&&(Jt=null),g.remove(N.b.g),c.delete(E),X?.f===N&&(X=null,D.path=[]),Ve())},guests(){return[...c.keys()]},saysG(E,N,Q=5e3){let $=E==="me"?D:c.get(E);$&&($.hop=E==="me"?0:1,Jt={a:$,t:N,end:performance.now()+Q},Ve())},put(E,N){let Q=Te(E,N);D.lon=Q[0],D.lat=Q[1],D.path=[],X=null,Wt=null,xt={lon:D.lon,lat:D.lat},Ve()},get mine(){return{p:[+D.lon.toFixed(2),+D.lat.toFixed(2)],w:D.path.slice(0,40).map(E=>[+E[0].toFixed(2),+E[1].toFixed(2)]),id:D.path}},talkTo(E,N=6e3){o&&(o.hop=1,o.say=performance.now()+1800,Jt={a:o,t:E,end:performance.now()+N},Ve())},zoom:Lt,sit:E=>me.sit(E),stand:()=>me.stand(),get seated(){return me.seated},snap(E,N){let Q=G,$=w.style.display,J=gt,ct={...xt},y=u.getSize(new bt),v=u.getPixelRatio();u.setPixelRatio(1),u.setSize(E,N,!1);let U=new _n(36,E/N,20,14e3),T=sc(D.lon,D.lat+6),P=new B(0,-1,0);U.position.copy(T).multiplyScalar(6300*Math.max(1,1.04*N/E)),U.up.set(0,1,0),U.lookAt(0,0,0);let K=p.position.clone(),ht=p.target.position.clone();u.render(g,U);let st=document.createElement("canvas");return st.width=E,st.height=N,st.getContext("2d").drawImage(u.domElement,0,0),u.setPixelRatio(v),u.setSize(y.x,y.y,!1),Ve(),st},far:()=>{Ot=Ot>tt()*.75?ut:tt(),Wt=null,Ve()},visit(E,N){let Q=W.find($=>$.id===E&&(N==null||$.i===N));Q&&Kt({o:Q})},say(E,N=6e3){Jt={a:D,t:E,end:performance.now()+N},Ve()},hour(E){Ee=E,Nr(),Ve()},spot(E="lamp"){return At(E,D.lon+7,D.lat+1)},hi(E){let N=j.find(Q=>Q.k===E);N&&([N.lon,N.lat]=Te(D.lon+6,D.lat),N.hx=N.lon,N.hy=N.lat,N.path=[],N.hop=1,X={f:N},we(),Ve())},get at(){return D?[D.lon,D.lat]:[0,0]},get dbg(){return{animal:Cr,copyOf:jl,Scene:Ts,PerspectiveCamera:_n,HemisphereLight:Ls,DirectionalLight:Ds,get lvl(){return e},room:me,room4:At,gs:c,keep:o,using:nc,me:D,folk:j,items:W,cam:x,rd:u,sc:g,route:ie,near:Te,blocked:Xe,get dist(){return gt},set dist(E){gt=Ot=E},look:xt,mode:G}}};return Jn})();})();
