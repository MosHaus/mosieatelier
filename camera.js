var CAMERA=(()=>{var Ml=Object.defineProperty;var wd=Object.getOwnPropertyDescriptor;var bd=Object.getOwnPropertyNames;var _d=Object.prototype.hasOwnProperty;var Rd=(i,e)=>{for(var t in e)Ml(i,t,{get:e[t],enumerable:!0})},Cd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of bd(e))!_d.call(i,s)&&s!==t&&Ml(i,s,{get:()=>e[s],enumerable:!(n=wd(e,s))||n.enumerable});return i};var Id=i=>Cd(Ml({},"__esModule",{value:!0}),i);var Zx={};Rd(Zx,{start:()=>Yx});var Wh=0,rc=1,Yh=2;var rs=1,Zh=2,zs=3,Gi=0,jt=1,Rn=2,as=0,ks=1,ac=2,oc=3,lc=4,Jh=5;var os=100,qh=101,Qh=102,Xh=103,Kh=104,jh=200,$h=201,eu=202,tu=203,cc=204,hc=205,nu=206,iu=207,su=208,ru=209,au=210,ou=211,lu=212,cu=213,hu=214,Fa=0,Oa=1,za=2,Cs=3,ka=4,Ga=5,Va=6,Ha=7,uc=0,uu=1,du=2,ai=0,dc=1,fc=2,pc=3,Yr=4,mc=5,gc=6,xc=7;var Mc=300,wi=301,Vi=302,Zr=303,Jr=304,$i=1e3,ni=1001,Wa=1002,Lt=1003,vo=1004;var yc=1005;var hn=1006,fu=1007;var bi=1008;var xn=1009,Sc=1010,vc=1011,Gs=1012,Ao=1013,Vn=1014,Cn=1015,Hn=1016,To=1017,Eo=1018,ls=1020,Ac=35902,Tc=35899,Ec=1021,wc=1022,Wn=1023,si=1026,oi=1027,wo=1028,bo=1029,Hi=1030,_o=1031;var Ro=1033,qr=33776,Qr=33777,Xr=33778,Kr=33779,Co=35840,Io=35841,Po=35842,Do=35843,No=36196,Lo=37492,Bo=37496,Uo=37488,Fo=37489,jr=37490,Oo=37491,zo=37808,ko=37809,Go=37810,Vo=37811,Ho=37812,Wo=37813,Yo=37814,Zo=37815,Jo=37816,qo=37817,Qo=37818,Xo=37819,Ko=37820,jo=37821,$o=36492,el=36494,tl=36495,nl=36283,il=36284,$r=36285,sl=36286;var fr=2300,Ya=2301,Ba=2302,Jl=2303,ql=2400,Ql=2401,Xl=2402;var pu=3200;var rl=0,mu=1,_i="",Vt="srgb",pr="srgb-linear",mr="linear",Tt="srgb";var Ua=7680;var gu=519,xu=512,Mu=513,yu=514,bc=515,Su=516,vu=517,_c=518,Rc=519,Au=35044;var Cc="300 es",Dn=2e3,Is=2001;function Pd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Dd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dd.Float16Array=Float16Array);function Nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tu(){let i=gr("canvas");return i.style.display="block",i}var ah={},Ps=null;function Ic(...i){let e="THREE."+i.shift();Ps?Ps("log",e,...i):console.log(e,...i)}function Eu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=Eu(i);let e="THREE."+i.shift();if(Ps)Ps("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Eu(i);let e="THREE."+i.shift();if(Ps)Ps("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ii(...i){let e=i.join(" ");e in ah||(ah[e]=!0,tt(...i))}function wu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bu={[Fa]:Fa,[za]:Va,[ka]:ka,[Cs]:Ga,[Oa]:Oa,[Va]:za,[Ha]:Ha,[Ga]:Cs},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yl=Math.PI/180,Za=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Ld(i,e){return(i%e+e)%e}function Sl(i,e,t){return(1-t)*i+t*e}function al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ud(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],x=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==x){let g=l*u+c*f+h*x+d*v;g<0&&(u=-u,f=-f,x=-x,v=-v,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),_=Math.sin(b);m=Math.sin(m*b)/_,o=Math.sin(o*b)/_,l=l*m+u*o,c=c*m+f*o,h=h*m+x*o,d=d*m+v*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+x*o,d=d*m+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+h*d+l*f-c*u,e[t+1]=l*x+h*u+c*d-o*f,e[t+2]=c*x+h*f+o*u-l*d,e[t+3]=h*x-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new z,oh=new Kt,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],x=n[8],v=s[0],g=s[3],m=s[6],b=s[1],_=s[4],E=s[7],I=s[2],A=s[5],p=s[8];return r[0]=a*v+o*b+l*I,r[3]=a*g+o*_+l*A,r[6]=a*m+o*E+l*p,r[1]=c*v+h*b+d*I,r[4]=c*g+h*_+d*A,r[7]=c*m+h*E+d*p,r[2]=u*v+f*b+x*I,r[5]=u*g+f*_+x*A,r[8]=u*m+f*E+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,x=t*d+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(e,t)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Al=new at,lh=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){let i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:e,whitePoint:n,transfer:mr,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var mt=Fd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=gr("canvas")),ps.width=e.width,ps.height=e.height;let s=ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Od=0,Ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tl(s[a].image)):r.push(Tl(s[a]))}else r=Tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var zd=0,El=new z,Qt=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=hn,a=bi,o=Wn,l=xn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Vs(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Mc;Qt.DEFAULT_ANISOTROPY=1;var wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(x+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,E=(f+1)/2,I=(m+1)/2,A=(h+u)/4,p=(d+v)/4,T=(x+g)/4;return _>E&&_>I?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=p/n):E>I?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=T/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=p/r,s=T/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-x)*(g-x)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,x,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,x,v,g)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,x,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=x,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ms.setFromMatrixColumn(e,0).length(),r=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,x=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+x*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,x=c*h,v=c*d;t[0]=u+v*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,x=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,x=o*h,v=o*d;t[0]=l*h,t[4]=x*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,x=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=x*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+x,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,f=a*c,x=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-x,t[2]=x*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kd,e,Gd)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Di.crossVectors(n,Sn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Di.crossVectors(n,Sn)),Di.normalize(),ra.crossVectors(Sn,Di),s[0]=Di.x,s[4]=ra.x,s[8]=Sn.x,s[1]=Di.y,s[5]=ra.y,s[9]=Sn.y,s[2]=Di.z,s[6]=ra.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],x=n[2],v=n[6],g=n[10],m=n[14],b=n[3],_=n[7],E=n[11],I=n[15],A=s[0],p=s[4],T=s[8],D=s[12],C=s[1],U=s[5],k=s[9],B=s[13],G=s[2],V=s[6],ee=s[10],W=s[14],ce=s[3],j=s[7],se=s[11],ye=s[15];return r[0]=a*A+o*C+l*G+c*ce,r[4]=a*p+o*U+l*V+c*j,r[8]=a*T+o*k+l*ee+c*se,r[12]=a*D+o*B+l*W+c*ye,r[1]=h*A+d*C+u*G+f*ce,r[5]=h*p+d*U+u*V+f*j,r[9]=h*T+d*k+u*ee+f*se,r[13]=h*D+d*B+u*W+f*ye,r[2]=x*A+v*C+g*G+m*ce,r[6]=x*p+v*U+g*V+m*j,r[10]=x*T+v*k+g*ee+m*se,r[14]=x*D+v*B+g*W+m*ye,r[3]=b*A+_*C+E*G+I*ce,r[7]=b*p+_*U+E*V+I*j,r[11]=b*T+_*k+E*ee+I*se,r[15]=b*D+_*B+E*W+I*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],x=e[3],v=e[7],g=e[11],m=e[15],b=l*f-c*u,_=o*f-c*d,E=o*u-l*d,I=a*f-c*h,A=a*u-l*h,p=a*d-o*h;return t*(v*b-g*_+m*E)-n*(x*b-g*I+m*A)+s*(x*_-v*I+m*p)-r*(x*E-v*A+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],x=e[12],v=e[13],g=e[14],m=e[15],b=t*o-n*a,_=t*l-s*a,E=t*c-r*a,I=n*l-s*o,A=n*c-r*o,p=s*c-r*l,T=h*v-d*x,D=h*g-u*x,C=h*m-f*x,U=d*g-u*v,k=d*m-f*v,B=u*m-f*g,G=b*B-_*k+E*U+I*C-A*D+p*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return e[0]=(o*B-l*k+c*U)*V,e[1]=(s*k-n*B-r*U)*V,e[2]=(v*p-g*A+m*I)*V,e[3]=(u*A-d*p-f*I)*V,e[4]=(l*C-a*B-c*D)*V,e[5]=(t*B-s*C+r*D)*V,e[6]=(g*E-x*p-m*_)*V,e[7]=(h*p-u*E+f*_)*V,e[8]=(a*k-o*C+c*T)*V,e[9]=(n*C-t*k-r*T)*V,e[10]=(x*A-v*E+m*b)*V,e[11]=(d*E-h*A-f*b)*V,e[12]=(o*D-a*U-l*T)*V,e[13]=(t*U-n*D+s*T)*V,e[14]=(v*_-x*I-g*b)*V,e[15]=(h*I-d*_+u*b)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,x=r*d,v=a*h,g=a*d,m=o*d,b=l*c,_=l*h,E=l*d,I=n.x,A=n.y,p=n.z;return s[0]=(1-(v+m))*I,s[1]=(f+E)*I,s[2]=(x-_)*I,s[3]=0,s[4]=(f-E)*A,s[5]=(1-(u+m))*A,s[6]=(g+b)*A,s[7]=0,s[8]=(x+_)*p,s[9]=(g-b)*p,s[10]=(1-(u+v))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),l=ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,h=1/o,d=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,t.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Dn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===Dn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Is)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Dn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===Dn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===Is)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ms=new z,Un=new xt,kd=new z(0,0,0),Gd=new z(1,1,1),Di=new z,ra=new z,Sn=new z,hh=new xt,uh=new Kt,mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vd=0,dh=new z,gs=new Kt,gi=new xt,aa=new z,ir=new z,Hd=new z,Wd=new Kt,fh=new z(1,0,0),ph=new z(0,1,0),mh=new z(0,0,1),gh={type:"added"},Yd={type:"removed"},xs={type:"childadded",child:null},wl={type:"childremoved",child:null},bl=!0,_l=!0,gn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new mn,n=new Kt,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new at}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=bl,this.matrixWorldAutoUpdate=_l,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(ir,aa,this.up):gi.lookAt(aa,ir,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(gi),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gh),xs.child=e,this.dispatchEvent(xs),xs.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gh),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Wd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l=e}};gn.DEFAULT_UP=new z(0,1,0);var qt=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zd={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function Rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Ld(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Rl(a,r,e+1/3),this.g=Rl(a,r,e),this.b=Rl(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=_u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return mt.workingToColorSpace(nn.copy(this),e),Math.round(ft(nn.r*255,0,255))*65536+Math.round(ft(nn.g*255,0,255))*256+Math.round(ft(nn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Vt){mt.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Ji),Fn.s===0&&(Fn.h=Ji.h),Ji.s===0&&(Ji.h=Fn.h);let n=Sl(Fn.h,Ji.h,t),s=Sl(Fn.s,Ji.s,t),r=Sl(Fn.l,Ji.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new st;st.NAMES=_u;var Ls=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new z,xi=new z,Cl=new z,Mi=new z,Ms=new z,ys=new z,xh=new z,Il=new z,Pl=new z,Dl=new z,Nl=new wt,Ll=new wt,Bl=new wt,yr=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),xi.subVectors(n,t),Cl.subVectors(e,t);let a=On.dot(On),o=On.dot(xi),l=On.dot(Cl),c=xi.dot(xi),h=xi.dot(Cl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Nl.setScalar(0),Ll.setScalar(0),Bl.setScalar(0),Nl.fromBufferAttribute(e,t),Ll.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Nl,r.x),a.addScaledVector(Ll,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),xi.subVectors(e,t),On.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),On.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ms.subVectors(s,n),ys.subVectors(r,n),Il.subVectors(e,n);let l=Ms.dot(Il),c=ys.dot(Il);if(l<=0&&c<=0)return t.copy(n);Pl.subVectors(e,s);let h=Ms.dot(Pl),d=ys.dot(Pl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ms,a);Dl.subVectors(e,r);let f=Ms.dot(Dl),x=ys.dot(Dl);if(x>=0&&f<=x)return t.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(ys,o);let g=h*x-f*d;if(g<=0&&d-h>=0&&f-x>=0)return xh.subVectors(r,s),o=(d-h)/(d-h+(f-x)),t.copy(s).addScaledVector(xh,o);let m=1/(g+v+u);return a=v*m,o=u*m,t.copy(n).addScaledVector(Ms,a).addScaledVector(ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sr),la.subVectors(this.max,sr),Ss.subVectors(e.a,sr),vs.subVectors(e.b,sr),As.subVectors(e.c,sr),!Ul(Jd,Ss,vs,As,la)))return!1;Ni.subVectors(vs,Ss),Li.subVectors(As,vs),qi.subVectors(Ss,As);let t=[0,-Ni.z,Ni.y,0,-Li.z,Li.y,0,-qi.z,qi.y,Ni.z,0,-Ni.x,Li.z,0,-Li.x,qi.z,0,-qi.x,-Ni.y,Ni.x,0,-Li.y,Li.x,0,-qi.y,qi.x,0];return Ul(t,Ss,vs,As,la)?(ca.crossVectors(Ni,Li),t=[ca.x,ca.y,ca.z],Ul(t,Ss,vs,As,la)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new z,new z,new z,new z,new z,new z,new z,new z],zn=new z,oa=new Tn,Ss=new z,vs=new z,As=new z,Ni=new z,Li=new z,qi=new z,sr=new z,la=new z,ca=new z,Qi=new z,Jd=[1,0,0,0,1,0,0,0,1];function Ul(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=e.dot(Qi),c=t.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zt=new z,ha=new Ce,qd=0,Gn=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Au,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?Pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ud(e,this.array)}};var Sr=class extends Gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vr=class extends Gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends Gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qd=new Tn,rr=new z,Fl=new z,Ai=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(Fl)),this.expandByPoint(rr.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xd=0,Pn=new xt,Ol=new gn,Ts=new z,vn=new Tn,ar=new Tn,ei=new z,ua=new z,da=new z,Ht=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pd(e)?vr:Sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,vn.min),da.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(da)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(ua.addVectors(vn.min,ar.min),da.addVectors(vn.max,ar.max),vn.expandByPoint(ua),vn.expandByPoint(da)):(vn.expandByPoint(ar.min),vn.expandByPoint(ar.max))}vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ei));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(e,c),ei.add(Ts)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new z,l[D]=new z;let h=new z,d=new z,u=new z,f=new Ce,x=new Ce,v=new Ce,g=new z,m=new z;function b(D,C,U){c[D]=c[C]=c[U]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,D),x.fromBufferAttribute(r,C),v.fromBufferAttribute(r,U),d.sub(h),u.sub(h),x.sub(f),v.sub(f);let k=1/(x.x*v.y-v.x*x.y);isFinite(k)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(k),m.copy(u).multiplyScalar(x.x).addScaledVector(d,-v.x).multiplyScalar(k),o[D].add(g),o[C].add(g),o[U].add(g),l[D].add(m),l[C].add(m),l[U].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,C=_.length;D<C;++D){let U=_[D],k=U.start,B=U.count;for(let G=k,V=Math.min(e.count,k+B);G<V;G+=3)b(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let E=new z,I=new z,A=new z,p=new z;function T(D){A.fromBufferAttribute(s,D),p.copy(A);let C=o[D];E.copy(C),E.sub(A.multiplyScalar(A.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),I.crossVectors(p,C);let k=I.dot(l[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,k)}for(let D=0,C=n.count;D<C;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(e)for(let u=0,f=e.count;u<f;u+=3){let x=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,x=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)u[x++]=c[f++]}return new Gn(u,h,d)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zl=new z,Kd=new z,jd=new at,kn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zl.subVectors(n,t).cross(Kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jd.getNormalMatrix(e),s=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$d=0,Ti=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=ks,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=hc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Si=new z,kl=new z,fa=new z,pa=new z,Ar=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kl.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),pa.copy(this.origin).sub(kl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fa),o=pa.dot(this.direction),l=-pa.dot(fa),c=pa.lengthSq(),h=Math.abs(1-a*a),d,u,f,x;if(h>0)if(d=a*l-o,u=a*o-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(kl).addScaledVector(fa,u),f}intersectSphere(e,t){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,x=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=n.x-a.x,b=n.y-a.y,_=n.z-a.z,E=Math.abs(l),I=Math.abs(c),A=Math.abs(h),p,T,D,C,U,k,B,G,V,ee,W,ce;if(E>=I&&E>=A?(D=l,k=d,V=x,ce=m,l>=0?(p=c,T=h,C=u,U=f,B=v,G=g,ee=b,W=_):(p=h,T=c,C=f,U=u,B=g,G=v,ee=_,W=b)):I>=A?(D=c,k=u,V=v,ce=b,c>=0?(p=h,T=l,C=f,U=d,B=g,G=x,ee=_,W=m):(p=l,T=h,C=d,U=f,B=x,G=g,ee=m,W=_)):(D=h,k=f,V=g,ce=_,h>=0?(p=l,T=c,C=d,U=u,B=x,G=v,ee=m,W=b):(p=c,T=l,C=u,U=d,B=v,G=x,ee=b,W=m)),D===0)return null;let j=p/D,se=T/D,ye=1/D,De=C-j*k,qe=U-se*k,re=B-j*V,Ee=G-se*V,Ue=ee-j*ce,ke=W-se*ce,Te=Ue*Ee-ke*re,Ge=De*ke-qe*Ue,yt=re*qe-Ee*De;if(s){if(Te<0||Ge<0||yt<0)return null}else if((Te<0||Ge<0||yt<0)&&(Te>0||Ge>0||yt>0))return null;let J=Te+Ge+yt;if(J===0)return null;let Fe=ye*(Te*k+Ge*V+yt*ce);return(J>0?Fe<0:Fe>0)?null:this.at(Fe/J,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},es=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mh=new xt,Xi=new Ar,ma=new Ai,yh=new z,ga=new z,xa=new z,Ma=new z,Sh=new z,vh=new z,Ah=new z,ya=new Ce,Sa=new Ce,va=new Ce,Gl=new wt,Aa=new wt,Th=new z,Ta=new z,bt=class extends gn{constructor(e=new Ht,t=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Aa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Gl.fromBufferAttribute(a[c],t),o?Aa.addScaledVector(Gl,d):Aa.addScaledVector(Gl.sub(n),d))}n.add(Aa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(ma.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(ma,yh)===null||Xi.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(Mh.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Mh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let g=u[x],m=a[g.materialIndex],b=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let E=b,I=_;E<I;E+=3){let A=o.getX(E),p=o.getX(E+1),T=o.getX(E+2);s=Ea(this,m,e,n,c,h,d,A,p,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=x,m=v;g<m;g+=3){let b=o.getX(g),_=o.getX(g+1),E=o.getX(g+2);s=Ea(this,a,e,n,c,h,d,b,_,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let g=u[x],m=a[g.materialIndex],b=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let E=b,I=_;E<I;E+=3){let A=E,p=E+1,T=E+2;s=Ea(this,m,e,n,c,h,d,A,p,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=x,m=v;g<m;g+=3){let b=g,_=g+1,E=g+2;s=Ea(this,a,e,n,c,h,d,b,_,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ef(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Gi,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:i}}function Ea(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ga),i.getVertexAttribute("position",l,xa),i.getVertexAttribute("position",c,Ma);let h=ef(i,e,t,n,ga,xa,Ma,Th);if(h){let d=new z;yr.getBarycoord(Th,ga,xa,Ma,d),s&&(i.getVertexAttribute("uv",o,ya),i.getVertexAttribute("uv",l,Sa),i.getVertexAttribute("uv",c,va),h.uv=new Ce().addScaledVector(ya,d.x).addScaledVector(Sa,d.y).addScaledVector(va,d.z)),r&&(i.getVertexAttribute("uv1",o,ya),i.getVertexAttribute("uv1",l,Sa),i.getVertexAttribute("uv1",c,va),h.uv1=new Ce().addScaledVector(ya,d.x).addScaledVector(Sa,d.y).addScaledVector(va,d.z)),a&&(i.getVertexAttribute("normal",o,Sh),i.getVertexAttribute("normal",l,vh),i.getVertexAttribute("normal",c,Ah),h.normal=new z().addScaledVector(Sh,d.x).addScaledVector(vh,d.y).addScaledVector(Ah,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};yr.getNormal(ga,xa,Ma,u.normal),h.face=u,h.barycoord=d}return h}var Tr=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Lt,h=Lt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends Gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new xt,Eh=new xt,wa=[],wh=new Tn,tf=new xt,or=new bt,lr=new Ai,En=class extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),wh.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),lr.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),e.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Eh.multiplyMatrices(n,Es),or.matrixWorld=Eh,or.raycast(e,wa);for(let a=0,o=wa.length;a<o;a++){let l=wa[a];l.instanceId=r,l.object=this,t.push(l)}wa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tr(new Float32Array(s*this.count),s,this.count,wo,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ki=new Ai,nf=new Ce(.5,.5),ba=new z,Ui=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],x=r[8],v=r[9],g=r[10],m=r[11],b=r[12],_=r[13],E=r[14],I=r[15];if(s[0].setComponents(c-a,f-h,m-x,I-b).normalize(),s[1].setComponents(c+a,f+h,m+x,I+b).normalize(),s[2].setComponents(c+o,f+d,m+v,I+_).normalize(),s[3].setComponents(c-o,f-d,m-v,I-_).normalize(),n)s[4].setComponents(l,u,g,E).normalize(),s[5].setComponents(c-l,f-u,m-g,I-E).normalize();else if(s[4].setComponents(c-l,f-u,m-g,I-E).normalize(),t===Dn)s[5].setComponents(c+l,f+u,m+g,I+E).normalize();else if(t===Is)s[5].setComponents(l,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=nf.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bh=new xt,Xa=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(bh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ui),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Bs=class extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ka=new z,ja=new z,_h=new xt,cr=new Ar,_a=new Ai,Vl=new z,Rh=new z,$a=class extends gn{constructor(e=new Ht,t=new Bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ka.fromBufferAttribute(t,s-1),ja.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ka.distanceTo(ja);e.setAttribute("lineDistance",new Mt(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,e.ray.intersectsSphere(_a)===!1)return;_h.copy(s).invert(),cr.copy(e.ray).applyMatrix4(_h);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let v=f,g=x-1;v<g;v+=c){let m=h.getX(v),b=h.getX(v+1),_=Ra(this,e,cr,l,m,b,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(x-1),g=h.getX(f),m=Ra(this,e,cr,l,v,g,x-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let v=f,g=x-1;v<g;v+=c){let m=Ra(this,e,cr,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Ra(this,e,cr,l,x-1,f,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ra(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ka.fromBufferAttribute(o,s),ja.fromBufferAttribute(o,r),t.distanceSqToSegment(Ka,ja,Vl,Rh)>n)return;Vl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vl);if(!(c<e.near||c>e.far))return{distance:c,point:Rh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ch=new z,Ih=new z,ts=class extends $a{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ch.fromBufferAttribute(t,s),Ih.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ch.distanceTo(Ih);e.setAttribute("lineDistance",new Mt(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wr=class extends Qt{constructor(e=[],t=wi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fi=class extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends Qt{constructor(e,t,n=Vn,s,r,a,o=Lt,l=Lt,c,h=si,d=1){if(h!==si&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},br=class extends Ei{constructor(e,t=Vn,n=wi,s,r,a=Lt,o=Lt,l,c=si){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_r=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ut=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function x(v,g,m,b,_,E,I,A,p,T,D){let C=E/p,U=I/T,k=E/2,B=I/2,G=A/2,V=p+1,ee=T+1,W=0,ce=0,j=new z;for(let se=0;se<ee;se++){let ye=se*U-B;for(let De=0;De<V;De++){let qe=De*C-k;j[v]=qe*b,j[g]=ye*_,j[m]=G,c.push(j.x,j.y,j.z),j[v]=0,j[g]=0,j[m]=A>0?1:-1,h.push(j.x,j.y,j.z),d.push(De/p),d.push(1-se/T),W+=1}}for(let se=0;se<T;se++)for(let ye=0;ye<p;ye++){let De=u+ye+V*se,qe=u+ye+V*(se+1),re=u+(ye+1)+V*(se+1),Ee=u+(ye+1)+V*se;l.push(De,qe,Ee),l.push(qe,re,Ee),ce+=6}o.addGroup(f,ce,D),f+=ce,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ct=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],x=0,v=[],g=n/2,m=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function b(){let E=new z,I=new z,A=0,p=(t-e)/n;for(let T=0;T<=r;T++){let D=[],C=T/r,U=C*(t-e)+e;for(let k=0;k<=s;k++){let B=k/s,G=B*l+o,V=Math.sin(G),ee=Math.cos(G);I.x=U*V,I.y=-C*n+g,I.z=U*ee,d.push(I.x,I.y,I.z),E.set(V,p,ee).normalize(),u.push(E.x,E.y,E.z),f.push(B,1-C),D.push(x++)}v.push(D)}for(let T=0;T<s;T++)for(let D=0;D<r;D++){let C=v[D][T],U=v[D+1][T],k=v[D+1][T+1],B=v[D][T+1];(e>0||D!==0)&&(h.push(C,U,B),A+=3),(t>0||D!==r-1)&&(h.push(U,k,B),A+=3)}c.addGroup(m,A,0),m+=A}function _(E){let I=x,A=new Ce,p=new z,T=0,D=E===!0?e:t,C=E===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,g*C,0),u.push(0,C,0),f.push(.5,.5),x++;let U=x;for(let k=0;k<=s;k++){let G=k/s*l+o,V=Math.cos(G),ee=Math.sin(G);p.x=D*ee,p.y=g*C,p.z=D*V,d.push(p.x,p.y,p.z),u.push(0,C,0),A.x=V*.5+.5,A.y=ee*.5*C+.5,f.push(A.x,A.y),x++}for(let k=0;k<s;k++){let B=I+k,G=U+k;E===!0?h.push(G,G+1,B):h.push(G+1,G,B),T+=3}c.addGroup(m,T,E===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ce:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new xt;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Us=class extends wn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},eo=class extends Us{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ph=new z,Dh=new z,Hl=new Dc,Wl=new Dc,Yl=new Dc,to=class extends wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Dh.subVectors(s[0],s[1]).add(s[0]),c=Dh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ph),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),Hl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,v,g),Wl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,v,g),Yl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,v,g)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Wl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Yl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Hl.calc(l),Wl.calc(l),Yl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function sf(i,e){let t=1-i;return t*t*e}function rf(i,e){return 2*(1-i)*i*e}function af(i,e){return i*i*e}function ur(i,e,t,n){return sf(i,e)+rf(i,t)+af(i,n)}function of(i,e){let t=1-i;return t*t*t*e}function lf(i,e){let t=1-i;return 3*t*t*i*e}function cf(i,e){return 3*(1-i)*i*i*e}function hf(i,e){return i*i*i*e}function dr(i,e,t,n,s){return of(i,e)+lf(i,t)+cf(i,n)+hf(i,s)}var Rr=class extends wn{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(e,s.x,r.x,a.x,o.x),dr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends wn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(e,s.x,r.x,a.x,o.x),dr(e,s.y,r.y,a.y,o.y),dr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cr=class extends wn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends wn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends wn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ur(e,s.x,r.x,a.x),ur(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends wn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ur(e,s.x,r.x,a.x),ur(e,s.y,r.y,a.y),ur(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Nh(o,l.x,c.x,h.x,d.x),Nh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Kl=Object.freeze({__proto__:null,ArcCurve:eo,CatmullRomCurve3:to,CubicBezierCurve:Rr,CubicBezierCurve3:no,EllipseCurve:Us,LineCurve:Cr,LineCurve3:io,QuadraticBezierCurve:Ir,QuadraticBezierCurve3:so,SplineCurve:Pr}),ro=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Kl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},un=class extends ro{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cr(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ir(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Rr(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Us(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},kt=class extends un{constructor(e){super(e),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new un().fromJSON(s))}return this}};function uf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ru(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=gf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],x=i[u+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>d&&(d=x)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Dr(r,a,t,o,l,c,0),a}function Ru(i,e,t,n,s){let r;if(s===_f(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Lh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Lh(a/n|0,i[a],i[a+1],r);return r&&Fs(r,r.next)&&(Lr(r),r=r.next),r}function ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fs(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Lr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Dr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&vf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ff(i,n,s,r):df(i)){e.push(l.i,i.i,c.i),Lr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=pf(ns(i),e),Dr(i,e,t,n,s,r,2)):a===2&&mf(i,e,t,n,s,r):Dr(ns(i),e,t,n,s,r,1);break}}}function df(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=f&&hr(s,o,r,l,a,c,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function ff(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),x=Math.min(h,d,u),v=Math.max(o,l,c),g=Math.max(h,d,u),m=jl(f,x,e,t,n),b=jl(v,g,e,t,n),_=i.prevZ,E=i.nextZ;for(;_&&_.z>=m&&E&&E.z<=b;){if(_.x>=f&&_.x<=v&&_.y>=x&&_.y<=g&&_!==s&&_!==a&&hr(o,h,l,d,c,u,_.x,_.y)&&Nt(_.prev,_,_.next)>=0||(_=_.prevZ,E.x>=f&&E.x<=v&&E.y>=x&&E.y<=g&&E!==s&&E!==a&&hr(o,h,l,d,c,u,E.x,E.y)&&Nt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=v&&_.y>=x&&_.y<=g&&_!==s&&_!==a&&hr(o,h,l,d,c,u,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;E&&E.z<=b;){if(E.x>=f&&E.x<=v&&E.y>=x&&E.y<=g&&E!==s&&E!==a&&hr(o,h,l,d,c,u,E.x,E.y)&&Nt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function pf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Fs(n,s)&&Iu(n,t,t.next,s)&&Nr(n,s)&&Nr(s,n)&&(e.push(n.i,t.i,s.i),Lr(t),Lr(t.next),t=i=s),t=t.next}while(t!==i);return ns(t)}function mf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ef(a,o)){let l=Pu(a,o);a=ns(a,a.next),l=ns(l,l.next),Dr(a,e,t,n,s,r,0),Dr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function gf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ru(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Tf(c))}s.sort(xf);for(let r=0;r<s.length;r++)t=Mf(s[r],t);return t}function xf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Mf(i,e){let t=yf(i,e);if(!t)return e;let n=Pu(t,i);return ns(n,n.next),ns(t,t.next)}function yf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Fs(i,t))return t;do{if(Fs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Cu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Nr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Sf(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Sf(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function vf(i,e,t,n){let s=i;do s.z===0&&(s.z=jl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Af(s)}function Af(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function jl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Tf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Cu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function hr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Cu(i,e,t,n,s,r,a,o)}function Ef(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wf(i,e)&&(Nr(i,e)&&Nr(e,i)&&bf(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Fs(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fs(i,e){return i.x===e.x&&i.y===e.y}function Iu(i,e,t,n){let s=Ia(Nt(i,e,t)),r=Ia(Nt(i,e,n)),a=Ia(Nt(t,n,i)),o=Ia(Nt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ca(i,t,e)||r===0&&Ca(i,n,e)||a===0&&Ca(t,i,n)||o===0&&Ca(t,e,n))}function Ca(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ia(i){return i>0?1:i<0?-1:0}function wf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Iu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Nr(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function bf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pu(i,e){let t=$l(i.i,i.x,i.y),n=$l(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Lh(i,e,t,n){let s=$l(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _f(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ec=class{static triangulate(e,t,n=2){return uf(e,t,n)}},ji=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bh(e),Uh(n,e);let a=e.length;t.forEach(Bh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Uh(n,t[l]);let o=ec.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Uh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Br=class i extends Ht{constructor(e=new kt([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Rf,_,E=!1,I,A,p,T;if(m){_=m.getSpacedPoints(h),E=!0,u=!1;let q=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(h,q),A=new z,p=new z,T=new z}u||(g=0,f=0,x=0,v=0);let D=o.extractPoints(c),C=D.shape,U=D.holes;!ji.isClockWise(C)&&(C=C.reverse());for(let q=0,de=U.length;q<de;q++){let Me=U[q];ji.isClockWise(Me)&&(U[q]=Me.reverse())}function B(q){let Me=10000000000000001e-36,_e=q[0];for(let Ae=1;Ae<=q.length;Ae++){let Ke=Ae%q.length,Ve=q[Ke],Ze=Ve.x-_e.x,Xe=Ve.y-_e.y,lt=Ze*Ze+Xe*Xe,F=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(_e.x),Math.abs(_e.y)),L=Me*F*F;if(lt<=L){q.splice(Ke,1),Ae--;continue}_e=Ve}}B(C),U.forEach(B);let G=U.length,V=C;for(let q=0;q<G;q++){let de=U[q];C=C.concat(de)}function ee(q,de,Me){return de||nt("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(de,Me)}let W=C.length;function ce(q,de,Me){let _e,Ae,Ke,Ve=q.x-de.x,Ze=q.y-de.y,Xe=Me.x-q.x,lt=Me.y-q.y,F=Ve*Ve+Ze*Ze,L=Ve*lt-Ze*Xe;if(Math.abs(L)>Number.EPSILON){let pe=Math.sqrt(F),we=Math.sqrt(Xe*Xe+lt*lt),Y=de.x-Ze/pe,We=de.y+Ve/pe,he=Me.x-lt/we,Se=Me.y+Xe/we,w=((he-Y)*lt-(Se-We)*Xe)/(Ve*lt-Ze*Xe);_e=Y+Ve*w-q.x,Ae=We+Ze*w-q.y;let y=_e*_e+Ae*Ae;if(y<=2)return new Ce(_e,Ae);Ke=Math.sqrt(y/2)}else{let pe=!1;Ve>Number.EPSILON?Xe>Number.EPSILON&&(pe=!0):Ve<-Number.EPSILON?Xe<-Number.EPSILON&&(pe=!0):Math.sign(Ze)===Math.sign(lt)&&(pe=!0),pe?(_e=-Ze,Ae=Ve,Ke=Math.sqrt(F)):(_e=Ve,Ae=Ze,Ke=Math.sqrt(F/2))}return new Ce(_e/Ke,Ae/Ke)}let j=[];for(let q=0,de=V.length,Me=de-1,_e=q+1;q<de;q++,Me++,_e++)Me===de&&(Me=0),_e===de&&(_e=0),j[q]=ce(V[q],V[Me],V[_e]);let se=[],ye,De=j.concat();for(let q=0,de=G;q<de;q++){let Me=U[q];ye=[];for(let _e=0,Ae=Me.length,Ke=Ae-1,Ve=_e+1;_e<Ae;_e++,Ke++,Ve++)Ke===Ae&&(Ke=0),Ve===Ae&&(Ve=0),ye[_e]=ce(Me[_e],Me[Ke],Me[Ve]);se.push(ye),De=De.concat(ye)}let qe;if(g===0)qe=ji.triangulateShape(V,U);else{let q=[],de=[];for(let Me=0;Me<g;Me++){let _e=Me/g,Ae=f*Math.cos(_e*Math.PI/2),Ke=x*Math.sin(_e*Math.PI/2)+v;for(let Ve=0,Ze=V.length;Ve<Ze;Ve++){let Xe=ee(V[Ve],j[Ve],Ke);Ge(Xe.x,Xe.y,-Ae),_e===0&&q.push(Xe)}for(let Ve=0,Ze=G;Ve<Ze;Ve++){let Xe=U[Ve];ye=se[Ve];let lt=[];for(let F=0,L=Xe.length;F<L;F++){let pe=ee(Xe[F],ye[F],Ke);Ge(pe.x,pe.y,-Ae),_e===0&&lt.push(pe)}_e===0&&de.push(lt)}}qe=ji.triangulateShape(q,de)}let re=qe.length,Ee=x+v;for(let q=0;q<W;q++){let de=u?ee(C[q],De[q],Ee):C[q];E?(p.copy(I.normals[0]).multiplyScalar(de.x),A.copy(I.binormals[0]).multiplyScalar(de.y),T.copy(_[0]).add(p).add(A),Ge(T.x,T.y,T.z)):Ge(de.x,de.y,0)}for(let q=1;q<=h;q++)for(let de=0;de<W;de++){let Me=u?ee(C[de],De[de],Ee):C[de];E?(p.copy(I.normals[q]).multiplyScalar(Me.x),A.copy(I.binormals[q]).multiplyScalar(Me.y),T.copy(_[q]).add(p).add(A),Ge(T.x,T.y,T.z)):Ge(Me.x,Me.y,d/h*q)}for(let q=g-1;q>=0;q--){let de=q/g,Me=f*Math.cos(de*Math.PI/2),_e=x*Math.sin(de*Math.PI/2)+v;for(let Ae=0,Ke=V.length;Ae<Ke;Ae++){let Ve=ee(V[Ae],j[Ae],_e);Ge(Ve.x,Ve.y,d+Me)}for(let Ae=0,Ke=U.length;Ae<Ke;Ae++){let Ve=U[Ae];ye=se[Ae];for(let Ze=0,Xe=Ve.length;Ze<Xe;Ze++){let lt=ee(Ve[Ze],ye[Ze],_e);E?Ge(lt.x,lt.y+_[h-1].y,_[h-1].x+Me):Ge(lt.x,lt.y,d+Me)}}}Ue(),ke();function Ue(){let q=s.length/3;if(u){let de=0,Me=W*de;for(let _e=0;_e<re;_e++){let Ae=qe[_e];yt(Ae[2]+Me,Ae[1]+Me,Ae[0]+Me)}de=h+g*2,Me=W*de;for(let _e=0;_e<re;_e++){let Ae=qe[_e];yt(Ae[0]+Me,Ae[1]+Me,Ae[2]+Me)}}else{for(let de=0;de<re;de++){let Me=qe[de];yt(Me[2],Me[1],Me[0])}for(let de=0;de<re;de++){let Me=qe[de];yt(Me[0]+W*h,Me[1]+W*h,Me[2]+W*h)}}n.addGroup(q,s.length/3-q,0)}function ke(){let q=s.length/3,de=0;Te(V,de),de+=V.length;for(let Me=0,_e=U.length;Me<_e;Me++){let Ae=U[Me];Te(Ae,de),de+=Ae.length}n.addGroup(q,s.length/3-q,1)}function Te(q,de){let Me=q.length;for(;--Me>=0;){let _e=Me,Ae=Me-1;Ae<0&&(Ae=q.length-1);for(let Ke=0,Ve=h+g*2;Ke<Ve;Ke++){let Ze=W*Ke,Xe=W*(Ke+1),lt=de+_e+Ze,F=de+Ae+Ze,L=de+Ae+Xe,pe=de+_e+Xe;J(lt,F,L,pe)}}}function Ge(q,de,Me){l.push(q),l.push(de),l.push(Me)}function yt(q,de,Me){Fe(q),Fe(de),Fe(Me);let _e=s.length/3,Ae=b.generateTopUV(n,s,_e-3,_e-2,_e-1);Q(Ae[0]),Q(Ae[1]),Q(Ae[2])}function J(q,de,Me,_e){Fe(q),Fe(de),Fe(_e),Fe(de),Fe(Me),Fe(_e);let Ae=s.length/3,Ke=b.generateSideWallUV(n,s,Ae-6,Ae-3,Ae-2,Ae-1);Q(Ke[0]),Q(Ke[1]),Q(Ke[3]),Q(Ke[1]),Q(Ke[2]),Q(Ke[3])}function Fe(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function Q(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Kl[s.type]().fromJSON(s)),new i(n,e.options)}},Rf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ce(r,a),new Ce(o,l),new Ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],x=e[s*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ce(a,1-l),new Ce(c,1-d),new Ce(u,1-x),new Ce(v,1-m)]:[new Ce(o,1-l),new Ce(h,1-d),new Ce(f,1-x),new Ce(g,1-m)]}};function Cf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ur=class i extends Ht{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new z,u=new Ce,f=new z,x=new z,v=new z,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(x)}for(let b=0;b<=t;b++){let _=n+b*h*s,E=Math.sin(_),I=Math.cos(_);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*E,d.y=e[A].y,d.z=e[A].x*I,a.push(d.x,d.y,d.z),u.x=b/t,u.y=A/(e.length-1),o.push(u.x,u.y);let p=l[3*A+0]*E,T=l[3*A+1],D=l[3*A+0]*I;c.push(p,T,D)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let E=_+b*e.length,I=E,A=E+e.length,p=E+e.length+1,T=E+1;r.push(I,A,T),r.push(p,T,A)}this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("uv",new Mt(o,2)),this.setAttribute("normal",new Mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var bn=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],x=[],v=[],g=[];for(let m=0;m<h;m++){let b=m*u-a;for(let _=0;_<c;_++){let E=_*d-r;x.push(E,-b,0),v.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let _=b+c*m,E=b+c*(m+1),I=b+1+c*(m+1),A=b+1+c*m;f.push(_,E,A),f.push(E,I,A)}this.setIndex(f),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(v,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var is=class i extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new z,u=new z,f=[],x=[],v=[],g=[];for(let m=0;m<=n;m++){let b=[],_=m/n,E=a+_*o,I=e*Math.cos(E),A=Math.sqrt(e*e-I*I),p=0;m===0&&a===0?p=.5/t:m===n&&l===Math.PI&&(p=-.5/t);for(let T=0;T<=t;T++){let D=T/t,C=s+D*r;d.x=-A*Math.cos(C),d.y=I,d.z=A*Math.sin(C),x.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(D+p,1-_),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let _=h[m][b+1],E=h[m][b],I=h[m+1][b],A=h[m+1][b+1];(m!==0||a>0)&&f.push(_,E,A),(m!==n-1||l<Math.PI)&&f.push(E,I,A)}this.setIndex(f),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(v,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ss=class i extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new z,f=new z,x=new z;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=s;m++){let b=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(b),f.y=(e+t*Math.cos(g))*Math.sin(b),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),x.subVectors(f,u).normalize(),h.push(x.x,x.y,x.z),d.push(m/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,b=(s+1)*(v-1)+g-1,_=(s+1)*(v-1)+g,E=(s+1)*v+g;l.push(m,b,E),l.push(b,_,E)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Fh(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Fh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function If(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Du={clone:cs,merge:rn},Pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pf,this.fragmentShader=Df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=If(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new st().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ao=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fr=class extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var oo=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lo=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ws(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},co=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ql,endingEnd:ql}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ql:r=e,o=2*t-n;break;case Xl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:a=e,l=2*n-t;break;case Xl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),v=x*x,g=v*x,m=-u*g+2*u*v-u*x,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*x+1,_=(-1-f)*g+(1.5+f)*v+.5*x,E=f*g-f*v;for(let I=0;I!==o;++I)r[I]=m*a[h+I]+b*a[c+I]+_*a[l+I]+E*a[d+I];return r}},ho=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},uo=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fo=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),v=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*x;return r}let u=o*2,f=e-1;for(let x=0;x!==o;++x){let v=a[c+x],g=a[l+x],m=f*u+x*2,b=d[m],_=d[m+1],E=e*u+x*2,I=h[E],A=h[E+1],p=Lf(n,t,b,I,s);r[x]=Nu(p,v,_,A,g)}return r}};function Nu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Nf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Lf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Nu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Nf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Pa(e.settings)&&(n.settings={inTangents:ws(e.settings.inTangents,Array),outTangents:ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Ba:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Pa(this.settings)&&(Oh(this.settings.inTangents,e),Oh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Pa(this.settings)&&(zh(this.settings.inTangents,e),zh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){nt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Nd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let x=0;x!==n;++x){let v=t[d+x];if(v!==t[u+x]||v!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Ya;var zi=class extends _n{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=fr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};po.prototype.ValueTypeName="color";var mo=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="number";var go=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Kt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Or=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new go(this.times,this.values,this.getValueSize(),e)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends _n{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=fr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="vector";var Mo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lu=new Mo,yo=class{constructor(e){this.manager=e!==void 0?e:Lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Zl=new xt,kh=new z,Gh=new z,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(kh),Gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Da=new z,Na=new Kt,ti=new z,Gr=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Da,Na,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Da,Na,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bi=new z,Vh=new Ce,Hh=new Ce,sn=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,Hh),t.subVectors(Hh,Vh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var tc=class extends kr{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends zr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hr=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nc=class extends kr{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new nc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var bs=-90,_s=1,Os=class extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(bs,_s,e,t);s.layers=this.layers,this.add(s);let r=new sn(bs,_s,e,t);r.layers=this.layers,this.add(r);let a=new sn(bs,_s,e,t);a.layers=this.layers,this.add(a);let o=new sn(bs,_s,e,t);o.layers=this.layers,this.add(o);let l=new sn(bs,_s,e,t);l.layers=this.layers,this.add(l);let c=new sn(bs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},So=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lc="\\[\\]\\.:\\/",Bf=new RegExp("["+Lc+"]","g"),Bc="[^"+Lc+"]",Uf="[^"+Lc.replace("\\.","")+"]",Ff=/((?:WC+[\/:])*)/.source.replace("WC",Bc),Of=/(WCOD+)?/.source.replace("WCOD",Uf),zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),kf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),Gf=new RegExp("^"+Ff+Of+zf+kf+"$"),Vf=["material","materials","bones","map"],La=["__proto__","constructor","prototype"],ic=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bf,"")}static parseTrackName(e){let t=Gf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(La.includes(n)||La.includes(t.objectIndex)||La.includes(s)||La.includes(r)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=ic;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qx=new Float32Array(1);var sc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Uc(i,e,t,n){let s=Hf(n);switch(t){case Ec:return i*e;case wo:return i*e/s.components*s.byteLength;case bo:return i*e/s.components*s.byteLength;case Hi:return i*e*2/s.components*s.byteLength;case _o:return i*e*2/s.components*s.byteLength;case wc:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case Ro:return i*e*4/s.components*s.byteLength;case qr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xr:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:case Do:return Math.max(i,16)*Math.max(e,8)/4;case Co:case Po:return Math.max(i,8)*Math.max(e,8)/2;case No:case Lo:case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bo:case jr:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $o:case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $r:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hf(i){switch(i){case xn:case Sc:return{byteLength:1,components:1};case Gs:case vc:case Hn:return{byteLength:2,components:1};case To:case Eo:return{byteLength:2,components:4};case Vn:case Ao:case Cn:return{byteLength:4,components:1};case Ac:case Tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yf(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let x=1;x<u.length;x++){let v=u[f],g=u[x];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,u[f]=g)}u.length=f+1;for(let x=0,v=u.length;x<v;x++){let g=u[x];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,tp=`#ifdef USE_BATCHING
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ip=`#ifdef USE_FOG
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
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kp=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Im=`float getShadowMask() {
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
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform float backgroundBlurriness;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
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
}`,jm=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,tg=`varying vec3 vWorldDirection;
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
}`,og=`#define LAMBERT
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
}`,Mg=`#define TOON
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
}`,vg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Tg=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Zf,alphahash_pars_fragment:Jf,alphamap_fragment:qf,alphamap_pars_fragment:Qf,alphatest_fragment:Xf,alphatest_pars_fragment:Kf,aomap_fragment:jf,aomap_pars_fragment:$f,batching_pars_vertex:ep,batching_vertex:tp,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:rp,bumpmap_pars_fragment:ap,clipping_planes_fragment:op,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:cp,clipping_planes_vertex:hp,color_fragment:up,color_pars_fragment:dp,color_pars_vertex:fp,color_vertex:pp,common:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:xp,displacementmap_vertex:Mp,emissivemap_fragment:yp,emissivemap_pars_fragment:Sp,colorspace_fragment:vp,colorspace_pars_fragment:Ap,envmap_fragment:Tp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:wp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Fp,envmap_vertex:_p,fog_vertex:Rp,fog_pars_vertex:Cp,fog_fragment:Ip,fog_pars_fragment:Pp,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Np,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Bp,lights_pars_begin:Up,lights_toon_fragment:Op,lights_toon_pars_fragment:zp,lights_phong_fragment:kp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Wp,lights_fragment_maps:Yp,lights_fragment_end:Zp,lightprobes_pars_fragment:Jp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:Kp,map_fragment:jp,map_pars_fragment:$p,map_particle_fragment:em,map_particle_pars_fragment:tm,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:sm,morphcolor_vertex:rm,morphnormal_vertex:am,morphtarget_pars_vertex:om,morphtarget_vertex:lm,normal_fragment_begin:cm,normal_fragment_maps:hm,normal_pars_fragment:um,normal_pars_vertex:dm,normal_vertex:fm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:xm,iridescence_pars_fragment:Mm,opaque_fragment:ym,packing:Sm,premultiplied_alpha_fragment:vm,project_vertex:Am,dithering_fragment:Tm,dithering_pars_fragment:Em,roughnessmap_fragment:wm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:Rm,shadowmap_vertex:Cm,shadowmask_pars_fragment:Im,skinbase_vertex:Pm,skinning_pars_vertex:Dm,skinning_vertex:Nm,skinnormal_vertex:Lm,specularmap_fragment:Bm,specularmap_pars_fragment:Um,tonemapping_fragment:Fm,tonemapping_pars_fragment:Om,transmission_fragment:zm,transmission_pars_fragment:km,uv_pars_fragment:Gm,uv_pars_vertex:Vm,uv_vertex:Hm,worldpos_vertex:Wm,background_vert:Ym,background_frag:Zm,backgroundCube_vert:Jm,backgroundCube_frag:qm,cube_vert:Qm,cube_frag:Xm,depth_vert:Km,depth_frag:jm,distance_vert:$m,distance_frag:eg,equirect_vert:tg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:ag,meshlambert_vert:og,meshlambert_frag:lg,meshmatcap_vert:cg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:dg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:xg,meshtoon_frag:Mg,points_vert:yg,points_frag:Sg,shadow_vert:vg,shadow_frag:Ag,sprite_vert:Tg,sprite_frag:Eg},na=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ut(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:as});r.uniforms.tEquirect.value=t;let a=new bt(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=hn),new Os(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},cl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Os(1,10,null),this._boxMesh=new bt(new Ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===wi||e.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hl(i,e,t){return new na(i,{minFilter:bi,generateMipmaps:e,type:Hn,colorSpace:pr,depthBuffer:t})}function Ys(i,e,t){return new dn({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:jt,blending:as,depthTest:!1,depthWrite:!1})}function Bu(i){return Ys(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uu(i){return Ys(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wg=256,Fu=256,bg=512,zc=class{constructor(e){this._cubeMapGenerator=new cl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(al(6/r),16),wg),o=Math.min(2*a,Fu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hl(a,!1,!1),n.texture.minFilter=hn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_g());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===wi||e.mapping===Vi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(al(s),Fu),bg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _g(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ci={basic:{uniforms:rn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:rn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:rn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:rn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:rn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new st(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:rn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:rn([Oe.points,Oe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:rn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:rn([Oe.common,Oe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:rn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:rn([Oe.sprite,Oe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:rn([Oe.common,Oe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:rn([Oe.lights,Oe.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};ci.physical={uniforms:rn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var ol={r:0,b:0,g:0},Rg=new xt,id=new at;id.set(-1,0,0,0,1,0,0,0,1);function Cg(i,e,t,n,s,r){let a=new st(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,x=null;function v(I){let A=I.isScene===!0?I.background:null;if(A&&A.isTexture){let p=A.mapping;(p===wi||p===Vi||p===Zr||p===Jr)&&I.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(I):A=e.get(A)}return A}function g(I){let A=I.background,p=f.get(I);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(I,p));let T=I.backgroundBlurriness;if(p.texture!==A||p.version!==A.pmremVersion||p.blurriness!==T){let D=A.image;if(!(D&&(A.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new zc(i)),p.renderTarget=x.fromTexture(A,T,p.renderTarget),p.texture!==A&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),A.addEventListener("dispose",p.onTextureDispose),p.texture=A),p.version=A.pmremVersion,p.blurriness=T}return p.renderTarget.texture}function m(I){let A=!1,p=v(I);p===null?_(a,o):p&&p.isColor&&(_(p,1),A=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(I,A){let p=v(A);p&&p.isCubeTexture?(c===void 0&&(c=new bt(new Ut(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:cs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(A.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(id),c.material.toneMapped=mt.getTransfer(p.colorSpace)!==Tt,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new bt(new bn(2,2),new dn({name:"BackgroundMaterial",uniforms:cs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=mt.getTransfer(p.colorSpace)!==Tt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function _(I,A){I.getRGB(ol,Nc(i)),t.buffers.color.setClear(ol.r,ol.g,ol.b,A,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(I,A=1){a.set(I),o=A,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,_(a,o)},render:m,addToRenderList:b,dispose:E}}function Ig(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,k,B,G,V){let ee=!1,W=d(U,G,B,k);r!==W&&(r=W,c(r.object)),ee=f(U,G,B,V),ee&&x(U,G,B,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,E(U,k,B,G),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,k,B,G){let V=G.wireframe===!0,ee=n[k.id];ee===void 0&&(ee={},n[k.id]=ee);let W=U.isInstancedMesh===!0?U.id:0,ce=ee[W];ce===void 0&&(ce={},ee[W]=ce);let j=ce[B.id];j===void 0&&(j={},ce[B.id]=j);let se=j[V];return se===void 0&&(se=u(l()),j[V]=se),se}function u(U){let k=[],B=[],G=[];for(let V=0;V<t;V++)k[V]=0,B[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:G,object:U,attributes:{},index:null}}function f(U,k,B,G){let V=r.attributes,ee=k.attributes,W=0,ce=B.getAttributes();for(let j in ce)if(ce[j].location>=0){let ye=V[j],De=ee[j];if(De===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(De=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(De=U.instanceColor)),ye===void 0||ye.attribute!==De||De&&ye.data!==De.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function x(U,k,B,G){let V={},ee=k.attributes,W=0,ce=B.getAttributes();for(let j in ce)if(ce[j].location>=0){let ye=ee[j];ye===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(ye=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(ye=U.instanceColor));let De={};De.attribute=ye,ye&&ye.data&&(De.data=ye.data),V[j]=De,W++}r.attributes=V,r.attributesNum=W,r.index=G}function v(){let U=r.newAttributes;for(let k=0,B=U.length;k<B;k++)U[k]=0}function g(U){m(U,0)}function m(U,k){let B=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;B[U]=1,G[U]===0&&(i.enableVertexAttribArray(U),G[U]=1),V[U]!==k&&(i.vertexAttribDivisor(U,k),V[U]=k)}function b(){let U=r.newAttributes,k=r.enabledAttributes;for(let B=0,G=k.length;B<G;B++)k[B]!==U[B]&&(i.disableVertexAttribArray(B),k[B]=0)}function _(U,k,B,G,V,ee,W){W===!0?i.vertexAttribIPointer(U,k,B,V,ee):i.vertexAttribPointer(U,k,B,G,V,ee)}function E(U,k,B,G){v();let V=G.attributes,ee=B.getAttributes(),W=k.defaultAttributeValues;for(let ce in ee){let j=ee[ce];if(j.location>=0){let se=V[ce];if(se===void 0&&(ce==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),ce==="instanceColor"&&U.instanceColor&&(se=U.instanceColor)),se!==void 0){let ye=se.normalized,De=se.itemSize,qe=e.get(se);if(qe===void 0)continue;let re=qe.buffer,Ee=qe.type,Ue=qe.bytesPerElement,ke=Ee===i.INT||Ee===i.UNSIGNED_INT||se.gpuType===Ao;if(se.isInterleavedBufferAttribute){let Te=se.data,Ge=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,yt=se.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let J=0;J<j.locationSize;J++)m(j.location+J,Te.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let J=0;J<j.locationSize;J++)g(j.location+J);i.bindBuffer(i.ARRAY_BUFFER,re);for(let J=0;J<j.locationSize;J++)_(j.location+J,De/j.locationSize,Ee,ye,Ge*Ue,(yt+De/j.locationSize*J)*Ue,ke)}else{if(se.isInstancedBufferAttribute){for(let Te=0;Te<j.locationSize;Te++)m(j.location+Te,se.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Te=0;Te<j.locationSize;Te++)g(j.location+Te);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Te=0;Te<j.locationSize;Te++)_(j.location+Te,De/j.locationSize,Ee,ye,De*Ue,De/j.locationSize*Te*Ue,ke)}}else if(W!==void 0){let ye=W[ce];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(j.location,ye);break;case 3:i.vertexAttrib3fv(j.location,ye);break;case 4:i.vertexAttrib4fv(j.location,ye);break;default:i.vertexAttrib1fv(j.location,ye)}}}}b()}function I(){D();for(let U in n){let k=n[U];for(let B in k){let G=k[B];for(let V in G){let ee=G[V];for(let W in ee)h(ee[W].object),delete ee[W];delete G[V]}}delete n[U]}}function A(U){if(n[U.id]===void 0)return;let k=n[U.id];for(let B in k){let G=k[B];for(let V in G){let ee=G[V];for(let W in ee)h(ee[W].object),delete ee[W];delete G[V]}}delete n[U.id]}function p(U){for(let k in n){let B=n[k];for(let G in B){let V=B[G];if(V[U.id]===void 0)continue;let ee=V[U.id];for(let W in ee)h(ee[W].object),delete ee[W];delete V[U.id]}}}function T(U){for(let k in n){let B=n[k],G=U.isInstancedMesh===!0?U.id:0,V=B[G];if(V!==void 0){for(let ee in V){let W=V[ee];for(let ce in W)h(W[ce].object),delete W[ce];delete V[ee]}delete B[G],Object.keys(B).length===0&&delete n[k]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Pg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Wn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let T=p===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==xn&&p!==Cn&&!T&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:E,maxSamples:I,samples:A}}function Ng(i){let e=this,t=null,n=0,s=!1,r=!1,a=new kn,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,_=b*4,E=m.clippingState||null;l.value=E,E=h(x,u,_,f);for(let I=0;I!==_;++I)E[I]=t[I];m.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,x){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let m=f+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,E=f;_!==v;++_,E+=4)a.copy(d[_]).applyMatrix4(b,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Ou=256,Lg=3,Bg=20,sd=256,rd=16,Ug=3,Fg=new z,Og=new st,Ws=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Fg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Og));let g=new Os(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=x,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ou,al(e))}_fromTexture(e,t){e.mapping===wi||e.mapping===Vi?this._setSize(e.image.length===0?Ou:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hl(e,!1,!1),n=Math.log2(e)-Lg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zg(),this._integrationMaterial=kg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/rd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ug)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(sd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function zg(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sd}u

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
	`)}function kg(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function Gg(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bg}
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
	`)}function Vg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Zr||f===Jr)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new na(x.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===Zr||f===Jr,v=f===wi||f===Vi;if(x||v){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ws(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return x&&b&&b.height>0||v&&b&&l(b)?(n===null&&(n=new Ws(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Zr?u.mapping=wi:f===Jr&&(u.mapping=Vi),u}function l(u){let f=0,x=6;for(let v=0;v<x;v++)u[v]!==void 0&&f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Hg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(x){let v=x.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function d(x){let v=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let b=v!==null?v.count:g.count-1,_=g.count>=65535?vr:Sr,E=new _(Math.ceil(b/3)*6,1),I=E.array;if(v!==null){let p=v.array;m=v.version;for(let T=0,D=0;T<b;T+=3){let C=p[T+0],U=p[T+1],k=p[T+2];I[D++]=C,I[D++]=U,I[D++]=U,I[D++]=k,I[D++]=k,I[D++]=C}}else{m=g.version;for(let p=0,T=0;p<b;p+=3){let D=p+0,C=p+1,U=p+2;I[T++]=D,I[T++]=C,I[T++]=C,I[T++]=U,I[T++]=U,I[T++]=D}}E.version=m;let A=r.get(x);A&&e.remove(A),r.set(x,E)}function u(x){let v=r.get(x);if(v){let g=x.index;g!==null&&v.version<g.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Yg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Jg(i,e,t){let n=new WeakMap,s=new wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let D=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;f===!0&&(_=1),x===!0&&(_=2),v===!0&&(_=3);let E=o.attributes.position.count*_,I=1;E>e.maxTextureSize&&(I=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let A=new Float32Array(E*I*4*d),p=new xr(A,E,I,d);p.type=Cn,p.needsUpdate=!0;let T=_*4;for(let C=0;C<d;C++){let U=g[C],k=m[C],B=b[C],G=E*I*4*C;for(let V=0;V<U.count;V++){let ee=V*T;f===!0&&(s.fromBufferAttribute(U,V),A[G+ee+0]=s.x,A[G+ee+1]=s.y,A[G+ee+2]=s.z,A[G+ee+3]=0),x===!0&&(s.fromBufferAttribute(k,V),A[G+ee+4]=s.x,A[G+ee+5]=s.y,A[G+ee+6]=s.z,A[G+ee+7]=0),v===!0&&(s.fromBufferAttribute(B,V),A[G+ee+8]=s.x,A[G+ee+9]=s.y,A[G+ee+10]=s.z,A[G+ee+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new Ce(E,I)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function qg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Qg={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[Yr]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function Xg(i,e,t,n,s,r){let a=new An(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ht;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new bt(h,d),f=new Hr(-1,1,1,-1,0,1),x=null,v=null,g=!1,m,b=null,_=[],E=!1,I=performance.now();this.setSize=function(A,p){a.setSize(A,p),o!==null&&o.setSize(A,p),l!==null&&l.setSize(A,p);for(let T=0;T<_.length;T++){let D=_[T];D.setSize&&D.setSize(A,p)}},this.setEffects=function(A){_=A,E=_.length>0&&_[0].isRenderPass===!0;let p=a.width,T=a.height;_.length>0&&o===null&&(o=new An(p,T,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new An(p,T,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&_.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ei(p,T),r===!0&&(c.format=oi,c.type=ls)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<_.length;C++){let U=_[C];U.setSize&&U.setSize(p,T),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(A,p){if(g||A.toneMapping===ai&&_.length===0)return!1;if(b=p,p!==null){let T=p.width,D=p.height;(a.width!==T||a.height!==D)&&this.setSize(T,D)}return E===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=ai,!0},this.hasRenderPass=function(){return E},this.end=function(A){A.toneMapping=m,g=!0;let p=performance.now(),T=(p-I)/1e3;I=p;let D=a,C=o;for(let U=0;U<_.length;U++){let k=_[U];k.enabled!==!1&&(k.render(A,C,D,T),k.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(x!==A.outputColorSpace||v!==A.toneMapping){x=A.outputColorSpace,v=A.toneMapping,d.defines={},mt.getTransfer(x)===Tt&&(d.defines.SRGB_TRANSFER="");let U=Qg[v];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,A.setRenderTarget(b),A.render(u,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var ad=new Qt,od=new Ei(1,1),ld=new br(1),cd=new xr,hd=new Qa,ud=new wr,zu=[],ku=[],Gu=new Float32Array(16),Vu=new Float32Array(9),Hu=new Float32Array(4);function Zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zu[s];if(r===void 0&&(r=new Float32Array(s),zu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dl(i,e){let t=ku[e];t===void 0&&(t=new Int32Array(e),ku[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function t0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Wt(t,n))return;Hu.set(n),i.uniformMatrix2fv(this.addr,!1,Hu),Yt(t,n)}}function n0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Wt(t,n))return;Vu.set(n),i.uniformMatrix3fv(this.addr,!1,Vu),Yt(t,n)}}function i0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Wt(t,n))return;Gu.set(n),i.uniformMatrix4fv(this.addr,!1,Gu),Yt(t,n)}}function s0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function a0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function l0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function h0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function u0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function fl(i){return i.version===0&&(i.compareFunction=Rc,i.needsUpdate=!0),i}function d0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fl(od):r=ad,t.setTexture2D(e||r,s)}function f0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hd,s)}function p0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fl(ld):r=ud,t.setTextureCube(e||r,s)}function m0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cd,s)}function g0(i){switch(i){case 5126:return Kg;case 35664:return jg;case 35665:return $g;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}function x0(i,e){i.uniform1fv(this.addr,e)}function M0(i,e){let t=Zs(e,this.size,2);i.uniform2fv(this.addr,t)}function y0(i,e){let t=Zs(e,this.size,3);i.uniform3fv(this.addr,t)}function S0(i,e){let t=Zs(e,this.size,4);i.uniform4fv(this.addr,t)}function v0(i,e){let t=Zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function A0(i,e){let t=Zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function T0(i,e){let t=Zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E0(i,e){i.uniform1iv(this.addr,e)}function w0(i,e){i.uniform2iv(this.addr,e)}function b0(i,e){i.uniform3iv(this.addr,e)}function _0(i,e){i.uniform4iv(this.addr,e)}function R0(i,e){i.uniform1uiv(this.addr,e)}function C0(i,e){i.uniform2uiv(this.addr,e)}function I0(i,e){i.uniform3uiv(this.addr,e)}function P0(i,e){i.uniform4uiv(this.addr,e)}function D0(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fl(od):a=ad;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function N0(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hd,r[a])}function L0(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fl(ld):a=ud;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function B0(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cd,r[a])}function U0(i){switch(i){case 5126:return x0;case 35664:return M0;case 35665:return y0;case 35666:return S0;case 35674:return v0;case 35675:return A0;case 35676:return T0;case 5124:case 35670:return E0;case 35667:case 35671:return w0;case 35668:case 35672:return b0;case 35669:case 35673:return _0;case 5125:return R0;case 36294:return C0;case 36295:return I0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return B0}}var kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g0(t.type)}},Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U0(t.type)}},Vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function Wu(i,e){i.seq.push(e),i.map[e.id]=e}function F0(i,e,t){let n=i.name,s=n.length;for(Fc.lastIndex=0;;){let r=Fc.exec(n),a=Fc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wu(t,c===void 0?new kc(o,i,e):new Gc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Vc(o),Wu(t,d)),t=d}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);F0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var O0=37297,z0=0;function k0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zu=new at;function G0(i){mt._getMatrix(Zu,mt.workingColorSpace,i);let e=`mat3( ${Zu.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case mr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+k0(i.getShaderSource(e),o)}else return r}function V0(i,e){let t=G0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H0={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[Yr]:"ACESFilmic",[gc]:"AgX",[xc]:"Neutral",[mc]:"Custom"};function W0(i,e){let t=H0[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new z;function Y0(){mt.getLuminanceCoefficients(ll);let i=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function J0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ta(i){return i!==""}function qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(Q0,X0)}function X0(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hc(t)}var K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(i){return i.replace(K0,j0)}function j0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ku(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var $0={[rs]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function ex(i){return $0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tx={[Vi]:"ENVMAP_MODE_REFRACTION"};function nx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ix={[uc]:"ENVMAP_BLENDING_MULTIPLY",[uu]:"ENVMAP_BLENDING_MIX",[du]:"ENVMAP_BLENDING_ADD"};function sx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ix[i.combine]||"ENVMAP_BLENDING_NONE"}function rx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ex(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nx(t),d=sx(t),u=Z0(t),f=J0(r),x=s.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ta).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ta).join(`
`),g.length>0&&(g+=`
`)):(v=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),g=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?ut.tonemapping_pars_fragment:"",t.toneMapping!==ai?W0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,V0("linearToOutputTexel",t.outputColorSpace),Y0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),a=Hc(a),a=qu(a,t),a=Qu(a,t),o=Hc(o),o=qu(o,t),o=Qu(o,t),a=Xu(a),o=Xu(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+v+a,_=m+g+o,E=Yu(s,s.VERTEX_SHADER,b),I=Yu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(E)||"",B=s.getShaderInfoLog(I)||"",G=U.trim(),V=k.trim(),ee=B.trim(),W=!0,ce=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,I);else{let j=Ju(s,E,"vertex"),se=Ju(s,I,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+j+`
`+se)}else G!==""?tt("WebGLProgram: Program Info Log:",G):(V===""||ee==="")&&(ce=!1);ce&&(C.diagnostics={runnable:W,programLog:G,vertexShader:{log:V,prefix:v},fragmentShader:{log:ee,prefix:g}})}s.deleteShader(E),s.deleteShader(I),p=new Hs(s,x),T=q0(s,x)}let p;this.getUniforms=function(){return p===void 0&&A(this),p};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,O0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=I,this}var ax=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yc(e),t.set(e,n)),n}},Yc=class{constructor(e){this.id=ax++,this.code=e,this.usedTimes=0}};function ox(i){return i===Hi||i===jr||i===$r}function lx(i,e,t,n,s,r){let a=new Mr,o=new Wc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,T,D,C,U,k){let B=C.fog,G=U.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,ee=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,W=e.get(p.envMap||V,ee),ce=u[p.type],j=n.precision;p.precision!==null&&(j=n.getMaxPrecision(p.precision),j!==p.precision&&tt("WebGLProgram.getParameters:",p.precision,"not supported, using",j,"instead."));let se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ye=se!==void 0?se.length:0,De=0;G.morphAttributes.position!==void 0&&(De=1),G.morphAttributes.normal!==void 0&&(De=2),G.morphAttributes.color!==void 0&&(De=3);let qe,re,Ee,Ue;if(ce){let Ne=ci[ce];qe=Ne.vertexShader,re=Ne.fragmentShader}else{qe=p.vertexShader,re=p.fragmentShader;let Ne=o.getVertexShaderStage(p),$e=o.getFragmentShaderStage(p);o.update(p,Ne,$e),Ee=Ne.id,Ue=$e.id}let ke=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Ge=U.isInstancedMesh===!0,yt=U.isBatchedMesh===!0,J=!!p.map,Fe=!!p.matcap,Q=!!W,q=Q&&W.isPMREMTexture===!0,de=!!p.aoMap,Me=!!p.lightMap,_e=!!p.bumpMap&&p.wireframe===!1,Ae=!!p.normalMap,Ke=!!p.displacementMap,Ve=!!p.emissiveMap,Ze=!!p.metalnessMap,Xe=!!p.roughnessMap,lt=p.anisotropy>0,F=p.clearcoat>0,L=p.diffuseRoughness>0,pe=p.dispersion>0,we=p.retroreflectivity>0,Y=p.iridescence>0,We=p.sheen>0,he=p.transmission>0,Se=lt&&!!p.anisotropyMap,w=F&&!!p.clearcoatMap,y=F&&!!p.clearcoatNormalMap,O=F&&!!p.clearcoatRoughnessMap,le=L&&!!p.diffuseRoughnessMap,X=Y&&!!p.iridescenceMap,ae=Y&&!!p.iridescenceThicknessMap,ue=We&&!!p.sheenColorMap,$=We&&!!p.sheenRoughnessMap,ne=!!p.specularMap,xe=!!p.specularColorMap,Re=!!p.specularIntensityMap,P=he&&!!p.transmissionMap,ie=he&&!!p.thicknessMap,fe=!!p.gradientMap,ve=!!p.alphaMap,be=p.alphaTest>0,Ie=!!p.alphaHash,Qe=!!p.extensions,me=ai;p.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(me=i.toneMapping);let rt=q?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ye={shaderID:ce,shaderType:p.type,shaderName:p.name,vertexShader:qe,fragmentShader:re,defines:p.defines,customVertexShaderID:Ee,customFragmentShaderID:Ue,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:j,batching:yt,batchingColor:yt&&U._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&U.instanceColor!==null,instancingMorph:Ge&&U.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:J,matcap:Fe,envMap:Q,envMapMode:Q&&W.mapping,envMapPMREM:q,envMapMaxLod:q?rt.length-1:null,envMapSize:q?rt[0].width:null,aoMap:de,lightMap:Me,bumpMap:_e,normalMap:Ae,displacementMap:Ke,emissiveMap:Ve,normalMapObjectSpace:Ae&&p.normalMapType===mu,normalMapTangentSpace:Ae&&p.normalMapType===rl,packedNormalMap:Ae&&p.normalMapType===rl&&ox(p.normalMap.format),metalnessMap:Ze,roughnessMap:Xe,anisotropy:lt,anisotropyMap:Se,clearcoat:F,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:L,diffuseRoughnessMap:le,dispersion:pe,retroreflection:we,iridescence:Y,iridescenceMap:X,iridescenceThicknessMap:ae,sheen:We,sheenColorMap:ue,sheenRoughnessMap:$,specularMap:ne,specularColorMap:xe,specularIntensityMap:Re,transmission:he,transmissionMap:P,thicknessMap:ie,gradientMap:fe,opaque:p.transparent===!1&&p.blending===ks&&p.alphaToCoverage===!1,alphaMap:ve,alphaTest:be,alphaHash:Ie,combine:p.combine,mapUv:J&&f(p.map.channel),aoMapUv:de&&f(p.aoMap.channel),lightMapUv:Me&&f(p.lightMap.channel),bumpMapUv:_e&&f(p.bumpMap.channel),normalMapUv:Ae&&f(p.normalMap.channel),displacementMapUv:Ke&&f(p.displacementMap.channel),emissiveMapUv:Ve&&f(p.emissiveMap.channel),metalnessMapUv:Ze&&f(p.metalnessMap.channel),roughnessMapUv:Xe&&f(p.roughnessMap.channel),anisotropyMapUv:Se&&f(p.anisotropyMap.channel),clearcoatMapUv:w&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:X&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(p.sheenRoughnessMap.channel),specularMapUv:ne&&f(p.specularMap.channel),specularColorMapUv:xe&&f(p.specularColorMap.channel),specularIntensityMapUv:Re&&f(p.specularIntensityMap.channel),transmissionMapUv:P&&f(p.transmissionMap.channel),thicknessMapUv:ie&&f(p.thicknessMap.channel),alphaMapUv:ve&&f(p.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ae||lt),vertexNormals:!!G.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(J||ve),fog:!!B,useFog:p.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||G.attributes.normal===void 0&&Ae===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Te,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:De,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:J&&p.map.isVideoTexture===!0&&mt.getTransfer(p.map.colorSpace)===Tt,decodeVideoTextureEmissive:Ve&&p.emissiveMap.isVideoTexture===!0&&mt.getTransfer(p.emissiveMap.colorSpace)===Tt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Rn,flipSided:p.side===jt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Qe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&p.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function v(p){let T=[];if(p.shaderID?T.push(p.shaderID):(T.push(p.customVertexShaderID),T.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)T.push(D),T.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(g(T,p),m(T,p)),T.push(p.customProgramCacheKey),T.join()}function g(p,T){p.push(T.precision),p.push(T.outputColorSpace),p.push(T.envMapMode),p.push(T.envMapPMREM),p.push(T.envMapMaxLod),p.push(T.envMapSize),p.push(T.mapUv),p.push(T.alphaMapUv),p.push(T.lightMapUv),p.push(T.aoMapUv),p.push(T.bumpMapUv),p.push(T.normalMapUv),p.push(T.displacementMapUv),p.push(T.emissiveMapUv),p.push(T.metalnessMapUv),p.push(T.roughnessMapUv),p.push(T.anisotropyMapUv),p.push(T.clearcoatMapUv),p.push(T.clearcoatNormalMapUv),p.push(T.clearcoatRoughnessMapUv),p.push(T.diffuseRoughnessMapUv),p.push(T.iridescenceMapUv),p.push(T.iridescenceThicknessMapUv),p.push(T.sheenColorMapUv),p.push(T.sheenRoughnessMapUv),p.push(T.specularMapUv),p.push(T.specularColorMapUv),p.push(T.specularIntensityMapUv),p.push(T.transmissionMapUv),p.push(T.thicknessMapUv),p.push(T.combine),p.push(T.fogExp2),p.push(T.sizeAttenuation),p.push(T.morphTargetsCount),p.push(T.numSunLights),p.push(T.numDirLights),p.push(T.numPointLights),p.push(T.numSpotLights),p.push(T.numSpotLightMaps),p.push(T.numHemiLights),p.push(T.numRectAreaLights),p.push(T.numSunLightShadows),p.push(T.numDirLightShadows),p.push(T.numPointLightShadows),p.push(T.numSpotLightShadows),p.push(T.numSpotLightShadowsWithMaps),p.push(T.numLightProbeGrids),p.push(T.shadowMapType),p.push(T.toneMapping),p.push(T.numClippingPlanes),p.push(T.numClipIntersection),p.push(T.depthPacking)}function m(p,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function b(p){let T=u[p.type],D;if(T){let C=ci[T];D=Du.clone(C.uniforms)}else D=p.uniforms;return D}function _(p,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new rx(i,T,p,s),c.push(D),h.set(T,D)),D}function E(p){if(--p.usedTimes===0){let T=c.indexOf(p);c[T]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function I(p){o.remove(p)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:b,acquireProgram:_,releaseProgram:E,releaseShaderCache:I,programs:c,dispose:A}}function cx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function hx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ju(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $u(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,x,v,g,m){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},i[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=x,b.materialVariant=a(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=g,b.group=m),e++,b}function l(u,f,x,v,g,m,b){b.reversedDepth===!0&&(g=-g);let _=o(u,f,x,v,g,m);x.transmission>0?n.push(_):x.transparent===!0?s.push(_):t.push(_)}function c(u,f,x,v,g,m){let b=o(u,f,x,v,g,m);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,f){t.length>1&&t.sort(u||hx),n.length>1&&n.sort(f||ju),s.length>1&&s.sort(f||ju)}function d(){for(let u=e,f=i.length;u<f;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function ux(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new $u,i.set(n,[a])):s>=r.length?(a=new $u,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function dx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new st};break;case"SpotLight":t={position:new z,direction:new z,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function fx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var px=0;function mx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gx(i){let e=new dx,t=fx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new xt,a=new xt;function o(c){let h=0,d=0,u=0,f=0,x=0,v=0,g=0,m=0,b=0,_=0,E=0,I=0,A=0,p=0,T=0,D=0;c.sort(mx);for(let U=0,k=c.length;U<k;U++){let B=c[U],G=B.color,V=B.intensity,ee=B.distance,W=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Hi?W=B.shadow.map.texture:W=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=G.r*V,d+=G.g*V,u+=G.b*V;else if(B.isSunLight){let ce=e.get(B);if(ce.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let j=B.shadow,se=t.get(B);se.shadowIntensity=j.intensity,se.shadowBias=j.bias,se.shadowNormalBias=j.normalBias,se.shadowRadius=j.radius,se.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[x]=se,n.sunShadowMap[x]=W;let ye=j.getViewportCount();for(let De=0;De<ye;De++)n.sunShadowMatrix[v+De]=j.getMatrix(De),n.sunShadowCascade[v+De]=j._cascadeData[De];v+=ye,x++}n.sun[f]=ce,f++}else if(B.isDirectionalLight){let ce=e.get(B);if(ce.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let j=B.shadow,se=t.get(B);se.shadowIntensity=j.intensity,se.shadowBias=j.bias,se.shadowNormalBias=j.normalBias,se.shadowRadius=j.radius,se.shadowMapSize=j.mapSize,n.directionalShadow[g]=se,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=B.shadow.matrix,I++}n.directional[g]=ce,g++}else if(B.isSpotLight){let ce=e.get(B);ce.position.setFromMatrixPosition(B.matrixWorld),ce.color.copy(G).multiplyScalar(V),ce.distance=ee,ce.coneCos=Math.cos(B.angle),ce.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ce.decay=B.decay,n.spot[b]=ce;let j=B.shadow;if(B.map&&(n.spotLightMap[T]=B.map,T++,j.updateMatrices(B),B.castShadow&&D++),n.spotLightMatrix[b]=j.matrix,B.castShadow){let se=t.get(B);se.shadowIntensity=j.intensity,se.shadowBias=j.bias,se.shadowNormalBias=j.normalBias,se.shadowRadius=j.radius,se.shadowMapSize=j.mapSize,n.spotShadow[b]=se,n.spotShadowMap[b]=W,p++}b++}else if(B.isRectAreaLight){let ce=e.get(B);ce.color.copy(G).multiplyScalar(V),ce.halfWidth.set(B.width*.5,0,0),ce.halfHeight.set(0,B.height*.5,0),n.rectArea[_]=ce,_++}else if(B.isPointLight){let ce=e.get(B);if(ce.color.copy(B.color).multiplyScalar(B.intensity),ce.distance=B.distance,ce.decay=B.decay,B.castShadow){let j=B.shadow,se=t.get(B);se.shadowIntensity=j.intensity,se.shadowBias=j.bias,se.shadowNormalBias=j.normalBias,se.shadowRadius=j.radius,se.shadowMapSize=j.mapSize,se.shadowCameraNear=j.camera.near,se.shadowCameraFar=j.camera.far,n.pointShadow[m]=se,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=B.shadow.matrix,A++}n.point[m]=ce,m++}else if(B.isHemisphereLight){let ce=e.get(B);ce.skyColor.copy(B.color).multiplyScalar(V),ce.groundColor.copy(B.groundColor).multiplyScalar(V),n.hemi[E]=ce,E++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==b||C.rectAreaLength!==_||C.hemiLength!==E||C.numSunShadows!==x||C.numDirectionalShadows!==I||C.numPointShadows!==A||C.numSpotShadows!==p||C.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=b,n.rectArea.length=_,n.point.length=m,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=b,C.rectAreaLength=_,C.hemiLength=E,C.numSunShadows=x,C.numDirectionalShadows=I,C.numPointShadows=A,C.numSpotShadows=p,C.numSpotMaps=T,n.version=px++)}function l(c,h){let d=0,u=0,f=0,x=0,v=0,g=0,m=h.matrixWorldInverse;for(let b=0,_=c.length;b<_;b++){let E=c[b];if(E.isSunLight){let I=n.sun[d];I.direction.setFromMatrixPosition(E.matrixWorld),I.direction.transformDirection(m),d++}else if(E.isDirectionalLight){let I=n.directional[u];I.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),u++}else if(E.isSpotLight){let I=n.spot[x];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),x++}else if(E.isRectAreaLight){let I=n.rectArea[v];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),I.halfWidth.set(E.width*.5,0,0),I.halfHeight.set(0,E.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){let I=n.point[f];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let I=n.hemi[g];I.direction.setFromMatrixPosition(E.matrixWorld),I.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function ed(i){let e=new gx(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ed(i),e.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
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
}`,Sx=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],vx=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],td=new xt,ea=new z,Oc=new z;function Ax(i,e,t){let n=new Ui,s=new Ce,r=new Ce,a=new wt,o=new oo,l=new lo,c={},h=t.maxTextureSize,d={[Gi]:jt,[jt]:Gi,[Rn]:Rn},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Mx,fragmentShader:yx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ht;x.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new bt(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let m=this.type;this.render=function(A,p,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Zh&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rs);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(as),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=m!==this.type;B&&p.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=A.length;G<V;G++){let ee=A[G],W=ee.shadow;if(W===void 0){tt("WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ce=W.getFrameExtents();s.multiply(ce),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,W.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=j,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===zs){if(ee.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new An(s.x,s.y,{format:Hi,type:Hn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),W.map.texture.name=ee.name+".shadowMap",W.map.depthTexture=new Ei(s.x,s.y,Cn),W.map.depthTexture.name=ee.name+".shadowMapDepth",W.map.depthTexture.format=si,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Lt,W.map.depthTexture.magFilter=Lt}else ee.isPointLight?(W.map=new na(s.x),W.map.depthTexture=new br(s.x,Vn)):(W.map=new An(s.x,s.y),W.map.depthTexture=new Ei(s.x,s.y,Vn)),W.map.depthTexture.name=ee.name+".shadowMap",W.map.depthTexture.format=si,this.type===rs?(W.map.depthTexture.compareFunction=j?_c:bc,W.map.depthTexture.minFilter=hn,W.map.depthTexture.magFilter=hn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Lt,W.map.depthTexture.magFilter=Lt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let se=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();ee.isPointLight!==!0&&W.updateMatrices(ee,T);let ye=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let De=0;De<se;De++){let qe=W.getCamera(De);if(ee.isPointLight){let re=W.camera,Ee=W.matrix,Ue=ee.distance||re.far;Ue!==re.far&&(re.far=Ue,re.updateProjectionMatrix()),ea.setFromMatrixPosition(ee.matrixWorld),re.position.copy(ea),Oc.copy(re.position),Oc.add(Sx[De]),re.up.copy(vx[De]),re.lookAt(Oc),re.updateMatrixWorld(),Ee.makeTranslation(-ea.x,-ea.y,-ea.z),td.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),W._frustum.setFromProjectionMatrix(td,re.coordinateSystem,re.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,De),i.clear();else{De===0&&(i.setRenderTarget(W.map),i.clear());let re=W.getViewport(De);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),k.viewport(a)}n=W.getFrustum(De),E(p,T,qe,ee,ye,this.type)}W.isPointLightShadow!==!0&&this.type===zs&&b(W,T),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,C,U)};function b(A,p){let T=e.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new An(s.x,s.y,{format:Hi,type:Hn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(p,null,T,u,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(p,null,T,f,v,null)}function _(A,p,T,D){let C=null,U=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)C=U;else if(C=T.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let k=C.uuid,B=p.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let V=G[B];V===void 0&&(V=C.clone(),G[B]=V,p.addEventListener("dispose",I)),C=V}if(C.visible=p.visible,C.wireframe=p.wireframe,D===zs?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:d[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=T}return C}function E(A,p,T,D,C,U){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===zs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let G=e.update(A),V=A.material;if(Array.isArray(V)){let ee=G.groups;for(let W=0,ce=ee.length;W<ce;W++){let j=ee[W],se=V[j.materialIndex];if(se&&se.visible){let ye=_(A,se,D,U);A.onBeforeShadow(i,A,p,T,G,ye,j),i.renderBufferDirect(T,null,G,ye,A,j),A.onAfterShadow(i,A,p,T,G,ye,j)}}}else if(V.visible){let ee=_(A,V,D,U);A.onBeforeShadow(i,A,p,T,G,ee,null),i.renderBufferDirect(T,null,G,ee,A,null),A.onAfterShadow(i,A,p,T,G,ee,null)}}let B=A.children;for(let G=0,V=B.length;G<V;G++)E(B[G],p,T,D,C,U)}function I(A){A.target.removeEventListener("dispose",I);for(let T in c){let D=c[T],C=A.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function Tx(i,e){function t(){let P=!1,ie=new wt,fe=null,ve=new wt(0,0,0,0);return{setMask:function(be){fe!==be&&!P&&(i.colorMask(be,be,be,be),fe=be)},setLocked:function(be){P=be},setClear:function(be,Ie,Qe,me,rt){rt===!0&&(be*=me,Ie*=me,Qe*=me),ie.set(be,Ie,Qe,me),ve.equals(ie)===!1&&(i.clearColor(be,Ie,Qe,me),ve.copy(ie))},reset:function(){P=!1,fe=null,ve.set(-1,0,0,0)}}}function n(){let P=!1,ie=!1,fe=null,ve=null,be=null;return{setReversed:function(Ie){if(ie!==Ie){let Qe=e.get("EXT_clip_control");Ie?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),ie=Ie;let me=be;be=null,this.setClear(me)}},getReversed:function(){return ie},setTest:function(Ie){Ie?Te(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(Ie){fe!==Ie&&!P&&(i.depthMask(Ie),fe=Ie)},setFunc:function(Ie){if(ie&&(Ie=bu[Ie]),ve!==Ie){switch(Ie){case Fa:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=Ie}},setLocked:function(Ie){P=Ie},setClear:function(Ie){be!==Ie&&(be=Ie,ie&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){P=!1,fe=null,ve=null,be=null,ie=!1}}}function s(){let P=!1,ie=null,fe=null,ve=null,be=null,Ie=null,Qe=null,me=null,rt=null;return{setTest:function(Ye){P||(Ye?Te(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(Ye){ie!==Ye&&!P&&(i.stencilMask(Ye),ie=Ye)},setFunc:function(Ye,Ne,$e){(fe!==Ye||ve!==Ne||be!==$e)&&(i.stencilFunc(Ye,Ne,$e),fe=Ye,ve=Ne,be=$e)},setOp:function(Ye,Ne,$e){(Ie!==Ye||Qe!==Ne||me!==$e)&&(i.stencilOp(Ye,Ne,$e),Ie=Ye,Qe=Ne,me=$e)},setLocked:function(Ye){P=Ye},setClear:function(Ye){rt!==Ye&&(i.clearStencil(Ye),rt=Ye)},reset:function(){P=!1,ie=null,fe=null,ve=null,be=null,Ie=null,Qe=null,me=null,rt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],v=null,g=!1,m=null,b=null,_=null,E=null,I=null,A=null,p=null,T=new st(0,0,0),D=0,C=!1,U=null,k=null,B=null,G=null,V=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ce=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=ce>=1):j.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=ce>=2);let se=null,ye={},De=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),re=new wt().fromArray(De),Ee=new wt().fromArray(qe);function Ue(P,ie,fe,ve){let be=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(P,Ie),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<fe;Qe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(ie+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Ie}let ke={};ke[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(i.DEPTH_TEST),a.setFunc(Cs),Ae(!1),Ke(rc),Te(i.CULL_FACE),Me(as);function Te(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ge(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function yt(P,ie){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ie&&u[i.READ_FRAMEBUFFER]===ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ie),u[i.DRAW_FRAMEBUFFER]=ie,u[i.READ_FRAMEBUFFER]=ie,!0):u[P]===ie?!1:(i.bindFramebuffer(P,ie),u[P]=ie,!0)}function J(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Fe(P,ie){let fe=x,ve=!1;if(P){fe=f.get(ie),fe===void 0&&(fe=[],f.set(ie,fe));let be=P.textures;if(fe.length!==be.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,Qe=be.length;Ie<Qe;Ie++)fe[Ie]=i.COLOR_ATTACHMENT0+Ie;fe.length=be.length,ve=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ve=!0);ve&&i.drawBuffers(fe)}function Q(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let q={[os]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Qh]:i.FUNC_REVERSE_SUBTRACT};q[Xh]=i.MIN,q[Kh]=i.MAX;let de={[jh]:i.ZERO,[$h]:i.ONE,[eu]:i.SRC_COLOR,[cc]:i.SRC_ALPHA,[au]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[nu]:i.DST_ALPHA,[tu]:i.ONE_MINUS_SRC_COLOR,[hc]:i.ONE_MINUS_SRC_ALPHA,[ru]:i.ONE_MINUS_DST_COLOR,[iu]:i.ONE_MINUS_DST_ALPHA,[ou]:i.CONSTANT_COLOR,[lu]:i.ONE_MINUS_CONSTANT_COLOR,[cu]:i.CONSTANT_ALPHA,[hu]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(P,ie,fe,ve,be,Ie,Qe,me,rt,Ye){if(P===as){g===!0&&(Ge(i.BLEND),g=!1);return}if(g===!1&&(Te(i.BLEND),g=!0),P!==Jh){if(P!==m||Ye!==C){if((b!==os||I!==os)&&(i.blendEquation(i.FUNC_ADD),b=os,I=os),Ye)switch(P){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ac:i.blendFunc(i.ONE,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",P);break}else switch(P){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ac:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oc:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",P);break}_=null,E=null,A=null,p=null,T.set(0,0,0),D=0,m=P,C=Ye}return}be=be||ie,Ie=Ie||fe,Qe=Qe||ve,(ie!==b||be!==I)&&(i.blendEquationSeparate(q[ie],q[be]),b=ie,I=be),(fe!==_||ve!==E||Ie!==A||Qe!==p)&&(i.blendFuncSeparate(de[fe],de[ve],de[Ie],de[Qe]),_=fe,E=ve,A=Ie,p=Qe),(me.equals(T)===!1||rt!==D)&&(i.blendColor(me.r,me.g,me.b,rt),T.copy(me),D=rt),m=P,C=!1}function _e(P,ie){P.side===Rn?Ge(i.CULL_FACE):Te(i.CULL_FACE);let fe=P.side===jt;ie&&(fe=!fe),Ae(fe),P.blending===ks&&P.transparent===!1?Me(as):Me(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ve=P.stencilWrite;o.setTest(ve),ve&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ze(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function Ke(P){P!==Wh?(Te(i.CULL_FACE),P!==k&&(P===rc?i.cullFace(i.BACK):P===Yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),k=P}function Ve(P){P!==B&&(W&&i.lineWidth(P),B=P)}function Ze(P,ie,fe){P?(Te(i.POLYGON_OFFSET_FILL),(G!==ie||V!==fe)&&(G=ie,V=fe,a.getReversed()&&(ie=-ie,fe=-fe),i.polygonOffset(ie,fe))):Ge(i.POLYGON_OFFSET_FILL)}function Xe(P){P?Te(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function lt(P){P===void 0&&(P=i.TEXTURE0+ee-1),se!==P&&(i.activeTexture(P),se=P)}function F(P,ie,fe){fe===void 0&&(se===null?fe=i.TEXTURE0+ee-1:fe=se);let ve=ye[fe];ve===void 0&&(ve={type:void 0,texture:void 0},ye[fe]=ve),(ve.type!==P||ve.texture!==ie)&&(se!==fe&&(i.activeTexture(fe),se=fe),i.bindTexture(P,ie||ke[P]),ve.type=P,ve.texture=ie)}function L(){let P=ye[se];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function Y(){try{i.texSubImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function We(){try{i.texSubImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function he(){try{i.compressedTexSubImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function w(){try{i.texStorage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function y(){try{i.texStorage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function O(){try{i.texImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function le(){try{i.texImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function X(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function ae(P,ie){d[P]!==ie&&(i.pixelStorei(P,ie),d[P]=ie)}function ue(P){re.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),re.copy(P))}function $(P){Ee.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Ee.copy(P))}function ne(P,ie){let fe=c.get(ie);fe===void 0&&(fe=new WeakMap,c.set(ie,fe));let ve=fe.get(P);ve===void 0&&(ve=i.getUniformBlockIndex(ie,P.name),i.uniformBlockBinding(ie,ve,ve),fe.set(P,ve))}function xe(P,ie,fe){let be=c.get(ie).get(P);l[be]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,fe),l[be]=fe)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},se=null,ye={},u={},l={},f=new WeakMap,x=[],v=null,g=!1,m=null,b=null,_=null,E=null,I=null,A=null,p=null,T=new st(0,0,0),D=0,C=!1,U=null,k=null,B=null,G=null,V=null,re.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:Ge,bindFramebuffer:yt,getBoundFramebuffer:J,drawBuffers:Fe,useProgram:Q,setBlending:Me,setMaterial:_e,setFlipSided:Ae,setCullFace:Ke,setLineWidth:Ve,setPolygonOffset:Ze,setScissorTest:Xe,activeTexture:lt,bindTexture:F,unbindTexture:L,compressedTexImage2D:pe,compressedTexImage3D:we,texImage2D:O,texImage3D:le,pixelStorei:ae,getParameter:X,updateUBOMapping:ne,uniformBlockBinding:xe,texStorage2D:w,texStorage3D:y,texSubImage2D:Y,texSubImage3D:We,compressedTexSubImage2D:he,compressedTexSubImage3D:Se,scissor:ue,viewport:$,reset:Re}}function Ex(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,v=new FinalizationRegistry(w=>x.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return g?new OffscreenCanvas(w,y):gr("canvas")}function b(w,y,O){let le=1,X=Se(w);if((X.width>O||X.height>O)&&(le=O/Math.max(X.width,X.height)),le<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ae=Math.floor(le*X.width),ue=Math.floor(le*X.height);u===void 0&&(u=m(ae,ue));let $=y?m(ae,ue):u;return $.width=ae,$.height=ue,$.getContext("2d").drawImage(w,0,0,ae,ue),tt("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+ae+"x"+ue+")."),$}else return"data"in w&&tt("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),w;return w}function _(w){return w.type===Cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function E(w){i.generateMipmap(w)}function I(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,y,O,le,X,ae=!1){if(w!==null){if(i[w]!==void 0)return i[w];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ue;le&&(ue=e.get("EXT_texture_norm16"),ue||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8),O===i.UNSIGNED_SHORT&&ue&&($=ue.R16_EXT),O===i.SHORT&&ue&&($=ue.R16_SNORM_EXT)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),y===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8),O===i.UNSIGNED_SHORT&&ue&&($=ue.RG16_EXT),O===i.SHORT&&ue&&($=ue.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),y===i.RGB&&(O===i.UNSIGNED_SHORT&&ue&&($=ue.RGB16_EXT),O===i.SHORT&&ue&&($=ue.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),y===i.RGBA){let ne=ae?mr:mt.getTransfer(X);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=ne===Tt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ue&&($=ue.RGBA16_EXT),O===i.SHORT&&ue&&($=ue.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function p(w,y){let O;return w?y===null||y===Vn||y===ls?O=i.DEPTH24_STENCIL8:y===Cn?O=i.DEPTH32F_STENCIL8:y===Gs&&(O=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Vn||y===ls?O=i.DEPTH_COMPONENT24:y===Cn?O=i.DEPTH_COMPONENT32F:y===Gs&&(O=i.DEPTH_COMPONENT16),O}function T(w,y){return _(w)===!0||w.isFramebufferTexture&&w.minFilter!==Lt&&w.minFilter!==hn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function D(w){let y=new WeakRef(w);n.get(w).__ref=y,x.add(y),v.register(w,y,y)}function C(w){let y=n.get(w).__ref;y!==void 0&&(x.delete(y),v.unregister(y))}function U(w){B(w.target)}function k(w){G(w.target)}function B(w){w.removeEventListener("dispose",U),C(w),ee(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function G(w){w.removeEventListener("dispose",k),C(w),ce(w)}function V(){for(let w of x){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?G(y):B(y))}x.clear(),d.clear()}function ee(w){let y=n.get(w);if(y.__webglInit===void 0)return;let O=w.source,le=f.get(O);if(le){let X=le[y.__cacheKey];X.usedTimes--,X.usedTimes===0&&W(w),Object.keys(le).length===0&&f.delete(O)}n.remove(w)}function W(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let O=w.source,le=f.get(O);delete le[y.__cacheKey],a.memory.textures--}function ce(w){let y=n.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let O=w.depthTexture;if(O&&O.renderTarget===w&&B(O),w.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(y.__webglFramebuffer[X]))for(let ae=0;ae<y.__webglFramebuffer[X].length;ae++)i.deleteFramebuffer(y.__webglFramebuffer[X][ae]);else i.deleteFramebuffer(y.__webglFramebuffer[X]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[X])}else{if(Array.isArray(y.__webglFramebuffer))for(let X=0;X<y.__webglFramebuffer.length;X++)i.deleteFramebuffer(y.__webglFramebuffer[X]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let X=0;X<y.__webglColorRenderbuffer.length;X++)y.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[X]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let le=w.textures;for(let X=0,ae=le.length;X<ae;X++){let ue=n.get(le[X]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(le[X])}n.remove(w)}let j=0;function se(){j=0}function ye(){return j}function De(w){j=w}function qe(){let w=j;return w>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,w}function re(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function Ee(w,y){let O=n.get(w);if(w.isVideoTexture&&We(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let le=w.image;if(le===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(O,w,y);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function Ue(w,y){let O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){Me(O,w,y);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function ke(w,y){let O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){Me(O,w,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function Te(w,y){let O=n.get(w);if(w.version>0&&O.__version!==w.version){_e(O,w,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let Ge={[$i]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},yt={[Lt]:i.NEAREST,[vo]:i.NEAREST_MIPMAP_NEAREST,[yc]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[fu]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},J={[xu]:i.NEVER,[Rc]:i.ALWAYS,[Mu]:i.LESS,[bc]:i.LEQUAL,[yu]:i.EQUAL,[_c]:i.GEQUAL,[Su]:i.GREATER,[vu]:i.NOTEQUAL};function Fe(w,y){let O=y.magFilter,le=y.minFilter;if(y.type===Cn&&y.format!==si&&y.format!==oi&&e.has("OES_texture_float_linear")===!1&&((O!==Lt||le!==Lt&&le!==vo)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Lt,le=le!==Lt&&le!==hn&&y.mipmaps.length>0?vo:Lt),i.texParameteri(w,i.TEXTURE_WRAP_S,Ge[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ge[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ge[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,yt[O]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,yt[le]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,J[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Lt||y.minFilter!==yc&&y.minFilter!==bi||y.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Q(w,y){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",U),D(y));let le=y.source,X=f.get(le);X===void 0&&(X={},f.set(le,X));let ae=re(y);if(ae!==w.__cacheKey){X[ae]===void 0&&(X[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),X[ae].usedTimes++;let ue=X[w.__cacheKey];ue!==void 0&&(X[w.__cacheKey].usedTimes--,ue.usedTimes===0&&W(y)),w.__cacheKey=ae,w.__webglTexture=X[ae].texture}return O}function q(w,y,O){return Math.floor(Math.floor(w/O)/y)}function de(w,y,O,le){let ae=w.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,O,le,y.data);else{ae.sort((Re,P)=>Re.start-P.start);let ue=0;for(let Re=1;Re<ae.length;Re++){let P=ae[ue],ie=ae[Re],fe=P.start+P.count,ve=q(ie.start,y.width,4),be=q(P.start,y.width,4);ie.start<=fe+1&&ve===be&&q(ie.start+ie.count-1,y.width,4)===ve?P.count=Math.max(P.count,ie.start+ie.count-P.start):(++ue,ae[ue]=ie)}ae.length=ue+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Re=0,P=ae.length;Re<P;Re++){let ie=ae[Re],fe=Math.floor(ie.start/4),ve=Math.ceil(ie.count/4),be=fe%y.width,Ie=Math.floor(fe/y.width),Qe=ve,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,be,Ie,Qe,me,O,le,y.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function Me(w,y,O){let le=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(le=i.TEXTURE_3D);let X=Q(w,y),ae=y.source;t.bindTexture(le,w.__webglTexture,i.TEXTURE0+O);let ue=n.get(ae);if(ae.version!==ue.__version||X===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let me=mt.getPrimaries(mt.workingColorSpace),rt=y.colorSpace===_i?null:mt.getPrimaries(y.colorSpace),Ye=y.colorSpace===_i||me===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ne=b(y.image,!1,s.maxTextureSize);ne=he(y,ne);let xe=r.convert(y.format,y.colorSpace),Re=r.convert(y.type),P=A(y.internalFormat,xe,Re,y.normalized,y.colorSpace,y.isVideoTexture);Fe(le,y);let ie,fe=y.mipmaps,ve=y.isVideoTexture!==!0,be=ue.__version===void 0||X===!0,Ie=ae.dataReady,Qe=T(y,ne);if(y.isDepthTexture)P=p(y.format===oi,y.type),be&&(ve?t.texStorage2D(i.TEXTURE_2D,1,P,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,P,ne.width,ne.height,0,xe,Re,null));else if(y.isDataTexture)if(fe.length>0){ve&&be&&t.texStorage2D(i.TEXTURE_2D,Qe,P,fe[0].width,fe[0].height);for(let me=0,rt=fe.length;me<rt;me++)ie=fe[me],ve?Ie&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,xe,Re,ie.data):t.texImage2D(i.TEXTURE_2D,me,P,ie.width,ie.height,0,xe,Re,ie.data);y.generateMipmaps=!1}else ve?(be&&t.texStorage2D(i.TEXTURE_2D,Qe,P,ne.width,ne.height),Ie&&de(y,ne,xe,Re)):t.texImage2D(i.TEXTURE_2D,0,P,ne.width,ne.height,0,xe,Re,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ve&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,P,fe[0].width,fe[0].height,ne.depth);for(let me=0,rt=fe.length;me<rt;me++)if(ie=fe[me],y.format!==Wn)if(xe!==null)if(ve){if(Ie)if(y.layerUpdates.size>0){let Ye=Uc(ie.width,ie.height,y.format,y.type);for(let Ne of y.layerUpdates){let $e=ie.data.subarray(Ne*Ye/ie.data.BYTES_PER_ELEMENT,(Ne+1)*Ye/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ne,ie.width,ie.height,1,xe,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,ne.depth,xe,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,P,ie.width,ie.height,ne.depth,0,ie.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,ne.depth,xe,Re,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,P,ie.width,ie.height,ne.depth,0,xe,Re,ie.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ve&&be&&t.texStorage2D(i.TEXTURE_2D,Qe,P,fe[0].width,fe[0].height);for(let me=0,rt=fe.length;me<rt;me++)ie=fe[me],y.format!==Wn?xe!==null?ve?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,xe,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,me,P,ie.width,ie.height,0,ie.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ie&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,xe,Re,ie.data):t.texImage2D(i.TEXTURE_2D,me,P,ie.width,ie.height,0,xe,Re,ie.data)}else if(y.isDataArrayTexture)if(ve){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,P,ne.width,ne.height,ne.depth),Ie)if(y.layerUpdates.size>0){let me=Uc(ne.width,ne.height,y.format,y.type);for(let rt of y.layerUpdates){let Ye=ne.data.subarray(rt*me/ne.data.BYTES_PER_ELEMENT,(rt+1)*me/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ne.width,ne.height,1,xe,Re,Ye)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,xe,Re,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,ne.width,ne.height,ne.depth,0,xe,Re,ne.data);else if(y.isData3DTexture)ve?(be&&t.texStorage3D(i.TEXTURE_3D,Qe,P,ne.width,ne.height,ne.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,xe,Re,ne.data)):t.texImage3D(i.TEXTURE_3D,0,P,ne.width,ne.height,ne.depth,0,xe,Re,ne.data);else if(y.isFramebufferTexture){if(be)if(ve)t.texStorage2D(i.TEXTURE_2D,Qe,P,ne.width,ne.height);else{let me=ne.width,rt=ne.height;for(let Ye=0;Ye<Qe;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,P,me,rt,0,xe,Re,null),me>>=1,rt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==me){me.appendChild(ne),d.add(y),me.onpaint=$e=>{let Rt=$e.changedElements;for(let cn of d)Rt.includes(cn.image)&&(cn.needsUpdate=!0)},me.requestPaint();return}let rt;try{rt=me.getElementImageDefaultSize(ne)}catch($e){if($e.name!=="InvalidStateError")throw $e;me.requestPaint();return}let Ye=Math.ceil(rt.width),Ne=Math.ceil(rt.height);if(Ye===0||Ne===0)return;(be||w.__width!==Ye||w.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ye,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Ye,w.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ne,{width:Ye,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ve&&be){let me=Se(fe[0]);t.texStorage2D(i.TEXTURE_2D,Qe,P,me.width,me.height)}for(let me=0,rt=fe.length;me<rt;me++)ie=fe[me],ve?Ie&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,xe,Re,ie):t.texImage2D(i.TEXTURE_2D,me,P,xe,Re,ie);y.generateMipmaps=!1}else if(ve){if(be){let me=Se(ne);t.texStorage2D(i.TEXTURE_2D,Qe,P,me.width,me.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Re,ne)}else t.texImage2D(i.TEXTURE_2D,0,P,xe,Re,ne);_(y)&&y.mipmapsAutoUpdate===!0&&E(le),ue.__version=ae.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function _e(w,y,O){if(y.image.length!==6)return;let le=Q(w,y),X=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);let ae=n.get(X);if(X.version!==ae.__version||le===!0){t.activeTexture(i.TEXTURE0+O);let ue=mt.getPrimaries(mt.workingColorSpace),$=y.colorSpace===_i?null:mt.getPrimaries(y.colorSpace),ne=y.colorSpace===_i||ue===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let xe=y.isCompressedTexture||y.image[0].isCompressedTexture,Re=y.image[0]&&y.image[0].isDataTexture,P=[];for(let Ne=0;Ne<6;Ne++)!xe&&!Re?P[Ne]=b(y.image[Ne],!0,s.maxCubemapSize):P[Ne]=Re?y.image[Ne].image:y.image[Ne],P[Ne]=he(y,P[Ne]);let ie=P[0],fe=r.convert(y.format,y.colorSpace),ve=r.convert(y.type),be=A(y.internalFormat,fe,ve,y.normalized,y.colorSpace),Ie=y.isVideoTexture!==!0,Qe=ae.__version===void 0||le===!0,me=X.dataReady,rt=T(y,ie);Fe(i.TEXTURE_CUBE_MAP,y);let Ye;if(y.isDepthTexture){if(be=p(y.format===oi,y.type),Qe)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,ie.width,ie.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,be,ie.width,ie.height,0,fe,ve,null)}else if(xe){Ie&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,be,ie.width,ie.height);for(let Ne=0;Ne<6;Ne++){Ye=P[Ne].mipmaps;for(let $e=0;$e<Ye.length;$e++){let Rt=Ye[$e];y.format!==Wn?fe!==null?Ie?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,$e,0,0,Rt.width,Rt.height,fe,Rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,$e,be,Rt.width,Rt.height,0,Rt.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,$e,0,0,Rt.width,Rt.height,fe,ve,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,$e,be,Rt.width,Rt.height,0,fe,ve,Rt.data)}}}else{if(Ye=y.mipmaps,Ie&&Qe){Ye.length>0&&rt++;let Ne=Se(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,be,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Re){Ie?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,P[Ne].width,P[Ne].height,fe,ve,P[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,be,P[Ne].width,P[Ne].height,0,fe,ve,P[Ne].data);for(let $e=0;$e<Ye.length;$e++){let cn=Ye[$e].image[Ne].image;Ie?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,$e+1,0,0,cn.width,cn.height,fe,ve,cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,$e+1,be,cn.width,cn.height,0,fe,ve,cn.data)}}else{Ie?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,fe,ve,P[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,be,fe,ve,P[Ne]);for(let $e=0;$e<Ye.length;$e++){let Rt=Ye[$e];Ie?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,$e+1,0,0,fe,ve,Rt.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,$e+1,be,fe,ve,Rt.image[Ne])}}}_(y)&&y.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ae.__version=X.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Ae(w,y,O,le,X,ae){let ue=r.convert(O.format,O.colorSpace),$=r.convert(O.type),ne=A(O.internalFormat,ue,$,O.normalized,O.colorSpace),xe=n.get(y),Re=n.get(O);if(Re.__renderTarget=y,!xe.__hasExternalTextures){let P=Math.max(1,y.width>>ae),ie=Math.max(1,y.height>>ae);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,ae,ne,P,ie,y.depth,0,ue,$,null):t.texImage2D(X,ae,ne,P,ie,0,ue,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Y(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,X,Re.__webglTexture,0,we(y)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,X,Re.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(w,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){let le=y.depthTexture,X=le&&le.isDepthTexture?le.type:null,ae=p(y.stencilBuffer,X),ue=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(y),ae,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(y),ae,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ae,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,w)}else{let le=y.textures;for(let X=0;X<le.length;X++){let ae=le[X],ue=r.convert(ae.format,ae.colorSpace),$=r.convert(ae.type),ne=A(ae.internalFormat,ue,$,ae.normalized,ae.colorSpace);Y(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(y),ne,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(y),ne,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ne,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(w,y,O){let le=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(y.depthTexture);X.__renderTarget=y;let ae=le?y.depthTexture.image[0]:y.depthTexture.image;(!X.__webglTexture||ae.width!==y.width||ae.height!==y.height)&&(ae.width=y.width,ae.height=y.height,y.depthTexture.needsUpdate=!0),le?Te(y.depthTexture,0):Ee(y.depthTexture,0);let ue=X.__webglTexture,$=we(y),ne=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,xe=y.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===si)Y(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ne,ue,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ne,ue,0);else if(y.depthTexture.format===oi)Y(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ne,ue,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ne,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(w){let y=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let le=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),le){let X=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,le.removeEventListener("dispose",X)};le.addEventListener("dispose",X),y.__depthDisposeCallback=X}y.__boundDepthTexture=le}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let le=0;le<6;le++)Ve(y.__webglFramebuffer[le],w,le);else w.texture.mipmaps.length>0?Ve(y.__webglFramebuffer[0],w,0):Ve(y.__webglFramebuffer,w,0);else if(O){y.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[le]),y.__webglDepthbuffer[le]===void 0)y.__webglDepthbuffer[le]=i.createRenderbuffer(),Ke(y.__webglDepthbuffer[le],w,!1);else{let X=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,ae)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ke(y.__webglDepthbuffer,w,!1);else{let X=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(w,y,O){let le=n.get(w);y!==void 0&&Ae(le.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ze(w)}function lt(w){let y=w.texture,O=n.get(w),le=n.get(y);w.addEventListener("dispose",k),D(w);let X=w.textures,ae=w.isWebGLCubeRenderTarget===!0,ue=X.length>1;if(ue||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=y.version,a.memory.textures++),ae){O.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps.length>0){O.__webglFramebuffer[$]=[];for(let ne=0;ne<y.mipmaps.length;ne++)O.__webglFramebuffer[$][ne]=i.createFramebuffer()}else O.__webglFramebuffer[$]=i.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)O.__webglFramebuffer[$]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ue)for(let $=0,ne=X.length;$<ne;$++){let xe=n.get(X[$]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Y(w)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let $=0;$<X.length;$++){let ne=X[$];O.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[$]);let xe=r.convert(ne.format,ne.colorSpace),Re=r.convert(ne.type),P=A(ne.internalFormat,xe,Re,ne.normalized,ne.colorSpace,w.isXRRenderTarget===!0),ie=we(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,P,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,O.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps.length>0)for(let ne=0;ne<y.mipmaps.length;ne++)Ae(O.__webglFramebuffer[$][ne],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ne);else Ae(O.__webglFramebuffer[$],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);_(y)?E(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let $=0,ne=X.length;$<ne;$++){let xe=X[$],Re=n.get(xe),P=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Re.__webglTexture),Fe(P,xe),Ae(O.__webglFramebuffer,w,xe,i.COLOR_ATTACHMENT0+$,P,0),_(xe)&&E(P)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,le.__webglTexture),Fe($,y),y.mipmaps.length>0)for(let ne=0;ne<y.mipmaps.length;ne++)Ae(O.__webglFramebuffer[ne],w,y,i.COLOR_ATTACHMENT0,$,ne);else Ae(O.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,$,0);_(y)?E($):y.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ze(w)}function F(w){let y=w.textures;for(let O=0,le=y.length;O<le;O++){let X=y[O];if(_(X)&&X.mipmapsAutoUpdate===!0){let ae=I(w),ue=n.get(X).__webglTexture;t.bindTexture(ae,ue),E(ae),t.unbindTexture()}}}let L=[];function pe(w){if(w.samples>0){if(Y(w)===!1){let y=w.textures,O=w.width,le=w.height,X=i.COLOR_BUFFER_BIT,ae=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(w),$=y.length>1;if($)for(let xe=0;xe<y.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let xe=0;xe<y.length;xe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[xe]);let Re=n.get(y[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,O,le,0,0,O,le,X,i.NEAREST),l===!0&&(L.length=0,L.push(i.COLOR_ATTACHMENT0+xe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&L.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let xe=0;xe<y.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[xe]);let Re=n.get(y[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function we(w){return Math.min(s.maxSamples,w.samples)}function Y(w){let y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function We(w){let y=a.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function he(w,y){let O=w.colorSpace,le=w.format,X=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==pr&&O!==_i&&(mt.getTransfer(O)===Tt?(le!==Wn||X!==xn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",O)),y}function Se(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=se,this.getTextureUnits=ye,this.setTextureUnits=De,this.setTexture2D=Ee,this.setTexture2DArray=Ue,this.setTexture3D=ke,this.setTextureCube=Te,this.rebindTextures=Xe,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Y,this.dispose=V}function wx(i,e){function t(n,s=_i){let r,a=mt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===To)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sc)return i.BYTE;if(n===vc)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Ao)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===wc)return i.RGB;if(n===Wn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===Ro)return i.RGBA_INTEGER;if(n===qr||n===Qr||n===Xr||n===Kr)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Io||n===Po||n===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Lo||n===Bo||n===Uo||n===Fo||n===jr||n===Oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Lo)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uo)return r.COMPRESSED_R11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===Oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zo||n===ko||n===Go||n===Vo||n===Ho||n===Wo||n===Yo||n===Zo||n===Jo||n===qo||n===Qo||n===Xo||n===Ko||n===jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ko)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ho)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===el||n===tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===$r||n===sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_x=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:bx,fragmentShader:_x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null,v=typeof XRWebGLBinding<"u",g=new Zc,m={},b=t.getContextAttributes(),_=null,E=null,I=[],A=[],p=new Ce,T=null,D=null,C=new sn;C.viewport=new wt;let U=new sn;U.viewport=new wt;let k=[C,U],B=new So,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Ee=I[re];return Ee===void 0&&(Ee=new Ns,I[re]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(re){let Ee=I[re];return Ee===void 0&&(Ee=new Ns,I[re]=Ee),Ee.getGripSpace()},this.getHand=function(re){let Ee=I[re];return Ee===void 0&&(Ee=new Ns,I[re]=Ee),Ee.getHandSpace()};function ee(re){let Ee=A.indexOf(re.inputSource);if(Ee===-1)return;let Ue=I[Ee];Ue!==void 0&&(Ue.update(re.inputSource,re.frame,c||a),Ue.dispatchEvent({type:re.type,data:re.inputSource}))}function W(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ce);for(let re=0;re<I.length;re++){let Ee=A[re];Ee!==null&&(A[re]=null,I[re].disconnect(Ee))}G=null,V=null,g.reset();for(let re in m)delete m[re];if(e.setRenderTarget(_),f=null,u=null,d=null,s=null,E=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(p.width,p.height,!1),D!==null){let re=D.camera;re.fov=D.fov,re.zoom=D.zoom,re.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ce),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,ke=null,Te=null;b.depth&&(Te=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=b.stencil?oi:si,ke=b.stencil?ls:Vn);let Ge={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new An(u.textureWidth,u.textureHeight,{format:Wn,type:xn,depthTexture:new Ei(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new An(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(re){for(let Ee=0;Ee<re.removed.length;Ee++){let Ue=re.removed[Ee],ke=A.indexOf(Ue);ke>=0&&(A[ke]=null,I[ke].disconnect(Ue))}for(let Ee=0;Ee<re.added.length;Ee++){let Ue=re.added[Ee],ke=A.indexOf(Ue);if(ke===-1){for(let Ge=0;Ge<I.length;Ge++)if(Ge>=A.length){A.push(Ue),ke=Ge;break}else if(A[Ge]===null){A[Ge]=Ue,ke=Ge;break}if(ke===-1)break}let Te=I[ke];Te&&Te.connect(Ue)}}function j(re,Ee){Ee===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Ee.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Ee=re.near,Ue=re.far;g.texture!==null&&(g.depthNear>0&&(Ee=g.depthNear),g.depthFar>0&&(Ue=g.depthFar)),B.near=U.near=C.near=Ee,B.far=U.far=C.far=Ue,(G!==B.near||V!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),G=B.near,V=B.far),B.layers.mask=re.layers.mask|6,C.layers.mask=B.layers.mask&-5,U.layers.mask=B.layers.mask&-3;let ke=re.parent,Te=B.cameras;j(B,ke);for(let Ge=0;Ge<Te.length;Ge++)j(Te[Ge],ke);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&re.isPerspectiveCamera&&(D={camera:re,fov:re.fov,zoom:re.zoom}),se(re,B,ke)};function se(re,Ee,Ue){Ue===null?re.matrix.copy(Ee.matrixWorld):(re.matrix.copy(Ue.matrixWorld),re.matrix.invert(),re.matrix.multiply(Ee.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Ee.projectionMatrix),re.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Za*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(re){l=re,u!==null&&(u.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(re){return m[re]};let ye=null;function De(re,Ee){if(h=Ee.getViewerPose(c||a),x=Ee,h!==null){let Ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let ke=!1;Ue.length!==B.cameras.length&&(B.cameras.length=0,ke=!0);for(let J=0;J<Ue.length;J++){let Fe=Ue[J],Q=null;if(f!==null)Q=f.getViewport(Fe);else{let de=d.getViewSubImage(u,Fe);Q=de.viewport,J===0&&(e.setRenderTargetTextures(E,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(E))}let q=k[J];q===void 0&&(q=new sn,q.layers.enable(J),q.viewport=new wt,k[J]=q),q.matrix.fromArray(Fe.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Fe.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(Q.x,Q.y,Q.width,Q.height),J===0&&(B.matrix.copy(q.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ke===!0&&B.cameras.push(q)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let J=d.getDepthInformation(Ue[0]);J&&J.isValid&&J.texture&&g.init(J,s.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let J=0;J<Ue.length;J++){let Fe=Ue[J].camera;if(Fe){let Q=m[Fe];Q||(Q=new _r,m[Fe]=Q);let q=d.getCameraImage(Fe);Q.sourceTexture=q}}}}for(let Ue=0;Ue<I.length;Ue++){let ke=A[Ue],Te=I[Ue];ke!==null&&Te!==void 0&&Te.update(ke,Ee,c||a)}ye&&ye(re,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),x=null}let qe=new nd;qe.setAnimationLoop(De),this.setAnimationLoop=function(re){ye=re},this.dispose=function(){}}},Rx=new xt,dd=new at;dd.set(-1,0,0,0,1,0,0,0,1);function Cx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Nc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,_,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),_=b.envMap,E=b.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(E)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(dd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ix(i,e,t,n){let s={},r={};function a(b,_){let E=_.program;n.uniformBlockBinding(b,E,s[b.id])}function o(b,_){let E=s[b.id];E===void 0&&(x(b),E=l(b),s[b.id]=E,b.addEventListener("dispose",g));let I=_.program;n.updateUBOMapping(b,I);let A=e.render.frame;r[b.id]!==A&&(c(b),r[b.id]=A)}function l(b){let _=i.createBuffer(),E=b.__size,I=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,I),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(b){let _=s[b.id],E=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,p=E.length;A<p;A++){let T=E[A];if(Array.isArray(T))for(let D=0,C=T.length;D<C;D++)h(T[D],A,D,I);else h(T,A,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,_,E,I){if(u(b,_,E,I)===!0){let A=b.__offset,p=b.value;if(Array.isArray(p)){let T=0;for(let D=0;D<p.length;D++){let C=p[D],U=v(C,!0);d(C,b.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,b.__data)}}function d(b,_,E){typeof b=="number"||typeof b=="boolean"?_[E]=b:b.isMatrix3?(_[E]=b.elements[0],_[E+1]=b.elements[1],_[E+2]=b.elements[2],_[E+3]=0,_[E+4]=b.elements[3],_[E+5]=b.elements[4],_[E+6]=b.elements[5],_[E+7]=0,_[E+8]=b.elements[6],_[E+9]=b.elements[7],_[E+10]=b.elements[8],_[E+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-E),E):b.toArray(_,E)}function u(b,_,E,I){let A=b.value,p=_+"_"+E;if(Array.isArray(A)){I[p]===void 0&&(I[p]=[]);let T=I[p],D=!1;for(let C=0;C<A.length;C++)f(A[C],T,C)===!0&&(D=!0);return D}return f(A,I,p)}function f(b,_,E){if(_[E]===void 0)return typeof b=="number"||typeof b=="boolean"?_[E]=b:ArrayBuffer.isView(b)?_[E]=b.slice():_[E]=b.clone(),!0;{let I=_[E];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return _[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(I.equals(b)===!1)return I.copy(b),!0}}return!1}function x(b){let _=b.uniforms,E=0,I=16;for(let p=0,T=_.length;p<T;p++){let D=Array.isArray(_[p])?_[p]:[_[p]];for(let C=0,U=D.length;C<U;C++){let k=D[C],B=Array.isArray(k.value)?k.value:[k.value],G=Array.isArray(_[p])||Array.isArray(k.value),V=E;for(let W=0,ce=B.length;W<ce;W++){let j=B[W],se=v(j,G),ye=E%I,De=ye%se.boundary,qe=ye+De;E+=De,qe!==0&&I-qe<se.storage&&(E+=I-qe),W===0&&(V=E),E+=se.storage}let ee=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new ee((E-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}let A=E%I;return A>0&&(E+=I-A),b.__size=E,b.__cache={},this}function v(b,_){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(b){let _=b.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var Px=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function Dx(){return li===null&&(li=new Tr(Px,16,16,Hi,Hn),li.name="DFG_LUT",li.minFilter=hn,li.magFilter=hn,li.wrapS=ni,li.wrapT=ni,li.generateMipmaps=!1,li.needsUpdate=!0),li}var ul=class{constructor(e={}){let{canvas:t=Tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=xn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=f,g=new Set([Ro,_o,bo]),m=new Set([xn,Vn,Gs,ls,To,Eo]),b=new Uint32Array(4),_=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,A=null,p=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,k=null,B=null,G=null,V=null;this._outputColorSpace=Vt;let ee=0,W=0,ce=null,j=-1,se=null,ye=new wt,De=new wt,qe=null,re=new st(0),Ee=0,Ue=t.width,ke=t.height,Te=1,Ge=null,yt=null,J=new wt(0,0,Ue,ke),Fe=new wt(0,0,Ue,ke),Q=!1,q=new Ui,de=new Xa,Me=!1,_e=!1,Ae=new xt,Ke=new z,Ve=new wt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function lt(){return ce===null?Te:1}let F=n;function L(S,N){return t.getContext(S,N)}let pe,we,Y,We,he,Se,w,y,O,le,X,ae,ue,$,ne,xe,Re,P,ie,fe,ve,be,Ie;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),F===null){let N="webgl2";if(F=L(N,S),F===null)throw L(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(S){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),nt("WebGLRenderer: "+S.message),S}function Qe(){pe=new Hg(F),pe.init(),ve=new wx(F,pe),we=new Dg(F,pe,e,ve),Y=new Tx(F,pe),we.reversedDepthBuffer&&u&&Y.buffers.depth.setReversed(!0),B=F.createFramebuffer(),G=F.createFramebuffer(),V=F.createFramebuffer(),We=new Zg(F),he=new cx,Se=new Ex(F,pe,Y,he,we,ve,We),w=new Vg(C),y=new Yf(F),be=new Ig(F,y),O=new Wg(F,y,We,be),le=new qg(F,O,y,be,We),P=new Jg(F,we,Se),ne=new Ng(he),X=new lx(C,w,pe,we,be,ne),ae=new Cx(C,he),ue=new ux,$=new xx(pe),Re=new Cg(C,w,Y,le,x,l),xe=new Ax(C,le,we),Ie=new Ix(F,We,we,Y),ie=new Pg(F,pe,We),fe=new Yg(F,pe,We),We.programs=X.programs,C.capabilities=we,C.extensions=pe,C.properties=he,C.renderLists=ue,C.shadowMap=xe,C.state=Y,C.info=We}v!==xn&&(D=new Xg(v,t.width,t.height,o,s,r));let me=new Jc(C,F);this.xr=me,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=pe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=pe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(S){S===void 0||S===Te||(Te=S,this.setSize(Ue,ke,!1))},this.getSize=function(S){return S.set(Ue,ke)},this.setSize=function(S,N,K=!0){if(me.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=S,ke=N,t.width=Math.floor(S*Te),t.height=Math.floor(N*Te),K===!0&&(t.style.width=S+"px",t.style.height=N+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Ue*Te,ke*Te).floor()},this.setDrawingBufferSize=function(S,N,K){Ue=S,ke=N,Te=K,t.width=Math.floor(S*K),t.height=Math.floor(N*K),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(v===xn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ye)},this.getViewport=function(S){return S.copy(J)},this.setViewport=function(S,N,K,M){S.isVector4?J.set(S.x,S.y,S.z,S.w):J.set(S,N,K,M),Y.viewport(ye.copy(J).multiplyScalar(lt()).round())},this.getScissor=function(S){return S.copy(Fe)},this.setScissor=function(S,N,K,M){S.isVector4?Fe.set(S.x,S.y,S.z,S.w):Fe.set(S,N,K,M),Y.scissor(De.copy(Fe).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(S){Y.setScissorTest(Q=S)},this.setOpaqueSort=function(S){Ge=S},this.setTransparentSort=function(S){yt=S},this.getClearColor=function(S){return S.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,K=!0){let M=0;if(S){let R=!1;if(ce!==null){let H=ce.texture.format;R=g.has(H)}if(R){let H=ce.texture.type,te=m.has(H),oe=Re.getClearColor(),ge=Re.getClearAlpha(),Pe=oe.r,He=oe.g,et=oe.b;te?(b[0]=Pe,b[1]=He,b[2]=et,b[3]=ge,F.clearBufferuiv(F.COLOR,0,b)):(_[0]=Pe,_[1]=He,_[2]=et,_[3]=ge,F.clearBufferiv(F.COLOR,0,_))}else M|=F.COLOR_BUFFER_BIT}N&&(M|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(M|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M!==0&&F.clear(M)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),k=S},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),D!==null&&D.dispose(),Re.dispose(),ue.dispose(),$.dispose(),Se.dispose(),he.dispose(),w.dispose(),le.dispose(),O.dispose(),be.dispose(),Ie.dispose(),X.dispose(),me.dispose(),me.removeEventListener("sessionstart",Ci),me.removeEventListener("sessionend",Qn),Ft.stop()};function rt(S){S.preventDefault(),Ic("WebGLRenderer: Context Lost."),U=!0}function Ye(){Ic("WebGLRenderer: Context Restored."),U=!1;let S=We.autoReset,N=xe.enabled,K=xe.autoUpdate,M=xe.needsUpdate,R=xe.type;Qe(),We.autoReset=S,xe.enabled=N,xe.autoUpdate=K,xe.needsUpdate=M,xe.type=R}function Ne(S){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $e(S){let N=S.target;N.removeEventListener("dispose",$e),Rt(N)}function Rt(S){cn(S),he.remove(S)}function cn(S){let N=he.get(S).programs;N!==void 0&&(N.forEach(function(K){X.releaseProgram(K)}),(S.isShaderMaterial||S.isNodeMaterial)&&X.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,K,M,R,H){N===null&&(N=Ze);let te=R.isMesh&&R.matrixWorld.determinantAffine()<0,oe=Kn(S,N,K,M,R);Y.setMaterial(M,te);let ge=K.index,Pe=1;if(M.wireframe===!0){if(ge=O.getWireframeAttribute(K),ge===void 0)return;Pe=2}let He=K.drawRange,et=K.attributes.position,Le=He.start*Pe,je=(He.start+He.count)*Pe;H!==null&&(Le=Math.max(Le,H.start*Pe),je=Math.min(je,(H.start+H.count)*Pe)),ge!==null?(Le=Math.max(Le,0),je=Math.min(je,ge.count)):et!=null&&(Le=Math.max(Le,0),je=Math.min(je,et.count));let Et=je-Le;if(Et<0||Et===1/0)return;be.setup(R,M,oe,K,ge);let vt,At=ie;if(ge!==null&&(vt=y.get(ge),At=fe,At.setIndex(vt)),R.isMesh)M.wireframe===!0?(Y.setLineWidth(M.wireframeLinewidth*lt()),At.setMode(F.LINES)):At.setMode(F.TRIANGLES);else if(R.isLine){let Bt=M.linewidth;Bt===void 0&&(Bt=1),Y.setLineWidth(Bt*lt()),R.isLineSegments?At.setMode(F.LINES):R.isLineLoop?At.setMode(F.LINE_LOOP):At.setMode(F.LINE_STRIP)}else R.isPoints?At.setMode(F.POINTS):R.isSprite&&At.setMode(F.TRIANGLES);if(R.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))At.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let Bt=R._multiDrawStarts,Be=R._multiDrawCounts,Ct=R._multiDrawCount,pt=ge?y.get(ge).bytesPerElement:1,jn=he.get(M).currentProgram.getUniforms();for(let en=0;en<Ct;en++)jn.setValue(F,"_gl_DrawID",en),At.render(Bt[en]/pt,Be[en])}else if(R.isInstancedMesh)At.renderInstances(Le,Et,R.count);else if(K.isInstancedBufferGeometry){let Bt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Be=Math.min(K.instanceCount,Bt);At.renderInstances(Le,Et,Be)}else At.render(Le,Et)};function Yi(S,N,K,M){k!==null&&S.isNodeMaterial&&k.setObject(M,S),Me===!0&&ne.setState(S,K,!1),S.transparent===!0&&S.side===Rn&&S.forceSinglePass===!1?(S.side=jt,S.needsUpdate=!0,Ot(S,N,M),S.side=Gi,S.needsUpdate=!0,Ot(S,N,M),S.side=Rn):Ot(S,N,M)}this.compile=function(S,N,K=null){K===null&&(K=S),k!==null&&k.renderStart(S,N,K),A=$.get(K),A.init(N),T.push(A),K.traverseVisible(function(R){R.isLight&&R.layers.test(N.layers)&&(A.pushLight(R),R.castShadow&&A.pushShadow(R))}),S!==K&&S.traverseVisible(function(R){R.isLight&&R.layers.test(N.layers)&&(A.pushLight(R),R.castShadow&&A.pushShadow(R))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),_e=this.localClippingEnabled,Me=ne.init(this.clippingPlanes,_e),Me===!0&&ne.setGlobalState(this.clippingPlanes,N),k!==null&&xe.render(A.state.shadowsArray,K,N);let M=new Set;return S.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let H=R.material;if(H)if(Array.isArray(H))for(let te=0;te<H.length;te++){let oe=H[te];Yi(oe,K,N,R),M.add(oe)}else Yi(H,K,N,R),M.add(H)}),A=T.pop(),k!==null&&k.renderEnd(),M},this.compileAsync=function(S,N,K=null){let M=this.compile(S,N,K);return new Promise(R=>{function H(){if(M.forEach(function(te){let ge=he.get(te).currentProgram;(ge===void 0||ge.isReady())&&M.delete(te)}),M.size===0){R(S);return}setTimeout(H,10)}pe.get("KHR_parallel_shader_compile")!==null?H():setTimeout(H,10)})};let Xt=null;function nr(S){Xt&&Xt(S)}function Ci(){Ft.stop()}function Qn(){Ft.start()}let Ft=new nd;Ft.setAnimationLoop(nr),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(S){Xt=S,me.setAnimationLoop(S),S===null?Ft.stop():Ft.start()},me.addEventListener("sessionstart",Ci),me.addEventListener("sessionend",Qn),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(S,N);let K=me.enabled===!0&&me.isPresenting===!0,M=D!==null&&(ce===null||K)&&D.begin(C,ce);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(N),N=me.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,N,ce),A=$.get(S,T.length),A.init(N),A.state.textureUnits=Se.getTextureUnits(),T.push(A),Ae.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?de.setFromArrayCamera(N):q.setFromProjectionMatrix(Ae,Dn,N.reversedDepth),_e=this.localClippingEnabled,Me=ne.init(this.clippingPlanes,_e),I=ue.get(S,p.length),I.init(),p.push(I),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let te=C.xr.getDepthSensingMesh();te!==null&&di(te,N,-1/0,C.sortObjects)}di(S,N,0,C.sortObjects),I.finish(),k!==null&&k.updateLights(A.state.lightsArray),C.sortObjects===!0&&I.sort(Ge,yt),Xe=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Xe&&Re.addToRenderList(I,S),this.info.autoReset===!0&&this.info.reset(),Me===!0&&ne.beginShadows();let R=A.state.shadowsArray;if(xe.render(R,S,N),Me===!0&&ne.endShadows(),(M&&D.hasRenderPass())===!1){let te=I.opaque,oe=I.transmissive;if(A.setupLights(),N.isArrayCamera){let ge=N.cameras;if(oe.length>0)for(let Pe=0,He=ge.length;Pe<He;Pe++){let et=ge[Pe];yn(te,oe,S,et)}Xe&&Re.render(S);for(let Pe=0,He=ge.length;Pe<He;Pe++){let et=ge[Pe];pn(I,S,et,et.viewport)}}else oe.length>0&&yn(te,oe,S,N),Xe&&Re.render(S),pn(I,S,N)}ce!==null&&W===0&&(Se.updateMultisampleRenderTarget(ce),Se.updateRenderTargetMipmap(ce)),M&&D.end(C),S.isScene===!0&&S.onAfterRender(C,S,N),be.resetDefaultState(),j=-1,se=null,T.pop(),T.length>0?(A=T[T.length-1],Se.setTextureUnits(A.state.textureUnits),Me===!0&&ne.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,p.pop(),p.length>0?I=p[p.length-1]:I=null,k!==null&&k.renderEnd()};function di(S,N,K,M){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let te=N.isArrayCamera?de:q;if(!S.frustumCulled||S.intersectsFrustum(te)){M&&Ve.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ae);let oe=le.update(S),ge=S.material;ge.visible&&I.push(S,oe,ge,K,Ve.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let te=N.isArrayCamera?de:q;if(!S.frustumCulled||S.intersectsFrustum(te)){let oe=le.update(S),ge=S.material;if(M&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ve.copy(S.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Ve.copy(oe.boundingSphere.center)),Ve.applyMatrix4(S.matrixWorld).applyMatrix4(Ae)),Array.isArray(ge)){let Pe=oe.groups;for(let He=0,et=Pe.length;He<et;He++){let Le=Pe[He],je=ge[Le.materialIndex];je&&je.visible&&I.push(S,oe,je,K,Ve.z,Le,N)}}else ge.visible&&I.push(S,oe,ge,K,Ve.z,null,N)}}}let H=S.children;for(let te=0,oe=H.length;te<oe;te++)di(H[te],N,K,M)}function pn(S,N,K,M){let{opaque:R,transmissive:H,transparent:te}=S;A.setupLightsView(K),Me===!0&&ne.setGlobalState(C.clippingPlanes,K),M&&Y.viewport(ye.copy(M)),R.length>0&&Zt(R,N,K),H.length>0&&Zt(H,N,K),te.length>0&&Zt(te,N,K),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function yn(S,N,K,M){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[M.id]===void 0){let Le=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[M.id]=new An(1,1,{generateMipmaps:!0,type:Le?Hn:xn,minFilter:bi,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let H=A.state.transmissionRenderTarget[M.id],te=M.viewport||ye;H.setSize(te.z*C.transmissionResolutionScale,te.w*C.transmissionResolutionScale);let oe=C.getRenderTarget(),ge=C.getActiveCubeFace(),Pe=C.getActiveMipmapLevel();C.setRenderTarget(H),C.getClearColor(re),Ee=C.getClearAlpha(),Ee<1&&C.setClearColor(16777215,.5),C.clear(),Xe&&Re.render(K);let He=C.toneMapping;C.toneMapping=ai;let et=M.viewport;if(M.viewport!==void 0&&(M.viewport=void 0),A.setupLightsView(M),Me===!0&&ne.setGlobalState(C.clippingPlanes,M),Zt(S,K,M),Se.updateMultisampleRenderTarget(H),Se.updateRenderTargetMipmap(H),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let je=0,Et=N.length;je<Et;je++){let vt=N[je],{object:At,geometry:Bt,material:Be,group:Ct}=vt;if(Be.side===Rn&&At.layers.test(M.layers)){let pt=Be.side;Be.side=jt,Be.needsUpdate=!0,ds(At,K,M,Bt,Be,Ct),Be.side=pt,Be.needsUpdate=!0,Le=!0}}Le===!0&&(Se.updateMultisampleRenderTarget(H),Se.updateRenderTargetMipmap(H))}C.setRenderTarget(oe,ge,Pe),C.setClearColor(re,Ee),et!==void 0&&(M.viewport=et),C.toneMapping=He}function Zt(S,N,K){let M=N.isScene===!0?N.overrideMaterial:null;for(let R=0,H=S.length;R<H;R++){let te=S[R],{object:oe,geometry:ge,group:Pe}=te,He=te.material;He.allowOverride===!0&&M!==null&&(He=M),oe.layers.test(K.layers)&&ds(oe,N,K,ge,He,Pe)}}function ds(S,N,K,M,R,H){k!==null&&R.isNodeMaterial&&k.setObject(S,R),S.onBeforeRender(C,N,K,M,R,H),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),R.onBeforeRender(C,N,K,M,S,H),R.transparent===!0&&R.side===Rn&&R.forceSinglePass===!1?(R.side=jt,R.needsUpdate=!0,C.renderBufferDirect(K,N,M,R,S,H),R.side=Gi,R.needsUpdate=!0,C.renderBufferDirect(K,N,M,R,S,H),R.side=Rn):C.renderBufferDirect(K,N,M,R,S,H),S.onAfterRender(C,N,K,M,R,H)}function fi(S){let N=0;for(let K of S)K.texture!==null&&N++;return N}function Ot(S,N,K){N.isScene!==!0&&(N=Ze);let M=he.get(S),R=A.state.lights,H=A.state.shadowsArray,te=R.state.version,oe=X.getParameters(S,R.state,H,N,K,A.state.lightProbeGridArray),ge=X.getProgramCacheKey(oe),Pe=M.programs;M.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,M.fog=N.fog;let He=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;M.envMap=w.get(S.envMap||M.environment,He),M.envMapRotation=M.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Pe===void 0&&(S.addEventListener("dispose",$e),Pe=new Map,M.programs=Pe,M.programVariants=new Map);let et=Pe.get(ge);if(et!==void 0){if(M.currentProgram===et&&M.lightsStateVersion===te)return Xn(S,oe),et}else oe.uniforms=X.getUniforms(S),k!==null&&S.isNodeMaterial&&k.build(S,K,oe),S.onBeforeCompile(oe,C),et=X.acquireProgram(oe,ge),Pe.set(ge,et),M.uniforms=oe.uniforms;let Le=M.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=ne.uniform),Xn(S,oe),M.needsLights=fs(S),M.lightsStateVersion=te,M.needsLights&&(Le.ambientLightColor.value=R.state.ambient,Le.sunLights.value=R.state.sun,Le.sunLightShadows.value=R.state.sunShadow,Le.directionalLights.value=R.state.directional,Le.directionalLightShadows.value=R.state.directionalShadow,Le.spotLights.value=R.state.spot,Le.spotLightShadows.value=R.state.spotShadow,Le.rectAreaLights.value=R.state.rectArea,Le.ltc_1.value=R.state.rectAreaLTC1,Le.ltc_2.value=R.state.rectAreaLTC2,Le.pointLights.value=R.state.point,Le.pointLightShadows.value=R.state.pointShadow,Le.hemisphereLights.value=R.state.hemi,Le.sunShadowMatrix.value=R.state.sunShadowMatrix,Le.sunShadowCascade.value=R.state.sunShadowCascade,Le.directionalShadowMatrix.value=R.state.directionalShadowMatrix,Le.spotLightMatrix.value=R.state.spotLightMatrix,Le.spotLightMap.value=R.state.spotLightMap,Le.pointShadowMatrix.value=R.state.pointShadowMatrix),M.numLightProbeGrids=fi(A.state.lightProbeGridArray),M.currentProgram=et,M.uniformsList=null,et}function pi(S,N,K,M,R){let H=he.get(S),te=H.currentProgram.id+","+M+","+R,oe=H.programVariants.get(te);return oe===void 0?(oe=Ot(S,N,K),H.programVariants.set(te,oe)):(H.currentProgram=oe,H.uniformsList=null,H.outputColorSpace=M,H.toneMapping=R),oe}function mi(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Hs.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Xn(S,N){let K=he.get(S);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function Kn(S,N,K,M,R){N.isScene!==!0&&(N=Ze),Se.resetTextureUnits();let H=N.fog,te=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,oe=ce===null?C.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:mt.workingColorSpace,ge=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,Pe=w.get(M.envMap||te,ge),He=M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,et=!!K.attributes.tangent&&(!!M.normalMap||M.anisotropy>0),Le=!!K.morphAttributes.position,je=!!K.morphAttributes.normal,Et=!!K.morphAttributes.color,vt=ai;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(vt=C.toneMapping);let At=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Bt=At!==void 0?At.length:0,Be=he.get(M),Ct=A.state.lights;if(Me===!0&&(_e===!0||S!==se)){let It=S===se&&M.id===j;ne.setState(M,S,It)}let pt=!1,jn=!1;M.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Ct.state.version||R.isBatchedMesh&&Be.batching===!1||!R.isBatchedMesh&&Be.batching===!0||R.isBatchedMesh&&Be.batchingColor===!0&&R._colorsTexture===null||R.isBatchedMesh&&Be.batchingColor===!1&&R._colorsTexture!==null||R.isInstancedMesh&&Be.instancing===!1||!R.isInstancedMesh&&Be.instancing===!0||R.isSkinnedMesh&&Be.skinning===!1||!R.isSkinnedMesh&&Be.skinning===!0||R.isInstancedMesh&&Be.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Be.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Be.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Be.instancingMorph===!1&&R.morphTexture!==null||Be.envMap!==Pe||M.fog===!0&&Be.fog!==H||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ne.numPlanes||Be.numIntersection!==ne.numIntersection)||Be.vertexAlphas!==He||Be.vertexTangents!==et||Be.morphTargets!==Le||Be.morphNormals!==je||Be.morphColors!==Et||Be.morphTargetsCount!==Bt||Be.numLightProbeGrids!==fi(A.state.lightProbeGridArray)?pt=!0:(Be.outputColorSpace!==oe||Be.toneMapping!==vt)&&(jn=!0):(pt=!0,Be.__version=M.version);let en=Be.currentProgram;(pt===!0||jn===!0)&&(en=jn===!0?pi(M,N,R,oe,vt):Ot(M,N,R),k&&M.isNodeMaterial&&k.onUpdateProgram(M,en,Be));let sa=!1,Pi=!1,Zi=!1,St=en.getUniforms(),Jt=Be.uniforms;if(Y.useProgram(en.program)&&(sa=!0,Pi=!0,Zi=!0),M.id!==j&&(j=M.id,Pi=!0),sa||se!==S){Y.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),St.setValue(F,"projectionMatrix",S.projectionMatrix),St.setValue(F,"viewMatrix",S.matrixWorldInverse);let Gt=St.map.cameraPosition;Gt!==void 0&&Gt.setValue(F,Ke.setFromMatrixPosition(S.matrixWorld)),we.logarithmicDepthBuffer&&St.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(M.isMeshPhongMaterial||M.isMeshToonMaterial||M.isMeshLambertMaterial||M.isMeshBasicMaterial||M.isMeshStandardMaterial||M.isShaderMaterial)&&St.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),se!==S&&(se=S,Pi=!0,Zi=!0)}if(Be.needsLights&&(Ct.state.sunShadowMap.length>0&&St.setValue(F,"sunShadowMap",Ct.state.sunShadowMap,Se),Ct.state.directionalShadowMap.length>0&&St.setValue(F,"directionalShadowMap",Ct.state.directionalShadowMap,Se),Ct.state.spotShadowMap.length>0&&St.setValue(F,"spotShadowMap",Ct.state.spotShadowMap,Se),Ct.state.pointShadowMap.length>0&&St.setValue(F,"pointShadowMap",Ct.state.pointShadowMap,Se)),R.isSkinnedMesh){St.setOptional(F,R,"bindMatrix"),St.setOptional(F,R,"bindMatrixInverse");let It=R.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),St.setValue(F,"boneTexture",It.boneTexture,Se))}R.isBatchedMesh&&(St.setOptional(F,R,"batchingTexture"),St.setValue(F,"batchingTexture",R._matricesTexture,Se),St.setOptional(F,R,"batchingIdTexture"),St.setValue(F,"batchingIdTexture",R._indirectTexture,Se),St.setOptional(F,R,"batchingColorTexture"),R._colorsTexture!==null&&St.setValue(F,"batchingColorTexture",R._colorsTexture,Se));let Bn=K.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&P.update(R,K,en),(Pi||Be.receiveShadow!==R.receiveShadow)&&(Be.receiveShadow=R.receiveShadow,St.setValue(F,"receiveShadow",R.receiveShadow)),(M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial)&&M.envMap===null&&N.environment!==null&&(Jt.envMapIntensity.value=N.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=Dx()),Pi){if(St.setValue(F,"toneMappingExposure",C.toneMappingExposure),Be.needsLights&&Ii(Jt,Zi),H&&M.fog===!0&&ae.refreshFogUniforms(Jt,H),ae.refreshMaterialUniforms(Jt,M,Te,ke,A.state.transmissionRenderTarget[S.id]),Be.needsLights&&Be.numLightProbeGrids>0){let It=E,Gt=0;for(let $n of A.state.lightProbeGridArray)$n.texture!==null&&(It.textures[Gt]=$n.texture,It.min[Gt]=$n.boundingBox.min,It.max[Gt]=$n.boundingBox.max,It.resolution[Gt]=$n.resolution,It.intensity[Gt]=$n.intensity,Gt++);for(let $n in It)It[$n].length=Gt;Jt.probesSH.value=It.textures,Jt.probesMin.value=It.min,Jt.probesMax.value=It.max,Jt.probesResolution.value=It.resolution,Jt.probesIntensity.value=It.intensity}Hs.upload(F,mi(Be),Jt,Se)}if(M.isShaderMaterial&&M.uniformsNeedUpdate===!0&&(Hs.upload(F,mi(Be),Jt,Se),M.uniformsNeedUpdate=!1),M.isSpriteMaterial&&St.setValue(F,"center",R.center),St.setValue(F,"modelViewMatrix",R.modelViewMatrix),St.setValue(F,"normalMatrix",R.normalMatrix),St.setValue(F,"modelMatrix",R.matrixWorld),M.uniformsGroups!==void 0){let It=M.uniformsGroups;for(let Gt=0,$n=It.length;Gt<$n;Gt++){let rh=It[Gt];Ie.update(rh,en),Ie.bind(rh,en)}}return en}function Ii(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function fs(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(S,N,K){let M=he.get(S);M.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,M.__autoAllocateDepthBuffer===!1&&(M.__useRenderToTexture=!1),he.get(S.texture).__webglTexture=N,he.get(S.depthTexture).__webglTexture=M.__autoAllocateDepthBuffer?void 0:K,M.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let K=he.get(S);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,K=0){ce=S,ee=N,W=K;let M=null,R=!1,H=!1;if(S){let oe=he.get(S);if(oe.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(F.FRAMEBUFFER,oe.__webglFramebuffer),ye.copy(S.viewport),De.copy(S.scissor),qe=S.scissorTest,Y.viewport(ye),Y.scissor(De),Y.setScissorTest(qe),j=-1;return}else if(oe.__webglFramebuffer===void 0)Se.setupRenderTarget(S);else if(oe.__hasExternalTextures)Se.rebindTextures(S,he.get(S.texture).__webglTexture,he.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let He=S.depthTexture;if(oe.__boundDepthTexture!==He){if(He!==null&&he.has(He)&&(S.width!==He.image.width||S.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(S)}}let ge=S.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(H=!0);let Pe=he.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pe[N])?M=Pe[N][K]:M=Pe[N],R=!0):S.samples>0&&Se.useMultisampledRTT(S)===!1?M=he.get(S).__webglMultisampledFramebuffer:Array.isArray(Pe)?M=Pe[K]:M=Pe,ye.copy(S.viewport),De.copy(S.scissor),qe=S.scissorTest}else ye.copy(J).multiplyScalar(Te).round(),De.copy(Fe).multiplyScalar(Te).round(),qe=Q;if(K!==0&&(M=B),Y.bindFramebuffer(F.FRAMEBUFFER,M)&&Y.drawBuffers(S,M),Y.viewport(ye),Y.scissor(De),Y.setScissorTest(qe),R){let oe=he.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,oe.__webglTexture,K)}else if(H){let oe=N;for(let ge=0;ge<S.textures.length;ge++){let Pe=he.get(S.textures[ge]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ge,Pe.__webglTexture,K,oe)}}else if(S!==null&&K!==0){let oe=he.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,oe.__webglTexture,K)}j=-1};function Ln(S){let N=he.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=we.textureFormatReadable(S.format),N.__typeReadable=we.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,K,M,R,H,te,oe=0){if(!(S&&S.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=he.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&te!==void 0&&(ge=ge[te]),Array.isArray(ge)&&(ge=ge[0]),ge){let Pe=Y.getBoundFramebuffer(F.READ_FRAMEBUFFER);Y.bindFramebuffer(F.READ_FRAMEBUFFER,ge);try{let He=S.textures[oe],et=He.format,Le=He.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+oe);let je=Ln(He);if(je.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-M&&K>=0&&K<=S.height-R&&F.readPixels(N,K,M,R,ve.convert(et),ve.convert(Le),H)}finally{Y.bindFramebuffer(F.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(S,N,K,M,R,H,te,oe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=he.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&te!==void 0&&(ge=ge[te]),Array.isArray(ge)&&(ge=ge[0]),ge)if(N>=0&&N<=S.width-M&&K>=0&&K<=S.height-R){let Pe=Y.getBoundFramebuffer(F.READ_FRAMEBUFFER);Y.bindFramebuffer(F.READ_FRAMEBUFFER,ge);let He=S.textures[oe],et=He.format,Le=He.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+oe);let je=Ln(He);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.bufferData(F.PIXEL_PACK_BUFFER,H.byteLength,F.STREAM_READ),F.readPixels(N,K,M,R,ve.convert(et),ve.convert(Le),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),Y.bindFramebuffer(F.READ_FRAMEBUFFER,Pe);let vt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await wu(F,vt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,H),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Et),F.deleteSync(vt),H}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,K=0){let M=Math.pow(2,-K),R=Math.floor(S.image.width*M),H=Math.floor(S.image.height*M),te=N!==null?N.x:0,oe=N!==null?N.y:0;Se.setTexture2D(S,0),Y.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,te,oe,R,H),Y.unbindTexture()},this.copyTextureToTexture=function(S,N,K=null,M=null,R=0,H=0){let te,oe,ge,Pe,He,et,Le,je,Et,vt=S.isCompressedTexture?S.mipmaps[H]:S.image;if(K!==null)te=K.max.x-K.min.x,oe=K.max.y-K.min.y,ge=K.isBox3?K.max.z-K.min.z:1,Pe=K.min.x,He=K.min.y,et=K.isBox3?K.min.z:0;else{let St=Math.pow(2,-R);te=Math.floor(S.width*St),oe=Math.floor(S.height*St),S.isDataArrayTexture?ge=vt.depth:S.isData3DTexture?ge=Math.floor(vt.depth*St):ge=1,Pe=0,He=0,et=0}M!==null?(Le=M.x,je=M.y,Et=M.z):(Le=0,je=0,Et=0);let At=ve.convert(N.format),Bt=ve.convert(N.type),Be;N.isData3DTexture?(Se.setTexture3D(N,0),Be=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Se.setTexture2DArray(N,0),Be=F.TEXTURE_2D_ARRAY):(Se.setTexture2D(N,0),Be=F.TEXTURE_2D),Y.activeTexture(F.TEXTURE0),Y.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),Y.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Y.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let Ct=Y.getParameter(F.UNPACK_ROW_LENGTH),pt=Y.getParameter(F.UNPACK_IMAGE_HEIGHT),jn=Y.getParameter(F.UNPACK_SKIP_PIXELS),en=Y.getParameter(F.UNPACK_SKIP_ROWS),sa=Y.getParameter(F.UNPACK_SKIP_IMAGES);Y.pixelStorei(F.UNPACK_ROW_LENGTH,vt.width),Y.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt.height),Y.pixelStorei(F.UNPACK_SKIP_PIXELS,Pe),Y.pixelStorei(F.UNPACK_SKIP_ROWS,He),Y.pixelStorei(F.UNPACK_SKIP_IMAGES,et);let Pi=S.isDataArrayTexture||S.isData3DTexture,Zi=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let St=he.get(S),Jt=he.get(N),Bn=he.get(St.__renderTarget),It=he.get(Jt.__renderTarget);Y.bindFramebuffer(F.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Y.bindFramebuffer(F.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Gt=0;Gt<ge;Gt++)Pi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,he.get(S).__webglTexture,R,et+Gt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,he.get(N).__webglTexture,H,Et+Gt)),F.blitFramebuffer(Pe,He,Pe+te,He+oe,Le,je,Le+te,je+oe,F.DEPTH_BUFFER_BIT,F.NEAREST);Y.bindFramebuffer(F.READ_FRAMEBUFFER,null),Y.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(R!==0||S.isRenderTargetTexture||he.has(S)){let St=he.get(S),Jt=he.get(N);Y.bindFramebuffer(F.READ_FRAMEBUFFER,G),Y.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let Bn=0;Bn<ge;Bn++)Pi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.__webglTexture,R,et+Bn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,St.__webglTexture,R),Zi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.__webglTexture,H,Et+Bn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Jt.__webglTexture,H),R!==0?F.blitFramebuffer(Pe,He,Pe+te,He+oe,Le,je,Le+te,je+oe,F.COLOR_BUFFER_BIT,F.NEAREST):Zi?F.copyTexSubImage3D(Be,H,Le,je,Et+Bn,Pe,He,te,oe):F.copyTexSubImage2D(Be,H,Le,je,Pe,He,te,oe);Y.bindFramebuffer(F.READ_FRAMEBUFFER,null),Y.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Zi?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Be,H,Le,je,Et,te,oe,ge,At,Bt,vt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Be,H,Le,je,Et,vt.width,vt.height,ge,At,vt.data):F.texSubImage3D(Be,H,Le,je,Et,te,oe,ge,At,Bt,vt):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,H,Le,je,te,oe,At,Bt,vt.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,H,Le,je,vt.width,vt.height,At,vt.data):F.texSubImage2D(F.TEXTURE_2D,H,Le,je,te,oe,At,Bt,vt);Y.pixelStorei(F.UNPACK_ROW_LENGTH,Ct),Y.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt),Y.pixelStorei(F.UNPACK_SKIP_PIXELS,jn),Y.pixelStorei(F.UNPACK_SKIP_ROWS,en),Y.pixelStorei(F.UNPACK_SKIP_IMAGES,sa),H===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Be),Y.unbindTexture()},this.initRenderTarget=function(S){he.get(S).__webglFramebuffer===void 0&&Se.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Se.setTextureCube(S,0):S.isData3DTexture?Se.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Se.setTexture2DArray(S,0):Se.setTexture2D(S,0),Y.unbindTexture()},this.resetState=function(){ee=0,W=0,ce=null,Y.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var fd="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBUODAsLDBkSEw8VHhsgHx4bHR0hJTApISMtJB0dKjkqLTEzNjY2ICg7Pzo0PjA1NjP/2wBDAQgJCQwLDBgODhgzIh0iMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzP/wgARCAKAA8ADASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAwQCAQAFBgf/xAAZAQEBAQEBAQAAAAAAAAAAAAAAAQIDBAX/2gAMAwEAAhADEAAAAfMRjfkldFNjFsRRjGhK6qiTmdJVjNZY5UpfU8vmh6vWD8u/HqXvFzs9U14p3rPTn891OkcvnH2a0QaM7zXXh/baba4rXitsar1VrxV6yteiteKvY21lbY17G2s1XorXiteK12RvYrbVdbG2xtsXW0bbFa8VrxWvLtsmq8Vro1XqrXiteK16K14rXlrXRtsbbG14q9o22jVtW2o+O1UfOMcFZj0Yyzo0SxMcOxDkFs6hBUvSMBBYZgAcmj8+UHwK06PQ5cc47UPP30eohw5ET83pdr6jtfP+z0vpJ/NPT2ek17ateK14rXiteKvY2vFa9Fa7I6eWF3krXitsa6tdV0bbJqvVWvFXtFa8bXlrbG2xtsVtk22rbY21F6rjVeNV4rXitsbbLtdG2xtsbbG2xerRtsbbS7arPjQig5U1jvOWTrT5m5BnmkgCaMEDOaTfHJF2BmkEFpIjM6+6VxNvnW+e7pOc6F6RfGPm8YrA+pGEr65H0Egbe69B8m9Fq+3N5H1vS3tHcltZV7G2xeq5bwyG20bVi6uq22NrxV7Fa9Fa9VXtFa8VrxWvFa6qtsbbJtsVr1Vr0VrqtV422Nto22XbY22NtjVeK2xtsbbFbY22NV4q9itePjYiE89UatrETkeEk47NFqhZMzVNqzMszzgmk5zJME8FBi2ruRg02AylMxWvMIVB3KGZXsWnM2nLs7W5xmcp1n0D0fzroHQ80pI9h6P5f6/q9EDwxK9g54D1VvVTc8zov67wPus0u23Nhzi9tW28vHoSeAcw9vk29261m1oQ9fmh5nqd5zqWva8ary1Uqsra6rXitsVrpNtjYeJ35Ekep17Sr2lrXitsbbG2xtdGq8VrxWvFXsVtjVeK10baj41MdeccqhucOKhhtAi1BlQk0ibVYkpsx6AS5DcRagdrm3QGoKdFSxjRhT51iAwqZvnmpiKd5PqbCliZ68wspMRhECMCOGr0A2N97zTVvt+HPi9TnsvnnZzfdw8SJX+j5QSfT48GHWtc/wAh1ecHSGzPW+s+T+s6X0nG4CEne56MsmS893gWYqFej9H8+N2vvtxet0pNAFM5WhncPrKeuWGTnKS53GdO+UbEMyTzXS9LvedJi++l5L0vpHtUtEwTF7attjasXWxerG2xtqNtjbY22K2xtsfGBSrjMyoTJwcYYSlDWsgq5Myu20sNhWwhAamTKmxaqF1KFnRA1bQ50medkHVo0OxViLEzGGVXOdKIkJecLozuRK9niM06uzYgyd7O0+V0w6zoiFvLugfNoRwLEU3Kgt0EqDMNaj4gVk1SJtOuunHmK2JiDxfDz6crM9HWUOnGPCz6XPtekFMWx6T1pOrxZaOCoGc9NABNaCWa3LAKi71uWvTR5Do77viW/TPaN+V6up178v193oXCXSXtqrXisuwbbGrY22NWxtsbbGq6PilXfLMJ6MMwqWLHZkHMkcLqoWy1RqESR0JMUs2UYwozo6ydVmtlRV2KqUtQROrWRCzAkyFzBWpqV3gcyeDqJmJOUwOuk7gl74UQqH1k4zbSSZFUJ00engQTYeeuQvp+qSEwuQtoKxnfXy5NdtLGmCsL8rZeY3ut5OfOSiuS5NgXrbhBR5YBQhdta0ybdOPP6HOEpSF07zzK3LBljK0i2hK7JKdCJGVy4UcM0nW4PR1fWs+R3pnZ6nzn2+jHD5wOd7/f8b6DrOjoT3NtdR0sR14qpUVrxWvHxStDjkg7ip4jNISwlxS4M4HV1tKWHLKGhqFraU+leLOYpSEDgaszqzDmUPE0GkLCvc9gZiOWbSjSvTNmWfykyDcaYyj2bSrXNZIYsLpF2qrn6N9uZjwc4nBGBxnn3pV6ham5z0PmdNia8+/0lktjkSbYoi1hnEWsZMlUroJaaRIyrmroBqZMqE27YxS0n0EtgYMso8NjSBWhYRB1Us1Q0Y9IQyJ85aGReUhRDtKKN6V1uelTHWUVHDcgh6h3zLUvsGuYT1R/RFR65PWNtWpdbVq2Pi4CD4y4yHqSMEuUWlT5rQDXzql3DcYOtsjJyHtZ1+llajgecHUZb1ox209rghhaUaswdMslExz1pgciJGEsQ7HPyvwVqRkZIxOAQaOEUkGKP1PHXDOYXPTq7avMC1d15NDUnrIejTk6oOsl565Q2g7xyMwt6I3NReOt0OO9y0CBE9xiK56qoA1DSE1mcum5dKjT3M06RxG4qZQja6qNfQjnK6VMWPcyrM0bBPxOT5T1QjBhPqO2IspaNsXInXReRAdI8bntYPOcuc16A/Aq59R1fLx9F7XS8/3eie5srOhV1p8XXcV4ZjGddEaJOTFHPnqZBhkZiKQaNQio4fStOKy45YDIWYGY59d2LbQ0gkgkxQmhDix0yW4D56I2vOGBYVXCBEZIKfNToIZtJNk3EeiYnM8bmr8b2DpxxtpZIW5EHRV3iPVX62KrGfJXpBUX076UYSHa500e5wi2otBX7GESg3GakGSxYW69SrGMsnWcxYKEk09Bfo8pzg9zmavPYCzvCbUOs2sp0ksQZY3clWnCaqtWhrbhilRahQ4QlsKcjZIq9geiHUUagqhA5NXyX7HVwCTvm5S1F9F5XudNesPyz+ifJLvY5jia6hVVESxhdsRsORJAJczFdyjgQfQ3OEuGZDmIz3MNrTK7YYCTS1qIGFwRiMismwZtT1W1E8LF7KKQhBv5HAwDnoIIh6Z6rK5ONAMNbnSlzy5rRN0eV59Ajc9BNOtnneT0MOcvYe54yYE77XKPx0BXoc/cYuQINBUe4WC8tTrLqSbgVfanQMoxzaDs8ClXDzs0GiawmB1Pes6ivt6WCU/OSIh1u0tToAxefbS/R1YKixWRDvTTjEZpKeRyJH0JVTyXibXNtImmpSgbOJKTEoewgTVeY4J44kYw9fOVEjqQxcXC5LFinONlzSqExz3ShjddTJRT4SUKpNOZhQxUldiqzlhsEmqo3Ohwq8ZWASvessRfeSRlAk4mfJg6ped5saJ25t2MPPfc5QT4oZql65P0OU9yMpxO0jbKu3oVgT4XchhfrnLkj2jmWexTrsi5YXwN11KlWNAlEVMQc2pAqNPnUPzEiMnPEwrz3p0yJ+eDCaXvWjqko9KsYKnmxskFiMgws8/RiSm1k01ZXRxkhleERGaDTU4jpkugRWR6GDdbYzST/K6aI4oS5KIsJrnxmfvzBMwowZMUlTGsMQe46XA4HrAwnWwseOmJCWLrHmSQ2LqqUhAzlnGyZWEwlZtY2YS4zmyIMpaTjhdIU6beaXMLcwJWLcYNr56UMtLYeiXeWbquAUhbrSCZUroWuTkZRlGuhxXSzCbSZdalcKmI1GunQRY3rN1PZUUcFjqJqsPqOcIrPLTJB2PVeg0ph0mkZc+gIsrbyi0s9tPrIE4ReDfP1QDaJ0cuHc4e05miMqsgyKGdixIQ2nZJSW4Hc9GSVFuP2v08CLH5ETHh9Z0IgnnUKxevKQrqS5pEpsSsqPOJMVCDiPRM4OnCojQTVcKFHVuyuUIjd0srFYw6sbgCq4v0mkIrRYQuWx6OhAy2hejzDcq3FY/Osc/t82QcY10aMqsC4Fm2Fx2YCQ9swKWtlbYeMtcg9WRFGJiOGS6kI4CFTvdDIe1mdaUVEsFjKmjEnHjNEeWyqsXPTAlWY9Shp1OodqRBxQlh9C+eWVrDdRdRvd6fPibMZjBXEcQsm6sCo9xm1RqXVUTHVA7EXY3R55+MPDbnkSTKvemqeUUQw64eDAgXLyyHEotptKFlbBOXOJHJHSpDFRhzGlDYjaKiQtJK2Od59lrpCnhLgUq4dZE0auiaOkFhn3ddRli0ufMldRxo5U9DYpBQsF9uEKOedCmKVzCFx2ZjiZ0SYr5cyCMs3EgpbzAo5XU4aUQvQrDIPcJGpRhEqq6HPcwcYE15c8sPVV6aBDsglTZWbIQNsw01dMtjUhrbIaihYDvVaYTnyiOKv2jIZjgkwEq0XVum5jx5kUOlz5YvDuaQes4kUTUxHOD5ueuwH02cq2cqzsnSLQchSucStkW5wJhTU6wpLkLAWppadLpQOynNkNi02KoUxTluw1TdjlzKxufWwnNrMDb9cXHfGPZ6kY5QnV9dY4Yw0CIauUdZK6NK0OhckTRvUVjYu1OVViWyiZ5ZiPSlASEtTTjcotKt0cwHsuBwy6iB0lGtU2rc44nMSnCdMCNarwQdE5xjp603qDjM46Fg5QF029UZZqw5j6Vsqc+camFnFiu5y7iD6ju9Uh0FZYHvIRZiWYCumCbXs005hig3lgyd5h+ewvtYyx3FmVyapWV48o5a0slBND9FXjUug84xwYuI5IkpiLsezC0CVFq6gOxNFwvCoZx1nQT4mpE9h4wo7WqMhz6NHVaxUBNErRJRJBIy2o1DNzaQTyyjUZARPfSDosCjQnnVaVQPVel3coGIwt0M43vJKjPNgUZFHU5gjEFnJqhsSPQ5z+d9JdO+eXxqGZo/Sjz352mkvRmrj32uTD0/I56RFW9GDSDLMuoymrgPWG0KmnyqD56MATW07o3OTUPzKKRd7WFozX0NQyXNC0NbvRnqTvXi0QcEZMpPCcNKlJsR6WtAiLzLEjrjIScDpBJqqGSwkjLYbhgGs8DDLojot5sYnjly5EB3XOMLdGV1UiQLolYg60N1koXeINa4IyK+URH2OL3T0T6GoUeVu5VqVRKa1XbQY6e4qcV6xc4TlvY2QpTjNMrkjjERznaueNWswkPEIZaUFItOaa5ryFjRufdrt866qOvvgVs3GiSfMjnBVA4yQSNTzQy7HIzspkjR0E5AmDxgLVfSEFalC+3MVWzdKnMziokIFIEKSQdZYNMd1DEhdVLRsKI8c2FyHYSFS1LgWJKyzaWpwuicuq7XJ5/pFF4LDcPPz5sjbZYprtUqQLLlKa02tDnH+T3OHulqQKqE5bX01mvOVDMGnQCO8RlI6m7c43tIi80lCtqxqUpSyETAcyBuQWRnRWnyc5yit3bCrBBIRyzKCMFhUaJQNoxUZZrARmzoqjSjMLhfWw1XqSu9VXMUFb5xZG4CllMVDUtrkacKmxzkYDrWSEXha7FScmAwHV0SD1CHBLns9r3kWRxsiLdWWqwWRIln1Qx7imtK40cwcT2LCaaukJ9yXSBVahvUaZMBb5i4/wAiAZQUeEdGfFOkW305lx1L1M359b1tJ4qvZQrxUPaaQHj/AGlHio+wVTypvRDjli7UOc44LjZpDlU9EckZRH1p4F0kYjbtmYheYFdeGqk8RnWuCN/m5zgMDzmFMaEZNh0DqJVgIXNViaHRAwo0fCd5lJdRPJWFw60tVOB1KGkqu6xBSInXnBcvMYGEkaM55DOEhIghS9FCri4Vt5lWojKDU1Q5QzdCN7z3q0PJZjCTSM1xdMs9Pgj679NVk6UMHWTkw7GOLHtoiTSMDsH81I73HHIg+izHQISFI100hcTERd9aJ6xHgyj2W8sxL6GuMdenPnzgumImZKxmNXFQNA4fjvqHNufn8u8ixz4NzTnW9ljFjrycLsuc7W+t0PHdi0XV51HpS+WqPVc3iyOaHsRsQj1YYnETfUZC4l0YKBeXNJc19S8nb6Xn9FeeI2MEuUCBsO9Cx4AhzvbSomaIZx6Qx6sDOcSmQjhwApSXMVXUhzhZRgzq7vZSuMiUgzymI5sVK+ibJaVBzl5GMqAOYu+ozo+tS9D52U16QyxNZewyLXM6oU8YXqcwbSdXAzGKJGg0Pdjyxz0hFWKaEs+BomoEGsID6eOVDsROOPuUcjoT5sTF0+hkkr7dKvBA9Tzo573Q6q+OWfcs55DcRezISCMee7TYp0ed3ZeP1ua7L0TBfOe8t2k5QewI4/P73mhXld7mZyiu/TPPIzdi82lJKKIdNs8rpNIQw9Q8hTwPJO9G6GIqQtusRrYRu56grnGoksQYc7zBZyChxqyTzI9haQ1KMjWScrutCyQQwYczMVzIODQdazFnk585DWWZhaOTY9WHovLS07Q1pV348ZoJy/Qco5yHVAc1ghoxgvqqLqTTldSIV7I1GbOuDiZezlWja6NtZVToqpWiAumKndwXc1wLelTkUacwz6B1uStjqqdd48z1ukM8n2GecE6fmvdnHrsaOJ153SaPZxwFvUWeR53tWcvn0PolyfMA/Q/nmMAWYig4HV0m/wA/p6vH046Tup4g51ELGY4DpR66no3lPD1kpXBCUPGMAoVldnkY58jQnLpCrl10ibZiIOM57Jo9ATFBlYph1dOE9z2cOpznfzCPtOBc8Pd1HMSN2Kk9F4ZifS8trpgrqPcVGXrF8v2x0parkJ+jYPHw9IA5LiaB3jeXmeqP52z0fEACO4NWztH4Qj0s/MjPWV5jL6neamei3BLXZrmFHUjTRGLXMLB1hwo7yuPiei3mO/uzV9P5YZQIsJ3DXPT6nI6ea5Diha9HPh3Z3p+WHL7CXjbT1r3j4R7eXhl7fa+TFPljDzHPKgugrq4wD7qsRF1BwcAg2J7MHKB5pSij2FKUdISnajsppFolNCDNMlGjHkPIUcmSJSiQsHQi5a1CRrBCp2MgLqNBa66nf8lKa9h5ZYNWOtbir1o0EJNGHEBKZfGlGwSRLt+euvXqKday1LKcxD0nOrz26qMdFRUMPJkAdAhAymkiCTux44a9MLiDj0kOMOusfh46ZePY5EBA65xGcVdrnL91PlEe3z3uU9b4z0vA63iJPjRKLUepoDrcccz1NzMgaxlfsljza3q9J5jq9GAtxfTpW8Nh+XLPFYnpmAz7MVcuOtc2ZoJUTHzFhO4TZYNCEmZNcw3QuTly6EIQas5zimkL1AOzEAzUWuOhMGRU6lYUU2cxKmBKMtXUqrEbxAsjB46cSUPqJsEJ2q8es7pzEeqrq8iXRLaB0OGLBdG0CESFfJFBxwrYuadJXoQrih6ysKuAejo9rg+i+f7+THr72+Ln+M+n/M956j8+78/3eJh2X/f4fFi6fHVw/S9IfP4+z8+IB+hcLh2R6ciengjHpDE+a2fjnmRcSxVDPh0WaMivX59JXPcUn6PWuR0vTE1fBs+t8+GvzvSlaosoXG5VKRbxzx9a05ddOzkc70yWZ5uuobHHjr97kxVRhljKk0NAU1eIpLiLa9QSAZ6XoqbR057DJGShC2ppOcqgZqLBA3CGZJxsYAedqJZaIykCDxs2auv0L1ZGq6driqdr3w8WVvSElhulaHJK92Xnx9OpHGj61M84P23jrGL5jg4OqWYyxiEGl6r0nkvWS9hTj8Y918/JKzr9Dy18ergEzd+IRdI9JejDCGOL3Ul9R4nved8fq6L/AI972eX0E+ESu4klI0b0Wl0Q5iYCWb0oPa2qNyUG8hUdCufAa8/0xHl+yhwz228tUvqNwZnY3JMdGSMxmwzD0M1iHkPc8uZ8kz3EueedAtRcmJ88rUZVbiMfQbCyGjFm1SL0gFOQwWMeAOLC9L3Ydr1FNtKN0+J17UFzwkgOVadKKU+JkcOjpyh+nn11zlO9Dd4t9atXmBb5ZQ+ic5bjVi1Oljls9AVJJ96zlr9UxxK7sTiV2BHMz8BPoistY+ARPEESUht2aZ1p8h4mxHhwrze0KXRWZE92BWcy3hitM0KxbxFozx5x3sCL9F5VGX6R5RHm8suN8I3HHTjKfq6UzyE/LjocboG6aS73N9TvoFL0a2s/N5dsdvPJ2pp5ijO2o48M2R+fdncCvLhyJk9zz0IAhDSVkt5meB1kmQK3Ty61aFoMdHoBZyhRbhU5KFdK7IXLVOS5IvocvpW8uQJ2EqJs0VVHVaIG+WG7VY5ihg5vRkemP0dEH+VFOxSdU9udobIph++UQ6XOiCmW+OxHUrmEV6k6G8gQapakavnkG6TEdCueM78OFl9PyufE9EDkzOhHnSjpPebnXqI+cyd3nKlJ2PB8OIcilj9iyl6Rmo4fB9T5fnhA5XU6fRqPPXkg+j4ms06n6DDktE4B3h8fq0NrsO+rfA3oJnBb6a1c4YN5+0+f1E+XQSREdeEpBko1j2aWNVUrlWQ0jLdEhXfRDEpBXtqyhGgjKTAQLIMZHKharMQYvrcfr71yLo8kbqspxLswdz1ojiuNWvp0qrsjKNQeh6p6FkqjiWjiyC6Ar6rzvufL6uRHsR1ny1vm9Pm4TBnzk9YfePBsy6JzVvQpHJW73OFlugzm8k0oy3pVmxzIN5HAhQdelQl5ZCrc8Rj2uh0eZn69bj6vMAZ3o86/dh3IhRJZvklOzzM8gaiTJpznnSYjA06TCTVoh80tjT/C6GJ63ocJzp0aXU5HS+qU53DBiTKnYkp35VkuvKTgwKnxwWhTCwjFGMGeVrNBpSnNuoxaV6K0q0rSnAizNlCU5c8riYhS2Pt0PX5nWuuJe1lSJWYQUDyxkyLMFrveoE0moUUeg6vLr1la8VtdVrsj0+d1JY+68V7Xwe2M4m6Y88URfX40X0nCu5xO9L4npI9GjpdBWwPL7XOFvQef7udclD0fG5dJ9Gc8uZxe5xfTwicTU13vPehW564O6vJxhrqcB259HGheT6HAqNfQ8fS6fn2I7ceXOOh5nqcnPNXFZZDF6OCZKW6UxQdSOdAg5KGwGiTjFRHBu2+lz1jGiapRwlq1SqQ+HDOSjjSEIrdNWOWBahso1IepIFbduda613HMJoEkmWj85ETEc5XiYekOgl0N648mNA4njlMnrt26+TH7Cszy8vSTrzs/Q2vnb9JVecj6W18yT0Vx5wndkcGXcxxK7czgM9eByu6CWNzqFWQLCrmiRxJpWAszKgoasIqaxVghQYGaljLWJi6F2c+TpjmC6lHLrrUcmfWxyjuTy5W6o9VDOkRDNzjlD7QU4KnsJ15F/vwOUj6DHnW+tcecl3tXnA+plHnHOzCufzfRRXgC9LGvN8X1PH1ORfTuucHuLnPj3BycXdapOQR2dLDdjiLlugUGbkQh0o0CLQrpWp1cxYo+Gsq3MSAp6MzVZxIOrsWrCaXyHRos92HOrt36kuVZ0q58hy06V0ahkJNOYxgjlZta7GMGIzQhq3FbI1appSZYgTCgMSDQxEQxiQZBcKYWDYuUBIVdaaAsFkGhyK1jFokGhCEGiGqbMhcPUrAZmhMbGpVODBhuCusb9H5HtS9DiMcex0amHIqWPDWgOWpEdGnZ0oo0dCXMkdDueY68vWvjyjoE5ozo7nkHclE6cUIj5eXh8nJKOE5lHUjzKrqbnjOjLnUj0uYQeCtEaklKj0vcHTsNgId2GZ5/ehjHEq5b1CySBSlRCixIQKOpVOo22JxlIHo4lSrFEGQcTwZmlKZDHwC7IBu7IlDYZpMnONQEXzZTnC/Zvap1UhSjVerQkENoCDSHQXDiTkGyc19RsKg0A0M0rIb6XEuO0gAQxSmpvJQRqyv1zJM8obiZQJhtATJ9AW7/AJ3uSsl4MD0e8cc9TPyMj1W8tZ6tbzNR6onkcexF5uR6OHnJL3C+cpPSQ85I9DLjDOzuEGu/XHCd4XJIdCKIzpqgiGNwqs9Evx7OrHmxOvuRZ0a59nSHz8OxUscoBKldmIwaIcuXXNZ5w3dKeeB6sleQv2JDxs/ZTPE17qceBj9CJXzi/o8j5pH6fI+Y9b2XI4zjRc7XmvhCfSq9z5vP6FVeCv3tHid7XHjJ+v1eTv1ejy0vT0ecn6GjgX38cGfd1cS+1o48upM5N9TVzZvShKL9CEnZHPt+Qjb10nTsjn29KObPo45JOnZyidKjnX0YHM3SoQz1CMnoiWcgAo1Y0KJ4bzCiUBx6A41AcawNM4UpmEnPtBvEYG3HdBXWu3iC74jj138cArRKWMQYQoBjxEonRpWQaEpi1OyOffQwhb1nPrpROfulo59dCInF2hXNCgd4dEImUZvkBOtwpc7El6Xx/R4X2EvHx7vZV4sNe7vg+b0+iV84nl9Ej8zFX1DfMIn04fzNpfoVcTySfRI/PDHvR+Lo9nHyZ49LXG6Joc2VOUufKo2UX6MHZPPD68NXlx7JDz9eimK8v04jyYvXCl8pftSWeQ6foLPAQ+jWfNpfR8eE63pMeDj7seZ4yXsZnD53qUtXzE/Zks8bH22l5HD9jVnkY+vnL4130dnD5/rKk8vH0wMuFLvSk4cPQXb5q/R1p58PpqXk8/0tU5vCw099Xz1Y+mR+Z+kPTQ8TyT6OH53o96Dw9nsw+Qs9UHzVHoB8c+XR9F473ieMF0GOU4F9HWodZsfmxGWByj6VtW8/u8Nnq4wO+XbzfoLDySS6pc3kR7xOzhG9Bul3nfUuddeOe9FSeev0FW8JjoSRMxKLkuOHrThXQnyaOxDmAhovm3cT0u4JNO1XMFq9iuTCTrXw1sT0ovMk5z0Nechh3ScKWZ3J+bZ3ewNXenTElluc6VcmXCdncwOnVvhky7Cigg5+ZPE6Z+VWq4Xmm2YLwZ5dncmsuvHimk6B+NZ0L5Uo7DHALqskSX2IVWPHPZ3Il0vT3Ojb2ScGR2ocWq82XvS9nTzlelEnC9/5vv28zn9UPDImF58MrzdvsDOyc4Ko3oSoh82TjisOy5R4fiAWBaklqvj50tutll8ugrZqxeUxZTinQwDa8omSEg1gIMucm+uuqOEPVpmaF2sySBI4zw75zrz4t4ndByYL3R8aEdKCwpNMGkPNccdxRTarYA6SNVpKqcAkIg0aDi6GmufC3edlMOcMVejXYyNOdZgq/MWtaxCNih4oghoXInugCiwCNWYGEFIteQ7aHZCxSDxqMT0qhaZg6XYhU3II4PoQFjdqPfXJJ249CrQhaKWMPnzKLHNH8BGTt1zS5OBnPKlWA10Ny2cl3EC9U4kJloWTJWi83rZ9DlPanRFz2eRteE8ljE1oKUN0MQRIPymrzzNtQspdKUo16HoyCqqZI1FXKVCnKESXzVAlIZKDAS8JiliSX0ciESdBYgoiUUw9KsHNcYhsMi7UWFmMSHp5VpCzZJsMaJEuFNEVvIxA3E9gQeUBwaIihIBgTw46FwQ0/JUsaVVALgToxF7g96OUgRuolvAyjjp3y8me9TGCczYxiwZtQmYPoCW1GbApK8mzIA0vZlSJ9HbAq9gq6N7MUYVXtYE3sufbhNF125og9ubb1rCnl0gc1ulmea/0ojLmRzcbpwBjm6n2uQfN6Yom5xWLUq5udb050SrwzARpajMelTgdKsUZZRZDbBgZZARaoSizPZJhhPUGzEaGIGEpxyYANjFBrDYQY8hIRIsTgLi2q4OQBU+j01hyOo5WrjKr8Z1V1LCICxqQmRAJOr1AgZBB2WF4EJouSZclCxjWxBkqqJ//xAAwEAACAgICAQQCAgEEAgMBAQABAgADERIEIRMxFCIQBUEVMiMgQiQzNDBgQEMlUP/aAAgBAQABBQJkBgRc+OL/AEEOAR6YzHyZrhAQgXLQGVchhYecvjTmeNx+TDKvPfFXPVkruWyciwpEsBQWhvrP/wAgz9AzMxO8j1Jg7BUa65inDesVsDJIbKhOouMFpuVHuXM86hKbvIu2vHW0la7Npnu60VL/ACsr5dVn/wAbPUBwdoPo/KekCkwDA/sNTOpoFI7ZisPoncyFG02+OZ5DEuKj3Jce7wr8yxCnO8ks5aWoUBsrK02cXlm362XP/wAXMDQ9hcrM5+v0ojDJBiZhzkt2IPXtoBrCcnPyJ+tGZkTpsAHqLu0rJUPlZa+XYbSrkGq2znN7IWvn8by2s/8Ai59DAJmLMwHIUwMRAfmD0AcHO4yEUGD0hELYg7gErOs6EsIDInegjdP6hqiZs0E2aekDLVdxPyJtsFikLYG/+Kev0DC0VsRSIpzFwSYuAQYpmBD1G7g9T6sexXlCNYszmDMsAKVVYdwCqfON6Bsl8YYGDqHVphhA0FjYpe25x0IGB/8ASHUn/wCDifsdz9HUT1gi/GEkxZ0YOmzk5MH9vSZEVfl+nTM0KwT+q/ryTOSTrA2QgybOlUOQ6ZULqP7Egg1WBJ+PwWJAnN5yFPMROFz9/u21ak91Vv8AXJNgpSxK+V/6bLkqisHX/wD3B/Yg5XAhOZp10IvyPUDdluwRFiZh6i5zmExScb4bYYwCM4n+xmGQckN2y5ev4AlY3+WLia/FaWeCoJCVcKPkLdRZzbL6nJyMAq3jsX8tV4n5JfkW842Cplazg223Cc2yvz66GvbT6d1rUEEffI/IuvJe6y+Vc6yheNd56P8ARdy6qVf8nsK/yTIG/KLpx+SL6/8A2+v3uhLtol3K868PksvJ/wDvehzBhvoRj8k/sei3UbuZnQA9A5xsWhOJ/aKNYT8mzglgQ6zf4ZJIWEAQdQt2rYY5mwED/I2Rj1jYglBtmVk5Pwc5Y+s/Q+M6MDYicjWp9+QvMa02VXOlnDstcM6oHtVE5HMNy/j7cRHWxXsSuLzweSXSp7rXK12qicK5y47F9opq/lV8I/LWk8mpkda2Qitoa/l4ibE5XJptDBh/qJxB9EhV5fP2lXLaifytsvduXbTVYWf8lbXWjiyrzUoysHX/AO6/9hBBMwmCbRxsG/qP7A4hMziLM/GAjVvUf1Zdp+lcaqSYG6ELTbte4zwtNpsTDiYJZao3xKsRC5xvmIIuWlhMKtjGFpuCQflmSu3kWM1fJet6/wAlcXsvd55TGLLDc2vD/IVBeffQ9hfB97aeOXEz15HQ/jOWfHdZZyrmRFgt+VltljCxtVtfXfLsAS72WJRY/Gar8gjxmwAcy6zxhblYPcgV7tpW2V5buqnktZXbxa+OGr1az+qMUlPL0l9nmsCaojKs4NzecWh56srho/cH/wBlvrPaNgnBhGPrZYrGMYmGgbUepJimAweoPTfXYj5mYDibQN1n6ToZmYDP0E+IqUB62j1MtabMRV8SgByyQOdGPyrreyMDUo/u1Y2VI9aQ1kAgiZYljsC0Vm0OTOpW4A+LDRRC1bRQVlGFrsKGfGULvPCTAAqO/fbSmtjZr3prPOfCtxC325G51stIROgnLCDezXae5N7cldbSsbsWpKafkXwCTKhGYzjclTRVbizbDqcjP/2Cfh+4MCZmZtiYz9YyKwcsqmFcw5B9R+4TPU2eoOI2cBGd2BBHZwMn1H9icTYTPc27TOPJiG05K+VaacBtVRidv11ZXXxJkKHLtMKI2VhbM1MOJsWmx2cE3hMSy0wXfIg7DueTsgGaGBtZ8sKcQDaV1DyS9iJWuxVVWEAHPeQJnqZGScQHMY4m2YLDpnvPZHQ9Mkx7PlUw0Poh6yAveGcLK+TYzrb2OQFHujOLar1fv/StyPZ/7/8A8x/aLjJx9Ga7HTWdkf1mfrJnpMzEJwc9ue1y0UbT9WYgGD6TU6oO3zn1n72Oc5YZIbYFDlw9YHk78mJjLZxEtgfZScQvG7g9RnbrWAu5FIVQmxtqwGIjZ19VUR+yMCHqK0DZYAFigZdNQGhK4rCx/iWczOSDGw0T0Po5726Nnat0Hh7iwt2zfHftwsyBEUTJ8oIm3bDMr2gfEZiVVu+O9hc2okz1bz60KMHWywVhucTOFZnkf+//APP9/v8ArBkw4gHYGDjDHGQuYejnEHcwPoZB9Sp+WcynAjdwEZLCfsZJbtUOB0R0D48nU5WqA6S1/iMzaB8xfRXABVfK6MrDZY7DUfKYO2Z48R7sTbaVlAVivLG+LRFLtb8WQlmsVSE6m6mUtUJZxa3CcYh01xbgwHE2iNN1YK+ST9Y+IOJuSW8jNs0z8s4Ss9J2LWKwHJ3hGrZ6reO3XRIz9EMSBhh8ZmAjND+KNyi8s5rGofN0auirlcl7TxujxLNLRciWqwYZmf8A2L/TM/Zg9DAVH1notCe87QDMzgwZgztK1ybFwUAA9TtG9R3DM/FfUkbMfkrHOJnEMZZmCYijLVIBAwQoPILV6wxiSxcgZ3LbL/aELkGsTLSrIliw7I1OxLrkUoWPIrUrVnOmjp6Jc2Xvcq1h8jNs2gJTAc6NMFGHxZhgK+ZumA+FyVgfMBj/ACidz+tgBxY3xXJiMXJrZp2IqQ9z5Afqv1JIYepOJn4oDgq6nJRS2YCynzClWszE8Psdvkbza3H5BCi/aVnb/wBg9IfoQdCen0DCBlQYUYDOR/tBg9f0o1rJ+K4wCIwjelcJJi9sksnqV7gaCf1mdnKPXAOkrfX9ljkHFvuMGzBWsMTkCOu0RNJZqyqOiuxTi2GOiBx8IYx2NVTLFbvtIGy1dWENeQ/9i+IDiKhz4zugWElQWMFghPRYEOuCEAV11OxKf7tsjfqtvmy5csYe0T+o/vW2rZRiT2F+NyATGwGRM5iMBP7qDPIFhszC2yqgjgY/dYVUswZjCgnKH4rYAK3StF5dbQHMawCU2Pe/+vqftvodT0me1GYaWhqYTXteoM4UAQspUoAVOsryxcBR+sjEJ6b0Xv6HQGFljtPSDOq/I51J9RH+YGogs7fDBV0PhECYYuMhtVWzvMdwZVWdrOJq6uS2qBRXhcgzVYKVMetMIO08bCviO1mdIzzRWnITSL1V5YbZXWMqiNHrNZqIWWga43CqynYtH2aGkJDgTUkse07NeRMoV1XZVRJYoM28YNrT+rByVb/InYfbaNWRKawUZgozkzPyQxGBjAmCgiLnDTstkmK3yE872yp9A3LfQWaU8IghmCqH3s/0j+xjfeQAMEg4OdZuY5ydokZp6gkwdxBqNSY/Rg7n7PcVfskiMTMkQehOBsYqdZCj1g7GcTytkCxjk1zJdnTxTbvIIUjSmhXZRhbW1iWAfRy0ewCK2J5cjJwtaufFO1bp5dV8bDkXZEOdzQ5hyHre3bzYlr7r5GmTYDZoHPkDnWK3SMSvJw04o+F1cEp7i05R/wDFBdC/Zc4yRBgw6hA2qu+aVnq2YXInxzd1CdpTWzRVG3pC8ZzvZ6UtpM6kND6L6bnfbWbs0otauX8p7LOHv5g3V3LVJxbjcv0o7x231+ovUHTGZmuQKxAeyuRDrKxmbwkw6n62mZnv9D1J7shnZgOBnpVLleoYWMOVm2WBw/l1C/KbhFt1sbHSECJWM1V6DZjGXywax7AB6rb/AGH/AF1puKqjhg9beX5G3VNyQzGytGBaytCtTJGesC0bIj6neMxC5wUPzP8AV8wOckxWjZMGQDiytKdYHADX4gqa4WIKznJ1Ajr8qgScAVjCzuAiOd13+jgDRbVro8Z/QGGJH0xy2CwWvWesrxsijBWA5fyQNDZ1v3QDvdycruM8OwLTVnT6x8j6AZmIFxFE6nocn61MAExD19V9L6zPR9JgwTEMX+yjYns5ixp+16gmejnBfIrEFvY112GSGEqGJr5D4kaa9bajywWqY5GpcR2ytVVVlFnHsQcT4L5RGFjx638rtmLaQ1TKa6s4wykthcHZWwrYLscRNrGtVkalNVssJmxnpBMCL8m6FeWUmzaJ857SoweGoclqitfkJHxi4criuojYaNXGIAY4VGjIROjGOBUOn6IPTETRTPiIBvNYwmtapUuBmb/H0mcFEj5VwMncoNoh1ehkWeRhKLNhtOjCOgpiiEzsnoH9fr1JbrIxD9KficQMQSYD8qissXoLiH1H9UBjmesE/Q9N9oPrXMKaFG1Iww3Jg42VKtWS+o8pxS2VILqTqw/tkBi/+Kqr5GnEarqh8WOSRuYLmew3Ax7VJyGNTsjJdrK2Nr+0KB67YhGPFYT7fDfBRtHbDnVotq0jksGVT8VOYnxIjVuBpK6/HHy5atiNA5VQFeUDLGwtEbxq9xIyIqEx6tFB72jdsMhC2RuFQfL6TqeTvabEFVUhvXEOVmTFXryFprFTEC9tjAJEQlVN+xS7UfoACbzII7+hDP16/XYmQJ6g/S9jM+UZs/SnU5BJTH1/sU9Yg1laYmgnjMNJX6AhwJnZBgHbqtQFzHdTMQf2QrEzLbP8gYraWIs2IsoXyW4rAdvl5PHAcxzmUgzQy9MMMY78W/fFt1nuGjXmKOzawDPsjYEDiMRB/UtM5Qf1BxEOAuZn4e5jsHHkwq3EByFAHkawFXL6wMS+3X9o3TghZmHUTxAgYVvJCTPiIGxGMFnWZkwdt3jolXCE4gYa52gYTZcCFsEZz5ZsYxzYHmcTGZqcnqbGfoDI1LQrkpUWnjVJa2zMJ8hD9J/XBgIh9ApYFWx6QPNlMMKFaxW7AVGubZgOZuMt0oEc4nq/7Vut9ijYQEhrDgM0VsH1UW4mlfJS6pqmzmDZlw6tVX5Aa1llTCA9jt0KiuxsRbhg4yCpr/VfQ+Wqo1geuyuF8z0GsZcAz9T9ZBg9UK5B0i2Y+kcGK/f9l3CgNmECwe3d08NOT1Cs8ebXwo/2aQWMJ/u1yfRAylVnrP3oViz+sLZjZEUw42UYmrmfFH3M2hGYxwV9c4jscAnBncUnBXMA1nRmcQvFncsYQQ+p7H0D94xAxgcR2WxfrOQX6W7xx7TYkB+AJh9P0VYnvP6zDiZCgHyBv+oDM/Ww0HcHrYGsWVnEJDzyYHl1m4KuA0/pK2wX+UysZyS+cbAD1if3a/p+6c/En/GPX1bIi9lenb1J6Ez12RnWYLDOCJlkILxBuAe/IWgML6uLyJqkYDD2zyV4fxkD1Zswf1XGozGOrF5kwdfQMJMCmakNrmYcwg1zBiNDaJjJzPiY39MQqyQAmEERSZjaaHGs0MrGgboa5jZhGSVmPrPeRMzJhPXr/o/Weh6A4APYE11n70fY7lGPyUzMrJVttiPVwQRMxfnLe4JnRm9U/uqQmNCoEbKzPa6iDMs8euAGcJZWRgq2s7AEbutj13j9jEyD9ZgbVPX6QCGhgoQxPiXOYiho2Kp5JRhlaut1ap5c2AG717RWlY+Fy+N9aVndbN19A9+gGSx10UbEUHGupyZ19bmal6wFxb8Fa3YBtjWDuUqJdUSP9BsTabCB1nkELYfYht4TC0Vt1EYmbQ9E5+iMzufqeh/S/Qn7mOlrmMfWxiv1uTNyGNmE27LQnMHqpxHqPjYgoVaNnNTABzkDUzOy/tV6OZsdScn9+oi5IDfHJEY5Kyz/ACKuNnbMB+DHsz0mcQEA/wBpgToFv7ZgxKggIsMOM7YhJ1T113UoEgPx2xHth0YahZQpBV4bDnbyVTG4qAIu4419ItLMNWhQaj+pM+Im2QPVSNfhBZgG/wCPlb6TuJgiwLjPyf1mZnvxiCvE+Gp7gKmdGfATboLiNjBztiAZIHZXM1P1kQ+v0Z+/tV3PojHM9IJmA9BvkYPUmH1TG+UM3+QX/Jf3MT+oJ2JQbZ1nbEdQ5gA1YjKnvPUVDK/7fpgwgmZjudYM/Xr9HEw2BMdz1+laEgQBjDrC046gsbFUWEPN9RuGhfANmSO3ycIfkTgrhp6FumDdCzMQHybMxOBMiM2pMYxArQMglgwScT1g9AOyMHMRsx/nFrVJcV/0LZAq7a99Y/YJA8kDZgxOgTP2HOfMPFt3mYzNYQcwfeD9CINSQWlhEP8AbPf+2HtdoD9Yin5zY5SzDfCxbK/HC+foQjM8cyoG826LRTiL3PV/JGXEzktP2Bkek/Q6mvX6+8nEPZOPpaSyrUMOMFjBjGYD8vQ5xPWJjCjeNxFIK+O1oDAYfiNuixaA4mcxTqNi0fGQTLBsp/qO4OhntP7NrBLAcTrMyAC3ZbMtDRRF7gxkVQHtidVbvKw65dfoORFYFQsZVyEeatMDLLq23W0MM9JmCFCZ1BiLgzOoPqfoYxjMzgEj6Hp0Z+/0e4DkrYQW+Y8RZtTkaiNaRB2e56NkFiR9K07+gfkcTK4zBidbf7R6ljgYznMdYPTf6PpmBulVTOhAquHq1mMhVwupQKghpVleqtUFPxRNV9GcKw+FakwHAPymjKKgFliraCGgeesZuhFInhjdNqxmhEWsmNMS4/441ACKJ8gNWJIMf0/Qn6Ln70n71WBoYBNcRSYepnMPUd2gYwAmYmJrkAdYi4wO5YuIikzUxiZ6nPyIizPyb0mMzHUWKe+pqwncD9i7UOxcTMXqdj6bH2vpkT9YIhxnHZ7OMg/2/Rh6+v02YDCcfWfjtMxCJWo10rw9RgpbAStFNoYroIjq5IzZmNZ2xwDYcb7nYfRtIi2nb0KtqSSjHOUGYysszgAzfstMwAmHpdckAKrZwupNn/WixQAQ+sZ2aMpEH0ZrABhh3kifvMEx9KZ2JvtNYWxOrBkQHJ1zB/bsz0OZnrYmH1VoG7b5IDiHGYq7EAGWVRVivF1zf8q/1kgZyQcDZRG1hn6ijYrWTLFVQgnWGx9KYcYGc4YjWOuv0Icanof7e4czE/SjZrFwv+464Bg7NYKhNtdtZ8GnnOQ+Gt6gi5DAvDgH1LdxgZ0pwTMHDjEAyc4mww4LutDkurpC+FlQzLFGmGaBMxRDOgfQTWbEKuZkxepuIQMf7usF8TOIFyxxGrniATECzHxMEQ5mCBnEM9JnYxTiahh8lmOjX1riAwz0g9B6D+xSV1hoqCDWMy6nX62hbMx9fr1M/Z+gMxPjNzD8j+2MZp+sQTvOxm8LfE9wfRyFxkZKnPy2+IwZn5M20f1X+gHxoIRBfPIcEzJE/wBsWgGs8dod6nY9D5QkCE4m3cDEztYc4E2n6/QtYS1iyE9KggYAk5ULk56UQAwfIlNm8apPKonkEs7XUmbMJtNp1NlhK4EA7x8usDJYogVlOu0boiA4mxMVcTboGDGVYAEiB8zJH3rAkZGH0nUzMjJ7StD9bdu3xz9H66xjWHb6z2e/tcCZxP1rPWGODAp+v0YTCnXYhGAJ6w/1HY+x6z/bZF7A/rnpWJmZnE2zKKvJClKTeLbH1aeOxj7VgrTrGdYpLEq6LMzAyqqYa5t8c9MSQCZljMiKZ5SsuYNFzhVBiTaO2316QtscETBgJEM6hgMZcQZg+gTDF6hQfWCJr8F7P9YVEHxm2RksCqgBu9yCPmHzr6xZiMk/2jqYBghnZnpGQgT9en10sOc56+/UAdj1/Z6ZT0zTMJWbCdNG6i9KPU2TtoQRBOofQev1mD1/fqG7WuVqGnjQrjX69JnMNxUI5djPSICbTeqzyB1u6Z8QKzyr/HAUnMRIfjNhAYHlkzP3iZ6GIrYNr5bsxBiM0RJajVsW7Bgq7tpZZ3AJkiGZmTMiFewMKDAw+tuiMsV1mMkev6Ov0JqCRiZMBWMmJ3kMYWnkM2GMgT4sXXUKMwgCA4hOYB2F6t7r+h6k4mfrPXZnp9ekzkrFQwrBmKAx8akOhqaAzMRenfstAeswTPZ9c/5DFGZgfTf3Ud5wU6NUYfFYfv1OJ6E9RXIrFhMU9vUsY4lB8Y8uTvHYNV/aY6me85DbQzueMmCvoKsdOxnPk7QZO43Lh69KoaFhaLaIz7DvPWPtK2aZ7mwgOD8jCpUCHbORCZmAwnJ/2g4m8Uw/JAYUOY5+UXJYjSesK7AZWbkRp3EAWZhcNHqKjszPWJ+v14XFYmej2DBF1mwUEdj1rzCfkyrZX+wMzHW2IThg3yGAcADZZkGEf5APkfvE9IHgXaEYaohR/Yek/sfGYUIik7Bs/W20yNU9WPz7aWKQQw+iTA02gaYUz4mDAm2Iaw011JbBz36yshRisq4+Yzqo66UZnkxCxMJwM/RxrFXK6kRTMGHBg6JGYsbuf1G0z2Z3BmEZnpB3PGJ0Bt9FomXVkArFY1AMNdhC1sZ7bUumIqM08bwjSBsrsRPWF8w/Ka4+hX30QVxTAMnbs9/S9QHC2ALAck2T1IKxl1IM2mZ+vjMiev11qzAnaZyvU6nr9YgLBdhgECFiZmAkMX62mZnE9Z+l7YsM7ZIf4PkmZhgmIFnym0V8TOZnENh+sieTEz3vqMh5pqzuBFsn9odScAxhDidQwLBiMYvQIOcPMLNpmerfGbKYQJ/uPU2M1eYmuQeoGxMieN7YaTFVRWoCjuCu2yLxUEFZAPJXiwW1cuFTRPOolhFhUnHkiWPs64c+vpOoYHlWLOPiei/Sgs2mJX/Sw9KzCZM2xOmjD5TqEzQzAEykImO9WwqrDUCPE08Jz4sKqAQdHZmOcQn6z9Y6xPSE/QMXEV1wMEsuqowjnuH79JtNc/YfruBRjGISIJ++pj453OjNPkDkzBzCTies1mD9t1M9BsQmKMz9aEwAiKYRNcxfjMhZtGhfUHtVHxHGsY1DxpYg8qpWkwbYnHUTGBZya0FvLd5u03lfLOH4ocFSDReqW09t7eqe2TDcOtoeFPZXCHiX5PGtWfjOTRRxDjbXE6MOJVgEzbUbBo+FcZwGIhxDqYTM9GZO20/udQBoZ3nxmCsGL4aUYhZ6r6BnKn/I8KPDsDtPWL6s0z9GCbARSsPc1mTNvswwGZ+9p6wL1gzabCHuY+gZnoYzuUbcXTofWYGxCRkmDMBzPSbTMSrMerB8WF9RBgR6vnTVkrRVZc6JVYfG01WBFEKBp4YlOYqKs1Ym1HrVUcqlNawsI3MCz58hTxeRPGVmBCswVNdzIwtq5S2cXwThrcGpsruTVZ40M8KTwI09pme3M9taYaHjccGHi0T2dMPCqE9sk9qhn9W+lmT9Z+qwZZBmVrrFQ5WovF4Lxm4tJCc3kz+HyLfx3IonxL6ToxixgAAKhofTeL3AGYLWNCP9GZSmxenMaspG9RPWYH+rPx9JtM97ZH+lYGzC8VhCRnaZmJiYMzFxG6h/0MpZFrGDgNmGcO5TVZTlKyL1ameIZ8Qz4hjxDHgGPB37irixOT5Q3IxLWsliOCKlytOQORWpfzovuLJ5UM/45hp4rT2tMqR65U2o5G3lDBxrMNChMBMKzuDubETOZ2IW6+BGlbTmfjszvP1nP13MMYMYIErWxrK/x7sFHHy9zItiX3PQ1NEHOWe/rnvqTLzwuRLavE2jNPDyIymMcADMIlNMwojdxsYP0UIGplZ1TyAzyQ1iFcTE6hx947mf9PpFAI2hI+v1j7B++/raZi4y52IUmFTCkAdU3bOivHUqQ8dsxbSrUXC1batpTYLBrg4ms1EsuqrZuTQCnK1jWWll5VhnuWiW+SNeEaq0mHRgEs4s8VPJh4zCGhxDU4mjz5fQsIg5Nog5l4g57wfkJ7+swcunIurYNyeOqe84bT3XGnuKTBo88Ympg2E5fAr5S2/i3WWcHkpPa3CeCyGszUxKLLivCqrnvuLSL+ddyEW25AbeUT5uVPPyJ57p7i2e4ae6nu1nuqjPe8cK/LrAtcOX7ED4rLZmSQVIinDeWyF8J5MzKmawIxhV9UHxI+Ovxgn7z3MTWaTSamamYb6xBMnP6+h9CZ7M6g1EAzEQAh8H4sMwWQqpjHWbH6JgERjW1N3klle0qt2GMffJqDxkwaumtbjvAxrKAtHszMxLGWUXlZXYGhrW0pyMlqyswJrNZoDPEsPHWe2E9uZ4Hnjsmryu40xEptr9mnkr4anmn8WkX8bmcmizjOLOVs9vMqC2c/R/yHJRzyrGnuqse4489xRPNRORaHUg543G8iNVTQWdbQOUZS5ujgpC4EFClWpVYyIJimO1E5gq0FZMbOT9YgTMwZq0xBmXj/B6TMGTDEsxPIwG+8fAHxmFmgmph2x6TM7mZsJtNiYQTBXNDGXA+iPvuZmZ+og2mYWWbTOsOM+jWmZhMUfasUam7ySxA0pcvX6GOMy6qYKlFV549IzFvpVgSFcSu4hq7g8OrKHt4hXWwfXr94mPvGY1YcNU1Zp5Sk1Vn+RxFQ6/kl/zpX/yOfWPbcZUHG/IUH3XHoHjbhr/AB/gMTho3FfjatXxs2WcIBeIv+flsBzK1xMdcUlbLn6ZxpV3U51e5/8AEWWKoKvWIVAJr7CiYmuSFhbDZAmSZ3Lv/GJz9bGBp+u4ThT6/v8AfpDkz0OSR8oDk6ifGArFCzHxIOfWD01M1JmDO4oyTVgYmBCMRUJmus7MCnIwBkzOSPVUDkV7z2phqZJqZpNItZWJ2tjXQcq17YfR1zHriv4GY5MVIq/RE0zMMor5OIPggoZWcpuV1+uz99D/AEes9Y9O0qusoNdotgcqbK/ORxu7aLrE+YF5/wCBxeUrKqlvxnjfK7iixWJoB89qf4+LS/m5PEL8mzipU3sK57FYeDmewirqt1bWBuPyGX2t8XgXKLOLcoPAvg4XIEPDtjcW1VUDVifor1idE3j/AIx9RBkzH0JjIcYWdmNP1jMyBATMzskjM17GBNcyv4xGzLPVe5psTtWwLMaa2WW/12MStmmnyFYEKCYzNQIqgm/j3UstVjSvjuDZ41X4GDbLMta+euV21ke9INvIseLyLYt9rLu0e+w11cm1lO3i93WYx4rErxp/jWC1BPMkAWfAQvWJ5a55K80CxCOTXRbytrLl5ti1UMz1ffpPT79Z6z1jIHjIyGvkK08c8eZ4oajMZD8MTw2Vz3XMqnE5nmUW1vDOo3PoSP8AlqiKuUeTyv8A03ev3zv/ABTCpmdZuYSYqEtb8qipzjABhMJ7Hqvow+IE7+/WCBoR36TuAtNzFw00VS2wYAmCKNWsqawVVBIzTfs2Yi2TyjA7mISQf7ENiK4M5PHwrcyyuPyrbIpE7mGMXjWtE/G8ReE9Sp9Iug4lmnGNleW9uzNqwaq6o/4eYLeM9b+MwoZ42iUTxiCtTAiQLUs8lCT3qLLuVtZXckZEsZWWsCxJuGmZ6T0/0es9Z6z1j05ldz0y50Ee7mUwfk7hF/JXOx5nKx/KkT+USHnUNPcVZXm2iW8i94Tn6pseta/yPNZ7fyPNos/meXP5vkT+bvn85ZP5xp/Oz+dWN+YR3H5mify9E/lqJyfyNF9BHWemhjDJ/rHPx7E/WMAeuMkV941JwRDMdn7GJmbZBB+lwAmDPU+sydgPkWAm03MYmFjM5mOlwsLQ7YVcuXxGjrTdHWyqeKjlVvxuPQ6HhxSov96BPeuw8V9r+1ImoQN3HqFVNvIawDG1V7KqMWjJXeVvauGgEFBj51S0WFiXmWM1yo4TGHjmqHi6x6cFeCzi3huk9neIU5SPpyxN+SH83JWDm3T+QafyQn8khn8hWZ76oz3VZnlWbiP43nt83Kmrfu7exd3SM7O349EtvbiJOWi1cnzrq1iH6zE/6UtoWy9g16jLeGeGOuv2JpkGo48DRgUNZzCxgbsrmeM6t6kZZ/6GKOhiOvariH6UduurD09YRiKvesRci1MBe4ydLXstaxhj68gAD5mZtMzszXM06xia4QnE7aCtslFUmZlXIamwfkQ7WVIy3M6szZmcQL3rmNcyAchw3umJ8hrltrWvApMA1KW4ZbUvDHorbxCrV8iPXqWWPVCmJgReeUr8x5FtlwRthK7xm1wlo5TT3DFvd2QXv5fdGV3Ksa+pkrbjiu4cdp4eG09rSbv45TK+Azo/FuqHj5azfkq3uHUE2BS3kXx7T2uT+HTXlK3kn5Nc850GBD9J/wCN9V/9kQK8t4hJHDvEam3GmBR8WBDz0nI/7ahNW1/tMzfBcZP+5WCApNOgkM0yewdGMA+apsfBiNUZ4doteGauVrLEyDViP6sVwqgDEOcwDv8AU/YmMMfTMH9dSSExMND3MQemmYtbkeTWPZk5mOsmes17FeYAtUz9KkxNYVikrKOQAA2gs42Zx7mtlvHKgrGrhSfrxkRn2ATJorQVW0IYK6gHQZCV4K/Lx9DykkXKFe9o1lqQXWGefE86wchZ7gGe6ML7xNIjPxy1dXKVaXpgp+SsUPHsRZ+Tx7wOIy/Jq2AFTEU1PZWeHYZ7G4z2XJSFmgxZEBZTWFbXB2nZgp1LMMvVXZBxlA9v23Dtz4LBGrMFYC64h7TxTVoimagQrmaQKJmZAivsBjHrMAxgGAXsrlSI2I9gDeQtB/bPfc+Uzgkd69qcT+xCgRjiBfj6HyQWHH9piDAl1Qz7QqtDatyOO+/jAgKaAVar/eviXENYF+gMyutYtNcZK1nxmgMFO0FLRLW47hw6M4Fac20W3cmjGNgyQpMYmA0174qanSe2VonEQ3v+Oq1vGr8HipdQ346syziaD2rS1dJ5XECFgyXhVqxLPQU4HgL2JwQJ4K82ceLyCoNOQSIbDhh5JoyxSCNiDSvz51iq45bSrmGpbeXdyTR+PLT+KQSyi7iGrmBpsDNQR40nhQzxAzxmeImNSRNDCcTczXaWjWr1GhL9rC5nqwbE+Rm2sB3JYRLIDmfo5hAw88owH+RcQjY6z0KDt/jNujGmBF9elm3fxsgCRhpGOR+hnWBhFtFSl2aFzEuaMi2Wji1iVihSPOZZTyGX2wWCtlYG0QNaZtawzcQUtM8FjEcRjF4Eq4gql6ItKaxkS2GhhNcAqYyQrNYt2ZSfFapDgD41j/kv/Xkd2fix/wAUD5N2yr8ecMWTjj/NaPhXUDX+QTUqnxYAc4GZx9NWHhrepvKl0tW2iFlFnic0onlb27zJRmsNw+IlHEa6VfjUBVMTEepXW38YkY28N6uUrzOZnomdw/XUz9eJWhpQg8NNPbutpTjBhVS7qczoRvRe1B1U2nKnM27YzebwGJ8UyJ6MJkRj0rdP8gBka5mO9cn0nrMiZnk6GQi1eVQFhn+3ELATY5sX4oGBW0FUsqQe/SN+Sh/JHPvzPeT3U889xPcPPcW583Inn5GfJyTBbyCSlrSvyCzy3Eb2JZm7DW2htro1rieR4bwsTkDfghw991dTryqxc3MpKWHLcHm0U8dvydCjkcxhZ/IcjFlz2mLybFND8h1Nt4W/bQenPsI5tPJS2YmcT0+rKA0S6zjRCvIY0/F6nqHmsY9LK0bkWU/jBKaFqT/RiWUrYLvximJyXpsS5bCOpiev2JnvEzNoDG7lrisejHJigaE/HOYiQLgwv9YwoaFzlnBnqWEAj/8AWD12CtWV0ImMQg59ITNWM1E8c07464RupljMTOIKp4g0WmeABFFanxVK11ZDMDB/qrxsOOG5Q4qROKDy/bJKeKPK1VaK+a4O55p7g582x9y2Gt2YX92stoqIrf3NaT8hpyOR4BPFPDkeCMFrmmYtGYOJF4JaeOjiEVWcmL/iqsaq5G/IrWblfl2lXSLyLQo5rT32IOek99XG5NLhLaVHmVl/xbOQzimp5+KqrTkY+rLNW81cN6A+6Se8We+E99kc1q7wbdXHJsKfyNgPv3B/kFE/kajF51U9zTjz1QW1GbL9tgizhDLUrrbS6ggapSzTxZGqqMdsBnKibfQzPG0VMDSsRdZ0YqqJ/jEL/LyK0JwpsOCRBMiLiZGPU8Y/HeH0+v7FsKxOBuTC/e5YqT4jQ5Ptmg4zGDjNDVoCQJnMXKn3F09xbPNZPK8Wq0q7IBpmGvCaTQzBmDMGd/WJ5yRbZ5J3O5s07JUZKpFXtK/jeWrVOMqS11QX8p7pmV8kmWl623mZmFptNu9oiuSM5WhiPVqrsSrkhTVzY3IrFd3IBPue1tzDya4eeiwchrSz9W3uPqoEThccXWW8Vd+ZxQvFCZnjlNG9vIqah9nm7xr2nurRBz7hF/IXErzrmjsbGXVZ5CDsYClc8yEW6tMd4lYxPIs8msdiYbJ5DBZGYzUmfInJBDjWH+3cLRME47JE4nc2wckzJmYeipBgacS8AWNx3PloEPJrE95UJ76qe+pl3OJmHsns2A9tBxySOOYvFYw8Va4FIPhZmXjYlqeM9s3jnjGPHPEIa5pNZrNZiazWazEHxKiX220Ob7OTKOUtce7wq48h9uDDxCY1FiSm1Vnt6Hh4VqxuIyH25ngM8BngM8LA1llZFEyxH+Ir4qzCbKXTleQ22fLzRbMxeMGjcIMjbYNjVxbwYfE1dWJwilId0ezn6+yopzU9R34NZ93+Xrw+hg4xZH4zLPAceM5Rfng5b4jedzPTAEBFgxh0gGDk4ziE5mYfpMbFQYMrNp0xKCHo4zMkAqMKCIepmcM5bOJvmDMAhWJmECAD6yVmq2AcYm72JnhXZfAg95TPfJn3qz3q496MNzCbE5gWe+wPfQ/kJfzPOa+Siz3Clfc9+469xPMJ5ZuJsJuJus2WbJNlhKTKyrkVqlj02MnI41QPIXIaozxo0NE9uYKCD83lfSqABsBX5rIOQ8PIYT3Jnusn3UHKxDyy0N6gGxTVUpau/jssNFpbXtUbfhUcg2crlLXG2zlmCIgiithUSr+esTyKYUa2dqysciyyb2tFV7Gufxsylm0/xmrC2Jrd/VCwMMzkRT0PTGJ8tRkRuxoJqACmDCs1gzMzPeYDGBh6gbB7M6xmZnA7s+lMySc5+l6hMDQPkMShq5niP8s0/lbJyLzyGqQvPbmeBo1JCpSSngM8BllRWsUmGloyBYjKAMT4h90m6TdIWXfdJvXN64WTfeqb1TZNy6zYTHxys2WLjJKTNeB45/hjBJ/hn+HH+KDxieSA4hOw3MBIhy0y0p5D0pWy2yu2s/XI5S1rZyWJ8wnGsWnkj8tCOJyS/DqDkJuoQFAmr8w+AoDAnaVjKquBWDNBnxrG1rGBSvMu8ddPID8c2/4bW2vtZsdglMxRifrPyBxP3tDD0TmbZJIzM5mZt9iAwuJ6/wCr8d/3zYzMzNYVnYhRguSIrEAnP+kMRN2mxmTMzMzMzP0oLSpc2+ATwCLx0KW1AX+ETT5+ERK82niV4Zf8rUjFfHVq66Qz3UhIUmv/ABpqZ001ms1msx2VySuBWmQQuRjHhyzpgJQTDxwI1SGaqIlb2Px+I6GqpKZeX8dlN5hUiaGauJSotNreJvNLCHNCJYrBgFpr3soVINJXxdjx0apMR7BWK+Ytif1l9/il12WU6N4CR4DBUCj0qJjWEwGf7v3+p+zgkqZ3PSZ/1iYOAJ3NYfv8d/5P+r0jFjMQH/6HF/rxhnkFYV6VfhcP+br1r/m1lS/8jXph/wAp1646/wCDirm3mpHWHPs342vF8JgUmeFpoynxEQrg/wC4Cc9AOLw7Fr4lltrkDJoQT8mmvF4yf8X8guOMq5stX/kcFQG+sy/i2F/I6nftSZUNGflR+RuiMFiXaNbzA0LEk50VsCq5lNHK+Lc2muPzuK6iziLG5+ZdaR9KeuPyTQfJUZ5EmyMLcAhux8TkGf7B1N8QGdCZEyJgRkMx/oxmACf7QBCphGJjM0Gdfr8f/wCUR3ia9YjN19EjCep9cTHWOof/AF8b/o4Y/wCXG/oo6uH/ADp/+0pH/IP9T/5j+lA/wcMfPnCWYwR//P5CY/GMh2pGbNWlHHSy63FdgbZj6ic//wAOoJ427LYEp5YqnL5K8qvj8ipaPyBB4tXd9n/kcT+gOZmZ7PpbXXkrCQDXCFEVRBWs2gCmfHJBaFcDsQWsI1paoxamsBRsFGExMY/0HMB6ziFsgTfveA9kwGbLMwQtgfv1nQmO/SbTMzFsMOTMET94npOB/wCWR8h39n1rwCa1aWVKn1ia4imE5+j/AOugY4nB/wDMjf0lozztBMf5tRmgf8lv6evMdeqv+nh/35oybUGu2eBdcX4bL8uKM36wlVtfUwY2PqPX8gR7PgXV08a+7iO7XalbC0sr0Snicc0c9Fr4XGH/ACbf+5Djji4iC5zDYyjymwWVuh7ilBFNYYv2x3tG8xY0r47eCw62eXsnZQGnYlgGB6N6ZM/2j0b0/wBGfoQwzUwDrMGPrOJnMP8Ao6+vWKnfigTrU58bTGsJJmJwf/Kav/JMTEPF5DMOJdDxLyvsuTBwLjPY3wfjr57G4g/jrp/HWmH8VcSPxdxh/GWg/wAVZP4tsfxJn8TP4oT+LXP8Yk/jU1r4aLRxeMtd/kSM6lBcBDXUb8VTw074qirUj+ZcHjJ5iiGAVgV1JVHrqsh49bH2dHiNNLLrXmvjUVtoudatjx6TBwuJPZcae042bOJQ89lx4eBxzF/H8XB4HHg4HGE9pTk8ep604XHRjwqC/s6Meyons6YeJSZ7GrB/HVSz8eNRw7J/Hgirg1rG4PHK/wAYAf46e2bxH8ZF/HYh/Gz2LxOJF4deRwqAq/j/APJZ+NzD+Ltw349q63H0BksoH0ozG9cZ++pgTqCAxkzNDCCfpfRhgwfSmAwWTywPiCwma9eOcQY5Fo/y4+8PNHhR5o00aeNpo2fEZ4jPHNOwkKCeITxiaiYWYSYECpMLPhNq5mubVTaqbVzNc2rnkpm1U8lM8tMNtE8tM8tE81E8tEFlJm1MNlIHloE8tE81Inkpx56BBdSZ5KobaZ5qZ5aTPLTN6Z5Kp5aZvVN6hPPTPNSZ5Kp5aRPJSZtUJ56YHqaapNUmaxPLTPLTPJTPLTPNRPNRPNRBZSYTUJ5KZ5KZ5KZ5KYXpnJCWluDfPYciewvy3CuI9jfKeDbluBdv7C+fx909lyJ7K+e0vEPGvB8F08Vs0tmrzuCroUyxTtiYioWnicFUYF1wQMw1OIqmKJ4syj/yLv8AsmPrzvDe0HJcT3Lme4M9wcm9jPO087zyGbmeQibTebzabGbzabzabTfENmJ5JtN5vNzNjNoTAZnvH12J6zM7+xM/ZEwYc4JM3M2Oc95P1kzedgAgjcwscbNMtCTkM4ZGYoztg2GFjjeAkzuf7S02nkjWmC1s+SeXEFxJZjitmS/3BguBD3AT3BjW9eeecTzieZIGWGysTypNqygtrnw18tcyuisjTevO9czVP8RjJTNaZ46p46YaOMZ7TjT2lM9rTPZ1T2SSyrWGmyGtoa2gQzuZ/wBP6P0GE/f+jaEzM2mew027yICBNoHAhIm3flM2geF4tk2737FnZOS6eMeTENpJ8pm+SX62jWGF55DNzGbrOfoMYCZsc+RhNiZkiHaDIncyZkz5T5TvPHLY5GwXBEOZ+8mZm5m02zDn6EyfrMyYhzbOt8iZX76wMTrJTWfGdTr6ABVQMno+n0AD9LD6ZhdhDCTMnPkKzvPYm5jn/L5MzyTzATzr9H6x1jP0ep3gzMx3+gTB9/oeucn6B2PQGYTiD0xD9/r9Hoj6TUV75jk6d6wA/X6/sJ3O4YPUesCwjrEMxCBComBjAmFnUISYXACk0aCXFCCq4wJgE4XHwA2rm1czXN6p/j1BSZrxlYdMr4gAQtiWlzlWOizRZhZnEHyA6iqcFusdswwOwqmY+QVSzjE7sOmZ/Sa5dl1gCkEDP+OaDOusICjUEzWFJaa87V7I6Iz2K8yqz9f6MGH6YT9D1MzBifr7BYsM49IvTnMUkj1gneG9SDk9T9fu3+1ZEbqL6CP/AEBGoIxsJ8YWWBlBys2QHZIzrBYs3AnkXHlUTzLGuhtBgvAhuBPmnmE8wnlhsyd+xaZ5mgueeexobTBawnkaeRoflPgeO4DTwoykEQ1jwa947ZRZNekrBpVY/GdOMy9PS1cJ7wAMGZUt/sLHUvPIcYcKHIPmsgsKQs5YeSxEsITzNts5AttY+S4J5H8XmtBa1iyvZ4zbbFvtLe4u0PItx7p57m2WWbU/QMLdazHY6BnX0cQlcbLnrAcZ8imeRZ5AIXGPJ3v35Jtg+Xo2zPy2m88mZ5uvMceZp5DPK08jTyNC5zsZksQFzOQpNelhC02z2189pyYeFyp/H8yH8dzDB+M5k/iubP4jmT+H5cH4blT+E5M/hORP4O+fwluP4OyfwTT+CM/g4Pwi5/g0n8JXP4SmfwtE/hOPP4bjwfh+MJ/FcafxPDn8TwoPxfCWfxvBn8fwBPZcDHtOCIKeCoNXAMFP48Q18Bp4fx0A4CzT8dB7EAewE24eN+HGs4rQtw5nhzfjCb8YzfjTfjzyUTeieWqb0zyVTyVQWUieSiZ4824+d+PNuPM8af8AFmOLNeJnXhiFeEZaOGqqOIyGn8eAvH/HNPafj4eF+Pn8f+Pn8fwc/wAVxJ/E8abmbHO3We53BnOZkzBgrsM9veYOFyjB+P5Zg/GcyD8TzIPw/Kn8LyM/wd0H4N5/Bz+DSfwlM/hePB+G4s/h+JP4nhz+L4U/juEIODwhPa8OeDiCePizHGEd6AGtTVT3xbgk92ufeLPeie8nuWnuHnuLZ57p5eRPLyJvyZtyZnkz/lT/AJBgHII0vnjvnjunisnheeBjPbGe3ntZ7RZ7NJ7Suezrns6p7SrHtK57Sqe1qntap7eqe3rngrnhrniSeNZ41mizQTUTUTCzKTZJvXPJVN6pvXPLTPNTPPTDyadRyqJ7rjz3nGnvOPPecae74893xp7zjT3vGnvONPecee64891x57vjz3XHnJsXZbUCGyg102UTy8czakxvDhFomlM8VUH4RJ/C0QfiOLB+M4Yn8fw57LiQcbiiacdZvUJ7itZ7yue+qnvqzPerPez3TTzvPNbPJfNrjCbjMcia3zx3TxWGe3ae3M9sDPargcZJ7WvPtxt4BnwCNQJbXgD14tfQQTWazWYXOFzgTAnxmVmyTyVw3VCHk0T3VM95QJ7/AI8/kOPP5CiH8nx5/KUT+Upifk0saz8iaofzCT+YEP5ify7Y/mGn8tY0H5K7F3I5FNJ/K3z+Wvn8ryMfynJn8nyZ/I8icJ7eTXby+TXaedyDPeXmDlX591cZxrbLOT+QU1Deyf5Af8s0unGR/c82qGi7K8fkQcW7U8a4ThJ4q7qLLp7G+ewvJHAvx/HXZ5VJu4/8bbn+Pvx/GXT+MulHBspt5nEbkEfj7RPZWA+0snsLSfYWw8Kxofx9hB/G2Gfx1uBwLYfxlpNHD8afx12fJyTM8iYvnjvJ8Vk9uc+1EHETHta57WuChBPCs8Ymk0mswJ1Op8M/ETImyzyJPNVPcVT3FcPLqE99TP5GiH8lTPefH+Wqn8xXG/LoY/K8kFmSnOasH8lYF/lLsH8nfBz+Qy2+VKf5DkQcu4s110PIuM81k8jzd4WYzid8v8igFDK23isg41sHGuns7zBwr8jg3Y4/Gai3l1HlV/xb5/i2g/GNB+N+P8UIv4sA/wAeI9Ber+LrM/i6Z/G0z+Mpn8bTP42mV8YUg8Gpm9lVv7fjrYOFVPaVz26CeEZ8SzxrPGJ41mizVYdFgsSNdWkBrYYXNeFUNXN0m6zYTdZss3WbrPIs8izyCeQQ2JMz3VePcpBeuvnSedJ50hvSedJ7hZ7hJgTCzqdTIm6zz1w8msQ8yoT+Qph/KUiH8tXP5dIfzEP5gz+Xsh/K3T+TvifkL3e6uxahzLoeRZPM5gufILsUVFm75cq51Uy7XUJSIj4rNFuTTYsWqxmXjVAPxQYKnWGho1FmU49mF4r4tIs4o/G2ZX8Y2fY7D+NUz+Lrn8dVB+Ppg4NQg4qCCkGeETwieITQABRjAEONLQFRBq2VmyzZZ5Fm4gsE8oz5BPMs9ys9wgnuhPeHPvIOYpnuRG5Qwrq0PIcD3DY9wZ5zBazQ2tPNieZ2jNasa14WJgDGMpWanSwvF/6chWBBmy5JGCMBsCbATeqFkwrrENZLeEC1UI45FdXyErsG4urwLkJaxILK1AuqM8lRQ3UQXVQ/lbofyd8POvIbl2sfc2GcOrzcXn5ou8j4+RhzmZ6mPtUdyeNaJx0Y33vtQvDUA8aoC7i5lPCM8QUhMMwxK2+W+SgMIOwuaH02E2sSIFinEVm3d0IDyt9j5TtVjf4z4zZJus8gjWTy9G/rzABeQMe5xPcie4jWl55W13sMsvdAL22ewxLWMG7P4mhXEavWajLBVVyqjyLCZkgbmbrBrO8pbiPpnj40e9EPuQ0S9dYl/jDcjY+c7Jf0eSTPLDbNshrHyvJfUuYHKVY3JbQsTncFPLgHFkG6nDAbK0A7UkDrD5E8iwFXhUwbTb6wZgzaZ7+sZH1ifj0I4f5Di8i7lp+PvLjgikuiT+PrEHB40HA4k9tw6z4uFGTj4HaK4SZKE3Mz+sBXAYRLA5dHNw2Wxz1rUw1cEWBiRsFNeQy2jVMEfLxbRNkCoyj4WxT4wrTfErfE3czNsPlM1fPjaGuGkAYXbxphlwfjFasJ5Uz5a8PyUAF+DbatgVRmxhBed1fs8uye4sINzvN3SNbmbfBQYdAdRrltH/qusDDHk78spt1lr5txg2JgISkWzshDCpxVtl6hNcT4lR8AM+NmGwbMDdtWzOeoQhXRSvrBWgPjCn4sHQKM9fHZrBB2MTQRlOTnORNu89YmfrYEhfxuC/49J7jjgfyGB/K8iCy+yk3XbFrYzFYCpnxE6gJhODuTNnA2eOTudtf6ruVlcbuoKscOkNJtDssTGLNiqdFbTCqtNmD2XGC1mjAT/KH0ditTbfNZ8tiFxusFuYORqo5WJ7ltvdOYeRZhr3yHZV3zCcwZmDC+JmbTqEbTMU4jYnrC3XrPkoxkHok4UAQ4ZtNSXZZ5LHgr8ylTWS2a9p5NR1ZP3/1x8PK2CNW6grjLkCB8oLVn9WJ2Uo0rUifEqvUs7jVYXDTJRvJiY8kI1YYEDxwCRPSK2TqYAuCwnTT0g9MiKdRuds5IMWkRq1M12HsHeV/j6Uja4NujF0yxUhhiF2aeYZNgQbgxlJnkasJsYX/zH4BtGSpA1muCzGwZylQMt/zSqtZY9aAWMyrqrNoJpuKUbF27w1eOMRx3uKB35awcmsxvPDmoNcrTosQ2T2B8FfXbODnI7yW6HUziL3FM7EHQDTGHPUVSD6DfrHQbJGVm2sDIQxKwC4D/ALT4jnGw8amUs07DBrMK3yOxLKsAyNhlfQ/2LmEEuW2H6DEj4uTWFIr6xls2EjE9ZgmZIbOTsBDhjNutUJb0Y9AwlCvZgYhUsMU5hGJtmZ606Gc9Y3+RgXAMylIVvKr7BRY+DUk8leGFXjZtowtAIMQB0FU1rUbrk26xaqrJYSl2y+W1Hqersn1NZMFiLZtSxur2rqTMZtG943iWwA2I5INtECMRYgsgoWyKqGy3jCeJlilggpVw1UWvsuUO2Cwj5Njeo9Tkzab5ZiM5ghxOyBGPStiAhlIO/q4wIRgadnCQOysdJ4iGCaknxzIcCNgHTpWby6gzTyLXsI4sgfY+XEfBAWyYaD0VWhRiN+2nl8da2+QbHyf5BN0x5Vy7bDGYwaVWhWYHLI0yMgifLJXaAFQQ0zkY+SjBDrqAR9BsTMJEEYicZVsqNKsHzHfWNdsikWKUrdsJjwsXIGPCRCcs3jsrbZSaDgAPVZuKVvIXat6mTdV81Z8QhRsVtvX8VntqnAqKrSGz/iz4J41JZ0oj+OyeMiJ8oeQoPhrMNJdBboUt2G1aNc9IrH9my6dgZ3hrsZFQsmve2R0SrZOhVdu+gW7nyEZfmpjE5XseMvPGYTkZ6xHXZdFlqjVbbAvntnl68lk0d0+ZQJDUmK9lbfDB21LkzEbaZO372KwYYn5qQ6oGYFH2nilYtE/7giKFd20U4ITAwTNVwULT5JNGaYKwJsVOJtg52JGBqDFWsRsuCCAcqBjGdgymCZhmJW6IXtGwDEt8iQog9SQSMqG8hiPZitDWXtQsjixrEeqKi+INaiHIlNqR6aTNHRE2xatrutTrb4SUZMV1cmswWp4tqkLuwmNlNfhZeRUy/wDIDV2dlVasDR3dnqSvewWpx4+1jeJCnop6VH1FdzqtdnbMyWf3hqVkNPYCBGysPqM4BM/3ZbZcuzKYvqOm2zPSEwY2YQoyhlBGK1lhRlFQZn1n6IZYpd22UzRZYBBX8WsLzVodZkwH5f7RXvM9ZyjKBCZ5Q9VeiKEtjhQpQ1zJMGyiAhwbGaB5qpBBZvkq2V2GaYPpMCALCpIDFUZ+vJmHM9R3oW76+v/EACYRAAMAAgICAgIDAAMAAAAAABEAARAgMBJAAiEDUDFBEwQiMnH/2gAIAQMBAT8B4R+Wu9xPyU0u8jfy01jYhGDk8h/BybnwCnJ2GZ+CDWVkbk4vxwRGazMn4EYKEJ1mI1kL1Qlr66zM/Cxugz6t+WJ5B4P8NxNSniukmLEYkQjes2rKjgm93rOY4OJMFrLocV9dY1jWNZkM0PhzU708c+W/CdI2I4azlOTyTc7xuo2mo4T48bis2OI1jcWswNQxPiTSYusxK3muZi3B2qWfh7goLI2pY3c6hifJmY1nBboeOsxb4R8f+Mx9sDEiEp2DdhoPIuC/xoW/rMazFYnUpuCks0CdpkIQhHhWs4Zi8E4RqKjA3CHq9Xqh6vVG4eqG+vhHNpzMnM5ina+qMhG3XyDkeYNA+3xrOM8IwXsnxjw35Q+2ZyDhuPjxjdfWnWXHtmaDwC2sRyDitZU/DLj10CMVGJU5KUp5jgI4/os6t/eOnr/Wdfs+rpDkMiEI4QhCPD+Ep2G0uf7b1Gv3e89p8eHY9eIYO4823BezKjAz1tRW3xJ5lx/4gMb86/X7B+yzr4RSjh+n1Mfu9RxFr6Se37aMX6R6nAxZkMzLqOU6BDOCP+f/AKv+jS6fy+36f5x9clvy+3qLj/l/X86e1Tp8pZ4cyHqhGQjAx6+3tP022/tCEIQhGQhCEYGA9Xq9UPV6vV6oRqEIRwxviH8GEYCG+r18Ks8I4OhSlKUpSlKUpSnBTodDxXzutB86s8I8J2Kc/HMXslOCl7N9mez2TsYmJS9kpS9ns9ntXslKUp0KdSnBwU4OLUvZ7PbmOxSnJTufF/T2/NRuTqOG+XEc3//EACgRAAICAgICAgICAwEBAAAAAAABEQIQEiExIANBE1EwIkAEMlBhcf/aAAgBAgEBPwHktLKoaKuBo1E2P2WF/kM+3kreRWxK/wCexFmdnbgaIOzXCZLF7HOK2/Jt+qf+HA0MRHJdyWZUlFinBdiZuyRM+yOyttv6E4n+xJaxPg+xoQpG5ENEYnk2O1yer2Kq5LXk9dvyP2JFbyMXjv4bL9e39FoSwhkEDQjsgYkOpqdYfQhPFeCzFaD7jck2/JJRj9iTg3ksL2NC9tfk2TJSNkKw7pDtZcn2v5NuOCvtFZMkn9zQlliwxZgRAyx/I34KNjLXXSKuEck4mBNjzrzI2SWvA27CtZG7iBNm9kbMteVydktVFwTyblfYV9it+9uCfFIYsInDf4I4Prg6OGa8iRMFUXbKzJ0fBPBa0G6E5Y0NFUQdsSIGoIkrU+CpqTivZ9hW/wCTdt8FbcE/oQ+Bojx+cJDR8FUMgX4LD5HJUnk7eLNCfI7TUn4NtUbyaCgsRhwJEEDOh4Tw0I5witkMq2SsLwQhljnECRdwJ4WGVXAx8C5NSDkVRo9l9eES2uRGpDLWHdvsTE+CEy1WJOCCByjb+Mi5Q2iJEi2FyNleBcjJYu8tsrcr7FBVkrCYiRkeFuWJYWPk6IHyJYZEicFryaSQKgrLou3PAuexUIIlQJQdiPkQ1jkcLsrZyWLWE8odn0Vw2KxcQ1AjYrYV/jHOVlDEWRV4XZaxsj/5mwpIQyODUs3JrIql0pElBrJarngXXJ/Igg1+SBmzI+RNoXZEmpGJNSMakDwxiQ2ckE5vYovkWH3jk7IglxwKX2NFc2PkcECTq++BotJDWNeSqEW4E3JBEDxA0dDRAmcmrJOSpBHhA80LIWZJH2IRI0RmMtHJRMSLCcnZ8jR8YWIFwVepYjnD8LNzwdi6OCOSfyWZdtlXwSVaZKEc5csVC3BVCIzBqNC5HPlBbsTxBAi6kaKW+CMWII4xIhrCxGENwcSQRwKpBKQ8VQ0dCQuGJEYWLHJRcYgggQzokjE4kngYjvD4xbGpz8kD8GheKIEXGxW4N2WklkCqyCGPuRci7IKyNwK0j5Y7ORkuSvWJNhNPLqR4TJBB84tY3cj/AJCrzOIEsMUydi6GWFPgxCxd/BEiqcI7IzGNRz8FOSxVwiZJgViTsgqIY+SBPKHiMSJ4Z2VSylhZeNnBIzn5yvBslMgtPSNY7INrFeS9tSvslw0QQyCCDWWdIZRSPgUfGEswQLyWII8F2d+MFsPs9dthkc4jHQ8Nx2NyI6zA0UHXk0xOJHOE9hoqjUVMNwO+GxLE4kWINWKpBA3acMQ2NNlOuRYu5EuCIKeXA7I2JkSIITFU1xEFe/F1IxA0R+TUgWGako7Jg7NWaM0ZqxV89SCFiMQNSjRiUMYkRjohioQh0/BBInI0cIQ1JbjkV0yMLwgjOsirBGLeHQlJWsftgggjyg6NsR5OglBduOBVZVRi1ZPrFOWJkknZGXmCYN2RIlyJf8G1oNkbI2k5OcOSWbEnBwQjWTQhkWy3GeyCBpmzJFD/AKUeEfpiTVFhCy8LycjsJtH2s+7g3s3J9jN2KxtjY4NkLM/okkkkny58X4pyQXOhMWExsYiSTbk2LWHiBIUYgRAh8iRAv6t20j7WK0oq2SOyROYFiyY64TJJJGzZm5vyO3JIk4/TJtYW9RS0KrFWCCP0/wCQnsV6x9lvsgfh6vdu4zb1fgSgZBrIqpec4aFVsddREEcEEECWV0STiBIZ2cI2r0L2oTnwkknyfOfprtPj6PXatuSSScNCWZJ/S+RpkjuLkgjEk+PIpkWNRVNalUkvCCCP6EEEEYgvJDWG7WfAvZ8NDukKyZOGSkSh3ZEkCUdGx2ampEeLEiB4Y0ymyxJJJJOZ8ZxJJJJPnJPPBt+TZdIUESOqsxV0fDFn21noorSKvjU5JxA8wIeJYmNT4QQQRj3WhnptP6tRHseqxVi902jEj5IHJwzVLlFWMiCt6/Hk1iCBM2FziRskTNhPEkQhNMRP6P8AI/2P8f8AQnwyjlnxj3P+JWX8HJWPsUeE/g2/ImjnHJIkp8oIIWIwlHg2icVfI7E4ULOxsbGxsbGxZVt2KF0bGxsbGxsbEkmxsbGxscGxsbEolEo2OCSUJpG5sLnyg1OTbLg4khIa/BXsff8AUXsX6YIIII8YIIII8pJJZLJZJL8UOqZp/Sv0V/2/TBBBBBGIIIIIIIIINTU1NTU1ZqzU1NWampBBBBBBBBBBBqampqampqakIhEI9lZKV/mcHBx+/nznMm6nUknEkkkk8k+HH7ZRxiS8FHybI2JNiSSSTnHJPgp+f1tpEp+fZoiEaogjE4kknw2RvVD99UP21gv7ZFNuRW0cktj9zRf2uwrtcCvVG9exWlEeE+GyNliR+xI+78D91j7LFfd+RNMv7Ej7bH3cH3Mv7n8G/wCRe1Lop7vyfc5PtsP2MXuaPssL3tH3s3cn22PuYvez73iVi/t+Efy3/wDB+9IX+Q55H7Wxx8FUhogXJpCNSt9S0tjINiYKe9pC9qaPsQ/akfafYfaP3MXsZsyR3Zs8IWGhNrobkTIxz4bYka8UQQQfzKrXsftJ+UVcmsmiWF+WOrH+ccpyVc/yLKejXk65J/JFema17R/E/wDmFMfqSw//ADG0jWIxMZggggggjMDWOs7fED45Lcoj4HLGpKtot0VqhrUtb5RHBt+Bu3yjldH+3YqsdY7LTI6pmqr2acjockmyyh5ZIrcHHhwyCMP/AME/ydDWHjkRMnGJ8f/EAEgQAAIBAgMGBAIHBgQGAQMFAQEAEQIhMRASQVEDIjJhcZEggTOhE5JCsTBSciNiNMEEgtHhoqNAQ2Bz4vCTFFDxJFODssLj/9oACAEBAAY/AmMu+U5bmEwdvot0tWqnwdYGLOlMQ8wuGzFoxdUtv+p/5pzGURbwTByhh7FxysYLzGe7qPUPnlIOru6obkSw6i1fs/Bog3r2f9O2bXGZziGU8sDul7sbW7HmwMr5dt7NJYw3sIFMI5dNTXRXPs6KSNJwJTxB9k2pl59ptlEid3/TVvQbPM2YLLafRhb1bgx92Vr9kEsGxdVj23s6Y7BkD7INRKNJ8XUdphHF7736OuoGBif+mdvoPgjK+15UAl3PY5W9USztbygt0N0GUTlEnSwcGmuio6N21NPFgbnqDb/paQcsZbizE+6DLBtCCMu7zXyEfJxNmybeizL/ADfbDKMKg2yxy5od2Y5kcKgwGMrEfg2I/wCiBlZFhLg3wYbZy+zYZknF2s3hiXG7vbPg9u7hhty5SHGU7C93EPLTJ3t2+7K95SbN08Kg9iXF08Q+Bz1VIp144Zn6ITUjikmn90fhc9UOqkyP/vvZsG4hv5PdhHoNtqfBnYyGasrs528kCAHdn3dyJxbB8MoAsXc7GL2yxh+iBgbamJlGtpJuzpOrcmrWRSbuj6QkfvPMYqazxN9rRlJ4g6f/AEIqqBJsQg1CDu3Z6qjAZFx6DTw+mnFpBucA1cMDA+SOJHpmZvFn9kIP7z+15xvDRVSBM3pLqPLeP+BjUE1RMNVHEmmKvs7HRXVVVTXgT/x8ZXz5ssWJZnLG+5xyu2zl8UAvdHr5jbt6MWcGzi/utmWNHg+L3eafFtsaD+0mmxqpOAeDx+CK74hqMGkU47Ugg1RhG9qHEvBxZqMOqfDukEDTss1cMT9GD1l1U4PNUA6fsb36aqiOHXIp7NNFXUDsauHHV9raxQRFp7BkJrxjY1VQNYwpnFpmkRLTpkg31b0gxq8UxsxRjjsD8W28lH09P7PsyDI/CJOAR9ESA8h1CMNyO3zaa+BXVhhudZoqEX1hPCrp5t5Gx0dMnF4dVZ56NgRUMD/9jtlACDt9GDZvf0XQz5pSPwpZ35d8ojFxy1QU1ebuylINMyEUCmKt+Msk4uqXVqdVVUsVTDVRTMdtqOHVIFOxp4XEIpOyBiiir8tqqTgmCUUauVvLO1sXRXVqP2aXVWLMSJ2uEgYINddReQAJ4hHNh4v7rqpRSazAaatWrtseak0n0TKbyWiommkOxFfCruNjpNNyIs6v6jVUasNJwbHl2IGnXe7amNQi4TRxABw3og9mnfF06qJficpG1tg6sYwbMf8AFDwyj1Yp2N8MjVkcrXzHg29MZWe7c52yk/N5bur5ZYw9QnLpt97g6nDxD7s01W7vMXlJ8GmHCG6YN3C6BeP5pOJcXsx9z1MGnyT+VPNdJ+13ZBhqBSNjp82zAxb4B7NkUHFjVBRSCSO7DVHyRN+yadHLsSd7Zpprpo7eLUBsxLeqA4s1E9gyb+Lf5M6bM+TiYdFdXN3TTVZ5jZn/AImn1ySxlDi8v4OCYDcN22cZXznKQUsVVJGmXc4y6Yug1eTgRDyFviyDIbIn2Qaj7PT4OF2MCUVSmIDGxsLFjBtg4wUmYd7jYt0m3u6p8i2u7HCzYOJu4uOZl7O3PTNtzbLu3u1ThsYcGTBY3egXRNUeCZJ7S2Ynm9eik3/4D3zx9EMsZbXFxzPpPfBhIx3N8pOVnBLGXLn0hjZlppvlfLUiBHg4sQxaz4Mk+DpGKNRkjyb2ZBYcHvseZtg98o2NmzGx0ti3pl3eDM2bZwDdg45bWxyJlxZllg4ONm7iGzrqx3Jmcz23opL4MHLTSR7ok3LLaTCKgzUYdIMHaRteNOP/AAHv68JQne3zmMrZEoSctuepktku1N3FtdFTaMy3bsU0ghgSW9MMYhu8s+zgS7WYHlld7pBliLhINns7YfFmKrbn955Z7vT5OnSLs8KnSdzr+Rd3dLMNnBNODEPVlMxl3cEgxkW/ojY/uoNmS7naG73Zb3ZysnimmSMEVYR83TJnb3YQKObuNrB2bmqvVp0v0mM2YNVyNrIw/GqznOGzLbK+UTlijKWzq7enFCAx97bLu2yv5sbG+RuQkmxaqaaYKCZlByt5d2kzSHUGKqW2ARcu2d7ouRsea6Rdgsu2dtmJIjF3b3lHixM+Dq2shnc93SBZxerBxgpnBtMZXLg43d8tzYbG9Jnc+CacGA3wy8G5gszcbHSXYgQ3u3YYcU3ZlnazgM5KDTcxvZBudkIrq6tSDTa+xBqiQGDUW9xvDO/8Srw9Pf0RMBsbZ92+XbLbnj6iXYMxLduZb4Q3wbbUGDvb5Ti6cQyPtZSDdw8EXDujIQHcimmqqdrE23piZ7tqQfZJMwxJlJO3LZG8PLyulKPubgRGKZMUjc3klsWW7Z0sgWYNyXGWzD3CWWR8stwYpKQQ4Q3CARG5khmnKcMtoe72e7LbF5hd7O9nEsDyZOV2ImrYS03icyNoTzco3fgHw9EZgbXEP8nms3kMsuDuCXCzgPNlGQyx9G6nLHKMXs90A8wCIAyi8vNDymzEsMOk4MHIagYO910H2TFNIZMlkW7gPTPdkSmdvdxLM2eadTq+zsYiHanX5PcokXRvezrJ9n8rUfJk4uugQ8oMurDsmSgZQ8pS3S3iXezR7vdjGruGJZPMdjdti+DpOBykh5cMoY3Mt8WI8W0EplsiEAMM3dGyW+LyOojmq+1vTAhk4IqBNxYDD1e2QynO2Us4+m6W4QQLPbPDKz3Rd3uM5TnOBTHm4M7srODe1nVQGahjkcpqqIHZ0kk900kyGBMeDdrAMOkbNu93zuztu3oBtDsjYwQySgUmPFG0skWZh7zg9nuwKmJYPkiik4MzfaiDkLmd4cDq22aq2TlcW3ptZj73pcc7HY82LZO3IU1fJ2uDNpQdzZg2Aff0TpCYAbZjGRlLF8GfNOk8gv4NdZpFNJZeXmTOIOPpHo7oyvljkYzlgu2M8GzdnL5MD1d2G2fsg7HmGLFIbzIScwRpnwf80amDSHcyKoLsumrV7PK8w2PLgxly1XdQdFVMhGmwm93TRTYbWrTjudQpAM7HT9oumHBMs9srOEswJbeTq+UvKNITTVjvZN/ZAxSJTNdMSgapRLAEzlYXSa6DKILthkmXViwG5yuna7Enycbs7c6hU/e45ah5MxZwDy2bbMqa7wBKIkaWcXk6maj6B6L5d/RdxzvGUB6st/piJOcvfOcrsMw9oTMoBykhFRwD1x7NwJZrcZJYbT4MYhmHnr+WCb6hsIZgzl2LGkhwwQKjNLUJ5fuTTiNqdQIliYTi7mY5mxf5sF1VYlu452lg0pihluW9QxxeqYYFNLNFIFYZIZwPZMW8UUjHelmLb20ogBNm0aW7ixUx9xbMbXFwl5ph3BDfE4pIjwyMspZgx3Yf8EAJmp2N8HnOzDOUR6O+W4M/gY5bcjvLhtzLO707G9mMscvBtiinawatNadQnO+WmoGosilFvFq+1/JprqI/S1RU/s8WBVZi3skGwCIHsm6QWzFYsQ8tnTveWKk8tRbmDsen3TcGHqbiWUWLppDIGCcpNT/N7Ezi4EFk1Us0y3CI3P5ffKd2W+pgnFKO7vywRdxcBO/Lu+DfBi2WLzR4NoGVy2BZr35cxbRGVg95dOI2MGrzzxcPRLSyc7j1Wy6pyBytftnV97diGfvS29EPgU2RFkHGrfub70xiPm45dOlkMjqblLIdRMBjU724Gou3IAOirDszTMOKLzTPknwSS2LLdA2OMMSmSYbIb5bnF5trvDaI7YtrDa6hZgMFFQSRYd2GASztRD3YDixLBukzO53l5pfF5sciRl3y8GW7aIL0gvKIytMt3sxTbwbVOxuGZDYsbPVhnyuqrEONm2Ppv6MM7t0mEGl5qMhdu9kOlwKRnpJhiqXwbIZJs2pDblrG1vMON3CW1UA72DWQd6KTVfeEkRV4MIpG9sATuYwYxlO5N9J3ZVX9nGyCKJ3vMOXI92W+3OWMrYOGxLJSXSbN8rtzLp27ESQPFxvvYZ023uLZ5pZBbO4t08zg/emQWIZZbbWzPm7mMsYD1S9m/wAmdfmwDLi3Lb7m+WHr/wAG9TiSfFvlj6sPUHe2Cc5xyGeOUhvixs2JkzbKI98jFm0yirVhljlayNu3IEdTJbFxZmIZFkAgNso+yGKeltUbIDDCZ2ODtYLGYAywcXdnYSO6dVJCTScpLjlNIemQ6djGl5J8GXHLbkCHlxZd7Bbt3pLfKG+LqwLa70BmID/i4w8uLGVgW4bO5wOcGzcvLSXp9MZY+iM8fVvDOzIb2+LhlZu0mnyYmxywQERsZxYOGQZ2+j2y2kn5OPKg4o+by7cAwiE6trD7oYyvg4RnhnepkYN03DFWQtIcYRVVIRp5C4IvfKxb4Nx5uk0TSxB8SxV6RLEDxy60U4s54uG1F8HVQdVKOz3yuSD2bGUbG2cG7gHa4XbsZYMGJcQ9Qb5YfibMsXen0b2yS2ztiirbtRcyM8IYy75amXY727OGW9sWzcMotfshuw8u70Xy8ESPQJDuDtzxROQARN2HmmXe66h4JO7KCJdrUNtODs93lBEt8UGwH7zBDMx4MPUz2YgZYI5UBuJSBty7uLfLD0WMOOenYgEODEZfzbtm+W/K9m1XoHpxDBsQ9XoLJSQ3zEuEeDd8H2yh5i8pyu4t3cd5eUN3xyKQ2F27i2d340NkZQMG7AZ3PK7WW5QwS3OLDALvdVM4ssM1DwtlazsyxYb4MaAyDIQBgz55YwxKLOMT3e7qln7XouzvywbTBcMt7d07G0O5h0aBO8uAcfw7gIbGc+/qksls3b3cESZGVxldk2YbOwei42sAQg05QPTFvwJbZYhF5TaPRA2+iJiHTqRoruxUDkG7Y2KWN7vyuCUYwm5cS7Mr54tj5uKKozG0P5WdmUsuDgyDfKbQcpw8GzIzucsCfB6crCMreuc7hxTmPHK7h6ezLdsiU+D2fzNrDt6JqcPTZvjnfLFwByvlIzwac4293GSHD3z1FwLNTOG5tepxguzyYbtnDIBmLM1DFqqHUHBjFwj3Yu4F7Ni6WMpYOKEjLWTDYuD3yx/Agu5s453vlyn2y3NjnvZH4GDj6zZtng4MsZTDM5Rl45D7vTZnOYtmMp3pyttyjIZ2RLabPL0snDsg6SS3CTUG+wIqpEMzbKzijPF3sT6Nrjbc3DZsy3LYH3TOPmzLYSWzcJFQZgu5s4e/rx9E5XdpGVy7C4ZRl4Msx6ru9ja4Z4wwcQzSyW7gGRlL3YLgyLejBN4cbsu9sPRgw4Z9kb0Rf0TluQx2bYZC0psZbiMrsbHsioFLa5eZvlGQ7tsHf6eqzfBjZli3GWDc3Ygt7ZYN7s04ZdUOnF5hlixg3PohkPNIqyw80+i72Z9NgwQ3j1WL4Z2xYrE93pTbBtnD3ymPXAOewx2h/wAfTDOzK+ORShNwjPsEljY+yWWdvqhI1XbRDJkN3wY2uMO/KOzYJyGQy3uk/c80tkipgYMR5vU3+SDFu7dJN3pRyuA7OLBzlu4ZXe2WKRg2DdtlbKbe6RNmG4bMgtywSzOW8NzDOz1XGWPrv+BbKYLtPr7em2OR8EeqWrwynOTlfAJNOIyvl0uzzbuLg4Iq3sk4su1ht82M8ZzLEMhkOJYLi4sFtnszwzsfThi9k5TDjljl3Z+03FnVTU724DZmGMHmKYwyjOA4O9wdUWnMZd/QPTGzK+rLm9WE+mIQOyEZhOVSfBu7Q429EAQknCGMgRl2YcGMUCBSm+KNOUQ2MZTlZ7sS3zwygItJzxRNTOI3jPD0XzxykDKLh6pcHs4Z4OLdmmZQC2cHswbhhG9mMoy2lwzmLO30QPTb04yGcWG7Ee7B9vTbLwcM6fBGds/fKHGzb03YGHogukYON2GWcu/oGQsznc5SLu5s6mzpJemXVSyww3Lj6O2V/TveYZ2cMsWXY2s32MUs04PTAbZyzDMWbNndOUmm/d3BI3529GuOU7fVe7ADIdzcoDH2hg3zxbNxlep3o8WjI+rBpZLgYcC2zlOOV87My3YGd/TvGVrN8rHKCXD3d2Uz6MbZQ3ztDzeiGCxiw4S3o+b2ywytkW7bLlDiwcG14cLsBmD7unUJ3YsVVE1bgzFmzEE+Di984ynFhxb+TxNOHrgw2ezAbty3Po2Ny4ejF3/gX2b3tlH4Nsoj8PGDlDsZbC+Yu9VnDLFxu7fXGeDeW1gnFN4Hd659mwqj04S4ZXyl5KZjdsZOkMGrybUlwoDA1Hwf2hJP5aWKP2Yj7GLy1TUNoxYq5a9tnC2/flfF0Uj5OA8mQR4JMZYs58YmoUwMN+RzgO/KGAG4ywGWLtywbhweVwZhiG335czh5vLNTcU+zaziWwyht6reoj02yx9F3azdw9GqcrB0kZYfgiMxkYe7s82YZFnuzW8ob2llkFwfs+TJA4Y7sUUA/vVbUzGo/Zpuzxj/AGDF/Z8MU0/mN25PEPawY2flDAufyhxgdmzzBjic9Jdf9OQf3f8ABioQWiQIm5LzUU6DZn6Hyrf+YPZkVx40vJxaD42fsHwrD8M+zfh1/VaqOKIM3t1NWnCcG+VhlhlEPJOWLMszlGW1wbNsXYkN2Oo7qbp+lpio7MYbEkbC8zhL0xmPRbK/pt+Lds4O1x9MfJu2dJtuYFz+GCWyCcWzDgycGY1gXI7NVIp0UYySmkivzca/J+Ifel+IPJtxaHr4fm83Ep9i8sDvMl5KDVV3Lq4xqP7vD/xcPoaPveWjV+9VgzUZ+55b/c1ftabfYwb8KuOwbgj2zsyDB+RdHGEV7C6xz07O3i66KZ/m4AHbTuZNIl6fm7Wx+Tsl5avm9ZjxbgH+0Firg8P6r8Ee1Rfh8T2qR8UeT8Sr3pT+1k7LejZ7t/RNs9R9nVhP5nl1V+DqqNPDHe7AnjV98GKafoqPJ5uIdTNHMOzFfIXb7MaMHcwSWxcWHZKTazJNz6iSiC9vwo/Ax9Iu2yvlg29XVhsTezayLmU2jM8OimKjj3Z4VqhiJRRVaoYNXL4XcDEIme9kX8bPunmpsUzVTbuj6GieJ+ar/Bp10mmraQHSaLBimmmw1Tqafpa4l69V8A9XOPstU672Muvh8aqvhvMKD40PN/T8I+Fm/wDTkfprf+dT5Ft/U/WoeXjcKun9UI5abX5S08YcM8M7TTdwtvOWDg3ZHpwegN6A/aEd018DH8rfHLD0YO5tdiikuri1CkBBj6Spjh8K/wC8/tqiRuDb+mvvl+FU9FbhV5PMDO+H9jWah3D0VUnws9Hk3EWTnqqNu2VvQO+csbGdjbO34l4Z/GlwYhnUEnBxeWZdWqS92Nm1s/vB+k4fVtDBx9MVSP5p001X/eZ4VFNPgH6Sqq7i7/Z6LDExg/shh9pivlNe0J+lANGyMQ6+EdXD2oq4XJWMad7EmZTcJs4OD07JbVEe7bi1PVPjS3opLfhnzb6h7PxGZFXvg6jVAwfiBtxqfNj6SjzbcQH3zwdQ5OJv3o0V01WwwRPDN3oL0nyek+TBRopdX9RxaR2BdPCoNXydIp0Ds2q+TIECHpD8MPwg/Bfg/NvwT5t+CX4JebhFpjiGqbxVTMJIFzmE3zBt7pp1GAg1Qd0vQPZAuHrDZNkvf8LH02/DvlizvYuyavJN8WPveQRVljlGU0s/a+9+ko6ttLpq9GF/vynEbWKKa5ZB5mSQAGKRpp3Tlvp3Fig8u2h18OrTUTekl1cP9nxQcN79H/UDTV+Z7fZew+Zb+/8Ag9/ucPDu/wDt3wd0PUcEX+TsehiMTtwLUKBjjw2NKOHFoyqueohpFNZ5nSOLVfuyeIUGR5Oiumgkbwzot9zJpqHuzrqBfil+Mxw/6iOzcy6kCudW4Binhxpu/Bp80xwhbu34Xzb8GpBhHKT4N6Kx/a7fqvJUPcNOggnbD2cI9Pdvlg8LK2VnEuKJpEsO1xccoj1WDjndw/CwfB/zymMsUXQfVIZFqvvdfD6tw2pmmY25kfLPVHTeoM14dtrf0yTFX5g008TqF9RNiijj+1YYq5uGcHVwvq7nsPmWD/d/g9z8giP7f8XsMG+zHuUz/c39+wfH5B8fuYjHBmmY2I+lF/zNPEF6NBvlVFUcx2PB3w8NLw5jpTxAP2dWFTVI2I4n2jlr+0w0Del4f6mI/wCW1eCGqBsaZG3em2xo8GhqsXanxygZY5wLpccsXg+sR+DEOGX+b9pxHu/Z9n7LhfxcHD0dQ9OOWLi93B/k83KE6cBhL10lv6NUEDe01UcKvVt1OqkiOzRQen8uXgnv88tYPNuZPrg0zTuf2hNVGy2DpI1cKLyivgEmk+YRTUYrwBYI/wDJv/c9z8gyP7f8XwwfD5lv41N/Evjj4Pj8g+P3M07W2G5mnjcQH8stv6iu+whB4nGBIw5W3HEh0njUkeL9HXRy6dINJlop5hUK5uE8OvlrjzaBSJ8H4dXk6foq/J+FX9V4fJUI3hq8HhnRVGrGGnimqKMLYukVVGd71V+bauvzfi1vxqkDcjRVpIY+lp8nro8mOVEgdofhl+GX4Rb0VB/nlMS3GfDj8AH8DD07m+LcBsITZikXYLAdRlm5tluel3O9hucuce7ag+TzEUumrU2qNLE4N+bwfhfN6B7lgADwpYJMOL4vT8n8vcJtqgWsz9HRVVtob8D/AFMmjiz+pseKPJxl6XD5J/aUeaf21FvFP7amw/KW9ey8cNpvxDvApD+z0RXeKiiRXuNMQ/SU3oOx09R7hFVY8bYt9t6nufkGR/a/pt7vhj4t/Et/Evjj4Pj9z4/c+LqCBxhB2VIuMsHCGCHlDycWoN+Jb94OniaRX22vLWD754ykbkfhcP8AV6Ks7M5SGim0j1mPTj68coqqy8USGHuyeoIJOfLbK7i9Ti4XSJfo+LTbu66D9JuBdIoFPswS82W9+GU4TF6yma5PZgBJqpxDV9JRIpLB4NQPeEmis6psCxXMxeoB+l4dWqneG4FHG373TVT7uH+SeyYpJjcHvi9jg/qxsydW42cKiafmwOGf3cHDh07wa/8AB1CvVaCdMOmmugjyKYpqliDFP7r196nqE1XZHt2bbLB7D72/u38S+Nz4Pj9z4vj9z4tmMaNyDw/6ji0k7CWTVxDT+YRUH4nnSwNNR/Sz/wDTg+BYq4HzfhFM8FGjWzQaoiMG/FqduVRoMERdFI4oknaA6KquGT2DhR9V6OH5PwuG/Ap834A+s/A/1PwD9Zo/ZVAAy9J83pr+T0cX6qaKdcnfS4vZwzGxxbn045WP4Exl7ZSYPZFRgNi2RPmw+CXHOGcrP3s28GHZfawKgS76WOJjvGKaa6tX6W9DqHTLyUBiQO6Y1VA4l0nmi9WnYHko9y/zRTV+qrf4OgE/R7ih5uegnF+k/p6iYERDb9nxd2x+i/qKZDq4fMPue33vJXVSexdeskuJ83FmXFGPMYcKoRCDTSY3ktF8TDbiVNNH0tV+71MWkdgj9mLdn4f3t+F80zQb90yKrpxE9k8wvZMVDzTHgnHdg4jGAgyCJZGqmcNLNXC4fEP6YKauHwhRR+YWbVlmoyxjyvSGI2MQXbnX7PCPLanm5Ws0xpm0MOHp2IGm+8DOEyTbK/zYn0BDM5YMkbENzlbBHpNmlw2pszgnxdmXT6MW7uyEPfIB6nVOct6bP0lB8kzwyPZHK9nBsxTV7Jqm7zCT4vOIq2CHXWZJz5Sg9NXyLo4g08TAaaXRx6Zo2VbQ6qDNG9tycRgj/PK2W4ukik1b2imqvGpqoAHKYnIUkC9mqj6Wo6an49SKvpZIweqg+yeJFBJEN+FT5tU8LEzikfR1YNNNQqmNzRp33s9dLpFY06d7ar5uoFnUcYfiVOnlPjSi1B8wmuNVEfZJhjTSO+VjYbWufyJgWY/dDb0VZjICo6ZwLycSgtgDF7Fn6OrycSD4MkmE6c6vBvGXdhlwZFNNR7jK3p2sMaZGY2BuktW9B7J7ZaRLCbvZ6XBj0TLcMuOWDcsZd3cmCAR3vnZ1Nsoy+zVUR5Z39G8fcimuDSftlNXD56DjuTXwNmNG7wfouJTq77mRel7v3ZRsdQ//AA3oGUn7U7JeUkf2lvTWXlkDu3rM+Dy1WfihgH5s6g2BLzB6Jb0PQ/aHu3rq8341SZ4kyxVp8QyKwOxKRw44XE3fZLp4nIfvfi2Z5p7I/NUk/uhuWzOxkXdNNyUDc8tMs6CI2sVmX7ILfh+VThUxNQ8aX4g93/ll1DhQezzAtzU24tu4eqkh5KR7FvTV5N27LucbsHOXVLapsjQLsJEeeUE5G7ilwcG6TnjmMsbsw7HHa45GXFu2l5AdR2INVXiA2GkxEwmuxp7PUHSbp6iXlmXUaNMbarP7MmdpzuafN+LT5tqtTh96OSozfpLTHCqOrC2KDTR1GLkXcZoGNGrB+k4ZFO2JdZppFZ+0HVh2L0VajeAbPi/dnuPyRTEGkRd/p6f3Kz88phppItBTZqG4pqrF9TyyCm8u1vL1FpJp1V19Pg3ot+ln6MHxb0inwb8GssUiOxRrxGI3sxJFpLy736PjDXR801cDnpjp2hBuGxhv1b3C7FdOQ6Y22aa+CBSIizjEsj5sE23B5mzqpPK87vGV6R5NhD1V+b1+Yfs+T0A+BeioPVUPZ+IHCkvwo8AzdtzNw/zy6vZlkebqjB257kHFiqQi9t7afFtj6Chj0B92GYb2ezsjtngy4OE90ll/zaeaNXZ5/wCoHhSJf2fDrrP7xZpo+j/TTdIqpIvczJLXIqMfNsBhOEtNx+YcoaebEz7t6zFVXM1E11m/NfFqvVP8nbhZG4jyZq2WLaq4uE1Ak1RIOLNNVVVP2rNoneHsWNgxcLlnZmBxqdYGB2h1zr4YEcow9maTIyp/SUtX6k/qLT4tQ8fR/Rf9o/zavBFmlHg8a8YPzfC78n5B1UH3Y4w08T87NWmqj5M04J4rptqTTgw6KzyjBtd1HBBOzOKhIeSzpqMhxZFw/wCOV3+Xo6WdLu8GKDBQKhy72qi9t7VoOFM4s4ZjOdOeLjLUMWz3zweyPQHG+d8obtdRPRTIenLHK2UyD4ZRXo96f5vTw6js5kx9GN2NkxVTcflL17I6Ec1WEdIR1mPB6a7fvPwz9Z+H8y/DpemmfBHTbs6ZHk9aR9IbN6z5scOo0kbimmrRV403aaRw6Sdky/Co8yweFTNX7xfgj6xb8HH94v8AD/N5v6eP7nl4V/1tU0miO8y6TazTVNoTzbEk73RWSDO5mg6iDgxRa1/d6h5M13ypIxpEDszxq9Iq6RFy0cMDmOIENOJ0mDKGsA7WOJYn7TfAmX5vgGPZ5XHl3NVVfCj9FnTRxh+mvlecDzZ+kM4N7l0t0UjZ6oqDPD5S/R1bLMbcrfhbPJuKBO4MjFwygZTOxil1G2XZsfSDmId908sP5i3p9m1JDjni2ep/qAKgf2bZs3MZXsGQbPM3q5nxsgz4BtSIb5YuLjmGkbNLi8T8sCMuMahbVZNRGHZNRtq2SyzIkYWeseRaCTTPvZPMPNvp5bjmacL/ALyKtPbqCDVsRxYr01DVG5FYJ+GNj144WL8X734tPm9dHm6ab1b3a7Y2on+5gTqn5d9zPxOJ3wpfpa6tNH5v8E0cO3L1Ip+kGr8zFXBreJxuHTyztZdOiR4uk8In+5vwq8XCvycdn5W9VPzYpNET+Z0/cQXn06T9nWxwxAeY1UnxahJqMWOdzyxsb0kxvLanv1B+yP70dF+5Rh5F3f2oJpmvZaGOGDA/MWaCfAlioXeaj5PNS/55dXyfiBtxKfNtVT55xA7y6uGB+kosaKtxwZOmOxTDLALH3O9x9U1+TN4TDBYZZm3otleXDPj2/wCWcrDLB3PZ1Tkb5Eg8zU4bJRbENPdGre2ykWL8SvzfiV/WRz1/Weqr6zqrOin81dSRRqqq/MbOD3/BpB4XCMYcrTy0iBHK4lxLicWTct0/P/3+T3Ht/wDh1E6aNh/wdHBsDjGLPHvV+R1cY4iwd3YN3RxZqk2M4J3HaKnbjvy9stvlnFF0CumIdWm2+kS6cEifrP5CNzziRvCawZh11Yl7N7S7T4Pw6nl4MU7yUxpnY6eJTG7TlqBIa6qwDbc8K32v5NdUYZilAnF6i4/JEYBx+bifNgPwgz9Fp92zETlMNnXTmdQeXKfTtzj0Yu9lweNP/wC0W3qKRxB4JNVMnZFOLVp4Z8noOG8IsMPzNOHmid+xI4dgzcpnEJAGIkI/eDSfYtqZNJSOJXF7Cm5f2XCFE/aquf8AJFVRJmxlG+lHDopBJNpTTVA04uHgHt973+5/k/f+FOxETIGy1v5NB4dUU7LWRUJtv3umurnq7YIqvxKtvZmvjUExNy24nBwnqbV8LCesIEAzhpMv0fGj6PweTi6Tu4j0yN4uxUL+m2LfzH+CaiJH5uFaG5pq7cQfzZq4BA303D+x448Km3ywRM01bwm8325RLOUTEBuHmj3aiI8Qkdg1ajDwtNQ6v5PFEiYQY+SRDRYvDIDgfJPKbU7kzSQk9s7OOQhu3cPQbevqcc7HOHvlDJeN/wBo+mWzOqZ7OLapujV5opcEiappxih5wdWyQ1RTbwcNm5pth2LssfylPTf90pIMAiDCIFA38pujosfylNqPGDZPfdS2pIO8liumrV+akpjjC/5qYceH7lx4X1mZ4X1nHh/WceH9Zx4f13q4f1nqov8AvPVR9Z6qPrPXR9Z6qfrPVT9Zxp+s6TFj2/8ASmqqqSMJOKdNWzFNIg0E46cGKaqb4xVEuFXdwLgUHmDz1VHUINtjFzSdlQl+3TVvodfEorNW2LS9A+b04d3pq3YvTU4VY9nb9VsY/tQQARP5C3tvxDzCnsamjpNMYw/sqccXowYDpgmrs0nRVTTtJauEBfe2LpRtbWa9PhLcvJxCPF1SJY14fvM/SQf1Pxf9TB4wPu0iniX2XaaRVf8AMTixVUD2wLV+ktJarMmzByDixnEXcGG/qj8HFtlxf+2fwtJwezq06i/Bp823CoDqqAB7egozJy2NxD0yXmEeASdBIfhF+GX4ZQdBh6KnoqempBgw4VO3yZvGcvS9LfBtQwQW4L9p5Zl2uJeptW/GLbi4t+IHrpTzU3fsuFKadAIxxf8A9RxOIT+VFFB9soEEty3u/SmTD8K3imrQR31wg01VVU/ap1ifZIiOxy+lij34aeDoo0EybZdSOetvzA49+yZAnb2DOmPZHKO1kinE7kcSqNZ6U8MfEq6ji94hp5WwMlviyyx+BZj8KYv66/8AtnLAN/RZ1E7YyJ2+qxcS4uLi4+k+DT45jlRT2cGMoeljIGGoEYOGU98v8Uxh6tj0Bn6OqpwA/U9PCZFJjcHpNLOmogsmqoD9LycS/duapdNElms4iCE6Bi8guyeHUwRfc7nB0yQXRsyliDqdFXLLFdZ+5mniWLjdtx6cL2cdVX3ZVGvD72ekuoiTspfzcerZ+V0zI2neW9wWRcHA5cwkjYQ/l7H0eKDkHs/5Mg5Xn8K3qP6D+Bf/AILj/wDbeH+rItLT+nI5eWUd8qXitP6sqfF+k7ZQM+IN0egNdxqmwLJ8gnEFOv8Aq9Edmi83xeF+l/uaBvIax+8WurvHoNdNWJdFWzDOaYnu4Um2506afLIJp0++QNm7y1XSOJdGqo37MGvHHlRFdZL+zFRr/MUgGaz1VZQWDegoP0lLaqlmR7lt6D2QxndtT+HZvltz/tP4GPpw/F/qT+5/N4f6sqvBCP0+jyy90tHg8Vo/XlT4v9oSnwLikcTDQH+r04egeISaqOLV3peQmnsW1NRENuDw5O2oSigcu2S0UargQgg21PC/UHifqP3tX/c/k++Ry5SZyhicphmZYIdxbMRgic9GzKxFk007scj+Fi4+ja2yxZ9WOUOx25Y5DwT4+m7LRBxF/wDgv6nwH3tHjlV4ZH9OUJsjL3S0+DxXh/ry0xgU0aREBLV+k5EHh018g6n+qMQNyYzA2y89UczVVPF1dnkqkb4b0jxRV9JRXOwNFRpuR+ZFNAtqeF+sNf6i/wD8n8kwxkaJAna4irwLzWcAfEOFIZFNBHg35R2bSXBr4lXDIgYpERljlfBkZBxaU+DT4fib/wAS5bFxL/jlhldpap3ts5+irv2fg1Pw6n4Zeg+b0/N2ebhT5v2fNxo83qo83qoeqiN78Shn6Wl+PT5P8RT5P8QPJ/iPk/xHyZHH+TXw6uL1Os1YI5kiXmj2fpNZmEcxdU1uNTqGqWIKOJRq7sRUika8GrTqmreGnUK7GXm1w6B9Ji6SK3CpkU1yW9NTq01zDVavnxbUcTzb0V+bamvzTy1mrxemvzemvzeivzbU8TzbDi+bb6TzdFX0hpaawOJNN01ftJl0/tImX/mv/MceI9fE8n4nE8m1VXuGDTbwbmsHweeqqoeDamDvhtxqvqtuMfqv0f0/+l/iP9L8YH+1txh5PxKX9pV9Vtxah7Br5pnpt0t66DT3R9HVwgj9pwrNdVXEowR4ZQ4+vH0Yfibs9+dJa/Ftn9p+18nA+bhV5uB+s/8Ak/8Ak/8AkzI825peql6qXrpnwcafJPOPJ6x5Nqx5PX8nret634hfiHzes+b1Hzeo+b1HzcT5u3zdrh8/Rg4PS9PycHpb0/JwDh8nAeTgHD5PT8nAOAcB5OAcA7HAOAcA3AcHpcBlgHAODg9L0uDh6cS4lxLifN6i9ReouJcWmigknuX7H1nCj67hT9YItT9YPSPrB56YEb0xTZ6XpfhVPwqn4Nfk/Cr8n4Vfk/Dq8noq8npq8m9J8nb6sG4LIy6S7Hc4+zQ1+OWIzxyxDi4uL1PUXFxcW5Lif+Hv+Hgfwrj0/wCeQu90l/z/ABpu0Vx5uFLsbCkuFLIFJeml6R5PRS9A8npoY0B6Azob0JOn5vT83VB+s/a837Xm/acS/wCQf8gx/wD5Dh/pD/4t9P1W2jyZ5fm40eZfs/WbH/W0/R1VGrsZb01H2fh1eTh+Ji4+i3qwy6Zy2FnKDHl6Iyl8WnUbM6pZDcnKX3zG/OPwo9E5w2/4Cnxb0lwcIcHbl0vTleXBwOe1xccsXHKdUZiC4u/LTlNvPLhnRtfg/Nj6I+bfh1+bamvz/wCDGcZH0hFn3yL7ZSRf0+77vum9w+7i4uKHFsXrcXFx2ovLiW9T75Y7G8tpcS31J6nag8zIBcC7ZZKDd2u15tXs7W7tzOq58UVjZUnAgbWdfDjxZ5frOFN+6cLfvONA93Z7FwYDJjzdl+7MU+aO70hwglwRA2s6QIY02Z0w4WbU2TNMFw+T0nKSJHZkz4MzFk2KN71hpg7d7atnXLGqPdtxD7OH4OOZR6KvQPQMi4oRfa45EIzvlPd7an3Qk933Z7s92yERlbdlbB93a+zg4Nh64yxcXHIXGoNIja8e16MG4h1CMESITTTd/Z03jK4yp4vJfzcJ9kfSCJypO/FP7qYMXszLQKKrxe7HyRT85yEEyG5qiq9ijTxDEMzVV3Zk9mdcHs2Nc7GDM7Uc0eDVzkxvTNZ34tOuqQnmMNNX0x8GNdTAqqTfBxiezj8m+mPBG+c8HBxcXFxTzI5klAlKElAShxzOWCUHPBwyPoxLcuKBLGo4ZSAXoq8n4VX1X4PE+q/A4n1X4HE8n4Ffkj9hU/BPm/C/1B6B9Zwp+s/Y+s48P6z18PzficN+Nw349Hk/xFHk/wART9V/iB9V/iP9L/EH6r/EVfVfj1+T8bieT8XiPxOI9fEeriebjX9Z+39Z+19d2/Xf/NiB9d//AOjVhzY87fSf7mIo8NTemg+70cPzYAofh8NtTQ24dHkgaKY/S/Dp+o34Qq/sfgU//G/w9P8A8bA/p/8Abf4Yf/G/w3+0/wAN/tv8L/tv8L/tv8MfqP8AC/7b/Df7b/C/7b/C/wC2/wAN/tv8IP8A43+F/wBD/C/7b/Cf7b/Cf7b/AAv+2z/9KPqP8MPqP8MPqN+B/pLNHAGr3fhROOLGi3iXoj+4u36zEn6z11fWY+lr8341fmH49XyepxcXH1YPRV5NuDxPqvwOJ9V+BW/BPmHoH1n7H1nq4fm34vDb8ejyb/1A+q/xH+l+PV5PxeI9fEf+Z5vTX9Z+GfrPwf8AU/Apfg8N+DwvJ+FwfJ6OF9VtTw/qp6Z8GWaqnb5P2vJ6eJ5Pw+I/DrfhVPwT5vwfm/CHm/Dp83pocKH7D1UeT10+T8QfVfjfJ+P/AKX4x8n41T8at+LW/F4nm3qr829Vf1nGv6z9vzcD5vSfN6Pm9D0B6A/Dpeil6KXopemlwpdjgHAeTs8vT1PUHqHm9dPm9Q83qHm/Ep834lPm9Y821QPaXmqAL8QPxA9YfiB6w9YesPWHrepjUHrD1h6hD+zwQNWxxF+7UMJOL10+baqlxpZkSX7Lsb8f/S/GreriH3cK/rPwvm/Apf4fh+T8LhD2Dhww9VL8R63GrybCovRW24VT8Ivwn4Y83ppkMHTfY9Y8n4nyfjPxS/FrfiVvXV5u1wL0sw4CHpelJcT2YScsXF7l7n04jzcR5t6qfN66XrD1h6/k9b1vU4tpdNAJLzcMj3cJehtw2Tww2oYFIYFI8k8TljwdmWxxet6y1E8SoEFro14F63rL8QsfSF4dNVR0k3aNNRguJT1OFXk9Nfk8M101aZvIaPovfSjqIeip6TinTS8QcYRJZopDgPNwHm4B2Omkc9sXY6ZDiHENNZ2FpNIiHFxDiLYsyHEZRL1Nq29UvWkcQa7pjiWeikOx6n4r8UoBrru4lkgzul6XoegPQHD0YuOXfPZ5uNPm9VPm9VL1BvU9b1uLOirtl0uDYHKALIgOGROqzVWOIeUTdiWNaec2esvWUzXU9Zeo+bwpP2mRjqcC/Dq8n4dSeQvR83pHm1WCOIcHh6bRvcbeD1fJ6/kxL1FmSxPzTw6sCnHzcD5uD0vQ9AY4fKkmmSWPoxEYpp+jH1XoHk9IcMsHDLBwDsdmV2QWxuWRVynf6sHD1TDUZjwy2IuHEOIcQ4hxDsdjjnhls83qpesPX8nqPk7WwPm9PzbUBtSHAeTj8nqQNZuYxayOLXyicXqepxbmzpFRN0SddTM23PPQC9NPkmnRSAbzGDTymqppAOzCE8vzegwwKD5OMv7OuHmpLYVbnloPi3Dhta+HTMkRg3qb1fJIJxdvm7fNwegPQPJtTlg4OHpppGGCIr5N2n8HZ55bMvsvScsXEe6TQZDzHSe128u1GLgxBcG0OxxbltdE7bog4oishFOn2LE2dvm31CH7TcjzYFUux2ebjduE3ADY0l6h4MEpkYt3CS9MMD7n/JBOO53Hwcb+D/k4/J6izNUeLj83FFVWJOKKaSel6j5t5zj08oeho5Taq9mugfaES8xnwfhz7o+j4dVJ2gs8XylgGCNxdMhnYnm9kigVAN9rcMCECoYPJU75TI0thj3Z+y7o3NgD7JBpwYERvSDXSd0OLjngm2xwdjiG9Ti4l2saS2oY0twHZ1IxFQ7vX8mNeyXrKecvUZcS3N/FxYkE5b2apDf5ppn5vIbIFmdXs23ppvqljSY3MYHLoEuoxKaiSyXtscbHaWZn2eaaPZE8Q4W1BAv7P2vBvc+KSKp93AxvZpqHm3MvZ6o7NjNLJIL1eDLcIu4y4fyZ2shwb+D3YmHYfBv6J2x6KGaOFVUIxYNOnxf2hJkYM0CmiqMS839ZwvZ/i5/TQ343FPs4car3D/D1n+95P6QDuZLcJIAnwderFM3cbJA+9vPg3kHdKdHLG1NRqpncSzxBZFT9mNyBR7hkmzvYBwwZwq7v0lVVR7guN90sRP8AJJvO5ABNFW6HmN3bDANk1abl6Q7HF69j1lqOo2cSm1qUWxaQI7pwhE1CYRfBibbe7yuBemwbuEsti4geybvXLiW9/FJ1QWSAW9EeLyY+KBp2sQUVxA8Uc3khw93YyAW9TINkCfN01VpIwD/NjTbYyCPCXSQW1EjxSKiRItdiNUIFM2TeQggym23BIrJnxYuSBsbH3Y/9LBJeaurzdVz3Zp1RL0lG7e36d6BfxYqNgiql1anmxeYWY+9jYg5YXbi71cap/h66vGp5f6GgfqeX+m4FP9rYcMeFLw6/pYkXaqRXr3dnD3lk2Jbn5Z3BcJLG1iC2oD2cGuqqm+xscW7qJ2IOJO91DV7M0UcQdyxVUaiyJhjVZIOIuMtQF9zNNMEbmTTZ5BhjSgkmzy8QROBLciovV5tqdVO1gCKMjvGxEz4NwTuen5uAwh2MSL9kzUWxMOKMjndxcYbZeLId6dN29nb7MVUsEVMmqIwebhm3k1QYlHIDSE6MNgLqMU9ggi29G7e22YtzI3w99zpdWIZB8J2J10isd3cUgy6aa7BgYns6a2smQOyBxIjeioVHsQ01VCowyKZdTcWOUjHyean3ZB82LhxYe706dxTNIYxltI7O1sxLG18E1HwYxenKaXBhEhADuebm8XlvDEWdRBcQOyNRtOxtTpDGDvBbYF1W8XbU6tREv0cyJYJKfDFxmzarSWIHs89iMEGuskb00j2LhcYymjfuaeH80XJKDinSbjeE6j4Q2owfiR4IBqqIRWL7ZRop8XAguvCnxZNU9t6NjiZQcXDTJbkeDymx9Aeq6OzIYDEOxwd7cw6qtr3QMsGwh3U/e6gL/c8pxSdQPujfudWs0nbd5hPcsE4b9iadIq8UCw2uqryO1gVDw3JFY96XCrwRAI9rPNRVIeW/ZtTHd06T4OGlgmHppLegEhvQGNHmjYzrpjaMGCLIBLAqMt8d5Ty8weqCgaZtezhDZhnVDMioMasGTPcyjTXfuyLeCSdc74y2PUMrmW1nEur7Tgf8Xc4uxGvqOwMCuoVbob6dZ2RgwS/EPgxzQNuKKqqRp3oppotsD0khubvN1N5jxb1GG3EEbZZ0HTvZFT0k70AWkYl1iqSeyCTJY5aD4INXnS6JJDGodk10m/3pswBcNxzIvO5mib4vYuoGD3RqpFJG7anUijVyzg8pv3y0kmC01VEmzjaW1SBLFWBbCdzJEdnDKX73vvRsYls2GzKPvbPMGCP8nDlD3YNwdjB6TuY2oiZGLMggowneLN4hMe0FwYqp8CgVzuliqL7cCm+H/sNIrET8k6qDT+8zQfdiuf1Mg4vLxLhNWnmbb2Ndm9xuY1eAKRE+KAPm6SMdoRXRxGTGo7AjlgppkgbDCTpJq30vPTFTES9ItubkGcLNp83mBguGO67EiM7YoNR0+Cbye70eRQRVzJ+yXmtLB823M28jlLvlEoOKddUEFnh1ish1WnYxVTUPDLFkknwdreuKdm15SdTNNVU4xKNYpYg0+yKKq/2fZp0cSQnXFsYeW9LakA70nTfc/vPNTUadzaaXGmod0ikwXRXzHfDIl65p3NXKdXd01U857PTCOU+CAPIIEoN6odRA8sGBLNPFguqqsSmmszQXlpuMWCQJRzEicQcGQZG92OqZDTiO4YtVuKbW8W7hhkdvo/mEfe42xL9yS4o27i3CCL5WRuCKYPiwAWw8w3lk+dOxPMYZpr+bpqNPuGeIJ928afFikG9rsajSdzMT3DYX7FkRZ3HIRUiTq7QnY6KvNsZG4pOgQ90nlq/tfizH2YdtJ3vxJMXgvLFVJEWY+aDE/vUs8vmkyRul5qxbeGRMS6jpMezJHg4x4pvg/unuin/+wTaRtu82Dq1iGRqjci1m+DfYxh3RkGTkDLTFWG11CtkViW1UsuBu2cYTTVNnX1OBgYOnpCfo4jaz5unRIb2dPEp90GkiDtBYoq1B5oBYuKdjgZO5iTPdE04NQPK68HVqmrwQaeaXbRUzVhsKfs1Jq1ktV4J74s0lkBtQMbkMVdMNX0e1uZjF8UgYuLGx0jzYNUS1bQ3ru4gGdjeqn2fo9Aw2twk9kS2DIEb4cfLLBsm9m5Qm2XLgXxRNR0oqIBYOnTsh1U8TmOASDVV4o4erVT2dltspE+0WdJ5Kh5MDEvMPcM8KqTLGmD3DcRDq1siqZf8AF2Duir7hliEkM1AYuk/J1VU1A+N0TFc9sEcQ0/Jn3ti2rkHApIqBI3sg3GOktVdD4bH/ABZ29mKJ1uz+SLeJpRrkO4jAv+LYR3Yizp1mo9iz1z5sgRS2s42YkVQxkS//xAArEAEAAgICAgIBBQEBAAMBAQABEQAhMUFRYXGBkaGx8NEQweHxIEAwYFD/2gAIAQEAAT8hAx93KGGi7LhAj4Vs5vAvHdRISFeKTQz8qXn+HNhyDCbv7LcpB3EuqMoOI7sAWBuwGZ/GtCXKR/W4UhGc5rZhJ5NVNiLjTTpXw1Y/0MXBiIndegNnE2H/APQEtXbc/rm480kwTNYQgmh9lWO2ogYneqQH3WSD5GvGhHLk1RZ13aM9WTnPVg4uO/zTs/NzWPNYDFJRw5i50q7boi0DzWfwY+bxiPSzG86Fud8BY0mZri4M8B5frY/CUnT/APmzGpkyLTZ05L2yHhqpkIeShOGK5VpEHzcdIdxYKBihpyeLibw3T8EY3QbO0WUDyEvFATvF7EBUQklXOFpMCYebDR9tSINzK1cZfgvEW8OaLDA0NkQ4xAYsOeRu4KZyDdOymSf1o5QxTWH61dJB0uv6SLm6ln/+YbMrOLgZKc4zzZGceKwE3IsOav3JS4tI7Lnsuq5o11UEKZMhZkJE4JqogYs8gaM1zInyVEFlLbcnnFbBqzhA2UCaPzWIGTOeaGrG6IpzOg5qyHB+lQAw0GM/5uGJOUYqOAPwDdiE4izcUQcatCZWnXGuaGXkjO1mCE02ZnX/ANKP/jFj/wDyo/8Aq9m6GNUIyy8XaEVOamYzZ5lJueUbCH3F5DFwfoKAERPbqoHTMiUyTC61ZCQoMcPmpjnmuMNgmd1s+G5dYb1VBORwtgMjlVE4vE1DzN0CMSc+KTA/5etMastS8PNleANRuvMzE6moSyW+rPY7FhiKP8lR/DK7oRIPdZwwkj3/APfixYsWP/8ARcvZWdTUEQVHZFiJCXdHnY7ruQQ1UUS7JuCzUUEOc2OSc83lg3j6ojBZcebBGVxg3FGMRnLlWZTw0kWBuh8ZsiYVg/8AasCrItykmfFjyjydVK4h5c2VGDwTezJqamS8vdIPR245qRY91SZV0Roy2OtTqjMw/FS5GDbxXiFzOPFjBOAsPj2jFEAnHdUCXVTZUbh1/wDiyFJ0/wBT/wDwwh5c3nJnVm4FOZFxXDz7ptEKznEkYimcol8UwjhyRYDp+rsLETNRIZZfdJMmOqhDgOcXcYeCk/AKxBPxpLyIxLUDgdeaPVwKPiAeLAEInnmjM8/a/F5ullMUa0HqzMDvObA5rhaAIA6zYC6XfNURL1FgTwKvNu+aKhDMHNOyZjC81DCC7pyERp2UCUBXBZeHZjCJYQsrnbf0uyzfMiI5aLBSD7cf2u+PpAzSEy9f/kkQSzTwE0n/AN1Q2h7/APsx/wDNYP8A5sfksEyPNAyNapjPheVHzcR7/Sknp/WxZ7upEeKiFFznK+KZAJ7NmYXPXFifK/VmSSMXgwe7A4PmsQNTZIxMeLL6T6Fw+A80Z2QVj6irsoSdqsBvwzQggeDssDZ65uAcnISnUGeorPzxLXHeW3xZMyPu/cp5qYMzNKIg5zul9Ci23PgpzGaJhlNVHYJk6alsCa6+6WYnp+Pi4SV4EtOMJpyhHqqe/hqoErFDCIwiUY5RQrHeBh4s5JD/AIf2gGHLSSiaT/4dBdhzdylEeM91EPKuYc3RSf8A4zvhnOLcOPd1raBPjC3OGIZkLHAWMXb/APsIJEfX9kQR6G5CQTBzRGwU7I/1rXcWfT/+8f8A0HPxmsIib8BQh4JribJ0dlUmNHN4CJufkO62CFgBqWmCQRUT2WYzKVJETy33Xqy6b92JlxxZICBajCduL+BlsSIU81bEtzDEuoqvOfFjCNHPNgAGW41hN7xZpcn0vXPMWT5cXFjHitKA1TOJceahILzVAFZo8JhtGuVnMc2ExvapSUO6IwyS0VS5yw6i48k8Ckss0uo+i+ijhqM7DxYGSwNHzWJiy1O3mzurBCLACPNmQM9trBqIYdnu4wTEwlAoKp84mc2W4IwpwPc1tNyUn5U1CVkRJYRzsyPVJ4IA6CoBJHSVVHsbqLSSPyFChLJiK2weDz/6pEpOqSA4VxQYMrGNMmWFD6sxKwhGI0M0uZNJ/wDF/oMOXV183mLrCJbDQ3bpZ8Xn32cqYEByUoQZ+0Xsw84/2+AT2PS4PkPinl4ogAUB4LqMJP6k/wDuIn5zdEm4O8VTndcIeOLkiiQ+GkU+Q14QwzeGMzZEcRUlibL6XNlVKQ9urIweKJE8+KUYdc0sFfVQwrM6sKHGMqG51VMyVRxjVhzX+LlMzi4tn1ZyY+K1w6nmu841YfnDTRzP62BpPI0GZZwiuFN5KkGPaiAlfNE08k3SlzZx4rgxnihgBGd3BRSZUTcdcHVDLEdWGBne8XAI5uHujhJV1VJvnMTioB9eLMWbvpqOTpDMI6pGQ9MUaUrEsXW2LSKS9RUIyoTITiiiEkRGvdYIlzdg5YwWI2+KKTXA7A5qiAsB1Usgu12nYUSIGQptF/WvVOxMNThGAZ8tEITOa9VqxZWgaRysIcwdlGZpjF9q6uJhG5bGkAmCqoEYl5oAzpEjJSjZTyqUwPJtf8u1g6BajBllPFYZwhQfiyguqkI9VPyI/Hqac4HY4lYokIdGqA8e8lSCTCjQjq/rRXUw2WZVMMVEOf8A9oZHI4U5vAwd3TM0KQw2RLkr0WDDM92QO3mox0oCOD804JyWWBI6shccuruyx4bAkftSlJPU2KTM3jhQp5bKUjDCUitiYw0MEk3XWOZzV4roTWeM3ivP5shDzVeU4SsedIP6KVObjMcXIJ560oRnxN30tyyWNEJ+KuJ09N6esLFAM0OG6g4s4w4oZfE4FYpA1yuKQO7k5D23WCBHAZoG3Ii4n6RYEsC6JUPmq9FOuxQknA2AyyOcVEM5YaOFjDpqkKcDt/FwWI043AM8EoYh5XCGlAozOp5prSc7yVBLGBMWVZngG64g46uArUkz81EuYUWEjIaoBhibBjTE9UQIcrNEMD5uOCrDbyblOVjL8DqxIQkolDsE8DZ0sO58Jo5wrBqbIDksAU5B/VxOIqpjHgHNBH/SmQy7FEiOHaKMQKU4cXtN/GmanUowcJ5oRJ+Sx7/qc/8A1k+0oiscXZjNfBZFbMkbbBRiWjMyyaiyzaroONtQIkc2JEo/WlRZPJQoWJU9WTxiULIGaEwma6GPFg9kRUdGM4LAtF3JRcTXxQyeK5BNfDow+bkiApDwWId4pDBPdUIZqwZkvCi7zDzBfmxBROBjbcFts8URE/MUVEzMLQZJjYZmvFBulTi2lmuPoWLKDmxSWbBPV2KDyGuTcdduTr1YDn3m/LQoraOuaLDkmwyZjq5xHIS3dAG/VNGnRqi59Ao0gyvc3xxcWIEn3ZUCXvqgISO9KwmZ+ShEKlPdBxB5OaDrAcd2fQzlKiclEM8K7mFjzoySZslOsDRCcE5sohcd0AGQjunk3UnREd0DLEzuxbKqwiiHdxiI7JXQsnZYkGTuagkB1qKpq6Ubk+rtnjVFkxZlmORS555cZNanCSqY0+xYkCNhxmzR/wDHKQCX/wChJDGlTgzYZibq7UwxnzfBovjHuyhfrdKc6i7QidUNDXRWZg8qYxhFXIJmq8HigXNnPhrzdias/wDxWHHdxQ7voxlMZpBB/wCXGBLlyXNZTdHbYson9KUUcFUkNOWmUuBuL/4NdREUAnLjdgeXqkAuUzY2dclwmTvmowwPU0a8aazyx6pME6eqMkPUUARReC5XTc5udehSd6QtyEihSi6zYJX4brnMXYaylk/VgnxgnK5QQ4MSUJP3ndPrPXiyjj0VXM4lNEqB45aoTBaussiqEqRqw5B0k1QDLxxQOKu5uFMMdUBwYNPd6OPFTPA5jNbMJ4cqkfw7gg+aqUHHeKEuc9JMVSaTXFnrYZRsMJh+6hovZY5qk2ac4umMaKOvy1c0Pwo8LMpJ9cV5CPKLJgsPiohSY45pGSq43VaV9sPmwdhovseLnmmOO7OAYoh5M4a0o1UIhjqyQnFj3m4GKxA6psCbBYBkMxj4ukhsdMtMWNhkwJ+FIh0EXrr/AOgZWOFCPnZhVZYiuKbFJug4OLNMA2WZLwVSN9qwlRmLPdAXS4Yuz4IuJmTNzKIzUDNRCeebMHmzTG2tCHNXSAmIqEs5shQjMzRVPVzRj/LwWep4pOjwWESDgOH5pCGTieqLIZ8VbE4Rmzss8xYGAGjAAIq2DVI+108om9z3cmgec1qXpjdCiW/pL3ewzoog4CdVqwNzc2Ey4qI8A3KaijBjVZFxdWaLk8lkMBOvFws0kWVp4ZshlNqSUieCwfA9umhEhhO9TxIMz3QBV5EnFMaMcooksaHmTzUHQA7s8IBmxwTKc0hy15wXGyI5sHRl45uFYnbZEVUvyc2ZJQHVzwzN3RPubFDnxVQnDU8Vy35OrEQgFYLGeirR1wcVGX5WE8S8RYMDDuK0TOcbrGHnkNTdlqpAT6uZg+KTH8LLFU9WRyk7srA6MbpuTBjPFyi6EWBQSxqwZdH6XB4zzYTB8p1VZBQF5oegk4cK4m40XEtcdq4zBxXNghIcESv7blvJDzVsMiiv2oVBlbDssf3H/wCANk6rBasVlFFQrHijzQSGYzZd0LNhnjdk1r5NmsstdHBSUNLmXeKhnCiRwsWbA5QTmiNRgzUOCwHDnzYGETO6xQaunAvI6+aggneTU0yXvOZ+KQtCsgO8TZEK4aRqvkmye9d2cESMJU4RjSwwL6oYd7iqBBGJ7oSJdRzRpkYdtxhHMPVwHDMMVbBGlIzNAZTGl/Sn2DM7rWYp1cnAqTwBI3fvheLfQ/5U2Cg+FBkPBXdkgYlapi6pxjNlnHTbTHOqAIYYW/Vl2xkyu5H2Vy0oceIuCgg3q8j8hcJXQ1SwDstxpA7OLCLKGMfrTqkfmxRydvFMu0ST1cEHzXwwFcgzqJBPJpBY99VSM0UWmUG/yukMsRd+jYTMUmckavDCJ4q5Ih1chUpIALDRNCfNLLIgxFmRUxScyy1Ydks5q8/uiUMX2Mz6oBKiokB/NRihP3Y4STupczPd05JbGU8S1SPO0ixoD8BYFYRTz3ScSZLKnVgBK9nOJ0WUaGxyPDY0jbqP/wBMTk/9WctWbw1ri+xUSkn1ZwLlbKaDb3ctQiYD5qSeuLyyldTHDeXihzKMx3eYy4qyBjHVY4jYEjLsevzeTMU/883yFURmqWWJfqySRGdBmryUKzjyVAXo2CAmzN9CSqgxWVIUbfdVwVAGiCXIIMpzxUKGqk8j8WE4I7sWBPzebhubLdBlSyXJnImzIaa274I6o5uhsQfPzN3CRdtUAez/AJSBYjww3CWV7U3yBGYNgZ5DE1IxFigknKJ4swcdXGwPkNE8Q7IylIIBATEViHHJWCFZfKbHzOpqu6RK8LJScsRgOnimSGuKnAe6bKWOOKehL1UXzEaL7uzUUB0FQpZNpWGDW5snj1VMSY/29FESzcA/4sbfxdIOxbgPYkpZuRjzcdPtioOR4asUM4FPnHvi7VOzu8Z0asSRCs0rnubuJuLEsqJlxSMDI7qQhjwuyypG7iPoYoyMJ55KcNQuyHdGf4rEEgMiasE303IDs5qApll8aJ8UMZIYsFmJYKOrVgZ3HVTockPx/wDgaT8KpK4R6LJJiySN0ys9dtBA5VWvsrEqTUiXwWUvQskWU5uVA+6c7uuKx+C4KfdMEX6LET59Lyyg8VSKqRERFTNE1sOqTFgUMY355okYzFQhD5sDAhjdmUmRuYZclHNA0GZChlDKyXYA0zXApXDFiM0Eyd2XF31i6I+DNE3JGpsw+RvijvEzNWgxw5oc4c03kTmnM1xcADnbNBBtFRE0Ecf9pI47xlsYUvzclYOeBYQ5Ccm5hPvFAnk5Mmyfyctinlw7aNGHDiLkaNl3XcwY+aHhPK0zZE4Wfrp8UxM9yzRscS/FRI5YsMJjlcuSuxsFGXAdfd1j2xitIFOQbBmKMwWTGFQHMm+6IQCeZ3eQWeLMZXbCm7ETvmkWSHZW8Z8Um8znmkcJO/DVNqmU3KE4zuhFrF6LqFE/FBwgGE80CqVy0zhkcUx0hwZLObEKYLk0+aWyunmu0xqO6zAswi04pHNyxU/8UtJP6rCQhRBMPFMpCJo3VOI6ytQxz0UiCeLGF6zTkTD8zX50JbkxtponKIc9xc3trw9rji9cPmameBzc9PQGE8//ACLLeVQTPm7+lnuyiDqhnLUGbDQzoq+Wfd0fqqBOXV2hxFlw583acNcgfV4ivg4oTQ9RZgD5NGeKwIcUTix4kqFmokPXdhGZ+VlxhO80AJlGwsxGR3dDVCgVCIxXIYrATKZxNETjHPdmCYHFWI54VD/SnaPqy6UzC3fhDDNcuV4LrSdCapDrumHkhPui783kQRQBFTbdTGQmHd2SlvlROSQYTBeYnqhGTSP6qrwsPKi1fFX5R5oXGODROVDTn6pOH0uLOILxNDJSaYpQ8O1UF7JnBQ/TKgBJ2bqJn2KlnHrF5We0UigG2aSEU+GyLROq9mB7asWBYlZGYdzSkMDxYi7gE0ZADfNxnR5siY16rBzZCJ18LG8rx7eJasGynd48CcNZKPmkBpjJt2eWjQ9Ius1P1Aq45riCR8riqu1IiUPPmoAArfNOBE1NY5XFxn2mxWZCiJK48FEwbuKxXOwjNhNSd0zYAm+6s4oGJ+LhvJi4BOLAbYs4lAgTq8ehrMnFB6U9Rb2+CgzUfRYzOKh8YjT/AGm86d1Rn3dP35sxd+lBcFmWCVVIUgLlRj2a5BiPNSrlQNvlpoVMbsm1mysoBqnI/FHjZ4qCOerzPNVGcu64UT5vFSCHd6FSaG2mkiYwNtjLhOi8Lf5mkmYm9QKzBwHdSmAFB/K5E6dxVbsTUDiYequE8vFDKB4Tw349rU/AGzumdkODzZiZ13uhaEPloNIzbpVU4qdBKE9ValWLINd3ATPJDcWmA9TQgMjpVyldpFefsGSiY5dcUaW/9sw5niiz+gspN7DikeQNio4FN+vcvBg5XNSMj2NWNtrIhl2VOIZxZT0RcwufKqJO5uAS5JsAwrW8DMWN2XtQUJXkUiOIwXUFcDmz02POlzxhxFZNAcEFDS6H+bIMpxGqRkNZXFgY3DFhfjZq4dSOoL3Z8TXkFGB/2KAAwznjxYqAjmdWRCcVViaOqZU5M3UInXZcI54Yu3JTgwhNOyj/AFdMvDdzGntqMRxGTVA7nFlmw4oQTAXFPJJ96pz0UcfxWAz9lFYwdNJgofKmTOfLUoDzHNw0iatmyuitp4Xr3cNjJp/rrdnB83fju/8AqplDicVAw5rTlZCc13bpRzSkIrWGc3ZPpQrhLvf3YT5OJuXjHmbkk9RV7OrEMP4ry4WA80k3QLLKw/ia543uqlmGmcCoTUUY62RUmeKpYX2M/muTAOpuvzirEJyXF+iLMW6zgy+K0m4d1Z8yaRfkzxNmJ5IKiogOJrPbMYDm6noKRweYxTDg+xZUmThKZBZ5LIoV1Q0C9Dn2+VxRx0PdicSGx/ywsFrHVJEQBnxU4cl2KfvyoijJCMo0PHdu7hBM/mjtKInOJuEILs82ecuvF/hl5TLvpYQR57pRhwDVEynugHLF3nJZ6RRsWX5HdACT3UnITzXik4mqRj48WbAD6LyfxL98DzZZk45KYBTuNVkkFMFiJAeV+YpUjMp1NWDUzYqySnc0RZG8U4CE/Wsz4rNGH8mkP1LCA4/ebCNGdURySzuuEJ2imbx3NNigV3PUOKQZiTZOrOQ6+74kac3KIPLLFxHOS5yAnU4miqSPqzBndaXRaG7KZuMPF1MHmplLjJxcnQ6GlPCOnJcaSURGE9WAMZwGqCO1/FMp4uWX4soSxY0/rYNmrFimByrCzq7l/wBLgfCYogaBvCoWe4xZ5SG5mFuiGwwkfi9uXqxgh+Kw5BNxlJrJSarPqxBagU9UYNHLzE2V81VycUxxho4pKpwVd1GbpkAIpAgzZlTdD8VfvrYpRamzHAc82JAK1SAaGJ1cyA2D+aCBjxWATRkgNYuVNS2VEDVlGDnS30lThCwzjflcESxjuwkngM3BYHTurj3tUE5dV9kXdckjp4pPg3Zg8ZIxNwJUjlqvVVDEz7L+aTWAlu54pnkObIiSYVjxZ2D/AGglExeqkiTn1cJCK83WN9NEiCfNChfKUkE5ebmsIWXOikGbhg3mtxMGIyiLGA4DJpmYjMPJUhMGyJqDgd1k5OhvcAiPNkg+DkVwRMru4HrjYqIYfmhEYeeq1ThFxSSTXNVjFT0m2EqjkzGCwkmVRrn1YKEwcl62crkpF4zcTmNr3H/VwT7a62HA17G9xcNgGqAyUieRchJJ4jixDF+bg0e7CCMfawMfFizoNHE3GUOkxdhfFyATpCrA6aBxQLUMyrFLDUpqQywsxOGoQGT4oM4UOoVkASK8obifJcZlmMWAyyBXl54KrpqxLUgwVgd3g3mrNXqyHJi4YB9WFmIjcWCCgcNkNUoirYQzS5KEPEHVXeIhnFBwGqCdq5gm80dIO6wyhOWiphOn1SZkc4ptZwYKKa3UoBGo55zeqkPyuUHTNiTL8KdImNPFMUjFPS6r2pkzO+KBZAjksoRq6smYaPmkHJu4qyuapThujgHuN+ri333XWDEcWD0DKGmvnOGapOK5Qk89Uzp3Ibo5lDbQtp3ZGp4dq7EBFRpC69WBXBu4mjFVgNszqnpQazddu13UQJe7FExXOD8tUcmc2Q7TVPy0S8VxYcYopI6JZmHPVGGDAbLgkfA5uOGGSuAt49PfNfJhwxub7VmtXJH/AEqkGNhRmhqCQuMtklk4I0DTPijYyCHNkkgSboXbjZRki1jkfN4HxPFcgiOrkQuGrGBZHxXj4pRRFDGbl1DmsAXGcpwrkUxzTgcanmxjgMs2V2PDZSGGYMVbcNKcCiwMzSEkTDVNlj1WawScsrTIVXGqIyidVgZ+AmwkyRVJ/Jelug491PMshTEmyD8ObiOo7qQTPqw3L3qiDTZi9t4UQJZWFnm+1xNxGYWxZkniztfNgqNvmziH6o56lFz0+ao4N0BAuDAXzWwYXdLORxjimz5pWpWXHdSTCsEWuOrvSYYsqTbmKKYZ7rwJTOUTciZzXgRYTJGopIEeaTMHn2UnoTd4zO7mWdZ5ouhGXyNJuxy0pYiZ/GuBozSRDhVN84QkixMJYisoAOdqw0R4vbDSI8LRFM/IYyXLcMEayQKdWEYHbd8My1TIChU+RcFZEYjDFb52TqrHgskrHDzQxlqplHSqGObODyVmJZOKSbM83l4QuGD7Wew9O7G5zdwwNUe9qciowlg6vddw6cFwcM8uLmkzxzUo06UkwxUghcKI8YC42buKFEGeR3QCPtm5IARppwyck5vcy+S1VBkxtpESSHNZG3FJmeH4WcUi5YNrDVrmGtYyw2TDCiWWGoXwjKk9DsvkjzizF6oTJjrkQzkxSDR5RXCEnSpu1ExsZpYo7pWbBpginxQSlnihhO31Wr/yiscKqDePik85mr0H6UmMRQxYuiPKpiA585oRCgQI0l6VgwK5J5pHNWTcRVzhbE5c3IJh1YxOKTLusZYTI2WZmk7uAUihk1DgKeYo8WTj91Rp73RJE0O6XfilB/NI4SJx1ZhSD1zceMWY2sxBYiLTpkjluj1BNgvaUg5pTBknooVB5YrSCpAAwzLqsGaM+TXA89bpiGU58lmpYGWeaNoxmd0iKrmmaMsxQ3Y92A2eNVkEHpixJg/msyDGzbYI320GaJ7pmTTLjdTMMogqzeA4riOLLI8yVTk+6xMaStZtadyF1iyiJ8VqhqLJFMUO8Y4swPW66MYoc2c8UUkA6PNV3rxyTxQCSTxeI9FA7gIHNhxA15pGjb3UNwtfkRnN2GRuRMLs7op4HN6x780PDe25CCM0uYIa5p5HhsKlDxeVcO2yA8OaYSAW8XepzS6YPVFXySXjhHN1OVC8HdhP12eYKWLPWr9OTFBMgDRRCIJ8VizBGCv6lKRYIoc2bxYLjPlzYpJfuuMwhuGt6lwMvoos4FWVPamQgLV/XNwYy1AklzYygnZWSXeWw7ReaiqMTZHFaREOKsYxRG6dRYaFpZw23JRnxZiW3qpct3JctBc8ZsnKhzgTmnXJ1YYQes2ZPTnxQdEl4zcmLwYvDXOeaRQNZsZ8FYTQm1Y8Rwd0oGdSXFZoT0BuuE4aYuDJMoc2KBlcmZ8XmWJRD7asjJzssh1BPNSc5erHCVolkKdTUEYjK0zmXpXgFaibsPPKgQgfYs6Mw2XItLY4fbdZDOTTuiib5pJ7DSnLo35qaIeVlA6ObsK3YB6s6qWYWerjQROYu7sPksCEZcS2ApHuhiMnNQ3F5CnNcuR0XMMOJ3ZeEkxGG7Bpz3VEy5VGpY5OqONeE7syIZaRJqT6sFLK52F0aOq8jfm+erGsTNiSebBRHu+CijMSMbmm0R0lYIy/S6eBzRiwZ77qzysfj+pmZeTUSQDxZBJcPi+0LPkmFIxsnHb4USYpY6YPFkj9VQRGbk6qsDWlAU5TCygR1m6PJ1cJyzqsZgfJfJ9XAPkMNe3Id1nfzxepm5s59UFn8qA/0kOdVZHdk1FlklmK/J90dl583bNwKywbfNQnQ0IlhYFyCkG2KJBNQjNYBMxRGcora280cDmnOG6A81aZzfIvXitTCTXiphqM0QKWKGjxUsQcMbqqEwc82Z0h92MKY6814ZKwwYq1EP61AjnMxEtaOZUQMS8jCI8VdwYqXC9nVmhy0RyeKyEVwgMFmhKMrs2D9BKr2xYlCkk5Vn583K3F3KZs4HGC5wgCkW4aIT7LsJkozdUsy+agSctBhZe83sYGPNZMYoNd80OfCxFjjS5qwOXusODzfAI54qOf4pj4xiKrUfCq8zgtddLoP60eWWqYkcktWAGHuhZVpmyI1hmwTziM1jEVlKe0XJKOqBZQwlSJUPN0wg8XMwXg3MYFgk4ijWEjGavAiN1TnV4LhfCBmy+qxZabSUL1NkUZORpKGX/bLeBdIDhoYInFyyZLNJmcNZeLq4LB7mx5z80hnO2bwJDwWNP/ABctSrmpkyzVBIRxRwKTh7/omacgY91RsXdN0Y8VGcq/hIqPO7Wm6IUc2ElumpuqMM4xXxg9LTirpiCaZI+rA9U/ClkeKhyG7aDw0TxPV4o07rNKcFM8eKPd5pobEKREOZpj1Gh3ZQ+1y275s85sRt1NwswWfCsBX5oAJti4ZlFiN0BmQjm7wmsouOhZyn3WkGDmWhNvuzCMyi93maCM1jiVMmPBpMS05Pm/rq1w3drLRoEt2DVlZcwsxk1ZlqaYevNN2gjbUNtc1DIgwXKMz3WhzKolYpiBzzTB0QpZSIrCYTfKTT1WYk9c0xSWKzp2acvQm5gMWAx55oqkz3nmwWQ7dWWaJ7rBlmi3XtrIbPBqxpyc+bicy5LgcRdMCK5AwWRMD1zcKhjPdgRdP9MFcGcYWExbOrLuLHg3MliEg/JYjLBw3kR6682DKZfVIWdlENs+SzBTcsfdyFk6XLSOgstknzUTwSqpX3fW+gOFugUn3chmWqnIPKKzx21QwZpHXd7qyWzmCiXILIihcZzZybrdExXQ7KaYbgrNy93dKe2ygQjhc2EQLyVrOvoLODyc0VJYIuAmxvvu9hNFJI20lgwfmhkJVzP3ocZXQoHPV3cV63c4EnFH/Vwk4HVcJFZRlGqLClEjFe9RUcn1UJiQPuzYc2FCY82WBxmh0DkXXG+CwpU80ZZiObB5PLSW3cLKg07mg8Pird97J3kLwLM4rnNWPmgQNc0WIxYbG7HjKiQvPVDMa5huALn1ZwQc+7KzPxcFSznFjELtjisZbNVzwkHNDSSGxppWBu/fEK+sMlDKDji49D4y3rL5s8Vs80Ei8c1QnIOK4hlG6TOrl/mNXTNFpHsxVcB5KGXLurRcl1cKMMYu+sYMCx5bqOFccM2UETJPDec0NjHqmCHooREZ/LVDg1gQQcRWRBQNxdm1goyjipbaumjNwHSd82DKODmySYYosOiblGKBmxSYGsd5zcEJ80XQj51eAXdyFFTzPuqF6GWtBJjrNyRh61SRMkdXJlsJowi5Gr3N3wAOLKZW5sfm6UHq8QPmLnkc0OpyU3Xs5f6UverlrBUsMY7s+DOqZhZi3e+bmM4qDtVAYZnNmAQZYzRgOm3i7Ey8aP6jFngjdJzDFTyetXgEjAVsODZVqwkcVhyjQZCSd1BYNSkgfhYZRLPd5YqW3zUwTvkvskpmTi8tYT7qHVFilgn9aABY1E6apXjNxIicVzEAxWRRnmyjq7EZrpIYZliy2nQKikNMZkg801KPc6pL7CyJD5oGOsqd2At37xQz9KmAsnqgHOOYGlCbGooDBK9mS5UVHF2H5p5GBptWG6mwdjNDmCkezzeU8Ug28GowZI3FIofBurI47qIyZZGyQZCcllEIiq9DzWSqRzHFmHHdMPCpNeInNLiagsQDuk9XqJzZz/lWBoOJ3SGkB3zTSfsof3ZoxhWmWaq4fF0dUYzmyuJQd4scanqaJMZSs7lBssEmRR1hQ7hpmYYvAe9DlG2rUh5qS3K2cEPbFDib4o0pcVXHq55EHi8cbJlhudgyn6sMJx6orUNwIEeaG6z1xSGketXPI+a4KgYcWGZikIMRU4cf0NSWPFxgs81IZo5bLyfFlyGXuzZSUYMM1AYmLHYHiyRgcWc7myjRGiElUI1UZwydVskQmIdVSabqjEzzUgM4N0hS4jF5OM1BnEZqZo44GykUMgMXzGrxO5YoSJdN5kO1QZdWNlCr0bXJnisfwuY4nup1Z4pgc1CHujPLrdTBX1i9BBxutBWmBc1qDeahyOpcF/HmpkVO7lUDCVYhxmbKXQq/PmnLipuim5VjiQKJE7ascZavFLOcrIWY83mIck2PTK1ZUAeYpz4dtE0aCRf4aEZZjkuCqdzh8Ue8nVzuBzhcIz5SrMyvrdyVogYeIc2LhHxXLNJwlDkHusJXDfdxpMNcjedCcUNAxPVwgL8JQG5s0ZnHVjJiemoQJHujAnVlcmziJu1IiYoA/hFnx8hor44pBHghKTT8GLPMfV6Niwx6vEb1GKkZienNUQOKyQALuw0UGaJk6psQFUwxQkJfFkxUVy6fqoYMLN+u8YZuOguJ5sbhT8UI8GSZsTFpxJcGf1WpRLSDBJUiFEAwzgstcUksJZCE/dawq93AjuvCmDTUPKfFJyHkrvggipmDDyXkSH6XuPm4jNgZVxfbeaxLT9L1gLCOTf8AiswZLKKIgreJZrhSxYwOGr0uZ0C5RjVwUy81UsSYsD1bWTzqAEavlBu2s9U4kJpeaHbVlspxqmIwdFXJtzcmx8VTLdw2rk4LCjAOq5H3v0V6xYvKHuigaF+GbsxQw6qMnfN/wK7Jme6IAPZ1RGEs5riO2p3RZDPSXDIfdJNXt8G+6FvI4vRe2pB8YopD1zNCyT4+6i/5qkc5d2YgwXBkmO7JcxxVKmWEqxnKvGbNyxF5B93JISqdjewNAtUCd/NAnelBnnEVneoLK8G/NBgTPEUz4qifF1CZvgVePK3UMQYnmySSuM77ig8JBy3cy+Oa6AeLMiH9KNWq7pcmX1mhyTixc8+L7Q17UTLHwq0bFmN6vIodtyGvYeKikmNKFhuHSpDon5sw/FFOK+BgqoNUcSGOKALkrwN8V4TXPOqsxuthMT3VyE9VV8zuvG97DVUwDoZLA8lOt3U+bodFGHyrgxwrp3zZFDwapD0UZKR1SICFK0R5u20WIT7KTCuPNDh7riXFIvzS8tKwUU+jmt4LKMSeairZnLZpVsWKuEYuWJz1W7LvTq4Omgmc+rp7eLPmdKCIoAuJq2co6os6a3AeFwp4t3bGDvi9prIl93cp3XlmOCshOKtNP0sGRNYDyaokwDBTygeStkUeLjw41sVoeXVGYPeFBKoacqeSR1UcgOqDgMTisMA1D7ulMyExZEkHisCSYd2IcVeKPE0bUj1Z4y9FXbnzYMuuCkxGndkjWHmrIHzZRBM2JWD3QGjJeQxfc+b0hjdQQuygxMuCskeg1Z98/rSJ/W1gLDqbB7WqmAe7pEe3NmcpBr3ZDDPuyJI81l0+DTxOmxqS5uV6KFIHENMnq4yS93IkswwseJi6yc+bJlEjsrSs2QcZqHuipLOaQMSeCqUyN6rgi/RYixMHE3Kni/SvB55ptJnqxuwerk4zZnEWEjYDGblqRDmbtjHSrkPFwR4vIe7OZ34qQ7MxZxN4mgDkf6wierEF0HiwHzYJZiHF5dj+rfqWaBxqyM4izJsYJ8Vl3QzmFxcifNm74k82DCowY7i4UWfxVFiYZjaymFNRw2ripUSV4CyHYxszCijJSRFF8lYoXLjs2qiQZGyhmignGcXXPU1JKULzeMzZMvKKITXQ5Db1dwrGziyZYI6vThWX2jq/+lUGWrjDdhcJNXImsBAVizPwVXgyoa0wUWMhw15yyrYKqZqswZij3+KJZlH4UIZH2uS3+IsUFxVUHbqz2WMHFrWJbBJoab1WfWq7K9K/0MYoydO9XiEeNVZMU47o+hmdUUCfKaZnQPFSSfpQNkeqoLIsgsCfksowZoMBFWIh8WVj9Vh/UGp0pwrGjJdUvBqrDjTdCk9Oq080nm3LlxUGV0Vgnqps4LBI6myHNWR0VyUPmqu2XrmwmpUjFA9niskv4vBGKpWqRCE1tBpqBnGaMTQjJ9XNJPu6zcqpJwoj9VwfL9LwRc54rzeakWeHsuB6Z/NGPdeQRvFWU/UsnOVOc3GTD1ZKKdgIuHcVCYYqq3dLMS3ic1y2KIqDxGksRIJseMuixku7N1bLI75oMkvfRUDctHZf80cQLqbGpPOiyYTK0JEnG6Lm4fdXO6IxeVmMI80scZsyxmjyIubnM7NXqIbvIkxZRGHTUnWzh6aTBB43UIlRhy0d/q1acKmKg92I3ijG1lTi7gfi8xC/9FmExfukD56pdQ20Bp4Re4jxZxknzvBKwQYzuLofujE8ebl5ZqyXjru5BYHBcQOsjzQUFfmwJ2OJIpdvJ6uSRNjSBTrmgykxNNybhs2OfFOkeC7fxuwyWd81/PfdSmmcz/S4hsmwOx76/sIoKAwVPEVGbMzFFh1c5zXZJmJsLphknmpkCHxzYG8VwnD6thhPau8s3li5hMpWfhLLcuBHiyJi5xnlQMjI4skcarAPur5aJ+y/ysjxYHArDrFGcc1YwzhTKcnNMvklz6SzWlKIunBWCn6V3WBwNiDUskcQ3JTbZbbqJ1LYHIWfmGyl58LmwFmbMQy2afT+uZkjnmxssvVTlgDzf0pCLFkLY8IBSmRu5PLcNOb3jwFPGUarPMNXJFwrt06p8DN9BwzZ4gHinIvKb1DmLFkQvFT7EUsbPF4ILwSrPNMtXi5WE7V+7mbLFQEB93M6o/Lzckz2VOyaxD5bAQxPi5d46pnhK1d8d1hli8jtQlkx1ik0/wA0nh2jmuZPhizSE1r2nlzdbXkoZADouzX/ACk8Gq76TiSucbEkoHDqyGTFiEvujnPQashxL6qYvBzpc8Z4aihJ2qBkQ6uSGtKhVx/RHOMVlEw0zZYM0jCKjBE/muYndX1Y9H0sjiRkbkQQ8XT9Bu1k9UgB8rczclawWbE4KIjJTgRO/NSOKF4lqp6J6pKbqh7WKIz/ABsQeCrHWEoh0xNnFMxJcu6sh8XJzNURv1Vc8wTXuycWc0VQcjHPFiQOWkr33dt80AWu6JY7c2c7/oQRxNzxsYcIKw6fVy8M5ksKJjvu880JE3FnYSQB5m6Zh7LKAmOyhPA66oEchQLmjM/CW66+agEmaOBs4Wo8JeDm/ohTFVyCSeR4uQhtjFi5TSzb13cnd2xzR4uricqxJTeVxLOa5oLEk3LD5c1Swk4hu6NRSAU3QWMR+b/IVOidUIRweGx3JSf1lixDJFZzmiqTxUWDLxYNzEZsjCJ0NiTMzQASE1HdLONZnuiHJZkyHdecZHVkvlVoQXI3Yjhz78WFlDk5ozQ1pR9pwZ/i5UdYwxeSS5mvMZDc2TQfSshEPPizEq97Lwxfz8VlLjWaIR1cwH0qT5dUQTIsY7BoUuVBJ80xDdA4c1GhjzTLFjFWGcXGyUlEoWaTxYUflUQwHi6V/NRiGeajZOnupMGqPX63nDQclm83y15zcOK+h1Yo+Bw/VBOMBupNZdpc7GUaR2tmwhIYrLpl6suJnxYAzmwE2U+FlUA4RRo4KLbPiztgutZ5u71ZS6si1SPfiiE85oBGQqptVKM0vFCDH3URzfSoqmIZKvzTlVDkhrIOKDJ8ruxUKPSlyhEdxcJj5BcGGsTQKU8ps+FIwO/M1MO0lTlSHUX2C5YNdWTKXq7SVDFaQ3r+iek+6icY8XmXFh7vwu6v9LoK9zdjhgfdYP0O7Gcmc0NjtmkgQvGlScBTwkM80xAfVkcfZZXCs0i0D+LmpwskgxNKgXxZWIm5JEvXFy1I5eiw5F6W5HniFUSZ7bOP4ktYzrswsB8rH7qGI8jJe2tRjXKvf7KwhITyP82VHNoZPlVEDl8XHkDkrDMzghNEEnDw/i6QDNRAoWZKMc4oqmCerM8c1wRNi81t8OEd6wpssMcc2L7ojZ3Uhx7NcwExvzZ3tmZu1Fk4KJMc+JrtyfrXIGvdD4UCCq9VVgIqp26m81aI7nzQnKfFFhteaRmqyTNWRjOJqHGFemhwCeqGB35FDiRvJi6UjUcLiADmy6usNbMu81c0E9KxMCrybtsuMlKmIiq9VIja4lXJcEyNwcxcpPM+7JJqTbEReRVoMTxcmpm7glw7mpBv7p3ZIbayCHzNKprsL4ul/RM+lF74skRR448XI3muwwc00gniovvgLsTpCSCJQ6Ed2RZuKnJzTBJrisr1Vfdybcd2cDksBy5u9OrG78tTRM1mSMNHd6A9YNhyA9OX82Z/hVMGwGCSsRTPi7kJcos0BAm85rDkOylnlHq4ejGsvurf2iwUcTUmAwZ1SAJEhqzZNIxiD7dV+64X21w8AoxUhkmE+6i1GeF93C+Ab/deAFm4m8lM9GFifs5sC75b9v8AGyYhseLMKB6Nx/bEQ8WSA1eb5E5/BrPxK/5VWPBJ/wAVzp8VCsF9hpWP8qg+eynDqlzISfA6rFLw93FCYNJTyKs5y1OlY6KBimcw5ijMgjmy5M3oBVCDmuBZRuo3Ew+ZrYOuIux8isUBBzOZvIAeiw0WPzNgcOmbvITkpCIyfFVy6D/VRwkOQWXZjRGQw6zck4+6K4tUxZQjmnxE42Ngi/TN2zZliqM3FJHhWViKwYqR3Y0B83I7aZdLM1ZiGcao5u2Vb6qzm5ZsF2xZVmiyWRzhuXlcyEtcvTm+QGyGIvmuUIT3Y90nMFRxe9JM1AAOXi+NOyqmdbdRVPJZecnunn91FJSrHxcOCwwpiyI1jFcodXA83LdEI+O7Ehbu7t0VNhx5skQYa2jly8XIhJbsFLI8BtqGQJxIOLLPD0Rp4PrC5+L9vNjM3t0z8qaPCNe8cnQLcmY9oSVWIFLkoqRY/k/hcHD7DD7ctmGd+1F/NXRimRmM2HzQKLwB8C/rshTu/pZhRfIlH6hQmMYd/Dz6bIYQcopPonQtPoJwxDSTgunuuNI9QvNH3rAx+6gIfqSkQw+mRcg4XaKWT3ky5QunH9LIj6VVDJelj8VZE3ysOzf2c1IMgWTLL7KxqJarQzoJ2uaEMXHUzcCCrmoJACoNNCxmlj0LiCZUVZCnjr5pjypRSHaVGQF4CFJq5cxW3926o5zyMY+uKgjLHlAUQd20uqAAA7LmKtJFQjFIRhBdQXHI4XdEj4KEYNj+iIlxVLjku2CKepDii8A5u+h7FhKCqXN28VEc+rhpH/wk9HdVUCzQmxT3VqZbKBPm7sdKtBXqh4CV6LgZl8F2FIO7Lj7rGUPVIGS1C9LzZsbHdgmL5VE4YqEjfqhvNzxyVUIuGEHIhZZUHhFJdn3W+6FQ0xrO7GMXBZn7vIYjONlJUTOz/F7OA18WBEhfNH4zWVAejdI0Aj5PujyoZx4fm4kpOCQ4O6yPEc586pEhiy6fHdIR3I3PxUG7DGO44s6WpuJfqvmV0HBTAMMTkDvFXlghBK/FfCZJY/p5q9IslQkGyNUzVudp7v8Ag9f9SKf3kfN5b46cUR0x+lxcOgGQ+yxmQcIc4s0psZFPJcYcdbHzZyxFiMy6uYEP60xEjzZHk/WvJEShhnPiics0hkjFWTCHxQRK94uVK8lVCErilPDc9+qwQYGxpNlCcy4XAer8WB3TUTSM8o4vEeVkLMai8kYBlpSzO9nxcUWhDB9UL8BQp2b5Dem/JTlD4LyjoNhw0ilOWQ6hbyPYFUHnATOkU5DeQqQuKmTrzepsrg/ksd1j81+gqxmWhW5ea9qUIRSLzmpDhzdnZWID5WRKxWBRGI+bqaN0KShqmK0f3GN0yhm/oCuOQNGL7jxXxxReW+a+W6kFKCQ/dRidlymGgMlfNLA6oSRzcC4rhCX1RqmRnVmM/wAt1JBszSbMCOKhJ5+a+WdkdlzSx5WFH2U46UQjH5v8vBgaOf8At03vQd8WMeP0sOtb8f8AKhxRhwbqWSbCoqy4RyfbYaAYKjnlsd1SZfouRh6MKFC/I/xRmRkIb916t039DV39mbOLqhE6SptDwO4/jzTOI4kx6q0TjRr76qU5ak8+LHLjOj69047cHFgMtkhl/WCjeJUDx+CoxHxKBQPdTtB7kqACIlhQYSLKOabg+5plQUPyq2gvAapkR9VBjEV8tOq6+NflSeSJZ/mi6txDSYo+ywRdFNlBgGLIWw86pMk8T/tfigkKwBLrkWVKPFRBwCKpIr8WHa/F73+7ukfbWfL+KmGU91437rKH22FN2cc0eC0CjYB5YID0VOkx/UAGCvJUARu7CwcL0m8yEwJdpEwBBYOYvrT88ibB1k4ZLIYJ4SxSV2xKoWGNMsctkcNkFGmAahs5pKxjhs+Ks/oKk1myNCd1MZZ938yqSq+VdY/rAbONbqhuOGqqcBBUtIGJ8VapeEF3gdN7AqEQTyK5EudVlpA7rSMj4q7mTNhIeXVkw1/WNZE6psLGqT/6uVhGSx8xTxHVUtvhn8WCDLBrxYjWI/H/ACmzg9dVhIoJhBp4oATxVIudITEaOKYibnb4LA9D1hqnRQg15y+289ElXzXKyBlAvHVCaDgGE/ioiA6Q0efH6XB5I/Z/5USny/t+LmhGWvD+fzYxvLj+r95rnYmMft1Q8GMPieCx4JgznX8tyEe8/lvCkpzs3TApOOX+KkMyxw7eqK78gMEaqnoyk58TWVhw481k5E3KiaMwEUC8weWxEi6klnmxGwg6X6iEbLIAztij6xpTR4HnJoiaemf4szMx0P7LEECs19qxeALFkCIkkMVnA4Jctgn6irET+3igDvYwaEsA8lNGxN5hOBNDUztp5T7r3GvhKkZlorIntYcIOIstZsPVNRsrHFOMflZWVm7bzHdEuXVGY1xFQo7rqcUuqQxB815RLzcglOa/E9Nz62TB9ymaA10YfmiCXHijDMr5LOYKgJXFI80o4BI2fBkeKkyVWJYp1KCxmebD1eaHFMbuTJVDQc0EEuqhyrnWFOSgHCbnrBUrOWoMj46u906gr6FEQL5oMDxmxfRfubLmhYoZ4p6XKFZSOyfh5uLQc0js9P8AlIDoPxcgPdTM7nT3493IEic9Vv8AYOyogLLRSElrBd1WnGbOkxRSC1u+bqRjWjUJcnApnujhPH8WBcYIP2/i4jtI/d+jXlPbv9uN3K8fv9n3Scuen7fmkBjP2Hv94sATI/4H7+K8zyv8/f5sSRhJP6D949VJ8P7H7/NBpjh4rBCMPA7op8nsXSs0f9rgNAdT/Vq/K3NxCmSMVMgbP1pFKIoLLPrNyaxBOHFG0kuw2eT5vHmhYPB+6yBe7JEx/CsJwTce9K8Dcjrm5Ht0/CpkLPJrYHWsz5ubkojH9KeAsqY9UEksWFr6VMw5frYBGJk/FgMMGUvGY6KAZT83NwH1cTR5i8rD3FLYk0liGz3e3izllcDfn6voWYKAAEBcT6qSnmkAF9WY4PNUh6qVkGLMsUQQ3Mze6PmoXU0JOXorDMLH7NL38CyoJeCLHKDMTQxLA6RZjyjibBeD4CqSw+LjM/q4dM+rPIu+nzFM3J6uHOL4Ju0fVi8YrlCyDf3eAfdlpyeS4Iw3NXdr4HuoCVeeq0nlMJrhZHJNQAHiGiX2/powci55EQsAferjy4zDGbGUaSMPlae86zv02OHHlq4Bz+z7vRnqf0akS4T68+KrbGgr5unFgDFDNldXBppJRun6VjBHEcvayIKqCLyXw/VOSrAwKO+mtmkNcy/31u9i3lbnx5/W5fD+z+d00Dnj1+3NIDBjEdvf7xdg5N/0L30fY9fvPuueknpOrCrONvCo9LE/bqiwIeHi7+e3/Ka8vZP1rQyEwd2PlYWMT6aoHhXFly3p/lQjJQNw5pBDP0YSUTMgOqVy4Me1TyuAc7+dQvDSgcpLDxZ4Tn+l4YhlAuNnThybPzGPW4sBQTInxXI+dqkTA+CwboRc8rmYmqGw29tWY35mzA5YCnN4X9I+Xm8xmtEU5bkGYrZgxcyugRhKg8eLrNMcB/5Tl1dON0yS44uG7xBuklsdthBnGbNVCLIZkoudIrkjPxdikHApyCmlXNkeHdOwXxFjyw7pGo06xYC+GBXsXpzZSI11XEXpzZwIaRkV80gUPBNWepQjpfihJ9EqwCs9VQlYWIQwbHANewWAQP5rER9LsK1K4LiZfxRnCTTipCEe5olJO/dEDfdixjh9rIo3gSuCf0WOe8nddsMZzuzLIcO7nmFoJWbGiaiBW4Vfz+lSiHBMRP5qrn5hVWcvF/yuyh5lQTC9iiRR/wCBRi1xrb1ivL4cSnwYqklyYfPVZg7eTD1l/NElkEkvru+GskQf5VZcEAQzc8Oh/qgRuxmxcqSZHL65/W7kWcjeP997uXWMp+p/0uowcDrz+8XGmTB5/b4uNsn3dP8Aljj+S9fvNj7fCdXyxt4V9f0/t+2x6fp/b9lA1nTwfv8AbRSpyJsKr0C/7cj4TXnB/Wj882Fv0o2Ums9VTLR43edPtKbgjyX1iZYr8Z39EjK4vL/hB+aWI5GZqgzGOfP/AMc2LH9/h/8A454VWfd+C7bqMq5hKdNnZmhAmnK8j6pAPNUrHNmgdXoigKcNy7VP6D+gmS7WcRUQpXhcXJNywYsMl3c5WYd2NBhe71PVG89U2EH604CnBrs7+KicdnVwpLUoQo1kPxfXBqbPFwu7AQQ5xuqm8/rVIbnVwuRNlENQg+lJA2ags5Q54siJRkpJEWBbg/2tqA4KJlJ5ublPCZrncTcM4K3JD6uBFPKyP+VLAOMrLOV43Ui1iJdVcXDoYfdFjbOQA7map+MGkHq4iPa08+ynIMGHUdn+2Pau1cLJJgTDWAccw5oWv8quIbZkiqzPGBeKYyYaajLMYZcPdjwJ1G3myHFDBh90YI8p0fuvFybiWsGJgGD+awG2OWLqH+bE+DGCfuKZULiVl84/JZUIjcu398lI3YM6P3yUlpFx4u/H6XGWmPrP7+LjDf5en/GxxlGecvXn9bv2/f8AvN3vH0K8sc/FZU/+T9/NnjZ/z9FLMxLg8X7FPq7GHGJQT/2AEUTR9NMF1B/zRYrzJdZSbsRz6pK5IJ5N3gqDTma/mKE064vU2RlT5aPQFMRIYZq/MIxLHvgZFKBtaOVPlTm/JTlX0qc13l+/4pyfFS0yMzNVs/hRdN6/6sew+9jmdyXgctxYBmkTprq5EHVwvq7ylvFgwUznFQCBHzWGPdQqRFln01QZ33ROUauOKV/U0ivkN0wWWJZstfHVxS1WmBzdBL2jErrmmeK9LKwTQF1Oja3cYMc0Agr8rpGA63QpZXR5s2Wb9jiysuKh8UGZhrzCLsd3Q5vTXAoPShI+amAPuNVnXqVBFenJcHDPNxEb/ubuK50r9bpIPlm8BPLqr4g2WKelhU1wOPmimBjntjTm456Z4n236rUA9vwHx+tjjggWX7rKK45OLrzOTmKT4KAxx+5sNBteT+Gy7u12UtGuvG5oNsdqiy8yYorlKbV37v8A36vIfdGm04pG31YxKJJqtsw6aZpQk5pMP7CLDJ6V4o+WmCTXK8OXuH/KY2znqKdoJI/6vUsNQzNll/Ysht0sGyIuXhqvLsOv1ZENYTJB9XOJmAg2eUo0jMFn4BQ5a/f/ALfJ3Y1Ri1buvIYP1/lnLuxnHZ3S1QTil3OaQ0HO7MotS1SNFOPV/wCAvG+LBQRhXTH0qw/12O/9UShmEvcc93NGNggsX3v7JsY1+bJA580y7qRE7pVwL3WYI9Q0WD+LPx+LMWHxiqpCEkvkoBg+KWsoDAfVgRtjcXBJu7rMULme6Y+Fgkws45ipOPkUCAP0XKU4fEVGcnu5eJ90xwlZL1IOP6UgHW8Vf3NwnYiwPHujDk4RWYXxxYRoOe7jBOeXVUYG8wUA3PzcUA/2p4nRR7Zc15OvDRpherkyiqOf+qx2x3YLsM1HJRCgvbQQwHuzhN6CwWvyp7Hcw6aQMn5sXYpMZT8XtwM2hSM83Ix8KasmyBGI+rJ4YyHFmpmQ5s2om3ZqRUUlR+an7yqzeJxWZcboAnX61Nyoh/QbkOCLmQ3+Hz1RZjDENaYEYCu3fL1Scj1ZE6iibwfmxhrmf5XFOAQQE0qlR7LHuzSwfzXrQgThPmhwDAz1zQ6+SyuNkhT/AF39AIBzL1WR7PhpYpaoNWGiQb2TrnxvAD3i9+JPev8Am5WUgymqTEaNkrq/M3IpDo/iyXLOJDxu4qISr+27jEfKJX82bnAe6Jo3Z+mpo/8AqlJAGB7qwrbIz3Tm76sHVbB5Pn/4WWzSvyCmsKcqVRYdotzuDslcgfNssYh5zqiBCxYRkphPZZ5Sf+iyTybzhq9qRRIRpirRBud2DEZO6EipWRjcWTnKWWKmClM+LhAP/KrI4iuC/FIGJPdiiAOqsdcFnHg37o5ZmskpglmqUgeWoS6HF2IeV8QVMiYXFkPL4sE2VzDMeLGZEDRdjDWHXCsAVXHsoDNOZxZTw1OMrSUNgIutRVKO2KzAJXUw+6yfgol+VYn6ebOQSeFCJnwJmqnpyiiwlx5vKT7pDOD7uXsoTlDYcMtlozZEc+LkPwj/ALqtsrfy3lVmmNXnfBQgR/L6UE8dmU8NlNgwjTm7x+xRzR/L2qKQ99z5udPk9eLNkPH7f5YuMFRJM8uP/LgZAyn+rjZPcZogQ5KMIlAzWN2I3GbRJnupMeRQ6YmPsLZGE3hudW9sKjlRnDf0mLFwE+KTIB6q1BU5vpS6+Go8Q5nNHH81noFtJRCCHrfmh5eTzD1XgTz/AAWXlTj+VhKCbP5o3AmCeyjBZxOdFi5pyVjg9PNibCPFlgqCEImSmzwYz5aCAY5g/c2dnHN/O41Q5LOFmwDPANDTLM+DN1TnnDSRgewqshmOEWN0Lsw0yGDxS4z5bZ4F6hsQm9GzY4HU07UHENIySOlewJ4iwBT6bGRjWM1wY2r1PgubApRiytQUWs68UMKw+K4mk5abbnh3YO+u4zZoT15qZmeS/qhUA1xd4T5o2SCXJY9EiuUS93UxPVScq4ppqa7io3KOOJmwwTHmx/60SSaebB7Xakg7qLimz0USRwc0hqH5uyYVnAPOKuAGgynqiGcXq5Rh92UKEWFgIQNUXAfIShAfETJ5qFiua5lsoA9XXuDYEDwe7io7WYyRkY/T+v3miJleTZMp/t4v2u3j8VlJLU4KIqQIRkKH7IbGabAEHAXW7GNwAH4NFZMSRf8AlY4BobO/qoFK55j+bEKASFKsB5OfBZsh4qLj9/vizUjDfC5uP+LFxVoEO5shbEfNQms55K3LkMnqKVBiHd6VgLNgCJmihIMTM0YMh4uDH5VVCl5aYwR7uWYcicOboWDm0/WKkeSUWdO5stORMlmkIcEtRSRwe79/tozPOAer84NpSdDwKUCQ63Hu53IcctIxPHHbxV28OKyyO66NhpzR0GoJNYYyWDEuTNTSQ6hT7CeMBYRoEsieJs4qLhNndIEFHBY91yiu5oPK+ilZRH6n+tCWWnENwI+LD9LyT/bupmfWhoZ5HbsDMktZcsfVZoEMzspj0TzmzEkes0AnH1FhPXbm6spmwoWzy4q4mAN9US3PHCqDnLLOKMnBXUYLJ8Vc2fdwLOBXImMxik3TxUxs4VDCes2E+Vd15xW7WnRippNkX3F/Mz/RJzDFMwrGLmy13RMeKyw63U8ywUDDVThIGZObv5Kh1Q0ciValJqMQGKMZk+ayc/4V6FDmaVygeqomYCtyG0S/BYV81aotAaYT6KCR5Q4PabHAJDA971Vo2IgiHdl2PBOT7sIMJ5D6zYROOKWE8UJ291aIYSWHmqZ4jMuenqzBOc836rrZIHtcAgaPirR+1M1XwW6Pngv6y8eKeCbJmweD+G6MFMPf8WMKeyZ/77qPA1vH+3BAeB5sb+tcqY1i/eSeGxsCZYGTOaOETk/q/uPkp+puT8v7qhE7NYeOLEljNwfl/NG4qUqAQUPjVQYAqWF9/wB/v4o8pyJe39/+3QnIQ9/v9lx7EzJZcToWXA4gSPurhrdhlYjfw9XGk+Zz9WNOQwzRhJZxw3EHJh8Uagz+1jCJ92P9Cn+ypoHB/RkVOEqxh4xxTPMC72CFcWy1NNH42srMpSaJn4spkUeVTEKE+qaOWPNxZMPqsOEJ4KrEW4MC+FJljO5se0nMJGtQL6JrlMTuXxdsBnBzWUViea8zCTwWUjBxcUMxckYbJejC6rpzLqgYTzSMa0AAqHdQNKNbsN5ea4XByiuhKo7JOeKIzgczXD+nm47WaUcEk5LO9ziiCZO72M2ASZumovMNXKII1R+iUyxMFZeHq+56szX22dUOSftqJmUuH9G4Cf5RCUrZ8kuIJnCsw1eKHHLHpZpFuAsfEVHEz5P0XLE4DJF0g8H57rzqPJX4JB+xXTRpP/Fnxt7VRxy823Rl3M/zYYwo+lNAHCBiiODGYhWR23rNHE2DR4QdSrdtYwTVgzmf9FkAhkpfrdDz4/no/QGMn5vkP3d1MClx2fm9n56kH2NipjUhfxUKbRxWT3J4uvgzVMjKWIa2AM2LmTN5U6wBwSxLBnI5E/7YoH1bKyXqj4qHbX06vAFP0B1UjJSHLwRQ5c/sJ7o+q4NAGPgoM+N7R3ZCSFEhk/f7zRQnqf7/AH8Unln8j+//AGpI+h/39/pcrhLguAUsyyf1owtQXh8OGuLMcKv4ss2cQX5xYKaSHqys+pSY6nBiwTOijBQRY/tpqFHsucnw3E1lQ2US00w1jxZDRh5rvGP9qI+6fEUTHXzWEJsO6vbuiML9UE1J4ryn7lK3e1ZX6qzBnjNbQrNhJkoMKCa5rGz8RZlN8c0xAgNVpjCVywBUE29NZzINlmQOjmwpGXqsaXwlVJhV1Xx54r0IpnnVcEyhf9AUJDg4rNJScKyfsLBJZvVyNIMjHddT9ajnD5pp1oEBy+S7c4OaNhDZaL0zVqBmtC4hhO7GRi46okiy4PFnZyWDivNQNGsrATJmLO0cErU18auBh/NecPu6GBjW6xnb4bjvjq4kn5xUzSZfqlBGdXiaHhZoMJnC0rMgdXZFWgg4lRMxyQZfVkpf+WWZjRlyUlGIJn8FdxTn8tjSWGIlnzrV31OYbesZqIZxkw/iqCGYR+hclUySSgCZEEco7pHGUjPHd0QuXKvjtquT8qszSUHB5lJZVTzytFEsGId9Hd5iIeWA/nxUo0sB4oGhh1Qk8vkb9P8AaCSnIe323XCZ5evJ+b6jKQjdN0kwTFlER6aL0uQZP5uWkYnKbmkm2z+LgKeZ1aQRM0yq6NECYf5ZjGWP+qgJamTkOBGHsib4reFZ82ZAGyGLKQNyYoD+sHBkzB/NRHFJUn/bpzjQv9o0YZJ9LxGWmT/Kj5fgqCyT3mx+arqaIYie5oeBaZp6OMbh+KTNZcx/FxTHX7NiSp8JddCKTGX7GPzRMWeGo/8AW7Z+6kcjxRvD/NzD3chQdBZAH5BpS/bSKU+xLyJndzg+6TYgMON3LJZxWwZiaisX4TUGZrlrDZJxZjWHGSoEpma8njjlfPlYRv8AdQGshLHcXLD7bDy9yST6ohLPRRImTqkmFHILFJhGRZt4O+7BFcc0cLMWGKGb9KHM5fVw0aZmSLg4VSDC81gDPhZEYUaf7WJJNhVddUboJ1WpFQmyrC4Ktk/0qpJjB8NnCBII3DZZw1VZ4Q5KAJ6+tlfDjKzuR8stwivDmVmyQz7BPrl+LInOZh6P5o2aT4sfBlZX7bFni8XW74N/m9vi55DH4p4Q2CpMHGPqvNJiMiTrdIxGLUP6WTAFDJnV6eYE891XtI7eWzwv+/zQJPGJP6p+iwwJg7kHnr43caBZhiPXj3ulCEYbHzWyLccDy90xEYx5rBwCJMf9u2EeSkzdU6LOSRUJ1Zrk5N9dUeJnmc3HufTdwu9dFgYGE/T7uUpzqYazMxqo/gU9SDxVKUD/AIhZiT5+KpCM9KXnGw87CBaxJ9RussvZxefHgFPSQSUjOp4WehGcTyWedVcqCk5cVhH9R80JJzMVlSBxWaIIWiBHKPypQMw/WwLrX76zwkO7D/Nc+cfIauJAYMU537fzYvi8qUBXjX8XIqR3FkQ4b0qSNufN4hVQJQOjmwyGczSRhjGuLmwbiLKAzmwjE02tv4uSMBvQ5oE2Kg4ksRiB7qsyCUMR+tASkuqEIGO2qM7oMV5mhyKs4Jb/ADbuSB22eYI67o39dmbImzsrInv+pE4K2BYfFmoFaYBrbE6ExUvB+ybPMOMQSakrA7oS/dnJ4jhQiRjv9yhGCSW38VkZL1mk8EO2nCZOLOcRUwhiH5uRGLQQ2lCcWGNZC/HewTIP46mmTKpZsZJkj2VZpFFj+KZRuAiP4oZAzeHjt7+LvTPb9NjOj9v1WAgxx2uzztXRN8XHjBf+2+m68vqu3Ruv/V/J/BfD4rg4sbiTmv5QIS9OvnddZAsMnqcvuyalgOQ+AU9UpPmoQOnDJ79V30Yfh1+KAhHi/wAU7I6dFUQImD+mxZ8hPL2WfssxR+aZM92k/VmzIT7m/wAV4juP6v0ZpLJB13ZkcrkBn2sNlD7BJ/Cy2P7TUzX7jOQvqqiWuclS2Dvl3PKnoh6xWciLz1QYIz1XAyY3SyYOV3QnRJnmlkFyFAQDE1CUdavixlTMTZIEJftZiNBgc7ro83dQE+OLkMWdnizEOHRctzRLKnlR0BOJ5vqkrPCK5BoUxg4KnJk2a5+6rZIWiMnO7iQjiw45XWEcxkrrjXNzxCndZBGPNzYiysTc8LFy033ZBNjnCjRL5oR+c1Jl3tm6RgpFs+7gD+K88VyQHupwbuFIAEVGp3ZJ6qfDFLOwuCt5jDNl7HDCmifpYE5OKnIbsA566UhwyLJ/WZ2vJMXJJWZAWCEKMZbsoZ8XKgyg/aoAI3JpNCCUnBdUaA5v5WgrmpyTwdWaCEWT9Ap6g4ftWxMAfB+ClAI4GfikgrsL+imCQg1+ti8Wac5fxUK8HBLH4riMO3t+KnLkern8Oq4/Zby9q3O+AuNNZq8HkzXDv8KofSYYsU5oMYWZr0kw9tAZZiEe38UUOXZ34gwXdwTglzFNUTR9wMVVGQzo35PLq/LZadBZmQ1YJDsj+7/aIiAZiD1+/iycwpJA+T+Luu5wBWF6Gd/yqefDDomQ/b1crPByfxSRwScUgCfHT+aClEEDx/NTwATufiqAnGRm+quDybEnmYooq/IfluXNODdYZTl7qk5F4sT0gyuS14sYvFFhlqlNm/WswxO2ppZ9VYcG7CCWfCFjQnuebHyHWVdfhdtzlB2OF0+Z9LIyfCVgFON7NDDppZhgYdhQjaMog+7GgIvZeRNsFMuY6GoY8uK4YnNJ3M+LBn5FVkoEPVgsRO6tENIPNygYju4uHVz0y+LM8dWI8lacHuqDc1A7UXFXWOmkxmqsmRJi7iUKIzgKIylXeVaaL+siKhdZ+KpWUwXB5f6WNWWqMwnTNPjTU4vX9q8X2VClGKca/wBMsdFWez+9YDYg4oNS8TQHNsHZbZ9nheZKmp/uP/elTgrZf3xf3Bf3RUY2M3/wr4LZHA6vBn6r5/qox0/qOCYXpf5Q0QrxSTd8WOn0sE+5Rwzc4s3d935q4nM3wplsEpasCiZv/jFSRlS4LGBcWcH9GXXl4M2S7Pw/FKFgMQ4s2ZCfxdiPVGwKMAAxnxYX/oq5mbGy5ZVg9CUUiFBjkLJQnukjFDQP+0GejyXmyDMeLPhh3WlrM522X4CcUQhkcPgsoAAQHWnFA6Kxg5m4grAE1drUmXD54uRG5msxcdxDnq8JjAX259V4Z/igZbPzdlmjhjxdDcixtOLpmpTBksIJ4ndalDRAjBfIFUMxiwOIrByXSNWeZs92E7sTYmTy/qnRguZzeKLFc5up3Uwlw5+ixWsNU86qzxZaJZuCjgoqiD2quW8Xj+uLuQ9N/wDavn/dxbWVSqXd9r7WfNIjkJNg/YqV2VRRKZoKMS/oRlCvRRDcx+t4RYfbQaVkzX+uQeIhLROKQ/ojExB3hYRYS5vuXTZWvYrEXLR8G7ETvNFCGeLgxvIYocFOkrIQ+hT/ACRowudBV/a7o0esEmgH6y5svVUChpk4uaJylmz8z4bugw45+qoLPFch+qugI8WYOIeLJB+XNCc04d1oWXVXL5KWZibNKgSdXdBIzhUy3bIWAd6Yx5+6SA6z7e6xUjPtUCYd0DLL5K8tBg6LgkNl991DGhZigkOWBu5SI/NgJdST6TNwgofJZOMR4ua7bOL7F1AgaOW7CkXEVdJwuAQfNH/4KCmJuBOT1XDmzcvNixYbFnGq4KeqgYTZlmuWGbteyxT81Es2T+phlPu71YVhzQNk3m5ElQE/qMavGq1/+bW8/wBDP0/1LGPCjYGv1BcJ5WNaHr9a5tkP7br+G/uvdiXqj8L+t+UH62CXdQFGBpa3BJmLWXZWXd/XgHcWZFKaiBMxUj4XJUoDCFeXbczFUOx2WPg/bJFZhpY72BTYM+aTZG+l8fr82CR/6XlAAvxZLNKF25IWK4TeR2emxdWybITF01crLWE2k0QIIjetnyWcc7xcmVTTLN0mbJgiUKaZCabOYO9WQnsiiAhynn+LpcO1bXDaYP5uSI8HD6LKb/5Y/qX6VzDRk682cEDTD8KbAYLTxl46ahGhneqRPeLiQ2sWbg783FLDSc/iqHu5eRxeALM/zVShj+kWP6BfIHHNgBxVxsuTlHqypWfNlho7ioZUB16scWMKIK+lB7XKLJlEdUcxuywTfKqqBONUk2RkVZPT1U//ACzn+sPAlTDTR9ijH4KVoY3xYz+P1sb+Li0c/VJeDkNWP9zd+/P6o8hcl5frf2v1RALurUeRRlGRljM0EGBARZBev6zm71HoGdkH6WCwHkWtDCW+7PDOwCnhg+RVBSDwYM2IhPf5omYijBJpnPl/QkHBWbNnd9zq5hN2JFk5rlZJdV7X5r84HGbn5XkiuXE7pMGHkqBxyu2xiUaWFB1uKR4a3LTyGDN0rhFLM2AMDRTKTcipRe7OIbFBxligcyWWLm91RWycxmiKMtrXVFHi6cx3cE3sPaLlJr5q714sNGXV2lF8CjiifNiyGmWLLU2W+FJ6gsHCbBBRPVQxSz/iySKUOpb1dqxdEqNOLAHm5pcXdMjpdkKZksn2pEQUnVZsVQx+b3iOrB4+7v8A/FPX9RSwTQsw7GhP7Wv6/OUIT0WLObIDBfyq6h9X4hP9o/GxCRYHouPp380sS7/zQYFYmjd8th4GPvEU/mv7wbserMTIQYMtyoYoHFfpbNzrXe6AkMTXAbdK6pGnW4lu5BrO98K5XMcdmVHVlY6gN4H/ANbhhjsPNQkc28mVCUBcEheWqigVmUjzXJMjTY+8WUDHxquNe3OtEGHNHVSXEPFkmGLM/wCCW6vNWqS5XADlLhazece00RXfHVE/Oyqhy+7lyNH7XdP7Hdf7lKKCCvmvwTZdR6ojIzRNUMJz5spjS5XcXvr1djATVurNE6pgxRzV6fNFLjay/oLvjijkUeNE/KiTKY81m2n1QICO6TY/VZHy35h/WxsEF+Nw8WcrGTOE6oMibk2R5KV+JNM8D5NQuviNUoDjJzcE+eNFfufi6BnMrH4vBHtf4sR8yWCoBDL1NM0fWGybw7yuhtaxrj/fu9bAS/u3GTk9H+azlvQg/wBuRZCUjEUmuZ4xm8IZp2MuM1bKXnU2YjH9IOVp61+KzLy9f8ud0dn/ACqaD03MCzIf/LnGjO/4p8QIa/5UlzjR9zNDuwDJ4jJXCwMmaZg/0q8mdbBnBGWx6Crlaj6pok2nTZ0L8rjiwFw7SWkhbwRlmwgJpzPC4B3TNzzGjNzT7V5jgnHSzlmS5snKAlxNTBJLH/lD5r9+r86P3xYZjrx/y8L/AB/y/Gd/+LIxtrcZ7rGFOWSDTVHnn8URNDzGqhNxJZfDbx+VD/3dUwnLQRO3792aO1MNuOjOpXrweGkY1snpQDeDmxqnPpKgEP4OWt7hUqN9LmP8srEYA39l5/qL0lumb8WKqgvBSTmKMEJNiXxSBihiY+qZYsJy5sBweio8Y/2pan5suxqhnNA1iY+a+G8ibzewYsJ/kVsv9CrZdk5bmuTEFgCv4oy0t2Xf9bAKRDMWIcDe3bwWVotkg5kXWejGwy1HEMcTZnTnuVi5M+V5U3vY8I6lrm+zOaLAIeCifyrE5vVhMoOo4p4z1o+wc43qy9Lxy+iwN/xZ5z+y4uj5KQEQf0T7azDKNmH9fdst87EOWe9Jv0S2Ll9r40+7jMfrYbjPzeP717f1f+2KNTDB+r4H1ZIFRJ/FZiY1CM1Ty/FUJv8ACl6FCkGnoojP0XDRG/yqTH4S+D62B/yuXH0XL/jUk/SsJo/FC6fVnNFXSh9WBJSMraXj9UqAWfQsDMP6yHauHTNid/lvk/Ne5+FuLk9tyf6tWg+9oEpHtfYe25P9H+kk7r2dm3HGAqXbDBjf/IUMPPYQJOaZbAMTkQaj5nJf3YqOsvdzbPUUw/o3tFTgP7XFHN3rh6+9Cl+9VLYPUrEIoDwXOrAyPxYh4isHJYFd6pgA+SkcCeKcip6qtMaok4Gz3Hyau34TVGZrvKyJnnqomGRcWHFcKREZkbMzN/4V0zvsrvfRSXNuVWwnYdI/qlXds2JXQGerOZR7s4korts3FQ3NkUTxYFJmKxxzeDdQaoGtnrZPVk5p2WcxNh5qzuvkrA3SY3UHBPdWFl3fZsr3VZhmyzhnq/KxG7EkZmoGRKGMSBQNGkNZubFklmjgQ3omLnpplYYsljLmrIQuEysVCN3K5uHEnzcWZocE/N8qJM2ZYh5p8SPdbKtK5fdkYuFDPurCY/NGGozcOSijF8iq3Ke7iLPFl2bgA0QiJsku8Q8U5pPVnkY8YsPkC5OP1RD4ElyJx84uW7lPPisBNTUnMdVly/V75+ijBBHmyNB4WiwrXaoZk+lZ9N7WaAw86hB51n/nWA/zuKc0wF1Zn0Y5plz5U58fSyP5KlyFzt/NI39r7q/FPgo2B++xmAP26vPV/YitbSRnCYzuSz+rzpO72hqpSzBTI2MbLxE0I2q82cZeaDf4qyqIGcrIyTm/OKoWA5WXmw5pLHFBC4MHNcDSzgmi5EO2mRMZsqh8E1AYfBR9LJ2PCpjdZ6uABxYjw8Wfys/BcDkpyIOxO8ZuTJ1TizqnJOGsvLd35hpbPCNhHY0Uhjwpy+rJqCzjZoxBZZ1xeAe8WQOaF4eq5MSeqmNk+LJHmpGeK5ss4stSbtrDsojsVR8lcQtfL27oadLsO1qhWSE0pIcVghaqOLL2raziqxNSXyVXuindkKx49CwEZHu4Sn6Wzzmvdinb5sRz7WJ5aJg5e7JyY3m5LCHF921RjEl91z0JvN5b8WcMtkwtDMVMFa6qUJRZdGqd95rCTfRWJgfuvyanCVOrLVkEqaxqycpmzzwoiMFJYhEmytse6u9h9rJubiag0ndVhD4rFMn2royfOz7MdVxtiiUsbuOUxYSy0CLKkoFYsuCi+lZNbkY4qXrddOamSsQ7mzk9V3Te84m+qQwbke65barQbpxu9od2CuLGYFiYVwgqMiObDAoIyUEOTEUxRPTdYuq/LVGDW7lmAw2FMFSsuMaV10Ud83fFXHmob2mkXvPd+Zq5Kuj7rO4bLk4ZoCiUdWOXW5eNYEGJsskJLkyfVg5VnQVbIYfbFYzosgVnxeRp6sNwdhfAx6qUDXOM0oNnOLGESE3ExTdaIq4WzuKpB2kunk/i50wjnunAhB7WZkg5xWYUZKso4WU/7dAc4sSlBiITU1jQTZQTZZ2Y0Wt6MSn4qFKGJxHvWRfkXAImcZLIrCdbqZAO5S7uMb0sYJKmGYLcLGHdEao80CtxiM0ZmT4sZynbFCVmMk7q1hKDRBrDmrhRPmjgjLxNmh7EvhvZSIx9FkO/8qB4lCy5XgX4sBGgYQVHOFw0Bxh5uliZThYMHO7GIRiFsdB62ZgB7XONRkmhMt41cwhRTWaXmLmCsLGrAxoxGTBYQSkLYW6u1kkHqrk92XSx4jFcsmZqqSPmn2a5uMWQsasyhDVDBk+KeDdlARFgdSyUImyyJmsPZYTlsBHiozLq8M64sZx92EyUXJ5gaMtYamyfZZMq/axFxOpv6iFhVkvZBntY3TwmxTCZpZSVnIzzYt8x1QMLfSwGOuqEufwuO48LFkQKJUY/VUs+GKZp5VEyTcDHV1GvNno4nU0XkiiCnHJxdsfO6kkzYI4ge7IeDR5c2yelbGIkN93P5Q92Ww8cbw2ZYRYes1WFXTWHgM2eQ7T1UpRzGbgpvoLnM2bLEBlnMZqMyZiYotjExPKkTNhEw3cTeBOI4paTukgkDBd2Ue5cc1SxoPCgo3hPvNlYDpqI3iZPCxkMnDtclnObCR4BponFCmRrM82FIDpmlPO2dXIjM5UNuohNlQecluprB9K4oNChsjJDyqjTlB3YS6eYoySCinRcaJOxbJAWcTRUPOu7JK+TD8UnMcEZpSMqN51mRll7qs2WwuZUWGFVA/hSf6V0PvZKIfu6TFIGW1M5nBmqNUEqvFE7J6smY/26FBSLHdFRJLlzLqxzdRcgsxcMOdUyAug2nNF0y342qzTCKzaGI3ZgA481xINzVDTN55z6vNz6uHChSWc1TJFsDt90ZF90TMycTzSIxmp0AjRTEdG1yVU6lRdJ87Nr7tWkarEuEeWIdX/j382br+zujcfxs/D7N5dzpv28Xv8At/xTk+9/ikwZe83/ANle37NP+k/mx5/d90QWXj/3f+J/3Y9/Sppy840z/oL/AOCUN/j/AIvLPyfxWWXN4fxYP418i+NWn86huTt5vFUBU7DEMgPH5ohPkymon2rEDAM5d/d3vGMvFCcfcopD9C1nVk53UYGGsNWk+nVpschLFijg1lYjxEpuyp/SoZBHIXIPgm4tH4pbLKyfC+tdz+G/+BuaZz6WE3x4XOw8+F0CPQshC6hpwGE925Lcv9Ca60cIbVymc1Kx8CqEjSeb2wpSSMhyblLNljZRHJDqhDwnzoCR2o6/j/FcVl8f4surE+qmMJQarOZTZMJRRGCms92PwxVgBzWGKtzRdL4LoG9Om0PldF9yjY+Yq4xe/wCS9O9iv2CyBMXv/Fk0vuwP1Sn8H/1Tkfx/3Tm+M0Df1FBtfk/igcv9/FB2nugOf26cb8r+ajJP5Whr89HY+tQ9fVvAP4Vnl+ldGCb70ZwFnAUzldFFUOJ/QkJzVJ/gruPR3ZSYfE7slzw36vnsXZ16/wB/0vl+t246DNFmLllkvAufl8C4v81m39Fnsgh+JoG0qSQK4IZPUr/6a9kvnZv5d858r+4qQmGfNMuihG+h0yf53/y7/wCbf/DsxgvIF8MfVj/h/pHip4T6v7Yu3Ney+J9lf+oWDP4l/wDO0/46pkpexf8AyNhofj63T8cl+U8Wv/fvJ+S4Z/NTkH5qOy83Mfr1A/mv7JuLSiak+JumF4cXjttwfNmeR5qcxlMebGwvlctJOawGDMpMlJn6K4aj0lQa/gsKcJmUsn/imWD608Svr/qg7T0FHv4D+KpM3ug+b7dB5vc3QhRqWWmfAK8bqZp8Vgmf1eIlP+ZVHH12aJdHNPtsn/Vm0Xups/LavwHdqctU/EqXl8FRZ+OnN91A/kvMWjA190WfyXco1mI+biR3K9KuMC6I3GrGUYMqwSOiYd2VMZaGNlTGlBJXf/0sPwPd9l9t9r5T7r/WDaNUL+a45l+6gl+iocK6B9XxqD/zRDC9Ys2y+rg7WCbE57U0Ew17r/72piD7aTgAYxNUwX1/2imTjGKQdxWUYRJUbAI3gsPX0Wbb2iqdb5Fy5j92MYHDSQ2YJrZn8TVf6DVQMvmy1T8ZqkQoLYXisk1f8tYDL0WEz+dZAj7FHgJ4EU3DuaY8VAV4K2L7zXhh4lq4ASc8WU6JzqKS2ZwKpcchG7nKZ+Wg4och1WRCB4zZng75ur/S+7+bFI5GJuJ1oybpcQaRCCmCrLqo6gdUL+CmEIXCSs5gBo7uUQUU1TQB8VydMhquDlgp/qVG6WTZuYWeIs+/oq7F2NF8/wDNcR1tV2UBwuk+i/8AkULRpHgvwsOy+FYtHekIG2XG6uVHrVR4/Nj/AJVD/E/oxS/8yqsIcYrAuhU6H5+yxhjpOW7tkRKzdPmlQP6asmB5uAh3OqEXLFzQTOC8OPBndh4OJqzXCJo5NUrJ5+czTUlOPAc+aQzg8WV5LE5A1DR9/buy02JCmu2jy9HprlC/FkZPgdgPsMVT5cUJ/Bc4hmtQVMZq2iUmOosCXco3el8K32AQrx0sDe3iyQ/p0NlHkoJkik6MUxuso7bqL+RSCJR7b+0tOt+f6R5gOWCkGyFTdYk7oGPFk0ANkqHJ9aks/jKaRLpp6oX9J474FaHcXAlfhcDEHdZjL0UEBrN2uBd+q5f2YH60Us3omiV77wZr3rHSX9Xi/N8f5vp+6YxKdZak+Y2KNIiKoOZe6WSSO64v1KR5+65/9rgdlSJ/JfLXk/pvJY87vtYeD7sfNkP56Fmv/WK56O8/V569iocP39Uf5Lf4bav/AJ1JUAemK978XRfKQ5CSdqH+Ut/3MV2rzKvSpVWmd2SIeEMhdcQdN0M9WxqhDMcY0gpmAouFE7w3IDEOixh20wzSpZXJmaZmXvSxgScOYsrmcH/blhRnVSzpcK2IDtRuFfLYwRGW7oGo6WIQx0UUl+KWqdqzpcqB4+y51Z4nbSB+hdF9K5sD0ULMue6SxwvhXxvqrzBgrg4qZVAsiZiSyWTSW4rhCHVfPf2xY/8Ay+3+voVgEc2Hr7vkozxiuQtImDPm8rH5qSKTMEfFwj+mhnzHTHNnF75uUAbBC9Y8hTNlRWdRL3YYlLxNBOdFX0/NkAf6dj8nqtzHiSaGQ/RYXEhRKtHhewfZQOoiGjNk9h5qZCPd5OBwdtyQDMTc0YdLbb5Ti+Q9TiwjKGx6ZOCbMPmGsShqXVeQXukY06bmuSSS2SHwqPR5KIwKZKAV5w4los4fFFRDlCr8QmKP6NXKhClaB6N1KT1mblZAv1JsrX6p5Ez4UAcQYGq5567HlLYIRmKkY55s3PiZ/o4VIX+soW8m+Eas6iXDNPNZejNirOfCzE9Qp+LEtadOLo7VhHsQLZgHzAZucgAWFnjubqphUxHNyCfg8UkDnitzeM3QEIgiKQBArViCxYIuLzNy0oshwKUsDzuRRJk/lXjgPld4PwrIFjnoqp2QOFk8LFzc8ZvlUItCHDXdiwydWOiAuBD4sQM5mXFXxko4MO7RnNx+nFg4cbs1BmN1uoGXzWzZTESKHmPBQjVjJZzNNhKE2JCqizPXxndmSY6rljzuiAENSWGViOGbhAH73YBmDjijiT9a/d12nHCzAyjY9WeD5kWWYw6jQXJZT6rOPQxSIF+JuUuXCu/d3Dx71Qh8BbNngg4rFFJ91YSfFWWWOwzNIZVHr1faOWxBCDSKghBs3Wdfjhd/KceF4oueVkII2cqbAHCEXNRjKQgovJDV08PkWGwkfKgAidbK9yRgzYJGjwsGWcZZqGRl4vC+WYoywH5sARJnVbjlwOSu0s8lSYEvMWTE9YRZUQE6PNZD4ljZlPKkcdLB+NBcvrd01wjhkWWI4oNFsz4pPBmX816IkAYsu2PzrjxAjE2U48T66u4P0Wqxn6S6SHqVJfciKDr3LRDzFBUbDwlWGjEutYQnDDqmSgsssfVcZW+1zgXkKAMUxiea3FIorNl4bo7CNEcUjSMVDhCcI7qIhH01VIgPks3iPNVDSkEwvJb2hacKZ6NEUBhmjDsrfgxQkkXA5KngCNbgMfU9WcgyMyYsFF8LJDs3jfdfGLoQjxeXwOr30lGjNQqieaMonExmahJ8FKEppmxyE7+KYg2VDolg71ceV2w2o6Gg3e0NsUyaGnGatKiHikZIp7oXEh3UIoManZZixo+VgpixODipeqqBZuM2W8PLrALDB5pGasRmuY3hUkoEJxhTeqZQTj1UOeDMAhZkVyb5qWgntipxM+YSi1JjtJcoQDljNnYbqM1I9+ohqzhym4yC/CoKBPBr1Q0mgAqIhMGlUOZb8WRAr8Fxzok5KguldKoGoGT+GsiYp5m4NwdS1xOM5dXPGfdWdMsrOQtYymwT+yZoxCPw/FjKYTjTTaUYzO7obyCXFRr6o6S9QRD/AJTBKHlw3rPCDgvBMsEICody4F1l9nL7rGjnioPwZ5rEQ9pswEHYd2bkdZ5Xlr5LSGxPc2GRziHFXcCHmkwEeVo+C+K4dbMdm2C7LZIgFh/gErIefqFM4zy4FVK5PLSokCe93H5p00TsB4e6G2/bTME6VmyBqXbY6FzBzvVWj3szW5GOY7pbJb1QZyiE+G9C6NaLFeaZmibNFq0lRNC6EOzZgR2GLiEuDgsEiOBniqJhaJbY2h5mYuK8fWbAz5wqE9MlfI04OvJWgp8tWNf9DmsTJZxx1c048irLHQjE2ZCoYiJsCIeYLsT0ChJA81PvtGrAiL1WAywINXBI41ZrCUsVBMjdcAFsmz7E805JmSmUKB55uBLzw2Tkc3Xbdct9WY9vNGGRrmmcTNmRKic0HbBl3dv2RYOGXDYciTsIxR5L5KgZU81IsXuiKL4RvalyogBdEpQBhz/5WoFQpmgDK82HBtw5vDke2LJJO0LPaZGWyhkBvY2AkY2lZ2MvPMXRjIwg5rTLDajNAmCUUFhlyjFUxxyy3yoiN/dAJzkRWSUdZkmkSIYJWTz2OVzBYgEfCUGCHBqw+Uc5Ml3j/c3IwQYhzRNDJsGY91ysMsZois+2tEidosUwVyJqvFBCDc/+WJnHMUnD9sVWTj6KHQMbGzrjwOGjkQGmYsWYQ6UnFlWUBmcUkKWZipjqQ56uREC+NUyetCmbBRsd2FJhypQuStW+J5YvcHEz5oXZxFiU0BZgH4oOBDjfVyrkbnj6rAIaDxXVIPNRxCCmH2Tcm+57ULGPdkLX9FRPkZsBwA7RqgIoabsjJ0TU5IcDVc3CGXVATx1Ob3A7LgRFO4DLGxuYbGZ4pPw4YmbkZiOEWahwGxGbFiI0DYpSSTngPF5cLD4WaQG/V5DLooTPJNIR8jSOTLJy2cTO7FVlHZuKU4EhwaUEKk/wuIe5NXcHNMHCw242pswzOe6QFIG7FcAMxzZS5NDzW9njCWnrzixis9usF8vPV8BPIUMiU7BL0xQrIBtqBBMuIuaAjnOCoclO2LySJxFwAnCbBxO6dXEg4UjGkjEtVmzj8VMMZT4qZj9c0JtvMxfaHFDoKYVag8hymRvqcA/i7BB983DOCRkN0wg9T8Xm+Egs1PBU7Oa7znCcv8WbmzsJPl1WhDuSEtZDXQFiSdjDbSkXGFpwxi93RFibYaVBlczJcEYHhuzxcd0ZdDmwcW6Zi9RCzH5swjESkw2JWqSUMTOMmJLgCbocmyEF7S9TvzHu45UxjdmscsS7pzUc1KfEObK+iEVZvREVGMofGKRmjHLiwKS8El5Hg6jBq0XHixo/xWZgcDFzSS7pr8OJIqBlmCfZTcBljPFJm+kTICdbvcyq4i1ma9eiXzdHFucVgt05h0rwRE3i5J25a0xl4bO4hedppEeDi/NC9hlZC7TiRXDgJzQKiNNNaRMa6SN8jNPQL3xWqQdGxdQNQ7s2SxieFgoPWcNx5PF/ikmeO0P1R5XywlzMby59WPCvCUOzoU2dLfmsiGVhdvniuMlKi13bmzvkcPzd50lLSY+9mf8AIWYQSYUOLIRCyummhjwUBF4LriM8LwwKhISk70jciEnysEYE4luvJPM1oYkxxcKOAOIscMoci5+A4mxbvxcSF+6uizDhsrWVpUNMoiucmI6pCAxOLh1O6yDEOlgBGW4uIqcPNDqGeaEDkMIa7WJcwZaUyjHPEsuRxvmhLg4MxZpWMG6fkItcNAkdrKkeIOKEBGpX63bM5FCh8kan/bH24QCxSgE3rEpKlhwGMXHGeUiFlMGXjdGMTYSQ/FTq5wThvZNFBEp4YGFKxwA4HFZASMYb+LIAy/J8e7PjKcnDZCJls4oS/gZskgBvG7Fz7RNWAkOmE8VAwh4PFKPP6DciTNEooYwJpFCZ/oarWQDRL+LgZFhf1qeBMf5cwqPaxOExZvZoMNh3a8tgF6TlFINw0lF4RJwTErCQHerEMwy/ZumMrpOqT96xWYyPY3DMIjmrEF8KAQ6RGaCHLt0Uii8hxcg8k8NjZQ5JqyUROhZbCFcM4fA0No9zi5EI92MPsoITevN2qD+PdcecGuciYN1Jw4OV2wOODe0j97aYSDpOqJZGMossRlWei9jSlPvIipdiySpwixvbZdNmiqxGHlSMW4nMUkh7GrD4Y88xQ+ScLjQw95o4CEYFsXLuGfqwAzdyZq5iOcaZmGMGqswOxxf+3IInRyWXHQdekY4wIquPi1s1QjgOE3SXlLDpQtiYkzQitkx4rI1tuJo3DiGiuWdRMevF0/tjq/AgOCshdRmHxcQj0KwmeRNG1rCRWA6WKsLIzvIVJRqR3RYPBbgC91e2S4MiyMcd93G5hgmmAjlzSIhKZCgDPG2kmIMYh1SJGA1fB8lyHvVMLIn5AqS787IJzxipk1qUf4KmKg6ZbkFDnVJwmR7oJMh6mcURaTU/uaKYTLUqCn03fp9lNjCfn4rhjeDd8KIn3I/M0k7LDDIaTcxpmS9F7EoI/wBL81EG90fmyCDbRzcshNlWJFOHouZsrPdQT8H6UVaDpM3s+47riDKJ0+GcZzSycnEMljWCjY3zpLpsCElLpNerlEYseVMxJ579UYY2dd/xVWXsC5jLBhi5ceJGqLDy2a+q84jnb7ojOfJM3B/YCe7klHAXAHlGxddRPKjBN7wxZmxG2saJ8GVgqrJgwPyU0RRwakET0LIbWczJ8XfDYRioWS0PF5QA02aSxlIZsCWScN0xDE8aqxExHNe7OqSEJE2c1Zzhqgc+tUxxGXKyMo0DiLC/8qZMjg5ph5HimYydnFEv6VT0LMNJmSxSQeuqSylkVFGH8vmnHKz2K6fGIlXkS8TqiSM7Myh1GaCY1Uah73krY9AstQTbpwtOYbETAZDjVgWE4dtkSw7MUSMiYwzHuohb85f+U0BxTUlIg0OrI5ZTRamDiO6J78iSz5+ycFQ6BC9Vw6XNGh4oI+pJhxZAJhGNTUxbYtRY6FwwlzIHRKmLKd1V575MbZssnteqgJIRLqhBIeH/AC4BqXGLh7naxga4SpJUA4+NWGFAVBAxutOLmxxxNnPq5KSlxL8WYUTJQMQxjqSkmP4WphHsLTjEiGeSkbFl+bhUg6Obk5Z8dXLMXQUPnI0MYuLI/X3cInk5rBFA7CvIaYGgSzMMKmVzQxalMwcSwa7IZkzVF6MRn5XWgQSBBZ4YXYZoQ9wQtSmg8UWSNdsZPd2Zu0/ismB+1RSTEwU5UqDgVIDmcNJkdpvi4Qwa3dJlNcUBmOhiikhGcobn0R5ZUGmgyZDx6pAnMRIfcXGBjlMB3FlLqEuqcVYYxFHBGaRlf5qsxyjzYWND7VBDOdlBc3kq1RIAbnE+7o4L4w+rO45+RXiA4xUCBkLRVlBjtVqNLLwKwPwYT038ycUgzPRFOTjCOYvNBRM3YxYcavSGXqgjXnFdNNnT9X//2gAMAwEAAgADAAAAEDblypf3WLkpa0OshS8z2caQ/wC9u+Fle8vuv101Fcvf/wCDTnZxxzzy2++wnDdvnvczVwuCj2kAi25gTjjDDHtBPLQrDDqGPZxn/Ceyy/hBFLbT7D+2KCC0Ft6Hd1qjDPQClpaTZLVTYpOz7l9a4z/E8gsmEv8AffQLiw8c5XSRzjggmrggvukos3tpsItjbWGVMUe1wTGCRnT0N+jW7S0zGsoy00FSgjs/7zcYsvvvpHvLLLGtp47xXf5mU96NNfREIsAnE+Xcpfpg9gjWI4DBsijQTACFUjXrsigjngMhusovovLpTi9j2Wb0hMhCj+HEkL8tR/DAaQxj5xVcTlyo2ael/cl1AjhjutOngnuglmc9x0sORCoQvalu0mzRd6sMnyyUDRlnGr2LK8BwXmijCMezmFqBIJfjMClvgp+oV7SZre/JxQLhLxRDS/ZnhlMy+St65u/9AmJQeQQns+lJSPYdxNOnSlhkHhsYovKu64h5w6+aOrPBT9HJFAjv7ZoAOZZqVya5M0xmtyUiSIkZTD7SJ+Nq1joc93aQzBFxcH7LCfOv84i7JauDjjFEbU7LdaCUQnj72Qk6ou+Tzh/yiWf904FtKhARhY2jecu8SAL/AIGyJ5+0NhqIBXMs4GTfkMhJeLf88xR0pDO+4NlnaTdM33j4fJihzlF/yM5B3hCtX3aV8kANsrgnewORcHJW3zwpy0EnlQKg8bqkzkgLIgmRz3XCXOdgPL2EA9ZkSrT0DQe0Te59rX2ipS11xjUE44VX50OFSh1+PZrY+cvTLseHi2h7ZCxbYgLKuaeoBaTAVQuUJfDS0yI+jKev2JBE6bkRWKILe/XUm7VDpOw8bIAzi/6f0X07saF7qaKF+HQ1dUA3A1F9V+XQDU5O4HAvRg/cQy8u3WoyrvnDAkZqUjkqR6wsJ71L8YR2ve/ysJYAG9T/AIjbOEQ6wVppkmt9xgPFs7peZ8EgEA4NrAgBh9MTPxhvC9b/AAtLKUsYppsTJoUEoNFBxmKxh3k0884fCXkLj+76clVTslX75JQdbie9NMCsEFlZlcPkrHm9pyqn7q4WRyp+eVDHJngVyUar5c2QezvYfKwDcTWbBF6Kyf6zEpWCh/W07JanNr/Km4cwMlWXqlM4NHnXvuIUz0igvkYNjcIbpQwWOU9ppDnG0jSst7+Wpp35oJY0VxGaNLjPM52OmDcmF+GAMmVz0guIB4ZeCN1ZPRcc91UCVH1jTY29RQU5pmbDLtkU3E4hOSZzZkHGIsEUNTEdr5oBnZ0X5TcfQFd4c7NdOeoHxsrt6CGZEB3fxXkGx5gF3DqLlCKmOWAQMwvoIU6PxIxpSDnuki5QAOXh7YdSe+ASVuKXFu/5S/1MqpbzSsPLS925iWtTqrQ3QyX8ooLMhYfVnmBHzbSVFsMw4gdjRYqzommIX7hFYOEk0oX2+/LeIiAICLKlFtAV+Dkp8G8fwbYXXtzCg2vXRESwIsqjHVLJFIjIcD+lbhmEFQyGCH9wAf5+5TYbSjDsxBuft/6JITyofGVp20hbImJLyNEXelwTx/8ARNAH0fFVwwW3/c8lW2wZQFfy6jgT1XOFOAQiSwIvE5Vv9cap2gwKnvgP25yekUa75zkQDguYH6l5YDweHZoZ77xgSXdmPWz/AKq2FFV8TJtSyF1nUe87bFzfG1YAWeGSYejYcDihEv4L6HgrumMdtJPKeYGcHF9WhCrInEJKPo1j5rxOf6FC+0nTHpVDDoTElMf8a3E4cg0UmicQteKuxHNTMg34RHqaxmMdH4OeyxYkr4V3hmoVLkD67aos059avKKCIo+ugL/KwBUQUjfQQJfHn7yz4CVNZ9ZZb+87w2hdQjtw6o4dTSbF8i5A5AG2ua8YYvP5fm+d1ETZM4AbgJPNkgzx9W130tM4uqYfxxvRf+PCxrS1LPbqRtGlN49a60uiCw2USK86OU2AiMSpW5JRV9TlJ+JL/wAbyxt3An/T2AgyAuplskPukftLrm0YTcVZM+SzS9p6tiNIMpklK7laU/8AaXyRld/mwvt/H4AaY21W3F3bAoJn+lFU9k1kLzMXV8Visc+zIJydY6O1m5f/AHHtPvVrBNN9zi3qBCIjJFptcg0splTfBuJN58RLzZcZlshFpBYBn/8A7K8zwtaQb+i+X7WvaokyQ+rYBjtlkiinn2qeUoe5NMQBM4bvzu75NJFv5RsfzLMal1f3x57b3Hkq/wCgaitFj9ph2IrTll0PFI3LmDlDmOfl9xKD5s7LNXOVXswpBRrI0Cs6IeW9wxhzWttN0PPEMzDaIJLxkipDYnW4sgqeElmbaKpLfjk0VNNZjoJupQoqlHP9Om/OsxWBTrjJdaY/4766MMSrigIDNe8HnylvnLwhFQSGKKA0Kp6EvGa8IzcxYB5THgzJZC//xAAiEQADAAMAAwEAAwEBAAAAAAABABEQITEgQVEwQGFxUNH/2gAIAQMBAT8Q6gMmCKjTUlAoSiP+fcyJQalEHFSUFqSa07QExH5T/hFKSRUdZhUFCRUhILqqQCSgo2kfhfwmJ/IukhAfSO4LHtB9PME5I1b8FwBv5w3J/lXWK19MkBLccbgTQwnATgaSUFIjWhsagpwR2MLiJEZUljU0hpjP2u27x6bg4HH1kYLWukl6QIwV66nTSgzAC4OsYgI7EiJGqhUIDaHhJIYgKAxuCP0+Jx6eeATxET4j6Tga7hQCTWF2kpJO0PiEeQt1IDaEAIwKDtBScL6SmlqQgM0xI+ICRieXoJwEtxd4J0hKEJRglAeJI7YIgCMNSXUY6R6QwNbC0FAj1AjcDSWIhI9tbWpIwdIKTiYOvF14gUpgIQa3B6gJY2JfEVJh21tssF1iIOnW86dTtJ3pp9oAdDJR2TpBakoSjRAI2U6QC69pzp1J29SzWAdTChHEmNwTpJJusR9I2UnB1kaSLtkQhraaSEcpSSEoyU3ttbMHbINJIQCUgBKGsT2mk6bSqUBNOiS9bDgDU4pQg6Sh94KMgp4gYBKUOk7R6IhqAI7BQT7aG4JQRNp/pKCkbQfSXgSCKEUkardJ5jREJKH21Cd4BT3gTAg+/ClFPgUNNrYj6SUFsDUofT7RglNMOLQlIToI3ShJRgih1LsEINDpgKIwSkl9JOkq1qE8aYAk0xAKcTAOFaneAMnTdIJr1rUJCUcfWCYgpSwB2/KG8cOAZgo75gAukBHTHwSoZUwgh6wJdmAnDT7QfA4jPAM1go7hW7TtJ6g+sROWzA9fSO4OA16xNCLUHST6TnRGsL4BJ4wJjMEIZk4CEnI62NRgFsbpJbgoRxI22hAqMnqcEUIQENlAw47J6xHGkl37agVKUDUM0ylMOgTaUF0zGsQJGLkgoCS1JQShIvXj7TpIl7gnp4bEFGCkZAlBhqN09QgpFwAmFI2gR6jHpjFBSWkhiMWNqGfWJPiC8NwMAPEoLEl41qClHNsQjmCYEbD9JNYiD1i6Zt5xZMJ+Gm0YCNBIqIKSaXeBxKcBpEJTCMEJRiJERgD6nXEBDdpS+sVKMgfrERDSJE0lukGOpZFHcveASgTpmxrSCNTASRJfUkDACA6msFDspwJxRRGMpFOjEJCGl2XftqC1GAlJQ6TxJJDWoJ8OvTbgCnJDMcJB6HZeJbQgMTJgRgbYUoCCdonMYwpAPUEChQkMSZbabeHMxxoo+0CH4MjW+QO8VHm2UGczIgk6QKxghGd8a1udtLW4Q0YuRHYbDI1BFA+81qQCkEiJOKiRLoIIjUICWtTtiNBCc1BoY9MwPZAqR4TAHnGMwBgorSx4xmkIjbGIrBRMbLChovWIAQGOwknFdYVqHme4JBhCS9OiLb+V87gnAhO2Na3FagOmUAEMKHcVCC6SzJDMJHTGYjG/UABXRahGYmJm+V8qcIJLtOIL4XVaBuALXlOi1JKKDDm7zcHeCUvcRBBp1ATSAwBi+VxTC7/Ag5hPRt19POIkV4iCGBJaeYiBSQ0Y3NJvAtQxqE4vgJP7aAiL6a9oANa1vkHQe0dkdRwtxBwcDBVyfl0bQOJK6RZM3EDGOyddNpMJDHjMVGKShJzEZKSSBRTW5haSJitamBoaHT/ityOoaCSxjMVmIzOvDb1q0GAbKTtOPbSWMhZgEqo7k1ArCBAzw239j51lxBIwJNdFIAMDEqRECo4EgCV6i3IxGeQYxglSXbbAzx34TyjGJa1uLiMA6QQeoAIhJ9iNPUq6jRQzA9Ck6JG9oGZ4zHC9YgJxaA9oo6ZMVrWteoykoongchhToM2JJCFHZooNe59VAuBFEYO0QhgceE/4jXUHrxIFPkI1qUoMQCDtL/jyhDElHl0ht/r6Z9YDAiRogAiEeM2UeQQXbbCZP/EaS1px/sg4FJTs/wBkgTzFqAxISxjMhAjpKS7YU9vSjCEShxmSYRCwnvvwAbTT3JLLKBOYR2Z+MsMsMJEoAcycyRfAUzE1kBiQ9YD+GA/Cta1vlWta1GJiMDAwMDAwMDDDAwy0/Nfw4evOtDQ0NDQ0NDQ0NwuFag4TiFOMMMMMMMMMNyVrcK1uFa1rWlrS0pIGm/zPV6551prf4N8Afjw1mDGnTQ1rWoJbhWtaWtLS04Vpa1uTTBhpoaGhv4UJAdYZib0gkoh2bSFKNMXEbZjTRkIZQGa0wk28AL20kkk8tJNQWumFa2NwrKoVtGXxThtJFpeobkYrcVCCDQURMCCGjAvjFaTSS3wBLsk4DvxH41DfTaSV2ktYUnAxM829ZMCOgnWKgpP5FHjUMY1Bd+Vbm3x06wCktLs7xGJIYAbnqAyIaZQkTqB5DIZE4KT57Zgk1xhDczx74f/EACcRAQEBAQEAAwACAgIDAAMAAAEAESExEEFRIGFxMIGxoUDBUNHw/9oACAECAQE/EDBm32LrduXguGlx37l5r5Ed2Cml9xe5hbSG8f8A8U2WRZyBkrE0g9SQQOsYJNT1YHs+4R7bcVZQNLfigrn89tt+G2/6N/8AURu2MET8Ac7DGMatQWgS2E4RW/S1eWGbfQxk21lUY0/nlkfw2234a/A/9dQ3TyAnJ+yB3CzsZ02CQDsnqPM+FwXqMsmR/ucolI/VqYvgg8ywn1P4KBrY2O/KLm3+Jfgf543/AFb/ACTTvwdJ3eXbDJLOfgGE5DBa+PRmAT6jvFu9LN7s9aQ57elkj5G0Y42adduOPxg+TetuQ3ggLRkmsIaMC2pe4uXUF6WkJsCNP8c/0AhEkhZ+wAzNxsskL8RozjwkbCYLQctjh77JWQ+nwn2PW6PbZnYX7LIn9hp2BOWYcb01cYa5AfJTbiftrAiAaQjJh6v+lwY42F1sPBYPucwh35Hf9G+l6ZZnLFy6gFg+4Rkukt5B2f7mp278hIiCeo9LfpJwYxAn7pQ2M4clwjjYd1G5h8hxfJsPr43Ww5IOyOloTzatjLbASRhXdmPGQ75LKE2Z1jk+IfUBNttt/hnWENfBx2MyMYOTa9E7bt0sxW3Y95HUiMLUI8hzbrUoGXBzbXm7ewi/BtBPAz52PUvplrkMOWu7FG/CZ7ayO8jBcdJXLvkuly5HtmoA63XbQ4ScbdmwXFtlvf4eoabFh9QmNS6csPLB/d9V5Zn2O8seJ/ks621pOpye39nkCaefCAh+5TW1AvWOY3xflaHb6Eh9kYYYYQpwYhxs7bGjP4xwk+y+xnTJ/i5bMVLhhGOqkmMryU9iZfYW7Z8ezLkgumNSJ9wd5BvYfBOQCyTY8RrsNWByTDWH2l+sHP1B4tdMvyy5bNe2oQH91w5GRLei9ZYQm5aOCHMi8vDIAYeWuOznJJyQAzsOIvYdsxy/Fsx5NuQHk77LeEX7hF+mF9QDBsGUHLHdZBhIbBl4h2OtqcuGMM+lsYT2MTY6HLdMZAdnrsQe6RT1CxaGNnyAMuwQN3Cm4Ff4h5chkASOtjhC+Epde3IlvU+0jdZychfuB9Rr2MHJ1Phxa+o3PIb1k5N7Ncd2IfqXsGSnCX17J4MeWoBsurMd+DPh2PT38IwhE5BsN5ZxtgZBfbMRgaWwfsd0dLBps3keaSOr2DnwUvbx34MFtYLYc+IPD0k+zPpcl43Ib34P4sfq6HbLxcEfmyfkF9+AGdhQlXmQi39QXT7N+ySRA2OrOWTDAg/JCUGELXPgPdiWlhO3VlCdXYvPj0xjLPphrGoFptMg1yefGMYIa99n2IXGAGkDkzhuO5Gy3BvDkP2sl+shwszsc4TJuw0Pj05YQTy4umzmXkLcYI9mRktx9TJJFEEMtUoOXD9wj2OuMNlBELhDVH7uGI9kuXts6nZQepVxfqfAgJJasYiEl+Nodsw59yLkeDffOpO5DHJ5HS0GHwX2H9tgkDL6Ykup3CjIBaShkdWFhJjYPpkCEfLu5mN60g1+Iw7LXkmuQYfH6XZIZJwj2428xuO3B5FzSyeX3mEeFh0jD2UvfuyY+T9IItvS4dscXqQk9WzWWD+WYE8YTxPI9Z/UA9vMl7smkTH7gy3PLd7ZiJCZIEEGE4R2E/tOHUuyGysng57HovJdQfUAeWx5AT5H5HfIJmSehaTGDNGXoOXaEn1YTzH2YHYHO/A3J17MmQY7P6L0JXqIG1vS06Z720F/YuzkHi2PuEHjfU+bAesu8gNtR7koLUk11keyr1tUmQfC9+DPGCGkD7HBkR7/AMQx9W9Pi62Y33ALIMLEcQNYtknSfy5cCAcNZqA8mniAGfDwZIZSw1h6LPqCOrPr4M5K5Op3y0OWvw+RrZ9SzjALIY+1umTwxnhaNRnRYL20J4aQ9uiSOE+SeBsHfSwN3pg+stfRPuRiLT2X8ljApBDLT1KJyx3J4xg3C94tolvol3L/ABn3Qg2hInRjXSPVZzhKfWI6WQizOXsnpads3t15btj6lZHUKy/bZzJGcuYEed9sekB8kPbpbB4g17bhGNJn+8fVHF7ONmWfktw7aoH3OXkvhPhwclG/A8bI9ywsj1hZrZy79Xtt5ZOsHZEB2xMfU5+4sZ9xX7ujLZy08WvFlDI++weFg+WfWOfCy2lkhkH1AeSCWIMMiJhfQl/gIc78BuPcnBa+WHthB7DD0hfA4d+FQeoV6PscaXl0fGbI5z4OLZBmHeFqAJZwg7lgFx8ujFgFg2Hf9OFlny6tXbPkz7sNzxeOEC9sfds5YWE5A+XkiY+0Lr8puRtnhEnbd9hwk21ixOfaCWax8kkSFsg6liOYe/EuQw78E9+Fst+N/kk788sDy2223sv8NvFENDWF1Z9mDnYB0sPGE+2E8hXvxE8bH2uPh+yB/IGF4y2gbJrZJGY3bTxhZ0lGZb8bNnz3/SxIImdLbGyyyyyT6+Ig5IzltbyEy0N6Xq5ZZ8B8DHNurt+cY39zpJU4S/pNK/IfyQeyvt9MjOfGZA+c+Ntt/kDS22yS78AvDvwNtxFnxpmxDT4Dpbq/GZnZzNg8ZXhLOy5sBs7IMSBgy67Y/kwLC5ftsWC/ow52A4R+oAYS5dbLUi3PhLPjS5YWFlljdj42xAcXbu/duxgMx2AnLWcTLOYMEZWQ+SBcO22289nLD2W4clXc01LfhMR+EnzluewiWrdPiYYS6DyOq+0wePkyyz+KQd/Uub6kHrm2D4MfjQRlkgxPY/sh22dIXT8zkjba2vw0/Ik5G9nG3UhmHq2XB2Ftcnc2Y9SJoW3y6SPICLygjqHzLEJ5du3ZxebOQ6Tt27CxxiWcu36O+2bZZJyRIzkfBicYfkXLLYts2xu/wHLnkL6sBracsq22LheeRxlv5C7BtiTjyH2XD0i579Rr2w+7JFp8Y2LFiyyyyyyz+HZZFj+7D+ARZP4n4IRsYm3WJzJIdbwG95btgn2WnlowlLsF5C91ATbPUQEhfCjDlpB3l2m4IHMbS4QPeloM6ML8NWrXw23LVra2tratfl5+IrbfjW1tfih0NZ5wZOGmSB+ynutol+EOjfj2fDBdya7IZZ8ZBPLQwrqRDCnt7fuEsk75BQ2DyDDD4Tfkx8Mycwnbs+33D2PWfJktHyOt42GXZLqatodvM/eS5MGMbkwkPbvl5TsqokH6JS6aSAF/B5IJdZM8+GvuQ8v7kwfDizmfhYy6TliRt8SO7OfI3Oz/ABZ8/wCJez8fcez58O3QkxI+CgTth5/8XPDkf8h/+5mXJTEHBKfyx9GdX2/ZCTs/WfGfOXqAcluyG2NssEt1nA1lFg+4d8gxFuEVTM+By0HbFixY/gFNEfN/oF5/IA6Fv5ubDbrc+ZH3f0R+E/hYl/EE8JT0vE+VerPhLNkhym45CDpDt9T8QLF5mIicW9W2WWWWWWWWWWWWWWWWToTEH2xssbGxssstfxDLLLP5CdtbW1tbX7a+D+z4N/ErDLvth+WN8mN2x+2f6Uz/AE6AHyj8Y2NjY2rVq1alWNq3/LrP87VuXbtzBWrXwatTm3C/246ExYsfwoIZtmGz5HPyU/Ln5b/V/wAW/wBX/Fv9Xbt27a3YRa3bt27Lf5W/3b/c/wBr7rubf5X+Vv8Ad/lf5X+Vj9lvytn9fDn5bba2t27/AB5f2W/qEsSx2A3DSPg5cy1atWpZr+yw+m3/ADO/sj+xECQsLkoWF/Vy58LYsKwbB/iyfaY3+AxHW/GLf4HVu/CLiyjrLZ1um8/r7n4OXcHMk0Ox3i2PwYnjn+L2mznW1OvfiEPUi1tbO5tvxvNhBYScJA/Eup9SD+5qhxuCPZy9j9e2T3yRQ7olHHLF/E+Cw8vxxWbZOwGJDHCPQzXOE4k6T77f2XIB+yVaWbhl9YyI4gTTitCbbHJGdnnryFwX/wCSM77Jy2Ak0TZx1YW4XbrZLIs/MHJe9lJYeWD2MLck9lvW9y9bAfLMOwbyY2MlZMB8nPl1UniwP8Rj2U8jUCnGF5I921TtncYO2uyEj1lrbWSN7/3ItWv5Me8uXPsr2A/Z4N7Dv9xAR5cSf5hoB0sw85PBP/EA0ygRK9cnrxZcX/nyxTWSeP8A3de+yjya+XILG/c7DhaXCPIVcbgxj2H0g92ScmIcnTcyC8OTxt0bpcs3yE+Wl7e9tH1A+2FuRroyBOe2MjekHOwMXW4vL1rx9xOVrJlOBhhv1HrXp5/f/MH05/1LQr98/ZBiDC+7E/8A8f8AiA9PYR6xuo9IcDX/ADCcL/i8S5/mFwYY/wDVyA7/AOJIKutSEYcsHsgXr2xGXeWBgxYXNZd5Dz2BAm3fUyHfOXXxtw7EaGx6yH5FMmHPU/YvsPYNey2dCcEt5GmM/i1D2/X3K5uR3t7yDDl//8QAKRABAAICAgIBBAMBAQEBAQAAAREAITFBUWFxgZGhscHR8OEQ8SAwQP/aAAgBAQABPxAJhBqS/W/UuG62EROuKGEYxLklFAuOEsspKEln2r8Zh7+6QtnzK+pR6CackPFBWMDJJj8UgPKSfmgGAScZ4G6oWDgPn3WYCRHC+P8AL3gWUiNTzvNxg9AUkZMNI9VSNLO6N9UshBGdDjH5zVDJirP0dNwozGTJNnJOaTsz64ooLAo0rrB8sBSR7E0XEg9LY/8AuLFix/8AUWLFj/6ix/0/+IsWLFixYsWLH/Mf8ix/8T/8T/yP+RY/6/8AIsf/AKRYsf8AxE2LFj/6mzVD2M5uhRYONVobBfC5TGMil0dUpDTAot+H6sUxLgzx6ogok4OQ7qpUcIkxQ1ghwHP+cxYUUBDgerByKSJGpc6/pdch3oTzZGQgzmJ7rnacAz8WYTHCBFx/KohJCVyY8QV4SZaWI9TRMJOWCmCDIUQ0BwFwPVioLLBIagCAixZX3WWHcGYLjmBgZPxw8UiNpIL6mnr5lFEHzRiEVNjZnI4DZRwVFHFDny9lRPRWiw4fLmO4/wCR/wDMWLFix/yLH/IsWLH/ANn/AMH/ACLFj/r/APjP/YsWLH/IsWLH/Isf/Mf9ix/9T/8AU2T/ALJ/xpXVRoySk4HVBEgIiwqADCfmK1CFAj7Ga/AHYwp/PqtRhM5wWSEnePRizPMnKBoKiDKyn5q1BJnfPiyYcgERlqKkQ4MkhTpn5+WsMkoCDK48cOgHl8NTPQyLJ5UrUKAxPR4xYkINC4j1UYeRCA+tDH2jj4sNEI8IrLk8d1nwSJH0PXNyKHCqznnF2PePLPLj7UMcmQBT2uJ8WXS5B/6rGAEuSHcdeq/DyRShyHWO6ElAWMpILh2Ubw7EFOVwQ+tlGSCmokfyN8jQakhBL4/7H/IsWLFj/wCIsf8AYsWLFhsf/E2f+v8Azn/7ix/2LFCxY/62f+TZ/wDuLH/Y/wCx/wAixYsWP+RYsWD/AKlj/wCJrh7JzQBJRI8WQOPGBmfxXiFEZctjZngP4/mziLQkqJQI+gYLMoB5IGf21gNQYnP0MfNlYKLGCMTE3UYGwHUNbIepSDZQZE/q+6UAijkuN2I1GQwRZ5BJZg9WO9uU7LEFAfdZkk4masAIIWYhqTAwjMO/VjyKYdfMfmowTizPZzcIIFblGGPHuqE3Sohf1oaUYFiPtqzFF3jysqSkgEJ0jzixyXYwjg6r4h0BQ0E51/NdGUIyJ5DhGBd1jVIyIx2wJfapwjA5HDmJmjoeEVoRlvdj/wCosWLFixYsWLFilRYqWP8ApFixQsWP/iLFixYsWLH/ABs2bP8A8RY/+V/7x/8AEf8AEmisWP8A4n/4mzZs2bJZP+SWbN3CUYmI/uroPBe2tQCRAZx3SUo0C6sGkOw0nu4sw1O6x0kDBtzGZoaMQpwR3YUIomJzPTYIqkgSpjRwNHmPDZCzEJwKw0gmXLqCmCARKjxx4pmSD/6+1ZtFBOZ8TGPnFbiQmiJk7g37qsJA4/vFfmzoRj3eFypOahhRmIcoWAck6n9bMNGmGjzSkgyRTOpnqwYQzyJT5sWKKD/C7xLMs4gcFULBUoyj2eakNjJlF5qRMSCHDqzvH52l6qRSAWRRrHP+0mgZZAw/7WyjbRSMx8ifSWOa8cZ5P49V6hc0HE2EIPEP/wAxY/8AksFj/s/8f+xUsf8ACK2LFCx/9ASxU/7H/I/+4/7H/wDRNlubn/4TiDOy7nb9xq5EBMVAZqWpSi5TmtDCCgz6m5oOIFY+agJSLiAR90ECDEnMc1qEFmTfmlJhchOpP4qlu+SSvdBJZyZvafu1GcAqM/KpYkZbo4Wo2pSIqNal80hapEijz80cVZI3RmaoLZqZH3FWFISWAEvv3T5Vica+lVhAeRsyR5oZmdeoimCRBzemrkQCADbitogRfdq8BWGgbGMngAHVwMGGIfKxAGOmK04VdgGa+eYGo+KmCUeTL/YoO2RzB8lWzYoPos8vBlsTmPFawkJNSEfigthOcA58vg8UWCBAqX5eaiQASqwBRlmKAciSfZ/9zZsidpAXDD97P/E//Ef8n/mLFxSLFSh/8RViz/1//CLFixYsf9ix/wAj/wDJP/uP+P8A8R/yLFgGEJ4A4aiHsPwsLLU1wvixQ2CoBfipEDsh14s2CGoAXqsmmmYMR/lCQ4AiXOabGZBtTjHVM9AnHA6q6qAHMf5Rc3GCTDMfWjMLgy5+aPGwgZQeeaBTiwxDQYUW2mIuqDpZms00RKbxDm4cySEQoxCPxWXW4FjxJQCZcOnz1RsHHh4LxRllDEuU4gP3cJHPcAhj7lghmAgbfJQs5AGWPpXljTRSP8rmdAqYnvxVNImBg61ObBCPQQAu/wC+a38aoMUiCCGI944ihERUmCfNOL7YOKD85pCuiIRXTzSelEwD8I9Mx83gZErFZUHCwITB2Oawz8yEh32BFXJpPIwEQCiAmkmwlJJMpNVtJAFyLwcvNhsuJ0ung6+tj/kbAhikxOcOzimI26YSVnBLz1RkHv8A5Nn/AJNl/wCjEChJxTtnP/Bir4oxRmp/yP8AsWP+tj/kWLFj/wCZ/wCnyQsCosf/AJxY/wCNj/kWLFixYsf8RY/+cWysOsNR7swAESmZ7qPyEjnPqmZCIAElpoZ2YNHVwAJRQHLxdcQMOxkVYQ6yBJfqswGREfqsbY5TmuKHJFbichCg6ffGLIOLMsfHqhiMMmH0TmtMNwhnpiiHyCsvzQFd2MP7NUKINDQOc2CEsyJO/NHBknf4mgjzGwerBAAZflUSHgLBkzmfNCDPBsnjmlFlnC8BWQF3GCiAE24PfxYwZl0SWYyjKbeVbOpscOfHNgrbZjthn9VHZBG5NiMRwGReDP5pE87C6Y/ma2cGblCD3VS2ogH6+9zdwAEYd/JYjILRZxDxr5s2ZCB07fNTFEE4xxmxHjFMJwkz4uFqrN0PCgElEgnPgv5V+sDZZOFQzmgdJLqmRAjmpPAQMW2R5H+tRABtWCt2IyTKWDBn3iM0OXNEkJyJziCah05TnTZ5fNixd/Jk/HdFqMokT/kf8iGRexDLnqKg9DU+Qlg99XBYQNBGUecXtJm8MYk/6UKge9hIbHqy4WywZ0wdz+K/6gkOeeGmZ3kwHEJiWzJd8FJgnbvHj/6dWP8Akf8AzHGTEqc2KoILl15phd4K8/w3etJQPhmmidAb6OCMsmKn8pnl6DpNxr/kf/hH/IsWP+IsWLH/AMzZ/wDlr0kGI83aV2TmuQEzk901DsPjvzTABjtdNgoYGMH3sjbNsxB5pWloSTL5ipiNQYENGXIIHOP7u4kJgmM0pRAKZGeK5bKESGH+93CUyRHJmhyBdmZmqxas3+1FRLsODQWJJMlePxXhkJja9xUIiQHZitkwMzs81GTEqWI/sU7SSyGjXNY4kdwH95uIks4TR4Ki5M+nmkKmT4iqR4nUuLBYEZIV+OGqdDmlp17bORZwLBemukTIVFnVaJIekn/tT2ikwP8AH+0eTAMjP9Q1bnKwzGOfg4sOIjRx5qYaAiyTgeqsLzMyxPX95s0hZwSE+qEQFLRlzP0ub4QWiH5oQJKhMB3FRib3AA7TlrdllRGZne7FPE8UspLSuMyc+KwSQAkiRUg5HOLlfmYBgSXAPjeKL2mGjIORDONVUYKhkQOQxzi+bPKKE0CTgKB9Kd8bEmAJywxYgYFYMAS4leJrB2QRnIw1zliKygxg53UaGg2NwhCODzQVQCJTlHTlnqQ6oxBgQKEEkLgnPfFasdGUHMtfEUB44R2THbRwGlEiUdSBAAyYPzT9xJOCaY0WNB6ZimCV+ZuRSawSzGNeCvdHuCJ0zn5auDXLKG9bisQLPaTonzmbCI8lB9yMzjdggqDTgl67Zzu5wdLkbP8A8II83muDehDuqTL8t2TZms/CW6AlsKSqLAGnwzmnTJovh8/KrPqqkFw3+BWSCbBIWzOnOfF0fmEcphjy+jWnx4p7VbnuhhLEiEDKgw14xYanTp6geZIzp8WcuHMQw/8AIkFBdS7s1QJXFGQf/qatmzZ/5Nn/APKLFWiRh7SDZqAQ81b82cO7wSjAVUDjDysYBPeagFABU5erBDISZJqkiFjn1fExZsZNQJYmLBmBCB3niuojAgzEWZ59buqwlAw9J8VMSAy/9rE9FiE/WLKQPZulwR+i5IBdpjrzQikczl5pCGIwGh/2pXghJhP619B0YwcUlMhiZz8qyXIiYXJuzwAOUhUEJk05+adzbORHVZMhM5z63xWUS9LWOYrzhYyxEDVwEWZwM0cGayIHmmCOEiYjWKBIGWJr4591Z+CzKc1oVEGFD92c4EBcwpoMgyEyvmoUSYyw9hzY+YMCC7WxR8hhu3MZJCo+CuVhBIkvD1SSlwU5tD1v4s4IpaUTDkVzjGafQJqyPcVcfTHGU6+KhgNIiJ/GpuXDWDmDg8+K2TEhsMRvxunsHEUzEM9YmrZJwZ5Y1+6FCJH09sQM4bsLIYQrExEFCSMiqGGZTmxv3IlyUlGdzPq5iZA0sm54omThDCgDZ29refIcxMRppRsoEiSp6XFI/CCoE68cwwzZjfjMEePiivCpkKR0uXWqx1imWOup+NWYoNyMMNM90GRiFD2x/cVPWo7L7eCiguSjfne6EeWDBPPn5oOCIhDRwOFinyKAECWJ7ipoIHOaAVI5HunKfEma9QjMQD31YloY0K+/mytSJsv8TvVYCJJKE3HimasmL545SuWIMfhT03dHVDUue3VS4nWQxwoc8JJrzc0Hh6Bnwnv6N1BFMKT5RZTE4kMowA0smBd2UbD3eAOqKuYGZH+7ouNiKxOGevzYrcnSKYGhjuySuRlpNlBKxMDHQ5cUeLSBwjVORlFjHdTAP2sWP+RY/wD4p/4+XsWYiJHfqy1hd782aIAijCAPZMViE+IxNKdUMCRRMSA8d0CFiZfD6rEk4S2UqER55rCQgiN+VQYs0u/irMEMjmwCAHXDVRQDCYuIe7AfenGJmVhzmocwsBQuMtOShNOY+aHfCAfM1QzRZt1ueI6qgBmKgReeDDQFu60FMkEOMbOqhkkmZ/Nd3KkdVKpxM9m6ouIlASDVJ5MDH3siJOBnfVGEJyOaIUc1Yf5KvgMkBnuAp0JNSHnEPo13TSIU3C3jO6afgqK+qDKBBInhs4fQ5eJ4sg2SFkPXhpsM8YGXn+8U9ZJnn2UVAogkwmMf7YmyptYz9nxNFxuQOMv2rzcjrdIYpA2eYKkcA3IAHGI8vDUcJDxHkoRZr9tMFT2ZFEyVe6KgwgY+PdmRg5uUuvtTqFsuIankmN+7P9IyaY4+1DzSaQdaF5rjywRMr7ocAoLL4D/eaYUUF0AOYfuvzcRpo88zcrO/bjUxvnVch5SJWOJHbVhhCwCDHR+5qpHEyl14+azkOZyUe+25aiArG4nefPNn4wzCS7G5uWBCpcYLPQ6rIozCT8mwH0RuMJWVdNnHKBmzj580W9JNGE9NhK2s5PMzTUks+T35SpyLZEr1qiw7MpA9B8RNI7iYZnM6lnNDSDAosy+dUYKBmWw/OPNHsZg0CgXYngpvEzgykoDwK5oYPG7Xz3YMIY6n80sVGDRfaljGEZWCW99Ez5vIFhwGK9YSRJj3FWEsKIUHd87QMTE+zul4LYAklEGNrx5sG4c9D56nuqoeIwPCDb+L92iPtRYED0tkdNVpq7rYsWLFj/6n/wDFi4gPoM/ujEBVy9VgAOG6yImOO2x0UncV0AljU5CxWiYy9VgwwGKSgHipqNMEQrxZyQDZBFVBDdOI3VRsGR/hc5MeNUHMAwupsQIXjeBrBiHMYrnEz6BQ1IjEOT3VcYIPWC9pUkbMooNjrm70Ycnqr2EklmXxSAybk1V2DjMuTqpATDJ0UiUQ85msjRkI25qgbE35rDBWRHRcaFMmeS4JXazPxU4QUR/Pqw4YYec8NzIkHMp4sdE4Gh3MfTVCJIyAGDuaUAsUlzzjVMWGBE6anmuIE3Mi9vzzSniSIj55rQ9bsDiw3OnVI69VElKjyZ8/rujNFOIBzli4zED4vivOIoIc+fdACJhVKsbP3UICMtgOZeqGdRMsmEYfTNYdhhllzViiE4JGO6vWOMDIHSY+tcRmEcb3C0YQWUtd/Nn5zDsKAKQydsNV0tiQXJql54ERfOa0HHLb5rOUo0KD/aSQoo3UOBcuzU7qEFlGnVmCIZQgWJ2AZOc61dlQxYi9d0mju3wcevvZybxRmeqEYAGQxW3CJFdVaUFzOFumDXGJozookI3chs8M4813AQygxPVN9mUn9ac9GnSkvIaBPgeGpGqlF7892XyHrsarNkMhsK7xWnZjK7ndxcQJwV7o4SEwYecUyxDZAnu94xrK+uePFLODGCh3FO7DlEjMwIeLgCzBCJX+KoQIoYEY9UQoDcqp/lKiwGSwRHk90RpRwEp70Zs+2E6c4T4rpkVymYniiE66mSje/dYGZJMWHcv/AFQ2lUBVAOWqCM+CE/n/AI//ALL4xC+oXJAZjW7g45LqFLAvFkAMuTl7pl1JKtghkI0/dHYBNKD83ZyEG0v4isw4WlHJiUf05m46QEQb0AUgjnzVAW2eapJbZO7irAaOWzhMufbwqyZAETr4sUMQ7OFE0srE4CzHGs41URZ2eDKM94oRiTERALBmiysLvn6fSrKEBhGSysBOFzNZqJ6NnY8Ue2Tkyp39q8kiBcZ98WQsUnmoQhErhoWf7uzyQ2ndb8zQiGfm5aWLlwkzvuKmLIRyfuqlkpOyrCIIZJU4OZMlF9+S74jJe/dltkWXKebEJVI8ObGuc4X5uGsHB82CiEECgldyhsI9LZFMk2ZaraYIMB2WZKBAhJ88XSUySgdRn9FU5tUbMTt/vF44fFjy9VtRmU9LzuaMRbCCi88nuiYklSj+FKyGdPuowInnBrU/f3VyuMAjPJ54qE/Mhm8F2BCAig5rIlx9qLsvAGfjFnKP+waxtrJhAPi59BAeI92AsAbsxGTG5y+KThBkY8s1ReAFODwzv3YhEoFIS7zg7sE+ADyjjdQWc0SB1mLKRYdCQ8zZToM+T8Uc7BCfQnuuhAgvR7eqG5ICGx7ogSeUUk9auGgkgRHy+KlziRgPT1VczQzOqoDIMDBmHNznCMcB4jn3eAY3EamNI8OzzfIki24hrXQECw+vdXQkAJCO/c1p0S5C/igb6mX2oDDSCEU48qQPlB0jxnksgSAMKZGOYcjNZIiEEorE5LMYZeg4imAcNRc8n+XJkbGOe6MnDCsx5bu4GcM441Sio/UG48WcMOpXz6CkJEMq8WP7qEQUxt5/Hmr2xzDs8VNlARP1CiNIUZwgBwL7rJZ7WJ8udlnMc2LFixYsWLFix/yP+RTBRjEeRqTYiG64QcO081JZjrkqkQM4ExZKqlynNVPky5ohYJ8x3Z5DEAkjP6siIU4OPpZpUQE81iHYCLssSI2EpMdfFGegXLQrOpTD3/FgNMuDxYJTLLLugZJQNIo9h9VCJJj606VYrBxUQgOQgH8tdfBIAyXOEwLOJpEsswZmLwf8aX0qzASV0Q8fxVrkpMTHL/fNd5hTjslaa4nB/R1TShZlcdU7EClAgNfNJJ5kZM0Uc/BHD2VizeJZ2fiLIwtmOu6ubOGnViDSEl2dRUMJgSKhjxNeIGbLNJsggdG3SFRoAKPHmqhUo4tP1XoAMkw/PigiQgB+2hgkuDetWYoGgc/+Vho1pEP3soYDGQIB+PFR0ygXjmv0MAZs6khxW8uhCYGpZ4rzpq4wvp5KTuJDm/PFBWowa1QBRJ/2wxyayZDjOT1QfMJYGaUuOC48mMT58Wbr4AeGqlOYwB+6PG2BKQiXPdW6uQIPMFKSWz8QxM8nNCDIkiMv9nNPTcHgWFiiHw0Apglag66mkyhBuJ/yz6IIcMO4qgBkRC+tHZRHLiNdVQ5RkqRNWS1SCpa2y5ImfNkG0QcDM+cV0JkH0dTXgJZf7ioSOM6RqwRl0i6fFAEpl4Mdxefj0P8ANgYDwyijBSHL+pqmbMwp9j3UgTgjGYswDgkRmxgIlCffXdEQwUjEfj4rElyAxI59WewPPE/WpAKFRDPDQPkkjJmPk/mnjBIWQ18wkjFmDo1BFTLKUT19aMBzFBluDDpqeFGgmZJeCiKhxwIY1nmx2iyTH9xR56TYjKvfEV4SCaTLPtzsssM6AQmIOHD7tWECVTlUMz7n63NOglVJmOPVzjWSMgocAHT3WUIp1n/iLH/EWLFixYsV8kkuJiMp+7iy+rOYl3WrDJsOaDYJgfmo5J/7VUHYe7qQADPVAYOZkm4TAhuJ9zVpPNxaqZXiqyiYCeKXPoiP7NBoShybqWEbgwVigZgnpsoeBeXmmIAZLhirGnfC+iihKQimF6uOMQThyXJFDfRs4wKQjjkqRmWEiIshEJcDyRqaoYSGDuiVKRNkWknqKsyyCE+m1UIKPUTQqAyUPjcsBL5ojLJ4K1lkuxB3Tc1QMLjXusW4MjPNWRIOVaGzSVHBmfFx5A4SEi3UWAYHaKOvDsHtaBvQqR6E68NB4UZjOxXVgBhMoQ2D3mw5bESU2gaD6xS1AWdD2zz63Uci5dYDYUBgViGE8vXxc8cjPTg7oyRSDSJrUsyasdVk4koy3lOKMItCR8jm7wRhSZjhY1TkXUPXFKQ2BBTJzifvSxTnBC6glx8UayIyR8/isrEWbRtJw82WIAgjJRFBWYwfOOq7PcMHZPc1qySJbHH96syAso/yKmIQaOO7hN9oMRtaMMSEScd7bD9kIQxHaQsmTR0wdihsDlyUde7EVslEqHcVXfAbSD/n8UR4wnVXgITrPua3RYCPEeDmrqHsBcvNSARIMLHNzJqjKJJwv95sycmgnIcGbGWPMnCbzNQAZmnD3TEzIDge5s29bEMecVACKRCRBeIoSkpZhaSh8ksVOEYJDPGKyd0+VXqXX8UzRZQ4zYyoiExHBHuwmSQSILK1AZwoydUoLlOV8XOU0QCRD00gZQmXGeKKNjJnpDv3Rsg4mCBwVItEeo+PmzkSfLPTizmcik4i8GrCCe/tSqClymTp3GMbbDnjJh9R31RD+ayIwQjKA3AuLIQDLDP0K5BoAud+XVNwKLY/09VZ53aR6B43U06SXM/x/wDChtj/AJFixX/ogkIMnpUwRzGa2e2D8VFJDU7uKywYF0WLMiP0sjNjM5LWMRkAgszoUCVjmtBnZj+isbHdnZT3nsD+lVpbemaqWQGVIrWpHDgrkQEEAlbHiKqaGLoRBo00pGRySwxSBlljKytkAIjI1oQLnGDFJnBcsa/1SshAofoqqigmaYSZG1aSYCcvFCdCGNo4rj8cCny/qbhICLHy0iSZgLTxRgRJP917x+P76sIBpDZPLTSMcssM4jrigXFHPD+LEkWUHUZ/VkZ45OR8d1nDRQw8hpkqDhHNPJjDOB0Rs2BiEcY0xs6ipsRsJkh5OaRFhzkEvh7ouuoFmHHz6pvF4iBDx/eYqoQEhlYjeedastGxpRO/NMpHFRiY23pWgZkrSNz5THvXVWbQJWV5Rr5rxIkZTy/uoExzSjGvs3Z5wRe4PFfQxAKEuM5XxSEWkp+hCb8+LMkZiAx0Y33NFsSCQXS4Sw6z4wMLjihjShIcjP57rY2GRF41cCVYDvXxWyOKEqlzVBsU6773Sz3DNDAWVqikaQ15ubA+y8VAMHKsnm5z4Mpn4hpKMMHQHLmbDdARxI4mrKkSDKzgmzFVwQnLg/2ynHMRAKb+/FmGyRQWfnJVmqBTeaQtDEhymv4sh7HDyd/VRIQJAI+bETw15s5f7NhAz5Dl80oqnyDHxXM8yz7cUbpmkkFj3kYZSP6rLEEMYj3xQTEYP1k7aKEfLkTqsxZmWV858UbsECw+9GqxBcZORsnkNiS/NPJDZSyL1TMGoOHf+fNRGIlRC/xXJANqBOLEJEo4D680BKYuZD2RzcQchnI3X922URLSko+fpYN52DXxcvhVVnDrN3Xcpy5D7UliPWh7sOUMACfNMFGZyQT59V5EuywZDt5oepRapKedDCjXM+UY35+aFMxY90UBdJz7uQ1DhG9FzPNIADRZstz/APCyBK8EHCPFjBJnuwWWVvtWYIRts4CTFYq7Dfmm2ZopzGHLrmww4XjCrnhmW2sSnWe6MzD7BclxXB2O8NkjOXCDVIUhE93HqzAKIAa+QSHbCVom3REPLQEcETIy8cXgI6MK7DoXloWJsh3UMXOBn6MXCHqi7a9IAxjaaPzSFlkzQYLJEmJn/JqAMiA4r0ZcBh680AvDh8NQBBGrJ3FUlA8r33cDwdpuqBsocwWLDRFOQ5GO6aPKTIPZyVmZgZIGPsUHBUZkhP03LQe64xzvFczKX9p/cWRqoiGq78TUxhyYxH/n4sJy4DCfEarWZOEOQ6pmfEUGJ83AbRJDiO3i7qSIRmNRxjqsYbMUKcoU2YyiDyyxDjEUbykiME8/WjrwjEoNmHgzV4MABf5UzyIgs9iXPcOEUD080kkEvyaeIqJFPTFyY3/tcS6pyRcZ16oBZKrQ+b4r/fsokGSR7rnpwlk6UhhAQ5T8UhdgpPUzln7TUBY5AmnB7s7xMESZwb14oK5OIxLlaIIBEtyd0Mg+R4qCxVOVPZmjVncqMbqPmSZSfu+bgxtiGfFU2AjJMY4/HiugQxJzPF5M4Iy8/exheSRn4NzdgUoyB196Qkuk48UG34NIWCAayJz36aN6QDhXuizEgI29p5qXOYXEHiKtCJJjFmH9WF5AaKcgVRiPKavfnFeMELkGz++bCHInBh4sSAenG0Pb82RY0njoh8VABBAY+lR9KGBqWIsAge44vDoYkwY8bzx3VAR2iB3geaESCIY5HA0R0Y4nL2UllllNRC3ArvmkicG8jD2NUlI8welBVUJm5TYVn5ZuUdQtC7S5NMQ9NaMXAIYjmXK1EjRU47K3wApjK1M2JlDn/wBsoNF2TB5qiFgGfqIDVlWORDIzr1ZvATAwhv1NYTJJMkxH0fek0BKnKzp+Q015ZVZ/8gnYou443/8AWZAgQniyMoyIrBca/lKyQU1QUTkv0p05stCByzHNZMbIOpaqkHRXLzRVYXjg1WJsQ4OqDk5SPHgLn0MycyuivJAtizyZE05EMuD1Rg6iI3kIoLLkQMM8zZSEI44+n7owMJAOfv3UDqp7zUWZjEht7sspIzLJZZMhjVWQUaUfSzCmnIM/WiC5CRR4M+5qcyCQozlXrxUsxbQAnVXwnLjmp4hof1ZlwaEiGc2eDJYM4PmqnRACHkzx4qqJBVmEzJ8tgcORqI/POLkEJJoeaATZnDXZdJVGNo4q4stUg0SukGyP7zcRCDt4h6PdZAWQAwhkgsDCQba8XHtnxdOKoSVCs5SigQEYo+nBXcEkRPXNARG0ozs7PzcXJzez49XPImZCY+tiP7CDjnEYzzTrEZblyijoGZ6Z81gilUw+t5VcImB9RV2RBWsdImZaRxKQAtZVE8xL9LAGHBLh5Xmhsb6Ag82ME4A84kM3AIBMU+05oq4ISkxzPOLgbROOH1XVflILsS5ZBwWj1TDK8xBL/Gt1KIixBM9zYYIxF31YPmE7AJ19KqOnHY8ZOKhCQgcOLNMPOBRPSTz4oZLmAJoUUjvCL5/VjhmMQHU/xWc6Fwz7TmwZAzThb9yY+tjHATXc8vP0mkpO5iYB9UPYGSCSDAfWsi55hwkP290RIZoSQ51hrkyEXIg+ObLNV0ET/bF4WUlKz/WgNIBPuspwkIDopWE8ZHGdNjFjOEw/Wj8KmdyefdmZThPydUoAEQ2PS2cIGEEsY1W7gpwgdDePmqxkkCiOejiiENocwpZWkZQZzZfMCnieg5p9+DGB6qcEIwIMefNxBIQ7gpmFSy9LBMldpAgJgPjdPImc4g463ZkdBLtnnnMXKYQ4hyeSwyVyjkyxxqpYuKJ0eXpqC08wR/rUCcNiHM4zZpYAqYGj0dVcCVNQknruKjsgjhSiU5GZoThzBxF7AysmM0mgAZZwWDOZI4RY2c41ThHan0Rjn/pZMAEqeGvQOcJu4mx/KnwcUR52psjkoEFYb4rS80+81zhNk5qpgBAcFKfdGNqoUiHqbgEBxBOerHHTITJurEcce6YUufNJwAUdrGdWZSliDls0BYhME9VylCYgitZAJA4ipBGHSvgsbRYaIMzymE8TRSQW5nPVQSU5Dl+lmFOBHr/bh84gdxmpI4ko8+PmjJGszPVAwBgxG5SW0P6oSMk5CdeLoYaDkx46qx50kIh8eKxJACAWffit3EUl9VG4QxnVjgVKyMt0BtLEDMsf2bP8uA0ScfWgBhAQgzOp5C44AyYYS4+l0w4kZVazVjm0MMt5oSghGNhPxuhg4KFHv6XPxcZQS+tFI2XCOXoMM6aIBazgAMH0pckOMJ4GwvMsgIhxvNlIkJYjhvw+LCSANGFqSMGVZjcJz4s42ZIDLjE02BjlgPg1kKg5AZDqfvXlQpxyM1hiYSdo91HPwmBIMj4aFWBVcHzx/tSkIB18uOqdx/278rYgboIm4+XUvMV8uTmOGPfPfFj0bAkpwZ4/2qikmfyVAgNnl7oSFuQO66DJlILPgszL0T9ksyszB68XM6hBTb20sGUXyf0xcKpGyIpFyhkV8hOy52SESY/maXyJyIGv4aOsALLPOd1FRZCSHWn9XUC5AtChJOznQQ0M1MyKE0/z18UuumgpNhkGCr+iu4BlBiDwT/FEsSmR7CavbjDABqXspkGZiDOfNaQofH+F0/gwhnL3ZFFpCKJ1BiM2MkO0uabgmVpIzh9UI3NA0L1NUGc3A8k15gAHCgMxM4saSmYHCNVySORlXT961lWFMSszCiYOD3R2kJ0bupYyfkc1R3EYKSPXq5Dr5cTzc/IBeeKGZEdsGeqxTRudd5eLIAlARZ5QJvw4pkgN6vRcojmMs1gCCyOdzkjqpCYlmAUM8L1TjbCTGyGe6YkIlJJYxD8UdlEwz0CLA87xY2cSBkP5iKI6aDMFEMTUWBHOW7jh+VgGAxyixsoBlYGZGBuQgUsHMkwNTMYjJwNZqWXMFXlF4sAQGw5LlJlmeKBE2YntVufoKxAhHFFjTPJIVSyO0ERSCUzMkR9d1dkCciaqdjmaASObJc4v0XMkxOIioQCM97sGAxDnnE2ORJKMe6MVBXLRWzkSMWRME3JQzLkjT5qQZYczVJqUPUVU0mQc5dfeqiMiWTf+KEWMkgkpgYCKj5koSsyS5wboJIEs8jYgKIsaP/LGkjsZVjMWWccASJz/ALQxiJ1I11cEKQcGI4o4yKkAT0UInNEhPz3Z+WASKvjRUpqYCNEeKwWjYI4zFhJLFTIm4nmicCCyGIwezuomOIQJ4TV27RBJXMdtRfxjQxnBswO7L4dRfHeKiwAcQxTkBBCCgVtO5KHAlhnNNYQORDie7IwiFMhpaDngHEbIXibIhjL0Cf3VCWEG2Gk85oMqxcwo7e6uAQuK6ikxpSrMDQNS+Z5GUbrJmFZ8qE7pkgPOs0B1w8hqCIsXId/WtkARhKPc3YwMMOvDRQg0pIXIoCd7fdcSIiUeHDTg65Uz4ueusMmOX8YpgMHsknG+q9JGhsjiSp3EAJgrsSsCYKe3mMM4qCtI41Mua1ChIufCZqE+GXN9zyVKEqziw/j3S/sZle80SSymIL8NTSAmpJ8nxigFxiSPnsfdkcNIFP4K9VKHCQjXVUUaY1DusYMJaaHTYFAgzopKJZ2Z/wDLLkKlchHfwitSOS5keCxwVhhEeM6stRdQA9T3Uoz2Q+wV90hdz3dp3COXg8WSEXBDL51SOoBRGYRG6rwXMEBcFktpIQ9uGbOEDScx+6mRARNCuaBcEzfWKSzkvNfGDnEfVqTA5aIcf+WeJ3KLD3mzaxmPLrg1UuIfK/Pd59gRwfv1TWSIJKnHRPDRHUjgKOXPXVlws3GBWzrCpHF7KcUsjJ21EwDOESvqgNTo90Eifnm4FlYM66KoWQMec1DI8jv/ABcIh5GfmKZIFlMappCAEBVPpO2wTLOY3WoAA02XaD+bDti8zChxAeGLYCRawZLnVrElNJpwgY911NTIifJ4qtM6AiD6ealhhgwQ/NZcxJJ5qSwFzHU7/DYoYyyeI20gY6YCKZIEk0oCOpkLK4jmefVUHUQODipTlQxM+Yo3kHWJomlQaOPmmw4OUExTakUkgcjTCpBCCkXi18HBv67oPt8ozmgkgiIH2U0CRkYOnZmienOHXAnFdJp4dXN6oSIIGPixjCWKLngMti+BM/mN5pMXuEiIzQyOXFPa80+8dE9Hpw+KTIlCZY3PGYYrkHfCi5zSY3svHsi8+PPmp0CznBkeOSxcgSwp9CiijCZafuwwl2RganqozqEOAh0TS7ikO5z1QUAjGI9tZiRAYHyPNKY+MhloCeuMiMbHikEARuXz800CCIyAjEPVRDgIJRDMvXmpEgxoWeVxzTXeAIE56arTHTQ84sSACDIHhPNdEgWTH5qgb1GYZzmspxzKn3VcacTl1Y0SAkhMeKbJUEJyHePndiNYMq6T8ZsQgRloL3XLoRg05Y5/8qpjrG6CY4zWQxZWp5jiaAqHgGvzcVlHY/2kArODllgek891GqZibucylZhrOU/5VQocZki8PxTZFhYhy8V5CSZEZcUjN0AQ85/pVQa+DgnuwoMiJ+80FwmCcy5n1/Fg0TkZxHmhmhnU7peBmGcChSNCAZ/WqbykGEccz1HFl9gWwmd1suQ5Ls/mzCHkbHHtYs4hwH89UMjBgZiNFbI0DJTWIA205kz8XcFcS44GqMIREIMcb8arLU6H3WOSVgEyx/FNtDkyfTq5uyTJkcE9ebAyImJsZ6nmpQSCuwpTuzkfzeXpw/Wgs7GGJnjziufnyozzH/nqiWkhRLyxWoDFtLs8XSIYhHij1GYdD1zXF86mFEKXheaLFc8lliEY3W5UDpspOIN2e8mInLz8WSzyA85a2OUJh0d1lAu0FGEEM6oksORSMeLJIVGDqggIhKFyVNWcbbFGA8nE3LmNgLME18l+tEoS4Jr4qukYDVEMIGPmtOQMwcVzVEx94ihLgZdIXqtGQ8TD7+LIFFKVE8Z7pMO4icgsUyRAY9tOZZj0sNghDGc4iogWLgZeZj+6oKhPXBpmlGXB4Jmw8BMY/wBq8V3jcHbdCa5XHkOqUlEiG5dfSiBoGHR93Mgjg5/il+GyNDx7sMhZssq8fFW0FmMeQ7pN2WAzz23CkGSDMeKtFJTgf3/Nhg1DwMemuhQpJl9jil+ZiHIeG5QMgfx9bMc4hMjjPu4C0MQpjSzzwHYmDx41+a4DMEjPdzWSwA4nyx8UsDEkDCU+BhzMq1OVIern3rmoRkkhSudvFATcLlz1or/BFQkhZlHMUjoeqY6UCctB2CBK9v8AKrzHLO6RFUyzj0UVCICche6Vu4EmOvdkiRmzX1Hvw+a4FRK5RzFEA8JpaHjExOyjAFCYOdVhQpAEyRZ+V9AVNAmCOXH9mxsk0l6NkIq7xHfVMbQwKc4zv72f57NIacuqIkIwgSDh5fmgnV2X+92BUlzG54KHliQRp7qDKAER2/8AbiiUBe0cH3uHubEyaRsSaYGBuPCpYxFFpgKL+aYcSHIzj4qIiMG0PT5oFhJBLiI80kAcDXXvNiiPiqQdEaswARIGxlZuIekn+Lc4IxB1ioFBQJ7KYYzQXDx7/i5zDkiYxYkYDTupjCDnx1XeqTHao2EyA7OaVMOmDrquLdSAzuiMoAZFJBlpFEqiASbKZTGyY3HutlLtUznPNXiJiYYx3dGICUiHv72RprL08UOI/EuOop3MLND6zr1WB5QkUcmqk0Ygn1FAMMwgGfFEwBGQTzQGXgBEA2SjLQ9nukUOTxM1YSJwIxYOGjkavjmmSYPzcyACYGXq7KERlr4p0lxKhxYCR8II7Tdhc0g2y5xvHZUfMnBxFdJCiPEVBfKVqWYgzNZBXKZss7yIY3WEGyXlcGdFkqfGaSMGjI0sFClqGHOfFhczxAiyPBsTLSBMvBqvMDkc+agoAeQTOT6VULUKMvPVHQ0kZn0q2BSwBxjVgAJ7x96gxBgWFdlEiyB2Hj8zX6Wlqf7imxnKEfapJYwwufizWASZdfSkAUcKiISaI1ZUQjsmuQJjQTw07qsh7UxNEjAUD1VWQGymYiZKhyosgDCsrjqiPPGgo05+9RJRdpr81PWOh/K56S5L9SPpV0J5lMnAWAlYVB5/Lu7xlIzjXuT8WVyxklfEVEDZFfitPAGEzumJ6GAYbwdWEhCySezPVQsfVMJ/eqw8WMb9vLYElS5D1+llWlgZ5HqgfmI35+aiUbIBoKMEMjx/7U7BIojnwPdAKqGA1igCRBJMLH3rmsUkFJpVSncdeLySDtbEMImU14sikAldNEWhU5aN4qLIcJ0OMY/u7kbEJOjRQAAlEz/X5qwBWJ1BUHJSGVmjGcKBPzZilHJz5KzwUGHDFRMxkBl+liSwjIwfRYKcT6Oh6pS7kElOvFhDoITIHqpuOiTDJzBw0WRswbroJpOwc66ptWEIiX4XVHsLs0zjPeKiAQ397PFaSMZTEUBghgFw1GKhzjLYDMCWZ99FWRoyMQcDXHM/RNWRqAYZljBZHIkkET1YyI4BOqiEQ4yJ7LkVE+I1ZyQHLiLo+kb5s0BcJ6dUMmSBBkd0QGGGEbd4rpzKhZlhok5vHIdBQJEeJnuTqjDMlxiVkCJZBDWcoAZkOk/d7wRhDPxZAZMHA3ki67opUYKwfI/rzX2hES/dXayRqFFGhLaIprKTMTP2swUKMzWiMGMDXpBDslfFWAU8BFlYBLLVEzzKZT2buYGEyS2+t1fFIg/FWxR7JiukQBEtJRJn3YIHyoConxUOg6KSETxQpST01a6y5SNTFTOs/S5wHZOYpgGfHM9WYQMRcuQjxZiIGZynxVREKCTsisRosoLVVsTLopgmIFy0EFTjGx3UCzMSM0pIhSwzMFmXAmBoOcverHgoSDhRqXmOVys5Q5xlL9U+UM9P+3Lm0CZirKUNG4/VGrnUMP5qEfkByiZK+oISZZilSEREIufaMEuM7a3GTPR6pvIJg5a45BDiNSgMucOq6oGoZx/tXEMSzlQFwdlmDE+v3YJKPKuTE1Y7BLB2rRBwk2BxP7LFeDN09+btxBESDGrgZjK4HcWIQMHpv61q2EY+6P1TVjLF4J6aLhkwRXgs8lM9/qiCpnWCjUcc1aBCJRiDIe7KNOSsr+K7qJM+e67aGRnxuqQYKTKaWERJHrB81igOnn5pgkkMkassyTkWNFKhTIO6wlhrx/WiEoeTnN8xgHvdlDBhg3YFg2XFVJGgco4x7srJF5MlnAcCFMz7qPBY8vdKsQyRfSx1QYUAEqdxTg+eQZH6YswmCkrZY7tBIk7PpTiJLRMzQJcGWfpqmPIJuMuObBhJISZebGMfAHKjqnwJ92iTyGbVdcxPqRs3ZZhgokfmRaO6iDC9VCXi5HdguJACQpVUkCGT3XOCYLOirgjQlv3RAQkg63elPQ2eSpwiOZWD4skQGxz1SFCFg0m7YhhjDQXFIlEY1MWWAEgZJKVSBOWT1WpIahJFZ0iUGyMk9UECaEMueLPG8xhqP7Fek+AON3bTJlv0cVbYQMiw71G+IoOYORtehMJXRWlDz8HNloAMykr1DRBNoJBPjqiEYEc+9VszPDCyE2IfH1s+AMxnPx1SR3mVl9mCqZvOcB9UiTawSRRhSoPM4sPlj4srMjxRADM9VUJAMfFKMl44qhANcGRemoQTIZ8VTjuw5OyerCxh6xZhBh1RlKcYqCvH71MxyQRY/cYdh/ihGAF2ZqAA5PaoxJKc0fp3ZkMgk4nOvzUYUEEMGW46sY89LMJ/FKOCABvsbBKLPmjcMZSdWBoMvqq2CEBxmhmjnaSftZcg1Jy8/a4WygGxEeefV4GcwziaZpgvXG80QhIoaZqsbJgdjZlAJkRr6XdyFTfNMQBlT2T96xEsJB0lYYw09oocuMjhLL9NVGgJZDBLTlkcvI/+1cE64QPFiRHctZDJgBjG2gQgGLgH7i7O47GHPc+8NJ4yjJuLHtfLrPH0qXZJnLl+CwyIcOkNSGGo4Q0rYBC7bBYBiJ5pRDONAaaFZRyO1DycRAloay6g0UiEx57pNnBi8jdjGZF2+KYgzgL+KISWORiyWc6BPkKqCuBRC2QyXDXAA2D1004yBBDmaUQp2ZDxR0fkEUjGgECPNkMqC+o59U0FJ4WCD9rCcCAskNhKR1nVWBJwYSeitKc2yROYI5uQwhIiTjH7pGYKypwkT8d1AeQk+Dr00ZgmzJwnfqsAx4nJDQQcMM8XJABDYEkylJIP9uABgnkWZGVJRyeeLA0OQgxGytYFGZv1ucGFUYIcUYhZ46k8VUBAEl8qYUM8YxQImWeKTFHCTT0U/eEe0bz4zizsMwbwxPPdPHRm3s4rATHlkKCAY7QI81AJsVC+uLAXqCQfPdDZ8hRqe6DAzG1unG2MRx5xcAhPEkWAODscr1qtFaM2TjFi8sCTiP7zY9lcjGPnxXeOTL+SiRpRMHE+PisDz85JnmoLJxC6fagRRYP0HisiokTufMVaFVtHwzFnmICF3FhynMvFyURcJzUpJnnw0oRK+CmAGPViSZGe5pJLLUzUvAQ9WLjMGTawSRUwFWGmrhx20IBmN5oBbNLlVzIxnloIGTrcXMJuBCGPVTgnDDVEUBBPFkAZZnmoYpuI0JW1ArnLiz4pIzzhz+qLMqlFzXNj5Y1VhsajNYAQbBUnAXEM0ymDMX27o9GBJh5o4Ccr2dtyDKSyPm4aHASe0v0plS8giFWGbAnFLOcBMn0uEhgzHDQoIdjkaAlKGTGmbG48ePNi1tKqRVBjqGcVXUOBcA/mgGFMyVdmIgMMafpqo8TkRJ/lGEJQiYTmyA4aiH57vB2Tjn1VgrrYfiyhJyZGc6pcAJEeaL0pSGPrYIsEvBUAnXFqQkvFRtFzzQhkPZamN43dLAmsvD8VwXYy7TSioBETrFJUymlIoYKX7t4qwHmb7H+2cZLVyS9P9it4uTR4d1x4Diy0CBlbnivkhsxms+JrqOEO6NCEKJx6sLcFu1X8cYs3G5Ecngru4hSFaIGyZC+fNIkZOsn94q0dSLz3ZNLIL7+79WTCQl8NTFOKCH+aofIEGCejzV2FCjPbRswyEOlmiMtATiiRAGGK94tjkH93QQgHNyPETqKqA0A5nZ5681AFziGE4J7qEMIEH3zquhhQMnX1pMkoiYBCIsEENTzRA9wE5syBKG4rG/NhrKM8iWV4NTP3z/dUCRAAbxYgZwcIc1vGB0wYjurABQfs3FQyCgyk4o6CveaGHwxsqOUQnF2I5S0bIc0kfSkCIMjOLFTtEyPZUFAnngvzksMRgZ0D1RJImTCP61cBCRcPqUW5wkDI+XmpggRhX8NgjIEBIfzTzJmAiOpjwUwgBPSqpZZiUfxSIJOubKWEb41BkFwxNlhDpKiaaAk0Tuok5PNM/un8DvVczfkpAQ+5qzMexj4sDKAZqmbOc0RMR88U48+WIooY63P4qFVaRCc+F8XJwmn1wlLKBSQUgyqtNicSgxP4pmQZe1rgeAilMinozZ9hpwxShMHAKuRSTPU0IvLpUfgUYknn+aGyIgwTkobAkQNPmtoiMTLcePtQ4thJQkIjpWIrGQBgyNAkHlWJPJ3eTIezMumpCs7mo7RDaQa04CI9nddAbCGyMx1Xtzkd9zWm0wsTE2cTJLxhoagDk7FKDWOBS8Bjl1zZqgUemsGPsJ8e6QwBBpl9UhAyCGYmg4CHsx1W+yQPdW5gco3UEoRw9eKqYlAZpMMSCSTdFVyZnu4hN74m56DyhobswcuakQAzupzEDqLNuyMUxqo3DMXEpEENp6pTMAYwV5xSLQCupzFgcpGERDSaaIbiiLDxO7jSpSBh5qWBLD46igTCIGMb5qgeOT5908BkMIuHFWO1jCA+aSJMwSEf4CkQM6RB4agopEOXGP4pDCcrzjmwtEER+aZXJCOjlS5MnCkE1nmm0AqYcNwdIfBHW7k/EEgfmeaBQkwYTDM83NQSxjHr5mkhAsIbfivOG8AHHzVoRETiiCkie2oBUjOy6sFppJp7pMi0oknx+7GhchWYbAoSH9O6kIGEhxSwkMCc1A5IyRUJE2giYrDCsGGm/wD27OlvMP1mPrWhrSI/Fv3RoEHGF5nlseFXZyUIEIaN0xmQGfQ0c6aFx82BSKUeK6KATCmO7BqCY/Rinu4E5aHMBnlHxSS8ly+Kp40oSHihBnBiR4g5rEUBU8PpaDBwgQyfSx4sMOhYQoNgxPzRyWhF/UUCQAwifZZQNMTMR5i6EA65qmg5w4k+OqTAnsqsVMeGlJKCTOLI1FjDkbn903ZBiJzqwb3NM4iehUxmNSfitAJwBh4/24kTC5D11ZgeCPNkRMGUGc2SRmQOurMSb8tJi0z7XESBDM8RZFUSzJSkykFaScshO3VxjdyWGQmUEbGzLiSY3YJIOER5FJ6hVzgHZ76pp+IDB1O7EyZ2I+hcKDNIxHzZRhO43Xg6cdw8UgDG5ZY9buLHZ/AaaZprSfrTaTMxD4pq4rANIaqtFXPCsp11Rv15KxxIFMSdTTVJoOI4zRDSMsYjqlcWolnFbAo3JhawBsJnuyF4zjZ5qAsOUsth2cvIw3IRsDow5xUjmIjX1rorEYx+7GASTTPVTgIlsWQe1g4iMu7C4GdpKFTsRDLkhox+JtzN/GBvF8LiKDlaPORAACTr3QEgwVmFwUlMBZBiKlIUYy4S6JhXRxcpvmRKMzcApohOChiVkU3IkJgQ/wBzQjc6YUnjuwWSysx5yeafYhKIjxMnF5kQqf7OZuySJCMjtqSIsYXHguTBAkwOyhQyQ/r+7qpEkMADp+lEtkNCOq6UBCA0pdOJl8LoimSAmiyT5z77rgwvpobI8ZZWMZ/VGENOt+KBySIsQIKVzn5omUkeuK/j0y8JyfNgyouB7HxFd6AbqTSw6PVmSJnukAyiHyn+KBRZcrYeqwwDTfs5seGZEyzyRxSSwpARHiKSLJMDp2xcgJhgimCjEwxiwjEjtcFCYeCJf7FRIz5RJQHwwYMuZ5rQSaDgaYOXhEn6sKDEIwz/ADYkWuFyP7LCEANSYmiZAZBcNUBBpgz9dUUwPBhlyZogu1UJMazTFJ3Oq5wIbTBH80iuqME8+ixkDiI28ObkA2WOT86rQF0dH4oWaXWJKVuT5qIsHRP1qh2h00CIEkCyElkKJ1cmojiuVwHEKohjSCaL5m4+nyoL7mwichnNRAEExqSiJIQDPqo7gfBRzcBPDz6rywyiNRV2EvdUQFHGLvw5TwLIAkCgfmmBOJpAIQMxtK2YS4jSHppOilNmljY7rRoQfbE2ccgodM481MMUyx8p02biDhR8jl+CuIBuBv52/Njm4JQRMPVciBGZyM83CQQ20m4FkKBrAQeZw2RnJ3SSgoJOakgQOHfizcTJA6agQMmdQXCpTk0hsulqmAHdYIBGYzluQUQ+DUFFeBH1KpBUZDz9bGwCToMfmsnEuBpjXzTr5gc4rGsI5iHVg7bs3/pWFGV9HP8ANZW1AY1UryAO8VxhAmH7qTQ7QGqguSBi94qQDvXNiRgBoigbXLxnsqELiV282PiwOTx7r5BmhWSjjupjHqzArMEFzSVByBE5Y1r8UfEpDATlU9VxlUkgp/lScgZTO+XNZ6EwCiRn+tdSFLOTiJ5ph2L3ERFVKoMCEPNUFErHLbqocSBqc9VD3iYx8brSIuKQaEsajROrYDmPmlJjjZj5s8RxAkBcLawyp9d2MbOMmaQIqErr78VIoCEg+8Q1EElCSx35pnQL5XvFFgJ5uHipKQQlCqlAY5DL+nWKpxI4SGPpUxxAlr5q0IFT6Hx1zcCiWGapMbDJwz5rThgzyKceVwp53xZgYxDz/Kz3ELOMMN3WxIkiU+mlkOWTE5r6Ml2GX/LpSRnhYjqbPJ/VZs0E0MraIA5zGbgRGp+xZlzUZZ6K6UJrH6aZArCYNDUhK6ImbDyJExKNFDEGBLqw08YBgfmxQIIQJ+E4u1DFBcGeublDLPZUsEE5lH1KUmdoEPugJTnBpHuyEQbln81zqR5xZyUGDzRB0IZoWIASzKyAqRxgMYmz3hGAh+LPgiITumiBLO0P0VYyoQQD+1QSiBpePF2MEMT1ZCEt+Kxgl33YXLG4gs/OUGY3VVYOaqLGSmkVKIFlbnxYSEYXJFJwnatWEhSI6WOqR4ybgaR5u1OSI1hWi5m5jI6PH8042LPVXcWaCQ4xuijAnHJYCCZJkx4qAhBsOPF4UnyGPvZfdEfUNng47ziwCmvzd4Eph1xSBBCRxjdQ4C8nVgCgQ+ivZJHPMrGKYciZkzVrJgj+boLlPi55jgSG6pAuIgoGAQTwXGA6+HUVzbLXdAzkfZqJjoRwxVJwy0dcn0rFnELx/wCVE40GR4qQQARHMP8AthaPKbJAHYLAcYGBPsv1uX4FRyBfzQzDliU/p9VqEMCg8zPHNFpABUnnf6q5RzKU3o/s1KFOhbPXVcwOrgIEkwSaPVKxtlj1Q1OWFdr4oVJkSS3RSucZMz3O6/E6cYfFl3kM7mmKeaMLmqznQS6sQynSmSiKtKLurIXwcjw/izi5nyCAs3RRvk/mt7DOvqvsSDGaXqKAFpxKJeyrR6hlz5r0tDJ0e6RD9efj9VEzqkCJ91QcCC2lKieiBPzNgg8NZnrT8VcQBfJ17pVz4lcM8+KYZkG/tI1NtTe395roPkh40/SrENIMYH03T8olBUM4sgxqUWUhr6XBH1p3WvzXpYBOScBuzKEpNjXM/dKcekmDNAAhc7CviBoOFAGxgcxTmGN3mEJk7qhSjNeBJcOYilhoRKgs1CjI6H6UnKIci8lNwJHFBkhMEhH80VKsSozIx/FMaIBmMI2awk5EzcgCdAkerHmJElmH4rZi4xtbzSBCBfxZjUz9LKAEabJAjh4ohKBuJH3RQCZyE8e7BBgy8A9WAZLrOKAGEk4h1cQEOzY0zR2tCggHlwVlCJg4Kd5gQcty6oi+Ms4x+7xQwNlVkjDAcjma/AnOOJxcqunKa5vRs7jL8WcgYmKnnGVHVHIS6ch7qQAgnl6phoHEj6VozNGK4yvuiJ4MUJEcwZKUSwEbY6m56oBLc7aTDYiB94onOnJsa3xYEhyz/XNFDAiYxQYY4FMwQsKNTUIKsY1WbCCfdnOggix82UAsuVcUKZOOmp4/Ix8WOIBhJlithG0mf7qhQmA+H1RJyY5euqVQkTD5/sVi5/WNJsQKTzjVn2UOG3qhWJHDMmx/J8WKTDGDGILuDB5d5P8ALL1hM4syT0AMuIockYhRB7qjgVkKoWfUBl93NKXBPVAIIoFjCk8p/mwHklnY5KLEkmJ0d2NMWaH1bGFCJVh+KdhljBx7rvMSgjM1oE3CQYi8UigxiKpCzE5LmsRTnxjOLlwnanHFngOYHY1wBZc0hHkY0SNjNlVZl9g818hCLxYzQAmIgI6o9UgE88XsT90JYExglcKLPFk4OChwJzN0GZCITGqsEEnDRTotSJj70QxO9z4uAEkJcDrw+qxAKOMqZUBKRgsYBWJIPzWTKuDSURkDJTo8DukAgeRJ8RR0iGA5o4CaYMAIT14avADzD4pqC1JcBPwsOAHXdOSJOyhCRySxT0HtLvzNWxmEDIuo7samTJgDzRlIZOirERiuh+tQEAYKfNw0yDua3MmW8VAsk5HN2ySzE588VQTMqTMn6ruESnkMXOMSkM4oAYF7lO/dWIFHuC7JVMbe0dVyR2Uzl+dWRlZEWE06BIZ5n3FRlOB9HluRkMaMeaWU5LQCNCSF8ET5qsc+Dopk856yWZrwmAM8VFEZcybqhlDBRh7qEiRoT7WDMyRh6YipUwdg8xY9j1R96jZLAulU0+ndRkjz4pngk8vdeCQEz4sAAEOk14RDJK5/ywB9JFkyyUIHq4FQFzPFCCS6UDhkbuaSpzhXUQNV8OKhGIBRWcGWShhP4rQ9AEmHp5aoEoEII/BRahJMNlHbmggiR4mpwJDMPM1mx7clkgSIThsIn3cPVjk64dHupIrgWfNVbghQ7pmPmBO7isS9py/ayYCQhnspyE2dlxISyaWBEmQ+SsFACM8+KKJDKE80YFBWTM4T7/moS1j+rl6X5F0Ayd+q5AYiMxwFmnEpACxB3XKWNBr5ojNzAG2yecJjxSWwT1upHKTgd0mqMiGBOCvYQlSONIa90+1WUJXWeawIHFPus+UDAOc1wZAhMTRAMDBL7sJCCMMaopAZnFDrjgH70T2wKAO4q2NYTJ8qhZSCxoODbbQZJjCOZqyODIMDctKICYKA8sHE7aXb/NJFT1jj5oYA7MYpQhvhnTVuRwhk6fxSDTxIp90CKSyCE1vikRA/N+tyggSBx9bKQU0iz4zeGJIVi49DEOLBHEg58VshPCa+aqRBJAIzr81Ujcgwnu7BmYc6xu9sACyNlMyDB3VMpOVKWy+A1Mrh0JxhmmhBliHNl4Z25vTq5Z5CRqkcnk134srhojwSukTqTmND1RaJJEnqtgAszzcBB5ZkspUFnXKvDNIOlj3ZDDIZxHVegwkfqwh7YgfEzS80wpALNeuCNR3FJqJkZSqOTtOcd4sqGGi4NxNEuJIWKfqxOAoUT8j1Z6ec5wT+iygmEATH6riUCXo+nNJIg9gmPrXABDmXdZKYacE2VzgfFg3M8KmRy6EQ+5rZGdjp/wBuiYYkkVxhI1nPzzSJSiGhs0RATPqxgREbuDJQ7oGVQMb1RiSgBdYikJJmZic7fH5rJJnJj6VdxINxxSGSzt6sXOuUHNC8gYqdpUCgi8DA5ZoE8lM9URCppDmrMq4OAPVigyzDgj1NMqGXCCmNeasOUtBqzCB3uYscCE5Wq5mDheaEFShkfh/FZAFjAdUZzsopHZMqSoqBiDwYuZNgcgJ4pM4EI491ZCC/u1TsoTG5hGkZS4mV9EWMlFHFOYdgthJglh+asyyLZSIWmcOaEkeT5xNMBDP7lSkex9q4qOA9RcdhQA4ixZGHITFhhLODv5rLCJzm80m7LYVrkcMmPo1YScGjtotakmd/NCnkkF316nNgpV9Qe1gxIVMwreUmBf5szjpUKAg4fxTPMmUv0oBJGAaDv+Lmeww6xNVkFDBnpsiQdJiPirkKzxnFiZIYwPY8WJYgFNWEAIcdUeGDRJNx4B4KoewwsVyGVwn3pYYWDE+rAQ9IOEsJIyJOvFM8icn9bqsqExYoA6LEIepoMbDkeYsUmiZGClAEMGz+qLkyMaaAtpn35odCKWHVIYD2ln1AdJqtUjwY+KJI8pogUxS5iuQWKqBM6H6UakmMpTAI4OCrwtkFzJUInCaTuCyah9d2K5nA+HxRRhhITCnmHNEFR5TFSAKyv8e6AkMbx1Rowj3Pu5a1eOK4sKJhx8eanKGKUAA/dNICxAcNZ9kDtO8NwYpiWE/FSRWXhB80B7ESf/djS0GUArfHMWZoHDAfPumZsgAQlnEhuBOdY5sSgZBYUYQSZn82IdFM0ZI3FJn60oplCzh+aOZ0IFoxYJJ4OUVFIE5U2SIAUjPqxYdDcSRsgzqshLuxw8VHROL5rPKKSte/b4qitZ73cGeOYyWdANp2WKByZgSqsG+PNQIztXSQWcZpYWWU8WXBIsryUxN5CtSXKDSV0zZhEI82FyZOCbMLRoWfxXCcbF2+KohEOFfmpJLhAxzVDEMkxO6LhyXHNYriWJN2cuRhxugBRJEXdEE4M9LihMKylxcXmWJ0Mv8AFDHNBUjceFYWUYznfujWB6U8GJI3Ko2xHFIRkhOPizBzOPWD+CzeYPs0ljDK04oENLgTpZloQymR6j90ry8xYkJkiTMebAyEWUCMVxAwg9zQzICfL+WzNMpJmZoRcAIjJdn3MMEEP80iV4RI7peAhgMMderIxzkcrkCwJiI3PyV0OD/0qGL8AyH2UUDEkEu54zqoxFYyiDhKnBcBAfunErG4zQkINSH/AJWlYJxTIVrnCzrHqzRV0hyf2LiNJIYQ0SViZcc1BA5lLz1XGRLMHz1Z8Q4SOrETBBJpuTVWMDuuxAYHgY3YgwScOqyNCSHjzRLnnlkbJRkXmulIrkLKjDlKPxWRGcBiOJOKjGAcZkKiYueaHsJfM2QCJXEPFAgN8pTBPt3YWvBAmrgDE7xRPOZWXHdVFINETcohmdIH7WZTnKunVnioCEUxOvVnlFkrIvj+LlyXEW/ObooSVBEFILGpAUskEjzcwGckQzVYciEJ95/NRmSCUFMQkSETqoIEMEGag8qAR7iwAzPUFP3sIwrAyFCkgllkmfoUhSORCD62DIVA/wArJJxIBYxYyiHLSN5meaKMmWGVnr3SWI5lIJe4agrDKOp9WR00TOPLd9lhofIGiytxEKMUDkzTs/y8UULlom5RMT9laEQIc56bCxDCFJAww82GkWcAUxykj8P5qsJOTPmuIYTzX0JMyyU1jnbYLJMl3Vh14nmhA5O4xZQkOPFgwEMxzHa0COqUNYn++rFSwTYP4WSA2SeBcKMc4zOgpVJg7FYgTgdNKQ84qMIhDnmrc+ET9rlIgbAVs5mQPWP8sQiQQriakJUNPZ/NiUBmSlYehcZoGAiF84n90IeWmXtagTCGH4pSTOH8avTyaQC1+bMwkOAMMVMtMHGqYTlIvugkSPyFZ/NfnT7BogTCx9+KNc9Irg/mjNPYs1ESsxHpYQICa+I9K7skZjqZbwBCkmeisNLOajeimCUsI7LpSnBmK2UzSdnqxQyRVB/gpE6GIKL+Tg2oWUlVYk05LDo8+asiyYOBSRig5wV7JtNv/bOckruzpwnI5j3UCDbAk4+ePNBrKdMzP6sHB7D+rLoybTNEJgWJrxFRMyooAOww/aihmxw/7xWUXMeuLIFjwfa5ggZnM9VUENYNKhlgEZk908AArJT4nu8FYmXB/lWEhMjRWUGJAmz+lmlQ2TmaiWF4uSncjxXKVMvDYKZAJaxoxOKQeV/13SgAuwpRdhAcAs2VPDuErQeAATPdAYVMMoIquRHYa/SU0zbgI59XAEzsWIBcTY+aZEaMKmzYJtdWfgMszRYgAEZO6rBU4wOHzTGAJAspxvdQAACCbXeJEzl2PFfGW/Z9P9mhNJ5SEj41RymWpEek1PqqMg2IEyvEtGVI8B8XCMFjRwKFoilYkDuziTzDPeOaZiGQUYP9rG+BsWmeKsuXgz9KQaWY6UBCrlifg/qi74hUonxEQ8nK5sVMDgGQDJQBFhRrgfFD7AQ23XYSGVSAsOTKwul/yiRCFxqgR3hiwieWHiiGyo4Dw9PhocTkYC6F8yRL5uCQdQRQtPEz5qjC5bLmYfAY2XiEkfugtLZOGhwI02PzSorLABU98FCrK5mK1O4Ar+cXJiGM2QwSZeJpACmmZqYh7BoyuQwcxXU5XI1Q0pGIaniqPMo6+LLy5ImN2FyIZXJp+qUvGGYjf/tl6jIZ80xqhc7goX41ZyBjkM2BwjykldQkRrnFhMGTCOCoQMJi5P4oQopIbTH4izSogAlmPtZ5IZEc2VBAhIg/1XCBDPNT8AThfFeJYBkZumCkomKEgAI5V35RluAkTynLYdSE4nJQtAfHDZD6E+SxDZgMo13ZuI4eSiKUmFuhgED9UWhhjDMV5GjdVZdyLkUFDFWYxHuhGQzIEeBbGZsCEyHc+KvgSBXO+q4EwnDuPXNYZDlYzxG6GKKmCQPiolBYOIrJAdI+7jkgSH7XlYeNniqxhggBEH1ZoAhrDIE8d2YJkVeAaQDDAAz/AJWmS2jk/wDLDkFSYhS5HeDJLDSPOR1TmHJw/aswYoMvF3HZxNyyHENJaccUExjCbdqZRESwXG5x0Wy4AMMURu2ValDAV8rHpOITlotHQwQd0GYKUl6wlkEhdKQPEV3WQsJj61EGEJzuKiYHQiSoQx57P0s4gjg78WAxDlT9KgyEoh4r2SiF5orKHUZKAxhylXY3tUaQHgESTZ7BgVbuYEsSjH1qVJybH96q3XEZMKejiaE9MuU8lFmXwFO8pTkSQFLOdBLBegwknMcvvdcCeSAX6xp91LxTIP25oAL2colZJYyTfqx5vmbEFYnGwhkaRFUCHt/NlIpIRh9PimLRlJDupmg6Bksg0TwyWCANyb8VMQ14HzTaAkenDMd1vufinjJNs63WcIYFKHVFHBMA83BblYuWUDQ3ERkqMup4xZQgvcxw9Um+OVOqUIfSPVWcCNBMVqZFgND4k4GTypZELODdlZEfE+1z0UJcTFA1iwlGLAEiGRp4O6igkO3KVUbz04R0/DRAxKTHKf5oiEEQnRssao5NDPFYKOYedfiiTMHqkLEkGX+LEI8FijAPkTRsmDgLU0VwJmX1YCyR5SqREbAzmkznZn82ND2OBSGRxo1TEHeg4KOBwJzRMxGuSaDcAHIYlqkv0c3GE2aBEkcHioRbPE2agyYDRZwtZwzipjCYJQkSYzKKJwrEFShIDxZEKxG+rOuDHUWQwsCSDC0bhSthYYibLzadzY8YaSYdXFVHSIc+6tEhy2oEhMMQYOWrJS2ThfFOuckq5gDOZoQwKWV8oKwkpJ2n1raSTJk/5UpAgwaihCTzknzV2dCayR7oNEJBDh8NeMOiEfVXM55k4aZEMLpoEJFzLdMIwd0SEaeApJIEdOLDmYM+jSkAVxB44rkqXk8/uzhY+RmgSSdmQXaYCBDA9cNYZIJR47ijOIJFL/tcHDMmvvTI5gwOqkyAAiMUDMIJE6+bDuapKZPFgJrsZsIIJwIq78XMpOy8XpeAqH1oImDAd/NGMRYHcWQ51nk90QWKYjyPAWNGsRZfgmuMCZOk/MTcTcwxT5wa+aAwQQigk5yvVfuBIoR9jqvzNqH0KwfE1CZgaHMZeV/8p3ESIVyJJY1GG6hhmICTuDpGs9jFEHFlnA18Nb8WTA0BhRqMrzWSJYsyniYzVq0QeT6UeA5kCE54loMTETBPvVGRm2CLO7BCImPNkAy68fHFF5DxtazRkcCxSF0OqnIEwa57rYk4d9UnV0D8uquXZpK4wlmgUPZ+6vwQdQeqSwelMKObAUYJeOybqVXqfpZYiec7sWTguj1QDAjpmKgEjyDKO6ohgCJSrARmBEfWogSwQZZoWSLhkHqqZNdSx9ixxX3l8VYVm7GSilSvNZREkFOSgCUAM6eUqqmoYhjnFgQAUCRP4sUtMRkz1T4V2hfuu4ykBl9aCQIwDLnOdNkdJQICOqoiQQE2WYuFCsE5+BswwnEFgEQmX/amiy5lIaiRzz1U5aMTuLIPyDMXILXXNz3R6pojPLjVA6veLMjJlY3UEQq5mkAkYPCkHAcZN0W8GBuhMy5XiiDIo0HiI1LWNTHbFgMmHed2BBVMTzX5FiWakgE3AriVApicfNPbwh/5zY5MJkQjrdMFGJIRPkphBc4PoqJw/OaYcPJjuzWTC1NyhCDA69VWvBUCqcBIo2v1uOQ0A19aoBHEuUbzWLPlAn4skAcpDeSnGcJSGTdlP1ubIB4olEwA+rBkMuKTIhYdWpDs1QLMAOLKdlBV+yqkeGeaeAOGSqgTVmSSpqWmjXOJoANcEGIHEz96QiuCZh/FxxAnOA1HOzsPgERUgZLkjLvEp9K+Cvbt7qxrcdPZSQU8D9FkOc0Yv6Vy1vIL6YsEqeHMeH4p9wnDDFAUxkQ7aE5m4G5zip9VPpRpRpNEZY33MV/dMwCmAIg+K2LYPAfIx6TVHPYV+ViPitBVzMPt2/EV9V+H3pnrm4WeMgk2oYY8vxXtdBhgND/GunO5mJbi4DWNLBoJAqDHxIzhxuukFRZV7ycx0PuoErGIrycWXABzjOdOjdU97pgdorkjfmbChXzonxhOKgkwIieOIyU6tYEQ8uTRMr1sXugJeSn5SjU3wH2ag8Ksf1il1EihDGmU1DYyShpKLHwmmKCQAcH6qwJBgxH80QDO1Zq6IwjCRWjuc4D6vuzpAnQMpThopgSaXWeQsDzm5UA+aCMZNH8VLhuUiJ9UMIOEFl6aq5k4SodEzlcfXFVDLIUMp8XEQwcjDRmI7KRiIoSab4WTzwHmzsccsij4KSQjZfR3Sho4AYh75rWaTJJ76FNiRBIIksTAvW/JQptcU4/mKlQJCQOeaJWKwnax+KBwY0IY90qkKU4ntfNViNzLD31QVmNRA+lwQ0DrmwYCAbDfu6bVy1EapxXSGZsjll0G6HgRYxgO2KCzHSLDlIkTGiipgrvpF75oK7DAdFyEoDM9UQmHt20GRh7auQZfvRElJY+GM1isCetVlEubOHHcMTUWUBGuLIBsYGK8C9hREeDAcPdY6OaXCdzckBQGcJ8XCH0OEqWlPNDkrzNbiRGZeqRBbeC/zRD5FCjLrFlB8QaSyCN0ZENPZxYnCxgRFCkWKcRSsSJ9ZjZ5EPDpsVZcrMM8XQTPqiQhaxukm7ZHNzIFZPFCjAcIKtsccJxY/a65Dr6UFaZ24y4CrIJKhMHGT1QSWaRAHU5sIhG1lF9U8EO31EeKpMaTOV+LM41cYQmQzB5oBlt00YEMssBmbgEg4hwmCZ3ZSWwCl+wlW3luXP0r5dofxOftQIBdkZ8yUa1ToJl91cg4SE/g90w0RIB54+IpFe0DDvLj70zBMBB6XPwK+xeYG8pX92QImDGPw+s0AshM+xYOsHGbAAnhkQutnB1OeanBoMkchLhz528WJ6gr9k1iHt7p3XIf1qmqEWUBHTSCZhTPhoyskJgxqXT/AAaySGC0XYjHrT6uZyMIOFhnwNNMYLQ7I9z/AO3kJkGAc/5w9VqKBmWXeXnz/WxYCqzsg8eQ4/d1LKaX31vi57YFQCs+2MfT1TgBkXxB13VBTFI5p1PTv90JTiVI+x9+qNhkyPUl4VsU5Er58K0oLu0T6rNSXhYzp0VIHOvwsW3kiFVBYVwTFMmcgYqTpJgeaEdPgSpxCQob8VaAlCMZ+a5yAbCxSRLHVm0sOhLPL8VzevW/mh4IfFnETEBc+7HCQ8sBxOd1sOZVYh5YsB2h2CeVcFOD2BGXUG6yAER4vRmtsfBhNFqLaMp5WGxJHMDy4HYep9UODXBy7+bII7+RDv3W7AIWf7mlEsiGI7163ShbozGJitOyoNUAgb9/FLITSOIUpXKUgsbgopiQA1ck8rObkST5M1zg+IikJ1e6kgXZaxrhcixMQIojNcx4DT9TisFB3makmlGM1pPVVlPbuhMRHWbkhnzfZPhsrmNnFlCR+aYIQyQz9bDA5Q18PFoJVzm4WbgI8GU/SkLC4xqwIAGQndEEL+9gVyQiMtkIwMxjiwWAmeShIGRdkpIgAm2Z8+KwMwg51QlacDjs5pqZmCTPryVAFAQUPQz0c1jgQT5KgquxJWs2BCLxcATiJnVCLZ+4VU1FgbM0gMGIgvvxmotIJWbxx+br2OCuv2nFGBpxMB8NgoumQevrUl0NRhqMhTa4ByU7WPIkmRDo61UNRQyEzETCHIfTqwUqyx7LgO+tlI+EZgd57PEVy6QGSeeDH3swEcyacYISeWqihCOOrO32oyCcp7Bhx43UlBwXIvA4e7CAQEvto/AmjJtyRkhi1z5phGHLE8U4nKTUhn1SjCBFifLnvq89LLrTGBzHR9KpLCCldRmB96CSUN0DkQYeGmlByxCdSiNNHxTsgbRwcpTEsUQcJkhfDP1Meqyj7Vz9Aur2TIfo1Grbyv4DdOzyU/FEIv8A6+TFb4pE3hyHEOK5KzCSSIet2MdZ94sAfdQHJAnpcUVEvCxJ6/viklJ6Isdef34aYyLkyEv7/PdgUwbixxzs+596WjeE0fwfzzYDNIjT5/v5M1CLG5JEJ47/ALkr6COtuPP+fe5xkiSZ+SsBeAGGTdxZxsPm4TNMJEz68fS5noEwTEfOKP4rN4Hc+fj8VvlCAhHpKkih6iLwWGV0ZsIEzjCxLJthqwwOputDWqOENBFzQZnDnGbKh4Qax+q4FUqxeWYPvZOzyHIMRLX0s0h5GZDCA+pUuXuBJ0SY+jQsU7QT5SfilIQTEFIeQ6k/dcRJ4TP5ocZkfWAZqtGhMLwzhqkmsSvnLiT3mgwyMiYOmoGIGIYes2QsunnFOYOEqCiMhuIKo5XALPysEGaRxkPdQCgADHFFyXEGayliOLtIBoxj/LE3CQnXu4wldHmkkmap7oAkEAOmwhMxljuxyZKe1CVIQXpuciT1YRCOFXLDeYskc3gSYy0JBIMWUo154rKn1qzjM3M+rzxR8DPmrWiTHdnkxLsfzYI76AX6VCBMoTH5qRnTIZoQQYSrCdRVkhfLdznxZThsBkgwN0Amyb6owiPijEHqNUMwOZqECTH0rRszqbCGDrhuDdIivijjhW4Wae1xqLzQr1Pq40oIgGOMNkGOjnmM591LCpisOoY423StQGbzROgAl1RdMMtDPQUACKIGE9NhHWUEA9goHxDFgO8MQjtPD/zFleaRTfYnL40errXROc9Mfo/1y2CcM8unx9d2NcB9j/TuNfQbMD19zGT0fPQ8qUZmXERox7zWgPgSj0R+aE3pKMXyLFgRTIqQ7H+LBYHZHyhmfrWgHk5f4oNodJ7Cjj99WMtUhk9I6eKHZbDDvZiJp9yKk2F2wPDiOeKdOfDrxzPJjuLEHPEsz048RipCiWWXSMx8vmoQsMjgLsxl1CYpwmIoqzw5jx7qYHNBZfIEmTzFiGRDnDG5Yw63U6AYMMYbcTFncW2Ydk8WClBRUH3/ANhfpqlomB8pP5vIGch402XZTEGA+SKKR0MynErx79ZuYMfGBmGJjx9rCLjDEETw/uuFgMshYenn80gHrGpOJvWQjADrnv8As5sDFSYUT39/6bsBghgk/v8AfmwoSHEA+eHz9biyyDGQ4P73+LLiwW95DRz5nVIEEwvZxh2dU4VCSfJ3SKTYci3HUXLTMqympAx1kWwxKCmB7WkQiFgF51l9rivcTMdY2/NWsVJxJxO7p7pKE+J5oJRBGcB77pWTJ/ub4QRlfXe7HOymMPj1WDZmyae6/Ce0x1qj2GfJ9KAu61Bg5oxUTpI8aTFQMMUpJRmYctDgOMdgHS4uOokPGAxxRghpK5jqwKRM+aYeAJ75sEYT9aTClG7GMIThzSJURIx9HD80QZyGQCZjGk/FR4Mnlhxn7VCcpwpcaiNRQBXCUD6ISmEEUwfovhCC791zTxMImaMqhEmnuxKQlCv0oyYkoRxzSQCWYgyuopgXjgeaGdRMe6M4t/dFzEe7EE+KrKIj3TDCOWMUBzCdlP8AAYFIqiKeMVcnHc10wfDawFlQNXgidQauQMnvppEKZdlgIsooKm51dgoMGOLicwnFjJLDc5puyR0w2SfMS4wzJvLYoXOadnOyCGmyHOQIc/agBuHyTtqgQ1l1I9fSuwQEACuLGZFYEJzEuG8c0JRE1lPmKrlrIGdTrz8XEVQ77e7ES1JrSKhPJ5o5jCUIHPKToj6UNyYSSHDYeY/VKtKIKQPh490KZYhEyPLmPOD9xTEkJd+niHxPuqKSal5X9fufjoGQaBwdHnqA/iaUEYzw9PmkE5B77JVDZgJP0y/SKKIIQDIKl5YXV2R6AlODl+xZByBkIpy9vmyGSTybbIoczY+HigIykgk3CjPu6h1L0MYJnHl+KNLRFHPYmYcP3ugF6m++X2aAqMuM+08/usaEWYNLcZ16cuIuB2oMiOhOvb4aggmvEheHfgwJwtYqJUuZct2/hyNTCQGRtOwTXkY7C74iSAjopgmfxDV5IqCUHzz9w6anyopx8No+MPMWKAoEAPA6weN9TUjJVFJB1n6uOSzYYkyeBjfnT3XswqBplupHhuLf3AQM58PH0bKqCQ5xCa6ogovBNAwEfM/qgoBGOmuFlYLTrdMc8huXFhfKcE66scDQdXFVQ3iOU5nfWK8hzAaZJQnHjcUJWpKMR0M992MDZkT+05/pWSBS5Px7d2XhJLlnz06/mmQPHGX2GbgRFyspoHq86ylZiV0bt0Htu40aSBiIMG6KZCCID9U2kijGZofcAJ2X48UKkFUX92BKEBOya6JbQGii2W0wfS8Ne/469BCDMbPE7psTJoGtZJ3YK9MEkPVnFFGAmmXBzPNE0om4VoOXMRTgko9Tc2AMgfd3TMDkO6sIlWm3wUhcB6QfxRnTlATsKVmTEANQ2E8Vgp3juWrXCBmOayXVjlTwQyYDNWx8GETcXMJjHPFFcqfD/FgGTP8ASKoSxiJifqUwEgZIL+6rE5KlRIAGCAKElheBsYuWQclKRIO5o4UmnvDIuYsY3YBu+qnkrl4sigoxJmfFIABJ3FlkIMkyP1TIQXim4wBYWCtagGO6hESG5qlJ3jMxVGDrfTQZGUDGSzKhjMRmzYxwxLS4djKT80KAmkcJphEhgIkfMWMxJlGR5ioapNJz4miCgs5Muf3Z1sNCcd/NyzjDyjmxlwBLHP8AtYmdWY4OqqkWELk5qCEM4YmtkXMeAHIEAnlY9WdV8MRlw4chR5JSA1OZOeJ6ogZupZk7RlPofuCQ0TSvrqPQ+6IBZJm35PzlNfTBYWC/e8O4qW6eNFdNMuCIBwcHWpOJnWijIMwVe+DzZ4SGAAA6ArLiPRVSctHCWqAOoyI5KDFoxhP9ZqR8AgLrqMj1800UjQUmSXSRw5w+7ANhgz5T1yoz3fIMtxO/bHUUiAGEkZ6If7aaBTkdEvgJ3HbDhqFFiQzMD7r9B5i6FmRJo5Ub9M9lhk5JqT76R5JXIWAEsw5NenQsakXIGkYkzPB5nvnslWZBlOI4emf22qYMw5OQ1jcvHPTUKkgTxtuufXsN0imwCa/24z6eKk4Vg4jk8eGxMaCRhNCy+UsjBp6qOSySjmBD50ZR2UOSa1YORDxoMGAaBw8V4K+917mJcEgj4aQDISTxciuTwlkHVTGEpndhFAlnnD8WNoCDPFJQpZF9qWaK/QVZBQhFmJRrgMaRtnid08LCs+ylr4o0kKsGmrCHNjwfFbrMieFhuR4eMLNrCiHlz6vdZDCGTzeHGKJDyJ7VkCQk6lXTUmCsHHdkl4YR8UAyWu3myV+BKKAAAcOHb3ZdqJn8o8UyxnEb8zVQMTg4f5rMdHFB0DkGK3GA0WaIRGHfNVASliGTJyvdzDvOeZmwgvwqRChh0XAMBJOX+5qOqNTIPeLKSkxnqzMwlyHVYUJMZ4obUhhNUEhThlF5Z8wjH1LHXNh4PpFNHDrSfhsrkD5n5KuEL5A/axqI+Qe0aJkRgVQ9c2YDEskj6VaxITUCH3KsUOsb80g5AUFWEnjs1ZQI4UWORfkqBAETtQ7o1SE4SvsuZZC2JVgmPsKSWAdaWRQyw6aDnfGs0AEY5UFRwTM8qEEeQI/2wBHAmCq7EJZd/WiKeMgfzWLm4sDvNOaTRgF29WWCmZBHzFgAHaQbCYiieP5qWMzOooUGAqAGcZSJ6sJvkcRnLhSC4s/SvyAZCTeMoXWZ4w4JBv7VOHwGUPuJ9D9hySJqEvxx9JasAMZnR88nkxr6Fto0uZ+ShowITKth59t1KpWY/ui6PP4VoU2UzFfzJv3esa7KAYgxGazI3Bg90NyqLGN9KHFxDHBEiddVTpadEZNMDHldVefCjIbjqOd2MDQ8QiQ07H5xc6CMvRjodsOFrnPGHnBoeHwPNlDKTlGYucbfDDkYvFaIkgHMj8PkqFmyKCXa2B5yvFYMlHu6y+w41CVIS3YZ8Paf6yoCjMtxHD0jvjchYI5EB2Wje3jPpdVZxmHXBvjE849nNhkgQA8fPz7jOE1cMHYhiH8/Xw7pMgcqYjtcfinW+SMPABrg6qh1ZeKTgQcoyezVF5SZTB3yNWYFIhd3qdX9kZGI1TbzcrJjbjW6ANGTLRw8PiyUKRS4c1yhIjegmVlTB2mpENNqKwyEDM3cyVwgbypTmVJAIlzcTElNLBvEZ+1F4DyEE8QHVYQAaM4+1XxdEgfqkQWDJAw1swyItikmUJXcBFcQZDzSJEfN3CymNiQfIWagSuQ2zqLOgyAShjEFIrnbYhn4rZKx7j6RT5ocgYPtcz4nWH0vJNiE/hapZCMOighYnOdWSZHWeaMbPC5op1GCXFWQCZ5SsgMDQtLpKgEIGMObCIh8hC3QKZZ6oOVDFkkyCc/ixVJkI1TAY3hiiU44gvgRqbCQk5mlIySYeKoWpMKkuABjxTQAztIaSID0YmLEXbnFNYsuFBiU3Ao+6mwWpQQ+7IQMkZ7ebl+xEBP+3GYDCCQd6qDE5ywGHNA0gcGJG/FKng1KTQCxQDz97PNe3P8AfdYzhDJP34uEHWJQ5+leEc9iPgr22kghosLwIVe5pOYxmKuRIJGJCrRma2fulGB5hB/FNiMIZCdz1QR3LC085xQsUSqV8S+7QyNrFpPGNfWgvIJMXWrJCLdx5FYcOsKjvmmUWMTs+thzFyAXrH9zVcpQsz6q1YLIz9hxHoqKn4ZLIN4d+bGEQqAZDvU2AwkzKCHxGvi4VoJq5Is9c/zZ/HQQDmWCvpSJwv8ApMmcgiealehCT7kqvZlTM+aZfDH+G4BXr/DcHHrE/loNo9fyUaYkCXPiGac9VvhSSBN5IS/QoaAUynwqZ8682UUPohcn0xciFmoODL5uIpRaHQBvIZ+FKVwEQQkYlf57smABAlOXBiZ42RRTMwESHczM9lEgJEZA420xkYer4oZujQJp4YclF5UbZkvD+myycGOMS3jgnsy5ibzAXDgW94PTlxFcxktubUHrt4huzC5ny9HZT6I5rKTBM36RruCNyVkJNELq0b59x0mrCuyl8HHcv1zkpBng04B+0P0zROYJtiP9tb7Rhwfr+4psB0IGSpoInIzlqzMZnMB8UKgBtKFCkUaDM04TJAZ4R5q8BZmQPPxSPKt4A94kZoqqWwKe/wDy5BEwsH2dPi785iCmajl+tZAAZVdULbMSfcQoMzQAMhwy4c8E3HhHKj2jU/Fi65sk3PTU8CyzK/Fj19bEUKKRWaT23IHJOn01kHCAMZzTukbIyGKiIDEyvNOEwA0XYjDgld1BEUYiqRiZDMeVDTAmdlckgFAxA9PbRcTdFxYXLJieqpM5ZmwV5PqHdR3jMBOm6VGJFzeJWA1xQScY5oBcFmL8M3YzEOq0IM9bpSB4ThrKD6tZEpLUlMo3nx6uAmmwPwLNRmBTKftrMDhBjTuxo9OST1BqsTUd6ElXCRgWGasKBkEcj+6QSWo2PbPFnLocYQ/SaMKC9ovqm0aBY+pXOcWAysfw8man8vaZfnilRDwlMn82IOQMgR96ZEEbWPdzP0bD6s7EYZ589FMxLFKPZ/JRxycSWAIQH3r9EhAffNe1tuIgpNuk/djjJHdkwCWSzQCr5kT9a9KTQDidTEOvFGhyCeXzZpIziFBwUD6yLkkqQiJRenXOaaQCxA6WAPNYbSER8pm6x84T2EByZB8tPYWkCRg3mOFGBAYBm8wk+zNg8EXSTrL9WKxylHXl5Y/Fz5nMnI7CNWCp08ZalKDhgFZE5/vukKUUzsWxxjr6UwpKAWP01/LYTiJMfZ9fSlSzlhm4zp7zSDwTQOmXD20EXCUvsAM/NnZamgCwAs4O2x1PLBHElh8JI4amDGJgzGW/OT6UUgASke4ZRxm7KuSjUHgmP7bN2KcoxE/Wn4nkoxbAwh2YYTGyVGYogDGRBl25wenLMNF5Gq4mby/tppAWBwnoZZh1pGJsShS50zrRJuOzCMjTOIw7vwd9mHMlhkQUEdejrP0zhK4SZcYmR+8/tyWAmACDoO3qH6ZyFMdJKHh/n3zhdUEzFDqG3x9PZzZ/eM/S6ePx00s/AdhxvKBrmKZQwiJxGi+8WZSVnINRxFmliSYcbxQJEaATHUrVGcsBCfCd2QxnYbj13WBAbA8ITVhQTGMS4RNfSh5Mk0NZlxs6suZbwn0KrPLmS5BU7Va9nhBdoiXjM0U4GyCxl4KuQUykTsqJmskw/DS/hj90USvUf3Y/zQ7y96Z+qGDbzFHa/pf1dLXJTAwfeksMf0zF/KgX9wR+pq1saMCE3PmiTY7KVjmG8TWJOtI13VjDllyQFgCKhCMTIWQ0CBPu5nGICPETcJAM+BZ6a4RBvdEDAa3ugAxE2aKhkTlFwmC3GZ6bMCEhY5KuGhlxM+O7iI3vfNYSDDDYAX3c0joNxJOJ1ZE6m00CQybxNwcw2O9VGdySLXGICkPE/m5wMGmNAVL70yQQIZX8WIQy8GhAn9DPuvDuxhFgg5kCF54O6ZcqEmHnH4sCBqMOTjosYT1diKpSQYZwFKLDLDYAahDMhigkKMrORmpMp1lBDuxMRhwRPrizpHCiRcrhMHb3FGNqIIHj1VCRQxhnxi5dsJ8x4oC4ZKMkdnPxQYkwMAlxn8HNkRnOxOhGH5aVJyDNSKFlACc3GfFWlAlln5YqxHMDMea5SEyyNMmPrRAyocVLwnqbNnLA8LCUD/DfFVM4sm0QCuDM+fNxsGqMkxnaKXz4WPxARA7hn8UUWU9zxQBipki7x/OfNQBIygOmT9stZKrMwYwr65B89jWG0QhIdzyeSsVjopozHfpx6r+aCGNjnXOHFivKHj4+Hw4qUK0yu4c08zjwn+1QlWPLFzoBlmaBXsxc9BCYkP7qq88Ep8RXZ2dZr4yaRPoS/Wm4ED6n90+lyL8Nh0Rjixuy1WTKiT60PESjcdYKMcMRGZ3rSgEc7UcHpyyeNUIY55uY4ysfc7oVlmqJjRkz735szh5xgD0mfJHmbDYAAohybb8EPJcYoNAvvD1nwlXsy0+cuUfnfuoYhQwByuJx8R2G6qEyghHy/n1wuRBSEIg3vfqPZzcxr2I4+31x5ogUstCOVYfaH3QkEIpu2AgfE3EyKFBMOT0cnxSmNIA9cUHCItiFQElw6ZhVCfaVMIPCAzNbBAwEQVdBrqR/NDXI0IRH3pxTTKheaRCYhCZTOr06EE8EYPFwUZRqoCYfH+bgPT+9XJoBP9YswNup/wBsUCISzNzODQ8T+6UTNQcXTDuyZIeF4shwjy6rZHeUKOiCTIME/duSpnJyRYgADozHExZxMmDY6SKRah4MdVxRkGjxcaTDENjxjCF1mzUzjKaJNjDPzXkId4yk90JOB4BO7jpCMZ/00jyNMySUcQC42k/vFMQmdogrBkojcNgQWJFjzZgsfzSYksmZ4pzRRJ4BP8UYGMgZ9JUMEhhse/FWVzJhgTjzcIaTp8RVEwCXpLqkDlSEqDmimkAyMY/fNVk4JxOZrYMKKmTMbq2iOmTyqsjHlxVIZ1c51XJedhglqKKqhw1Q04uV4ohgO5mhk2IZa7qLcokj+7qdYyETUUgPPOxpQZFIDquIxb29RVa+AAHndfJA1RYJdsXKRgkjJ3Nnr5Yyo7IP1cDhiy8O1OY+EwSOnXNR1cgYY5m6YEgVkilyNcQx9aoXAzmMPy0YCgZB5juypZQIk6kbPKsu1O1RZolKvU9PX1EtAXtQj7VBnB1VNjtRC/ZGHOk5uZJFJfSOJ84pxXvkA5I9Ee7wLyGRw5FzMYlw5mjDr038Hl51VyA6t5xWh1Sdv3ye6qosSC14H8NhIC4Oo9denFaMSUDES/p+1lAQ5WML9e9erqJGQY8jb5rkAWJKCQOc2DCmVaSVTExxRwQnDv0q5sIMnEgRx5qyJO3KSGcXG4XCn81kpOTRO+L+sH9NJAZQCEDPdafV8/VZQZsW3GSp9uEKFMc01Yy5k/Wk4UNJI58Zq1+KP6Waw4QAyiJnq6RZ6aBMGIB0xRD4AZCxw2HFBgFT7zRlOTTvz2qaEhgSrmANPVwFlNM9pgnKY80IPOUKcZTcdWaXUsl1q2gjY4lxYcGRmTUSykSQT2xSZ8jmO6IhI5WCbLJJ+aMDyzToWZCD6QWP3TnBVxx9qndpcHpow4Zi5pWyDY0mEWqQDGRcvh6oCgE66JwvmvwHOZKQxJ7qIuGgnxPFURoZoyjEk4pMFoIricd1z2eyrswkaohBhPIyfqzRECiWCzGPEI3/ALYGhQkCHt7+15QIZHgxr92KY0pAIOrkEoDXv/KgnUZjHGDSnnmmWYgxzoph7ACYd9VUQKmZML/fzRgs5URCpW8gS4n1QnQELdUeYhB/YpDrRBOWyhIlxyP43ccwQyRmTQAg1Bo8Wc4CAiWOKugJJInfEVPmSDGc0ARMATrLinjIgBOVIioqUyKCPZWMCcpwC8lXjRCRBHcaptEBCe3nm47CYKxmsSKyGTLis0SrAy4fNKzHbHFZEQ0ZaEMsah5skrttqRcsQkYrsAsRyT4pUgnvPU5qWRIsKyIR8w1PkmQZxjmz4iZN2fRQhaR5KWLQgE4VIUEnTAu/VE80AM/VriHCRA+/FhyZEnMTHEBuhrSYCCQPNSUQTLUKAYmcp+tnK3ovf/lEKdg2UCR0GbIZBMQlVBLKAGVpopZkVV+z9hUMieVlrK0JTIXULZokS6jquHh/NXOSUszcEwna49U07LhHgNnoixCuclkx4azBLuaWQL2wxtXJ4olB1xF1tppVi4HdoV1DkYtD2/D3SBCXB4+fyunsQGpejGPTiuDAZmYPuJX2o1DFBM5Y8PerC92MV7TdwUJiKXYNipGWNEtnanIGPkrLknEPg4+tx1LRL9qdm8oYH3shr8OKCKeQn7sxAEIAfq10EEiX91mDNrqHujoxQTTgQ23Cfemt4Z7XDn3RUaJACIJp3Un7H8lUWkIBMa1XEkDEcszMt/amgiYEYkkdjx97q6WyLO4af7BQ3uMiIhpNE5kseSXBkU0WeuYrEVEJE/JyP6syjIORax53clkGKDhrKDLyJRAZXYgn5sq5yZ38VFDch9vfizCSjDsd+CsULiEY3KzlWDJRsSfeyEtkkB7TNAnpJHDUvBbSW9f7dp8JVgdRj/aZFsgKA9YTxiyS/TxGMTGj6Nhk9winzJHNzZAOiZmfe7gw+dxPWMSfSwRAmhyZ19rEhyweRHB4rgybm0nkfBxzSLNQUgd96ZKsFMJEM+55p4RgDgfMU3iJUEivJIJMMSxn6NTTzgHb+bNwHBQ1ETVVGBHAhHX+1DOKc7396mbBnLwVaBgSqnWiuMiZRYKcVCZgY/mzbAEMIGP9piOTBhLwI/dj3QRkrynuyxOaLJnqlKmLCEi/nFJsAkJJcniicBhdMmt0BWAezi4xKBExn904gGiA/MdRZAoM30H80KskzCaKoEIQhn6cVLGBLR4wlgsTDtlbFFwZl5sJKTONq5GZIG6hAzAxZDUgJXH7qkgQvmKhw5RBCgEnYcrpw2YYLDkIeqBm+Rwx/SjOmGxLF1CzM8n8UQBgb4M78VgEOofvim4RG/xvaMhxNZFTd70/S5IwRSJ0PqylmJp6JCNGuGon6GosJdDBtLizmdhJOHuqinGWI9YpKVBjGZeNzYGzO2T5y/BXcOgpI4jkHnbYjeX7FV8B2iwmPDP0oRyRhu/VhEUCYY0IBJlFsd615sYMcpg2mcnmox6WCMN5ZRRZToCTeVbl5XF4J56r0hgwHTg2e2ZgxUiqsRAy51tuuIgACBYFnUIrjzkVHhzhOsWIUQPI6On80wLRIIlT5MnhzZhkhgTl6JPuphlOUwHjx6cNEKjVQmDycvs+LmO89NJMdM48XGHELyJ+CyiTkpxqsp7a/FnwxKg/epGQkPZ80TF2TggqeSEIggqzCwoD4rQa0CRMPu4SQRJDo5DYyRQvGmlVMZ4ASGHKoniGquVHQfFZGpyaKaJrZMv1uTQN1+Ip0ggECygMCGJ0qu+wMRnu75rBVhGeICA9bqWnRORIynr+xT/RT6kf4+9jTkKC9pydxnxQnAiBaYAPmhKsSSpusWYyUVBhS4PNjaWZQJ9Rp3IogUpSAMIhZ6ni7eDMML5jZmzMlPhghkzSJGyZJnmrs04o+d6uBAgEJYzH7sClndCZjnR9KwxoWYQ6fFi3gNMRpVNJT4DhlyG2Hk+9IBYGtMBzsonLSgZ2mI3dMbtxx4d5aZKjOTSckJqzkmfk52Sf+WcU8mSvuDil48xn2HuskYOqPwz9uKHAHCWfSawNUhKynUId1EM6JlP38WUvS0x24jn7WWdJYAkeayErhmvxGIKzjCQxPsrAhIiyPp5opZxIJfz6qz6zgxU6Z0gB7po2WUg+8zV9oAB5d5siGDnQ7nMersSojOQFcx3QXQwLJHQfuhoCCX7V/Jxyh8xqzldSRJ+DE2JMuWCMeD9WGCF8IPO6sUgbw/sV1lkTIkVhEpkxRcAgyO2qSQcgGqDAmgO/NbsYFAwboiIpLxloCQJgYw2HJcUjK2TkbK81XkTmrgP6XW3bISSwkAWWZx80R5Wh4pPBI9vWqahKay+lWQYxQImhARPsUqo8xHqrDIJwWapCHp6rSCEC5OUjrUWNAmKgn1YT3kKJqYokYkB6uBLXJhjEZFdV8JGnvhWAauPoBafB+6zzcDQ7LMeZosgkGg20dFfnEU0nZWOMQ7sAqIzBxs239q0UHXM7o8GHDiiRzsCgTnB2GNeKILkYAOl9ftSVJnEGvIIaAxUCZ0+2mNWJ4SVwG0eMuCnjIq/12H11Q+qCuD4Y7jWrM0NuEjwTP2M3MBEyMKQ2HmkB3zQO/BlmZzHObKtAkhwr8mJOLKMbUE9I8O6NhCnMTqEDDWFXDKcQgeD5fNJCS4Z/3+aKDxt+vJ4bAO3UOjx16afZ8iE+hceyOks7xZG5DuI+TpboE88jcGThaA9AvB+huipOz0XJd/iLIHj+GuYIqUMEDzQnnr+CigQRYRhomxH1tw9MPSxOKi4PLY8U4fq3RP8AwKULh0rpgDOfE+R1Yix25HGj4+3VgCSjZ4/7Oe9LkmQbRyy/T1jrazYYAHQbd/3tpc1KoiQeT+ftUwagmRxB/O/LcCZc4OnrhzXJ8RQcLrw6swxSYEQ8tAmS5YhzFfYHo5cQ8HkslmSD9YfPNlJwwEi/m8teBkB6KW1VjwJrAQASwpqhAD4sI1dmDJQ2SnkKTUgUMTMme/VBDIDB+nmrByZgDvinAMETAgxj4qsALhNf3NgC5CcIMeOaEhnRy/2OLJdscfr9buMp3Bz5KoBJcD+RQqqdLHruxYshwCdvk3es4FKfolePlAUZ8nB96qXPm7nM4wO4oeBdkMUcdY+lMk9rqGAEQ+XFnwClfhjqLoDEzSU9GaMhlvdG6ZolyMO7CZNMxz+7u2LCbh2enqsE0BAwJ6uOJBsw+gokwY0c76uMBKeMFWPPDkFjgLCDg9lTJKJxg9UkciehXzxXBKJ3miVFUn2UKABKUS/evUE8Es+zXxZsXeZ6o8qA0STiasGQiFeQIip+9UhkJB1NEslxp3UQSXZiM8F13ipWWgKHSNTQJMpCmGuYEErAPpBZNSbkc47A+9cdEQMogZcGarMgQKJ9K4g/I6ZqEInQ396jMQ6cs0QQ8smmoJ0h1BRUIM5hVAkBKvVyhT2NfAyWFAVgY6Ft7bJxUZC9pgZ9RSVgSOY5cpNTIRq1Ptt9rlGRwDA8ud2aPMjYSPcKbANzEotusaeLNEOJC4/oWeIs3a8ZqjoISOaiDEQM56ZbnmQj+jUEsWIwezG61MQ5iD5YzS7MwIeYwavnnBD6WXWUlgeYstspko9AZ90Y4zhjzA/FZBInAGayCWaROCMZ7PfK4foBZXVKzHMQRj+9Fik5H9VLLkUkT5o4QCGXnLEBjuwosIjGZqBU7eyn6LlVQEUvWqYwyJerwOhsQ6yVxjRzTnKWZVFZlkDxAD60IIACD+CkIriYH4KJn65pIzDeZVh4y/WmoQEFR0q17b4qaHQA0Y2CO85q9kQWxjtzEtjDo/gr5AwO9k7pmRpAmGgcfUz5KrkATgNAnPjfZbKjAgxHj6fQ6tAwvI/v9c96UtWR8L+uMdbVtAb9EBv+77bMQgEDMxBgk8fixjpBtfk9GG5Z8T2DEsr62EFgSDJJk15Oa6UXGPTHzc/CnmBHLcYSQEAPFWxl3MUq4oOaIvpYxJYoPFEp0IDZgI06Vi6MnAwMYnHG90Qhoa3PXe91HAPJURgdfFFJRLo074ao0gLkjmf9apwy5T+p5reCTY59x+rIMYpYf9syCHI4PuxEpmLDj+/Wzod8mofd1eFnDL7jdcKF0ucebDUawSwiOYxij2BBGgHB7M0JGlk53/LQnLCB1ZAEUmcUiANTqhECBgzqKihhXk8TEHuvBLHDp5pXhIcSL5rZBpnx6akQQes953VALDIfisSL2rFhUDEH9RZ8MBgAYjeLOjJtHXHVkAVi5PdGDErb7UUA4ARIiCNe7AkiBKa7poYIwNtkkmzCSjzV4EYS7WNfzYIMyCnKxvViIlTCQ+dXBBtS1ndYjyLImKw3PBDVfCBchqp1VE50f6KiIYEclTAG4aowApcxmwfoSMxcoWjO6bImfJUssID6HxZB8YzYERnlrSTKAZXfmnCYrj582TgSCiw7PpUBJw4LvcvFkGByVPJZKDZiOFDjDMdvetVMBQGIFn7arBUSAG3qhQgAk5nrdYMZmXv1v70lkREqOHxVrsh0GWyl4PFUsE90Q+y2QwNhyNw8xTjpoUOI14tj5s2ECKn0c1R7YEis5Gj3YlE0zWXbEzJtGceqAOGmIvykfeK6WChgXqfDyTQA0skHScqQ0exM/IeLFVpBM9K4Phrb8kSh8wk9uKDBLFmR1WLgFiZzdnJwWElPLDNlDq5dbkiicnZ6sIE84UCfBjNGyiGNz7leQmwP8TZo12GD1ReLoED0fJ6qwQJIPjDv4PrZiWs1JwiYY15tKyAQh7MMo7n1Y9MoQfliF8v0r48kkv5J5V4FT8CfBgDMGMwtxKYyDE1LE3ThwurGZQ0w1I9fc5rqgSEwAfhsGUDMLYJQiHYwyEH6UGaopoDjjMcO+qBS2WGj6/V3zNKxYg84xpNf+RTmRGY2XbhY/fM1NkeAhvx/uqiZZWQSPA/u5uew4DXgcyEfHkqRpwgOGhNnpPVVrNjQHZzL1UANxoQOVO45osyMEDCjGOMNNICxFZlHMy2eZYOorbBERjhzUiR6BI7grBIpyPqQc+N2cggWUQ8xi+KJKEFYb1f8qWgmKR+/4sszg8zc0+sVdlQConSGPVepIXBowyE+jT5cIks/RQFE4AHMeK3hHOBz4aSpY69zOQ808LzxK+VZlc7YZTopBYsQkiPt6pmyOEH4dcWAzGwVPPmmZG9ozU5Bp/cXHaYlB+ObCsJneHhdeqc9dDKjc9/e58GIhn8cZjdI4SCYQm7AOBFDBg8VswAOS5huVgXYfL3QrT6OnzqzLE6ZFcBKG13S0JomYr8CSFgwKkOTOc8UKwMMEx5sCIxwbO6qyXIfgoUZOxl/5cNIzOM74erne92nqgRwViSfbSEDkek4oWIUMsE9UFEkkU47frRCJoMwD914KK85ahinYsxMyOkaWJloX6VQ1Eo2RWFA3YZf4phKBEJmGs4OIAbjqnABmUTdDAPKOaD4TtSWhJOwvKOqt8JhWviwhgFVmVnRYLXfCStWUx3Z2JABJsUJe5I8RSRcK7R/9oaytXepPzQHA6Y0OPtZ4STH6P1WQEuBJ3ZySEtGOrBfgqZz8IS8AicmHbjP2qoETg5O/wDLPESRn3m8erMKIH8E5x8UNmjCx0J+gfdRUiYYIznWI5S+LDIAwn5f7Z9JBgO8/iqvjlCR9d/FyhGXDx7f02MwYYOF9dfixsoHLof3sqsRJzDfy7/NRCMnLvx/7UKgoZ6/rziqoAgnJgO3r7lWhmzEVWJGJVxNkwoJgSDZgOvmzUDdIR4hr4+lR4usYPs6ccZuAIblP/p53VQSmx5lbEJEwrOzjEypxBRYIxOIjpn7cZq4Bow6FDEfCXNlGnkzy2S7dpXiwiUpXmSfuziqMyTSxZ7f9Xd6kkW0xxokSOd2SISkBzy9uJsgEgZMENSw+l8Sc/10+Dq48eneD9ZyVB75m+sfeqYH4GeuP/fFGBTkMfo1ZRhEIHM8jn6XUIkPyQbePvYAwRZMXXPP2oOBjJISezVcBRghlPE2FCBxS9OMXLgz7Dsn3BWTEmGiHm0kYURiY1nUeGwUhFWBH3mavGRFkxyafiKSgHuahNnuvKZ4YHQ8YKwAe2UHdMBLkMHb1d0RkRidjjzQ4BGYDs8P1rAjAxR88s+K0osDRefDRCZAcih2d5jH1sgxKS53SY8R0ZOTkqP1SBGXOKKOhN5P1RwAQx4VBQcsYuxXVLLBPJ4JoKEqQiyYPuqDhS5/QVuAyYK7Vh2zYLKmroJIaC35mvW7IFfmhkumZYJzFAS3SuswSE2UDtmPypNCizzJejP4j2+KDlOElPj61yhYhRy0L1YDZMgLMiYTHiyDRmJ3Z0SBFw+RUQjsDgP4opcyJS+gBnP0oDUxhp5ZIafdFRjnzSDIkmMpnms2Q4HHloo4r04M3BglC9WUc43Et4hUmIrQ8LzMZsIwcwNbAIIgRkoQwQXQz3GVpJNKmSi9UVAkIwhf1TJnILHqhkUxpk/9uUgiF7VglGOw3XyaA3G7jJCWeKkkGJnM3IyQiR+ri92UpT9iwlPAwD3sHx6qEOEgq6JcUaaN6SZqAoDyqMaAmStomYSaGcEfwuPhQJIPHa5GeS7u5dV8yW+Q9rVKEAGiPv46pAAAHUZ/morkPh/0rgLJ/p83H4hnFfHuxy7PSdQwcbfissEZ9J18mhbNVhMXbOjTwVpGmiH8EvOoPNZwBHfhqUZzPuuVfZvBgFSRaMYzm56Clgx0DHImpkErCUVdHT6YcVCKEM8A/K5zjdn2C5DL7Tj2cURCy5bZOjh/OLGgBYM4D3+mpEenyv5PxTOGJ2/xH6skDbU6P5+jekJMB5e3/YfNgyzsdvWf39azI4xL6Ov/AHxmyXJAf0/qUeHBcevf9kvDyzy6STMernJJCivk68uV81Nxkcbl8hvl4qxkzDmTgbes6so8NZTxJPajnWbFGJyULMoMtHmOLmlhYJOyYydKESSxOTrIz434uRAxbfhn7b8XIikEnYJpDcjMC8CST3mOorktnJjiDhPizDEZPxn+vFi9YhEy01v+6qMgK6eXn6WZySwT422VIkGX4LESzyeuLhkyFQystpEFHy/qD5rIilB774+nuj1hxFQ4gcxxNJ5Yk0jzhz96FAZ3T8Q4+9QXDkItxECWb8PviJmX/KrJDQz+Q+vm5IINYUYVYGQrZ8XsYk8T4q27UDTYMkSCOH5rAZkEGXuqcGsA53L6s0/oDlh2LAM6LKsQG04qKMIOyz1Y/eJMQQ/lLr6gF0cTW/kwqd02XZAKxoW1U51DgTVHkqoRpwMs+qeWQBSyca3cWS2YoXvWvUfzQvngmoTSJHMaqAgAGQGyB5eMR/lmZOPlYGcxnh/n+aVCXac1TO5DRNWCwaquQjjiwISTYvp22RbYkbPmrkRzDD6rYNwxDNCiE7Rrsr0XVEYEDB1Qrg5xdJodVABwSFhUCIZLqhpDwT5rIgBkuJeq45JDO4qzONEhGOL0vEZmLMyhwy/8bBrUUmmhlHK4mlQIOZh9rLgqZHLQwHOs2cIqDPgpOByh7qwSOAYqEjaqapkaU6lbnhcOmzyJUKgisyIaiOHVTDAyMMFgInEE/DcUFxZzUffwDikUqfRWIEcgQ3k1ROumDnk5uawINHw49RSEoYbJPeLnQFHBB6zijuRDoHW/vU9zQx92fdhSAAznzcaYEhlOVn7U6CBH6OvZYALpkPrs+bqwiz8bZzPsarxomaA0AB+a5GcrD4VH4asQfKRjhkD5EqjkoTBnsSH5z5rKZ1JE8dDlHhksODRi/gfUVU7jLPPzy97qxp6GXB0Y14auIIOOGfpijwoJlIy+SPvYbkYQLB1rNFFhMAkPp9mbCCFwgS/TH48UcDDJwGfp+PpfO3l0H96qgZ8A0O/93XHHwc89+fzSKUhkZtnZRoFjBTyqh4z0cB0j3VkCwZJ1CQdG+6FiCVSnRtKSb19CQ5R0vpLBK4iEXjMw/wBzZQewx8Df2+9VJciQDAfNKKc+GPIyZ+j5uANYTIyEpvzj2pvyVGGYg6+09qzyzk55Z+v0F4QJS5iZw+YhoYxSYDup0Cm+T33mn0yARxnzTKZLysFSgngFs/a4MokSu/VDiUBB7Ql6EgQe1wX71MyEMItT/K6cDReAMvArWIcmdGMLCzPRfMdAB1visshSlP8A1ZeNKGZ6oeiaV3gN3n5IyQ0DlX1WJmQGHpc2mz0LCoKlMYpciycH4pXMkgcPGvm6tdggRln6YoKckKFLph4PVZ0WkYTEbaEkibxwznXqjPTwiBeeq9CHRMj5mDN0KIUkU3ONnmxUjpANOuggkXKRruxh1ORaOsr0dRVSHKeowsznzTCQyOeYn+LFxE48ww2DyBAuXzQBYHsV0gJlMw+accIY9cboYQIQHIwk3ASXaRuogzGrhXkh4msCcjhyxUJBhMxrxNaFhSfy90MhBJoLYGpS6Mx7rMmuFGqAtEkLmhjKlsLEY8fCkAKN1FCO1xIKmWXdmcoToarCSPO6BoEzUBCB3MTXkFtHFVIabPNAJmRPRQSgGJTVwKScSYxWPdwoJLB4LMxPVyQ3cTvknVG2S9C+lP1s0wK6LNc9j1Q0S53Y2Q91wIt0mnw8UZlGQZRR2AQOCnlrrH7owoJ6/wBUPE6UNzmbgf1Qmqhw1JmEaTTAJctQxNEJBHPmgRLGnJq5Zh2g1XdRhSRfZX2skpFGX2Rj5W42MAAI8tP4VP4vd9Yvh/mgMBJglXVws3QcdRzjqGKwCEq6isWR+P8ANYsD7H81gGiHOb/JbW4opjzv5oiFNI4n9btC8l3Wgf3vFEBJQIAn5qgmFRGI45ubAf15sQebIcRQASTa8tJkBM7fTdJjzGHhYlZkCCI90LyvK3CLkG3vVNEQExs1xZeb3/BWfnIJmthIBASnzVdr8f7T1DISF9SK2pZkIiZFhk/FwejNYHukcBEaqEZ468v8srTLa0eKWKXAYfrWWcOVmH2uYXDlyFVTndJ5iIQzzTs+GeeSAfIxrdn9ylnLAOvrQUFIhFJGrdY75nBEPrFOiy9BWVwcIuLC7QYDJ8tkRsJw2/nFdURMB+HB9bmCAtlGgp53UYU6vFp9yy0ibkaTqY9UBBViIvrH+0E9oJ3wR3qrMDLn3waOXu4NSWLLmCGT1wVISglGRMgcR96MFKnEnIOt1m0CKZU7qlmSEOIeqQhVzPD5FhRIBJrp/FdyCmzANBl4zYRHs3SyrMzFGNHCc8NCYxYmUxUGbgGwCwJI2evVeThsOLGgD79tFFBiGSvkHD1VkAgwzFxoy7a4weTZk5KtwifVGBp5pVNdR4r3mzEmpLOWIhxNZXrGDE1jFR4qpA73cLEnHihkrJ5QM+qpES4xUBATQDFDkZ8cWEyZJnzSFkhGKMCA5Wmc6I1E0C6SHKQH90wiCdlMgUZWf8sRgolSZfuyTurgfu4MR7CqGfraw5+qq+SeFamYX1ax7fVr3/q1UbfeqmB0a/6p2VKMcBz96HQL71Jk4dFdTjxXOCK7mwF0kWUp30AIeZolJHy13ipIWdwomhIUcXESH3VjxKJKRL80nqLB1mxbYNOUNnY4Y/egcNlIRbIfex9kEctFDROFJESNFg0VWE8XOOmEKmLZtD8066Qs0OfrUyQ2EH++KmRakz64+tkzzMCHhMNDLm7R/JTe1JxuzuuZOjGTxMtEgWgIvAkifmmEaxAAPveWJYMQdqsWL0ptL4EiGQzRBJSapj3Sm+YTUeKApJmQh7ZTWIblFl4izOAxR0sQsBmUllreQTDzTlQQys+3m5geNPP0ovYYXuxeIgQE9xzUHAkHrrw41/5cw4dhbdyJHcUmOY8IPJqiZVhgkztClXqJgIge3xrzZaA6IA9H25sILwEQ9no86uNKIB6A/kswQRJzDqMZc+6i+ccelCfl4ogOLOOiTQTJO9tPIJySNz66/wBotCGMJjsUYeZuw/ggOygzFxKh/NFEjaXsvoaa+BiJ4HaXHAEk2Cm8iNRuzhGFyzVwphCCZf8A2rnAmR70xUjVKanB81XksaZqJAAM91y4RPJ9aJMZURyi4zhzGZoQBD4UACScgtXMiS9WUdr2mg7zUFmjxhLCM8ctFnVyh6rYGR9G8Zw7AmkSlG84LigpjZouYeSmBOQ+8UDE5KYQ11BmoYQ82O48GlQRIBz1WE7BmaAnKw7d0EZrZQIGeXig51ZZS9xQQ1wxXDZZ3xZY5ssf7ZY396/3Nfn635fW+33sa/unP83NZ8nsLg3f5bnYjDdZYF+1x8f+RRwMCfeyDHDSUDj8FLFHH5phiubj2+LP6BQ4Ok104ZTVeLn5FnxYEs9FBABMjcMH5rmQcudTGvrVyc3bmwJSz9L5T62TiwedtRYO5jUp/NXPBLDjdgIoFeqZ4y0RxQRp0oXCNcU1NwooI4BKMY4EiXJj74rIBAco/LhpKDLDOLnFUoJRQgTkPzQckEU3kFBHAKXjOt3IwcZS2aXmWlwyt3CQBHzYnvIAK8clgHdy5rEydk7sMiE3+491hZIUSPJ1TYsAKIZw0LSayaLiDhDCk4xSAu+sn383M0piJZbmVOaJUJlP3ZKaaqXWYcb4bGK2eBLjfZSgJMfgYpgVQBoOiIw+SoKQVb4ROE87s5EiFeHBrcfVpOIlWcctz5edGNiiw/FLmjf9NcnLBcrUO2ONNY1bOGIE0/xd4gJhSg6TAnO517sfNnSTPFDw+GoVEa1usGEULvHFWGFJftYTSyQOQaC0dHbNCmwxM/ip6Rz0utApc5ioTlwsn9abQzKrDUbntWrAdHxNCvmiNkNQshDRJiJsFESYSK5i4jqAWY5Skqc+FzPxQkIiREFLnhJiMioQAuHETRYFPKQV3B1LOG4ukHmkRZYPtSXmUiyYpS12zZQBBqYowro5FwgwiCLCjgNLcMtUxGaiIJO+qY9TjNwBG+6lAYN7oxocZlFyn8WAkU24vGrxqpjVY4/FU4/Fd/5eVT7WTN66pOfPimC0A+RfQB+hRM+rlI1+FuhMfFSAEQvzQjh8vDQyzjl8KhcxA0aD7/yWwtGP4VBVAjl91xLZ80pO8vUi5pNflaMywQ/FkIZzpsMXzfOlJHGY7bLiCATTEkRpPDQn9tLMYOclzPikky6kATmrOMcnzdD4oL1qwmf2m4E8jxI05Z/mrgsgC9sFnbUkV0z5iZ+tkBQkcTqdVoREQxA1BqlviLGHyeKwyKBxpqaKOJ1uQAc6LyqjMIaN0p1AGPDQw5gruJJB9LqAIytbDhKcqaZXkxE+a5WSGXPimgYxBxWYFTEuzduThKfRcAKZTApDYGAZxYMJCNBndb5Wok3BbGEYJy/exNPuOKiRMajihZFCNYbGtAS/3uyYogP0plDQ99UpDMGZX314KKkDe25xAgn7h+6eIJM/FyQ8Ybg7oGQeDUTKXELmsE0MBGvFUEJEbf3RBMnj6XPlRvgqKVDtjP15rS8BMFs+ThBMn1sJpOYZVoKmknuL5N0BPrFmlSMQMxUIXPAUV5my5YqzkCzE0dEc7pGwmejVBIJp7pZXPmg5RnTSSUlaixlCaxiLNTvnosPjkcn4qAKJ2xSQmJKQUWONFciZcPFmP5OPFzPABfm6CCczNhkAThN2UkTHhiiQJympYY1WzizZmYP7NyVbEyDII+CkhdbzFdLg5lmiSIeJzUUiTZo1uRPEsHxU0PsokI1HDRBSM+a5dFh6PpQHeJvA/RY8FmmqHiLzEMd0WQM1FSH6nWt6T9FW4Px+tsSNUgIQlk82VcXXigcOAQUQaIigBgMHxisiX+iw0jue6ngYXFxXX5rJni4rZIPurNGYePFSMADsq38U5yCSwFmun0d1GHn+aAU0n2VkofyiQgyR3cjEkmBjBVJKDeI5pAqWDPzXQTAW5yMXs54rPOwnOjMGYrbbA6GhsHgg90mc8jpuRJbkBfhH+bi/BmM4duNWVMpDKmcTRFRgFVYZlcrUWlnN8bmIS0nepSMwnpWxyTld836YZctz5QeuLCEoLBP8VlviMg904yJBIUf/ACqspEoJikAVhhlw1yoab/TVbfBgHoWEUysJQ7bJBkAE5SmkC1cZmY9VVkZIJh8XlvOHLXBHkdndWoI4ZbBQUYeR9VWPaef8VgZXSgRKb1UkPhVMjkGc+W/Q/wCFL+vlReRrx6oRDIunVSGbk1ZywBCY3ZsKB55rlkjU0YIBxndgULjPN3KBlVj6VwAJOebgEEOeGkogXtpQFOCMy3MMPQbs0Y1w06mqc5oeg9UpTMeDddgZjayiEjuLJQIXVMFIeNmubCZJ/FigGY8/UKeUuGEI+N0F8cGz8d0UWKZVZfmvpjlMFAEJIWRBQNAGE/FSL1X2oIkTCnVgEfROqqWT0zUDbllZmvAg5I5m5oK4SFJ5zSZidgk8ZpQhkyCn3uGPHMN++6mMxpTB5zZcZYQDDY0zwIeAfBZXAaBzaaoIbL7K3j1wZVL5wJFHYZLu06Br3kzWo7Mcr3nGKKwgzvFkiyGIcJ9e7lERg8vP1VEDlCD7VEvJRA+PapWixmzp+q7NLSpKT2ZKaMSFhIjdVEwcZTFCXJMsS/qpXQ7Eg93ZDMhEfTfi6yIm4iOM4xXjKyjT2pYkkTCxSF0iBEwJP1NZKEbJn1izdFAXLnXy1V3K6QT64NdgFm9GjyshVMowmiAx96QXGkiIRnGqjgTQGexhuPIpqpE9GstD+kGJkERxrFADqmTX2rBtE7Ao/qhpPuImfmmSMNl1JB+rY35QKJeAjVPM4yVMv8/a4CbzoSz+ftcKpIQp8tVEJJ1gjv8AvVmceNM8H9+bsRGSnh/c0MnRIKfA/wCVSrMBIR71v7VeSEQH88WIiCaWw54++7JCITqkxmPN3pEMgySR4pQuEWMssT2uLykZzMR8MUYCdjjf7UfJI6H5pQiIpAdFMuJ3JmZn+orZAI4S4+n3pyB5nRO8HHV3GJIADGen1PdLQgLufbZ3Wg5wcdzhrV9gsj0y5PHNYQMKkJOdOqRcfBLmh5jONAkaidTUdBOVy0cSDMpg2b5P7NYx3IeKXueDE2OZ8JFKSfz4oz46Y0eTT96uEzVCzmHExw3L+pKttI5iT6VBqGUgJ4mEfNgyzCkkOOm5gRkCln+VfnSRIojCsQsMb+9YjGNfqqYorMAF6szJDBMZ+9Vm8qIzXBbgjJzZRAQWaNIDDqiDI8kRZrSRkWqEtM9x9rEQX02dUWEI4HXmLlOWiWaiyIHLjPqvZBjJzcaCEx6scSTzW0kdIkqXOA7qAgZ1SMsvrixwI2goyks8pVkEh2VUxPudPmbKQJ6ZrkCMNmLIRzsZy/NmXEMgNVUKRjEcUkpMZ9crKks5mcXhg5zu5IHtWhTHLEGH706cZMihJM4hrNoTQoj4s9JozBJ+1ggAaLj1iicAIJZj6XCIVEhCQYqOTJEsrYABWZMGPd2EL8COc1wKTMrHrNkYK4kX73JH2B96lTTtFTWEYWwUoyh/VZlxxwQ/isos2gP9UUVlMx/mhAYupT7VCCINH8Vw5chM1CYkUlpNZxNzo4QzvFSZEOTdZiFTqb91eOig/mu6dIktnRiCYP5bCmg5zYKGMy0iJasRUyzg8J/mpXZ3OsiCccv80bIEIlVm5cMxa5kGOLFBEwYTQHQQmLSZL8MUhXkQxeoONKlRWsNUGkRkFCArAmkdTJsNXmfRUlDZ1oXlUIhCz0sNMadc0ZnRhNJ0M9QrwEncKtR8TTHRjDFYQV6Cg08TiVAINOQuJF6NfWyFAJmcKJTkgmmRh+N1cghvzWfOMa/rUquhMHH3rg6G1f5sYiH0fumfOOpfzVyuJiP5FwBxt6vvTOCOXd97DwnRFNiCjhprR+1s5VnumcFeiX+KwJ96f4q0A1c/2KuBrGOBmZDNLxIAjxK0YIaWCMvndLHoau96u6oZFH31UobT0ferZksIzODdOk5D+jE1JIznh/lZkmWIh9rjGYxOD80BJtrGlIIi5Jae6gSEGHt6qKBzlOZ+liYqLRa51RIPEuFHeqs5KGUfijvM+Q46s3IDZRnvzSkp2/8AbDmMEBRQyROWunh7bAROcpuwQQIEM+qXH3Ils1xy6h4stcZE4nwUFEkyQxTIhxEE0oQMIRNsEaFk+lTjgI2zi5egM9zZJIEZRDijAZUwlQkGR3H1sihkySxTpmG8m5c32osE4WMXMu7cBEXAE94qAqD1T8hAowjBrLWSzssq0NBzqWiH3AlzOQSmmCB4WoY+s3HyfiwxAPMUDznOKXKyGzA5azpSZJmuxmTy0ikC7GgMmfNAlJXzRYRPU1TJlPbRggPmmJtmqSRnmkJYe2oBMV5N0kcsuIoIFCuWMVFZwHVQGXNFyCSQ4utcnRQXaYlIukJznVIMqs0U3RGa8QngbiIkuubiIIppxZyBwkAZoIWiYZ1UJshAcVxEplaOZmCj1XTpcMlGN3nx4ogREV3ZeeCclAPBd9FcxmgHdywGCaoYBLvFjRAkm4wJ1lw2Y4rM8LLAmXpD97JoDoTv602GHExFNyQZgZ6rcwgzDXd0zygQX6VrIIczyqLPLnZZN6CVgYsRydH+bAQwBmgjDEVRDFxdKI7zZMSdMKJzkncFlYD5qjJgkSKKgAZxYYTAUw1wArlhZRUgCXd7g4ygPxVfCgMVmG5kONnjDEGTHioRhIEHq9nCMJmuNLsndn0tJ1sfAkEP84uAaYI2z7oMOcZk+MzXwUlFCNYsSQOV97H3CkyBTGW3hjSAAJUymaiHREcXi4j0gquKyZ8jB/Ve3FGRb+LLAMcJNrwlKJFMjLL9KtiQQaB7irc1hTxauspXKkktjWHUOR3zTXi8OPFBgTiJSiqkhx7vNlEjkAj7Yq16ZGfms4fawwPoZopGM9/sViQYA6O9UWS8rPyWExM6TFl4AdzZoPrQgLxuzQxhyrZskYM0cgAc2GYZdWSEqRiFYEuTaoPCM4HmrEFQOAs2XIKorMxBY7YvVCJJhoMZoYxSR0asChAduosKEnPfFNYZ5FaQjU8NGOZEIXUwbTwVTB0SxHn3ShF4BMXQkDmCaHSRuxM+woGRMbCugyCcpdUIdaso9ZE/VcxUhTHWKRpSuJp4jQe7D0mGYU4qGvIBhCdVysrOTLXwMkJ46s0WtAOps6s8WKUQ0gxvixOWGcNlI6u90XgSrlWMDMwowAExyTmsAqYxxWiPbizbzLMUImAF5KsggJmMzX6DlzK4NJUzbUgKY+iiOvKHNMiZQnuwNkpLTILKzRDCAJZKjIAeuygw2PFAmJy6MXBjglO6gV7NNe7IEIBlM59+a8i5FfNUklyXAwh1TBDvzWWlugGAy3LEMllRBCoAEJouDRmc1OMZcJcUaUBCT3TwhvGSihDES/WnZThJtiqpVMAo/Vd8pzKiAP5/ughxOVyVeaEsixcUzwkoWX5cQzLGlICQsUhCUcMu6sCbeAH1osy6f/NTQoOyD6VCwiIi3ni5ZFNYqBENUBUcHKIG7EVlDO483cX4YrnKLsJjPc2dEgg/1sUio+HuasAGiM9XCJnbBr3QEfxDTVcWVZAyyWCMz6qFTgn+bgMBtwXZZDE2EYS06FAfIAJyiYmzdpOlqPGFN0qCDdyWPpZ5azATPxXVRyMBFlyJtKxZBkkomltylzgsIZoJNiYKAzDdTu5qghI4g8WDRJXqhFERWBMklZGRcls4kpYqhMIoYFyybMgAniv7cxcgYUbmzGS+KQRB5SJsqR4FyeXNFwI7W6VV4LqollGhWGJYmG78ss5qEWIQ3RAJgmZugjiqcaGd2UCFagZx0j3YiNwBLHVROVRmbGYFOql0M2geKpms9gZ5+k1+wkZFw+qzAptHWAERNFKCDfJdiHAIqVsmRruzkQmFyeQzUXKQhZKAnWboD1/hQgSAV3PxUx5y4neLlozDIVJMFDJnJ3WxC6pdd3RWAqa8JKCS4ksN0GE91AhahBz2WCRgknFCS+mD6LMATwnppGELmPFnNSQ6WQMCNerCUmmFjCw1jjPuyiCDAYXVgwWqWMeaxSRUkhxE804IQBETGzxRU8BO8VcCkQmif/agEMjEbowcApROeKJAM9kxZIEwJnVBFWb2P8VuYTAs/V1WNIsGk7x9axsSldEObECRyd5uTgiXG3uyhEjI0e7AgCQIy17aSFBLJDtjihEJoiDiSjBJgbz3M1NIJss0iriJiZl+9c8QWWTDGeqONMikBBqyzOss6OKZIYQnObig2SYnNTW0oQhjlswZxZ2JY6zQMAwU7fHinGbOJGVP1VzgmYkrPcWdUnLBGuCsEiUnKcdVxBNFIz68XyKnA8ZCl+FhPeermx+MDLc0IWYwCe2wW2wiqTtAgGKeAmQRY/OK6yzaykXGnxZ2AFkIZG/xUCZYCH1z1XbFgkKT6spPJEyWTFUzAIZEh/dBImYyTE79WfhgSmAeqKOlmhgesWBSaSePcUyCFAJ8jQAHCyDLjDUQKZQ301kBymN0hjOCZukSzg7qCRi80AXM4CLGVQcgWFEBEkbo5bAu+6gQgEwknmhkErugqkgzSGVgRzSTFg23QMsMSeapQJzYJAZZimmDGlVVuOcbotgpBjViEi60jtg+VyHCJaJYZP5rgpQ53YBg2y7m5yc5jixLJXFeqzioxYcQQYO/VaakGgHXRydURkpuMWQllMEarGnsU0wnECamKSGO0dw3FEwuEaozsMkPPXrxYGOV2Zo4EiJsQGYN/dcK4ZQCVoIORcM7c0CEEZ2mqMhoLxsa5WtJp5sZLl/ZVOJGoOibJYosjOLlVcwjXqhpAUE96pBMD52UAygWOWpJSoymbiIjkxlFYRkVeXqx5CCEFDKcwMjCWCnVmB1ZQBrOCIaIARo6+tdlpjiC3BYCnJrqyYhIAnnuiayCaCKuVVCps2MKr3NWBykelEBjAEuJskLFBLO+IqeJzJlmae1gEb8mqXAdJJan++LMjJFGOQ8xz8VFyGZQScHls0WZBRCylISZCOnNIrMiOS0+q5GGLAwMg82HYucEbFV74izV2I5IZhuZDIBhlN/FVCoABlxP03TEWAFFEjIQuNWf8gS8hrWc/mhoNLIhYKj4oGAGQcBwVhYoBkyTHhizKbuGk5J9VayyDqmbOQtksiFv4rVABMPbNmRPHNYa+tw0KpnJkD4schQ2GSHX1/FekzDp8hmmRWMUWMkEPkuK+2ViXJw3HHDOwkmJpxmkl3BO/mjnJAfajjVkMmEpiM4qkQcHBzmZ4scYEyeUfrNGhPENkhk71DYQRbAyMekssHhJI5fdnm5QUjrTQNZTOLr6/WnEBB7E3jMRVgIgJMxxNWmEkhDWNd/mynLgyDHbvOuqFRMRFfrZTlIZAxEe65SS1AQNx4atS57ih4oslMjqwGcpmaSQziSZryogNmkXKuTpcmfrZxZATpnDqpxoyGd1IGORqwT2cC2KoJkc+rHAkz4R3QigDTSOMC5nVgDGWN593AgEuNVTFlpzZUylR3NXho6KEmfZGa6xPbRHYCnfiyKcO51R8iZgapC5c1hImSILmfcFQsGuVyeLZmyBMOcWNiWGqZiRAQYWTEDOAw3Xzulb96rXVEmYtaLgmUeKzbkBRhnDmbDEsHXD661YKIAVjObljJBDfqqgPgS5edVP+g+qRFOP64spUAb9XLnyw/dFkKAw1p31+KpzB5Gjk5dhQGfY/lpmamv0Lww9j+Klz840OQOiAAXu7PkIgHH2pIqb4qcAHpf3QbD1YD9VCo8MWZTGiJn4yhxJfH81lMgaHPVQEhhDG/SnIv8AXq58uMmM8Uya2xz1KSYjBnxURmDkwfikMpn+mqBDM6P4pPJOMzR0CO02ycFict9zQSXEAFqQ0oKUzkr766FIgFf3WxYRMHaKi0ykKROZZpxa7M/7pEUlE/3WJqZSTplywLrsg5X+HV69luJ6IumKY8FNRi6EBwD7VObJOU/qjmEI3r+KPE+AH7ZsEUIiA/rVAhIegPxVJKTky/a4Ci2ixjNWHcGBs8MOc9jGLQNPNhSZumf3QGLXIKkBQuSEVnIGYcJTxVmMAgTQ4LkVqzOOblXB7jNUcjLyamR9d4kAYJzK2VyJXux6NiFwKFgdMlrX981tmCAoLzM911MGWhOd6ks1kANMdfNTRQHKI5q1AHB/absBM6HX1iwIY9WOJDoilQ8f5f1V+O+nVukZB3VJmbSwmEZpxGOSjJX6qsErHJIVyUV3utOZjECR9bAbRUBbPY1iPZD8FVIh6/juz3sLhnXDEfloIO+mpm/Wf7vKbyh/BWoEcsjRP+DX+qIkzmHsZhR20SdnoomWPMP92MVpyD+qN9h63XsmuAft/RYPW/pzdYlITAtKo+rUwmcSZ+ubhifZdGPn/VPtE/hopiNH8NFlDYBF76oXTR0PdXuGSEhnbHfmiigMiqKwPgh5rgiHJt96AEYfD+awIseBw74qQUDMQw8vFmQfT3I+o/5s0wOpWlMhOCVUZA8lSEIM53VZx/KhgQ4Z09Gc+Fjmko8zuD9LKJAdGyJSiiYT57Qo0zIBqAHbwhXQJ6G8Q2c3DggQB58z5qmNAkQDF20BcL2Wd7+55pDCTz/NVNpZ2/yWSWlGU8+6Nk+EGZPvUIuefn3c5l8k0GX2l/8AJ3TweNgyfQ3AJjyQ/SkQgrQCHqjhA9WAyfH/AIpaZZpC6pjCgWXigGSfSoOf6nmg3/a82MIzyH7rJDi/pu6YwsriX62EU8CKTRkpEVg5Y07Eg7Aiha3wW3qtFwoyf4sN+y/4sQIX2/iysY2ML+Kg+oL+KfLSQpTH0qMBY0KA44xZRN12+1lkze/4VaR9/wDiogbaAv1R5HLJMp9JUlQvt/ipSfeWftVgUwrL66p0biHUtvp37sLEY85fjQSRTEbwAcjBPTFHJeEkDg/HusAxaXJVAKYyaGFhzCse3jGR4icXFh30GVVk56FbTRsCH600MV0/5q4vej8UuTXt/RVhU/17v7PX5an9aL+aBgPV+qJk3Qf6s9Jw4QqJwhOC3aDwObGEh5HVCIfG8hea5Yu2MVfDBoMIe9t6NIQJCxh7nJ6sOxQyHCpZH4MCwD3opQyMvDYILyAvJD3eyb3bkTRESsiFPO82FCp2qFkqucubJrHBly5+NWGOCYoy9RWxGHxXGT3BXejCXI1IfenCWZTC6h+tiwwKHl7pC4YPgj+ajBeVq2fYoTRBKwUHAw96H/ti1wWUZBmL/cXBukG19Sp7+Y0GH5zYf49lGC3NDuVOJfxVysbgX6pIMdZWQdGHKjUSDH0A/d7XHRl97JlvyfmzuAmBwsxllDJ+UizDKQFEm8gzsqaeMgoD7UAcn+2qTITqcliDAJJn610l/KfdJCyPo+a0kEBRGc7nefxXgixCIrFlZJR5XxTEV4xAR9qMYOkP4peqOgP1UBJJ6f8AKIcgTBCiCMZ0yTLNAPPpaHfirgeMiB+bnmIlkyfWicmDasBAsPDigbaVJE19bhgwJBEZz7rUmMzBzN0ocLc/Fjx8H8F5ATIJn6UrIZD8k4ispZEuEZI180pOomFn5pINkEpmfmwLnJgmIjvusJ4oczt31FhaAqdw682ASqAQPBPdIVx/V9qqFpwSx9qfIJs8Jx3YYplAYPtUmImIQMk1b8fn+HdyAtw7fSyEJTa/4qqMHJimgjhik8HdmXe0Rk1VJFLGGySCEysb+k1XFWADJB/FgoNyDSWIOpVCSgZiyRF6T90mhCQJ7bsUFuomT71dQnUzJ96zGrgFj70L6CgIRqVucibA4JxzS0czeUFBJfPGKaAnqroSdMLG2/FZImltBz7oZLDNYUlSTKR7o2UX22Kz56s4QGoAjCRrTQH6AoLAVGcj5sWYriz5oqbk51ij5m/FkMRREGGJacb4Dky4skq+iwpUeiufDHL/ADVIeHeDUKGLpmoc3pNwcA7HujgOTAXESXrB+7j5+CVmDFkghdJHFSBJGFWftYEkLmVH2q1ISKSF1l2j6uqzPYA7TljNa2hkgozO6ToiCKfLr+zZJgnCifs6/VmNRMzEPWqjwHZz/lZqkWW41PF6TDaQ+9aBikyuF+e6mhCp0pj92GhgOBH9xTMD7Fxrk+RxPiqrPQ55TQJdjBKqxOUkImiJmScHdRecVYbtovCJkhfGKzQwSRrOhjLBv5owY52hH3rogA66uXQUxYOZxXZWEMoQxJ2lGyGyEKERHqiN8RJ+ubmSwfo+9nuxMgGXzVSUcyAhje6MgUMoiaPllnBI8MFhYQAHD7VXp0kmERn4qQJOYLNkQpRwbSmH+axk5vv/AHZ0vyf6ssSkakf5s6qYNzrmq0tyxO+aFbKVRZcKgRAcpJMYPVijZhEJ/FBupmc34rguHIA1TIETJmO/1dN91iz+TeWP1sFJX8Nf8RS0+OIK/FkhbcgQ9w1g2AM4s8T3TijnSP0rtQMLINB8dUSVkmETGYTU0Uz51QIhl4aBhQ4xcsUxvFZZSZjRRGWDwWYQiXhLykeJKzg8sbKQc58LhwZ6jXnD8LOGIigJQ+ndiZHK3IQSwjOCz7feeO9XAfDAUMPIloTyWmYlZw1Pi5GyoeVyzVA7IpViY8tgweyaFXc2w6FZMMjm533KnJG9IqKJJsjZFA8Zu0+j+CiEPHpP1rUD6kfujnDPC/FMkb5NQH0pS9G+f5rKCXX+jZahoP0KvTrrp9qgIYghEoTg81bqTGYDjFMYmxlf5GuByk2JD4rErhxgpBpZ0x4qghpeFTBvJq3k5jzYyivFQDwjImHHm4P8lMAR6rkghBQkihrVC50WS8ZgxitGQkdMYM9dbophlohOzPVMzwAcJdRZPEMoA7Z4qLUBhO0DU+bJARlRYYpAbPRMsBiN5odNcBFDbnzP2uDbAlEnRzQNmxB5M80AVKw2zrHqgnKuwPmLv0pJf3ZJQ8CflsduQRBqP4uB8YodCDitiondkW6JlbXzcuJA5n+WxaL+3VSERpAT6FQIyIlPiyY4Jy0EzQSEEpyCIqhiwPEg8UE4JVeLjkFwsOStvjZydz6s025QQRwms2D/AA1TErmnu9UI4F8VPAO4sNXn2c/0rAbQZTEbsbou24v41FIymCXdM5niW4xTMQbGiAMake84pSWUlgxHu5EQ7lRcAObfB0JA7MiBzFVBqw1ucmaNmqAR9sZKK0QeO/Dqskc4OymwBOHgliAQkBlr04ZOfjdcFbO52BlO5Yx/tOJgvBn9WTk5SOJ8Vcd4k5MTEPNRp0BDEyeB3zUXEgjJJvPisQ9EYnOyaRwLYhJ6+LHAqZDEs57zT2fhyMtFPBJhi6kTugZSQ86YTx5uGHFLPv60Bc/IRiYje6cHF2WR7qwnKTCW3KYqIBjhkbiZm7cziSRGgOfmhAllgQx7mqnaRJ6w5aJZgTC1zXZJuDKX9LIExE7FkrMSphGQ910FAxAa5i4BeyhhZ1r6VyMkwkodasb8wPmd1+zZUzzxnorF7hYmGAxZkYtnj7UBNGE2WPVYxhcRJj6Uq4EKgk4Q/BeHVEYnrFyu42/KaoSDHSnPC3TBgMVJvRyFf8pJy3K1di5IZDA0obYIxlmy4sjhw0B1YCNNmO6zLNhE8SliQzDEnNF0lcBETLgDtXFzU2Jhz7NiIi0UAEzjFDlRBMURzvfF7WdeP5xZ23mZoRqTE+66VRKwI4TLcsYuMHyXgo6EwDwZhQZM2Uq808/+09McDzViWVGAuCFKXSZcQ55mIWiEpbACdISuSRIkRieOuLkhjYymI+boMgGCNQzREII7OyGlVolkkcjssmSLCL3hvAjEaQcndwIj3I9pr3cADBkTj+sUxILZA9IOVrJpkUjlEfWxNxKmHueQ7rmE7OOWRO67gfNd6iGcvRYGCQS4qel+lbGsoy+GyPJDfhSgiSJOvPxUgOAyy2NBSZBK8z968Ky9H/PxQULCMFiawIYndASKOXLGD93Es4SWRxSKIrBd1tBt2E7zRBKxBVnld/2b5nC4MCsbu5Zeh9biIpBqJifmKEPNQjNQDBTDDOs+bB6OA5WP5+lTOEpyQP8Aw+bGV3OMTzHJXUy9FB2/FblRoEfEVGssgQZnpuBJMY/LjBTihSkQ9ThrUIYwMPkUQTBQwkd+6wS1M/CP4oqLOhnORHI1nOEl1RzxRMlCTZXH97rgilCpidnqoQ7mLJjELmKOanHIuJDEVYgIpUminIJREFKuRf1+K85MwlAOyOcUDpOBZ9E4OopBHiEcfjqsbkQT8y6rzmrActwRrmsk8LRPgeJschyA/PGet0bJod8k6nm5VEUmQzz/AHumJY0FCy5O7EEEhanDkeqOhALBhx7jqzrEGAPbMfEVEGH7ZMVGwgkyD57KCCA0rB4mpoiBUi8Rz8V94M4n4EqQgdiJ29x5rMdnkoB7OYa7aOC97nV3yIqmDyGqTlpUwFWQrMKcOcc/FiDAkgjW57oUM6VKsdM/xSJwWRlDvHm4NjCynFEJRUGzx82QCyA6VUCVElL84x6myjQIHYcyNzJsYQRD5rPZZDIUtxrpCX1QZok7ritIqbOygTjJ1VSkQIKtdBLnQz/5UiCCkRymxuaxziUls7aADJT4H3QFWbmbGReTxZRBLNBqE9H1iq2UzKGPS4z4sRK+kp+Vj60r2IE/6zWg6CFjPisKectrzBZIqJFHkSx9qrHmxoXJcCJR3kftYuODqbks0U9CnL0KTK4IGGNWVWlAydFQhUmz55mJ93c48wDqOT1WnwIpJ5GOJ+ty8pEBzZRMAnB9VbLOQ30zr3TwOYsOp9c0KAHBn0/PmwITKDoHfmsEG7UJ6aB4nL3vixcwydo2Tv1TnGg4HScFeoEWFD27qM8MZTJ0wa3RpdSRPVTIpPARuePmuqZUeY9sFRJSJMGdyUFRaIiTEuSyVyGgYNeqHCM4J2qpDGJneKAMurh1mjvAuBsS1mx/tUSEBztif4pvA1bbEzJKJU/fiuQiBiSkilnuhEyDBMz9ShBEWgxmH2m50imRJ1iKjmMKSkAD92s7IMLFMs+J+vq5GZhrMbx8URSRLKFlyHRmpNjIhlLDzSLykmkvt3pnFHrERk87xE3Er1xiJ2hwtOpQEICdP0sSsgFD8JuHxRACVJ6zcvWaxjJMOu2gWyZBwdjxNiTUREa+M4myVNlyTOP9ouBCEmQ1h7oJ9O6F7Z/ix4syIwTnimLFZZGXLE005cJnnSP/AIVSJcIBwiI38UqzekB9JMh8147s5DWZkzclH5pHUjkaRkCntGxX5UAfTukBCyWwnRPNOrCuT8+PNySDA2c8Q9wUTbRhAHsVXspKoz0ZjdBSehYBenJ691UkAU2jmeGsb0Pk5jwxTBntEx1k/mgU2SMghhz+y4vVaA9BrjNDiogQOxnWPV4EoMCTOP4q0JgmYeDZGM05EuE3PE9lZzMkRfhs5+OSKHDGMVrBgUDs0oz6zR+F4BAOoO/5xVSxtSsCNz1cuTyUBOpSaOYczE7EV+QccnsH0smxMNBzMt00BxoQIzxqql1EQPAxl+aCRymRHcjWmcVyInUv0zuyxFZQ4OspKySSJUkvEwfqlBipIyYdBn/LPhGikjsj8NDoRQxumDS0lcWaAw8/apyskmp6ajVIQRk4n1cqwOQsdS7oCoomJY+KRg2WCh4OfFN4c+AP0KRzsBAjRzYBTEXcFBqiSCq/NjQmd0IzxzEh66ompA6kDM6lXi6nwFn0eaIUVkWcZWyikgQodbpmAbHEneCinHrmh/VjMZ0KXzoqkIZRIi9PVGCDbQI9FFWfsLHW2zYk9q+vFNEcYjAvNJM2QRx6sQgK5jl+g/WkMeRjMf5S+REIc9VFijtR3H1xFyWQOQE768VDmAETHvx9aBYGvbyys1cJpMJR0VyGhWkpj53WxMeOPrWGykiHBKDVwhmHL8MbK8l5k5d4efpVXlHInpKG7LAkmMyXXoEFhwu44zqq+gYkSY6rPskMIHwtbLxa4Twg6/dG8zhtj0/7SfLmB9zmKc+eAHfOLFcXaOIqgLQyd9FKh4xYz7syeCCO3K8/+2JKATUBlzjzZsXBImP5k+lOjsmGwd+/NGMGAWdfwV5OAMTJ1FxY4CArjMfSj3OAQyrIJAocRjHtrWppvCJqwGWKDCeGiMzCGN/NkQZowHNhFyIFyPrxWdJlxn8EVKUhmCX16ayuxqROOfv+LH4WIJhcj6/ZYSRAMAevg/VFRpBiVyUgKPkAInjOSgI5PLP7GLkCSAyR8nNIVBumc9fuha4whxncr3J6rSMszC+FMhZ4KCtAu4Mbpsdk1Z6zYnZC2PZ6R9LvAkLJ7iLFU0UKjp814SopcjsI/vNJdgCcBRnP7pgpLNKH0Q/IYssagBP10rGeKIlOBAm4Tj/LxagYtVCykRJkNg9fNlMU4whMqRxl+lItDCFhGyjbIBEnUu481szggx1qgyEBmDpmzs5EzlzAXVlgLBiLpXg4pK0MuSAiJHHPilCJMCHx9Lo3KiI7jBHVhJ2ITkxsfzZEpARfLmmMhAXZtVhpmXJASe0wb5sJvEYg8OlKFIQUlnODmGrgQEiRxBW0JMDjPHl+LiDZWAwdhy8+rngELPojj+aJlQDd2w1MIMAyjPr6XIMuZFFjG9c+KUwOFVUbHGBpoC8pKPf0opQUSMH56+lfD0U0BUK2cyZhz3SDCRIiPMNCwFBP4Z91SWN/JG6ChjBMp6Z78NyIrkCAncHVYRDKwn1xE1MBcmEfTD5sqEjzH+1AHgOHI15jGNCuhDvm+UKPLz7om4Bl0GLAgXgSuIpZvUwlB0GZp7z0iHw/c1q4mwgeDQWcgEqN+f5ouYxez1YJ5cTszvNJnjJ4NxRMdSKlTimYYiRkPc9WZACBmPqO7BhgBA/OamcGIk95T7xSG9GG0ry9UIxtWw8RQc5izSbJ5kywHvcFhKGbHI65qqCyGPqeGwqIhCL5K9UAbCRw9nppZ+oAsxsHnFJidmJloT+bJPEMxLOtlzZkElLM0dRkEZRU3ExGR4T439KIZ+ADH6eqIFioZXysBVoBSlJ+uKSDo7pEbIdNQGgpEHfh9cVYekMqTvVX2aTMvDjfqkU8uGDZEfapMgExD6ceawB2CBHzOqAPgNOe2mqHxlBMmmkOScJ0jkoiUvASJoyYwjjPDHzTKMgRk+igZMz5Q8fFzgsmNhjJ4sEOCZXPnVIfklP01G0U4whxyhzYIVThRAzz0RRJhhJzIRz1mz2YyKkMT/ZvJslTP0xWqIQJPr3UnknIl2e2xOslWToJ7sjKTwTnx4Bq0iQDISufpOKUYfEEJ6/87sCEEjckMeM5Ypeyc4EDvJUICJxOP/Vk4CGEOI96Gc5pglaQX0VggiFTJ5zqwCMQYAieZN6qQVkht4ynxYghScsdY4OZsOw5ENfYUFoAlWR6OD4axWJIYXR+qTksycE5hTnEFkyk5iNNTOTmGukpChUsQ9HNMMkkxHUOiXdZjeJVYYRlYExruLCg5DUTneZ6sskkOaaHwV3FpTEpqHiwhz04l7DOGqIKxSycasRmBUidHAGc0q8xYEnz68VU1UnQev4sYypOh57/ANqIIblR9pz8OLC1zUpjghxWU4kiM7ZMP91UsTaZPYm8fSoLJwIXOF1ZLYs3G08+NWcE+Tl6yXE0BEGSeYaGoSFiUoXpxWerEAAjQclHohIhofJ+yzFgZYRRg8UKCkIMZ2eXmdVa5Knycz/d3HxUC5CN8xinJzWcB8id2amG46DvaRRBQyEWX2bHxQeTDIkuzD4rZh4gKJg7PxTLdBJE+DJ94udHmNxEZ/pUzBtiNZsODkEz2J3ZAup+5m74iBs/FSUsovY+M6qljRmACPOriL8DJ5/NwShWSXyjjHFUmQwAOBrTCUHSbCZD/wAyUDLA32HHhq54KRAPgp4Rl3TPxQoYYHyPX4o0jlgh4P1W5kmzbCwmYz80rRuAD8Jpqc7OORNzJM0QAOgnZjPqpC2AEDPATM+C5jrgI/n8FDxgzmp7OalYyUkc2GRaYUfP81gCaQIntI+81SIjRvl3n4sWGLtr7U/4eDY8rynMkidTeGUcmsfCpQcBjk5hO+KzxGIBPgxpoi8AyyP5o3rWh+Lb3TP56iyd92FsFUQO5P4sOOMQEJjjt9KL2klQgPuhYCBAPnQYBhkYFuwH86mR3ZlTNctuffdnucRNCdscxQyLMAxKY81FEwpJJ8V0gMlmXDDmPD5pH7lKA3JznmvNpAHGCD4mjBRolO3zR4RZhBh6h/VB1SSUR0GqzFGjB4u/qEMkTqHVkjWzBKR+SutA5cIOMWSTDhGHo5sTeE8/JD+KZAhCY1CndgLDBMlEj+zReQZAthjP3aNjWiYe/aWJIWDA5XjHrHzSWmOsAxvjmwHBlsleyMvukY8QJjPOf7xUZwCJhnDzZ++YQMSade6QTSDAQP8AWjAtMyZ/Z+KWEix+1PHqghp0/OOaJGKBA+EvZY8LkDwef8LCnbJO+0HixQUgcRy23IDIWPqm8TIgWWJ3rO/zV6lXKCNo8uD8VMgAIPk9fSlqAKcC9d7xZh0Elf1yWbrNZSgQIME1Xaq73TpjEFODPlZ40EM8BMGfDdkGbCRjAnI92Co4BCGfq4eqVxiAg4g/u6vlSkgu25RPb9bgVsPS5eHdDZgM1LzwJSwXGBxOmPvRUlmJljGJ5zw2QZtGg4ZH6+q0Jx5V8nmKusWWAPlnM7seLEQr2SfjFYwhh+P34+lVD5IMnMJ+qEMhFCOYX/KC4AGXLaeb18OhDblRpwZhZHksn0qQbCY4j4T6roSI2J76+lxDQECAnKPdJxecL5N4fdHAjJijHuhk4VU333+a8DESyW6BhjZhJuJyeqXYEavhDw2YccEAn6UkRtueXimBEgAOqQsVIYkeYyWNLRBtBlRqMm4g5PbG7KO8ZLpv+tReMVkxHEYT1Yg2zElmEf5uBDFFZ7QdTUVI8QRdeK4gHhxHnNAMKSkQnqYaQpFPKD1QYaOBJVJw8wcg6XqyMCGJy6IeLBRidjloxqyJUZJxOeXHqk2y0MGMR96mXTVG+OfVPNWgLJ/vVJ52JD5BKWERkBGcuaA8BkMj8+LGqcOa/usWYxuX5oGQZmLKcHC3UJRCZnD6mpT4cEk4Zuj90EkZ+KRHJCsffq9T0UHnunnqjEekceK1xv1HM8UyWehMjhk2a8lKXrwkx1miGPJWJOnjPNikgIrMdPNJ5RCWjzTNcZJy8ZijMokgx7o2od3qOcp5r4cFeqOzK8lIagk1PBDvNHtZcoJ4jiatoJDP22bCYnKknhLDlhVT9wnkjzUBlBTfkziqMycV8PTZtzgcPXmo0IMt0cHxYn9M/XVz4WQrrDDN/ih0HARzde246iRA4FeKLEIllBPjeObK3rMRfaa/2xCYptBzNmOROlImZOKuFh5AkZPUT9LgDSAgg7PNLEgxtJ5OqxS6mWAdM80Z4QZDGsd/ei0gB8D6+aZSEBQ5yHE1yWhAeGc2QmErMI/cbPHGnBgzHdU0gDoGAfbuwpBNxxjOnNOoEiHFHleagNERHgE7+nNSZGaOBoDn33FdGomQ1E8vHruzniyzkLlX61YmjYq4fNlcQYHMF08/1pBU6KDUm8z+ayvggUQ7erG4uwTYOk3P+V6hGOAOrMlieqcy8LHLQVnix+Jdf0oC3DrAuXeVqlByCRQYgo522UjDhRWT5yAcW10jNVKIAAIHIMMYpyDpJ9Q8/kxd5FIkDZLM/JQGSECkOJw8nxUCNskoCnMvuJeCkkPGg/A2LdD2IeeaNIFMgPmDJ9KRa0BmSLGo490MelCSG8GIzUFQEGAp8vr80+j0Y8J35qDF1F7Q6j5ojDGM/O4esXDkABDJ3FRMEwQ8n6xSO9OQOArpn53icO81FlcQA8ctp96KZICEiRPcyHHdjJy40nIDMlCbUpWA+rKlkRLDRPTVZUJIqPXHqkA2Wb5PHclYmaSc9TtFeCSET3ZEadbpKGYJCdkm+PNlR2EGRanDJ81I6WOoIx7kq0bcMAuNYY4aGIemBmI3isceQwPPc5qgROqSJnnxVk2ITu+P5q9RJKAdZKZ4mHZxjZNxoIgiIzzFSjEBIIbOEeYsTA3tLya6rSauQ+M9e6jR0QGD72ax5GSDvxYwSCAw+II5KmGbMwUc4okOTCDL4oyoA5Mx58VBFkXAG8xziwYxm5wRzTYIounlZWr0Y55+ZfmvMlJmT77pla4gnbpNF9wBj4XCkuCGYf3SPKJDC8+GxvFIyyNfmUuAmAnVnMpUBSK2Zb5fixeUPbc/5ZV9IwSekV4xABguw/ZWhhXKyvn5ii4zEMvK7QGUwRSIOYGI6eYolgmKl6O7Ew0Tm+PP0qBuhKvTjE+IptRYYOZKfUmouRJIJjZKhHinAAkh9JF/d0troHrebvyKgijZ7pkBRklcHh82MLUxM9L9k3O4jI/rFnzPty7OKkgcDznpO6Z1BhSzoniazdAYGHcDhPBmpMl46BNh0045JOhXl4q1ZFE4Ry0glgmENY4sYT3oGs9XFDZbHircwJoYD8BQbhblBjmssLxBxnZ2YqRyQCOA3C+a0xcsdcfzY+gqcCDgrsvgi5PnqklI4F7fmgzySVInrw8UnCs2xZZP2WaETYd+NJG/Nd5HeRPe5fNMNAMsEQF5p6QUamDHwtyCRIRmSY+M1QAp0AnHFCMEIFF5CsRUzpR1EX+ovRckYIcY90/JFMn5D7yWSdIQgycxxPihKU5FCMyBpoKX6RQpj2VZxpJGPl67ps20lA5ErYZ8AYMphs5LAhkIjnkB3BXFg2SezGB6uCISo/Dsf3uwERJlSvWah3xEi84eAjzQhogCJB/c0uL5gYeo+K0nA4cXicMPE80NPGIgT9mCI90RsmqF1CaxV1+MpPAeH+xcIbptWetT6zYzFJBm85Xfgsm+1mCcyuPiavxBCZ2Z/s1eSUGZnEIZrScRBKX0qgwBM9BlhszAAVLOpngq4hpTD5HeHixJQyKX39KgZogTIn3qs0MlOE0ckMSBT3GqaREF5f44rTQATS8C8/I0wnVCwGTBnyNFQAGeQyCAXkNAXyZ+QDqiT7fq0GzJqx5OAIVGnX3uCnOj+QZPc3DOIFAHJon1uCBcOK+L2Cdw2zkd/HNQSIMqWXv13TsUsMfi8R/7QAJCCgvDXD9auByQ5IbzhXXNjoe0epqgipgn7cGrj8wTY75xZziCmKeJ7nOa0xCiVeolx5rLYMgFvLAnw1YnGYAM63rWrAXIgfoEwx5qB1FYJz3ongomo+TAx48NDGqWNT/TVnEZOUT2Oz71wBJloE0CDFlZk+Z4aPIUXI1PmL//2Q==";var pd="data:image/png;base64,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",md="data:image/png;base64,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";var yd=null,ht=(i,e,t)=>new z(i,e,t),Nn=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),dt=i=>(i=Nn(i),i*i*(3-2*i)),Dt=(i,e,t)=>i+(e-i)*t,In=(i,e,t)=>dt((i-e)/(t-e)),ln=Math.PI/180,us={sweep:{value:new wt(0,0,1,1e5)},sweepC:{value:new st(0,0,0)},rimA:{value:ht(0,1,0)},rimAC:{value:new st(0,0,0)},rimB:{value:ht(0,-1,0)},rimBC:{value:new st(0,0,0)}},hi={lens:{value:1},front:{value:1},guts:{value:1},rest:{value:1},card:{value:1}};function Sd(i,e){return i.userData.zone=e,i.onBeforeCompile=t=>{Object.assign(t.uniforms,us,{fade:hi[e]}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <project_vertex>",`#include <project_vertex>
  #ifdef USE_INSTANCING
  wP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  #else
  wP=(modelMatrix*vec4(transformed,1.)).xyz;
  #endif`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform vec4 sweep;uniform vec3 sweepC,rimA,rimAC,rimB,rimBC;uniform float fade;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  {float sd=dot(wP,sweep.xyz)-sweep.w,fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
  totalEmissiveRadiance+=sweepC*(exp(-sd*sd*.012)*.5+exp(-sd*sd*.45))*(diffuseColor.rgb*.6+.035)+fr*(rimAC*smoothstep(-.1,.9,dot(normal,rimA))+rimBC*smoothstep(-.1,.9,dot(normal,rimB)));}`).replace("#include <opaque_fragment>",`outgoingLight*=fade;
#include <opaque_fragment>`)},i}function gt(i,e,t=.6,n=0,s={}){return Sd(new Fr({color:e,roughness:t,metalness:n,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,...s}),i==="card"?"card":"rest")}var qc=()=>new Bs({color:"#fff",transparent:!0,opacity:0,depthWrite:!1}),Mn={cam:qc(),fine:qc(),card:qc()},eh={},Lx=i=>new dn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new st(i)},dim:{value:1},cad:{value:0},lamp:{value:ht(0,0,0)},lampC:{value:new st(0,0,0)}},vertexShader:"varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 n,v;uniform vec3 tint;uniform float dim,cad;uniform vec3 lamp,lampC;
  float box(vec2 p,vec2 c,vec2 s,float e){vec2 d=abs(p-c)-s;return(1.-smoothstep(-e,e,d.x))*(1.-smoothstep(-e,e,d.y));}
  void main(){vec3 N=normalize(n),E=normalize(v);if(!gl_FrontFacing)N=-N;float c=clamp(dot(N,E),0.,1.),f=pow(1.-c,3.);vec3 r=reflect(-E,N);
  float a=box(r.xy,vec2(-.42,.5),vec2(.17,.22),.12),b=box(r.xy,vec2(.5,-.46),vec2(.22,.07),.1)*.4,t=box(r.xy,vec2(.62,.34),vec2(.05,.26),.06)*.45;
  vec3 lr=normalize(lamp+v);float sp=max(dot(r,lr),0.);vec3 bulb=lampC*(pow(sp,240.)*1.6+pow(sp,24.)*.12)*mix(vec3(1.),tint*1.6,.5);vec3 coat=mix(tint,vec3(.5,.42,.95),smoothstep(.35,.95,length(r.xy)));vec3 col=coat*(a+b+t)*.75+vec3(.8,.9,1.)*f*(.34+.3*cad)+tint*(.05+.16*cad)+bulb;
  float al=clamp((a+b+t)*.45+f*(.5+.25*cad)+.035+.1*cad+dot(bulb,vec3(.4)),0.,.95);gl_FragColor=vec4(col*dim,al*dim);
  #include <colorspace_fragment>
  }`}),th=[];function gd(i,e="lens"){let t=Lx(i);return t.userData.zone=e,th.push(t),t}var fn=Math.PI*2;function Z(i,e){return new bt(i,e)}var Je=(i,e=0,t=0,n=0)=>(i.position.set(e,t,n),i),Jn=(i,e=96)=>new Ur(i.map(t=>new Ce(t[0],t[1])),e).rotateX(Math.PI/2),qn=(i,e,t,n,s=.4)=>Jn([[i,t],[e-s,t],[e,t+s],[e,n-s],[e-s,n],[i,n],[i,t]]);function on(i,e,t,n,s,r=kt){let a=new r;return s=Math.min(s,(t-i)/2,(n-e)/2),a.moveTo(i+s,e),a.lineTo(t-s,e),a.absarc(t-s,e+s,s,-Math.PI/2,0),a.lineTo(t,n-s),a.absarc(t-s,n-s,s,0,Math.PI/2),a.lineTo(i+s,n),a.absarc(i+s,n-s,s,Math.PI/2,Math.PI),a.lineTo(i,e+s),a.absarc(i+s,e+s,s,Math.PI,Math.PI*1.5),a}var Zn=(i,e,t)=>{let n=new un;return n.absarc(i,e,t,0,fn,!0),n},_t=(i,e,t,n=.35,s=2,r=20)=>{let a=new Br(i,{depth:Math.max(.01,t-e-2*n),bevelEnabled:n>0,bevelSize:n,bevelThickness:n,bevelOffset:-n,bevelSegments:s,curveSegments:r});return a.translate(0,0,e+n),a},ze=(i,e,t,n,s,r,a=.8,o=.3)=>_t(on(i,e,n,s,a),t,r,o,o<.13?1:2,a<.6?2:a<1.2?4:7),Js=i=>i.rotateX(-Math.PI/2);function Ri(i,e,t,n,s,r){let a=new kt;for(let o=0;o<r;o++)for(let[l,c]of[[.06,t],[.16,e],[.54,e],[.64,t]]){let h=(o+l)/r*fn,d=Math.cos(h)*c,u=Math.sin(h)*c;o||l>.06?a.lineTo(d,u):a.moveTo(d,u)}return i&&a.holes.push(Zn(0,0,i)),_t(a,n,s,0)}function xd(i,e,t,n,s,r,a=.55){let o=Z(Ri(i,e,e-a,t+.6,n-.6,s),r,0);return o.add(Z(qn(i,e-.1,t,t+.7,.2),r,30,Mn.fine),Z(qn(i,e-.1,n-.7,n,.2),r,30,Mn.fine)),o}var pl=(i,e,t,n=0,s=0,r=0,a=32,o=30)=>Je(Z(new ct(i,i,e,a),t,o),n,s,r);function Wi(i,e,t,n=16,s="cam",r={}){let a=document.createElement("canvas");a.width=e*n,a.height=t*n;let o=a.getContext("2d");o.scale(n,n),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",i(o,e,t);let l=new Fi(a);l.colorSpace=Vt,l.anisotropy=8;let c=gt(s,"#fff",.6,0,{map:l,transparent:!0,depthWrite:!1,emissive:"#fff",emissiveMap:l,emissiveIntensity:.35,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...r}),h=new bt(new bn(e,t),c);return h.renderOrder=1,h}var ih=[];function Md(i,e,t){let n=new Qt,s=new Image;ih.push(new Promise(a=>{s.onload=()=>{n.image=s,n.colorSpace=Vt,n.anisotropy=8,n.needsUpdate=!0,a()},s.onerror=a})),s.src=i;let r=gt("cam","#fff",.35,.3,{map:n,transparent:!0,depthWrite:!1,emissive:"#fff",emissiveMap:n,emissiveIntensity:.35,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return new bt(new bn(e,t),r)}function Qc(i,e,t,n,s,r=0,a=48){let l=t/e,c=document.createElement("canvas");c.width=t*26,c.height=s*1.6*26;let h=c.getContext("2d");h.scale(26,26),h.fillStyle="#fff",h.textBaseline="middle",i(h,t,s*1.6);let d=new Fi(c);d.colorSpace=Vt,d.anisotropy=8;let u=new ct(e,e,s*1.6,a,1,!0,r-l/2,l),f=gt("cam","#fff",.6,0,{map:d,transparent:!0,depthWrite:!1,emissive:"#fff",emissiveMap:d,emissiveIntensity:.35});return new bt(u,f)}function nh(i,e,t){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d");s.fillStyle="#888",s.fillRect(0,0,i,i);let r=7,a=()=>(r=r*16807%2147483647)/2147483647;for(let l=0;l<e;l++){let c=a()*i,h=a()*i,d=i/60*(1+a()*1.6);for(let[u,f]of[[0,0],...c<d*1||c>i-d?[[c<d?i:-i,0]]:[],...h<d||h>i-d?[[0,h<d?i:-i]]:[]]){let x=s.createRadialGradient(c+u,h+f,0,c+u,h+f,d),v=a()>.5?"255,255,255":"0,0,0";x.addColorStop(0,`rgba(${v},${t})`),x.addColorStop(1,`rgba(${v},0)`),s.fillStyle=x,s.fillRect(c+u-d,h+f-d,2*d,2*d)}}let o=new Fi(n);return o.wrapS=o.wrapT=$i,o}var Bx=(i,e)=>{let t=new Image;return ih.push(new Promise(n=>{t.onload=()=>{e.image=t,e.colorSpace=Vt,e.generateMipmaps=!0,e.minFilter=bi,e.anisotropy=8,e.needsUpdate=!0,n()},t.onerror=n})),t.src=i,e},vd=Bx(fd,new Qt),xl=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},er=(i,e)=>{let t=new Fi(i);return e&&(t.colorSpace=Vt),t.anisotropy=8,t};function Ux(){let i=xl(4,512),e=i.getContext("2d"),t=5;for(let s=0;s<512;s++){t=t*16807%2147483647;let r=90+t/2147483647*120|0;e.fillStyle=`rgb(${r},${r},${r})`,e.fillRect(0,s,4,1)}let n=er(i);return n.wrapS=n.wrapT=$i,n.repeat.set(1,2),n}var Ad={};function Yn(i,e,t,n,s=1.1,r="z",a=1){let o=new qt;o.add(Z(new ct(s,s*1.02,.5,18),i,0));for(let l of[0,1]){let c=Z(new Ut(s*1.25,.08,s*.26),Ad.dark,0);c.position.y=.24,c.rotation.y=l*Math.PI/2+.6,o.add(c)}return r==="z"?o.rotation.x=a*Math.PI/2:r==="x"&&(o.rotation.z=-a*Math.PI/2),o.position.set(e,t,n),o}var ml=(i,e,t,n,s)=>{let r=[];for(let a=e;a<t-n/2;a+=n)r.push([i,a],[i-s,a+n*.9]);return r.push([i,t]),Jn(r.reverse(),72)};function Xc(i,e,t,n,s,r,a=40){let o=[],l=[],c=[],h=[];for(let u=0;u<=a;u++){let f=u/a,x=Dt(n,s,f),v=Dt(e,t,f);for(let g of[-1,1])o.push(Math.cos(x)*i,Math.sin(x)*i,v+g*r/2),l.push(Math.cos(x),Math.sin(x),0),c.push(f,g);if(u<a){let g=u*2;h.push(g,g+2,g+1,g+1,g+2,g+3)}}let d=new Ht;return d.setAttribute("position",new Mt(o,3)),d.setAttribute("normal",new Mt(l,3)),d.setAttribute("uv",new Mt(c,2)),d.setIndex(h),d}function Xs(i,e,t,n,s,r=5,a={}){let{base:o="#08120f",pour:l="#0c1d18",trace:c="#1f4a3d",pad:h="#e0b660"}=a,d=n,u=()=>(d=d*16807%2147483647)/2147483647,f=xl(i*t,e*t),x=xl(i*t/2,e*t/2),v=[f,x].map((A,p)=>{let T=A.getContext("2d"),D=p?t/2:t;return T.setTransform(D,0,0,-D,0,A.height),T.lineCap=T.lineJoin="round",T}),g=A=>v.forEach((p,T)=>A(p,T)),m="rgb(0,120,14)",b="rgb(0,66,255)";g((A,p)=>{A.fillStyle=p?m:o,A.fillRect(0,0,i,e)});let _=v[0];for(let A=0;A<14;A++){_.fillStyle=l;let p=u()*i,T=u()*e,D=3+u()*i*.3,C=2+u()*e*.25;_.beginPath(),_.moveTo(p,T),_.lineTo(p+D,T),_.lineTo(p+D+2,T+2),_.lineTo(p+D+2,T+C),_.lineTo(p+2,T+C),_.lineTo(p,T+C-2),_.fill()}let E=(A,p,T=.17)=>{g((D,C)=>{D.fillStyle=C?b:h,D.beginPath(),D.arc(A,p,T,0,7),D.fill()}),_.fillStyle="#050505",_.beginPath(),_.arc(A,p,T*.48,0,7),_.fill()},I=(A,p=.11)=>{_.strokeStyle=c,_.lineWidth=p,_.beginPath(),A.forEach(([T,D],C)=>C?_.lineTo(T,D):_.moveTo(T,D)),_.stroke()};for(let A=0;A<r;A++){let p=4+u()*6|0,T=2+u()*(e-6),D=u()*i*.4,C=i*(.35+u()*.5),U=2+u()*5,k=u()<.5?-1:1,B=D+C*(.3+u()*.4);for(let G=0;G<p;G++){let V=G*.34;I([[D,T+V],[B-k*V*.41,T+V],[B-k*V*.41+U,T+V+k*U],[D+C,T+V+k*U]]),u()<.6&&(E(D,T+V,.13),E(D+C,T+V+k*U,.13))}}for(let[A,p,T,D]of s)for(let C=0;C<4;C++){let U=C%2?D:T,k=Math.max(3,Math.round((U-.8)/.52)),B=[0,1,0,-1][C],G=[1,0,-1,0][C],V=C%2?0:1,ee=C%2?1:0;for(let ce=0;ce<k;ce++){let j=ce-(k-1)/2,se=j*.5,ye=(C%2?T:D)/2,De=.5+(k/2-Math.abs(j))*.3,qe=Math.abs(j)*.32,re=1+u()*2.6,Ee=(ke,Te)=>[A+V*ke+B*Te,p+ee*ke+G*Te],Ue=Math.sign(j);I([Ee(se,ye-.3),Ee(se,ye+De),Ee(se+Ue*qe,ye+De+qe),Ee(se+Ue*qe,ye+De+qe+re)],.12),E(...Ee(se+Ue*qe,ye+De+qe+re)),g((ke,Te)=>{ke.fillStyle=Te?b:h;let[Ge,yt]=Ee(se,ye+.12);ke.fillRect(Ge-(V?.13:.32),yt-(ee?.13:.32),V?.26:.64,ee?.26:.64)})}_.strokeStyle="rgba(215,225,220,.34)",_.lineWidth=.09;let W=.62;_.strokeRect(A-T/2-W,p-D/2-W,T+2*W,D+2*W)}for(let A=0;A<i*e*.035;A++){let p=1+u()*(i-3),T=1+u()*(e-2),D=u()<.5,C=1+u()*4|0;for(let U=0;U<C;U++){let k=p+(D?0:U*1.1),B=T+(D?U*1.1:0);k>i-1||B>e-1||(g((G,V)=>{G.fillStyle=V?b:h,G.fillRect(k,B,.3,.44),G.fillRect(k+.5,B,.3,.44)}),_.fillStyle="#17181b",_.fillRect(k+.22,B+.03,.36,.38))}}for(let A=.8;A<i;A+=1.25)for(let p of[.55,e-.55])E(A,p,.15);for(let A=1.8;A<e-1;A+=1.25)for(let p of[.55,i-.55])E(p,A,.15);return{map:er(f,1),mr:er(x)}}var Ks=(i,e)=>gt(i,"#fff",1,1,{map:e.map,roughnessMap:e.mr,metalnessMap:e.mr});function Td(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new Map,n=new Map,s=[];(function o(l){if(l.userData.live)return;for(let h of l.children)o(h);if(l.isInstancedMesh||l.material?.transparent&&!l.isLineSegments||l.isLineSegments&&l.parent.material?.transparent)return;let c=l.isLineSegments?n:l.isMesh?t:0;c&&(c.has(l.material)||c.set(l.material,[]),c.get(l.material).push(l),s.push(l))})(i);let r=(o,l)=>{let c=[],h=[],d=[],u=[],f=0,x=new xt;for(let g of o){let m=g.geometry.clone().applyMatrix4(x.multiplyMatrices(e,g.matrixWorld)),b=m.attributes.position.count,_=m.attributes.position.array;for(let E=0;E<_.length;E++)c.push(_[E]);if(!l){let E=m.attributes.normal.array,I=m.attributes.uv.array;for(let A=0;A<E.length;A++)h.push(E[A]);for(let A=0;A<I.length;A++)d.push(I[A])}if(m.index)for(let E of m.index.array)u.push(f+E);else for(let E=0;E<b;E++)u.push(f+E);f+=b}let v=new Ht;return v.setAttribute("position",new Mt(c,3)),l||(v.setAttribute("normal",new Mt(h,3)),v.setAttribute("uv",new Mt(d,2))),v.setIndex(u),v},a=[];t.forEach((o,l)=>{let c=new bt(r(o),l);c.receiveShadow=!0,a.push(c)}),n.forEach((o,l)=>{let c=new ts(r(o,1),l);c.renderOrder=2,a.push(c)});for(let o of s)for(let l of[...o.children])s.includes(l)||i.attach(l);for(let o of s)o.removeFromParent();return a.length&&i.add(...a),i}var js=(i,e,t,n,s)=>{let r=i.attributes.position,a=i.attributes.uv;for(let o=0;o<r.count;o++)a.setXY(o,(r.getX(o)-e)/n,(r.getY(o)-t)/s);return i},ui=[],Kc=new Map;function Ed(i,e){return i.traverse(t=>{if(!t.material||t.material.isShaderMaterial)return;let n=t.material,s=n.uuid+e;if(!Kc.has(s)){let r=n.clone();n.isLineBasicMaterial?(r.userData={zone:e,fine:n===Mn.fine},(eh[e]??=[]).push(r)):Sd(r,e),Kc.set(s,r)}t.material=Kc.get(s)}),i}var an=(i,e,t,n)=>{let s=Td(e.isGroup?e:new qt().add(e));return s.name=i,Ed(s,n),ui.push({o:s,to:ht(...t),zone:n}),s},ot=(...i)=>i.length?new qt().add(...i):new qt;function*Fx(){let i=nh(256,1300,.5);i.repeat.set(.1,.1);let e=Ux(),t=gt("cam","#212225",.5,.4,{bumpMap:i,bumpScale:.1}),n=gt("cam","#17181a",.7,.15),s=gt("cam","#222326",.4,.55),r=gt("cam","#18191b",.6,.2),a=gt("cam","#c9ccd0",.26,1,{bumpMap:e,bumpScale:.12}),o=gt("cam","#33363a",.38,.9),l=gt("cam","#8b9097",.36,.95),c=gt("cam","#d9ae5b",.28,1),h=gt("cam","#0a0a0b",.85,0),d=gt("cam","#141518",.36,.25),u=gt("cam","#e9eaec",.5,0),f=gt("cam","#b8703c",.36,.95),x=gt("cam","#cfc9b8",.55,0),v=gt("cam","#8a4a14",.42,.25),g=gt("cam","#c8202a",.4,.2);Ad.dark=h;let m=gt("cam","#1b1c1e",.64,.1,{bumpMap:nh(256,900,.55),bumpScale:1.1});m.bumpMap.repeat.set(.075,.075);let b=new qt,_="Hanken,sans-serif",E=(M,R,H,te,oe,ge,Pe=1,He,et=1)=>{let Le=ot(Z(ze(M-te/2,R-oe/2,Pe>0?H:H-ge,M+te/2,R+oe/2,Pe>0?H+ge:H,.35,.12),d,28));if(Le.add(Je(Z(new ct(.32,.32,.04,14),x,0),M-te/2+.9,R+oe/2-.9,H+Pe*(ge+.01))),Le.children[1].rotation.x=Math.PI/2,He){let je=Wi((Et,vt,At)=>{Et.fillStyle="#8f939c",He.forEach((Bt,Be)=>{Et.font=`600 ${Be?et*.55:et}px ${_}`,Et.fillText(Bt,vt/2,At/2+(Be-(He.length-1)/2)*et*1.15)})},te,oe,18);je.position.set(M,R,H+Pe*(ge+.04)),Pe<0&&(je.rotation.y=Math.PI),Le.add(je)}return Le},I=(M,R,H,te,oe,ge,Pe=1)=>ot(Z(ze(M-te/2,R-oe/2,Pe>0?H:H-ge,M+te/2,R+oe/2,Pe>0?H+ge:H,.7,.3),l,28),Z(ze(M-te/2+1,R-oe/2+1,Pe>0?H+ge-.05:H-ge-.08,M+te/2-1,R+oe/2-1,Pe>0?H+ge+.08:H-ge+.05,.5,.04),a,28)),A=(M,R,H,te,oe,ge=1)=>{let Pe=ot(Z(ze(M-te/2,R-oe/2,ge>0?H:H-1.6,M+te/2,R+oe/2,ge>0?H+1.6:H,.3,.1),x,28),Z(ze(M-te/2,R-oe/2,ge>0?H+1.55:H-1.8,M+te/2,R-oe/2+oe*.38,ge>0?H+1.8:H-1.55,.2,.05),d,28)),He=te>oe?te:oe,et=Math.floor((He-1.6)/.7);for(let Le=0;Le<et;Le++){let je=(Le-(et-1)/2)*.7;Pe.add(Je(Z(new Ut(te>oe?.3:oe*.3,te>oe?oe*.3:.3,.1),c,0),M+(te>oe?je:te*.18),R+(te>oe?oe*.18:je),H+ge*1.62))}return Pe},p=M=>76-(M-126)/14,T=M=>M/14,D=(M,R,H,te,oe,ge,Pe,He,et)=>{let Le=[];for(let Be=0;Be<=14;Be++){let Ct=Be/14;Le.push([T(H)*Ct,p(M+(R-M)*Ct*Ct)])}et?et.forEach(Be=>Le.push([T(Be[0]),p(Be[1])])):Le.push([T(Pe),p(R+3)],[T(Pe),p(Math.max(oe,R+8)-3)]);for(let Be=14;Be>=0;Be--){let Ct=Be/14;Le.push([T(ge)*Ct,p(te+(oe-te)*Ct*Ct)])}let Et=Jn(Le,80),vt=new bt(Et,gd(He));vt.renderOrder=3;let At=[];for(let[Be,Ct]of[[Math.max(H,Pe),R+3],[Math.max(ge,Pe),Math.max(oe,R+8)-3]])for(let pt=0;pt<96;pt++)for(let jn of[pt,pt+1])At.push(ht(Math.cos(jn/96*fn)*T(Be),Math.sin(jn/96*fn)*T(Be),p(Ct)));let Bt=new ts(new Ht().setFromPoints(At),Mn.cam);return Bt.renderOrder=4,vt.add(Bt),vt},C="#4fc79a",U="#7f9cff",k="#c07be0",B="#e0a85a",G={a:ot(D(126,195,285,138,222,268,285,C),D(138,222,268,236,245,268,268,U)),b:D(253,265,182,273,328,150,185,k,[[185,268],[185,298],[180,302],[152,304],[150,328]]),c:ot(D(350,330,145,367,400,122,145,C,[[145,333],[145,398]]),D(367,400,122,426,421,122,122,B)),d:D(463,436,118,475,452,122,122,U,[[122,440],[122,449]]),e:D(672,705,140,746,735,144,144,C),f:ot(D(751,751.5,147,776,822,130,147,k,[[147,753],[147,820]]),D(776,822,130,832,843,131,131,"#5a8dff")),g:D(877,895,138,951,922,140,140,B),h:D(975,982,118,987,1006,116,118,C,[[118,985],[118,1003]]),i:D(1116,1112,165,1128,1130,165,165,U),k:D(1138,1141,205,1185,1160,207,207,C)},V=[];for(let M=0;M<7;M++)V.push(Z(Jn([[27.4,73+M*.95],[28,73.45+M*.95],[27.4,73.9+M*.95]],90),n,0));let ee=ot(Z(Jn([[27.4,66],[30.3,66],[30.3,78.7],[29.7,79.5],[28.2,79.5],[28,72.5],[27.4,72]]),s,28),Z(Jn([[21.2,70],[21.2,74.6],[23.4,74.6],[23.6,74.2],[23.82,74.22],[23.85,74.4],[24.15,74.36],[24.18,74.54],[24.48,74.5],[24.51,74.68],[24.81,74.64],[24.84,74.82],[25.14,74.78],[25.17,74.96],[25.47,74.92],[25.5,75.1],[25.8,75.06],[25.83,75.24],[26.13,75.2],[26.16,75.38],[26.46,75.34],[26.49,75.52],[26.79,75.48],[26.82,75.66],[26.9,75.6],[27.6,75.6],[27.6,70],[21.2,70]]),n,28,Mn.fine),Z(ml(27.38,66.4,71.8,.9,.5),n,0),...V);ee.add(Z(qn(30.2,30.5,67.2,68.1,.1),l,0));let W=ot(Z(qn(24.6,25.6,30,64,.2),n,28));for(let M=0;M<3;M++){let R=M*fn/3,H=new kt;H.absarc(0,0,26,R,R+.2),H.absarc(0,0,25.4,R+.2,R,!0),W.add(Z(_t(H,33,61,.1),l,28)),W.add(Z(Xc(25.68,36,58,R+.5,R+1.75,3.1),h,0),Z(Xc(25.7,34.3,56.3,R+.5,R+1.75,.22),l,0),Z(Xc(25.7,37.7,59.7,R+.5,R+1.75,.22),l,0));let te=Je(Z(new ct(1.35,1.35,1.2,20),c,30),Math.cos(R+1.1)*26,Math.sin(R+1.1)*26,46.6);te.rotation.z=R+1.1+Math.PI/2,W.add(te)}W.add(Z(ml(24.58,30.6,63.6,1.1,.55),n,0));let ce=xd(27.5,31.6,45,65.6,84,r,.8);ce.add(Z(ml(27.45,45.8,64.8,1.4,.45),n,0));for(let M=0;M<3;M++){let R=M*fn/3+.4;ce.add(Je(Z(ze(-1.4,-.6,0,1.4,.6,8,.3,.1),l,28),Math.cos(R)*27.1,Math.sin(R)*27.1,46)),ce.children[ce.children.length-1].rotation.z=R+Math.PI/2}let j=ot(Z(qn(27,31.05,38,45,.25),s,28)),se=Qc((M,R,H)=>{M.font="600 2.7px "+_,M.textAlign="center";for(let te=0;te<=46;te++){let oe=.06+te/46*.88;M.fillRect(oe*R,H-1.05,.13,te%5?.45:.8)}[["18",.06],["24",.32],["28",.52],["35",.7],["50",.94]].forEach(([te,oe])=>M.fillText(te,oe*R,H/2-.45))},31.1,42,0,2.9);se.rotation.x=Math.PI/2,se.position.z=41.6;let ye=new qt().add(se);j.add(ye);let De=ot(Z(qn(25,30.9,27,38,.25),s,28)),qe=Qc((M,R,H)=>{M.textAlign="left",M.font="500 2.5px "+_,M.fillText("18-50mm 1:2.8 DC DN \xF855",1,H/2),M.font="700 3px "+_,M.fillText("SIGMA",R-11,H/2)},30.96,50,0,2.9);qe.rotation.x=Math.PI/2,qe.position.z=30.4;let re=Qc((M,R,H)=>M.fillRect(R/2-.25,.3,.5,2.4),30.96,3,0,2.4);re.rotation.x=Math.PI/2,re.position.z=36;let Ee=new qt().add(qe,re);De.add(Ee),ye.rotation.z=Ee.rotation.z=Math.PI;let Ue=Je(Z(new ct(2.5,2.5,.5,32),a,30),-30.9,0,32.5);Ue.rotation.z=Math.PI/2,De.add(Ue);let ke=xd(25,31.35,17,27,110,r,.55);ke.add(Z(Ri(23.9,25.2,24.5,18.6,20.4,90),c,0));let Te=Xs(48,48,14,41,[[24,43.8,6,4],[43.4,28,4,5],[6,30,4,6],[14,7,5,4],[34,7.4,6,4]],2),Ge=new kt;Ge.absarc(0,0,23.7,0,fn),Ge.holes.push(Zn(0,0,16.6));let yt=ot(Z(js(_t(Ge,14.3,15,.08),-24,-24,48,48),Ks("cam",Te),28),E(0,19.8,15,6,4,.8),E(19.4,4,15,4,5,.8),E(-18,6,15,4,6,.8),E(-10,-17,15,5,4,.8),E(10,-16.6,15,6,4,.8),Z(ze(-3,-23,14.8,4,-18.6,16.2,.4,.1),x,28)),J=ot(yt,Z(Jn([[24,8],[24,17],[30.8,17],[30.8,8.6],[32.3,8.2],[32.7,7.6],[32.7,3.8],[32,3.2],[24,3.2],[24,8]]),s,28),Z(Jn([[15.2,5],[23.9,5],[23.9,14],[23.1,14],[23.1,6],[15.2,6],[15.2,5]]),h,28)),Fe=ot(Z(Jn([[21,-1.6],[23,-1.6],[23,2.6],[29.6,2.6],[29.6,3.4],[21,3.4],[21,-1.6]]),a,28));for(let M=0;M<3;M++){let R=M*fn/3+.5,H=new kt;H.absarc(0,0,24.6,R,R+.85),H.absarc(0,0,22.8,R+.85,R,!0),Fe.add(Z(_t(H,-1.6,0,.1),a,28))}let Q=ot(Z(qn(12.6,24.2,37.2,39.6,.3),o,28),Z(qn(13,16.4,39.4,40.2,.15),l,28),Je(Z(Ri(16.8,18.6,18,0,.8,120),c,0),0,0,39.5)),q=[];Q.add(Je(Z(Ri(.7,2.6,2.1,0,1,18),a,0),20.8*Math.cos(2),20.8*Math.sin(2),39.5));for(let M=0;M<6;M++)Q.add(Yn(a,21.6*Math.cos(M*fn/6+.3),21.6*Math.sin(M*fn/6+.3),39.7,.9));let de=new kt;de.absarc(0,0,12.9,-.1,2.35),de.absarc(0,0,7.9,2.35,-.1,!0);let Me=_t(de,0,.22,0);for(let M=0;M<7;M++){let R=new qt,H=Z(Me,o,30);R.rotation.z=M/7*fn;let te=Je(new qt,10.4,0,38+M*.09);H.position.set(-10.4,0,0),te.add(H),R.add(te),Q.add(R),R.userData.live=1,q.push(te)}Q.add(Je(pl(2.2,5,f,0,0,0,20),20.8*Math.cos(2),20.8*Math.sin(2),35.4),Je(Z(ze(-3,-6,0,3,6,.3,.4,.04),v,28),-20,-4,36.8));let _e=[["Front ring",ee],["front glass",G.a],["Zoom ring",ce],["tube",W],["b",G.b],["c",G.c],["d",G.d],["scale",j],["Seven-blade aperture",Q],["e",G.e],["Low-dispersion glass",G.f],["barrel",De],["g",G.g],["h",G.h],["Focus ring",ke],["i",G.i],["Rear glass",G.k],["base",J],["Bayonet",Fe]],Ae=new Tn,Ke=_e.map(([M,R])=>(Ae.setFromObject(R),[Ae.min.z,Ae.max.z])),Ve=38;for(let M=_e.length-1;M>=0;M--){let[R,H]=Ke[M],te=/^(front glass|b|c|d|e|g|h|i|Rear glass|Low.*)$/,oe=te.test(_e[M][0])||te.test(_e[M-1]?.[0])?8.5:6,ge=Ve-R;Ve+=H-R+oe,an(_e[M][0],_e[M][1].isMesh?ot(_e[M][1]):_e[M][1],[0,0,ge],"lens"),M%5===0&&(yield)}yield;let Ze=-78.5,Xe=41.5,lt=-31,F=27,L=(M,R=kt)=>{let H=new R,te=Ze+M,oe=Xe-M,ge=lt+M,Pe=F-M,He=4.5-M;return H.moveTo(te+He,ge),H.lineTo(oe-He,ge),H.quadraticCurveTo(oe,ge,oe,ge+He),H.lineTo(oe,Pe),H.lineTo(te,Pe),H.lineTo(te,ge+He),H.quadraticCurveTo(te,ge,te+He,ge),H},pe=L(0);pe.holes.push(Zn(0,0,28.6));let we=L(0);we.holes.push(L(1.6,un));let Y=new kt;Y.moveTo(Ze,6),Y.lineTo(Ze,-4),Y.bezierCurveTo(Ze,-14,-74,-18,-65,-18),Y.bezierCurveTo(-55,-18,-51,-15,-48.4,-7),Y.bezierCurveTo(-47.4,-3,-46.8,0,-46.4,5),Y.lineTo(-72,5),Y.lineTo(-72,6),Y.lineTo(Ze,6);let We=Z(qs(Js(_t(Y,0,50.4,.9,4,28)),0,lt,0),m,50),he=Z(qs(Js(_t(Y,0,6,1.2,5,28)),0,19.6,0),t,50),Se=ot(Z(_t(pe,-2,0,.35),t,28),Z(_t(we,-12.5,-1.8,.2),t,28),We,he);Se.add(Je(Z(new ct(6.6,7,1.2,48),t,30),-60,26,8),gl(Ri(4.9,6.5,6.25,0,1.9,64),o,-60,26.6,8),Je(Z(ze(-1.1,0,0,1.1,3.6,1.5,.8,.25),t,30),-56.6,26.7,14.6),Je(Z(new ct(4.6,4.9,2.9,48),t,30),-60,28.7,8),Je(Z(new ct(3.9,4.2,.4,48),o,30),-60,30.2,8),pl(3.1,.8,n,-71.2,25.7,5,28),pl(2.6,1.3,o,-71.2,25.9,5,28)),Se.children[Se.children.length-5].rotation.x=-.12,Se.add(Je(Md(md,7.4,5.2),32.5,22.4,.06),Je(Wi((M,R,H)=>{M.font="italic 700 3.4px "+_,M.fillStyle="#8b8d92",M.fillText("APS-C",R/2,H/2)},14,5,20),31.5,-24,.06));let w=new is(1.7,24,10,0,fn,0,1.2),y=ot(Je(Z(qn(1.8,2.5,0,.5,.12),o,30),0,0,0),Je(Z(w,gt("cam","#8b6f62",.18,.3),0),0,0,-.7));y.children[1].rotation.x=Math.PI/2,y.position.set(-39.6,20.4,0);let O=ot(Z(qn(5.2,6,0,.7,.2),n,30),Z(ze(-3,-4.6,0,3,4.6,2.9,2.8,.6),t,30));O.position.set(-33.4,-16,0),O.rotation.z=.6,O.children[0].scale.set(.74,1.02,1);let le=ot(Je(Z(ze(-4.9,-2,0,4.9,2,.35,2,.12),t,30),-61,11.5,16.45),Je(Z(ze(-4.2,-1.4,0,4.2,1.4,.62,1.4,.15),gt("cam","#120a0c",.1,.2),30),-61,11.5,16.45));Se.add(y,O,le),Se.add(Z(ze(-46,25.7,-.2,41.4,26,.1,.1,0),h,0));for(let[M,R]of[[-43,-27],[37.5,-27.4],[37.8,11],[-43,24]])Se.add(Yn(o,M,R,.05,1));for(let M of[-40,34.5])for(let R of[-24,-6,14])Se.add(Je(Z(new ct(1.5,1.7,7,16),t,30),M,R,-5.4)),Se.children[Se.children.length-1].rotation.x=Math.PI/2;for(let M of[-20,-12,-4,4,12,20])Se.add(Z(ze(37.2,M-.35,-9,40,M+.35,-2,.1,0),t,0));for(let M=0;M<5;M++)Se.add(Z(ze(-40+M*3.2,-29.6,-9,-39.4+M*3.2,-26.6,-2,.1,0),t,0));let X=M=>{let R=ot(Je(Z(new ss(2.3,.55,12,32),a,0),0,0,0),Je(Z(new ct(1.1,1.3,2.4,16),a,0),-1.6*M,0,0),Je(Z(new ct(2,2.2,.8,20),o,0),-2.4*M,0,0));for(let H of[1,2])R.children[H].rotation.z=Math.PI/2;return R};Se.add(Je(X(1),Xe+2.6,21,-7),Je(X(-1),Ze-2.6,21,-7));let ae=ot(Z(Jn([[24,-1],[30.9,-1],[31.6,-.4],[31.6,1.2],[30.8,1.8],[24,1.8],[24,-1]]),t,28),Z(Jn([[23.1,1],[30.2,1],[30.5,1.3],[30.5,2.6],[30.2,2.9],[23.4,2.9],[23.1,2.6],[23.1,1]]),a,28));for(let M of[45,135,225,315])ae.add(Yn(a,27*Math.cos(M*ln),27*Math.sin(M*ln),2.95,1.55));let ue=Je(Z(new ct(1.1,1.1,.2,20),u,0),27*Math.cos(62*ln),27*Math.sin(62*ln),2.95);ue.rotation.x=Math.PI/2;let $=Je(Z(new ct(.9,.9,1.4,20),a,0),27*Math.cos(203*ln),27*Math.sin(203*ln),3);$.rotation.x=Math.PI/2,ae.add(ue,$);for(let M=0;M<3;M++){let R=M*fn/3+1.1,H=new kt;H.absarc(0,0,23.2,R,R+.9),H.absarc(0,0,21.7,R+.9,R,!0),ae.add(Z(_t(H,1.2,2.2,.1),a,28))}ae.add(Z(ml(23,-5,1,1,.5),n,0),Z(qn(23,24,-5.4,-1,.2),n,28));let ne=new kt;ne.absarc(0,0,22.6,-2.3,-.84),ne.absarc(0,0,18.4,-.84,-2.3,!0),ae.add(Z(_t(ne,-4,1,.3),n,28));for(let M=0;M<10;M++){let R=-2.2+M*.14,H=Je(Z(new ct(.42,.42,1.2,12),c,0),20.6*Math.cos(R),20.6*Math.sin(R),1.3),te=Je(Z(new ct(.75,.75,.3,14),o,0),20.6*Math.cos(R),20.6*Math.sin(R),1);H.rotation.x=te.rotation.x=Math.PI/2,ae.add(H,te)}yield;let xe=new kt;xe.moveTo(Ze+5,-0),xe.lineTo(Xe-4,0),xe.quadraticCurveTo(Xe,0,Xe,4),xe.lineTo(Xe,20),xe.quadraticCurveTo(Xe,24,Xe-4,24),xe.lineTo(Ze+8,24),xe.quadraticCurveTo(Ze,24,Ze,16),xe.lineTo(Ze,5),xe.quadraticCurveTo(Ze,0,Ze+5,0);let Re=ot(Z(qs(Js(_t(xe,0,8.6,.9,4,16)),0,27,0),t,28));Re.add(Je(Md(pd,19,3.7),-28.5,31.7,.08));let P=Je(Wi((M,R,H)=>{M.font="italic 700 3px "+_,M.fillStyle="#c9cbd0",M.fillText("\u03B16000",R/2,H/2)},14,5,20),30,35.66,-6);P.rotation.set(-Math.PI/2,0,Math.PI),Re.add(P),Re.add(Z(ze(-38.4,35.2,-19.4,-12.6,35.72,-2.6,1.2,.05),h,0),Z(ze(-38,34.8,-19,-13,36.5,-3,1,.3),t,28),Z(ze(-37,35.2,-20.6,-14,36.2,-19.2,.4,.2),o,28));for(let M of[-13.5,13.5])for(let R=0;R<4;R++)Re.add(Je(Z(new Ut(.8,.12,1.6),h,0),M+(R-1.5)*1.3*Math.sign(M)+.2,35.62,-4));let ie=Wi((M,R,H)=>{M.strokeStyle="#cfd1d6",M.lineWidth=.28,M.beginPath(),M.arc(R/2,H/2,1,0,7),M.moveTo(R/2-2.4,H/2),M.lineTo(R/2+2.4,H/2),M.stroke()},6,3,24);ie.rotation.x=-Math.PI/2,ie.position.set(17,35.66,-13),Re.add(ie);for(let[M,R]of[[-72,-20],[34,-20],[34,-3],[-42,-4]])Re.add(Yn(o,M,26.9,R,1.1,"y"),Je(Z(new ct(1.7,1.9,3,16),t,30),M,25.6,R));let fe=Xs(56,14,10,23,[[16,7,6,5],[34,7,8,6]],3),ve=Z(js(_t(on(-40,3,16,17,1),0,.8,.05),-40,3,56,14),Ks("cam",fe),28);ve.geometry.rotateX(Math.PI/2),ve.position.set(0,26.6,-20),Re.add(ve);let be=ot(Z(qs(Js(_t(on(-9.5,3,9.5,21,1),0,.8,.2)),0,36,0),a,28));for(let M of[-1,1])be.add(Z(qs(Js(_t(on(M>0?7:-9.5,3,M>0?9.5:-7,19,.4),0,3,.1)),0,36,0),a,28),Z(qs(Js(_t(on(M>0?5.6:-9.5,3,M>0?9.5:-5.6,19,.4),0,.7,.1)),0,38.6,0),a,28));be.add(pl(1.5,.6,c,0,37.1,-11,20),Z(ze(-6,36.7,-20.4,6,38,-17.6,.3,.1),n,28));for(let M=0;M<20;M++)be.add(Je(Z(new Ut(.28,.5,1.7),c,0),(M-9.5)*.5,38,-19));for(let M of[-5,5])for(let R of[-6,-14])be.add(Yn(o,M,36.95,R,.8,"y"));let Ie=Wi((M,R,H)=>{M.translate(R/2,H/2),M.font="700 2.5px "+_,["P","A","S","M","MR","\u25A6","SCN","\u25A3","\u25C9"].forEach((te,oe)=>{M.save(),M.rotate(oe/9*fn),M.fillStyle=oe===7?"#35b7a4":oe===8?"#e59a2f":"#e9eaec",M.fillText(te,0,-6.4),M.restore()}),M.strokeStyle="rgba(255,255,255,.1)",M.lineWidth=.08;for(let te=.4;te<4.6;te+=.35)M.beginPath(),M.arc(0,0,te,0,7),M.stroke()},18,18,24);Ie.rotation.x=-Math.PI/2;let Qe=(M,R)=>ot(Je(Z(new ct(2.4,2.4,5,24),l,30),M,33.2,R),Je(Z(new ct(4.6,4.6,.8,36),c,30),M,34.4,R)),me=ot(gl(Ri(0,9.4,8.8,0,2,44),t,-49,35.2,-12),gl(Ri(0,9.4,8.8,2.2,4.2,44),t,-49,35.2,-12),Je(Z(new ct(8.8,9.1,.7,64),t,30),-49,39.6,-12),Je(Ie,-49,40.02,-12),Qe(-49,-12));me.children[1].rotation.z=.07;let rt=ot(gl(Ri(0,8.4,8,0,3.8,84),t,-69,35.2,-12),Je(Z(new ct(7.4,7.8,.5,64),o,30),-69,39.1,-12),Je(Z(new ct(6.4,6.4,.1,64),t,30),-69,39.36,-12),Qe(-69,-12)),Ye=on(16,18.4,36,35.2,3);Ye.holes.push(on(19.6,21.6,32.4,31.6,1,un));let Ne=gt("cam","#07060c",.06,.5),$e=ot(Z(ze(15,17,-30,37,36.5,-15,2,.6),n,28),Z(_t(Ye,-36.4,-29.8,1,4),r,28),Z(ze(19,21,-31.4,33,32,-31,.8,.05),Ne,28),Z(ze(17.8,19.8,-32,34.2,33.4,-29.6,1.4,.3),o,28),Je(Z(new ct(6,6,2.2,48),o,30),26,27,-14),Je(Z(new ct(5.4,5.4,9,48),n,30),26,27,-11),Je(Z(new ct(5.7,5.7,.8,48),l,30),26,27,-7.2));for(let M of[4,5,6])$e.children[M].rotation.x=Math.PI/2;let Rt=Je(new bt(new is(5.2,40,14,0,fn,0,.9),gd("#7f9cff","rest")),26,27,-9.9);Rt.rotation.x=Math.PI/2,$e.add(Rt);for(let M of[19.6,22,24.4,29.4,31.8,34.2])$e.add(Z(ze(14.7,M-.35,-29,15.2,M+.35,-16,.1,0),o,0),Z(ze(36.8,M-.35,-29,37.3,M+.35,-16,.1,0),o,0));for(let[M,R]of[[17,19],[35,19],[17,34.6],[35,34.6]])$e.add(Yn(a,M,R,-14.9,.9));let cn=Xs(16,12,12,31,[[8,6,5,5]],1);$e.add(Z(js(ze(18,18,-15.1,34,20.6,-14.7,.3,.05),18,18,16,12),Ks("cam",cn),28),Z(ze(21,13,-20,31,17.6,-19.7,.2,.02),v,0)),yield;let Yi=on(-24,-20,24,20,2);Yi.holes.push(on(-12.6,-8.6,12.6,8.6,.6,un));let Xt=ot(Z(_t(Yi,-10,-7.6,.25),o,28));for(let M=0;M<4;M++)Xt.add(Z(ze(-14,-19.2+M*2.5,-7.5+M*.22,14.5,-14+M*2.5,-7.35+M*.22,.3,0),n,28),Z(ze(-14,16-M*1.6,-7.5+M*.22,14.5,19-M*1.6,-7.35+M*.22,.3,0),n,28));Xt.add(Je(Z(new ct(3.1,3.1,13,32),l,30),-19.4,8,-5.4),Je(Z(new ct(3.2,3.2,1,32),o,30),-19.4,3,-5.4),Je(Z(new ct(3.2,3.2,1,32),o,30),-19.4,13,-5.4),Je(Z(new ct(2.3,2.3,9,32),f,30),-19.4,-8.5,-5.6),Z(ze(15.5,-17,-7.6,22.5,17,-4.6,1,.3),n,28));for(let M=0;M<9;M++)Xt.add(Je(Z(new ss(2.32,.13,6,28),f,0),-19.4,-12.4+M,-5.6)),Xt.children[Xt.children.length-1].rotation.x=Math.PI/2;for(let[M,R,H,te,oe]of[[19,9,3,-4.6,22],[19,3.3,2.6,-4.4,20],[19,-3,3.6,-4.7,28],[19,-9.6,2.8,-4.5,22]])Xt.add(Je(Z(Ri(.6,H,H-.42,0,.9,oe),c,0),M,R,te),Je(Z(new ct(.6,.6,1.8,14),a,0),M,R,te+.5)),Xt.children[Xt.children.length-1].rotation.x=Math.PI/2;for(let[M,R]of[[-22,-18],[22,-18.4],[-22,18],[22,18.4]])Xt.add(Yn(a,M,R,-7.5,1));Xt.add(Z(ze(-13.4,-9.4,-7.7,13.4,-8.7,-6.9,.1,0),l,28),Z(ze(-13.4,8.7,-7.7,13.4,9.4,-6.9,.1,0),l,28));let nr=Xs(46,38,20,11,[[7,30,5,5],[39,30,6,4],[6,7,4,6],[40,8,5,6]],6,{base:"#080c14",pour:"#0d1524",trace:"#22365a"}),Ci=Z(js(ze(-23,-19,-18.4,23,19,-17,1.5,.15),-23,-19,46,38),Ks("cam",nr),28),Qn=ot(Ci,Z(ze(-16.4,-12.6,-17,16.4,12.6,-15.5,.8,.2),gt("cam","#2a2523",.6,.1),28),Z(ze(-14.6,-10.7,-15.55,14.6,10.7,-15.42,.3,0),h,28),Z(ze(-12.3,-8.4,-15.5,12.3,8.4,-15.2,.2,0),c,28));Qn.add(E(-16,11,-17,5,5,.9),E(16,11,-17,6,4,.9),E(-17,-12,-17,4,6,.9),E(17,-11,-17,5,6,.9));{let H=new En(new Ut(1,.09,.09),c,168),te=new xt,oe=new mn,ge=new En(new Ut(.26,.7,.08),c,168),Pe=new Kt,He=0;for(let et of[-1,1]){for(let Le=0;Le<58;Le++){let je=(Le-28.5)*.4;te.compose(ht(je,et*8.95,-15.18),Pe.setFromEuler(oe.set(0,0,Math.PI/2)),ht(1.5,1,1)),H.setMatrixAt(He,te),te.compose(ht(je,et*9.9,-15.38),Pe.identity(),ht(1,1,1)),ge.setMatrixAt(He++,te)}for(let Le=0;Le<26;Le++){let je=(Le-12.5)*.6;te.compose(ht(et*12.95,je,-15.18),Pe.identity(),ht(1.6,1,1)),H.setMatrixAt(He,te),te.compose(ht(et*13.9,je,-15.38),Pe.setFromEuler(oe.set(0,0,Math.PI/2)),ht(1,1,1)),ge.setMatrixAt(He++,te)}}Qn.add(H,ge)}let Ft=new dn({uniforms:{t:{value:vd},on:{value:0},out:{value:0},dim:{value:1},lamp:{value:ht(0,0,1)}},vertexShader:"varying vec2 u;varying vec3 v,n;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);v=p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 u;varying vec3 v,n;uniform sampler2D t;uniform float on,out_,dim;uniform vec3 lamp;
    void main(){vec3 N=normalize(n),r=reflect(normalize(v),N),L=normalize(lamp-v);
    /* interference colours, sliding with the angle you look from */
    float a=u.x*.42+u.y*.3+r.x*.9+r.y*.7;vec3 film=.5+.5*cos(6.283*(a+vec3(.62,.28,.08)));vec3 col=mix(vec3(.01,.10,.14),film*vec3(.35,.75,.8),.55)*(.32+.68*pow(max(dot(r,L),0.),3.));col+=vec3(.8,.95,1.)*pow(max(dot(r,L),0.),60.)*.35;
    /* the photograph falls on it from the top down, then drains to the right */
    vec3 p=texture2D(t,u).rgb;float e=on*1.12-(1.-u.y),lit_=smoothstep(0.,.03,e),line=exp(-e*e*2600.)*step(.001,on)*step(on,.999);col=mix(col,p*1.05,lit_*.96)+vec3(1.,.82,.5)*line*.9;
    float d=out_*1.25-u.x,gone=smoothstep(0.,.16,d);col=mix(col,col*.05,gone)+vec3(1.,.78,.42)*exp(-d*d*700.)*step(.001,out_)*.8;
    /* the pixels themselves, once you are near enough */
    vec2 g=u*vec2(300.,200.),w=fwidth(g),f=abs(fract(g)-.5);float near=clamp(1.-max(w.x,w.y)*2.2,0.,1.);col*=1.-.45*near*smoothstep(.34,.48,max(f.x,f.y));
    gl_FragColor=vec4(col*dim,1.);
    #include <colorspace_fragment>
    }`.replace(/out_/g,"drain")});Ft.uniforms.drain=Ft.uniforms.out;let di=new bt(new bn(23.5,15.6),Ft);di.position.set(0,0,-15.12),Qn.add(di);for(let[M,R]of[[-20.6,16.6],[20.6,16.6],[-20.6,-16.6],[20.6,-16.6]])Qn.add(Yn(a,M,R,-16.8,1.5));yield;let pn=on(-42,-29,40,25,2.5);pn.holes.push(on(-21,-17,21,17,2,un),on(26,-20,36,14,2,un),on(-38,-22,-28,16,2,un),Zn(-32,20.6,1.6),Zn(31,19,1.6),Zn(31,-25,1.4),Zn(-24,-23.5,1.2),Zn(23,-23.5,1.2),Zn(0,21.2,1.4),Zn(-10,21.2,1),Zn(10,21.2,1));let yn=ot(Z(_t(pn,-20.4,-18.8,.2),l,28),Z(ze(-42,-29,-20.4,40,-27.4,-6,.4,.1),l,28));for(let[M,R]of[[-39,22],[37,22],[-39,-24],[37,-24],[-24,21],[24,21]])yn.add(Je(Z(new ct(1.5,1.7,3.4,20),l,30),M,R,-17.6),Yn(a,M,R,-15.8,1.1)),yn.children[yn.children.length-2].rotation.x=Math.PI/2;for(let[M,R,H,te]of[[-24.6,-22,-23.6,18],[23.4,-22,24.4,18],[-22,18.4,22,19.2],[-22,-19.4,22,-18.6]])yn.add(Z(ze(M,R,-19,H,te,-17.4,.2,.1),l,28));for(let M=0;M<9;M++)yn.add(Z(ze(-38+M*9,-29,-18.8,-37.3+M*9,-27.3,-7,.1,0),l,0));yn.add(Z(ze(-20,-27.6,-19.4,18,-20.6,-19.1,.4,.02),f,28)),yield;let Zt=new kt;Zt.moveTo(-41,-27),Zt.lineTo(38,-27),Zt.lineTo(38,8),Zt.lineTo(26,8),Zt.lineTo(26,22),Zt.lineTo(-30,22),Zt.lineTo(-30,12),Zt.lineTo(-41,12),Zt.lineTo(-41,-27);let ds=[[35,23,17,17],[55,23,11,14],[14,23,10,13],[51,41,9,7],[29,41.5,7,6],[71,11,8,9]],fi=Xs(79,49,15,5,ds,9),Ot=ot(Z(js(_t(Zt,-22.6,-21.4,.12),-41,-27,79,49),Ks("cam",fi),28));Ot.add(E(-6,-4,-21.4,17,17,1.8,1,["BIONZ X","CXD90027GF"],2.7),E(14,-4,-21.4,11,14,1.2,1,["DDR3","4Gb"],1.7),E(-27,-4,-21.4,10,13,1.1),E(10,14,-21.4,9,7,1),E(-12,14.5,-21.4,7,6,1),E(30,-16,-21.4,8,9,1.1),A(-24,-22,-21.4,20,3.6),A(6,-22,-21.4,22,3.6),A(34,2,-21.4,3.4,9),A(-2,19,-21.4,12,2.8),I(-35.5,3,-21.4,8,12,1.6),I(21.5,17,-21.4,6.6,7,1.6));for(let[M,R]of[[24,-13],[24,-8.6],[24,-4.2],[-19,10.4],[2.6,9.2]])Ot.add(Z(ze(M-1.7,R-1.7,-21.4,M+1.7,R+1.7,-19.8,.5,.2),o,28),Je(Z(new ct(1.25,1.25,.1,20),f,0),M,R,-19.78)),Ot.children[Ot.children.length-1].rotation.x=Math.PI/2;for(let[M,R]of[[-37,-23],[34,-24],[22,6.6],[-27,19]])Ot.add(Yn(a,M,R,-21.2,1.3));let pi=3,mi=()=>(pi=pi*16807%2147483647)/2147483647,Xn=new En(new Ut(1,.55,.5),x,150),Kn=new En(new Ut(.24,.58,.53),l,300),Ii=new xt;for(let M=0;M<150;M++){let R=M%3===0,H=M%50,te=[-15.6,-17.4,7.6][Math.floor(M/50)],oe=-39+H*1.24+(mi()<.12?.6:0),ge=te+(R?.2:0);Ii.makeRotationZ(R?Math.PI/2:0),Ii.setPosition(oe,ge,-21.15),Xn.setMatrixAt(M,Ii);for(let Pe of[0,1])Ii.setPosition(oe+(R?0:(Pe-.5)*.9),ge+(R?(Pe-.5)*.9:0),-21.14),Kn.setMatrixAt(M*2+Pe,Ii)}Ot.add(Xn,Kn),Ot.add(Z(ze(-22,-14,-23.1,22,14,-22.6,1,.1),f,28),I(-34,-8,-22.6,9,16,1.4,-1),I(31,-8,-22.6,10,18,1.4,-1),A(-8,18.6,-22.6,16,3,-1),A(14,-21.5,-22.6,20,3.4,-1),A(-20,-21.5,-22.6,14,3.4,-1));for(let M=0;M<7;M++)Ot.add(Z(ze(-19+M*6,-12,-23.35,-15.6+M*6,12,-23.05,.6,.1),f,28));yield;let fs=L(0);fs.holes.push(on(-41,-26,36,9,2,un));let Ln=ot(Z(_t(fs,-25.4,-23.2,.5),t,28),Z(_t(we.clone(),-23.4,-12.4,.2),t,28));for(let M of[-39,32])for(let R of[-20,-4,14])Ln.add(Je(Z(new ct(1.3,1.6,6,16),t),M-(M<0?4:-6),R,-20.4)),Ln.children[Ln.children.length-1].rotation.x=Math.PI/2;for(let M=0;M<8;M++)Ln.add(Z(ze(-46+M*11,20.5,-23.2,-45.4+M*11,25.4,-18,.1,0),t));Ln.add(Z(ze(-76,-28,-23.2,-48,14,-22.7,1,.05),f));let S=ot(Z(ze(-45,-30.4,-31.4,40.3,11.6,-26.6,2,.6),t,28),Z(ze(-43.6,-29,-31.5,39,10.6,-31.2,1.4,.04),gt("cam","#060607",.12,.3),28),Z(ze(-39,-25,-26.8,34,8,-26,1,.1),l,28),Z(ze(-30,-19,-26.1,10,2,-25.7,.6,.05),f,28));for(let M of[-1,1])S.add(Je(Z(new ct(1.5,1.5,14,20),o,30),M*22-3,9.2,-26.4)),S.children[S.children.length-1].rotation.z=Math.PI/2;for(let[M,R]of[[-36,-22],[31,-22],[-36,5],[31,5]])S.add(Yn(a,M,R,-25.95,1));let N=ot(Z(ze(-76.4,-29,-14,-49.4,16,3.4,2,.7),gt("cam","#222428",.46,.15),28));N.add(Je(Wi((M,R,H)=>{M.fillStyle="#d9dbe0",M.font="700 4.4px "+_,M.fillText("NP-FW50",R/2,9),M.font="500 2.4px "+_,M.fillText("7.2V  1020mAh  7.3Wh",R/2,15),M.strokeStyle="#d9dbe0",M.lineWidth=.3,M.strokeRect(3,4,R-6,15),M.font="600 2.4px "+_,M.fillText("Li-ion",R/2,24),M.font="500 1.5px "+_,M.globalAlpha=.6,["Rechargeable battery pack","Use the specified charger only","Do not crush or expose to fire"].forEach((te,oe)=>M.fillText(te,R/2,29+oe*2.2))},31,44,16),-62.9,-6.5,3.46)),N.children[1].scale.x=.86;for(let M=0;M<3;M++)N.add(Z(ze(-73+M*5,-29.3,-9,-70+M*5,-28.6,-1,.3,0),c,28),Z(ze(-73.3+M*5,-29.1,-9.4,-69.7+M*5,-28.8,-.6,.4,0),h,0));N.add(Z(ze(-76.5,-22,-14.1,-49.3,-20.8,3.5,1.8,.4),g,28),Z(ze(-58,-29.4,-10,-51,-28.7,0,.4,.05),x,28));let K=ot(Z(ze(-77.2,-31.7,-20,-46.5,-30.2,8,.6,.2),t,28),Z(ze(-75.6,-30.3,-18.4,-48.4,-29.6,6.4,.6,.1),n,28),Z(ze(-66,-32.1,2,-57,-31.5,6.4,1.4,.2),o,28),Je(Z(new ct(.9,.9,26,18),a,30),-61.8,-30.4,-19.6));K.children[3].rotation.z=Math.PI/2;for(let M=0;M<4;M++)K.add(Z(ze(-73+M*6,-29.7,-14,-72.3+M*6,-29,4,.1,0),n,0));an("E-mount",ae,[0,0,24],"front"),an("Magnesium shell",Se,[0,0,0],"rest"),an("top",Re,[0,28,-6],"rest"),an("flash shoe",be,[0,44,-6],"rest"),an("Mode dial",me,[0,46,-6],"rest"),an("dial",rt,[0,46,-6],"rest"),yield,an("Shutter",Xt,[0,0,-26],"guts"),an("24 megapixel sensor",Qn,[0,0,-48],"guts"),an("frame",yn,[0,0,-74],"rest"),an("Image processor",Ot,[0,0,-101],"rest"),an("Viewfinder",$e,[0,24,-114],"rest"),an("back",Ln,[0,0,-130],"rest"),an("Screen",S,[0,0,-156],"rest"),an("Battery",N,[0,-52,-6],"rest"),an("door",K,[0,-96,-6],"rest");for(let M of ui){let R=null,H=0;M.o.children.forEach(te=>{if(te.isMesh&&!te.material.isShaderMaterial&&!te.material.transparent){te.geometry.computeBoundingSphere();let oe=te.geometry.boundingSphere.radius*(te.material.metalness>.9?.9:1);oe>H&&(H=oe,R=te)}}),R&&(R.castShadow=!0)}return ui.forEach(M=>b.add(M.o)),b.userData={blades:q,sense:Ft},b}var qs=(i,e,t,n)=>i.translate(e,t,n);function gl(i,e,t,n,s){let r=Z(i,e,0);return r.rotation.x=-Math.PI/2,r.position.set(t,n,s),r}var $s=[9.6,4.8,1.05];function Ox(){let i=nh(256,1300,.5);i.repeat.set(.24,.24);let e=gt("card","#141517",.52,.12,{bumpMap:i,bumpScale:.12}),t=gt("card","#0d0e10",.75,.05),n=gt("card","#f0c46c",.3,.9),s=gt("card","#131418",.34,.25),r=gt("card","#a7acb3",.32,.95),a=gt("card","#b89a72",.55,.1),o=gt("card","#5b6472",.16,.95),l=gt("card","#0a0b0c",.4,.2),c="Hanken,sans-serif",h=(J,Fe)=>(J.moveTo(-11,-16),J.lineTo(11,-16),J.quadraticCurveTo(12,-16,12,-15),J.lineTo(12,12),J.lineTo(8,16),J.lineTo(-11,16),J.quadraticCurveTo(-12,16,-12,15),J.lineTo(-12,-15),J.quadraticCurveTo(-12,-16,-11,-16),J),d=20.4,u=24.6,f=46,x=J=>{let Fe=xl(d*f,u*f),Q=Fe.getContext("2d"),q=d,de=u;Q.scale(f,f),Q.textBaseline="middle";let Me=()=>{Q.beginPath(),Q.moveTo(.5,0),Q.lineTo(q-4.2,0),Q.lineTo(q,4.2),Q.lineTo(q,de-.5),Q.quadraticCurveTo(q,de,q-.5,de),Q.lineTo(.5,de),Q.quadraticCurveTo(0,de,0,de-.5),Q.lineTo(0,.5),Q.quadraticCurveTo(0,0,.5,0),Q.closePath()},_e=(Ze,Xe,lt,F,...L)=>{let pe=Q.createLinearGradient(Ze,Xe,lt,F);return L.forEach(([we,Y])=>pe.addColorStop(we,Y)),pe},Ae={ink:"rgb(0,92,60)",gold:"rgb(0,104,240)",red:"rgb(0,104,130)",white:"rgb(0,120,10)"},Ke=(Ze,Xe)=>J?Ae.gold:_e(0,Ze,0,Xe,[0,"#ffe6a6"],[.45,"#f0bd55"],[1,"#c78c2c"]),Ve=J?Ae.white:"#fff";Me(),Q.fillStyle=J?Ae.ink:_e(0,0,q,de,[0,"#161618"],[.55,"#09090a"],[1,"#040405"]),Q.fill(),Q.save(),Me(),Q.clip(),Q.strokeStyle=J?"rgb(0,60,150)":"rgba(255,255,255,.028)",Q.lineWidth=.05;for(let Ze=-de;Ze<q;Ze+=.34)Q.beginPath(),Q.moveTo(Ze,de),Q.lineTo(Ze+de,0),Q.stroke();return Q.fillStyle=J?Ae.red:_e(0,6.2,q,10,[0,"#ea161d"],[1,"#a80a12"]),Q.beginPath(),Q.moveTo(0,6.3),Q.lineTo(q,6.3),Q.lineTo(q,8.4),Q.lineTo(13.2,8.4),Q.lineTo(11.4,10.6),Q.lineTo(0,10.6),Q.fill(),Q.fillStyle=Ke(8.4,10.85),Q.beginPath(),Q.moveTo(0,10.6),Q.lineTo(11.4,10.6),Q.lineTo(13.2,8.4),Q.lineTo(q,8.4),Q.lineTo(q,8.62),Q.lineTo(13.3,8.62),Q.lineTo(11.5,10.84),Q.lineTo(0,10.84),Q.fill(),Q.fillRect(0,6.12,q,.16),Q.restore(),Q.textAlign="left",Q.fillStyle=Ve,Q.font="700 2.75px "+c,Q.letterSpacing="-.09px",Q.fillText("MosieAtelier",1.2,3.5),Q.font="italic 700 2.1px "+c,Q.letterSpacing=".02px",Q.fillText("Ultra",1.2,8.5),Q.fillStyle=Ke(12.6,19),Q.font="700 8.2px "+c,Q.letterSpacing="-.35px",Q.fillText("64",.95,16),Q.font="700 2.7px "+c,Q.letterSpacing="0px",Q.fillText("GB",10.9,18),Q.fillStyle=Ke(de-2.8,de-1),Q.font="700 1.75px "+c,Q.fillText("SDXC",1.2,de-1.9),Q.font="700 1.75px Georgia,serif",Q.fillText("I",6.75,de-1.87),Q.font="700 1.35px "+c,Q.lineWidth=.17,Q.strokeStyle=J?Ae.gold:"#e9b54a",Q.beginPath(),Q.roundRect(8.6,de-2.95,2.9,2.1,.35),Q.stroke(),Q.fillText("U3",9.22,de-1.86),Q.fillStyle=J?Ae.red:"#ea1c23",Q.font="italic 700 2px "+c,Q.fillText("V30",q-5,de-1.9),Fe},v=er(x(0),1),g=er(x(1)),m=gt("card","#fff",1,1,{map:v,metalnessMap:g,roughnessMap:g,emissive:"#fff",emissiveMap:v,emissiveIntensity:.2,transparent:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),b=new bt(new bn(d,u),m);b.renderOrder=1,b.position.set(0,1.6,1.07);let _=ot(Z(_t(h(new kt),.35,1.05,.15),e,28,Mn.card)),E=(J,Fe)=>{let Q=ot();for(let q of[-13.6,-4,5.4])Q.add(Z(ze(-10.4,q-.16,J,10.4,q+.16,Fe,.1,0),t,0));for(let q of[-10.4,10.1])Q.add(Z(ze(q,-14.4,J,q+.3,11,Fe,.1,0),t,0));for(let[q,de]of[[-9.2,-14.6],[9.2,-14.6],[-9.2,13.6],[6,13.6]])Q.add(Je(Z(new ct(.45,.5,Math.abs(Fe-J)+.12,16),t,0),q,de,(J+Fe)/2)),Q.children[Q.children.length-1].rotation.x=Math.PI/2;return Q};_.add(E(.05,.36));for(let J=0;J<7;J++)_.add(Z(ze(11.92,-4+J*.7,.4,12.12,-3.65+J*.7,1,.05,0),e,0));let I=ot(Z(ze(-12.1,6.4,-.5,-10.9,9.8,.5,.2,.05),gt("card","#d8d9dc",.5,0),28,Mn.card));for(let J=0;J<4;J++)I.add(Z(ze(-12.22,7.2+J*.55,-.4,-12.05,7.45+J*.55,.4,.05,0),t,0));let A=h(new kt),p=ot(Z(_t(A,-1.05,-.35,.15),e,0)),T=J=>{let Fe=[];for(let[q,de]of J)q.forEach((Me,_e)=>{let Ae=q[(_e+1)%q.length];Fe.push(ht(Me.x,Me.y,de),ht(Ae.x,Ae.y,de))});let Q=new ts(new Ht().setFromPoints(Fe),Mn.card);Q.renderOrder=2,p.add(Q)};T([[A.getPoints(8),-1.05],[A.getPoints(8),-.35]]);for(let J=0;J<9;J++)p.add(Je(Z(new Ut(1.6,5.2,.06),n,0),-9.4+J*2.35,12.2-(J===8?1.4:0),-1.06),Z(ze(-10.55+J*2.35,9.4,-1.22,-10.3+J*2.35,15.4,-.95,.08,.02),e,0));let D=h(new kt);D.holes.push(on(-10.6,-14.8,10.6,14.2,.6,un)),p.add(Z(_t(D,-.4,.35,0),t,0),E(-.36,-.1));let C=on(-10.6,-14.8,10.6,14.2,.6).getPoints(6);T([[A.getPoints(8),.35],[C,.35],[C,-.34]]);let U=20.6,k=28,B=J=>[J[0]+U/2,J[1]+k/2,J[2],J[3]],G=Xs(U,k,52,9,[B([0,-6,13.2,9.2]),B([-3.2,5.1,6,5.8]),B([5.6,-1.2+3,2.6,2.6])],3),V=ot(Z(js(ze(-U/2,-k/2,-.3,U/2,k/2,0,.5,.04),-U/2,-k/2,U,k),Ks("card",G),28,Mn.card));for(let J=0;J<9;J++)V.add(Je(Z(new Ut(1.5,4.4,.05),n,0),-8.6+J*2.15,11.4,.03));let ee=ot(Z(ze(-6.6,-10.6,0,6.6,-1.4,.12,.25,.03),s,28,Mn.card)),W=ot(Z(ze(-6.6,-10.6,.36,6.6,-1.4,.95,.25,.08),s,28,Mn.card));for(let J=0;J<4;J++)ee.add(Z(ze(-5.7+J*.16,-9,.12+J*.055,5.3+J*.16-.1,-3,.17+J*.055,.04,0),o,0));{let Fe=new En(new ss(.32,.017,5,10,Math.PI*.8),n,108),Q=new xt,q=new mn,de=0;for(let Me of[-1,1])for(let _e=0;_e<54;_e++)Q.makeRotationFromEuler(q.set(0,Me>0?-Math.PI/2:Math.PI/2,0)),Q.makeRotationFromEuler(q.set(Math.PI/2*0,Math.PI/2,0)),Q.setPosition(-5.1+_e*.193,Me*3.12-6,.16),Fe.setMatrixAt(de++,Q);ee.add(Fe)}let ce=Wi((J,Fe,Q)=>{J.fillStyle="#8b8f98",J.textAlign="left",J.font="600 1px "+c,J.fillText("MA 64G",.8,1.6),J.font="500 .72px "+c,J.fillText("3D NAND FLASH",.8,2.9),J.font="500 .55px "+c,J.fillText("2652  TLC  8D",.8,Q-1),J.beginPath(),J.arc(Fe-1,Q-1,.32,0,7),J.fill()},13,9,70,"card");ce.position.set(0,-6,.97),W.add(ce);let j=new En(new Ut(.24,.75,.1),r,48),se=new xt;for(let J=0;J<48;J++)se.setPosition(-6+J%24*.522,J<24?-10.85:-1.15,.07),j.setMatrixAt(J,se);ee.add(j);let ye=ot(Z(ze(-6.2,2.2,0,-.2,8,.8,.2,.07),s,28,Mn.card)),De=Wi((J,Fe,Q)=>{J.fillStyle="#8b8f98",J.font="600 .95px "+c,J.fillText("MA3281",Fe/2,Q/2-.5),J.font="500 .6px "+c,J.fillText("UHS-I",Fe/2,Q/2+.6),J.beginPath(),J.arc(.7,Q-.7,.22,0,7),J.fill()},5.6,5,70,"card");De.position.set(-3.2,5.1,.82),ye.add(De);let qe=new En(new Ut(.2,.5,.1),r,40);for(let J=0;J<40;J++){let Fe=J%10,Q=Math.floor(J/10);se.identity(),Q>1&&se.makeRotationZ(Math.PI/2),se.setPosition(Q<2?-5.7+Fe*.555:Q===2?-6.4:0,Q<2?Q?2:8.2:2.65+Fe*.535,.06),qe.setMatrixAt(J,se)}ye.add(qe);let re=ot(Z(ze(4.3,.5,0,6.9,3.1,.7,.15,.06),l,28,Mn.card),Je(Z(new ct(.9,.9,.06,20),r,0),5.6,1.8,.72));re.children[1].rotation.x=Math.PI/2;let Ee=new En(new Ut(.62,.36,.3),a,40),Ue=new En(new Ut(.16,.38,.32),r,80);for(let J=0;J<40;J++){let Fe=J>=16,Q=J<8?[1.2+J*1.02,3.9]:J<16?[1.2+(J-8)*1.02,8.8]:J<28?[-8.7,-11+(J-16)*1.02]:[8.5,-11+(J-28)*1.02];se.makeRotationZ(Fe?Math.PI/2:0),se.setPosition(Q[0],Q[1],.17),Ee.setMatrixAt(J,se);for(let q of[-1,1])se.makeRotationZ(Fe?Math.PI/2:0),se.setPosition(Q[0]+(Fe?0:q*.36),Q[1]+(Fe?q*.36:0),.17),Ue.setMatrixAt(J*2+(q+1)/2,se)}V.add(ee,ye,re,Ee,Ue,Z(ze(3,5.8,0,6.4,7.6,.7,.5,.08),r,28,Mn.card));let ke=er(yd,1),Te=new dn({uniforms:{t:{value:ke},on:{value:0},dim:{value:1},gap:{value:.045},lamp:{value:ht(0,0,1)}},vertexShader:"varying vec2 u;varying vec3 v;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);v=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 u;varying vec3 v;uniform sampler2D t;uniform float on,dim,gap;uniform vec3 lamp;
    void main(){vec2 g=u*vec2(8.,6.),c=floor(g),f=fract(g),e=abs(f-.5),w=fwidth(g)*.5;float in_=(1.-smoothstep(.5-gap*.3335-w.x,.5-gap*.3335+w.x,e.x))*(1.-smoothstep(.5-gap*.5-w.y,.5-gap*.5+w.y,e.y));vec2 q=(f-.5)/(1.-vec2(gap*.667,gap))+.5;
    vec3 L=normalize(lamp-v);float a=u.x*.9+u.y*.5,ph=mix((a+L.x*.8+L.y*.5)*.55,.265+(a-.7)*1.6,on);vec3 si=mix(vec3(.05,.07,.13),(.5+.5*cos(6.283*(ph+vec3(.60,.42,.30))))*vec3(.62,.72,.74),.6);
    float r_=5.-c.y;si*=.72+.45*fract((c.x*5.+r_*3.)/7.+.001);si*=texture2D(t,clamp(q,0.,1.)).rgb;
    vec3 col=mix(vec3(.62,.48,.25)*.6*(1.-on),si,in_);gl_FragColor=vec4(col*dim,1.);
    #include <colorspace_fragment>
    }`}),Ge=new bt(new bn($s[0],$s[1]*1),Te);Ge.position.set(0,-6,.36),ee.add(Z(ze(-5,-8.6,.33,5,-3.4,.35,.05,0),n,0));for(let J of[_,I,V,p,W])Td(J),Ed(J,"card"),J.children.forEach(Fe=>{Fe.isMesh&&!Fe.material.transparent&&(Fe.castShadow=!0)});_.add(b),V.add(Ge,W);let yt=new qt().add(_,I,V,p);return yt.userData={top:_,wp:I,pcb:V,bot:p,lid:W,die:Te,dm:Ge},yt}var $t=ht(98,0,-60),tr=[14.6,92,9.2],zx=i=>-62.75+4.6*Math.sin(Math.PI*Nn((i-23)/(tr[1]-23)))**2*(i>23)+1.1*dt((i-60)/30);function kx(){let e=new bn(1,1,90,1),t=e.attributes.position;for(let r=0;r<t.count;r++){let a=Dt(tr[0],tr[1],t.getX(r)+.5);t.setXYZ(r,a,t.getY(r)*tr[2],zx(a))}e.computeVertexNormals();let n=new dn({transparent:!0,side:Rn,uniforms:{t:{value:vd},head:{value:0},time:{value:0},dim:{value:1},lamp:{value:ht(0,0,1)}},vertexShader:"varying vec2 u;varying vec3 v,n;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);v=p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 u;varying vec3 v,n;uniform sampler2D t;uniform float head,time,dim;uniform vec3 lamp;
    float h(float p){return fract(sin(p*78.23)*43758.5);}
    void main(){float y=u.y*9.,i=floor(y),f=abs(fract(y)-.5),w=fwidth(y),tr=1.-smoothstep(.2-w,.2+w,f),seen=smoothstep(0.,.05,head-u.x);if(head<=0.)discard;
    vec3 L=normalize(lamp-v),R=reflect(normalize(v),normalize(n));float sp=pow(max(dot(R,L),0.),18.);
    float x=u.x*3.2-time*(.55+.25*h(i+2.)),c=fract(x+h(i)),beam=smoothstep(.0,.04,c)*(1.-smoothstep(.04,.62,c));beam=1.-c;beam=pow(beam,3.)*step(.0,c);beam=smoothstep(.45,1.,c)*step(c,.985);
    vec3 ph=texture2D(t,vec2(fract(x*.31+h(i)),(i+.5)/9.)).rgb;ph=mix(vec3(dot(ph,vec3(.33))),ph,1.7);ph=mix(vec3(1.,.72,.34),max(ph,0.)*1.5+.1,.7);
    vec3 base=vec3(.030,.020,.012)+vec3(.16,.10,.05)*sp,col=mix(base,vec3(.34,.23,.09)*(.45+sp*1.8),tr);col*=seen;
    col+=tr*ph*beam*1.15*seen;float d=head-u.x;col+=(tr*.9+.12)*vec3(1.,.82,.5)*exp(-d*d*900.)*step(head,.999);
    gl_FragColor=vec4(col*dim,seen*dim);
    #include <colorspace_fragment>
    }`}),s=new bt(e,n);return s.renderOrder=1,s}function Gx(i){let e=new Ls,t=(r,a,o,l,c,h,d="#fff")=>{let u=new bt(new bn(l,c),new es({color:new st(d).multiplyScalar(h),side:Rn}));u.position.set(r,a,o),u.lookAt(0,0,0),e.add(u)};e.add(new bt(new is(60),new es({color:"#08090b",side:jt}))),t(0,22,6,30,9,13),t(-24,9,10,4,26,14,"#e6efff"),t(24,6,8,3,26,12,"#fff0dd"),t(8,4,-26,24,5,6),t(0,-20,10,30,4,1.8),t(-7,12,25,13,4,5),t(16,-6,20,1.2,16,7,"#ffd9a8");let n=new Ws(i),s=n.fromScene(e,.025).texture;return n.dispose(),s}var it=(i,e,t)=>Nn((i-e)/(t-e)),hs=i=>(i=Math.sin(Math.PI*Nn(i)),i*i);function sh(i){let e=i.length,t=i.map((n,s)=>n[1].map((r,a)=>{if(!s||s===e-1)return 0;let o=i[s-1],l=i[s+1],c=n[0]-o[0],h=l[0]-n[0],d=(r-o[1][a])/c,u=(l[1][a]-r)/h;if(d*u<=0)return 0;let f=2*h+c,x=h+2*c;return(f+x)/(f/d+x/u)}));return n=>{n=Nn(n,i[0][0],i[e-1][0]);let s=0;for(;s<e-2&&n>i[s+1][0];)s++;let r=i[s],a=i[s+1],o=a[0]-r[0],l=(n-r[0])/o,c=l*l,h=c*l;return r[1].map((d,u)=>d*(2*h-3*c+1)+t[s][u]*o*(h-2*c+l)+a[1][u]*(3*c-2*h)+t[s+1][u]*o*(h-c))}}var Vx={top:[[0,2.5,0],[1,0,0],0],"flash shoe":[[0,5,0],[0,1,0],0],"Mode dial":[[0,6,0],[0,1,0],400],dial:[[0,4.5,0],[0,1,0],-560],Viewfinder:[[0,3,-5],[1,0,0],0],Battery:[[0,-13,0],[0,1,0],0],door:[[0,-17,4],[1,0,0],58]},Hx=sh([[0,[-25,48,2.2,.12,.08,1]],[.42,[-120,30,1.6,.75,.3,.35]],[1,[-50,40,2.8,.4,.3,1]],[1.6,[25,52,2.9,.5,.42,1.1]],[2,[45,46,2.6,.4,.32,1]],[2.3,[25,24,1.1,.3,.2,.6]],[2.62,[0,10,.5,.1,.08,.42]],[2.82,[-10,24,.7,.3,.2,.5]],[3,[-45,40,2,.34,.2,.8]],[3.5,[10,50,2.3,.3,.24,1]],[4,[18,40,2.1,.16,.12,.95]],[4.4,[0,40,1.8,0,0,.9]]]),Wx=sh([[1,[0]],[1.12,[.09]],[1.32,[.42]],[1.62,[.6]],[1.84,[.88]],[2.04,[1]]]),jc=i=>i<=1?0:i>=2.04?1:Nn(Wx(i)[0]),Qs=i=>(i=Nn(i),i*i*i*(i*(6*i-15)+10)),$c=i=>(i=Nn(i),64*i*i*i*(1-i)*(1-i)*(1-i)),ia=()=>new Promise(i=>{let e=new MessageChannel;e.port1.onmessage=()=>requestAnimationFrame(()=>i()),e.port2.postMessage(0)});async function Yx(i,e){yd=e;let t=new ul({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"});t.setClearColor(0,1),t.debug.checkShaderErrors=!1,t.toneMapping=Yr,t.toneMappingExposure=1.08,t.shadowMap.enabled=!0,t.shadowMap.type=rs,await ia();let n=new Ls;n.environment=Gx(t),await ia();let s;{let L=Fx(),pe=performance.now();for(;;){let we=L.next();if(we.done){s=we.value;break}performance.now()-pe>14&&(await ia(),pe=performance.now())}}await ia();let r=Ox(),a=kx();await ia(),n.add(s,r,a);let o=new Wr("#fff6ea",2.2),l=new Vr("#ffd08a",0,0,2),c={position:ht(),intensity:0};n.add(o,o.target,l),o.castShadow=!0,o.shadow.mapSize.set(768,768),o.shadow.bias=-6e-4,o.shadow.normalBias=.35,o.shadow.radius=2;let h=new sn(15,1,1,1e4),d=L=>Math.tan(L/2*ln),u=1,f=1,x={},v=null,g=null,m=null,b=null;function _(){if(!m)return;let L=m.N=Math.ceil(m.T*100),pe=[...Array(L+1)].map((we,Y)=>g(m.at(Y/L*m.T)));b=pe.map((we,Y)=>{let We=Y/L*m.T,he=Math.min(.24,We/2.6,(m.T-We)/2.6);if(he<.012)return we;let Se=we.map(()=>0),w=0,y=Math.ceil(he*260);for(let O=-y;O<=y;O+=2){let le=Math.exp(-O*O/2e4/he/he),X=pe[Math.max(0,Math.min(L,Y+O))];w+=le;for(let ae=0;ae<Se.length;ae++)Se[ae]+=le*X[ae]}return Se.map(O=>O/w)})}let E=L=>{let pe=Nn(L/m.T)*m.N,we=Math.min(m.N-1,Math.floor(pe)),Y=b[we],We=b[we+1];return Y.map((he,Se)=>Dt(he,We[Se],pe-we))},I=ht(-59,-13,-17),A=ht(-59,-92,-48),p=new Kt,T=new Kt,D=new Kt,C=ht(),U=ht(),k=ht(0,0,1),B=new mn,G=(L,pe,we=0)=>{let Y=new Kt().setFromEuler(new mn(-pe*ln,L*ln,we*ln,"YXZ"));return{q:Y,r:ht(1,0,0).applyQuaternion(Y),u:ht(0,1,0).applyQuaternion(Y),f:ht(0,0,1).applyQuaternion(Y)}};s.updateMatrixWorld(!0),ui.forEach(L=>{L.box=new Tn().setFromObject(L.o),L.box.isEmpty()&&L.box.set(ht(0,0,0),ht(1,1,1)),L.mid=L.box.getCenter(ht()),L.wake=Vx[L.o.name],L.lens=L.zone==="lens",L.lens&&(L.mid.x=L.mid.y=0),L.lag=Nn((L.mid.z+L.to.z+170)/150)});let V=ui.filter(L=>L.lens).sort((L,pe)=>L.mid.z-pe.mid.z),ee=22,W=Math.max(...V.map(L=>L.mid.z+L.to.z))-ee,ce=L=>{let pe=ui.find(we=>we.o.name===L);return pe.mid.z+pe.to.z},j=ce("Seven-blade aperture");V.forEach((L,pe)=>L.n=pe/(V.length-1));let se=64,ye=[...Array(se+1)].map(()=>({p:ht(),a:0,b:0}));function De(L,pe){let we=W*1.5,Y=we/se,We=0,he=0,Se=ee;for(let w=0;w<=se;w++){let y=w*Y,O=dt(y/(we*.4))*L,le=O*.8*Math.sin(y/we*4.4+pe),X=O*.7*Math.cos(y/we*4.4+pe),ae=ye[w];ae.p.set(We,he,Se),ae.a=le,ae.b=X,We+=Math.sin(le)*Math.cos(X)*Y,he+=Math.sin(X)*Y,Se+=Math.cos(le)*Math.cos(X)*Y}return Y}let qe=(L,pe)=>{let we=it(pe,.04+.2*L,.72+.2*L);return Qs(we)+.035*Math.sin(we*Math.PI*2)*(1-we)*we*4},re=(L,pe)=>-1.05*$c(it(pe,.02+.22*L,.78+.22*L));function Ee(L,pe=0){let we=.5*$c(it(L,.06,.98)),Y=De(we,-2.2+L*4.4),We=Qs(it(L,0,.24))*(1-Qs(it(L,.3,.8)));for(let he of V){let Se=he.n,w=Qs(it(L,.03+.14*(1-Se),.74+.25*Se)),y=/^(Front ring|front glass|b|tube)$/.test(he.o.name)?he.o.name==="tube"?.72:1:0,O=he.mid.z+he.to.z*w+y*17*We*(1-w),le=Nn((O-ee)/Y,0,se-1.001),X=Math.floor(le),ae=le-X,ue=ye[X],$=ye[X+1];C.copy(ue.p).lerp($.p,ae),O<ee?C.set(0,0,O):O>ee+Y*(se-1)&&(C.z+=O-ee-Y*(se-1)),p.setFromEuler(B.set(-Dt(ue.b,$.b,ae),Dt(ue.a,$.a,ae),0,"YXZ"));let ne=he.o.name,xe=(ne==="Zoom ring"?1.6:ne==="Focus ring"?-2.2:0)*We-2.4*Qs(it(L,.04+.1*(1-Se),.8+.2*Se))+pe*(he.i%2?1.1:-1.1);he.o.quaternion.copy(p).multiply(T.setFromAxisAngle(k,xe)),he.o.position.copy(C).sub(U.set(he.mid.x,he.mid.y,he.mid.z).applyQuaternion(he.o.quaternion)),!we&&!xe&&he.o.position.set(0,0,O-he.mid.z)}for(let he of ui){if(he.lens)continue;let Se=qe(he.lag,L),w=$c(it(L,.05+.2*he.lag,.8+.2*he.lag));if(p.setFromAxisAngle(k,re(he.lag,L)),T.setFromEuler(B.set(.2*w*Math.sin(he.i*2.4+1),.2*w*Math.sin(he.i*1.7+.4),.1*w*Math.sin(he.i*3.1))),C.copy(he.to).multiplyScalar(Se),C.y+=5*w*Math.sin(he.i*2.1),he.wake){let[y,O,le]=he.wake;C.x+=y[0]*We,C.y+=y[1]*We,C.z+=y[2]*We,le&&T.multiply(D.setFromAxisAngle(U.set(...O),le*ln*(Math.abs(le)>=360?Qs(it(L,.01,.95))*Math.round(le/360):We)))}he.o.position.copy(C).add(he.mid).applyQuaternion(p),he.o.quaternion.copy(p).multiply(T),he.o.position.sub(U.copy(he.mid).applyQuaternion(he.o.quaternion))}}ui.forEach((L,pe)=>L.i=pe);let Ue=(L,pe,we)=>{let Y=qe(.75,L);return pe.copy(I).lerp(A,Y),p.setFromAxisAngle(k,re(.75,L)),pe.applyQuaternion(p),we&&we.copy(p),pe};function ke(L,pe,we,Y,We,he){Ee(L);let Se=[];for(let ue of ui)for(let $=0;$<8;$++)Se.push(ht($&1?ue.box.max.x:ue.box.min.x,$&2?ue.box.max.y:ue.box.min.y,$&4?ue.box.max.z:ue.box.min.z).applyQuaternion(ue.o.quaternion).add(ue.o.position));if(L>.3){Ue(L,C);for(let ue of[-1,1])Se.push(ht(C.x+12*ue,C.y+16*ue,C.z))}let w=G(pe,we,Y),y=u/f,O=ht(),le=d(We),X=60,ae=ht();for(let ue=0;ue<12;ue++){let $=X/le,ne=1e9,xe=-1e9,Re=1e9,P=-1e9;for(let be of Se){O.copy(be).sub(ae);let Ie=Math.max($*.2,$-O.dot(w.f))*le,Qe=O.dot(w.r)/Ie/y,me=O.dot(w.u)/Ie;ne=Math.min(ne,Qe),xe=Math.max(xe,Qe),Re=Math.min(Re,me),P=Math.max(P,me)}let ie=Math.max((xe-ne)/2/he[2],(P-Re)/2/he[3]),fe=(ne+xe)/2-(he[0]*2-1)*ie,ve=(Re+P)/2-(1-he[1]*2)*ie;ae.addScaledVector(w.r,fe*X*y).addScaledVector(w.u,ve*X),X*=ie}return{yaw:pe,pitch:we,roll:Y,fov:We,c:ae,h:X}}let Te=(L,pe,we,Y,We,he=0,Se=0,w=0)=>({yaw:he,pitch:Se,roll:w,fov:We,c:ht(L,pe,we),h:Y}),Ge=(L,pe,we,Y,We=0,he=0,Se=0,w=0)=>Te(We,he,L-pe,pe*d(we),we,Se,w,Y),yt=-48-15.1,J=0;function Fe(L,pe,we){u=L,f=pe,t.setPixelRatio(we),t.setSize(L,pe,!1);let Y=pe>L,We=L/pe;Y?A.set(-128,-40,-20):A.set(-59,-92,-48);let he=ke(0,0,0,0,15,Y?[.5,.47,.9,.6]:[.5,.5,.8,.62]);he.c.x=he.c.y=0,x.face=he;let Se=ce("Front ring")+8,w=Y?Math.max(26,15/We):21.5,y=Y?0:-.2*w*We;J=y;let O=[[.4,he],[.72,ke(0,-10,-5,-3,22,Y?[.5,.46,.98,.7]:[.5,.5,.86,.8])],[1,ke(0,-27,4,-2,26,Y?[.5,.46,.9,.62]:[.5,.5,.8,.76])],...[[1.3,-45,14,1,32,.84,.8],[1.62,-60,21,3,34,.88,.84],[1.93,-62,20,2,30,.84,.8]].map(([X,ae,ue,$,ne,xe,Re],P)=>[X,ke(jc(X),Y?ae+[2,8,16][P]:ae,Y?ue+[8,18,26][P]:ue,Y?[-6,-18,-26][P]:$,ne,Y?[.5,.48,.84,.86]:[.5,.5,xe,Re])]),[2.15,Ge(Se+125,180,38,2,Y?-4:-9,7,-15,8)],[2.29,Ge(Se+26,90,52,1)],[2.42,Ge(Dt(Se,j,.72),74,60,0)],[2.53,Ge(Dt(j,20,.62),62,58,0)],[2.68,Te(0,0,yt,Y?8.4/We*1.5:8.6,50)],[2.84,Te(Y?46:50,0,-61.5,Y?17:12.5,46,-24,5,0)],[3,Te($t.x+y,0,$t.z,w,30,-9,4)],[3.32,Te($t.x+(Y?0:-.06*w*We),0,$t.z+(Y?0:2),Y?41:24.5,28,Y?6:27,Y?34:12)],[3.62,Te($t.x,Y?0:-.5,$t.z+1,Y?42:24.5,27,Y?8:38,Y?42:15)],[4,Te($t.x+(Y?1:1.6),-3.6,$t.z,Y?17:12.2,25,Y?8:19,Y?24:15)]],le=sh(O.map(([X,ae])=>[X,[ae.yaw,ae.pitch,ae.roll,ae.fov,ae.c.x,ae.c.y,ae.c.z,Math.log(ae.h)]]));g=X=>[...le(X),jc(X)],_(),v=(X,ae)=>{let ue=ae===void 0||!m?le(X):E(ae);return{yaw:ue[0],pitch:ue[1],roll:ue[2],fov:ue[3],c:ht(ue[4],ue[5],ue[6]),h:Math.exp(ue[7]),e:ue.length>8?ue[8]:jc(X)}}}function Q(L,pe,we,Y,We){h.quaternion.copy(L),h.userData.h=we;let he=we/d(Y);if(h.fov=Y,h.position.copy(pe).addScaledVector(C.set(0,0,1).applyQuaternion(L),he),h.near=Math.max(he*.03,he-900),h.far=he+1400,h.aspect=u/f,h.updateProjectionMatrix(),We){let Se=h.projectionMatrix.elements,w=We[0],y=We[1]/u*2,O=-We[2]/f*2;for(let le=0;le<4;le++)Se[le*4]=Se[le*4]*w+Se[le*4+3]*y,Se[le*4+1]=Se[le*4+1]*w+Se[le*4+3]*O;h.projectionMatrixInverse.copy(h.projectionMatrix).invert()}h.updateMatrixWorld()}let q={x:4,y:2.5,px:300},de={},Me=[],_e=new Kt,Ae=new st("#ffcf94"),Ke=new st("#9cc0ff"),Ve=new st,Ze=ht(),Xe=ht();n.traverse(L=>{if(L.material&&!L.material.isShaderMaterial&&!L.material.isLineBasicMaterial){let pe=L.material;Me.includes(pe)||(Me.push(pe),pe.userData.env=pe.envMapIntensity??1)}});function lt(L,pe,we=0,Y=0,We){let he=v(L,We),Se=f>u,w=he.e,y=it(L,3.02,4),O=Nn(L-4),le=u/f,X=performance.now()/1e3,ae=r.userData;Ee(w,dt(it(L,2.08,2.7)));let ue=.62*dt(it(L,.2,.95))-.5*hs(it(L,1.05,1.4))-.3*hs(it(L,1.6,1.9))-.6*dt(it(L,2.3,2.42));s.userData.blades.forEach(S=>S.rotation.z=ue);let $=dt(it(L,1.7,1.98))*(1-dt(it(L,2.1,2.32))*.75);hi.rest.value=1-dt(it(L,2.1,2.3)),hi.front.value=1-.6*dt(it(L,2.2,2.4)),hi.lens.value=1-.25*dt(it(L,2.45,2.6)),hi.guts.value=1-dt(it(L,2.8,2.96)),hi.card.value=L<2.5?hi.rest.value:dt(it(L,2.72,2.9)),th.forEach(S=>{S.uniforms.dim.value=hi[S.userData.zone].value,S.uniforms.cad.value=$});for(let S in eh)for(let N of eh[S])N.opacity=(S==="card"?L<2.6?.45*$:.3*dt(y)*(1-In(L,4.05,4.5)):N.userData.fine?$*.16:Math.max($*.34,.1*dt(it(L,1.1,1.3))*(1-dt(it(L,2,2.2)))))*hi[S].value;let ne=dt(it(L,2.86,3))*(1-dt(it(L,3.95,4.15))),xe=dt(it(L,.75,1))*(1-dt(it(L,2.05,2.4)))+ne*.8,Re=G(he.yaw+we*5*xe,he.pitch+Y*4*xe,he.roll),P=Re.q,ie=he.c,fe=he.h,ve=L>2.45;ve?(r.position.copy($t),r.quaternion.identity()):Ue(w,r.position,r.quaternion);let be=1-Math.pow(1-it(y,.03,.55),3),Ie=ve?(Se?16:18.5)*dt(be):0,Qe=dt(it(L,3.48,4.04));ae.pcb.position.set(0,0,0),ae.top.position.set(-46*Qe,3*Qe,Ie*1.15+22*Qe),ae.bot.position.set(6*Qe,0,-Ie*1.1-14*Qe),ae.wp.position.copy(ae.top.position);let me=In(L,3.66,3.98),rt=In(L,4.02,4.24);if(ae.lid.position.set(15.5*me*me+16*rt,1.5*me*me,6.5*dt(me*1.6)*(1-.55*me)+3*rt),O>0){let S=C.set((q.x/8-.5)*$s[0],-6+(.5-q.y/6)*$s[1],.36).add($t),N=In(O,0,.58);ie.lerp(S,In(O,0,.56)),fe=Math.exp(Dt(Math.log(fe),Math.log(f/2/q.px*$s[0]/8),1-Math.pow(1-Math.pow(O,1.3),1.6))),P.slerp(p.identity(),N)}let Ye=it(L,2.7,2.94);a.visible=L>2.7&&L<3.5,a.material.uniforms.head.value=dt(Ye)*1.02,a.material.uniforms.time.value=X*.9+L*5,a.material.uniforms.dim.value=1-dt(it(L,3.08,3.42));let Ne=s.userData.sense.uniforms;Ne.on.value=dt(it(L,2.5,2.67)),Ne.out.value=dt(it(L,2.7,2.86)),Ne.dim.value=hi.guts.value;let[$e,Rt,cn,Yi,Xt,nr]=Hx(L),Ci=(S,N)=>ht(Math.sin(S*ln)*Math.cos(N*ln),Math.sin(N*ln),Math.cos(S*ln)*Math.cos(N*ln)),Qn=Ci($e+we*14,Rt-Y*8).applyQuaternion(P),Ft=L<2.5?Dt(110,Dt(205,270,In(w,.5,1)),In(w,.15,.5)):L<2.72?60:34,di=L<2.5?C.set(-18*(1-w),Dt(0,-8,w),Dt(20,62,In(w,.2,1))):L<2.72?C.set(0,0,-50):C.copy($t);o.target.position.copy(di),o.position.copy(di).addScaledVector(Qn,Ft*2);let pn=o.shadow.camera;pn.right!==Ft&&(pn.left=pn.bottom=-Ft,pn.right=pn.top=Ft,pn.near=Ft*.4,pn.far=Ft*3.8,pn.updateProjectionMatrix(),o.shadow.normalBias=Ft/300),o.intensity=cn,o.shadow.autoUpdate=L<2.2||L>2.95&&L<4.1,o.target.updateMatrixWorld();let yn=fe/d(he.fov);c.position.copy(ie).addScaledVector(Re.r,we*fe*le*.8).addScaledVector(Re.u,-Y*fe*.8+fe*.15).addScaledVector(Re.f,Math.min(fe*1.15,yn*.6)),c.intensity=fe*fe*(.5*dt(it(L,.7,1))*(1-dt(it(L,1.98,2.08))));let Zt=hs(it(L,2.08,2.56)),ds=Dt(tr[0],tr[1]+8,dt(Ye));if(L<2.7){let S=Dt(60,26,In(L,2.2,2.6));l.position.copy(ie).addScaledVector(Re.f,Math.max(yn-S,1.5)),l.position.x+=Math.sin(L*9)*7,l.position.y+=Math.cos(L*9)*7,l.color.set("#dfeaff"),l.intensity=1500*Zt}else{let S=it(L,2.95,3.3),N=dt(it(L,2.7,2.76));if(l.position.set(Dt(ds,$t.x+13,dt(S)),Dt(0,-9,dt(S))+5*Math.sin(S*Math.PI),Dt(-54,-38,dt(it(L,2.8,3)))),l.color.set("#ffc678"),l.intensity=N*Dt(150,560,In(L,2.85,3.1))*(1-dt(it(L,3.5,3.8))*.5),L>3.3){let K=In(L,3.3,3.95);l.position.lerp(U.set($t.x-7,$t.y+1,$t.z+13),K),l.intensity=Dt(l.intensity,230,K)*(1-In(L,4.1,4.45))}}L<2.08?(l.position.copy(c.position),l.color.set("#fff"),l.intensity=c.intensity):ne>0&&(l.position.x+=we*9*ne,l.position.y-=Y*8*ne);let fi=it(L,.5,.98),Ot=it(L,1.02,1.3),pi=it(L,1.6,2.02),mi=it(L,3,3.3),Xn=us.sweep.value,Kn=0;pi>0&&pi<1?(Xn.set(0,0,1,Dt(-190,310,dt(pi))),Kn=hs(pi)*1.5,Ve.set("#ffd9a0")):Ot>0&&Ot<1?(Xn.set(0,.94,.34,Dt(-55,75,Ot)),Kn=hs(Ot)*.9,Ve.set("#a9c8ff")):fi>0&&fi<1?(Xn.set(.93,.2,.3,Dt(-110,95,fi)),Kn=hs(fi)*1.3,Ve.set("#ffe2b8")):mi>0&&mi<1&&(Xn.set(.86,.5,0,Dt($t.x*.86-26,$t.x*.86+26,mi)),Kn=hs(mi)*1.1,Ve.set("#ffe2b8")),us.sweepC.value.copy(Ve).multiplyScalar(Kn);let Ii=p.copy(P).invert();if(us.rimA.value.copy(Ci($e+150,28)),us.rimB.value.copy(Ci($e-140,-12)),us.rimAC.value.copy(Ae).multiplyScalar(Yi),us.rimBC.value.copy(Ke).multiplyScalar(Xt*1.35),_e.copy(P).multiply(T.setFromAxisAngle(C.set(0,1,0),.5*Math.sin(L*2.6)*dt(it(L,.1,.8))*(1-dt(it(L,3.8,4.3)))+we*.35)),n.environmentRotation.setFromQuaternion(_e),n.environmentIntensity=nr,s.visible=L<2.98,s.visible)for(let S of ui)S.o.visible=!!de.warm||(S.zone==="rest"?L<2.3:S.zone==="guts"?S.o.name!=="Shutter"||L<2.66:L<2.62);r.visible=L<2.32||L>2.7||!!de.warm,ae.pcb.visible=y>0||!!de.warm,ae.die.uniforms.on.value=In(O,.1,.6),ae.lid.visible=O<.26,ae.top.visible=ae.wp.visible=ae.bot.visible=L<4.05,Q(P,ie,fe,he.fov,pe),Xe.copy(l.position).applyMatrix4(h.matrixWorldInverse),Ne.lamp.value.copy(Xe),a.material.uniforms.lamp.value.copy(Xe),ae.die.uniforms.lamp.value.copy(C.copy(l.position).add(U.set(3*Math.sin(L*4),2,1)).applyMatrix4(h.matrixWorldInverse));let fs=L<2.1?Ze.copy(c.position).applyMatrix4(h.matrixWorldInverse):Xe,Ln=L<2.1?.7*dt(it(L,.7,1))*(1-dt(it(L,2,2.1))):Zt;for(let S of th)S.uniforms.lamp.value.copy(fs),S.uniforms.lampC.value.setScalar(Ln)}return{ready:Promise.all(ih).then(()=>(r.userData.pcb.visible=!0,t.compileAsync(n,h))),size:Fe,dpr(L){t.setPixelRatio(L)},warm(L){de.warm=1,lt(L),t.render(n,h),de.warm=0},cost(L){let pe=t.getContext(),we=new Uint8Array(4),Y=()=>{lt(L),t.render(n,h),pe.readPixels(0,0,1,1,pe.RGBA,pe.UNSIGNED_BYTE,we)};Y(),Y();let We=performance.now();for(let he=0;he<3;he++)Y();return(performance.now()-We)/3},done(){let L=t.getContext(),pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);L.flush();let we=performance.now();return new Promise(Y=>{let We=()=>{!pe||L.getSyncParameter(pe,L.SYNC_STATUS)===L.SIGNALED||performance.now()-we>1500?(pe&&L.deleteSync(pe),Y()):setTimeout(We,8)};setTimeout(We,4)})},film(L,pe){m={at:L,T:pe},g&&_()},render(L,pe,we,Y,We){lt(L,pe,we,Y,We),t.render(n,h)},album(L,pe,we){q={x:L,y:pe,px:we}},near(){return h.near&&f/2/(h.userData.h||1)*$s[0]/8/q.px},rim(){let L=x.face;return 30.3/((L.h/d(15)-79.5+L.c.z)*d(15))*f/2},info:()=>({...t.info.render,programs:t.info.programs.length}),scene:n};function F(L){return L.project(h),[(L.x+1)/2*u,(1-L.y)/2*f]}}return Id(Zx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
