var DominoApp=(()=>{var Ya=Object.defineProperty;var Eu=Object.getOwnPropertyDescriptor;var bu=Object.getOwnPropertyNames;var Pu=Object.prototype.hasOwnProperty;var Su=(i,t)=>{for(var e in t)Ya(i,e,{get:t[e],enumerable:!0})},Cu=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of bu(t))!Pu.call(i,s)&&s!==e&&Ya(i,s,{get:()=>t[s],enumerable:!(n=Eu(t,s))||n.enumerable});return i};var Tu=i=>Cu(Ya({},"__esModule",{value:!0}),i);var A_={};Su(A_,{AUDIO_SETTINGS:()=>Vc,DominoAudio:()=>Cs,NOTCH_COLOR:()=>Mu,PATH_MIN_PUSH:()=>Wc,PATH_NAMES:()=>r_,PATH_SOUND:()=>Xc,mount:()=>a_});var pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},mi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ml=0,LA=1,El=2;var Ui=1,bl=2,ws=3,kn=0,Ve=1,Dn=2,In=0,Bi=1,FA=2,UA=3,NA=4,Pl=5;var Ai=100,Sl=101,Cl=102,Tl=103,Bl=104,Dl=200,Il=201,Rl=202,Ll=203,Kr=204,Zr=205,Fl=206,Ul=207,Nl=208,Ol=209,zl=210,Hl=211,Ql=212,kl=213,Gl=214,$r=0,to=1,eo=2,Di=3,no=4,io=5,so=6,ro=7,OA=0,Vl=1,Xl=2,_n=0,zA=1,HA=2,QA=3,kA=4,GA=5,VA=6,XA=7;var WA=300,gi=301,Ni=302,No=303,Oo=304,fr=306,oo=1e3,Cn=1001,ao=1002,Le=1003,Wl=1004;var dr=1005;var Fe=1006,zo=1007;var vi=1008;var Ye=1009,YA=1010,JA=1011,ys=1012,Ho=1013,xn=1014,wn=1015,Rn=1016,Qo=1017,ko=1018,Ms=1020,jA=35902,qA=35899,KA=1021,ZA=1022,fn=1023,Bn=1026,_i=1027,$A=1028,Go=1029,xi=1030,Vo=1031;var Xo=1033,pr=33776,mr=33777,gr=33778,vr=33779,Wo=35840,Yo=35841,Jo=35842,jo=35843,qo=36196,Ko=37492,Zo=37496,$o=37488,ta=37489,_r=37490,ea=37491,na=37808,ia=37809,sa=37810,ra=37811,oa=37812,aa=37813,Aa=37814,ca=37815,la=37816,ha=37817,ua=37818,fa=37819,da=37820,pa=37821,ma=36492,ga=36494,va=36495,_a=36283,xa=36284,xr=36285,wa=36286;var Hs=2300,Ao=2301,qr=2302,_A=2303,xA=2400,wA=2401,yA=2402;var Yl=3200;var ya=0,Jl=1,Yn="",$e="srgb",Qs="srgb-linear",ks="linear",he="srgb";var Ti=7680;var MA=519,jl=512,ql=513,Kl=514,Ma=515,Zl=516,$l=517,Ea=518,th=519,EA=35044;var tc="300 es",gn=2e3,as=2001;function Bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Du(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eh(){let i=Gs("canvas");return i.style.display="block",i}var Jc={},As=null;function ec(...i){let t="THREE."+i.shift();As?As("log",t,...i):console.log(t,...i)}function nh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=nh(i);let t="THREE."+i.shift();if(As)As("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=nh(i);let t="THREE."+i.shift();if(As)As("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function co(...i){let t=i.join(" ");t in Jc||(Jc[t]=!0,zt(...i))}function ih(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sh={[$r]:to,[eo]:so,[no]:ro,[Di]:io,[to]:$r,[so]:eo,[ro]:no,[io]:Di},vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jc=1234567,Us=Math.PI/180,cs=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function nc(i,t){return(i%t+t)%t}function Iu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ru(i,t,e){return i!==t?(e-i)/(t-i):0}function Ns(i,t,e){return(1-e)*i+e*t}function Lu(i,t,e,n){return Ns(i,t,1-Math.exp(-e*n))}function Fu(i,t=1){return t-Math.abs(nc(i,t*2)-t)}function Uu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ou(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zu(i,t){return i+Math.random()*(t-i)}function Hu(i){return i*(.5-Math.random())}function Qu(i){i!==void 0&&(jc=i);let t=jc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ku(i){return i*Us}function Gu(i){return i*cs}function Vu(i){return(i&i-1)===0&&i!==0}function Xu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yu(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),A=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),l=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,A*u,A*l,a*c);break;case"YZY":i.set(A*l,a*h,A*u,a*c);break;case"ZXZ":i.set(A*u,A*l,a*h,a*c);break;case"XZX":i.set(a*h,A*m,A*f,a*c);break;case"YXY":i.set(A*f,a*h,A*m,a*c);break;case"ZYZ":i.set(A*m,A*f,a*h,a*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zi={DEG2RAD:Us,RAD2DEG:cs,generateUUID:Oi,clamp:te,euclideanModulo:nc,mapLinear:Iu,inverseLerp:Ru,lerp:Ns,damp:Lu,pingpong:Fu,smoothstep:Uu,smootherstep:Nu,randInt:Ou,randFloat:zu,randFloatSpread:Hu,seededRandom:Qu,degToRad:ku,radToDeg:Gu,isPowerOfTwo:Vu,ceilPowerOfTwo:Xu,floorPowerOfTwo:Wu,setQuaternionFromProperEuler:Yu,normalize:Ge,denormalize:rs},Ac=class Ac{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ac.prototype.isVector2=!0;var At=Ac,en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let A=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],l=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||A!==l||c!==f||h!==m){let p=A*l+c*f+h*m+u*x;p<0&&(l=-l,f=-f,m=-m,x=-x,p=-p);let d=1-a;if(p<.9995){let w=Math.acos(p),E=Math.sin(w);d=Math.sin(d*w)/E,a=Math.sin(a*w)/E,A=A*d+l*a,c=c*d+f*a,h=h*d+m*a,u=u*d+x*a}else{A=A*d+l*a,c=c*d+f*a,h=h*d+m*a,u=u*d+x*a;let w=1/Math.sqrt(A*A+c*c+h*h+u*u);A*=w,c*=w,h*=w,u*=w}}t[e]=A,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],A=n[s+1],c=n[s+2],h=n[s+3],u=r[o],l=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+A*f-c*l,t[e+1]=A*m+h*l+c*u-a*f,t[e+2]=c*m+h*f+a*l-A*u,t[e+3]=h*m-a*u-A*l-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,A=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),l=A(n/2),f=A(s/2),m=A(r/2);switch(o){case"XYZ":this._x=l*h*u+c*f*m,this._y=c*f*u-l*h*m,this._z=c*h*m+l*f*u,this._w=c*h*u-l*f*m;break;case"YXZ":this._x=l*h*u+c*f*m,this._y=c*f*u-l*h*m,this._z=c*h*m-l*f*u,this._w=c*h*u+l*f*m;break;case"ZXY":this._x=l*h*u-c*f*m,this._y=c*f*u+l*h*m,this._z=c*h*m+l*f*u,this._w=c*h*u-l*f*m;break;case"ZYX":this._x=l*h*u-c*f*m,this._y=c*f*u+l*h*m,this._z=c*h*m-l*f*u,this._w=c*h*u+l*f*m;break;case"YZX":this._x=l*h*u+c*f*m,this._y=c*f*u+l*h*m,this._z=c*h*m-l*f*u,this._w=c*h*u-l*f*m;break;case"XZY":this._x=l*h*u-c*f*m,this._y=c*f*u-l*h*m,this._z=c*h*m+l*f*u,this._w=c*h*u+l*f*m;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],A=e[9],c=e[2],h=e[6],u=e[10],l=n+a+u;if(l>0){let f=.5/Math.sqrt(l+1);this._w=.25/f,this._x=(h-A)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-A)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(A+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(A+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,A=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*A,this._y=s*h+o*A+r*a-n*c,this._z=r*h+o*c+n*A-s*a,this._w=o*h-n*a-s*A-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let A=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);A=Math.sin(A*c)/h,e=Math.sin(e*c)/h,this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this._onChangeCallback()}else this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cc=class cc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,A=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+A*c+o*u-a*h,this.y=n+A*h+a*c-r*u,this.z=s+A*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,A=e.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cc.prototype.isVector3=!0;var B=cc,Ja=new B,qc=new en,lc=class lc{constructor(t,e,n,s,r,o,a,A,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,c)}set(t,e,n,s,r,o,a,A,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=A,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],A=n[6],c=n[1],h=n[4],u=n[7],l=n[2],f=n[5],m=n[8],x=s[0],p=s[3],d=s[6],w=s[1],E=s[4],M=s[7],T=s[2],b=s[5],I=s[8];return r[0]=o*x+a*w+A*T,r[3]=o*p+a*E+A*b,r[6]=o*d+a*M+A*I,r[1]=c*x+h*w+u*T,r[4]=c*p+h*E+u*b,r[7]=c*d+h*M+u*I,r[2]=l*x+f*w+m*T,r[5]=l*p+f*E+m*b,r[8]=l*d+f*M+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*A+s*r*c-s*o*A}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],c=t[7],h=t[8],u=h*o-a*c,l=a*A-h*r,f=c*r-o*A,m=e*u+n*l+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=l*x,t[4]=(h*e-s*A)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*A-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let A=Math.cos(r),c=Math.sin(r);return this.set(n*A,n*c,-n*(A*o+c*a)+o+t,-s*c,s*A,-s*(-c*o+A*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ja.makeScale(t,e)),this}rotate(t){return this.premultiply(ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lc.prototype.isMatrix3=!0;var qt=lc,ja=new qt,Kc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ju(){let i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return co("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return co("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:t,whitePoint:n,transfer:ks,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var ae=Ju();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yi,lo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yi===void 0&&(Yi=Gs("canvas")),Yi.width=t.width,Yi.height=t.height;let s=Yi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Yi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ju=0,ls=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qa(s[o].image)):r.push(qa(s[o]))}else r=qa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var qu=0,Ka=new B,We=class i extends vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Fe,o=vi,a=fn,A=Ye,c=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Oi(),this.name="",this.source=new ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=A,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ka).x}get height(){return this.source.getSize(Ka).y}get depth(){return this.source.getSize(Ka).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==WA)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=WA;We.DEFAULT_ANISOTROPY=1;var hc=class hc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,A=t.elements,c=A[0],h=A[4],u=A[8],l=A[1],f=A[5],m=A[9],x=A[2],p=A[6],d=A[10];if(Math.abs(h-l)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+l)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(f+1)/2,T=(d+1)/2,b=(h+l)/4,I=(u+x)/4,g=(m+p)/4;return E>M&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=I/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=g/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=I/r,s=g/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(l-h)*(l-h));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(u-x)/w,this.z=(l-h)/w,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hc.prototype.isVector4=!0;var ye=hc,ho=class extends vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new We(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ls(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends ho{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vs=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Uo=class Uo{constructor(t,e,n,s,r,o,a,A,c,h,u,l,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,c,h,u,l,f,m,x,p)}set(t,e,n,s,r,o,a,A,c,h,u,l,f,m,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=A,d[2]=c,d[6]=h,d[10]=u,d[14]=l,d[3]=f,d[7]=m,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),o=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let l=o*h,f=o*u,m=a*h,x=a*u;e[0]=A*h,e[4]=-A*u,e[8]=c,e[1]=f+m*c,e[5]=l-x*c,e[9]=-a*A,e[2]=x-l*c,e[6]=m+f*c,e[10]=o*A}else if(t.order==="YXZ"){let l=A*h,f=A*u,m=c*h,x=c*u;e[0]=l+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+l*a,e[10]=o*A}else if(t.order==="ZXY"){let l=A*h,f=A*u,m=c*h,x=c*u;e[0]=l-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-l*a,e[2]=-o*c,e[6]=a,e[10]=o*A}else if(t.order==="ZYX"){let l=o*h,f=o*u,m=a*h,x=a*u;e[0]=A*h,e[4]=m*c-f,e[8]=l*c+x,e[1]=A*u,e[5]=x*c+l,e[9]=f*c-m,e[2]=-c,e[6]=a*A,e[10]=o*A}else if(t.order==="YZX"){let l=o*A,f=o*c,m=a*A,x=a*c;e[0]=A*h,e[4]=x-l*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=l-x*u}else if(t.order==="XZY"){let l=o*A,f=o*c,m=a*A,x=a*c;e[0]=A*h,e[4]=-u,e[8]=c*h,e[1]=l*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ku,t,Zu)}lookAt(t,e,n){let s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),ei.crossVectors(n,Ke),ei.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),ei.crossVectors(n,Ke)),ei.normalize(),Cr.crossVectors(Ke,ei),s[0]=ei.x,s[4]=Cr.x,s[8]=Ke.x,s[1]=ei.y,s[5]=Cr.y,s[9]=Ke.y,s[2]=ei.z,s[6]=Cr.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],A=n[8],c=n[12],h=n[1],u=n[5],l=n[9],f=n[13],m=n[2],x=n[6],p=n[10],d=n[14],w=n[3],E=n[7],M=n[11],T=n[15],b=s[0],I=s[4],g=s[8],P=s[12],R=s[1],S=s[5],C=s[9],O=s[13],Q=s[2],L=s[6],U=s[10],z=s[14],K=s[3],$=s[7],lt=s[11],mt=s[15];return r[0]=o*b+a*R+A*Q+c*K,r[4]=o*I+a*S+A*L+c*$,r[8]=o*g+a*C+A*U+c*lt,r[12]=o*P+a*O+A*z+c*mt,r[1]=h*b+u*R+l*Q+f*K,r[5]=h*I+u*S+l*L+f*$,r[9]=h*g+u*C+l*U+f*lt,r[13]=h*P+u*O+l*z+f*mt,r[2]=m*b+x*R+p*Q+d*K,r[6]=m*I+x*S+p*L+d*$,r[10]=m*g+x*C+p*U+d*lt,r[14]=m*P+x*O+p*z+d*mt,r[3]=w*b+E*R+M*Q+T*K,r[7]=w*I+E*S+M*L+T*$,r[11]=w*g+E*C+M*U+T*lt,r[15]=w*P+E*O+M*z+T*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],A=t[9],c=t[13],h=t[2],u=t[6],l=t[10],f=t[14],m=t[3],x=t[7],p=t[11],d=t[15],w=A*f-c*l,E=a*f-c*u,M=a*l-A*u,T=o*f-c*h,b=o*l-A*h,I=o*u-a*h;return e*(x*w-p*E+d*M)-n*(m*w-p*T+d*b)+s*(m*E-x*T+d*I)-r*(m*M-x*b+p*I)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],c=t[7],h=t[8],u=t[9],l=t[10],f=t[11],m=t[12],x=t[13],p=t[14],d=t[15],w=e*a-n*o,E=e*A-s*o,M=e*c-r*o,T=n*A-s*a,b=n*c-r*a,I=s*c-r*A,g=h*x-u*m,P=h*p-l*m,R=h*d-f*m,S=u*p-l*x,C=u*d-f*x,O=l*d-f*p,Q=w*O-E*C+M*S+T*R-b*P+I*g;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/Q;return t[0]=(a*O-A*C+c*S)*L,t[1]=(s*C-n*O-r*S)*L,t[2]=(x*I-p*b+d*T)*L,t[3]=(l*b-u*I-f*T)*L,t[4]=(A*R-o*O-c*P)*L,t[5]=(e*O-s*R+r*P)*L,t[6]=(p*M-m*I-d*E)*L,t[7]=(h*I-l*M+f*E)*L,t[8]=(o*C-a*R+c*g)*L,t[9]=(n*R-e*C-r*g)*L,t[10]=(m*b-x*M+d*w)*L,t[11]=(u*M-h*b-f*w)*L,t[12]=(a*P-o*S-A*g)*L,t[13]=(e*S-n*P+s*g)*L,t[14]=(x*E-m*T-p*w)*L,t[15]=(h*T-u*E+l*w)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,A=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*A,c*A+s*a,0,c*a+s*A,h*a+n,h*A-s*o,0,c*A-s*a,h*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,A=e._w,c=r+r,h=o+o,u=a+a,l=r*c,f=r*h,m=r*u,x=o*h,p=o*u,d=a*u,w=A*c,E=A*h,M=A*u,T=n.x,b=n.y,I=n.z;return s[0]=(1-(x+d))*T,s[1]=(f+M)*T,s[2]=(m-E)*T,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(l+d))*b,s[6]=(p+w)*b,s[7]=0,s[8]=(m+E)*I,s[9]=(p-w)*I,s[10]=(1-(l+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ji.set(s[0],s[1],s[2]).length(),a=Ji.set(s[4],s[5],s[6]).length(),A=Ji.set(s[8],s[9],s[10]).length();r<0&&(o=-o),dn.copy(this);let c=1/o,h=1/a,u=1/A;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=o,n.y=a,n.z=A,this}makePerspective(t,e,n,s,r,o,a=gn,A=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),l=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(A)m=r/(o-r),x=o*r/(o-r);else if(a===gn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===as)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gn,A=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),l=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(A)m=1/(o-r),x=o/(o-r);else if(a===gn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===as)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=l,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Uo.prototype.isMatrix4=!0;var _e=Uo,Ji=new B,dn=new _e,Ku=new B(0,0,0),Zu=new B(1,1,1),ei=new B,Cr=new B,Ke=new B,$c=new _e,tl=new en,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],A=s[1],c=s[5],h=s[9],u=s[2],l=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(A,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,f),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $c.makeRotationFromQuaternion(t),this.setFromRotationMatrix($c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tl.setFromEuler(this),this.setFromQuaternion(tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$u=0,el=new B,ji=new en,Un=new _e,Tr=new B,Ds=new B,tf=new B,ef=new en,nl=new B(1,0,0),il=new B(0,1,0),sl=new B(0,0,1),rl={type:"added"},nf={type:"removed"},qi={type:"childadded",child:null},Za={type:"childremoved",child:null},Qe=class i extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Gn,n=new en,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new qt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(nl,t)}rotateY(t){return this.rotateOnAxis(il,t)}rotateZ(t){return this.rotateOnAxis(sl,t)}translateOnAxis(t,e){return el.copy(t).applyQuaternion(this.quaternion),this.position.add(el.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nl,t)}translateY(t){return this.translateOnAxis(il,t)}translateZ(t){return this.translateOnAxis(sl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tr.copy(t):Tr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Ds,Tr,this.up):Un.lookAt(Tr,Ds,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Un),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rl),qi.child=t,this.dispatchEvent(qi),qi.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nf),Za.child=t,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rl),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,tf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let c=0,h=A.length;c<h;c++){let u=A[c];r(t.shapes,u)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,c=this.material.length;A<c;A++)a.push(r(t.materials,this.material[A]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(t.animations,A))}}if(e){let a=o(t.geometries),A=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),l=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),l.length>0&&(n.skeletons=l),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let A=[];for(let c in a){let h=a[c];delete h.metadata,A.push(h)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Qe.DEFAULT_UP=new B(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},sf={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),d=this._getHandJoint(c,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],l=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&l>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&l<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sf)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Br={h:0,s:0,l:0};function $a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=nc(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$a(o,r,t+1/3),this.g=$a(o,r,t),this.b=$a(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ae.workingToColorSpace(ze.copy(this),t),Math.round(te(ze.r*255,0,255))*65536+Math.round(te(ze.g*255,0,255))*256+Math.round(te(ze.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,c,h=(a+o)/2;if(a===o)A=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-n)/u+2;break;case r:A=(n-s)/u+4;break}A/=6}return t.h=A,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=$e){ae.workingToColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Br);let n=Ns(ni.h,Br.h,e),s=Ns(ni.s,Br.s,e),r=Ns(ni.l,Br.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Zt;Zt.NAMES=rh;var Xs=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},pn=new B,Nn=new B,tA=new B,On=new B,Ki=new B,Zi=new B,ol=new B,eA=new B,nA=new B,iA=new B,sA=new ye,rA=new ye,oA=new ye,ai=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pn.subVectors(s,e),Nn.subVectors(n,e),tA.subVectors(t,e);let o=pn.dot(pn),a=pn.dot(Nn),A=pn.dot(tA),c=Nn.dot(Nn),h=Nn.dot(tA),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let l=1/u,f=(c*A-a*h)*l,m=(o*h-a*A)*l;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,o,a,A){return this.getBarycoord(t,e,n,s,On)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,On.x),A.addScaledVector(o,On.y),A.addScaledVector(a,On.z),A)}static getInterpolatedAttribute(t,e,n,s,r,o){return sA.setScalar(0),rA.setScalar(0),oA.setScalar(0),sA.fromBufferAttribute(t,e),rA.fromBufferAttribute(t,n),oA.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sA,r.x),o.addScaledVector(rA,r.y),o.addScaledVector(oA,r.z),o}static isFrontFacing(t,e,n,s){return pn.subVectors(n,e),Nn.subVectors(t,e),pn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),pn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ki.subVectors(s,n),Zi.subVectors(r,n),eA.subVectors(t,n);let A=Ki.dot(eA),c=Zi.dot(eA);if(A<=0&&c<=0)return e.copy(n);nA.subVectors(t,s);let h=Ki.dot(nA),u=Zi.dot(nA);if(h>=0&&u<=h)return e.copy(s);let l=A*u-h*c;if(l<=0&&A>=0&&h<=0)return o=A/(A-h),e.copy(n).addScaledVector(Ki,o);iA.subVectors(t,r);let f=Ki.dot(iA),m=Zi.dot(iA);if(m>=0&&f<=m)return e.copy(r);let x=f*c-A*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Zi,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return ol.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(ol,a);let d=1/(p+x+l);return o=x*d,a=l*d,e.copy(n).addScaledVector(Ki,o).addScaledVector(Zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},un=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Is),Ir.subVectors(this.max,Is),$i.subVectors(t.a,Is),ts.subVectors(t.b,Is),es.subVectors(t.c,Is),ii.subVectors(ts,$i),si.subVectors(es,ts),bi.subVectors($i,es);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-bi.z,bi.y,ii.z,0,-ii.x,si.z,0,-si.x,bi.z,0,-bi.x,-ii.y,ii.x,0,-si.y,si.x,0,-bi.y,bi.x,0];return!aA(e,$i,ts,es,Ir)||(e=[1,0,0,0,1,0,0,0,1],!aA(e,$i,ts,es,Ir))?!1:(Rr.crossVectors(ii,si),e=[Rr.x,Rr.y,Rr.z],aA(e,$i,ts,es,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zn=[new B,new B,new B,new B,new B,new B,new B,new B],mn=new B,Dr=new un,$i=new B,ts=new B,es=new B,ii=new B,si=new B,bi=new B,Is=new B,Ir=new B,Rr=new B,Pi=new B;function aA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pi.fromArray(i,r);let a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),A=t.dot(Pi),c=e.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(A,c,h),Math.min(A,c,h))>a)return!1}return!0}var Se=new B,Lr=new At,rf=0,tn=class extends vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=EA,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==EA&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var Ws=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ys=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},of=new un,Rs=new B,AA=new B,ci=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):of.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rs.subVectors(t,this.center);let e=Rs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(AA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rs.copy(t.center).add(AA)),this.expandByPoint(Rs.copy(t.center).sub(AA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},af=0,ln=new _e,cA=new Qe,ns=new B,Ze=new un,Ls=new un,Re=new B,sn=class i extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?Ys:Ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return cA.lookAt(t),cA.updateMatrix(),this.applyMatrix4(cA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(Ze.min,Ls.min),Ze.expandByPoint(Re),Re.addVectors(Ze.max,Ls.max),Ze.expandByPoint(Re)):(Ze.expandByPoint(Ls.min),Ze.expandByPoint(Ls.max))}Ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],A=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Re.fromBufferAttribute(a,c),A&&(ns.fromBufferAttribute(t,c),Re.add(ns)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],A=[];for(let g=0;g<n.count;g++)a[g]=new B,A[g]=new B;let c=new B,h=new B,u=new B,l=new At,f=new At,m=new At,x=new B,p=new B;function d(g,P,R){c.fromBufferAttribute(n,g),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),l.fromBufferAttribute(r,g),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),h.sub(c),u.sub(c),f.sub(l),m.sub(l);let S=1/(f.x*m.y-m.x*f.y);isFinite(S)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(S),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(S),a[g].add(x),a[P].add(x),a[R].add(x),A[g].add(p),A[P].add(p),A[R].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let g=0,P=w.length;g<P;++g){let R=w[g],S=R.start,C=R.count;for(let O=S,Q=S+C;O<Q;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let E=new B,M=new B,T=new B,b=new B;function I(g){T.fromBufferAttribute(s,g),b.copy(T);let P=a[g];E.copy(P),E.sub(T.multiplyScalar(T.dot(P))).normalize(),M.crossVectors(b,P);let S=M.dot(A[g])<0?-1:1;o.setXYZW(g,E.x,E.y,E.z,S)}for(let g=0,P=w.length;g<P;++g){let R=w[g],S=R.start,C=R.count;for(let O=S,Q=S+C;O<Q;O+=3)I(t.getX(O+0)),I(t.getX(O+1)),I(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,f=n.count;l<f;l++)n.setXYZ(l,0,0,0);let s=new B,r=new B,o=new B,a=new B,A=new B,c=new B,h=new B,u=new B;if(t)for(let l=0,f=t.count;l<f;l+=3){let m=t.getX(l+0),x=t.getX(l+1),p=t.getX(l+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),A.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),A.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,A.x,A.y,A.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let l=0,f=e.count;l<f;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),o.fromBufferAttribute(e,l+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(l+0,h.x,h.y,h.z),n.setXYZ(l+1,h.x,h.y,h.z),n.setXYZ(l+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,A){let c=a.array,h=a.itemSize,u=a.normalized,l=new c.constructor(A.length*h),f=0,m=0;for(let x=0,p=A.length;x<p;x++){a.isInterleavedBufferAttribute?f=A[x]*a.data.stride+a.offset:f=A[x]*h;for(let d=0;d<h;d++)l[m++]=c[f++]}return new tn(l,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],c=t(A,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let A=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let l=c[h],f=t(l,n);A.push(f)}e.morphAttributes[a]=A}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let A=this.parameters;for(let c in A)A[c]!==void 0&&(t[c]=A[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let A in n){let c=n[A];t.data.attributes[A]=c.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let c=this.morphAttributes[A],h=[];for(let u=0,l=c.length;u<l;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[A]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let l=0,f=u.length;l<f;l++)h.push(u[l].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Af=0,Vn=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Bi,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=Zr,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=MA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kr&&(n.blendSrc=this.blendSrc),this.blendDst!==Zr&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==MA&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hn=new B,lA=new B,Fr=new B,ri=new B,hA=new B,Ur=new B,uA=new B,Ii=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lA.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(lA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fr),a=ri.dot(this.direction),A=-ri.dot(Fr),c=ri.lengthSq(),h=Math.abs(1-o*o),u,l,f,m;if(h>0)if(u=o*A-a,l=o*a-A,m=r*h,u>=0)if(l>=-m)if(l<=m){let x=1/h;u*=x,l*=x,f=u*(u+o*l+2*a)+l*(o*u+l+2*A)+c}else l=r,u=Math.max(0,-(o*l+a)),f=-u*u+l*(l+2*A)+c;else l=-r,u=Math.max(0,-(o*l+a)),f=-u*u+l*(l+2*A)+c;else l<=-m?(u=Math.max(0,-(-o*r+a)),l=u>0?-r:Math.min(Math.max(-r,-A),r),f=-u*u+l*(l+2*A)+c):l<=m?(u=0,l=Math.min(Math.max(-r,-A),r),f=l*(l+2*A)+c):(u=Math.max(0,-(o*r+a)),l=u>0?r:Math.min(Math.max(-r,-A),r),f=-u*u+l*(l+2*A)+c);else l=o>0?-r:r,u=Math.max(0,-(o*l+a)),f=-u*u+l*(l+2*A)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lA).addScaledVector(Fr,l),f}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,A,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,l=this.origin;return c>=0?(n=(t.min.x-l.x)*c,s=(t.max.x-l.x)*c):(n=(t.max.x-l.x)*c,s=(t.min.x-l.x)*c),h>=0?(r=(t.min.y-l.y)*h,o=(t.max.y-l.y)*h):(r=(t.max.y-l.y)*h,o=(t.min.y-l.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-l.z)*u,A=(t.max.z-l.z)*u):(a=(t.max.z-l.z)*u,A=(t.min.z-l.z)*u),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,r){hA.subVectors(e,t),Ur.subVectors(n,t),uA.crossVectors(hA,Ur);let o=this.direction.dot(uA),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,t);let A=a*this.direction.dot(Ur.crossVectors(ri,Ur));if(A<0)return null;let c=a*this.direction.dot(hA.cross(ri));if(c<0||A+c>o)return null;let h=-a*ri.dot(uA);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=OA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},al=new _e,Si=new Ii,Nr=new ci,Al=new B,Or=new B,zr=new B,Hr=new B,fA=new B,Qr=new B,cl=new B,kr=new B,Pe=class extends Qe{constructor(t=new sn,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qr.set(0,0,0);for(let A=0,c=r.length;A<c;A++){let h=a[A],u=r[A];h!==0&&(fA.fromBufferAttribute(u,t),o?Qr.addScaledVector(fA,h):Qr.addScaledVector(fA.sub(e),h))}e.add(Qr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Nr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Nr,Al)===null||Si.origin.distanceToSquared(Al)>(t.far-t.near)**2))&&(al.copy(r).invert(),Si.copy(t.ray).applyMatrix4(al),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,l=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=l.length;m<x;m++){let p=l[m],d=o[p.materialIndex],w=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=w,T=E;M<T;M+=3){let b=a.getX(M),I=a.getX(M+1),g=a.getX(M+2);s=Gr(this,d,t,n,c,h,u,b,I,g),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,d=x;p<d;p+=3){let w=a.getX(p),E=a.getX(p+1),M=a.getX(p+2);s=Gr(this,o,t,n,c,h,u,w,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let m=0,x=l.length;m<x;m++){let p=l[m],d=o[p.materialIndex],w=Math.max(p.start,f.start),E=Math.min(A.count,Math.min(p.start+p.count,f.start+f.count));for(let M=w,T=E;M<T;M+=3){let b=M,I=M+1,g=M+2;s=Gr(this,d,t,n,c,h,u,b,I,g),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(A.count,f.start+f.count);for(let p=m,d=x;p<d;p+=3){let w=p,E=p+1,M=p+2;s=Gr(this,o,t,n,c,h,u,w,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function cf(i,t,e,n,s,r,o,a){let A;if(t.side===Ve?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,t.side===kn,a),A===null)return null;kr.copy(a),kr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kr);return c<e.near||c>e.far?null:{distance:c,point:kr.clone(),object:i}}function Gr(i,t,e,n,s,r,o,a,A,c){i.getVertexPosition(a,Or),i.getVertexPosition(A,zr),i.getVertexPosition(c,Hr);let h=cf(i,t,e,n,Or,zr,Hr,cl);if(h){let u=new B;ai.getBarycoord(cl,Or,zr,Hr,u),s&&(h.uv=ai.getInterpolatedAttribute(s,a,A,c,u,new At)),r&&(h.uv1=ai.getInterpolatedAttribute(r,a,A,c,u,new At)),o&&(h.normal=ai.getInterpolatedAttribute(o,a,A,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let l={a,b:A,c,normal:new B,materialIndex:0};ai.getNormal(Or,zr,Hr,l.normal),h.face=l,h.barycoord=u}return h}var fo=class extends We{constructor(t=null,e=1,n=1,s,r,o,a,A,c=Le,h=Le,u,l){super(null,o,a,A,c,h,s,r,u,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dA=new B,lf=new B,hf=new qt,hn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dA.subVectors(n,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hf.getNormalMatrix(t),s=this.coplanarPoint(dA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new ci,uf=new At(.5,.5),Vr=new B,fs=class{constructor(t=new hn,e=new hn,n=new hn,s=new hn,r=new hn,o=new hn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],A=r[2],c=r[3],h=r[4],u=r[5],l=r[6],f=r[7],m=r[8],x=r[9],p=r[10],d=r[11],w=r[12],E=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,d-m,T-w).normalize(),s[1].setComponents(c+o,f+h,d+m,T+w).normalize(),s[2].setComponents(c+a,f+u,d+x,T+E).normalize(),s[3].setComponents(c-a,f-u,d-x,T-E).normalize(),n)s[4].setComponents(A,l,p,M).normalize(),s[5].setComponents(c-A,f-l,d-p,T-M).normalize();else if(s[4].setComponents(c-A,f-l,d-p,T-M).normalize(),e===gn)s[5].setComponents(c+A,f+l,d+p,T+M).normalize();else if(e===as)s[5].setComponents(A,l,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);let e=uf.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vr.x=s.normal.x>0?t.max.x:t.min.x,Vr.y=s.normal.y>0?t.max.y:t.min.y,Vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Js=class extends We{constructor(t=[],e=gi,n,s,r,o,a,A,c,h){super(t,e,n,s,r,o,a,A,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Xn=class extends We{constructor(t,e,n=xn,s,r,o,a=Le,A=Le,c,h=Bn,u=1){if(h!==Bn&&h!==_i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:t,height:e,depth:u};super(l,s,r,o,a,A,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ls(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},po=class extends Xn{constructor(t,e=xn,n=gi,s,r,o=Le,a=Le,A,c=Bn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,A,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},js=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hi=class i extends sn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],c=[],h=[],u=[],l=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2));function m(x,p,d,w,E,M,T,b,I,g,P){let R=M/I,S=T/g,C=M/2,O=T/2,Q=b/2,L=I+1,U=g+1,z=0,K=0,$=new B;for(let lt=0;lt<U;lt++){let mt=lt*S-O;for(let Ct=0;Ct<L;Ct++){let Jt=Ct*R-C;$[x]=Jt*w,$[p]=mt*E,$[d]=Q,c.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[d]=b>0?1:-1,h.push($.x,$.y,$.z),u.push(Ct/I),u.push(1-lt/g),z+=1}}for(let lt=0;lt<g;lt++)for(let mt=0;mt<I;mt++){let Ct=l+mt+L*lt,Jt=l+mt+L*(lt+1),se=l+(mt+1)+L*(lt+1),Gt=l+(mt+1)+L*lt;A.push(Ct,Jt,Gt),A.push(Jt,se,Gt),K+=6}a.addGroup(f,K,P),f+=K,l+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qs=class i extends sn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],l=[],f=[],m=0,x=[],p=n/2,d=0;w(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(f,2));function w(){let M=new B,T=new B,b=0,I=(e-t)/n;for(let g=0;g<=r;g++){let P=[],R=g/r,S=R*(e-t)+t;for(let C=0;C<=s;C++){let O=C/s,Q=O*A+a,L=Math.sin(Q),U=Math.cos(Q);T.x=S*L,T.y=-R*n+p,T.z=S*U,u.push(T.x,T.y,T.z),M.set(L,I,U).normalize(),l.push(M.x,M.y,M.z),f.push(O,1-R),P.push(m++)}x.push(P)}for(let g=0;g<s;g++)for(let P=0;P<r;P++){let R=x[P][g],S=x[P+1][g],C=x[P+1][g+1],O=x[P][g+1];(t>0||P!==0)&&(h.push(R,S,O),b+=3),(e>0||P!==r-1)&&(h.push(S,C,O),b+=3)}c.addGroup(d,b,0),d+=b}function E(M){let T=m,b=new At,I=new B,g=0,P=M===!0?t:e,R=M===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,p*R,0),l.push(0,R,0),f.push(.5,.5),m++;let S=m;for(let C=0;C<=s;C++){let Q=C/s*A+a,L=Math.cos(Q),U=Math.sin(Q);I.x=P*U,I.y=p*R,I.z=P*L,u.push(I.x,I.y,I.z),l.push(0,R,0),b.x=L*.5+.5,b.y=U*.5*R+.5,f.push(b.x,b.y),m++}for(let C=0;C<s;C++){let O=T+C,Q=S+C;M===!0?h.push(Q,Q+1,O):h.push(Q+1,Q,O),g+=3}c.addGroup(d,g,M===!0?1:2),d+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,A=r-1,c;for(;a<=A;)if(s=Math.floor(a+(A-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)A=s-1;else{A=s;break}if(s=A,n[s]===o)return s/(r-1);let h=n[s],l=n[s+1]-h,f=(o-h)/l;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),A=e||(o.isVector2?new At:new B);return A.copy(a).sub(o).normalize(),A}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,A=new _e;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),l=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),l<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(A.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(A.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ds=class extends rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=A}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,A=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),l=A-this.aX,f=c-this.aY;A=l*h-f*u+this.aX,c=l*u+f*h+this.aY}return n.set(A,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mo=class extends ds{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ic(){let i=0,t=0,e=0,n=0;function s(r,o,a,A){i=r,t=a,e=-3*r+3*o-2*a-A,n=2*r-2*o+a+A}return{initCatmullRom:function(r,o,a,A,c){s(o,a,c*(a-r),c*(A-o))},initNonuniformCatmullRom:function(r,o,a,A,c,h,u){let l=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(A-o)/(h+u)+(A-a)/u;l*=h,f*=h,s(o,a,l,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ll=new B,hl=new B,pA=new ic,mA=new ic,gA=new ic,Ri=class extends rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),A=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:A===0&&a===r-1&&(a=r-2,A=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(hl.subVectors(s[0],s[1]).add(s[0]),c=hl);let u=s[a%r],l=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ll.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ll),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(l),f),p=Math.pow(l.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),pA.initNonuniformCatmullRom(c.x,u.x,l.x,h.x,m,x,p),mA.initNonuniformCatmullRom(c.y,u.y,l.y,h.y,m,x,p),gA.initNonuniformCatmullRom(c.z,u.z,l.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(pA.initCatmullRom(c.x,u.x,l.x,h.x,this.tension),mA.initCatmullRom(c.y,u.y,l.y,h.y,this.tension),gA.initCatmullRom(c.z,u.z,l.z,h.z,this.tension));return n.set(pA.calc(A),mA.calc(A),gA.calc(A)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ul(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,A=i*a;return(2*e-2*n+r+o)*A+(-3*e+3*n-2*r-o)*a+r*i+e}function ff(i,t){let e=1-i;return e*e*t}function df(i,t){return 2*(1-i)*i*t}function pf(i,t){return i*i*t}function Os(i,t,e,n){return ff(i,t)+df(i,e)+pf(i,n)}function mf(i,t){let e=1-i;return e*e*e*t}function gf(i,t){let e=1-i;return 3*e*e*i*t}function vf(i,t){return 3*(1-i)*i*i*t}function _f(i,t){return i*i*i*t}function zs(i,t,e,n,s){return mf(i,t)+gf(i,e)+vf(i,n)+_f(i,s)}var Ks=class extends rn{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends rn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y),zs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zs=class extends rn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends rn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$s=class extends rn{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Os(t,s.x,r.x,o.x),Os(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends rn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Os(t,s.x,r.x,o.x),Os(t,s.y,r.y,o.y),Os(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tr=class extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,A=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ul(a,A.x,c.x,h.x,u.x),ul(a,A.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},bA=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:Ri,CubicBezierCurve:Ks,CubicBezierCurve3:go,EllipseCurve:ds,LineCurve:Zs,LineCurve3:vo,QuadraticBezierCurve:$s,QuadraticBezierCurve3:_o,SplineCurve:tr}),xo=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bA[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],A=a.getLength(),c=A===0?0:1-o/A;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,A=o.getPoints(a);for(let c=0;c<A.length;c++){let h=A[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new bA[s.type]().fromJSON(s))}return this}},er=class extends xo{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Zs(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new $s(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ks(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new tr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(t+a,e+A,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,A){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,A),this}absellipse(t,e,n,s,r,o,a,A){let c=new ds(t,e,n,s,r,o,a,A);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wn=class extends er{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new er().fromJSON(s))}return this}};function xf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=oh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,A,c;if(n&&(r=bf(i,t,r,e)),i.length>80*e){a=i[0],A=i[1];let h=a,u=A;for(let l=e;l<s;l+=e){let f=i[l],m=i[l+1];f<a&&(a=f),m<A&&(A=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-A),c=c!==0?32767/c:0}return nr(r,o,e,a,A,c,0),o}function oh(i,t,e,n,s){let r;if(s===Uf(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=fl(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=fl(o/n|0,i[o],i[o+1],r);return r&&ps(r,r.next)&&(sr(r),r=r.next),r}function Li(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ps(e,e.next)||we(e.prev,e,e.next)===0)){if(sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function nr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Bf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let A=i.prev,c=i.next;if(r?yf(i,n,s,r):wf(i)){t.push(A.i,i.i,c.i),sr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Mf(Li(i),t),nr(i,t,e,n,s,r,2)):o===2&&Ef(i,t,e,n,s,r):nr(Li(i),t,e,n,s,r,1);break}}}function wf(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,A=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,A,c),l=Math.max(s,r,o),f=Math.max(a,A,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=l&&m.y>=u&&m.y<=f&&Fs(s,a,r,A,o,c,m.x,m.y)&&we(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yf(i,t,e,n){let s=i.prev,r=i,o=i.next;if(we(s,r,o)>=0)return!1;let a=s.x,A=r.x,c=o.x,h=s.y,u=r.y,l=o.y,f=Math.min(a,A,c),m=Math.min(h,u,l),x=Math.max(a,A,c),p=Math.max(h,u,l),d=PA(f,m,t,e,n),w=PA(x,p,t,e,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=d&&M&&M.z<=w;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&Fs(a,h,A,u,c,l,E.x,E.y)&&we(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Fs(a,h,A,u,c,l,M.x,M.y)&&we(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=d;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&Fs(a,h,A,u,c,l,E.x,E.y)&&we(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=w;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Fs(a,h,A,u,c,l,M.x,M.y)&&we(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Mf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ps(n,s)&&Ah(n,e,e.next,s)&&ir(n,s)&&ir(s,n)&&(t.push(n.i,e.i,s.i),sr(e),sr(e.next),e=i=s),e=e.next}while(e!==i);return Li(e)}function Ef(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rf(o,a)){let A=ch(o,a);o=Li(o,o.next),A=Li(A,A.next),nr(o,t,e,n,s,r,0),nr(A,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function bf(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,A=r<o-1?t[r+1]*n:i.length,c=oh(i,a,A,n,!1);c===c.next&&(c.steiner=!0),s.push(If(c))}s.sort(Pf);for(let r=0;r<s.length;r++)e=Sf(s[r],e);return e}function Pf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Sf(i,t){let e=Cf(i,t);if(!e)return t;let n=ch(e,i);return Li(n,n.next),Li(e,e.next)}function Cf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ps(i,e))return e;do{if(ps(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,A=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=A&&n!==e.x&&ah(s<c?n:r,s,A,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ir(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Tf(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Tf(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function Bf(i,t,e,n){let s=i;do s.z===0&&(s.z=PA(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Df(s)}function Df(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let A=e;for(;a>0||A>0&&o;)a!==0&&(A===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,A--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function PA(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function If(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ah(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Fs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ah(i,t,e,n,s,r,o,a)}function Rf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lf(i,t)&&(ir(i,t)&&ir(t,i)&&Ff(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||ps(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ps(i,t){return i.x===t.x&&i.y===t.y}function Ah(i,t,e,n){let s=Wr(we(i,t,e)),r=Wr(we(i,t,n)),o=Wr(we(e,n,i)),a=Wr(we(e,n,t));return!!(s!==r&&o!==a||s===0&&Xr(i,e,t)||r===0&&Xr(i,n,t)||o===0&&Xr(e,i,n)||a===0&&Xr(e,t,n))}function Xr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wr(i){return i>0?1:i<0?-1:0}function Lf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ah(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ir(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function Ff(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ch(i,t){let e=SA(i.i,i.x,i.y),n=SA(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fl(i,t,e,n){let s=SA(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function SA(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var CA=class{static triangulate(t,e,n=2){return xf(t,e,n)}},Tn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];dl(t),pl(n,t);let o=t.length;e.forEach(dl);for(let A=0;A<e.length;A++)s.push(o),o+=e[A].length,pl(n,e[A]);let a=CA.triangulate(n,s);for(let A=0;A<a.length;A+=3)r.push(a.slice(A,A+3));return r}};function dl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var rr=class i extends sn{constructor(t=new Wn([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,A=t.length;a<A;a++){let c=t[a];o(c)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function o(a){let A=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,l=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Nf,E,M=!1,T,b,I,g;if(d){E=d.getSpacedPoints(h),M=!0,l=!1;let Z=d.isCatmullRomCurve3?d.closed:!1;T=d.computeFrenetFrames(h,Z),b=new B,I=new B,g=new B}l||(p=0,f=0,m=0,x=0);let P=a.extractPoints(c),R=P.shape,S=P.holes;if(!Tn.isClockWise(R)){R=R.reverse();for(let Z=0,rt=S.length;Z<rt;Z++){let tt=S[Z];Tn.isClockWise(tt)&&(S[Z]=tt.reverse())}}function O(Z){let tt=10000000000000001e-36,xt=Z[0];for(let ft=1;ft<=Z.length;ft++){let Ht=ft%Z.length,D=Z[Ht],Xt=D.x-xt.x,Tt=D.y-xt.y,Vt=Xt*Xt+Tt*Tt,at=Math.max(Math.abs(D.x),Math.abs(D.y),Math.abs(xt.x),Math.abs(xt.y)),Ae=tt*at*at;if(Vt<=Ae){Z.splice(Ht,1),ft--;continue}xt=D}}O(R),S.forEach(O);let Q=S.length,L=R;for(let Z=0;Z<Q;Z++){let rt=S[Z];R=R.concat(rt)}function U(Z,rt,tt){return rt||Qt("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(rt,tt)}let z=R.length;function K(Z,rt,tt){let xt,ft,Ht,D=Z.x-rt.x,Xt=Z.y-rt.y,Tt=tt.x-Z.x,Vt=tt.y-Z.y,at=D*D+Xt*Xt,Ae=D*Vt-Xt*Tt;if(Math.abs(Ae)>Number.EPSILON){let y=Math.sqrt(at),v=Math.sqrt(Tt*Tt+Vt*Vt),H=rt.x-Xt/y,j=rt.y+D/y,et=tt.x-Vt/v,ht=tt.y+Tt/v,ot=((et-H)*Vt-(ht-j)*Tt)/(D*Vt-Xt*Tt);xt=H+D*ot-Z.x,ft=j+Xt*ot-Z.y;let W=xt*xt+ft*ft;if(W<=2)return new At(xt,ft);Ht=Math.sqrt(W/2)}else{let y=!1;D>Number.EPSILON?Tt>Number.EPSILON&&(y=!0):D<-Number.EPSILON?Tt<-Number.EPSILON&&(y=!0):Math.sign(Xt)===Math.sign(Vt)&&(y=!0),y?(xt=-Xt,ft=D,Ht=Math.sqrt(at)):(xt=D,ft=Xt,Ht=Math.sqrt(at/2))}return new At(xt/Ht,ft/Ht)}let $=[];for(let Z=0,rt=L.length,tt=rt-1,xt=Z+1;Z<rt;Z++,tt++,xt++)tt===rt&&(tt=0),xt===rt&&(xt=0),$[Z]=K(L[Z],L[tt],L[xt]);let lt=[],mt,Ct=$.concat();for(let Z=0,rt=Q;Z<rt;Z++){let tt=S[Z];mt=[];for(let xt=0,ft=tt.length,Ht=ft-1,D=xt+1;xt<ft;xt++,Ht++,D++)Ht===ft&&(Ht=0),D===ft&&(D=0),mt[xt]=K(tt[xt],tt[Ht],tt[D]);lt.push(mt),Ct=Ct.concat(mt)}let Jt;if(p===0)Jt=Tn.triangulateShape(L,S);else{let Z=[],rt=[];for(let tt=0;tt<p;tt++){let xt=tt/p,ft=f*Math.cos(xt*Math.PI/2),Ht=m*Math.sin(xt*Math.PI/2)+x;for(let D=0,Xt=L.length;D<Xt;D++){let Tt=U(L[D],$[D],Ht);Bt(Tt.x,Tt.y,-ft),xt===0&&Z.push(Tt)}for(let D=0,Xt=Q;D<Xt;D++){let Tt=S[D];mt=lt[D];let Vt=[];for(let at=0,Ae=Tt.length;at<Ae;at++){let y=U(Tt[at],mt[at],Ht);Bt(y.x,y.y,-ft),xt===0&&Vt.push(y)}xt===0&&rt.push(Vt)}}Jt=Tn.triangulateShape(Z,rt)}let se=Jt.length,Gt=m+x;for(let Z=0;Z<z;Z++){let rt=l?U(R[Z],Ct[Z],Gt):R[Z];M?(I.copy(T.normals[0]).multiplyScalar(rt.x),b.copy(T.binormals[0]).multiplyScalar(rt.y),g.copy(E[0]).add(I).add(b),Bt(g.x,g.y,g.z)):Bt(rt.x,rt.y,0)}for(let Z=1;Z<=h;Z++)for(let rt=0;rt<z;rt++){let tt=l?U(R[rt],Ct[rt],Gt):R[rt];M?(I.copy(T.normals[Z]).multiplyScalar(tt.x),b.copy(T.binormals[Z]).multiplyScalar(tt.y),g.copy(E[Z]).add(I).add(b),Bt(g.x,g.y,g.z)):Bt(tt.x,tt.y,u/h*Z)}for(let Z=p-1;Z>=0;Z--){let rt=Z/p,tt=f*Math.cos(rt*Math.PI/2),xt=m*Math.sin(rt*Math.PI/2)+x;for(let ft=0,Ht=L.length;ft<Ht;ft++){let D=U(L[ft],$[ft],xt);Bt(D.x,D.y,u+tt)}for(let ft=0,Ht=S.length;ft<Ht;ft++){let D=S[ft];mt=lt[ft];for(let Xt=0,Tt=D.length;Xt<Tt;Xt++){let Vt=U(D[Xt],mt[Xt],xt);M?Bt(Vt.x,Vt.y+E[h-1].y,E[h-1].x+tt):Bt(Vt.x,Vt.y,u+tt)}}}J(),_t();function J(){let Z=s.length/3;if(l){let rt=0,tt=z*rt;for(let xt=0;xt<se;xt++){let ft=Jt[xt];Lt(ft[2]+tt,ft[1]+tt,ft[0]+tt)}rt=h+p*2,tt=z*rt;for(let xt=0;xt<se;xt++){let ft=Jt[xt];Lt(ft[0]+tt,ft[1]+tt,ft[2]+tt)}}else{for(let rt=0;rt<se;rt++){let tt=Jt[rt];Lt(tt[2],tt[1],tt[0])}for(let rt=0;rt<se;rt++){let tt=Jt[rt];Lt(tt[0]+z*h,tt[1]+z*h,tt[2]+z*h)}}n.addGroup(Z,s.length/3-Z,0)}function _t(){let Z=s.length/3,rt=0;ct(L,rt),rt+=L.length;for(let tt=0,xt=S.length;tt<xt;tt++){let ft=S[tt];ct(ft,rt),rt+=ft.length}n.addGroup(Z,s.length/3-Z,1)}function ct(Z,rt){let tt=Z.length;for(;--tt>=0;){let xt=tt,ft=tt-1;ft<0&&(ft=Z.length-1);for(let Ht=0,D=h+p*2;Ht<D;Ht++){let Xt=z*Ht,Tt=z*(Ht+1),Vt=rt+xt+Xt,at=rt+ft+Xt,Ae=rt+ft+Tt,y=rt+xt+Tt;Ot(Vt,at,Ae,y)}}}function Bt(Z,rt,tt){A.push(Z),A.push(rt),A.push(tt)}function Lt(Z,rt,tt){re(Z),re(rt),re(tt);let xt=s.length/3,ft=w.generateTopUV(n,s,xt-3,xt-2,xt-1);Ut(ft[0]),Ut(ft[1]),Ut(ft[2])}function Ot(Z,rt,tt,xt){re(Z),re(rt),re(xt),re(rt),re(tt),re(xt);let ft=s.length/3,Ht=w.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Ut(Ht[0]),Ut(Ht[1]),Ut(Ht[3]),Ut(Ht[1]),Ut(Ht[2]),Ut(Ht[3])}function re(Z){s.push(A[Z*3+0]),s.push(A[Z*3+1]),s.push(A[Z*3+2])}function Ut(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Of(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bA[s.type]().fromJSON(s)),new i(n,t.options)}},Nf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],A=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new At(r,o),new At(a,A),new At(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],A=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],l=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new At(o,1-A),new At(c,1-u),new At(l,1-m),new At(x,1-d)]:[new At(a,1-A),new At(h,1-u),new At(f,1-m),new At(p,1-d)]}};function Of(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fi=class i extends sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),A=Math.floor(s),c=a+1,h=A+1,u=t/a,l=e/A,f=[],m=[],x=[],p=[];for(let d=0;d<h;d++){let w=d*l-o;for(let E=0;E<c;E++){let M=E*u-r;m.push(M,-w,0),x.push(0,0,1),p.push(E/a),p.push(1-d/A)}}for(let d=0;d<A;d++)for(let w=0;w<a;w++){let E=w+c*d,M=w+c*(d+1),T=w+1+c*(d+1),b=w+1+c*d;f.push(E,M,b),f.push(M,T,b)}this.setIndex(f),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ms=class i extends sn{constructor(t=new Wn([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,A=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,A,h),a+=A,A=0;this.setIndex(n),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(o,2));function c(h){let u=s.length/3,l=h.extractPoints(e),f=l.shape,m=l.holes;Tn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,d=m.length;p<d;p++){let w=m[p];Tn.isClockWise(w)===!0&&(m[p]=w.reverse())}let x=Tn.triangulateShape(f,m);for(let p=0,d=m.length;p<d;p++){let w=m[p];f=f.concat(w)}for(let p=0,d=f.length;p<d;p++){let w=f[p];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let p=0,d=x.length;p<d;p++){let w=x[p],E=w[0]+u,M=w[1]+u,T=w[2]+u;n.push(E,M,T),A+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function zf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var or=class extends Vn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Hi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ml(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ml(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ke(i){let t={};for(let e=0;e<i.length;e++){let n=Hi(i[e]);for(let s in n)t[s]=n[s]}return t}function ml(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var lh={clone:Hi,merge:ke},Qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qf,this.fragmentShader=kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hi(t.uniforms),this.uniformsGroups=Hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},wo=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gs=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var yo=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mo=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}var ui=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eo=class extends ui{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xA,endingEnd:xA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wA:r=t,a=2*e-n;break;case yA:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case wA:o=t,A=2*n-e;break;case yA:o=1,A=n+s[1]-s[0];break;default:o=t-1,A=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(A-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,c=A-a,h=this._offsetPrev,u=this._offsetNext,l=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,d=-l*p+2*l*x-l*m,w=(1+l)*p+(-1.5-2*l)*x+(-.5+l)*m+1,E=(-1-f)*p+(1.5+f)*x+.5*m,M=f*p-f*x;for(let T=0;T!==a;++T)r[T]=d*o[h+T]+w*o[c+T]+E*o[A+T]+M*o[u+T];return r}},bo=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,c=A-a,h=(n-e)/(s-e),u=1-h;for(let l=0;l!==a;++l)r[l]=o[c+l]*u+o[A+l]*h;return r}},Po=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},So=class extends ui{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,c=A-a,h=this.settings||this.DefaultSettings_,u=h.inTangents,l=h.outTangents;if(!u||!l){let x=(n-e)/(s-e),p=1-x;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[A+d]*x;return r}let f=a*2,m=t-1;for(let x=0;x!==a;++x){let p=o[c+x],d=o[A+x],w=m*f+x*2,E=l[w],M=l[w+1],T=t*f+x*2,b=u[T],I=u[T+1],g=(n-e)/(s-e),P,R,S,C,O;for(let Q=0;Q<8;Q++){P=g*g,R=P*g,S=1-g,C=S*S,O=C*S;let U=O*e+3*C*g*E+3*S*P*b+R*s-n;if(Math.abs(U)<1e-10)break;let z=3*C*(E-e)+6*S*g*(b-E)+3*P*(s-b);if(Math.abs(z)<1e-10)break;g=g-U/z,g=Math.max(0,Math.min(1,g))}r[x]=O*p+3*C*g*M+3*S*P*I+R*d}return r}},an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new So(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case Ao:e=this.InterpolantFactoryMethodLinear;break;case qr:e=this.InterpolantFactoryMethodSmooth;break;case _A:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return qr;case this.InterpolantFactoryMethodBezier:return _A}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){Qt("KeyframeTrack: Time is not a valid number.",this,a,A),t=!1;break}if(o!==null&&o>A){Qt("KeyframeTrack: Out of order keys.",this,a,A,o),t=!1;break}o=A}if(s!==void 0&&Du(s))for(let a=0,A=s.length;a!==A;++a){let c=s[a];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qr,r=t.length-1,o=1;for(let a=1;a<r;++a){let A=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)A=!0;else{let u=a*n,l=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[l+m]||x!==e[f+m]){A=!0;break}}}if(A){if(a!==o){t[o]=t[a];let u=a*n,l=o*n;for(let f=0;f!==n;++f)e[l+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,A=o*n,c=0;c!==n;++c)e[A+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Ao;var fi=class extends an{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Hs;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};Co.prototype.ValueTypeName="color";var To=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};To.prototype.ValueTypeName="number";var Bo=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)en.slerpFlat(r,0,o,c-a,o,c,A);return r}},ar=class extends an{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends an{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Hs;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="vector";var Io=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,A,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return A?A(h):h},this.setURLModifier=function(h){return A=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,l=c.length;u<l;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hh=new Io,Ro=class{constructor(t){this.manager=t!==void 0?t:hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},cr=class extends Ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},vA=new _e,gl=new B,vl=new B,TA=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Ye,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;gl.setFromMatrixPosition(t.matrixWorld),e.position.copy(gl),vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vl),e.updateMatrixWorld(),vA.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vA,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===as||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jr=new B,jr=new en,Sn=new B,lr=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jr,jr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,jr,Sn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Jr,jr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,jr,Sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},oi=new B,_l=new At,xl=new At,He=class extends lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,_l,xl),e.subVectors(xl,_l)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Us*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/A,e-=o.offsetY*n/c,s*=o.width/A,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vs=class extends lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,A=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},BA=class extends TA{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new BA}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var is=-90,ss=1,Lo=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(is,ss,t,e);s.layers=this.layers,this.add(s);let r=new He(is,ss,t,e);r.layers=this.layers,this.add(r);let o=new He(is,ss,t,e);o.layers=this.layers,this.add(o);let a=new He(is,ss,t,e);a.layers=this.layers,this.add(a);let A=new He(is,ss,t,e);A.layers=this.layers,this.add(A);let c=new He(is,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,A]=e;for(let c of e)this.remove(c);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===as)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,c,h]=this.children,u=t.getRenderTarget(),l=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,l,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Fo=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var rc="\\[\\]\\.:\\/",Gf=new RegExp("["+rc+"]","g"),oc="[^"+rc+"]",Vf="[^"+rc.replace("\\.","")+"]",Xf=/((?:WC+[\/:])*)/.source.replace("WC",oc),Wf=/(WCOD+)?/.source.replace("WCOD",Vf),Yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),Jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),jf=new RegExp("^"+Xf+Wf+Yf+Jf+"$"),qf=["material","materials","bones","map"],DA=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gf,"")}static parseTrackName(t){let e=jf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let A=n(a.children);if(A)return A}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=DA;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l_=new Float32Array(1);var wl=new _e,hr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ii(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wl),this}intersectObject(t,e=!0,n=[]){return IA(t,this,n,e),n.sort(yl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)IA(t[s],this,n,e);return n.sort(yl),n}};function yl(i,t){return i.distance-t.distance}function IA(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)IA(r[o],t,e,!0)}}var xs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var uc=class uc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};uc.prototype.isMatrix2=!0;var RA=uc;var ur=class extends vn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){zt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ac(i,t,e,n){let s=Kf(n);switch(e){case KA:return i*t;case $A:return i*t/s.components*s.byteLength;case Go:return i*t/s.components*s.byteLength;case xi:return i*t*2/s.components*s.byteLength;case Vo:return i*t*2/s.components*s.byteLength;case ZA:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case Xo:return i*t*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gr:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:case jo:return Math.max(i,16)*Math.max(t,8)/4;case Wo:case Jo:return Math.max(i,8)*Math.max(t,8)/2;case qo:case Ko:case $o:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:case _r:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case aa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ma:case ga:case va:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _a:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xr:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kf(i){switch(i){case Ye:case YA:return{byteLength:1,components:1};case ys:case JA:case Rn:return{byteLength:2,components:1};case Qo:case ko:return{byteLength:2,components:4};case xn:case Ho:case wn:return{byteLength:4,components:1};case jA:case qA:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function Lh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $f(i){let t=new WeakMap;function e(a,A){let c=a.array,h=a.usage,u=c.byteLength,l=i.createBuffer();i.bindBuffer(A,l),i.bufferData(A,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:l,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,A,c){let h=A.array,u=A.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let l=0;for(let f=1;f<u.length;f++){let m=u[l],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++l,u[l]=x)}u.length=l+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let A=t.get(a);A&&(i.deleteBuffer(A.buffer),t.delete(a))}function o(a,A){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,A));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,A),c.version=a.version}}return{get:s,remove:r,update:o}}var td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ed=`#ifdef USE_ALPHAHASH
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
#endif`,nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,od=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fd=`#ifdef USE_IRIDESCENCE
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
#endif`,dd=`#ifdef USE_BUMPMAP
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Md=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Ed=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Id=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Wd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Zd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$d=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lp=`#if defined( USE_POINTS_UV )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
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
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,Ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,zp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,Hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,cm=`#define DISTANCE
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
void main () {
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,vm=`#define MATCAP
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
}`,_m=`#define MATCAP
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
}`,xm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,ym=`#define PHONG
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
}`,Mm=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Em=`#define STANDARD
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
}`,bm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,Pm=`#define TOON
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
}`,Sm=`#define TOON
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
}`,Cm=`uniform float size;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:td,alphahash_pars_fragment:ed,alphamap_fragment:nd,alphamap_pars_fragment:id,alphatest_fragment:sd,alphatest_pars_fragment:rd,aomap_fragment:od,aomap_pars_fragment:ad,batching_pars_vertex:Ad,batching_vertex:cd,begin_vertex:ld,beginnormal_vertex:hd,bsdfs:ud,iridescence_fragment:fd,bumpmap_pars_fragment:dd,clipping_planes_fragment:pd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:vd,color_fragment:_d,color_pars_fragment:xd,color_pars_vertex:wd,color_vertex:yd,common:Md,cube_uv_reflection_fragment:Ed,defaultnormal_vertex:bd,displacementmap_pars_vertex:Pd,displacementmap_vertex:Sd,emissivemap_fragment:Cd,emissivemap_pars_fragment:Td,colorspace_fragment:Bd,colorspace_pars_fragment:Dd,envmap_fragment:Id,envmap_common_pars_fragment:Rd,envmap_pars_fragment:Ld,envmap_pars_vertex:Fd,envmap_physical_pars_fragment:Wd,envmap_vertex:Ud,fog_vertex:Nd,fog_pars_vertex:Od,fog_fragment:zd,fog_pars_fragment:Hd,gradientmap_pars_fragment:Qd,lightmap_pars_fragment:kd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Vd,lights_pars_begin:Xd,lights_toon_fragment:Yd,lights_toon_pars_fragment:Jd,lights_phong_fragment:jd,lights_phong_pars_fragment:qd,lights_physical_fragment:Kd,lights_physical_pars_fragment:Zd,lights_fragment_begin:$d,lights_fragment_maps:tp,lights_fragment_end:ep,lightprobes_pars_fragment:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:op,map_fragment:ap,map_pars_fragment:Ap,map_particle_fragment:cp,map_particle_pars_fragment:lp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:up,morphinstance_vertex:fp,morphcolor_vertex:dp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:vp,normal_fragment_maps:_p,normal_pars_fragment:xp,normal_pars_vertex:wp,normal_vertex:yp,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:Ep,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:Pp,iridescence_pars_fragment:Sp,opaque_fragment:Cp,packing:Tp,premultiplied_alpha_fragment:Bp,project_vertex:Dp,dithering_fragment:Ip,dithering_pars_fragment:Rp,roughnessmap_fragment:Lp,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Np,shadowmap_vertex:Op,shadowmask_pars_fragment:zp,skinbase_vertex:Hp,skinning_pars_vertex:Qp,skinning_vertex:kp,skinnormal_vertex:Gp,specularmap_fragment:Vp,specularmap_pars_fragment:Xp,tonemapping_fragment:Wp,tonemapping_pars_fragment:Yp,transmission_fragment:Jp,transmission_pars_fragment:jp,uv_pars_fragment:qp,uv_pars_vertex:Kp,uv_vertex:Zp,worldpos_vertex:$p,background_vert:tm,background_frag:em,backgroundCube_vert:nm,backgroundCube_frag:im,cube_vert:sm,cube_frag:rm,depth_vert:om,depth_frag:am,distance_vert:Am,distance_frag:cm,equirect_vert:lm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:fm,meshbasic_vert:dm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:vm,meshmatcap_frag:_m,meshnormal_vert:xm,meshnormal_frag:wm,meshphong_vert:ym,meshphong_frag:Mm,meshphysical_vert:Em,meshphysical_frag:bm,meshtoon_vert:Pm,meshtoon_frag:Sm,points_vert:Cm,points_frag:Tm,shadow_vert:Bm,shadow_frag:Dm,sprite_vert:Im,sprite_frag:Rm},wt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Fn={basic:{uniforms:ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:ke([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:ke([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:ke([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:ke([wt.points,wt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:ke([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:ke([wt.common,wt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:ke([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:ke([wt.sprite,wt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:ke([wt.common,wt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:ke([wt.lights,wt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Fn.physical={uniforms:ke([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var ba={r:0,b:0,g:0},Lm=new _e,Fh=new qt;Fh.set(-1,0,0,0,1,0,0,0,1);function Fm(i,t,e,n,s,r){let o=new Zt(0),a=s===!0?0:1,A,c,h=null,u=0,l=null;function f(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let M=w.backgroundBlurriness>0;E=t.get(E,M)}return E}function m(w){let E=!1,M=f(w);M===null?p(o,a):M&&M.isColor&&(p(M,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,E){let M=f(E);M&&(M.isCubeTexture||M.mapping===fr)?(c===void 0&&(c=new Pe(new hi(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Hi(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fh),c.material.toneMapped=ae.getTransfer(M.colorSpace)!==he,(h!==M||u!==M.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,l=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(A===void 0&&(A=new Pe(new Fi(2,2),new on({name:"BackgroundMaterial",uniforms:Hi(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=M,A.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,A.material.toneMapped=ae.getTransfer(M.colorSpace)!==he,M.matrixAutoUpdate===!0&&M.updateMatrix(),A.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||l!==i.toneMapping)&&(A.material.needsUpdate=!0,h=M,u=M.version,l=i.toneMapping),A.layers.enableAll(),w.unshift(A,A.geometry,A.material,0,0,null))}function p(w,E){w.getRGB(ba,sc(i)),e.buffers.color.setClear(ba.r,ba.g,ba.b,E,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),a=E,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,p(o,a)},render:m,addToRenderList:x,dispose:d}}function Um(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,o=!1;function a(S,C,O,Q,L){let U=!1,z=u(S,Q,O,C);r!==z&&(r=z,c(r.object)),U=f(S,Q,O,L),U&&m(S,Q,O,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,M(S,C,O,Q),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function A(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,C,O,Q){let L=Q.wireframe===!0,U=n[C.id];U===void 0&&(U={},n[C.id]=U);let z=S.isInstancedMesh===!0?S.id:0,K=U[z];K===void 0&&(K={},U[z]=K);let $=K[O.id];$===void 0&&($={},K[O.id]=$);let lt=$[L];return lt===void 0&&(lt=l(A()),$[L]=lt),lt}function l(S){let C=[],O=[],Q=[];for(let L=0;L<e;L++)C[L]=0,O[L]=0,Q[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:Q,object:S,attributes:{},index:null}}function f(S,C,O,Q){let L=r.attributes,U=C.attributes,z=0,K=O.getAttributes();for(let $ in K)if(K[$].location>=0){let mt=L[$],Ct=U[$];if(Ct===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(Ct=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(Ct=S.instanceColor)),mt===void 0||mt.attribute!==Ct||Ct&&mt.data!==Ct.data)return!0;z++}return r.attributesNum!==z||r.index!==Q}function m(S,C,O,Q){let L={},U=C.attributes,z=0,K=O.getAttributes();for(let $ in K)if(K[$].location>=0){let mt=U[$];mt===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor));let Ct={};Ct.attribute=mt,mt&&mt.data&&(Ct.data=mt.data),L[$]=Ct,z++}r.attributes=L,r.attributesNum=z,r.index=Q}function x(){let S=r.newAttributes;for(let C=0,O=S.length;C<O;C++)S[C]=0}function p(S){d(S,0)}function d(S,C){let O=r.newAttributes,Q=r.enabledAttributes,L=r.attributeDivisors;O[S]=1,Q[S]===0&&(i.enableVertexAttribArray(S),Q[S]=1),L[S]!==C&&(i.vertexAttribDivisor(S,C),L[S]=C)}function w(){let S=r.newAttributes,C=r.enabledAttributes;for(let O=0,Q=C.length;O<Q;O++)C[O]!==S[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function E(S,C,O,Q,L,U,z){z===!0?i.vertexAttribIPointer(S,C,O,L,U):i.vertexAttribPointer(S,C,O,Q,L,U)}function M(S,C,O,Q){x();let L=Q.attributes,U=O.getAttributes(),z=C.defaultAttributeValues;for(let K in U){let $=U[K];if($.location>=0){let lt=L[K];if(lt===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor)),lt!==void 0){let mt=lt.normalized,Ct=lt.itemSize,Jt=t.get(lt);if(Jt===void 0)continue;let se=Jt.buffer,Gt=Jt.type,J=Jt.bytesPerElement,_t=Gt===i.INT||Gt===i.UNSIGNED_INT||lt.gpuType===Ho;if(lt.isInterleavedBufferAttribute){let ct=lt.data,Bt=ct.stride,Lt=lt.offset;if(ct.isInstancedInterleavedBuffer){for(let Ot=0;Ot<$.locationSize;Ot++)d($.location+Ot,ct.meshPerAttribute);S.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ot=0;Ot<$.locationSize;Ot++)p($.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Ot=0;Ot<$.locationSize;Ot++)E($.location+Ot,Ct/$.locationSize,Gt,mt,Bt*J,(Lt+Ct/$.locationSize*Ot)*J,_t)}else{if(lt.isInstancedBufferAttribute){for(let ct=0;ct<$.locationSize;ct++)d($.location+ct,lt.meshPerAttribute);S.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ct=0;ct<$.locationSize;ct++)p($.location+ct);i.bindBuffer(i.ARRAY_BUFFER,se);for(let ct=0;ct<$.locationSize;ct++)E($.location+ct,Ct/$.locationSize,Gt,mt,Ct*J,Ct/$.locationSize*ct*J,_t)}}else if(z!==void 0){let mt=z[K];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv($.location,mt);break;case 3:i.vertexAttrib3fv($.location,mt);break;case 4:i.vertexAttrib4fv($.location,mt);break;default:i.vertexAttrib1fv($.location,mt)}}}}w()}function T(){P();for(let S in n){let C=n[S];for(let O in C){let Q=C[O];for(let L in Q){let U=Q[L];for(let z in U)h(U[z].object),delete U[z];delete Q[L]}}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let O in C){let Q=C[O];for(let L in Q){let U=Q[L];for(let z in U)h(U[z].object),delete U[z];delete Q[L]}}delete n[S.id]}function I(S){for(let C in n){let O=n[C];for(let Q in O){let L=O[Q];if(L[S.id]===void 0)continue;let U=L[S.id];for(let z in U)h(U[z].object),delete U[z];delete L[S.id]}}}function g(S){for(let C in n){let O=n[C],Q=S.isInstancedMesh===!0?S.id:0,L=O[Q];if(L!==void 0){for(let U in L){let z=L[U];for(let K in z)h(z[K].object),delete z[K];delete L[U]}delete O[Q],Object.keys(O).length===0&&delete n[C]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:g,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function Nm(i,t,e){let n;function s(A){n=A}function r(A,c){i.drawArrays(n,A,c),e.update(c,n,1)}function o(A,c,h){h!==0&&(i.drawArraysInstanced(n,A,c,h),e.update(c,n,h))}function a(A,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,c,0,h);let l=0;for(let f=0;f<h;f++)l+=c[f];e.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Om(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==fn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let g=I===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Ye&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==wn&&!g)}function A(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=A(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,l=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&l===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:l,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:b}}function zm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hn,a=new qt,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){let f=u.length!==0||l||n!==0||s;return s=l,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){e=h(u,l,0)},this.setState=function(u,l,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,E=w*4,M=d.clippingState||null;A.value=M,M=h(m,l,E,f);for(let T=0;T!==E;++T)M[T]=e[T];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){A.value!==e&&(A.value=e,A.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,l,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=A.value,m!==!0||p===null){let d=f+x*4,w=l.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,M=f;E!==x;++E,M+=4)o.copy(u[E]).applyMatrix4(w,a),o.normal.toArray(p,M),p[M+3]=o.constant}A.value=p,A.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var wi=4,uh=[.125,.215,.35,.446,.526,.582],Qi=20,Hm=256,wr=new vs,fh=new Zt,fc=null,dc=0,pc=0,mc=!1,Qm=new B,Sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qm}=r;fc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let A=this._allocateTargets();return A.depthBuffer=!0,this._sceneToCubeUV(t,n,s,A,a),e>0&&this._blur(A,0,0,e),this._applyPMREM(A),this._cleanup(A),A}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(fc,dc,pc),this._renderer.xr.enabled=mc,t.scissorTest=!1,Es(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gi||t.mapping===Ni?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:Rn,format:fn,colorSpace:Qs,depthBuffer:!1},s=dh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=km(r)),this._blurMaterial=Vm(r,t,e),this._ggxMaterial=Gm(r,t,e)}return s}_compileMaterial(t){let e=new Pe(new sn,t);this._renderer.compile(e,wr)}_sceneToCubeUV(t,e,n,s,r){let A=new He(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,l=u.autoClear,f=u.toneMapping;u.getClearColor(fh),u.toneMapping=_n,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pe(new hi,new li({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,d=!1,w=t.background;w?w.isColor&&(p.color.copy(w),t.background=null,d=!0):(p.color.copy(fh),d=!0);for(let E=0;E<6;E++){let M=E%3;M===0?(A.up.set(0,c[E],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x+h[E],r.y,r.z)):M===1?(A.up.set(0,0,c[E]),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y+h[E],r.z)):(A.up.set(0,c[E],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y,r.z+h[E]));let T=this._cubeSize;Es(s,M*T,E>2?T:0,T,T),u.setRenderTarget(s),d&&u.render(x,A),u.render(t,A)}u.toneMapping=f,u.autoClear=l,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gi||t.mapping===Ni;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let A=this._cubeSize;Es(e,0,0,3*A,2*A),n.setRenderTarget(e),n.render(o,wr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let A=o.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),l=0+c*1.25,f=u*l,{_lodMax:m}=this,x=this._sizeLods[n],p=3*x*(n>m-wi?n-m+wi:0),d=4*(this._cubeSize-x);A.envMap.value=t.texture,A.roughness.value=f,A.mipInt.value=m-e,Es(r,p,d,3*x,2*x),s.setRenderTarget(r),s.render(a,wr),A.envMap.value=r.texture,A.roughness.value=0,A.mipInt.value=m-n,Es(t,p,d,3*x,2*x),s.setRenderTarget(t),s.render(a,wr)}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let A=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Qt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=c;let l=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qi-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):Qi;p>Qi&&zt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Qi}`);let d=[],w=0;for(let I=0;I<Qi;++I){let g=I/x,P=Math.exp(-g*g/2);d.push(P),I===0?w+=P:I<p&&(w+=2*P)}for(let I=0;I<d.length;I++)d[I]=d[I]/w;l.envMap.value=t.texture,l.samples.value=p,l.weights.value=d,l.latitudinal.value=o==="latitudinal",a&&(l.poleAxis.value=a);let{_lodMax:E}=this;l.dTheta.value=m,l.mipInt.value=E-n;let M=this._sizeLods[s],T=3*M*(s>E-wi?s-E+wi:0),b=4*(this._cubeSize-M);Es(e,T,b,3*M,2*M),A.setRenderTarget(e),A.render(u,wr)}};function km(i){let t=[],e=[],n=[],s=i,r=i-wi+1+uh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let A=1/a;o>i-wi?A=uh[o-i+wi-1]:o===0&&(A=0),e.push(A);let c=1/(a-2),h=-c,u=1+c,l=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,p=2,d=1,w=new Float32Array(x*m*f),E=new Float32Array(p*m*f),M=new Float32Array(d*m*f);for(let b=0;b<f;b++){let I=b%3*2/3-1,g=b>2?0:-1,P=[I,g,0,I+2/3,g,0,I+2/3,g+1,0,I,g,0,I+2/3,g+1,0,I,g+1,0];w.set(P,x*m*b),E.set(l,p*m*b);let R=[b,b,b,b,b,b];M.set(R,d*m*b)}let T=new sn;T.setAttribute("position",new tn(w,x)),T.setAttribute("uv",new tn(E,p)),T.setAttribute("faceIndex",new tn(M,d)),n.push(new Pe(T,null)),s>wi&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function dh(i,t,e){let n=new nn(i,t,e);return n.texture.mapping=fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Es(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gm(i,t,e){return new on({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Hm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ba(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Vm(i,t,e){let n=new Float32Array(Qi),s=new B(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function ph(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function mh(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Ba(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ca=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Js(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:In});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=Fe),new Lo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function Xm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(l,f=!1){return l==null?null:f?o(l):r(l)}function r(l){if(l&&l.isTexture){let f=l.mapping;if(f===No||f===Oo)if(t.has(l)){let m=t.get(l).texture;return a(m,l.mapping)}else{let m=l.image;if(m&&m.height>0){let x=new Ca(m.height);return x.fromEquirectangularTexture(i,l),t.set(l,x),l.addEventListener("dispose",c),a(x.texture,l.mapping)}else return null}}return l}function o(l){if(l&&l.isTexture){let f=l.mapping,m=f===No||f===Oo,x=f===gi||f===Ni;if(m||x){let p=e.get(l),d=p!==void 0?p.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==d)return n===null&&(n=new Sa(i)),p=m?n.fromEquirectangular(l,p):n.fromCubemap(l,p),p.texture.pmremVersion=l.pmremVersion,e.set(l,p),p.texture;if(p!==void 0)return p.texture;{let w=l.image;return m&&w&&w.height>0||x&&w&&A(w)?(n===null&&(n=new Sa(i)),p=m?n.fromEquirectangular(l):n.fromCubemap(l),p.texture.pmremVersion=l.pmremVersion,e.set(l,p),l.addEventListener("dispose",h),p.texture):null}}}return l}function a(l,f){return f===No?l.mapping=gi:f===Oo&&(l.mapping=Ni),l}function A(l){let f=0,m=6;for(let x=0;x<m;x++)l[x]!==void 0&&f++;return f===m}function c(l){let f=l.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(l){let f=l.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Wm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&co("WebGLRenderer: "+n+" extension not supported."),s}}}function Ym(i,t,e,n){let s={},r=new WeakMap;function o(u){let l=u.target;l.index!==null&&t.remove(l.index);for(let m in l.attributes)t.remove(l.attributes[m]);l.removeEventListener("dispose",o),delete s[l.id];let f=r.get(l);f&&(t.remove(f),r.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function a(u,l){return s[l.id]===!0||(l.addEventListener("dispose",o),s[l.id]=!0,e.memory.geometries++),l}function A(u){let l=u.attributes;for(let f in l)t.update(l[f],i.ARRAY_BUFFER)}function c(u){let l=[],f=u.index,m=u.attributes.position,x=0;if(m===void 0)return;if(f!==null){let w=f.array;x=f.version;for(let E=0,M=w.length;E<M;E+=3){let T=w[E+0],b=w[E+1],I=w[E+2];l.push(T,b,b,I,I,T)}}else{let w=m.array;x=m.version;for(let E=0,M=w.length/3-1;E<M;E+=3){let T=E+0,b=E+1,I=E+2;l.push(T,b,b,I,I,T)}}let p=new(m.count>=65535?Ys:Ws)(l,1);p.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let l=r.get(u);if(l){let f=u.index;f!==null&&l.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:A,getWireframeAttribute:h}}function Jm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function A(u,l){i.drawElements(n,l,r,u*o),e.update(l,n,1)}function c(u,l,f){f!==0&&(i.drawElementsInstanced(n,l,r,u*o,f),e.update(l,n,f))}function h(u,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=l[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=c,this.renderMultiDraw=h}function jm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qm(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,A){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,l=n.get(a);if(l===void 0||l.count!==u){let P=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",P)};l!==void 0&&l.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let M=a.attributes.position.count*E,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*T*4*u),I=new Vs(b,M,T,u);I.type=wn,I.needsUpdate=!0;let g=E*4;for(let R=0;R<u;R++){let S=p[R],C=d[R],O=w[R],Q=M*T*4*R;for(let L=0;L<S.count;L++){let U=L*g;f===!0&&(s.fromBufferAttribute(S,L),b[Q+U+0]=s.x,b[Q+U+1]=s.y,b[Q+U+2]=s.z,b[Q+U+3]=0),m===!0&&(s.fromBufferAttribute(C,L),b[Q+U+4]=s.x,b[Q+U+5]=s.y,b[Q+U+6]=s.z,b[Q+U+7]=0),x===!0&&(s.fromBufferAttribute(O,L),b[Q+U+8]=s.x,b[Q+U+9]=s.y,b[Q+U+10]=s.z,b[Q+U+11]=O.itemSize===4?s.w:1)}}l={count:u,texture:I,size:new At(M,T)},n.set(a,l),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;A.getUniforms().setValue(i,"morphTargetBaseInfluence",m),A.getUniforms().setValue(i,"morphTargetInfluences",c)}A.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),A.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function Km(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,l=t.get(c,u);if(r.get(l)!==h&&(t.update(l),r.set(l,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",A)===!1&&c.addEventListener("dispose",A),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return l}function a(){r=new WeakMap}function A(c){let h=c.target;h.removeEventListener("dispose",A),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Zm={[zA]:"LINEAR_TONE_MAPPING",[HA]:"REINHARD_TONE_MAPPING",[QA]:"CINEON_TONE_MAPPING",[kA]:"ACES_FILMIC_TONE_MAPPING",[VA]:"AGX_TONE_MAPPING",[XA]:"NEUTRAL_TONE_MAPPING",[GA]:"CUSTOM_TONE_MAPPING"};function $m(i,t,e,n,s){let r=new nn(t,e,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new Xn(t,e):void 0}),o=new nn(t,e,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),a=new sn;a.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let A=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Pe(a,A),h=new vs(-1,1,1,-1,0,1),u=null,l=null,f=!1,m,x=null,p=[],d=!1;this.setSize=function(w,E){r.setSize(w,E),o.setSize(w,E);for(let M=0;M<p.length;M++){let T=p[M];T.setSize&&T.setSize(w,E)}},this.setEffects=function(w){p=w,d=p.length>0&&p[0].isRenderPass===!0;let E=r.width,M=r.height;for(let T=0;T<p.length;T++){let b=p[T];b.setSize&&b.setSize(E,M)}},this.begin=function(w,E){if(f||w.toneMapping===_n&&p.length===0)return!1;if(x=E,E!==null){let M=E.width,T=E.height;(r.width!==M||r.height!==T)&&this.setSize(M,T)}return d===!1&&w.setRenderTarget(r),m=w.toneMapping,w.toneMapping=_n,!0},this.hasRenderPass=function(){return d},this.end=function(w,E){w.toneMapping=m,f=!0;let M=r,T=o;for(let b=0;b<p.length;b++){let I=p[b];if(I.enabled!==!1&&(I.render(w,T,M,E),I.needsSwap!==!1)){let g=M;M=T,T=g}}if(u!==w.outputColorSpace||l!==w.toneMapping){u=w.outputColorSpace,l=w.toneMapping,A.defines={},ae.getTransfer(u)===he&&(A.defines.SRGB_TRANSFER="");let b=Zm[l];b&&(A.defines[b]=""),A.needsUpdate=!0}A.uniforms.tDiffuse.value=M.texture,w.setRenderTarget(x),w.render(c,h),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),o.dispose(),a.dispose(),A.dispose()}}var Uh=new We,_c=new Xn(1,1),Nh=new Vs,Oh=new uo,zh=new Js,gh=[],vh=[],_h=new Float32Array(16),xh=new Float32Array(9),wh=new Float32Array(4);function Ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gh[s];if(r===void 0&&(r=new Float32Array(s),gh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Da(i,t){let e=vh[t];e===void 0&&(e=new Int32Array(t),vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Be(e,n))return;wh.set(n),i.uniformMatrix2fv(this.addr,!1,wh),De(e,n)}}function rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Be(e,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),De(e,n)}}function og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Be(e,n))return;_h.set(n),i.uniformMatrix4fv(this.addr,!1,_h),De(e,n)}}function ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_c.compareFunction=e.isReversedDepthBuffer()?Ea:Ma,r=_c):r=Uh,e.setTexture2D(t||r,s)}function mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Oh,s)}function gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zh,s)}function vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nh,s)}function _g(i){switch(i){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return Ag;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return hg;case 36294:return ug;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return vg}}function xg(i,t){i.uniform1fv(this.addr,t)}function wg(i,t){let e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function yg(i,t){let e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function Mg(i,t){let e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function Eg(i,t){let e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bg(i,t){let e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pg(i,t){let e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sg(i,t){i.uniform1iv(this.addr,t)}function Cg(i,t){i.uniform2iv(this.addr,t)}function Tg(i,t){i.uniform3iv(this.addr,t)}function Bg(i,t){i.uniform4iv(this.addr,t)}function Dg(i,t){i.uniform1uiv(this.addr,t)}function Ig(i,t){i.uniform2uiv(this.addr,t)}function Rg(i,t){i.uniform3uiv(this.addr,t)}function Lg(i,t){i.uniform4uiv(this.addr,t)}function Fg(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=_c:o=Uh;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ug(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Oh,r[o])}function Ng(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zh,r[o])}function Og(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nh,r[o])}function zg(i){switch(i){case 5126:return xg;case 35664:return wg;case 35665:return yg;case 35666:return Mg;case 35674:return Eg;case 35675:return bg;case 35676:return Pg;case 5124:case 35670:return Sg;case 35667:case 35671:return Cg;case 35668:case 35672:return Tg;case 35669:case 35673:return Bg;case 5125:return Dg;case 36294:return Ig;case 36295:return Rg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Og}}var xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}},wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}},yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function yh(i,t){i.seq.push(t),i.map[t.id]=t}function Hg(i,t,e){let n=i.name,s=n.length;for(gc.lastIndex=0;;){let r=gc.exec(n),o=gc.lastIndex,a=r[1],A=r[2]==="]",c=r[3];if(A&&(a=a|0),c===void 0||c==="["&&o+2===s){yh(e,c===void 0?new xc(a,i,t):new wc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new yc(a),yh(e,u)),e=u}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),A=t.getUniformLocation(e,a.name);Hg(a,A,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(t,A.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Mh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qg=37297,kg=0;function Gg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Eh=new qt;function Vg(i){ae._getMatrix(Eh,ae.workingColorSpace,i);let t=`mat3( ${Eh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case ks:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Gg(i.getShaderSource(t),a)}else return r}function Xg(i,t){let e=Vg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Wg={[zA]:"Linear",[HA]:"Reinhard",[QA]:"Cineon",[kA]:"ACESFilmic",[VA]:"AgX",[XA]:"Neutral",[GA]:"Custom"};function Yg(i,t){let e=Wg[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pa=new B;function Jg(){ae.getLuminanceCoefficients(Pa);let i=Pa.x.toFixed(4),t=Pa.y.toFixed(4),e=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function qg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Mr(i){return i!==""}function Ph(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(Zg,t0)}var $g=new Map;function t0(i,t){let e=ee[t];if(e===void 0){let n=$g.get(t);if(n!==void 0)e=ee[n],zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mc(e)}var e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(i){return i.replace(e0,n0)}function n0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Th(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var i0={[Ui]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function s0(i){return i0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r0={[gi]:"ENVMAP_TYPE_CUBE",[Ni]:"ENVMAP_TYPE_CUBE",[fr]:"ENVMAP_TYPE_CUBE_UV"};function o0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":r0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var a0={[Ni]:"ENVMAP_MODE_REFRACTION"};function A0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c0={[OA]:"ENVMAP_BLENDING_MULTIPLY",[Vl]:"ENVMAP_BLENDING_MIX",[Xl]:"ENVMAP_BLENDING_ADD"};function l0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c0[i.combine]||"ENVMAP_BLENDING_NONE"}function h0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function u0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,A=s0(e),c=o0(e),h=A0(e),u=l0(e),l=h0(e),f=jg(e),m=qg(r),x=s.createProgram(),p,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Mr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Mr).join(`
`),d.length>0&&(d+=`
`)):(p=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),d=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?ee.tonemapping_pars_fragment:"",e.toneMapping!==_n?Yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),Jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),o=Mc(o),o=Ph(o,e),o=Sh(o,e),a=Mc(a),a=Ph(a,e),a=Sh(a,e),o=Ch(o),a=Ch(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=w+p+o,M=w+d+a,T=Mh(s,s.VERTEX_SHADER,E),b=Mh(s,s.FRAGMENT_SHADER,M);s.attachShader(x,T),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(S){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(T)||"",Q=s.getShaderInfoLog(b)||"",L=C.trim(),U=O.trim(),z=Q.trim(),K=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,b);else{let lt=bh(s,T,"vertex"),mt=bh(s,b,"fragment");Qt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+L+`
`+lt+`
`+mt)}else L!==""?zt("WebGLProgram: Program Info Log:",L):(U===""||z==="")&&($=!1);$&&(S.diagnostics={runnable:K,programLog:L,vertexShader:{log:U,prefix:p},fragmentShader:{log:z,prefix:d}})}s.deleteShader(T),s.deleteShader(b),g=new bs(s,x),P=Kg(s,x)}let g;this.getUniforms=function(){return g===void 0&&I(this),g};let P;this.getAttributes=function(){return P===void 0&&I(this),P};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,Qg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}var f0=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bc(t),e.set(t,n)),n}},bc=class{constructor(t){this.id=f0++,this.code=t,this.usedTimes=0}};function d0(i){return i===xi||i===_r||i===xr}function p0(i,t,e,n,s,r){let o=new hs,a=new Ec,A=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,l=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return A.add(g),g===0?"uv":`uv${g}`}function x(g,P,R,S,C,O){let Q=S.fog,L=C.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?S.environment:null,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,K=t.get(g.envMap||U,z),$=K&&K.mapping===fr?K.image.height:null,lt=f[g.type];g.precision!==null&&(l=n.getMaxPrecision(g.precision),l!==g.precision&&zt("WebGLProgram.getParameters:",g.precision,"not supported, using",l,"instead."));let mt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Ct=mt!==void 0?mt.length:0,Jt=0;L.morphAttributes.position!==void 0&&(Jt=1),L.morphAttributes.normal!==void 0&&(Jt=2),L.morphAttributes.color!==void 0&&(Jt=3);let se,Gt,J,_t;if(lt){let Yt=Fn[lt];se=Yt.vertexShader,Gt=Yt.fragmentShader}else se=g.vertexShader,Gt=g.fragmentShader,a.update(g),J=a.getVertexShaderID(g),_t=a.getFragmentShaderID(g);let ct=i.getRenderTarget(),Bt=i.state.buffers.depth.getReversed(),Lt=C.isInstancedMesh===!0,Ot=C.isBatchedMesh===!0,re=!!g.map,Ut=!!g.matcap,Z=!!K,rt=!!g.aoMap,tt=!!g.lightMap,xt=!!g.bumpMap,ft=!!g.normalMap,Ht=!!g.displacementMap,D=!!g.emissiveMap,Xt=!!g.metalnessMap,Tt=!!g.roughnessMap,Vt=g.anisotropy>0,at=g.clearcoat>0,Ae=g.dispersion>0,y=g.iridescence>0,v=g.sheen>0,H=g.transmission>0,j=Vt&&!!g.anisotropyMap,et=at&&!!g.clearcoatMap,ht=at&&!!g.clearcoatNormalMap,ot=at&&!!g.clearcoatRoughnessMap,W=y&&!!g.iridescenceMap,q=y&&!!g.iridescenceThicknessMap,yt=v&&!!g.sheenColorMap,Mt=v&&!!g.sheenRoughnessMap,pt=!!g.specularMap,st=!!g.specularColorMap,Wt=!!g.specularIntensityMap,jt=H&&!!g.transmissionMap,oe=H&&!!g.thicknessMap,F=!!g.gradientMap,ut=!!g.alphaMap,Y=g.alphaTest>0,Et=!!g.alphaHash,dt=!!g.extensions,nt=_n;g.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Dt={shaderID:lt,shaderType:g.type,shaderName:g.name,vertexShader:se,fragmentShader:Gt,defines:g.defines,customVertexShaderID:J,customFragmentShaderID:_t,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:l,batching:Ot,batchingColor:Ot&&C._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&C.instanceColor!==null,instancingMorph:Lt&&C.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:re,matcap:Ut,envMap:Z,envMapMode:Z&&K.mapping,envMapCubeUVHeight:$,aoMap:rt,lightMap:tt,bumpMap:xt,normalMap:ft,displacementMap:Ht,emissiveMap:D,normalMapObjectSpace:ft&&g.normalMapType===Jl,normalMapTangentSpace:ft&&g.normalMapType===ya,packedNormalMap:ft&&g.normalMapType===ya&&d0(g.normalMap.format),metalnessMap:Xt,roughnessMap:Tt,anisotropy:Vt,anisotropyMap:j,clearcoat:at,clearcoatMap:et,clearcoatNormalMap:ht,clearcoatRoughnessMap:ot,dispersion:Ae,iridescence:y,iridescenceMap:W,iridescenceThicknessMap:q,sheen:v,sheenColorMap:yt,sheenRoughnessMap:Mt,specularMap:pt,specularColorMap:st,specularIntensityMap:Wt,transmission:H,transmissionMap:jt,thicknessMap:oe,gradientMap:F,opaque:g.transparent===!1&&g.blending===Bi&&g.alphaToCoverage===!1,alphaMap:ut,alphaTest:Y,alphaHash:Et,combine:g.combine,mapUv:re&&m(g.map.channel),aoMapUv:rt&&m(g.aoMap.channel),lightMapUv:tt&&m(g.lightMap.channel),bumpMapUv:xt&&m(g.bumpMap.channel),normalMapUv:ft&&m(g.normalMap.channel),displacementMapUv:Ht&&m(g.displacementMap.channel),emissiveMapUv:D&&m(g.emissiveMap.channel),metalnessMapUv:Xt&&m(g.metalnessMap.channel),roughnessMapUv:Tt&&m(g.roughnessMap.channel),anisotropyMapUv:j&&m(g.anisotropyMap.channel),clearcoatMapUv:et&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:ht&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&m(g.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:q&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&m(g.sheenRoughnessMap.channel),specularMapUv:pt&&m(g.specularMap.channel),specularColorMapUv:st&&m(g.specularColorMap.channel),specularIntensityMapUv:Wt&&m(g.specularIntensityMap.channel),transmissionMapUv:jt&&m(g.transmissionMap.channel),thicknessMapUv:oe&&m(g.thicknessMap.channel),alphaMapUv:ut&&m(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ft||Vt),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(re||ut),fog:!!Q,useFog:g.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&ft===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Bt,skinning:C.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Jt,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:re&&g.map.isVideoTexture===!0&&ae.getTransfer(g.map.colorSpace)===he,decodeVideoTextureEmissive:D&&g.emissiveMap.isVideoTexture===!0&&ae.getTransfer(g.emissiveMap.colorSpace)===he,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Dn,flipSided:g.side===Ve,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:dt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&g.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Dt.vertexUv1s=A.has(1),Dt.vertexUv2s=A.has(2),Dt.vertexUv3s=A.has(3),A.clear(),Dt}function p(g){let P=[];if(g.shaderID?P.push(g.shaderID):(P.push(g.customVertexShaderID),P.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)P.push(R),P.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(d(P,g),w(P,g),P.push(i.outputColorSpace)),P.push(g.customProgramCacheKey),P.join()}function d(g,P){g.push(P.precision),g.push(P.outputColorSpace),g.push(P.envMapMode),g.push(P.envMapCubeUVHeight),g.push(P.mapUv),g.push(P.alphaMapUv),g.push(P.lightMapUv),g.push(P.aoMapUv),g.push(P.bumpMapUv),g.push(P.normalMapUv),g.push(P.displacementMapUv),g.push(P.emissiveMapUv),g.push(P.metalnessMapUv),g.push(P.roughnessMapUv),g.push(P.anisotropyMapUv),g.push(P.clearcoatMapUv),g.push(P.clearcoatNormalMapUv),g.push(P.clearcoatRoughnessMapUv),g.push(P.iridescenceMapUv),g.push(P.iridescenceThicknessMapUv),g.push(P.sheenColorMapUv),g.push(P.sheenRoughnessMapUv),g.push(P.specularMapUv),g.push(P.specularColorMapUv),g.push(P.specularIntensityMapUv),g.push(P.transmissionMapUv),g.push(P.thicknessMapUv),g.push(P.combine),g.push(P.fogExp2),g.push(P.sizeAttenuation),g.push(P.morphTargetsCount),g.push(P.morphAttributeCount),g.push(P.numDirLights),g.push(P.numPointLights),g.push(P.numSpotLights),g.push(P.numSpotLightMaps),g.push(P.numHemiLights),g.push(P.numRectAreaLights),g.push(P.numDirLightShadows),g.push(P.numPointLightShadows),g.push(P.numSpotLightShadows),g.push(P.numSpotLightShadowsWithMaps),g.push(P.numLightProbes),g.push(P.shadowMapType),g.push(P.toneMapping),g.push(P.numClippingPlanes),g.push(P.numClipIntersection),g.push(P.depthPacking)}function w(g,P){o.disableAll(),P.instancing&&o.enable(0),P.instancingColor&&o.enable(1),P.instancingMorph&&o.enable(2),P.matcap&&o.enable(3),P.envMap&&o.enable(4),P.normalMapObjectSpace&&o.enable(5),P.normalMapTangentSpace&&o.enable(6),P.clearcoat&&o.enable(7),P.iridescence&&o.enable(8),P.alphaTest&&o.enable(9),P.vertexColors&&o.enable(10),P.vertexAlphas&&o.enable(11),P.vertexUv1s&&o.enable(12),P.vertexUv2s&&o.enable(13),P.vertexUv3s&&o.enable(14),P.vertexTangents&&o.enable(15),P.anisotropy&&o.enable(16),P.alphaHash&&o.enable(17),P.batching&&o.enable(18),P.dispersion&&o.enable(19),P.batchingColor&&o.enable(20),P.gradientMap&&o.enable(21),P.packedNormalMap&&o.enable(22),P.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),P.fog&&o.enable(0),P.useFog&&o.enable(1),P.flatShading&&o.enable(2),P.logarithmicDepthBuffer&&o.enable(3),P.reversedDepthBuffer&&o.enable(4),P.skinning&&o.enable(5),P.morphTargets&&o.enable(6),P.morphNormals&&o.enable(7),P.morphColors&&o.enable(8),P.premultipliedAlpha&&o.enable(9),P.shadowMapEnabled&&o.enable(10),P.doubleSided&&o.enable(11),P.flipSided&&o.enable(12),P.useDepthPacking&&o.enable(13),P.dithering&&o.enable(14),P.transmission&&o.enable(15),P.sheen&&o.enable(16),P.opaque&&o.enable(17),P.pointsUvs&&o.enable(18),P.decodeVideoTexture&&o.enable(19),P.decodeVideoTextureEmissive&&o.enable(20),P.alphaToCoverage&&o.enable(21),P.numLightProbeGrids>0&&o.enable(22),g.push(o.mask)}function E(g){let P=f[g.type],R;if(P){let S=Fn[P];R=lh.clone(S.uniforms)}else R=g.uniforms;return R}function M(g,P){let R=h.get(P);return R!==void 0?++R.usedTimes:(R=new u0(i,P,g,s),c.push(R),h.set(P,R)),R}function T(g){if(--g.usedTimes===0){let P=c.indexOf(g);c[P]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function I(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:E,acquireProgram:M,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:I}}function m0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(l){let f=0;return l.isInstancedMesh&&(f+=2),l.isSkinnedMesh&&(f+=1),f}function a(l,f,m,x,p,d){let w=i[t];return w===void 0?(w={id:l.id,object:l,geometry:f,material:m,materialVariant:o(l),groupOrder:x,renderOrder:l.renderOrder,z:p,group:d},i[t]=w):(w.id=l.id,w.object=l,w.geometry=f,w.material=m,w.materialVariant=o(l),w.groupOrder=x,w.renderOrder=l.renderOrder,w.z=p,w.group=d),t++,w}function A(l,f,m,x,p,d){let w=a(l,f,m,x,p,d);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(l,f,m,x,p,d){let w=a(l,f,m,x,p,d);m.transmission>0?n.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function h(l,f){e.length>1&&e.sort(l||g0),n.length>1&&n.sort(f||Bh),s.length>1&&s.sort(f||Bh)}function u(){for(let l=t,f=i.length;l<f;l++){let m=i[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:A,unshift:c,finish:u,sort:h}}function v0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Dh,i.set(n,[o])):s>=r.length?(o=new Dh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function _0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Zt};break;case"SpotLight":e={position:new B,direction:new B,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function x0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w0=0;function y0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M0(i){let t=new _0,e=x0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new _e,o=new _e;function a(c){let h=0,u=0,l=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,m=0,x=0,p=0,d=0,w=0,E=0,M=0,T=0,b=0,I=0;c.sort(y0);for(let P=0,R=c.length;P<R;P++){let S=c[P],C=S.color,O=S.intensity,Q=S.distance,L=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===xi?L=S.shadow.map.texture:L=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=C.r*O,u+=C.g*O,l+=C.b*O;else if(S.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(S.sh.coefficients[U],O);I++}else if(S.isDirectionalLight){let U=t.get(S);if(U.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let z=S.shadow,K=e.get(S);K.shadowIntensity=z.intensity,K.shadowBias=z.bias,K.shadowNormalBias=z.normalBias,K.shadowRadius=z.radius,K.shadowMapSize=z.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=L,n.directionalShadowMatrix[f]=S.shadow.matrix,w++}n.directional[f]=U,f++}else if(S.isSpotLight){let U=t.get(S);U.position.setFromMatrixPosition(S.matrixWorld),U.color.copy(C).multiplyScalar(O),U.distance=Q,U.coneCos=Math.cos(S.angle),U.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),U.decay=S.decay,n.spot[x]=U;let z=S.shadow;if(S.map&&(n.spotLightMap[T]=S.map,T++,z.updateMatrices(S),S.castShadow&&b++),n.spotLightMatrix[x]=z.matrix,S.castShadow){let K=e.get(S);K.shadowIntensity=z.intensity,K.shadowBias=z.bias,K.shadowNormalBias=z.normalBias,K.shadowRadius=z.radius,K.shadowMapSize=z.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=L,M++}x++}else if(S.isRectAreaLight){let U=t.get(S);U.color.copy(C).multiplyScalar(O),U.halfWidth.set(S.width*.5,0,0),U.halfHeight.set(0,S.height*.5,0),n.rectArea[p]=U,p++}else if(S.isPointLight){let U=t.get(S);if(U.color.copy(S.color).multiplyScalar(S.intensity),U.distance=S.distance,U.decay=S.decay,S.castShadow){let z=S.shadow,K=e.get(S);K.shadowIntensity=z.intensity,K.shadowBias=z.bias,K.shadowNormalBias=z.normalBias,K.shadowRadius=z.radius,K.shadowMapSize=z.mapSize,K.shadowCameraNear=z.camera.near,K.shadowCameraFar=z.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=S.shadow.matrix,E++}n.point[m]=U,m++}else if(S.isHemisphereLight){let U=t.get(S);U.skyColor.copy(S.color).multiplyScalar(O),U.groundColor.copy(S.groundColor).multiplyScalar(O),n.hemi[d]=U,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=l;let g=n.hash;(g.directionalLength!==f||g.pointLength!==m||g.spotLength!==x||g.rectAreaLength!==p||g.hemiLength!==d||g.numDirectionalShadows!==w||g.numPointShadows!==E||g.numSpotShadows!==M||g.numSpotMaps!==T||g.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=I,g.directionalLength=f,g.pointLength=m,g.spotLength=x,g.rectAreaLength=p,g.hemiLength=d,g.numDirectionalShadows=w,g.numPointShadows=E,g.numSpotShadows=M,g.numSpotMaps=T,g.numLightProbes=I,n.version=w0++)}function A(c,h){let u=0,l=0,f=0,m=0,x=0,p=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let E=c[d];if(E.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(E.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(E.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(E.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(E.isPointLight){let M=n.point[l];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),l++}else if(E.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),x++}}}return{setup:a,setupView:A,state:n}}function Ih(i){let t=new M0(i),e=[],n=[],s=[];function r(l){u.camera=l,e.length=0,n.length=0,s.length=0}function o(l){e.push(l)}function a(l){n.push(l)}function A(l){s.push(l)}function c(){t.setup(e)}function h(l){t.setupView(e,l)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:A}}function E0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ih(i),t.set(s,[a])):r>=o.length?(a=new Ih(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,S0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],C0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Rh=new _e,yr=new B,vc=new B;function T0(i,t,e){let n=new fs,s=new At,r=new At,o=new ye,a=new yo,A=new Mo,c={},h=e.maxTextureSize,u={[kn]:Ve,[Ve]:kn,[Dn]:Dn},l=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:b0,fragmentShader:P0}),f=l.clone();f.defines.HORIZONTAL_PASS=1;let m=new sn;m.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(m,l),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ui;let d=this.type;this.render=function(b,I,g){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===bl&&(zt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ui);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),C=i.state;C.setBlending(In),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let O=d!==this.type;O&&I.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(L=>L.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,L=b.length;Q<L;Q++){let U=b[Q],z=U.shadow;if(z===void 0){zt("WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();s.multiply(K),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,z.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ws){if(U.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new nn(s.x,s.y,{format:xi,type:Rn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),z.map.texture.name=U.name+".shadowMap",z.map.depthTexture=new Xn(s.x,s.y,wn),z.map.depthTexture.name=U.name+".shadowMapDepth",z.map.depthTexture.format=Bn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Le,z.map.depthTexture.magFilter=Le}else U.isPointLight?(z.map=new Ca(s.x),z.map.depthTexture=new po(s.x,xn)):(z.map=new nn(s.x,s.y),z.map.depthTexture=new Xn(s.x,s.y,xn)),z.map.depthTexture.name=U.name+".shadowMap",z.map.depthTexture.format=Bn,this.type===Ui?(z.map.depthTexture.compareFunction=$?Ea:Ma,z.map.depthTexture.minFilter=Fe,z.map.depthTexture.magFilter=Fe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Le,z.map.depthTexture.magFilter=Le);z.camera.updateProjectionMatrix()}let lt=z.map.isWebGLCubeRenderTarget?6:1;for(let mt=0;mt<lt;mt++){if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(z.map),i.clear());let Ct=z.getViewport(mt);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),C.viewport(o)}if(U.isPointLight){let Ct=z.camera,Jt=z.matrix,se=U.distance||Ct.far;se!==Ct.far&&(Ct.far=se,Ct.updateProjectionMatrix()),yr.setFromMatrixPosition(U.matrixWorld),Ct.position.copy(yr),vc.copy(Ct.position),vc.add(S0[mt]),Ct.up.copy(C0[mt]),Ct.lookAt(vc),Ct.updateMatrixWorld(),Jt.makeTranslation(-yr.x,-yr.y,-yr.z),Rh.multiplyMatrices(Ct.projectionMatrix,Ct.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Rh,Ct.coordinateSystem,Ct.reversedDepth)}else z.updateMatrices(U);n=z.getFrustum(),M(I,g,z.camera,U,this.type)}z.isPointLightShadow!==!0&&this.type===ws&&w(z,g),z.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,S)};function w(b,I){let g=t.update(x);l.defines.VSM_SAMPLES!==b.blurSamples&&(l.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,l.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new nn(s.x,s.y,{format:xi,type:Rn})),l.uniforms.shadow_pass.value=b.map.depthTexture,l.uniforms.resolution.value=b.mapSize,l.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(I,null,g,l,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(I,null,g,f,x,null)}function E(b,I,g,P){let R=null,S=g.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(S!==void 0)R=S;else if(R=g.isPointLight===!0?A:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let C=R.uuid,O=I.uuid,Q=c[C];Q===void 0&&(Q={},c[C]=Q);let L=Q[O];L===void 0&&(L=R.clone(),Q[O]=L,I.addEventListener("dispose",T)),R=L}if(R.visible=I.visible,R.wireframe=I.wireframe,P===ws?R.side=I.shadowSide!==null?I.shadowSide:I.side:R.side=I.shadowSide!==null?I.shadowSide:u[I.side],R.alphaMap=I.alphaMap,R.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,R.map=I.map,R.clipShadows=I.clipShadows,R.clippingPlanes=I.clippingPlanes,R.clipIntersection=I.clipIntersection,R.displacementMap=I.displacementMap,R.displacementScale=I.displacementScale,R.displacementBias=I.displacementBias,R.wireframeLinewidth=I.wireframeLinewidth,R.linewidth=I.linewidth,g.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let C=i.properties.get(R);C.light=g}return R}function M(b,I,g,P,R){if(b.visible===!1)return;if(b.layers.test(I.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===ws)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,b.matrixWorld);let O=t.update(b),Q=b.material;if(Array.isArray(Q)){let L=O.groups;for(let U=0,z=L.length;U<z;U++){let K=L[U],$=Q[K.materialIndex];if($&&$.visible){let lt=E(b,$,P,R);b.onBeforeShadow(i,b,I,g,O,lt,K),i.renderBufferDirect(g,null,O,lt,b,K),b.onAfterShadow(i,b,I,g,O,lt,K)}}}else if(Q.visible){let L=E(b,Q,P,R);b.onBeforeShadow(i,b,I,g,O,L,null),i.renderBufferDirect(g,null,O,L,b,null),b.onAfterShadow(i,b,I,g,O,L,null)}}let C=b.children;for(let O=0,Q=C.length;O<Q;O++)M(C[O],I,g,P,R)}function T(b){b.target.removeEventListener("dispose",T);for(let g in c){let P=c[g],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function B0(i,t){function e(){let F=!1,ut=new ye,Y=null,Et=new ye(0,0,0,0);return{setMask:function(dt){Y!==dt&&!F&&(i.colorMask(dt,dt,dt,dt),Y=dt)},setLocked:function(dt){F=dt},setClear:function(dt,nt,Dt,Yt,ge){ge===!0&&(dt*=Yt,nt*=Yt,Dt*=Yt),ut.set(dt,nt,Dt,Yt),Et.equals(ut)===!1&&(i.clearColor(dt,nt,Dt,Yt),Et.copy(ut))},reset:function(){F=!1,Y=null,Et.set(-1,0,0,0)}}}function n(){let F=!1,ut=!1,Y=null,Et=null,dt=null;return{setReversed:function(nt){if(ut!==nt){let Dt=t.get("EXT_clip_control");nt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ut=nt;let Yt=dt;dt=null,this.setClear(Yt)}},getReversed:function(){return ut},setTest:function(nt){nt?ct(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(nt){Y!==nt&&!F&&(i.depthMask(nt),Y=nt)},setFunc:function(nt){if(ut&&(nt=sh[nt]),Et!==nt){switch(nt){case $r:i.depthFunc(i.NEVER);break;case to:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case Di:i.depthFunc(i.LEQUAL);break;case no:i.depthFunc(i.EQUAL);break;case io:i.depthFunc(i.GEQUAL);break;case so:i.depthFunc(i.GREATER);break;case ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=nt}},setLocked:function(nt){F=nt},setClear:function(nt){dt!==nt&&(dt=nt,ut&&(nt=1-nt),i.clearDepth(nt))},reset:function(){F=!1,Y=null,Et=null,dt=null,ut=!1}}}function s(){let F=!1,ut=null,Y=null,Et=null,dt=null,nt=null,Dt=null,Yt=null,ge=null;return{setTest:function(le){F||(le?ct(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(le){ut!==le&&!F&&(i.stencilMask(le),ut=le)},setFunc:function(le,An,je){(Y!==le||Et!==An||dt!==je)&&(i.stencilFunc(le,An,je),Y=le,Et=An,dt=je)},setOp:function(le,An,je){(nt!==le||Dt!==An||Yt!==je)&&(i.stencilOp(le,An,je),nt=le,Dt=An,Yt=je)},setLocked:function(le){F=le},setClear:function(le){ge!==le&&(i.clearStencil(le),ge=le)},reset:function(){F=!1,ut=null,Y=null,Et=null,dt=null,nt=null,Dt=null,Yt=null,ge=null}}}let r=new e,o=new n,a=new s,A=new WeakMap,c=new WeakMap,h={},u={},l={},f=new WeakMap,m=[],x=null,p=!1,d=null,w=null,E=null,M=null,T=null,b=null,I=null,g=new Zt(0,0,0),P=0,R=!1,S=null,C=null,O=null,Q=null,L=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec($)[1]),z=K>=1):$.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=K>=2);let lt=null,mt={},Ct=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),se=new ye().fromArray(Ct),Gt=new ye().fromArray(Jt);function J(F,ut,Y,Et){let dt=new Uint8Array(4),nt=i.createTexture();i.bindTexture(F,nt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<Y;Dt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(ut+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return nt}let _t={};_t[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Di),xt(!1),ft(LA),ct(i.CULL_FACE),rt(In);function ct(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Bt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Lt(F,ut){return l[F]!==ut?(i.bindFramebuffer(F,ut),l[F]=ut,F===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=ut),F===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Ot(F,ut){let Y=m,Et=!1;if(F){Y=f.get(ut),Y===void 0&&(Y=[],f.set(ut,Y));let dt=F.textures;if(Y.length!==dt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,Dt=dt.length;nt<Dt;nt++)Y[nt]=i.COLOR_ATTACHMENT0+nt;Y.length=dt.length,Et=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Et=!0);Et&&i.drawBuffers(Y)}function re(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let Ut={[Ai]:i.FUNC_ADD,[Sl]:i.FUNC_SUBTRACT,[Cl]:i.FUNC_REVERSE_SUBTRACT};Ut[Tl]=i.MIN,Ut[Bl]=i.MAX;let Z={[Dl]:i.ZERO,[Il]:i.ONE,[Rl]:i.SRC_COLOR,[Kr]:i.SRC_ALPHA,[zl]:i.SRC_ALPHA_SATURATE,[Nl]:i.DST_COLOR,[Fl]:i.DST_ALPHA,[Ll]:i.ONE_MINUS_SRC_COLOR,[Zr]:i.ONE_MINUS_SRC_ALPHA,[Ol]:i.ONE_MINUS_DST_COLOR,[Ul]:i.ONE_MINUS_DST_ALPHA,[Hl]:i.CONSTANT_COLOR,[Ql]:i.ONE_MINUS_CONSTANT_COLOR,[kl]:i.CONSTANT_ALPHA,[Gl]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(F,ut,Y,Et,dt,nt,Dt,Yt,ge,le){if(F===In){p===!0&&(Bt(i.BLEND),p=!1);return}if(p===!1&&(ct(i.BLEND),p=!0),F!==Pl){if(F!==d||le!==R){if((w!==Ai||T!==Ai)&&(i.blendEquation(i.FUNC_ADD),w=Ai,T=Ai),le)switch(F){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case FA:i.blendFunc(i.ONE,i.ONE);break;case UA:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case NA:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",F);break}else switch(F){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case FA:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case UA:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case NA:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",F);break}E=null,M=null,b=null,I=null,g.set(0,0,0),P=0,d=F,R=le}return}dt=dt||ut,nt=nt||Y,Dt=Dt||Et,(ut!==w||dt!==T)&&(i.blendEquationSeparate(Ut[ut],Ut[dt]),w=ut,T=dt),(Y!==E||Et!==M||nt!==b||Dt!==I)&&(i.blendFuncSeparate(Z[Y],Z[Et],Z[nt],Z[Dt]),E=Y,M=Et,b=nt,I=Dt),(Yt.equals(g)===!1||ge!==P)&&(i.blendColor(Yt.r,Yt.g,Yt.b,ge),g.copy(Yt),P=ge),d=F,R=!1}function tt(F,ut){F.side===Dn?Bt(i.CULL_FACE):ct(i.CULL_FACE);let Y=F.side===Ve;ut&&(Y=!Y),xt(Y),F.blending===Bi&&F.transparent===!1?rt(In):rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Et=F.stencilWrite;a.setTest(Et),Et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),D(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function ft(F){F!==Ml?(ct(i.CULL_FACE),F!==C&&(F===LA?i.cullFace(i.BACK):F===El?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),C=F}function Ht(F){F!==O&&(z&&i.lineWidth(F),O=F)}function D(F,ut,Y){F?(ct(i.POLYGON_OFFSET_FILL),(Q!==ut||L!==Y)&&(Q=ut,L=Y,o.getReversed()&&(ut=-ut),i.polygonOffset(ut,Y))):Bt(i.POLYGON_OFFSET_FILL)}function Xt(F){F?ct(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function Tt(F){F===void 0&&(F=i.TEXTURE0+U-1),lt!==F&&(i.activeTexture(F),lt=F)}function Vt(F,ut,Y){Y===void 0&&(lt===null?Y=i.TEXTURE0+U-1:Y=lt);let Et=mt[Y];Et===void 0&&(Et={type:void 0,texture:void 0},mt[Y]=Et),(Et.type!==F||Et.texture!==ut)&&(lt!==Y&&(i.activeTexture(Y),lt=Y),i.bindTexture(F,ut||_t[F]),Et.type=F,Et.texture=ut)}function at(){let F=mt[lt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ae(){try{i.compressedTexImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function v(){try{i.texSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function H(){try{i.texSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ht(){try{i.texStorage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ot(){try{i.texStorage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function q(){try{i.texImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function yt(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function Mt(F,ut){u[F]!==ut&&(i.pixelStorei(F,ut),u[F]=ut)}function pt(F){se.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),se.copy(F))}function st(F){Gt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Gt.copy(F))}function Wt(F,ut){let Y=c.get(ut);Y===void 0&&(Y=new WeakMap,c.set(ut,Y));let Et=Y.get(F);Et===void 0&&(Et=i.getUniformBlockIndex(ut,F.name),Y.set(F,Et))}function jt(F,ut){let Et=c.get(ut).get(F);A.get(ut)!==Et&&(i.uniformBlockBinding(ut,Et,F.__bindingPointIndex),A.set(ut,Et))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},lt=null,mt={},l={},f=new WeakMap,m=[],x=null,p=!1,d=null,w=null,E=null,M=null,T=null,b=null,I=null,g=new Zt(0,0,0),P=0,R=!1,S=null,C=null,O=null,Q=null,L=null,se.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Bt,bindFramebuffer:Lt,drawBuffers:Ot,useProgram:re,setBlending:rt,setMaterial:tt,setFlipSided:xt,setCullFace:ft,setLineWidth:Ht,setPolygonOffset:D,setScissorTest:Xt,activeTexture:Tt,bindTexture:Vt,unbindTexture:at,compressedTexImage2D:Ae,compressedTexImage3D:y,texImage2D:W,texImage3D:q,pixelStorei:Mt,getParameter:yt,updateUBOMapping:Wt,uniformBlockBinding:jt,texStorage2D:ht,texStorage3D:ot,texSubImage2D:v,texSubImage3D:H,compressedTexSubImage2D:j,compressedTexSubImage3D:et,scissor:pt,viewport:st,reset:oe}}function D0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u=new Set,l,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(y,v){return m?new OffscreenCanvas(y,v):Gs("canvas")}function p(y,v,H){let j=1,et=Ae(y);if((et.width>H||et.height>H)&&(j=H/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let ht=Math.floor(j*et.width),ot=Math.floor(j*et.height);l===void 0&&(l=x(ht,ot));let W=v?x(ht,ot):l;return W.width=ht,W.height=ot,W.getContext("2d").drawImage(y,0,0,ht,ot),zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ht+"x"+ot+")."),W}else return"data"in y&&zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),y;return y}function d(y){return y.generateMipmaps}function w(y){i.generateMipmap(y)}function E(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(y,v,H,j,et,ht=!1){if(y!==null){if(i[y]!==void 0)return i[y];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let ot;j&&(ot=t.get("EXT_texture_norm16"),ot||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=v;if(v===i.RED&&(H===i.FLOAT&&(W=i.R32F),H===i.HALF_FLOAT&&(W=i.R16F),H===i.UNSIGNED_BYTE&&(W=i.R8),H===i.UNSIGNED_SHORT&&ot&&(W=ot.R16_EXT),H===i.SHORT&&ot&&(W=ot.R16_SNORM_EXT)),v===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(W=i.R8UI),H===i.UNSIGNED_SHORT&&(W=i.R16UI),H===i.UNSIGNED_INT&&(W=i.R32UI),H===i.BYTE&&(W=i.R8I),H===i.SHORT&&(W=i.R16I),H===i.INT&&(W=i.R32I)),v===i.RG&&(H===i.FLOAT&&(W=i.RG32F),H===i.HALF_FLOAT&&(W=i.RG16F),H===i.UNSIGNED_BYTE&&(W=i.RG8),H===i.UNSIGNED_SHORT&&ot&&(W=ot.RG16_EXT),H===i.SHORT&&ot&&(W=ot.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(W=i.RG8UI),H===i.UNSIGNED_SHORT&&(W=i.RG16UI),H===i.UNSIGNED_INT&&(W=i.RG32UI),H===i.BYTE&&(W=i.RG8I),H===i.SHORT&&(W=i.RG16I),H===i.INT&&(W=i.RG32I)),v===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(W=i.RGB8UI),H===i.UNSIGNED_SHORT&&(W=i.RGB16UI),H===i.UNSIGNED_INT&&(W=i.RGB32UI),H===i.BYTE&&(W=i.RGB8I),H===i.SHORT&&(W=i.RGB16I),H===i.INT&&(W=i.RGB32I)),v===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),H===i.UNSIGNED_INT&&(W=i.RGBA32UI),H===i.BYTE&&(W=i.RGBA8I),H===i.SHORT&&(W=i.RGBA16I),H===i.INT&&(W=i.RGBA32I)),v===i.RGB&&(H===i.UNSIGNED_SHORT&&ot&&(W=ot.RGB16_EXT),H===i.SHORT&&ot&&(W=ot.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),v===i.RGBA){let q=ht?ks:ae.getTransfer(et);H===i.FLOAT&&(W=i.RGBA32F),H===i.HALF_FLOAT&&(W=i.RGBA16F),H===i.UNSIGNED_BYTE&&(W=q===he?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ot&&(W=ot.RGBA16_EXT),H===i.SHORT&&ot&&(W=ot.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function T(y,v){let H;return y?v===null||v===xn||v===Ms?H=i.DEPTH24_STENCIL8:v===wn?H=i.DEPTH32F_STENCIL8:v===ys&&(H=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===xn||v===Ms?H=i.DEPTH_COMPONENT24:v===wn?H=i.DEPTH_COMPONENT32F:v===ys&&(H=i.DEPTH_COMPONENT16),H}function b(y,v){return d(y)===!0||y.isFramebufferTexture&&y.minFilter!==Le&&y.minFilter!==Fe?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function I(y){let v=y.target;v.removeEventListener("dispose",I),P(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&u.delete(v)}function g(y){let v=y.target;v.removeEventListener("dispose",g),S(v)}function P(y){let v=n.get(y);if(v.__webglInit===void 0)return;let H=y.source,j=f.get(H);if(j){let et=j[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&R(y),Object.keys(j).length===0&&f.delete(H)}n.remove(y)}function R(y){let v=n.get(y);i.deleteTexture(v.__webglTexture);let H=y.source,j=f.get(H);delete j[v.__cacheKey],o.memory.textures--}function S(y){let v=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let et=0;et<v.__webglFramebuffer[j].length;et++)i.deleteFramebuffer(v.__webglFramebuffer[j][et]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let H=y.textures;for(let j=0,et=H.length;j<et;j++){let ht=n.get(H[j]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(H[j])}n.remove(y)}let C=0;function O(){C=0}function Q(){return C}function L(y){C=y}function U(){let y=C;return y>=s.maxTextures&&zt("WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),C+=1,y}function z(y){let v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function K(y,v){let H=n.get(y);if(y.isVideoTexture&&Vt(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&H.__version!==y.version){let j=y.image;if(j===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(H,y,v);return}}else y.isExternalTexture&&(H.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+v)}function $(y,v){let H=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&H.__version!==y.version){Bt(H,y,v);return}else y.isExternalTexture&&(H.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+v)}function lt(y,v){let H=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&H.__version!==y.version){Bt(H,y,v);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+v)}function mt(y,v){let H=n.get(y);if(y.isCubeDepthTexture!==!0&&y.version>0&&H.__version!==y.version){Lt(H,y,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+v)}let Ct={[oo]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},Jt={[Le]:i.NEAREST,[Wl]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},se={[jl]:i.NEVER,[th]:i.ALWAYS,[ql]:i.LESS,[Ma]:i.LEQUAL,[Kl]:i.EQUAL,[Ea]:i.GEQUAL,[Zl]:i.GREATER,[$l]:i.NOTEQUAL};function Gt(y,v){if(v.type===wn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Fe||v.magFilter===zo||v.magFilter===dr||v.magFilter===vi||v.minFilter===Fe||v.minFilter===zo||v.minFilter===dr||v.minFilter===vi)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,Ct[v.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Ct[v.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Ct[v.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Jt[v.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Jt[v.minFilter]),v.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,se[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Le||v.minFilter!==dr&&v.minFilter!==vi||v.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function J(y,v){let H=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",I));let j=v.source,et=f.get(j);et===void 0&&(et={},f.set(j,et));let ht=z(v);if(ht!==y.__cacheKey){et[ht]===void 0&&(et[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),et[ht].usedTimes++;let ot=et[y.__cacheKey];ot!==void 0&&(et[y.__cacheKey].usedTimes--,ot.usedTimes===0&&R(v)),y.__cacheKey=ht,y.__webglTexture=et[ht].texture}return H}function _t(y,v,H){return Math.floor(Math.floor(y/H)/v)}function ct(y,v,H,j){let ht=y.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,H,j,v.data);else{ht.sort((Mt,pt)=>Mt.start-pt.start);let ot=0;for(let Mt=1;Mt<ht.length;Mt++){let pt=ht[ot],st=ht[Mt],Wt=pt.start+pt.count,jt=_t(st.start,v.width,4),oe=_t(pt.start,v.width,4);st.start<=Wt+1&&jt===oe&&_t(st.start+st.count-1,v.width,4)===jt?pt.count=Math.max(pt.count,st.start+st.count-pt.start):(++ot,ht[ot]=st)}ht.length=ot+1;let W=e.getParameter(i.UNPACK_ROW_LENGTH),q=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Mt=0,pt=ht.length;Mt<pt;Mt++){let st=ht[Mt],Wt=Math.floor(st.start/4),jt=Math.ceil(st.count/4),oe=Wt%v.width,F=Math.floor(Wt/v.width),ut=jt,Y=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),e.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,oe,F,ut,Y,H,j,v.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,q),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function Bt(y,v,H){let j=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=i.TEXTURE_3D);let et=J(y,v),ht=v.source;e.bindTexture(j,y.__webglTexture,i.TEXTURE0+H);let ot=n.get(ht);if(ht.version!==ot.__version||et===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Y=ae.getPrimaries(ae.workingColorSpace),Et=v.colorSpace===Yn?null:ae.getPrimaries(v.colorSpace),dt=v.colorSpace===Yn||Y===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let q=p(v.image,!1,s.maxTextureSize);q=at(v,q);let yt=r.convert(v.format,v.colorSpace),Mt=r.convert(v.type),pt=M(v.internalFormat,yt,Mt,v.normalized,v.colorSpace,v.isVideoTexture);Gt(j,v);let st,Wt=v.mipmaps,jt=v.isVideoTexture!==!0,oe=ot.__version===void 0||et===!0,F=ht.dataReady,ut=b(v,q);if(v.isDepthTexture)pt=T(v.format===_i,v.type),oe&&(jt?e.texStorage2D(i.TEXTURE_2D,1,pt,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,pt,q.width,q.height,0,yt,Mt,null));else if(v.isDataTexture)if(Wt.length>0){jt&&oe&&e.texStorage2D(i.TEXTURE_2D,ut,pt,Wt[0].width,Wt[0].height);for(let Y=0,Et=Wt.length;Y<Et;Y++)st=Wt[Y],jt?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,st.width,st.height,yt,Mt,st.data):e.texImage2D(i.TEXTURE_2D,Y,pt,st.width,st.height,0,yt,Mt,st.data);v.generateMipmaps=!1}else jt?(oe&&e.texStorage2D(i.TEXTURE_2D,ut,pt,q.width,q.height),F&&ct(v,q,yt,Mt)):e.texImage2D(i.TEXTURE_2D,0,pt,q.width,q.height,0,yt,Mt,q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){jt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,pt,Wt[0].width,Wt[0].height,q.depth);for(let Y=0,Et=Wt.length;Y<Et;Y++)if(st=Wt[Y],v.format!==fn)if(yt!==null)if(jt){if(F)if(v.layerUpdates.size>0){let dt=ac(st.width,st.height,v.format,v.type);for(let nt of v.layerUpdates){let Dt=st.data.subarray(nt*dt/st.data.BYTES_PER_ELEMENT,(nt+1)*dt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,nt,st.width,st.height,1,yt,Dt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,st.width,st.height,q.depth,yt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,pt,st.width,st.height,q.depth,0,st.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,st.width,st.height,q.depth,yt,Mt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,pt,st.width,st.height,q.depth,0,yt,Mt,st.data)}else{jt&&oe&&e.texStorage2D(i.TEXTURE_2D,ut,pt,Wt[0].width,Wt[0].height);for(let Y=0,Et=Wt.length;Y<Et;Y++)st=Wt[Y],v.format!==fn?yt!==null?jt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,st.width,st.height,yt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,pt,st.width,st.height,0,st.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,st.width,st.height,yt,Mt,st.data):e.texImage2D(i.TEXTURE_2D,Y,pt,st.width,st.height,0,yt,Mt,st.data)}else if(v.isDataArrayTexture)if(jt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,pt,q.width,q.height,q.depth),F)if(v.layerUpdates.size>0){let Y=ac(q.width,q.height,v.format,v.type);for(let Et of v.layerUpdates){let dt=q.data.subarray(Et*Y/q.data.BYTES_PER_ELEMENT,(Et+1)*Y/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,q.width,q.height,1,yt,Mt,dt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,yt,Mt,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pt,q.width,q.height,q.depth,0,yt,Mt,q.data);else if(v.isData3DTexture)jt?(oe&&e.texStorage3D(i.TEXTURE_3D,ut,pt,q.width,q.height,q.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,yt,Mt,q.data)):e.texImage3D(i.TEXTURE_3D,0,pt,q.width,q.height,q.depth,0,yt,Mt,q.data);else if(v.isFramebufferTexture){if(oe)if(jt)e.texStorage2D(i.TEXTURE_2D,ut,pt,q.width,q.height);else{let Y=q.width,Et=q.height;for(let dt=0;dt<ut;dt++)e.texImage2D(i.TEXTURE_2D,dt,pt,Y,Et,0,yt,Mt,null),Y>>=1,Et>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let Y=i.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),q.parentNode!==Y){Y.appendChild(q),u.add(v),Y.onpaint=Yt=>{let ge=Yt.changedElements;for(let le of u)ge.includes(le.image)&&(le.needsUpdate=!0)},Y.requestPaint();return}let Et=0,dt=i.RGBA,nt=i.RGBA,Dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Et,dt,nt,Dt,q),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Wt.length>0){if(jt&&oe){let Y=Ae(Wt[0]);e.texStorage2D(i.TEXTURE_2D,ut,pt,Y.width,Y.height)}for(let Y=0,Et=Wt.length;Y<Et;Y++)st=Wt[Y],jt?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt,Mt,st):e.texImage2D(i.TEXTURE_2D,Y,pt,yt,Mt,st);v.generateMipmaps=!1}else if(jt){if(oe){let Y=Ae(q);e.texStorage2D(i.TEXTURE_2D,ut,pt,Y.width,Y.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Mt,q)}else e.texImage2D(i.TEXTURE_2D,0,pt,yt,Mt,q);d(v)&&w(j),ot.__version=ht.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function Lt(y,v,H){if(v.image.length!==6)return;let j=J(y,v),et=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+H);let ht=n.get(et);if(et.version!==ht.__version||j===!0){e.activeTexture(i.TEXTURE0+H);let ot=ae.getPrimaries(ae.workingColorSpace),W=v.colorSpace===Yn?null:ae.getPrimaries(v.colorSpace),q=v.colorSpace===Yn||ot===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let yt=v.isCompressedTexture||v.image[0].isCompressedTexture,Mt=v.image[0]&&v.image[0].isDataTexture,pt=[];for(let nt=0;nt<6;nt++)!yt&&!Mt?pt[nt]=p(v.image[nt],!0,s.maxCubemapSize):pt[nt]=Mt?v.image[nt].image:v.image[nt],pt[nt]=at(v,pt[nt]);let st=pt[0],Wt=r.convert(v.format,v.colorSpace),jt=r.convert(v.type),oe=M(v.internalFormat,Wt,jt,v.normalized,v.colorSpace),F=v.isVideoTexture!==!0,ut=ht.__version===void 0||j===!0,Y=et.dataReady,Et=b(v,st);Gt(i.TEXTURE_CUBE_MAP,v);let dt;if(yt){F&&ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,oe,st.width,st.height);for(let nt=0;nt<6;nt++){dt=pt[nt].mipmaps;for(let Dt=0;Dt<dt.length;Dt++){let Yt=dt[Dt];v.format!==fn?Wt!==null?F?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,0,0,Yt.width,Yt.height,Wt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,oe,Yt.width,Yt.height,0,Yt.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,0,0,Yt.width,Yt.height,Wt,jt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,oe,Yt.width,Yt.height,0,Wt,jt,Yt.data)}}}else{if(dt=v.mipmaps,F&&ut){dt.length>0&&Et++;let nt=Ae(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,oe,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Mt){F?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,pt[nt].width,pt[nt].height,Wt,jt,pt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,oe,pt[nt].width,pt[nt].height,0,Wt,jt,pt[nt].data);for(let Dt=0;Dt<dt.length;Dt++){let ge=dt[Dt].image[nt].image;F?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,0,0,ge.width,ge.height,Wt,jt,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,oe,ge.width,ge.height,0,Wt,jt,ge.data)}}else{F?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Wt,jt,pt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,oe,Wt,jt,pt[nt]);for(let Dt=0;Dt<dt.length;Dt++){let Yt=dt[Dt];F?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,0,0,Wt,jt,Yt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,oe,Wt,jt,Yt.image[nt])}}}d(v)&&w(i.TEXTURE_CUBE_MAP),ht.__version=et.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function Ot(y,v,H,j,et,ht){let ot=r.convert(H.format,H.colorSpace),W=r.convert(H.type),q=M(H.internalFormat,ot,W,H.normalized,H.colorSpace),yt=n.get(v),Mt=n.get(H);if(Mt.__renderTarget=v,!yt.__hasExternalTextures){let pt=Math.max(1,v.width>>ht),st=Math.max(1,v.height>>ht);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ht,q,pt,st,v.depth,0,ot,W,null):e.texImage2D(et,ht,q,pt,st,0,ot,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),Tt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,et,Mt.__webglTexture,0,Xt(v)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,et,Mt.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(y,v,H){if(i.bindRenderbuffer(i.RENDERBUFFER,y),v.depthBuffer){let j=v.depthTexture,et=j&&j.isDepthTexture?j.type:null,ht=T(v.stencilBuffer,et),ot=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(v),ht,v.width,v.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(v),ht,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ht,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,y)}else{let j=v.textures;for(let et=0;et<j.length;et++){let ht=j[et],ot=r.convert(ht.format,ht.colorSpace),W=r.convert(ht.type),q=M(ht.internalFormat,ot,W,ht.normalized,ht.colorSpace);Tt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(v),q,v.width,v.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(v),q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,q,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(y,v,H){let j=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(v.depthTexture);if(et.__renderTarget=v,(!et.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),j){if(et.__webglInit===void 0&&(et.__webglInit=!0,v.depthTexture.addEventListener("dispose",I)),et.__webglTexture===void 0){et.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,v.depthTexture);let yt=r.convert(v.depthTexture.format),Mt=r.convert(v.depthTexture.type),pt;v.depthTexture.format===Bn?pt=i.DEPTH_COMPONENT24:v.depthTexture.format===_i&&(pt=i.DEPTH24_STENCIL8);for(let st=0;st<6;st++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,pt,v.width,v.height,0,yt,Mt,null)}}else K(v.depthTexture,0);let ht=et.__webglTexture,ot=Xt(v),W=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,q=v.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Bn)Tt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,W,ht,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,q,W,ht,0);else if(v.depthTexture.format===_i)Tt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,W,ht,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,q,W,ht,0);else throw new Error("Unknown depthTexture format")}function Z(y){let v=n.get(y),H=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){let j=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=j}if(y.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let j=0;j<6;j++)Ut(v.__webglFramebuffer[j],y,j);else{let j=y.texture.mipmaps;j&&j.length>0?Ut(v.__webglFramebuffer[0],y,0):Ut(v.__webglFramebuffer,y,0)}else if(H){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=i.createRenderbuffer(),re(v.__webglDepthbuffer[j],y,!1);else{let et=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=v.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ht)}}else{let j=y.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),re(v.__webglDepthbuffer,y,!1);else{let et=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ht)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(y,v,H){let j=n.get(y);v!==void 0&&Ot(j.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Z(y)}function tt(y){let v=y.texture,H=n.get(y),j=n.get(v);y.addEventListener("dispose",g);let et=y.textures,ht=y.isWebGLCubeRenderTarget===!0,ot=et.length>1;if(ot||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=v.version,o.memory.textures++),ht){H.__webglFramebuffer=[];for(let W=0;W<6;W++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[W]=[];for(let q=0;q<v.mipmaps.length;q++)H.__webglFramebuffer[W][q]=i.createFramebuffer()}else H.__webglFramebuffer[W]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let W=0;W<v.mipmaps.length;W++)H.__webglFramebuffer[W]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ot)for(let W=0,q=et.length;W<q;W++){let yt=n.get(et[W]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(y.samples>0&&Tt(y)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let W=0;W<et.length;W++){let q=et[W];H.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[W]);let yt=r.convert(q.format,q.colorSpace),Mt=r.convert(q.type),pt=M(q.internalFormat,yt,Mt,q.normalized,q.colorSpace,y.isXRRenderTarget===!0),st=Xt(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,pt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,H.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),re(H.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,v);for(let W=0;W<6;W++)if(v.mipmaps&&v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)Ot(H.__webglFramebuffer[W][q],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,q);else Ot(H.__webglFramebuffer[W],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);d(v)&&w(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let W=0,q=et.length;W<q;W++){let yt=et[W],Mt=n.get(yt),pt=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(pt=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,Mt.__webglTexture),Gt(pt,yt),Ot(H.__webglFramebuffer,y,yt,i.COLOR_ATTACHMENT0+W,pt,0),d(yt)&&w(pt)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(W=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,j.__webglTexture),Gt(W,v),v.mipmaps&&v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)Ot(H.__webglFramebuffer[q],y,v,i.COLOR_ATTACHMENT0,W,q);else Ot(H.__webglFramebuffer,y,v,i.COLOR_ATTACHMENT0,W,0);d(v)&&w(W),e.unbindTexture()}y.depthBuffer&&Z(y)}function xt(y){let v=y.textures;for(let H=0,j=v.length;H<j;H++){let et=v[H];if(d(et)){let ht=E(y),ot=n.get(et).__webglTexture;e.bindTexture(ht,ot),w(ht),e.unbindTexture()}}}let ft=[],Ht=[];function D(y){if(y.samples>0){if(Tt(y)===!1){let v=y.textures,H=y.width,j=y.height,et=i.COLOR_BUFFER_BIT,ht=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(y),W=v.length>1;if(W)for(let yt=0;yt<v.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer);let q=y.texture.mipmaps;q&&q.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let yt=0;yt<v.length;yt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[yt]);let Mt=n.get(v[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,et,i.NEAREST),A===!0&&(ft.length=0,Ht.length=0,ft.push(i.COLOR_ATTACHMENT0+yt),y.depthBuffer&&y.resolveDepthBuffer===!1&&(ft.push(ht),Ht.push(ht),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let yt=0;yt<v.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[yt]);let Mt=n.get(v[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&A){let v=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Xt(y){return Math.min(s.maxSamples,y.samples)}function Tt(y){let v=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Vt(y){let v=o.render.frame;h.get(y)!==v&&(h.set(y,v),y.update())}function at(y,v){let H=y.colorSpace,j=y.format,et=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||H!==Qs&&H!==Yn&&(ae.getTransfer(H)===he?(j!==fn||et!==Ye)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",H)),v}function Ae(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=O,this.getTextureUnits=Q,this.setTextureUnits=L,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=lt,this.setTextureCube=mt,this.rebindTextures=rt,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Tt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function I0(i,t){function e(n,s=Yn){let r,o=ae.getTransfer(s);if(n===Ye)return i.UNSIGNED_BYTE;if(n===Qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jA)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qA)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===YA)return i.BYTE;if(n===JA)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===KA)return i.ALPHA;if(n===ZA)return i.RGB;if(n===fn)return i.RGBA;if(n===Bn)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===$A)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===xi)return i.RG;if(n===Vo)return i.RG_INTEGER;if(n===Xo)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===vr)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Yo||n===Jo||n===jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Ko||n===Zo||n===$o||n===ta||n===_r||n===ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===Ko)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$o)return r.COMPRESSED_R11_EAC;if(n===ta)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_r)return r.COMPRESSED_RG11_EAC;if(n===ea)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===Aa||n===ca||n===la||n===ha||n===ua||n===fa||n===da||n===pa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===na)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ia)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ra)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===aa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ha)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===ga||n===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_a||n===xa||n===xr||n===wa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var R0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L0=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new js(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:R0,fragmentShader:L0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends vn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,c=null,h=null,u=null,l=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new Pc,d={},w=e.getContextAttributes(),E=null,M=null,T=[],b=[],I=new At,g=null,P=new He;P.viewport=new ye;let R=new He;R.viewport=new ye;let S=[P,R],C=new Fo,O=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let _t=T[J];return _t===void 0&&(_t=new us,T[J]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(J){let _t=T[J];return _t===void 0&&(_t=new us,T[J]=_t),_t.getGripSpace()},this.getHand=function(J){let _t=T[J];return _t===void 0&&(_t=new us,T[J]=_t),_t.getHandSpace()};function L(J){let _t=b.indexOf(J.inputSource);if(_t===-1)return;let ct=T[_t];ct!==void 0&&(ct.update(J.inputSource,J.frame,c||o),ct.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let J=0;J<T.length;J++){let _t=b[J];_t!==null&&(b[J]=null,T[J].disconnect(_t))}O=null,Q=null,p.reset();for(let J in d)delete d[J];t.setRenderTarget(E),f=null,l=null,u=null,s=null,M=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(g),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return l!==null?l:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),w.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Bt=null,Lt=null;w.depth&&(Lt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=w.stencil?_i:Bn,Bt=w.stencil?Ms:xn);let Ot={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=this.getBinding(),l=u.createProjectionLayer(Ot),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),M=new nn(l.textureWidth,l.textureHeight,{format:fn,type:Ye,depthTexture:new Xn(l.textureWidth,l.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}else{let ct={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new nn(f.framebufferWidth,f.framebufferHeight,{format:fn,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(A),c=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(J){for(let _t=0;_t<J.removed.length;_t++){let ct=J.removed[_t],Bt=b.indexOf(ct);Bt>=0&&(b[Bt]=null,T[Bt].disconnect(ct))}for(let _t=0;_t<J.added.length;_t++){let ct=J.added[_t],Bt=b.indexOf(ct);if(Bt===-1){for(let Ot=0;Ot<T.length;Ot++)if(Ot>=b.length){b.push(ct),Bt=Ot;break}else if(b[Ot]===null){b[Ot]=ct,Bt=Ot;break}if(Bt===-1)break}let Lt=T[Bt];Lt&&Lt.connect(ct)}}let K=new B,$=new B;function lt(J,_t,ct){K.setFromMatrixPosition(_t.matrixWorld),$.setFromMatrixPosition(ct.matrixWorld);let Bt=K.distanceTo($),Lt=_t.projectionMatrix.elements,Ot=ct.projectionMatrix.elements,re=Lt[14]/(Lt[10]-1),Ut=Lt[14]/(Lt[10]+1),Z=(Lt[9]+1)/Lt[5],rt=(Lt[9]-1)/Lt[5],tt=(Lt[8]-1)/Lt[0],xt=(Ot[8]+1)/Ot[0],ft=re*tt,Ht=re*xt,D=Bt/(-tt+xt),Xt=D*-tt;if(_t.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Xt),J.translateZ(D),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Lt[10]===-1)J.projectionMatrix.copy(_t.projectionMatrix),J.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{let Tt=re+D,Vt=Ut+D,at=ft-Xt,Ae=Ht+(Bt-Xt),y=Z*Ut/Vt*Tt,v=rt*Ut/Vt*Tt;J.projectionMatrix.makePerspective(at,Ae,y,v,Tt,Vt),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function mt(J,_t){_t===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(_t.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let _t=J.near,ct=J.far;p.texture!==null&&(p.depthNear>0&&(_t=p.depthNear),p.depthFar>0&&(ct=p.depthFar)),C.near=R.near=P.near=_t,C.far=R.far=P.far=ct,(O!==C.near||Q!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,Q=C.far),C.layers.mask=J.layers.mask|6,P.layers.mask=C.layers.mask&-5,R.layers.mask=C.layers.mask&-3;let Bt=J.parent,Lt=C.cameras;mt(C,Bt);for(let Ot=0;Ot<Lt.length;Ot++)mt(Lt[Ot],Bt);Lt.length===2?lt(C,P,R):C.projectionMatrix.copy(P.projectionMatrix),Ct(J,C,Bt)};function Ct(J,_t,ct){ct===null?J.matrix.copy(_t.matrixWorld):(J.matrix.copy(ct.matrixWorld),J.matrix.invert(),J.matrix.multiply(_t.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(_t.projectionMatrix),J.projectionMatrixInverse.copy(_t.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=cs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(l===null&&f===null))return A},this.setFoveation=function(J){A=J,l!==null&&(l.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(J){return d[J]};let Jt=null;function se(J,_t){if(h=_t.getViewerPose(c||o),m=_t,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Bt=!1;ct.length!==C.cameras.length&&(C.cameras.length=0,Bt=!0);for(let Ut=0;Ut<ct.length;Ut++){let Z=ct[Ut],rt=null;if(f!==null)rt=f.getViewport(Z);else{let xt=u.getViewSubImage(l,Z);rt=xt.viewport,Ut===0&&(t.setRenderTargetTextures(M,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(M))}let tt=S[Ut];tt===void 0&&(tt=new He,tt.layers.enable(Ut),tt.viewport=new ye,S[Ut]=tt),tt.matrix.fromArray(Z.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Z.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(rt.x,rt.y,rt.width,rt.height),Ut===0&&(C.matrix.copy(tt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Bt===!0&&C.cameras.push(tt)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ut=u.getDepthInformation(ct[0]);Ut&&Ut.isValid&&Ut.texture&&p.init(Ut,s.renderState)}if(Lt&&Lt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<ct.length;Ut++){let Z=ct[Ut].camera;if(Z){let rt=d[Z];rt||(rt=new js,d[Z]=rt);let tt=u.getCameraImage(Z);rt.sourceTexture=tt}}}}for(let ct=0;ct<T.length;ct++){let Bt=b[ct],Lt=T[ct];Bt!==null&&Lt!==void 0&&Lt.update(Bt,_t,c||o)}Jt&&Jt(J,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),m=null}let Gt=new Lh;Gt.setAnimationLoop(se),this.setAnimationLoop=function(J){Jt=J},this.dispose=function(){}}},F0=new _e,Hh=new qt;Hh.set(-1,0,0,0,1,0,0,0,1);function U0(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,sc(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,w,E,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),l(p,d),d.isMeshPhysicalMaterial&&f(p,d,M)):d.isMeshMatcapMaterial?(r(p,d),m(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?A(p,d,w,E):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ve&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ve&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let w=t.get(d),E=w.envMap,M=w.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(F0.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Hh),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function A(p,d,w,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*w,p.scale.value=E*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function l(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,w){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ve&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let w=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function A(w,E){let M=E.program;n.uniformBlockBinding(w,M)}function c(w,E){let M=s[w.id];M===void 0&&(m(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",p));let T=E.program;n.updateUBOMapping(w,T);let b=t.render.frame;r[w.id]!==b&&(l(w),r[w.id]=b)}function h(w){let E=u();w.__bindingPointIndex=E;let M=i.createBuffer(),T=w.__size,b=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return Qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(w){let E=s[w.id],M=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,I=M.length;b<I;b++){let g=Array.isArray(M[b])?M[b]:[M[b]];for(let P=0,R=g.length;P<R;P++){let S=g[P];if(f(S,b,P,T)===!0){let C=S.__offset,O=Array.isArray(S.value)?S.value:[S.value],Q=0;for(let L=0;L<O.length;L++){let U=O[L],z=x(U);typeof U=="number"||typeof U=="boolean"?(S.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,C+Q,S.__data)):U.isMatrix3?(S.__data[0]=U.elements[0],S.__data[1]=U.elements[1],S.__data[2]=U.elements[2],S.__data[3]=0,S.__data[4]=U.elements[3],S.__data[5]=U.elements[4],S.__data[6]=U.elements[5],S.__data[7]=0,S.__data[8]=U.elements[6],S.__data[9]=U.elements[7],S.__data[10]=U.elements[8],S.__data[11]=0):ArrayBuffer.isView(U)?S.__data.set(new U.constructor(U.buffer,U.byteOffset,S.__data.length)):(U.toArray(S.__data,Q),Q+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,E,M,T){let b=w.value,I=E+"_"+M;if(T[I]===void 0)return typeof b=="number"||typeof b=="boolean"?T[I]=b:ArrayBuffer.isView(b)?T[I]=b.slice():T[I]=b.clone(),!0;{let g=T[I];if(typeof b=="number"||typeof b=="boolean"){if(g!==b)return T[I]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(g.equals(b)===!1)return g.copy(b),!0}}return!1}function m(w){let E=w.uniforms,M=0,T=16;for(let I=0,g=E.length;I<g;I++){let P=Array.isArray(E[I])?E[I]:[E[I]];for(let R=0,S=P.length;R<S;R++){let C=P[R],O=Array.isArray(C.value)?C.value:[C.value];for(let Q=0,L=O.length;Q<L;Q++){let U=O[Q],z=x(U),K=M%T,$=K%z.boundary,lt=K+$;M+=$,lt!==0&&T-lt<z.storage&&(M+=T-lt),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=z.storage}}}let b=M%T;return b>0&&(M+=T-b),w.__size=M,w.__cache={},this}function x(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(E.boundary=16,E.storage=w.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",w),E}function p(w){let E=w.target;E.removeEventListener("dispose",p);let M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:A,update:c,dispose:d}}var O0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function z0(){return Ln===null&&(Ln=new fo(O0,16,16,xi,Rn),Ln.name="DFG_LUT",Ln.minFilter=Fe,Ln.magFilter=Fe,Ln.wrapS=Cn,Ln.wrapT=Cn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}var Ta=class{constructor(t={}){let{canvas:e=eh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:l=!1,outputBufferType:f=Ye}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=f,p=new Set([Xo,Vo,Go]),d=new Set([Ye,xn,ys,Ms,Qo,ko]),w=new Uint32Array(4),E=new Int32Array(4),M=new B,T=null,b=null,I=[],g=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,S=!1,C=null;this._outputColorSpace=$e;let O=0,Q=0,L=null,U=-1,z=null,K=new ye,$=new ye,lt=null,mt=new Zt(0),Ct=0,Jt=e.width,se=e.height,Gt=1,J=null,_t=null,ct=new ye(0,0,Jt,se),Bt=new ye(0,0,Jt,se),Lt=!1,Ot=new fs,re=!1,Ut=!1,Z=new _e,rt=new B,tt=new ye,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Ht(){return L===null?Gt:1}let D=n;function Xt(_,N){return e.getContext(_,N)}try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"184"}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),D===null){let N="webgl2";if(D=Xt(N,_),D===null)throw Xt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw Qt("WebGLRenderer: "+_.message),_}let Tt,Vt,at,Ae,y,v,H,j,et,ht,ot,W,q,yt,Mt,pt,st,Wt,jt,oe,F,ut,Y;function Et(){Tt=new Wm(D),Tt.init(),F=new I0(D,Tt),Vt=new Om(D,Tt,t,F),at=new B0(D,Tt),Vt.reversedDepthBuffer&&l&&at.buffers.depth.setReversed(!0),Ae=new jm(D),y=new m0,v=new D0(D,Tt,at,y,Vt,F,Ae),H=new Xm(R),j=new $f(D),ut=new Um(D,j),et=new Ym(D,j,Ae,ut),ht=new Km(D,et,j,ut,Ae),Wt=new qm(D,Vt,v),Mt=new zm(y),ot=new p0(R,H,Tt,Vt,ut,Mt),W=new U0(R,y),q=new v0,yt=new E0(Tt),st=new Fm(R,H,at,ht,m,A),pt=new T0(R,ht,Vt),Y=new N0(D,Ae,Vt,at),jt=new Nm(D,Tt,Ae),oe=new Jm(D,Tt,Ae),Ae.programs=ot.programs,R.capabilities=Vt,R.extensions=Tt,R.properties=y,R.renderLists=q,R.shadowMap=pt,R.state=at,R.info=Ae}Et(),x!==Ye&&(P=new $m(x,e.width,e.height,s,r));let dt=new Sc(R,D);this.xr=dt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let _=Tt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Tt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Gt},this.setPixelRatio=function(_){_!==void 0&&(Gt=_,this.setSize(Jt,se,!1))},this.getSize=function(_){return _.set(Jt,se)},this.setSize=function(_,N,V=!0){if(dt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Jt=_,se=N,e.width=Math.floor(_*Gt),e.height=Math.floor(N*Gt),V===!0&&(e.style.width=_+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,_,N)},this.getDrawingBufferSize=function(_){return _.set(Jt*Gt,se*Gt).floor()},this.setDrawingBufferSize=function(_,N,V){Jt=_,se=N,Gt=V,e.width=Math.floor(_*V),e.height=Math.floor(N*V),this.setViewport(0,0,_,N)},this.setEffects=function(_){if(x===Ye){Qt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let N=0;N<_.length;N++)if(_[N].isOutputPass===!0){zt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(K)},this.getViewport=function(_){return _.copy(ct)},this.setViewport=function(_,N,V,G){_.isVector4?ct.set(_.x,_.y,_.z,_.w):ct.set(_,N,V,G),at.viewport(K.copy(ct).multiplyScalar(Gt).round())},this.getScissor=function(_){return _.copy(Bt)},this.setScissor=function(_,N,V,G){_.isVector4?Bt.set(_.x,_.y,_.z,_.w):Bt.set(_,N,V,G),at.scissor($.copy(Bt).multiplyScalar(Gt).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(_){at.setScissorTest(Lt=_)},this.setOpaqueSort=function(_){J=_},this.setTransparentSort=function(_){_t=_},this.getClearColor=function(_){return _.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(_=!0,N=!0,V=!0){let G=0;if(_){let k=!1;if(L!==null){let vt=L.texture.format;k=p.has(vt)}if(k){let vt=L.texture.type,Pt=d.has(vt),gt=st.getClearColor(),It=st.getClearAlpha(),Rt=gt.r,Kt=gt.g,ie=gt.b;Pt?(w[0]=Rt,w[1]=Kt,w[2]=ie,w[3]=It,D.clearBufferuiv(D.COLOR,0,w)):(E[0]=Rt,E[1]=Kt,E[2]=ie,E[3]=It,D.clearBufferiv(D.COLOR,0,E))}else G|=D.COLOR_BUFFER_BIT}N&&(G|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),C=_},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),st.dispose(),q.dispose(),yt.dispose(),y.dispose(),H.dispose(),ht.dispose(),ut.dispose(),Y.dispose(),ot.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Gi),dt.removeEventListener("sessionend",Kn),yn.stop()};function nt(_){_.preventDefault(),ec("WebGLRenderer: Context Lost."),S=!0}function Dt(){ec("WebGLRenderer: Context Restored."),S=!1;let _=Ae.autoReset,N=pt.enabled,V=pt.autoUpdate,G=pt.needsUpdate,k=pt.type;Et(),Ae.autoReset=_,pt.enabled=N,pt.autoUpdate=V,pt.needsUpdate=G,pt.type=k}function Yt(_){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ge(_){let N=_.target;N.removeEventListener("dispose",ge),le(N)}function le(_){An(_),y.remove(_)}function An(_){let N=y.get(_).programs;N!==void 0&&(N.forEach(function(V){ot.releaseProgram(V)}),_.isShaderMaterial&&ot.releaseShaderCache(_))}this.renderBufferDirect=function(_,N,V,G,k,vt){N===null&&(N=xt);let Pt=k.isMesh&&k.matrixWorld.determinant()<0,gt=xe(_,N,V,G,k);at.setMaterial(G,Pt);let It=V.index,Rt=1;if(G.wireframe===!0){if(It=et.getWireframeAttribute(V),It===void 0)return;Rt=2}let Kt=V.drawRange,ie=V.attributes.position,Ft=Kt.start*Rt,ue=(Kt.start+Kt.count)*Rt;vt!==null&&(Ft=Math.max(Ft,vt.start*Rt),ue=Math.min(ue,(vt.start+vt.count)*Rt)),It!==null?(Ft=Math.max(Ft,0),ue=Math.min(ue,It.count)):ie!=null&&(Ft=Math.max(Ft,0),ue=Math.min(ue,ie.count));let Ee=ue-Ft;if(Ee<0||Ee===1/0)return;ut.setup(k,G,gt,V,It);let Me,de=jt;if(It!==null&&(Me=j.get(It),de=oe,de.setIndex(Me)),k.isMesh)G.wireframe===!0?(at.setLineWidth(G.wireframeLinewidth*Ht()),de.setMode(D.LINES)):de.setMode(D.TRIANGLES);else if(k.isLine){let Ne=G.linewidth;Ne===void 0&&(Ne=1),at.setLineWidth(Ne*Ht()),k.isLineSegments?de.setMode(D.LINES):k.isLineLoop?de.setMode(D.LINE_LOOP):de.setMode(D.LINE_STRIP)}else k.isPoints?de.setMode(D.POINTS):k.isSprite&&de.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))de.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ne=k._multiDrawStarts,St=k._multiDrawCounts,qe=k._multiDrawCount,ce=It?j.get(It).bytesPerElement:1,cn=y.get(G).currentProgram.getUniforms();for(let Pn=0;Pn<qe;Pn++)cn.setValue(D,"_gl_DrawID",Pn),de.render(Ne[Pn]/ce,St[Pn])}else if(k.isInstancedMesh)de.renderInstances(Ft,Ee,k.count);else if(V.isInstancedBufferGeometry){let Ne=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,St=Math.min(V.instanceCount,Ne);de.renderInstances(Ft,Ee,St)}else de.render(Ft,Ee)};function je(_,N,V){_.transparent===!0&&_.side===Dn&&_.forceSinglePass===!1?(_.side=Ve,_.needsUpdate=!0,Nt(_,N,V),_.side=kn,_.needsUpdate=!0,Nt(_,N,V),_.side=Dn):Nt(_,N,V)}this.compile=function(_,N,V=null){V===null&&(V=_),b=yt.get(V),b.init(N),g.push(b),V.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),_!==V&&_.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights();let G=new Set;return _.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let vt=k.material;if(vt)if(Array.isArray(vt))for(let Pt=0;Pt<vt.length;Pt++){let gt=vt[Pt];je(gt,V,k),G.add(gt)}else je(vt,V,k),G.add(vt)}),b=g.pop(),G},this.compileAsync=function(_,N,V=null){let G=this.compile(_,N,V);return new Promise(k=>{function vt(){if(G.forEach(function(Pt){y.get(Pt).currentProgram.isReady()&&G.delete(Pt)}),G.size===0){k(_);return}setTimeout(vt,10)}Tt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ei=null;function Pr(_){Ei&&Ei(_)}function Gi(){yn.stop()}function Kn(){yn.start()}let yn=new Lh;yn.setAnimationLoop(Pr),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(_){Ei=_,dt.setAnimationLoop(_),_===null?yn.stop():yn.start()},dt.addEventListener("sessionstart",Gi),dt.addEventListener("sessionend",Kn),this.render=function(_,N){if(N!==void 0&&N.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;C!==null&&C.renderStart(_,N);let V=dt.enabled===!0&&dt.isPresenting===!0,G=P!==null&&(L===null||V)&&P.begin(R,L);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(N),N=dt.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,N,L),b=yt.get(_,g.length),b.init(N),b.state.textureUnits=v.getTextureUnits(),g.push(b),Z.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ot.setFromProjectionMatrix(Z,gn,N.reversedDepth),Ut=this.localClippingEnabled,re=Mt.init(this.clippingPlanes,Ut),T=q.get(_,I.length),T.init(),I.push(T),dt.enabled===!0&&dt.isPresenting===!0){let Pt=R.xr.getDepthSensingMesh();Pt!==null&&Bs(Pt,N,-1/0,R.sortObjects)}Bs(_,N,0,R.sortObjects),T.finish(),R.sortObjects===!0&&T.sort(J,_t),ft=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ft&&st.addToRenderList(T,_),this.info.render.frame++,re===!0&&Mt.beginShadows();let k=b.state.shadowsArray;if(pt.render(k,_,N),re===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&P.hasRenderPass())===!1){let Pt=T.opaque,gt=T.transmissive;if(b.setupLights(),N.isArrayCamera){let It=N.cameras;if(gt.length>0)for(let Rt=0,Kt=It.length;Rt<Kt;Rt++){let ie=It[Rt];it(Pt,gt,_,ie)}ft&&st.render(_);for(let Rt=0,Kt=It.length;Rt<Kt;Rt++){let ie=It[Rt];X(T,_,ie,ie.viewport)}}else gt.length>0&&it(Pt,gt,_,N),ft&&st.render(_),X(T,_,N)}L!==null&&Q===0&&(v.updateMultisampleRenderTarget(L),v.updateRenderTargetMipmap(L)),G&&P.end(R),_.isScene===!0&&_.onAfterRender(R,_,N),ut.resetDefaultState(),U=-1,z=null,g.pop(),g.length>0?(b=g[g.length-1],v.setTextureUnits(b.state.textureUnits),re===!0&&Mt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,I.pop(),I.length>0?T=I[I.length-1]:T=null,C!==null&&C.renderEnd()};function Bs(_,N,V,G){if(_.visible===!1)return;if(_.layers.test(N.layers)){if(_.isGroup)V=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(N);else if(_.isLightProbeGrid)b.pushLightProbeGrid(_);else if(_.isLight)b.pushLight(_),_.castShadow&&b.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Ot.intersectsSprite(_)){G&&tt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Z);let Pt=ht.update(_),gt=_.material;gt.visible&&T.push(_,Pt,gt,V,tt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Ot.intersectsObject(_))){let Pt=ht.update(_),gt=_.material;if(G&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),tt.copy(_.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),tt.copy(Pt.boundingSphere.center)),tt.applyMatrix4(_.matrixWorld).applyMatrix4(Z)),Array.isArray(gt)){let It=Pt.groups;for(let Rt=0,Kt=It.length;Rt<Kt;Rt++){let ie=It[Rt],Ft=gt[ie.materialIndex];Ft&&Ft.visible&&T.push(_,Pt,Ft,V,tt.z,ie)}}else gt.visible&&T.push(_,Pt,gt,V,tt.z,null)}}let vt=_.children;for(let Pt=0,gt=vt.length;Pt<gt;Pt++)Bs(vt[Pt],N,V,G)}function X(_,N,V,G){let{opaque:k,transmissive:vt,transparent:Pt}=_;b.setupLightsView(V),re===!0&&Mt.setGlobalState(R.clippingPlanes,V),G&&at.viewport(K.copy(G)),k.length>0&&bt(k,N,V),vt.length>0&&bt(vt,N,V),Pt.length>0&&bt(Pt,N,V),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function it(_,N,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Ft=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new nn(1,1,{generateMipmaps:!0,type:Ft?Rn:Ye,minFilter:vi,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let vt=b.state.transmissionRenderTarget[G.id],Pt=G.viewport||K;vt.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);let gt=R.getRenderTarget(),It=R.getActiveCubeFace(),Rt=R.getActiveMipmapLevel();R.setRenderTarget(vt),R.getClearColor(mt),Ct=R.getClearAlpha(),Ct<1&&R.setClearColor(16777215,.5),R.clear(),ft&&st.render(V);let Kt=R.toneMapping;R.toneMapping=_n;let ie=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),re===!0&&Mt.setGlobalState(R.clippingPlanes,G),bt(_,V,G),v.updateMultisampleRenderTarget(vt),v.updateRenderTargetMipmap(vt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ue=0,Ee=N.length;ue<Ee;ue++){let Me=N[ue],{object:de,geometry:Ne,material:St,group:qe}=Me;if(St.side===Dn&&de.layers.test(G.layers)){let ce=St.side;St.side=Ve,St.needsUpdate=!0,kt(de,V,G,Ne,St,qe),St.side=ce,St.needsUpdate=!0,Ft=!0}}Ft===!0&&(v.updateMultisampleRenderTarget(vt),v.updateRenderTargetMipmap(vt))}R.setRenderTarget(gt,It,Rt),R.setClearColor(mt,Ct),ie!==void 0&&(G.viewport=ie),R.toneMapping=Kt}function bt(_,N,V){let G=N.isScene===!0?N.overrideMaterial:null;for(let k=0,vt=_.length;k<vt;k++){let Pt=_[k],{object:gt,geometry:It,group:Rt}=Pt,Kt=Pt.material;Kt.allowOverride===!0&&G!==null&&(Kt=G),gt.layers.test(V.layers)&&kt(gt,N,V,It,Kt,Rt)}}function kt(_,N,V,G,k,vt){_.onBeforeRender(R,N,V,G,k,vt),_.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),k.onBeforeRender(R,N,V,G,_,vt),k.transparent===!0&&k.side===Dn&&k.forceSinglePass===!1?(k.side=Ve,k.needsUpdate=!0,R.renderBufferDirect(V,N,G,k,_,vt),k.side=kn,k.needsUpdate=!0,R.renderBufferDirect(V,N,G,k,_,vt),k.side=Dn):R.renderBufferDirect(V,N,G,k,_,vt),_.onAfterRender(R,N,V,G,k,vt)}function Nt(_,N,V){N.isScene!==!0&&(N=xt);let G=y.get(_),k=b.state.lights,vt=b.state.shadowsArray,Pt=k.state.version,gt=ot.getParameters(_,k.state,vt,N,V,b.state.lightProbeGridArray),It=ot.getProgramCacheKey(gt),Rt=G.programs;G.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Kt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;G.envMap=H.get(_.envMap||G.environment,Kt),G.envMapRotation=G.environment!==null&&_.envMap===null?N.environmentRotation:_.envMapRotation,Rt===void 0&&(_.addEventListener("dispose",ge),Rt=new Map,G.programs=Rt);let ie=Rt.get(It);if(ie!==void 0){if(G.currentProgram===ie&&G.lightsStateVersion===Pt)return Ue(_,gt),ie}else gt.uniforms=ot.getUniforms(_),C!==null&&_.isNodeMaterial&&C.build(_,V,gt),_.onBeforeCompile(gt,R),ie=ot.acquireProgram(gt,It),Rt.set(It,ie),G.uniforms=gt.uniforms;let Ft=G.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ft.clippingPlanes=Mt.uniform),Ue(_,gt),G.needsLights=En(_),G.lightsStateVersion=Pt,G.needsLights&&(Ft.ambientLightColor.value=k.state.ambient,Ft.lightProbe.value=k.state.probe,Ft.directionalLights.value=k.state.directional,Ft.directionalLightShadows.value=k.state.directionalShadow,Ft.spotLights.value=k.state.spot,Ft.spotLightShadows.value=k.state.spotShadow,Ft.rectAreaLights.value=k.state.rectArea,Ft.ltc_1.value=k.state.rectAreaLTC1,Ft.ltc_2.value=k.state.rectAreaLTC2,Ft.pointLights.value=k.state.point,Ft.pointLightShadows.value=k.state.pointShadow,Ft.hemisphereLights.value=k.state.hemi,Ft.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ft.spotLightMatrix.value=k.state.spotLightMatrix,Ft.spotLightMap.value=k.state.spotLightMap,Ft.pointShadowMatrix.value=k.state.pointShadowMatrix),G.lightProbeGrid=b.state.lightProbeGridArray.length>0,G.currentProgram=ie,G.uniformsList=null,ie}function $t(_){if(_.uniformsList===null){let N=_.currentProgram.getUniforms();_.uniformsList=bs.seqWithValue(N.seq,_.uniforms)}return _.uniformsList}function Ue(_,N){let V=y.get(_);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Mn(_,N){if(_.length===0)return null;if(_.length===1)return _[0].texture!==null?_[0]:null;M.setFromMatrixPosition(N.matrixWorld);for(let V=0,G=_.length;V<G;V++){let k=_[V];if(k.texture!==null&&k.boundingBox.containsPoint(M))return k}return null}function xe(_,N,V,G,k){N.isScene!==!0&&(N=xt),v.resetTextureUnits();let vt=N.fog,Pt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,gt=L===null?R.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ae.workingColorSpace,It=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Rt=H.get(G.envMap||Pt,It),Kt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ie=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ft=!!V.morphAttributes.position,ue=!!V.morphAttributes.normal,Ee=!!V.morphAttributes.color,Me=_n;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Me=R.toneMapping);let de=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ne=de!==void 0?de.length:0,St=y.get(G),qe=b.state.lights;if(re===!0&&(Ut===!0||_!==z)){let me=_===z&&G.id===U;Mt.setState(G,_,me)}let ce=!1;G.version===St.__version?(St.needsLights&&St.lightsStateVersion!==qe.state.version||St.outputColorSpace!==gt||k.isBatchedMesh&&St.batching===!1||!k.isBatchedMesh&&St.batching===!0||k.isBatchedMesh&&St.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&St.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&St.instancing===!1||!k.isInstancedMesh&&St.instancing===!0||k.isSkinnedMesh&&St.skinning===!1||!k.isSkinnedMesh&&St.skinning===!0||k.isInstancedMesh&&St.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&St.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&St.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&St.instancingMorph===!1&&k.morphTexture!==null||St.envMap!==Rt||G.fog===!0&&St.fog!==vt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==Mt.numPlanes||St.numIntersection!==Mt.numIntersection)||St.vertexAlphas!==Kt||St.vertexTangents!==ie||St.morphTargets!==Ft||St.morphNormals!==ue||St.morphColors!==Ee||St.toneMapping!==Me||St.morphTargetsCount!==Ne||!!St.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(ce=!0):(ce=!0,St.__version=G.version);let cn=St.currentProgram;ce===!0&&(cn=Nt(G,N,k),C&&G.isNodeMaterial&&C.onUpdateProgram(G,cn,St));let Pn=!1,Zn=!1,Xi=!1,pe=cn.getUniforms(),be=St.uniforms;if(at.useProgram(cn.program)&&(Pn=!0,Zn=!0,Xi=!0),G.id!==U&&(U=G.id,Zn=!0),St.needsLights){let me=Mn(b.state.lightProbeGridArray,k);St.lightProbeGrid!==me&&(St.lightProbeGrid=me,Zn=!0)}if(Pn||z!==_){at.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),pe.setValue(D,"projectionMatrix",_.projectionMatrix),pe.setValue(D,"viewMatrix",_.matrixWorldInverse);let ti=pe.map.cameraPosition;ti!==void 0&&ti.setValue(D,rt.setFromMatrixPosition(_.matrixWorld)),Vt.logarithmicDepthBuffer&&pe.setValue(D,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&pe.setValue(D,"isOrthographic",_.isOrthographicCamera===!0),z!==_&&(z=_,Zn=!0,Xi=!0)}if(St.needsLights&&(qe.state.directionalShadowMap.length>0&&pe.setValue(D,"directionalShadowMap",qe.state.directionalShadowMap,v),qe.state.spotShadowMap.length>0&&pe.setValue(D,"spotShadowMap",qe.state.spotShadowMap,v),qe.state.pointShadowMap.length>0&&pe.setValue(D,"pointShadowMap",qe.state.pointShadowMap,v)),k.isSkinnedMesh){pe.setOptional(D,k,"bindMatrix"),pe.setOptional(D,k,"bindMatrixInverse");let me=k.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),pe.setValue(D,"boneTexture",me.boneTexture,v))}k.isBatchedMesh&&(pe.setOptional(D,k,"batchingTexture"),pe.setValue(D,"batchingTexture",k._matricesTexture,v),pe.setOptional(D,k,"batchingIdTexture"),pe.setValue(D,"batchingIdTexture",k._indirectTexture,v),pe.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&pe.setValue(D,"batchingColorTexture",k._colorsTexture,v));let $n=V.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&Wt.update(k,V,cn),(Zn||St.receiveShadow!==k.receiveShadow)&&(St.receiveShadow=k.receiveShadow,pe.setValue(D,"receiveShadow",k.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(be.envMapIntensity.value=N.environmentIntensity),be.dfgLUT!==void 0&&(be.dfgLUT.value=z0()),Zn){if(pe.setValue(D,"toneMappingExposure",R.toneMappingExposure),St.needsLights&&Te(be,Xi),vt&&G.fog===!0&&W.refreshFogUniforms(be,vt),W.refreshMaterialUniforms(be,G,Gt,se,b.state.transmissionRenderTarget[_.id]),St.needsLights&&St.lightProbeGrid){let me=St.lightProbeGrid;be.probesSH.value=me.texture,be.probesMin.value.copy(me.boundingBox.min),be.probesMax.value.copy(me.boundingBox.max),be.probesResolution.value.copy(me.resolution)}bs.upload(D,$t(St),be,v)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(bs.upload(D,$t(St),be,v),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&pe.setValue(D,"center",k.center),pe.setValue(D,"modelViewMatrix",k.modelViewMatrix),pe.setValue(D,"normalMatrix",k.normalMatrix),pe.setValue(D,"modelMatrix",k.matrixWorld),G.uniformsGroups!==void 0){let me=G.uniformsGroups;for(let ti=0,Wi=me.length;ti<Wi;ti++){let Yc=me[ti];Y.update(Yc,cn),Y.bind(Yc,cn)}}return cn}function Te(_,N){_.ambientLightColor.needsUpdate=N,_.lightProbe.needsUpdate=N,_.directionalLights.needsUpdate=N,_.directionalLightShadows.needsUpdate=N,_.pointLights.needsUpdate=N,_.pointLightShadows.needsUpdate=N,_.spotLights.needsUpdate=N,_.spotLightShadows.needsUpdate=N,_.rectAreaLights.needsUpdate=N,_.hemisphereLights.needsUpdate=N}function En(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(_,N,V){let G=y.get(_);G.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),y.get(_.texture).__webglTexture=N,y.get(_.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,N){let V=y.get(_);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};let Vi=D.createFramebuffer();this.setRenderTarget=function(_,N=0,V=0){L=_,O=N,Q=V;let G=null,k=!1,vt=!1;if(_){let gt=y.get(_);if(gt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(D.FRAMEBUFFER,gt.__webglFramebuffer),K.copy(_.viewport),$.copy(_.scissor),lt=_.scissorTest,at.viewport(K),at.scissor($),at.setScissorTest(lt),U=-1;return}else if(gt.__webglFramebuffer===void 0)v.setupRenderTarget(_);else if(gt.__hasExternalTextures)v.rebindTextures(_,y.get(_.texture).__webglTexture,y.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Kt=_.depthTexture;if(gt.__boundDepthTexture!==Kt){if(Kt!==null&&y.has(Kt)&&(_.width!==Kt.image.width||_.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(_)}}let It=_.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(vt=!0);let Rt=y.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Rt[N])?G=Rt[N][V]:G=Rt[N],k=!0):_.samples>0&&v.useMultisampledRTT(_)===!1?G=y.get(_).__webglMultisampledFramebuffer:Array.isArray(Rt)?G=Rt[V]:G=Rt,K.copy(_.viewport),$.copy(_.scissor),lt=_.scissorTest}else K.copy(ct).multiplyScalar(Gt).floor(),$.copy(Bt).multiplyScalar(Gt).floor(),lt=Lt;if(V!==0&&(G=Vi),at.bindFramebuffer(D.FRAMEBUFFER,G)&&at.drawBuffers(_,G),at.viewport(K),at.scissor($),at.setScissorTest(lt),k){let gt=y.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,V)}else if(vt){let gt=N;for(let It=0;It<_.textures.length;It++){let Rt=y.get(_.textures[It]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+It,Rt.__webglTexture,V,gt)}}else if(_!==null&&V!==0){let gt=y.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gt.__webglTexture,V)}U=-1},this.readRenderTargetPixels=function(_,N,V,G,k,vt,Pt,gt=0){if(!(_&&_.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=y.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pt!==void 0&&(It=It[Pt]),It){at.bindFramebuffer(D.FRAMEBUFFER,It);try{let Rt=_.textures[gt],Kt=Rt.format,ie=Rt.type;if(_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt),!Vt.textureFormatReadable(Kt)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(ie)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=_.width-G&&V>=0&&V<=_.height-k&&D.readPixels(N,V,G,k,F.convert(Kt),F.convert(ie),vt)}finally{let Rt=L!==null?y.get(L).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(_,N,V,G,k,vt,Pt,gt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=y.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pt!==void 0&&(It=It[Pt]),It)if(N>=0&&N<=_.width-G&&V>=0&&V<=_.height-k){at.bindFramebuffer(D.FRAMEBUFFER,It);let Rt=_.textures[gt],Kt=Rt.format,ie=Rt.type;if(_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt),!Vt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.bufferData(D.PIXEL_PACK_BUFFER,vt.byteLength,D.STREAM_READ),D.readPixels(N,V,G,k,F.convert(Kt),F.convert(ie),0);let ue=L!==null?y.get(L).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,ue);let Ee=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ih(D,Ee,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,vt),D.deleteBuffer(Ft),D.deleteSync(Ee),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,N=null,V=0){let G=Math.pow(2,-V),k=Math.floor(_.image.width*G),vt=Math.floor(_.image.height*G),Pt=N!==null?N.x:0,gt=N!==null?N.y:0;v.setTexture2D(_,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,Pt,gt,k,vt),at.unbindTexture()};let bn=D.createFramebuffer(),Sr=D.createFramebuffer();this.copyTextureToTexture=function(_,N,V=null,G=null,k=0,vt=0){let Pt,gt,It,Rt,Kt,ie,Ft,ue,Ee,Me=_.isCompressedTexture?_.mipmaps[vt]:_.image;if(V!==null)Pt=V.max.x-V.min.x,gt=V.max.y-V.min.y,It=V.isBox3?V.max.z-V.min.z:1,Rt=V.min.x,Kt=V.min.y,ie=V.isBox3?V.min.z:0;else{let be=Math.pow(2,-k);Pt=Math.floor(Me.width*be),gt=Math.floor(Me.height*be),_.isDataArrayTexture?It=Me.depth:_.isData3DTexture?It=Math.floor(Me.depth*be):It=1,Rt=0,Kt=0,ie=0}G!==null?(Ft=G.x,ue=G.y,Ee=G.z):(Ft=0,ue=0,Ee=0);let de=F.convert(N.format),Ne=F.convert(N.type),St;N.isData3DTexture?(v.setTexture3D(N,0),St=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(v.setTexture2DArray(N,0),St=D.TEXTURE_2D_ARRAY):(v.setTexture2D(N,0),St=D.TEXTURE_2D),at.activeTexture(D.TEXTURE0),at.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),at.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),at.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let qe=at.getParameter(D.UNPACK_ROW_LENGTH),ce=at.getParameter(D.UNPACK_IMAGE_HEIGHT),cn=at.getParameter(D.UNPACK_SKIP_PIXELS),Pn=at.getParameter(D.UNPACK_SKIP_ROWS),Zn=at.getParameter(D.UNPACK_SKIP_IMAGES);at.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),at.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),at.pixelStorei(D.UNPACK_SKIP_PIXELS,Rt),at.pixelStorei(D.UNPACK_SKIP_ROWS,Kt),at.pixelStorei(D.UNPACK_SKIP_IMAGES,ie);let Xi=_.isDataArrayTexture||_.isData3DTexture,pe=N.isDataArrayTexture||N.isData3DTexture;if(_.isDepthTexture){let be=y.get(_),$n=y.get(N),me=y.get(be.__renderTarget),ti=y.get($n.__renderTarget);at.bindFramebuffer(D.READ_FRAMEBUFFER,me.__webglFramebuffer),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let Wi=0;Wi<It;Wi++)Xi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,y.get(_).__webglTexture,k,ie+Wi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,y.get(N).__webglTexture,vt,Ee+Wi)),D.blitFramebuffer(Rt,Kt,Pt,gt,Ft,ue,Pt,gt,D.DEPTH_BUFFER_BIT,D.NEAREST);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||_.isRenderTargetTexture||y.has(_)){let be=y.get(_),$n=y.get(N);at.bindFramebuffer(D.READ_FRAMEBUFFER,bn),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,Sr);for(let me=0;me<It;me++)Xi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.__webglTexture,k,ie+me):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,be.__webglTexture,k),pe?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$n.__webglTexture,vt,Ee+me):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$n.__webglTexture,vt),k!==0?D.blitFramebuffer(Rt,Kt,Pt,gt,Ft,ue,Pt,gt,D.COLOR_BUFFER_BIT,D.NEAREST):pe?D.copyTexSubImage3D(St,vt,Ft,ue,Ee+me,Rt,Kt,Pt,gt):D.copyTexSubImage2D(St,vt,Ft,ue,Rt,Kt,Pt,gt);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else pe?_.isDataTexture||_.isData3DTexture?D.texSubImage3D(St,vt,Ft,ue,Ee,Pt,gt,It,de,Ne,Me.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(St,vt,Ft,ue,Ee,Pt,gt,It,de,Me.data):D.texSubImage3D(St,vt,Ft,ue,Ee,Pt,gt,It,de,Ne,Me):_.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,vt,Ft,ue,Pt,gt,de,Ne,Me.data):_.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,vt,Ft,ue,Me.width,Me.height,de,Me.data):D.texSubImage2D(D.TEXTURE_2D,vt,Ft,ue,Pt,gt,de,Ne,Me);at.pixelStorei(D.UNPACK_ROW_LENGTH,qe),at.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ce),at.pixelStorei(D.UNPACK_SKIP_PIXELS,cn),at.pixelStorei(D.UNPACK_SKIP_ROWS,Pn),at.pixelStorei(D.UNPACK_SKIP_IMAGES,Zn),vt===0&&N.generateMipmaps&&D.generateMipmap(St),at.unbindTexture()},this.initRenderTarget=function(_){y.get(_).__webglFramebuffer===void 0&&v.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?v.setTextureCube(_,0):_.isData3DTexture?v.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?v.setTexture2DArray(_,0):v.setTexture2D(_,0),at.unbindTexture()},this.resetState=function(){O=0,Q=0,L=null,at.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Qh={type:"change"},Tc={type:"start"},Gh={type:"end"},Ia=new Ii,kh=new hn,H0=Math.cos(70*zi.DEG2RAD),Ie=new B,Je=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cc=1e-6,Ra=class extends ur{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:pi.ROTATE,MIDDLE:pi.DOLLY,RIGHT:pi.PAN},this.touches={ONE:mi.ROTATE,TWO:mi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new en,this._lastTargetPosition=new B,this._quat=new en().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xs,this._sphericalDelta=new xs,this._scale=1,this._panOffset=new B,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new B,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=k0.bind(this),this._onPointerDown=Q0.bind(this),this._onPointerUp=G0.bind(this),this._onContextMenu=q0.bind(this),this._onMouseWheel=W0.bind(this),this._onKeyDown=Y0.bind(this),this._onTouchStart=J0.bind(this),this._onTouchMove=j0.bind(this),this._onMouseDown=V0.bind(this),this._onMouseMove=X0.bind(this),this._interceptControlDown=K0.bind(this),this._interceptControlUp=Z0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qh),this.update(),this.state=fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Je:n>Math.PI&&(n-=Je),s<-Math.PI?s+=Je:s>Math.PI&&(s-=Je),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ie.length();o=this._clampDistance(a*this._scale);let A=a-o;this.object.position.addScaledVector(this._dollyDirection,A),this.object.updateMatrixWorld(),r=!!A}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let A=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=A!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ia.origin.copy(this.object.position),Ia.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ia.direction))<H0?this.object.lookAt(this.target):(kh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ia.intersectPlane(kh,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cc||this._lastTargetPosition.distanceToSquared(this.target)>Cc?(this.dispatchEvent(Qh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Je/60*this.autoRotateSpeed*t:Je/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ie.copy(s).sub(this.target);let r=Ie.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/e.clientHeight),this._rotateUp(Je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/e.clientHeight),this._rotateUp(Je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Q0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function k0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function G0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gh),this.state=fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function V0(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=fe.DOLLY;break;case pi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}break;case pi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Tc)}function X0(i){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function W0(i){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(i.preventDefault(),this.dispatchEvent(Tc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Gh))}function Y0(i){this.enabled!==!1&&this._handleKeyDown(i)}function J0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case mi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=fe.TOUCH_ROTATE;break;case mi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case mi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=fe.TOUCH_DOLLY_PAN;break;case mi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Tc)}function j0(i){switch(this._trackPointer(i),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=fe.NONE}}function q0(i){this.enabled!==!1&&i.preventDefault()}function K0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Z0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var $0={gravity:9.81,timeScale:.52,fallImpulse:4.6,angularDamping:.55,maxAngularVelocity:26,impactRestitution:.16,impactFriction:.55,settleVelocity:.45,resetDuration:.35},ne={IDLE:"idle",FALLING:"falling",RESTING:"resting",RESETTING:"resetting"},tv=Math.PI/2,La=class{constructor(t,e,n={}){this.p={...$0,...n},this.height=t,this.depth=e,this.comY=t/2,this.comZ=-e/2,this.inertiaPerMass=(t*t+e*e)/3,this.tipOverAngle=Math.atan(e/t),this.restAngle=tv,this.reset()}reset(){this.angle=0,this.angularVelocity=0,this.angularAcceleration=0,this.state=ne.IDLE,this._resetFrom=0,this._resetT=0}startReset(){this.state!==ne.IDLE&&(this._resetFrom=this.angle,this._resetT=0,this.angularVelocity=0,this.angularAcceleration=0,this.state=ne.RESETTING)}startFall(t=this.p.fallImpulse){return this.state!==ne.IDLE?!1:(this.angularVelocity=t,this.state=ne.FALLING,!0)}torquePerMass(t){let e=Math.sin(t),n=Math.cos(t),s=this.comY*e+this.comZ*n;return this.p.gravity*s}step(t){let e=this.p;if(this.state===ne.RESETTING){this._resetT=Math.min(this._resetT+t/e.resetDuration,1);let o=1-Math.pow(1-this._resetT,3);this.angle=this._resetFrom*(1-o),this._resetT>=1&&this.reset();return}if(this.state!==ne.FALLING)return;let n=t*e.timeScale,s=Math.min(Math.ceil(n/.004),8),r=n/s;for(let o=0;o<s;o++)if(this.angularAcceleration=this.torquePerMass(this.angle)/this.inertiaPerMass,this.angularVelocity+=this.angularAcceleration*r,this.angularVelocity*=Math.exp(-e.angularDamping*r),this.angularVelocity=Math.max(-e.maxAngularVelocity,Math.min(e.maxAngularVelocity,this.angularVelocity)),this.angle+=this.angularVelocity*r,this.angle>=this.restAngle&&this._resolveGroundContact(),this.angle<=0&&this.angularVelocity<=0){this.angle=0,this.angularVelocity=0,this.angularAcceleration=0,this.state=ne.IDLE;return}}_resolveGroundContact(){let t=this.p;this.angle=this.restAngle;let n=Math.abs(this.angularVelocity)*t.impactRestitution*(1-t.impactFriction*.5);if(n<t.settleVelocity){this.angularVelocity=0,this.angularAcceleration=0,this.state=ne.RESTING;return}this.angularVelocity=-n}};var Na=.025,Jn=.0507,ki=.009,ev=.00313,Fa=55e-5,Jh={crimson:"#EF444C",blue:"#3B7BEF",yellow:"#EFB53B",green:"#3BB86B"},jh=Jh.crimson,Vh="#F4F4F4",nv=.055;function Bc(i){return Jh[i]||i}var Xh=Na*.1045,Wh=28e-5,iv=Na*.79,sv=Jn*.011,qh=8e-5,rv=Na*.279,ov=Jn*.1345,av=Jn*.24,Av={0:[],1:[[0,0]],2:[[-1,1],[1,-1]],3:[[-1,1],[0,0],[1,-1]],4:[[-1,1],[1,1],[-1,-1],[1,-1]],5:[[-1,1],[1,1],[0,0],[-1,-1],[1,-1]],6:[[-1,1],[1,1],[-1,0],[1,0],[-1,-1],[1,-1]]};function cv(i,t,e){let n=i/2,s=t/2,r=new Wn;return r.moveTo(-n+e,-s),r.lineTo(n-e,-s),r.quadraticCurveTo(n,-s,n,-s+e),r.lineTo(n,s-e),r.quadraticCurveTo(n,s,n-e,s),r.lineTo(-n+e,s),r.quadraticCurveTo(-n,s,-n,s-e),r.lineTo(-n,-s+e),r.quadraticCurveTo(-n,-s,-n+e,-s),r}function lv(){let i=new rr(cv(Na,Jn,ev),{depth:ki-Fa*2,bevelEnabled:!0,bevelThickness:Fa,bevelSize:Fa,bevelSegments:3,curveSegments:24});return i.translate(0,0,-ki/2+Fa),i.computeVertexNormals(),i}function hv(){let i=new qs(Xh*.985,Xh,Wh,48);return i.rotateX(Math.PI/2),i.translate(0,0,Wh/2),i}var Oa=lv();Oa.computeBoundingBox();var uv=-Oa.boundingBox.min.y,fv=-Oa.boundingBox.max.z,dv=hv(),pv=new hi(iv,sv,qh);function mv(i=jh){return new gs({name:"domino_shell",color:new Zt(Bc(i)),roughness:.46,metalness:0})}function Yh(i,t){return new gs({name:i,color:new Zt(t),roughness:.34,metalness:0})}var Ua=class{constructor({color:t=jh,top:e=3,bottom:n=3}={}){this.bodyMaterial=mv(t),this.pipMaterial=Yh("domino_pip",Vh),this.dividerMaterial=Yh("domino_divider",Vh),this._applyDividerTint(t);let s=new Xe;s.name="DominoMesh";let r=new Pe(Oa,this.bodyMaterial);r.name="domino_body",s.add(r);let o=new Pe(pv,this.dividerMaterial);o.name="domino_divider",o.position.z=-(ki/2+qh/2-2e-5),s.add(o),this.top=e,this.bottom=n,this._pips=[],this._rebuildPips(s);let a=new Xe;a.name="DominoRoot",a.rotation.order="YXZ",s.position.set(0,uv,fv),a.add(s),this.root=a,this.mesh=s,this.body=r,this.fall=new La(Jn,ki),this._syncTransform()}get state(){return this.fall.state}startFall(t){return this.fall.startFall(t)}reset(){this.fall.startReset()}update(t){this.fall.step(t),this._syncTransform()}_syncTransform(){this.root.rotation.x=this.fall.angle}_rebuildPips(t=this.mesh){for(let e of this._pips)t.remove(e);this._pips=[...this._buildPips(this.top,1),...this._buildPips(this.bottom,-1)];for(let e of this._pips)t.add(e)}setData({color:t,top:e,bottom:n}={}){return t!==void 0&&this.setColor(t),e!==void 0&&(this.top=e),n!==void 0&&(this.bottom=n),(e!==void 0||n!==void 0)&&this._rebuildPips(),this}_buildPips(t,e){let n=Av[t]||[],s=rv,r=ov,o=av*e,a=-ki/2+2e-5;return n.map(([A,c],h)=>{let u=new Pe(dv,this.pipMaterial);return u.name=`pip_${e>0?"top":"bottom"}_${h}`,u.position.set(-A*s,o+c*r,a),u.rotation.y=Math.PI,u})}setColor(t){let e=Bc(t);this.bodyMaterial.color.set(e),this._applyDividerTint(e)}_applyDividerTint(t){let e=Bc(t);this.dividerMaterial.color.set(e).offsetHSL(0,0,-nv)}get hitTargets(){return[this.body]}get pivotWorldPosition(){return this.root.getWorldPosition(new B)}};var jn=[{id:0,color:"#F35533",top:1,bottom:1},{id:1,color:"#F76A1E",top:5,bottom:0},{id:2,color:"#F98B16",top:6,bottom:5},{id:3,color:"#FAB415",top:3,bottom:0},{id:4,color:"#FAE315",top:4,bottom:4},{id:5,color:"#ECD215",top:1,bottom:4},{id:6,color:"#AFCC16",top:3,bottom:4},{id:7,color:"#7BCB1D",top:2,bottom:0},{id:8,color:"#4FC83D",top:5,bottom:5},{id:9,color:"#22C55E",top:3,bottom:1},{id:10,color:"#27CC8A",top:0,bottom:0},{id:11,color:"#1FC9C7",top:3,bottom:5},{id:12,color:"#12C5DA",top:4,bottom:2},{id:13,color:"#10B6DF",top:2,bottom:1},{id:14,color:"#3198F8",top:1,bottom:0},{id:15,color:"#4F7AF6",top:1,bottom:5},{id:16,color:"#8065F7",top:3,bottom:2},{id:17,color:"#AE54EE",top:4,bottom:0},{id:18,color:"#CD4EC4",top:2,bottom:2},{id:19,color:"#EC4899",top:4,bottom:5},{id:20,color:"#ED4672",top:1,bottom:6},{id:21,color:"#EF444C",top:3,bottom:3}],Cy=jn.length;var yi={transferEfficiency:.7,sustainedTransfer:.4,impactLoss:.13,minTriggerVelocity:2.1,bisectionSteps:12,stuckFrames:8},za=[new B,new B,new B],Ha=[new B,new B,new B],Kh=new B,Dc=new B,Zh=new B,$h=new B,Qa=class{constructor(t,e={},n=null){this.dominoes=t,this.events=e,this.lastIndex=null,this.topology=n||{count:t.length,neighbors:a=>({prev:a>0?a-1:null,next:a<t.length-1?a+1:null})},this.pairs=[],this.pairsOf=Array.from({length:t.length},()=>[]);let s=new Set;for(let a=0;a<t.length;a++){let A=this.topology.neighbors(a);for(let c of[A.prev,A.next]){if(c==null||c===a)continue;let h=Math.min(a,c),u=Math.max(a,c),l=h+":"+u;if(s.has(l))continue;s.add(l);let f={a:h,b:u,dir:0,idx:this.pairs.length};this.pairs.push(f),this.pairsOf[h].push(f),this.pairsOf[u].push(f)}}for(let a of this.topology.loopEdges||[]){let A=Math.min(a.from,a.to),c=Math.max(a.from,a.to),h=a.from===A?1:-1,u={a:A,b:c,dir:h,fixedDir:h,fixed:!0,idx:this.pairs.length};this.pairs.push(u),this.pairsOf[A].push(u),this.pairsOf[c].push(u)}this.started=new Set;let r=t[0].body.geometry;r.computeBoundingBox();let o=r.boundingBox;this.halfExtents=new B((o.max.x-o.min.x)/2,(o.max.y-o.min.y)/2,(o.max.z-o.min.z)/2),this.boxCenter=o.getCenter(new B),this.contacting=new Array(this.pairs.length).fill(!1),this.blockedFrames=new Array(this.pairs.length).fill(0),this.blockedFollowerFrames=new Array(this.pairs.length).fill(0)}clearance(t,e){return this._separation(this.dominoes[t],this.dominoes[e])}placementReport(){let t=this.pairs.map(({a:n,b:s})=>({a:n,b:s,centers:this.dominoes[n].root.position.distanceTo(this.dominoes[s].root.position),yaw:Math.abs(Math.atan2(Math.sin(this.dominoes[s].root.rotation.y-this.dominoes[n].root.rotation.y),Math.cos(this.dominoes[s].root.rotation.y-this.dominoes[n].root.rotation.y))),clearance:this.clearance(n,s)})),e=t.reduce((n,s)=>s.clearance<n.clearance?s:n,t[0]);return{rows:t,worst:e,overlapping:t.filter(n=>n.clearance<=0)}}neighbors(t){return this.topology.neighbors(t)}activeIndices(){let t=[];for(let e=0;e<this.dominoes.length;e++)this.dominoes[e].state===ne.FALLING&&t.push(e);return t}_oriented(t){return t.dir<0?{i:t.b,j:t.a}:{i:t.a,j:t.b}}_orientFrom(t){let e=[t],n=new Set([t]),s=this._ownedEdges(t),r=new Set;for(let o=0;o<e.length;o++){let a=e[o];for(let A of this.pairsOf[a]){if(A.fixed)continue;let c=A.a===a?A.b:A.a;!r.has(A.idx)&&!this.contacting[A.idx]&&!s.has(A.idx)&&(r.add(A.idx),A.dir=A.a===a?1:-1,this.blockedFrames[A.idx]=0,this.blockedFollowerFrames[A.idx]=0),!n.has(c)&&this.dominoes[c].state===ne.IDLE&&(n.add(c),e.push(c))}}return e}_ownedEdges(t){let e=new Set;for(let n=0;n<this.dominoes.length;n++){if(n===t||this.dominoes[n].state!==ne.FALLING)continue;let s=n,r=new Set([s]);for(;;){let o=this.topology.neighbors(s).next;if(o==null||r.has(o))break;let a=this.pairBetween(s,o);if(!a)break;e.add(a.idx),r.add(o),s=o}}return e}pairBetween(t,e){for(let n of this.pairsOf[t])if(n.a===e||n.b===e)return n;return null}start(t){if(t==null||t<0||t>=this.dominoes.length||this.dominoes[t].state!==ne.IDLE||!this.dominoes[t].startFall())return!1;this.started.add(t),this._orientFrom(t);let e=t,n=new Set([t]);for(;;){let s=this.topology.neighbors(e).next;if(s==null||n.has(s)||this.dominoes[s].state!==ne.IDLE)break;n.add(s),e=s}return this.lastIndex=e,this._settled=!1,!0}_continueFrom(t){this.started.add(t),this._orientFrom(t);let e=t,n=new Set([t]);for(;;){let s=this.topology.neighbors(e).next;if(s==null||n.has(s)||this.dominoes[s].state!==ne.IDLE)break;n.add(s),e=s}this.lastIndex=e,this._settled=!1}trigger(t){return this.start(t)}reset(){for(let t of this.dominoes)t.reset();this.contacting.fill(!1),this.blockedFrames.fill(0),this.blockedFollowerFrames.fill(0);for(let t of this.pairs)t.dir=t.fixed?t.fixedDir:0;this.started.clear(),this.lastIndex=null,this._settled=!1}_frame(t,e,n){t.mesh.updateWorldMatrix(!0,!1);let s=t.mesh.matrixWorld;e.copy(this.boxCenter).applyMatrix4(s);let r=s.elements;n[0].set(r[0],r[1],r[2]).normalize(),n[1].set(r[4],r[5],r[6]).normalize(),n[2].set(r[8],r[9],r[10]).normalize()}_separation(t,e){this._frame(t,Zh,za),this._frame(e,$h,Ha),Kh.subVectors($h,Zh);let n=this.halfExtents,s=[n.x,n.y,n.z],r=-1/0,o=a=>{let A=a.length();if(A<1e-8)return!0;a.multiplyScalar(1/A);let c=0,h=0;for(let l=0;l<3;l++)c+=s[l]*Math.abs(za[l].dot(a)),h+=s[l]*Math.abs(Ha[l].dot(a));let u=Math.abs(Kh.dot(a))-(c+h);return u>r&&(r=u),u<=0};for(let a=0;a<3;a++)if(!o(Dc.copy(za[a])))return r;for(let a=0;a<3;a++)if(!o(Dc.copy(Ha[a])))return r;for(let a=0;a<3;a++)for(let A=0;A<3;A++)if(!o(Dc.crossVectors(za[a],Ha[A])))return r;return r}update(t){let e=this.dominoes.map(n=>n.fall.angle);for(let n of this.dominoes)n.update(t);for(let n=0;n<this.pairs.length;n++){let{i:s,j:r}=this._oriented(this.pairs[n]),o=this.dominoes[s],a=this.dominoes[r];if(this._separation(o,a)>0){if(this.pairs[n].fixed&&this.blockedFrames[n]>0&&o.state===ne.FALLING&&a.state===ne.RESTING&&o.fall.angle-e[s]<1e-5){++this.blockedFrames[n]>=yi.stuckFrames&&(o.fall.angularVelocity=0,o.fall.angularAcceleration=0,o.fall.state=ne.RESTING);continue}this.contacting[n]=!1,this.blockedFrames[n]=0,this.blockedFollowerFrames[n]=0;continue}if(o.fall.angle<=e[s]){if(this.contacting[n]=!1,a.fall.angle>e[r]){let f=e[r],m=a.fall.angle;for(let x=0;x<yi.bisectionSteps;x++){let p=(f+m)/2;a.fall.angle=p,a._syncTransform(),this._separation(o,a)>0?f=p:m=p}a.fall.angle=f,a._syncTransform(),a.fall.angle-e[r]<1e-5?++this.blockedFollowerFrames[n]>=yi.stuckFrames&&a.state===ne.FALLING&&o.state!==ne.IDLE&&(a.fall.angularVelocity=0,a.fall.angularAcceleration=0,a.fall.state=ne.RESTING):this.blockedFollowerFrames[n]=0}else this.blockedFollowerFrames[n]=0;continue}let A=Math.abs(o.fall.angularVelocity),c=yi;if(this.contacting[n])a.state===ne.FALLING&&(a.fall.angularVelocity=Math.max(a.fall.angularVelocity,A*c.sustainedTransfer));else{this.contacting[n]=!0;let f=Math.max(A*c.transferEfficiency,c.minTriggerVelocity);a.state===ne.IDLE?(a.fall.startFall(f),this.pairs[n].fixed&&this._continueFrom(r)):a.state===ne.FALLING&&(a.fall.angularVelocity=Math.max(a.fall.angularVelocity,f)),o.fall.angularVelocity*=1-c.impactLoss,this.events.onImpact&&this.events.onImpact(s,Math.min(1,A/12))}let h=e[s],u=h,l=o.fall.angle;for(let f=0;f<c.bisectionSteps;f++){let m=(u+l)/2;o.fall.angle=m,o._syncTransform(),this._separation(o,a)>0?u=m:l=m}o.fall.angle=u,o._syncTransform(),o.fall.angle-h<1e-5?++this.blockedFrames[n]>=c.stuckFrames&&o.state===ne.FALLING&&(o.fall.angularVelocity=0,o.fall.angularAcceleration=0,o.fall.state=ne.RESTING):this.blockedFrames[n]=0}this.lastIndex!==null&&!this._settled&&this.dominoes[this.lastIndex].state===ne.RESTING&&(this._settled=!0,this.events.onSettle&&this.events.onSettle(this.lastIndex))}};var Mi={RUNNING:"running",PAUSED:"paused"},ka=class{constructor(t,e={}){this.chain=t,this.hooks=e,this.state=Mi.RUNNING,this.queue=[],this.pausedFront=[],this.log=[],this._t=0}dispatch(t){return this.queue.push(t),this}hit(t){return this.dispatch({type:"HIT",index:t})}stop(){return this.dispatch({type:"STOP"})}resume(t){return this.dispatch({type:"RESUME",index:t})}reset(){return this.dispatch({type:"RESET"})}isResetting(){return this.chain.dominoes.some(t=>t.state===ne.RESETTING)}_completeReset(){for(let t of this.chain.dominoes)t.state===ne.RESETTING&&(t.fall.reset(),t._syncTransform())}canHit(t){let e=this.chain.dominoes[t];return!!e&&(e.state===ne.IDLE||e.state===ne.RESETTING)}_accept(t){switch(t.type){case"HIT":return this.isResetting()&&this._completeReset(),this.chain.start(t.index);case"STOP":return this.state===Mi.PAUSED?!1:(this.pausedFront=this.chain.activeIndices(),this._setState(Mi.PAUSED),!0);case"RESUME":{let e=this.state;this._setState(Mi.RUNNING);let n=t.index!=null?this.chain.start(t.index):!1;return this.pausedFront=[],n||e===Mi.PAUSED}case"RESET":return this.chain.reset(),this.pausedFront=[],this._setState(Mi.RUNNING),!0;default:return!1}}_setState(t){this.state!==t&&(this.state=t,this.hooks.onStateChange&&this.hooks.onStateChange(t))}update(t){this._t+=t;let e=[];for(;this.queue.length;){let n=this.queue.shift();if(n.type==="HIT"&&this.state===Mi.PAUSED){e.push(n);continue}let s=this._accept(n);this.log.push({t:+this._t.toFixed(3),type:n.type,index:n.index??null,accepted:s}),this.hooks.onEvent&&this.hooks.onEvent(n,s)}e.length&&this.queue.push(...e),this.state===Mi.RUNNING&&this.chain.update(t)}};function gv(i){return Math.atan2(i.x,i.z)}var qn=class{constructor(t,e=!1){this.count=t,this.closed=e}neighbors(t){if(t<0||t>=this.count)return{prev:null,next:null};let e=this.closed&&this.count>2;return{prev:t>0?t-1:e?this.count-1:null,next:t<this.count-1?t+1:e?0:null}}get hintTile(){return 0}edges(){let t=[],e=new Set;for(let n=0;n<this.count;n++){let s=this.neighbors(n);for(let r of[s.prev,s.next]){if(r===null)continue;let o=n<r?n+":"+r:r+":"+n;e.has(o)||(e.add(o),t.push(n<r?{a:n,b:r}:{a:r,b:n}))}}return t}pointAt(t){throw new Error("pointAt() not implemented")}points(){let t=[];for(let e=0;e<this.count;e++){let{position:n,tangent:s}=this.pointAt(e),r=s.clone().normalize();t.push({index:e,position:n.clone(),tangent:r,yaw:gv(r)})}return t}},Ic=class extends qn{constructor(t,e,n){super(t),this.direction=e.clone().setY(0).normalize(),this.spacing=n,this.length=n*(t-1)}pointAt(t){return{position:this.direction.clone().multiplyScalar(t*this.spacing-this.length/2),tangent:this.direction.clone()}}},Rc=class extends qn{constructor(t,e,n,s=Math.PI){super(t),this.direction=e.clone().setY(0).normalize(),this.spacing=n,this.sweep=s,this.arcLength=n*(t-1),this.radius=this.arcLength/s,this._side=this.direction.clone().negate(),this._forward=new B(-this.direction.z,0,this.direction.x).normalize();let r=this._local(0),o=this._local(t-1);this._offset={u:-(r.u+o.u)/2,v:-(r.v+o.v)/2}}_local(t){let e=t/(this.count-1)*this.sweep-this.sweep/2;return{u:this.radius*Math.sin(e),v:this.radius*(1-Math.cos(e))}}pointAt(t){let{u:e,v:n}=this._local(t),s=this._forward.clone().multiplyScalar(e+this._offset.u).addScaledVector(this._side,n+this._offset.v),r=t/(this.count-1)*this.sweep-this.sweep/2,o=this._forward.clone().multiplyScalar(Math.cos(r)).addScaledVector(this._side,Math.sin(r));return{position:s,tangent:o}}},tu=[[0,.6194],[.0714,.6673],[.1336,.7294],[.1978,.7893],[.2697,.8394],[.3512,.8721],[.4377,.8872],[.5254,.8879],[.6118,.872],[.6946,.8427],[.771,.7995],[.8391,.7442],[.8948,.6764],[.9399,.601],[.9732,.5198],[.9946,.4347],[.9981,.347],[.9953,.2591],[.9833,.1722],[.9589,.0878],[.9262,.0064],[.886,-.0718],[.838,-.1454],[.7867,-.2167],[.7291,-.2831],[.67,-.3481],[.6066,-.409],[.5416,-.4682],[.4766,-.5273],[.4116,-.5865],[.3466,-.6456],[.2816,-.7048],[.2166,-.764],[.1516,-.8231],[.084,-.879],[0,-.9012]];function vv(i){return i.slice(1,-1).reverse().map(([t,e])=>[-t,e])}function _v(){return tu.concat(vv(tu))}var ou=45,eu=2.4,xv=1,wv=41,Lc=class extends qn{get hintTile(){return 22}constructor(t,e,n,s=1){super(t),this.direction=e.clone().setY(0).normalize(),this.spacing=n,this._up=this.direction.clone(),this._right=new B(-this.direction.z,0,this.direction.x).normalize(),this.depthStretch=1;let r=new Ri(_v().map(([A,c])=>new B(A,c*xv*this.depthStretch,0)),!0,"centripetal");r.arcLengthDivisions=4e3;let o=r.getSpacedPoints(72).slice(0,72);this.curve=new Ri(o,!0,"centripetal"),this.curve.arcLengthDivisions=4e3,this.outlineCount=t-1,this.spanUnits=this.outlineCount-1+eu,this.loopEdges=[{from:this.outlineCount,to:0}],this.arcLength=this.spacing*this.spanUnits,this.scale=this.arcLength/this.curve.getLength();let a=new un().setFromPoints(this.curve.getSpacedPoints(400));this._center=a.getCenter(new B)}_fractionAt(t){return(t+eu/2)/this.spanUnits}pointAt(t){if(t===this.outlineCount){let r=this.curve.getPointAt(0).sub(this._center).multiplyScalar(this.scale),o=this._right.clone().multiplyScalar(r.x).addScaledVector(this._up,r.y),a=Math.sign(o.clone().sub(this.pointAt(t-1).position).dot(this._right))||1,A=wv*Math.PI/180,c=this._right.clone().multiplyScalar(a*Math.cos(A)).addScaledVector(this._up,Math.sin(A));return{position:o,tangent:c}}let e=this._fractionAt(t),n=this.curve.getPointAt(e).sub(this._center).multiplyScalar(this.scale),s=this.curve.getTangentAt(e);return{position:this._right.clone().multiplyScalar(n.x).addScaledVector(this._up,n.y),tangent:this._right.clone().multiplyScalar(s.x).addScaledVector(this._up,s.y)}}},au=66,yv=.82,nu=1,Mv=2.4,Fc=class extends qn{constructor(t,e,n,s=1){super(t),this.direction=e.clone().setY(0).normalize(),this.spacing=n,this._up=this.direction.clone(),this._right=new B(-this.direction.z,0,this.direction.x).normalize();let r=yv,o=1,a=Math.asin(r/o),A=Math.sqrt(o*o-r*r),c=[],h=(E,M,T,b,I)=>{for(let g=0;g<I;g++)c.push([E+(T-E)*g/I,M+(b-M)*g/I])},u=(E,M,T,b)=>{for(let I=0;I<b;I++){let g=M+(T-M)*I/b;c.push([E+r*Math.cos(g),r*Math.sin(g)])}},l=Math.cos(a),f=Math.sin(a),m=Math.atan2(A*f,A*l-o),x=Math.atan2(-A*f,A*l-o),p=Math.atan2(A*f,-A*l+o),d=Math.atan2(-A*f,-A*l+o);h(0,0,A*l,A*f,400),u(o,m,x,3e3),h(A*l,-A*f,-A*l,A*f,800),u(-o,p,d+2*Math.PI,3e3),h(-A*l,-A*f,0,0,400);let w=[0];for(let E=1;E<=c.length;E++){let M=c[E-1],T=c[E%c.length];w.push(w[E-1]+Math.hypot(T[0]-M[0],T[1]-M[1]))}this._pts=c,this._cum=w,this.curveLength=w[c.length],this.spanUnits=t-1+nu+Mv,this.arcLength=this.spacing*this.spanUnits,this.scale=this.arcLength/this.curveLength}pointAt(t){let e=(t+nu)/this.spanUnits*this.curveLength,n=this._pts,s=this._cum,r=n.length,o=0,a=r;for(;a-o>1;){let p=o+a>>1;s[p]<=e?o=p:a=p}let A=n[o],c=n[(o+1)%r],h=(e-s[o])/(s[o+1]-s[o]),u=(A[0]+(c[0]-A[0])*h)*this.scale,l=(A[1]+(c[1]-A[1])*h)*this.scale,f=c[0]-A[0],m=c[1]-A[1],x=Math.hypot(f,m);return{position:this._right.clone().multiplyScalar(u).addScaledVector(this._up,l),tangent:this._right.clone().multiplyScalar(f/x).addScaledVector(this._up,m/x)}}},br=[633.1,544.5,-.611,.792,617.4,571.7,-.378,.926,610.4,602.2,-.07,.998,612.7,633.4,.21,.978,622.9,663.1,.439,.898,641.1,688.4,.769,.639,668.1,704.4,.936,.353,698.5,710.3,1,.021,731.1,726.8,-.021,1,730.5,758,-.021,1,729.8,789.3,-.021,1,729.2,820.5,-.021,1,728.5,851.7,-.021,1,727.9,883,-.021,1,727.2,914.2,-.021,1,726.6,945.5,-.021,1,725.9,976.7,-.021,1,725.3,1007.9,-.021,1,724.6,1039.2,-.021,1,724,1070.7,.001,1,725.3,1102.1,.111,.994,732.8,1132.6,.392,.92,751,1158,.751,.661,778.5,1172.7,.967,.256,809.7,1173.6,.979,-.204,838,1160.4,.785,-.62,858,1136.3,.484,-.875,868.6,1106.7,.192,-.981,870.3,1075.4,-.092,-.996,862.7,1044.9,-.376,-.927,847.5,1017.3,-.57,-.822,827.7,992.9,-.68,-.733,805.2,970.8,-.74,-.673,756.4,691.3,.906,-.423,783.6,677.1,.833,-.554,807.7,657.5,.704,-.71,827.3,633.2,.545,-.838,841.6,605.5,.37,-.929,850.2,575.6,.183,-.983,853,544.6,-.006,-1,849.8,513.6,-.193,-.981,841,483.7,-.37,-.929,826.9,455.9,-.531,-.847,808.1,431.1,-.673,-.739,710.4,379.5,-.979,-.204,679.7,374,-.992,-.123,648.5,373.7,-.994,.112,618,380.1,-.959,.284,589,391.3,-.902,.432,562,406.9,-.823,.568,537.8,426.5,-.726,.688,516.9,449.6,-.613,.79,499.7,475.6,-.488,.873,486.5,503.9,-.353,.936,477.7,533.8,-.213,.977,473.3,564.7,-.07,.998,473.4,595.8,.073,.997,477.8,626.7,.212,.977,486.5,656.6,.346,.938,499.3,685.1,.468,.884,515.4,711.7,.563,.827,534.2,736.6,.639,.769,555.1,759.8,.696,.718,577.5,781.6,.737,.676,600.9,802.1,.764,.645,625,821.9,.78,.625,649.5,841.3,.787,.617,731.8,693.8,.021,-1,732.5,662.2,.021,-1,733.1,630.6,.021,-1,733.8,599,.021,-1,734.4,567.5,.021,-1,735.1,535.9,.021,-1,735.8,504.3,.021,-1,736.4,472.7,.021,-1,737.1,441.1,.021,-1,737.7,409.5,-.187,-.982,738.4,377.9,.021,-1,739.1,346.4,.021,-1,739.7,314.8,.021,-1,740.4,283.2,.021,-1,741,251.6,.021,-1,735.7,220.6,-.289,-.957,721.5,192.8,-.559,-.829,703.4,167.2,-.644,-.765,679.6,146.9,-.86,-.51,650.3,136.3,-.993,-.12,619.4,139.6,-.924,.382,592.9,156.2,-.732,.682,577.3,183.1,-.28,.96,577.1,214.2,.25,.968,592.6,241.2,.712,.702,619.6,256.6,.971,.24,650.6,256.5,.96,-.28],Ev=[[0,8],[8,25],[33,11],[44,23],[67,27]],bv=[[7,8],[7,67],[67,33],[76,44]],Pv=300,iu=[0,21,8,19,15],Au=br.length/4,Uc=class extends qn{constructor(t,e,n){super(t),this.direction=e.clone().setY(0).normalize(),this.spacing=n,this._up=this.direction.clone(),this._right=new B(-this.direction.z,0,this.direction.x).normalize(),this.strands=Ev.map(([o,a])=>({first:o,n:a})),this.loopEdges=bv.map(([o,a])=>({from:o,to:a}));let s=[],r=[];for(let o=0;o<br.length;o+=4)s.push(br[o]),r.push(br[o+1]);this._c=[(Math.min(...s)+Math.max(...s))/2,(Math.min(...r)+Math.max(...r))/2-Pv]}_strand(t){return this.strands.find(e=>t>=e.first&&t<e.first+e.n)||null}colorIndex(t,e=22){let n=this._strand(t),s=this.strands.indexOf(n);return(iu[s%iu.length]+(t-n.first))%e}neighbors(t){let e=this._strand(t);return e?{prev:t>e.first?t-1:null,next:t<e.first+e.n-1?t+1:null}:{prev:null,next:null}}pointAt(t){let[e,n,s,r]=br.slice(4*t,4*t+4);return{position:this._right.clone().multiplyScalar((e-this._c[0])/1e3).addScaledVector(this._up,(n-this._c[1])/1e3),tangent:this._right.clone().multiplyScalar(s).addScaledVector(this._up,r)}}},Nc=70,Sv=22,cu=Nc+Sv,Cv=5,Tv=.5,Ga=1.1,Bv=.3,su=1,Dv=.3,lu=36,Iv=lu-34,Rv=17,ru={2:{top:1,bottom:1}},Lv=0,Fv=0,Oc=class extends qn{constructor(t,e,n){super(t),this.direction=e.clone().setY(0).normalize(),this.spacing=n,this._up=this.direction.clone(),this._right=new B(-this.direction.z,0,this.direction.x).normalize(),this.petalCount=Nc,this.centreCount=t-Nc;let s=this.petalCount,r=this.centreCount;this.loopEdges=[{from:s-1,to:0},{from:s+r-1,to:s}];let o=Tv,a=Bv,A=su,c=Cv,h=2*Math.PI/c,u=C=>{let O=Math.PI/2+C*h;return[Ga*Math.cos(O),Ga*Math.sin(O)]},l=[];for(let C=0;C<c;C++){let O=Math.PI/2+(C+.5)*h,Q=h/2,L=Ga*Math.cos(Q)+Math.sqrt((o+a)**2-(Ga*Math.sin(Q))**2),U=[L*Math.cos(O),L*Math.sin(O)],z=K=>{let $=U[0]-K[0],lt=U[1]-K[1],mt=Math.hypot($,lt);return[K[0]+o*$/mt,K[1]+o*lt/mt]};l.push({c:U,a:z(u(C)),b:z(u((C+1)%c))})}let f=[],m=(C,O,Q,L,U,z,K)=>{if(z)for(;U<L;)U+=2*Math.PI;else for(;U>L;)U-=2*Math.PI;for(let $=0;$<K;$++){let lt=L+(U-L)*$/K;f.push([C+Q*Math.cos(lt),O+Q*Math.sin(lt)])}},x=(C,O)=>Math.atan2(C[1]-O[1],C[0]-O[0]),p=[];for(let C=0;C<c;C++){let O=u(C),Q=l[(C+c-1)%c].b,L=l[C].a;p.push(f.length),m(O[0],O[1],o,x(Q,O),x(L,O),!0,1600);let U=l[C];m(U.c[0],U.c[1],a,x(U.a,U.c),x(U.b,U.c),!1,400)}p.push(f.length);for(let C of f)C[1]*=A;let d=[0];for(let C=1;C<=f.length;C++){let O=f[C-1],Q=f[C%f.length];d.push(d[C-1]+Math.hypot(Q[0]-O[0],Q[1]-O[1]))}let w=d[f.length],E=s*n/w,M=1/0,T=-1/0,b=1/0,I=-1/0;for(let[C,O]of f)M=Math.min(M,C),T=Math.max(T,C),b=Math.min(b,O),I=Math.max(I,O);this._c=[(M+T)/2,(b+I)/2],this._pts=f,this._cum=d,this._L=w,this.scale=E;let g=d[p[0]],P=d[p[0]+1600];this._s0=g+(P-g)*Dv-.5*w/s+lu*w/s;let R=0,S=4e3;for(let C=0;C<S;C++){let O=2*Math.PI*C/S,Q=2*Math.PI*(C+1)/S;R+=Math.hypot(Math.cos(Q)-Math.cos(O),A*(Math.sin(Q)-Math.sin(O)))}this._R=r*n/R,this._ecum=[0],this._et=[0];for(let C=1;C<=S;C++){let O=2*Math.PI*(C-1)/S,Q=2*Math.PI*C/S;this._ecum.push(this._ecum[C-1]+this._R*Math.hypot(Math.cos(Q)-Math.cos(O),A*(Math.sin(Q)-Math.sin(O)))),this._et.push(Q)}}colorIndex(t,e=22){let n=this.petalCount,s=this.centreCount,[r,o,a]=t<n?[t,n,Lv]:[t-n,s,Fv],A=Math.ceil(a*o/e);return Math.floor((r+A)%o*e/o)}facesAt(t,e){if(t>=this.petalCount)return null;let n=(t+Iv)%this.petalCount;if(ru[n])return ru[n];let s=e[(n*5+3)%e.length];return{top:s.top,bottom:s.bottom}}neighbors(t){let e=this.petalCount,n=this.centreCount;if(t<0||t>=e+n)return{prev:null,next:null};let[s,r]=t<e?[0,e]:[e,e+n];return{prev:t>s?t-1:null,next:t<r-1?t+1:null}}_toWorld(t,e,n,s){let r=Math.hypot(n,s);return{position:this._right.clone().multiplyScalar(t).addScaledVector(this._up,e),tangent:this._right.clone().multiplyScalar(n/r).addScaledVector(this._up,s/r)}}pointAt(t){let e=this.petalCount,n=su;if(t<e){let m=this._pts,x=this._cum,p=this._L,d=m.length,w=(this._s0+t*p/e)%p;w<0&&(w+=p);let E=0,M=d;for(;M-E>1;){let R=E+M>>1;x[R]<=w?E=R:M=R}let T=m[E],b=m[(E+1)%d],I=(w-x[E])/(x[E+1]-x[E]),g=(T[0]+(b[0]-T[0])*I-this._c[0])*this.scale,P=(T[1]+(b[1]-T[1])*I-this._c[1])*this.scale;return this._toWorld(g,P,b[0]-T[0],b[1]-T[1])}let s=t-e,r=this.centreCount,o=this._ecum[this._ecum.length-1],a=(s-.5+Rv)*o/r%o;a<0&&(a+=o);let A=0,c=this._ecum.length-1;for(;c-A>1;){let m=A+c>>1;this._ecum[m]<=a?A=m:c=m}let h=this._et[A]+(this._et[A+1]-this._et[A])*(a-this._ecum[A])/(this._ecum[A+1]-this._ecum[A]),u=this._R,l=u*Math.cos(h)-this._c[0]*this.scale,f=n*u*Math.sin(h)-this._c[1]*this.scale;return this._toWorld(l,f,-Math.sin(h),n*Math.cos(h))}},zc=158,Uv=8,Hc=zc+Uv,hu=63,Nv=2,uu=Hc-hu-Nv,Ov=1,zv=1.06,Hv=18.85,Qc=class extends qn{constructor(t,e,n,s=1){super(t),this.direction=e.clone().setY(0).normalize(),this.spacing=n,this._up=this.direction.clone(),this._right=new B(-this.direction.z,0,this.direction.x).normalize(),this.r0=Ov,this.b=zv/(Math.PI*2),this.sweep=Hv,this.depthStretch=1;let r=this._measure(0,this.sweep);this.scale=this.spacing*(zc-1)/r.length;let a=Math.max(0,Hc-zc)*this.spacing/this.scale,A=this.r0*this.r0-2*this.b*a;this.thetaMin=A>0?-(this.r0-Math.sqrt(A))/this.b:-this.r0/this.b;let c=this._measure(this.thetaMin,this.sweep,6e4);this._th=c.th,this._s=c.s,this.curveLength=c.length,this.arcLength=this.spacing*(t-1)}_measure(t,e,n=4e4){let s=new Float64Array(n+1),r=new Float64Array(n+1),o=0,a=this._raw(t);for(let A=0;A<=n;A++){let c=t+(e-t)*A/n,h=this._raw(c);A>0&&(o+=Math.hypot(h.x-a.x,h.z-a.z)),s[A]=c,r[A]=o,a=h}return{th:s,s:r,length:o}}_raw(t){let e=this.r0+this.b*t;return{x:e*Math.cos(t),z:e*Math.sin(t)*this.depthStretch}}_thetaAtLength(t){let e=this._s,n=0,s=e.length-1;for(;n<s-1;){let a=n+s>>1;e[a]<=t?n=a:s=a}let r=e[s]-e[n],o=r>0?(t-e[n])/r:0;return this._th[n]+(this._th[s]-this._th[n])*o}pointAt(t){let e=1-(t+hu)/(Hc-1),n=this._thetaAtLength(e*this.curveLength),s=this._raw(n),r=this._right.clone().multiplyScalar(s.x*this.scale).addScaledVector(this._up,s.z*this.scale),o=this.r0+this.b*n,a=this.b*Math.cos(n)-o*Math.sin(n),A=(this.b*Math.sin(n)+o*Math.cos(n))*this.depthStretch,c=-Math.hypot(a,A),h=this._right.clone().multiplyScalar(a/c).addScaledVector(this._up,A/c);return{position:r,tangent:h}}};function fu(i,{count:t,direction:e,spacing:n,depthStretch:s=1}){switch(i){case"line":return new Ic(t,e,n);case"rainbow":return new Rc(t,e,n);case"heart":return new Lc(t,e,n,s);case"infinity":return new Fc(t,e,n,s);case"treble-clef":return new Uc(t,e,n);case"spiral":return new Qc(t,e,n,s);case"flower":return new Oc(t,e,n);default:throw new Error("unknown path: "+i)}}var Qv=28,kv=16,Gv=5,du=.022,Va=.014,pu=.0062,kc=.0022,Xa=.042,gu=.004,Vv=2.4,Xv=.75,Wv=.35,Yv=1.6;function Jv(){try{return!!(typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return!1}}function vu(i){return zi.clamp(i/Xv,Wv,Yv)}function _u(i){return(Xa+gu+Va+kc)*vu(i)}function mu(i,t,e,n){let s=new Wn;return s.moveTo(0,n),s.lineTo(i/2,n+t),s.lineTo(i/2-e,n+t),s.lineTo(0,n+e*1.25),s.lineTo(-i/2+e,n+t),s.lineTo(-i/2,n+t),s.closePath(),s}function xu({anchor:i,color:t,container:e=null}){let n=Jv(),s=new Xe;s.name="StartChevron";let r=kc,o=new ms(mu(du+2*r*1.6,Va+2*r,pu+2*r,-r*1.6)),a=new ms(mu(du,Va,pu,0)),A=new li({color:16777215,transparent:!0,depthTest:!1,depthWrite:!1}),c=new li({color:t.clone(),transparent:!0,depthTest:!1,depthWrite:!1}),h=new Pe(o,A),u=new Pe(a,c);h.renderOrder=3,u.renderOrder=4;for(let T of[h,u])T.castShadow=!1,T.receiveShadow=!1,T.raycast=()=>{},T.userData.decorative=!0,s.add(T);s.userData.decorative=!0,s.userData.reducedMotion=n,s.userData.anchor=i.clone(),s.position.set(i.x,i.y+Xa,i.z);let l=null;if(e&&typeof document<"u"){l=document.createElement("div"),l.className="domino-start-hint",l.textContent="Start here, or tap any domino",l.setAttribute("role","note"),Object.assign(l.style,{position:"absolute",left:"0px",top:"0px",zIndex:"2",pointerEvents:"none",userSelect:"none",whiteSpace:"nowrap",font:'500 12px/1.3 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',color:"#2A2825",background:"rgba(255,255,255,0.88)",padding:"4px 9px",borderRadius:"999px",boxShadow:"0 1px 3px rgba(0,0,0,0.12)",opacity:"1"});try{let T=e.ownerDocument&&e.ownerDocument.defaultView;T&&T.getComputedStyle(e).position==="static"&&(e.style.position="relative")}catch{}e.appendChild(l)}let f=1,m=new B;function x(T,b,I,g,P=null){let R=I?1:0;if(n)f=R;else{let O=R>f?Gv:kv;f+=(R-f)*(1-Math.exp(-O*Math.max(b,0))),R===0&&f<.002&&(f=0),R===1&&f>.998&&(f=1)}A.opacity=.9*f,c.opacity=f,s.visible=f>0,s.userData.opacity=f;let S=g?vu(g.position.distanceTo(i)):1,C=n?0:gu*.5*(1-Math.cos(2*Math.PI*(T/1e3)/Vv));s.scale.setScalar(S),s.position.set(i.x,i.y+(Xa+C)*S,i.z),s.userData.scale=S,s.userData.bob=C*S,g&&s.quaternion.copy(g.quaternion),l&&(l.style.opacity=String(f),l.style.visibility=f>0?"visible":"hidden",g&&f>0&&p(g,S,P))}function p(T,b,I){let g=e.clientWidth||1,P=e.clientHeight||1,R=l.offsetWidth||180,S=l.offsetHeight||22,C=U=>(m.copy(U).project(T),[(m.x+1)/2*g,(1-m.y)/2*P]),O=C(new B(i.x,i.y+(Xa+Va+kc)*b,i.z)),Q=O[0]-R/2,L=O[1]-S-6;if(L<8&&(L=C(new B(i.x,i.y-.0507,i.z))[1]+8),Q=Math.min(Math.max(Q,8),g-R-8),L=Math.min(Math.max(L,8),P-S-8),I&&I.style.visibility!=="hidden"&&I.getBoundingClientRect){let U=I.getBoundingClientRect(),z=e.getBoundingClientRect(),K=U.left-z.left,$=U.top-z.top,lt=K+U.width,mt=$+U.height;U.width&&U.height&&Q<lt&&Q+R>K&&L<mt&&L+S>$&&(L=mt+6+S<=P-8?mt+6:$-S-6)}l.style.transform=`translate(${Math.round(Q)}px, ${Math.round(L)}px)`}let d=new B;function w(T,b,I,g=Qv){if(!s.visible||!T)return null;o.computeBoundingBox();let P=o.boundingBox;s.updateMatrixWorld(!0);let R=1/0,S=1/0,C=-1/0,O=-1/0;for(let Q of[P.min.x,P.max.x])for(let L of[P.min.y,P.max.y]){d.set(Q,L,0).applyMatrix4(s.matrixWorld).project(T);let U=(d.x+1)/2*b,z=(1-d.y)/2*I;R=Math.min(R,U),C=Math.max(C,U),S=Math.min(S,z),O=Math.max(O,z)}return{x0:R-g,y0:S-g,x1:C+g,y1:O+g,chevron:{x0:R,y0:S,x1:C,y1:O}}}function E(T,b,I,g,P){let R=w(I,g,P);if(!R||T<R.x0||T>R.x1||b<R.y0||b>R.y1)return!1;let S=R.chevron,C=T>=S.x0&&T<=S.x1&&b>=S.y0&&b<=S.y1;if(l&&l.style.visibility!=="hidden"&&e&&l.getBoundingClientRect){let O=l.getBoundingClientRect(),Q=e.getBoundingClientRect(),L=O.left-Q.left,U=O.top-Q.top;if(O.width&&O.height&&T>=L&&T<=L+O.width&&b>=U&&b<=U+O.height)return!1}return C?"chevron":"pad"}function M(){o.dispose(),a.dispose(),A.dispose(),c.dispose(),l&&l.parentNode&&l.parentNode.removeChild(l)}return{chevron:s,hint:l,update:x,dispose:M,zoneRect:w,zoneContains:E}}var Gc={"domino-hit-01":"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","domino-hit-02":"UklGRjQLAABXQVZFZm10IBAAAAABAAEAgLsAAAB3AQACABAAZGF0YRALAAAAAP3/+v/y/+v/6P/m/+f/5v/o//3/CwDw/9z/+P8IAP3///8BAAAADQASAAoA/v/h/+z/LwBHAEcAdwB/AEMAHAAmAIwAGQH2AGsAXwCVALYAmwC2/z3/y/+I/6X/AAFoAAr/BABpAE3/aP9G/87+ZgBJAQMAyf+o/2X+0f4YAAAA9f+N/7z99fzt/ff+7/9yAPX/Rv/f/gn/EwAQAe4A2P8Y/4n/nP/c/qj/OwHnAB8AbADrAL8BIwIjAV0Ay//L/lH/WQDl/8r/qP+N/kv/jgDN/xgA8ACJ/9f+sf8rAWADFQAw+X388AMQAQz+NQFP/4X9YwOSBEj/9f3y/hEAEQJbAEv+mQA6AVIARgFo/6H9fwAnAUT/9P7R/GX8XwETA1AAsv8EATABXPsl+CoJlxazB7QIkiPqDqvOrrkI1/v2dQr5CZ0DARI+GxEOYAbu+W/n9/8GJi8VsPVP9jf7XQZIGRkIL+rl9EUIbQkyEDoPMfyA+8EJHgA66UXs8gebFHELWRIaFhPfY6UCv135vwuICXYF7AAmDiodvBPI/Tvr8/KIGDocIfFb5k0BFw/AGH8Ts+yH42UEFg2XCkQT0gBe9EgSCxYS9MLp3egL4grv7/Fb5Ab78xzKGgMU+BB6/k/6qAUL/7n4DQDN/4MDjA5ZA5/vUPAt+Cb/6Ae/BV4AHAiYDk4KXwS5/HT4l/6w/gbzNPI+/jgAg/Z98wr8aQYEDHcLbwVnAMcBUwTTAv3/EgCxBcYJ3v/c8rn3OQUoCjMJGwJ99hn3dgNICx0MBQTP9PXyKf66Ae8C6wdrA/P5Q/dt91b88QX7BrcAJP3J+gH82gImBhsF0ATqAVX+CQBUA5QDRgAt+/H5hfxW/ogB7gRAA///Q/1Y+gz+vAWpBcIAUfxz9jD2YP2lADkACgGQ/p77+fym/af+wgFGADH9+/6gAGcBrgN3AiAAmAGaATgB8gS1BUQCWwFEAN79uf5b/9D9J/57/vT9ff+//+X9Dv57/cP68/pE/bn+YADEAHT/sf/BADwBtgLsA00D+wHt/9D9u/2a//cCXAY/BocCwv2r+WX5Cv3G/5gALAHGALMA5wG1AcwAwwBN/3j9Dv4h//D/tACU/gv7vPpm/Bj+FgHMA4MDggFvAE8BDgPvAhQBywD+AS0CKwL0ApUCRQC3/XD83fxW/sT/vgArAboAlv+z/vr+KQCGAZ4CNQLw/3/+Ff9P/yv/OgDUAFUAqgAHAV4ABQDP/+b/4wFrA0ICYgGiAQ0BFwEyAuEBugDO/1P+uf2P/p3+cP4K/9z+0P4kAKgAMwANAPb+3/32/vD/X/9G/3L/Xf9xAPMBqgIiA7gChgGHARsC2wHPAdEBzwDY/33/Wf/F/xIAgP8l/zr/Hv9j/5//0f4O/h/+av4g/y4A6gBYAf8Azf92/xoANAA3AJQANQCY/8H/CQA5AHQAIAC2/83/q/+g/18AlgCh/9H+RP5C/Zn8Nf29/nUAhQEZAUX/Rv2i/LX9Yf9eAEIAXv+T/sf+1f+rAOkABwHMAN7/Sv/e/9AAmAHSAdQA3/8nALj/Bf7C/cf+Qf8xAGYB9wAoABAAO/9o/rr+pv5r/mb/IwBBAN0ApAB3/5D/SgBUAK0AoAAt/2P+Jv8sAEQBpAGhAGAApAFBAiMCLAJkATEANADMAN8AuwBcAKj/Dv+J/hP+Cv47/jr+Mf6l/rX/qwDgANwAEwH6AJkAiwCcALAAQQH0Af8BwQENApICVgJSAV0Auv9b/3T/h//v/lf+ef7z/ln/Yv/Y/nT+xv4h/zf/Yf9Y/wT/Hf/x/98A+gAnAJ////9iAIkAKQHlAdUBFAGFAOMAzwEvAuUBqAGTAZABaAGaAJT/Iv/Z/mv+Wf5Q/uL9qP0I/tL+r//h/2L/Tf/b/wsAm/9R/7T/JwDX/1f/nf9aACUBzwGRAWMAQf+F/qv+OQDhAUUCzwG3AAz//P0T/q7+d/8pAGsATADR/zr//f7f/gL/2/9gAOH/Yv8K/43+5f79/7oAFgHNAKn/+v5j/24A8AF+AgoBSP89/qj9kf5NAAoBCwINAw4BLP4g/s/+o/5K/7L/+/46/+T/i/+d/8v/qf46/pX/kACjAHgA6f+z/0EAggCXAPwA1QAaAEv/Vf6J/ooArQH/APgAzAHmAcoB0gF7AWoBXAF9ADQAlgB7/zL+FP/7/zD/kf7q/qf/iwB2AJr/y/9wAGAAdQA1ADH/kP9HAQQCHAL5AaIAhP8UAIoBUgPlA5MBJ/98/38AlwC1AI0Avv/b/in+av54/5b/Uv/0//T/Gv+J/5sAdACR/+3+Df8dAP4A5ABbALr/VP97/6r/x/8AAPH//P9hAFUAdgAyAdcAzP8YAJEA+P+K/0r/zf64/oD+X/6+/xABxwBqAAwA3v6I/l3/8/+xADsBVACy/4QA+gCvAIsACQBH/y//Uv8+/1L/df94/6X/EABdACEAbf+p/jH+if6B/7n/DP/o/kr/af+p/xYAPQBJAAkAPP+Z/oP+E/9kAE0B+gBsACsAHAC4AEYBsgDl/5b/gf8JANEAvQBZADQAp/9A/9X/fQBrANj/Mv9d/50AvgHfAScB7/8G/xL/c/9x/2//wP/y/+//EQDq/xD/lf4L/1b/O/96/7//9P+CAMAAnQDuABYBxQDoAL8ApP8p/4H/mv8QANEAowAAAGf/zP5v/ygBzgFzASUBRQAj/8f+w/7x/n7/f/8f/3L/AgBRALMArQAyACgAQgAJAFEAFwFHAfEArAA9AKn/i//s/1EAsADPAEMAyP8gAFUA2v/J/yAA8/+z/7T/m//1/5gATACj/6n/nf9i/9n/ZwBYADMAPABeAJMAWACn/07/jP8SAIsAeAALAPD/+//x/xkANgAAAPv/MgAtAAoA9//I/7D/6P8rAFIAggCaAFgA6f+2/8D/xP/F/+P/AwAMAAMA8P/n//f/+//E/1r/IP92/xUAaQBYAAIAlP94/8f/AgDq/6b/dP+X//b/IAAQAAAA4v/M/9z/5f/Y/+n/IABiAIIAXgA6AEoAUgAzAAYA0f+d/3v/d//C/y0ARgAtAC8AKAAlADsAHwD3/xkAIADX/7r/1P/p/xYAMQAFAPX/IAAzAB8A/v/S/87/AgAjAAcAyf+m/+f/agCxAIoAIQC1/5L/w//v//r/IQBFACYAAAABAPb/4//y//H/2/8DAD8AMAAVACAAFwAIABIA///k/wIAEwDq/9H/3//6/yEAOAAyADEALAANAPr/7//T/8j/1P/K/77/0v/l/9v/xP+w/7r/7f8gACwAJgAqACQABADq/+7/BAAbACkAJAALAPb/9/8OACsAMQAdAAAA7f/u//7/CgAVABwAEgD4/+H/2v/l//T//f8LAB8AFADo/8z/3P8DACEAIwAQAP3/8v/v//j/DgAhABsABQD6//n/+f8DABIADwD8/+X/2f/k//T/9v/3/wAAAQAAAAAAAQAHAAwAAADx/+3/6f/u/wAACAAJAA4ACwACAAoAFQAQAAgAAQD5//n//v///wQABQD7//f//P/5//X/+v8AAAYACAABAP7/AAD/////AQAAAP//AQABAAAAAAAAAAAAAwAFAAQAAwAAAP7//v///wAAAQACAAIAAQAAAP///v/+/wAAAwADAAEAAAAAAP7//v8AAAAAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=","domino-hit-03":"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GQARAPr/4v/N/7v/vv/f/wUAGwAdABMAAQD9/w8AKAAwACUAGQAVABMADQAGAP3/8v/w/+z/1f+7/7z/zv/b/+L/5v/e/9X/6v8QACAAEADu/8f/rP+x/8j/zP+3/6z/v//l/wIABwD6//b/DAAwAEQAQQA3ACwAHgALAP3//f8SACoAIQDu/7z/uP/V//D//v/2/8//pf+h/8T/5f/x/+//7f/z//3////0//D/BwAnADEAIwARAAwAGAAmACAADAAKAB8AKAAMAN//uv+n/7T/3/8EAAQA8f/i/+b//v8gADAAGQD2/+b/7v/7/wEA/v/z/+r/4v/Y/9D/2//2/xAAFQAGAPH/7v8EACMALAAZAPv/5f/d/+T/7//v/+n/7/8DABQAGQAUAAYA9P/q//H/AQALAAIA6v/X/9T/2//l//f/BQAAAPH/7v/z/+v/3v/g/+X/2v/R/+P/BgAaABsAGAARAAIA+f/9/wMAAQD+/wEADgAbACMAIAASAAgACgAZACIAGAAAAPD/6//i/9T/0v/f//f/GgA7AEIAMgArADkARQBDADgAJwAQAAIAAwAGAAQACgAVAAkA6//d/+3/BgAgADMALAAGAOH/1v/k/wIAHgAlABQAAAD+/w4AMgBRAFQARAA3ACwAFgAFAAMABQAAAAAACwAYABgAEQAFAPn/9/8AAAAA7P/d/+j/9//7//r/8v/U/7P/vv/4/zAARQAzAAsA5//i//f/DwAdACAAGgAPAAYAAwACAAAA+f/z//T/+P/8/////f/2//3/FAAiABkADQAFAPj/7v/2//3/7P/S/8j/0v/l//f/AgACAPr/8v/z//b/8P/o//P/BgAGAPL/3v/S/8z/0f/c/93/1v/d//n/GAAuADAAJQAaABQAFgAZABkAFQANAAAA9f/5/wwAGAAKAPL/7f8HADAAQAAkAPP/2P/m/w0ANAA8ACAA//8CACoASwBBABcA9v/z/wcAHQApACwAJQAeABkADAD6//H/+/8BAAAA/f/8//P/7P/p/9//z//R/+b/9f/3//b/9P/x//T//f////X/6//w//r/+//1//b//v8CAAAAAAAJABEAEgADAOj/zP/E/8//3v/l/+f/7//4//v//f8IABgAHAASAAIA9P/r//L/AgAHAPj/4P/T/+L/CQAqACMA/P/b/9n/8f8IAAsA7P+7/6H/sv/W/+n/5P/g/+v//f8PAB4AFQDw/9X/4P/+/w4AFgAVAPv/0//E/9f/8/8HABgAHAAGAOv/6v8BABIABgDq/9H/x//T//b/EwAUAAAA9v/8/woAGQAlACkAIgAYABUAHgApACkAGwAJAAEADwApAC0AEgDz//H/BwAgAC4AIQD8/9v/5f8PAC8ALAATAPj/6v/y/wQADAABAPL/6f/d/9P/1//o//j//f/4/+z/6P/7/xoAKQAYAPn/5//s/wAAEwAYABIADgAYADAARABEADIAIAAYABcAFgATAA0ABQD7/+//6v/q/+n/5v/j/+v//f8NABMADwADAPn//P8NABgADgACAAUAEQAbAB0AFgAJAAEAAAACAAUACgANAAYA9f/c/8r/zv/j//X/AQAJAAoAEQAgACkAJAAgACMAGgAEAPX/9/8FABkAJQAWAPb/5P/u/wgAGwAdABcADwAFAPz/+P/6//z//v8AAAMACQATABUACgD+//7/CAAWABwAEQD9//L/+P8HABQACADn/83/0//z/xMAIAARAPH/4v/s//3//v/t/9r/2v/v/wcAEgAOAPz/6//t/wYAHgAlAB0ACgD0/+7/AAAVABQAAQDv/+v/+f8LAAYA7f/W/9X/4v/n/+H/2P/V/9n/3//d/9L/0P/h//r/CwAPAAQA9v/5/xkAQwBUAEUAJgAOAA4AIwA1ACoAAgDU/8f/4/8IABEA+v/T/7L/sP/T/wAAFgAQAAAA9//3//f/9f/0//j/AAAPAB0AGgAFAPL/8f///xIAIgAiABIA///2//v/AwAEAAMAAwAAAPj/9P/w/+L/1v/e//T/AwAGAPr/3//K/8//6f8GABkAGQAJAPn/7f/p//H/+v/2//f/BwAPAPz/5v/i/+z/9v/9//r/6v/c/9n/5//9/wgA/v/s/+H/4//2/w0AFgALAPv/8P/s//j/BgAHAAAA//8BAAMAEQAgABwADwASACAAIgAUAAAA8f/s//H/+v/9/+3/0//O/+T/9P/u/+v/8//6/wAAEAAgACoALQAqAB8ADwABAP7/DAAfAB4AEgAEAPP/6P/w/wMACgAGAAQAAQD+/wIADAAPAAsACgAOABIACgDz/+D/3//v/wkAKQA4AC4AHwAZABkAHwAsACkAFQAIAAcAAQD8/wsAJgAqABcAAwD9//v/9//1//X/8v/v//v/DgAWABcAGQAfAB8AHQAbABUACQAAAPX/6f/h/+f/9/8CAAEA/P8AAAwACQD//wAADwAZABkAEgAJAAgAEwAkAC0AJAAOAPv/9f/1//P/8//3//D/3v/Y/+r/BQAUAA0A9P/Y/9L/6/8QACUAGwD+/+T/4P/1/xAAIQAeABEAEQAlADgAOgArABoADgAHAAgACwAAAOf/2v/b/9v/2v/h/+v/6P/j/+j/9v8GABUAFwAIAPP/6f/w////BAD9//H/5v/e/97/7f8AAAMAAAAEAA0AEQATABcAGgARAAAA5//S/87/3v/1/wAA/P/v/+j/6v/z////AwACAAYAFgAiABgA+//g/9j/4f/y//7/9P/a/8j/0f/n//P/8f/v//T/AAAQACAAIAAMAPL/3//j////HgAoABMA7P/G/7j/0v8CACQAJwASAPj/4v/j//b/AAD5//f/CQAcAB0ACwD4/+7/9f8IABwAIgAUAP//8//1//b/8//z//b/8P/g/87/z//r/xAAJQAjABgADAACAAIABwADAPf/8P/5/wsAFQAOAPr/5v/b/97/7f/8/wAAAAAEAA8AHQAlACQAHQAaABoAFwAOAAIA+P/w/+3/7//4/wcAFQARAAQA/f8DABIAIwAdAPj/z//E/9f/9/8VACMAHAAQABAAHgAqADAAMQAsABsAAgDw/+r/6f/n/+v/8//u/+L/6f///xAAGgAfABwAEQALAA8AEwAMAPv/6//p/+3/6P/X/8P/uv/J//L/FwAdAAoA+f/4/wgAHgAfAAsA//8MACcANwAzACYAHAAWABEACgD//+//4f/f/+z//f8MABUAEgAFAP//BwAZACUAHQAHAPf//P8MABUAEAAGAAEA//8AAAEABAAAAPX/7f/w//j/+v/9/wEABAAFAAgADAALAAYA+//v/+///f8MABIACQD3/+L/1v/d/+3//P8DAAQA///8//3//v/7//b/8f/z//z/BgAFAPn/6v/o//X/CwAeAB8ADwD///n/+P/0//H/9f8DABEAFQARAAoABAD+//b/8P/s/+7/+P8DAAUA/P/u/+3//P8LAAwAAADy/+//9v8FABgAIAAVAAMA+//7//n/9//7//3/9v/u//L/+v8AAAcADwAWAB0AHgARAP7/9f/7/wQACgAJAAEA+v/2//n//f/9//r/9P/u/+f/5v/y/wUAEQAUABMAEQAOAAgAAwD///P/5f/g/+f/8f/3//j//P8AAAcAEwAgACMAFgAEAPr/+v/8//n/9v/3//j/+/8DAAwADgAIAP7/8v/n/+D/3f/e/+X/7P/t/+r/6f/p/+f/5//r//D/8//2//v//P/1/+n/6P/7/xEAFgAGAO//3v/f//b/EgAeAA8A+P/u//P//f8HABQAGwAVAAoAAgD9//v/AgAPABEACQAGAAkACQACAP3/AAADAAAA+//4//f/8//0//z////5//P/8v/x/+3/8f/6/wMADwAZAB8AIAAdABwAIAAlACEAFQAFAPj/8v/5/wQACgAFAP////8HABMAGQAWAA0AAwD///z/+//3//r/DAAiACQACwDt/+f/AAAhADQANQApABwAGgAjACUAFgALABAAFQAPAAIA+v/2//b/+v/9//n/9f/+/w8AGgAWAA0ACQAHAAcADQANAAAA7//s//X//v8JABoAIwAcAAwABQAHAAkACwAKAAMA+f/3/wMADwALAP////8OACIANAA9ADMAGAACAAIADQAQAAcA/v/8/wAABQAGAPr/5f/W/9n/5f/q/+v/6P/h/9r/2v/k//T/CAAbACAAFAABAPf/9v/9/wcAEgAQAAEA8v/u//X/AAAFAAEA8f/g/97/7P8AAAgACAAGAAgACwAKAAQA+v/w//D/+/8GAAgAAAD5//X/8f/u/+3/8//7/wMACQAIAAEA/P/8////AwAKAA4ACQD8/+7/6f/x/wIAEQATAAQA9P/q/+z/8f/4//3/+//z/+r/5//m/+T/4//m/+z/9f/8////+f/x/+7/9/8CAAcAAwD8//n//P8BAAEA+v/u/+v/9f8CAAoACQADAP7/+v/3//X/8f/u//D/8//0//L/9P/5//v/+//6//z///8AAP3/+P/1//f//P////z/9f/w//D/9//+/wAA/P/1/+//7P/w//n/AAABAP///P/7////BAALAA0ABwD///f/8f/t/+v/7v/1//7/AwADAP///P/+/wMACQALAAYAAQAAAAAAAgAEAAgADgAUABcAFQAPAAkABAABAAAAAAD///v/9//3//r//P///wAAAQACAAQABwAHAAQAAgACAAQABgAJAAkABwADAAAAAAACAAQABwAKAAsACgAJAAcABQAEAAIAAAAAAAMACgAPAA4ACAACAAEABgANABAADAAFAAAA//8AAAQACAAIAAUAAAD+////AgAHAAkACAAFAAIAAwAFAAYAAwABAAAAAAAAAAIAAgAAAAAAAgAGAAcABQACAAIABAAHAAkABwABAP3//f8CAAgADAALAAcABQAHAAkACQAGAAIAAgADAAQAAQD/////AQAFAAUAAQD8//n/+//9//3/+//7//3/AAACAAIAAQAAAAAAAQADAAMAAgABAAEAAgACAAIAAQABAAEAAQACAAIAAgABAAAAAAABAAEAAQAAAP////8AAAEAAAD/////AAABAAAA/v/8//3/AAACAAEA/v/6//v//v8BAAIAAQAAAP//AAABAAIAAQAAAP///v/+//3//f/9//z//P/8//z//f/9//3//v/////////+//z//P/9////AAD///3//P/8//3///8AAAAA///+//////////7//v/+////AAAAAAAA///+//7///8AAAAA/v/9//z//P/9//7///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////AAAAAAAAAAD///7//f/+//7//v/9//3//v///wAAAAAAAAAAAAD//wAA////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAAAAAAAAAAAAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=","domino-hit-04":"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","domino-hit-05":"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x//Y/w4ANAAzACUAIAAgABYA///v//z/HAA7AEUAMQASAAkAGQArACwAGAACAP7////s/9T/2v/0/wUABQD0/9L/wP/V//z/EwAVAAsA/f/z//D/7P/s//3/GgArAB4A/v/k/9//9f8XAC8ALwAdAAQA6P/X/93/6//w//P/9v/o/8f/qf+m/8r/BwA9AE8AQQAeAP7/8v/6////+//z//D/+/8OAA0A8P/S/87/3P/2/wwADAD7/+r/4v/p/wYAJwApAA0A7//d/9r/3//k/+j/8f/4//X/9P8AABcAJQAlACAAGgAHAOX/z//e/wMAJgA1AC0AFAD8/+3/6//0/wIADgAVABQADQAFAAMAAgD+////AgAAAPn/8P/k/+H/9P8QAB8AGAACAPP/8/8AAAoAEAASAA8ABAD0/97/0f/Y/+7/BQAXACUAKQAiABIAAgD9////BQALAAsA///t/+T/5v/u//v/AwAAAPX/7P/r//L//f8DAAIA///1/+f/4v/s//7/DAARAAoA/f/y/+7/8//+/wIA/f/0/+3/6P/p//H/+P/7/wAACAANAA0ABAD7//f/+v/9//7/AwAJAAsACAACAPv/9f/3/wAADAARAA4ABwADAAIACAARABEACgADAAIAAwAGAAoACwANABIAFgAXABoAGwAUAAcA/f/2//f///8IAAoABAD+//7/AgAHAAkABwAEAAAA/v8BAAgADAAMAAgABAAFAAkACwALAAgAAwD///z/+v/2//b/+P/8//7///8AAP//+//4//r//v8AAAEA///5//b/+P/+/wIAAwABAP3/+v/6//z//v/+//z/+P/3//n//P///////P/6//r/+//7//n/9v/1//j//f8AAAAAAAD+////////////AAAAAP///v/+//z/+//8//7/AAABAAMABAADAAIAAAAAAAAAAgACAAEAAAD/////AAAAAAAAAQACAAIAAQAAAAAAAgAEAAQABAACAAEAAAAAAAAAAAAAAAEAAQAAAAAAAAAAAAEAAQABAAAAAAAAAAAAAAAAAAAAAAABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=","domino-hit-06":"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","domino-hit-07":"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","domino-hit-08":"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","domino-solo":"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9/8LAA0ADAARABwALgBBAEwATAA6AB0ADAAWADEARgBDACkAEQAPAB0AKgAyADEAMgA6ADgALQAhAA8A/v/9/w8AJgAyACsAFwAFAAAAAQAEAAAA8f/m/+b/7v/5/wcACgD+/+r/5P/t//3/BwALAP//8P/u//P/6P/P/8H/zP/u/wgABQD0/+j/4//g/+P/4//X/8z/0f/g/+3/7P/f/87/w/+2/6n/ov+r/8H/0f/S/8z/y//N/87/1P/i/+3/5f/K/7P/sf++/8n/zf/E/7P/sP/A/9H/2v/W/8z/1v/2/w4ADwAJAA4AIwA8AEIALwAfACMAIwASAAMABgAaAC4AMwAhAAMA9P/8/xAAJQAtACoAMABFAFkAYQBdAFEARAA9AD0ARQBQAE0ASgBYAGcAYwBSAD4AMwA/AFUAYwBtAHUAcABkAFMAPgA8AEwATgBJAEMANwA1AEYATwBFAEEARABGAEgAQQAvACIAHQAeACEAIAAgACgAKwAkACQAIgARAAIAAwAOABsAGAD+/97/1P/j/wAAGQAZAAcA7P/O/7j/sv+7/9H/6v/5//r/6v/Q/8D/wf/C/8b/0f/W/9D/y//K/8//3f/p/+7/8f/s/+b/7//8//v/7v/f/9b/2P/h/+D/2f/X/9z/7f/+/wAA8f/e/9P/0//b/+T/6//l/9f/0//e/+3/+/8GAAIA8//t//b/BAAQABwAJQAmABYAAADw/+3/8//5//n/+P8AAAkABAD0/+n/7v///wgABwAEAAoAFAAWAAwA/P/3//7/AAD5//H/7//w//b/9f/y//T/+f/5//n/+f///woACQD1/+H/2f/Q/8j/xP/I/9v/9v8GABEAHQAcAAsA+//x/+//9//3//H/8v/+/wYAAgDz/9v/y//L/9b/5//3/wEACQAKAAMA+v/y//T/AgAPABEAEAAWAB8AKgAtACQAGQARAAoACwATABYAGQAaABAAAQD9//7/BAAXACYAGgAAAO3/8/8QADYARwA4ABsADAAMAAoACQANAAwACQAVACsAMgArAB8ADwD9//X//P8HABIAIQAyADkAMwAtACQAHgAjACwALgAuACMACwD7//3/CAAUACAAKQAsACkAGwAKAPf/5//m//n/BwAMAAkAAAD4//r/9f/o/+L/6f/x//T/7//j/9n/2//g/+P/6v/x//P/6f/a/9L/2v/n/+z/6P/S/7b/rP+5/8n/1//j/97/x/+0/7H/vP/U/+z/8f/q/+r/6//o/+T/5f/n/+z/8v/u/+L/4P/m/+v/6//u//D/7P/t//H/9f/8//7/8//1/wgAFgAdACoALwAuADcAOQAvACoALAArACkAJAAXAA0ADQARABcAIwAtADAANAA8AEYARwBBADkALAAZAA0ADgAXACUAMAAjAAgAAwAcADoASwBIADkAJwAdAB0AHwAcAAsA9v/w//n/AQAIABMAFwASAA8ADQAEAAMADwATAAgAAAAAAAEAAAD7//H/5//h/+D/4v/f/9b/0v/b/+3/+v/0/9z/xP+9/8z/5f/u/+j/3//Y/9H/2//t//P/6v/k/+D/2v/U/8//y//J/8v/0P/Z/+D/5v/q/+n/5v/1/wcAAwDw/+D/0P/N/9//7f/o/+P/5f/n//L/BQATABgAFAAGAP3//P/2/+3/7f/3/wsAIgAlABQA+//a/8r/4f8BABIAHwAkABcAEAAdACUAHwAWAAsAAAD+////+//2//z/CAAPAA8ADwAOAAYAAwAMABcAFwAVABAABwAAAAMAAADr/9f/3f/z/wcAFwAWAAUA+P/z//L/8f/w/+j/4//n//H/9//6//n/8//u/+3/8P/w/+b/3P/P/8T/yv/Y/9n/0v/N/7//tv/G/9r/3//h/9r/xP+4/7//0P/n/wAABADw/9v/zP/F/83/3//u/+r/0v+6/7T/x//o/wAABgD///D/5f/m//T/AAALAA4ACQAFAAUAAAD5//r//v///wEACAAKAAsACgABAPv/AwASAA0ABQAJAAkABAAJABMAGAAjACcAFwAKAA4AEwAZACIAIwAdABkAIAAqADUAPwBMAFsAXgBNADUAJAAoADwASQBCADYALQAqACwALQAvADkARgBIAEUATQBhAG4AcABrAF4ASwA9AD8ATQBWAE4APQAxAC8ANQA7ADoAMwAyADYAOAA3ADwARABMAE8ATABCADUAJQAXABQAGwAdABUAEQARAAwADgAhACwAHwAMAAIAAQAQACMAJAAWAA0ABwABAAUADQARABEAGAAgACAAFAAHAAUADQAQAAkA/v/v/+X/5f/g/9b/2P/i/+T/3v/Z/9H/0P/n/wAAAwD5/+//6P/o/+z/5//a/8//x//K/9T/1P/H/73/vP/J/9//7f/s/+j/3//U/9P/2P/U/8//0v/b/+X/6//i/9r/4v/0/wUAEAABAOL/zP/G/8j/1f/g/9//1f/S/9H/z//O/9P/3//p/+7/7f/j/9X/zv/K/8H/vv/M/+P/7v/w//T/8//n/+H/4v/d/9P/0P/Q/9X/4//0//n/8f/h/9L/0//c/9//3f/e/+P/7//1/+//5//e/9X/0//W/9H/zf/S/9r/5v/z//X/7//0//v/+P/z/+7/4//U/83/0v/c/93/2P/c/+P/5f/j/+X/5//t//7/BwD9/+//7v/s/+P/3f/g/+f/7f/2//r/+f/y/+r/6P/0/wgAGQAcABMACgAHAA0AEwAaACMAJwAhABkAEgAPABAAGQAjACwAOABGAEMANgA6AE4AWQBSAEEALwAmAC4AOwBFAEgAQwA9ADwAOwA7AD0AQABAAEMARgBHAEgARwA5ACIAGAAiADEAOQA4ADEAKwArAC4AMwA0ACMADAAHABUAIwAlACEAGQAQAAwADgAWABwAHQAUAAQA/f8AAP//+//5//f/9f/6/////f/5/+//4P/d/+n/8f/z//b/+v/5//j/+v/6//r/9f/n/9z/3f/j/+H/2P/T/9H/1P/c/+X/6f/s/+7/6v/e/9D/xP+8/73/xP/O/9T/1//X/9P/zf/K/8//3P/p/+3/6v/l/+f/8v/8//j/7v/r/+v/6v/t//P/9/8AAAsADgAPABIADAD9//P/9v8AAA0AEgAFAPf/+v8HABIAGQAgACIAFgALABMAIQAnACwALgAkABoAHAAgABwAGwAjAC0ANAAwACEADwAHAA4AHgAoACUAHQAdAB8AHwAlAC4AMwAxAC0AJwAoADMAOAAzACsAHwAMAAIAAwD/////DQAZABMACAACAAAABQALAAgA+f/r/+b/5//s//L/9f/y/+7/6//m/+T/6P/n/9//1v/P/8n/x//J/8v/0//Z/9v/2f/X/9v/6f/2//f/6f/W/8r/z//e/+P/3P/X/9f/2//p//j/+//7//z/9f/r/+n/7P/s/+r/5P/Z/9f/6f8AABEAIAAiABMAAAD0//b/AAAPAB0AJQAoACsALgAoABwAFgAdACgALAAtACoAIwAaABcAFAAMAAsAEwAXABMAEwARAAgAAQAGABQAJQAwACgAEgAEAAMABQAIAAkABAD9//v/+v/4//7/DQAeACYAIwAYAAwACQAKAA4AEAALAAsAEwATAAoABgAMAA4ADgATABUAFAAXABQABwACAAoADQAHAAUAAgD+//z//v8BAAcADwAQABEAGQAXAAkAAAD8//r/AAAHAAAA9//z//D/5//l//D/+v8AAAQABQAGAAcABwADAPz/8f/t//f////+//z/9f/r/+r/7f/t/+r/6f/o/+X/5//s//X/AQAHAAEA+//6//b/7//s/+f/5P/u////AAD1/+z/5P/Z/9j/4//p/+r/6v/r/+b/4P/k/+3/8v/t/+j/5f/g/9j/1//c/97/3v/f/97/2P/c/+f/5//V/8H/tv+9/9H/5f/o/9//0//J/8v/2//p/+r/4f/S/8X/yv/e/+7/7//x//P/8P/y//v//v/9/wUAFAAXABEADAAOABUAGwAdABoAFAALAAoAEQAXAB0AIwAjAB8AKAAyACkAGgAXABkAHAAnADAAKwApAC4ALwAyADsAPAAxAC8AOgA7ADwARAA+ACgAGAAWABYAGAAgACcAKAAhABQABgAGABMAHgAoACwAKAAfAB0AGwAZABkAFwASAA8ADgAHAP3/+v///////f/9//v/9//4//f/8P/o/9//1//V/93/5//o/+X/3//U/83/0f/Z/9z/3P/b/9n/1v/U/9X/2v/h/+r/7//o/+D/4v/r/+n/4v/f/9v/1v/c/+X/4P/U/9D/z//S/+H/8P/v/+f/5P/l/+b/6//s/+n/6P/u//T/+P/4//L/7v/y//n////+//n/9f/3//3/AAABAAMAAwAJABIAGAAXABMADAAFAAYACgAKAAoAEgAaACcAOQBGAD4AKgAYAA8ADwAZACkAMAAuACgAIwAfAB4AIgAqADIANAArAB8AHwAnACUAGwAXABwAHQAZABYAFAAVABcAGQAYABkAIQAoACUAGgAQAAYAAQAEAAwAEQAPAAcA/P/2//z/AQD///z/+f/z//H//f8JAAwADAAEAPD/4v/o//P/+v8AAAEA/v///wQAAgD6//X/8v/v//L/+f/3//D/7P/t//D/8//2//f/9f/y//X///8BAPv/9//6/wAACgAUABcAEQAJAAAA+f/0//D/7//z//v/AwAOABEACAD+//z///8CAAQA/P/r/+L/4P/d/9r/4P/p//T/AQALAA4AEQARAAgAAAADAAkADAAMAAoAAQD+/wIADAAQABAADgAMAAYABAAGAAsADgATABYAFgAYABsAFQAJAAUABAD///r/9//1//f//f8CAAYADwAXABcAEQAFAPf/8v/5//7///8AAAIAAAAAAAUABwAKAAwABwACAAcADQALAA0AEwASAA4ABwD+//P/9P/8/wIABQAFAAAA9P/s/+//8//0//P/9P/0/+//5//g/9//4P/g/9z/3//n/+//7//x//f/AAADAAAA9f/r/+z/8//3//X/8//y//D/7//w//D/6v/h/9n/0//R/9b/3f/j/+z/8f/t/+n/7f/1//f/9//4//f/8v/s/+P/2//b/+P/6v/s/+j/4v/d/9n/2v/l//X/+v/3//f/8v/m/+D/4v/l/+r/8//x/+f/5v/t//D/9P/5//P/6P/n/+3/8P/3/wAAAwABAAMABAAAAPr/9v/y//P/+v8BAP//9v/z//f/+P/7/wIACAALAA4AEQAKAAMAAgAAAPz/AwAPABQAEAAOAA4AEQAXABcADgAHAAoAFAAbAB0AHAAcAB4AJAAlAB8AFAAMAAwADgASABUAFAARABUAHwAlACYAJQAlACMAHwAdABwAGwAXABAAEwAfACkALAAuACoAIAAZABsAGwAXABQAEQANAA0AFgAhACkAKQAlAB0AFwARABMAGwAeABkAFgAZAB0AHwAfABsAEgAJAAQAAwADAAEAAgAJAA0ADQANABEADQACAPr/8//u//H//P8CAAQAAwAAAPn/9//6//j/7v/o/+j/6v/q/+n/6v/v//P/9f/5//v/+v/6//v//f/+/wMACQALAAsACwAIAAMAAAD9//v/+v/7//3/AQAGAAkABgABAPz/9//1//X/9v/0//D/7P/q/+j/6f/s/+7/7f/u//D/7P/k/+D/4//r//H/8f/q/+X/6v/y//v/AQAEAP7/8//t/+z/7P/v//b/+f/0//L/+v8CAAIA/P/1/+3/6P/p/+r/6P/q//P//P////7//f/9//z//f8AAP3/+P/4//v/+f/2//b/8//t/+z/8f/y//L/9v/2/+//6//u//L/9//6//r/9v/y//T//P8CAAMAAQD+//3///8IABAAEAALAAYAAgAAAAIACAAOABMAFQASAA0ACwAKAAkACAAGAAkAEQAbAB0AGQATAAwACgAOABQAFgAVABMAEAAPABEAEwAXAB0AHwAaABcAGAAXABEADAAMAA0AEQAVABcAFAATABQAEQAOABIAFwAWABQAFQAUABYAGgAbABcAGgAeAB4AGgAVAA4ADQAVAB4AIAAhAB4AFAANAA8AEgAUABcAFAALAAkACwAMAAwADAAIAAcADAAPAA0ADQAOAAoACQAOAA0ABAD+//z/+//7//z//v///wAA///8//b/8P/y//f/+P/1//b/+P/3//T/8//x/+//8//5//n/8//s/+n/6v/z//v/+P/s/+D/2v/c/9//4v/m/+j/5//i/97/3f/a/9j/2f/a/9j/2v/f/+L/4P/d/9j/0P/N/9L/2P/Y/9r/3P/d/+D/4f/f/+L/6f/t/+v/6f/l/+H/4f/l/+n/7f/0//X/8v/x//H/8P/y//f/+P/0//X/+v/8//7/AQADAP//+v/6//z//f8AAAMABAAHAA8AFgAVABEAEAANAAsADAAMAAsADQAQABMAFwAaABoAGAAYABYAFQAYABoAGAAYABkAFQATABkAIAAfAB4AHgAZABQAEwARAAsACgAOABAAEgAWABgAGAAYABYAFAAUABMADgAJAAYABQAIAA0ADgAMAAwADQAMAAwADgANAAkACQALAAkABgAGAAQA/v/7////AAD9//r/9v/x//P/9//y/+v/6f/t/+//8v/2//T/7v/r/+v/7//2//v/+f/2//P/7//t/+z/7P/u//L/8P/q/+f/6P/q/+3/8f/w/+v/5//m/+n/7v/x//D/7v/w//L/9f/3//P/7v/u//D/8P/0//n/+f/4//n/+P/6/wIACwAKAAYABQAFAAYACgALAAoACgALAAwADQAPABEADwAKAAMA///9/wAAAgAEAAUABgAGAAYAAwD+//r//P///wIACAAKAAcABAAEAAUABQAFAAUAAwACAAIAAAD//wIABgAIAAsADQAMAAgABAAAAP3//f8AAAEAAwADAAIAAgAEAAYABwAFAAEA/v/8//f/9P/3//z/+//6//v/+f/2//f//f////7//v////7/AAADAAMAAQADAAgACgAJAAUAAwAEAAYACAALAA0ACwAIAAcACgANAA4ADwAPAAoABAABAAAA/f8AAAcACQAHAAoAEQAWABcAFwAUABEAEAAQAAwACgANAA0ACgAMABQAGAAXABQAEQAPABIAFQAUABAADQAMAAwADgAUABcAFgAVABUAEAAJAAUABQADAAMABAADAAIABAAFAAQABAACAAAAAQABAAAAAAD+//n/+P/6//n/9//6//v/+P/4//r/9//z//X/9v/1//X/9f/z//L/8v/v/+r/6P/n/+n/7v/w/+3/6v/r/+z/6//r/+r/6f/p/+j/5f/i/+T/6P/q/+n/6v/r/+3/8f/2//j/9v/1//T/8v/w//D/7//v//T/9//2//f//f////z/+v/3//T/9P/1//P/8v/0//f/+v///wEAAAD+/wAAAwAGAAYAAQD+//z/+//8////AAAAAAAAAQAEAAcACwANAA0ACwALAAwADQAMAA0ADgANAAoABgAFAAkADQAPABIAEwARAAsACAAIAAoADgAQAA4ACwAMAA8AEAAQAA8AEQAUABUAFAATABMAFQAXABcAEwAOAAsACwAPAA8ACgADAP///f8AAAQACgANAAwABwAEAAUABQADAAAA/f/8////AAAAAAAA/v/7//z//P/5//f/9v/0//P/9f/4//n/+P/4//v//v///////v/8//r/+v/4//j/9//2//n//P/7//j/+f/5//f/+P/5//j/+f/8/wAA///6//X/9v/5//r/+f/1//H/8f/x//T/9//3//X/9v/6//v//f/+//z/+f/4//X/8//0//X/9P/y//D/8P/y//T/9v/4//n/9//1//T/9f/3//n/+P/4//f/8//x//X/+////wIABAADAAEAAgADAAQABQAHAAcABAACAP//+v/5//r//f8CAAgABwABAP3//P///wMABgAGAAUABAACAAMABQAGAAkACwALAAsACgALAAgAAwACAAMAAAD//wAAAQAAAAIABAAEAAUABwAHAAYABgAIAAoACwAKAAkACAAHAAYABAABAAEABQAGAAcABwAFAAQABAADAAIABgAGAAUABwAGAAEA/v/9//z//P///wAA///+//z/+v/6//n/+f/6//3//////////v/9//v//v8AAAAAAAD///3//f///wAAAQABAAAA//8AAAEABQAKAAsACQAJAAgABQAGAAgACAAIAAoACAAGAAcABwAGAAgACQAFAAQABgAHAAYABwAKAAwACwAJAAgABgAEAAIABgAMABAAEQAQAA4ADQAOAA4ADQAKAAcABgAGAAYABAAEAAUABAAEAAUABgAHAAcABgAFAAMAAwAFAAcABwAFAAMAAgADAAIAAQACAAQABAAEAAQAAgAAAAIAAgAAAP7//v////7//f/+/wAAAQAAAP7//P/5//j/9v/3//n/+f/3//b/9f/1//b/+P/5//r//f/+//z/+v/4//b/9f/2//j/9//2//f/+P/4//j/+f/3//X/9f/1//X/9f/3//n//P///wAAAQAAAP7//P/9////AAAAAP///v8AAAIAAgABAAMAAwAAAAAAAAAAAAEABAACAP///v/9//z///8AAAAAAAABAAIABAAFAAMAAgACAAAAAAAAAAEAAgAEAAQAAgAAAAAAAAD///3//f///wAAAQADAAMAAAD///3/+//8//3//v////7/+//5//n/+v/8//3//P/8//3//P/7//3//f/8//3////9//z//v8AAP///f/8//z/+//9/wAAAAD//////f/8//3//f/8//z//P/7//z/+//7//3//v/7//r//P/8//3//v/9//3//f/8//v//P/7//r/+v/8//7/AAAAAP///v/+//7/AAACAAUACQAKAAcABAACAAEAAgAGAAkABwAFAAMAAAD8//3//////wEABQAFAAQABAADAAEAAgAFAAcABwAHAAYABQAGAAcACAAIAAgACQAKAAoACQAJAAgABgAFAAUABAAFAAcACAAJAAoADAANAAwACgAIAAYABQAFAAYABwAHAAkACgAKAAcABgAHAAgABwAGAAYABAACAAQABQAFAAUABQAFAAUABQAEAAQAAwACAAAAAAABAAEAAgACAAAA/v8AAAAA///9//r/9v/1//f/+P/4//j/9f/y//H/8v/y//L/8//z//P/9f/3//b/9//3//X/9f/2//f/9f/z//L/8f/y//T/9f/z//H/8P/w//H/8v/y//L/8P/v/+//7//v//H/9P/1//b/9//4//f/9f/1//b/9v/2//j/+f/4//j/+f/4//b/9f/2//b/9v/3//j/+f/5//r/+//9//3//P/9//7//v///wAAAgADAAUABgAGAAcACAAIAAgACgAKAAkACQAKAAoACgALAAsACgAKAA0ADQANAA8AEAANAAwADQAOAA4ADQALAAkACAAKAAoACQAHAAcABwAIAAkACQAJAAkACgAJAAgABwAIAAkACwAMAAwACwAIAAYABQADAAMAAwACAAEAAgACAAEAAAD///7//v/+/wAAAQACAAMABAAEAAMAAwADAAIAAQACAAEAAAAAAAIAAwACAAEAAAAAAP//AAAAAAAAAQACAAIAAgACAAIAAwAEAAMAAAAAAAEAAgADAAUABgAFAAQABQAFAAQABAAFAAQAAwADAAEAAAAAAAAAAAD///7//v/9//3//v///wAAAQADAAIAAQABAAAA//8AAAAA/v/9//7//v/+////AAAAAP///f/9//7//v8AAAAAAAAAAAAAAAD//wAAAAD///7//f/9//z//P/9//////////7//f/8//z//f/8//v/+//7//r/+//8//v/+//8//z/+//7//3//f/9//3//P/8//v//P/8//3//f/+//7//v/+////AAAAAAAAAAAAAP//AAAAAP///f/8//7/AAAAAAEAAQAAAP7//f/8//z//f///wAAAgABAAEAAQAAAAAAAAABAAEAAQACAAIAAgABAAAAAAAAAAEAAQAAAAAA//////7/AAAAAAAAAAAAAAAAAAABAAEAAQABAAAAAAAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////8AAAEAAQAAAP///v/+/wAAAAAAAAAAAAAAAAAAAAD///3//P/9//7//v/+//7//f/8//z//f/+////AAD///7//f/+////AAAAAAAAAAABAAEAAAABAAIAAQABAAIAAQABAAIAAgADAAQAAwADAAMAAwACAAEAAgABAAEAAAABAAIAAgACAAIAAwADAAMAAgACAAMAAwACAAMABAAEAAMAAgABAAEAAQAAAAAAAAD+//3//v/+///////+//3//f/9//z//P/8//v/+//8//z/+//7//v//f/9//z//P/9//3//v/+//7///8AAAAAAAAAAAAA///+//7///8AAP///v/+//3//P/8//z/+//8//3//f/9//3//f/9//3//P/8//z//f/+//7/////////////////AAABAAEAAQABAAEAAAAAAP///////wAAAAABAAIAAQAAAAEAAQAAAAEAAQAAAAAAAQACAAMABAADAAMAAgADAAQABAAEAAQABAAFAAYABwAHAAYABQAFAAUABAAEAAQABAAEAAUABQAFAAUABgAGAAUABAAEAAMAAwACAAIAAgACAAIAAwAEAAQABAAEAAMAAwADAAMAAgABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAACAAEAAAAAAP/////+//7//v////7//f/9//3//P/8//3//v/+//7//////wAAAAAAAAAAAAAAAAAAAQACAAIAAgACAAIAAgACAAIAAgACAAMABAAEAAQABAAEAAMAAwAEAAMABAAEAAUABAADAAMABAAEAAQABAAEAAQABAAEAAQAAwADAAMAAgACAAIAAgACAAIAAQABAAAAAAABAAEAAAABAAEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAP///v///////////////v/+//7//f/9//3//f/9//3//P/9//7//v/+//3//P/7//v//P/9//7//v/9//3//f/8//z//P/7//v/+//7//v/+//7//v//P/8//z/+//8//z//P/8//z//f/9//z//P/8//z//P/8//3//v////////8AAAAA//8AAAAAAAAAAP///////////////////////wAAAAABAAEAAQAAAAAAAQABAAEAAQACAAIAAgADAAMAAwADAAMABAAEAAQABAAEAAMAAwAEAAQABAAEAAMAAwADAAMAAwADAAMAAQAAAAAAAAAAAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAP///v/+//////8AAAAA///+//7////////////+//7//v/+//7//v/+/////v/9//3//v/+/////v/+//7//v/+//7//f/9//7//v/////////+//7///8AAAAAAAAAAP///////////////////////////////////////////////////////wAAAAAAAAAAAAAAAAAA////////////////AAD///////////////8AAAAAAAAAAP////8AAAAAAAAAAAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAIAAgADAAIAAQACAAIAAQABAAIAAQABAAIAAgACAAMAAgACAAIAAgACAAMAAwADAAMAAwADAAIAAgADAAMAAwACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAAAA//////////8AAAAAAAAAAAAAAAD//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////8AAAAA//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="};var Vc={masterGain:.5,rateMin:.94,rateMax:1.06,gainMin:.7,gainMax:1,impactFloor:.6,impactRef:15.5,hitGainDb:-2.3,maxClickMs:60,clickFadeMs:8,attackMs:3,clickLowpassHz:5e3,hitSet:"soft",bodyFreqHz:1200,bodyGainDb:3,bodyQ:1,outputTrimDb:-1.1,panLimit:.6,landingGain:.25,landingLowpassHz:2500,soloGain:.8,voiceCap:12,dropFadeMs:8,mergeMs:6,mergePan:.2,maxNewPerFrame:4,stopFadeMs:5,compressorThresholdDb:-10,compressorKneeDb:6,compressorRatio:4,compressorAttack:.003,compressorRelease:.15},Xc={},jv={soft:["domino-hit-01","domino-hit-04","domino-hit-06","domino-hit-07","domino-hit-08"]},Ss=["domino-hit-01","domino-hit-02","domino-hit-03","domino-hit-04","domino-hit-05","domino-hit-06","domino-hit-07","domino-hit-08"],qv="domino-solo";function Kv(i){let t=typeof atob=="function"?atob(i):Buffer.from(i,"base64").toString("binary"),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer}var Cs=class{constructor({muted:t=!1,settings:e=null,random:n=Math.random}={}){this.settings={...Vc,...e||{}},this.baseSettings={...this.settings},this.profile=null,this.random=n,this.ctx=null,this.muted=!!t,this.paused=!1,this.voices=[],this.buffers={},this.bag=[],this.lastHitKey=null,this.lastLandKey=null,this.frameCount=0,this.fixedNodes=4,this.stats={hits:0,landings:0,solos:0,played:0,merged:0,capped:0,dropped:0,maxVoices:0,maxPerFrame:0,stopAll:0,nodesCreated:0,nodesReleased:0},this._decodeAll()}get ready(){return!!this.ctx&&!this.muted&&this.ctx.state!=="closed"}get decoded(){return Object.keys(this.buffers).length}_decodeAll(t=null){let e=typeof window<"u"?window:globalThis,n=t;if(!n){let s=e.OfflineAudioContext||e.webkitOfflineAudioContext;if(!s)return;try{n=new s(1,1,48e3)}catch{return}}for(let[s,r]of Object.entries(Gc))if(!this.buffers[s])try{let o=A=>{A&&(this.buffers[s]=A)},a=n.decodeAudioData(Kv(r),o,()=>{});a&&a.then&&a.then(o,()=>{})}catch{}}unlock(){if(this.muted)return!1;if(!this.ctx){let t=typeof window<"u"?window:globalThis,e=t.AudioContext||t.webkitAudioContext;if(!e)return!1;try{this.ctx=new e}catch{return this.ctx=null,!1}let n=this.settings,s=this.ctx;this.master=s.createGain(),this.master.gain.value=n.masterGain,this.compressor=s.createDynamicsCompressor(),this.compressor.threshold.value=n.compressorThresholdDb,this.compressor.knee.value=n.compressorKneeDb,this.compressor.ratio.value=n.compressorRatio,this.compressor.attack.value=n.compressorAttack,this.compressor.release.value=n.compressorRelease,this.body=s.createBiquadFilter(),this.body.type="peaking",this.body.frequency.value=n.bodyFreqHz,this.body.gain.value=n.bodyGainDb,this.body.Q.value=n.bodyQ,this.trim=s.createGain(),this.trim.gain.value=Math.pow(10,n.outputTrimDb/20),this.master.connect(this.body),this.body.connect(this.compressor),this.compressor.connect(this.trim),this.trim.connect(s.destination),this.decoded<Object.keys(Gc).length&&this._decodeAll(s)}try{this.ctx.state==="suspended"&&this.ctx.resume()}catch{}return!0}setProfile(t){this.profile=t,Object.assign(this.settings,this.baseSettings,Xc[t]||{})}setMuted(t){this.muted=!!t,this.muted?this.stopAll():this.unlock()}setPaused(t){this.paused=!!t}beginFrame(){this.frameCount=0}_nextHitKey(){if(!this.bag.length){let t=(jv[this.settings.hitSet]||Ss).slice();for(let e=t.length-1;e>0;e--){let n=Math.floor(this.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}t[t.length-1]===this.lastHitKey&&([t[0],t[t.length-1]]=[t[t.length-1],t[0]]),this.bag=t}return this.lastHitKey=this.bag.pop()}_rand(t,e){return t+(e-t)*this.random()}hit({index:t=0,impactSpeed:e=1,impactRaw:n=0,screenX:s=0,delay:r=0}={}){if(this.stats.hits++,this.onEvent&&this.onEvent("hit",t,r),!this._canStart())return;let o=this.settings,a=Math.max(0,Math.min(1,o.impactRef&&n?n/o.impactRef:e)),A=Math.pow(10,o.hitGainDb/20)*this._rand(o.gainMin,o.gainMax)*(o.impactFloor+(1-o.impactFloor)*a),c=Math.max(-o.panLimit,Math.min(o.panLimit,s)),h=this.ctx.currentTime+Math.max(0,r),u=this.voices.find(l=>l.kind==="hit"&&!l.dropped&&Math.abs(l.start-h)<o.mergeMs/1e3&&Math.abs(l.panValue-c)<o.mergePan);if(u){this.stats.merged++;let l=Math.min(o.gainMax,Math.hypot(u.g,A));try{o.attackMs>0?u.gain.gain.linearRampToValueAtTime(l,u.start+o.attackMs/1e3):u.gain.gain.setValueAtTime(l,u.start)}catch{u.gain.gain.value=l}u.g=l;return}this._voice("hit",this._nextHitKey(),A,this._rand(o.rateMin,o.rateMax),c,h,0)}land({index:t=0,hadNeighbour:e=!0,screenX:n=0,delay:s=0}={}){if(this.stats.landings++,this.onEvent&&this.onEvent(e?"land":"solo",t,s),!this._canStart())return;let r=this.settings,o=Math.max(-r.panLimit,Math.min(r.panLimit,n)),a=this.ctx.currentTime+Math.max(0,s);if(!e){this.stats.solos++,this._voice("solo",qv,r.soloGain*this._rand(.9,1),this._rand(.97,1.03),o,a,0);return}let A=Ss[Math.floor(this.random()*Ss.length)];A===this.lastLandKey&&(A=Ss[(Ss.indexOf(A)+1)%Ss.length]),this.lastLandKey=A,this._voice("land",A,r.landingGain*this._rand(r.gainMin,r.gainMax),this._rand(r.rateMin,r.rateMax),o,a,r.landingLowpassHz)}_canStart(){return!this.ready||this.paused?!1:this.frameCount>=this.settings.maxNewPerFrame?(this.stats.capped++,!1):!0}_voice(t,e,n,s,r,o,a){let A=this.buffers[e];if(!A)return;let c=this.settings,h=this.ctx;for(;this.voices.length>=c.voiceCap;)this.stats.dropped++,this._fadeOut(this.voices.shift(),c.dropFadeMs/1e3);let u=h.createBufferSource();u.buffer=A,u.playbackRate.value=s;let l=h.createGain();c.attackMs>0?(l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(n,o+c.attackMs/1e3)):l.gain.value=n;let f=[u,l],m=l;if(c.clickLowpassHz&&t!=="solo"&&(a=a?Math.min(a,c.clickLowpassHz):c.clickLowpassHz),a){let d=h.createBiquadFilter();d.type="lowpass",d.frequency.value=a,d.Q.value=.707,m.connect(d),m=d,f.push(d)}if(u.connect(l),h.createStereoPanner){let d=h.createStereoPanner();d.pan.value=r,m.connect(d),m=d,f.push(d)}m.connect(this.master),this.stats.nodesCreated+=f.length;let x=A.duration/s;if(c.maxClickMs&&t!=="solo"&&x>c.maxClickMs/1e3){x=c.maxClickMs/1e3;let d=c.clickFadeMs/1e3;l.gain.setValueAtTime(n,o+x-d),l.gain.linearRampToValueAtTime(0,o+x)}let p={kind:t,key:e,src:u,gain:l,nodes:f,g:n,panValue:r,start:o,end:o+x,released:!1,dropped:!1};u.onended=()=>this._release(p),u.start(o),x<A.duration/s-1e-4&&u.stop(o+x),this.voices.push(p),this.frameCount++,this.stats.played++,this.stats.maxVoices=Math.max(this.stats.maxVoices,this.voices.length),this.stats.maxPerFrame=Math.max(this.stats.maxPerFrame,this.frameCount),this.stats.intervals&&this.stats.intervals.push([p.start,p.end,t])}_fadeOut(t,e){if(!t)return;let n=this.ctx.currentTime,s=t.gain.gain;if(t.dropped=!0,t.end<=n){try{t.src.stop(t.end)}catch{}return}try{s.cancelAndHoldAtTime?s.cancelAndHoldAtTime(n):(s.cancelScheduledValues(n),s.setValueAtTime(s.value,n)),s.linearRampToValueAtTime(0,n+e)}catch{}try{t.src.stop(Math.max(n,Math.min(t.end,n+e)))}catch{this._release(t)}}_release(t){if(t.released)return;t.released=!0,t.src.onended=null;for(let n of t.nodes)try{n.disconnect()}catch{}this.stats.nodesReleased+=t.nodes.length;let e=this.voices.indexOf(t);e>=0&&this.voices.splice(e,1)}stopAll(){if(this.stats.stopAll++,!this.ctx){this.voices.length=0;return}let t=this.settings.stopFadeMs/1e3;for(let e of this.voices.splice(0))this._fadeOut(e,t)}dispose(){if(this.stopAll(),this.ctx){for(let t of[this.master,this.body,this.compressor,this.trim])try{t.disconnect()}catch{}try{this.ctx.close()}catch{}}this.ctx=null}},Zv='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.7a6 6 0 0 1 0 8.6" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round"/></svg>',$v='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path d="M11 6l4 4M15 6l-4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';function wu(i,t,e){if(!i||typeof document>"u")return null;let n=document.createElement("button");n.type="button",n.className="domino-sound-toggle",Object.assign(n.style,{position:"absolute",left:"0px",top:"0px",zIndex:"3",width:"32px",height:"32px",padding:"0",display:"flex",alignItems:"center",justifyContent:"center",color:"#5E5B55",background:"rgba(255,255,255,0.9)",border:"1px solid #0000001a",borderRadius:"999px",cursor:"pointer"});let s=()=>{let r=t.muted;n.innerHTML=r?$v:Zv,n.setAttribute("aria-pressed",r?"true":"false"),n.setAttribute("aria-label","Mute sound (M)"),n.title=r?"Sound off (M)":"Sound on (M)"};return n.addEventListener("pointerdown",r=>r.stopPropagation()),n.addEventListener("click",r=>{r.stopPropagation(),t.setMuted(!t.muted),s(),e&&e(t.muted)}),n.sync=s,s(),i.appendChild(n),n}var t_=12.5,e_={...yi},n_={minTriggerVelocity:t_},Wc={},i_=!0,Ts=1/60,yu=4,s_=.1,Wa={line:jn.length,rainbow:jn.length,heart:ou,infinity:au,"treble-clef":Au,spiral:uu,flower:cu},r_=Object.keys(Wa),o_=420,Mu="#F33D33";function a_(i,t={}){let e=Object.prototype.hasOwnProperty.call(Wa,t.path)?t.path:"spiral",n=t.resetButton||null,s=!0,r=new Ta({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.shadowMap.enabled=!0,r.shadowMap.type=Ui,r.domElement.style.display="block",r.domElement.style.outline="none",i.appendChild(r.domElement);let o=new Xs,a=new He(45,1,.01,500);a.position.set(3,2.2,4);let A=new Ra(a,r.domElement);A.enableDamping=!0,A.dampingFactor=.08;let c=new cr(16777215,14209732,1);o.add(c);let h=new _s(16777215,2.2);h.position.set(4,7,5),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.bias=-2e-4,o.add(h);let u=new _s(16774374,.5);u.position.set(-5,3,-4),o.add(u);let l=new Pe(new Fi(200,200),new or({opacity:.18}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,o.add(l);let f=()=>{let X=i.clientWidth||1,it=i.clientHeight||1;r.setSize(X,it),a.aspect=X/it,a.updateProjectionMatrix()};f(),r.setAnimationLoop(()=>{A.update(),r.render(o,a)});let m=null;function x(X){m&&o.remove(m),m=X,X.traverse(bt=>{bt.isMesh&&(bt.castShadow=!0,bt.receiveShadow=!0)});let it=new un().setFromObject(X);if(!it.isEmpty()){l.position.y=it.min.y;let bt=it.getBoundingSphere(new ci),kt=bt.radius/Math.tan(a.fov*Math.PI/360)*1.35,Nt=new B(1,.55,1.25).normalize();a.position.copy(bt.center).add(Nt.multiplyScalar(kt)),a.near=Math.max(kt/100,.01),a.far=kt*100,a.updateProjectionMatrix(),A.target.copy(bt.center),A.update();let $t=bt.radius*3;h.shadow.camera.left=-$t,h.shadow.camera.right=$t,h.shadow.camera.top=$t,h.shadow.camera.bottom=-$t,h.shadow.camera.updateProjectionMatrix()}o.add(X)}let p=new B(-.64013,.321397,.030315),d=new B(0,.017745,0),w=Jn*.62,E=new B(d.x-p.x,0,d.z-p.z).normalize(),M=Math.atan2(p.y-d.y,Math.hypot(p.x-d.x,p.z-d.z)),T=1/Math.sin(M),b=fu(e,{count:e==="line"&&t.lineCount>1?Math.min(t.lineCount,Wa.line):Wa[e],direction:E,spacing:w,depthStretch:T}),I=b.points();Object.assign(yi,e_,n_,Wc[e]?{minTriggerVelocity:Wc[e]}:{});let g=w*(jn.length-1),P=new Xe;P.name="DominoSet";let R=e==="heart"?I.length-1:-1,S={id:"notch",color:t.notchColor||Mu,top:6,bottom:6},C=I.map((X,it)=>{let bt=b.colorIndex?b.colorIndex(it,jn.length):it,kt=it===R?S:jn[bt%jn.length],Nt=it!==R&&b.facesAt?b.facesAt(it,jn):null,$t=new Ua({color:kt.color,top:Nt?Nt.top:kt.top,bottom:Nt?Nt.bottom:kt.bottom});return $t.data=kt,$t.root.name="DominoRoot_"+String(it).padStart(2,"0"),$t.placement=I[it],$t.root.position.copy(I[it].position),$t.root.rotation.y=I[it].yaw,P.add($t.root),$t});x(P);let O=Math.max(0,Math.min(C.length-1,b.hintTile??0));P.updateMatrixWorld(!0);let Q=(()=>{let X=C[O].body;X.geometry.computeBoundingBox();let it=X.geometry.boundingBox,bt=it.getCenter(new B).applyMatrix4(X.matrixWorld),kt=-1/0;for(let Nt of[it.min.x,it.max.x])for(let $t of[it.min.y,it.max.y])for(let Ue of[it.min.z,it.max.z])kt=Math.max(kt,new B(Nt,$t,Ue).applyMatrix4(X.matrixWorld).y);return new B(bt.x,kt,bt.z)})(),L={dominoHit:new Set,dominoLanded:new Set},U=(X,it)=>(L[X].add(it),()=>L[X].delete(it)),z=0,K=C.map(()=>!1),$=C.map(()=>!1),lt=C.map(X=>X.state),mt=new B;function Ct(X){let it=new B().setFromMatrixPosition(C[X].root.matrixWorld);return mt.copy(it).project(a),{worldPosition:it,screenX:Math.max(-1,Math.min(1,mt.x))}}function Jt(X,it){for(let bt of L[X])bt(it)}let se=new Qa(C,{onImpact(X,it){K[X]=!0,Jt("dominoHit",{index:X,impactSpeed:it,impactRaw:Math.abs(C[X].fall.angularVelocity)/(1-yi.impactLoss),...Ct(X),delay:z})}},b),Gt=null,J=new ka(se,{onStateChange:X=>{Gt&&Gt(X==="paused")}}),_t=40,ct=.9,Bt=new B(p.x-d.x,0,p.z-d.z).normalize();e==="spiral"&&Bt.negate();let Lt=(()=>{let X=zi.degToRad(_t);return Bt.clone().multiplyScalar(Math.cos(X)).setY(Math.sin(X)).normalize()})(),Ot=p.distanceTo(d),re=ct,Ut=[];for(let X of C){let it=X.body.geometry.boundingBox||(X.body.geometry.computeBoundingBox(),X.body.geometry.boundingBox);for(let bt of[it.min.x,it.max.x])for(let kt of[it.min.y,it.max.y])for(let Nt of[it.min.z,it.max.z])Ut.push(new B(bt,kt,Nt).applyMatrix4(X.body.matrixWorld))}let Z=Q,rt=new B;function tt(X,it,bt,kt){X.position.copy(kt).addScaledVector(it,bt),X.lookAt(kt),X.updateMatrixWorld(!0),X.updateProjectionMatrix(),rt.copy(Z).setY(Z.y+_u(X.position.distanceTo(Z)));let Nt=1e9,$t=-1e9,Ue=1e9,Mn=-1e9,xe=new B;for(let Te=0;Te<=Ut.length;Te++){if(xe.copy(Te<Ut.length?Ut[Te]:rt).project(X),xe.z>1||xe.z<-1)return{minX:-1/0,maxX:1/0,minY:-1/0,maxY:1/0,worst:1/0};Nt=Math.min(Nt,xe.x),$t=Math.max($t,xe.x),Ue=Math.min(Ue,xe.y),Mn=Math.max(Mn,xe.y)}return{minX:Nt,maxX:$t,minY:Ue,maxY:Mn,worst:Math.max(-Nt,$t,-Ue,Mn)}}let xt=e==="treble-clef",ft=a.clone(),Ht=null,D=!1;function Xt(X,it,bt){ft.aspect=a.aspect,ft.position.copy(bt).addScaledVector(X,it),ft.up.copy(a.up),ft.lookAt(bt),ft.updateMatrixWorld(!0),ft.updateProjectionMatrix();let kt=0,Nt=new B;for(let $t of Ut){if(Nt.copy($t).project(ft),Nt.z>1)return 1/0;kt=Math.max(kt,Math.abs(Nt.x),Math.abs(Nt.y))}return kt}function Tt(X,it){let bt=Ot;for(let kt=0;kt<80&&Xt(X,bt,it)>re;kt++)bt*=1.03;for(let kt=0;kt<80&&Xt(X,bt*.98,it)<=re;kt++)bt*=.98;return bt}function Vt(){if(!xt)return;let X=a.position.clone().sub(A.target).normalize();Ht={dir:X,need:Tt(X,A.target)}}xt&&A.addEventListener("change",()=>{if(D||!Ht)return;let X=a.position.clone().sub(A.target),it=X.length(),bt=X.divideScalar(it);if(bt.angleTo(Ht.dir)<1e-4)return;let kt=it/Ht.need,Nt=Tt(bt,A.target);Ht={dir:bt.clone(),need:Nt},D=!0,a.position.copy(A.target).addScaledVector(bt,Nt*kt),a.far=Math.max(a.far,Nt*kt*20),a.updateProjectionMatrix(),D=!1});function at(){let X=a.clone();X.aspect=a.aspect;let it=1/0,bt=-1/0,kt=1/0,Nt=-1/0;for(let Te of I)it=Math.min(it,Te.position.x),bt=Math.max(bt,Te.position.x),kt=Math.min(kt,Te.position.z),Nt=Math.max(Nt,Te.position.z);let $t=new B((it+bt)/2,Jn/2,(kt+Nt)/2),Ue=new B().crossVectors(new B(0,1,0),Lt).normalize(),Mn=new B().crossVectors(Lt,Ue).normalize(),xe=Ot*3;for(let Te=0;Te<10;Te++){for(let bn=0;bn<80&&tt(X,Lt,xe,$t).worst>ct;bn++)xe*=1.03;for(let bn=0;bn<80&&tt(X,Lt,xe*.985,$t).worst<=ct;bn++)xe*=.985;let En=tt(X,Lt,xe,$t),Vi=Math.tan(a.fov*Math.PI/360)*xe;$t.addScaledVector(Ue,(En.minX+En.maxX)/2*Vi*a.aspect).addScaledVector(Mn,(En.minY+En.maxY)/2*Vi)}for(let Te=0;Te<80&&tt(X,Lt,xe,$t).worst>ct;Te++)xe*=1.005;a.position.copy($t).addScaledVector(Lt,xe),a.near=.01,a.far=Math.max(40,xe*20),a.updateProjectionMatrix(),D=!0,A.target.copy($t),A.update(),D=!1,Vt()}at();let Ae=!1,y=new ResizeObserver(()=>{f(),!Ae&&(Ae=!0,requestAnimationFrame(()=>{Ae=!1,s&&(at(),oe=!0)}))});y.observe(i),h.position.set(g*.35,g*.55,g*.45),h.intensity=2.2,h.shadow.bias=-4e-5,h.shadow.normalBias=6e-4;let v=h.shadow.camera;v.near=g*.2,v.far=g*2.2,v.left=-g*.62,v.right=g*.62,v.top=g*.62,v.bottom=-g*.62,v.updateProjectionMatrix(),l.material.opacity=.3,c.intensity=1.7,u.color.set("#ffffff"),u.intensity=1,u.position.set(-g*.5,g*.25,g*.4),A.update();let H=new hr,j=new At,et=C.map(X=>X.body),ht=new Map(C.map(X=>[X.body,X]));for(let X of C)X.baseColor=X.bodyMaterial.color.clone(),X.hoverColor=X.baseColor.clone().lerp(new Zt("#ffffff"),.1),X.refusedColor=X.baseColor.clone().lerp(new Zt("#5E2B26"),.72);let ot=xu({anchor:Q,color:C[O].baseColor,container:i});o.add(ot.chevron);let W=t.audio||new Cs;W.setPaused(J.state==="paused"),Gt=X=>W.setPaused(X),W.setProfile(e);let q=U("dominoHit",X=>W.hit(X)),yt=U("dominoLanded",X=>W.land(X)),Mt=new B;function pt(){for(let X=0;X<C.length;X++){let it=lt[X],bt=C[X].state;bt!==it&&(it===ne.RESETTING&&($[X]=!1,K[X]=!1),it===ne.FALLING&&bt===ne.RESTING&&!$[X]&&($[X]=!0,Jt("dominoLanded",{index:X,hadNeighbour:K[X],...Ct(X),delay:z})),lt[X]=bt)}}let st=t.soundToggle===!1?null:wu(i,W,()=>jt()),Wt=[];for(let X of C){let it=new B().setFromMatrixPosition(X.root.matrixWorld),bt=new B(0,0,1).transformDirection(X.root.matrixWorld).setY(0).normalize();for(let kt of[-1,1])Wt.push(it.clone().addScaledVector(bt,kt*(Jn+ki)))}function jt(){if(!st)return;let X=i.clientWidth||1,it=i.clientHeight||1,bt=32,kt=16,Nt=i.getBoundingClientRect?i.getBoundingClientRect():{left:0,top:0},$t=[];for(let _=0;_<Ut.length;_+=8){let N=1/0,V=-1/0,G=1/0,k=-1/0;for(let vt=_;vt<_+8;vt++){Mt.copy(Ut[vt]).project(a);let Pt=(Mt.x+1)/2*X,gt=(1-Mt.y)/2*it;N=Math.min(N,Pt),V=Math.max(V,Pt),G=Math.min(G,gt),k=Math.max(k,gt)}for(let vt of[_/8*2,_/8*2+1]){Mt.copy(Wt[vt]).project(a);let Pt=(Mt.x+1)/2*X,gt=(1-Mt.y)/2*it;N=Math.min(N,Pt),V=Math.max(V,Pt),G=Math.min(G,gt),k=Math.max(k,gt)}$t.push([N,G,V,k])}let Ue=_=>{if(!_||!_.getBoundingClientRect)return null;let N=_.getBoundingClientRect();return N.width&&N.height?[N.left-Nt.left,N.top-Nt.top,N.right-Nt.left,N.bottom-Nt.top]:null},Mn=[Ue(n),Ue(ot.hint)].filter(Boolean),xe=Ue(n),Te=xe?xe[3]+8:62,En=[[X-kt-bt,it-kt-bt],[kt,it-kt-bt],[X-kt-bt,Te]],Vi=([_,N])=>{let V=[_-4,N-4,_+bt+4,N+bt+4],G=k=>V[0]<k[2]&&V[2]>k[0]&&V[1]<k[3]&&V[3]>k[1];return!$t.some(G)&&!Mn.some(G)},[bn,Sr]=En.find(Vi)||En[0];st.style.transform=`translate(${Math.round(bn)}px, ${Math.round(Sr)}px)`,st.dataset.corner=String(En.findIndex(_=>_[0]===bn&&_[1]===Sr))}let oe=!0,F=null,ut=0,Y=null;function Et(X){let it=i.getBoundingClientRect();j.x=(X.clientX-it.left)/it.width*2-1,j.y=-((X.clientY-it.top)/it.height)*2+1}function dt(){H.setFromCamera(j,a);let X=H.intersectObjects(et,!1)[0];return X?ht.get(X.object):null}let nt=X=>{if(Et(X),ge(X)){Y=C[O],i.style.cursor="pointer";return}Y=dt(),i.style.cursor=Y?J.canHit(C.indexOf(Y))?"pointer":"not-allowed":""},Dt=()=>{Y=null,i.style.cursor=""},Yt=()=>C.every(X=>X.state===ne.IDLE)&&!J.queue.some(X=>X.type==="HIT"||X.type==="RESET"),ge=X=>{if(!Yt())return!1;let it=i.getBoundingClientRect(),bt=ot.zoneContains(X.clientX-it.left,X.clientY-it.top,a,i.clientWidth||1,i.clientHeight||1);if(bt==="chevron")return!0;if(bt!=="pad")return!1;Et(X);let kt=dt();return!kt||kt===C[O]},le=X=>{if(W.unlock(),ge(X)){J.hit(O);return}Et(X);let it=dt();if(!it)return;let bt=C.indexOf(it);J.canHit(bt)||(F=it,ut=performance.now()),J.hit(bt)},An=()=>{W.unlock(),W.stopAll(),J.reset()},je=X=>{if(W.unlock(),!st||X.repeat||X.ctrlKey||X.metaKey||X.altKey||X.key!=="m"&&X.key!=="M")return;let it=X.target,bt=it&&it.tagName;bt==="INPUT"||bt==="TEXTAREA"||bt==="SELECT"||it&&it.isContentEditable||(W.setMuted(!W.muted),st.sync())};window.addEventListener("keydown",je),i.addEventListener("pointermove",nt),i.addEventListener("pointerleave",Dt),i.addEventListener("pointerdown",le),n&&n.addEventListener("click",An);let Ei=performance.now(),Pr=0,Gi=null,Kn=0;function yn(){if(!s)return;let X=performance.now(),it;if(W.beginFrame(),i_){it=Math.min((X-Ei)/1e3,s_),Kn+=it;let Nt=Math.floor(Kn/Ts+1e-6);Nt===0&&J.queue.length&&(Nt=1),Nt>yu&&(Nt=yu,Kn=Nt*Ts);for(let $t=0;$t<Nt;$t++)z=$t*Ts,J.update(Ts),pt();z=0,Kn=Math.max(Kn-Nt*Ts,-Ts)}else it=Math.min((X-Ei)/1e3,.05),z=0,J.update(it),pt();Ei=X;let bt=!0,kt=X-ut<o_?F:null;for(let Nt of C){let $t=Nt===kt?Nt.refusedColor:Nt===Y?Nt.hoverColor:Nt.baseColor;Nt.bodyMaterial.color.lerp($t,1-Math.exp(-10*it)),Nt.state!==ne.IDLE&&(bt=!1)}ot.update(X,it,bt,a,n),oe&&(oe=!1,jt()),n&&Gi!==!bt&&(Gi=!bt,n.style.visibility=Gi?"visible":"hidden"),Pr=requestAnimationFrame(yn)}yn(),window.dominoes=C,window.chain=se,window.input=J,window.CHAIN={path:e,placements:I,direction:E,spacing:w,yawOf:X=>C[X].root.rotation.y,neighbors:X=>b.neighbors(X)};function Bs(){s=!1,cancelAnimationFrame(Pr),r.setAnimationLoop(null),y.disconnect(),i.removeEventListener("pointermove",nt),i.removeEventListener("pointerleave",Dt),i.removeEventListener("pointerdown",le),n&&n.removeEventListener("click",An),window.removeEventListener("keydown",je),st&&st.parentNode&&st.parentNode.removeChild(st),q(),yt(),t.audio?W.stopAll():W.dispose(),i.style.cursor="",A.dispose(),o.remove(ot.chevron),ot.dispose(),o.traverse(X=>{if(X.material){let it=Array.isArray(X.material)?X.material:[X.material];for(let bt of it)bt.dispose()}}),r.dispose(),r.forceContextLoss(),r.domElement.parentNode===i&&i.removeChild(r.domElement)}return{destroy:Bs,input:J,chain:se,dominoes:C,path:e,hintTile:O,startMarker:ot.chevron,startHint:ot.hint,startZone:{rect:()=>ot.zoneRect(a,i.clientWidth||1,i.clientHeight||1),active:()=>Yt(),starts:(X,it)=>ge({clientX:X+i.getBoundingClientRect().left,clientY:it+i.getBoundingClientRect().top})},controls:A,audio:W,soundToggle:st,on:U}}return Tu(A_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
