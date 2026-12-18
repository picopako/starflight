(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const La="180",gh=0,jl=1,_h=2,pc=1,vh=2,$n=3,mi=0,$e=1,Be=2,ti=0,rr=1,Cs=2,Kl=3,$l=4,xh=5,Ri=100,yh=101,Mh=102,Sh=103,bh=104,Eh=200,Th=201,Ah=202,wh=203,zo=204,ko=205,Rh=206,Ch=207,Ph=208,Dh=209,Lh=210,Uh=211,Ih=212,Nh=213,Fh=214,Ho=0,Vo=1,Go=2,or=3,Wo=4,Xo=5,qo=6,Yo=7,mc=0,Oh=1,Bh=2,hi=0,zh=1,kh=2,Hh=3,Vh=4,Gh=5,Wh=6,Xh=7,gc=300,ar=301,lr=302,jo=303,Ko=304,Ws=306,Ps=1e3,Ci=1001,Ds=1002,fn=1003,qh=1004,vs=1005,An=1006,Uo=1007,Pi=1008,qn=1009,_c=1010,vc=1011,Gr=1012,Ua=1013,Ii=1014,Vn=1015,$r=1016,Ia=1017,Na=1018,Wr=1020,xc=35902,yc=35899,Mc=1021,Sc=1022,wn=1023,Xr=1026,qr=1027,Fa=1028,Oa=1029,bc=1030,Ba=1031,za=1033,Ms=33776,Ss=33777,bs=33778,Es=33779,$o=35840,Jo=35841,Zo=35842,Qo=35843,ta=36196,ea=37492,na=37496,ia=37808,ra=37809,sa=37810,oa=37811,aa=37812,la=37813,ca=37814,ua=37815,ha=37816,fa=37817,da=37818,pa=37819,ma=37820,ga=37821,_a=36492,va=36494,xa=36495,ya=36283,Ma=36284,Sa=36285,ba=36286,Yh=3200,jh=3201,Ec=0,Kh=1,ui="",an="srgb",cr="srgb-linear",Ls="linear",_e="srgb",Ji=7680,Jl=519,$h=512,Jh=513,Zh=514,Tc=515,Qh=516,tf=517,ef=518,nf=519,Ea=35044,Xs=35048,Zl="300 es",Gn=2e3,Us=2001;class dr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nu=1234567;const Ts=Math.PI/180,Is=180/Math.PI;function fi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Ac(i,t){return(i%t+t)%t}function md(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function gd(i,t,e){return i!==t?(e-i)/(t-i):0}function As(i,t,e){return(1-e)*i+e*t}function _d(i,t,e,n){return As(i,t,1-Math.exp(-e*n))}function vd(i,t=1){return t-Math.abs(Ac(i,t*2)-t)}function xd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Md(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Sd(i,t){return i+Math.random()*(t-i)}function bd(i){return i*(.5-Math.random())}function Ed(i){i!==void 0&&(nu=i);let t=nu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Td(i){return i*Ts}function Ad(i){return i*Is}function wd(i){return(i&i-1)===0&&i!==0}function Rd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pd(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),u=o(e/2),c=s((t+n)/2),d=o((t+n)/2),l=s((t-n)/2),f=o((t-n)/2),h=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*d,u*l,u*f,a*c);break;case"YZY":i.set(u*f,a*d,u*l,a*c);break;case"ZXZ":i.set(u*l,u*f,a*d,a*c);break;case"XZX":i.set(a*d,u*g,u*h,a*c);break;case"YXY":i.set(u*h,a*d,u*g,a*c);break;case"ZYZ":i.set(u*g,u*h,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ze={DEG2RAD:Ts,RAD2DEG:Is,generateUUID:fi,clamp:ie,euclideanModulo:Ac,mapLinear:md,inverseLerp:gd,lerp:As,damp:_d,pingpong:vd,smoothstep:xd,smootherstep:yd,randInt:Md,randFloat:Sd,randFloatSpread:bd,seededRandom:Ed,degToRad:Td,radToDeg:Ad,isPowerOfTwo:wd,ceilPowerOfTwo:Rd,floorPowerOfTwo:Cd,setQuaternionFromProperEuler:Pd,normalize:ve,denormalize:kn};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Un{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let u=n[r+0],c=n[r+1],d=n[r+2],l=n[r+3];const f=s[o+0],h=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=u,t[e+1]=c,t[e+2]=d,t[e+3]=l;return}if(a===1){t[e+0]=f,t[e+1]=h,t[e+2]=g,t[e+3]=_;return}if(l!==_||u!==f||c!==h||d!==g){let m=1-a;const p=u*f+c*h+d*g+l*_,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),E=Math.atan2(T,p*y);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}const x=a*y;if(u=u*m+f*x,c=c*m+h*x,d=d*m+g*x,l=l*m+_*x,m===1-a){const T=1/Math.sqrt(u*u+c*c+d*d+l*l);u*=T,c*=T,d*=T,l*=T}}t[e]=u,t[e+1]=c,t[e+2]=d,t[e+3]=l}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],u=n[r+1],c=n[r+2],d=n[r+3],l=s[o],f=s[o+1],h=s[o+2],g=s[o+3];return t[e]=a*g+d*l+u*h-c*f,t[e+1]=u*g+d*f+c*l-a*h,t[e+2]=c*g+d*h+a*f-u*l,t[e+3]=d*g-a*l-u*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,u=Math.sin,c=a(n/2),d=a(r/2),l=a(s/2),f=u(n/2),h=u(r/2),g=u(s/2);switch(o){case"XYZ":this._x=f*d*l+c*h*g,this._y=c*h*l-f*d*g,this._z=c*d*g+f*h*l,this._w=c*d*l-f*h*g;break;case"YXZ":this._x=f*d*l+c*h*g,this._y=c*h*l-f*d*g,this._z=c*d*g-f*h*l,this._w=c*d*l+f*h*g;break;case"ZXY":this._x=f*d*l-c*h*g,this._y=c*h*l+f*d*g,this._z=c*d*g+f*h*l,this._w=c*d*l-f*h*g;break;case"ZYX":this._x=f*d*l-c*h*g,this._y=c*h*l+f*d*g,this._z=c*d*g-f*h*l,this._w=c*d*l+f*h*g;break;case"YZX":this._x=f*d*l+c*h*g,this._y=c*h*l+f*d*g,this._z=c*d*g-f*h*l,this._w=c*d*l-f*h*g;break;case"XZY":this._x=f*d*l-c*h*g,this._y=c*h*l-f*d*g,this._z=c*d*g+f*h*l,this._w=c*d*l+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],u=e[9],c=e[2],d=e[6],l=e[10],f=n+a+l;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-u)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>l){const h=2*Math.sqrt(1+n-a-l);this._w=(d-u)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>l){const h=2*Math.sqrt(1+a-n-l);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(u+d)/h}else{const h=2*Math.sqrt(1+l-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(u+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,u=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+r*c-s*u,this._y=r*d+o*u+s*a-n*c,this._z=s*d+o*c+n*u-r*a,this._w=o*d-n*a-r*u-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const u=1-a*a;if(u<=Number.EPSILON){const h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*r+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}const c=Math.sqrt(u),d=Math.atan2(c,a),l=Math.sin((1-e)*d)/c,f=Math.sin(e*d)/c;return this._w=o*l+this._w*f,this._x=n*l+this._x*f,this._y=r*l+this._y*f,this._z=s*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,u=t.w,c=2*(o*r-a*n),d=2*(a*e-s*r),l=2*(s*n-o*e);return this.x=e+u*c+o*l-a*d,this.y=n+u*d+a*c-s*l,this.z=r+u*l+s*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,u=e.z;return this.x=r*u-s*a,this.y=s*o-n*u,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ol=new L,iu=new Un;class $t{constructor(t,e,n,r,s,o,a,u,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,u,c)}set(t,e,n,r,s,o,a,u,c){const d=this.elements;return d[0]=t,d[1]=r,d[2]=a,d[3]=e,d[4]=s,d[5]=u,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],u=n[6],c=n[1],d=n[4],l=n[7],f=n[2],h=n[5],g=n[8],_=r[0],m=r[3],p=r[6],y=r[1],M=r[4],x=r[7],T=r[2],E=r[5],w=r[8];return s[0]=o*_+a*y+u*T,s[3]=o*m+a*M+u*E,s[6]=o*p+a*x+u*w,s[1]=c*_+d*y+l*T,s[4]=c*m+d*M+l*E,s[7]=c*p+d*x+l*w,s[2]=f*_+h*y+g*T,s[5]=f*m+h*M+g*E,s[8]=f*p+h*x+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],u=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*s*d+n*a*u+r*s*c-r*o*u}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],u=t[6],c=t[7],d=t[8],l=d*o-a*c,f=a*u-d*s,h=c*s-o*u,g=e*l+n*f+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=l*_,t[1]=(r*c-d*n)*_,t[2]=(a*n-r*o)*_,t[3]=f*_,t[4]=(d*e-r*u)*_,t[5]=(r*s-a*e)*_,t[6]=h*_,t[7]=(n*u-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const u=Math.cos(s),c=Math.sin(s);return this.set(n*u,n*c,-n*(u*o+c*a)+o+t,-r*c,r*u,-r*(-c*o+u*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(al.makeScale(t,e)),this}rotate(t){return this.premultiply(al.makeRotation(-t)),this}translate(t,e){return this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const al=new $t;function rf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){const i=Ns("canvas");return i.style.display="block",i}const ru={};function Fs(i){i in ru||(ru[i]=!0,console.warn(i))}function Dd(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const su=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ld(){const i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_e&&(r.r=di(r.r),r.g=di(r.g),r.b=di(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(r.r=kr(r.r),r.g=kr(r.g),r.b=kr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ui?Ls:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:t,whitePoint:n,transfer:Ls,toXYZ:su,fromXYZ:ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:su,fromXYZ:ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}const le=Ld();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let _r;class of{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_r===void 0&&(_r=Ns("canvas")),_r.width=t.width,_r.height=t.height;const r=_r.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=_r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ns("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=di(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ud=0;class ka{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ll(r[o].image)):s.push(ll(r[o]))}else s=ll(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?of.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Id=0;const cl=new L;class He extends dr{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=Ci,r=Ci,s=An,o=Pi,a=wn,u=qn,c=He.DEFAULT_ANISOTROPY,d=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=fi(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=u,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Ds:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Ds:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=gc;He.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,n=0,r=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const u=t.elements,c=u[0],d=u[4],l=u[8],f=u[1],h=u[5],g=u[9],_=u[2],m=u[6],p=u[10];if(Math.abs(d-f)<.01&&Math.abs(l-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(l+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(h+1)/2,T=(p+1)/2,E=(d+f)/4,w=(l+_)/4,C=(g+m)/4;return M>x&&M>T?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=E/n,s=w/n):x>T?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=E/r,s=C/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=w/s,r=C/s),this.set(n,r,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(l-_)*(l-_)+(f-d)*(f-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(l-_)/y,this.z=(f-d)/y,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class af extends dr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new He(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new ka(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends af{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class wc extends He{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lf extends He{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(is),eo.subVectors(this.max,is),vr.subVectors(t.a,is),xr.subVectors(t.b,is),yr.subVectors(t.c,is),yi.subVectors(xr,vr),Mi.subVectors(yr,xr),Gi.subVectors(vr,yr);let e=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Gi.z,Gi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Gi.z,0,-Gi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Gi.y,Gi.x,0];return!ul(e,vr,xr,yr,eo)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,vr,xr,yr,eo))?!1:(no.crossVectors(yi,Mi),e=[no.x,no.y,no.z],ul(e,vr,xr,yr,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ri=[new L,new L,new L,new L,new L,new L,new L,new L],In=new L,to=new zi,vr=new L,xr=new L,yr=new L,yi=new L,Mi=new L,Gi=new L,is=new L,eo=new L,no=new L,Wi=new L;function ul(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Wi.fromArray(i,s);const a=r.x*Math.abs(Wi.x)+r.y*Math.abs(Wi.y)+r.z*Math.abs(Wi.z),u=t.dot(Wi),c=e.dot(Wi),d=n.dot(Wi);if(Math.max(-Math.max(u,c,d),Math.min(u,c,d))>a)return!1}return!0}const Nd=new zi,rs=new L,hl=new L;class ki{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Nd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);const e=rs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(rs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(hl)),this.expandByPoint(rs.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const si=new L,fl=new L,io=new L,Si=new L,dl=new L,ro=new L,pl=new L;class Ha{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){fl.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(fl);const s=t.distanceTo(e)*.5,o=-this.direction.dot(io),a=Si.dot(this.direction),u=-Si.dot(io),c=Si.lengthSq(),d=Math.abs(1-o*o);let l,f,h,g;if(d>0)if(l=o*u-a,f=o*a-u,g=s*d,l>=0)if(f>=-g)if(f<=g){const _=1/d;l*=_,f*=_,h=l*(l+o*f+2*a)+f*(o*l+f+2*u)+c}else f=s,l=Math.max(0,-(o*f+a)),h=-l*l+f*(f+2*u)+c;else f=-s,l=Math.max(0,-(o*f+a)),h=-l*l+f*(f+2*u)+c;else f<=-g?(l=Math.max(0,-(-o*s+a)),f=l>0?-s:Math.min(Math.max(-s,-u),s),h=-l*l+f*(f+2*u)+c):f<=g?(l=0,f=Math.min(Math.max(-s,-u),s),h=f*(f+2*u)+c):(l=Math.max(0,-(o*s+a)),f=l>0?s:Math.min(Math.max(-s,-u),s),h=-l*l+f*(f+2*u)+c);else f=o>0?-s:s,l=Math.max(0,-(o*f+a)),h=-l*l+f*(f+2*u)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,l),r&&r.copy(fl).addScaledVector(io,f),h}intersectSphere(t,e){si.subVectors(t.center,this.origin);const n=si.dot(this.direction),r=si.dot(si)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,u=n+o;return u<0?null:a<0?this.at(u,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,u;const c=1/this.direction.x,d=1/this.direction.y,l=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),d>=0?(s=(t.min.y-f.y)*d,o=(t.max.y-f.y)*d):(s=(t.max.y-f.y)*d,o=(t.min.y-f.y)*d),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),l>=0?(a=(t.min.z-f.z)*l,u=(t.max.z-f.z)*l):(a=(t.max.z-f.z)*l,u=(t.min.z-f.z)*l),n>u||a>r)||((a>n||n!==n)&&(n=a),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,r,s){dl.subVectors(e,t),ro.subVectors(n,t),pl.crossVectors(dl,ro);let o=this.direction.dot(pl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);const u=a*this.direction.dot(ro.crossVectors(Si,ro));if(u<0)return null;const c=a*this.direction.dot(dl.cross(Si));if(c<0||u+c>o)return null;const d=-a*Si.dot(pl);return d<0?null:this.at(d/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,r,s,o,a,u,c,d,l,f,h,g,_,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,u,c,d,l,f,h,g,_,m)}set(t,e,n,r,s,o,a,u,c,d,l,f,h,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=u,p[2]=c,p[6]=d,p[10]=l,p[14]=f,p[3]=h,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Mr.setFromMatrixColumn(t,0).length(),s=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),u=Math.cos(r),c=Math.sin(r),d=Math.cos(s),l=Math.sin(s);if(t.order==="XYZ"){const f=o*d,h=o*l,g=a*d,_=a*l;e[0]=u*d,e[4]=-u*l,e[8]=c,e[1]=h+g*c,e[5]=f-_*c,e[9]=-a*u,e[2]=_-f*c,e[6]=g+h*c,e[10]=o*u}else if(t.order==="YXZ"){const f=u*d,h=u*l,g=c*d,_=c*l;e[0]=f+_*a,e[4]=g*a-h,e[8]=o*c,e[1]=o*l,e[5]=o*d,e[9]=-a,e[2]=h*a-g,e[6]=_+f*a,e[10]=o*u}else if(t.order==="ZXY"){const f=u*d,h=u*l,g=c*d,_=c*l;e[0]=f-_*a,e[4]=-o*l,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*d,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*u}else if(t.order==="ZYX"){const f=o*d,h=o*l,g=a*d,_=a*l;e[0]=u*d,e[4]=g*c-h,e[8]=f*c+_,e[1]=u*l,e[5]=_*c+f,e[9]=h*c-g,e[2]=-c,e[6]=a*u,e[10]=o*u}else if(t.order==="YZX"){const f=o*u,h=o*c,g=a*u,_=a*c;e[0]=u*d,e[4]=_-f*l,e[8]=g*l+h,e[1]=l,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=h*l+g,e[10]=f-_*l}else if(t.order==="XZY"){const f=o*u,h=o*c,g=a*u,_=a*c;e[0]=u*d,e[4]=-l,e[8]=c*d,e[1]=f*l+_,e[5]=o*d,e[9]=h*l-g,e[2]=g*l-h,e[6]=a*d,e[10]=_*l+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fd,t,Od)}lookAt(t,e,n){const r=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),bi.crossVectors(n,mn),bi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),bi.crossVectors(n,mn)),bi.normalize(),so.crossVectors(mn,bi),r[0]=bi.x,r[4]=so.x,r[8]=mn.x,r[1]=bi.y,r[5]=so.y,r[9]=mn.y,r[2]=bi.z,r[6]=so.z,r[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],u=n[8],c=n[12],d=n[1],l=n[5],f=n[9],h=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],M=n[7],x=n[11],T=n[15],E=r[0],w=r[4],C=r[8],v=r[12],S=r[1],P=r[5],I=r[9],U=r[13],B=r[2],k=r[6],V=r[10],Y=r[14],W=r[3],st=r[7],nt=r[11],Et=r[15];return s[0]=o*E+a*S+u*B+c*W,s[4]=o*w+a*P+u*k+c*st,s[8]=o*C+a*I+u*V+c*nt,s[12]=o*v+a*U+u*Y+c*Et,s[1]=d*E+l*S+f*B+h*W,s[5]=d*w+l*P+f*k+h*st,s[9]=d*C+l*I+f*V+h*nt,s[13]=d*v+l*U+f*Y+h*Et,s[2]=g*E+_*S+m*B+p*W,s[6]=g*w+_*P+m*k+p*st,s[10]=g*C+_*I+m*V+p*nt,s[14]=g*v+_*U+m*Y+p*Et,s[3]=y*E+M*S+x*B+T*W,s[7]=y*w+M*P+x*k+T*st,s[11]=y*C+M*I+x*V+T*nt,s[15]=y*v+M*U+x*Y+T*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],u=t[9],c=t[13],d=t[2],l=t[6],f=t[10],h=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*u*l-r*c*l-s*a*f+n*c*f+r*a*h-n*u*h)+_*(+e*u*h-e*c*f+s*o*f-r*o*h+r*c*d-s*u*d)+m*(+e*c*l-e*a*h-s*o*l+n*o*h+s*a*d-n*c*d)+p*(-r*a*d-e*u*l+e*a*f+r*o*l-n*o*f+n*u*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],u=t[6],c=t[7],d=t[8],l=t[9],f=t[10],h=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=l*m*c-_*f*c+_*u*h-a*m*h-l*u*p+a*f*p,M=g*f*c-d*m*c-g*u*h+o*m*h+d*u*p-o*f*p,x=d*_*c-g*l*c+g*a*h-o*_*h-d*a*p+o*l*p,T=g*l*u-d*_*u-g*a*f+o*_*f+d*a*m-o*l*m,E=e*y+n*M+r*x+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return t[0]=y*w,t[1]=(_*f*s-l*m*s-_*r*h+n*m*h+l*r*p-n*f*p)*w,t[2]=(a*m*s-_*u*s+_*r*c-n*m*c-a*r*p+n*u*p)*w,t[3]=(l*u*s-a*f*s-l*r*c+n*f*c+a*r*h-n*u*h)*w,t[4]=M*w,t[5]=(d*m*s-g*f*s+g*r*h-e*m*h-d*r*p+e*f*p)*w,t[6]=(g*u*s-o*m*s-g*r*c+e*m*c+o*r*p-e*u*p)*w,t[7]=(o*f*s-d*u*s+d*r*c-e*f*c-o*r*h+e*u*h)*w,t[8]=x*w,t[9]=(g*l*s-d*_*s-g*n*h+e*_*h+d*n*p-e*l*p)*w,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*p+e*a*p)*w,t[11]=(d*a*s-o*l*s-d*n*c+e*l*c+o*n*h-e*a*h)*w,t[12]=T*w,t[13]=(d*_*r-g*l*r+g*n*f-e*_*f-d*n*m+e*l*m)*w,t[14]=(g*a*r-o*_*r-g*n*u+e*_*u+o*n*m-e*a*m)*w,t[15]=(o*l*r-d*a*r+d*n*u-e*l*u-o*n*f+e*a*f)*w,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,u=t.z,c=s*o,d=s*a;return this.set(c*o+n,c*a-r*u,c*u+r*a,0,c*a+r*u,d*a+n,d*u-r*o,0,c*u-r*a,d*u+r*o,s*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,u=e._w,c=s+s,d=o+o,l=a+a,f=s*c,h=s*d,g=s*l,_=o*d,m=o*l,p=a*l,y=u*c,M=u*d,x=u*l,T=n.x,E=n.y,w=n.z;return r[0]=(1-(_+p))*T,r[1]=(h+x)*T,r[2]=(g-M)*T,r[3]=0,r[4]=(h-x)*E,r[5]=(1-(f+p))*E,r[6]=(m+y)*E,r[7]=0,r[8]=(g+M)*w,r[9]=(m-y)*w,r[10]=(1-(f+_))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Mr.set(r[0],r[1],r[2]).length();const o=Mr.set(r[4],r[5],r[6]).length(),a=Mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Nn.copy(this);const c=1/s,d=1/o,l=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=d,Nn.elements[5]*=d,Nn.elements[6]*=d,Nn.elements[8]*=l,Nn.elements[9]*=l,Nn.elements[10]*=l,e.setFromRotationMatrix(Nn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Gn,u=!1){const c=this.elements,d=2*s/(e-t),l=2*s/(n-r),f=(e+t)/(e-t),h=(n+r)/(n-r);let g,_;if(u)g=s/(o-s),_=o*s/(o-s);else if(a===Gn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Us)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=l,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Gn,u=!1){const c=this.elements,d=2/(e-t),l=2/(n-r),f=-(e+t)/(e-t),h=-(n+r)/(n-r);let g,_;if(u)g=1/(o-s),_=o/(o-s);else if(a===Gn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Us)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=l,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Mr=new L,Nn=new pe,Fd=new L(0,0,0),Od=new L(1,1,1),bi=new L,so=new L,mn=new L,au=new pe,lu=new Un;class Pn{constructor(t=0,e=0,n=0,r=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],u=r[1],c=r[5],d=r[9],l=r[2],f=r[6],h=r[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Rc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bd=0;const cu=new L,Sr=new Un,oi=new pe,oo=new L,ss=new L,zd=new L,kd=new Un,uu=new L(1,0,0),hu=new L(0,1,0),fu=new L(0,0,1),du={type:"added"},Hd={type:"removed"},br={type:"childadded",child:null},ml={type:"childremoved",child:null};class Ee extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new L,e=new Pn,n=new Un,r=new L(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pe},normalMatrix:{value:new $t}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ss,oo,this.up):oi.lookAt(oo,ss,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(oi),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),br.child=t,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,t,zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const u=a.shapes;if(Array.isArray(u))for(let c=0,d=u.length;c<d;c++){const l=u[c];s(t.shapes,l)}else s(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let u=0,c=this.material.length;u<c;u++)a.push(s(t.materials,this.material[u]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const u=this.animations[a];r.animations.push(s(t.animations,u))}}if(e){const a=o(t.geometries),u=o(t.materials),c=o(t.textures),d=o(t.images),l=o(t.shapes),f=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),l.length>0&&(n.shapes=l),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const u=[];for(const c in a){const d=a[c];delete d.metadata,u.push(d)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Ee.DEFAULT_UP=new L(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new L,ai=new L,gl=new L,li=new L,Er=new L,Tr=new L,pu=new L,_l=new L,vl=new L,xl=new L,yl=new De,Ml=new De,Sl=new De;class xn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Fn.subVectors(t,e),r.cross(Fn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Fn.subVectors(r,e),ai.subVectors(n,e),gl.subVectors(t,e);const o=Fn.dot(Fn),a=Fn.dot(ai),u=Fn.dot(gl),c=ai.dot(ai),d=ai.dot(gl),l=o*c-a*a;if(l===0)return s.set(0,0,0),null;const f=1/l,h=(c*u-a*d)*f,g=(o*d-a*u)*f;return s.set(1-h-g,g,h)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,r,s,o,a,u){return this.getBarycoord(t,e,n,r,li)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,li.x),u.addScaledVector(o,li.y),u.addScaledVector(a,li.z),u)}static getInterpolatedAttribute(t,e,n,r,s,o){return yl.setScalar(0),Ml.setScalar(0),Sl.setScalar(0),yl.fromBufferAttribute(t,e),Ml.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(yl,s.x),o.addScaledVector(Ml,s.y),o.addScaledVector(Sl,s.z),o}static isFrontFacing(t,e,n,r){return Fn.subVectors(n,e),ai.subVectors(t,e),Fn.cross(ai).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Er.subVectors(r,n),Tr.subVectors(s,n),_l.subVectors(t,n);const u=Er.dot(_l),c=Tr.dot(_l);if(u<=0&&c<=0)return e.copy(n);vl.subVectors(t,r);const d=Er.dot(vl),l=Tr.dot(vl);if(d>=0&&l<=d)return e.copy(r);const f=u*l-d*c;if(f<=0&&u>=0&&d<=0)return o=u/(u-d),e.copy(n).addScaledVector(Er,o);xl.subVectors(t,s);const h=Er.dot(xl),g=Tr.dot(xl);if(g>=0&&h<=g)return e.copy(s);const _=h*c-u*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Tr,a);const m=d*g-h*l;if(m<=0&&l-d>=0&&h-g>=0)return pu.subVectors(s,r),a=(l-d)/(l-d+(h-g)),e.copy(r).addScaledVector(pu,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Er,o).addScaledVector(Tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},ao={h:0,s:0,l:0};function bl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=le.workingColorSpace){if(t=Ac(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=bl(o,s,t+1/3),this.g=bl(o,s,t),this.b=bl(o,s,t-1/3)}return le.colorSpaceToWorking(this,r),this}setStyle(t,e=an){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const n=cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return le.workingToColorSpace(Qe.copy(this),t),Math.round(ie(Qe.r*255,0,255))*65536+Math.round(ie(Qe.g*255,0,255))*256+Math.round(ie(Qe.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Qe.copy(this),e);const n=Qe.r,r=Qe.g,s=Qe.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let u,c;const d=(a+o)/2;if(a===o)u=0,c=0;else{const l=o-a;switch(c=d<=.5?l/(o+a):l/(2-o-a),o){case n:u=(r-s)/l+(r<s?6:0);break;case r:u=(s-n)/l+2;break;case s:u=(n-r)/l+4;break}u/=6}return t.h=u,t.s=c,t.l=d,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=an){le.workingToColorSpace(Qe.copy(this),t);const e=Qe.r,n=Qe.g,r=Qe.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(ao);const n=As(Ei.h,ao.h,e),r=As(Ei.s,ao.s,e),s=As(Ei.l,ao.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new Wt;Wt.NAMES=cf;let Vd=0;class vi extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=rr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=ko,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==ko&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const u=s[a];delete u.metadata,o.push(u)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Le extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new L,lo=new yt;let Gd=0;class ln{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ea,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),r=ve(r,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ea&&(t.usage=this.usage),t}}class Cc extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Pc extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Wd=0;const bn=new pe,El=new Ee,Ar=new L,gn=new zi,os=new zi,qe=new L;class Ae extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rf(t)?Pc:Cc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $t().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return El.lookAt(t),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];os.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(gn.min,os.min),gn.expandByPoint(qe),qe.addVectors(gn.max,os.max),gn.expandByPoint(qe)):(gn.expandByPoint(os.min),gn.expandByPoint(os.max))}gn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)qe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(qe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],u=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)qe.fromBufferAttribute(a,c),u&&(Ar.fromBufferAttribute(t,c),qe.add(Ar)),r=Math.max(r,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],u=[];for(let C=0;C<n.count;C++)a[C]=new L,u[C]=new L;const c=new L,d=new L,l=new L,f=new yt,h=new yt,g=new yt,_=new L,m=new L;function p(C,v,S){c.fromBufferAttribute(n,C),d.fromBufferAttribute(n,v),l.fromBufferAttribute(n,S),f.fromBufferAttribute(s,C),h.fromBufferAttribute(s,v),g.fromBufferAttribute(s,S),d.sub(c),l.sub(c),h.sub(f),g.sub(f);const P=1/(h.x*g.y-g.x*h.y);isFinite(P)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(l,-h.y).multiplyScalar(P),m.copy(l).multiplyScalar(h.x).addScaledVector(d,-g.x).multiplyScalar(P),a[C].add(_),a[v].add(_),a[S].add(_),u[C].add(m),u[v].add(m),u[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,v=y.length;C<v;++C){const S=y[C],P=S.start,I=S.count;for(let U=P,B=P+I;U<B;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new L,x=new L,T=new L,E=new L;function w(C){T.fromBufferAttribute(r,C),E.copy(T);const v=a[C];M.copy(v),M.sub(T.multiplyScalar(T.dot(v))).normalize(),x.crossVectors(E,v);const P=x.dot(u[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,P)}for(let C=0,v=y.length;C<v;++C){const S=y[C],P=S.start,I=S.count;for(let U=P,B=P+I;U<B;U+=3)w(t.getX(U+0)),w(t.getX(U+1)),w(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const r=new L,s=new L,o=new L,a=new L,u=new L,c=new L,d=new L,l=new L;if(t)for(let f=0,h=t.count;f<h;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),d.subVectors(o,s),l.subVectors(r,s),d.cross(l),a.fromBufferAttribute(n,g),u.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(d),u.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,u.x,u.y,u.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),d.subVectors(o,s),l.subVectors(r,s),d.cross(l),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,u){const c=a.array,d=a.itemSize,l=a.normalized,f=new c.constructor(u.length*d);let h=0,g=0;for(let _=0,m=u.length;_<m;_++){a.isInterleavedBufferAttribute?h=u[_]*a.data.stride+a.offset:h=u[_]*d;for(let p=0;p<d;p++)f[g++]=c[h++]}return new ln(f,d,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,r=this.attributes;for(const a in r){const u=r[a],c=t(u,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const u=[],c=s[a];for(let d=0,l=c.length;d<l;d++){const f=c[d],h=t(f,n);u.push(h)}e.morphAttributes[a]=u}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,u=o.length;a<u;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const c in u)u[c]!==void 0&&(t[c]=u[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const u in n){const c=n[u];t.data.attributes[u]=c.toJSON(t.data)}const r={};let s=!1;for(const u in this.morphAttributes){const c=this.morphAttributes[u],d=[];for(let l=0,f=c.length;l<f;l++){const h=c[l];d.push(h.toJSON(t.data))}d.length>0&&(r[u]=d,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(e))}const s=t.morphAttributes;for(const c in s){const d=[],l=s[c];for(let f=0,h=l.length;f<h;f++)d.push(l[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const l=o[c];this.addGroup(l.start,l.count,l.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mu=new pe,Xi=new Ha,co=new ki,gu=new L,uo=new L,ho=new L,fo=new L,Tl=new L,po=new L,_u=new L,mo=new L;class ke extends Ee{constructor(t=new Ae,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){po.set(0,0,0);for(let u=0,c=s.length;u<c;u++){const d=a[u],l=s[u];d!==0&&(Tl.fromBufferAttribute(l,t),o?po.addScaledVector(Tl,d):po.addScaledVector(Tl.sub(e),d))}e.add(po)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),Xi.copy(t.ray).recast(t.near),!(co.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(co,gu)===null||Xi.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(s).invert(),Xi.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,u=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,l=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,h.start),M=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,T=M;x<T;x+=3){const E=a.getX(x),w=a.getX(x+1),C=a.getX(x+2);r=go(this,p,t,n,c,d,l,E,w,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);r=go(this,o,t,n,c,d,l,y,M,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,h.start),M=Math.min(u.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,T=M;x<T;x+=3){const E=x,w=x+1,C=x+2;r=go(this,p,t,n,c,d,l,E,w,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,h.start),_=Math.min(u.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){const y=m,M=m+1,x=m+2;r=go(this,o,t,n,c,d,l,y,M,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Xd(i,t,e,n,r,s,o,a){let u;if(t.side===$e?u=n.intersectTriangle(o,s,r,!0,a):u=n.intersectTriangle(r,s,o,t.side===mi,a),u===null)return null;mo.copy(a),mo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,t,e,n,r,s,o,a,u,c){i.getVertexPosition(a,uo),i.getVertexPosition(u,ho),i.getVertexPosition(c,fo);const d=Xd(i,t,e,n,uo,ho,fo,_u);if(d){const l=new L;xn.getBarycoord(_u,uo,ho,fo,l),r&&(d.uv=xn.getInterpolatedAttribute(r,a,u,c,l,new yt)),s&&(d.uv1=xn.getInterpolatedAttribute(s,a,u,c,l,new yt)),o&&(d.normal=xn.getInterpolatedAttribute(o,a,u,c,l,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:u,c,normal:new L,materialIndex:0};xn.getNormal(uo,ho,fo,f.normal),d.face=f,d.barycoord=l}return d}class Hi extends Ae{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const u=[],c=[],d=[],l=[];let f=0,h=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(l,2));function g(_,m,p,y,M,x,T,E,w,C,v){const S=x/w,P=T/C,I=x/2,U=T/2,B=E/2,k=w+1,V=C+1;let Y=0,W=0;const st=new L;for(let nt=0;nt<V;nt++){const Et=nt*P-U;for(let kt=0;kt<k;kt++){const Ot=kt*S-I;st[_]=Ot*y,st[m]=Et*M,st[p]=B,c.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[p]=E>0?1:-1,d.push(st.x,st.y,st.z),l.push(kt/w),l.push(1-nt/C),Y+=1}}for(let nt=0;nt<C;nt++)for(let Et=0;Et<w;Et++){const kt=f+Et+k*nt,Ot=f+Et+k*(nt+1),ae=f+(Et+1)+k*(nt+1),se=f+(Et+1)+k*nt;u.push(kt,Ot,se),u.push(Ot,ae,se),W+=6}a.addGroup(h,W,v),h+=W,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Yr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function on(i){const t={};for(let e=0;e<i.length;e++){const n=Yr(i[e]);for(const r in n)t[r]=n[r]}return t}function qd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const hf={clone:Yr,merge:on};var Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Dc extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new L,vu=new yt,xu=new yt;class vn extends Dc{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,vu,xu),e.subVectors(xu,vu)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const u=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/u,e-=o.offsetY*n/c,r*=o.width/u,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const wr=-90,Rr=1;class ff extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new vn(wr,Rr,t,e);r.layers=this.layers,this.add(r);const s=new vn(wr,Rr,t,e);s.layers=this.layers,this.add(s);const o=new vn(wr,Rr,t,e);o.layers=this.layers,this.add(o);const a=new vn(wr,Rr,t,e);a.layers=this.layers,this.add(a);const u=new vn(wr,Rr,t,e);u.layers=this.layers,this.add(u);const c=new vn(wr,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,u]=e;for(const c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,u,c,d]=this.children,l=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,u),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,d),t.setRenderTarget(l,f,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Lc extends He{constructor(t=[],e=ar,n,r,s,o,a,u,c,d){super(t,e,n,r,s,o,a,u,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class df extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Lc(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hi(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ti});s.uniforms.tEquirect.value=e;const o=new ke(r,s),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=An),new ff(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class en extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kd={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,u=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],f=d.position.distanceTo(l.position),h=.02,g=.005;c.inputState.pinching&&f>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return a!==null&&(a.visible=r!==null),u!==null&&(u.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class pf extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ea,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new L;class Os{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),r=ve(r,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Os(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Va extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Cr;const as=new L,Pr=new L,Dr=new L,Lr=new yt,ls=new yt,gf=new pe,_o=new L,cs=new L,vo=new L,yu=new yt,Al=new yt,Mu=new yt;class Uc extends Ee{constructor(t=new Va){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mf(e,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new Os(n,3,0,!1)),Cr.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=Cr,this.material=t,this.center=new yt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pr.setFromMatrixScale(this.matrixWorld),gf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Dr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;xo(_o.set(-.5,-.5,0),Dr,o,Pr,r,s),xo(cs.set(.5,-.5,0),Dr,o,Pr,r,s),xo(vo.set(.5,.5,0),Dr,o,Pr,r,s),yu.set(0,0),Al.set(1,0),Mu.set(1,1);let a=t.ray.intersectTriangle(_o,cs,vo,!1,as);if(a===null&&(xo(cs.set(-.5,.5,0),Dr,o,Pr,r,s),Al.set(0,1),a=t.ray.intersectTriangle(_o,vo,cs,!1,as),a===null))return;const u=t.ray.origin.distanceTo(as);u<t.near||u>t.far||e.push({distance:u,point:as.clone(),uv:xn.getInterpolation(as,_o,cs,vo,yu,Al,Mu,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function xo(i,t,e,n,r,s){Lr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(ls.x=s*Lr.x-r*Lr.y,ls.y=r*Lr.x+s*Lr.y):ls.copy(Lr),i.copy(t),i.x+=ls.x,i.y+=ls.y,i.applyMatrix4(gf)}class _f extends He{constructor(t=null,e=1,n=1,r,s,o,a,u,c=fn,d=fn,l,f){super(null,o,a,u,c,d,r,s,l,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ql extends ln{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ur=new pe,Su=new pe,yo=[],bu=new zi,$d=new pe,us=new ke,hs=new ki;class pr extends ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ql(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,$d)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ur),bu.copy(t.boundingBox).applyMatrix4(Ur),this.boundingBox.union(bu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ur),hs.copy(t.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),t.ray.intersectsSphere(hs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ur),Su.multiplyMatrices(n,Ur),us.matrixWorld=Su,us.raycast(t,yo);for(let o=0,a=yo.length;o<a;o++){const u=yo[o];u.instanceId=s,u.object=this,e.push(u)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _f(new Float32Array(r*this.count),r,this.count,Fa,Vn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,u=r*t;s[u]=a,s.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wl=new L,Jd=new L,Zd=new $t;class wi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=wl.subVectors(n,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zd.getNormalMatrix(t),r=this.coplanarPoint(wl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new ki,Qd=new yt(.5,.5),Mo=new L;class Ga{constructor(t=new wi,e=new wi,n=new wi,r=new wi,s=new wi,o=new wi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],u=s[2],c=s[3],d=s[4],l=s[5],f=s[6],h=s[7],g=s[8],_=s[9],m=s[10],p=s[11],y=s[12],M=s[13],x=s[14],T=s[15];if(r[0].setComponents(c-o,h-d,p-g,T-y).normalize(),r[1].setComponents(c+o,h+d,p+g,T+y).normalize(),r[2].setComponents(c+a,h+l,p+_,T+M).normalize(),r[3].setComponents(c-a,h-l,p-_,T-M).normalize(),n)r[4].setComponents(u,f,m,x).normalize(),r[5].setComponents(c-u,h-f,p-m,T-x).normalize();else if(r[4].setComponents(c-u,h-f,p-m,T-x).normalize(),e===Gn)r[5].setComponents(c+u,h+f,p+m,T+x).normalize();else if(e===Us)r[5].setComponents(u,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);const e=Qd.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Mo.x=r.normal.x>0?t.max.x:t.min.x,Mo.y=r.normal.y>0?t.max.y:t.min.y,Mo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qs extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ta=new L,Aa=new L,Eu=new pe,fs=new Ha,So=new ki,Rl=new L,Tu=new L;class vf extends Ee{constructor(t=new Ae,e=new qs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Ta.fromBufferAttribute(e,r-1),Aa.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Ta.distanceTo(Aa);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),So.radius+=s,t.ray.intersectsSphere(So)===!1)return;Eu.copy(r).invert(),fs.copy(t.ray).applyMatrix4(Eu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const h=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=h,m=g-1;_<m;_+=c){const p=d.getX(_),y=d.getX(_+1),M=bo(this,t,fs,u,p,y,_);M&&e.push(M)}if(this.isLineLoop){const _=d.getX(g-1),m=d.getX(h),p=bo(this,t,fs,u,_,m,g-1);p&&e.push(p)}}else{const h=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=h,m=g-1;_<m;_+=c){const p=bo(this,t,fs,u,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=bo(this,t,fs,u,g-1,h,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function bo(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(Ta.fromBufferAttribute(a,r),Aa.fromBufferAttribute(a,s),e.distanceSqToSegment(Ta,Aa,Rl,Tu)>n)return;Rl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Rl);if(!(c<t.near||c>t.far))return{distance:c,point:Tu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Au=new L,wu=new L;class Ys extends vf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Au.fromBufferAttribute(e,r),wu.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Au.distanceTo(wu);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ic extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ru=new pe,tc=new Ha,Eo=new ki,To=new L;class xf extends Ee{constructor(t=new Ae,e=new Ic){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),Eo.radius+=s,t.ray.intersectsSphere(Eo)===!1)return;Ru.copy(r).invert(),tc.copy(t.ray).applyMatrix4(Ru);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,c=n.index,l=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=f,_=h;g<_;g++){const m=c.getX(g);To.fromBufferAttribute(l,m),Cu(To,m,u,r,t,e,this)}}else{const f=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let g=f,_=h;g<_;g++)To.fromBufferAttribute(l,g),Cu(To,g,u,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Cu(i,t,e,n,r,s,o){const a=tc.distanceSqToPoint(i);if(a<e){const u=new L;tc.closestPointToPoint(i,u),u.applyMatrix4(n);const c=r.ray.origin.distanceTo(u);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:u,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class yf extends He{constructor(t,e,n,r,s,o,a,u,c){super(t,e,n,r,s,o,a,u,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nc extends He{constructor(t,e,n=Ii,r,s,o,a=fn,u=fn,c,d=Xr,l=1){if(d!==Xr&&d!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:l};super(f,r,s,o,a,u,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ka(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fc extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Wa extends Ae{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],u=[],c=new L,d=new yt;o.push(0,0,0),a.push(0,0,1),u.push(.5,.5);for(let l=0,f=3;l<=e;l++,f+=3){const h=n+l/e*r;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[f]/t+1)/2,d.y=(o[f+1]/t+1)/2,u.push(d.x,d.y)}for(let l=1;l<=e;l++)s.push(l,l+1,0);this.setIndex(s),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wn extends Ae{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:u};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],l=[],f=[],h=[];let g=0;const _=[],m=n/2;let p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(h,2));function y(){const x=new L,T=new L;let E=0;const w=(e-t)/n;for(let C=0;C<=s;C++){const v=[],S=C/s,P=S*(e-t)+t;for(let I=0;I<=r;I++){const U=I/r,B=U*u+a,k=Math.sin(B),V=Math.cos(B);T.x=P*k,T.y=-S*n+m,T.z=P*V,l.push(T.x,T.y,T.z),x.set(k,w,V).normalize(),f.push(x.x,x.y,x.z),h.push(U,1-S),v.push(g++)}_.push(v)}for(let C=0;C<r;C++)for(let v=0;v<s;v++){const S=_[v][C],P=_[v+1][C],I=_[v+1][C+1],U=_[v][C+1];(t>0||v!==0)&&(d.push(S,P,U),E+=3),(e>0||v!==s-1)&&(d.push(P,I,U),E+=3)}c.addGroup(p,E,0),p+=E}function M(x){const T=g,E=new yt,w=new L;let C=0;const v=x===!0?t:e,S=x===!0?1:-1;for(let I=1;I<=r;I++)l.push(0,m*S,0),f.push(0,S,0),h.push(.5,.5),g++;const P=g;for(let I=0;I<=r;I++){const B=I/r*u+a,k=Math.cos(B),V=Math.sin(B);w.x=v*V,w.y=m*S,w.z=v*k,l.push(w.x,w.y,w.z),f.push(0,S,0),E.x=k*.5+.5,E.y=V*.5*S+.5,h.push(E.x,E.y),g++}for(let I=0;I<r;I++){const U=T+I,B=P+I;x===!0?d.push(B,B+1,U):d.push(B+1,B,U),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xa extends Wn{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Xa(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qa extends Ae{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),c(n),d(),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(s.slice(),3)),this.setAttribute("uv",new Jt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new L,x=new L,T=new L;for(let E=0;E<e.length;E+=3)h(e[E+0],M),h(e[E+1],x),h(e[E+2],T),u(M,x,T,y)}function u(y,M,x,T){const E=T+1,w=[];for(let C=0;C<=E;C++){w[C]=[];const v=y.clone().lerp(x,C/E),S=M.clone().lerp(x,C/E),P=E-C;for(let I=0;I<=P;I++)I===0&&C===E?w[C][I]=v:w[C][I]=v.clone().lerp(S,I/P)}for(let C=0;C<E;C++)for(let v=0;v<2*(E-C)-1;v++){const S=Math.floor(v/2);v%2===0?(f(w[C][S+1]),f(w[C+1][S]),f(w[C][S])):(f(w[C][S+1]),f(w[C+1][S+1]),f(w[C+1][S]))}}function c(y){const M=new L;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(y),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function d(){const y=new L;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const x=m(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(x,1-T)}g(),l()}function l(){for(let y=0;y<o.length;y+=6){const M=o[y+0],x=o[y+2],T=o[y+4],E=Math.max(M,x,T),w=Math.min(M,x,T);E>.9&&w<.1&&(M<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function h(y,M){const x=y*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const y=new L,M=new L,x=new L,T=new L,E=new yt,w=new yt,C=new yt;for(let v=0,S=0;v<s.length;v+=9,S+=6){y.set(s[v+0],s[v+1],s[v+2]),M.set(s[v+3],s[v+4],s[v+5]),x.set(s[v+6],s[v+7],s[v+8]),E.set(o[S+0],o[S+1]),w.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),T.copy(y).add(M).add(x).divideScalar(3);const P=m(T);_(E,S+0,y,P),_(w,S+2,M,P),_(C,S+4,x,P)}}function _(y,M,x,T){T<0&&y.x===1&&(o[M]=y.x-1),x.x===0&&x.z===0&&(o[M]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qa(t.vertices,t.indices,t.radius,t.details)}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,u=s-1,c;for(;a<=u;)if(r=Math.floor(a+(u-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)u=r-1;else{u=r;break}if(r=u,n[r]===o)return r/(s-1);const d=n[r],f=n[r+1]-d,h=(o-d)/f;return(r+h)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),u=e||(o.isVector2?new yt:new L);return u.copy(a).sub(o).normalize(),u}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,r=[],s=[],o=[],a=new L,u=new pe;for(let h=0;h<=t;h++){const g=h/t;r[h]=this.getTangentAt(g,new L)}s[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const d=Math.abs(r[0].x),l=Math.abs(r[0].y),f=Math.abs(r[0].z);d<=c&&(c=d,n.set(1,0,0)),l<=c&&(c=l,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ie(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(u.makeRotationAxis(a,g))}o[h].crossVectors(r[h],s[h])}if(e===!0){let h=Math.acos(ie(s[0].dot(s[t]),-1,1));h/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let g=1;g<=t;g++)s[g].applyMatrix4(u.makeRotationAxis(r[g],h*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Oc extends ni{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=u}getPoint(t,e=new yt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let u=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=u-this.aX,h=c-this.aY;u=f*d-h*l+this.aX,c=f*l+h*d+this.aY}return n.set(u,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mf extends Oc{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Bc(){let i=0,t=0,e=0,n=0;function r(s,o,a,u){i=s,t=a,e=-3*s+3*o-2*a-u,n=2*s-2*o+a+u}return{initCatmullRom:function(s,o,a,u,c){r(o,a,c*(a-s),c*(u-o))},initNonuniformCatmullRom:function(s,o,a,u,c,d,l){let f=(o-s)/c-(a-s)/(c+d)+(a-o)/d,h=(a-o)/d-(u-o)/(d+l)+(u-a)/l;f*=d,h*=d,r(o,a,f,h)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const Ao=new L,Cl=new Bc,Pl=new Bc,Dl=new Bc;class zc extends ni{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new L){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),u=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:u===0&&a===s-1&&(a=s-2,u=1);let c,d;this.closed||a>0?c=r[(a-1)%s]:(Ao.subVectors(r[0],r[1]).add(r[0]),c=Ao);const l=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(Ao.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(l),h),_=Math.pow(l.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(d),h);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Cl.initNonuniformCatmullRom(c.x,l.x,f.x,d.x,g,_,m),Pl.initNonuniformCatmullRom(c.y,l.y,f.y,d.y,g,_,m),Dl.initNonuniformCatmullRom(c.z,l.z,f.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(c.x,l.x,f.x,d.x,this.tension),Pl.initCatmullRom(c.y,l.y,f.y,d.y,this.tension),Dl.initCatmullRom(c.z,l.z,f.z,d.z,this.tension));return n.set(Cl.calc(u),Pl.calc(u),Dl.calc(u)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new L().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Pu(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,u=i*a;return(2*e-2*n+s+o)*u+(-3*e+3*n-2*s-o)*a+s*i+e}function tp(i,t){const e=1-i;return e*e*t}function ep(i,t){return 2*(1-i)*i*t}function np(i,t){return i*i*t}function ws(i,t,e,n){return tp(i,t)+ep(i,e)+np(i,n)}function ip(i,t){const e=1-i;return e*e*e*t}function rp(i,t){const e=1-i;return 3*e*e*i*t}function sp(i,t){return 3*(1-i)*i*i*t}function op(i,t){return i*i*i*t}function Rs(i,t,e,n,r){return ip(i,t)+rp(i,e)+sp(i,n)+op(i,r)}class Sf extends ni{constructor(t=new yt,e=new yt,n=new yt,r=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(t,r.x,s.x,o.x,a.x),Rs(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bf extends ni{constructor(t=new L,e=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new L){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(t,r.x,s.x,o.x,a.x),Rs(t,r.y,s.y,o.y,a.y),Rs(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ef extends ni{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tf extends ni{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Af extends ni{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ws(t,r.x,s.x,o.x),ws(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kc extends ni{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ws(t,r.x,s.x,o.x),ws(t,r.y,s.y,o.y),ws(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wf extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,u=r[o===0?o:o-1],c=r[o],d=r[o>r.length-2?r.length-1:o+1],l=r[o>r.length-3?r.length-1:o+2];return n.set(Pu(a,u.x,c.x,d.x,l.x),Pu(a,u.y,c.y,d.y,l.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new yt().fromArray(r))}return this}}var ap=Object.freeze({__proto__:null,ArcCurve:Mf,CatmullRomCurve3:zc,CubicBezierCurve:Sf,CubicBezierCurve3:bf,EllipseCurve:Oc,LineCurve:Ef,LineCurve3:Tf,QuadraticBezierCurve:Af,QuadraticBezierCurve3:kc,SplineCurve:wf});class ur extends qa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ur(t.radius,t.detail)}}class Ya extends Ae{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=ie(r,0,Math.PI*2);const s=[],o=[],a=[],u=[],c=[],d=1/e,l=new L,f=new yt,h=new L,g=new L,_=new L;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,h.x=p*1,h.y=-m,h.z=p*0,_.copy(h),h.normalize(),u.push(h.x,h.y,h.z);break;case t.length-1:u.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),u.push(h.x,h.y,h.z),_.copy(g)}for(let y=0;y<=e;y++){const M=n+y*d*r,x=Math.sin(M),T=Math.cos(M);for(let E=0;E<=t.length-1;E++){l.x=t[E].x*x,l.y=t[E].y,l.z=t[E].x*T,o.push(l.x,l.y,l.z),f.x=y/e,f.y=E/(t.length-1),a.push(f.x,f.y);const w=u[3*E+0]*x,C=u[3*E+1],v=u[3*E+0]*T;c.push(w,C,v)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const x=M+y*t.length,T=x,E=x+t.length,w=x+t.length+1,C=x+1;s.push(T,E,C),s.push(w,C,E)}this.setIndex(s),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ya(t.points,t.segments,t.phiStart,t.phiLength)}}class Ln extends Ae{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),u=Math.floor(r),c=a+1,d=u+1,l=t/a,f=e/u,h=[],g=[],_=[],m=[];for(let p=0;p<d;p++){const y=p*f-o;for(let M=0;M<c;M++){const x=M*l-s;g.push(x,-y,0),_.push(0,0,1),m.push(M/a),m.push(1-p/u)}}for(let p=0;p<u;p++)for(let y=0;y<a;y++){const M=y+c*p,x=y+c*(p+1),T=y+1+c*(p+1),E=y+1+c*p;h.push(M,x,E),h.push(x,T,E)}this.setIndex(h),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class js extends Ae{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],u=[],c=[],d=[];let l=t;const f=(e-t)/r,h=new L,g=new yt;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const p=s+m/n*o;h.x=l*Math.cos(p),h.y=l*Math.sin(p),u.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,d.push(g.x,g.y)}l+=f}for(let _=0;_<r;_++){const m=_*(n+1);for(let p=0;p<n;p++){const y=p+m,M=y,x=y+n+1,T=y+n+2,E=y+1;a.push(M,x,E),a.push(x,T,E)}}this.setIndex(a),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class mr extends Ae{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const u=Math.min(o+a,Math.PI);let c=0;const d=[],l=new L,f=new L,h=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&u===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const E=T/e;l.x=-t*Math.cos(r+E*s)*Math.sin(o+M*a),l.y=t*Math.cos(o+M*a),l.z=t*Math.sin(r+E*s)*Math.sin(o+M*a),g.push(l.x,l.y,l.z),f.copy(l).normalize(),_.push(f.x,f.y,f.z),m.push(E+x,1-M),y.push(c++)}d.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=d[p][y+1],x=d[p][y],T=d[p+1][y],E=d[p+1][y+1];(p!==0||o>0)&&h.push(M,x,E),(p!==n-1||u<Math.PI)&&h.push(x,T,E)}this.setIndex(h),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fi extends Ae{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],u=[],c=[],d=new L,l=new L,f=new L;for(let h=0;h<=n;h++)for(let g=0;g<=r;g++){const _=g/r*s,m=h/n*Math.PI*2;l.x=(t+e*Math.cos(m))*Math.cos(_),l.y=(t+e*Math.cos(m))*Math.sin(_),l.z=e*Math.sin(m),a.push(l.x,l.y,l.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),f.subVectors(l,d).normalize(),u.push(f.x,f.y,f.z),c.push(g/r),c.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=r;g++){const _=(r+1)*h+g-1,m=(r+1)*(h-1)+g-1,p=(r+1)*(h-1)+g,y=(r+1)*h+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ja extends Ae{constructor(t=new kc(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,u=new L,c=new yt;let d=new L;const l=[],f=[],h=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(h,2));function _(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),y(),p()}function m(M){d=t.getPointAt(M/e,d);const x=o.normals[M],T=o.binormals[M];for(let E=0;E<=r;E++){const w=E/r*Math.PI*2,C=Math.sin(w),v=-Math.cos(w);u.x=v*x.x+C*T.x,u.y=v*x.y+C*T.y,u.z=v*x.z+C*T.z,u.normalize(),f.push(u.x,u.y,u.z),a.x=d.x+n*u.x,a.y=d.y+n*u.y,a.z=d.z+n*u.z,l.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let x=1;x<=r;x++){const T=(r+1)*(M-1)+(x-1),E=(r+1)*M+(x-1),w=(r+1)*M+x,C=(r+1)*(M-1)+x;g.push(T,E,C),g.push(E,w,C)}}function y(){for(let M=0;M<=e;M++)for(let x=0;x<=r;x++)c.x=M/e,c.y=x/r,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ja(new ap[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Yn extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Rf extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Cf extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const No={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Pf{constructor(t,e,n){const r=this;let s=!1,o=0,a=0,u;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,l){return c.push(d,l),this},this.removeHandler=function(d){const l=c.indexOf(d);return l!==-1&&c.splice(l,2),this},this.getHandler=function(d){for(let l=0,f=c.length;l<f;l+=2){const h=c[l],g=c[l+1];if(h.global&&(h.lastIndex=0),h.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Df=new Pf;class Ka{constructor(t){this.manager=t!==void 0?t:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ir=new WeakMap;class Lf extends Ka{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=No.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let l=Ir.get(o);l===void 0&&(l=[],Ir.set(o,l)),l.push({onLoad:e,onError:r})}return o}const a=Ns("img");function u(){d(),e&&e(this);const l=Ir.get(this)||[];for(let f=0;f<l.length;f++){const h=l[f];h.onLoad&&h.onLoad(this)}Ir.delete(this),s.manager.itemEnd(t)}function c(l){d(),r&&r(l),No.remove(`image:${t}`);const f=Ir.get(this)||[];for(let h=0;h<f.length;h++){const g=f[h];g.onError&&g.onError(l)}Ir.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function d(){a.removeEventListener("load",u,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",u,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),No.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class Uf extends Ka{constructor(t){super(t)}load(t,e,n,r){const s=new He,o=new Lf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}}class Hc extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class If extends Hc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ll=new pe,Du=new L,Lu=new L;class lp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Du.setFromMatrixPosition(t.matrixWorld),e.position.copy(Du),Lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lu),e.updateMatrixWorld(),Ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Vc extends Dc{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,u=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,u=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cp extends lp{constructor(){super(new Vc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ec extends Hc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new cp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Nf extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Uu(i,t,e,n){const r=up(n);switch(e){case Mc:return i*t;case Fa:return i*t/r.components*r.byteLength;case Oa:return i*t/r.components*r.byteLength;case bc:return i*t*2/r.components*r.byteLength;case Ba:return i*t*2/r.components*r.byteLength;case Sc:return i*t*3/r.components*r.byteLength;case wn:return i*t*4/r.components*r.byteLength;case za:return i*t*4/r.components*r.byteLength;case Ms:case Ss:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bs:case Es:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case Qo:return Math.max(i,16)*Math.max(t,8)/4;case $o:case Zo:return Math.max(i,8)*Math.max(t,8)/2;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _a:case va:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ya:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function up(i){switch(i){case qn:case _c:return{byteLength:1,components:1};case Gr:case vc:case $r:return{byteLength:2,components:1};case Ia:case Na:return{byteLength:2,components:4};case Ii:case Ua:case Vn:return{byteLength:4,components:1};case xc:case yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:La}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=La);function Ff(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function hp(i){const t=new WeakMap;function e(a,u){const c=a.array,d=a.usage,l=c.byteLength,f=i.createBuffer();i.bindBuffer(u,f),i.bufferData(u,c,d),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:l}}function n(a,u,c){const d=u.array,l=u.updateRanges;if(i.bindBuffer(c,a),l.length===0)i.bufferSubData(c,0,d);else{l.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<l.length;h++){const g=l[f],_=l[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,l[f]=_)}l.length=f+1;for(let h=0,g=l.length;h<g;h++){const _=l[h];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const u=t.get(a);u&&(i.deleteBuffer(u.buffer),t.delete(a))}function o(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,u));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,u),c.version=a.version}}return{get:r,remove:s,update:o}}var fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Np=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Fp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Op=`vec3 transformedNormal = objectNormal;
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
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qp=`#ifdef USE_GRADIENTMAP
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
}`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,im=`uniform bool receiveShadow;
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
#endif`,rm=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,um=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mm=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,$m=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f0=`uniform sampler2D t2D;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,x0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,w0=`#define LAMBERT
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
}`,R0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,C0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,L0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,U0=`#define PHONG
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
}`,I0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,N0=`#define STANDARD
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
}`,F0=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,O0=`#define TOON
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
}`,B0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,z0=`uniform float size;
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
}`,k0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,V0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,G0=`uniform float rotation;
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
}`,W0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:fp,alphahash_pars_fragment:dp,alphamap_fragment:pp,alphamap_pars_fragment:mp,alphatest_fragment:gp,alphatest_pars_fragment:_p,aomap_fragment:vp,aomap_pars_fragment:xp,batching_pars_vertex:yp,batching_vertex:Mp,begin_vertex:Sp,beginnormal_vertex:bp,bsdfs:Ep,iridescence_fragment:Tp,bumpmap_pars_fragment:Ap,clipping_planes_fragment:wp,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Pp,color_fragment:Dp,color_pars_fragment:Lp,color_pars_vertex:Up,color_vertex:Ip,common:Np,cube_uv_reflection_fragment:Fp,defaultnormal_vertex:Op,displacementmap_pars_vertex:Bp,displacementmap_vertex:zp,emissivemap_fragment:kp,emissivemap_pars_fragment:Hp,colorspace_fragment:Vp,colorspace_pars_fragment:Gp,envmap_fragment:Wp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:qp,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:rm,envmap_vertex:jp,fog_vertex:Kp,fog_pars_vertex:$p,fog_fragment:Jp,fog_pars_fragment:Zp,gradientmap_pars_fragment:Qp,lightmap_pars_fragment:tm,lights_lambert_fragment:em,lights_lambert_pars_fragment:nm,lights_pars_begin:im,lights_toon_fragment:sm,lights_toon_pars_fragment:om,lights_phong_fragment:am,lights_phong_pars_fragment:lm,lights_physical_fragment:cm,lights_physical_pars_fragment:um,lights_fragment_begin:hm,lights_fragment_maps:fm,lights_fragment_end:dm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:_m,map_fragment:vm,map_pars_fragment:xm,map_particle_fragment:ym,map_particle_pars_fragment:Mm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:bm,morphinstance_vertex:Em,morphcolor_vertex:Tm,morphnormal_vertex:Am,morphtarget_pars_vertex:wm,morphtarget_vertex:Rm,normal_fragment_begin:Cm,normal_fragment_maps:Pm,normal_pars_fragment:Dm,normal_pars_vertex:Lm,normal_vertex:Um,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Nm,clearcoat_normal_fragment_maps:Fm,clearcoat_pars_fragment:Om,iridescence_pars_fragment:Bm,opaque_fragment:zm,packing:km,premultiplied_alpha_fragment:Hm,project_vertex:Vm,dithering_fragment:Gm,dithering_pars_fragment:Wm,roughnessmap_fragment:Xm,roughnessmap_pars_fragment:qm,shadowmap_pars_fragment:Ym,shadowmap_pars_vertex:jm,shadowmap_vertex:Km,shadowmask_pars_fragment:$m,skinbase_vertex:Jm,skinning_pars_vertex:Zm,skinning_vertex:Qm,skinnormal_vertex:t0,specularmap_fragment:e0,specularmap_pars_fragment:n0,tonemapping_fragment:i0,tonemapping_pars_fragment:r0,transmission_fragment:s0,transmission_pars_fragment:o0,uv_pars_fragment:a0,uv_pars_vertex:l0,uv_vertex:c0,worldpos_vertex:u0,background_vert:h0,background_frag:f0,backgroundCube_vert:d0,backgroundCube_frag:p0,cube_vert:m0,cube_frag:g0,depth_vert:_0,depth_frag:v0,distanceRGBA_vert:x0,distanceRGBA_frag:y0,equirect_vert:M0,equirect_frag:S0,linedashed_vert:b0,linedashed_frag:E0,meshbasic_vert:T0,meshbasic_frag:A0,meshlambert_vert:w0,meshlambert_frag:R0,meshmatcap_vert:C0,meshmatcap_frag:P0,meshnormal_vert:D0,meshnormal_frag:L0,meshphong_vert:U0,meshphong_frag:I0,meshphysical_vert:N0,meshphysical_frag:F0,meshtoon_vert:O0,meshtoon_frag:B0,points_vert:z0,points_frag:k0,shadow_vert:H0,shadow_frag:V0,sprite_vert:G0,sprite_frag:W0},ft={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},On={basic:{uniforms:on([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:on([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:on([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:on([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:on([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:on([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:on([ft.points,ft.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:on([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:on([ft.common,ft.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:on([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:on([ft.sprite,ft.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:on([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:on([ft.lights,ft.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};On.physical={uniforms:on([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const wo={r:0,b:0,g:0},Yi=new Pn,X0=new pe;function q0(i,t,e,n,r,s,o){const a=new Wt(0);let u=s===!0?0:1,c,d,l=null,f=0,h=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const T=g(M);T===null?p(a,u):T&&T.isColor&&(p(T,1),x=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Ws)?(d===void 0&&(d=new ke(new Hi(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Yr(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Yi.copy(x.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(Yi)),d.material.toneMapped=le.getTransfer(T.colorSpace)!==_e,(l!==T||f!==T.version||h!==i.toneMapping)&&(d.material.needsUpdate=!0,l=T,f=T.version,h=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ke(new Ln(2,2),new Dn({name:"BackgroundMaterial",uniforms:Yr(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=le.getTransfer(T.colorSpace)!==_e,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(l!==T||f!==T.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,l=T,f=T.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(wo,uf(i)),n.buffers.color.setClear(wo.r,wo.g,wo.b,x,o)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),u=x,p(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(M){u=M,p(a,u)},render:_,addToRenderList:m,dispose:y}}function Y0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(S,P,I,U,B){let k=!1;const V=l(U,I,P);s!==V&&(s=V,c(s.object)),k=h(S,U,I,B),k&&g(S,U,I,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,x(S,P,I,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function u(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function d(S){return i.deleteVertexArray(S)}function l(S,P,I){const U=I.wireframe===!0;let B=n[S.id];B===void 0&&(B={},n[S.id]=B);let k=B[P.id];k===void 0&&(k={},B[P.id]=k);let V=k[U];return V===void 0&&(V=f(u()),k[U]=V),V}function f(S){const P=[],I=[],U=[];for(let B=0;B<e;B++)P[B]=0,I[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:U,object:S,attributes:{},index:null}}function h(S,P,I,U){const B=s.attributes,k=P.attributes;let V=0;const Y=I.getAttributes();for(const W in Y)if(Y[W].location>=0){const nt=B[W];let Et=k[W];if(Et===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Et=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Et=S.instanceColor)),nt===void 0||nt.attribute!==Et||Et&&nt.data!==Et.data)return!0;V++}return s.attributesNum!==V||s.index!==U}function g(S,P,I,U){const B={},k=P.attributes;let V=0;const Y=I.getAttributes();for(const W in Y)if(Y[W].location>=0){let nt=k[W];nt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor));const Et={};Et.attribute=nt,nt&&nt.data&&(Et.data=nt.data),B[W]=Et,V++}s.attributes=B,s.attributesNum=V,s.index=U}function _(){const S=s.newAttributes;for(let P=0,I=S.length;P<I;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){const I=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;I[S]=1,U[S]===0&&(i.enableVertexAttribArray(S),U[S]=1),B[S]!==P&&(i.vertexAttribDivisor(S,P),B[S]=P)}function y(){const S=s.newAttributes,P=s.enabledAttributes;for(let I=0,U=P.length;I<U;I++)P[I]!==S[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function M(S,P,I,U,B,k,V){V===!0?i.vertexAttribIPointer(S,P,I,B,k):i.vertexAttribPointer(S,P,I,U,B,k)}function x(S,P,I,U){_();const B=U.attributes,k=I.getAttributes(),V=P.defaultAttributeValues;for(const Y in k){const W=k[Y];if(W.location>=0){let st=B[Y];if(st===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){const nt=st.normalized,Et=st.itemSize,kt=t.get(st);if(kt===void 0)continue;const Ot=kt.buffer,ae=kt.type,se=kt.bytesPerElement,H=ae===i.INT||ae===i.UNSIGNED_INT||st.gpuType===Ua;if(st.isInterleavedBufferAttribute){const J=st.data,Mt=J.stride,It=st.offset;if(J.isInstancedInterleavedBuffer){for(let At=0;At<W.locationSize;At++)p(W.location+At,J.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let At=0;At<W.locationSize;At++)m(W.location+At);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let At=0;At<W.locationSize;At++)M(W.location+At,Et/W.locationSize,ae,nt,Mt*se,(It+Et/W.locationSize*At)*se,H)}else{if(st.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)p(W.location+J,st.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let J=0;J<W.locationSize;J++)m(W.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let J=0;J<W.locationSize;J++)M(W.location+J,Et/W.locationSize,ae,nt,Et*se,Et/W.locationSize*J*se,H)}}else if(V!==void 0){const nt=V[Y];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(W.location,nt);break;case 3:i.vertexAttrib3fv(W.location,nt);break;case 4:i.vertexAttrib4fv(W.location,nt);break;default:i.vertexAttrib1fv(W.location,nt)}}}}y()}function T(){C();for(const S in n){const P=n[S];for(const I in P){const U=P[I];for(const B in U)d(U[B].object),delete U[B];delete P[I]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const I in P){const U=P[I];for(const B in U)d(U[B].object),delete U[B];delete P[I]}delete n[S.id]}function w(S){for(const P in n){const I=n[P];if(I[S.id]===void 0)continue;const U=I[S.id];for(const B in U)d(U[B].object),delete U[B];delete I[S.id]}}function C(){v(),o=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:v,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function j0(i,t,e){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,l){l!==0&&(i.drawArraysInstanced(n,c,d,l),e.update(d,n,l))}function a(c,d,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,l);let h=0;for(let g=0;g<l;g++)h+=d[g];e.update(h,n,1)}function u(c,d,l,f){if(l===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],d[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,l);let g=0;for(let _=0;_<l;_++)g+=d[_]*f[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=u}function K0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==wn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==qn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Vn&&!C)}function u(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=u(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const l=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function $0(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new wi,a=new $t,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const h=l.length!==0||f||n!==0||r;return r=f,n=l.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(l,f){e=d(l,f,0)},this.setState=function(l,f,h){const g=l.clippingPlanes,_=l.clipIntersection,m=l.clipShadows,p=i.get(l);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{const y=s?0:n,M=y*4;let x=p.clippingState||null;u.value=x,x=d(g,f,M,h);for(let T=0;T!==M;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(l,f,h,g){const _=l!==null?l.length:0;let m=null;if(_!==0){if(m=u.value,g!==!0||m===null){const p=h+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=h;M!==_;++M,x+=4)o.copy(l[M]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}u.value=m,u.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function J0(i){let t=new WeakMap;function e(o,a){return a===jo?o.mapping=ar:a===Ko&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===jo||a===Ko)if(t.has(o)){const u=t.get(o).texture;return e(u,o.mapping)}else{const u=o.image;if(u&&u.height>0){const c=new df(u.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const u=t.get(a);u!==void 0&&(t.delete(a),u.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const zr=4,Iu=[.125,.215,.35,.446,.526,.582],tr=20,Ul=new Vc,Nu=new Wt;let Il=null,Nl=0,Fl=0,Ol=!1;const Zi=(1+Math.sqrt(5))/2,Nr=1/Zi,Fu=[new L(-Zi,Nr,0),new L(Zi,Nr,0),new L(-Nr,0,Zi),new L(Nr,0,Zi),new L(0,Zi,-Nr),new L(0,Zi,Nr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Z0=new L;class nc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=Z0}=s;Il=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(t,n,r,u,a),e>0&&this._blur(u,0,0,e),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Il,Nl,Fl),this._renderer.xr.enabled=Ol,t.scissorTest=!1,Ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ar||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Il=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:$r,format:wn,colorSpace:cr,depthBuffer:!1},r=Ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q0(s)),this._blurMaterial=tg(s,t,e)}return r}_compileMaterial(t){const e=new ke(this._lodPlanes[0],t);this._renderer.compile(e,Ul)}_sceneToCubeUV(t,e,n,r,s){const u=new vn(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,h=l.toneMapping;l.getClearColor(Nu),l.toneMapping=hi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));const _=new Le({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),m=new ke(new Hi,_);let p=!1;const y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,p=!0):(_.color.copy(Nu),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(u.up.set(0,c[M],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+d[M],s.y,s.z)):x===1?(u.up.set(0,0,c[M]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+d[M],s.z)):(u.up.set(0,c[M],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+d[M]));const T=this._cubeSize;Ro(r,x*T,M>2?T:0,T,T),l.setRenderTarget(r),p&&l.render(m,u),l.render(t,u)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=h,l.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===ar||t.mapping===lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const u=this._cubeSize;Ro(e,0,0,3*u,2*u),n.setRenderTarget(e),n.render(o,Ul)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fu[(r-s-1)%Fu.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const u=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,l=new ke(this._lodPlanes[r],c),f=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*tr-1),_=s/g,m=isFinite(s)?1+Math.floor(d*_):tr;m>tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${tr}`);const p=[];let y=0;for(let w=0;w<tr;++w){const C=w/_,v=Math.exp(-C*C/2);p.push(v),w===0?y+=v:w<m&&(y+=2*v)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const x=this._sizeLods[r],T=3*x*(r>M-zr?r-M+zr:0),E=4*(this._cubeSize-x);Ro(e,T,E,3*x,2*x),u.setRenderTarget(e),u.render(l,Ul)}}function Q0(i){const t=[],e=[],n=[];let r=i;const s=i-zr+1+Iu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let u=1/a;o>i-zr?u=Iu[o-i+zr-1]:o===0&&(u=0),n.push(u);const c=1/(a-2),d=-c,l=1+c,f=[d,d,l,d,l,l,d,d,l,l,d,l],h=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*h),M=new Float32Array(m*g*h),x=new Float32Array(p*g*h);for(let E=0;E<h;E++){const w=E%3*2/3-1,C=E>2?0:-1,v=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];y.set(v,_*g*E),M.set(f,m*g*E);const S=[E,E,E,E,E,E];x.set(S,p*g*E)}const T=new Ae;T.setAttribute("position",new ln(y,_)),T.setAttribute("uv",new ln(M,m)),T.setAttribute("faceIndex",new ln(x,p)),t.push(T),r>zr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ou(i,t,e){const n=new Ni(i,t,e);return n.texture.mapping=Ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ro(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function tg(i,t,e){const n=new Float32Array(tr),r=new L(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Bu(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function zu(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Gc(){return`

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
	`}function eg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const u=a.mapping,c=u===jo||u===Ko,d=u===ar||u===lr;if(c||d){let l=t.get(a);const f=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new nc(i)),l=c?e.fromEquirectangular(a,l):e.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,t.set(a,l),l.texture;if(l!==void 0)return l.texture;{const h=a.image;return c&&h&&h.height>0||d&&h&&r(h)?(e===null&&(e=new nc(i)),l=c?e.fromEquirectangular(a):e.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,t.set(a,l),a.addEventListener("dispose",s),l.texture):null}}}return a}function r(a){let u=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&u++;return u===c}function s(a){const u=a.target;u.removeEventListener("dispose",s);const c=t.get(u);c!==void 0&&(t.delete(u),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ng(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ig(i,t,e,n){const r={},s=new WeakMap;function o(l){const f=l.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const h=s.get(f);h&&(t.remove(h),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(l,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function u(l){const f=l.attributes;for(const h in f)t.update(f[h],i.ARRAY_BUFFER)}function c(l){const f=[],h=l.index,g=l.attributes.position;let _=0;if(h!==null){const y=h.array;_=h.version;for(let M=0,x=y.length;M<x;M+=3){const T=y[M+0],E=y[M+1],w=y[M+2];f.push(T,E,E,w,w,T)}}else if(g!==void 0){const y=g.array;_=g.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const T=M+0,E=M+1,w=M+2;f.push(T,E,E,w,w,T)}}else return;const m=new(rf(f)?Pc:Cc)(f,1);m.version=_;const p=s.get(l);p&&t.remove(p),s.set(l,m)}function d(l){const f=s.get(l);if(f){const h=l.index;h!==null&&f.version<h.version&&c(l)}else c(l);return s.get(l)}return{get:a,update:u,getWireframeAttribute:d}}function rg(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function u(f,h){i.drawElements(n,h,s,f*o),e.update(h,n,1)}function c(f,h,g){g!==0&&(i.drawElementsInstanced(n,h,s,f*o,g),e.update(h,n,g))}function d(f,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];e.update(m,n,1)}function l(f,h,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,h[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,f,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=h[y]*_[y];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=u,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=l}function sg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function og(i,t,e){const n=new WeakMap,r=new De;function s(o,a,u){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=d!==void 0?d.length:0;let f=n.get(a);if(f===void 0||f.count!==l){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var h=S;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const w=new Float32Array(T*E*4*l),C=new wc(w,T,E,l);C.type=Vn,C.needsUpdate=!0;const v=x*4;for(let P=0;P<l;P++){const I=p[P],U=y[P],B=M[P],k=T*E*4*P;for(let V=0;V<I.count;V++){const Y=V*v;g===!0&&(r.fromBufferAttribute(I,V),w[k+Y+0]=r.x,w[k+Y+1]=r.y,w[k+Y+2]=r.z,w[k+Y+3]=0),_===!0&&(r.fromBufferAttribute(U,V),w[k+Y+4]=r.x,w[k+Y+5]=r.y,w[k+Y+6]=r.z,w[k+Y+7]=0),m===!0&&(r.fromBufferAttribute(B,V),w[k+Y+8]=r.x,w[k+Y+9]=r.y,w[k+Y+10]=r.z,w[k+Y+11]=B.itemSize===4?r.w:1)}}f={count:l,texture:C,size:new yt(T,E)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",c)}u.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function ag(i,t,e,n){let r=new WeakMap;function s(u){const c=n.render.frame,d=u.geometry,l=t.get(u,d);if(r.get(l)!==c&&(t.update(l),r.set(l,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),r.get(u)!==c&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return l}function o(){r=new WeakMap}function a(u){const c=u.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Of=new He,ku=new Nc(1,1),Bf=new wc,zf=new lf,kf=new Lc,Hu=[],Vu=[],Gu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function Jr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Hu[r];if(s===void 0&&(s=new Float32Array(r),Hu[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $a(i,t){let e=Vu[t];e===void 0&&(e=new Int32Array(t),Vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function fg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Xu.set(n),i.uniformMatrix2fv(this.addr,!1,Xu),Ge(e,n)}}function dg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Wu.set(n),i.uniformMatrix3fv(this.addr,!1,Wu),Ge(e,n)}}function pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Gu.set(n),i.uniformMatrix4fv(this.addr,!1,Gu),Ge(e,n)}}function mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function xg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function bg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ku.compareFunction=Tc,s=ku):s=Of,e.setTexture2D(t||s,r)}function Eg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||zf,r)}function Tg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||kf,r)}function Ag(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Bf,r)}function wg(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return ug;case 35666:return hg;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Rg(i,t){i.uniform1fv(this.addr,t)}function Cg(i,t){const e=Jr(t,this.size,2);i.uniform2fv(this.addr,e)}function Pg(i,t){const e=Jr(t,this.size,3);i.uniform3fv(this.addr,e)}function Dg(i,t){const e=Jr(t,this.size,4);i.uniform4fv(this.addr,e)}function Lg(i,t){const e=Jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ug(i,t){const e=Jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ig(i,t){const e=Jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ng(i,t){i.uniform1iv(this.addr,t)}function Fg(i,t){i.uniform2iv(this.addr,t)}function Og(i,t){i.uniform3iv(this.addr,t)}function Bg(i,t){i.uniform4iv(this.addr,t)}function zg(i,t){i.uniform1uiv(this.addr,t)}function kg(i,t){i.uniform2uiv(this.addr,t)}function Hg(i,t){i.uniform3uiv(this.addr,t)}function Vg(i,t){i.uniform4uiv(this.addr,t)}function Gg(i,t,e){const n=this.cache,r=t.length,s=$a(e,r);Ve(n,s)||(i.uniform1iv(this.addr,s),Ge(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Of,s[o])}function Wg(i,t,e){const n=this.cache,r=t.length,s=$a(e,r);Ve(n,s)||(i.uniform1iv(this.addr,s),Ge(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||zf,s[o])}function Xg(i,t,e){const n=this.cache,r=t.length,s=$a(e,r);Ve(n,s)||(i.uniform1iv(this.addr,s),Ge(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||kf,s[o])}function qg(i,t,e){const n=this.cache,r=t.length,s=$a(e,r);Ve(n,s)||(i.uniform1iv(this.addr,s),Ge(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Bf,s[o])}function Yg(i){switch(i){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Dg;case 35674:return Lg;case 35675:return Ug;case 35676:return Ig;case 5124:case 35670:return Ng;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return kg;case 36295:return Hg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}class jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wg(e.type)}}class Kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yg(e.type)}}class $g{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Bl=/(\w+)(\])?(\[|\.)?/g;function qu(i,t){i.seq.push(t),i.map[t.id]=t}function Jg(i,t,e){const n=i.name,r=n.length;for(Bl.lastIndex=0;;){const s=Bl.exec(n),o=Bl.lastIndex;let a=s[1];const u=s[2]==="]",c=s[3];if(u&&(a=a|0),c===void 0||c==="["&&o+2===r){qu(e,c===void 0?new jg(a,i,t):new Kg(a,i,t));break}else{let l=e.map[a];l===void 0&&(l=new $g(a),qu(e,l)),e=l}}}class Fo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Jg(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],u=n[a.id];u.needsUpdate!==!1&&a.setValue(t,u.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Yu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Zg=37297;let Qg=0;function t_(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ju=new $t;function e_(i){le._getMatrix(ju,le.workingColorSpace,i);const t=`mat3( ${ju.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Ls:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ku(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+t_(i.getShaderSource(t),a)}else return s}function n_(i,t){const e=e_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i_(i,t){let e;switch(t){case zh:e="Linear";break;case kh:e="Reinhard";break;case Hh:e="Cineon";break;case Vh:e="ACESFilmic";break;case Wh:e="AgX";break;case Xh:e="Neutral";break;case Gh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Co=new L;function r_(){le.getLuminanceCoefficients(Co);const i=Co.x.toFixed(4),t=Co.y.toFixed(4),e=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function o_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xs(i){return i!==""}function $u(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ju(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ic(i){return i.replace(l_,u_)}const c_=new Map;function u_(i,t){let e=Qt[t];if(e===void 0){const n=c_.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ic(e)}const h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(h_,f_)}function f_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function d_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function p_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case lr:t="ENVMAP_TYPE_CUBE";break;case Ws:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===lr&&(t="ENVMAP_MODE_REFRACTION"),t}function g_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mc:t="ENVMAP_BLENDING_MULTIPLY";break;case Oh:t="ENVMAP_BLENDING_MIX";break;case Bh:t="ENVMAP_BLENDING_ADD";break}return t}function __(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function v_(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const u=d_(e),c=p_(e),d=m_(e),l=g_(e),f=__(e),h=s_(e),g=o_(s),_=r.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),p.length>0&&(p+=`
`)):(m=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),p=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==hi?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,n_("linearToOutputTexel",e.outputColorSpace),r_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),o=ic(o),o=$u(o,e),o=Ju(o,e),a=ic(a),a=$u(a,e),a=Ju(a,e),o=Zu(o),a=Zu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+o,x=y+p+a,T=Yu(r,r.VERTEX_SHADER,M),E=Yu(r,r.FRAGMENT_SHADER,x);r.attachShader(_,T),r.attachShader(_,E),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(P){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(_)||"",U=r.getShaderInfoLog(T)||"",B=r.getShaderInfoLog(E)||"",k=I.trim(),V=U.trim(),Y=B.trim();let W=!0,st=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,T,E);else{const nt=Ku(r,T,"vertex"),Et=Ku(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+nt+`
`+Et)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(V===""||Y==="")&&(st=!1);st&&(P.diagnostics={runnable:W,programLog:k,vertexShader:{log:V,prefix:m},fragmentShader:{log:Y,prefix:p}})}r.deleteShader(T),r.deleteShader(E),C=new Fo(r,_),v=a_(r,_)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,Zg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}let x_=0;class y_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new M_(t),e.set(t,n)),n}}class M_{constructor(t){this.id=x_++,this.code=t,this.usedTimes=0}}function S_(i,t,e,n,r,s,o){const a=new Rc,u=new y_,c=new Set,d=[],l=r.logarithmicDepthBuffer,f=r.vertexTextures;let h=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,S,P,I,U){const B=I.fog,k=U.geometry,V=v.isMeshStandardMaterial?I.environment:null,Y=(v.isMeshStandardMaterial?e:t).get(v.envMap||V),W=Y&&Y.mapping===Ws?Y.image.height:null,st=g[v.type];v.precision!==null&&(h=r.getMaxPrecision(v.precision),h!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));const nt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Et=nt!==void 0?nt.length:0;let kt=0;k.morphAttributes.position!==void 0&&(kt=1),k.morphAttributes.normal!==void 0&&(kt=2),k.morphAttributes.color!==void 0&&(kt=3);let Ot,ae,se,H;if(st){const ue=On[st];Ot=ue.vertexShader,ae=ue.fragmentShader}else Ot=v.vertexShader,ae=v.fragmentShader,u.update(v),se=u.getVertexShaderID(v),H=u.getFragmentShaderID(v);const J=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),It=U.isInstancedMesh===!0,At=U.isBatchedMesh===!0,Zt=!!v.map,Ue=!!v.matcap,D=!!Y,ge=!!v.aoMap,Lt=!!v.lightMap,Ut=!!v.bumpMap,wt=!!v.normalMap,Me=!!v.displacementMap,Tt=!!v.emissiveMap,Vt=!!v.metalnessMap,ce=!!v.roughnessMap,he=v.anisotropy>0,R=v.clearcoat>0,b=v.dispersion>0,z=v.iridescence>0,j=v.sheen>0,$=v.transmission>0,q=he&&!!v.anisotropyMap,Rt=R&&!!v.clearcoatMap,it=R&&!!v.clearcoatNormalMap,St=R&&!!v.clearcoatRoughnessMap,bt=z&&!!v.iridescenceMap,et=z&&!!v.iridescenceThicknessMap,dt=j&&!!v.sheenColorMap,Bt=j&&!!v.sheenRoughnessMap,Pt=!!v.specularMap,at=!!v.specularColorMap,Xt=!!v.specularIntensityMap,N=$&&!!v.transmissionMap,tt=$&&!!v.thicknessMap,ot=!!v.gradientMap,vt=!!v.alphaMap,Q=v.alphaTest>0,K=!!v.alphaHash,xt=!!v.extensions;let Ht=hi;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ht=i.toneMapping);const xe={shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:Ot,fragmentShader:ae,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:H,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:At,batchingColor:At&&U._colorsTexture!==null,instancing:It,instancingColor:It&&U.instanceColor!==null,instancingMorph:It&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:cr,alphaToCoverage:!!v.alphaToCoverage,map:Zt,matcap:Ue,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:W,aoMap:ge,lightMap:Lt,bumpMap:Ut,normalMap:wt,displacementMap:f&&Me,emissiveMap:Tt,normalMapObjectSpace:wt&&v.normalMapType===Kh,normalMapTangentSpace:wt&&v.normalMapType===Ec,metalnessMap:Vt,roughnessMap:ce,anisotropy:he,anisotropyMap:q,clearcoat:R,clearcoatMap:Rt,clearcoatNormalMap:it,clearcoatRoughnessMap:St,dispersion:b,iridescence:z,iridescenceMap:bt,iridescenceThicknessMap:et,sheen:j,sheenColorMap:dt,sheenRoughnessMap:Bt,specularMap:Pt,specularColorMap:at,specularIntensityMap:Xt,transmission:$,transmissionMap:N,thicknessMap:tt,gradientMap:ot,opaque:v.transparent===!1&&v.blending===rr&&v.alphaToCoverage===!1,alphaMap:vt,alphaTest:Q,alphaHash:K,combine:v.combine,mapUv:Zt&&_(v.map.channel),aoMapUv:ge&&_(v.aoMap.channel),lightMapUv:Lt&&_(v.lightMap.channel),bumpMapUv:Ut&&_(v.bumpMap.channel),normalMapUv:wt&&_(v.normalMap.channel),displacementMapUv:Me&&_(v.displacementMap.channel),emissiveMapUv:Tt&&_(v.emissiveMap.channel),metalnessMapUv:Vt&&_(v.metalnessMap.channel),roughnessMapUv:ce&&_(v.roughnessMap.channel),anisotropyMapUv:q&&_(v.anisotropyMap.channel),clearcoatMapUv:Rt&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:it&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:et&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&_(v.sheenRoughnessMap.channel),specularMapUv:Pt&&_(v.specularMap.channel),specularColorMapUv:at&&_(v.specularColorMap.channel),specularIntensityMapUv:Xt&&_(v.specularIntensityMap.channel),transmissionMapUv:N&&_(v.transmissionMap.channel),thicknessMapUv:tt&&_(v.thicknessMap.channel),alphaMapUv:vt&&_(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(wt||he),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Zt||vt),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:Mt,skinning:U.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:kt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Zt&&v.map.isVideoTexture===!0&&le.getTransfer(v.map.colorSpace)===_e,decodeVideoTextureEmissive:Tt&&v.emissiveMap.isVideoTexture===!0&&le.getTransfer(v.emissiveMap.colorSpace)===_e,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Be,flipSided:v.side===$e,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:xt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&v.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function p(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(y(S,v),M(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function y(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function M(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),v.push(a.mask)}function x(v){const S=g[v.type];let P;if(S){const I=On[S];P=hf.clone(I.uniforms)}else P=v.uniforms;return P}function T(v,S){let P;for(let I=0,U=d.length;I<U;I++){const B=d[I];if(B.cacheKey===S){P=B,++P.usedTimes;break}}return P===void 0&&(P=new v_(i,S,v,s),d.push(P)),P}function E(v){if(--v.usedTimes===0){const S=d.indexOf(v);d[S]=d[d.length-1],d.pop(),v.destroy()}}function w(v){u.remove(v)}function C(){u.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:w,programs:d,dispose:C}}function b_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,u){i.get(o)[a]=u}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function E_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function eh(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(l,f,h,g,_,m){let p=i[t];return p===void 0?(p={id:l.id,object:l,geometry:f,material:h,groupOrder:g,renderOrder:l.renderOrder,z:_,group:m},i[t]=p):(p.id=l.id,p.object=l,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=l.renderOrder,p.z=_,p.group=m),t++,p}function a(l,f,h,g,_,m){const p=o(l,f,h,g,_,m);h.transmission>0?n.push(p):h.transparent===!0?r.push(p):e.push(p)}function u(l,f,h,g,_,m){const p=o(l,f,h,g,_,m);h.transmission>0?n.unshift(p):h.transparent===!0?r.unshift(p):e.unshift(p)}function c(l,f){e.length>1&&e.sort(l||E_),n.length>1&&n.sort(f||th),r.length>1&&r.sort(f||th)}function d(){for(let l=t,f=i.length;l<f;l++){const h=i[l];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:u,finish:d,sort:c}}function T_(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new eh,i.set(n,[o])):r>=s.length?(o=new eh,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function A_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Wt};break;case"SpotLight":e={position:new L,direction:new L,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function w_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let R_=0;function C_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P_(i){const t=new A_,e=w_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const r=new L,s=new pe,o=new pe;function a(c){let d=0,l=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let h=0,g=0,_=0,m=0,p=0,y=0,M=0,x=0,T=0,E=0,w=0;c.sort(C_);for(let v=0,S=c.length;v<S;v++){const P=c[v],I=P.color,U=P.intensity,B=P.distance,k=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=I.r*U,l+=I.g*U,f+=I.b*U;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],U);w++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,W=e.get(P);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.directionalShadow[h]=W,n.directionalShadowMap[h]=k,n.directionalShadowMatrix[h]=P.shadow.matrix,y++}n.directional[h]=V,h++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(I).multiplyScalar(U),V.distance=B,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[_]=V;const Y=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,Y.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=Y.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=k,x++}_++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(I).multiplyScalar(U),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=V,m++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const Y=P.shadow,W=e.get(P);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=V,g++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(U),V.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=l,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==h||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==w)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,C.directionalLength=h,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=w,n.version=R_++)}function u(c,d){let l=0,f=0,h=0,g=0,_=0;const m=d.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const M=c[p];if(M.isDirectionalLight){const x=n.directional[l];x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),l++}else if(M.isSpotLight){const x=n.spot[h];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:u,state:n}}function nh(i){const t=new P_(i),e=[],n=[];function r(d){c.camera=d,e.length=0,n.length=0}function s(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function u(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:u,pushLight:s,pushShadow:o}}function D_(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new nh(i),t.set(r,[a])):s>=o.length?(a=new nh(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function I_(i,t,e){let n=new Ga;const r=new yt,s=new yt,o=new De,a=new Rf({depthPacking:jh}),u=new Cf,c={},d=e.maxTextureSize,l={[mi]:$e,[$e]:mi,[Be]:Be},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:L_,fragmentShader:U_}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ke(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let p=this.type;this.render=function(E,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const v=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ti),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=p!==$n&&this.type===$n,B=p===$n&&this.type!==$n;for(let k=0,V=E.length;k<V;k++){const Y=E[k],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const st=W.getFrameExtents();if(r.multiply(st),s.copy(W.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/st.x),r.x=s.x*st.x,W.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/st.y),r.y=s.y*st.y,W.mapSize.y=s.y)),W.map===null||U===!0||B===!0){const Et=this.type!==$n?{minFilter:fn,magFilter:fn}:{};W.map!==null&&W.map.dispose(),W.map=new Ni(r.x,r.y,Et),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const nt=W.getViewportCount();for(let Et=0;Et<nt;Et++){const kt=W.getViewport(Et);o.set(s.x*kt.x,s.y*kt.y,s.x*kt.z,s.y*kt.w),I.viewport(o),W.updateMatrices(Y,Et),n=W.getFrustum(),x(w,C,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===$n&&y(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,S,P)};function y(E,w){const C=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ni(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,C,f,_,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,C,h,_,null)}function M(E,w,C,v){let S=null;const P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?u:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const I=S.uuid,U=w.uuid;let B=c[I];B===void 0&&(B={},c[I]=B);let k=B[U];k===void 0&&(k=S.clone(),B[U]=k,w.addEventListener("dispose",T)),S=k}if(S.visible=w.visible,S.wireframe=w.wireframe,v===$n?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:l[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=i.properties.get(S);I.light=C}return S}function x(E,w,C,v,S){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===$n)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const U=t.update(E),B=E.material;if(Array.isArray(B)){const k=U.groups;for(let V=0,Y=k.length;V<Y;V++){const W=k[V],st=B[W.materialIndex];if(st&&st.visible){const nt=M(E,st,v,S);E.onBeforeShadow(i,E,w,C,U,nt,W),i.renderBufferDirect(C,null,U,nt,E,W),E.onAfterShadow(i,E,w,C,U,nt,W)}}}else if(B.visible){const k=M(E,B,v,S);E.onBeforeShadow(i,E,w,C,U,k,null),i.renderBufferDirect(C,null,U,k,E,null),E.onAfterShadow(i,E,w,C,U,k,null)}}const I=E.children;for(let U=0,B=I.length;U<B;U++)x(I[U],w,C,v,S)}function T(E){E.target.removeEventListener("dispose",T);for(const C in c){const v=c[C],S=E.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}const N_={[Ho]:Vo,[Go]:qo,[Wo]:Yo,[or]:Xo,[Vo]:Ho,[qo]:Go,[Yo]:Wo,[Xo]:or};function F_(i,t){function e(){let N=!1;const tt=new De;let ot=null;const vt=new De(0,0,0,0);return{setMask:function(Q){ot!==Q&&!N&&(i.colorMask(Q,Q,Q,Q),ot=Q)},setLocked:function(Q){N=Q},setClear:function(Q,K,xt,Ht,xe){xe===!0&&(Q*=Ht,K*=Ht,xt*=Ht),tt.set(Q,K,xt,Ht),vt.equals(tt)===!1&&(i.clearColor(Q,K,xt,Ht),vt.copy(tt))},reset:function(){N=!1,ot=null,vt.set(-1,0,0,0)}}}function n(){let N=!1,tt=!1,ot=null,vt=null,Q=null;return{setReversed:function(K){if(tt!==K){const xt=t.get("EXT_clip_control");K?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),tt=K;const Ht=Q;Q=null,this.setClear(Ht)}},getReversed:function(){return tt},setTest:function(K){K?J(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(K){ot!==K&&!N&&(i.depthMask(K),ot=K)},setFunc:function(K){if(tt&&(K=N_[K]),vt!==K){switch(K){case Ho:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Go:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Wo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=K}},setLocked:function(K){N=K},setClear:function(K){Q!==K&&(tt&&(K=1-K),i.clearDepth(K),Q=K)},reset:function(){N=!1,ot=null,vt=null,Q=null,tt=!1}}}function r(){let N=!1,tt=null,ot=null,vt=null,Q=null,K=null,xt=null,Ht=null,xe=null;return{setTest:function(ue){N||(ue?J(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(ue){tt!==ue&&!N&&(i.stencilMask(ue),tt=ue)},setFunc:function(ue,pt,mt){(ot!==ue||vt!==pt||Q!==mt)&&(i.stencilFunc(ue,pt,mt),ot=ue,vt=pt,Q=mt)},setOp:function(ue,pt,mt){(K!==ue||xt!==pt||Ht!==mt)&&(i.stencilOp(ue,pt,mt),K=ue,xt=pt,Ht=mt)},setLocked:function(ue){N=ue},setClear:function(ue){xe!==ue&&(i.clearStencil(ue),xe=ue)},reset:function(){N=!1,tt=null,ot=null,vt=null,Q=null,K=null,xt=null,Ht=null,xe=null}}}const s=new e,o=new n,a=new r,u=new WeakMap,c=new WeakMap;let d={},l={},f=new WeakMap,h=[],g=null,_=!1,m=null,p=null,y=null,M=null,x=null,T=null,E=null,w=new Wt(0,0,0),C=0,v=!1,S=null,P=null,I=null,U=null,B=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Y=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=Y>=2);let st=null,nt={};const Et=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),Ot=new De().fromArray(Et),ae=new De().fromArray(kt);function se(N,tt,ot,vt){const Q=new Uint8Array(4),K=i.createTexture();i.bindTexture(N,K),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<ot;xt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(tt+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return K}const H={};H[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(or),Ut(!1),wt(jl),J(i.CULL_FACE),ge(ti);function J(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function Mt(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function It(N,tt){return l[N]!==tt?(i.bindFramebuffer(N,tt),l[N]=tt,N===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=tt),N===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function At(N,tt){let ot=h,vt=!1;if(N){ot=f.get(tt),ot===void 0&&(ot=[],f.set(tt,ot));const Q=N.textures;if(ot.length!==Q.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let K=0,xt=Q.length;K<xt;K++)ot[K]=i.COLOR_ATTACHMENT0+K;ot.length=Q.length,vt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ot)}function Zt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Ue={[Ri]:i.FUNC_ADD,[yh]:i.FUNC_SUBTRACT,[Mh]:i.FUNC_REVERSE_SUBTRACT};Ue[Sh]=i.MIN,Ue[bh]=i.MAX;const D={[Eh]:i.ZERO,[Th]:i.ONE,[Ah]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[Lh]:i.SRC_ALPHA_SATURATE,[Ph]:i.DST_COLOR,[Rh]:i.DST_ALPHA,[wh]:i.ONE_MINUS_SRC_COLOR,[ko]:i.ONE_MINUS_SRC_ALPHA,[Dh]:i.ONE_MINUS_DST_COLOR,[Ch]:i.ONE_MINUS_DST_ALPHA,[Uh]:i.CONSTANT_COLOR,[Ih]:i.ONE_MINUS_CONSTANT_COLOR,[Nh]:i.CONSTANT_ALPHA,[Fh]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(N,tt,ot,vt,Q,K,xt,Ht,xe,ue){if(N===ti){_===!0&&(Mt(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),N!==xh){if(N!==m||ue!==v){if((p!==Ri||x!==Ri)&&(i.blendEquation(i.FUNC_ADD),p=Ri,x=Ri),ue)switch(N){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cs:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,M=null,T=null,E=null,w.set(0,0,0),C=0,m=N,v=ue}return}Q=Q||tt,K=K||ot,xt=xt||vt,(tt!==p||Q!==x)&&(i.blendEquationSeparate(Ue[tt],Ue[Q]),p=tt,x=Q),(ot!==y||vt!==M||K!==T||xt!==E)&&(i.blendFuncSeparate(D[ot],D[vt],D[K],D[xt]),y=ot,M=vt,T=K,E=xt),(Ht.equals(w)===!1||xe!==C)&&(i.blendColor(Ht.r,Ht.g,Ht.b,xe),w.copy(Ht),C=xe),m=N,v=!1}function Lt(N,tt){N.side===Be?Mt(i.CULL_FACE):J(i.CULL_FACE);let ot=N.side===$e;tt&&(ot=!ot),Ut(ot),N.blending===rr&&N.transparent===!1?ge(ti):ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const vt=N.stencilWrite;a.setTest(vt),vt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Tt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function wt(N){N!==gh?(J(i.CULL_FACE),N!==P&&(N===jl?i.cullFace(i.BACK):N===_h?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),P=N}function Me(N){N!==I&&(V&&i.lineWidth(N),I=N)}function Tt(N,tt,ot){N?(J(i.POLYGON_OFFSET_FILL),(U!==tt||B!==ot)&&(i.polygonOffset(tt,ot),U=tt,B=ot)):Mt(i.POLYGON_OFFSET_FILL)}function Vt(N){N?J(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function ce(N){N===void 0&&(N=i.TEXTURE0+k-1),st!==N&&(i.activeTexture(N),st=N)}function he(N,tt,ot){ot===void 0&&(st===null?ot=i.TEXTURE0+k-1:ot=st);let vt=nt[ot];vt===void 0&&(vt={type:void 0,texture:void 0},nt[ot]=vt),(vt.type!==N||vt.texture!==tt)&&(st!==ot&&(i.activeTexture(ot),st=ot),i.bindTexture(N,tt||H[N]),vt.type=N,vt.texture=tt)}function R(){const N=nt[st];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(N){Ot.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ot.copy(N))}function Bt(N){ae.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function Pt(N,tt){let ot=c.get(tt);ot===void 0&&(ot=new WeakMap,c.set(tt,ot));let vt=ot.get(N);vt===void 0&&(vt=i.getUniformBlockIndex(tt,N.name),ot.set(N,vt))}function at(N,tt){const vt=c.get(tt).get(N);u.get(tt)!==vt&&(i.uniformBlockBinding(tt,vt,N.__bindingPointIndex),u.set(tt,vt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},st=null,nt={},l={},f=new WeakMap,h=[],g=null,_=!1,m=null,p=null,y=null,M=null,x=null,T=null,E=null,w=new Wt(0,0,0),C=0,v=!1,S=null,P=null,I=null,U=null,B=null,Ot.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:Mt,bindFramebuffer:It,drawBuffers:At,useProgram:Zt,setBlending:ge,setMaterial:Lt,setFlipSided:Ut,setCullFace:wt,setLineWidth:Me,setPolygonOffset:Tt,setScissorTest:Vt,activeTexture:ce,bindTexture:he,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:bt,texImage3D:et,updateUBOMapping:Pt,uniformBlockBinding:at,texStorage2D:it,texStorage3D:St,texSubImage2D:j,texSubImage3D:$,compressedTexSubImage2D:q,compressedTexSubImage3D:Rt,scissor:dt,viewport:Bt,reset:Xt}}function O_(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,d=new WeakMap;let l;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return h?new OffscreenCanvas(R,b):Ns("canvas")}function _(R,b,z){let j=1;const $=he(R);if(($.width>z||$.height>z)&&(j=z/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const q=Math.floor(j*$.width),Rt=Math.floor(j*$.height);l===void 0&&(l=g(q,Rt));const it=b?g(q,Rt):l;return it.width=q,it.height=Rt,it.getContext("2d").drawImage(R,0,0,q,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+Rt+")."),it}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,b,z,j,$=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=b;if(b===i.RED&&(z===i.FLOAT&&(q=i.R32F),z===i.HALF_FLOAT&&(q=i.R16F),z===i.UNSIGNED_BYTE&&(q=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.R8UI),z===i.UNSIGNED_SHORT&&(q=i.R16UI),z===i.UNSIGNED_INT&&(q=i.R32UI),z===i.BYTE&&(q=i.R8I),z===i.SHORT&&(q=i.R16I),z===i.INT&&(q=i.R32I)),b===i.RG&&(z===i.FLOAT&&(q=i.RG32F),z===i.HALF_FLOAT&&(q=i.RG16F),z===i.UNSIGNED_BYTE&&(q=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RG8UI),z===i.UNSIGNED_SHORT&&(q=i.RG16UI),z===i.UNSIGNED_INT&&(q=i.RG32UI),z===i.BYTE&&(q=i.RG8I),z===i.SHORT&&(q=i.RG16I),z===i.INT&&(q=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(q=i.RGB16UI),z===i.UNSIGNED_INT&&(q=i.RGB32UI),z===i.BYTE&&(q=i.RGB8I),z===i.SHORT&&(q=i.RGB16I),z===i.INT&&(q=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),z===i.UNSIGNED_INT&&(q=i.RGBA32UI),z===i.BYTE&&(q=i.RGBA8I),z===i.SHORT&&(q=i.RGBA16I),z===i.INT&&(q=i.RGBA32I)),b===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),b===i.RGBA){const Rt=$?Ls:le.getTransfer(j);z===i.FLOAT&&(q=i.RGBA32F),z===i.HALF_FLOAT&&(q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(q=Rt===_e?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(R,b){let z;return R?b===null||b===Ii||b===Wr?z=i.DEPTH24_STENCIL8:b===Vn?z=i.DEPTH32F_STENCIL8:b===Gr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ii||b===Wr?z=i.DEPTH_COMPONENT24:b===Vn?z=i.DEPTH_COMPONENT32F:b===Gr&&(z=i.DEPTH_COMPONENT16),z}function T(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==fn&&R.minFilter!==An?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){const b=R.target;b.removeEventListener("dispose",E),C(b),b.isVideoTexture&&d.delete(b)}function w(R){const b=R.target;b.removeEventListener("dispose",w),S(b)}function C(R){const b=n.get(R);if(b.__webglInit===void 0)return;const z=R.source,j=f.get(z);if(j){const $=j[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&v(R),Object.keys(j).length===0&&f.delete(z)}n.remove(R)}function v(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const z=R.source,j=f.get(z);delete j[b.__cacheKey],o.memory.textures--}function S(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let $=0;$<b.__webglFramebuffer[j].length;$++)i.deleteFramebuffer(b.__webglFramebuffer[j][$]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=R.textures;for(let j=0,$=z.length;j<$;j++){const q=n.get(z[j]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(z[j])}n.remove(R)}let P=0;function I(){P=0}function U(){const R=P;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),P+=1,R}function B(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function k(R,b){const z=n.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(z,R,b);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function V(R,b){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){H(z,R,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function Y(R,b){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){H(z,R,b);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function W(R,b){const z=n.get(R);if(R.version>0&&z.__version!==R.version){J(z,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}const st={[Ps]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Ds]:i.MIRRORED_REPEAT},nt={[fn]:i.NEAREST,[qh]:i.NEAREST_MIPMAP_NEAREST,[vs]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Uo]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},Et={[$h]:i.NEVER,[nf]:i.ALWAYS,[Jh]:i.LESS,[Tc]:i.LEQUAL,[Zh]:i.EQUAL,[ef]:i.GEQUAL,[Qh]:i.GREATER,[tf]:i.NOTEQUAL};function kt(R,b){if(b.type===Vn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===An||b.magFilter===Uo||b.magFilter===vs||b.magFilter===Pi||b.minFilter===An||b.minFilter===Uo||b.minFilter===vs||b.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,st[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,st[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,st[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,nt[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,nt[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===fn||b.minFilter!==vs&&b.minFilter!==Pi||b.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ot(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));const j=b.source;let $=f.get(j);$===void 0&&($={},f.set(j,$));const q=B(b);if(q!==R.__cacheKey){$[q]===void 0&&($[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),$[q].usedTimes++;const Rt=$[R.__cacheKey];Rt!==void 0&&($[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&v(b)),R.__cacheKey=q,R.__webglTexture=$[q].texture}return z}function ae(R,b,z){return Math.floor(Math.floor(R/z)/b)}function se(R,b,z,j){const q=R.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,z,j,b.data);else{q.sort((et,dt)=>et.start-dt.start);let Rt=0;for(let et=1;et<q.length;et++){const dt=q[Rt],Bt=q[et],Pt=dt.start+dt.count,at=ae(Bt.start,b.width,4),Xt=ae(dt.start,b.width,4);Bt.start<=Pt+1&&at===Xt&&ae(Bt.start+Bt.count-1,b.width,4)===at?dt.count=Math.max(dt.count,Bt.start+Bt.count-dt.start):(++Rt,q[Rt]=Bt)}q.length=Rt+1;const it=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let et=0,dt=q.length;et<dt;et++){const Bt=q[et],Pt=Math.floor(Bt.start/4),at=Math.ceil(Bt.count/4),Xt=Pt%b.width,N=Math.floor(Pt/b.width),tt=at,ot=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Xt,N,tt,ot,z,j,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,it),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function H(R,b,z){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);const $=Ot(R,b),q=b.source;e.bindTexture(j,R.__webglTexture,i.TEXTURE0+z);const Rt=n.get(q);if(q.version!==Rt.__version||$===!0){e.activeTexture(i.TEXTURE0+z);const it=le.getPrimaries(le.workingColorSpace),St=b.colorSpace===ui?null:le.getPrimaries(b.colorSpace),bt=b.colorSpace===ui||it===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let et=_(b.image,!1,r.maxTextureSize);et=ce(b,et);const dt=s.convert(b.format,b.colorSpace),Bt=s.convert(b.type);let Pt=M(b.internalFormat,dt,Bt,b.colorSpace,b.isVideoTexture);kt(j,b);let at;const Xt=b.mipmaps,N=b.isVideoTexture!==!0,tt=Rt.__version===void 0||$===!0,ot=q.dataReady,vt=T(b,et);if(b.isDepthTexture)Pt=x(b.format===qr,b.type),tt&&(N?e.texStorage2D(i.TEXTURE_2D,1,Pt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Pt,et.width,et.height,0,dt,Bt,null));else if(b.isDataTexture)if(Xt.length>0){N&&tt&&e.texStorage2D(i.TEXTURE_2D,vt,Pt,Xt[0].width,Xt[0].height);for(let Q=0,K=Xt.length;Q<K;Q++)at=Xt[Q],N?ot&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,at.width,at.height,dt,Bt,at.data):e.texImage2D(i.TEXTURE_2D,Q,Pt,at.width,at.height,0,dt,Bt,at.data);b.generateMipmaps=!1}else N?(tt&&e.texStorage2D(i.TEXTURE_2D,vt,Pt,et.width,et.height),ot&&se(b,et,dt,Bt)):e.texImage2D(i.TEXTURE_2D,0,Pt,et.width,et.height,0,dt,Bt,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Pt,Xt[0].width,Xt[0].height,et.depth);for(let Q=0,K=Xt.length;Q<K;Q++)if(at=Xt[Q],b.format!==wn)if(dt!==null)if(N){if(ot)if(b.layerUpdates.size>0){const xt=Uu(at.width,at.height,b.format,b.type);for(const Ht of b.layerUpdates){const xe=at.data.subarray(Ht*xt/at.data.BYTES_PER_ELEMENT,(Ht+1)*xt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Ht,at.width,at.height,1,dt,xe)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,at.width,at.height,et.depth,dt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Pt,at.width,at.height,et.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,at.width,at.height,et.depth,dt,Bt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Pt,at.width,at.height,et.depth,0,dt,Bt,at.data)}else{N&&tt&&e.texStorage2D(i.TEXTURE_2D,vt,Pt,Xt[0].width,Xt[0].height);for(let Q=0,K=Xt.length;Q<K;Q++)at=Xt[Q],b.format!==wn?dt!==null?N?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,at.width,at.height,dt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Pt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ot&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,at.width,at.height,dt,Bt,at.data):e.texImage2D(i.TEXTURE_2D,Q,Pt,at.width,at.height,0,dt,Bt,at.data)}else if(b.isDataArrayTexture)if(N){if(tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Pt,et.width,et.height,et.depth),ot)if(b.layerUpdates.size>0){const Q=Uu(et.width,et.height,b.format,b.type);for(const K of b.layerUpdates){const xt=et.data.subarray(K*Q/et.data.BYTES_PER_ELEMENT,(K+1)*Q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,et.width,et.height,1,dt,Bt,xt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,dt,Bt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,et.width,et.height,et.depth,0,dt,Bt,et.data);else if(b.isData3DTexture)N?(tt&&e.texStorage3D(i.TEXTURE_3D,vt,Pt,et.width,et.height,et.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,dt,Bt,et.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,et.width,et.height,et.depth,0,dt,Bt,et.data);else if(b.isFramebufferTexture){if(tt)if(N)e.texStorage2D(i.TEXTURE_2D,vt,Pt,et.width,et.height);else{let Q=et.width,K=et.height;for(let xt=0;xt<vt;xt++)e.texImage2D(i.TEXTURE_2D,xt,Pt,Q,K,0,dt,Bt,null),Q>>=1,K>>=1}}else if(Xt.length>0){if(N&&tt){const Q=he(Xt[0]);e.texStorage2D(i.TEXTURE_2D,vt,Pt,Q.width,Q.height)}for(let Q=0,K=Xt.length;Q<K;Q++)at=Xt[Q],N?ot&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,dt,Bt,at):e.texImage2D(i.TEXTURE_2D,Q,Pt,dt,Bt,at);b.generateMipmaps=!1}else if(N){if(tt){const Q=he(et);e.texStorage2D(i.TEXTURE_2D,vt,Pt,Q.width,Q.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Bt,et)}else e.texImage2D(i.TEXTURE_2D,0,Pt,dt,Bt,et);m(b)&&p(j),Rt.__version=q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function J(R,b,z){if(b.image.length!==6)return;const j=Ot(R,b),$=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);const q=n.get($);if($.version!==q.__version||j===!0){e.activeTexture(i.TEXTURE0+z);const Rt=le.getPrimaries(le.workingColorSpace),it=b.colorSpace===ui?null:le.getPrimaries(b.colorSpace),St=b.colorSpace===ui||Rt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const bt=b.isCompressedTexture||b.image[0].isCompressedTexture,et=b.image[0]&&b.image[0].isDataTexture,dt=[];for(let K=0;K<6;K++)!bt&&!et?dt[K]=_(b.image[K],!0,r.maxCubemapSize):dt[K]=et?b.image[K].image:b.image[K],dt[K]=ce(b,dt[K]);const Bt=dt[0],Pt=s.convert(b.format,b.colorSpace),at=s.convert(b.type),Xt=M(b.internalFormat,Pt,at,b.colorSpace),N=b.isVideoTexture!==!0,tt=q.__version===void 0||j===!0,ot=$.dataReady;let vt=T(b,Bt);kt(i.TEXTURE_CUBE_MAP,b);let Q;if(bt){N&&tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Xt,Bt.width,Bt.height);for(let K=0;K<6;K++){Q=dt[K].mipmaps;for(let xt=0;xt<Q.length;xt++){const Ht=Q[xt];b.format!==wn?Pt!==null?N?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,0,0,Ht.width,Ht.height,Pt,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,Xt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,0,0,Ht.width,Ht.height,Pt,at,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,Xt,Ht.width,Ht.height,0,Pt,at,Ht.data)}}}else{if(Q=b.mipmaps,N&&tt){Q.length>0&&vt++;const K=he(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Xt,K.width,K.height)}for(let K=0;K<6;K++)if(et){N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,dt[K].width,dt[K].height,Pt,at,dt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,dt[K].width,dt[K].height,0,Pt,at,dt[K].data);for(let xt=0;xt<Q.length;xt++){const xe=Q[xt].image[K].image;N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,0,0,xe.width,xe.height,Pt,at,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,Xt,xe.width,xe.height,0,Pt,at,xe.data)}}else{N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Pt,at,dt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,Pt,at,dt[K]);for(let xt=0;xt<Q.length;xt++){const Ht=Q[xt];N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,0,0,Pt,at,Ht.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,Xt,Pt,at,Ht.image[K])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),q.__version=$.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Mt(R,b,z,j,$,q){const Rt=s.convert(z.format,z.colorSpace),it=s.convert(z.type),St=M(z.internalFormat,Rt,it,z.colorSpace),bt=n.get(b),et=n.get(z);if(et.__renderTarget=b,!bt.__hasExternalTextures){const dt=Math.max(1,b.width>>q),Bt=Math.max(1,b.height>>q);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,q,St,dt,Bt,b.depth,0,Rt,it,null):e.texImage2D($,q,St,dt,Bt,0,Rt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,$,et.__webglTexture,0,Me(b)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,$,et.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(R,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const j=b.depthTexture,$=j&&j.isDepthTexture?j.type:null,q=x(b.stencilBuffer,$),Rt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=Me(b);Tt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,q,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,R)}else{const j=b.textures;for(let $=0;$<j.length;$++){const q=j[$],Rt=s.convert(q.format,q.colorSpace),it=s.convert(q.type),St=M(q.internalFormat,Rt,it,q.colorSpace),bt=Me(b);z&&Tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,St,b.width,b.height):Tt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,St,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,St,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),k(b.depthTexture,0);const $=j.__webglTexture,q=Me(b);if(b.depthTexture.format===Xr)Tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(b.depthTexture.format===qr)Tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Zt(R){const b=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=j}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const j=R.texture.mipmaps;j&&j.length>0?At(b.__webglFramebuffer[0],R):At(b.__webglFramebuffer,R)}else if(z){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),It(b.__webglDepthbuffer[j],R,!1);else{const $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,q)}}else{const j=R.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),It(b.__webglDepthbuffer,R,!1);else{const $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(R,b,z){const j=n.get(R);b!==void 0&&Mt(j.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Zt(R)}function D(R){const b=R.texture,z=n.get(R),j=n.get(b);R.addEventListener("dispose",w);const $=R.textures,q=R.isWebGLCubeRenderTarget===!0,Rt=$.length>1;if(Rt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let it=0;it<6;it++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[it]=[];for(let St=0;St<b.mipmaps.length;St++)z.__webglFramebuffer[it][St]=i.createFramebuffer()}else z.__webglFramebuffer[it]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let it=0;it<b.mipmaps.length;it++)z.__webglFramebuffer[it]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let it=0,St=$.length;it<St;it++){const bt=n.get($[it]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Tt(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let it=0;it<$.length;it++){const St=$[it];z.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[it]);const bt=s.convert(St.format,St.colorSpace),et=s.convert(St.type),dt=M(St.internalFormat,bt,et,St.colorSpace,R.isXRRenderTarget===!0),Bt=Me(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,dt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,z.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),It(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),kt(i.TEXTURE_CUBE_MAP,b);for(let it=0;it<6;it++)if(b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)Mt(z.__webglFramebuffer[it][St],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,St);else Mt(z.__webglFramebuffer[it],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let it=0,St=$.length;it<St;it++){const bt=$[it],et=n.get(bt);let dt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,et.__webglTexture),kt(dt,bt),Mt(z.__webglFramebuffer,R,bt,i.COLOR_ATTACHMENT0+it,dt,0),m(bt)&&p(dt)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,j.__webglTexture),kt(it,b),b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)Mt(z.__webglFramebuffer[St],R,b,i.COLOR_ATTACHMENT0,it,St);else Mt(z.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,it,0);m(b)&&p(it),e.unbindTexture()}R.depthBuffer&&Zt(R)}function ge(R){const b=R.textures;for(let z=0,j=b.length;z<j;z++){const $=b[z];if(m($)){const q=y(R),Rt=n.get($).__webglTexture;e.bindTexture(q,Rt),p(q),e.unbindTexture()}}}const Lt=[],Ut=[];function wt(R){if(R.samples>0){if(Tt(R)===!1){const b=R.textures,z=R.width,j=R.height;let $=i.COLOR_BUFFER_BIT;const q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(R),it=b.length>1;if(it)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const St=R.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);const et=n.get(b[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,z,j,0,0,z,j,$,i.NEAREST),u===!0&&(Lt.length=0,Ut.length=0,Lt.push(i.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Lt.push(q),Ut.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);const et=n.get(b[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&u){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Me(R){return Math.min(r.maxSamples,R.samples)}function Tt(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Vt(R){const b=o.render.frame;d.get(R)!==b&&(d.set(R,b),R.update())}function ce(R,b){const z=R.colorSpace,j=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==cr&&z!==ui&&(le.getTransfer(z)===_e?(j!==wn||$!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function he(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=k,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=Ue,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Tt}function Hf(i,t){function e(n,r=ui){let s;const o=le.getTransfer(r);if(n===qn)return i.UNSIGNED_BYTE;if(n===Ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_c)return i.BYTE;if(n===vc)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Ua)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===$r)return i.HALF_FLOAT;if(n===Mc)return i.ALPHA;if(n===Sc)return i.RGB;if(n===wn)return i.RGBA;if(n===Xr)return i.DEPTH_COMPONENT;if(n===qr)return i.DEPTH_STENCIL;if(n===Fa)return i.RED;if(n===Oa)return i.RED_INTEGER;if(n===bc)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===za)return i.RGBA_INTEGER;if(n===Ms||n===Ss||n===bs||n===Es)if(o===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ms)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ss)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ms)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ss)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Es)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Jo||n===Zo||n===Qo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$o)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ta||n===ea||n===na)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ta||n===ea)return o===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===na)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ia||n===ra||n===sa||n===oa||n===aa||n===la||n===ca||n===ua||n===ha||n===fa||n===da||n===pa||n===ma||n===ga)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ia)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ra)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===la)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ca)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ua)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ha)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===da)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ma)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ga)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===va||n===xa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===_a)return o===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===va)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ya||n===Ma||n===Sa||n===ba)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ya)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ma)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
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

}`;class k_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Fc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Dn({vertexShader:B_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H_ extends dr{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",u=1,c=null,d=null,l=null,f=null,h=null,g=null;const _=typeof XRWebGLBinding<"u",m=new k_,p={},y=e.getContextAttributes();let M=null,x=null;const T=[],E=[],w=new yt;let C=null;const v=new vn;v.viewport=new De;const S=new vn;S.viewport=new De;const P=[v,S],I=new Nf;let U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=T[H];return J===void 0&&(J=new Io,T[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=T[H];return J===void 0&&(J=new Io,T[H]=J),J.getGripSpace()},this.getHand=function(H){let J=T[H];return J===void 0&&(J=new Io,T[H]=J),J.getHandSpace()};function k(H){const J=E.indexOf(H.inputSource);if(J===-1)return;const Mt=T[J];Mt!==void 0&&(Mt.update(H.inputSource,H.frame,c||o),Mt.dispatchEvent({type:H.type,data:H.inputSource}))}function V(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",Y);for(let H=0;H<T.length;H++){const J=E[H];J!==null&&(E[H]=null,T[H].disconnect(J))}U=null,B=null,m.reset();for(const H in p)delete p[H];t.setRenderTarget(M),h=null,f=null,l=null,r=null,x=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return l===null&&_&&(l=new XRWebGLBinding(r,e)),l},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",V),r.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,It=null,At=null;y.depth&&(At=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=y.stencil?qr:Xr,It=y.stencil?Wr:Ii);const Zt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:s};l=this.getBinding(),f=l.createProjectionLayer(Zt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ni(f.textureWidth,f.textureHeight,{format:wn,type:qn,depthTexture:new Nc(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,e,Mt),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new Ni(h.framebufferWidth,h.framebufferHeight,{format:wn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(u),c=null,o=await r.requestReferenceSpace(a),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(H){for(let J=0;J<H.removed.length;J++){const Mt=H.removed[J],It=E.indexOf(Mt);It>=0&&(E[It]=null,T[It].disconnect(Mt))}for(let J=0;J<H.added.length;J++){const Mt=H.added[J];let It=E.indexOf(Mt);if(It===-1){for(let Zt=0;Zt<T.length;Zt++)if(Zt>=E.length){E.push(Mt),It=Zt;break}else if(E[Zt]===null){E[Zt]=Mt,It=Zt;break}if(It===-1)break}const At=T[It];At&&At.connect(Mt)}}const W=new L,st=new L;function nt(H,J,Mt){W.setFromMatrixPosition(J.matrixWorld),st.setFromMatrixPosition(Mt.matrixWorld);const It=W.distanceTo(st),At=J.projectionMatrix.elements,Zt=Mt.projectionMatrix.elements,Ue=At[14]/(At[10]-1),D=At[14]/(At[10]+1),ge=(At[9]+1)/At[5],Lt=(At[9]-1)/At[5],Ut=(At[8]-1)/At[0],wt=(Zt[8]+1)/Zt[0],Me=Ue*Ut,Tt=Ue*wt,Vt=It/(-Ut+wt),ce=Vt*-Ut;if(J.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ce),H.translateZ(Vt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),At[10]===-1)H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const he=Ue+Vt,R=D+Vt,b=Me-ce,z=Tt+(It-ce),j=ge*D/R*he,$=Lt*D/R*he;H.projectionMatrix.makePerspective(b,z,j,$,he,R),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function Et(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let J=H.near,Mt=H.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),I.near=S.near=v.near=J,I.far=S.far=v.far=Mt,(U!==I.near||B!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,B=I.far),I.layers.mask=H.layers.mask|6,v.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const It=H.parent,At=I.cameras;Et(I,It);for(let Zt=0;Zt<At.length;Zt++)Et(At[Zt],It);At.length===2?nt(I,v,S):I.projectionMatrix.copy(v.projectionMatrix),kt(H,I,It)};function kt(H,J,Mt){Mt===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(Mt.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Is*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&h===null))return u},this.setFoveation=function(H){u=H,f!==null&&(f.fixedFoveation=H),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(H){return p[H]};let Ot=null;function ae(H,J){if(d=J.getViewerPose(c||o),g=J,d!==null){const Mt=d.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let It=!1;Mt.length!==I.cameras.length&&(I.cameras.length=0,It=!0);for(let D=0;D<Mt.length;D++){const ge=Mt[D];let Lt=null;if(h!==null)Lt=h.getViewport(ge);else{const wt=l.getViewSubImage(f,ge);Lt=wt.viewport,D===0&&(t.setRenderTargetTextures(x,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(x))}let Ut=P[D];Ut===void 0&&(Ut=new vn,Ut.layers.enable(D),Ut.viewport=new De,P[D]=Ut),Ut.matrix.fromArray(ge.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(ge.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),D===0&&(I.matrix.copy(Ut.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),It===!0&&I.cameras.push(Ut)}const At=r.enabledFeatures;if(At&&At.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){l=n.getBinding();const D=l.getDepthInformation(Mt[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),l=n.getBinding();for(let D=0;D<Mt.length;D++){const ge=Mt[D].camera;if(ge){let Lt=p[ge];Lt||(Lt=new Fc,p[ge]=Lt);const Ut=l.getCameraImage(ge);Lt.sourceTexture=Ut}}}}for(let Mt=0;Mt<T.length;Mt++){const It=E[Mt],At=T[Mt];It!==null&&At!==void 0&&At.update(It,J,c||o)}Ot&&Ot(H,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const se=new Ff;se.setAnimationLoop(ae),this.setAnimationLoop=function(H){Ot=H},this.dispose=function(){}}}const ji=new Pn,V_=new pe;function G_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),l(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?u(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,x=y.envMapRotation;M&&(m.envMap.value=M,ji.copy(x),ji.x*=-1,ji.y*=-1,ji.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(ji)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function u(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function l(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function W_(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(y,M){const x=M.program;n.uniformBlockBinding(y,x)}function c(y,M){let x=r[y.id];x===void 0&&(g(y),x=d(y),r[y.id]=x,y.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(y,T);const E=t.render.frame;s[y.id]!==E&&(f(y),s[y.id]=E)}function d(y){const M=l();y.__bindingPointIndex=M;const x=i.createBuffer(),T=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function l(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const M=r[y.id],x=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,w=x.length;E<w;E++){const C=Array.isArray(x[E])?x[E]:[x[E]];for(let v=0,S=C.length;v<S;v++){const P=C[v];if(h(P,E,v,T)===!0){const I=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let k=0;k<U.length;k++){const V=U[k],Y=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,I+B,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,B),B+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,x,T){const E=y.value,w=M+"_"+x;if(T[w]===void 0)return typeof E=="number"||typeof E=="boolean"?T[w]=E:T[w]=E.clone(),!0;{const C=T[w];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return T[w]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(y){const M=y.uniforms;let x=0;const T=16;for(let w=0,C=M.length;w<C;w++){const v=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,P=v.length;S<P;S++){const I=v[S],U=Array.isArray(I.value)?I.value:[I.value];for(let B=0,k=U.length;B<k;B++){const V=U[B],Y=_(V),W=x%T,st=W%Y.boundary,nt=W+st;x+=st,nt!==0&&T-nt<Y.storage&&(x+=T-nt),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=Y.storage}}}const E=x%T;return E>0&&(x+=T-E),y.__size=x,y.__cache={},this}function _(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:u,update:c,dispose:p}}class Vf{constructor(t={}){const{canvas:e=sf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=an;let E=0,w=0,C=null,v=-1,S=null;const P=new De,I=new De;let U=null;const B=new Wt(0);let k=0,V=e.width,Y=e.height,W=1,st=null,nt=null;const Et=new De(0,0,V,Y),kt=new De(0,0,V,Y);let Ot=!1;const ae=new Ga;let se=!1,H=!1;const J=new pe,Mt=new L,It=new De,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Ue(){return C===null?W:1}let D=n;function ge(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${La}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),D===null){const F="webgl2";if(D=ge(F,A),D===null)throw ge(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Lt,Ut,wt,Me,Tt,Vt,ce,he,R,b,z,j,$,q,Rt,it,St,bt,et,dt,Bt,Pt,at,Xt;function N(){Lt=new ng(D),Lt.init(),Pt=new Hf(D,Lt),Ut=new K0(D,Lt,t,Pt),wt=new F_(D,Lt),Ut.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),Me=new sg(D),Tt=new b_,Vt=new O_(D,Lt,wt,Tt,Ut,Pt,Me),ce=new J0(x),he=new eg(x),R=new hp(D),at=new Y0(D,R),b=new ig(D,R,Me,at),z=new ag(D,b,R,Me),et=new og(D,Ut,Vt),it=new $0(Tt),j=new S_(x,ce,he,Lt,Ut,at,it),$=new G_(x,Tt),q=new T_,Rt=new D_(Lt),bt=new q0(x,ce,he,wt,z,h,u),St=new I_(x,z,Ut),Xt=new W_(D,Me,Ut,wt),dt=new j0(D,Lt,Me),Bt=new rg(D,Lt,Me),Me.programs=j.programs,x.capabilities=Ut,x.extensions=Lt,x.properties=Tt,x.renderLists=q,x.shadowMap=St,x.state=wt,x.info=Me}N();const tt=new H_(x,D);this.xr=tt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=Lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(V,Y,!1))},this.getSize=function(A){return A.set(V,Y)},this.setSize=function(A,F,G=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,Y=F,e.width=Math.floor(A*W),e.height=Math.floor(F*W),G===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(V*W,Y*W).floor()},this.setDrawingBufferSize=function(A,F,G){V=A,Y=F,W=G,e.width=Math.floor(A*G),e.height=Math.floor(F*G),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,F,G,X){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,F,G,X),wt.viewport(P.copy(Et).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(kt)},this.setScissor=function(A,F,G,X){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,F,G,X),wt.scissor(I.copy(kt).multiplyScalar(W).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(A){wt.setScissorTest(Ot=A)},this.setOpaqueSort=function(A){st=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,G=!0){let X=0;if(A){let O=!1;if(C!==null){const Z=C.texture.format;O=Z===za||Z===Ba||Z===Oa}if(O){const Z=C.texture.type,ut=Z===qn||Z===Ii||Z===Gr||Z===Wr||Z===Ia||Z===Na,_t=bt.getClearColor(),gt=bt.getClearAlpha(),Ft=_t.r,zt=_t.g,Dt=_t.b;ut?(g[0]=Ft,g[1]=zt,g[2]=Dt,g[3]=gt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ft,_[1]=zt,_[2]=Dt,_[3]=gt,D.clearBufferiv(D.COLOR,0,_))}else X|=D.COLOR_BUFFER_BIT}F&&(X|=D.DEPTH_BUFFER_BIT),G&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),bt.dispose(),q.dispose(),Rt.dispose(),Tt.dispose(),ce.dispose(),he.dispose(),z.dispose(),at.dispose(),Xt.dispose(),j.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",mt),tt.removeEventListener("sessionend",Nt),rt.stop()};function ot(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Me.autoReset,F=St.enabled,G=St.autoUpdate,X=St.needsUpdate,O=St.type;N(),Me.autoReset=A,St.enabled=F,St.autoUpdate=G,St.needsUpdate=X,St.type=O}function Q(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function K(A){const F=A.target;F.removeEventListener("dispose",K),xt(F)}function xt(A){Ht(A),Tt.remove(A)}function Ht(A){const F=Tt.get(A).programs;F!==void 0&&(F.forEach(function(G){j.releaseProgram(G)}),A.isShaderMaterial&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,G,X,O,Z){F===null&&(F=At);const ut=O.isMesh&&O.matrixWorld.determinant()<0,_t=dn(A,F,G,X,O);wt.setMaterial(X,ut);let gt=G.index,Ft=1;if(X.wireframe===!0){if(gt=b.getWireframeAttribute(G),gt===void 0)return;Ft=2}const zt=G.drawRange,Dt=G.attributes.position;let Yt=zt.start*Ft,de=(zt.start+zt.count)*Ft;Z!==null&&(Yt=Math.max(Yt,Z.start*Ft),de=Math.min(de,(Z.start+Z.count)*Ft)),gt!==null?(Yt=Math.max(Yt,0),de=Math.min(de,gt.count)):Dt!=null&&(Yt=Math.max(Yt,0),de=Math.min(de,Dt.count));const we=de-Yt;if(we<0||we===1/0)return;at.setup(O,X,_t,G,gt);let ye,ne=dt;if(gt!==null&&(ye=R.get(gt),ne=Bt,ne.setIndex(ye)),O.isMesh)X.wireframe===!0?(wt.setLineWidth(X.wireframeLinewidth*Ue()),ne.setMode(D.LINES)):ne.setMode(D.TRIANGLES);else if(O.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),wt.setLineWidth(Ct*Ue()),O.isLineSegments?ne.setMode(D.LINES):O.isLineLoop?ne.setMode(D.LINE_LOOP):ne.setMode(D.LINE_STRIP)}else O.isPoints?ne.setMode(D.POINTS):O.isSprite&&ne.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))ne.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ct=O._multiDrawStarts,Te=O._multiDrawCounts,re=O._multiDrawCount,Je=gt?R.get(gt).bytesPerElement:1,xi=Tt.get(X).currentProgram.getUniforms();for(let pn=0;pn<re;pn++)xi.setValue(D,"_gl_DrawID",pn),ne.render(Ct[pn]/Je,Te[pn])}else if(O.isInstancedMesh)ne.renderInstances(Yt,we,O.count);else if(G.isInstancedBufferGeometry){const Ct=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Te=Math.min(G.instanceCount,Ct);ne.renderInstances(Yt,we,Te)}else ne.render(Yt,we)};function xe(A,F,G){A.transparent===!0&&A.side===Be&&A.forceSinglePass===!1?(A.side=$e,A.needsUpdate=!0,be(A,F,G),A.side=mi,A.needsUpdate=!0,be(A,F,G),A.side=Be):be(A,F,G)}this.compile=function(A,F,G=null){G===null&&(G=A),p=Rt.get(G),p.init(F),M.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==G&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const X=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const Z=O.material;if(Z)if(Array.isArray(Z))for(let ut=0;ut<Z.length;ut++){const _t=Z[ut];xe(_t,G,O),X.add(_t)}else xe(Z,G,O),X.add(Z)}),p=M.pop(),X},this.compileAsync=function(A,F,G=null){const X=this.compile(A,F,G);return new Promise(O=>{function Z(){if(X.forEach(function(ut){Tt.get(ut).currentProgram.isReady()&&X.delete(ut)}),X.size===0){O(A);return}setTimeout(Z,10)}Lt.get("KHR_parallel_shader_compile")!==null?Z():setTimeout(Z,10)})};let ue=null;function pt(A){ue&&ue(A)}function mt(){rt.stop()}function Nt(){rt.start()}const rt=new Ff;rt.setAnimationLoop(pt),typeof self<"u"&&rt.setContext(self),this.setAnimationLoop=function(A){ue=A,tt.setAnimationLoop(A),A===null?rt.stop():rt.start()},tt.addEventListener("sessionstart",mt),tt.addEventListener("sessionend",Nt),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(F),F=tt.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,F,C),p=Rt.get(A,M.length),p.init(F),M.push(p),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ae.setFromProjectionMatrix(J,Gn,F.reversedDepth),H=this.localClippingEnabled,se=it.init(this.clippingPlanes,H),m=q.get(A,y.length),m.init(),y.push(m),tt.enabled===!0&&tt.isPresenting===!0){const Z=x.xr.getDepthSensingMesh();Z!==null&&qt(Z,F,-1/0,x.sortObjects)}qt(A,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(st,nt),Zt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Zt&&bt.addToRenderList(m,A),this.info.render.frame++,se===!0&&it.beginShadows();const G=p.state.shadowsArray;St.render(G,A,F),se===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const Z=F.cameras;if(O.length>0)for(let ut=0,_t=Z.length;ut<_t;ut++){const gt=Z[ut];jn(X,O,A,gt)}Zt&&bt.render(A);for(let ut=0,_t=Z.length;ut<_t;ut++){const gt=Z[ut];Se(m,A,gt,gt.viewport)}}else O.length>0&&jn(X,O,A,F),Zt&&bt.render(A),Se(m,A,F);C!==null&&w===0&&(Vt.updateMultisampleRenderTarget(C),Vt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,F),at.resetDefaultState(),v=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],se===!0&&it.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function qt(A,F,G,X){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ae.intersectsSprite(A)){X&&It.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);const ut=z.update(A),_t=A.material;_t.visible&&m.push(A,ut,_t,G,It.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ae.intersectsObject(A))){const ut=z.update(A),_t=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),It.copy(A.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),It.copy(ut.boundingSphere.center)),It.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(_t)){const gt=ut.groups;for(let Ft=0,zt=gt.length;Ft<zt;Ft++){const Dt=gt[Ft],Yt=_t[Dt.materialIndex];Yt&&Yt.visible&&m.push(A,ut,Yt,G,It.z,Dt)}}else _t.visible&&m.push(A,ut,_t,G,It.z,null)}}const Z=A.children;for(let ut=0,_t=Z.length;ut<_t;ut++)qt(Z[ut],F,G,X)}function Se(A,F,G,X){const O=A.opaque,Z=A.transmissive,ut=A.transparent;p.setupLightsView(G),se===!0&&it.setGlobalState(x.clippingPlanes,G),X&&wt.viewport(P.copy(X)),O.length>0&&We(O,F,G),Z.length>0&&We(Z,F,G),ut.length>0&&We(ut,F,G),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function jn(A,F,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ni(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float")?$r:qn,minFilter:Pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const Z=p.state.transmissionRenderTarget[X.id],ut=X.viewport||P;Z.setSize(ut.z*x.transmissionResolutionScale,ut.w*x.transmissionResolutionScale);const _t=x.getRenderTarget(),gt=x.getActiveCubeFace(),Ft=x.getActiveMipmapLevel();x.setRenderTarget(Z),x.getClearColor(B),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),Zt&&bt.render(G);const zt=x.toneMapping;x.toneMapping=hi;const Dt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),se===!0&&it.setGlobalState(x.clippingPlanes,X),We(A,G,X),Vt.updateMultisampleRenderTarget(Z),Vt.updateRenderTargetMipmap(Z),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let de=0,we=F.length;de<we;de++){const ye=F[de],ne=ye.object,Ct=ye.geometry,Te=ye.material,re=ye.group;if(Te.side===Be&&ne.layers.test(X.layers)){const Je=Te.side;Te.side=$e,Te.needsUpdate=!0,fe(ne,G,X,Ct,Te,re),Te.side=Je,Te.needsUpdate=!0,Yt=!0}}Yt===!0&&(Vt.updateMultisampleRenderTarget(Z),Vt.updateRenderTargetMipmap(Z))}x.setRenderTarget(_t,gt,Ft),x.setClearColor(B,k),Dt!==void 0&&(X.viewport=Dt),x.toneMapping=zt}function We(A,F,G){const X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,Z=A.length;O<Z;O++){const ut=A[O],_t=ut.object,gt=ut.geometry,Ft=ut.group;let zt=ut.material;zt.allowOverride===!0&&X!==null&&(zt=X),_t.layers.test(G.layers)&&fe(_t,F,G,gt,zt,Ft)}}function fe(A,F,G,X,O,Z){A.onBeforeRender(x,F,G,X,O,Z),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(x,F,G,X,A,Z),O.transparent===!0&&O.side===Be&&O.forceSinglePass===!1?(O.side=$e,O.needsUpdate=!0,x.renderBufferDirect(G,F,X,O,A,Z),O.side=mi,O.needsUpdate=!0,x.renderBufferDirect(G,F,X,O,A,Z),O.side=Be):x.renderBufferDirect(G,F,X,O,A,Z),A.onAfterRender(x,F,G,X,O,Z)}function be(A,F,G){F.isScene!==!0&&(F=At);const X=Tt.get(A),O=p.state.lights,Z=p.state.shadowsArray,ut=O.state.version,_t=j.getParameters(A,O.state,Z,F,G),gt=j.getProgramCacheKey(_t);let Ft=X.programs;X.environment=A.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(A.isMeshStandardMaterial?he:ce).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ft===void 0&&(A.addEventListener("dispose",K),Ft=new Map,X.programs=Ft);let zt=Ft.get(gt);if(zt!==void 0){if(X.currentProgram===zt&&X.lightsStateVersion===ut)return Fe(A,_t),zt}else _t.uniforms=j.getUniforms(A),A.onBeforeCompile(_t,x),zt=j.acquireProgram(_t,gt),Ft.set(gt,zt),X.uniforms=_t.uniforms;const Dt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Dt.clippingPlanes=it.uniform),Fe(A,_t),X.needsLights=ii(A),X.lightsStateVersion=ut,X.needsLights&&(Dt.ambientLightColor.value=O.state.ambient,Dt.lightProbe.value=O.state.probe,Dt.directionalLights.value=O.state.directional,Dt.directionalLightShadows.value=O.state.directionalShadow,Dt.spotLights.value=O.state.spot,Dt.spotLightShadows.value=O.state.spotShadow,Dt.rectAreaLights.value=O.state.rectArea,Dt.ltc_1.value=O.state.rectAreaLTC1,Dt.ltc_2.value=O.state.rectAreaLTC2,Dt.pointLights.value=O.state.point,Dt.pointLightShadows.value=O.state.pointShadow,Dt.hemisphereLights.value=O.state.hemi,Dt.directionalShadowMap.value=O.state.directionalShadowMap,Dt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Dt.spotShadowMap.value=O.state.spotShadowMap,Dt.spotLightMatrix.value=O.state.spotLightMatrix,Dt.spotLightMap.value=O.state.spotLightMap,Dt.pointShadowMap.value=O.state.pointShadowMap,Dt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=zt,X.uniformsList=null,zt}function Xe(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Fo.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Fe(A,F){const G=Tt.get(A);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function dn(A,F,G,X,O){F.isScene!==!0&&(F=At),Vt.resetTextureUnits();const Z=F.fog,ut=X.isMeshStandardMaterial?F.environment:null,_t=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:cr,gt=(X.isMeshStandardMaterial?he:ce).get(X.envMap||ut),Ft=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,zt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!G.morphAttributes.position,Yt=!!G.morphAttributes.normal,de=!!G.morphAttributes.color;let we=hi;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(we=x.toneMapping);const ye=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ne=ye!==void 0?ye.length:0,Ct=Tt.get(X),Te=p.state.lights;if(se===!0&&(H===!0||A!==S)){const rn=A===S&&X.id===v;it.setState(X,A,rn)}let re=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Te.state.version||Ct.outputColorSpace!==_t||O.isBatchedMesh&&Ct.batching===!1||!O.isBatchedMesh&&Ct.batching===!0||O.isBatchedMesh&&Ct.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ct.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ct.instancing===!1||!O.isInstancedMesh&&Ct.instancing===!0||O.isSkinnedMesh&&Ct.skinning===!1||!O.isSkinnedMesh&&Ct.skinning===!0||O.isInstancedMesh&&Ct.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ct.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ct.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ct.instancingMorph===!1&&O.morphTexture!==null||Ct.envMap!==gt||X.fog===!0&&Ct.fog!==Z||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==Ft||Ct.vertexTangents!==zt||Ct.morphTargets!==Dt||Ct.morphNormals!==Yt||Ct.morphColors!==de||Ct.toneMapping!==we||Ct.morphTargetsCount!==ne)&&(re=!0):(re=!0,Ct.__version=X.version);let Je=Ct.currentProgram;re===!0&&(Je=be(X,F,O));let xi=!1,pn=!1,ns=!1;const Pe=Je.getUniforms(),Mn=Ct.uniforms;if(wt.useProgram(Je.program)&&(xi=!0,pn=!0,ns=!0),X.id!==v&&(v=X.id,pn=!0),xi||S!==A){wt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Pe.setValue(D,"projectionMatrix",A.projectionMatrix),Pe.setValue(D,"viewMatrix",A.matrixWorldInverse);const cn=Pe.map.cameraPosition;cn!==void 0&&cn.setValue(D,Mt.setFromMatrixPosition(A.matrixWorld)),Ut.logarithmicDepthBuffer&&Pe.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pe.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,pn=!0,ns=!0)}if(O.isSkinnedMesh){Pe.setOptional(D,O,"bindMatrix"),Pe.setOptional(D,O,"bindMatrixInverse");const rn=O.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Pe.setValue(D,"boneTexture",rn.boneTexture,Vt))}O.isBatchedMesh&&(Pe.setOptional(D,O,"batchingTexture"),Pe.setValue(D,"batchingTexture",O._matricesTexture,Vt),Pe.setOptional(D,O,"batchingIdTexture"),Pe.setValue(D,"batchingIdTexture",O._indirectTexture,Vt),Pe.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&Pe.setValue(D,"batchingColorTexture",O._colorsTexture,Vt));const Sn=G.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&et.update(O,G,Je),(pn||Ct.receiveShadow!==O.receiveShadow)&&(Ct.receiveShadow=O.receiveShadow,Pe.setValue(D,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Mn.envMap.value=gt,Mn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Mn.envMapIntensity.value=F.environmentIntensity),pn&&(Pe.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ct.needsLights&&nn(Mn,ns),Z&&X.fog===!0&&$.refreshFogUniforms(Mn,Z),$.refreshMaterialUniforms(Mn,X,W,Y,p.state.transmissionRenderTarget[A.id]),Fo.upload(D,Xe(Ct),Mn,Vt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Fo.upload(D,Xe(Ct),Mn,Vt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pe.setValue(D,"center",O.center),Pe.setValue(D,"modelViewMatrix",O.modelViewMatrix),Pe.setValue(D,"normalMatrix",O.normalMatrix),Pe.setValue(D,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const rn=X.uniformsGroups;for(let cn=0,sl=rn.length;cn<sl;cn++){const Vi=rn[cn];Xt.update(Vi,Je),Xt.bind(Vi,Je)}}return Je}function nn(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function ii(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,F,G){const X=Tt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Tt.get(A.texture).__webglTexture=F,Tt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const G=Tt.get(A);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};const Qr=D.createFramebuffer();this.setRenderTarget=function(A,F=0,G=0){C=A,E=F,w=G;let X=!0,O=null,Z=!1,ut=!1;if(A){const gt=Tt.get(A);if(gt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(gt.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(gt.__hasExternalTextures)Vt.rebindTextures(A,Tt.get(A.texture).__webglTexture,Tt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Dt=A.depthTexture;if(gt.__boundDepthTexture!==Dt){if(Dt!==null&&Tt.has(Dt)&&(A.width!==Dt.image.width||A.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}const Ft=A.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(ut=!0);const zt=Tt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?O=zt[F][G]:O=zt[F],Z=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?O=Tt.get(A).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[G]:O=zt,P.copy(A.viewport),I.copy(A.scissor),U=A.scissorTest}else P.copy(Et).multiplyScalar(W).floor(),I.copy(kt).multiplyScalar(W).floor(),U=Ot;if(G!==0&&(O=Qr),wt.bindFramebuffer(D.FRAMEBUFFER,O)&&X&&wt.drawBuffers(A,O),wt.viewport(P),wt.scissor(I),wt.setScissorTest(U),Z){const gt=Tt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,gt.__webglTexture,G)}else if(ut){const gt=F;for(let Ft=0;Ft<A.textures.length;Ft++){const zt=Tt.get(A.textures[Ft]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ft,zt.__webglTexture,G,gt)}}else if(A!==null&&G!==0){const gt=Tt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gt.__webglTexture,G)}v=-1},this.readRenderTargetPixels=function(A,F,G,X,O,Z,ut,_t=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt){wt.bindFramebuffer(D.FRAMEBUFFER,gt);try{const Ft=A.textures[_t],zt=Ft.format,Dt=Ft.type;if(!Ut.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-X&&G>=0&&G<=A.height-O&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_t),D.readPixels(F,G,X,O,Pt.convert(zt),Pt.convert(Dt),Z))}finally{const Ft=C!==null?Tt.get(C).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(A,F,G,X,O,Z,ut,_t=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt)if(F>=0&&F<=A.width-X&&G>=0&&G<=A.height-O){wt.bindFramebuffer(D.FRAMEBUFFER,gt);const Ft=A.textures[_t],zt=Ft.format,Dt=Ft.type;if(!Ut.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Yt),D.bufferData(D.PIXEL_PACK_BUFFER,Z.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_t),D.readPixels(F,G,X,O,Pt.convert(zt),Pt.convert(Dt),0);const de=C!==null?Tt.get(C).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,de);const we=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Dd(D,we,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Yt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Z),D.deleteBuffer(Yt),D.deleteSync(we),Z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,G=0){const X=Math.pow(2,-G),O=Math.floor(A.image.width*X),Z=Math.floor(A.image.height*X),ut=F!==null?F.x:0,_t=F!==null?F.y:0;Vt.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,ut,_t,O,Z),wt.unbindTexture()};const ts=D.createFramebuffer(),es=D.createFramebuffer();this.copyTextureToTexture=function(A,F,G=null,X=null,O=0,Z=null){Z===null&&(O!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Z=O,O=0):Z=0);let ut,_t,gt,Ft,zt,Dt,Yt,de,we;const ye=A.isCompressedTexture?A.mipmaps[Z]:A.image;if(G!==null)ut=G.max.x-G.min.x,_t=G.max.y-G.min.y,gt=G.isBox3?G.max.z-G.min.z:1,Ft=G.min.x,zt=G.min.y,Dt=G.isBox3?G.min.z:0;else{const Sn=Math.pow(2,-O);ut=Math.floor(ye.width*Sn),_t=Math.floor(ye.height*Sn),A.isDataArrayTexture?gt=ye.depth:A.isData3DTexture?gt=Math.floor(ye.depth*Sn):gt=1,Ft=0,zt=0,Dt=0}X!==null?(Yt=X.x,de=X.y,we=X.z):(Yt=0,de=0,we=0);const ne=Pt.convert(F.format),Ct=Pt.convert(F.type);let Te;F.isData3DTexture?(Vt.setTexture3D(F,0),Te=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Vt.setTexture2DArray(F,0),Te=D.TEXTURE_2D_ARRAY):(Vt.setTexture2D(F,0),Te=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const re=D.getParameter(D.UNPACK_ROW_LENGTH),Je=D.getParameter(D.UNPACK_IMAGE_HEIGHT),xi=D.getParameter(D.UNPACK_SKIP_PIXELS),pn=D.getParameter(D.UNPACK_SKIP_ROWS),ns=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ye.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ft),D.pixelStorei(D.UNPACK_SKIP_ROWS,zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Dt);const Pe=A.isDataArrayTexture||A.isData3DTexture,Mn=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const Sn=Tt.get(A),rn=Tt.get(F),cn=Tt.get(Sn.__renderTarget),sl=Tt.get(rn.__renderTarget);wt.bindFramebuffer(D.READ_FRAMEBUFFER,cn.__webglFramebuffer),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,sl.__webglFramebuffer);for(let Vi=0;Vi<gt;Vi++)Pe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(A).__webglTexture,O,Dt+Vi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,Z,we+Vi)),D.blitFramebuffer(Ft,zt,ut,_t,Yt,de,ut,_t,D.DEPTH_BUFFER_BIT,D.NEAREST);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||Tt.has(A)){const Sn=Tt.get(A),rn=Tt.get(F);wt.bindFramebuffer(D.READ_FRAMEBUFFER,ts),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,es);for(let cn=0;cn<gt;cn++)Pe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Sn.__webglTexture,O,Dt+cn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Sn.__webglTexture,O),Mn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,Z,we+cn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,Z),O!==0?D.blitFramebuffer(Ft,zt,ut,_t,Yt,de,ut,_t,D.COLOR_BUFFER_BIT,D.NEAREST):Mn?D.copyTexSubImage3D(Te,Z,Yt,de,we+cn,Ft,zt,ut,_t):D.copyTexSubImage2D(Te,Z,Yt,de,Ft,zt,ut,_t);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Mn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Te,Z,Yt,de,we,ut,_t,gt,ne,Ct,ye.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Te,Z,Yt,de,we,ut,_t,gt,ne,ye.data):D.texSubImage3D(Te,Z,Yt,de,we,ut,_t,gt,ne,Ct,ye):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Z,Yt,de,ut,_t,ne,Ct,ye.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Z,Yt,de,ye.width,ye.height,ne,ye.data):D.texSubImage2D(D.TEXTURE_2D,Z,Yt,de,ut,_t,ne,Ct,ye);D.pixelStorei(D.UNPACK_ROW_LENGTH,re),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Je),D.pixelStorei(D.UNPACK_SKIP_PIXELS,xi),D.pixelStorei(D.UNPACK_SKIP_ROWS,pn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ns),Z===0&&F.generateMipmaps&&D.generateMipmap(Te),wt.unbindTexture()},this.initRenderTarget=function(A){Tt.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),wt.unbindTexture()},this.resetState=function(){E=0,w=0,C=null,wt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const X_=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Vh,AddEquation:Ri,AddOperation:Bh,AdditiveBlending:Cs,AgXToneMapping:Wh,AlphaFormat:Mc,AlwaysCompare:nf,AlwaysDepth:Vo,AlwaysStencilFunc:Jl,ArcCurve:Mf,ArrayCamera:Nf,BackSide:$e,BasicDepthPacking:Yh,Box3:zi,BoxGeometry:Hi,BufferAttribute:ln,BufferGeometry:Ae,ByteType:_c,Cache:No,Camera:Dc,CanvasTexture:yf,CatmullRomCurve3:zc,CineonToneMapping:Hh,CircleGeometry:Wa,ClampToEdgeWrapping:Ci,Color:Wt,ColorManagement:le,ConeGeometry:Xa,ConstantAlphaFactor:Nh,ConstantColorFactor:Uh,CubeCamera:ff,CubeReflectionMapping:ar,CubeRefractionMapping:lr,CubeTexture:Lc,CubeUVReflectionMapping:Ws,CubicBezierCurve:Sf,CubicBezierCurve3:bf,CullFaceBack:jl,CullFaceFront:_h,CullFaceNone:gh,Curve:ni,CustomBlending:xh,CustomToneMapping:Gh,CylinderGeometry:Wn,Data3DTexture:lf,DataArrayTexture:wc,DataTexture:_f,DefaultLoadingManager:Df,DepthFormat:Xr,DepthStencilFormat:qr,DepthTexture:Nc,DirectionalLight:ec,DoubleSide:Be,DstAlphaFactor:Rh,DstColorFactor:Ph,DynamicDrawUsage:Xs,EllipseCurve:Oc,EqualCompare:Zh,EqualDepth:Wo,EquirectangularReflectionMapping:jo,EquirectangularRefractionMapping:Ko,Euler:Pn,EventDispatcher:dr,ExternalTexture:Fc,Float32BufferAttribute:Jt,FloatType:Vn,FrontSide:mi,Frustum:Ga,GLSL3:Zl,GreaterCompare:Qh,GreaterDepth:qo,GreaterEqualCompare:ef,GreaterEqualDepth:Xo,Group:en,HalfFloatType:$r,HemisphereLight:If,IcosahedronGeometry:ur,ImageLoader:Lf,ImageUtils:of,InstancedBufferAttribute:Ql,InstancedMesh:pr,IntType:Ua,InterleavedBuffer:mf,InterleavedBufferAttribute:Os,KeepStencilOp:Ji,LatheGeometry:Ya,Layers:Rc,LessCompare:Jh,LessDepth:Go,LessEqualCompare:Tc,LessEqualDepth:or,Light:Hc,Line:vf,LineBasicMaterial:qs,LineCurve:Ef,LineCurve3:Tf,LineSegments:Ys,LinearFilter:An,LinearMipmapLinearFilter:Pi,LinearMipmapNearestFilter:Uo,LinearSRGBColorSpace:cr,LinearToneMapping:zh,LinearTransfer:Ls,Loader:Ka,LoadingManager:Pf,Material:vi,MathUtils:ze,Matrix3:$t,Matrix4:pe,MaxEquation:bh,Mesh:ke,MeshBasicMaterial:Le,MeshDepthMaterial:Rf,MeshDistanceMaterial:Cf,MeshStandardMaterial:Yn,MinEquation:Sh,MirroredRepeatWrapping:Ds,MixOperation:Oh,MultiplyBlending:$l,MultiplyOperation:mc,NearestFilter:fn,NearestMipmapLinearFilter:vs,NearestMipmapNearestFilter:qh,NeutralToneMapping:Xh,NeverCompare:$h,NeverDepth:Ho,NoBlending:ti,NoColorSpace:ui,NoToneMapping:hi,NormalBlending:rr,NotEqualCompare:tf,NotEqualDepth:Yo,Object3D:Ee,ObjectSpaceNormalMap:Kh,OneFactor:Th,OneMinusConstantAlphaFactor:Fh,OneMinusConstantColorFactor:Ih,OneMinusDstAlphaFactor:Ch,OneMinusDstColorFactor:Dh,OneMinusSrcAlphaFactor:ko,OneMinusSrcColorFactor:wh,OrthographicCamera:Vc,PCFShadowMap:pc,PCFSoftShadowMap:vh,PMREMGenerator:nc,PerspectiveCamera:vn,Plane:wi,PlaneGeometry:Ln,Points:xf,PointsMaterial:Ic,PolyhedronGeometry:qa,QuadraticBezierCurve:Af,QuadraticBezierCurve3:kc,Quaternion:Un,RED_GREEN_RGTC2_Format:Sa,RED_RGTC1_Format:ya,REVISION:La,RGBADepthPacking:jh,RGBAFormat:wn,RGBAIntegerFormat:za,RGBA_ASTC_10x10_Format:pa,RGBA_ASTC_10x5_Format:ha,RGBA_ASTC_10x6_Format:fa,RGBA_ASTC_10x8_Format:da,RGBA_ASTC_12x10_Format:ma,RGBA_ASTC_12x12_Format:ga,RGBA_ASTC_4x4_Format:ia,RGBA_ASTC_5x4_Format:ra,RGBA_ASTC_5x5_Format:sa,RGBA_ASTC_6x5_Format:oa,RGBA_ASTC_6x6_Format:aa,RGBA_ASTC_8x5_Format:la,RGBA_ASTC_8x6_Format:ca,RGBA_ASTC_8x8_Format:ua,RGBA_BPTC_Format:_a,RGBA_ETC2_EAC_Format:na,RGBA_PVRTC_2BPPV1_Format:Qo,RGBA_PVRTC_4BPPV1_Format:Zo,RGBA_S3TC_DXT1_Format:Ss,RGBA_S3TC_DXT3_Format:bs,RGBA_S3TC_DXT5_Format:Es,RGBFormat:Sc,RGB_BPTC_SIGNED_Format:va,RGB_BPTC_UNSIGNED_Format:xa,RGB_ETC1_Format:ta,RGB_ETC2_Format:ea,RGB_PVRTC_2BPPV1_Format:Jo,RGB_PVRTC_4BPPV1_Format:$o,RGB_S3TC_DXT1_Format:Ms,RGFormat:bc,RGIntegerFormat:Ba,Ray:Ha,RedFormat:Fa,RedIntegerFormat:Oa,ReinhardToneMapping:kh,RenderTarget:af,RepeatWrapping:Ps,ReverseSubtractEquation:Mh,RingGeometry:js,SIGNED_RED_GREEN_RGTC2_Format:ba,SIGNED_RED_RGTC1_Format:Ma,SRGBColorSpace:an,SRGBTransfer:_e,Scene:pf,ShaderChunk:Qt,ShaderLib:On,ShaderMaterial:Dn,ShortType:vc,Source:ka,Sphere:ki,SphereGeometry:mr,SplineCurve:wf,Sprite:Uc,SpriteMaterial:Va,SrcAlphaFactor:zo,SrcAlphaSaturateFactor:Lh,SrcColorFactor:Ah,StaticDrawUsage:Ea,SubtractEquation:yh,SubtractiveBlending:Kl,TangentSpaceNormalMap:Ec,Texture:He,TextureLoader:Uf,TorusGeometry:Fi,Triangle:xn,TubeGeometry:ja,UVMapping:gc,Uint16BufferAttribute:Cc,Uint32BufferAttribute:Pc,UniformsLib:ft,UniformsUtils:hf,UnsignedByteType:qn,UnsignedInt101111Type:yc,UnsignedInt248Type:Wr,UnsignedInt5999Type:xc,UnsignedIntType:Ii,UnsignedShort4444Type:Ia,UnsignedShort5551Type:Na,UnsignedShortType:Gr,VSMShadowMap:$n,Vector2:yt,Vector3:L,Vector4:De,WebGLCoordinateSystem:Gn,WebGLCubeRenderTarget:df,WebGLRenderTarget:Ni,WebGLRenderer:Vf,WebGLUtils:Hf,WebGPUCoordinateSystem:Us,WebXRController:Io,ZeroFactor:Eh,createCanvasElement:sf},Symbol.toStringTag,{value:"Module"})),lt=(...i)=>new L(...i),Oo=1495978707e-1,Re=946073e7,Bs=299792.458,tn=44e5,Wc=i=>tn*i**.43,Ke=[],ct={},wa=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let Ks=0;function me(i,t,e,n,r,s,o=3.05){const a={id:i,name:t,kind:e,r:n,p:r,info:s,section:Ks,view:o,delta:lt()};return Ke.push(a),ct[i]=a,r}me("station","天宫空间站","空间站",.022,lt(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const Gf=me("earth","地球","行星",6371,lt(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");me("moon","月球","卫星",1737,Gf.clone().add(lt(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");Ks++;const Wf=me("sun","太阳","恒星",696340,Gf.clone().add(lt(-.48,0,-1).setLength(tn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function yn(i,t,e=0){return lt(Math.cos(t),e,Math.sin(t)).setLength(Wc(i)).add(Wf)}me("mercury","水星","行星",2440,yn(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");me("venus","金星","行星",6052,yn(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");me("mars","火星","行星",3390,yn(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");me("belt","小行星带","岩石群",.6,yn(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const Ja=me("jupiter","木星","行星",69911,yn(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),q_=me("saturn","土星","行星",58232,yn(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);me("uranus","天王星","行星",25362,yn(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");me("neptune","海王星","行星",24622,yn(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");Ks++;function $s(i,t,e,n,r,s,o,a){me(i,t,"卫星",e,lt(s,o,1).setLength(r).add(n),a)}$s("io","木卫一",1822,Ja,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");$s("europa","木卫二",1561,Ja,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");$s("ganymede","木卫三",2634,Ja,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");$s("callisto","木卫四",2410,Ja,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");$s("titan","土卫六",2575,q_,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");me("ceres","谷神星","矮行星",470,yn(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");me("pluto","冥王星","矮行星",1188,yn(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");me("haumea","妊神星","矮行星",800,yn(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");me("makemake","鸟神星","矮行星",715,yn(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");me("eris","阋神星","矮行星",1163,yn(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");Ks++;me("voyager","旅行者 1 号","探测器",.003,lt(.31,.52,-1).setLength(Bs*86400).add(Wf),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const Xf=me("tris","三体星","行星",8440,lt(-.53,.13,-1).setLength(4.37*Re),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");me("tri","智子实验场","科幻场景",.012,Xf.clone().add(lt(0,8480,0)),"在三体星极地上空，观测者用虹彩鳍膜交流。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[i,t,e,n,r,s]of[["alpha","南门二 A",85e4,-.55,.29,-1],["beta","南门二 B",6e5,.47,.3,-1],["proxima","比邻星",107e3,.17,.42,-1]])me(i,t,"恒星",e,lt(n,r,s).multiplyScalar(e*17).add(Xf),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");me("sirius","天狼星","恒星",119e4,lt(.82,.47,-1).setLength(8.6*Re),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");me("vega","织女星","恒星",164e4,lt(-.19,.38,1).setLength(25*Re),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");Ks++;const qf=lt(-26e3*Re,0,0);me("milky","银河系","棒旋星系",5e4*Re,qf,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);me("hole","人马座 A*","超大质量黑洞",127e5,qf,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",7);me("m31","仙女座星系","M31",105e3*Re,lt(.52,-.23,-1).setLength(25e5*Re),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");me("heic0506a","涡状星系","M51",38e3*Re,lt(-.34,.26,-1).setLength(23e6*Re),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");me("opo0328a","草帽星系","M104",25e3*Re,lt(.87,.12,.44).setLength(29e6*Re),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");me("heic0602a","风车星系","M101",85e3*Re,lt(-.67,-.32,.98).setLength(21e6*Re),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");function Rn(i){for(const[t,e]of[[Re*1e6,"百万光年"],[Re,"光年"],[Bs*86400,"光日"],[Oo,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(i>=t*.99999||t===.001)return(i/t).toLocaleString("en-US",{maximumFractionDigits:i/t<10?2:1})+" "+e}const Xn={rate:1,time:0},Yf=[0,.25,1,4,12,36],Za=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],zl=lt(0,1,0),jf=[];function Qa(i,t,e){for(const[n,r]of i.entries()){const s=ct[r],o=ct[t].p,a=s.p.clone().sub(o);s.orbit={center:o,offset:a,angle:0,omega:2*Math.PI/e[n]},jf.push(s)}}Qa(Za,"sun",[45,67,98,130,178,242,311,402]);Qa(["station","moon"],"earth",[1/0,32]);Qa(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);Qa(["titan"],"saturn",[65]);const Xc=["alpha","beta","proxima"].map(i=>ct[i]),Ra=Xc.reduce((i,t)=>i.add(t.p),lt()).divideScalar(3),Y_=ct.tris.p.clone().sub(Ra),j_=ct.tri.p.clone().sub(ct.tris.p),K_=Xc.map(i=>i.p.clone().sub(Ra));function $_(i){const t=Xn.time+=i*Xn.rate;for(const e of jf){const n=e.orbit;n.angle=t*n.omega,e.p.copy(n.offset).applyAxisAngle(zl,n.angle).add(n.center)}for(const[e,n]of Xc.entries())n.p.copy(K_[e]).applyAxisAngle(zl,t*.022).add(Ra);ct.tris.p.copy(Y_).multiplyScalar(.93+.07*Math.cos(t*.05)).applyAxisAngle(zl,t*.008).add(Ra),ct.tri.p.copy(ct.tris.p).add(j_)}const gr={activeSun:["太阳活动","sun",()=>lt(0,0,ct.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>lt(0,0,ct.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>lt(0,0,ct.earth.r*1.36)],aurora:["极地极光","earth",()=>lt(0,0,ct.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>lt(0,0,.003)],system:["俯瞰太阳系","sun",()=>lt(0,7.5,3.6).multiplyScalar(tn)],earthMoon:["地月公转","earth",()=>lt(0,89500,24e3)],rings:["穿入土星环","saturn",()=>lt(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*ct.saturn.r).applyAxisAngle(lt(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>lt(-.21,.046,.085).multiplyScalar(ct.heic0506a.r)],outside:["从轨道看","tris"],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],home:["返回舱外","station"]};for(const i of["sun","earth","moon","saturn","jupiter","tris"])gr[i]=["近看"+ct[i].name,i,()=>lt(0,0,ct[i].r*1.055)];function rc(i){const t=(r,s,o)=>{const a=Math.max(0,Math.min(1,(r-s)/(o-s)));return 1-a*a*(3-2*a)};if(i===ct.earth||i===ct.moon){const r=i===ct.earth,s=r?ct.moon:ct.earth;return 1-(r?.922:.72)*t(s.d,s.r*3.2,s.r*3.2+12500)}if(i!==ct.sun)return 1;let e=0,n=1;for(const r of Za){const s=ct[r],o=t(s.d,Math.max(76e3,s.r*6),Math.max(76e4,s.r*18));o>e&&(e=o,n=Math.min(1,.015*Math.sqrt(tn/i.d)*i.d/i.r))}return 1-(1-n)*e}function J_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,u=new Ae;let c=0;for(let d=0;d<i.length;++d){const l=i[d];let f=0;if(e!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in l.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(l.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in l.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(l.morphAttributes[h])}if(t){let h;if(e)h=l.index.count;else if(l.attributes.position!==void 0)h=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;u.addGroup(c,h,d),c+=h}}if(e){let d=0;const l=[];for(let f=0;f<i.length;++f){const h=i[f].index;for(let g=0;g<h.count;++g)l.push(h.getX(g)+d);d+=i[f].attributes.position.count}u.setIndex(l)}for(const d in s){const l=ih(s[d]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;u.setAttribute(d,l)}for(const d in o){const l=o[d][0].length;if(l===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[d]=[];for(let f=0;f<l;++f){const h=[];for(let _=0;_<o[d].length;++_)h.push(o[d][_][f]);const g=ih(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;u.morphAttributes[d].push(g)}}return u}function ih(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){const d=i[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*e}const o=new t(s),a=new ln(o,e,n);let u=0;for(let c=0;c<i.length;++c){const d=i[c];if(d.isInterleavedBufferAttribute){const l=u/e;for(let f=0,h=d.count;f<h;f++)for(let g=0;g<e;g++){const _=d.getComponent(f,g);a.setComponent(f+l,g,_)}}else o.set(d.array,u);u+=d.count*e}return r!==void 0&&(a.gpuType=r),a}function Z_(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let o=0;const a=Object.keys(i.attributes),u={},c={},d=[],l=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let y=0,M=a.length;y<M;y++){const x=a[y],T=i.attributes[x];u[x]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);const E=i.morphAttributes[x];E&&(c[x]||(c[x]=[]),E.forEach((w,C)=>{const v=new w.array.constructor(w.count*w.itemSize);c[x][C]=new w.constructor(v,w.itemSize,w.normalized)}))}const h=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=h*_;for(let y=0;y<s;y++){const M=n?n.getX(y):y;let x="";for(let T=0,E=a.length;T<E;T++){const w=a[T],C=i.getAttribute(w),v=C.itemSize;for(let S=0;S<v;S++)x+=`${~~(C[l[S]](M)*_+m)},`}if(x in e)d.push(e[x]);else{for(let T=0,E=a.length;T<E;T++){const w=a[T],C=i.getAttribute(w),v=i.morphAttributes[w],S=C.itemSize,P=u[w],I=c[w];for(let U=0;U<S;U++){const B=l[U],k=f[U];if(P[k](o,C[B](M)),v)for(let V=0,Y=v.length;V<Y;V++)I[V][k](o,v[V][B](M))}}e[x]=o,d.push(o),o++}}const p=i.clone();for(const y in i.attributes){const M=u[y];if(p.setAttribute(y,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),y in c)for(let x=0;x<c[y].length;x++){const T=c[y][x];p.morphAttributes[y][x]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(d),p}const ds=new L;function En(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),u=Math.PI/4;ds.copy(t),ds[n]=0,ds.normalize();const c=.5*o/(o+a),d=1-ds.angleTo(i)/u;return Math.sign(ds[e])===1?d*c:a/(o+a)+c+c*(1-d)}class qc extends Hi{constructor(t=1,e=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const u=new L,c=new L,d=new L(t,e,n).divideScalar(2).subScalar(s),l=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,g=l.length/6,_=new L,m=.5/o;for(let p=0,y=0;p<l.length;p+=3,y+=2)switch(u.fromArray(l,p),c.copy(u),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),l[p+0]=d.x*Math.sign(u.x)+c.x*s,l[p+1]=d.y*Math.sign(u.y)+c.y*s,l[p+2]=d.z*Math.sign(u.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),h[y+0]=En(_,c,"z","y",s,n),h[y+1]=1-En(_,c,"y","z",s,e);break;case 1:_.set(-1,0,0),h[y+0]=1-En(_,c,"z","y",s,n),h[y+1]=1-En(_,c,"y","z",s,e);break;case 2:_.set(0,1,0),h[y+0]=1-En(_,c,"x","z",s,t),h[y+1]=En(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),h[y+0]=1-En(_,c,"x","z",s,t),h[y+1]=1-En(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),h[y+0]=1-En(_,c,"x","y",s,t),h[y+1]=1-En(_,c,"y","x",s,e);break;case 5:_.set(0,0,-1),h[y+0]=En(_,c,"x","y",s,t),h[y+1]=1-En(_,c,"y","x",s,e);break}}static fromJSON(t){return new qc(t.width,t.height,t.depth,t.segments,t.radius)}}const te=15001320,jt=9543342,Ce=1516082,je=13144133,er=14495780;function gi(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const r=new yf(n);return r.colorSpace=an,r.anisotropy=4,r}const hr=i=>new Le({color:i});function fr(){const i=new Map,t=new en;function e(c,d,l,f,h,g=0,_=0,m=0){const p=c.index?c.toNonIndexed():c;p.rotateX(g).rotateY(_).rotateZ(m).translate(l,f,h),i.has(d)||i.set(d,[]),i.get(d).push(p)}const n=(c,d,l,f,...h)=>e(new Hi(d,l,f),c,...h),r=(c,d,l,f,h,...g)=>e(new qc(d,l,f,2,h),c,...g),s=(c,d,l,...f)=>e(new Wn(d,d,l,24),c,...f),o=(c,d,l,f,...h)=>e(new mr(1,24,16).scale(d,l,f),c,...h);function a(c,d,l,f){const h=lt(...l),g=lt(...f),_=g.clone().sub(h),m=new Wn(d,d,_.length(),8);m.applyQuaternion(new Un().setFromUnitVectors(lt(0,1),_.normalize())),e(m,c,...h.lerp(g,.5))}function u(){for(const[c,d]of i){const l=c.isMaterial?c:new Yn({color:c,roughness:c===je?.31:.59,metalness:c===je?.45:.16});t.add(new ke(J_(d),l))}return t}return{put:e,box:n,pad:r,cyl:s,ball:o,rod:a,end:u}}const Ne=Math.PI/2;function Yc(i,t,e,n){i.fillStyle="#eb2119",i.fillRect(t,e,n,n*2/3),i.fillStyle="#ffdf41";for(const[r,s,o]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){i.beginPath();for(let a=0;a<10;a++){let u=a*Math.PI/5-Ne,c=n*o*(a%2?.42:1);i.lineTo(t+r*n+Math.cos(u)*c,e+s*n+Math.sin(u)*c)}i.fill()}}function Q_(){const{box:i,cyl:t,ball:e,rod:n,put:r,end:s}=fr(),o=new Yn({map:gi(256,512,l=>{l.fillStyle="#8590b7",l.fillRect(0,0,256,512);for(let f=0;f<12;f++)for(let h=0;h<40;h++)l.fillStyle=["#243874","#263992","#1b2861","#304783"][(f*17+h*3)%4],l.fillRect(f*21+2,h*12.7+2,20.4,11.8);l.fillStyle="#c7b68c";for(let f=1;f<5;f++)l.fillRect(0,f*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),a=new Le({map:gi(512,128,l=>{l.fillStyle="#e5e5e4",l.fillRect(0,0,512,128),Yc(l,8,11,156),l.fillStyle="#161c35",l.font="bold 59px sans-serif",l.fillText("中国空间站",189,72),l.font="21px sans-serif",l.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),u=hr(6811647);function c(l,f,h,g=te){t(g,f,h,l,0,0,0,0,Ne);for(let _ of[-1,1])for(let m of[.07,.24,.46])t(m===.24?Ce:jt,f+.04,.085,l+_*(h/2-m),0,0,0,0,Ne);for(let _=0;_<12;_++){const m=_*Math.PI/6;i(jt,h,.035,.045,l,f*Math.cos(m),f*Math.sin(m),m)}}c(0,1.74,4);for(const l of[-1,1]){c(l*6.25,1.63,8),c(l*11.12,1.36,1.8,je),c(l*13.1,1.03,2.3),c(l*15.1,.65,1.7,Ce),t(Ce,.4,5,l*17,0,0,0,0,Ne);for(let f=0;f<7;f++)i(f%3?te:jt,.88,.14,1.52,l*(2.8+f),1.56,0),i(f%2?13817563:te,.94,1.1,.13,l*(2.7+f),.07,1.6),i(je,.07,.07,1.2,l*(3+f),1.9,.3),n(jt,.045,[l*(2.5+f),1.6,0],[l*(3+f),1.9,.3]);r(new Ln(3.8,.95),a,l*6.1,.12,1.7);for(const f of[-1,1]){const h=l*17.3;for(let g=0;g<3;g++){let _=f*(3.94+5.8*g);i(o,4.15,5.68,.07,h,_,0);for(const m of[-1,1])i(jt,.047,5.76,.095,h+m*2.08,_,0);i(je,4.2,.065,.1,h,_+f*2.87,0)}i(jt,.15,18,.15,h,f*9.7,-.12),i(je,.46,1.3,.55,h,f*.6,0),e(u,.095,.095,.095,h,f*18.47,.11)}t(jt,.23,2,l*9,2.2,0),e(te,.84,.22,.84,l*9,3.24,0,.61)}for(const[l,f,h,g]of[[-5.6,1.6,8,te],[-11,2.07,5.4,te],[-14.2,1.55,1.3,je],[-17,1.1,4,jt],[2.5,1,2,je],[4.4,1.26,2.3,te],[6.7,1.05,2.5,Ce],[8.4,.98,1,te]]){t(g,f,h,0,0,l,Ne);for(let _ of[-.47,-.39,.4,.47])t(jt,f+.07,.105,0,0,l+h*_,Ne)}for(const l of[-1,1]){for(const f of[-17,4.5])i(jt,7,.09,.12,l*3.8,0,f),i(o,4.6,1.77,.05,l*4.2,0,f,.5);for(let f=0;f<2;f++)i(o,4.3,.08,3.56,l*(4.6+f*4.46),0,-11);t(jt,.22,12,l*6,0,-11,0,0,Ne),n(te,.15,[0,1,-4],[l*3,3,-6]),n(te,.15,[l*3,3,-6],[l*7,2,-7])}const d=s();return d.rotation.set(.4,-.51,.3,"ZYX"),d}function tv(){const{pad:i,cyl:t,ball:e,rod:n,box:r,end:s}=fr(),o=hr(7928575),a=new Le({map:gi(192,128,u=>Yc(u,0,0,192))});i(te,.54,.64,.37,.14,0,.1,0),e(te,.26,.265,.265,0,.57,0),e(Ce,.255,.215,.24,0,.57,-.065),e(je,.249,.195,.24,0,.57,-.081),t(jt,.235,.07,0,.36,0),i(Ce,.54,.7,.28,.055,0,.07,.21),i(te,.495,.65,.26,.05,0,.08,.265),i(jt,.4,.27,.04,.015,0,.212,.399),r(a,.25,.16,.012,0,.225,.426);for(let u=0;u<5;u++)r(Ce,.29,.014,.012,0,-.055-u*.026,.401);for(const u of[-1,1]){e(te,.146,.155,.16,u*.29,.24,0),n(te,.115,[.31*u,.23,0],[.457*u,-.06,-.08]),n(er,.119,[.34*u,.17,-.017],[.36*u,.13,-.028]),e(jt,.111,.108,.11,.46*u,-.06,-.08),n(te,.104,[.46*u,-.06,-.08],[.59*u,-.15,-.305]),e(te,.09,.092,.145,u*.6,-.16,-.34),i(te,.24,.46,.25,.096,.148*u,-.336,0,0,0,u*.12),e(jt,.116,.12,.12,u*.18,-.534,.025),i(te,.212,.37,.21,.067,.2*u,-.67,.135,-.55,0,u*.1),t(er,.11,.045,u*.2,-.71,.16,-.55),i(te,.216,.19,.34,.045,u*.22,-.85,.17,-.5),i(Ce,.22,.05,.35,.015,u*.22,-.94,.202,-.5),t(jt,.077,.53,.302*u,.04,.25),t(Ce,.085,.125,.302*u,-.187,.25),t(o,.089,.03,.302*u,-.237,.25),r(o,.048,.022,.03,.173*u,-.164,.405);for(let c=0;c<5;c++)t(12830407,.125,.018,u*.149,-.32-c*.035,0)}return s()}function ev(i){const{put:t,box:e,cyl:n,rod:r,end:s}=fr(),o=11765828,a=2435129;for(let l=0;l<24;l++){const f=l*Math.PI/12,h=Math.cos(f),g=Math.sin(f),_=m=>[m*h,.82+.523*m*m*.205-.852*m*g,.852*m*m*.205+.523*m*g];r(jt,.009,_(.16),_(.9)),r(jt,.009,_(.9),_(1.84)),l%6===3&&r(jt,.025,_(1.8),[0,1.69,1.53]),e(l%3?o:a,.216,.39,.076,.93*h,.038,.93*g,0,Ne-f);for(let m=0;m<3;m++)e(jt,.17,.015,.02,.975*h,.22-m*.06,.975*g,0,Ne-f);n(jt,.006,.01,.224*h,.05+.224*g,1.119,Ne)}t(new Fi(1.84,.026,8,88),jt,0,1.183,.592,1.02-Ne);for(let l=0;l<4;l++)n(l%2?je:a,.094-l*.01,.085,0,1.747+l*.046,1.624+l*.073,1.02);for(let l of[-1,1]){for(let f=0;f<3;f++){const h=(g,_)=>[l*(.83+g*.21),.19*Math.sin(_*2.094),.19*Math.cos(_*2.094)];for(let g=0;g<11;g++)r(jt,.012,h(g,f),h(g+1,f)),r(o,.011,h(g,f),h(g+1,f+1));e(a,.24,.23,.31,l*3.54,.27-f*.195,.24),n(jt,.09,.17,l*3.54,.27-f*.195,.45,Ne),n(397353,.073,.018,l*3.54,.27-f*.195,.54,Ne)}for(let f=0;f<9;f++)e(f%2?jt:o,.14,.022,.012,l*.345,-.155+f*.048,1.077);for(let f=0;f<4;f++)r(f%2?jt:je,.007,[l*.46,.19-f*.027,1.02],[l*.675,-.26,.78])}for(let l=0;l<3;l++){const f=-2.98-l*.49;n(a,.189,.46,f,0,0,0,0,Ne);for(let h=0;h<10;h++)e(jt,.442,.025,.55,f,0,0,h*.314)}for(let l=0;l<32;l++){const f=(h,g)=>[-.7-h*.262,.23+h*.127+g*.074,-h*.0625];r(jt,.009,f(l,1),f(l+1,1)),r(jt,.007,f(l,l%2),f(l+1,1-l%2))}const u=[];for(let l=0;l<24;l++)u.push(new yt(l*.08,(l*.08)**2*.205));t(new Ya(u,72),new Yn({color:te,side:Be}),0,.82,0,1.02),n(Ce,.92,.67,0,.05,0),n(je,.96,.12,0,.36,0),n(je,.96,.08,0,-.28,0),e(Ce,.93,.55,.52,0,.04,.805),n(je,.232,.07,0,.05,1.08,Ne);const c=new Wa(.214,64),d=c.attributes.uv;for(let l=0;l<d.count;l++)d.setXY(l,.238+(d.getX(l)-.5)*.456,.51+(d.getY(l)-.5)*.807);t(c,new Le({map:i}),0,.05,1.119);for(let l of[-1,1]){r(te,.032,[l*1.4,1.13,.54],[0,1.69,1.53]),r(jt,.016,[l*.53,-.19,0],[l*4,-3.55,.5]);for(let f=0;f<3;f++)r(jt,.018,[l*.8,.21*Math.cos(f*2),.19*Math.sin(f*2)],[l*3.14,0,0]);for(let f=0;f<12;f++)r(jt,.013,[l*(.92+.18*f),-.13,0],[l*(1.13+.18*f),.13,0])}n(je,.115,.26,0,1.69,1.53,1.02);for(let l=0;l<15;l++)n(Ce,.21,.079,-2.73-.098*l,0,0,0,0,Ne);for(let l=0;l<3;l++)e(je,.31,.25,.56,2.82+l*.32,0,0);return r(jt,.025,[-.7,.23,0],[-9.1,4.3,-2]),s()}function nv(){const{box:i,pad:t,cyl:e,ball:n,rod:r,end:s}=fr(),o=hr(5369087);t(te,.46,.54,.31,.1,0,-.455,.1),t(Ce,.39,.2,.145,.04,0,-.36,-.075),t(jt,.36,.165,.135,.023,0,-.36,-.097),t(Ce,.228,.15,.092,.019,0,-.335,-.14);for(let E=0;E<6;E++)i(o,.021,.006,.034,(E-2.5)*.031,-.257,-.15);for(const E of[-1,1]){e(Ce,.029,.038,E*.154,-.275,-.118),e(E===1?er:o,.025,.012,E*.154,-.252,-.118),n(te,.115,.12,.12,E*.235,-.275,.049),r(te,.105,[E*.111,-.625,.06],[E*.174,-1.014,-.163]);for(let w=0;w<6;w++)e(w===4?er:jt,.109,.015,E*(.14+w*.005),-.82-w*.03,-.045-w*.016,.52);n(Ce,.1,.123,.118,E*.175,-1.022,-.17),t(te,.215,.17,.162,.047,E*.174,-1.02,-.222,.24),r(te,.097,[E*.176,-1.06,-.163],[E*.21,-1.38,-.46]),e(er,.1,.044,E*.202,-1.31,-.399,.74),t(te,.218,.204,.348,.063,E*.216,-1.445,-.525,.34),t(Ce,.227,.057,.354,.018,E*.216,-1.547,-.542,.34);for(let w=0;w<4;w++)i(jt,.14,.014,.014,E*.216,-1.324-w*.008,-.54-w*.023)}const a=s(),u=new Wn(1,1,1,16),c=new pr(u,new Yn({roughness:.7}),12);c.frustumCulled=!1,c.instanceMatrix.setUsage(Xs),a.add(c);const d=[-1,1].map(E=>{const{pad:w,ball:C,end:v}=fr();w(te,.104,.083,.12,.037,0,0,0),w(Ce,.082,.013,.064,.006,0,.043,0);for(let P=0;P<4;P++)C(te,.014,.028,.052,.023*(P-1.5),-.006,-.078+.007*Math.abs(P-1.5));C(te,.026,.026,.047,-E*.05,-.01,-.024,.2,E*.5);const S=v();return a.add(S),S}),l=new Ee,f=new Wt,h=lt(0,1),g=lt(),_=lt(),m=lt(),p=lt(),y=lt();let M=0;function x(E,w,C,v){l.position.lerpVectors(E,w,.5),l.quaternion.setFromUnitVectors(h,g.subVectors(w,E).normalize()),l.scale.set(C,E.distanceTo(w)+.012,C),l.updateMatrix(),c.setMatrixAt(M,l.matrix),c.setColorAt(M++,f.setHex(v))}a.userData.pose=(E,w,C,v)=>{a.position.copy(E),Math.hypot(w.x,w.z)>.15&&(a.rotation.y=Math.atan2(-w.x,-w.z));const S=ze.smoothstep(-w.y,.32,.99),P=.155+.25*S;a.position.x+=P*Math.sin(a.rotation.y),a.position.z+=P*Math.cos(a.rotation.y),a.rotation.x=.085+v*.045,a.rotation.order="YXZ",a.updateMatrixWorld(!0),M=0;for(let I=0;I<2;I++){const U=I===0?-1:1,B=C?.children[I];p.set(U*.235,-.27,.048),d[I].visible=!B?.visible,B?.visible?(_.copy(B.userData.wrist),a.worldToLocal(B.localToWorld(_))):(_.set((.42+.135*S)*U,-.6+v*.028,-.28+.125*S),d[I].position.copy(_),d[I].position.z-=.04,d[I].rotation.set(-.18,U*.32,U*-.46)),m.lerpVectors(p,_,.51);const k=Math.sqrt(Math.max(0,.31**2-.25*p.distanceToSquared(_)));m.y-=k*.88,m.x+=k*.46*U,x(p,m,.083,te),x(p,y.lerpVectors(p,m,.3),.085,jt),x(y.lerpVectors(p,m,.35),T.lerpVectors(p,m,.43),.086,er),x(m,_,.069,te),x(y.lerpVectors(m,_,.79),_,.075,Ce),x(y.lerpVectors(m,_,.82),T.lerpVectors(m,_,.88),.076,er)}c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0};const T=lt();return a}function iv(){const{box:i,put:t,rod:e,cyl:n,pad:r,end:s}=fr(),o=2118806,a=hr(14875391),u=hr(3931608),c=new Le({map:gi(512,320,l=>{l.fillStyle="#062241",l.fillRect(0,0,512,320),l.fillStyle="#1484c1",l.fillRect(0,0,512,52),l.fillStyle="white",l.font="bold 27px sans-serif",l.fillText("天和  /  TIANGONG    ·    01",18,36);for(let f=0;f<6;f++){l.fillStyle=f%2?"#17456a":"#123657",l.fillRect(10,66+40*f,490,36),l.fillStyle="#62ffe3",l.font="23px monospace",l.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][f],24,92+40*f);for(let h=0;h<60;h++)l.fillRect(251+3.8*h,82+40*f+9*Math.sin(.26*h+f),3,3)}})}),d=new Le({map:gi(512,100,l=>{l.fillStyle="#132d54",l.fillRect(0,0,512,100),Yc(l,15,12,110),l.fillStyle="white",l.font="bold 42px sans-serif",l.fillText("天和   TIANHE",160,65)})});for(let l of[-1,1]){i(te,.08,3.28,18,l*1.74,0,-3),i(te,3.46,.08,18,0,l*1.61,-3);for(const f of[-1,1])i(jt,.52,.54,18,l*1.49,f*1.37,-3,0,0,Math.PI/4),i(f>0?a:o,.14,.06,18,l*1.12,f*1.394,-3,0,0,-l*f*.6),e(o,.023,[l*1.19,f*1.11,6],[l*1.19,f*1.11,-12]);for(let f=0;f<10;f++){const h=5-f*1.69;for(let g=0;g<3;g++){const _=(g-1)*.76;i(f%3?te:14213607,.14,.727,1.61,l*1.59,_,h),i(g===1?o:jt,.04,.045,1.61,l*1.5,_+.303,h),i(Ce,.024,.22,.4,l*1.495,_+.1,h-.42);for(let m=0;m<5;m++)i(m===3?u:je,.03,.049,.035,l*1.469,_+.12,h-.55+m*.062);for(const m of[-1,1])i(o,.06,.22,.04,l*1.46,_-.08,h+.45+m*.13);i(o,.05,.035,.27,l*1.43,_-.18,h+.45)}i(13095897,2.16,.07,1.61,0,l*1.535,h);for(let g=0;g<6;g++)i(jt,.012,.015,1.56,(g-2.5)*.33,l*1.49,h);if(f%3===1){r(13945787,.46,.59,.84,.068,l*1.28,-.64,h);for(const g of[-1,1])i(te,.48,.6,.045,l*1.28,-.64,h+.22*g)}if(f%3===2){i(Ce,.58,.39,.04,l*1.17,.04,h,0,-l*.82),t(new Ln(.54,.35),c,l*1.15,.04,h+.022,0,-l*.82),i(jt,.59,.03,.34,l*1.04,-.19,h+.126,0,-l*.82);for(let g=0;g<5;g++)i(Ce,.5,.012,.032,l*(1.067-g*.028),-.168,h+.1+g*.027,0,-l*.82)}for(let g=0;g<2;g++)e(g?o:je,.011,[l*1.27,1.04,h+.8],[l*1.42,.62+g*.08,h-.5])}}for(const l of[5.68,-3.2,-11.6]){for(const f of[-1,1])i(te,.64,3.2,.18,f*1.41,0,l),i(te,2.42,.57,.18,0,f*1.37,l);for(let f=0;f<4;f++)t(new Fi(1.05+f*.075,.061,8,56),[o,te,jt,te][f],0,0,l);for(let f=0;f<12;f++)n(Ce,.034,.12,1.136*Math.cos(f*.524),1.136*Math.sin(f*.524),l+.055,Ne);t(new Ln(1.13,.219),d,0,1.285,l+.16)}return n(jt,1.7,.08,0,0,-11.81,Ne),n(o,.7,.09,0,0,-11.7,Ne),n(Ce,.6,.1,0,0,-11.64,Ne),s()}function rv(i,t){const{put:e,ball:n,end:r}=fr(),s={value:0},o={value:0},a=new Yn({color:2376292,metalness:.53,roughness:.29,side:Be}),u=new Yn({color:11389146,metalness:.49,roughness:.26,side:Be}),c=hr(i),d=hr(16766611),l=new Le({color:i,transparent:!0,opacity:.5,depthWrite:!1,side:Be});for(const p of[a,u,c,d,l])p.onBeforeCompile=y=>{y.uniforms.phase=s,y.uniforms.flare=o,y.vertexShader=`uniform float phase; uniform float flare; varying vec3 organ; varying float fres;
`+y.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float tip=1.-smoothstep(.0,.245,position.y);
        float outer=smoothstep(.048,.18,length(position.xz));
        float ripple=phase*1.7+position.y*24.+position.x*18.;
        transformed.x+=.036*tip*sin(ripple)+position.x*.07*sin(phase*2.4);
        transformed.z+=.021*tip*cos(ripple)+outer*.019*cos(phase+position.x*27.);
        transformed.y+=outer*(.017*sin(ripple)+.041*flare);
        organ=position;
        fres=abs(dot(normalize(normalMatrix*normal),normalize((modelViewMatrix*vec4(transformed,1.)).xyz)));
      `),y.fragmentShader=`uniform float phase;uniform float flare; varying vec3 organ; varying float fres;
`+y.fragmentShader.replace("#include <opaque_fragment>",`
        float band=phase*3.-organ.y*49.+organ.x*15.;
        vec3 spectrum=.5+.5*cos(vec3(.2,2.5,4.4)+band*.65+fres*4.);
        float flash=pow(.5+.5*cos(band),6.);
        outgoingLight+=spectrum*(.12+.46*pow(1.-fres,2.)+.22*flash);
        outgoingLight+=vec3(.07,.52,.44)*flare*flash;
        ${p===l?"diffuseColor.a=.19+.34*(1.-fres)+.18*flash;":""}
        #include <opaque_fragment>
      `)},p.customProgramCacheKey=()=>p===l?"silk":"scales";function f(p,y,M,x=22){const T=new zc(p),E=new ja(T,x,y,6,!1),w=E.attributes.position,C=lt(),v=lt();for(let S=0;S<w.count;S++){const P=Math.floor(S/7)/x;T.getPointAt(P,C),w.setXYZ(S,...v.fromBufferAttribute(w,S).lerp(C,.82*P*P))}e(E,M,0,0,0)}function h(p,y,M=22){const x=new Ln(1,1,M,8),T=x.attributes.position;for(let E=0;E<T.count;E++)T.setXYZ(E,...p(E%(M+1)/M,Math.floor(E/(M+1))/8));x.computeVertexNormals(),e(x,y,0,0,0)}const g=Math.PI,_=(p,y)=>{const M=p*2*g,x=Math.cos(M*12),T=(.006+.12*Math.sin(y*g*.78)**.67)*(.93+.058*x);return lt(T*Math.cos(M),.4-.19*y+.015*x*y*y,T*.78*Math.sin(M))};h(_,a,84);for(let p=0;p<12;p++){const y=p/12;f(Array.from({length:12},(T,E)=>_(y,E/11).multiply(lt(1.016,1,1.016))),.0036,p%3?c:u);const M=y*2*g,x=Array.from({length:11},(T,E)=>{const w=E*.1,C=.085+.018*Math.sin(w*6+p)+.047*w;return lt(C*Math.cos(M+w*1.1),.228-w*(.156+.05*Math.cos(p*4)),C*.78*Math.sin(M+w*1.1))});f(x,p%3?.006:.014,p%3?c:u),n(d,.004,.008,.004,...x[10])}for(const p of[-1,1]){for(let y=0;y<5+t;y++){const M=(x,T)=>{const E=(T-.5)*Math.sin(g*x)**.63,w=y*.36-.48+t*.043;return lt(p*(.046+x*(.104+.046*Math.sin(3.3*w))+E*.047),.269+.18*x*Math.cos(w*1.35)+.033*Math.sin(x*g)+E*.067,-.046-.16*x*Math.sin(w+.59)+.081*E+.017*Math.sin(3*g*x+y))};h(M,y%3?l:u);for(const x of[.12,.5,.9])f(Array.from({length:9},(T,E)=>M(E/8,x)),.0018,x===.5?d:c,14);n(c,.004,.007,.004,...M(1,.5))}for(let y=0;y<3;y++){const M=.033*y,x=[lt(.056*p,.244-M,.038),lt(.123*p,.221-M,.097),lt((.166-M)*p,.155+M,.16),lt(.132*p,.223+M,.217),lt((.095+M)*p,.26+M,.26)];f(x,.008-y*.001,u),f(x.map(T=>T.clone().add(lt(0,.005,0))),.002,c),n(d,.005,.008,.005,...x[4])}for(let y=0;y<3;y++){const M=.308-y*.027;n(u,.046-y*.009,.014,.013,p*.057,M,.071,0,p*.44,p*.36),n(c,.036-y*.009,.006,.011,p*.057,M,.08,0,p*.44,p*.36)}}n(a,.044,.062,.03,0,.306,.083),n(d,.027,.045,.023,0,.307,.099),n(a,.021,.036,.019,0,.307,.106),n(c,.005,.026,.01,0,.307,.121);const m=r();return m.userData.animate=(p,y)=>{s.value=p+t*2.08,o.value=y,m.position.y=-.48+.019*Math.sin(s.value*1.4)+y*.053,m.rotation.z=Math.sin(s.value*1.23)*.047,m.rotation.x=-.13*y},m}const Di=[["station","从天宫出舱，沿太阳翼寻找地球的蓝色边缘。"],["moon","越过月海，看看远处的蓝色地球。"],["sun","注意日面上的黑子，以及边缘升起的日珥。"],["sun","向下看八大行星的轨道，地球外面的小圆环是月球的轨道。","system"],["mars","赤道附近的深色裂谷横贯数千公里。"],["belt","穿过火星和木星之间的岩石群。"],["jupiter","云带之间的橙色漩涡就是大红斑。"],["saturn","寻找土星环中的暗线，它叫卡西尼环缝。"],["saturn","进入环面，近处的冰岩和远处的细粒以不同速度掠过。","rings"],["voyager","追上旅行者 1 号，与它并肩飞行。"],["voyager","靠近金唱片，看看人类为星际来客留下的说明。",!0],["tris","光网沿三体星的山脊延伸，轨道实验场就在极地上空。"],["tri","观测者用光信号同步磁环，开始展开质子。"],["milky","金色信标指向猎户臂上的太阳，银心就在前方。"],["hole","背面的吸积盘被引力弯折，出现在黑洞上方。"],["m31","离开银河系，穿过仙女座星系的蓝色星环。"],["heic0506a","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","进入旋臂，向身后看也能看到近处的星团。","arm"],["opo0328a","从侧面看，草帽星系有一条狭长的尘埃带。"],["station","穿过圆形舱门，看看天和核心舱的设备柜和工作台。","cabin"],["station","回到天宫。现在可以自由飞行，重新拜访喜欢的地方。"]];function Kf(i){return i>Re?Number((i/Re).toPrecision(3))+" 光年/s":i>Bs?Number((i/Bs).toPrecision(3)).toLocaleString("en-US")+" c":i<1?(i*1e3).toFixed(1)+" m/s":Rn(i)+"/s"}const ps=lt(),sv=new Un;function $f(i,t){return ps.copy(i).normalize().applyQuaternion(sv.copy(t).invert()),{angle:Math.atan2(ps.x,ps.y),behind:ps.z>0,aligned:ps.z<-.988}}function Jf(i){return i.route?i.route.p<.5?"加速":"减速":i.speed?"推进":"悬停"}function ov(i){const t=gi(1024,154,()=>{});t.generateMipmaps=!1,t.minFilter=An;const e=t.image.getContext("2d"),n=new en;i.add(n);const r={transparent:!0,depthTest:!1,depthWrite:!1},s=new ke(new Ln(1.12,.168),new Le({...r,map:t}));s.position.set(0,.59,-1.62),s.renderOrder=8090;const o=new ke(new Xa(.023,.07,4),new Le({...r,color:16761451}));o.renderOrder=8091,n.add(s,o);let a="",u=0;return function(d,l,f,h,g,_){if(n.visible=l.active&&!l.menu&&l.source!=="controller"&&(g>=0||!!f.route),!n.visible)return;n.position.copy(l.head),n.quaternion.copy(l.orientation);const{angle:m,behind:p,aligned:y}=$f(h.delta,l.orientation);if(o.visible=!y,o.rotation.z=-m,o.position.set(.53*Math.sin(m),.37*Math.cos(m),-1.35),d<u)return;u=d+.16;const M=(Math.round(Math.atan2(l.look.x,-l.look.z)*180/Math.PI)+360)%360,x=(g>=0?g+1+" / "+Di.length+"   ":"")+h.name+(p?" · 身后":"")+"    "+M+"°   "+(_?"暂停":Jf(f))+"  "+Kf(_?0:f.speed),T=g>=0&&!f.route?Di[g][1]:f.route?"距目标 "+Rn(h.d):l.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"右捏飞行  ·  左捏选取  ·  翻掌导航",E=x+T;E!==a&&(a=E,e.clearRect(0,0,1024,154),e.fillStyle="#031423ce",e.beginPath(),e.roundRect(0,0,1024,154,36),e.fill(),e.textAlign="center",e.fillStyle="#9fffe7",e.font="600 43px system-ui",e.fillText(x,512,59,958),e.fillStyle="#e6f3ff",e.font="38px system-ui",e.fillText(T,512,119,960),t.needsUpdate=!0)}}function av(i){const t=2*Math.min(i,1-i);return t<=0?0:.5*Math.exp(2-2/t)}const Hr=i=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(i.kind),lv=ct.voyager.p.clone().sub(ct.sun.p).setLength(17);class cv{anchor=ct.station;offset=lt(0,0,this.anchor.r*this.anchor.view);heading=lt(0,0,-1);speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}tick(t){ct.voyager.p.addScaledVector(lv,t),this.route||$_(t),this.locate()}locate(){let t=1/0;for(const e of Ke){e.delta.subVectors(e.p,this.anchor.p).sub(this.offset),e.d=e.delta.length();let n=Hr(e)?e.d-e.r:e.d;e.id==="milky"&&e.d<e.r*.75||n<t&&(t=n,this.nearest=e)}if(this.cabin=ct.station.d<.014&&Math.abs(ct.station.delta.x)<.0017&&Math.abs(ct.station.delta.y)<.0017&&ct.station.delta.z>-.006,this.nearest.section===4&&this.nearest!==ct.hole&&(t=Math.max(t,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,t*.26)*this.throttle,this.nearest===ct.saturn){const e=ct.saturn,n=Math.abs(e.delta.x*-.188+e.delta.y*.927+e.delta.z*.325)/e.r,r=Math.hypot(e.delta.x,e.delta.y,e.delta.z)/e.r;r>1.14&&r<2.39&&(this.stepSpeed*=.061+.939*ze.smoothstep(n,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(t,e=!1){const n=gr[e]?.[2]?.()??(e===!0?lt(0,5e-5,.00169):lt(0,0,t.r*t.view)),r=t.id==="moon"&&!e?t.orbit.angle:0;r&&n.applyAxisAngle(lt(0,1,0),r);const s=t.d,o=Math.max(s,n.length()),a=Math.min(o,Math.max(5e-4,this.nearest.d*.19)),u=Math.min(o*.4,Math.max(this.nearest.r,t.r)*1.5+o*.12),c=t.delta.clone().multiplyScalar(.5).add(lt(0,u,0)).addScaledVector(n,.5),d=(g,_)=>{const m=g.clone().normalize(),p=g.length();for(const y of Ke){if(!Hr(y))continue;const M=_?lt().subVectors(y.p,t.p).sub(n):y.delta.clone(),x=y.r*(y.id==="haumea"?1.4:1.002);if(M.addScaledVector(m,-ze.clamp(M.dot(m),0,p)).length()<x*.999999)return!1}return!0};for(let g=0;g<80&&!(d(c,!1)&&d(c.clone().sub(t.delta).sub(n),!0));g++){const _=1-2*(g*31%80)/80;c.setFromSphericalCoords(o*.88,Math.acos(_),g*2.4).addScaledVector(t.delta,.5).addScaledVector(n,.5)}const l=c.clone().sub(t.delta).sub(n),f=c.length()+l.length(),h=Math.log10(1+f/Math.min(a,n.length()));this.route={detail:e,yaw:r,target:t,end:n,mid:c,origin:this.anchor,from:this.offset.clone(),finalLeg:l,length:f,split:c.length()/(f||1),duration:ze.clamp(3.1+h*.36,3.1,10.5),p:0}}cruise(t){const e=this.route;e.p=Math.min(1,e.p+t/e.duration);const n=av(e.p),r=e.p<.5?n:1-n;r<e.split?(this.anchor=e.origin,this.offset.copy(e.from).addScaledVector(e.mid,r/e.split),this.heading.copy(e.mid).normalize()):(this.anchor=e.target,this.offset.copy(e.end).addScaledVector(e.finalLeg,(e.p>=.5?n:1-r)/(1-e.split||1)),this.heading.copy(e.finalLeg).normalize().negate());const s=2*Math.min(e.p,1-e.p);if(this.speed=s>0?4*n*e.length/(e.duration*s*s):0,this.locate(),e.p===1)return this.route=null,this.speed=0,e.target}move(t,e,n){if(t.lengthSq()===0){this.speed=0;return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const r=this.stepSpeed*(n?12:1)*Math.min(1,t.length()),s=t.normalize();this.heading.copy(s);let o=Math.min(r*e,Re*2e7);for(const a of Ke){if(!Hr(a))continue;const u=a.delta.dot(s);if(u<=0)continue;const c=a.r*(a.id==="hole"?1.18:a.id==="haumea"?1.4:1.002),d=a.delta.lengthSq()-u*u;d<c*c&&(o=Math.min(o,Math.max(0,u-Math.sqrt(c*c-d))))}this.offset.addScaledVector(s,o),this.cabin&&this.anchor===ct.station&&(this.offset.x=ze.clamp(this.offset.x,-.00108,.00108),this.offset.y=ze.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z)),this.speed=o/(e||1),this.locate()}}const uv=`
  mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  // Elliptical differential rotation. Advect the interior independently of
  // the rim so the source map does not wind into a singular spiral over time.
  vec2 vortex(vec2 q,vec2 center,vec2 axes,float speed){
    vec2 p=(q-center)/axes;
    float r=length(p);
    if(r>1.7)return q;
    float a=time*speed+1.6*sin(4.1*r-time*.59)+.21*sin(10.*r+time);
    return center+spin(a)*p*axes;
  }
  vec3 redStorm(vec2 q,vec3 base){
    vec2 center=vec2(.647,.358),axes=vec2(.022,.035);
    vec2 p=(q-center)/axes;
    float r=length(p);
    if(r<1.68){
      vec2 flow=vortex(q,center,axes,.49);
      float cloud=turbulence(vec3((flow-center)*230.,time*.14));
      vec3 scarlet=texture2D(day,flow+.0013*(cloud-.5)).rgb;
      float a=atan(p.y,p.x)-time*.42;
      float curl=sin(a*4.-r*27.+9.*cloud);
      float stream=smoothstep(.53,.89,r);
      scarlet=scarlet*(.66+.74*cloud+.19*curl)+vec3(.26,.117,.037)*pow(max(0.,curl),3.)*stream;
      scarlet+=vec3(.13,.027,.003)*(1.-smoothstep(.08,.4,r));
      base=mix(base,scarlet,1.-smoothstep(.84,1.49,r));
    }
    return base;
  }
  vec3 cyclone(vec3 lit,vec2 uv,vec2 center,float scale,float seed,float light){
    vec2 p=(uv-center)*vec2(1.9,1.)/scale;
    float d=length(p);
    if(d>1.35)return lit;
    float a=atan(p.y,p.x)-time*.36*sign(center.y-.5);
    vec2 flow=spin(a-5.1*sqrt(d))*vec2(d,0.);
    float cloudsFine=turbulence(vec3(flow*16.,seed+time*.075));
    float arms=.5+.5*sin(4.*a-19.*sqrt(d)+3.*cloudsFine);
    float wall=exp(-pow(abs(d-.155)*12.,2.));
    float cover=(1.-smoothstep(.25,1.27,d))*(.53+.51*arms+.65*(cloudsFine-.48))+wall*.62;
    float eye=smoothstep(.046,.124,d);
    vec3 white=vec3(.92,.97,1.)*(.44+.71*cloudsFine+.11*wall+.14*arms)*max(.21,light*1.45);
    lit=mix(lit,vec3(.009,.052,.124),1.-smoothstep(.07,.3,d));
    lit=mix(lit,white,eye*clamp(cover,0.,1.));
    // Separate short return strokes illuminate a localized cloud bank.
    float t=time*.54+seed;
    vec2 strike=.42*vec2(cos(floor(t)*2.4),sin(floor(t)*2.4));
    vec2 q=p-strike;
    float phase=fract(t);
    float flash=exp(-49.*phase)+.75*exp(-87.*abs(phase-.083))+.45*exp(-72.*abs(phase-.167));
    float bolt=abs(q.x+.057*sin(41.*q.y)+.026*sin(129.*q.y)+.017*sin(284.*q.y));
    lit+=vec3(.62,.75,1.)*flash*(exp(-12.*length(q))*2.3+exp(-190.*bolt)*(1.-smoothstep(.095,.24,abs(q.y)))*3.);
    return lit;
  }
`,hv={transparent:!0,depthWrite:!1,blending:Cs},fv=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function Zf(i,t){return new Dn({...hv,side:Be,forceSinglePass:!0,uniforms:{time:i},vertexShader:fv+t+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function dv(i,t){const e=Zf(t,`
    attribute vec3 polar;
    void main(){
      float a=polar.x,h=polar.y,k=polar.z;
      float tide=a*7.+time*.35;
      float lat=.305+.047*sin(tide)+.014*sin(22.*a-time*.42)+.006*cos(59.*a+time)+.024*abs(k);
      float wave=.5+.5*cos(13.*a-time*.42);
      float ray=.5+.5*sin(197.*a+3.*sin(18.*a)+time*1.3);
      float r=1.003+h*(.015+.041*wave+.009*ray);
      vec3 p=r*vec3(cos(a)*sin(lat),sign(k)*cos(lat),sin(a)*sin(lat));
      emission=mix(vec3(.027,1.,.57),vec3(.54,.19,1.),smoothstep(.23,.81,h));
      opacity=(.32+.5*ray+.29*wave)*pow(1.-h,1.75)*(.54+.42*sin(4.*a-time*.4));
    `),n=new Ae,r=[],s=[];for(const a of[-2,-1,1,2])for(let u=0;u<=800;u++){const c=r.length/3;for(let d=0;d<=3;d++){const l=c+d;u&&d&&s.push(l-5,l-4,l-1,l-1,l-4,l),r.push(u*Math.PI/400,d/3,a)}}n.setAttribute("position",new Jt(r,3)),n.setAttribute("polar",n.attributes.position),n.setIndex(s);const o=new ke(n,e);return o.frustumCulled=!1,i.add(o),o}function pv(i,t){const e=Zf(t,`
    void main(){
      float i=position.x,u=position.y,j=position.z;
      float t=time*(.095+.055*fract(i*.618))+i*.37;
      float age=fract(t);
      float life=smoothstep(.0,.24,age)*(1.-smoothstep(.58,1.,age));
      float a=i*2.4+floor(t)*1.754;
      float strength=.065+.223*fract(i*.37+floor(t)*.723);
      float loop=sin(3.14159*u);
      float phi=a+(u-.5)*(.075+.7*strength)+.016*sin(j*73.)+.032*loop*sin(age*5.+j);
      float height=.982+loop*(.026+strength*(.75+.38*j)*smoothstep(.0,.85,age))+.005*cos(u*27.+j*30.);
      float tilt=mod(i,3.)<.5?.31+.18*sin(i+floor(t)):1.38*sin(i*73.2+floor(t)*2.17);
      vec3 radial=vec3(cos(a)*cos(tilt),sin(a)*cos(tilt),sin(tilt));
      vec3 tangent=vec3(-sin(a),cos(a),0.);
      vec3 across=cross(radial,tangent);
      vec3 p=height*(cos(phi-a)*radial+sin(phi-a)*tangent)
            + across*(.018*sin(j*14.)+.075*loop*sin(a+age));
      float ejection=smoothstep(.43,.92,age)*loop*loop;
      p+=radial*ejection*(.035+.095*fract(j*7.96));
      emission=mix(vec3(1.,.09,.005),vec3(1.,.89,.28),pow(.5+.5*cos(u*9.-age*23.+j),5.));
      opacity=life*(.16+.42*j);
    `),n=[];for(let o=0;o<46;o++)for(let a=0;a<15;a++)for(let u=0;u<32;u++)n.push(o,u/32,a/15,o,(u+1)/32,a/15);const r=new Ae;r.setAttribute("position",new Jt(n,3));const s=new Ys(r,e);return s.frustumCulled=!1,i.add(s),s}function sc(i){const t={value:1};return i.traverse(e=>{const n=e.material;!n||!n.depthTest||(n.onBeforeCompile=r=>{r.uniforms.kmPerUnit=t,r.fragmentShader=`uniform float kmPerUnit;
`+r.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),t}const Bn=ze.smoothstep,kl=lt(),Jn=lt(),ms=new Ee,rh=new Wt;function jc(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const Hl=new Map;function mv(i,t){const e=i*13+t;if(Hl.has(e))return Hl.get(e);const n=new ur(1,i),r=n.attributes.position,s=lt(),o=jc(71+t),a=[];for(let d=0;d<12;d++)a.push([lt().setFromSphericalCoords(1,Math.acos(2*o()-1),o()*6.283),.08+o()*.32]);const u=[];for(let d=0;d<r.count;d++){s.fromBufferAttribute(r,d);const{x:l,y:f,z:h}=s;let g=1+.097*Math.sin(4*l+3*h+t)*Math.cos(2*f-1)+.067*Math.sin(6*f-5*h);g+=.028*Math.sin(12*l+4*h)*Math.cos(7*f+t)+.014*Math.cos(24*h+13*l);for(const[m,p]of a){const y=s.distanceTo(m)/p;y<1.28&&(g+=p*(.07*(1-Bn(Math.abs(y-1),0,.29))-.24*(1-Bn(y,.26,1))))}const _=Math.max(.26,.76+(g-1)*1.82+.08*Math.sin(22*f+10*h));u.push(_,_,_),r.setXYZ(d,...s.multiplyScalar(g))}n.setAttribute("color",new Jt(u,3)),n.deleteAttribute("normal");const c=Z_(n,1e-4);return c.computeVertexNormals(),Hl.set(e,c),c}function Qf(i,t,e,n){const r=[],s=new Yn({vertexColors:!0,roughness:e?.55:.94,metalness:e?.14:.04,bumpMap:n,bumpScale:e?.12:.18});for(const o of[3,10])for(let a=0;a<3;a++){const u=new pr(mv(o,a),s,o===3?t:56);u.frustumCulled=!1,u.instanceMatrix.setUsage(Xs),i.add(u),r.push(u)}return{clear(){for(const o of r)o.count=0},draw(o,a,u,c,d,l,f){const h=r[o%3+(d>l*.026?3:0)];if(h.count>=h.instanceMatrix.count)return;const g=o*.75487766%1;ms.position.set(a,u,c),ms.quaternion.copy(f),ms.scale.set(d*(.76+.36*g),d*(.55+.45*(o*.317%1)),d*.92),ms.updateMatrix(),h.setMatrixAt(h.count,ms.matrix),rh.setHex(e?[13753314,9149356,16771788,12506079][o%4]:[11835261,9538438,7628385,13678237][o%4]),h.setColorAt(h.count++,rh.multiplyScalar(.66+.38*g))},flush(){for(const o of r)(o.visible=o.count>0)&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}}}function td(i){return new Un().setFromEuler(new Pn(i()*6,i()*6,i()*6))}function gv(i,t,e,n){const r=jc(129),s=new en,o=[],a=[],u=[],c=Qf(s,590,!0,n);for(let l=0;l<41e3;l++){const f=r()*6.283,h=1.18+r()*1.12;if(h>1.93&&h<2.01||Math.sin(h*122)>.83&&r()<.8)continue;const g=lt(h*Math.cos(f),h*Math.sin(f),(r()+r()-1)*.055);o.push(...g),a.push(.94,.87,.75),l<19200&&u.push({p:g,size:.0014+.013*r()**6,q:td(r)})}const d=e(s,o,a,2.7);return i.add(s),()=>{Jn.copy(t.delta).multiplyScalar(-1/t.r).applyAxisAngle(kl.set(0,0,1),-.2).applyAxisAngle(kl.set(1,0,0),1.24);const l=Math.hypot(Jn.x,Jn.y),f=Math.hypot(Jn.z,Math.max(0,1.18-l,l-2.3)),h=1-Bn(f,.035,.45);if(s.visible=h>0,i.material.uniforms.strength.value=1-h*.98,!!s.visible){d.material.opacity=.84*h,s.rotation.z=Xn.time*.006,Jn.applyAxisAngle(kl.set(0,0,1),-s.rotation.z),c.clear();for(let g=0;g<u.length;g++){const{p:_,size:m,q:p}=u[g],y=_.distanceToSquared(Jn);if(y>.48||y>m*m*42e3)continue;const M=Math.sqrt(y),x=h*(1-Bn(M,.36,.69))*Bn(M/m,1.05,2.6);x>.01&&c.draw(g,_.x,_.y,_.z,m*x,M,p)}c.flush()}}}const oc=Wc(2.1),ed=Wc(3.28);function _v(i){const t=Math.hypot(i.x,i.z);return Math.hypot(i.y,Math.max(0,oc-t,t-ed))}function vv(i,t,e){const n=jc(837),r=[],s=[],o=new en;i.add(o);for(let h=0;h<16200;h++){const g=6.283*n(),_=(oc+n()*(ed-oc))/tn;r.push(Math.cos(g)*_,(n()+n()-1)*.103,Math.sin(g)*_),s.push(.83,.68,.53)}const a=t(o,r,s,2.85),u=sc(o),c=[];function d(h,g){const _=new en,m=[],p=Qf(_,240,!1,e);for(let M=0;M<520;M++){const x=lt(n()*2-1,n()*2-1,n()*2-1);m.push({p:x,q:td(n),r:.002+.039*n()**5})}i.add(_);const y=Math.min(1e3,1060/h);_.scale.setScalar(h*y),sc(_).value=1/y,c[g]={group:_,field:p,seeds:m,radius:h}}const l=[18e5,9e4,4200,210,11],f=h=>h-2*Math.floor((h+1)*.5);return(h,g)=>{const _=ct.sun,m=_.d/tn;if(o.visible=m<32,!o.visible){for(const M of c)M&&(M.group.visible=!1);return}const p=1260/Math.max(3,m);o.scale.setScalar(p),o.position.copy(_.delta).multiplyScalar(p/tn),u.value=tn/p;const y=_v(_.delta);a.material.opacity=(.14+.57*h+.66*(1-Bn(y,13e4,19e5)))*(1-Bn(m,17,32));for(let M=0;M<l.length;M++){const x=l[M],T=(1-Bn(y,1e5+x*.09,32e4+x*.47))*(1-Bn(g/x,.35,2.5))*(1-h);if(T<=0){c[M]&&(c[M].group.visible=!1);continue}c[M]||d(x,M);const{field:E,group:w,seeds:C}=c[M];w.visible=!0,Jn.copy(_.delta).divideScalar(x),E.clear();for(let v=0;v<C.length;v++){const{p:S,r:P,q:I}=C[v],U=f(Jn.x+S.x),B=f(Jn.y+S.y),k=f(Jn.z+S.z),V=U*U+B*B+k*k;if(V>1)continue;const Y=Math.sqrt(V),W=(1-Bn(Y,.63,1))*Bn(Y/P,1.2,3.6),st=M===l.length-1?1:.48;W>.02&&E.draw(v,U,B,k,P*W*T*st,Y,I)}E.flush()}}}const xv=new Uf,Vl=new Map,yv={"8k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},ac=new Map;function sh(i){for(const t of i||[])ac.get(t)?.()}function Hn(i){if(!Vl.has(i)){const t=yv[i],e="./maps/"+i,n=t?new He:xv.load(e);if(t){let r=!1,s=!1;const o=c=>{n.image&&n.dispose(),n.image=c,n.needsUpdate=!0},a=()=>{if(r=!0,!s)return;ac.delete(n);const c=new Image;c.fetchPriority="low",c.onload=()=>o(c),c.src=e};ac.set(n,a);const u=new Image;u.fetchPriority="high",u.onload=()=>{o(u),s=!0,r&&a()},u.onerror=()=>{s=!0,a()},u.src="./maps/preview/"+t+".webp"}n.colorSpace=an,n.wrapS=Ps,n.anisotropy=4,Vl.set(i,n)}return Vl.get(i)}const Tn=i=>Hn("2k_"+i+".jpg"),zs=new mr(1,112,72),Js=new Ln(2,2),Cn={transparent:!0,depthWrite:!1,blending:Cs},ks={value:0};function Oe(i,t,e){const n=new ke(t,e);return i.add(n),n}const Mv=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;
varying vec3 N,E;
void main(){
  vUv=uv;
  vec4 world=modelMatrix*vec4(position,1.);
  N=normalize(mat3(modelMatrix)*normal);
  E=cameraPosition-world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
  #include <logdepthbuf_vertex>
}`;function pi(i,t,e={}){return new Dn({uniforms:{time:ks,...i},vertexShader:Mv,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${t}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...e})}const nd=gi(256,256,i=>{const t=i.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([e,n])=>t.addColorStop(e,"rgba(255,255,255,"+n+")")),i.fillStyle=t,i.fillRect(0,0,256,256)});function Li(i,t,e,n=1){const r=new Uc(new Va({...Cn,map:nd,color:t,opacity:n}));return r.scale.setScalar(e),i.add(r),r}function tl(i=837){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Zn(i,t,e,n){const r=new Ae;r.setAttribute("position",new Jt(t,3)),r.setAttribute("color",new Jt(e,3));const s=new xf(r,new Ic({...Cn,vertexColors:!0,map:nd,size:n,sizeAttenuation:!1}));return i.add(s),s}function Sv(i){i.background=new Wt(132368);const t=new en;i.add(t);const e=Oe(t,zs,new Le({map:Tn("stars_milky_way"),side:$e,depthWrite:!1,color:11255803}));e.scale.setScalar(4900),e.rotation.set(.16,1.1,-.48),e.renderOrder=-100;const n=tl(),r=[],s=[];for(let o=0;o<17500;o++){r.push(...lt().setFromSphericalCoords(4250,Math.acos(2*n()-1),n()*6.283));let a=.15+Math.pow(n(),6)*1.8;s.push(a*(.55+n()*.55),a*.85,a*(.65+n()*.8))}Zn(t,r,s,3.25),Zn(t,r.slice(0,651),s.slice(0,651),7);for(const[o,a,u,c,d,l,f]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const h=Oe(t,Js,pi({pic:{value:Hn(o+".jpg")},opacity:{value:f}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,Cn));h.position.set(a,u,c).setLength(3e3),h.lookAt(0,0,0),h.scale.set(d*3e3,l*3e3,1),h.renderOrder=-4}return t.renderOrder=-100,t.traverse(o=>{o.material&&(o.material.transparent=!1,o.material.depthTest=!1,o.material.depthWrite=!1)}),t}const id=`
  float hash3(vec3 p){
    p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);
  }
  float rockNoise(vec3 p){
    vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    vec3 e=vec3(1,0,0);
    return mix(mix(mix(hash3(i),hash3(i+e),f.x),mix(hash3(i+e.yxy),hash3(i+e+e.yxy),f.x),f.y),
      mix(mix(hash3(i+e.yyx),hash3(i+e+e.yyx),f.x),mix(hash3(i+e.yzz+vec3(0,1,1)),hash3(i+1.),f.x),f.y),f.z);
  }
  float turbulence(vec3 q){
    return .52*rockNoise(q)+.27*rockNoise(2.37*q)+.14*rockNoise(5.2*q)+.07*rockNoise(q*15.);
  }
  float crater(vec2 p){
    p+=vec2(.27*sin(p.y*1.7),.34*sin(p.x*1.9));
    vec2 cell=floor(p),s=fract(p)-.5;
    float seed=hash3(vec3(cell,13));
    s+=vec2(seed-.5,hash3(vec3(cell,4))-.5)*.26;
    float d=length(s)/(.075+.226*seed);
    float rim=1.-smoothstep(.01,.21,abs(d-.91));
    return step(.32,hash3(vec3(cell,1)))*(rim*(.31-s.x*1.6)+(1.-smoothstep(.50,.96,d))*(-.29+2.8*s.x));
  }
`;function bv(i){const t=[];for(const o of Za){const a=ct[o].orbit,u=Math.hypot(a.offset.x,a.offset.z)/tn;for(let c=0;c<192;c++)for(const d of[c,c+1]){const l=d*Math.PI/96;t.push(u*Math.cos(l),a.offset.y/tn,u*Math.sin(l))}}const e=new Ae;e.setAttribute("position",new Jt(t,3));const n=new Ys(e,new qs({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));i.add(n);const r=new js(.991,1.01,128),s=new ke(r,new Le({side:Be,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return s.rotation.x=-Math.PI/2,i.add(s),s}function Ev(i,t,e){const{id:n}=t,r=n==="earth",s={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let o;n==="tris"?o=Tn("mercury"):n==="jupiter"?o=Hn("jupiter-opal.jpg"):r?o=e?Tn("earth_daymap"):Hn("8k_earth_daymap.jpg"):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(n)?o=Hn(n+".webp"):o=Tn({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[n]||n);const a=pi({polarNight:{value:!1},nearby:{value:0},moon:{value:n==="moon"},tris:{value:n==="tris"},day:{value:o},night:{value:r?Tn("earth_nightmap"):null},clouds:{value:r?e?Tn("earth_clouds"):Hn("clouds.webp"):null},tint:{value:new Wt(s[n]||16777215)},earth:{value:r},saturn:{value:n==="saturn"},jupiter:{value:n==="jupiter"}},`
    ${id}
    uniform bool moon,tris; uniform float nearby;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${uv}
    uniform vec3 tint;
    void paintSurface(){
      vec3 n=normalize(N),eye=normalize(E);
      vec3 light=normalize(vec3(-.83,.6,polarNight?-.71:.52));
      float sun=dot(n,light);
      float fresnel=1.-max(0.,dot(n,eye));
      vec2 uv=vUv;

      if(jupiter){
        uv.y=clamp(.5+(uv.y-.5)*1.116,.005,.995);
        vec2 p=(uv-vec2(.647,.358))/vec2(.022,.035);
        float drift=.0034*sin(time*.73+uv.y*95.)+.0016*sin(uv.y*210.-time*.4);
        uv.x+=drift*smoothstep(1.,1.75,length(p));
      }
      vec3 albedo=texture2D(day,uv).rgb*tint;
      if(jupiter){
        albedo=redStorm(uv,albedo);
        float relief=texture2D(day,uv+vec2(.00035,-.0006)).g;
        albedo=max(vec3(0.),albedo*1.2+(albedo.g-relief)*.46);
      }
      vec3 atmosphere=vec3(0.);
      if(earth){
        vec2 wind=vec2(time*.00031,0.);
        float cloud=texture2D(clouds,uv+wind).r;
        float shadow=texture2D(clouds,uv+wind+vec2(-.0007,.0008)).r;
        albedo=albedo*vec3(.85,1.17,1.5)*(1.-.38*shadow);
        float ocean=smoothstep(.01,.09,albedo.b-albedo.r);
        float spec=pow(max(0.,dot(reflect(-light,n),eye)),48.);
        albedo+=ocean*spec*vec3(.82,.88,.93);
        albedo=mix(albedo,vec3(1.03),min(1.,cloud*1.18));
        atmosphere+=vec3(.035,.24,.64)*pow(fresnel,2.8)+vec3(.52,1.32,1.75)*pow(fresnel,13.);
        atmosphere*=smoothstep(-.42,.32,sun);
        atmosphere+=texture2D(night,uv).rgb*(1.-smoothstep(-.27,.1,sun))*1.6;
      }else{
        atmosphere=vec3(.08,.12,.2)*pow(fresnel,4.)*max(0.,sun);
      }
      if(saturn){
        vec3 axis=normalize(vec3(-.18,.92,.34));
        float d=-dot(n,axis)/dot(light,axis);
        float r=length(n+light*d);
        if(d>0.&&r>1.23&&r<2.26)sun*=.36;
      }
      vec3 lit=albedo*(vec3(.023,.033,.057)+1.32*pow(max(0.,sun),.73))+atmosphere;
      if(tris){
        vec2 grid=abs(fract(uv*vec2(118.,57.))-.5);
        float signal=pow(1.-min(grid.x,grid.y),35.);
        float island=smoothstep(.39,.64,turbulence(normalize(N)*12.));
        float node=1.-smoothstep(.02,.115,length(grid));
        lit=vec3(.005,.027,.065)+albedo*vec3(.21,.7,.83)+
          vec3(.04,1.,.85)*island*(signal*.56+node*2.)+vec3(.1,.48,1.)*pow(fresnel,2.1);
        lit+=vec3(1.,.34,.055)*pow(.5+.5*sin(uv.x*80.+time*1.7+uv.y*33.),12.)*signal;
      }
      if(nearby>.001){
        vec3 q=normalize(N);
        vec3 local=vec3(cos(uv.x*6.283),sin(uv.x*6.283),uv.y*3.1416);
        float f=turbulence(local*342.);
        if(earth){
          float height=turbulence(local*92.+f*1.6);
          float shore=smoothstep(.016,.112,albedo.b-albedo.r);
          float w=texture2D(clouds,uv+vec2(time*.00031,0.)).r;
          vec3 water=vec3(.008,.046,.088)*(.2+f)*(.6+.4*sin(q.y*4300.+time+f*39.));
          vec2 detailUV=uv*23.+.0016*vec2(f,height);
          float banks=texture2D(clouds,detailUV).r;
          float wisps=texture2D(clouds,uv*71.+.003*height).r;
          float cover=smoothstep(.27,.87,1.15*sqrt(w)+.30*sqrt(banks)+.18*sqrt(wisps)+.57*(f-.53));
          float foam=smoothstep(.52,.91,height+.29*banks+.2*f);
          vec3 ground=mix(max(vec3(.007,.027,.05),albedo*(1.-.84*w))*(.42+.9*height),vec3(.004,.052,.143)+water,shore);
          vec3 layer=mix(ground,vec3(.87,.92,1.)*(.51+.58*f+.33*foam),cover);
          lit=mix(lit,layer*max(.02,sun)*1.43+atmosphere,.88*nearby);

        }else if(moon){
          float pits=crater(uv*vec2(124.,62.)+f*.21)+.57*crater(uv*vec2(598.,299.))+.33*crater(uv*vec2(1812.,906.));
          lit*=max(.17,1.+nearby*(pits+(f-.5)*1.1));
        }else if(jupiter||saturn){
          vec3 bands=local*vec3(76.,76.,285.);
          float billow=turbulence(bands+turbulence(local*37.)*12.+vec3(time*.19,f*2.,0.));
          lit*=1.+nearby*(billow-.46)*1.23;
          lit+=nearby*vec3(1.,.89,.69)*smoothstep(.55,.83,billow)*max(.08,sun)*.54;
        }
      }
      if(earth){
        lit=cyclone(lit,uv,vec2(.903,.605),.048,1.,sun);
        lit=cyclone(lit,uv,vec2(.332,.591),.037,4.31,sun);
        lit=cyclone(lit,uv,vec2(.748,.404),.042,7.6,sun);
      }
      gl_FragColor=vec4(max(vec3(0.),lit),1.);
      #include <colorspace_fragment>
    }`);a.transparent=!1,a.depthTest=!0,a.depthWrite=!0,a.blending=ti,i.userData.maps=[o,a.uniforms.night.value,a.uniforms.clouds.value].filter(Boolean);const u=Oe(i,zs,a);u.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[n]??.75,n==="jupiter"&&(u.rotation.x=-.205,u.scale.y=.935),n==="haumea"&&u.scale.set(1.38,.65,.84),r&&(u.rotation.x=1.03,Oe(i,zs,pi({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...Cn,side:$e})).scale.setScalar(1.021));let c;if(["saturn","uranus","haumea"].includes(n)){const g=n==="saturn",_=g?1.18:1.72,m=g?2.3:1.86,p=new js(_,m,240,1),y=p.attributes.position;for(let x=0;x<y.count;x++)p.attributes.uv.setXY(x,(Math.hypot(y.getX(x),y.getY(x))-_)/(m-_),.5);const M=Oe(i,p,pi({rings:{value:Hn("2k_saturn_ring_alpha.png")},strength:{value:g?1:.42}},`
      uniform sampler2D rings;
      uniform float strength; uniform mat4 modelMatrix;
      void paintSurface(){
        vec4 c=texture2D(rings,vUv);
        vec3 pos=cameraPosition-E;
        vec3 l=normalize(vec3(-.83,.6,.52));
        vec3 p=(pos-modelMatrix[3].xyz)/length(modelMatrix[0].xyz);
        float shadow=dot(p,l)<0.?smoothstep(.92,1.04,length(cross(p,l))):1.;
        gl_FragColor=vec4(c.rgb*1.45*(.2+.8*shadow),c.a*strength);
        #include <colorspace_fragment>
      }`,{transparent:!0,side:Be,depthWrite:!1}));M.rotation.x=-1.24,g&&(c=gv(M,t,Zn,Tn("moon"))),i.rotation.z=n==="uranus"?1.33:.2}const d=n==="tris"?Cv(i):null,l=r?dv(u,ks):null,f=u.rotation.x,h=u.rotation.y;i.userData.tick=()=>{if(a.uniforms.nearby.value=1-ze.smoothstep(t.d/t.r,1.035,1.68),u.rotation.y=h+Xn.time*(n==="jupiter"?.022:r?.014:n==="moon"?.003:.011),u.rotation.x=f,l&&(l.visible=t.d/t.r<7,a.uniforms.polarNight.value=i.userData.focus?.[1]>.8),i.userData.focus){const[g,_]=i.userData.focus;u.rotation.set((_-.5)*Math.PI,(.25-g)*Math.PI*2,0)}c?.(),d?.(ks.value)}}function Tv(i,t){const e=t.id==="sun",n={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[t.id]||16741912;Li(i,n,6.8,1);const r=Li(i,16768940,19,.59),s=e?Hn("sun-detail.jpg"):Tn("sun");e&&(s.wrapT=Ds,i.userData.maps=[s]);const o=Oe(i,zs,pi({closeUp:{value:0},pic:{value:s},tint:{value:new Wt(n)},solar:{value:e}},`
    uniform sampler2D pic;
    ${id}
    uniform float closeUp;uniform vec3 tint;
    uniform bool solar;
    float spot(vec2 uv,vec2 xy,float radius,float noise){
      vec2 v=(uv-xy)*vec2(1.75,1.)/radius;
      float f=length(v)+.32*(noise-.42)+.07*sin(atan(v.y,v.x)*13.);
      return .035+.37*smoothstep(.26,.59,f)+.595*smoothstep(.65,1.15,f);
    }
    void paintSurface(){
      vec2 uv=vUv;
      float mu=clamp(dot(normalize(N),normalize(E)),0.,1.);
      vec3 convection=texture2D(pic,uv).rgb;
      if(!solar){
        gl_FragColor=vec4(tint*(.34+convection.g)*(.53+.47*mu),1.);
      }else{
        vec2 q=uv+vec2(sin(uv.y*49.+time*.21),cos(uv.x*66.-time*.13))*.00087;
        float medium=texture2D(pic,vec2(q.x*3.+.001*time,.5+.31*sin(q.y*8.+q.x*4.))).g;
        float grains=texture2D(pic,vec2(q.x*10.+medium*.0025,.5+.29*sin(q.y*25.+q.x*7.))).g;
        float flux=clamp(.47*convection.g+.31*medium+.38*grains,0.,1.);
        if(closeUp>.001){
          vec3 q3=normalize(N);
          float plasma=turbulence(q3*204.+3.*medium+time*.15);
          float ridge=abs(turbulence(q3*712.+plasma*4.)-.53);
          flux+=closeUp*((plasma-.5)*.77+smoothstep(.04,.17,ridge)*.155);
        }
        float activity=pow(convection.g,3.);
        float dark=1.,blaze=0.;
        for(int k=0;k<9;k++){
          float i=float(k);
          float cycle=time*(.044+.032*fract(.37*i))+i*.287;
          float age=fract(cycle);
          float life=smoothstep(.02,.27,age)*(1.-smoothstep(.67,1.,age));
          vec2 center=vec2(fract(.15+i*.141+floor(cycle)*.381),.49+.131*sin(i*5.+floor(cycle)));
          vec2 d=uv-center;
          d.x=fract(d.x+.5)-.5;
          if(dot(d,d)<.005){
            float radius=.005+.015*fract(i*.339+.61);
            dark*=mix(1.,spot(d,vec2(0.),radius,medium)*spot(d,vec2(.011,.008),radius*.54,grains),life);
            float flare=exp(-abs(age-.67)*22.);
            blaze+=flare*exp(-62.*length(d*vec2(1.7,1.)))*(1.+grains*3.);
          }
        }
        vec3 c=mix(vec3(.43,.023,.001),vec3(1.5,.54,.042),smoothstep(.06,.73,flux));
        c+=vec3(.98,.77,.35)*(activity*.88+smoothstep(.65,1.,flux));
        c*=dark*(.38+.62*pow(mu,.67));
        c+=vec3(1.,.67,.34)*blaze;
        c+=vec3(1.,.49,.12)*pow(1.-mu,11.)*(.48+medium);
        gl_FragColor=vec4(c,1.);
      }
      #include <colorspace_fragment>
    }`));if(!e){i.userData.tick=c=>{o.rotation.y=c*.005,r.visible=t.d>38*t.r};return}const a=Oe(i,Js,pi({pic:{value:Tn("sun")}},`
    uniform sampler2D pic;
    void paintSurface(){
      vec2 p=(vUv-.5)*3.8;
      float r=length(p),a=atan(p.y,p.x)/6.2831853+.5;
      float h=max(0.,r-1.);
      float f=texture2D(pic,vec2(3.*a+.004*time,.41+.22*h)).g;
      float n=texture2D(pic,vec2(a+.004*f,.54-h*.07+sin(time*.3)*.02)).g;
      float rays=.31+.95*n+1.4*f;
      float energy=exp(-h*12.)*rays*.62+exp(-h*4.5)*rays*rays*.067+exp(-h*58.)*1.07;
      gl_FragColor=vec4(1.,.36+.17*exp(-h*20.),.092,min(1.,energy)*smoothstep(.99,1.,r)*(1.-smoothstep(1.58,1.88,r)));
    }`,Cn)),u=pv(i,ks);i.userData.tick=c=>{const d=t.d<t.r*19*rc(t);r.visible=!d,o.material.uniforms.closeUp.value=1-ze.smoothstep(t.d/t.r,1.05,1.7),o.rotation.y=.14*Math.sin(Xn.time*.026)+Xn.time*.004,a.lookAt(0,0,0),a.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-(t.r*rc(t)/t.d)**2))),u.visible=d,u.rotation.y=o.rotation.y}}function Av(i){const t=Oe(i,Js,pi({noise:{value:Tn("sun")},sky:{value:Tn("stars_milky_way")}},`
    uniform sampler2D noise,sky;
    float bands(float r,float a){
      float n=texture2D(noise,vec2(a*.08-time*.03,fract(r*.14))).r;
      return .46+.33*sin(98.*r+3.*n+sin(5.*a-time))+.21*cos(r*153.+time+n)+.36*n;
    }
    void paintSurface(){
      vec2 p=(vUv-.5)*10.;
      p=mat2(.989,.148,-.148,.989)*p;
      float r=length(p), a=atan(p.y,p.x);
      float ring=abs(r-1.);
      float warp=1.-1.08/max(.01,r*r);
      vec3 bg=texture2D(sky,fract(.5+p*.145*warp)).rgb;
      vec3 c=bg*3.+vec3(.21,.105,.045)*exp(-ring*2.);
      float doppler=clamp(1.-p.x*.22,.14,1.6);
      float lensed=length(vec2(p.x*.61,p.y*(p.y>0.?1.:1.55)));
      float arc=(lensed-1.)*1.85+1.;
      float diskR=length(vec2(p.x,(p.y+.16/max(.8,r)) * 7.6));
      float back=smoothstep(.0,.2,abs(p.y))*smoothstep(.94,1.05,r)*exp(-max(0.,arc-1.)*2.6)*smoothstep(.93,1.,arc);
      float front=smoothstep(1.13,1.32,diskR)*exp(-max(0.,diskR-1.45)*.81)*(1.-smoothstep(-.1,.04,p.y)*(1.-smoothstep(.82,1.02,r)));
      vec3 gold=vec3(1.,.43,.119);
      float band=back*bands(arc,a)*1.45+front*bands(diskR,a);
      float power=doppler*(band*2.55+.16*exp(-abs(p.y)*3.));
      c*=smoothstep(.98,1.,r);
      c+=gold*power+vec3(.48,.61,.77)*pow(max(0.,power*.52),3.);
      c+=vec3(1.,.69,.38)*(.044/(ring+.014))*smoothstep(.94,1.,r);
      gl_FragColor=vec4(c,1.-smoothstep(3.35,5.,r));
      #include <colorspace_fragment>
    }`,{transparent:!0}));t.scale.setScalar(5),i.userData.tick=()=>t.lookAt(0,0,0)}function wv(i){const t=new en,e=lt(),n={value:0},r=tl(97241),s=new Ee;i.add(t);function o(){for(const[a,u]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const c={pic:{value:Hn(a+".jpg")},eye:{value:e},fade:n,tilt:{value:a==="m31"}},d=new Dn({...Cn,side:$e,uniforms:c,vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        uniform vec3 eye;
        varying vec2 st;
        varying vec3 tint;
        varying float visibility;
        void main(){
          vec3 center=instanceMatrix[3].xyz;
          float span=instanceMatrix[2].z;
          vec3 p=mod(center-eye+span*.5,span)-span*.5;
          float d=length(p)/span;
          visibility=(1.-smoothstep(.35,.50,d))*smoothstep(.039,.136,d);
          st=uv;
          tint=instanceColor;
          vec3 n=normalize(p);
          vec3 side=normalize(cross(vec3(0.,1.,0.),n));
          vec3 up=cross(n,side);
          vec2 q=mat2(instanceMatrix)*position.xy;
          vec3 world=normalize(p*8./span+side*q.x+up*q.y)*4120.;
          gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <logdepthbuf_pars_fragment>
        uniform sampler2D pic;
        uniform bool tilt;
        uniform float fade;
        varying vec2 st;
        varying vec3 tint;
        varying float visibility;
        void main(){
          vec2 p=2.*st-1.;
          float mask=1.-smoothstep(.47,.96,length(p));
          if(tilt)mask*=1.-smoothstep(.18,.49,abs(p.x*.83+p.y*.56));
          vec3 c=max(texture2D(pic,st).rgb-.003,vec3(0.));
          float lum=dot(c,vec3(.26,.64,.1));
          gl_FragColor=vec4(c*tint*2.2,fade*visibility*mask*smoothstep(.002,.045,lum));
          #include <colorspace_fragment>
          #include <logdepthbuf_fragment>
        }`}),l=new pr(Js,d,128);l.frustumCulled=!1;for(let f=0;f<l.count;f++){const h=f<25?24:f<65?64:195,g=(f<25?.31:f<65?.117:.042)*(.5+r()*.75);s.position.set(r()*h,r()*h,r()*h),s.rotation.z=r()*6.28,s.scale.set(g,g*u*(.38+.62*r()),h),s.updateMatrix(),l.setMatrixAt(f,s.matrix),l.setColorAt(f,new Wt().setHSL(r()<.52?.55+.16*r():.04+.08*r(),.51,.74))}t.add(l)}}return a=>{const u=ct.sun,c=Math.log1p(u.d/2e9),d=ze.smoothstep(c,.012,1.8);t.visible=d>0,t.visible&&(t.children.length||o(),e.copy(u.delta).multiplyScalar(-c*1.85/u.d),n.value=d*(.55+.43*a))}}function Rv(i,t){const e=tl(369),n=[],r=[];if(t.id==="milky"){for(let h=0;h<54e3;h++){const g=e()**.84,_=h%4*Math.PI/2+(g-.52)*5.6+(e()+e()-1)*(.57+.22/g)+.085*Math.sin(48*g+h%4),m=(e()+e()-1)*(.046+.2*Math.exp(-12*g));n.push(g*Math.cos(_),g*Math.sin(_),m);const p=new Wt(g<.21?16768933:e()<.09?16742297:e()<.33?13626111:7970810);r.push(...p.multiplyScalar(.35+e()*.8))}Zn(i,n,r,3.3),Zn(i,n.slice(0,21e3),r.slice(0,21e3),17).material.opacity=.085,Li(i,16766626,.79,1.45),Li(i,16772520,.24,1.3);const c=Li(i,16757061,.092,2);c.position.x=.52;const d=Oe(i,new Fi(.026,.0024,6,36),new Le({color:16760131}));d.position.x=.52;const l=gi(512,88,h=>{h.fillStyle="#ffdc88",h.font="bold 54px system-ui",h.textAlign="center",h.fillText("太阳 · 猎户臂",256,64)}),f=new Uc(new Va({map:l,transparent:!0,depthWrite:!1}));i.add(f),f.scale.set(.42,.073,1),f.position.set(.52,.111,.05),i.rotation.x=-.79,i.userData.tick=()=>{const h=ct.sun.d/Re,g=ze.smoothstep(Math.log10(1+h),1.1,4.63);c.visible=d.visible=g>.34,f.visible=g>.52&&!i.userData.quiet;for(const _ of i.children)_.isPoints&&(_.material.opacity=(_.material.size>5?.19:1.7)*g);for(const _ of i.children)_.isSprite&&_!==f&&_!==c&&(_.visible=g>.12)};return}const s=Hn(t.id+".jpg"),o=Oe(i,Js,pi({mixPhoto:{value:1},pic:{value:s},andromeda:{value:t.id==="m31"}},`
    uniform sampler2D pic;
    uniform float mixPhoto; uniform bool andromeda;
    void paintSurface(){
      vec2 p=abs(vUv*2.-1.);
      float alpha=(1.-smoothstep(.44,1.,length(p*.89)))*(1.-smoothstep(.65,1.,max(p.x,p.y)));
      vec2 q=2.*vUv-1.;
      if(andromeda)alpha*=1.-smoothstep(.2,.49,abs(q.x*.83+q.y*.56));
      vec3 rgb=texture2D(pic,vUv).rgb;
      float lum=dot(rgb,vec3(.23,.68,.09));
      float reveal=smoothstep(.002,.043,lum);
      rgb=max(vec3(0.),rgb-.002);
      gl_FragColor=vec4(rgb*2.1,alpha*mixPhoto*mix(.12,1.,reveal));
      #include <colorspace_fragment>
    }`,{...Cn,side:Be})),a={m31:1,heic0506a:.694,heic0602a:.782,opo0328a:.56}[t.id];o.scale.set(1.32,1.32*a,1);const u=()=>{const c=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});c.canvas.width=c.canvas.height=256,c.drawImage(s.image,0,0,256,256);const d=c.getImageData(0,0,256,256).data;for(let p=0;p<196e3;p++){const y=e(),M=e(),x=4*((y*256|0)+(M*256|0)*256),T=Math.hypot(y-.5,M-.5);T>.47||e()<Math.max(0,(T-.3)*5.9)||t.id==="m31"&&Math.abs((y-.5)*.83-(M-.5)*.56)>.19||d[x+1]<e()*265+15||(n.push((y-.5)*2.64,(.5-M)*2.64*a,(e()+e()-1)*.14),r.push(d[x]/255,d[x+1]/255,d[x+2]/220))}const l=Zn(i,n,r,3.2),f=Zn(i,n.slice(0,18e3),r.slice(0,18e3),20),h=Zn(i,n.slice(0,4200),r.slice(0,4200),7),g=new ur(1,0),_=new pr(g,new Le,Math.min(1350,n.length/3)),m=new Ee;for(let p=0;p<_.count;p++)m.position.fromArray(n,p*3),m.scale.setScalar(24e-5+.001*e()**6),m.updateMatrix(),_.setMatrixAt(p,m.matrix),_.setColorAt(p,new Wt().fromArray(r,p*3).multiplyScalar(2));i.add(_),i.userData.tick=()=>{const p=1-ze.smoothstep(t.d/t.r,.82,2.21);o.material.uniforms.mixPhoto.value=1-p,o.visible=p<1,l.material.opacity=.68+p*1.7,f.material.opacity=.045+.23*p,f.material.size=18+65*p,h.material.opacity=p*1.65,_.visible=p>.24}};s.image?u():s.onUpdate=()=>{s.onUpdate=null,u()}}function Cv(i){const t={value:0},e={value:0},n=Oe(i,zs,pi({amount:t,exterior:e},`
    uniform float amount,exterior;
    float ridge(float x,float width){
      return 1.-smoothstep(width,width+max(.0002,fwidth(x)),abs(x));
    }
    vec3 tile(vec2 uv){
      vec2 pitch=vec2(1.,1.73205);
      vec2 a=mod(uv,pitch)-pitch*.5;
      vec2 b=mod(uv-pitch*.5,pitch)-pitch*.5;
      vec2 q=dot(a,a)<dot(b,b)?a:b;
      vec2 cell=uv-q;
      float seed=fract(sin(dot(floor(cell*3.+.5),vec2(38.3,14.75)))*4178.);
      return vec3(q,seed);
    }
    void paintSurface(){
      vec3 n=normalize(N);
      float theta=acos(clamp(n.y,-1.,1.));
      float az=atan(n.z,n.x);
      float arc=theta*mix(10.,1.83,exterior);
      float front=3.36*amount*amount;
      float curtain=1.-smoothstep(front-.035,front+.023,theta);
      if(curtain<.001)discard;
      // The folds radiate from the polar launch site. A travelling gold
      // contact line writes a finer network behind it as it reaches the far pole.
      float gate=exp(-abs(front-theta)*58.);
      vec2 chart=vec2(cos(az),sin(az))*arc;
      vec3 h=tile(chart*3.55);
      vec2 p=abs(h.xy);
      float edge=.5-max(p.x,dot(p,vec2(.5,.866025)));
      float cell=ridge(edge,.009)*.76+ridge(edge-.041,.004)*.36;
      float pin=ridge(length(p)-.091,.012);
      float vein=ridge(min(p.x,abs(dot(p,vec2(.866,-.5)))),.009);
      float spark=pow(.5+.5*cos(arc*8.-time*2.+h.z*3.4),12.);
      float meridian=abs(sin(12.*az+.23*sin(arc*1.72-time*.26)));
      float spoke=exp(-meridian*42.)+.21*exp(-meridian*4.);
      float wave=arc*6.+.64*sin(az*12.+.58*time)+.36*sin(az*24.-time*.7);
      float hoop=ridge(abs(fract(wave*.15915)-.5),.007);
      float light=pow(.5+.5*cos(az*32.+2.3*sin(az*7.+arc*.7)+time*.74),5.);
      float shafts=light*(.35+.65*pow(.5+.5*cos(arc*5.-time),3.));
      vec3 teal=vec3(.09,.86,1.),gold=vec3(1.,.54,.135);
      vec3 silk=mix(vec3(.11,.075,.42),vec3(.021,.41,.6),.5+.5*sin(wave+time*.3));
      vec3 c=silk*(.43+.57*shafts)+teal*(cell*.67+spoke*.75+shafts*.6);
      c+=gold*(gate*2.+hoop*.72+pin*.71+spark*(vein+1.4*cell+.21));
      c+=vec3(.69,.23,.98)*.14*pow(.5+.5*cos(az*130.+wave*.5),5.);
      gl_FragColor=vec4(c,curtain*mix(.9,.42,exterior));
    }`,{...Cn,side:Be}));return n.material.forceSinglePass=!0,n.scale.setScalar(1.083),r=>{const s=ct.tri.obj?.userData.start;n.visible=s!=null&&r>s+1.1,e.value=ze.smoothstep(ct.tris.d/ct.tris.r,1.1,1.7),n.visible&&(t.value=Math.min(1,(r-s-1.1)/5.6))}}function Pv(i){const t=tl(417),e=Li(i,2581724,3,.46);e.position.z=-.9;const n=new pr(new Wn(.04,.115,1,5),new Yn({color:2373208,metalness:.5}),320),r=new Ee,s=[],o=[];for(let T=0;T<320;T++){const E=(t()-.5)*9,w=-.85-t()*4,C=.24+t()**2*1.1;r.position.set(E,C*.5-.69,w),r.scale.set(.47,C,.47),r.updateMatrix(),n.setMatrixAt(T,r.matrix);for(let v=0;v<6;v++)s.push(E,C-.67-v*.031,w+.024),o.push(.05,.72,.98)}i.add(n),Zn(i,s,o,4);const a=new Yn({color:1848393,metalness:.56,roughness:.31}),u=new Le({color:4517604}),c=new Le({color:16759654}),d=Oe(i,new Wn(1.51,1.68,.14,48),a);d.position.y=-.53;const l=[];for(let T=0;T<3;T++){const E=rv([6291444,16757856,12295679][T],T);E.position.set((T-1)*.79,-.46,T===1?-.68:.36),E.scale.setScalar(T===1?1.92:1.82),i.add(E),l.push(E)}for(let T=0;T<9;T++){const E=Oe(i,new Fi(.22+.144*T,.003,5,88),T%4?u:c);E.rotation.x=1.571,E.position.y=-.454}const f=Oe(i,new Wn(.213,.34,.21,12),a);f.position.y=-.36;const h=Oe(i,new Wn(.018,.107,.51,32,1,!0),new Le({...Cn,color:3604479,opacity:.19}));h.position.y=.003;const g=new en;i.add(g),g.position.set(0,.19,.26);for(let T=0;T<4;T++){const E=Oe(g,new Fi(.19+T*.035,.004,6,72),T%2?u:c);E.rotation.set(T*1.18,.8+T*.66,0),Oe(E,new mr(.018,10,8),c).position.x=.19+T*.035}const _=Oe(i,new ur(.081,2),c);_.position.copy(g.position),Li(_,16748604,.85,1.5);const m=Oe(_,new ur(.133,1),new Le({...Cn,color:5700844,wireframe:!0})),p=[],y=[];for(let T=0;T<64;T++){const E=T*2.4;for(let w=0;w<32;w++)for(const C of[w,w+1]){const v=C/32,S=.018+v*v*(1.4+Math.sin(E)*.84);p.push(S*Math.cos(E+v*2),v*4.6,S*Math.sin(E+v*2)),y.push(.31+v*.29,.81,1)}}const M=new Ae;M.setAttribute("position",new Jt(p,3)),M.setAttribute("color",new Jt(y,3));const x=new Ys(M,new qs({...Cn,vertexColors:!0}));i.add(x),x.position.set(0,.19,.26),i.userData.tick=T=>{const E=T-(i.userData.start??1/0),w=ze.smoothstep(E,0,2.2);l.forEach((C,v)=>{C.rotation.y=(1-v)*.74+.11*Math.sin(T*.91+v),C.userData.animate(T,w)}),g.rotation.set(T*.51,T*.62,T*.19),g.scale.setScalar(1+Math.sin(w*Math.PI)*.69-w*.77),_.rotation.y=T*.5,m.rotation.x=T,_.position.y=.19+2*w*w,_.scale.setScalar(1-w*.975),x.visible=w>0,x.scale.setScalar(.02+.98*w),x.rotation.y=T*.42,x.material.opacity=(.16+.7*Math.sin(w*Math.PI))*w}}function Dv(i,t,e){const n=Sv(i),r=wv(i),s=new ec(16773852,3.45);s.position.set(-4,6,4);const o=new ec(8960767,2);o.position.set(3,-4,-1),i.add(new If(13492223,6257579,1.17),s,o,t);const a=nv(),u=lt();i.add(a);const c=tv();t.add(c),c.scale.setScalar(.39);const d=[-1,1].map(U=>{const B=Li(c,4574975,.5,1);return B.position.set(U*.3,-.34,.26),B}),l=new Ae,f=new Float32Array(1080);l.setAttribute("position",new ln(f,3).setUsage(Xs));const h=new Ys(l,new qs({...Cn,color:10079999,opacity:.4}));h.frustumCulled=!1,i.add(h);const g=lt(0,0,-1),_=new en;i.add(_);const m=bv(_),p=m.clone();i.add(p);let y=0;const M=lt(),x=lt(),T=vv(i,Zn,Tn("moon"));function E(U){const B=new en;if(U.id==="station"){const k=Q_();let V;B.add(k),B.userData.tick=()=>{k.visible=!t.userData.cabin,!k.visible&&!V&&(V=iv(),B.add(V)),V&&(V.visible=!k.visible)}}else U.id==="voyager"?B.add(ev(Hn("record.jpg"))):U.id==="tri"?Pv(B):U.id==="hole"?Av(B):U.id==="belt"?B.name="Main belt waypoint":U.section===4?Rv(B,U):U.kind==="恒星"?Tv(B,U):Ev(B,U,e);U.section<3&&(B.userData.kmPerUnit=sc(B)),U.obj=B,i.add(B)}const w=new Map;let C=!1;function v(U,B){let{d:k,r:V,id:Y}=U;const W=y>0&&(Za.includes(Y)||Y==="moon"||Y==="sun"),st=!(y>.02&&!W&&U.section<3)&&!(Y==="milky"&&ct.sun.d<Re*12)&&(W||(V/k>.0012||U.kind==="恒星"&&V/k>14e-5)&&!(Y==="milky"&&k<V*.06));if(U.section===4&&Y!=="hole"&&V/k<.074||!st){U.obj&&(U.obj.visible=!1);return}U.obj||E(U);const nt=U.obj;if(nt.visible=!0,V/k>.06&&sh(nt.userData.maps),nt.userData.maps)for(const Ot of nt.userData.maps)w.set(Ot,B);const Et=Math.min(1e3,(1250+14*Math.log1p(k))/Math.max(k,V));nt.position.copy(U.delta).multiplyScalar(Et);const kt=U.section<3?rc(U):1;if(nt.scale.setScalar(Et*(Y==="station"||Y==="voyager"?.001:V*kt)),Y==="moon"&&p.visible&&nt.scale.multiplyScalar(1.7),W){const Ot={sun:.21,jupiter:.16,saturn:.105,earth:.076,moon:.03,venus:.074,mercury:.047,mars:.059,neptune:.109,uranus:.111}[Y];nt.scale.lerp(M.setScalar(Ot*_.scale.x),y),nt.position.lerp(x.copy(U.delta).multiplyScalar(_.scale.x/tn),y),Y==="moon"&&(x.subVectors(U.p,ct.earth.p),x.y=0,nt.position.addScaledVector(x.normalize(),.177*_.scale.x*y))}nt.userData.kmPerUnit&&(nt.userData.kmPerUnit.value=k/Math.max(1e-9,nt.position.length()),U.angularRadius=nt.scale.x*(Y==="station"?V*1e3:1)/nt.position.length()),nt.userData.quiet=C,nt.userData.tick?.(B)}let S=0,P;function I(U,B){P&&(P.userData.focus=null),U.obj||E(U),P=U.obj,P.userData.focus={typhoon:[.903,.605],aurora:[.865,.879],storm:[.647,.373]}[B],sh(U.obj.userData.maps)}return{draw:v,prepare:I,update(U,B,k,V,Y,W,st,nt=0){if(C=B.active&&B.source==="controller",a.visible=!t.userData.hideBody&&!B.menu&&(B.active||!t.userData.suit),a.visible&&a.userData.pose(B.active?B.head:t.position,B.active?B.look:t.getWorldDirection(u),B.active?k:null,Y),h.visible=W>.012,h.visible){S=(S+V*(.14+W*1.46))%1,h.quaternion.setFromUnitVectors(g,st),h.material.opacity=W*(B.active?.37:.68);for(let H=0;H<180;H++){const J=H*2.4,Mt=(H*.61803+S)%1,It=1.4+H*.3781%1*4.5;for(let At=0;At<2;At++){const Zt=H*6+At*3;f[Zt]=Math.cos(J)*It,f[Zt+1]=Math.sin(J)*It,f[Zt+2]=Mt*19-15+At*(.04+W*1.85)}}l.attributes.position.needsUpdate=!0}for(const[H,J]of w)U-J>(e?4:12)&&(H.dispose(),w.delete(H));ks.value=U;const Et=ct.sun.d/tn;r(W),n.visible=!0;const kt=ct.sun.d>Re*9e4;if(n.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*ze.smoothstep(ct.sun.d/Re,1e3,38e3)),n.userData.far!==kt){n.userData.far=kt,n.children[0].visible=!kt;for(const H of n.children.slice(1))H.isPoints?H.material.opacity=kt?.32:1:H.visible=!kt}y=ze.smoothstep(Math.abs(ct.sun.delta.y)/tn,.32,2.9)*(1-ze.smoothstep(Et,16,38));const Ot=ct.earth,ae=ct.moon.orbit.offset;if(p.visible=Ot.d>48e3&&Ot.d<42e4&&Math.abs(Ot.delta.y)>29e3,p.visible){const H=(1250+14*Math.log1p(Ot.d))/Ot.d;p.position.copy(Ot.delta),p.position.y+=ae.y,p.position.multiplyScalar(H),p.scale.setScalar(Math.hypot(ae.x,ae.z)*H)}T(y,nt),_.visible=y>.01,_.visible&&(_.scale.setScalar(1260/Math.max(Et,3)),m.position.subVectors(ct.earth.p,ct.sun.p).divideScalar(tn),m.position.y+=ct.moon.orbit.offset.y/tn,m.scale.setScalar(.186),_.position.copy(ct.sun.delta).multiplyScalar(_.scale.x/tn));const se=Math.min(1,t.aspect/1.26);c.position.set(-1.42*t.aspect,-.85+.026*Math.sin(U*1.4),-3.6),c.scale.setScalar(.39*se),c.rotation.set(-.35-Y*.44,.6,-.32+.045*Math.sin(U*.97)),c.visible=!B.active&&t.userData.suit&&!t.userData.cabin&&!Y,d.forEach(H=>{H.scale.set(.38,.52+Y*.82,1),H.material.opacity=.72+Y*.95})}}}const Lv=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((i,t)=>(t?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(e=>i+"-"+e));function Uv(){const i=new en,t=new mr(1,10,8),e=new Yn({roughness:.68}),n=[0,1].map(()=>{const h=new pr(t,e,32);return h.frustumCulled=!1,h.instanceMatrix.setUsage(Xs),i.add(h),h}),r=new Wt,s=new Ee,o=new L(0,1,0),a=new L,u=a.clone(),c=a.clone(),d=a.clone(),l=a.clone();function f(h,g,_,m){for(const y of n)y.visible=!1;for(const y of m||_){let E=function(w,C,v,S){s.scale.set(C,v,S),s.updateMatrix(),x.setMatrixAt(T,s.matrix),x.setColorAt(T++,r.setHex(w))};var p=E;const M=m?y.s:y;if(!m&&!M.hand)continue;const x=n[M.handedness==="left"?0:1];let T=0;if(M.hand){const w=S=>{const P=M.hand.get(S);return P&&h.getJointPose(P,g)?.transform.position},C=w("wrist"),v=w("middle-finger-phalanx-proximal");if(!C||!v)continue;d.copy(C),l.subVectors(v,d).normalize();for(const S of Lv){a.copy(d);for(let P=0;P<S.length;P++){const I=w(S[P]);if(!I)break;u.copy(I);const U=P<2?.019:.0115;s.position.lerpVectors(a,u,.5),s.quaternion.setFromUnitVectors(o,c.subVectors(u,a).normalize()),E(P===S.length-1?6385798:14936559,U,a.distanceTo(u)*.5+.009,U),a.copy(u)}}}else{const w=M.gripSpace&&h.getPose(M.gripSpace,g)?.transform;if(!w)continue;s.position.copy(w.position),s.quaternion.copy(w.orientation),E(14476780,.05,.065,.052),l.set(0,.6,-.8).applyQuaternion(s.quaternion),d.copy(s.position).addScaledVector(l,-.053)}s.quaternion.setFromUnitVectors(o,l),s.position.copy(d).addScaledVector(l,-.065),E(15265268,.058,.105,.058),s.position.copy(d),E(3820381,.055,.026,.055),s.position.addScaledVector(l,-.024),E(13184033,.058,.015,.058),x.userData.wrist||(x.userData.wrist=new L),x.userData.wrist.copy(d),x.count=T,x.visible=!0,x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0}}return{group:i,draw:f}}const Po=new L,Fr=new L,Gl=new Un;function Iv(i,t,e,n=0){if(Gl.copy(i.quaternion).invert(),Fr.subVectors(t,i.position).applyQuaternion(Gl),Po.copy(e).applyQuaternion(Gl),Po.z>=-.001||Fr.z<=0)return 1/0;const r=-Fr.z/Po.z;return Fr.addScaledVector(Po,r),Math.abs(Fr.x)<=i.scale.x/2+n&&Math.abs(Fr.y)<=i.scale.y/2+n?r:1/0}function lc(i){return i.targetRayMode==="tracked-pointer"&&!i.hand&&(i.gamepad||i.gripSpace)&&!i.profiles?.some(t=>t.includes("hand-select")||t.includes("hand-track"))}function Nv(){const i=new Map;let t=null;function e(){i.clear(),t=null}function n(r,s,o,a,u=null,c=null){const d=[];for(const h of i.keys())a.includes(h)||i.delete(h);for(const h of a){if(!lc(h))continue;const g=s.getPose(h.targetRaySpace,o)?.transform;if(!g){i.delete(h);continue}const _=h.gripSpace&&s.getPose(h.gripSpace,o)?.transform||g,{position:m,orientation:p}=_;let y=i.get(h);y||(y={p:m,q:p,last:-1/0},i.set(h,y));const M=Math.hypot(m.x-y.p.x,m.y-y.p.y,m.z-y.p.z),x=Math.abs(p.x*y.q.x+p.y*y.q.y+p.z*y.q.z+p.w*y.q.w),T=c&&m.y>c.y-.49&&Math.hypot(m.x-c.x,m.z-c.z)>.12,E=r-y.last<2800||h===t&&T,w=E?M>.008||x<.9998:M>.035||x<.996,C=h.gamepad?.buttons||[],v=h.gamepad?.axes||[],S=h===u||C.some(I=>I.pressed||I.value>.15),P=S||C.some(I=>I.touched)||v.some(I=>Math.abs(I)>.18);if((w||P)&&(y.last=r,y.p=m,y.q=p),E||w||P){const I=C[0]?.pressed||h===u?5:C[5]?.pressed?4:h===t?3:S?2:1;d.push({s:h,ray:g,buttons:C,axes:v,priority:I})}}let l=null;for(const h of d)(!l||h.priority>l.priority||h.priority===l.priority&&h.s===t)&&(l=h);const f=t!==(l?.s??null);return t=l?.s??null,{pointer:l,active:d,changed:f}}return{sample:n,reset:e}}const Fv=1e3,Ov=.73,Bv=.075,zv=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],kv=i=>i&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&Number.isFinite(i.z);function Hv(i,t,e){if(!t.hand||t.handedness!=="left"&&t.handedness!=="right")return null;let n;try{n=zv.map(C=>{const v=t.hand.get(C);return v?i.getJointPose?.(v,e)?.transform.position:null})}catch{return null}if(!n.every(kv))return null;const[r,s,o,a,u,c]=n,d=o.x-a.x,l=o.y-a.y,f=o.z-a.z,h=s.x-r.x,g=s.y-r.y,_=s.z-r.z,m=Math.hypot(d,l,f),p=Math.hypot(h,g,_);if(m<.025||m>.16||p<.025||p>.19)return null;const y=l*_-f*g,M=f*h-d*_,x=d*g-l*h,T=Math.hypot(y,M,x);if(T<m*p*.45)return null;const E=M/T*(t.handedness==="left"?-1:1),w=(C,v)=>{const S=C.x-v.x,P=C.y-v.y,I=C.z-v.z;return(S*h+P*g+I*_)/p>=p*.37};return{normalY:E,openFingers:w(u,s)&&w(c,o),point:{x:(r.x+s.x)/2,y:(r.y+s.y)/2,z:(r.z+s.z)/2}}}function Vv(){let i=null,t=null,e=0,n=null;const r=()=>{i=null,t=null,n=null,e=0};function s(o,a,u,c,d){let l=null,f=null,h=!1;const g=d.position,_=d.matrix,m=-(_?.[8]??0),p=-(_?.[10]??1),y=Math.hypot(m,p);for(const x of c){const T=Hv(a,x,u);if(!T)continue;h=!0;const{point:E,normalY:w,openFingers:C}=T,v=E.x-g.x,S=E.z-g.z,P=E.y-g.y,I=y<.2||(v*m+S*p)/y>.1,U=C&&w>=Ov&&P>=-.67&&P<=.24&&I&&Math.hypot(v,S)<1.05;x.handedness===n&&!U&&(n=null),!(x.handedness===n||!U)&&(!l||x===i)&&(l=x,f=E)}if(!l)return i=null,t=null,{tracked:h,progress:0,anchor:null,open:!1};(i!==l||!t||o<e||Math.hypot(f.x-t.x,f.y-t.y,f.z-t.z)>Bv)&&(i=l,t=f,e=o);const M=Math.max(0,Math.min(1,(o-e)/Fv));return M===1?(n=l.handedness,i=null,t=null,{tracked:h,progress:M,anchor:f,open:!0}):{tracked:h,progress:M,anchor:f,open:!1}}return{reset:r,sample:s}}function oh(){let i=null,t=0,e=!1;return(n,r,s=!1)=>{(i!==n||r<t)&&(i=n,t=r,e=!1);const o=i==null?0:Math.min(1,(r-t)/1e3),a=i!=null&&!e&&(s||o===1);return a&&(e=!0),{progress:o,fire:a}}}function Wl(i,t){return Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z)}function Gv(i,t,e,n){const r=f=>{const h=t.hand.get(f);return h&&i.getJointPose(h,e)?.transform.position},s=r("thumb-tip"),o=r("index-finger-tip"),a=r("index-finger-metacarpal"),u=r("pinky-finger-metacarpal"),c=r("wrist"),d=r("middle-finger-phalanx-proximal"),l=c&&d?Wl(c,d):a&&u?Wl(a,u):0;return!!(s&&o&&l>.025&&Wl(s,o)/l<(n?.46:.28))}const Wv=/^zh/i.test(navigator.language),Kn=i=>i.split("|")[Wv?0:1]||i.split("|")[0],gs=Math.PI*2,ah=i=>Math.abs(i)>.18?i:0;function Xv(i,t,e,n,r){const[s,o,a]=r.colors,u=new i.Group,c=new i.PerspectiveCamera(60,1,.045,n.far);c.layers.mask=n.layers.mask,u.add(c),r.gloves&&u.add(r.gloves.group),u.renderOrder=1e4;const d=()=>new i.Vector3,l=d(),f=d(),h=d(),g=d(),_=d();let m;const p=new i.Quaternion,y=new i.Vector3(0,1,0),M=Vv(),x=oh(),T=oh(),E=new Map,w=Nv();let C=null;const v={head:d(),look:d(),orientation:new i.Quaternion,rayOrigin:d(),rayDirection:d(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,begin:xe,draw:ue};v.openMenu=()=>{m&&Ht(m)};let S,P=!1,I=0,U=!0,B=!1,k=!1,V=!1,Y=!1,W=!1,st=-1,nt=-1/0,Et,kt,Ot,ae=null,se;const H=document.createElement("button");H.type="button",H.className="pico-enter";const J=Kn("进入全空间|Enter VR");H.textContent=J,H.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${o};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${a};background:${s};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`,H.title=Kn("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),H.setAttribute("aria-label",J+" · "+H.title),H.onpointerdown=pt=>pt.stopPropagation(),H.onclick=async pt=>{if(pt.stopPropagation(),P||S)return;P=!0,H.textContent=Kn("连接中…|Connecting…");let mt;try{if(mt=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:t.backend?.isWebGPUBackend?["webgpu"]:[]}),S=mt,S.supportedFrameRates?.includes(90)&&S.updateTargetFrameRate?.(90).catch(()=>{}),Et=t.xr.enabled,kt=t.autoClear,S.addEventListener("end",At,{once:!0}),S.addEventListener("visibilitychange",It),S.addEventListener("selectstart",Zt),t.xr.enabled=!0,t.xr.setReferenceSpaceType("local"),t.xr.setFramebufferScaleFactor(r.resolution??.72),await t.xr.setSession(S),t.xr.setFoveation?.(.65),S!==mt)return;Ot=t.xr.getReferenceSpace(),Ot.addEventListener?.("reset",It),U=!0,v.turn=0,I=0,e.add(u),v.active=!0,H.style.display="none",r.enter?.()}catch(Nt){console.warn("PICO XR",Nt),mt&&await mt.end().catch(()=>{}),H.style.display="block",H.textContent=Kn("重试全空间|Retry VR")}finally{P=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(pt=>{pt&&document.body.append(H)}).catch(()=>{});function Mt(){E.clear(),v.x=v.y=v.drive=v.steer=v.thrust=0,v.action=v.pressed=v.grip=!1,k=!0,v.primaryHeld=B=Y=W=V=!1,ae=null,x(null,0),T(null,0),M.reset()}function It(){w.reset(),C=null,Mt(),U=!0,v.menu=!1,v.source="head",r.release?.()}function At(){S.removeEventListener("visibilitychange",It),S.removeEventListener("selectstart",Zt),Ot?.removeEventListener?.("reset",It),Ot=S=null,v.active=!1,It(),u.removeFromParent(),t.xr.enabled=Et,t.autoClear=kt,H.textContent=J,H.style.display="block",r.leave?.()}function Zt(pt){const mt=pt.inputSource;if(!(!v.active||!Ot||S.visibilityState!=="visible")){if(lc(mt)){C=mt;return}mt.hand||v.source==="controller"||(ae=pt.frame.getPose(mt.targetRaySpace,Ot)?.transform,V=!0)}}function Ue(pt,mt,Nt){const rt=new i.Mesh(pt,new i.MeshBasicMaterial({color:mt,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:i.DoubleSide}));return rt.frustumCulled=!1,rt.renderOrder=1e4+Nt,u.add(rt),rt}function D(pt,mt,Nt,rt,qt){const Se=document.createElement("canvas");Se.width=pt,Se.height=mt;const jn=Ue(new i.PlaneGeometry(Nt,rt),16777215,qt),We=new i.CanvasTexture(Se);return We.colorSpace=i.SRGBColorSpace,We.generateMipmaps=!1,We.minFilter=i.LinearFilter,jn.material.map=We,{m:jn,c:Se.getContext("2d"),map:We}}function ge(pt,mt,Nt,rt,qt){pt.add(mt),mt.position.set(Nt,rt,qt)}const Lt=new i.Group,Ut=new i.Group;u.add(Lt,Ut),Lt.renderOrder=Ut.renderOrder=1e4;const wt=Ue(new i.CylinderGeometry(.085,.097,.04,r.sides??8),s,1);wt.rotation.x=Math.PI/2,ge(Lt,wt,0,0,0);const Me=Ue(new i.TorusGeometry(.083,.004,6,48),o,2);ge(Lt,Me,0,0,.024);const Tt=D(256,256,.145,.145,3);ge(Lt,Tt.m,0,0,.027);const Vt=!!r.atlas,ce=Vt?912:640,he=Vt?560:0,R=1152+he,b=R*1.08/1152,z=ce*1.08/1152,j=D(R,ce,b,z,1);ge(Ut,j.m,0,0,0);const $=D(192,192,.058,.058,9),q=new i.Line(new i.BufferGeometry().setFromPoints([d(),d()]),new i.LineBasicMaterial({color:o,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));q.frustumCulled=!1,q.renderOrder=10008,u.add(q);const Rt=d(),it=d();v.placeCursor=pt=>{if($.m.position.copy(Rt).addScaledVector(it,pt),$.m.scale.setScalar(Math.max(.55,pt*.53)),q.visible){const mt=q.geometry.attributes.position;mt.setXYZ(0,...Rt),mt.setXYZ(1,...$.m.position),mt.needsUpdate=!0}};const St=D(192,192,.14,.14,10),bt=D(192,192,.068,.068,8);Lt.visible=Ut.visible=$.m.visible=St.m.visible=bt.m.visible=!1;function et(pt,mt){const Nt=pt.c;Nt.translate(mt/2,mt/2),Nt.scale(mt/100,mt/100),Nt.lineJoin=Nt.lineCap="round",Nt.lineWidth=4,Nt.strokeStyle=a,Nt.shadowColor=o,Nt.shadowBlur=14,Nt.stroke(new Path2D(r.icon)),pt.map.needsUpdate=!0}et(Tt,256),et(bt,192);function dt(pt,mt){const Nt=Math.round(mt*60);if(pt.last===Nt)return;pt.last=Nt;const rt=pt.c;rt.clearRect(0,0,192,192),rt.beginPath(),rt.arc(96,96,76,0,gs),rt.strokeStyle=s,rt.lineWidth=18,rt.stroke(),rt.strokeStyle=a,rt.lineWidth=5,rt.stroke(),rt.beginPath(),rt.arc(96,96,76,-Math.PI/2,gs*mt-Math.PI/2),rt.strokeStyle=o,rt.lineWidth=14,rt.stroke(),pt===$&&(rt.beginPath(),rt.arc(96,96,14,0,gs),rt.fillStyle=a,rt.fill(),rt.strokeStyle=s,rt.lineWidth=5,rt.stroke()),pt.map.needsUpdate=!0}const Bt=Vt?9:3,at=[...r.actions,...Array(Bt-3).fill(["",()=>{}]),["回正|Recenter",()=>{v.turn=0,U=!0,xt()}],["收起|Close",xt],["退出全空间|Exit VR",()=>S?.end()]].map(([pt,mt],Nt)=>({text:Kn(pt),run:mt,x:he+36+Nt%3*364,y:Vt?[106,246,520,660][Math.floor(Nt/3)]:Nt<3?116:372,w:352,h:Vt?122:136}));let Xt="";function N(pt){const mt=r.page?.();if(mt)for(const[fe,[be,Xe]]of mt.actions.entries())at[fe].text=be,at[fe].run=Xe;const Nt=pt+v.source+(mt?.object?.id??"")+(mt?.range??"")+(mt?.title??"")+(mt?.hint??"")+at.map(fe=>fe.text).join();if(Xt===Nt)return;Xt=Nt;const rt=j.c;rt.clearRect(0,0,R,ce);function qt(fe,be,Xe,Fe,dn,nn,ii){rt.beginPath(),rt.roundRect(fe,be,Xe,Fe,dn),rt.fillStyle=nn,rt.fill(),rt.lineWidth=4,rt.strokeStyle=ii,rt.stroke()}function Se(fe,be,Xe,Fe,dn,nn){rt.fillStyle=dn,rt.font="600 "+Fe+"px system-ui,sans-serif",rt.textAlign="center",rt.textBaseline="middle",rt.fillText(fe,be,Xe,nn)}if(qt(6,6,R-12,ce-12,r.sides===4?12:58,s,o),Se(mt?.title||Kn(r.title),he+576,61,46,a,1e3),Vt){qt(28,28,525,ce-56,34,"#102d40","#245062");const fe=mt.object;Se(mt.article?"目标档案":"当前位置",290,87,32,o,438);const be=mt.color,Xe=rt.createRadialGradient(256,173,7,293,224,109);Xe.addColorStop(0,"#ffffff"),Xe.addColorStop(.33,be),Xe.addColorStop(1,"#061522"),rt.fillStyle=Xe,rt.beginPath(),rt.arc(290,219,90,0,gs),rt.fill(),rt.strokeStyle=o,rt.lineWidth=3,rt.beginPath(),rt.ellipse(290,219,163,47,-.34,0,gs),rt.stroke(),Se(fe.name,290,366,55,a,468),Se(fe.kind+"   ·   "+mt.range,290,429,32,o,466),rt.textAlign="left",rt.textBaseline="middle",rt.fillStyle=a,rt.font="34px system-ui,sans-serif";let Fe="",dn=508;for(const nn of fe.info)rt.measureText(Fe+nn).width>446&&(rt.fillText(Fe,70,dn),Fe="",dn+=49),Fe+=nn;rt.fillText(Fe,70,dn),Se(v.source==="controller"?"扳机推进   ·   A / X 导航":"翻掌导航   ·   右捏推进",290,828,30,o,452)}for(const[fe,be]of at.entries())be.text&&(qt(be.x,be.y,be.w,be.h,r.sides===4?8:36,fe===pt?o:s,fe===pt?a:o),Se(be.text,be.x+be.w/2,be.y+be.h/2,41,fe===pt?s:a,320));const jn={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[v.source];Se(Kn(jn)+"  ·  "+Kn(v.source==="controller"?"B / Y 确认|B / Y to select":"停留 1 秒|Hold 1 s"),he+543,ce/2,33,o,300),Se(Kn("移出 1 秒收起|Aim away 1 s to hide"),he+901,ce/2,29,o,358);const We=mt?.hint||Kn(v.source==="controller"&&r.controllerHint||r.hint);if(mt?.article)Se("选择「飞往目标」启航   ·   从星图选择其他目的地",he+576,ce-72,31,o,1030);else if(We.length<=34)Se(We,he+576,ce-72,31,a,1050);else{const fe=Math.ceil(We.length/2);Se(We.slice(0,fe),he+576,ce-92,29,a,1050),Se(We.slice(fe),he+576,ce-52,29,a,1050)}j.map.needsUpdate=!0}const tt=new i.Quaternion,ot=d(),vt=d();function Q(pt,mt){if(tt.copy(pt.quaternion).invert(),ot.copy(mt.position).sub(pt.position).applyQuaternion(tt),vt.set(0,0,-1).applyQuaternion(mt.orientation).applyQuaternion(tt),vt.z>=-.001||ot.z<=0)return-2;if(h.copy(ot).addScaledVector(vt,-ot.z/vt.z),pt===Lt)return h.lengthSq()<.0225?6:-2;const Nt=(h.x/b+.5)*R,rt=(.5-h.y/z)*ce;return Nt<0||rt<0||Nt>R||rt>ce?-2:at.findIndex(qt=>qt.text&&Nt>=qt.x&&Nt<=qt.x+qt.w&&rt>=qt.y&&rt<=qt.y+qt.h)}function K(pt,mt,Nt,rt,qt){pt.quaternion.copy(mt.orientation),pt.position.set(Nt,rt,qt).applyQuaternion(pt.quaternion).add(l)}function xt(){v.menu=!1,k=!0,x(null,0),T(null,0),st=-1}function Ht(pt){xt(),v.menu=!0,r.menuOpen?.(),K(Ut,pt,0,0,-1.25),r.release?.()}function xe(pt,mt=t.xr.getFrame()){if(!v.active||!mt||!Ot)return!1;const Nt=mt.getViewerPose(Ot)?.transform;if(!Nt||S.visibilityState!=="visible")return It(),!1;l.copy(Nt.position),m=Nt,v.dt=I?Math.min(.05,Math.max(0,(pt-I)/1e3)):0,(pt-I>550||I>pt)&&(Mt(),r.release?.()),I=pt,U&&(g.copy(l),K(Lt,Nt,.87,-.56,-1.26),Lt.quaternion.setFromUnitVectors(f.set(0,0,1),h.subVectors(l,Lt.position).normalize()),U=!1);const rt=Array.from(S.inputSources),{pointer:qt,active:Se,changed:jn}=w.sample(pt,mt,Ot,rt,C,l);r.gloves?.draw(mt,Ot,rt,qt?Se:null);const We=!!qt&&C===qt.s;C=null,jn&&(Mt(),k=!qt,r.release?.());let fe={},be,Xe=!1,Fe=!1,dn=!1,nn=!1,ii=!1,Qr=!1,ts=0,es=0,A=0;const F=v.menu?Ut:Lt;if(qt){nn=!!qt.buttons[0]?.pressed||We,ii=!!qt.buttons[5]?.pressed;const ne=rt.some(Ct=>lc(Ct)&&Ct.handedness==="left");for(const{s:Ct,buttons:Te,axes:re}of Se)if(dn||=!!Te[4]?.pressed,Qr||=!!Te[1]?.pressed,re.length>=2){const Je=ah(re[re.length-2]),xi=-ah(re[re.length-1]);Ct.handedness==="right"&&ne?A=Je:(ts=Je,es=xi)}}else for(const ne of rt)if(ne.hand){const Ct=Gv(mt,ne,Ot,E.get(ne));E.set(ne,Ct),ne.handedness==="left"?Fe||=Ct:Xe||=Ct}else ne.targetRayMode==="gaze"&&(be=mt.getPose(ne.targetRaySpace,Ot)?.transform);Fe||Xe?M.reset():qt||(fe=M.sample(pt,mt,Ot,rt,Nt));const G=Fe||Xe||ii||V,X=G&&!B,O=(Fe||ii)&&!v.primaryHeld;v.primaryHeld=Fe||ii,B=G,!G&&!Qr&&!ts&&!es&&(k=!1);const Z=dn&&!Y;Y=dn;const ut=qt?.ray||ae||be||Nt;v.source=qt?"controller":ae?"select":be?"gaze":"head";const _t=qt&&!v.menu?-2:Q(F,ut),gt=_t!==-2,Ft=(X||V)&&(!k||jn&&!!qt);ae=null,V=!1;const zt=x(!qt&&_t>=0?v.source+_t:null,pt,Ft);nn?v.menu&&xt():Z?v.menu?xt():Ht(Nt):v.menu?T(gt?null:"away",pt).fire?xt():_t>=0&&(qt?Ft:zt.fire)&&(nt=pt,at[_t].run(),_t<Bt&&r.dismiss?.()&&xt(),k=!0):fe.open?Ht(Nt):zt.fire&&Ht(ut);const Dt=F===(v.menu?Ut:Lt)&&gt;if(st=Dt?_t:-1,Lt.visible=!v.menu&&!qt,Ut.visible=v.menu,Me.scale.setScalar(1+.05*Math.sin(pt*.003)),Tt.m.position.z=.031+.006*Math.sin(pt*.003),bt.m.visible=v.menu,v.menu&&(N(st),K(bt.m,Nt,0,0,-1.16),bt.m.rotateZ(.14*Math.sin(pt*.004)),bt.m.scale.setScalar(1+.1*Math.sin(pt*.005)+(pt-nt<230?.2:0))),v.trackingLabel=!v.menu&&!gt&&!fe.anchor&&!Z,q.visible=!!qt,Rt.copy(ut.position),it.set(0,0,-1).applyQuaternion(ut.orientation),$.m.visible=Dt||v.menu||!!qt,$.m.visible){const ne=Dt?h.applyQuaternion(F.quaternion).add(F.position).distanceTo(ut.position):v.menu?1.24:3;v.placeCursor(ne),$.m.quaternion.copy(Nt.orientation),dt($,Dt?zt.progress:0)}St.m.visible=!v.menu&&!!fe.anchor,St.m.visible&&(St.m.position.copy(fe.anchor),St.m.position.y+=.055,St.m.quaternion.copy(Nt.orientation),dt(St,fe.progress));const Yt=!v.menu&&!k&&!gt&&!fe.anchor&&!Z;Yt&&Math.abs(A)>.7&&!W&&(v.turn-=Math.sign(A)*Math.PI/6),W=Math.abs(A)>.42,n.getWorldDirection(_);const de=Math.atan2(-_.x,-_.z)+v.turn;p.setFromAxisAngle(y,de),u.quaternion.copy(p),u.position.copy(n.position).sub(h.copy(g).applyQuaternion(p)),v.orientation.copy(Nt.orientation).premultiply(p),v.head.copy(l).applyQuaternion(p).add(u.position),v.look.set(0,0,-1).applyQuaternion(v.orientation),v.rayOrigin.copy(Rt).applyQuaternion(p).add(u.position),v.rayDirection.copy(it).applyQuaternion(p),f.copy(it),v.aim=Math.atan2(f.x,-f.z)-v.turn,v.aim=Math.atan2(Math.sin(v.aim),Math.cos(v.aim)),v.elevation=f.y,v.action=Yt&&(Fe||ii||v.source==="select"),v.pressed=!nn&&Yt&&(O||v.source==="select"),v.grip=(Yt||nn)&&Qr,v.steer=Yt&&!nn?ts:0,v.thrust=nn?1:Yt?Xe?.65:es:0;const we=Math.cos(v.aim),ye=Math.sin(v.aim);return v.x=v.steer*we+v.thrust*ye,v.y=v.thrust*we-v.steer*ye,v.drive=v.steer||(v.thrust?Math.sign(v.aim)*Math.min(1,Math.max(0,Math.abs(v.aim)-.09)*1.6):0),se=t.getRenderTarget(),t.xr.enabled=!1,r.input?.(v),!0}function ue(){if(!v.active)return;if(u.updateMatrixWorld(!0),t.getRenderTarget()!==se&&t.setRenderTarget(se),t.xr.enabled=!0,t.autoClear=!0,!t.reversedDepthBuffer||!t.backend?.isWebGLBackend){t.render(e,c);return}const pt=t.xr,mt=pt.cameraAutoUpdate;pt.updateCamera(c);for(const Nt of pt.getCamera().cameras){const{near:rt,far:qt,projectionMatrix:Se}=Nt;Se.elements[10]=rt/(qt-rt),Se.elements[14]=rt*qt/(qt-rt),Nt.projectionMatrixInverse.copy(Se).invert()}pt.cameraAutoUpdate=!1;try{t.render(e,c)}finally{pt.cameraAutoUpdate=mt}}return v}const ht=i=>document.getElementById(i),Gt=new cv,Kc=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),Ui=new Vf({logarithmicDepthBuffer:!0,antialias:!Kc,powerPreference:"high-performance",alpha:!1});document.body.prepend(Ui.domElement);const Hs=Ui.domElement,Zs=new pf,oe=new vn(60,1,.036,6e3);oe.rotation.order="YXZ";oe.userData.suit=!0;let Bo=Math.min(devicePixelRatio,Kc?1:1.6);function el(){Ui.xr.isPresenting||(Ui.setPixelRatio(Bo),Ui.setSize(innerWidth,innerHeight),oe.aspect=innerWidth/innerHeight,oe.fov=oe.aspect<1?82:60,oe.updateProjectionMatrix())}el();window.addEventListener("resize",el);const cc=Dv(Zs,oe,Kc),qv=ov(Zs);let sr=!0,nr=null,nl=!1,Qn,uc=!1,ee=ct.station,Br=0;const Yv={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},il=i=>Yv[i.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][i.section],Vr=new Set;function jr(){Vr.clear(),nr=null,nl=!1}window.addEventListener("blur",jr);document.addEventListener("visibilitychange",jr);function Kr(i){const t=ht("power");t.value=String(i),t.style.setProperty("--level",(3+Number(t.value))/7*100+"%"),Gt.throttle=10**t.value,Gt.locate(),ht("factor").textContent="×"+Number(Gt.throttle.toPrecision(2))}ht("less").onclick=()=>Kr(Number(ht("power").value)-.5);ht("more").onclick=()=>Kr(Number(ht("power").value)+.5);ht("power").oninput=i=>Kr(i.target.value);Hs.onwheel=i=>Kr(Number(ht("power").value)-Math.sign(i.deltaY)*.18);Hs.onpointerdown=i=>{if(!ht("panel").hidden){Oi();return}nr=[i.clientX,i.clientY],Hs.setPointerCapture(i.pointerId)};Hs.onpointermove=i=>{nr&&(oe.rotation.y-=(i.clientX-nr[0])*.004,oe.rotation.x=ze.clamp(oe.rotation.x-(i.clientY-nr[1])*.004,-1.57079,1.57079),nr=[i.clientX,i.clientY])};Hs.onlostpointercapture=()=>nr=null;ht("fly").onpointerdown=i=>{nl=!0,i.currentTarget.setPointerCapture(i.pointerId)};ht("fly").onlostpointercapture=()=>nl=!1;window.onkeydown=i=>{if(i.code==="Escape"){Oi(),_i();return}i.repeat||(i.code==="KeyM"&&(ht("panel").hidden?rl():Oi()),i.code==="KeyH"&&(ht("hud").hidden=!ht("hud").hidden),i.code==="KeyF"&&(uc=!uc,hd()),i.code==="KeyV"&&rd(),i.code==="Space"&&(_i(),i.preventDefault()),i.code==="Home"&&Bi(ct.station),ht("panel").hidden&&Vr.add(i.code))};window.onkeyup=i=>Vr.delete(i.code);const $c=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+i+"</svg>",Jc={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function Zr(i,t,e,n=!1){const r=document.createElement("button");r.id=i,r.title=t,r.setAttribute("aria-label",t),r.innerHTML=$c(Jc[i]),r.onclick=e,r.classList.toggle("active",n),ht("tools").append(r)}function rd(){oe.userData.suit=!oe.userData.suit,ht("suit").classList.toggle("active",oe.userData.suit)}function sd(){sr=!sr,ht("labels").classList.toggle("active",sr)}Zr("labels","天体标注",sd,!0);Zr("suit","切换第一 / 第三人称 (V)",rd,!0);Zr("sound","太空氛围音",jv);Zr("settings","飞行设置",()=>{Qs('<small>SIMULATION</small><h2>飞行设置</h2><h3>天体运转倍率</h3><p>调节行星自转和公转。自动航行时锁定轨道，抵达后恢复。背包速度由主界面下方滑杆控制。</p><div class="quick">'+Yf.map(e=>'<button data-rate="'+e+'">'+(e?"× "+e:"暂停")+"</button>").join("")+'</div><button class="secondary" id="body">切换第一人称身体显隐</button>');const i=document.querySelectorAll("[data-rate]"),t=e=>{Xn.rate=e,i.forEach(n=>n.classList.toggle("chosen",Number(n.dataset.rate)===e))};t(Xn.rate),i.forEach(e=>e.onclick=()=>t(Number(e.dataset.rate))),ht("body").onclick=()=>{oe.userData.hideBody=!oe.userData.hideBody,Oi()}});Zr("help","操作指南",Kv);Zr("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Qc("当前浏览器不支持全屏")));ht("atlas").innerHTML=$c(Jc.map)+"星图导航";ht("atlas").onclick=rl;ht("here").onclick=()=>Zc(ee);ht("stop").onclick=_i;ht("close").onclick=Oi;let Ye,Qi,ir,ys=!1;function jv(){if(!Ye){Ye=new AudioContext,Qi=Ye.createGain(),Qi.gain.value=0,Qi.connect(Ye.destination);for(let r of[55,82.51,110.22,164.96,220.21,329.38]){const s=Ye.createOscillator(),o=Ye.createGain();s.frequency.value=r,s.connect(o),o.gain.value=3/r,o.connect(Qi),s.start()}const i=Ye.createBuffer(1,Ye.sampleRate*2,Ye.sampleRate),t=i.getChannelData(0);for(let r=0;r<t.length;r++)t[r]=Math.random()*2-1;const e=Ye.createBufferSource(),n=Ye.createBiquadFilter();n.frequency.value=490,e.loop=!0,e.buffer=i,ir=Ye.createGain(),ir.gain.value=0,e.connect(n).connect(ir).connect(Qi),e.start()}ys=!ys,Ye.resume(),Qi.gain.setTargetAtTime(ys?.8:0,Ye.currentTime,.18),ht("sound").classList.toggle("active",ys)}function Qs(i){jr(),ht("panel").hidden=!1,ht("content").innerHTML=i,ht("panel").scrollTop=0;for(const t of document.querySelectorAll("[data-stop]"))t.onclick=()=>Ca(t.dataset.stop)}function Oi(){ht("panel").hidden=!0}function Ca(i){const[,t,e]=gr[i];Bi(ct[t],e?i:!1)}function od(i){return'<div class="quick">'+i.map(t=>'<button data-stop="'+t+'">'+gr[t][0]+"</button>").join("")+"</div>"}function rl(){let i="<small>STAR ATLAS</small><h2>星图导航</h2>"+od(["cabin","system","earthMoon","rings","lab","arm","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[t,e]of wa.entries()){i+="<h3>"+e+"</h3>";for(const n of Ke.filter(r=>r.section===t))i+='<button class="row" data-id="'+n.id+'"><i class="orb" style="--dot:'+il(n)+'"></i>'+n.name+"<span>"+Rn(n.d)+"</span> ›</button>"}Qs(i);for(const t of document.querySelectorAll(".row"))t.onclick=()=>Zc(ct[t.dataset.id])}function Zc(i){Qs('<button class="back">‹ 星图导航</button><small>'+i.kind+"</small><h2>"+i.name+"</h2><p>"+i.info+"</p>"+od(Da(i))+"<h3>距目标中心</h3>"+Rn(i.d)+(Hr(i)?"<h3>参考半径</h3>"+Rn(i.r):"")+'<button id="go" class="primary">'+$c(Jc.map)+"飞往"+i.name+'</button><button id="look" class="secondary">对准目标</button>'),document.querySelector(".back").onclick=rl,ht("go").onclick=()=>Bi(i),ht("look").onclick=()=>{_i(),Oi(),Qn=i,oe.lookAt(i.delta),sr=!0,ht("labels").classList.add("active")}}function Kv(){Qs(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发，全空间可从控制面板开始。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率。旅途中可以随时接管方向。</p>
  <h3>全空间</h3><p>右手捏合沿视线飞，左手捏合选取标注。翻掌或注视右下角徽记一秒打开导航。手柄按住扳机始终向前，侧握加速，A / X 开关导航，B / Y 查看目标或确认。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),ht("home").onclick=()=>Bi(ct.station)}let lh;function Qc(i){ht("message").textContent=i,ht("message").hidden=!1,clearTimeout(lh),lh=setTimeout(()=>ht("message").hidden=!0,4e3)}let hn=-1,ei=!1,Vs=0;function ad(){hn=-1,ei=!1,Vs=0,ht("journey").hidden=!0,ht("tour").hidden=!1}function tu(){ei=!ei,ht("pause").textContent=ei?"继续":"暂停"}function Gs(){if(hn+1===Di.length){_i();return}ei&&tu();const[i,t,e]=Di[++hn],n=ct[i];ht("journey").hidden=!1,ht("tour").hidden=!0,ht("stage").textContent=hn+1+" / "+Di.length+"　"+(gr[e]?.[0]||(e===!0?"旅行者金唱片":n.name)),ht("caption").textContent=t,ht("skip").textContent=hn===Di.length-1?"完成":"下一站",ht("pause").textContent="暂停",Vs=0,hn===0&&ee===n&&n.d<.08&&!Gt.route&&!Gt.cabin?(ht("special").replaceChildren(),Pa="",Qn=n,Vs=4):Bi(n,e,!0)}ht("tour").onclick=Gs;ht("pause").onclick=tu;ht("leaveTour").onclick=_i;ht("skip").onclick=Gs;function _i(){ad(),Gt.route=null,Gt.speed=0,ht("path").hidden=!0}function Bi(i,t=!1,e=!1){e||ad(),Oi(),jr(),Qn=i,Gt.goto(i,t),cc.prepare(i,t),ht("path").hidden=e,ht("target").textContent="飞往 "+i.name,ht("special").replaceChildren(),Pa=""}function hc(i){if(i.id==="tri"){const t=i.obj.userData;t.start=t.start==null?Br:null,Qc(t.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(i.id==="voyager"){if(Kt.active){Bi(i,!0);return}Qs('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),ht("zoom").onclick=()=>Bi(i,!0),ht("ping").onclick=()=>cd(ht("answer"))}}let ld="";function cd(i){const t=n=>{ld=n,i?i.textContent=n:Qc(n)};t("上行信号已发送 · 等待模拟回波…");const e=Rn(ct.voyager.d);if(ys)for(const[n,r]of[[0,740],[.11,990],[1.45,1100],[1.58,830]]){const s=Ye.createOscillator(),o=Ye.createGain(),a=Ye.currentTime+n;s.frequency.value=r,s.connect(o).connect(Qi),o.gain.setValueAtTime(.07,a),o.gain.exponentialRampToValueAtTime(.001,a+.13),s.start(a),s.stop(a+.15)}setTimeout(()=>t("收到模拟遥测 · 日心速度 17 km/s · 相距 "+e),1450)}let ud="",Pa="";function hd(){const i=ee;if(ht("region").textContent=wa[i.section]+"  /  "+i.kind,ht("place").textContent=Gt.cabin?"天和核心舱":i.name,ht("meta").textContent=(i.id==="station"?"轨道高度 "+Rn(ct.earth.d-ct.earth.r):Hr(i)?"距表面 "+Rn(Math.max(0,i.d-i.r)):"距中心 "+Rn(i.d))+(uc?" · "+ud:""),!Gt.route){const t=hn<0&&!Gt.speed?Gt.cabin?"home":i.id:"";if(Pa!==t){if(Pa=t,ht("special").replaceChildren(),t)for(const e of Da(i)){const n=document.createElement("button");n.textContent=gr[e][0],n.onclick=()=>Ca(e),ht("special").append(n)}if(t==="voyager"||t==="tri"){const e=document.createElement("button");if(e.textContent=t==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信",e.onclick=()=>hc(i),ht("special").append(e),t==="tri"){const n=document.createElement("button");n.textContent="从轨道看",n.onclick=()=>Ca("outside"),ht("special").append(n)}}}}}let zn="main",eu=0,fc=!1,ci=null,Xl=0,Ki=0;const Do=i=>()=>{zn=i},ch=i=>()=>{eu=Ke.indexOf(i),zn="info"},Ai=i=>()=>{fc=!0,i()},_n=i=>[gr[i][0],Ai(()=>Ca(i))],Da=i=>({station:[Gt.cabin?"home":"cabin"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:["moon","earthMoon"],tris:["lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"]})[i.id]||[];function $v(){const i=Ke[eu],t=l=>Array.from({length:9},(f,h)=>l[h]||["",()=>{}]),e=["主菜单",Do("main")],n=["星图导航",Do("groups")],r=["操作帮助",Do("help")],s=["飞行设置",Do("settings")],o=["本站介绍",ch(ee)],a=ee.id==="tri"?[["展开 / 收回",Ai(()=>hc(ee))],_n("outside")]:ee.id==="voyager"?[["近看唱片",Ai(()=>hc(ee))],["模拟通信",()=>cd()]]:Da(ee).map(_n),u=Kt.source==="controller",c=u?"扳机前进 · 侧握加速 · A / X 导航 · B / Y 查看或确认":"翻掌一秒开星图 · 右捏飞行 · 左捏选取 · 注视按钮一秒确认",d=(l,f,h,g=!1)=>{const _=g?i:ee;return{title:l,hint:f,actions:t(h),article:g,object:_,color:il(_),range:Rn(_.d)}};if(zn==="groups")return d("星图导航   /   "+Ke.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...wa.map((l,f)=>[l,()=>{Xl=f,Ki=0,zn="catalog"}]),_n("system"),_n("galaxy"),_n("core"),e]);if(zn==="catalog"){const l=Ke.filter(f=>f.section===Xl);return d(wa[Xl]+"  /  "+(1+Ki/6)+" · "+Math.ceil(l.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...t(l.slice(Ki,Ki+6).map(f=>[f.name,ch(f)])).slice(0,6),n,l.length>6?[Ki?"上一页":"下一页",()=>{Ki=Ki?0:6}]:r,e])}return zn==="info"?d(i.name+"  /  "+i.kind+"  ·  "+Rn(i.d),i.info,[["飞往目标",Ai(()=>Bi(i))],n,e,...i===ee?a:Da(i).map(_n)],!0):zn==="settings"?d("天体运转  ×"+Xn.rate+"    /    背包  ×"+Number(Gt.throttle.toPrecision(2)),"前两行调自转和公转，0 为暂停。底行单独调节背包推力。自动航行时锁定轨道，到站恢复。",[...Yf.map(l=>[(l===Xn.rate?"✓ ":"")+(l?"运转 ×"+l:"暂停运转"),()=>Xn.rate=l]),["推力 ÷ 10",()=>Kr(Number(ht("power").value)-1)],["推力 × 10",()=>Kr(Number(ht("power").value)+1)],e]):zn==="help"?d("操作帮助  /  "+(u?"手柄":"手势"),c+"。从星图选地点看介绍，抵达后再开面板进入近景。",[n,o,s,[oe.userData.hideBody?"显示身体":"隐藏身体",()=>oe.userData.hideBody=!oe.userData.hideBody],[sr?"关闭标注":"开启标注",sd],e,_n("cabin"),_n("rings"),_n("lab")]):hn>=0?d("自动漫游  "+(hn+1)+" / "+Di.length,Di[hn][1],[[ei?"继续":"暂停",Ai(tu)],["下一站",Ai(Gs)],["自由飞行",Ai(_i)],n,o,r,...a]):d("星图导航  /  "+(Gt.cabin?"天和核心舱":ee.name),ee.id==="voyager"&&ld||c,[n,o,r,a[0]||_n("system"),a[1]||_n("galaxy"),ee.id==="milky"?_n("arm"):_n("core"),[Gt.route?"停止航行":"自动漫游",Ai(Gt.route?_i:Gs)],s,[oe.userData.hideBody?"显示身体":"隐藏身体",()=>oe.userData.hideBody=!oe.userData.hideBody]])}const dc=Uv(),Kt=Xv(X_,Ui,Zs,oe,{title:"星海漫游",atlas:!0,gloves:dc,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"右捏飞行 · 左捏选取",actions:[["星图",rl],["速度",()=>{}],["互动",()=>{}]],page:$v,menuOpen:()=>{zn="main"},dismiss:()=>{const i=fc;return fc=!1,i},enter:()=>{Oi(),jr(),zn="main",oe.rotation.set(0,0,0),ht("hud").hidden=!0},leave:()=>{ht("hud").hidden=!1,el()},release:jr,resolution:.81}),fd=[];for(let i=-12;i<=12;i++){const t=document.createElement("i");i%3===0&&(t.className="major"),ht("ticks").append(t),fd.push(t)}for(const i of Ke){const t=document.createElement("button");t.style.setProperty("--dot",il(i)),t.innerHTML="<i></i>"+i.name+"<small></small>",t.onclick=()=>Zc(i),t.hidden=!0,i.tag=t,ht("markers").append(t)}function Jv(i){const t=gi(512,104,n=>{n.fillStyle="#05121ecc",n.beginPath(),n.roundRect(0,0,512,104,32),n.fill(),n.fillStyle=il(i),n.beginPath(),n.arc(47,52,12,0,Math.PI*2),n.fill(),n.fillStyle="white",n.font="600 57px system-ui",n.textBaseline="middle",n.fillText(i.name,84,52,411)}),e=new ke(new Ln(1,1),new Le({map:t,transparent:!0,depthTest:!1,depthWrite:!1}));e.scale.set(.68,.14,1),e.renderOrder=8e3,Zs.add(e),i.sprite=e}const _s=lt(),uh=lt(),un=lt(),$i=[],hh=new Un;function fh(){const i=ci;$i.length=0,ci=null;let t=1/0,e=1/0;for(const r of Ke)r.wasShown=r.show,r.show=!1;const n=Kt.active&&Kt.source==="controller";if(n&&Kt.trackingLabel&&!Gt.cabin){for(const r of Ke){if(!r.obj?.visible||r.id==="milky"&&ct.sun.d<Re*18e3)continue;un.subVectors(r.obj.position,Kt.rayOrigin);const s=r.obj.scale.x*(r.id==="station"||r.id==="voyager"?r.r*1e3:1),o=un.dot(Kt.rayDirection),a=un.lengthSq()-o*o;if(o<=0||a>s*s)continue;const u=o-Math.sqrt(s*s-a),c=u*r.d/r.obj.position.length();u>0&&c<e&&(ci=r,t=u,e=c)}ci&&(t=Math.min(3,t))}if(!n&&sr&&!Gt.cabin&&!Gt.speed&&!Gt.route&&ct.voyager.d>.0025){const r=ct.sun.d>Re*14e3,s=r?[Qn,ee,ct.hole,...Ke]:[Qn,ee,ct.moon,ct.sun,ct.earth,...Ke];hh.copy(oe.quaternion).invert();for(const o of s)if(!(!o||o.show||!o.d||$i.length>=3)&&!(r&&o.id==="sun")&&!(o===ee&&o.d/o.r<1.45)&&!(ee===ct.station&&o!==ee&&o.r/o.d<.04)&&!((ee.id==="tri"||ee.id==="voyager")&&o!==ee)&&!(o===ee&&ee.id==="tri")&&!(Math.abs(ct.sun.delta.y)>14e5&&ct.sun.d<8e7&&o!==ct.sun)&&!(o!==ee&&o!==Qn&&(r&&o.section<4&&o.id!=="sun"||o.id==="milky"&&o.d<o.r*.7||o.d>Re*1e3&&ee.section<4&&!r||o.section===3&&o.id!=="voyager"&&ct.sun.d<Oo*60||o.section===2&&o.kind==="卫星"&&o.d>Oo*.3||o.d>Oo*6&&o.r/o.d<1e-6&&ee.section<3&&o.id!=="voyager"||o.id==="station"&&o.d>1e4))&&(un.copy(o.delta).normalize(),!Ke.some(a=>a!==o&&Hr(a)&&a.obj?.visible&&a.d<o.d&&a.delta.dot(un)>a.d*Math.sqrt(Math.max(0,1-(a.angularRadius??a.r/a.d)**2)))))if(Kt.active){if(o!==Qn&&o!==ee&&un.dot(Kt.look)<.98||(o===ee&&(un.y+=.37),un.normalize(),Kt.menu||un.dot(Kt.look)<(o.wasShown?.28:.37))||$i.some(c=>c.dot(un)>(o.wasShown?.976:.97)))continue;o.sprite||Jv(o);const a=o.sprite;a.position.copy(un).multiplyScalar(3).add(Kt.head),a.lookAt(Kt.head);const u=Iv(a,Kt.rayOrigin,Kt.rayDirection,o===i?.009:0);Kt.trackingLabel&&u<t&&(ci=o,t=u),o.show=!0,$i.push(un.clone())}else{if(_s.copy(un).applyQuaternion(hh),_s.z>=0)continue;_s.applyMatrix4(oe.projectionMatrix);let a=innerWidth*(.5+_s.x*.5)+21,u=innerHeight*(.5-_s.y*.5)-48;(o===ee||o.d<o.r*5)&&(a+=Math.min(106,innerWidth*.095),u-=Math.min(innerHeight*.185,innerHeight*o.r/o.d*.45));const c=innerWidth<690?113:184;if(a<26||u<88||a>innerWidth-40||u>innerHeight-(innerWidth<690?219:165)||(a=Math.min(a,innerWidth-c),$i.some(f=>Math.abs(f.x-a)<202&&Math.abs(f.y-u)<55))||$i.length>=(innerWidth<690?3:6))continue;$i.push({x:a,y:u}),o.show=!0,o.tag.style.transform="translate("+a.toFixed(1)+"px,"+u.toFixed(1)+"px)";const d=o.tag.lastChild,l=Rn(o.d);d.textContent!==l&&(d.textContent=l)}}ci&&Kt.placeCursor(t);for(const r of Ke)r.sprite&&(r.sprite.visible=Kt.active&&r.show,r.sprite.material.color.setHex(r===ci?8781789:16777215)),Kt.active||(r.tag.hidden=!r.show)}let dh=0,ph=0,mh=0,ql=0,Lo=0,Yl=0;const Zv=lt(0,1,0),Or=lt();function dd(){const i=Gt.speed;ht("speed").textContent=Kf(ei?0:i);const t=Qn||ee,{angle:e,behind:n,aligned:r}=$f(t.delta,oe.quaternion),s=ht("pointer");s.hidden=r||!sr,s.hidden||(s.style.left=50+30*Math.sin(e)+"%",s.style.top=49-24*Math.cos(e)+"%",s.firstElementChild.style.transform="rotate("+(e-Math.PI/2)+"rad)",s.lastElementChild.textContent=t.name+(n?" · 身后":"")),ht("state").textContent=ei?"暂停":!Gt.route&&!i&&ee.id==="voyager"?"跟飞":Jf(Gt);const o=(-oe.rotation.y*180/Math.PI%360+360)%360;ht("bearing").textContent=String(Math.round(o)%360).padStart(3,"0")+"°",fd.forEach((a,u)=>a.style.left=50+(u-12-o%15/5)*5+"%"),Gt.route&&(document.querySelector("progress").value=Gt.route.p),hd()}function pd(i,t){if(Kt.active&&!Kt.begin(i,t))return;const e=Math.min(.05,Math.max(0,(i-dh)/1e3));if(dh=i,Br+=e,Lo++,i-ql>=1200){const o=Lo*1e3/(i-ql);ud=Math.round(o)+" FPS",!Kt.active&&o<49&&Lo>10&&Bo>.8&&!document.hidden?++Yl>=2&&(Bo=Math.max(.8,Bo*.85),el(),Yl=0):Yl=0,ql=i,Lo=0}if(Kt.active){const o=Kt.aim-oe.rotation.y;uh.copy(Kt.rayDirection),Or.copy(uh).multiplyScalar(Kt.thrust).addScaledVector(un.set(Math.cos(o),0,Math.sin(o)),Kt.steer),fh(),Kt.pressed&&(ci||Kt.source==="controller")&&(eu=Ke.indexOf(ci||ee),Or.setScalar(0),Kt.openMenu(),zn="info")}else{const o=a=>Number(Vr.has("Key"+a));Or.set(o("D")-o("A"),0,o("S")-o("W")-Number(nl)).applyQuaternion(oe.quaternion),Or.y+=o("E")-o("Q")}Or.lengthSq()&&(Gt.route||hn>=0)&&_i();const n=!Kt.menu&&!ei&&ht("panel").hidden&&(Kt.active||!document.hidden);if(n&&Gt.tick(e),n&&hn>=0&&!Gt.route&&(Vs-=e)<=0&&Gs(),Gt.route&&n){const{detail:o,yaw:a}=Gt.route,u=Gt.cruise(e);if(!Kt.active){const c=u||Gt.route.target,d=new Un().setFromRotationMatrix(new pe().lookAt(lt(),c.delta,Zv));oe.quaternion.slerp(d,u?1:1-Math.exp(-e*9))}u&&(ee=u,Qn=u,hn>=0&&(Vs=u===ct.tri?11:5.8,u===ct.tri&&(u.obj.userData.start=Br)),ht("path").hidden=!0,oe.rotation.set(0,a,0),!Kt.active&&["system","earthMoon","rings","arm"].includes(o)&&oe.lookAt(ee.delta))}else n&&Gt.move(Or,e,Kt.grip||Vr.has("ShiftLeft")||Vr.has("ShiftRight"));!Gt.route&&Gt.speed>0&&ee.d>ee.r*5&&ee!==Gt.nearest&&(ee=Gt.nearest);const r=Number(n&&Gt.speed>0);ir&&ir.playing!==r&&(ir.playing=r,ir.gain.setTargetAtTime(r*.34,Ye.currentTime,.09));const s=n?Gt.route?Math.sin(Gt.route.p*Math.PI)**2:r*(.26+.74*Math.min(1,Math.log1p(Gt.speed/Bs)*.25)):0;dc.group.visible=!oe.userData.hideBody&&!Kt.menu,oe.userData.cabin=Gt.cabin,cc.update(Br,Kt,dc.group,e,r,s,Gt.heading,Gt.speed);for(const o of Ke)cc.draw(o,Br);!Kt.active&&i-ph>45&&(fh(),ph=i),!Kt.active&&i-mh>90&&(dd(),mh=i),qv(Br,Kt,Gt,Qn||ee,hn,ei),Kt.active?Kt.draw():Ui.render(Zs,oe)}dd();pd(performance.now());ht("startup").hidden=!0;ht("hud").hidden=!1;Ui.setAnimationLoop(pd);
