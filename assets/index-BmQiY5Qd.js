(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const $a="180",Ih=0,dc=1,Nh=2,Dc=1,Fh=2,ii=3,Ti=0,en=1,ze=2,ai=0,_r=1,Hs=2,pc=3,mc=4,Oh=5,ki=100,zh=101,Bh=102,kh=103,Vh=104,Hh=200,Gh=201,Wh=202,Xh=203,na=204,ia=205,qh=206,Yh=207,jh=208,$h=209,Kh=210,Zh=211,Jh=212,Qh=213,tf=214,ra=0,sa=1,oa=2,yr=3,aa=4,la=5,ca=6,ua=7,Lc=0,ef=1,nf=2,yi=0,rf=1,sf=2,of=3,af=4,lf=5,cf=6,uf=7,Uc=300,Mr=301,Sr=302,ha=303,fa=304,io=306,br=1e3,Hi=1001,Gs=1002,yn=1003,hf=1004,Ps=1005,Fn=1006,qo=1007,Gi=1008,Qn=1009,Ic=1010,Nc=1011,ts=1012,Ka=1013,qi=1014,Kn=1015,ls=1016,Za=1017,Ja=1018,es=1020,Fc=35902,Oc=35899,zc=1021,Bc=1022,On=1023,ns=1026,is=1027,Qa=1028,tl=1029,kc=1030,el=1031,nl=1033,Is=33776,Ns=33777,Fs=33778,Os=33779,da=35840,pa=35841,ma=35842,ga=35843,_a=36196,va=37492,xa=37496,ya=37808,Ma=37809,Sa=37810,ba=37811,Ea=37812,Ta=37813,wa=37814,Aa=37815,Ra=37816,Ca=37817,Pa=37818,Da=37819,La=37820,Ua=37821,Ia=36492,Na=36494,Fa=36495,Oa=36283,za=36284,Ba=36285,ka=36286,ff=3200,df=3201,Vc=0,pf=1,xi="",ln="srgb",Er="srgb-linear",Ws="linear",_e="srgb",ur=7680,gc=519,mf=512,gf=513,_f=514,Hc=515,vf=516,xf=517,yf=518,Mf=519,Va=35044,ro=35048,_c="300 es",Zn=2e3,Xs=2001;class Ar{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xu=1234567;const zs=Math.PI/180,qs=180/Math.PI;function Mi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function Gc(i,t){return(i%t+t)%t}function Rd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Cd(i,t,e){return i!==t?(e-i)/(t-i):0}function Bs(i,t,e){return(1-e)*i+e*t}function Pd(i,t,e,n){return Bs(i,t,1-Math.exp(-e*n))}function Dd(i,t=1){return t-Math.abs(Gc(i,t*2)-t)}function Ld(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ud(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Id(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nd(i,t){return i+Math.random()*(t-i)}function Fd(i){return i*(.5-Math.random())}function Od(i){i!==void 0&&(xu=i);let t=xu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zd(i){return i*zs}function Bd(i){return i*qs}function kd(i){return(i&i-1)===0&&i!==0}function Vd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gd(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),u=o(e/2),c=s((t+n)/2),p=o((t+n)/2),l=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*p,u*l,u*d,a*c);break;case"YZY":i.set(u*d,a*p,u*l,a*c);break;case"ZXZ":i.set(u*l,u*d,a*p,a*c);break;case"XZX":i.set(a*p,u*g,u*f,a*c);break;case"YXY":i.set(u*f,a*p,u*g,a*c);break;case"ZYZ":i.set(u*g,u*f,a*p,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Be={DEG2RAD:zs,RAD2DEG:qs,generateUUID:Mi,clamp:re,euclideanModulo:Gc,mapLinear:Rd,inverseLerp:Cd,lerp:Bs,damp:Pd,pingpong:Dd,smoothstep:Ld,smootherstep:Ud,randInt:Id,randFloat:Nd,randFloatSpread:Fd,seededRandom:Od,degToRad:zd,radToDeg:Bd,isPowerOfTwo:kd,ceilPowerOfTwo:Vd,floorPowerOfTwo:Hd,setQuaternionFromProperEuler:Gd,normalize:ve,denormalize:jn};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Hn{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let u=n[r+0],c=n[r+1],p=n[r+2],l=n[r+3];const d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=u,t[e+1]=c,t[e+2]=p,t[e+3]=l;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(l!==_||u!==d||c!==f||p!==g){let m=1-a;const h=u*d+c*f+p*g+l*_,x=h>=0?1:-1,v=1-h*h;if(v>Number.EPSILON){const S=Math.sqrt(v),b=Math.atan2(S,h*x);m=Math.sin(m*b)/S,a=Math.sin(a*b)/S}const y=a*x;if(u=u*m+d*y,c=c*m+f*y,p=p*m+g*y,l=l*m+_*y,m===1-a){const S=1/Math.sqrt(u*u+c*c+p*p+l*l);u*=S,c*=S,p*=S,l*=S}}t[e]=u,t[e+1]=c,t[e+2]=p,t[e+3]=l}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],u=n[r+1],c=n[r+2],p=n[r+3],l=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+p*l+u*f-c*d,t[e+1]=u*g+p*d+c*l-a*f,t[e+2]=c*g+p*f+a*d-u*l,t[e+3]=p*g-a*l-u*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,u=Math.sin,c=a(n/2),p=a(r/2),l=a(s/2),d=u(n/2),f=u(r/2),g=u(s/2);switch(o){case"XYZ":this._x=d*p*l+c*f*g,this._y=c*f*l-d*p*g,this._z=c*p*g+d*f*l,this._w=c*p*l-d*f*g;break;case"YXZ":this._x=d*p*l+c*f*g,this._y=c*f*l-d*p*g,this._z=c*p*g-d*f*l,this._w=c*p*l+d*f*g;break;case"ZXY":this._x=d*p*l-c*f*g,this._y=c*f*l+d*p*g,this._z=c*p*g+d*f*l,this._w=c*p*l-d*f*g;break;case"ZYX":this._x=d*p*l-c*f*g,this._y=c*f*l+d*p*g,this._z=c*p*g-d*f*l,this._w=c*p*l+d*f*g;break;case"YZX":this._x=d*p*l+c*f*g,this._y=c*f*l+d*p*g,this._z=c*p*g-d*f*l,this._w=c*p*l-d*f*g;break;case"XZY":this._x=d*p*l-c*f*g,this._y=c*f*l-d*p*g,this._z=c*p*g+d*f*l,this._w=c*p*l+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],u=e[9],c=e[2],p=e[6],l=e[10],d=n+a+l;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(p-u)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>l){const f=2*Math.sqrt(1+n-a-l);this._w=(p-u)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>l){const f=2*Math.sqrt(1+a-n-l);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(u+p)/f}else{const f=2*Math.sqrt(1+l-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(u+p)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,u=e._y,c=e._z,p=e._w;return this._x=n*p+o*a+r*c-s*u,this._y=r*p+o*u+s*a-n*c,this._z=s*p+o*c+n*u-r*a,this._w=o*p-n*a-r*u-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const u=1-a*a;if(u<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(u),p=Math.atan2(c,a),l=Math.sin((1-e)*p)/c,d=Math.sin(e*p)/c;return this._w=o*l+this._w*d,this._x=n*l+this._x*d,this._y=r*l+this._y*d,this._z=s*l+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,u=t.w,c=2*(o*r-a*n),p=2*(a*e-s*r),l=2*(s*n-o*e);return this.x=e+u*c+o*l-a*p,this.y=n+u*p+a*c-s*l,this.z=r+u*l+s*p-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,u=e.z;return this.x=r*u-s*a,this.y=s*o-n*u,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tl=new L,yu=new Hn;class Jt{constructor(t,e,n,r,s,o,a,u,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,u,c)}set(t,e,n,r,s,o,a,u,c){const p=this.elements;return p[0]=t,p[1]=r,p[2]=a,p[3]=e,p[4]=s,p[5]=u,p[6]=n,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],u=n[6],c=n[1],p=n[4],l=n[7],d=n[2],f=n[5],g=n[8],_=r[0],m=r[3],h=r[6],x=r[1],v=r[4],y=r[7],S=r[2],b=r[5],w=r[8];return s[0]=o*_+a*x+u*S,s[3]=o*m+a*v+u*b,s[6]=o*h+a*y+u*w,s[1]=c*_+p*x+l*S,s[4]=c*m+p*v+l*b,s[7]=c*h+p*y+l*w,s[2]=d*_+f*x+g*S,s[5]=d*m+f*v+g*b,s[8]=d*h+f*y+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],u=t[6],c=t[7],p=t[8];return e*o*p-e*a*c-n*s*p+n*a*u+r*s*c-r*o*u}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],u=t[6],c=t[7],p=t[8],l=p*o-a*c,d=a*u-p*s,f=c*s-o*u,g=e*l+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=l*_,t[1]=(r*c-p*n)*_,t[2]=(a*n-r*o)*_,t[3]=d*_,t[4]=(p*e-r*u)*_,t[5]=(r*s-a*e)*_,t[6]=f*_,t[7]=(n*u-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const u=Math.cos(s),c=Math.sin(s);return this.set(n*u,n*c,-n*(u*o+c*a)+o+t,-r*c,r*u,-r*(-c*o+u*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wl.makeScale(t,e)),this}rotate(t){return this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wl=new Jt;function Sf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){const i=Ys("canvas");return i.style.display="block",i}const Mu={};function js(i){i in Mu||(Mu[i]=!0,console.warn(i))}function Wd(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Su=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){const i={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_e&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(r.r=Zr(r.r),r.g=Zr(r.g),r.b=Zr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xi?Ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Er]:{primaries:t,whitePoint:n,transfer:Ws,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}const le=Xd();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Cr;class Ef{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=Ys("canvas")),Cr.width=t.width,Cr.height=t.height;const r=Cr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ys("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Si(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qd=0;class il{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Al(r[o].image)):s.push(Al(r[o]))}else s=Al(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ef.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yd=0;const Rl=new L;class qe extends Ar{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=Hi,r=Hi,s=Fn,o=Gi,a=On,u=Qn,c=qe.DEFAULT_ANISOTROPY,p=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Mi(),this.name="",this.source=new il(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=u,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case br:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Gs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case br:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Gs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Uc;qe.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,r=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const u=t.elements,c=u[0],p=u[4],l=u[8],d=u[1],f=u[5],g=u[9],_=u[2],m=u[6],h=u[10];if(Math.abs(p-d)<.01&&Math.abs(l-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(p+d)<.1&&Math.abs(l+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,y=(f+1)/2,S=(h+1)/2,b=(p+d)/4,w=(l+_)/4,R=(g+m)/4;return v>y&&v>S?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=b/n,s=w/n):y>S?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=b/r,s=R/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=w/s,r=R/s),this.set(n,r,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(l-_)*(l-_)+(d-p)*(d-p));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(l-_)/x,this.z=(d-p)/x,this.w=Math.acos((c+f+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tf extends Ar{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new qe(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new il(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends Tf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wc extends qe{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wf extends qe{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $i{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),go.subVectors(this.max,ms),Pr.subVectors(t.a,ms),Dr.subVectors(t.b,ms),Lr.subVectors(t.c,ms),Ui.subVectors(Dr,Pr),Ii.subVectors(Lr,Dr),er.subVectors(Pr,Lr);let e=[0,-Ui.z,Ui.y,0,-Ii.z,Ii.y,0,-er.z,er.y,Ui.z,0,-Ui.x,Ii.z,0,-Ii.x,er.z,0,-er.x,-Ui.y,Ui.x,0,-Ii.y,Ii.x,0,-er.y,er.x,0];return!Cl(e,Pr,Dr,Lr,go)||(e=[1,0,0,0,1,0,0,0,1],!Cl(e,Pr,Dr,Lr,go))?!1:(_o.crossVectors(Ui,Ii),e=[_o.x,_o.y,_o.z],Cl(e,Pr,Dr,Lr,go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const fi=[new L,new L,new L,new L,new L,new L,new L,new L],Gn=new L,mo=new $i,Pr=new L,Dr=new L,Lr=new L,Ui=new L,Ii=new L,er=new L,ms=new L,go=new L,_o=new L,nr=new L;function Cl(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){nr.fromArray(i,s);const a=r.x*Math.abs(nr.x)+r.y*Math.abs(nr.y)+r.z*Math.abs(nr.z),u=t.dot(nr),c=e.dot(nr),p=n.dot(nr);if(Math.max(-Math.max(u,c,p),Math.min(u,c,p))>a)return!1}return!0}const jd=new $i,gs=new L,Pl=new L;class Ki{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):jd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);const e=gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(gs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(Pl)),this.expandByPoint(gs.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const di=new L,Dl=new L,vo=new L,Ni=new L,Ll=new L,xo=new L,Ul=new L;class rl{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Dl.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(Dl);const s=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=Ni.dot(this.direction),u=-Ni.dot(vo),c=Ni.lengthSq(),p=Math.abs(1-o*o);let l,d,f,g;if(p>0)if(l=o*u-a,d=o*a-u,g=s*p,l>=0)if(d>=-g)if(d<=g){const _=1/p;l*=_,d*=_,f=l*(l+o*d+2*a)+d*(o*l+d+2*u)+c}else d=s,l=Math.max(0,-(o*d+a)),f=-l*l+d*(d+2*u)+c;else d=-s,l=Math.max(0,-(o*d+a)),f=-l*l+d*(d+2*u)+c;else d<=-g?(l=Math.max(0,-(-o*s+a)),d=l>0?-s:Math.min(Math.max(-s,-u),s),f=-l*l+d*(d+2*u)+c):d<=g?(l=0,d=Math.min(Math.max(-s,-u),s),f=d*(d+2*u)+c):(l=Math.max(0,-(o*s+a)),d=l>0?s:Math.min(Math.max(-s,-u),s),f=-l*l+d*(d+2*u)+c);else d=o>0?-s:s,l=Math.max(0,-(o*d+a)),f=-l*l+d*(d+2*u)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,l),r&&r.copy(Dl).addScaledVector(vo,d),f}intersectSphere(t,e){di.subVectors(t.center,this.origin);const n=di.dot(this.direction),r=di.dot(di)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,u=n+o;return u<0?null:a<0?this.at(u,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,u;const c=1/this.direction.x,p=1/this.direction.y,l=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),p>=0?(s=(t.min.y-d.y)*p,o=(t.max.y-d.y)*p):(s=(t.max.y-d.y)*p,o=(t.min.y-d.y)*p),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),l>=0?(a=(t.min.z-d.z)*l,u=(t.max.z-d.z)*l):(a=(t.max.z-d.z)*l,u=(t.min.z-d.z)*l),n>u||a>r)||((a>n||n!==n)&&(n=a),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,r,s){Ll.subVectors(e,t),xo.subVectors(n,t),Ul.crossVectors(Ll,xo);let o=this.direction.dot(Ul),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);const u=a*this.direction.dot(xo.crossVectors(Ni,xo));if(u<0)return null;const c=a*this.direction.dot(Ll.cross(Ni));if(c<0||u+c>o)return null;const p=-a*Ni.dot(Ul);return p<0?null:this.at(p/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,r,s,o,a,u,c,p,l,d,f,g,_,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,u,c,p,l,d,f,g,_,m)}set(t,e,n,r,s,o,a,u,c,p,l,d,f,g,_,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=u,h[2]=c,h[6]=p,h[10]=l,h[14]=d,h[3]=f,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Ur.setFromMatrixColumn(t,0).length(),s=1/Ur.setFromMatrixColumn(t,1).length(),o=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),u=Math.cos(r),c=Math.sin(r),p=Math.cos(s),l=Math.sin(s);if(t.order==="XYZ"){const d=o*p,f=o*l,g=a*p,_=a*l;e[0]=u*p,e[4]=-u*l,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*u,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*u}else if(t.order==="YXZ"){const d=u*p,f=u*l,g=c*p,_=c*l;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*l,e[5]=o*p,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*u}else if(t.order==="ZXY"){const d=u*p,f=u*l,g=c*p,_=c*l;e[0]=d-_*a,e[4]=-o*l,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*p,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*u}else if(t.order==="ZYX"){const d=o*p,f=o*l,g=a*p,_=a*l;e[0]=u*p,e[4]=g*c-f,e[8]=d*c+_,e[1]=u*l,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*u,e[10]=o*u}else if(t.order==="YZX"){const d=o*u,f=o*c,g=a*u,_=a*c;e[0]=u*p,e[4]=_-d*l,e[8]=g*l+f,e[1]=l,e[5]=o*p,e[9]=-a*p,e[2]=-c*p,e[6]=f*l+g,e[10]=d-_*l}else if(t.order==="XZY"){const d=o*u,f=o*c,g=a*u,_=a*c;e[0]=u*p,e[4]=-l,e[8]=c*p,e[1]=d*l+_,e[5]=o*p,e[9]=f*l-g,e[2]=g*l-f,e[6]=a*p,e[10]=_*l+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,Kd)}lookAt(t,e,n){const r=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Fi.crossVectors(n,En),Fi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Fi.crossVectors(n,En)),Fi.normalize(),yo.crossVectors(En,Fi),r[0]=Fi.x,r[4]=yo.x,r[8]=En.x,r[1]=Fi.y,r[5]=yo.y,r[9]=En.y,r[2]=Fi.z,r[6]=yo.z,r[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],u=n[8],c=n[12],p=n[1],l=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],h=n[14],x=n[3],v=n[7],y=n[11],S=n[15],b=r[0],w=r[4],R=r[8],M=r[12],E=r[1],P=r[5],U=r[9],B=r[13],X=r[2],N=r[6],z=r[10],Y=r[14],V=r[3],J=r[7],ht=r[11],wt=r[15];return s[0]=o*b+a*E+u*X+c*V,s[4]=o*w+a*P+u*N+c*J,s[8]=o*R+a*U+u*z+c*ht,s[12]=o*M+a*B+u*Y+c*wt,s[1]=p*b+l*E+d*X+f*V,s[5]=p*w+l*P+d*N+f*J,s[9]=p*R+l*U+d*z+f*ht,s[13]=p*M+l*B+d*Y+f*wt,s[2]=g*b+_*E+m*X+h*V,s[6]=g*w+_*P+m*N+h*J,s[10]=g*R+_*U+m*z+h*ht,s[14]=g*M+_*B+m*Y+h*wt,s[3]=x*b+v*E+y*X+S*V,s[7]=x*w+v*P+y*N+S*J,s[11]=x*R+v*U+y*z+S*ht,s[15]=x*M+v*B+y*Y+S*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],u=t[9],c=t[13],p=t[2],l=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],h=t[15];return g*(+s*u*l-r*c*l-s*a*d+n*c*d+r*a*f-n*u*f)+_*(+e*u*f-e*c*d+s*o*d-r*o*f+r*c*p-s*u*p)+m*(+e*c*l-e*a*f-s*o*l+n*o*f+s*a*p-n*c*p)+h*(-r*a*p-e*u*l+e*a*d+r*o*l-n*o*d+n*u*p)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],u=t[6],c=t[7],p=t[8],l=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],h=t[15],x=l*m*c-_*d*c+_*u*f-a*m*f-l*u*h+a*d*h,v=g*d*c-p*m*c-g*u*f+o*m*f+p*u*h-o*d*h,y=p*_*c-g*l*c+g*a*f-o*_*f-p*a*h+o*l*h,S=g*l*u-p*_*u-g*a*d+o*_*d+p*a*m-o*l*m,b=e*x+n*v+r*y+s*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return t[0]=x*w,t[1]=(_*d*s-l*m*s-_*r*f+n*m*f+l*r*h-n*d*h)*w,t[2]=(a*m*s-_*u*s+_*r*c-n*m*c-a*r*h+n*u*h)*w,t[3]=(l*u*s-a*d*s-l*r*c+n*d*c+a*r*f-n*u*f)*w,t[4]=v*w,t[5]=(p*m*s-g*d*s+g*r*f-e*m*f-p*r*h+e*d*h)*w,t[6]=(g*u*s-o*m*s-g*r*c+e*m*c+o*r*h-e*u*h)*w,t[7]=(o*d*s-p*u*s+p*r*c-e*d*c-o*r*f+e*u*f)*w,t[8]=y*w,t[9]=(g*l*s-p*_*s-g*n*f+e*_*f+p*n*h-e*l*h)*w,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*h+e*a*h)*w,t[11]=(p*a*s-o*l*s-p*n*c+e*l*c+o*n*f-e*a*f)*w,t[12]=S*w,t[13]=(p*_*r-g*l*r+g*n*d-e*_*d-p*n*m+e*l*m)*w,t[14]=(g*a*r-o*_*r-g*n*u+e*_*u+o*n*m-e*a*m)*w,t[15]=(o*l*r-p*a*r+p*n*u-e*l*u-o*n*d+e*a*d)*w,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,u=t.z,c=s*o,p=s*a;return this.set(c*o+n,c*a-r*u,c*u+r*a,0,c*a+r*u,p*a+n,p*u-r*o,0,c*u-r*a,p*u+r*o,s*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,u=e._w,c=s+s,p=o+o,l=a+a,d=s*c,f=s*p,g=s*l,_=o*p,m=o*l,h=a*l,x=u*c,v=u*p,y=u*l,S=n.x,b=n.y,w=n.z;return r[0]=(1-(_+h))*S,r[1]=(f+y)*S,r[2]=(g-v)*S,r[3]=0,r[4]=(f-y)*b,r[5]=(1-(d+h))*b,r[6]=(m+x)*b,r[7]=0,r[8]=(g+v)*w,r[9]=(m-x)*w,r[10]=(1-(d+_))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Ur.set(r[0],r[1],r[2]).length();const o=Ur.set(r[4],r[5],r[6]).length(),a=Ur.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Wn.copy(this);const c=1/s,p=1/o,l=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=p,Wn.elements[5]*=p,Wn.elements[6]*=p,Wn.elements[8]*=l,Wn.elements[9]*=l,Wn.elements[10]*=l,e.setFromRotationMatrix(Wn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Zn,u=!1){const c=this.elements,p=2*s/(e-t),l=2*s/(n-r),d=(e+t)/(e-t),f=(n+r)/(n-r);let g,_;if(u)g=s/(o-s),_=o*s/(o-s);else if(a===Zn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Xs)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Zn,u=!1){const c=this.elements,p=2/(e-t),l=2/(n-r),d=-(e+t)/(e-t),f=-(n+r)/(n-r);let g,_;if(u)g=1/(o-s),_=o/(o-s);else if(a===Zn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Xs)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=l,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ur=new L,Wn=new pe,$d=new L(0,0,0),Kd=new L(1,1,1),Fi=new L,yo=new L,En=new L,Eu=new pe,Tu=new Hn;class kn{constructor(t=0,e=0,n=0,r=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],u=r[1],c=r[5],p=r[9],l=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-l,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-p,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class Xc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zd=0;const wu=new L,Ir=new Hn,pi=new pe,Mo=new L,_s=new L,Jd=new L,Qd=new Hn,Au=new L(1,0,0),Ru=new L(0,1,0),Cu=new L(0,0,1),Pu={type:"added"},tp={type:"removed"},Nr={type:"childadded",child:null},Il={type:"childremoved",child:null};class Se extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new L,e=new kn,n=new Hn,r=new L(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pe},normalMatrix:{value:new Jt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(_s,Mo,this.up):pi.lookAt(Mo,_s,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),Ir.setFromRotationMatrix(pi),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tp),Il.child=t,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const u=a.shapes;if(Array.isArray(u))for(let c=0,p=u.length;c<p;c++){const l=u[c];s(t.shapes,l)}else s(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let u=0,c=this.material.length;u<c;u++)a.push(s(t.materials,this.material[u]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const u=this.animations[a];r.animations.push(s(t.animations,u))}}if(e){const a=o(t.geometries),u=o(t.materials),c=o(t.textures),p=o(t.images),l=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),l.length>0&&(n.shapes=l),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const u=[];for(const c in a){const p=a[c];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Se.DEFAULT_UP=new L(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new L,mi=new L,Nl=new L,gi=new L,Fr=new L,Or=new L,Du=new L,Fl=new L,Ol=new L,zl=new L,Bl=new Ne,kl=new Ne,Vl=new Ne;class An{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Xn.subVectors(t,e),r.cross(Xn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Xn.subVectors(r,e),mi.subVectors(n,e),Nl.subVectors(t,e);const o=Xn.dot(Xn),a=Xn.dot(mi),u=Xn.dot(Nl),c=mi.dot(mi),p=mi.dot(Nl),l=o*c-a*a;if(l===0)return s.set(0,0,0),null;const d=1/l,f=(c*u-a*p)*d,g=(o*p-a*u)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,r,s,o,a,u){return this.getBarycoord(t,e,n,r,gi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,gi.x),u.addScaledVector(o,gi.y),u.addScaledVector(a,gi.z),u)}static getInterpolatedAttribute(t,e,n,r,s,o){return Bl.setScalar(0),kl.setScalar(0),Vl.setScalar(0),Bl.fromBufferAttribute(t,e),kl.fromBufferAttribute(t,n),Vl.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Bl,s.x),o.addScaledVector(kl,s.y),o.addScaledVector(Vl,s.z),o}static isFrontFacing(t,e,n,r){return Xn.subVectors(n,e),mi.subVectors(t,e),Xn.cross(mi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return An.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Fr.subVectors(r,n),Or.subVectors(s,n),Fl.subVectors(t,n);const u=Fr.dot(Fl),c=Or.dot(Fl);if(u<=0&&c<=0)return e.copy(n);Ol.subVectors(t,r);const p=Fr.dot(Ol),l=Or.dot(Ol);if(p>=0&&l<=p)return e.copy(r);const d=u*l-p*c;if(d<=0&&u>=0&&p<=0)return o=u/(u-p),e.copy(n).addScaledVector(Fr,o);zl.subVectors(t,s);const f=Fr.dot(zl),g=Or.dot(zl);if(g>=0&&f<=g)return e.copy(s);const _=f*c-u*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Or,a);const m=p*g-f*l;if(m<=0&&l-p>=0&&f-g>=0)return Du.subVectors(s,r),a=(l-p)/(l-p+(f-g)),e.copy(r).addScaledVector(Du,a);const h=1/(m+_+d);return o=_*h,a=d*h,e.copy(n).addScaledVector(Fr,o).addScaledVector(Or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},So={h:0,s:0,l:0};function Hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=le.workingColorSpace){if(t=Gc(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Hl(o,s,t+1/3),this.g=Hl(o,s,t),this.b=Hl(o,s,t-1/3)}return le.colorSpaceToWorking(this,r),this}setStyle(t,e=ln){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){const n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return le.workingToColorSpace(on.copy(this),t),Math.round(re(on.r*255,0,255))*65536+Math.round(re(on.g*255,0,255))*256+Math.round(re(on.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(on.copy(this),e);const n=on.r,r=on.g,s=on.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let u,c;const p=(a+o)/2;if(a===o)u=0,c=0;else{const l=o-a;switch(c=p<=.5?l/(o+a):l/(2-o-a),o){case n:u=(r-s)/l+(r<s?6:0);break;case r:u=(s-n)/l+2;break;case s:u=(n-r)/l+4;break}u/=6}return t.h=u,t.s=c,t.l=p,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=ln){le.workingToColorSpace(on.copy(this),t);const e=on.r,n=on.g,r=on.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(So);const n=Bs(Oi.h,So.h,e),r=Bs(Oi.s,So.s,e),s=Bs(Oi.l,So.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Wt;Wt.NAMES=Af;let ep=0;class Pi extends Ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=_r,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const u=s[a];delete u.metadata,o.push(u)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Fe extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new L,bo=new yt;let np=0;class un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Va,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),r=ve(r,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Va&&(t.usage=this.usage),t}}class qc extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Yc extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ip=0;const Ln=new pe,Gl=new Se,zr=new L,Tn=new $i,vs=new $i,Ze=new L;class we extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sf(t)?Yc:qc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Tn.min,vs.min),Tn.expandByPoint(Ze),Ze.addVectors(Tn.max,vs.max),Tn.expandByPoint(Ze)):(Tn.expandByPoint(vs.min),Tn.expandByPoint(vs.max))}Tn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ze.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ze));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],u=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)Ze.fromBufferAttribute(a,c),u&&(zr.fromBufferAttribute(t,c),Ze.add(zr)),r=Math.max(r,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],u=[];for(let R=0;R<n.count;R++)a[R]=new L,u[R]=new L;const c=new L,p=new L,l=new L,d=new yt,f=new yt,g=new yt,_=new L,m=new L;function h(R,M,E){c.fromBufferAttribute(n,R),p.fromBufferAttribute(n,M),l.fromBufferAttribute(n,E),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,E),p.sub(c),l.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(p).multiplyScalar(g.y).addScaledVector(l,-f.y).multiplyScalar(P),m.copy(l).multiplyScalar(f.x).addScaledVector(p,-g.x).multiplyScalar(P),a[R].add(_),a[M].add(_),a[E].add(_),u[R].add(m),u[M].add(m),u[E].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,M=x.length;R<M;++R){const E=x[R],P=E.start,U=E.count;for(let B=P,X=P+U;B<X;B+=3)h(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new L,y=new L,S=new L,b=new L;function w(R){S.fromBufferAttribute(r,R),b.copy(S);const M=a[R];v.copy(M),v.sub(S.multiplyScalar(S.dot(M))).normalize(),y.crossVectors(b,M);const P=y.dot(u[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,M=x.length;R<M;++R){const E=x[R],P=E.start,U=E.count;for(let B=P,X=P+U;B<X;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new L,s=new L,o=new L,a=new L,u=new L,c=new L,p=new L,l=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),p.subVectors(o,s),l.subVectors(r,s),p.cross(l),a.fromBufferAttribute(n,g),u.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(p),u.add(p),c.add(p),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,u.x,u.y,u.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),p.subVectors(o,s),l.subVectors(r,s),p.cross(l),n.setXYZ(d+0,p.x,p.y,p.z),n.setXYZ(d+1,p.x,p.y,p.z),n.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,u){const c=a.array,p=a.itemSize,l=a.normalized,d=new c.constructor(u.length*p);let f=0,g=0;for(let _=0,m=u.length;_<m;_++){a.isInterleavedBufferAttribute?f=u[_]*a.data.stride+a.offset:f=u[_]*p;for(let h=0;h<p;h++)d[g++]=c[f++]}return new un(d,p,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,r=this.attributes;for(const a in r){const u=r[a],c=t(u,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const u=[],c=s[a];for(let p=0,l=c.length;p<l;p++){const d=c[p],f=t(d,n);u.push(f)}e.morphAttributes[a]=u}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,u=o.length;a<u;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const c in u)u[c]!==void 0&&(t[c]=u[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const u in n){const c=n[u];t.data.attributes[u]=c.toJSON(t.data)}const r={};let s=!1;for(const u in this.morphAttributes){const c=this.morphAttributes[u],p=[];for(let l=0,d=c.length;l<d;l++){const f=c[l];p.push(f.toJSON(t.data))}p.length>0&&(r[u]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const p=r[c];this.setAttribute(c,p.clone(e))}const s=t.morphAttributes;for(const c in s){const p=[],l=s[c];for(let d=0,f=l.length;d<f;d++)p.push(l[d].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,p=o.length;c<p;c++){const l=o[c];this.addGroup(l.start,l.count,l.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lu=new pe,ir=new rl,Eo=new Ki,Uu=new L,To=new L,wo=new L,Ao=new L,Wl=new L,Ro=new L,Iu=new L,Co=new L;class Oe extends Se{constructor(t=new we,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Ro.set(0,0,0);for(let u=0,c=s.length;u<c;u++){const p=a[u],l=s[u];p!==0&&(Wl.fromBufferAttribute(l,t),o?Ro.addScaledVector(Wl,p):Ro.addScaledVector(Wl.sub(e),p))}e.add(Ro)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),ir.copy(t.ray).recast(t.near),!(Eo.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Eo,Uu)===null||ir.origin.distanceToSquared(Uu)>(t.far-t.near)**2))&&(Lu.copy(s).invert(),ir.copy(t.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,u=s.attributes.position,c=s.attributes.uv,p=s.attributes.uv1,l=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],h=o[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=v;y<S;y+=3){const b=a.getX(y),w=a.getX(y+1),R=a.getX(y+2);r=Po(this,h,t,n,c,p,l,b,w,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,h=_;m<h;m+=3){const x=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);r=Po(this,o,t,n,c,p,l,x,v,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],h=o[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(u.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=v;y<S;y+=3){const b=y,w=y+1,R=y+2;r=Po(this,h,t,n,c,p,l,b,w,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(u.count,f.start+f.count);for(let m=g,h=_;m<h;m+=3){const x=m,v=m+1,y=m+2;r=Po(this,o,t,n,c,p,l,x,v,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function rp(i,t,e,n,r,s,o,a){let u;if(t.side===en?u=n.intersectTriangle(o,s,r,!0,a):u=n.intersectTriangle(r,s,o,t.side===Ti,a),u===null)return null;Co.copy(a),Co.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Co);return c<e.near||c>e.far?null:{distance:c,point:Co.clone(),object:i}}function Po(i,t,e,n,r,s,o,a,u,c){i.getVertexPosition(a,To),i.getVertexPosition(u,wo),i.getVertexPosition(c,Ao);const p=rp(i,t,e,n,To,wo,Ao,Iu);if(p){const l=new L;An.getBarycoord(Iu,To,wo,Ao,l),r&&(p.uv=An.getInterpolatedAttribute(r,a,u,c,l,new yt)),s&&(p.uv1=An.getInterpolatedAttribute(s,a,u,c,l,new yt)),o&&(p.normal=An.getInterpolatedAttribute(o,a,u,c,l,new L),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const d={a,b:u,c,normal:new L,materialIndex:0};An.getNormal(To,wo,Ao,d.normal),p.face=d,p.barycoord=l}return p}class Zi extends we{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const u=[],c=[],p=[],l=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(p,3)),this.setAttribute("uv",new Yt(l,2));function g(_,m,h,x,v,y,S,b,w,R,M){const E=y/w,P=S/R,U=y/2,B=S/2,X=b/2,N=w+1,z=R+1;let Y=0,V=0;const J=new L;for(let ht=0;ht<z;ht++){const wt=ht*P-B;for(let Rt=0;Rt<N;Rt++){const Xt=Rt*E-U;J[_]=Xt*x,J[m]=wt*v,J[h]=X,c.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[h]=b>0?1:-1,p.push(J.x,J.y,J.z),l.push(Rt/w),l.push(1-ht/R),Y+=1}}for(let ht=0;ht<R;ht++)for(let wt=0;wt<w;wt++){const Rt=d+wt+N*ht,Xt=d+wt+N*(ht+1),se=d+(wt+1)+N*(ht+1),qt=d+(wt+1)+N*ht;u.push(Rt,Xt,qt),u.push(Xt,se,qt),V+=6}a.addGroup(f,V,M),f+=V,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function dn(i){const t={};for(let e=0;e<i.length;e++){const n=rs(i[e]);for(const r in n)t[r]=n[r]}return t}function sp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Cf={clone:rs,merge:dn};var op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vn extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class jc extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new L,Nu=new yt,Fu=new yt;class wn extends jc{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Fu),e.subVectors(Fu,Nu)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const u=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/u,e-=o.offsetY*n/c,r*=o.width/u,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Br=-90,kr=1;class Pf extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new wn(Br,kr,t,e);r.layers=this.layers,this.add(r);const s=new wn(Br,kr,t,e);s.layers=this.layers,this.add(s);const o=new wn(Br,kr,t,e);o.layers=this.layers,this.add(o);const a=new wn(Br,kr,t,e);a.layers=this.layers,this.add(a);const u=new wn(Br,kr,t,e);u.layers=this.layers,this.add(u);const c=new wn(Br,kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,u]=e;for(const c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,u,c,p]=this.children,l=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,u),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,p),t.setRenderTarget(l,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $c extends qe{constructor(t=[],e=Mr,n,r,s,o,a,u,c,p){super(t,e,n,r,s,o,a,u,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Df extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new $c(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zi(5,5,5),s=new Vn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ai});s.uniforms.tEquirect.value=e;const o=new Oe(r,s),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Fn),new Pf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class Ge extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lp={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,u=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),h=this._getHandJoint(c,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const p=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],d=p.position.distanceTo(l.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return a!==null&&(a.visible=r!==null),u!==null&&(u.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Lf extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Uf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Va,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new L;class $s{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),r=ve(r,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class sl extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vr;const xs=new L,Hr=new L,Gr=new L,Wr=new yt,ys=new yt,If=new pe,Do=new L,Ms=new L,Lo=new L,Ou=new yt,Xl=new yt,zu=new yt;class Kc extends Se{constructor(t=new sl){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Uf(e,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new $s(n,3,0,!1)),Vr.setAttribute("uv",new $s(n,2,3,!1))}this.geometry=Vr,this.material=t,this.center=new yt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),If.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Gr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;Uo(Do.set(-.5,-.5,0),Gr,o,Hr,r,s),Uo(Ms.set(.5,-.5,0),Gr,o,Hr,r,s),Uo(Lo.set(.5,.5,0),Gr,o,Hr,r,s),Ou.set(0,0),Xl.set(1,0),zu.set(1,1);let a=t.ray.intersectTriangle(Do,Ms,Lo,!1,xs);if(a===null&&(Uo(Ms.set(-.5,.5,0),Gr,o,Hr,r,s),Xl.set(0,1),a=t.ray.intersectTriangle(Do,Lo,Ms,!1,xs),a===null))return;const u=t.ray.origin.distanceTo(xs);u<t.near||u>t.far||e.push({distance:u,point:xs.clone(),uv:An.getInterpolation(xs,Do,Ms,Lo,Ou,Xl,zu,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Uo(i,t,e,n,r,s){Wr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(ys.x=s*Wr.x-r*Wr.y,ys.y=r*Wr.x+s*Wr.y):ys.copy(Wr),i.copy(t),i.x+=ys.x,i.y+=ys.y,i.applyMatrix4(If)}class Nf extends qe{constructor(t=null,e=1,n=1,r,s,o,a,u,c=yn,p=yn,l,d){super(null,o,a,u,c,p,r,s,l,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vc extends un{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xr=new pe,Bu=new pe,Io=[],ku=new $i,cp=new pe,Ss=new Oe,bs=new Ki;class Ji extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,cp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),ku.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(ku)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),bs.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xr),Bu.multiplyMatrices(n,Xr),Ss.matrixWorld=Bu,Ss.raycast(t,Io);for(let o=0,a=Io.length;o<a;o++){const u=Io[o];u.instanceId=s,u.object=this,e.push(u)}Io.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nf(new Float32Array(r*this.count),r,this.count,Qa,Kn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,u=r*t;s[u]=a,s.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ql=new L,up=new L,hp=new Jt;class Bi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=ql.subVectors(n,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ql),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hp.getNormalMatrix(t),r=this.coplanarPoint(ql).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rr=new Ki,fp=new yt(.5,.5),No=new L;class ol{constructor(t=new Bi,e=new Bi,n=new Bi,r=new Bi,s=new Bi,o=new Bi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],u=s[2],c=s[3],p=s[4],l=s[5],d=s[6],f=s[7],g=s[8],_=s[9],m=s[10],h=s[11],x=s[12],v=s[13],y=s[14],S=s[15];if(r[0].setComponents(c-o,f-p,h-g,S-x).normalize(),r[1].setComponents(c+o,f+p,h+g,S+x).normalize(),r[2].setComponents(c+a,f+l,h+_,S+v).normalize(),r[3].setComponents(c-a,f-l,h-_,S-v).normalize(),n)r[4].setComponents(u,d,m,y).normalize(),r[5].setComponents(c-u,f-d,h-m,S-y).normalize();else if(r[4].setComponents(c-u,f-d,h-m,S-y).normalize(),e===Zn)r[5].setComponents(c+u,f+d,h+m,S+y).normalize();else if(e===Xs)r[5].setComponents(u,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(t){rr.center.set(0,0,0);const e=fp.distanceTo(t.center);return rr.radius=.7071067811865476+e,rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(No.x=r.normal.x>0?t.max.x:t.min.x,No.y=r.normal.y>0?t.max.y:t.min.y,No.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class so extends Pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ha=new L,Ga=new L,Vu=new pe,Es=new rl,Fo=new Ki,Yl=new L,Hu=new L;class Ff extends Se{constructor(t=new we,e=new so){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Ha.fromBufferAttribute(e,r-1),Ga.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Ha.distanceTo(Ga);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),Fo.radius+=s,t.ray.intersectsSphere(Fo)===!1)return;Vu.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Vu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,c=this.isLineSegments?2:1,p=n.index,d=n.attributes.position;if(p!==null){const f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const h=p.getX(_),x=p.getX(_+1),v=Oo(this,t,Es,u,h,x,_);v&&e.push(v)}if(this.isLineLoop){const _=p.getX(g-1),m=p.getX(f),h=Oo(this,t,Es,u,_,m,g-1);h&&e.push(h)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const h=Oo(this,t,Es,u,_,_+1,_);h&&e.push(h)}if(this.isLineLoop){const _=Oo(this,t,Es,u,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Oo(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(Ha.fromBufferAttribute(a,r),Ga.fromBufferAttribute(a,s),e.distanceSqToSegment(Ha,Ga,Yl,Hu)>n)return;Yl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Yl);if(!(c<t.near||c>t.far))return{distance:c,point:Hu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Gu=new L,Wu=new L;class oo extends Ff{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Gu.fromBufferAttribute(e,r),Wu.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Gu.distanceTo(Wu);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class al extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Xu=new pe,xc=new rl,zo=new Ki,Bo=new L;class ll extends Se{constructor(t=new we,e=new al){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),zo.radius+=s,t.ray.intersectsSphere(zo)===!1)return;Xu.copy(r).invert(),xc.copy(t.ray).applyMatrix4(Xu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,c=n.index,l=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);Bo.fromBufferAttribute(l,m),qu(Bo,m,u,r,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Bo.fromBufferAttribute(l,g),qu(Bo,g,u,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function qu(i,t,e,n,r,s,o){const a=xc.distanceSqToPoint(i);if(a<e){const u=new L;xc.closestPointToPoint(i,u),u.applyMatrix4(n);const c=r.ray.origin.distanceTo(u);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:u,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Of extends qe{constructor(t,e,n,r,s,o,a,u,c){super(t,e,n,r,s,o,a,u,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zc extends qe{constructor(t,e,n=qi,r,s,o,a=yn,u=yn,c,p=ns,l=1){if(p!==ns&&p!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:l};super(d,r,s,o,a,u,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new il(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Jc extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ao extends we{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],u=[],c=new L,p=new yt;o.push(0,0,0),a.push(0,0,1),u.push(.5,.5);for(let l=0,d=3;l<=e;l++,d+=3){const f=n+l/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),p.x=(o[d]/t+1)/2,p.y=(o[d+1]/t+1)/2,u.push(p.x,p.y)}for(let l=1;l<=e;l++)s.push(l,l+1,0);this.setIndex(s),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ao(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pn extends we{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:u};const c=this;r=Math.floor(r),s=Math.floor(s);const p=[],l=[],d=[],f=[];let g=0;const _=[],m=n/2;let h=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(p),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function x(){const y=new L,S=new L;let b=0;const w=(e-t)/n;for(let R=0;R<=s;R++){const M=[],E=R/s,P=E*(e-t)+t;for(let U=0;U<=r;U++){const B=U/r,X=B*u+a,N=Math.sin(X),z=Math.cos(X);S.x=P*N,S.y=-E*n+m,S.z=P*z,l.push(S.x,S.y,S.z),y.set(N,w,z).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-E),M.push(g++)}_.push(M)}for(let R=0;R<r;R++)for(let M=0;M<s;M++){const E=_[M][R],P=_[M+1][R],U=_[M+1][R+1],B=_[M][R+1];(t>0||M!==0)&&(p.push(E,P,B),b+=3),(e>0||M!==s-1)&&(p.push(P,U,B),b+=3)}c.addGroup(h,b,0),h+=b}function v(y){const S=g,b=new yt,w=new L;let R=0;const M=y===!0?t:e,E=y===!0?1:-1;for(let U=1;U<=r;U++)l.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),g++;const P=g;for(let U=0;U<=r;U++){const X=U/r*u+a,N=Math.cos(X),z=Math.sin(X);w.x=M*z,w.y=m*E,w.z=M*N,l.push(w.x,w.y,w.z),d.push(0,E,0),b.x=N*.5+.5,b.y=z*.5*E+.5,f.push(b.x,b.y),g++}for(let U=0;U<r;U++){const B=S+U,X=P+U;y===!0?p.push(X,X+1,B):p.push(X+1,X,B),R+=3}c.addGroup(h,R,y===!0?1:2),h+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cl extends pn{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new cl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lo extends we{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),c(n),p(),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(s.slice(),3)),this.setAttribute("uv",new Yt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const v=new L,y=new L,S=new L;for(let b=0;b<e.length;b+=3)f(e[b+0],v),f(e[b+1],y),f(e[b+2],S),u(v,y,S,x)}function u(x,v,y,S){const b=S+1,w=[];for(let R=0;R<=b;R++){w[R]=[];const M=x.clone().lerp(y,R/b),E=v.clone().lerp(y,R/b),P=b-R;for(let U=0;U<=P;U++)U===0&&R===b?w[R][U]=M:w[R][U]=M.clone().lerp(E,U/P)}for(let R=0;R<b;R++)for(let M=0;M<2*(b-R)-1;M++){const E=Math.floor(M/2);M%2===0?(d(w[R][E+1]),d(w[R+1][E]),d(w[R][E])):(d(w[R][E+1]),d(w[R+1][E+1]),d(w[R+1][E]))}}function c(x){const v=new L;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(x),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function p(){const x=new L;for(let v=0;v<s.length;v+=3){x.x=s[v+0],x.y=s[v+1],x.z=s[v+2];const y=m(x)/2/Math.PI+.5,S=h(x)/Math.PI+.5;o.push(y,1-S)}g(),l()}function l(){for(let x=0;x<o.length;x+=6){const v=o[x+0],y=o[x+2],S=o[x+4],b=Math.max(v,y,S),w=Math.min(v,y,S);b>.9&&w<.1&&(v<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,v){const y=x*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){const x=new L,v=new L,y=new L,S=new L,b=new yt,w=new yt,R=new yt;for(let M=0,E=0;M<s.length;M+=9,E+=6){x.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),y.set(s[M+6],s[M+7],s[M+8]),b.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),R.set(o[E+4],o[E+5]),S.copy(x).add(v).add(y).divideScalar(3);const P=m(S);_(b,E+0,x,P),_(w,E+2,v,P),_(R,E+4,y,P)}}function _(x,v,y,S){S<0&&x.x===1&&(o[v]=x.x-1),y.x===0&&y.z===0&&(o[v]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lo(t.vertices,t.indices,t.radius,t.details)}}class ul extends lo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ul(t.radius,t.detail)}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,u=s-1,c;for(;a<=u;)if(r=Math.floor(a+(u-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)u=r-1;else{u=r;break}if(r=u,n[r]===o)return r/(s-1);const p=n[r],d=n[r+1]-p,f=(o-p)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),u=e||(o.isVector2?new yt:new L);return u.copy(a).sub(o).normalize(),u}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,r=[],s=[],o=[],a=new L,u=new pe;for(let f=0;f<=t;f++){const g=f/t;r[f]=this.getTangentAt(g,new L)}s[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const p=Math.abs(r[0].x),l=Math.abs(r[0].y),d=Math.abs(r[0].z);p<=c&&(c=p,n.set(1,0,0)),l<=c&&(c=l,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(re(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(u.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(re(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(u.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qc extends ui{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=u}getPoint(t,e=new yt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let u=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const p=Math.cos(this.aRotation),l=Math.sin(this.aRotation),d=u-this.aX,f=c-this.aY;u=d*p-f*l+this.aX,c=d*l+f*p+this.aY}return n.set(u,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zf extends Qc{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function tu(){let i=0,t=0,e=0,n=0;function r(s,o,a,u){i=s,t=a,e=-3*s+3*o-2*a-u,n=2*s-2*o+a+u}return{initCatmullRom:function(s,o,a,u,c){r(o,a,c*(a-s),c*(u-o))},initNonuniformCatmullRom:function(s,o,a,u,c,p,l){let d=(o-s)/c-(a-s)/(c+p)+(a-o)/p,f=(a-o)/p-(u-o)/(p+l)+(u-a)/l;d*=p,f*=p,r(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const ko=new L,jl=new tu,$l=new tu,Kl=new tu;class eu extends ui{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new L){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),u=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:u===0&&a===s-1&&(a=s-2,u=1);let c,p;this.closed||a>0?c=r[(a-1)%s]:(ko.subVectors(r[0],r[1]).add(r[0]),c=ko);const l=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?p=r[(a+2)%s]:(ko.subVectors(r[s-1],r[s-2]).add(r[s-1]),p=ko),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(l),f),_=Math.pow(l.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(p),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),jl.initNonuniformCatmullRom(c.x,l.x,d.x,p.x,g,_,m),$l.initNonuniformCatmullRom(c.y,l.y,d.y,p.y,g,_,m),Kl.initNonuniformCatmullRom(c.z,l.z,d.z,p.z,g,_,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,l.x,d.x,p.x,this.tension),$l.initCatmullRom(c.y,l.y,d.y,p.y,this.tension),Kl.initCatmullRom(c.z,l.z,d.z,p.z,this.tension));return n.set(jl.calc(u),$l.calc(u),Kl.calc(u)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new L().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Yu(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,u=i*a;return(2*e-2*n+s+o)*u+(-3*e+3*n-2*s-o)*a+s*i+e}function dp(i,t){const e=1-i;return e*e*t}function pp(i,t){return 2*(1-i)*i*t}function mp(i,t){return i*i*t}function ks(i,t,e,n){return dp(i,t)+pp(i,e)+mp(i,n)}function gp(i,t){const e=1-i;return e*e*e*t}function _p(i,t){const e=1-i;return 3*e*e*i*t}function vp(i,t){return 3*(1-i)*i*i*t}function xp(i,t){return i*i*i*t}function Vs(i,t,e,n,r){return gp(i,t)+_p(i,e)+vp(i,n)+xp(i,r)}class Bf extends ui{constructor(t=new yt,e=new yt,n=new yt,r=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Vs(t,r.x,s.x,o.x,a.x),Vs(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kf extends ui{constructor(t=new L,e=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new L){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Vs(t,r.x,s.x,o.x,a.x),Vs(t,r.y,s.y,o.y,a.y),Vs(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vf extends ui{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hf extends ui{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gf extends ui{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ks(t,r.x,s.x,o.x),ks(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nu extends ui{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ks(t,r.x,s.x,o.x),ks(t,r.y,s.y,o.y),ks(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wf extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,u=r[o===0?o:o-1],c=r[o],p=r[o>r.length-2?r.length-1:o+1],l=r[o>r.length-3?r.length-1:o+2];return n.set(Yu(a,u.x,c.x,p.x,l.x),Yu(a,u.y,c.y,p.y,l.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new yt().fromArray(r))}return this}}var yp=Object.freeze({__proto__:null,ArcCurve:zf,CatmullRomCurve3:eu,CubicBezierCurve:Bf,CubicBezierCurve3:kf,EllipseCurve:Qc,LineCurve:Vf,LineCurve3:Hf,QuadraticBezierCurve:Gf,QuadraticBezierCurve3:nu,SplineCurve:Wf});class Tr extends lo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tr(t.radius,t.detail)}}class hl extends we{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=re(r,0,Math.PI*2);const s=[],o=[],a=[],u=[],c=[],p=1/e,l=new L,d=new yt,f=new L,g=new L,_=new L;let m=0,h=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,f.x=h*1,f.y=-m,f.z=h*0,_.copy(f),f.normalize(),u.push(f.x,f.y,f.z);break;case t.length-1:u.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,f.x=h*1,f.y=-m,f.z=h*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),u.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){const v=n+x*p*r,y=Math.sin(v),S=Math.cos(v);for(let b=0;b<=t.length-1;b++){l.x=t[b].x*y,l.y=t[b].y,l.z=t[b].x*S,o.push(l.x,l.y,l.z),d.x=x/e,d.y=b/(t.length-1),a.push(d.x,d.y);const w=u[3*b+0]*y,R=u[3*b+1],M=u[3*b+0]*S;c.push(w,R,M)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){const y=v+x*t.length,S=y,b=y+t.length,w=y+t.length+1,R=y+1;s.push(S,b,R),s.push(w,R,b)}this.setIndex(s),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.points,t.segments,t.phiStart,t.phiLength)}}class Mn extends we{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),u=Math.floor(r),c=a+1,p=u+1,l=t/a,d=e/u,f=[],g=[],_=[],m=[];for(let h=0;h<p;h++){const x=h*d-o;for(let v=0;v<c;v++){const y=v*l-s;g.push(y,-x,0),_.push(0,0,1),m.push(v/a),m.push(1-h/u)}}for(let h=0;h<u;h++)for(let x=0;x<a;x++){const v=x+c*h,y=x+c*(h+1),S=x+1+c*(h+1),b=x+1+c*h;f.push(v,y,b),f.push(y,S,b)}this.setIndex(f),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class co extends we{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],u=[],c=[],p=[];let l=t;const d=(e-t)/r,f=new L,g=new yt;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const h=s+m/n*o;f.x=l*Math.cos(h),f.y=l*Math.sin(h),u.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,p.push(g.x,g.y)}l+=d}for(let _=0;_<r;_++){const m=_*(n+1);for(let h=0;h<n;h++){const x=h+m,v=x,y=x+n+1,S=x+n+2,b=x+1;a.push(v,y,b),a.push(y,S,b)}}this.setIndex(a),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new co(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Di extends we{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const u=Math.min(o+a,Math.PI);let c=0;const p=[],l=new L,d=new L,f=[],g=[],_=[],m=[];for(let h=0;h<=n;h++){const x=[],v=h/n;let y=0;h===0&&o===0?y=.5/e:h===n&&u===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){const b=S/e;l.x=-t*Math.cos(r+b*s)*Math.sin(o+v*a),l.y=t*Math.cos(o+v*a),l.z=t*Math.sin(r+b*s)*Math.sin(o+v*a),g.push(l.x,l.y,l.z),d.copy(l).normalize(),_.push(d.x,d.y,d.z),m.push(b+y,1-v),x.push(c++)}p.push(x)}for(let h=0;h<n;h++)for(let x=0;x<e;x++){const v=p[h][x+1],y=p[h][x],S=p[h+1][x],b=p[h+1][x+1];(h!==0||o>0)&&f.push(v,y,b),(h!==n-1||u<Math.PI)&&f.push(y,S,b)}this.setIndex(f),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ji extends we{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],u=[],c=[],p=new L,l=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){const _=g/r*s,m=f/n*Math.PI*2;l.x=(t+e*Math.cos(m))*Math.cos(_),l.y=(t+e*Math.cos(m))*Math.sin(_),l.z=e*Math.sin(m),a.push(l.x,l.y,l.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),d.subVectors(l,p).normalize(),u.push(d.x,d.y,d.z),c.push(g/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){const _=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,h=(r+1)*(f-1)+g,x=(r+1)*f+g;o.push(_,m,x),o.push(m,h,x)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ji(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class fl extends we{constructor(t=new nu(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,u=new L,c=new yt;let p=new L;const l=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function _(){for(let v=0;v<e;v++)m(v);m(s===!1?e:0),x(),h()}function m(v){p=t.getPointAt(v/e,p);const y=o.normals[v],S=o.binormals[v];for(let b=0;b<=r;b++){const w=b/r*Math.PI*2,R=Math.sin(w),M=-Math.cos(w);u.x=M*y.x+R*S.x,u.y=M*y.y+R*S.y,u.z=M*y.z+R*S.z,u.normalize(),d.push(u.x,u.y,u.z),a.x=p.x+n*u.x,a.y=p.y+n*u.y,a.z=p.z+n*u.z,l.push(a.x,a.y,a.z)}}function h(){for(let v=1;v<=e;v++)for(let y=1;y<=r;y++){const S=(r+1)*(v-1)+(y-1),b=(r+1)*v+(y-1),w=(r+1)*v+y,R=(r+1)*(v-1)+y;g.push(S,b,R),g.push(b,w,R)}}function x(){for(let v=0;v<=e;v++)for(let y=0;y<=r;y++)c.x=v/e,c.y=y/r,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new fl(new yp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class nn extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xf extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qf extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const jo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Yf{constructor(t,e,n){const r=this;let s=!1,o=0,a=0,u;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(p){a++,s===!1&&r.onStart!==void 0&&r.onStart(p,o,a),s=!0},this.itemEnd=function(p){o++,r.onProgress!==void 0&&r.onProgress(p,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,l){return c.push(p,l),this},this.removeHandler=function(p){const l=c.indexOf(p);return l!==-1&&c.splice(l,2),this},this.getHandler=function(p){for(let l=0,d=c.length;l<d;l+=2){const f=c[l],g=c[l+1];if(f.global&&(f.lastIndex=0),f.test(p))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const jf=new Yf;class dl{constructor(t){this.manager=t!==void 0?t:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}dl.DEFAULT_MATERIAL_NAME="__DEFAULT";const qr=new WeakMap;class $f extends dl{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=jo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let l=qr.get(o);l===void 0&&(l=[],qr.set(o,l)),l.push({onLoad:e,onError:r})}return o}const a=Ys("img");function u(){p(),e&&e(this);const l=qr.get(this)||[];for(let d=0;d<l.length;d++){const f=l[d];f.onLoad&&f.onLoad(this)}qr.delete(this),s.manager.itemEnd(t)}function c(l){p(),r&&r(l),jo.remove(`image:${t}`);const d=qr.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(l)}qr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function p(){a.removeEventListener("load",u,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",u,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),jo.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class iu extends dl{constructor(t){super(t)}load(t,e,n,r){const s=new qe,o=new $f(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}}class ru extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class su extends ru{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Zl=new pe,ju=new L,$u=new L;class Mp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ol,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),$u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($u),e.updateMatrixWorld(),Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ou extends jc{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,u=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=p*this.view.offsetY,u=a-p*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Sp extends Mp{constructor(){super(new ou(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wa extends ru{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Sp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Kf extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Ku(i,t,e,n){const r=bp(n);switch(e){case zc:return i*t;case Qa:return i*t/r.components*r.byteLength;case tl:return i*t/r.components*r.byteLength;case kc:return i*t*2/r.components*r.byteLength;case el:return i*t*2/r.components*r.byteLength;case Bc:return i*t*3/r.components*r.byteLength;case On:return i*t*4/r.components*r.byteLength;case nl:return i*t*4/r.components*r.byteLength;case Is:case Ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fs:case Os:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:case ga:return Math.max(i,16)*Math.max(t,8)/4;case da:case ma:return Math.max(i,8)*Math.max(t,8)/2;case _a:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ia:case Na:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oa:case za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ba:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bp(i){switch(i){case Qn:case Ic:return{byteLength:1,components:1};case ts:case Nc:case ls:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case qi:case Ka:case Kn:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$a}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$a);function Zf(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Ep(i){const t=new WeakMap;function e(a,u){const c=a.array,p=a.usage,l=c.byteLength,d=i.createBuffer();i.bindBuffer(u,d),i.bufferData(u,c,p),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:l}}function n(a,u,c){const p=u.array,l=u.updateRanges;if(i.bindBuffer(c,a),l.length===0)i.bufferSubData(c,0,p);else{l.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<l.length;f++){const g=l[d],_=l[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,l[d]=_)}l.length=d+1;for(let f=0,g=l.length;f<g;f++){const _=l[f];i.bufferSubData(c,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const u=t.get(a);u&&(i.deleteBuffer(u.buffer),t.delete(a))}function o(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,u));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,u),c.version=a.version}}return{get:r,remove:s,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,$p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,bm=`struct PhysicalMaterial {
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
}`,Em=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,Z0=`#define TOON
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
}`,J0=`uniform float size;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,ng=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Tp,alphahash_pars_fragment:wp,alphamap_fragment:Ap,alphamap_pars_fragment:Rp,alphatest_fragment:Cp,alphatest_pars_fragment:Pp,aomap_fragment:Dp,aomap_pars_fragment:Lp,batching_pars_vertex:Up,batching_vertex:Ip,begin_vertex:Np,beginnormal_vertex:Fp,bsdfs:Op,iridescence_fragment:zp,bumpmap_pars_fragment:Bp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Gp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:jp,cube_uv_reflection_fragment:$p,defaultnormal_vertex:Kp,displacementmap_pars_vertex:Zp,displacementmap_vertex:Jp,emissivemap_fragment:Qp,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:rm,envmap_pars_fragment:sm,envmap_pars_vertex:om,envmap_physical_pars_fragment:_m,envmap_vertex:am,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:um,fog_pars_fragment:hm,gradientmap_pars_fragment:fm,lightmap_pars_fragment:dm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:vm,lights_toon_pars_fragment:xm,lights_phong_fragment:ym,lights_phong_pars_fragment:Mm,lights_physical_fragment:Sm,lights_physical_pars_fragment:bm,lights_fragment_begin:Em,lights_fragment_maps:Tm,lights_fragment_end:wm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Pm,map_fragment:Dm,map_pars_fragment:Lm,map_particle_fragment:Um,map_particle_pars_fragment:Im,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Om,morphcolor_vertex:zm,morphnormal_vertex:Bm,morphtarget_pars_vertex:km,morphtarget_vertex:Vm,normal_fragment_begin:Hm,normal_fragment_maps:Gm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Zm,opaque_fragment:Jm,packing:Qm,premultiplied_alpha_fragment:t0,project_vertex:e0,dithering_fragment:n0,dithering_pars_fragment:i0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:a0,shadowmap_vertex:l0,shadowmask_pars_fragment:c0,skinbase_vertex:u0,skinning_pars_vertex:h0,skinning_vertex:f0,skinnormal_vertex:d0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:_0,transmission_fragment:v0,transmission_pars_fragment:x0,uv_pars_fragment:y0,uv_pars_vertex:M0,uv_vertex:S0,worldpos_vertex:b0,background_vert:E0,background_frag:T0,backgroundCube_vert:w0,backgroundCube_frag:A0,cube_vert:R0,cube_frag:C0,depth_vert:P0,depth_frag:D0,distanceRGBA_vert:L0,distanceRGBA_frag:U0,equirect_vert:I0,equirect_frag:N0,linedashed_vert:F0,linedashed_frag:O0,meshbasic_vert:z0,meshbasic_frag:B0,meshlambert_vert:k0,meshlambert_frag:V0,meshmatcap_vert:H0,meshmatcap_frag:G0,meshnormal_vert:W0,meshnormal_frag:X0,meshphong_vert:q0,meshphong_frag:Y0,meshphysical_vert:j0,meshphysical_frag:$0,meshtoon_vert:K0,meshtoon_frag:Z0,points_vert:J0,points_frag:Q0,shadow_vert:tg,shadow_frag:eg,sprite_vert:ng,sprite_frag:ig},dt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},qn={basic:{uniforms:dn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:dn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:dn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:dn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:dn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:dn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:dn([dt.points,dt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:dn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:dn([dt.common,dt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:dn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:dn([dt.sprite,dt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:dn([dt.common,dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:dn([dt.lights,dt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};qn.physical={uniforms:dn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Vo={r:0,b:0,g:0},sr=new kn,rg=new pe;function sg(i,t,e,n,r,s,o){const a=new Wt(0);let u=s===!0?0:1,c,p,l=null,d=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function _(v){let y=!1;const S=g(v);S===null?h(a,u):S&&S.isColor&&(h(S,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){const S=g(y);S&&(S.isCubeTexture||S.mapping===io)?(p===void 0&&(p=new Oe(new Zi(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:rs(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(b,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),sr.copy(y.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),p.material.uniforms.envMap.value=S,p.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(sr)),p.material.toneMapped=le.getTransfer(S.colorSpace)!==_e,(l!==S||d!==S.version||f!==i.toneMapping)&&(p.material.needsUpdate=!0,l=S,d=S.version,f=i.toneMapping),p.layers.enableAll(),v.unshift(p,p.geometry,p.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Oe(new Mn(2,2),new Vn({name:"BackgroundMaterial",uniforms:rs(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=le.getTransfer(S.colorSpace)!==_e,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(l!==S||d!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,l=S,d=S.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function h(v,y){v.getRGB(Vo,Rf(i)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,y,o)}function x(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),u=y,h(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(v){u=v,h(a,u)},render:_,addToRenderList:m,dispose:x}}function og(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(E,P,U,B,X){let N=!1;const z=l(B,U,P);s!==z&&(s=z,c(s.object)),N=f(E,B,U,X),N&&g(E,B,U,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(E,P,U,B),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function u(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function p(E){return i.deleteVertexArray(E)}function l(E,P,U){const B=U.wireframe===!0;let X=n[E.id];X===void 0&&(X={},n[E.id]=X);let N=X[P.id];N===void 0&&(N={},X[P.id]=N);let z=N[B];return z===void 0&&(z=d(u()),N[B]=z),z}function d(E){const P=[],U=[],B=[];for(let X=0;X<e;X++)P[X]=0,U[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:B,object:E,attributes:{},index:null}}function f(E,P,U,B){const X=s.attributes,N=P.attributes;let z=0;const Y=U.getAttributes();for(const V in Y)if(Y[V].location>=0){const ht=X[V];let wt=N[V];if(wt===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(wt=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(wt=E.instanceColor)),ht===void 0||ht.attribute!==wt||wt&&ht.data!==wt.data)return!0;z++}return s.attributesNum!==z||s.index!==B}function g(E,P,U,B){const X={},N=P.attributes;let z=0;const Y=U.getAttributes();for(const V in Y)if(Y[V].location>=0){let ht=N[V];ht===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(ht=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(ht=E.instanceColor));const wt={};wt.attribute=ht,ht&&ht.data&&(wt.data=ht.data),X[V]=wt,z++}s.attributes=X,s.attributesNum=z,s.index=B}function _(){const E=s.newAttributes;for(let P=0,U=E.length;P<U;P++)E[P]=0}function m(E){h(E,0)}function h(E,P){const U=s.newAttributes,B=s.enabledAttributes,X=s.attributeDivisors;U[E]=1,B[E]===0&&(i.enableVertexAttribArray(E),B[E]=1),X[E]!==P&&(i.vertexAttribDivisor(E,P),X[E]=P)}function x(){const E=s.newAttributes,P=s.enabledAttributes;for(let U=0,B=P.length;U<B;U++)P[U]!==E[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function v(E,P,U,B,X,N,z){z===!0?i.vertexAttribIPointer(E,P,U,X,N):i.vertexAttribPointer(E,P,U,B,X,N)}function y(E,P,U,B){_();const X=B.attributes,N=U.getAttributes(),z=P.defaultAttributeValues;for(const Y in N){const V=N[Y];if(V.location>=0){let J=X[Y];if(J===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(J=E.instanceColor)),J!==void 0){const ht=J.normalized,wt=J.itemSize,Rt=t.get(J);if(Rt===void 0)continue;const Xt=Rt.buffer,se=Rt.type,qt=Rt.bytesPerElement,W=se===i.INT||se===i.UNSIGNED_INT||J.gpuType===Ka;if(J.isInterleavedBufferAttribute){const Z=J.data,st=Z.stride,Ut=J.offset;if(Z.isInstancedInterleavedBuffer){for(let Pt=0;Pt<V.locationSize;Pt++)h(V.location+Pt,Z.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Pt=0;Pt<V.locationSize;Pt++)m(V.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let Pt=0;Pt<V.locationSize;Pt++)v(V.location+Pt,wt/V.locationSize,se,ht,st*qt,(Ut+wt/V.locationSize*Pt)*qt,W)}else{if(J.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)h(V.location+Z,J.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Z=0;Z<V.locationSize;Z++)m(V.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let Z=0;Z<V.locationSize;Z++)v(V.location+Z,wt/V.locationSize,se,ht,wt*qt,wt/V.locationSize*Z*qt,W)}}else if(z!==void 0){const ht=z[Y];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(V.location,ht);break;case 3:i.vertexAttrib3fv(V.location,ht);break;case 4:i.vertexAttrib4fv(V.location,ht);break;default:i.vertexAttrib1fv(V.location,ht)}}}}x()}function S(){R();for(const E in n){const P=n[E];for(const U in P){const B=P[U];for(const X in B)p(B[X].object),delete B[X];delete P[U]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;const P=n[E.id];for(const U in P){const B=P[U];for(const X in B)p(B[X].object),delete B[X];delete P[U]}delete n[E.id]}function w(E){for(const P in n){const U=n[P];if(U[E.id]===void 0)continue;const B=U[E.id];for(const X in B)p(B[X].object),delete B[X];delete U[E.id]}}function R(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function ag(i,t,e){let n;function r(c){n=c}function s(c,p){i.drawArrays(n,c,p),e.update(p,n,1)}function o(c,p,l){l!==0&&(i.drawArraysInstanced(n,c,p,l),e.update(p,n,l))}function a(c,p,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,p,0,l);let f=0;for(let g=0;g<l;g++)f+=p[g];e.update(f,n,1)}function u(c,p,l,d){if(l===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],p[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,p,0,d,0,l);let g=0;for(let _=0;_<l;_++)g+=p[_]*d[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=u}function lg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==On&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const R=w===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Qn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Kn&&!R)}function u(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const p=u(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);const l=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:l,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:S,maxSamples:b}}function cg(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Bi,a=new Jt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(l,d){const f=l.length!==0||d||n!==0||r;return r=d,n=l.length,f},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(l,d){e=p(l,d,0)},this.setState=function(l,d,f){const g=l.clippingPlanes,_=l.clipIntersection,m=l.clipShadows,h=i.get(l);if(!r||g===null||g.length===0||s&&!m)s?p(null):c();else{const x=s?0:n,v=x*4;let y=h.clippingState||null;u.value=y,y=p(g,d,v,f);for(let S=0;S!==v;++S)y[S]=e[S];h.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(l,d,f,g){const _=l!==null?l.length:0;let m=null;if(_!==0){if(m=u.value,g!==!0||m===null){const h=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<h)&&(m=new Float32Array(h));for(let v=0,y=f;v!==_;++v,y+=4)o.copy(l[v]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}u.value=m,u.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function ug(i){let t=new WeakMap;function e(o,a){return a===ha?o.mapping=Mr:a===fa&&(o.mapping=Sr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ha||a===fa)if(t.has(o)){const u=t.get(o).texture;return e(u,o.mapping)}else{const u=o.image;if(u&&u.height>0){const c=new Df(u.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const u=t.get(a);u!==void 0&&(t.delete(a),u.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Kr=4,Zu=[.125,.215,.35,.446,.526,.582],dr=20,Jl=new ou,Ju=new Wt;let Ql=null,tc=0,ec=0,nc=!1;const hr=(1+Math.sqrt(5))/2,Yr=1/hr,Qu=[new L(-hr,Yr,0),new L(hr,Yr,0),new L(-Yr,0,hr),new L(Yr,0,hr),new L(0,hr,-Yr),new L(0,hr,Yr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],hg=new L;class yc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=hg}=s;Ql=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(t,n,r,u,a),e>0&&this._blur(u,0,0,e),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ql,tc,ec),this._renderer.xr.enabled=nc,t.scissorTest=!1,Ho(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Mr||t.mapping===Sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ql=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:ls,format:On,colorSpace:Er,depthBuffer:!1},r=th(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fg(s)),this._blurMaterial=dg(s,t,e)}return r}_compileMaterial(t){const e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,Jl)}_sceneToCubeUV(t,e,n,r,s){const u=new wn(90,1,e,n),c=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,f=l.toneMapping;l.getClearColor(Ju),l.toneMapping=yi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));const _=new Fe({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new Oe(new Zi,_);let h=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,h=!0):(_.color.copy(Ju),h=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(u.up.set(0,c[v],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+p[v],s.y,s.z)):y===1?(u.up.set(0,0,c[v]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+p[v],s.z)):(u.up.set(0,c[v],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+p[v]));const S=this._cubeSize;Ho(r,y*S,v>2?S:0,S,S),l.setRenderTarget(r),h&&l.render(m,u),l.render(t,u)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=f,l.autoClear=d,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Mr||t.mapping===Sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const u=this._cubeSize;Ho(e,0,0,3*u,2*u),n.setRenderTarget(e),n.render(o,Jl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Qu[(r-s-1)%Qu.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const u=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,l=new Oe(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*dr-1),_=s/g,m=isFinite(s)?1+Math.floor(p*_):dr;m>dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${dr}`);const h=[];let x=0;for(let w=0;w<dr;++w){const R=w/_,M=Math.exp(-R*R/2);h.push(M),w===0?x+=M:w<m&&(x+=2*M)}for(let w=0;w<h.length;w++)h[w]=h[w]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const y=this._sizeLods[r],S=3*y*(r>v-Kr?r-v+Kr:0),b=4*(this._cubeSize-y);Ho(e,S,b,3*y,2*y),u.setRenderTarget(e),u.render(l,Jl)}}function fg(i){const t=[],e=[],n=[];let r=i;const s=i-Kr+1+Zu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let u=1/a;o>i-Kr?u=Zu[o-i+Kr-1]:o===0&&(u=0),n.push(u);const c=1/(a-2),p=-c,l=1+c,d=[p,p,l,p,l,l,p,p,l,l,p,l],f=6,g=6,_=3,m=2,h=1,x=new Float32Array(_*g*f),v=new Float32Array(m*g*f),y=new Float32Array(h*g*f);for(let b=0;b<f;b++){const w=b%3*2/3-1,R=b>2?0:-1,M=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];x.set(M,_*g*b),v.set(d,m*g*b);const E=[b,b,b,b,b,b];y.set(E,h*g*b)}const S=new we;S.setAttribute("position",new un(x,_)),S.setAttribute("uv",new un(v,m)),S.setAttribute("faceIndex",new un(y,h)),t.push(S),r>Kr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function th(i,t,e){const n=new Yi(i,t,e);return n.texture.mapping=io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ho(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function dg(i,t,e){const n=new Float32Array(dr),r=new L(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:au(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function eh(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:au(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function nh(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function au(){return`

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
	`}function pg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const u=a.mapping,c=u===ha||u===fa,p=u===Mr||u===Sr;if(c||p){let l=t.get(a);const d=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new yc(i)),l=c?e.fromEquirectangular(a,l):e.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,t.set(a,l),l.texture;if(l!==void 0)return l.texture;{const f=a.image;return c&&f&&f.height>0||p&&f&&r(f)?(e===null&&(e=new yc(i)),l=c?e.fromEquirectangular(a):e.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,t.set(a,l),a.addEventListener("dispose",s),l.texture):null}}}return a}function r(a){let u=0;const c=6;for(let p=0;p<c;p++)a[p]!==void 0&&u++;return u===c}function s(a){const u=a.target;u.removeEventListener("dispose",s);const c=t.get(u);c!==void 0&&(t.delete(u),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function mg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function gg(i,t,e,n){const r={},s=new WeakMap;function o(l){const d=l.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(l,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function u(l){const d=l.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(l){const d=[],f=l.index,g=l.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let v=0,y=x.length;v<y;v+=3){const S=x[v+0],b=x[v+1],w=x[v+2];d.push(S,b,b,w,w,S)}}else if(g!==void 0){const x=g.array;_=g.version;for(let v=0,y=x.length/3-1;v<y;v+=3){const S=v+0,b=v+1,w=v+2;d.push(S,b,b,w,w,S)}}else return;const m=new(Sf(d)?Yc:qc)(d,1);m.version=_;const h=s.get(l);h&&t.remove(h),s.set(l,m)}function p(l){const d=s.get(l);if(d){const f=l.index;f!==null&&d.version<f.version&&c(l)}else c(l);return s.get(l)}return{get:a,update:u,getWireframeAttribute:p}}function _g(i,t,e){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function u(d,f){i.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function p(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let h=0;h<g;h++)m+=f[h];e.update(m,n,1)}function l(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)c(d[h]/o,f[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let h=0;for(let x=0;x<g;x++)h+=f[x]*_[x];e.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=u,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=l}function vg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function xg(i,t,e){const n=new WeakMap,r=new Ne;function s(o,a,u){const c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=p!==void 0?p.length:0;let d=n.get(a);if(d===void 0||d.count!==l){let E=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",E)};var f=E;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let S=a.attributes.position.count*y,b=1;S>t.maxTextureSize&&(b=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const w=new Float32Array(S*b*4*l),R=new Wc(w,S,b,l);R.type=Kn,R.needsUpdate=!0;const M=y*4;for(let P=0;P<l;P++){const U=h[P],B=x[P],X=v[P],N=S*b*4*P;for(let z=0;z<U.count;z++){const Y=z*M;g===!0&&(r.fromBufferAttribute(U,z),w[N+Y+0]=r.x,w[N+Y+1]=r.y,w[N+Y+2]=r.z,w[N+Y+3]=0),_===!0&&(r.fromBufferAttribute(B,z),w[N+Y+4]=r.x,w[N+Y+5]=r.y,w[N+Y+6]=r.z,w[N+Y+7]=0),m===!0&&(r.fromBufferAttribute(X,z),w[N+Y+8]=r.x,w[N+Y+9]=r.y,w[N+Y+10]=r.z,w[N+Y+11]=X.itemSize===4?r.w:1)}}d={count:l,texture:R,size:new yt(S,b)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",c)}u.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function yg(i,t,e,n){let r=new WeakMap;function s(u){const c=n.render.frame,p=u.geometry,l=t.get(u,p);if(r.get(l)!==c&&(t.update(l),r.set(l,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),r.get(u)!==c&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){const d=u.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return l}function o(){r=new WeakMap}function a(u){const c=u.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Jf=new qe,ih=new Zc(1,1),Qf=new Wc,td=new wf,ed=new $c,rh=[],sh=[],oh=new Float32Array(16),ah=new Float32Array(9),lh=new Float32Array(4);function cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=rh[r];if(s===void 0&&(s=new Float32Array(r),rh[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pl(i,t){let e=sh[t];e===void 0&&(e=new Int32Array(t),sh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Tg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;lh.set(n),i.uniformMatrix2fv(this.addr,!1,lh),je(e,n)}}function wg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;ah.set(n),i.uniformMatrix3fv(this.addr,!1,ah),je(e,n)}}function Ag(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;oh.set(n),i.uniformMatrix4fv(this.addr,!1,oh),je(e,n)}}function Rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Lg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Fg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ih.compareFunction=Hc,s=ih):s=Jf,e.setTexture2D(t||s,r)}function Og(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||td,r)}function zg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||ed,r)}function Bg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Qf,r)}function kg(i){switch(i){case 5126:return Mg;case 35664:return Sg;case 35665:return bg;case 35666:return Eg;case 35674:return Tg;case 35675:return wg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Dg;case 5125:return Lg;case 36294:return Ug;case 36295:return Ig;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Bg}}function Vg(i,t){i.uniform1fv(this.addr,t)}function Hg(i,t){const e=cs(t,this.size,2);i.uniform2fv(this.addr,e)}function Gg(i,t){const e=cs(t,this.size,3);i.uniform3fv(this.addr,e)}function Wg(i,t){const e=cs(t,this.size,4);i.uniform4fv(this.addr,e)}function Xg(i,t){const e=cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qg(i,t){const e=cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Yg(i,t){const e=cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jg(i,t){i.uniform1iv(this.addr,t)}function $g(i,t){i.uniform2iv(this.addr,t)}function Kg(i,t){i.uniform3iv(this.addr,t)}function Zg(i,t){i.uniform4iv(this.addr,t)}function Jg(i,t){i.uniform1uiv(this.addr,t)}function Qg(i,t){i.uniform2uiv(this.addr,t)}function t_(i,t){i.uniform3uiv(this.addr,t)}function e_(i,t){i.uniform4uiv(this.addr,t)}function n_(i,t,e){const n=this.cache,r=t.length,s=pl(e,r);Ye(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Jf,s[o])}function i_(i,t,e){const n=this.cache,r=t.length,s=pl(e,r);Ye(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||td,s[o])}function r_(i,t,e){const n=this.cache,r=t.length,s=pl(e,r);Ye(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||ed,s[o])}function s_(i,t,e){const n=this.cache,r=t.length,s=pl(e,r);Ye(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Qf,s[o])}function o_(i){switch(i){case 5126:return Vg;case 35664:return Hg;case 35665:return Gg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return jg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Qg;case 36295:return t_;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return s_}}class a_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kg(e.type)}}class l_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o_(e.type)}}class c_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const ic=/(\w+)(\])?(\[|\.)?/g;function ch(i,t){i.seq.push(t),i.map[t.id]=t}function u_(i,t,e){const n=i.name,r=n.length;for(ic.lastIndex=0;;){const s=ic.exec(n),o=ic.lastIndex;let a=s[1];const u=s[2]==="]",c=s[3];if(u&&(a=a|0),c===void 0||c==="["&&o+2===r){ch(e,c===void 0?new a_(a,i,t):new l_(a,i,t));break}else{let l=e.map[a];l===void 0&&(l=new c_(a),ch(e,l)),e=l}}}class $o{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);u_(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],u=n[a.id];u.needsUpdate!==!1&&a.setValue(t,u.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function uh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const h_=37297;let f_=0;function d_(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const hh=new Jt;function p_(i){le._getMatrix(hh,le.workingColorSpace,i);const t=`mat3( ${hh.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Ws:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+d_(i.getShaderSource(t),a)}else return s}function m_(i,t){const e=p_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function g_(i,t){let e;switch(t){case rf:e="Linear";break;case sf:e="Reinhard";break;case of:e="Cineon";break;case af:e="ACESFilmic";break;case cf:e="AgX";break;case uf:e="Neutral";break;case lf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Go=new L;function __(){le.getLuminanceCoefficients(Go);const i=Go.x.toFixed(4),t=Go.y.toFixed(4),e=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function x_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function y_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ds(i){return i!==""}function dh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ph(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(M_,b_)}const S_=new Map;function b_(i,t){let e=te[t];if(e===void 0){const n=S_.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mc(e)}const E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(i){return i.replace(E_,T_)}function T_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function w_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function A_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mr:case Sr:t="ENVMAP_TYPE_CUBE";break;case io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function R_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Sr&&(t="ENVMAP_MODE_REFRACTION"),t}function C_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lc:t="ENVMAP_BLENDING_MULTIPLY";break;case ef:t="ENVMAP_BLENDING_MIX";break;case nf:t="ENVMAP_BLENDING_ADD";break}return t}function P_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function D_(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const u=w_(e),c=A_(e),p=R_(e),l=C_(e),d=P_(e),f=v_(e),g=x_(s),_=r.createProgram();let m,h,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),h.length>0&&(h+=`
`)):(m=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),h=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+l:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?te.tonemapping_pars_fragment:"",e.toneMapping!==yi?g_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,m_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),o=Mc(o),o=dh(o,e),o=ph(o,e),a=Mc(a),a=dh(a,e),a=ph(a,e),o=mh(o),a=mh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const v=x+m+o,y=x+h+a,S=uh(r,r.VERTEX_SHADER,v),b=uh(r,r.FRAGMENT_SHADER,y);r.attachShader(_,S),r.attachShader(_,b),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(P){if(i.debug.checkShaderErrors){const U=r.getProgramInfoLog(_)||"",B=r.getShaderInfoLog(S)||"",X=r.getShaderInfoLog(b)||"",N=U.trim(),z=B.trim(),Y=X.trim();let V=!0,J=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,S,b);else{const ht=fh(r,S,"vertex"),wt=fh(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+ht+`
`+wt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||Y==="")&&(J=!1);J&&(P.diagnostics={runnable:V,programLog:N,vertexShader:{log:z,prefix:m},fragmentShader:{log:Y,prefix:h}})}r.deleteShader(S),r.deleteShader(b),R=new $o(r,_),M=y_(r,_)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,h_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=b,this}let L_=0;class U_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new I_(t),e.set(t,n)),n}}class I_{constructor(t){this.id=L_++,this.code=t,this.usedTimes=0}}function N_(i,t,e,n,r,s,o){const a=new Xc,u=new U_,c=new Set,p=[],l=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,E,P,U,B){const X=U.fog,N=B.geometry,z=M.isMeshStandardMaterial?U.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||z),V=Y&&Y.mapping===io?Y.image.height:null,J=g[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ht=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,wt=ht!==void 0?ht.length:0;let Rt=0;N.morphAttributes.position!==void 0&&(Rt=1),N.morphAttributes.normal!==void 0&&(Rt=2),N.morphAttributes.color!==void 0&&(Rt=3);let Xt,se,qt,W;if(J){const ue=qn[J];Xt=ue.vertexShader,se=ue.fragmentShader}else Xt=M.vertexShader,se=M.fragmentShader,u.update(M),qt=u.getVertexShaderID(M),W=u.getFragmentShaderID(M);const Z=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),Ut=B.isInstancedMesh===!0,Pt=B.isBatchedMesh===!0,ne=!!M.map,Re=!!M.matcap,D=!!Y,ge=!!M.aoMap,It=!!M.lightMap,Nt=!!M.bumpMap,Tt=!!M.normalMap,be=!!M.displacementMap,Et=!!M.emissiveMap,Ht=!!M.metalnessMap,ce=!!M.roughnessMap,he=M.anisotropy>0,C=M.clearcoat>0,T=M.dispersion>0,k=M.iridescence>0,j=M.sheen>0,K=M.transmission>0,q=he&&!!M.anisotropyMap,At=C&&!!M.clearcoatMap,it=C&&!!M.clearcoatNormalMap,St=C&&!!M.clearcoatRoughnessMap,bt=k&&!!M.iridescenceMap,nt=k&&!!M.iridescenceThicknessMap,pt=j&&!!M.sheenColorMap,zt=j&&!!M.sheenRoughnessMap,Dt=!!M.specularMap,ut=!!M.specularColorMap,jt=!!M.specularIntensityMap,I=K&&!!M.transmissionMap,et=K&&!!M.thicknessMap,ot=!!M.gradientMap,xt=!!M.alphaMap,tt=M.alphaTest>0,$=!!M.alphaHash,Mt=!!M.extensions;let kt=yi;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(kt=i.toneMapping);const xe={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:Xt,fragmentShader:se,defines:M.defines,customVertexShaderID:qt,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&B._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&B.instanceColor!==null,instancingMorph:Ut&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Er,alphaToCoverage:!!M.alphaToCoverage,map:ne,matcap:Re,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:V,aoMap:ge,lightMap:It,bumpMap:Nt,normalMap:Tt,displacementMap:d&&be,emissiveMap:Et,normalMapObjectSpace:Tt&&M.normalMapType===pf,normalMapTangentSpace:Tt&&M.normalMapType===Vc,metalnessMap:Ht,roughnessMap:ce,anisotropy:he,anisotropyMap:q,clearcoat:C,clearcoatMap:At,clearcoatNormalMap:it,clearcoatRoughnessMap:St,dispersion:T,iridescence:k,iridescenceMap:bt,iridescenceThicknessMap:nt,sheen:j,sheenColorMap:pt,sheenRoughnessMap:zt,specularMap:Dt,specularColorMap:ut,specularIntensityMap:jt,transmission:K,transmissionMap:I,thicknessMap:et,gradientMap:ot,opaque:M.transparent===!1&&M.blending===_r&&M.alphaToCoverage===!1,alphaMap:xt,alphaTest:tt,alphaHash:$,combine:M.combine,mapUv:ne&&_(M.map.channel),aoMapUv:ge&&_(M.aoMap.channel),lightMapUv:It&&_(M.lightMap.channel),bumpMapUv:Nt&&_(M.bumpMap.channel),normalMapUv:Tt&&_(M.normalMap.channel),displacementMapUv:be&&_(M.displacementMap.channel),emissiveMapUv:Et&&_(M.emissiveMap.channel),metalnessMapUv:Ht&&_(M.metalnessMap.channel),roughnessMapUv:ce&&_(M.roughnessMap.channel),anisotropyMapUv:q&&_(M.anisotropyMap.channel),clearcoatMapUv:At&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:it&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:zt&&_(M.sheenRoughnessMap.channel),specularMapUv:Dt&&_(M.specularMap.channel),specularColorMapUv:ut&&_(M.specularColorMap.channel),specularIntensityMapUv:jt&&_(M.specularIntensityMap.channel),transmissionMapUv:I&&_(M.transmissionMap.channel),thicknessMapUv:et&&_(M.thicknessMap.channel),alphaMapUv:xt&&_(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Tt||he),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(ne||xt),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:st,skinning:B.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Rt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:ne&&M.map.isVideoTexture===!0&&le.getTransfer(M.map.colorSpace)===_e,decodeVideoTextureEmissive:Et&&M.emissiveMap.isVideoTexture===!0&&le.getTransfer(M.emissiveMap.colorSpace)===_e,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ze,flipSided:M.side===en,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Mt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&M.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function h(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)E.push(P),E.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(x(E,M),v(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function x(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function v(M,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){const E=g[M.type];let P;if(E){const U=qn[E];P=Cf.clone(U.uniforms)}else P=M.uniforms;return P}function S(M,E){let P;for(let U=0,B=p.length;U<B;U++){const X=p[U];if(X.cacheKey===E){P=X,++P.usedTimes;break}}return P===void 0&&(P=new D_(i,E,M,s),p.push(P)),P}function b(M){if(--M.usedTimes===0){const E=p.indexOf(M);p[E]=p[p.length-1],p.pop(),M.destroy()}}function w(M){u.remove(M)}function R(){u.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:p,dispose:R}}function F_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,u){i.get(o)[a]=u}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function O_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vh(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(l,d,f,g,_,m){let h=i[t];return h===void 0?(h={id:l.id,object:l,geometry:d,material:f,groupOrder:g,renderOrder:l.renderOrder,z:_,group:m},i[t]=h):(h.id=l.id,h.object=l,h.geometry=d,h.material=f,h.groupOrder=g,h.renderOrder=l.renderOrder,h.z=_,h.group=m),t++,h}function a(l,d,f,g,_,m){const h=o(l,d,f,g,_,m);f.transmission>0?n.push(h):f.transparent===!0?r.push(h):e.push(h)}function u(l,d,f,g,_,m){const h=o(l,d,f,g,_,m);f.transmission>0?n.unshift(h):f.transparent===!0?r.unshift(h):e.unshift(h)}function c(l,d){e.length>1&&e.sort(l||O_),n.length>1&&n.sort(d||_h),r.length>1&&r.sort(d||_h)}function p(){for(let l=t,d=i.length;l<d;l++){const f=i[l];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:u,finish:p,sort:c}}function z_(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new vh,i.set(n,[o])):r>=s.length?(o=new vh,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function B_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Wt};break;case"SpotLight":e={position:new L,direction:new L,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function k_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let V_=0;function H_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G_(i){const t=new B_,e=k_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const r=new L,s=new pe,o=new pe;function a(c){let p=0,l=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,h=0,x=0,v=0,y=0,S=0,b=0,w=0;c.sort(H_);for(let M=0,E=c.length;M<E;M++){const P=c[M],U=P.color,B=P.intensity,X=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)p+=U.r*B,l+=U.g*B,d+=U.b*B;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],B);w++}else if(P.isDirectionalLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,V=e.get(P);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=P.shadow.matrix,x++}n.directional[f]=z,f++}else if(P.isSpotLight){const z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(U).multiplyScalar(B),z.distance=X,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[_]=z;const Y=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,Y.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[_]=Y.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=N,y++}_++}else if(P.isRectAreaLight){const z=t.get(P);z.color.copy(U).multiplyScalar(B),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=z,m++}else if(P.isPointLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){const Y=P.shadow,V=e.get(P);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,V.shadowCameraNear=Y.camera.near,V.shadowCameraFar=Y.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=z,g++}else if(P.isHemisphereLight){const z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(B),z.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[h]=z,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=l,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==h||R.numDirectionalShadows!==x||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==S||R.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=h,R.numDirectionalShadows=x,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=S,R.numLightProbes=w,n.version=V_++)}function u(c,p){let l=0,d=0,f=0,g=0,_=0;const m=p.matrixWorldInverse;for(let h=0,x=c.length;h<x;h++){const v=c[h];if(v.isDirectionalLight){const y=n.directional[l];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),l++}else if(v.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:u,state:n}}function xh(i){const t=new G_(i),e=[],n=[];function r(p){c.camera=p,e.length=0,n.length=0}function s(p){e.push(p)}function o(p){n.push(p)}function a(){t.setup(e)}function u(p){t.setupView(e,p)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:u,pushLight:s,pushShadow:o}}function W_(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new xh(i),t.set(r,[a])):s>=o.length?(a=new xh(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`;function Y_(i,t,e){let n=new ol;const r=new yt,s=new yt,o=new Ne,a=new Xf({depthPacking:df}),u=new qf,c={},p=e.maxTextureSize,l={[Ti]:en,[en]:Ti,[ze]:ze},d=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:X_,fragmentShader:q_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new we;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Oe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let h=this.type;this.render=function(b,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const M=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ai),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const B=h!==ii&&this.type===ii,X=h===ii&&this.type!==ii;for(let N=0,z=b.length;N<z;N++){const Y=b[N],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const J=V.getFrameExtents();if(r.multiply(J),s.copy(V.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/J.x),r.x=s.x*J.x,V.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/J.y),r.y=s.y*J.y,V.mapSize.y=s.y)),V.map===null||B===!0||X===!0){const wt=this.type!==ii?{minFilter:yn,magFilter:yn}:{};V.map!==null&&V.map.dispose(),V.map=new Yi(r.x,r.y,wt),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ht=V.getViewportCount();for(let wt=0;wt<ht;wt++){const Rt=V.getViewport(wt);o.set(s.x*Rt.x,s.y*Rt.y,s.x*Rt.z,s.y*Rt.w),U.viewport(o),V.updateMatrices(Y,wt),n=V.getFrustum(),y(w,R,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===ii&&x(V,R),V.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(M,E,P)};function x(b,w){const R=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Yi(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,R,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,R,f,_,null)}function v(b,w,R,M){let E=null;const P=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)E=P;else if(E=R.isPointLight===!0?u:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const U=E.uuid,B=w.uuid;let X=c[U];X===void 0&&(X={},c[U]=X);let N=X[B];N===void 0&&(N=E.clone(),X[B]=N,w.addEventListener("dispose",S)),E=N}if(E.visible=w.visible,E.wireframe=w.wireframe,M===ii?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:l[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=i.properties.get(E);U.light=R}return E}function y(b,w,R,M,E){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===ii)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const B=t.update(b),X=b.material;if(Array.isArray(X)){const N=B.groups;for(let z=0,Y=N.length;z<Y;z++){const V=N[z],J=X[V.materialIndex];if(J&&J.visible){const ht=v(b,J,M,E);b.onBeforeShadow(i,b,w,R,B,ht,V),i.renderBufferDirect(R,null,B,ht,b,V),b.onAfterShadow(i,b,w,R,B,ht,V)}}}else if(X.visible){const N=v(b,X,M,E);b.onBeforeShadow(i,b,w,R,B,N,null),i.renderBufferDirect(R,null,B,N,b,null),b.onAfterShadow(i,b,w,R,B,N,null)}}const U=b.children;for(let B=0,X=U.length;B<X;B++)y(U[B],w,R,M,E)}function S(b){b.target.removeEventListener("dispose",S);for(const R in c){const M=c[R],E=b.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}const j_={[ra]:sa,[oa]:ca,[aa]:ua,[yr]:la,[sa]:ra,[ca]:oa,[ua]:aa,[la]:yr};function $_(i,t){function e(){let I=!1;const et=new Ne;let ot=null;const xt=new Ne(0,0,0,0);return{setMask:function(tt){ot!==tt&&!I&&(i.colorMask(tt,tt,tt,tt),ot=tt)},setLocked:function(tt){I=tt},setClear:function(tt,$,Mt,kt,xe){xe===!0&&(tt*=kt,$*=kt,Mt*=kt),et.set(tt,$,Mt,kt),xt.equals(et)===!1&&(i.clearColor(tt,$,Mt,kt),xt.copy(et))},reset:function(){I=!1,ot=null,xt.set(-1,0,0,0)}}}function n(){let I=!1,et=!1,ot=null,xt=null,tt=null;return{setReversed:function($){if(et!==$){const Mt=t.get("EXT_clip_control");$?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),et=$;const kt=tt;tt=null,this.setClear(kt)}},getReversed:function(){return et},setTest:function($){$?Z(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function($){ot!==$&&!I&&(i.depthMask($),ot=$)},setFunc:function($){if(et&&($=j_[$]),xt!==$){switch($){case ra:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case oa:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case aa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=$}},setLocked:function($){I=$},setClear:function($){tt!==$&&(et&&($=1-$),i.clearDepth($),tt=$)},reset:function(){I=!1,ot=null,xt=null,tt=null,et=!1}}}function r(){let I=!1,et=null,ot=null,xt=null,tt=null,$=null,Mt=null,kt=null,xe=null;return{setTest:function(ue){I||(ue?Z(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(ue){et!==ue&&!I&&(i.stencilMask(ue),et=ue)},setFunc:function(ue,mt,gt){(ot!==ue||xt!==mt||tt!==gt)&&(i.stencilFunc(ue,mt,gt),ot=ue,xt=mt,tt=gt)},setOp:function(ue,mt,gt){($!==ue||Mt!==mt||kt!==gt)&&(i.stencilOp(ue,mt,gt),$=ue,Mt=mt,kt=gt)},setLocked:function(ue){I=ue},setClear:function(ue){xe!==ue&&(i.clearStencil(ue),xe=ue)},reset:function(){I=!1,et=null,ot=null,xt=null,tt=null,$=null,Mt=null,kt=null,xe=null}}}const s=new e,o=new n,a=new r,u=new WeakMap,c=new WeakMap;let p={},l={},d=new WeakMap,f=[],g=null,_=!1,m=null,h=null,x=null,v=null,y=null,S=null,b=null,w=new Wt(0,0,0),R=0,M=!1,E=null,P=null,U=null,B=null,X=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Y=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=Y>=2);let J=null,ht={};const wt=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),Xt=new Ne().fromArray(wt),se=new Ne().fromArray(Rt);function qt(I,et,ot,xt){const tt=new Uint8Array(4),$=i.createTexture();i.bindTexture(I,$),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<ot;Mt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(et+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return $}const W={};W[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(yr),Nt(!1),Tt(dc),Z(i.CULL_FACE),ge(ai);function Z(I){p[I]!==!0&&(i.enable(I),p[I]=!0)}function st(I){p[I]!==!1&&(i.disable(I),p[I]=!1)}function Ut(I,et){return l[I]!==et?(i.bindFramebuffer(I,et),l[I]=et,I===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=et),I===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Pt(I,et){let ot=f,xt=!1;if(I){ot=d.get(et),ot===void 0&&(ot=[],d.set(et,ot));const tt=I.textures;if(ot.length!==tt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Mt=tt.length;$<Mt;$++)ot[$]=i.COLOR_ATTACHMENT0+$;ot.length=tt.length,xt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ot)}function ne(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const Re={[ki]:i.FUNC_ADD,[zh]:i.FUNC_SUBTRACT,[Bh]:i.FUNC_REVERSE_SUBTRACT};Re[kh]=i.MIN,Re[Vh]=i.MAX;const D={[Hh]:i.ZERO,[Gh]:i.ONE,[Wh]:i.SRC_COLOR,[na]:i.SRC_ALPHA,[Kh]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[qh]:i.DST_ALPHA,[Xh]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[$h]:i.ONE_MINUS_DST_COLOR,[Yh]:i.ONE_MINUS_DST_ALPHA,[Zh]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[Qh]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(I,et,ot,xt,tt,$,Mt,kt,xe,ue){if(I===ai){_===!0&&(st(i.BLEND),_=!1);return}if(_===!1&&(Z(i.BLEND),_=!0),I!==Oh){if(I!==m||ue!==M){if((h!==ki||y!==ki)&&(i.blendEquation(i.FUNC_ADD),h=ki,y=ki),ue)switch(I){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,v=null,S=null,b=null,w.set(0,0,0),R=0,m=I,M=ue}return}tt=tt||et,$=$||ot,Mt=Mt||xt,(et!==h||tt!==y)&&(i.blendEquationSeparate(Re[et],Re[tt]),h=et,y=tt),(ot!==x||xt!==v||$!==S||Mt!==b)&&(i.blendFuncSeparate(D[ot],D[xt],D[$],D[Mt]),x=ot,v=xt,S=$,b=Mt),(kt.equals(w)===!1||xe!==R)&&(i.blendColor(kt.r,kt.g,kt.b,xe),w.copy(kt),R=xe),m=I,M=!1}function It(I,et){I.side===ze?st(i.CULL_FACE):Z(i.CULL_FACE);let ot=I.side===en;et&&(ot=!ot),Nt(ot),I.blending===_r&&I.transparent===!1?ge(ai):ge(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);const xt=I.stencilWrite;a.setTest(xt),xt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Et(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(I){E!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),E=I)}function Tt(I){I!==Ih?(Z(i.CULL_FACE),I!==P&&(I===dc?i.cullFace(i.BACK):I===Nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),P=I}function be(I){I!==U&&(z&&i.lineWidth(I),U=I)}function Et(I,et,ot){I?(Z(i.POLYGON_OFFSET_FILL),(B!==et||X!==ot)&&(i.polygonOffset(et,ot),B=et,X=ot)):st(i.POLYGON_OFFSET_FILL)}function Ht(I){I?Z(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function ce(I){I===void 0&&(I=i.TEXTURE0+N-1),J!==I&&(i.activeTexture(I),J=I)}function he(I,et,ot){ot===void 0&&(J===null?ot=i.TEXTURE0+N-1:ot=J);let xt=ht[ot];xt===void 0&&(xt={type:void 0,texture:void 0},ht[ot]=xt),(xt.type!==I||xt.texture!==et)&&(J!==ot&&(i.activeTexture(ot),J=ot),i.bindTexture(I,et||W[I]),xt.type=I,xt.texture=et)}function C(){const I=ht[J];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(I){Xt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Xt.copy(I))}function zt(I){se.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),se.copy(I))}function Dt(I,et){let ot=c.get(et);ot===void 0&&(ot=new WeakMap,c.set(et,ot));let xt=ot.get(I);xt===void 0&&(xt=i.getUniformBlockIndex(et,I.name),ot.set(I,xt))}function ut(I,et){const xt=c.get(et).get(I);u.get(et)!==xt&&(i.uniformBlockBinding(et,xt,I.__bindingPointIndex),u.set(et,xt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},J=null,ht={},l={},d=new WeakMap,f=[],g=null,_=!1,m=null,h=null,x=null,v=null,y=null,S=null,b=null,w=new Wt(0,0,0),R=0,M=!1,E=null,P=null,U=null,B=null,X=null,Xt.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Z,disable:st,bindFramebuffer:Ut,drawBuffers:Pt,useProgram:ne,setBlending:ge,setMaterial:It,setFlipSided:Nt,setCullFace:Tt,setLineWidth:be,setPolygonOffset:Et,setScissorTest:Ht,activeTexture:ce,bindTexture:he,unbindTexture:C,compressedTexImage2D:T,compressedTexImage3D:k,texImage2D:bt,texImage3D:nt,updateUBOMapping:Dt,uniformBlockBinding:ut,texStorage2D:it,texStorage3D:St,texSubImage2D:j,texSubImage3D:K,compressedTexSubImage2D:q,compressedTexSubImage3D:At,scissor:pt,viewport:zt,reset:jt}}function K_(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,p=new WeakMap;let l;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return f?new OffscreenCanvas(C,T):Ys("canvas")}function _(C,T,k){let j=1;const K=he(C);if((K.width>k||K.height>k)&&(j=k/Math.max(K.width,K.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor(j*K.width),At=Math.floor(j*K.height);l===void 0&&(l=g(q,At));const it=T?g(q,At):l;return it.width=q,it.height=At,it.getContext("2d").drawImage(C,0,0,q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+At+")."),it}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function m(C){return C.generateMipmaps}function h(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,T,k,j,K=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=T;if(T===i.RED&&(k===i.FLOAT&&(q=i.R32F),k===i.HALF_FLOAT&&(q=i.R16F),k===i.UNSIGNED_BYTE&&(q=i.R8)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.R8UI),k===i.UNSIGNED_SHORT&&(q=i.R16UI),k===i.UNSIGNED_INT&&(q=i.R32UI),k===i.BYTE&&(q=i.R8I),k===i.SHORT&&(q=i.R16I),k===i.INT&&(q=i.R32I)),T===i.RG&&(k===i.FLOAT&&(q=i.RG32F),k===i.HALF_FLOAT&&(q=i.RG16F),k===i.UNSIGNED_BYTE&&(q=i.RG8)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RG8UI),k===i.UNSIGNED_SHORT&&(q=i.RG16UI),k===i.UNSIGNED_INT&&(q=i.RG32UI),k===i.BYTE&&(q=i.RG8I),k===i.SHORT&&(q=i.RG16I),k===i.INT&&(q=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(q=i.RGB16UI),k===i.UNSIGNED_INT&&(q=i.RGB32UI),k===i.BYTE&&(q=i.RGB8I),k===i.SHORT&&(q=i.RGB16I),k===i.INT&&(q=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),k===i.UNSIGNED_INT&&(q=i.RGBA32UI),k===i.BYTE&&(q=i.RGBA8I),k===i.SHORT&&(q=i.RGBA16I),k===i.INT&&(q=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),T===i.RGBA){const At=K?Ws:le.getTransfer(j);k===i.FLOAT&&(q=i.RGBA32F),k===i.HALF_FLOAT&&(q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(q=At===_e?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(C,T){let k;return C?T===null||T===qi||T===es?k=i.DEPTH24_STENCIL8:T===Kn?k=i.DEPTH32F_STENCIL8:T===ts&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===es?k=i.DEPTH_COMPONENT24:T===Kn?k=i.DEPTH_COMPONENT32F:T===ts&&(k=i.DEPTH_COMPONENT16),k}function S(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==yn&&C.minFilter!==Fn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function b(C){const T=C.target;T.removeEventListener("dispose",b),R(T),T.isVideoTexture&&p.delete(T)}function w(C){const T=C.target;T.removeEventListener("dispose",w),E(T)}function R(C){const T=n.get(C);if(T.__webglInit===void 0)return;const k=C.source,j=d.get(k);if(j){const K=j[T.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(C),Object.keys(j).length===0&&d.delete(k)}n.remove(C)}function M(C){const T=n.get(C);i.deleteTexture(T.__webglTexture);const k=C.source,j=d.get(k);delete j[T.__cacheKey],o.memory.textures--}function E(C){const T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let K=0;K<T.__webglFramebuffer[j].length;K++)i.deleteFramebuffer(T.__webglFramebuffer[j][K]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const k=C.textures;for(let j=0,K=k.length;j<K;j++){const q=n.get(k[j]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(k[j])}n.remove(C)}let P=0;function U(){P=0}function B(){const C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function X(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function N(C,T){const k=n.get(C);if(C.isVideoTexture&&Ht(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(k,C,T);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function z(C,T){const k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){W(k,C,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function Y(C,T){const k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){W(k,C,T);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function V(C,T){const k=n.get(C);if(C.version>0&&k.__version!==C.version){Z(k,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}const J={[br]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[Gs]:i.MIRRORED_REPEAT},ht={[yn]:i.NEAREST,[hf]:i.NEAREST_MIPMAP_NEAREST,[Ps]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[qo]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},wt={[mf]:i.NEVER,[Mf]:i.ALWAYS,[gf]:i.LESS,[Hc]:i.LEQUAL,[_f]:i.EQUAL,[yf]:i.GEQUAL,[vf]:i.GREATER,[xf]:i.NOTEQUAL};function Rt(C,T){if(T.type===Kn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Fn||T.magFilter===qo||T.magFilter===Ps||T.magFilter===Gi||T.minFilter===Fn||T.minFilter===qo||T.minFilter===Ps||T.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,J[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,J[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,J[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ht[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ht[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==Ps&&T.minFilter!==Gi||T.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Xt(C,T){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",b));const j=T.source;let K=d.get(j);K===void 0&&(K={},d.set(j,K));const q=X(T);if(q!==C.__cacheKey){K[q]===void 0&&(K[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),K[q].usedTimes++;const At=K[C.__cacheKey];At!==void 0&&(K[C.__cacheKey].usedTimes--,At.usedTimes===0&&M(T)),C.__cacheKey=q,C.__webglTexture=K[q].texture}return k}function se(C,T,k){return Math.floor(Math.floor(C/k)/T)}function qt(C,T,k,j){const q=C.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,j,T.data);else{q.sort((nt,pt)=>nt.start-pt.start);let At=0;for(let nt=1;nt<q.length;nt++){const pt=q[At],zt=q[nt],Dt=pt.start+pt.count,ut=se(zt.start,T.width,4),jt=se(pt.start,T.width,4);zt.start<=Dt+1&&ut===jt&&se(zt.start+zt.count-1,T.width,4)===ut?pt.count=Math.max(pt.count,zt.start+zt.count-pt.start):(++At,q[At]=zt)}q.length=At+1;const it=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let nt=0,pt=q.length;nt<pt;nt++){const zt=q[nt],Dt=Math.floor(zt.start/4),ut=Math.ceil(zt.count/4),jt=Dt%T.width,I=Math.floor(Dt/T.width),et=ut,ot=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,jt,I,et,ot,k,j,T.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,it),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function W(C,T,k){let j=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=i.TEXTURE_3D);const K=Xt(C,T),q=T.source;e.bindTexture(j,C.__webglTexture,i.TEXTURE0+k);const At=n.get(q);if(q.version!==At.__version||K===!0){e.activeTexture(i.TEXTURE0+k);const it=le.getPrimaries(le.workingColorSpace),St=T.colorSpace===xi?null:le.getPrimaries(T.colorSpace),bt=T.colorSpace===xi||it===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let nt=_(T.image,!1,r.maxTextureSize);nt=ce(T,nt);const pt=s.convert(T.format,T.colorSpace),zt=s.convert(T.type);let Dt=v(T.internalFormat,pt,zt,T.colorSpace,T.isVideoTexture);Rt(j,T);let ut;const jt=T.mipmaps,I=T.isVideoTexture!==!0,et=At.__version===void 0||K===!0,ot=q.dataReady,xt=S(T,nt);if(T.isDepthTexture)Dt=y(T.format===is,T.type),et&&(I?e.texStorage2D(i.TEXTURE_2D,1,Dt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,nt.width,nt.height,0,pt,zt,null));else if(T.isDataTexture)if(jt.length>0){I&&et&&e.texStorage2D(i.TEXTURE_2D,xt,Dt,jt[0].width,jt[0].height);for(let tt=0,$=jt.length;tt<$;tt++)ut=jt[tt],I?ot&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ut.width,ut.height,pt,zt,ut.data):e.texImage2D(i.TEXTURE_2D,tt,Dt,ut.width,ut.height,0,pt,zt,ut.data);T.generateMipmaps=!1}else I?(et&&e.texStorage2D(i.TEXTURE_2D,xt,Dt,nt.width,nt.height),ot&&qt(T,nt,pt,zt)):e.texImage2D(i.TEXTURE_2D,0,Dt,nt.width,nt.height,0,pt,zt,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){I&&et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Dt,jt[0].width,jt[0].height,nt.depth);for(let tt=0,$=jt.length;tt<$;tt++)if(ut=jt[tt],T.format!==On)if(pt!==null)if(I){if(ot)if(T.layerUpdates.size>0){const Mt=Ku(ut.width,ut.height,T.format,T.type);for(const kt of T.layerUpdates){const xe=ut.data.subarray(kt*Mt/ut.data.BYTES_PER_ELEMENT,(kt+1)*Mt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,kt,ut.width,ut.height,1,pt,xe)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ut.width,ut.height,nt.depth,pt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Dt,ut.width,ut.height,nt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ut.width,ut.height,nt.depth,pt,zt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Dt,ut.width,ut.height,nt.depth,0,pt,zt,ut.data)}else{I&&et&&e.texStorage2D(i.TEXTURE_2D,xt,Dt,jt[0].width,jt[0].height);for(let tt=0,$=jt.length;tt<$;tt++)ut=jt[tt],T.format!==On?pt!==null?I?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,ut.width,ut.height,pt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Dt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ot&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ut.width,ut.height,pt,zt,ut.data):e.texImage2D(i.TEXTURE_2D,tt,Dt,ut.width,ut.height,0,pt,zt,ut.data)}else if(T.isDataArrayTexture)if(I){if(et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Dt,nt.width,nt.height,nt.depth),ot)if(T.layerUpdates.size>0){const tt=Ku(nt.width,nt.height,T.format,T.type);for(const $ of T.layerUpdates){const Mt=nt.data.subarray($*tt/nt.data.BYTES_PER_ELEMENT,($+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,nt.width,nt.height,1,pt,zt,Mt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,zt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,nt.width,nt.height,nt.depth,0,pt,zt,nt.data);else if(T.isData3DTexture)I?(et&&e.texStorage3D(i.TEXTURE_3D,xt,Dt,nt.width,nt.height,nt.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,zt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,nt.width,nt.height,nt.depth,0,pt,zt,nt.data);else if(T.isFramebufferTexture){if(et)if(I)e.texStorage2D(i.TEXTURE_2D,xt,Dt,nt.width,nt.height);else{let tt=nt.width,$=nt.height;for(let Mt=0;Mt<xt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Dt,tt,$,0,pt,zt,null),tt>>=1,$>>=1}}else if(jt.length>0){if(I&&et){const tt=he(jt[0]);e.texStorage2D(i.TEXTURE_2D,xt,Dt,tt.width,tt.height)}for(let tt=0,$=jt.length;tt<$;tt++)ut=jt[tt],I?ot&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,pt,zt,ut):e.texImage2D(i.TEXTURE_2D,tt,Dt,pt,zt,ut);T.generateMipmaps=!1}else if(I){if(et){const tt=he(nt);e.texStorage2D(i.TEXTURE_2D,xt,Dt,tt.width,tt.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,zt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,pt,zt,nt);m(T)&&h(j),At.__version=q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Z(C,T,k){if(T.image.length!==6)return;const j=Xt(C,T),K=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);const q=n.get(K);if(K.version!==q.__version||j===!0){e.activeTexture(i.TEXTURE0+k);const At=le.getPrimaries(le.workingColorSpace),it=T.colorSpace===xi?null:le.getPrimaries(T.colorSpace),St=T.colorSpace===xi||At===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const bt=T.isCompressedTexture||T.image[0].isCompressedTexture,nt=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let $=0;$<6;$++)!bt&&!nt?pt[$]=_(T.image[$],!0,r.maxCubemapSize):pt[$]=nt?T.image[$].image:T.image[$],pt[$]=ce(T,pt[$]);const zt=pt[0],Dt=s.convert(T.format,T.colorSpace),ut=s.convert(T.type),jt=v(T.internalFormat,Dt,ut,T.colorSpace),I=T.isVideoTexture!==!0,et=q.__version===void 0||j===!0,ot=K.dataReady;let xt=S(T,zt);Rt(i.TEXTURE_CUBE_MAP,T);let tt;if(bt){I&&et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,jt,zt.width,zt.height);for(let $=0;$<6;$++){tt=pt[$].mipmaps;for(let Mt=0;Mt<tt.length;Mt++){const kt=tt[Mt];T.format!==On?Dt!==null?I?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt,0,0,kt.width,kt.height,Dt,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt,jt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt,0,0,kt.width,kt.height,Dt,ut,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt,jt,kt.width,kt.height,0,Dt,ut,kt.data)}}}else{if(tt=T.mipmaps,I&&et){tt.length>0&&xt++;const $=he(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,jt,$.width,$.height)}for(let $=0;$<6;$++)if(nt){I?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,pt[$].width,pt[$].height,Dt,ut,pt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,jt,pt[$].width,pt[$].height,0,Dt,ut,pt[$].data);for(let Mt=0;Mt<tt.length;Mt++){const xe=tt[Mt].image[$].image;I?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt+1,0,0,xe.width,xe.height,Dt,ut,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt+1,jt,xe.width,xe.height,0,Dt,ut,xe.data)}}else{I?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Dt,ut,pt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,jt,Dt,ut,pt[$]);for(let Mt=0;Mt<tt.length;Mt++){const kt=tt[Mt];I?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt+1,0,0,Dt,ut,kt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt+1,jt,Dt,ut,kt.image[$])}}}m(T)&&h(i.TEXTURE_CUBE_MAP),q.__version=K.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function st(C,T,k,j,K,q){const At=s.convert(k.format,k.colorSpace),it=s.convert(k.type),St=v(k.internalFormat,At,it,k.colorSpace),bt=n.get(T),nt=n.get(k);if(nt.__renderTarget=T,!bt.__hasExternalTextures){const pt=Math.max(1,T.width>>q),zt=Math.max(1,T.height>>q);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,q,St,pt,zt,T.depth,0,At,it,null):e.texImage2D(K,q,St,pt,zt,0,At,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Et(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,K,nt.__webglTexture,0,be(T)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,K,nt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(C,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){const j=T.depthTexture,K=j&&j.isDepthTexture?j.type:null,q=y(T.stencilBuffer,K),At=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=be(T);Et(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,q,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,C)}else{const j=T.textures;for(let K=0;K<j.length;K++){const q=j[K],At=s.convert(q.format,q.colorSpace),it=s.convert(q.type),St=v(q.internalFormat,At,it,q.colorSpace),bt=be(T);k&&Et(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,St,T.width,T.height):Et(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,St,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,St,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);const K=j.__webglTexture,q=be(T);if(T.depthTexture.format===ns)Et(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(T.depthTexture.format===is)Et(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function ne(C){const T=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){const K=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",K)};j.addEventListener("dispose",K),T.__depthDisposeCallback=K}T.__boundDepthTexture=j}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const j=C.texture.mipmaps;j&&j.length>0?Pt(T.__webglFramebuffer[0],C):Pt(T.__webglFramebuffer,C)}else if(k){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=i.createRenderbuffer(),Ut(T.__webglDepthbuffer[j],C,!1);else{const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}else{const j=C.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ut(T.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(C,T,k){const j=n.get(C);T!==void 0&&st(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ne(C)}function D(C){const T=C.texture,k=n.get(C),j=n.get(T);C.addEventListener("dispose",w);const K=C.textures,q=C.isWebGLCubeRenderTarget===!0,At=K.length>1;if(At||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=T.version,o.memory.textures++),q){k.__webglFramebuffer=[];for(let it=0;it<6;it++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[it]=[];for(let St=0;St<T.mipmaps.length;St++)k.__webglFramebuffer[it][St]=i.createFramebuffer()}else k.__webglFramebuffer[it]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let it=0;it<T.mipmaps.length;it++)k.__webglFramebuffer[it]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(At)for(let it=0,St=K.length;it<St;it++){const bt=n.get(K[it]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Et(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let it=0;it<K.length;it++){const St=K[it];k.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[it]);const bt=s.convert(St.format,St.colorSpace),nt=s.convert(St.type),pt=v(St.internalFormat,bt,nt,St.colorSpace,C.isXRRenderTarget===!0),zt=be(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,pt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,k.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,T);for(let it=0;it<6;it++)if(T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)st(k.__webglFramebuffer[it][St],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,St);else st(k.__webglFramebuffer[it],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(T)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let it=0,St=K.length;it<St;it++){const bt=K[it],nt=n.get(bt);let pt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,nt.__webglTexture),Rt(pt,bt),st(k.__webglFramebuffer,C,bt,i.COLOR_ATTACHMENT0+it,pt,0),m(bt)&&h(pt)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,j.__webglTexture),Rt(it,T),T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)st(k.__webglFramebuffer[St],C,T,i.COLOR_ATTACHMENT0,it,St);else st(k.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,it,0);m(T)&&h(it),e.unbindTexture()}C.depthBuffer&&ne(C)}function ge(C){const T=C.textures;for(let k=0,j=T.length;k<j;k++){const K=T[k];if(m(K)){const q=x(C),At=n.get(K).__webglTexture;e.bindTexture(q,At),h(q),e.unbindTexture()}}}const It=[],Nt=[];function Tt(C){if(C.samples>0){if(Et(C)===!1){const T=C.textures,k=C.width,j=C.height;let K=i.COLOR_BUFFER_BIT;const q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(C),it=T.length>1;if(it)for(let bt=0;bt<T.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const St=C.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let bt=0;bt<T.length;bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);const nt=n.get(T[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,k,j,0,0,k,j,K,i.NEAREST),u===!0&&(It.length=0,Nt.length=0,It.push(i.COLOR_ATTACHMENT0+bt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(It.push(q),Nt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let bt=0;bt<T.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);const nt=n.get(T[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&u){const T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function be(C){return Math.min(r.maxSamples,C.samples)}function Et(C){const T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ht(C){const T=o.render.frame;p.get(C)!==T&&(p.set(C,T),C.update())}function ce(C,T){const k=C.colorSpace,j=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Er&&k!==xi&&(le.getTransfer(k)===_e?(j!==On||K!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}function he(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=V,this.rebindTextures=Re,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Et}function nd(i,t){function e(n,r=xi){let s;const o=le.getTransfer(r);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return i.BYTE;if(n===Nc)return i.SHORT;if(n===ts)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===ls)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===On)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===Qa)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===kc)return i.RG;if(n===el)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===Is||n===Ns||n===Fs||n===Os)if(o===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Is)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Is)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ns)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Os)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===da||n===pa||n===ma||n===ga)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===da)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===va||n===xa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_a||n===va)return o===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===xa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ya||n===Ma||n===Sa||n===ba||n===Ea||n===Ta||n===wa||n===Aa||n===Ra||n===Ca||n===Pa||n===Da||n===La||n===Ua)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ya)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ma)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ea)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ra)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ca)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ia||n===Na||n===Fa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ia)return o===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oa||n===za||n===Ba||n===ka)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Oa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===za)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`;class Q_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Jc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Vn({vertexShader:Z_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tv extends Ar{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",u=1,c=null,p=null,l=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Q_,h={},x=e.getContextAttributes();let v=null,y=null;const S=[],b=[],w=new yt;let R=null;const M=new wn;M.viewport=new Ne;const E=new wn;E.viewport=new Ne;const P=[M,E],U=new Kf;let B=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=S[W];return Z===void 0&&(Z=new Yo,S[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=S[W];return Z===void 0&&(Z=new Yo,S[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=S[W];return Z===void 0&&(Z=new Yo,S[W]=Z),Z.getHandSpace()};function N(W){const Z=b.indexOf(W.inputSource);if(Z===-1)return;const st=S[Z];st!==void 0&&(st.update(W.inputSource,W.frame,c||o),st.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",Y);for(let W=0;W<S.length;W++){const Z=b[W];Z!==null&&(b[W]=null,S[W].disconnect(Z))}B=null,X=null,m.reset();for(const W in h)delete h[W];t.setRenderTarget(v),f=null,d=null,l=null,r=null,y=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return l===null&&_&&(l=new XRWebGLBinding(r,e)),l},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",z),r.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,Ut=null,Pt=null;x.depth&&(Pt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=x.stencil?is:ns,Ut=x.stencil?es:qi);const ne={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:s};l=this.getBinding(),d=l.createProjectionLayer(ne),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Yi(d.textureWidth,d.textureHeight,{format:On,type:Qn,depthTexture:new Zc(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const st={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,st),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Yi(f.framebufferWidth,f.framebufferHeight,{format:On,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(u),c=null,o=await r.requestReferenceSpace(a),qt.setContext(r),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(W){for(let Z=0;Z<W.removed.length;Z++){const st=W.removed[Z],Ut=b.indexOf(st);Ut>=0&&(b[Ut]=null,S[Ut].disconnect(st))}for(let Z=0;Z<W.added.length;Z++){const st=W.added[Z];let Ut=b.indexOf(st);if(Ut===-1){for(let ne=0;ne<S.length;ne++)if(ne>=b.length){b.push(st),Ut=ne;break}else if(b[ne]===null){b[ne]=st,Ut=ne;break}if(Ut===-1)break}const Pt=S[Ut];Pt&&Pt.connect(st)}}const V=new L,J=new L;function ht(W,Z,st){V.setFromMatrixPosition(Z.matrixWorld),J.setFromMatrixPosition(st.matrixWorld);const Ut=V.distanceTo(J),Pt=Z.projectionMatrix.elements,ne=st.projectionMatrix.elements,Re=Pt[14]/(Pt[10]-1),D=Pt[14]/(Pt[10]+1),ge=(Pt[9]+1)/Pt[5],It=(Pt[9]-1)/Pt[5],Nt=(Pt[8]-1)/Pt[0],Tt=(ne[8]+1)/ne[0],be=Re*Nt,Et=Re*Tt,Ht=Ut/(-Nt+Tt),ce=Ht*-Nt;if(Z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ce),W.translateZ(Ht),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Pt[10]===-1)W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const he=Re+Ht,C=D+Ht,T=be-ce,k=Et+(Ut-ce),j=ge*D/C*he,K=It*D/C*he;W.projectionMatrix.makePerspective(T,k,j,K,he,C),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function wt(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let Z=W.near,st=W.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(st=m.depthFar)),U.near=E.near=M.near=Z,U.far=E.far=M.far=st,(B!==U.near||X!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,X=U.far),U.layers.mask=W.layers.mask|6,M.layers.mask=U.layers.mask&3,E.layers.mask=U.layers.mask&5;const Ut=W.parent,Pt=U.cameras;wt(U,Ut);for(let ne=0;ne<Pt.length;ne++)wt(Pt[ne],Ut);Pt.length===2?ht(U,M,E):U.projectionMatrix.copy(M.projectionMatrix),Rt(W,U,Ut)};function Rt(W,Z,st){st===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(st.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=qs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return u},this.setFoveation=function(W){u=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(W){return h[W]};let Xt=null;function se(W,Z){if(p=Z.getViewerPose(c||o),g=Z,p!==null){const st=p.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ut=!1;st.length!==U.cameras.length&&(U.cameras.length=0,Ut=!0);for(let D=0;D<st.length;D++){const ge=st[D];let It=null;if(f!==null)It=f.getViewport(ge);else{const Tt=l.getViewSubImage(d,ge);It=Tt.viewport,D===0&&(t.setRenderTargetTextures(y,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(y))}let Nt=P[D];Nt===void 0&&(Nt=new wn,Nt.layers.enable(D),Nt.viewport=new Ne,P[D]=Nt),Nt.matrix.fromArray(ge.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(ge.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(It.x,It.y,It.width,It.height),D===0&&(U.matrix.copy(Nt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ut===!0&&U.cameras.push(Nt)}const Pt=r.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){l=n.getBinding();const D=l.getDepthInformation(st[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(Pt&&Pt.includes("camera-access")&&_){t.state.unbindTexture(),l=n.getBinding();for(let D=0;D<st.length;D++){const ge=st[D].camera;if(ge){let It=h[ge];It||(It=new Jc,h[ge]=It);const Nt=l.getCameraImage(ge);It.sourceTexture=Nt}}}}for(let st=0;st<S.length;st++){const Ut=b[st],Pt=S[st];Ut!==null&&Pt!==void 0&&Pt.update(Ut,Z,c||o)}Xt&&Xt(W,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const qt=new Zf;qt.setAnimationLoop(se),this.setAnimationLoop=function(W){Xt=W},this.dispose=function(){}}}const or=new kn,ev=new pe;function nv(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Rf(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,x,v,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),l(m,h)):h.isMeshPhongMaterial?(s(m,h),p(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&f(m,h,y)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),_(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?u(m,h,x,v):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===en&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===en&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const x=t.get(h),v=x.envMap,y=x.envMapRotation;v&&(m.envMap.value=v,or.copy(y),or.x*=-1,or.y*=-1,or.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),m.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(or)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function u(m,h,x,v){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*x,m.scale.value=v*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function p(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function l(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function f(m,h,x){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===en&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const x=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function iv(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(x,v){const y=v.program;n.uniformBlockBinding(x,y)}function c(x,v){let y=r[x.id];y===void 0&&(g(x),y=p(x),r[x.id]=y,x.addEventListener("dispose",m));const S=v.program;n.updateUBOMapping(x,S);const b=t.render.frame;s[x.id]!==b&&(d(x),s[x.id]=b)}function p(x){const v=l();x.__bindingPointIndex=v;const y=i.createBuffer(),S=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function l(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const v=r[x.id],y=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,w=y.length;b<w;b++){const R=Array.isArray(y[b])?y[b]:[y[b]];for(let M=0,E=R.length;M<E;M++){const P=R[M];if(f(P,b,M,S)===!0){const U=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let X=0;for(let N=0;N<B.length;N++){const z=B[N],Y=_(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,U+X,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,X),X+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,v,y,S){const b=x.value,w=v+"_"+y;if(S[w]===void 0)return typeof b=="number"||typeof b=="boolean"?S[w]=b:S[w]=b.clone(),!0;{const R=S[w];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return S[w]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(x){const v=x.uniforms;let y=0;const S=16;for(let w=0,R=v.length;w<R;w++){const M=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,P=M.length;E<P;E++){const U=M[E],B=Array.isArray(U.value)?U.value:[U.value];for(let X=0,N=B.length;X<N;X++){const z=B[X],Y=_(z),V=y%S,J=V%Y.boundary,ht=V+J;y+=J,ht!==0&&S-ht<Y.storage&&(y+=S-ht),U.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=Y.storage}}}const b=y%S;return b>0&&(y+=S-b),x.__size=y,x.__cache={},this}function _(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){const v=x.target;v.removeEventListener("dispose",m);const y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function h(){for(const x in r)i.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:u,update:c,dispose:h}}class id{constructor(t={}){const{canvas:e=bf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const x=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let S=!1;this._outputColorSpace=ln;let b=0,w=0,R=null,M=-1,E=null;const P=new Ne,U=new Ne;let B=null;const X=new Wt(0);let N=0,z=e.width,Y=e.height,V=1,J=null,ht=null;const wt=new Ne(0,0,z,Y),Rt=new Ne(0,0,z,Y);let Xt=!1;const se=new ol;let qt=!1,W=!1;const Z=new pe,st=new L,Ut=new Ne,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function Re(){return R===null?V:1}let D=n;function ge(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$a}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),D===null){const F="webgl2";if(D=ge(F,A),D===null)throw ge(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let It,Nt,Tt,be,Et,Ht,ce,he,C,T,k,j,K,q,At,it,St,bt,nt,pt,zt,Dt,ut,jt;function I(){It=new mg(D),It.init(),Dt=new nd(D,It),Nt=new lg(D,It,t,Dt),Tt=new $_(D,It),Nt.reversedDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),be=new vg(D),Et=new F_,Ht=new K_(D,It,Tt,Et,Nt,Dt,be),ce=new ug(y),he=new pg(y),C=new Ep(D),ut=new og(D,C),T=new gg(D,C,be,ut),k=new yg(D,T,C,be),nt=new xg(D,Nt,Ht),it=new cg(Et),j=new N_(y,ce,he,It,Nt,ut,it),K=new nv(y,Et),q=new z_,At=new W_(It),bt=new sg(y,ce,he,Tt,k,f,u),St=new Y_(y,k,Nt),jt=new iv(D,be,Nt,Tt),pt=new ag(D,It,be),zt=new _g(D,It,be),be.programs=j.programs,y.capabilities=Nt,y.extensions=It,y.properties=Et,y.renderLists=q,y.shadowMap=St,y.state=Tt,y.info=be}I();const et=new tv(y,D);this.xr=et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=It.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=It.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(z,Y,!1))},this.getSize=function(A){return A.set(z,Y)},this.setSize=function(A,F,H=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,Y=F,e.width=Math.floor(A*V),e.height=Math.floor(F*V),H===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(z*V,Y*V).floor()},this.setDrawingBufferSize=function(A,F,H){z=A,Y=F,V=H,e.width=Math.floor(A*H),e.height=Math.floor(F*H),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(wt)},this.setViewport=function(A,F,H,G){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,F,H,G),Tt.viewport(P.copy(wt).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(Rt)},this.setScissor=function(A,F,H,G){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,F,H,G),Tt.scissor(U.copy(Rt).multiplyScalar(V).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(A){Tt.setScissorTest(Xt=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){ht=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,H=!0){let G=0;if(A){let O=!1;if(R!==null){const Q=R.texture.format;O=Q===nl||Q===el||Q===tl}if(O){const Q=R.texture.type,ft=Q===Qn||Q===qi||Q===ts||Q===es||Q===Za||Q===Ja,vt=bt.getClearColor(),_t=bt.getClearAlpha(),Ot=vt.r,Bt=vt.g,Lt=vt.b;ft?(g[0]=Ot,g[1]=Bt,g[2]=Lt,g[3]=_t,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ot,_[1]=Bt,_[2]=Lt,_[3]=_t,D.clearBufferiv(D.COLOR,0,_))}else G|=D.COLOR_BUFFER_BIT}F&&(G|=D.DEPTH_BUFFER_BIT),H&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),bt.dispose(),q.dispose(),At.dispose(),Et.dispose(),ce.dispose(),he.dispose(),k.dispose(),ut.dispose(),jt.dispose(),j.dispose(),et.dispose(),et.removeEventListener("sessionstart",gt),et.removeEventListener("sessionend",Ft),rt.stop()};function ot(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=be.autoReset,F=St.enabled,H=St.autoUpdate,G=St.needsUpdate,O=St.type;I(),be.autoReset=A,St.enabled=F,St.autoUpdate=H,St.needsUpdate=G,St.type=O}function tt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $(A){const F=A.target;F.removeEventListener("dispose",$),Mt(F)}function Mt(A){kt(A),Et.remove(A)}function kt(A){const F=Et.get(A).programs;F!==void 0&&(F.forEach(function(H){j.releaseProgram(H)}),A.isShaderMaterial&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,H,G,O,Q){F===null&&(F=Pt);const ft=O.isMesh&&O.matrixWorld.determinant()<0,vt=Sn(A,F,H,G,O);Tt.setMaterial(G,ft);let _t=H.index,Ot=1;if(G.wireframe===!0){if(_t=T.getWireframeAttribute(H),_t===void 0)return;Ot=2}const Bt=H.drawRange,Lt=H.attributes.position;let Kt=Bt.start*Ot,de=(Bt.start+Bt.count)*Ot;Q!==null&&(Kt=Math.max(Kt,Q.start*Ot),de=Math.min(de,(Q.start+Q.count)*Ot)),_t!==null?(Kt=Math.max(Kt,0),de=Math.min(de,_t.count)):Lt!=null&&(Kt=Math.max(Kt,0),de=Math.min(de,Lt.count));const Ce=de-Kt;if(Ce<0||Ce===1/0)return;ut.setup(O,G,vt,H,_t);let ye,ie=pt;if(_t!==null&&(ye=C.get(_t),ie=zt,ie.setIndex(ye)),O.isMesh)G.wireframe===!0?(Tt.setLineWidth(G.wireframeLinewidth*Re()),ie.setMode(D.LINES)):ie.setMode(D.TRIANGLES);else if(O.isLine){let Ct=G.linewidth;Ct===void 0&&(Ct=1),Tt.setLineWidth(Ct*Re()),O.isLineSegments?ie.setMode(D.LINES):O.isLineLoop?ie.setMode(D.LINE_LOOP):ie.setMode(D.LINE_STRIP)}else O.isPoints?ie.setMode(D.POINTS):O.isSprite&&ie.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(It.get("WEBGL_multi_draw"))ie.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ct=O._multiDrawStarts,Ae=O._multiDrawCounts,oe=O._multiDrawCount,rn=_t?C.get(_t).bytesPerElement:1,Li=Et.get(G).currentProgram.getUniforms();for(let bn=0;bn<oe;bn++)Li.setValue(D,"_gl_DrawID",bn),ie.render(Ct[bn]/rn,Ae[bn])}else if(O.isInstancedMesh)ie.renderInstances(Kt,Ce,O.count);else if(H.isInstancedBufferGeometry){const Ct=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ae=Math.min(H.instanceCount,Ct);ie.renderInstances(Kt,Ce,Ae)}else ie.render(Kt,Ce)};function xe(A,F,H){A.transparent===!0&&A.side===ze&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,Te(A,F,H),A.side=Ti,A.needsUpdate=!0,Te(A,F,H),A.side=ze):Te(A,F,H)}this.compile=function(A,F,H=null){H===null&&(H=A),h=At.get(H),h.init(F),v.push(h),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(h.pushLight(O),O.castShadow&&h.pushShadow(O))}),A!==H&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(h.pushLight(O),O.castShadow&&h.pushShadow(O))}),h.setupLights();const G=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const Q=O.material;if(Q)if(Array.isArray(Q))for(let ft=0;ft<Q.length;ft++){const vt=Q[ft];xe(vt,H,O),G.add(vt)}else xe(Q,H,O),G.add(Q)}),h=v.pop(),G},this.compileAsync=function(A,F,H=null){const G=this.compile(A,F,H);return new Promise(O=>{function Q(){if(G.forEach(function(ft){Et.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){O(A);return}setTimeout(Q,10)}It.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let ue=null;function mt(A){ue&&ue(A)}function gt(){rt.stop()}function Ft(){rt.start()}const rt=new Zf;rt.setAnimationLoop(mt),typeof self<"u"&&rt.setContext(self),this.setAnimationLoop=function(A){ue=A,et.setAnimationLoop(A),A===null?rt.stop():rt.start()},et.addEventListener("sessionstart",gt),et.addEventListener("sessionend",Ft),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(F),F=et.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,F,R),h=At.get(A,v.length),h.init(F),v.push(h),Z.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),se.setFromProjectionMatrix(Z,Zn,F.reversedDepth),W=this.localClippingEnabled,qt=it.init(this.clippingPlanes,W),m=q.get(A,x.length),m.init(),x.push(m),et.enabled===!0&&et.isPresenting===!0){const Q=y.xr.getDepthSensingMesh();Q!==null&&$t(Q,F,-1/0,y.sortObjects)}$t(A,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(J,ht),ne=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ne&&bt.addToRenderList(m,A),this.info.render.frame++,qt===!0&&it.beginShadows();const H=h.state.shadowsArray;St.render(H,A,F),qt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,O=m.transmissive;if(h.setupLights(),F.isArrayCamera){const Q=F.cameras;if(O.length>0)for(let ft=0,vt=Q.length;ft<vt;ft++){const _t=Q[ft];ti(G,O,A,_t)}ne&&bt.render(A);for(let ft=0,vt=Q.length;ft<vt;ft++){const _t=Q[ft];Ee(m,A,_t,_t.viewport)}}else O.length>0&&ti(G,O,A,F),ne&&bt.render(A),Ee(m,A,F);R!==null&&w===0&&(Ht.updateMultisampleRenderTarget(R),Ht.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(y,A,F),ut.resetDefaultState(),M=-1,E=null,v.pop(),v.length>0?(h=v[v.length-1],qt===!0&&it.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function $t(A,F,H,G){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)H=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)h.pushLight(A),A.castShadow&&h.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||se.intersectsSprite(A)){G&&Ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Z);const ft=k.update(A),vt=A.material;vt.visible&&m.push(A,ft,vt,H,Ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||se.intersectsObject(A))){const ft=k.update(A),vt=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ut.copy(A.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ut.copy(ft.boundingSphere.center)),Ut.applyMatrix4(A.matrixWorld).applyMatrix4(Z)),Array.isArray(vt)){const _t=ft.groups;for(let Ot=0,Bt=_t.length;Ot<Bt;Ot++){const Lt=_t[Ot],Kt=vt[Lt.materialIndex];Kt&&Kt.visible&&m.push(A,ft,Kt,H,Ut.z,Lt)}}else vt.visible&&m.push(A,ft,vt,H,Ut.z,null)}}const Q=A.children;for(let ft=0,vt=Q.length;ft<vt;ft++)$t(Q[ft],F,H,G)}function Ee(A,F,H,G){const O=A.opaque,Q=A.transmissive,ft=A.transparent;h.setupLightsView(H),qt===!0&&it.setGlobalState(y.clippingPlanes,H),G&&Tt.viewport(P.copy(G)),O.length>0&&$e(O,F,H),Q.length>0&&$e(Q,F,H),ft.length>0&&$e(ft,F,H),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function ti(A,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[G.id]===void 0&&(h.state.transmissionRenderTarget[G.id]=new Yi(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float")?ls:Qn,minFilter:Gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const Q=h.state.transmissionRenderTarget[G.id],ft=G.viewport||P;Q.setSize(ft.z*y.transmissionResolutionScale,ft.w*y.transmissionResolutionScale);const vt=y.getRenderTarget(),_t=y.getActiveCubeFace(),Ot=y.getActiveMipmapLevel();y.setRenderTarget(Q),y.getClearColor(X),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),ne&&bt.render(H);const Bt=y.toneMapping;y.toneMapping=yi;const Lt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),h.setupLightsView(G),qt===!0&&it.setGlobalState(y.clippingPlanes,G),$e(A,H,G),Ht.updateMultisampleRenderTarget(Q),Ht.updateRenderTargetMipmap(Q),It.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let de=0,Ce=F.length;de<Ce;de++){const ye=F[de],ie=ye.object,Ct=ye.geometry,Ae=ye.material,oe=ye.group;if(Ae.side===ze&&ie.layers.test(G.layers)){const rn=Ae.side;Ae.side=en,Ae.needsUpdate=!0,fe(ie,H,G,Ct,Ae,oe),Ae.side=rn,Ae.needsUpdate=!0,Kt=!0}}Kt===!0&&(Ht.updateMultisampleRenderTarget(Q),Ht.updateRenderTargetMipmap(Q))}y.setRenderTarget(vt,_t,Ot),y.setClearColor(X,N),Lt!==void 0&&(G.viewport=Lt),y.toneMapping=Bt}function $e(A,F,H){const G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,Q=A.length;O<Q;O++){const ft=A[O],vt=ft.object,_t=ft.geometry,Ot=ft.group;let Bt=ft.material;Bt.allowOverride===!0&&G!==null&&(Bt=G),vt.layers.test(H.layers)&&fe(vt,F,H,_t,Bt,Ot)}}function fe(A,F,H,G,O,Q){A.onBeforeRender(y,F,H,G,O,Q),A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(y,F,H,G,A,Q),O.transparent===!0&&O.side===ze&&O.forceSinglePass===!1?(O.side=en,O.needsUpdate=!0,y.renderBufferDirect(H,F,G,O,A,Q),O.side=Ti,O.needsUpdate=!0,y.renderBufferDirect(H,F,G,O,A,Q),O.side=ze):y.renderBufferDirect(H,F,G,O,A,Q),A.onAfterRender(y,F,H,G,O,Q)}function Te(A,F,H){F.isScene!==!0&&(F=Pt);const G=Et.get(A),O=h.state.lights,Q=h.state.shadowsArray,ft=O.state.version,vt=j.getParameters(A,O.state,Q,F,H),_t=j.getProgramCacheKey(vt);let Ot=G.programs;G.environment=A.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(A.isMeshStandardMaterial?he:ce).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",$),Ot=new Map,G.programs=Ot);let Bt=Ot.get(_t);if(Bt!==void 0){if(G.currentProgram===Bt&&G.lightsStateVersion===ft)return We(A,vt),Bt}else vt.uniforms=j.getUniforms(A),A.onBeforeCompile(vt,y),Bt=j.acquireProgram(vt,_t),Ot.set(_t,Bt),G.uniforms=vt.uniforms;const Lt=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=it.uniform),We(A,vt),G.needsLights=hi(A),G.lightsStateVersion=ft,G.needsLights&&(Lt.ambientLightColor.value=O.state.ambient,Lt.lightProbe.value=O.state.probe,Lt.directionalLights.value=O.state.directional,Lt.directionalLightShadows.value=O.state.directionalShadow,Lt.spotLights.value=O.state.spot,Lt.spotLightShadows.value=O.state.spotShadow,Lt.rectAreaLights.value=O.state.rectArea,Lt.ltc_1.value=O.state.rectAreaLTC1,Lt.ltc_2.value=O.state.rectAreaLTC2,Lt.pointLights.value=O.state.point,Lt.pointLightShadows.value=O.state.pointShadow,Lt.hemisphereLights.value=O.state.hemi,Lt.directionalShadowMap.value=O.state.directionalShadowMap,Lt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Lt.spotShadowMap.value=O.state.spotShadowMap,Lt.spotLightMatrix.value=O.state.spotLightMatrix,Lt.spotLightMap.value=O.state.spotLightMap,Lt.pointShadowMap.value=O.state.pointShadowMap,Lt.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Bt,G.uniformsList=null,Bt}function Ke(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=$o.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function We(A,F){const H=Et.get(A);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function Sn(A,F,H,G,O){F.isScene!==!0&&(F=Pt),Ht.resetTextureUnits();const Q=F.fog,ft=G.isMeshStandardMaterial?F.environment:null,vt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Er,_t=(G.isMeshStandardMaterial?he:ce).get(G.envMap||ft),Ot=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Bt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Lt=!!H.morphAttributes.position,Kt=!!H.morphAttributes.normal,de=!!H.morphAttributes.color;let Ce=yi;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ce=y.toneMapping);const ye=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ie=ye!==void 0?ye.length:0,Ct=Et.get(G),Ae=h.state.lights;if(qt===!0&&(W===!0||A!==E)){const hn=A===E&&G.id===M;it.setState(G,A,hn)}let oe=!1;G.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ae.state.version||Ct.outputColorSpace!==vt||O.isBatchedMesh&&Ct.batching===!1||!O.isBatchedMesh&&Ct.batching===!0||O.isBatchedMesh&&Ct.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ct.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ct.instancing===!1||!O.isInstancedMesh&&Ct.instancing===!0||O.isSkinnedMesh&&Ct.skinning===!1||!O.isSkinnedMesh&&Ct.skinning===!0||O.isInstancedMesh&&Ct.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ct.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ct.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ct.instancingMorph===!1&&O.morphTexture!==null||Ct.envMap!==_t||G.fog===!0&&Ct.fog!==Q||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==Ot||Ct.vertexTangents!==Bt||Ct.morphTargets!==Lt||Ct.morphNormals!==Kt||Ct.morphColors!==de||Ct.toneMapping!==Ce||Ct.morphTargetsCount!==ie)&&(oe=!0):(oe=!0,Ct.__version=G.version);let rn=Ct.currentProgram;oe===!0&&(rn=Te(G,F,O));let Li=!1,bn=!1,ps=!1;const Ie=rn.getUniforms(),Pn=Ct.uniforms;if(Tt.useProgram(rn.program)&&(Li=!0,bn=!0,ps=!0),G.id!==M&&(M=G.id,bn=!0),Li||E!==A){Tt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ie.setValue(D,"projectionMatrix",A.projectionMatrix),Ie.setValue(D,"viewMatrix",A.matrixWorldInverse);const gn=Ie.map.cameraPosition;gn!==void 0&&gn.setValue(D,st.setFromMatrixPosition(A.matrixWorld)),Nt.logarithmicDepthBuffer&&Ie.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ie.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),E!==A&&(E=A,bn=!0,ps=!0)}if(O.isSkinnedMesh){Ie.setOptional(D,O,"bindMatrix"),Ie.setOptional(D,O,"bindMatrixInverse");const hn=O.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ie.setValue(D,"boneTexture",hn.boneTexture,Ht))}O.isBatchedMesh&&(Ie.setOptional(D,O,"batchingTexture"),Ie.setValue(D,"batchingTexture",O._matricesTexture,Ht),Ie.setOptional(D,O,"batchingIdTexture"),Ie.setValue(D,"batchingIdTexture",O._indirectTexture,Ht),Ie.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&Ie.setValue(D,"batchingColorTexture",O._colorsTexture,Ht));const Dn=H.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&nt.update(O,H,rn),(bn||Ct.receiveShadow!==O.receiveShadow)&&(Ct.receiveShadow=O.receiveShadow,Ie.setValue(D,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Pn.envMap.value=_t,Pn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(Pn.envMapIntensity.value=F.environmentIntensity),bn&&(Ie.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&mn(Pn,ps),Q&&G.fog===!0&&K.refreshFogUniforms(Pn,Q),K.refreshMaterialUniforms(Pn,G,V,Y,h.state.transmissionRenderTarget[A.id]),$o.upload(D,Ke(Ct),Pn,Ht)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&($o.upload(D,Ke(Ct),Pn,Ht),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ie.setValue(D,"center",O.center),Ie.setValue(D,"modelViewMatrix",O.modelViewMatrix),Ie.setValue(D,"normalMatrix",O.normalMatrix),Ie.setValue(D,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const hn=G.uniformsGroups;for(let gn=0,El=hn.length;gn<El;gn++){const tr=hn[gn];jt.update(tr,rn),jt.bind(tr,rn)}}return rn}function mn(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function hi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,H){const G=Et.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Et.get(A.texture).__webglTexture=F,Et.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const H=Et.get(A);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};const hs=D.createFramebuffer();this.setRenderTarget=function(A,F=0,H=0){R=A,b=F,w=H;let G=!0,O=null,Q=!1,ft=!1;if(A){const _t=Et.get(A);if(_t.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(D.FRAMEBUFFER,null),G=!1;else if(_t.__webglFramebuffer===void 0)Ht.setupRenderTarget(A);else if(_t.__hasExternalTextures)Ht.rebindTextures(A,Et.get(A.texture).__webglTexture,Et.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Lt=A.depthTexture;if(_t.__boundDepthTexture!==Lt){if(Lt!==null&&Et.has(Lt)&&(A.width!==Lt.image.width||A.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(A)}}const Ot=A.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(ft=!0);const Bt=Et.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[F])?O=Bt[F][H]:O=Bt[F],Q=!0):A.samples>0&&Ht.useMultisampledRTT(A)===!1?O=Et.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?O=Bt[H]:O=Bt,P.copy(A.viewport),U.copy(A.scissor),B=A.scissorTest}else P.copy(wt).multiplyScalar(V).floor(),U.copy(Rt).multiplyScalar(V).floor(),B=Xt;if(H!==0&&(O=hs),Tt.bindFramebuffer(D.FRAMEBUFFER,O)&&G&&Tt.drawBuffers(A,O),Tt.viewport(P),Tt.scissor(U),Tt.setScissorTest(B),Q){const _t=Et.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,H)}else if(ft){const _t=F;for(let Ot=0;Ot<A.textures.length;Ot++){const Bt=Et.get(A.textures[Ot]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ot,Bt.__webglTexture,H,_t)}}else if(A!==null&&H!==0){const _t=Et.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,H)}M=-1},this.readRenderTargetPixels=function(A,F,H,G,O,Q,ft,vt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(_t=_t[ft]),_t){Tt.bindFramebuffer(D.FRAMEBUFFER,_t);try{const Ot=A.textures[vt],Bt=Ot.format,Lt=Ot.type;if(!Nt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-G&&H>=0&&H<=A.height-O&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+vt),D.readPixels(F,H,G,O,Dt.convert(Bt),Dt.convert(Lt),Q))}finally{const Ot=R!==null?Et.get(R).__webglFramebuffer:null;Tt.bindFramebuffer(D.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,F,H,G,O,Q,ft,vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(_t=_t[ft]),_t)if(F>=0&&F<=A.width-G&&H>=0&&H<=A.height-O){Tt.bindFramebuffer(D.FRAMEBUFFER,_t);const Ot=A.textures[vt],Bt=Ot.format,Lt=Ot.type;if(!Nt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.bufferData(D.PIXEL_PACK_BUFFER,Q.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+vt),D.readPixels(F,H,G,O,Dt.convert(Bt),Dt.convert(Lt),0);const de=R!==null?Et.get(R).__webglFramebuffer:null;Tt.bindFramebuffer(D.FRAMEBUFFER,de);const Ce=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Wd(D,Ce,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Q),D.deleteBuffer(Kt),D.deleteSync(Ce),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,H=0){const G=Math.pow(2,-H),O=Math.floor(A.image.width*G),Q=Math.floor(A.image.height*G),ft=F!==null?F.x:0,vt=F!==null?F.y:0;Ht.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,ft,vt,O,Q),Tt.unbindTexture()};const fs=D.createFramebuffer(),ds=D.createFramebuffer();this.copyTextureToTexture=function(A,F,H=null,G=null,O=0,Q=null){Q===null&&(O!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=O,O=0):Q=0);let ft,vt,_t,Ot,Bt,Lt,Kt,de,Ce;const ye=A.isCompressedTexture?A.mipmaps[Q]:A.image;if(H!==null)ft=H.max.x-H.min.x,vt=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,Ot=H.min.x,Bt=H.min.y,Lt=H.isBox3?H.min.z:0;else{const Dn=Math.pow(2,-O);ft=Math.floor(ye.width*Dn),vt=Math.floor(ye.height*Dn),A.isDataArrayTexture?_t=ye.depth:A.isData3DTexture?_t=Math.floor(ye.depth*Dn):_t=1,Ot=0,Bt=0,Lt=0}G!==null?(Kt=G.x,de=G.y,Ce=G.z):(Kt=0,de=0,Ce=0);const ie=Dt.convert(F.format),Ct=Dt.convert(F.type);let Ae;F.isData3DTexture?(Ht.setTexture3D(F,0),Ae=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ht.setTexture2DArray(F,0),Ae=D.TEXTURE_2D_ARRAY):(Ht.setTexture2D(F,0),Ae=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const oe=D.getParameter(D.UNPACK_ROW_LENGTH),rn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Li=D.getParameter(D.UNPACK_SKIP_PIXELS),bn=D.getParameter(D.UNPACK_SKIP_ROWS),ps=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ye.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,Bt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Lt);const Ie=A.isDataArrayTexture||A.isData3DTexture,Pn=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const Dn=Et.get(A),hn=Et.get(F),gn=Et.get(Dn.__renderTarget),El=Et.get(hn.__renderTarget);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,gn.__webglFramebuffer),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,El.__webglFramebuffer);for(let tr=0;tr<_t;tr++)Ie&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(A).__webglTexture,O,Lt+tr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(F).__webglTexture,Q,Ce+tr)),D.blitFramebuffer(Ot,Bt,ft,vt,Kt,de,ft,vt,D.DEPTH_BUFFER_BIT,D.NEAREST);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||Et.has(A)){const Dn=Et.get(A),hn=Et.get(F);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,fs),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ds);for(let gn=0;gn<_t;gn++)Ie?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dn.__webglTexture,O,Lt+gn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dn.__webglTexture,O),Pn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,Q,Ce+gn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,Q),O!==0?D.blitFramebuffer(Ot,Bt,ft,vt,Kt,de,ft,vt,D.COLOR_BUFFER_BIT,D.NEAREST):Pn?D.copyTexSubImage3D(Ae,Q,Kt,de,Ce+gn,Ot,Bt,ft,vt):D.copyTexSubImage2D(Ae,Q,Kt,de,Ot,Bt,ft,vt);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Pn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ae,Q,Kt,de,Ce,ft,vt,_t,ie,Ct,ye.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ae,Q,Kt,de,Ce,ft,vt,_t,ie,ye.data):D.texSubImage3D(Ae,Q,Kt,de,Ce,ft,vt,_t,ie,Ct,ye):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Q,Kt,de,ft,vt,ie,Ct,ye.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Q,Kt,de,ye.width,ye.height,ie,ye.data):D.texSubImage2D(D.TEXTURE_2D,Q,Kt,de,ft,vt,ie,Ct,ye);D.pixelStorei(D.UNPACK_ROW_LENGTH,oe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Li),D.pixelStorei(D.UNPACK_SKIP_ROWS,bn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ps),Q===0&&F.generateMipmaps&&D.generateMipmap(Ae),Tt.unbindTexture()},this.initRenderTarget=function(A){Et.get(A).__webglFramebuffer===void 0&&Ht.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ht.setTextureCube(A,0):A.isData3DTexture?Ht.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ht.setTexture2DArray(A,0):Ht.setTexture2D(A,0),Tt.unbindTexture()},this.resetState=function(){b=0,w=0,R=null,Tt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const rv=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:af,AddEquation:ki,AddOperation:nf,AdditiveBlending:Hs,AgXToneMapping:cf,AlphaFormat:zc,AlwaysCompare:Mf,AlwaysDepth:sa,AlwaysStencilFunc:gc,ArcCurve:zf,ArrayCamera:Kf,BackSide:en,BasicDepthPacking:ff,Box3:$i,BoxGeometry:Zi,BufferAttribute:un,BufferGeometry:we,ByteType:Ic,Cache:jo,Camera:jc,CanvasTexture:Of,CatmullRomCurve3:eu,CineonToneMapping:of,CircleGeometry:ao,ClampToEdgeWrapping:Hi,Color:Wt,ColorManagement:le,ConeGeometry:cl,ConstantAlphaFactor:Qh,ConstantColorFactor:Zh,CubeCamera:Pf,CubeReflectionMapping:Mr,CubeRefractionMapping:Sr,CubeTexture:$c,CubeUVReflectionMapping:io,CubicBezierCurve:Bf,CubicBezierCurve3:kf,CullFaceBack:dc,CullFaceFront:Nh,CullFaceNone:Ih,Curve:ui,CustomBlending:Oh,CustomToneMapping:lf,CylinderGeometry:pn,Data3DTexture:wf,DataArrayTexture:Wc,DataTexture:Nf,DefaultLoadingManager:jf,DepthFormat:ns,DepthStencilFormat:is,DepthTexture:Zc,DirectionalLight:Wa,DodecahedronGeometry:ul,DoubleSide:ze,DstAlphaFactor:qh,DstColorFactor:jh,DynamicDrawUsage:ro,EllipseCurve:Qc,EqualCompare:_f,EqualDepth:aa,EquirectangularReflectionMapping:ha,EquirectangularRefractionMapping:fa,Euler:kn,EventDispatcher:Ar,ExternalTexture:Jc,Float32BufferAttribute:Yt,FloatType:Kn,FrontSide:Ti,Frustum:ol,GLSL3:_c,GreaterCompare:vf,GreaterDepth:ca,GreaterEqualCompare:yf,GreaterEqualDepth:la,Group:Ge,HalfFloatType:ls,HemisphereLight:su,IcosahedronGeometry:Tr,ImageLoader:$f,ImageUtils:Ef,InstancedBufferAttribute:vc,InstancedMesh:Ji,IntType:Ka,InterleavedBuffer:Uf,InterleavedBufferAttribute:$s,KeepStencilOp:ur,LatheGeometry:hl,Layers:Xc,LessCompare:gf,LessDepth:oa,LessEqualCompare:Hc,LessEqualDepth:yr,Light:ru,Line:Ff,LineBasicMaterial:so,LineCurve:Vf,LineCurve3:Hf,LineSegments:oo,LinearFilter:Fn,LinearMipmapLinearFilter:Gi,LinearMipmapNearestFilter:qo,LinearSRGBColorSpace:Er,LinearToneMapping:rf,LinearTransfer:Ws,Loader:dl,LoadingManager:Yf,Material:Pi,MathUtils:Be,Matrix3:Jt,Matrix4:pe,MaxEquation:Vh,Mesh:Oe,MeshBasicMaterial:Fe,MeshDepthMaterial:Xf,MeshDistanceMaterial:qf,MeshStandardMaterial:nn,MinEquation:kh,MirroredRepeatWrapping:Gs,MixOperation:ef,MultiplyBlending:mc,MultiplyOperation:Lc,NearestFilter:yn,NearestMipmapLinearFilter:Ps,NearestMipmapNearestFilter:hf,NeutralToneMapping:uf,NeverCompare:mf,NeverDepth:ra,NoBlending:ai,NoColorSpace:xi,NoToneMapping:yi,NormalBlending:_r,NotEqualCompare:xf,NotEqualDepth:ua,Object3D:Se,ObjectSpaceNormalMap:pf,OneFactor:Gh,OneMinusConstantAlphaFactor:tf,OneMinusConstantColorFactor:Jh,OneMinusDstAlphaFactor:Yh,OneMinusDstColorFactor:$h,OneMinusSrcAlphaFactor:ia,OneMinusSrcColorFactor:Xh,OrthographicCamera:ou,PCFShadowMap:Dc,PCFSoftShadowMap:Fh,PMREMGenerator:yc,PerspectiveCamera:wn,Plane:Bi,PlaneGeometry:Mn,Points:ll,PointsMaterial:al,PolyhedronGeometry:lo,QuadraticBezierCurve:Gf,QuadraticBezierCurve3:nu,Quaternion:Hn,RED_GREEN_RGTC2_Format:Ba,RED_RGTC1_Format:Oa,REVISION:$a,RGBADepthPacking:df,RGBAFormat:On,RGBAIntegerFormat:nl,RGBA_ASTC_10x10_Format:Da,RGBA_ASTC_10x5_Format:Ra,RGBA_ASTC_10x6_Format:Ca,RGBA_ASTC_10x8_Format:Pa,RGBA_ASTC_12x10_Format:La,RGBA_ASTC_12x12_Format:Ua,RGBA_ASTC_4x4_Format:ya,RGBA_ASTC_5x4_Format:Ma,RGBA_ASTC_5x5_Format:Sa,RGBA_ASTC_6x5_Format:ba,RGBA_ASTC_6x6_Format:Ea,RGBA_ASTC_8x5_Format:Ta,RGBA_ASTC_8x6_Format:wa,RGBA_ASTC_8x8_Format:Aa,RGBA_BPTC_Format:Ia,RGBA_ETC2_EAC_Format:xa,RGBA_PVRTC_2BPPV1_Format:ga,RGBA_PVRTC_4BPPV1_Format:ma,RGBA_S3TC_DXT1_Format:Ns,RGBA_S3TC_DXT3_Format:Fs,RGBA_S3TC_DXT5_Format:Os,RGBFormat:Bc,RGB_BPTC_SIGNED_Format:Na,RGB_BPTC_UNSIGNED_Format:Fa,RGB_ETC1_Format:_a,RGB_ETC2_Format:va,RGB_PVRTC_2BPPV1_Format:pa,RGB_PVRTC_4BPPV1_Format:da,RGB_S3TC_DXT1_Format:Is,RGFormat:kc,RGIntegerFormat:el,Ray:rl,RedFormat:Qa,RedIntegerFormat:tl,ReinhardToneMapping:sf,RenderTarget:Tf,RepeatWrapping:br,ReverseSubtractEquation:Bh,RingGeometry:co,SIGNED_RED_GREEN_RGTC2_Format:ka,SIGNED_RED_RGTC1_Format:za,SRGBColorSpace:ln,SRGBTransfer:_e,Scene:Lf,ShaderChunk:te,ShaderLib:qn,ShaderMaterial:Vn,ShortType:Nc,Source:il,Sphere:Ki,SphereGeometry:Di,SplineCurve:Wf,Sprite:Kc,SpriteMaterial:sl,SrcAlphaFactor:na,SrcAlphaSaturateFactor:Kh,SrcColorFactor:Wh,StaticDrawUsage:Va,SubtractEquation:zh,SubtractiveBlending:pc,TangentSpaceNormalMap:Vc,Texture:qe,TextureLoader:iu,TorusGeometry:ji,Triangle:An,TubeGeometry:fl,UVMapping:Uc,Uint16BufferAttribute:qc,Uint32BufferAttribute:Yc,UniformsLib:dt,UniformsUtils:Cf,UnsignedByteType:Qn,UnsignedInt101111Type:Oc,UnsignedInt248Type:es,UnsignedInt5999Type:Fc,UnsignedIntType:qi,UnsignedShort4444Type:Za,UnsignedShort5551Type:Ja,UnsignedShortType:ts,VSMShadowMap:ii,Vector2:yt,Vector3:L,Vector4:Ne,WebGLCoordinateSystem:Zn,WebGLCubeRenderTarget:Df,WebGLRenderTarget:Yi,WebGLRenderer:id,WebGLUtils:nd,WebGPUCoordinateSystem:Xs,WebXRController:Yo,ZeroFactor:Hh,createCanvasElement:bf},Symbol.toStringTag,{value:"Module"})),at=(...i)=>new L(...i),Ko=1495978707e-1,De=946073e7,Ks=299792.458,cn=44e5,lu=i=>cn*i**.43,tn=[],lt={},Xa=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let uo=0;function me(i,t,e,n,r,s,o=3.05){const a={id:i,name:t,kind:e,r:n,p:r,info:s,section:uo,view:o,delta:at()};return tn.push(a),lt[i]=a,r}me("station","天宫空间站","空间站",.022,at(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const rd=me("earth","地球","行星",6371,at(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");me("moon","月球","卫星",1737,rd.clone().add(at(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");uo++;const sd=me("sun","太阳","恒星",696340,rd.clone().add(at(-.48,0,-1).setLength(cn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function Cn(i,t,e=0){return at(Math.cos(t),e,Math.sin(t)).setLength(lu(i)).add(sd)}me("mercury","水星","行星",2440,Cn(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");me("venus","金星","行星",6052,Cn(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");me("mars","火星","行星",3390,Cn(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");me("belt","小行星带","岩石群",.6,Cn(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const ml=me("jupiter","木星","行星",69911,Cn(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),sv=me("saturn","土星","行星",58232,Cn(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);me("uranus","天王星","行星",25362,Cn(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");me("neptune","海王星","行星",24622,Cn(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");uo++;function ho(i,t,e,n,r,s,o,a){me(i,t,"卫星",e,at(s,o,1).setLength(r).add(n),a)}ho("io","木卫一",1822,ml,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");ho("europa","木卫二",1561,ml,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");ho("ganymede","木卫三",2634,ml,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");ho("callisto","木卫四",2410,ml,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");ho("titan","土卫六",2575,sv,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");me("ceres","谷神星","矮行星",470,Cn(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");me("pluto","冥王星","矮行星",1188,Cn(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");me("haumea","妊神星","矮行星",800,Cn(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");me("makemake","鸟神星","矮行星",715,Cn(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");me("eris","阋神星","矮行星",1163,Cn(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");uo++;me("voyager","旅行者 1 号","探测器",.003,at(.31,.52,-1).setLength(Ks*86400).add(sd),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const od=me("tris","三体星","行星",8440,at(-.53,.13,-1).setLength(4.37*De),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");me("tri","智子实验场","科幻场景",.012,od.clone().add(at(0,8480,0)),"在三体星极地上空，观测者用虹彩鳍膜交流。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[i,t,e,n,r,s]of[["alpha","南门二 A",85e4,-.55,.29,-1],["beta","南门二 B",6e5,.47,.3,-1],["proxima","比邻星",107e3,.17,.42,-1]])me(i,t,"恒星",e,at(n,r,s).multiplyScalar(e*17).add(od),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");me("sirius","天狼星","恒星",119e4,at(.82,.47,-1).setLength(8.6*De),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");me("vega","织女星","恒星",164e4,at(-.19,.38,1).setLength(25*De),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");uo++;const ad=at(-26e3*De,0,0);me("milky","银河系","棒旋星系",5e4*De,ad,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);me("hole","人马座 A*","超大质量黑洞",127e5,ad,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",7);me("m31","仙女座星系","M31",105e3*De,at(.52,-.23,-1).setLength(25e5*De),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");me("heic0506a","涡状星系","M51",38e3*De,at(-.34,.26,-1).setLength(23e6*De),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");me("opo0328a","草帽星系","M104",25e3*De,at(.87,.12,.44).setLength(29e6*De),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");me("heic0602a","风车星系","M101",85e3*De,at(-.67,-.32,.98).setLength(21e6*De),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");function zn(i){for(const[t,e]of[[De*1e6,"百万光年"],[De,"光年"],[Ks*86400,"光日"],[Ko,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(i>=t*.99999||t===.001)return(i/t).toLocaleString("en-US",{maximumFractionDigits:i/t<10?2:1})+" "+e}function ov(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,u=new we;let c=0;for(let p=0;p<i.length;++p){const l=i[p];let d=0;if(e!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in l.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(l.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(a!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in l.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(l.morphAttributes[f])}if(t){let f;if(e)f=l.index.count;else if(l.attributes.position!==void 0)f=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;u.addGroup(c,f,p),c+=f}}if(e){let p=0;const l=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)l.push(f.getX(g)+p);p+=i[d].attributes.position.count}u.setIndex(l)}for(const p in s){const l=yh(s[p]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;u.setAttribute(p,l)}for(const p in o){const l=o[p][0].length;if(l===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[p]=[];for(let d=0;d<l;++d){const f=[];for(let _=0;_<o[p].length;++_)f.push(o[p][_][d]);const g=yh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;u.morphAttributes[p].push(g)}}return u}function yh(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){const p=i[c];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=p.gpuType),r!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=p.count*e}const o=new t(s),a=new un(o,e,n);let u=0;for(let c=0;c<i.length;++c){const p=i[c];if(p.isInterleavedBufferAttribute){const l=u/e;for(let d=0,f=p.count;d<f;d++)for(let g=0;g<e;g++){const _=p.getComponent(d,g);a.setComponent(d+l,g,_)}}else o.set(p.array,u);u+=p.count*e}return r!==void 0&&(a.gpuType=r),a}function av(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let o=0;const a=Object.keys(i.attributes),u={},c={},p=[],l=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let x=0,v=a.length;x<v;x++){const y=a[x],S=i.attributes[y];u[y]=new S.constructor(new S.array.constructor(S.count*S.itemSize),S.itemSize,S.normalized);const b=i.morphAttributes[y];b&&(c[y]||(c[y]=[]),b.forEach((w,R)=>{const M=new w.array.constructor(w.count*w.itemSize);c[y][R]=new w.constructor(M,w.itemSize,w.normalized)}))}const f=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=f*_;for(let x=0;x<s;x++){const v=n?n.getX(x):x;let y="";for(let S=0,b=a.length;S<b;S++){const w=a[S],R=i.getAttribute(w),M=R.itemSize;for(let E=0;E<M;E++)y+=`${~~(R[l[E]](v)*_+m)},`}if(y in e)p.push(e[y]);else{for(let S=0,b=a.length;S<b;S++){const w=a[S],R=i.getAttribute(w),M=i.morphAttributes[w],E=R.itemSize,P=u[w],U=c[w];for(let B=0;B<E;B++){const X=l[B],N=d[B];if(P[N](o,R[X](v)),M)for(let z=0,Y=M.length;z<Y;z++)U[z][N](o,M[z][X](v))}}e[y]=o,p.push(o),o++}}const h=i.clone();for(const x in i.attributes){const v=u[x];if(h.setAttribute(x,new v.constructor(v.array.slice(0,o*v.itemSize),v.itemSize,v.normalized)),x in c)for(let y=0;y<c[x].length;y++){const S=c[x][y];h.morphAttributes[x][y]=new S.constructor(S.array.slice(0,o*S.itemSize),S.itemSize,S.normalized)}}return h.setIndex(p),h}const Ts=new L;function Un(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),u=Math.PI/4;Ts.copy(t),Ts[n]=0,Ts.normalize();const c=.5*o/(o+a),p=1-Ts.angleTo(i)/u;return Math.sign(Ts[e])===1?p*c:a/(o+a)+c+c*(1-p)}class cu extends Zi{constructor(t=1,e=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const u=new L,c=new L,p=new L(t,e,n).divideScalar(2).subScalar(s),l=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=l.length/6,_=new L,m=.5/o;for(let h=0,x=0;h<l.length;h+=3,x+=2)switch(u.fromArray(l,h),c.copy(u),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),l[h+0]=p.x*Math.sign(u.x)+c.x*s,l[h+1]=p.y*Math.sign(u.y)+c.y*s,l[h+2]=p.z*Math.sign(u.z)+c.z*s,d[h+0]=c.x,d[h+1]=c.y,d[h+2]=c.z,Math.floor(h/g)){case 0:_.set(1,0,0),f[x+0]=Un(_,c,"z","y",s,n),f[x+1]=1-Un(_,c,"y","z",s,e);break;case 1:_.set(-1,0,0),f[x+0]=1-Un(_,c,"z","y",s,n),f[x+1]=1-Un(_,c,"y","z",s,e);break;case 2:_.set(0,1,0),f[x+0]=1-Un(_,c,"x","z",s,t),f[x+1]=Un(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),f[x+0]=1-Un(_,c,"x","z",s,t),f[x+1]=1-Un(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),f[x+0]=1-Un(_,c,"x","y",s,t),f[x+1]=1-Un(_,c,"y","x",s,e);break;case 5:_.set(0,0,-1),f[x+0]=Un(_,c,"x","y",s,t),f[x+1]=1-Un(_,c,"y","x",s,e);break}}static fromJSON(t){return new cu(t.width,t.height,t.depth,t.segments,t.radius)}}const ee=15001320,Zt=9543342,Ue=1516082,Qe=13144133,pr=14495780;function Rn(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const r=new Of(n);return r.colorSpace=ln,r.anisotropy=4,r}const wr=i=>new Fe({color:i});function wi(){const i=new Map,t=new Ge;function e(c,p,l,d,f,g=0,_=0,m=0){const h=c.index?c.toNonIndexed():c;h.rotateX(g).rotateY(_).rotateZ(m).translate(l,d,f),i.has(p)||i.set(p,[]),i.get(p).push(h)}const n=(c,p,l,d,...f)=>e(new Zi(p,l,d),c,...f),r=(c,p,l,d,f,...g)=>e(new cu(p,l,d,2,f),c,...g),s=(c,p,l,...d)=>e(new pn(p,p,l,24),c,...d),o=(c,p,l,d,...f)=>e(new Di(1,24,16).scale(p,l,d),c,...f);function a(c,p,l,d){const f=at(...l),g=at(...d),_=g.clone().sub(f),m=new pn(p,p,_.length(),8);m.applyQuaternion(new Hn().setFromUnitVectors(at(0,1),_.normalize())),e(m,c,...f.lerp(g,.5))}function u(){for(const[c,p]of i){const l=c.isMaterial?c:new nn({color:c,roughness:c===Qe?.31:.59,metalness:c===Qe?.45:.16});t.add(new Oe(ov(p),l))}return t}return{put:e,box:n,pad:r,cyl:s,ball:o,rod:a,end:u}}const He=Math.PI/2;function uu(i,t,e,n){i.fillStyle="#eb2119",i.fillRect(t,e,n,n*2/3),i.fillStyle="#ffdf41";for(const[r,s,o]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){i.beginPath();for(let a=0;a<10;a++){let u=a*Math.PI/5-He,c=n*o*(a%2?.42:1);i.lineTo(t+r*n+Math.cos(u)*c,e+s*n+Math.sin(u)*c)}i.fill()}}function lv(){const{box:i,cyl:t,ball:e,rod:n,put:r,end:s}=wi(),o=new nn({map:Rn(256,512,l=>{l.fillStyle="#8590b7",l.fillRect(0,0,256,512);for(let d=0;d<12;d++)for(let f=0;f<40;f++)l.fillStyle=["#243874","#263992","#1b2861","#304783"][(d*17+f*3)%4],l.fillRect(d*21+2,f*12.7+2,20.4,11.8);l.fillStyle="#c7b68c";for(let d=1;d<5;d++)l.fillRect(0,d*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),a=new Fe({map:Rn(512,128,l=>{l.fillStyle="#e5e5e4",l.fillRect(0,0,512,128),uu(l,8,11,156),l.fillStyle="#161c35",l.font="bold 59px sans-serif",l.fillText("中国空间站",189,72),l.font="21px sans-serif",l.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),u=wr(6811647);function c(l,d,f,g=ee){t(g,d,f,l,0,0,0,0,He);for(let _ of[-1,1])for(let m of[.07,.24,.46])t(m===.24?Ue:Zt,d+.04,.085,l+_*(f/2-m),0,0,0,0,He);for(let _=0;_<12;_++){const m=_*Math.PI/6;i(Zt,f,.035,.045,l,d*Math.cos(m),d*Math.sin(m),m)}}c(0,1.74,4);for(const l of[-1,1]){c(l*6.25,1.63,8),c(l*11.12,1.36,1.8,Qe),c(l*13.1,1.03,2.3),c(l*15.1,.65,1.7,Ue),t(Ue,.4,5,l*17,0,0,0,0,He);for(let d=0;d<7;d++)i(d%3?ee:Zt,.88,.14,1.52,l*(2.8+d),1.56,0),i(d%2?13817563:ee,.94,1.1,.13,l*(2.7+d),.07,1.6),i(Qe,.07,.07,1.2,l*(3+d),1.9,.3),n(Zt,.045,[l*(2.5+d),1.6,0],[l*(3+d),1.9,.3]);r(new Mn(3.8,.95),a,l*6.1,.12,1.7);for(const d of[-1,1]){const f=l*17.3;for(let g=0;g<3;g++){let _=d*(3.94+5.8*g);i(o,4.15,5.68,.07,f,_,0);for(const m of[-1,1])i(Zt,.047,5.76,.095,f+m*2.08,_,0);i(Qe,4.2,.065,.1,f,_+d*2.87,0)}i(Zt,.15,18,.15,f,d*9.7,-.12),i(Qe,.46,1.3,.55,f,d*.6,0),e(u,.095,.095,.095,f,d*18.47,.11)}t(Zt,.23,2,l*9,2.2,0),e(ee,.84,.22,.84,l*9,3.24,0,.61)}for(const[l,d,f,g]of[[-5.6,1.6,8,ee],[-11,2.07,5.4,ee],[-14.2,1.55,1.3,Qe],[-17,1.1,4,Zt],[2.5,1,2,Qe],[4.4,1.26,2.3,ee],[6.7,1.05,2.5,Ue],[8.4,.98,1,ee]]){t(g,d,f,0,0,l,He);for(let _ of[-.47,-.39,.4,.47])t(Zt,d+.07,.105,0,0,l+f*_,He)}for(const l of[-1,1]){for(const d of[-17,4.5])i(Zt,7,.09,.12,l*3.8,0,d),i(o,4.6,1.77,.05,l*4.2,0,d,.5);for(let d=0;d<2;d++)i(o,4.3,.08,3.56,l*(4.6+d*4.46),0,-11);t(Zt,.22,12,l*6,0,-11,0,0,He),n(ee,.15,[0,1,-4],[l*3,3,-6]),n(ee,.15,[l*3,3,-6],[l*7,2,-7])}const p=s();return p.rotation.set(.4,-.51,.3,"ZYX"),p}function cv(){const{pad:i,cyl:t,ball:e,rod:n,box:r,end:s}=wi(),o=wr(7928575),a=new Fe({map:Rn(192,128,u=>uu(u,0,0,192))});i(ee,.54,.64,.37,.14,0,.1,0),e(ee,.26,.265,.265,0,.57,0),e(Ue,.255,.215,.24,0,.57,-.065),e(Qe,.249,.195,.24,0,.57,-.081),t(Zt,.235,.07,0,.36,0),i(Ue,.54,.7,.28,.055,0,.07,.21),i(ee,.495,.65,.26,.05,0,.08,.265),i(Zt,.4,.27,.04,.015,0,.212,.399),r(a,.25,.16,.012,0,.225,.426);for(let u=0;u<5;u++)r(Ue,.29,.014,.012,0,-.055-u*.026,.401);for(const u of[-1,1]){e(ee,.146,.155,.16,u*.29,.24,0),n(ee,.115,[.31*u,.23,0],[.457*u,-.06,-.08]),n(pr,.119,[.34*u,.17,-.017],[.36*u,.13,-.028]),e(Zt,.111,.108,.11,.46*u,-.06,-.08),n(ee,.104,[.46*u,-.06,-.08],[.59*u,-.15,-.305]),e(ee,.09,.092,.145,u*.6,-.16,-.34),i(ee,.24,.46,.25,.096,.148*u,-.336,0,0,0,u*.12),e(Zt,.116,.12,.12,u*.18,-.534,.025),i(ee,.212,.37,.21,.067,.2*u,-.67,.135,-.55,0,u*.1),t(pr,.11,.045,u*.2,-.71,.16,-.55),i(ee,.216,.19,.34,.045,u*.22,-.85,.17,-.5),i(Ue,.22,.05,.35,.015,u*.22,-.94,.202,-.5),t(Zt,.077,.53,.302*u,.04,.25),t(Ue,.085,.125,.302*u,-.187,.25),t(o,.089,.03,.302*u,-.237,.25),r(o,.048,.022,.03,.173*u,-.164,.405);for(let c=0;c<5;c++)t(12830407,.125,.018,u*.149,-.32-c*.035,0)}return s()}function uv(i){const{put:t,box:e,cyl:n,rod:r,end:s}=wi(),o=11765828,a=2435129;for(let l=0;l<24;l++){const d=l*Math.PI/12,f=Math.cos(d),g=Math.sin(d),_=m=>[m*f,.82+.523*m*m*.205-.852*m*g,.852*m*m*.205+.523*m*g];r(Zt,.009,_(.16),_(.9)),r(Zt,.009,_(.9),_(1.84)),l%6===3&&r(Zt,.025,_(1.8),[0,1.69,1.53]),e(l%3?o:a,.216,.39,.076,.93*f,.038,.93*g,0,He-d);for(let m=0;m<3;m++)e(Zt,.17,.015,.02,.975*f,.22-m*.06,.975*g,0,He-d);n(Zt,.006,.01,.224*f,.05+.224*g,1.119,He)}t(new ji(1.84,.026,8,88),Zt,0,1.183,.592,1.02-He);for(let l=0;l<4;l++)n(l%2?Qe:a,.094-l*.01,.085,0,1.747+l*.046,1.624+l*.073,1.02);for(let l of[-1,1]){for(let d=0;d<3;d++){const f=(g,_)=>[l*(.83+g*.21),.19*Math.sin(_*2.094),.19*Math.cos(_*2.094)];for(let g=0;g<11;g++)r(Zt,.012,f(g,d),f(g+1,d)),r(o,.011,f(g,d),f(g+1,d+1));e(a,.24,.23,.31,l*3.54,.27-d*.195,.24),n(Zt,.09,.17,l*3.54,.27-d*.195,.45,He),n(397353,.073,.018,l*3.54,.27-d*.195,.54,He)}for(let d=0;d<9;d++)e(d%2?Zt:o,.14,.022,.012,l*.345,-.155+d*.048,1.077);for(let d=0;d<4;d++)r(d%2?Zt:Qe,.007,[l*.46,.19-d*.027,1.02],[l*.675,-.26,.78])}for(let l=0;l<3;l++){const d=-2.98-l*.49;n(a,.189,.46,d,0,0,0,0,He);for(let f=0;f<10;f++)e(Zt,.442,.025,.55,d,0,0,f*.314)}for(let l=0;l<32;l++){const d=(f,g)=>[-.7-f*.262,.23+f*.127+g*.074,-f*.0625];r(Zt,.009,d(l,1),d(l+1,1)),r(Zt,.007,d(l,l%2),d(l+1,1-l%2))}const u=[];for(let l=0;l<24;l++)u.push(new yt(l*.08,(l*.08)**2*.205));t(new hl(u,72),new nn({color:ee,side:ze}),0,.82,0,1.02),n(Ue,.92,.67,0,.05,0),n(Qe,.96,.12,0,.36,0),n(Qe,.96,.08,0,-.28,0),e(Ue,.93,.55,.52,0,.04,.805),n(Qe,.232,.07,0,.05,1.08,He);const c=new ao(.214,64),p=c.attributes.uv;for(let l=0;l<p.count;l++)p.setXY(l,.238+(p.getX(l)-.5)*.456,.51+(p.getY(l)-.5)*.807);t(c,new Fe({map:i}),0,.05,1.119);for(let l of[-1,1]){r(ee,.032,[l*1.4,1.13,.54],[0,1.69,1.53]),r(Zt,.016,[l*.53,-.19,0],[l*4,-3.55,.5]);for(let d=0;d<3;d++)r(Zt,.018,[l*.8,.21*Math.cos(d*2),.19*Math.sin(d*2)],[l*3.14,0,0]);for(let d=0;d<12;d++)r(Zt,.013,[l*(.92+.18*d),-.13,0],[l*(1.13+.18*d),.13,0])}n(Qe,.115,.26,0,1.69,1.53,1.02);for(let l=0;l<15;l++)n(Ue,.21,.079,-2.73-.098*l,0,0,0,0,He);for(let l=0;l<3;l++)e(Qe,.31,.25,.56,2.82+l*.32,0,0);return r(Zt,.025,[-.7,.23,0],[-9.1,4.3,-2]),s()}function hv(){const{box:i,pad:t,cyl:e,ball:n,rod:r,end:s}=wi(),o=wr(5369087);t(ee,.46,.54,.31,.1,0,-.455,.1),t(Ue,.39,.2,.145,.04,0,-.36,-.075),t(Zt,.36,.165,.135,.023,0,-.36,-.097),t(Ue,.228,.15,.092,.019,0,-.335,-.14);for(let b=0;b<6;b++)i(o,.021,.006,.034,(b-2.5)*.031,-.257,-.15);for(const b of[-1,1]){e(Ue,.029,.038,b*.154,-.275,-.118),e(b===1?pr:o,.025,.012,b*.154,-.252,-.118),n(ee,.115,.12,.12,b*.235,-.275,.049),r(ee,.105,[b*.111,-.625,.06],[b*.174,-1.014,-.163]);for(let w=0;w<6;w++)e(w===4?pr:Zt,.109,.015,b*(.14+w*.005),-.82-w*.03,-.045-w*.016,.52);n(Ue,.1,.123,.118,b*.175,-1.022,-.17),t(ee,.215,.17,.162,.047,b*.174,-1.02,-.222,.24),r(ee,.097,[b*.176,-1.06,-.163],[b*.21,-1.38,-.46]),e(pr,.1,.044,b*.202,-1.31,-.399,.74),t(ee,.218,.204,.348,.063,b*.216,-1.445,-.525,.34),t(Ue,.227,.057,.354,.018,b*.216,-1.547,-.542,.34);for(let w=0;w<4;w++)i(Zt,.14,.014,.014,b*.216,-1.324-w*.008,-.54-w*.023)}const a=s(),u=new pn(1,1,1,16),c=new Ji(u,new nn({roughness:.7}),12);c.frustumCulled=!1,c.instanceMatrix.setUsage(ro),a.add(c);const p=[-1,1].map(b=>{const{pad:w,ball:R,end:M}=wi();w(ee,.104,.083,.12,.037,0,0,0),w(Ue,.082,.013,.064,.006,0,.043,0);for(let P=0;P<4;P++)R(ee,.014,.028,.052,.023*(P-1.5),-.006,-.078+.007*Math.abs(P-1.5));R(ee,.026,.026,.047,-b*.05,-.01,-.024,.2,b*.5);const E=M();return a.add(E),E}),l=new Se,d=new Wt,f=at(0,1),g=at(),_=at(),m=at(),h=at(),x=at();let v=0;function y(b,w,R,M){l.position.lerpVectors(b,w,.5),l.quaternion.setFromUnitVectors(f,g.subVectors(w,b).normalize()),l.scale.set(R,b.distanceTo(w)+.012,R),l.updateMatrix(),c.setMatrixAt(v,l.matrix),c.setColorAt(v++,d.setHex(M))}a.userData.pose=(b,w,R,M)=>{a.position.copy(b),Math.hypot(w.x,w.z)>.15&&(a.rotation.y=Math.atan2(-w.x,-w.z));const E=Be.smoothstep(-w.y,.32,.99),P=.155+.25*E;a.position.x+=P*Math.sin(a.rotation.y),a.position.z+=P*Math.cos(a.rotation.y),a.rotation.x=.085+M*.045,a.rotation.order="YXZ",a.updateMatrixWorld(!0),v=0;for(let U=0;U<2;U++){const B=U===0?-1:1,X=R?.children[U];h.set(B*.235,-.27,.048),p[U].visible=!X?.visible,X?.visible?(_.copy(X.userData.wrist),a.worldToLocal(X.localToWorld(_))):(_.set((.42+.135*E)*B,-.6+M*.028,-.28+.125*E),p[U].position.copy(_),p[U].position.z-=.04,p[U].rotation.set(-.18,B*.32,B*-.46)),m.lerpVectors(h,_,.51);const N=Math.sqrt(Math.max(0,.31**2-.25*h.distanceToSquared(_)));m.y-=N*.88,m.x+=N*.46*B,y(h,m,.083,ee),y(h,x.lerpVectors(h,m,.3),.085,Zt),y(x.lerpVectors(h,m,.35),S.lerpVectors(h,m,.43),.086,pr),y(m,_,.069,ee),y(x.lerpVectors(m,_,.79),_,.075,Ue),y(x.lerpVectors(m,_,.82),S.lerpVectors(m,_,.88),.076,pr)}c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0};const S=at();return a}function fv(){const{box:i,put:t,rod:e,cyl:n,pad:r,end:s}=wi(),o=2118806,a=wr(14875391),u=wr(3931608),c=new Fe({map:Rn(512,320,l=>{l.fillStyle="#062241",l.fillRect(0,0,512,320),l.fillStyle="#1484c1",l.fillRect(0,0,512,52),l.fillStyle="white",l.font="bold 27px sans-serif",l.fillText("天和  /  TIANGONG    ·    01",18,36);for(let d=0;d<6;d++){l.fillStyle=d%2?"#17456a":"#123657",l.fillRect(10,66+40*d,490,36),l.fillStyle="#62ffe3",l.font="23px monospace",l.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][d],24,92+40*d);for(let f=0;f<60;f++)l.fillRect(251+3.8*f,82+40*d+9*Math.sin(.26*f+d),3,3)}})}),p=new Fe({map:Rn(512,100,l=>{l.fillStyle="#132d54",l.fillRect(0,0,512,100),uu(l,15,12,110),l.fillStyle="white",l.font="bold 42px sans-serif",l.fillText("天和   TIANHE",160,65)})});for(let l of[-1,1]){i(ee,.08,3.28,18,l*1.74,0,-3),i(ee,3.46,.08,18,0,l*1.61,-3);for(const d of[-1,1])i(Zt,.52,.54,18,l*1.49,d*1.37,-3,0,0,Math.PI/4),i(d>0?a:o,.14,.06,18,l*1.12,d*1.394,-3,0,0,-l*d*.6),e(o,.023,[l*1.19,d*1.11,6],[l*1.19,d*1.11,-12]);for(let d=0;d<10;d++){const f=5-d*1.69;for(let g=0;g<3;g++){const _=(g-1)*.76;i(d%3?ee:14213607,.14,.727,1.61,l*1.59,_,f),i(g===1?o:Zt,.04,.045,1.61,l*1.5,_+.303,f),i(Ue,.024,.22,.4,l*1.495,_+.1,f-.42);for(let m=0;m<5;m++)i(m===3?u:Qe,.03,.049,.035,l*1.469,_+.12,f-.55+m*.062);for(const m of[-1,1])i(o,.06,.22,.04,l*1.46,_-.08,f+.45+m*.13);i(o,.05,.035,.27,l*1.43,_-.18,f+.45)}i(13095897,2.16,.07,1.61,0,l*1.535,f);for(let g=0;g<6;g++)i(Zt,.012,.015,1.56,(g-2.5)*.33,l*1.49,f);if(d%3===1){r(13945787,.46,.59,.84,.068,l*1.28,-.64,f);for(const g of[-1,1])i(ee,.48,.6,.045,l*1.28,-.64,f+.22*g)}if(d%3===2){i(Ue,.58,.39,.04,l*1.17,.04,f,0,-l*.82),t(new Mn(.54,.35),c,l*1.15,.04,f+.022,0,-l*.82),i(Zt,.59,.03,.34,l*1.04,-.19,f+.126,0,-l*.82);for(let g=0;g<5;g++)i(Ue,.5,.012,.032,l*(1.067-g*.028),-.168,f+.1+g*.027,0,-l*.82)}for(let g=0;g<2;g++)e(g?o:Qe,.011,[l*1.27,1.04,f+.8],[l*1.42,.62+g*.08,f-.5])}}for(const l of[5.68,-3.2,-11.6]){for(const d of[-1,1])i(ee,.64,3.2,.18,d*1.41,0,l),i(ee,2.42,.57,.18,0,d*1.37,l);for(let d=0;d<4;d++)t(new ji(1.05+d*.075,.061,8,56),[o,ee,Zt,ee][d],0,0,l);for(let d=0;d<12;d++)n(Ue,.034,.12,1.136*Math.cos(d*.524),1.136*Math.sin(d*.524),l+.055,He);t(new Mn(1.13,.219),p,0,1.285,l+.16)}return n(Zt,1.7,.08,0,0,-11.81,He),n(o,.7,.09,0,0,-11.7,He),n(Ue,.6,.1,0,0,-11.64,He),s()}function dv(i,t){const{put:e,ball:n,end:r}=wi(),s={value:0},o={value:0},a=new nn({color:2376292,metalness:.53,roughness:.29,side:ze}),u=new nn({color:11389146,metalness:.49,roughness:.26,side:ze}),c=wr(i),p=wr(16766611),l=new Fe({color:i,transparent:!0,opacity:.5,depthWrite:!1,side:ze});for(const h of[a,u,c,p,l])h.onBeforeCompile=x=>{x.uniforms.phase=s,x.uniforms.flare=o,x.vertexShader=`uniform float phase; uniform float flare; varying vec3 organ; varying float fres;
`+x.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float tip=1.-smoothstep(.0,.245,position.y);
        float outer=smoothstep(.048,.18,length(position.xz));
        float ripple=phase*1.7+position.y*24.+position.x*18.;
        transformed.x+=.036*tip*sin(ripple)+position.x*.07*sin(phase*2.4);
        transformed.z+=.021*tip*cos(ripple)+outer*.019*cos(phase+position.x*27.);
        transformed.y+=outer*(.017*sin(ripple)+.041*flare);
        organ=position;
        fres=abs(dot(normalize(normalMatrix*normal),normalize((modelViewMatrix*vec4(transformed,1.)).xyz)));
      `),x.fragmentShader=`uniform float phase;uniform float flare; varying vec3 organ; varying float fres;
`+x.fragmentShader.replace("#include <opaque_fragment>",`
        float band=phase*3.-organ.y*49.+organ.x*15.;
        vec3 spectrum=.5+.5*cos(vec3(.2,2.5,4.4)+band*.65+fres*4.);
        float flash=pow(.5+.5*cos(band),6.);
        outgoingLight+=spectrum*(.12+.46*pow(1.-fres,2.)+.22*flash);
        outgoingLight+=vec3(.07,.52,.44)*flare*flash;
        ${h===l?"diffuseColor.a=.19+.34*(1.-fres)+.18*flash;":""}
        #include <opaque_fragment>
      `)},h.customProgramCacheKey=()=>h===l?"silk":"scales";function d(h,x,v,y=22){const S=new eu(h),b=new fl(S,y,x,6,!1),w=b.attributes.position,R=at(),M=at();for(let E=0;E<w.count;E++){const P=Math.floor(E/7)/y;S.getPointAt(P,R),w.setXYZ(E,...M.fromBufferAttribute(w,E).lerp(R,.82*P*P))}e(b,v,0,0,0)}function f(h,x,v=22){const y=new Mn(1,1,v,8),S=y.attributes.position;for(let b=0;b<S.count;b++)S.setXYZ(b,...h(b%(v+1)/v,Math.floor(b/(v+1))/8));y.computeVertexNormals(),e(y,x,0,0,0)}const g=Math.PI,_=(h,x)=>{const v=h*2*g,y=Math.cos(v*12),S=(.006+.12*Math.sin(x*g*.78)**.67)*(.93+.058*y);return at(S*Math.cos(v),.4-.19*x+.015*y*x*x,S*.78*Math.sin(v))};f(_,a,84);for(let h=0;h<12;h++){const x=h/12;d(Array.from({length:12},(S,b)=>_(x,b/11).multiply(at(1.016,1,1.016))),.0036,h%3?c:u);const v=x*2*g,y=Array.from({length:11},(S,b)=>{const w=b*.1,R=.085+.018*Math.sin(w*6+h)+.047*w;return at(R*Math.cos(v+w*1.1),.228-w*(.156+.05*Math.cos(h*4)),R*.78*Math.sin(v+w*1.1))});d(y,h%3?.006:.014,h%3?c:u),n(p,.004,.008,.004,...y[10])}for(const h of[-1,1]){for(let x=0;x<5+t;x++){const v=(y,S)=>{const b=(S-.5)*Math.sin(g*y)**.63,w=x*.36-.48+t*.043;return at(h*(.046+y*(.104+.046*Math.sin(3.3*w))+b*.047),.269+.18*y*Math.cos(w*1.35)+.033*Math.sin(y*g)+b*.067,-.046-.16*y*Math.sin(w+.59)+.081*b+.017*Math.sin(3*g*y+x))};f(v,x%3?l:u);for(const y of[.12,.5,.9])d(Array.from({length:9},(S,b)=>v(b/8,y)),.0018,y===.5?p:c,14);n(c,.004,.007,.004,...v(1,.5))}for(let x=0;x<3;x++){const v=.033*x,y=[at(.056*h,.244-v,.038),at(.123*h,.221-v,.097),at((.166-v)*h,.155+v,.16),at(.132*h,.223+v,.217),at((.095+v)*h,.26+v,.26)];d(y,.008-x*.001,u),d(y.map(S=>S.clone().add(at(0,.005,0))),.002,c),n(p,.005,.008,.005,...y[4])}for(let x=0;x<3;x++){const v=.308-x*.027;n(u,.046-x*.009,.014,.013,h*.057,v,.071,0,h*.44,h*.36),n(c,.036-x*.009,.006,.011,h*.057,v,.08,0,h*.44,h*.36)}}n(a,.044,.062,.03,0,.306,.083),n(p,.027,.045,.023,0,.307,.099),n(a,.021,.036,.019,0,.307,.106),n(c,.005,.026,.01,0,.307,.121);const m=r();return m.userData.animate=(h,x)=>{s.value=h+t*2.08,o.value=x,m.position.y=-.48+.019*Math.sin(s.value*1.4)+x*.053,m.rotation.z=Math.sin(s.value*1.23)*.047,m.rotation.x=-.13*x},m}const vr=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。沿着两排车辙回望，可以看到着陆器和放车坡道。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([i,t,e,n,r,s,o,a],u)=>({id:i,name:t,kind:e,lat:r,lon:s,year:n,relief:o,info:a,seed:362+u*31,china:i.startsWith("ce"),rover:u>=5,coords:Math.abs(r).toFixed(3)+"°"+(r<0?"S":"N")+"  "+Math.abs(s).toFixed(3)+"°"+(s<0?"W":"E")})),Pe=Math.PI,Mh=Be.clamp,Zo=Be.smoothstep,Le=12040377,_n=1645602,an=15591900,_i=7502211;function pv(i,t){const{box:e,rod:n,ball:r,cyl:s,put:o,end:a}=wi(),u=Rn(256,256,h=>{h.fillStyle="#cd872a",h.fillRect(0,0,256,256);for(let x=0;x<3100;x++){const v=t()*256,y=t()*256,S=2+t()*28;h.fillStyle=t()<.5?"#ffea8366":"#5e210756",h.beginPath(),h.moveTo(v,y),h.lineTo(v+t()*S,y+t()*S),h.lineTo(v-S,y+3),h.fill()}});u.wrapS=u.wrapT=br,u.repeat.set(3,2);const c=new nn({map:u,bumpMap:u,bumpScale:.055,metalness:.24,roughness:.49}),p=new nn({map:Rn(512,256,h=>{h.fillStyle="#bac1cb",h.fillRect(0,0,512,256);for(let x=0;x<512;x+=32)for(let v=0;v<256;v+=32)h.fillStyle=t()<.5?"#152855":"#243970",h.fillRect(x+1,v+1,31,31),h.fillStyle="#779ade",h.fillRect(x+16,v,1,32)}),roughness:.38,side:ze}),l=new Fe({side:ze,map:Rn(384,240,h=>{h.fillStyle=i.china?"#eb2020":"#b42131",h.fillRect(0,0,384,240);function x(v,y,S,b=0){h.beginPath();for(let w=0;w<10;w++){const R=w*Pe/5+b,M=w%2?S*.39:S;h.lineTo(v+Math.sin(R)*M,y-Math.cos(R)*M)}h.fill()}if(i.china){h.fillStyle="#ffe950",x(64,60,36);for(const[v,y]of[[128,24],[154,48],[154,84],[128,108]])x(v,y,12,Math.atan2(64-v,y-60))}else{h.fillStyle="white";for(let v=1;v<13;v+=2)h.fillRect(0,240*v/13,384,240/13);h.fillStyle="#18386c",h.fillRect(0,0,159,130),h.fillStyle="white";for(let v=0;v<9;v++)for(let y=0;y<6-v%2;y++)x(13+26*y+13*(v%2),7+14.4*v,5.6)}})});function d(h,x,v,y){n(Le,.022,[h,x-.77,v],[h,x,v]),o(new Di(y,24,8,0,2*Pe,0,1.25).scale(1,.43,1),an,h,x,v,-2.36),r(_i,y*.75,y*.08,y*.75,h,x+.09*y,v+.09*y,.79);for(let S=0;S<3;S++){const b=S*2*Pe/3;n(_n,.009,[h+y*.79*Math.cos(b),x+y*.6*Math.sin(b),v-y*.6*Math.sin(b)],[h,x+y*.64,v+y*.64])}r(c,.055,.05,.055,h,x+y*.64,v+y*.64)}const f=i.china,g=f?1.05:2.08,_=f?1.32:2.35;o(new pn(g,g,f?1.04:1.72,8),c,0,_,0,0,Pe/8);for(const h of[-1,1])for(const x of[-1,1]){const v=h*g*1.5,y=x*g*1.5;s(c,f?.24:.46,.1,v,.068,y),s(_i,f?.13:.31,.07,v,.15,y),n(Le,.068,[v,.18,y],[v*.42,_+.28,y*.42]),n(c,.105,[v*.8,_*.32,y*.8],[v*.5,_,y*.5]);for(const S of[0,1])n(_n,.045,[v,.19,y],[S?0:v*.55,_*.68,S?y*.55:0]);e(_n,.13,_*.67,.13,h*.65*g,_,x*.65*g)}if(o(new pn(.21*g,.43*g,_*.41,24),_i,0,_*.49,0),f){e(Le,1.92,.12,1.92,0,1.89,0);for(const h of[-1,1]){e(_n,1.56,.055,1.39,1.83*h,1.89,0,.25),e(p,1.49,.059,1.34,1.83*h,1.9,0,.25);for(const x of[-.55,.55])n(Le,.026,[.8*h,1.21,x],[2*h,1.83,x]);n(Le,.022,[.79*h,1.89,-.68],[.79*h,2.83,-.68]),e(Le,.28,.075,3.82,.44*h,.73,2.64,.395);for(let x=0;x<21;x++)e(_i,.31,.05,.035,.44*h,1.48-x*.068,1.02+x*.164,.395)}e(an,.53,.48,.68,-.44,2.13,0),d(.45,2.68,-.13,.44),e(l,.53,.32,.01,0,1.64,.975)}else{o(new pn(1.85,2.17,.26,8),_n,0,3.26,0,0,Pe/8),e(_i,2.3,2.1,2.6,0,4.48,-.36),o(new pn(1.43,1.43,1.75,8),Le,0,4.64,.74,Pe/2,0,Pe/8);for(const v of[-1,1]){e(_n,.99,1.53,1.75,1.37*v,4.46,-.69),r(v<0?c:Le,.53,.74,.69,1.54*v,4.8,.35),e(_n,.8,.61,.14,v*.72,5.01,1.64,0,0,-v*.34),e(2046027,.61,.43,.15,v*.72,5.01,1.655,0,0,-v*.34),e(_i,.62,.9,.66,v*.93,5.48,-.48);for(const y of[-.95,.56])s(_n,.11,.37,v*1.91,4.27,y);n(Le,.021,[v*.72,5.43,0],[v*.72,6.98,0]),n(an,.025,[v*.52,6.83,0],[v*.92,6.83,0]),n(Le,.037,[v*.27,3.38,2.11],[v*.27,.28,3.58])}for(let v=0;v<6;v++)e(_n,.033,1.57,.045,-1.36+v*.54,2.38,1.93),e(Le,.28,.114,.12,-.74+v*.296,5.56,1.42);for(const v of[-1,1]){for(let y=0;y<4;y++)e(Le,.024,.91,.04,v*(1.2+y*.11),4.41,.96);n(an,.024,[v*.54,3.51,2.39],[v*.54,4.06,2.39]),n(an,.024,[v*.54,4.06,2.39],[v*.54,4.28,1.61]),n(Le,.039,[v*.6,3.51,2.39],[v*.6,3.02,1.91])}e(_n,1.01,1.14,.14,0,4.05,1.675),e(an,.93,1.06,.14,0,4.05,1.68),e(l,.56,.32,.025,0,4.17,1.77),e(Le,1.34,.12,1.06,0,3.46,2.01);for(let v=0;v<10;v++)e(Le,.53,.044,.095,0,.43+v*.305,3.5-v*.145);d(-.75,6.35,-.48,.57);const h=new Mn(1.52,.94,32,6),x=h.attributes.position;for(let v=0;v<x.count;v++)x.setZ(v,.067*Math.sin(14*x.getX(v)+x.getY(v)*3)+.04*Math.cos(x.getX(v)*8));o(h,l,5.49,1.91,3),s(Le,.022,2.48,4.72,1.24,3),e(Le,1.57,.025,.025,5.49,2.39,3),e(an,.85,.08,.63,-3.8,.41,5,.7);for(let v=0;v<10;v++)for(let y=0;y<6;y++)e(11720427,.06,.04,.062,-4.16+.08*v,.61-.062*y,4.85+.074*y,.7);for(const v of[-1,1])n(Le,.026,[-3.8+v*.34,0,5.29],[-3.8+v*.34,.46,4.93])}if(i.id==="a12"){for(let v=0;v<3;v++){const y=v*Pe*2/3,S=Math.cos(y),b=Math.sin(y);s(an,.28,.09,8+S*1.9,.05,-7+b*1.9),n(an,.05,[8+1.9*S,.1,-7+1.9*b],[8,1.48,-7]),n(an,.038,[8+1.9*S,.1,-7+1.9*b],[8,.71,-7])}e(an,1.05,.58,.92,8,1.04,-7),s(an,.052,2.07,8,2.02,-7),d(8+.41,1.93,-7,.47),e(p,1.97,.08,1.06,8,3.04,-7,.75)}if(i.id==="a14"){for(const h of[-1,1])s(_n,.26,.134,6.4+.48*h,.263,5,0,0,Pe/2),s(Le,.17,.14,6.4+.48*h,.263,5,0,0,Pe/2),n(Le,.022,[6.4+.41*h,.34,5],[6.4+.28*h,.89,6.28]);e(Le,.58,.04,.04,6.4,.89,6.28),e(an,.94,.26,1.16,6.4,.52,5);for(let h=0;h<4;h++)s(_i,.07,.72,6.08+h*.17,.91,4.57);e(c,.61,.34,.51,6.48,.79,5.11)}if(f||i.rover){const h=f?4:6.7,x=f?5.4:6.5,v=f?.58:.92,y=f?3:2;for(const S of[-1,1])for(let b=0;b<y;b++){const w=(b/(y-1)-.5)*(f?1.03:2.26),R=f?.165:.39;s(_n,R,.19,h+v*S,R,x+w,0,0,Pe/2),s(f?c:_i,R*.65,.2,h+v*S,R,x+w,0,0,Pe/2);for(let M=0;M<18;M++){const E=M*Pe/9;e(Le,.205,.02,.024,h+v*S,R+R*Math.cos(E),x+w+R*Math.sin(E),E)}n(Le,.032,[h+v*S,R,x+w],[h,.48,x+w*.61])}if(e(c,v*1.58,.36,f?1.38:2.65,h,.5,x),f){for(const S of[-1,1])e(p,.71,.038,1.28,h+.86*S,.72,x,0,0,.12*S),e(_n,.71,.025,1.29,h+.86*S,.687,x,0,0,.12*S);e(an,.85,.055,1.29,h,.71,x),e(l,.39,.23,.01,h,.5,x+.695),s(Le,.038,.72,h,1.03,x+.38),e(an,.4,.16,.18,h,1.41,x+.38);for(const S of[-1,1])s(_n,.064,.11,h+S*.116,1.41,x+.51,Pe/2);d(h-.2,1.12,x-.37,.24)}else{for(const S of[-1,1])e(an,.55,.64,.1,h+S*.39,1,x-.34,-.21);d(h+.58,1.71,x+.9,.42),s(_i,.023,2,h-.62,1.37,x+.94)}}const m=a();for(const h of m.children)h.castShadow=h.receiveShadow=!0;return m}function mv(i){const t=wi();if(!i.china)for(let e=0;e<39;e++){const n=e/38,r=n<.47?n*10:4.7+(n-.47)*5,s=3.84+Math.sin(n*Pe)*1.65+(e%2?.11:-.11)+Math.max(n-.48,0)*11,o=n<.47?-.33:-1.12;for(let a=0;a<9;a++)t.box(4802372,.023,.006,.119,r+(a-4)*.032*Math.cos(o),.006,s-(a-4)*.032*Math.sin(o),0,o)}if(i.rover||i.china){const e=i.china?4:6.7,n=i.china?5.4:6.5;for(let r=0;r<104;r++){const s=r/104,o=s*Pe,a=e*.5;for(const u of[-1,1]){const c=a+u*(i.china?.58:.92);t.box(5460562,.185,.007,.038,a-c*Math.cos(o),.008,n-1+c*Math.sin(o),0,o)}}}return t.end()}function gv(i,t,e){const n=Array.from({length:37},()=>{const _=e()*Pe*2,m=2+e()**2*28,h=22+m+e()*114;return[h*Math.sin(_),h*Math.cos(_),m]});function r(_,m){const h=Math.hypot(_,m);if(h<14)return 0;let x=.28*Math.sin(_*.43+m*.16)*Math.sin(m*.25)+.082*Math.sin(_*1.18-m*1.31);x+=t.relief*.47*Math.sin(_*.082)*Math.cos(m*.046);for(const[b,w,R]of n){const M=((_-b)**2+(m-w)**2)/(R*R);M<2.25&&(x+=R*(.075*Math.exp(-12*(M-1)**2)-.24*(1-Zo(M,0,1))))}const v=Math.atan2(_,m),y=t.seed,S=1.7+.58*Math.sin(7*v+y)+.32*Math.cos(v*21)+.13*Math.cos(v*49+y)+.06*Math.cos(133*v);return x*Zo(h,14,32)+t.relief*S*3.7*Zo(h,75+17*Math.sin(8*v),212+16*Math.sin(19*v))}const s=new Mn(520,520,244,244).rotateX(-Pe/2),o=s.attributes.position,a=[];for(let _=0;_<o.count;_++){const m=o.getX(_),h=o.getZ(_),x=r(m,h);o.setY(_,x),s.attributes.uv.setXY(_,m/8,h/8);const v=(t.id==="a16"?1:.82)*(.89+.14*e()+.08*Math.sin(.43*m)*Math.cos(.25*h));a.push(v,v*.968,v*.95)}s.setAttribute("color",new Yt(a,3)),s.computeVertexNormals();const u=Rn(768,768,(_,m,h)=>{const x=_.createImageData(m,h);for(let v=0;v<x.data.length;v+=4){const y=132+68*e()+31*e();x.data.set([y,y,y,255],v)}_.putImageData(x,0,0);for(let v=0;v<14e3;v++){const y=e()*m,S=e()*h,b=.4+e()**8*5;_.fillStyle="#25252859",_.beginPath(),_.ellipse(y+b*.61,S,b*1.24,b*.68,-.3,0,2*Pe),_.fill(),_.fillStyle="#e3dfda6b",_.beginPath(),_.arc(y,S,b*.71,0,2*Pe),_.fill()}});u.wrapT=u.wrapS=br;const c=new nn({vertexColors:!0,map:u,bumpMap:u,bumpScale:.026,roughness:1});if(t.id==="a17"){const _=new Oe(new ao(1.2,29),new nn({map:u,color:11626561}));_.rotation.x=-Pe/2,_.position.set(-5.6,.003,2.7),_.scale.y=.57,_.receiveShadow=!0,i.add(_)}const p=new Oe(s,c);p.receiveShadow=!0,i.add(p);const l=new ul(1,1),d=new Ji(l,new nn({roughness:1,flatShading:!0}),3400),f=new Se,g=new Wt;for(let _=0;_<d.count;_++){const m=e()*Pe*2,h=1+e()**2*103,x=Math.cos(m)*h,v=Math.sin(m)*h,y=.018+e()**7*(h<11?.14:h<21?.42:1.56);f.position.set(x,r(x,v)-y*.18,v),f.scale.set(y*(1+e()*.88),y*.77,y),f.rotation.set(e(),e()*6,e()*.7),f.updateMatrix(),d.setMatrixAt(_,f.matrix),d.setColorAt(_,g.setScalar(.082+e()*.27))}return d.castShadow=d.receiveShadow=!0,i.add(d),r}function _v(i,t,e,n){let r=e.seed;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=new Ge;i.add(o);const a=gv(o,e,s);o.add(pv(e,s),mv(e));const u=new Wa(16774631,3.48);u.position.set(-33,17,13),u.castShadow=!0;const c=u.shadow;c.mapSize.setScalar(n?1024:2048),Object.assign(c.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),c.camera.updateProjectionMatrix(),c.bias=-15e-5,c.normalBias=.023,c.autoUpdate=!1,c.needsUpdate=!0,t.shadowMap.enabled=!0,o.add(u,u.target,new su(10859222,12893618,.39));const p=new Ge;i.add(p);const l=[];for(let S=0;S<3e3;S++)l.push(...at().setFromSphericalCoords(2700,Math.acos(s()),s()*Pe*2));const d=new we;d.setAttribute("position",new Yt(l,3)),p.add(new ll(d,new al({color:8489121,size:1.1,sizeAttenuation:!1})));const f=Math.asin(Math.cos(e.lat*Pe/180)*Math.cos(e.lon*Pe/180));if(f>0){const S=new iu().load("./maps/2k_earth_daymap.jpg");S.colorSpace=ln;const b=new Oe(new Di(28,48,32),new nn({map:S,emissiveMap:S,emissive:7638718}));b.position.set(.35*Math.cos(f),Math.sin(f),-.94*Math.cos(f)).setLength(1580),b.rotation.set(.46,-.74,-.3),p.add(b)}const g=at(),_=at(),m=e.china?10.9:e.rover?17:14,h={site:e,altitude:0,speed:0,descent:0,eye:g,reset:x,update:v,dispose:y};function x(){h.descent=4,g.set(e.china?1.8:e.rover?2.93:1.74,8,m+14),v(0,at(),1)}function v(S,b,w){if(_.copy(g),b.lengthSq()&&(h.descent=0),h.descent){h.descent=Math.max(0,h.descent-S);const R=Zo(h.descent,0,4);g.z=m+14*R,g.y=1.64+6.36*R}else{g.addScaledVector(b,S*Mh(w*1.9,.06,18)/Math.max(1,b.length()));const R=Math.hypot(g.x,g.z);R>108&&(g.x*=108/R,g.z*=108/R);const M=e.china?1.46:2.41;if(g.y<(e.china?3.2:6.6)&&Math.hypot(g.x,g.z)<M){const E=Math.atan2(g.z,g.x);g.x=Math.cos(E)*M,g.z=Math.sin(E)*M}g.y=Mh(g.y,a(g.x,g.z)+1.64,52)}h.altitude=g.y-a(g.x,g.z),h.speed=S?_.distanceTo(g)/S/1e3:0,o.position.copy(g).negate(),o.updateMatrixWorld(),c.updateMatrices(u)}function y(){const S=new Set;for(const b of[o,p])b.removeFromParent(),b.traverse(w=>{w.geometry?.dispose(),w.material&&S.add(w.material)});for(const b of S)b.map?.dispose(),b.dispose();c.dispose(),t.shadowMap.enabled=!1}return x(),h}const Jn={rate:1,time:0},ld=[0,.25,1,4,12,36],gl=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],rc=at(0,1,0),cd=[];function _l(i,t,e){for(const[n,r]of i.entries()){const s=lt[r],o=lt[t].p,a=s.p.clone().sub(o);s.orbit={center:o,offset:a,angle:0,omega:2*Math.PI/e[n]},cd.push(s)}}_l(gl,"sun",[45,67,98,130,178,242,311,402]);_l(["station","moon"],"earth",[1/0,32]);_l(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);_l(["titan"],"saturn",[65]);const hu=["alpha","beta","proxima"].map(i=>lt[i]),qa=hu.reduce((i,t)=>i.add(t.p),at()).divideScalar(3),vv=lt.tris.p.clone().sub(qa),xv=lt.tri.p.clone().sub(lt.tris.p),yv=hu.map(i=>i.p.clone().sub(qa));function Mv(i){const t=Jn.time+=i*Jn.rate;for(const e of cd){const n=e.orbit;n.angle=t*n.omega,e.p.copy(n.offset).applyAxisAngle(rc,n.angle).add(n.center)}for(const[e,n]of hu.entries())n.p.copy(yv[e]).applyAxisAngle(rc,t*.022).add(qa);lt.tris.p.copy(vv).multiplyScalar(.93+.07*Math.cos(t*.05)).applyAxisAngle(rc,t*.008).add(qa),lt.tri.p.copy(lt.tris.p).add(xv)}const Qi={landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>at(0,0,lt.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>at(0,0,lt.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>at(0,0,lt.earth.r*1.36)],aurora:["极地极光","earth",()=>at(0,0,lt.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>at(0,0,.003)],system:["俯瞰太阳系","sun",()=>at(0,7.5,3.6).multiplyScalar(cn)],earthMoon:["地月公转","earth",()=>at(0,89500,24e3)],rings:["穿入土星环","saturn",()=>at(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*lt.saturn.r).applyAxisAngle(at(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>at(-.21,.046,.085).multiplyScalar(lt.heic0506a.r)],outside:["从轨道看","tris"],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],home:["返回舱外","station"]};for(const i of vr)Qi[i.id]=[i.name,"moon",()=>at(0,0,lt.moon.r*1.008)];for(const i of["sun","earth","moon","saturn","jupiter","tris"])Qi[i]=["近看"+lt[i].name,i,()=>at(0,0,lt[i].r*1.055)];function Sc(i){const t=(r,s,o)=>{const a=Math.max(0,Math.min(1,(r-s)/(o-s)));return 1-a*a*(3-2*a)};if(i===lt.earth||i===lt.moon){const r=i===lt.earth,s=r?lt.moon:lt.earth;return 1-(r?.922:.72)*t(s.d,s.r*3.2,s.r*3.2+12500)}if(i!==lt.sun)return 1;let e=0,n=1;for(const r of gl){const s=lt[r],o=t(s.d,Math.max(76e3,s.r*6),Math.max(76e4,s.r*18));o>e&&(e=o,n=Math.min(1,.015*Math.sqrt(cn/i.d)*i.d/i.r))}return 1-(1-n)*e}const Wi=[["station","从天宫出舱，沿太阳翼寻找地球的蓝色边缘。"],["moon","越过月海，看看远处的蓝色地球。"],["sun","注意日面上的黑子，以及边缘升起的日珥。"],["sun","向下看八大行星的轨道，地球外面的小圆环是月球的轨道。","system"],["mars","赤道附近的深色裂谷横贯数千公里。"],["belt","穿过火星和木星之间的岩石群。"],["jupiter","云带之间的橙色漩涡就是大红斑。"],["saturn","寻找土星环中的暗线，它叫卡西尼环缝。"],["saturn","进入环面，近处的冰岩和远处的细粒以不同速度掠过。","rings"],["voyager","追上旅行者 1 号，与它并肩飞行。"],["voyager","靠近金唱片，看看人类为星际来客留下的说明。",!0],["tris","光网沿三体星的山脊延伸，轨道实验场就在极地上空。"],["tri","观测者用光信号同步磁环，开始展开质子。"],["milky","金色信标指向猎户臂上的太阳，银心就在前方。"],["hole","背面的吸积盘被引力弯折，出现在黑洞上方。"],["m31","离开银河系，穿过仙女座星系的蓝色星环。"],["heic0506a","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","进入旋臂，向身后看也能看到近处的星团。","arm"],["opo0328a","从侧面看，草帽星系有一条狭长的尘埃带。"],["station","穿过圆形舱门，看看天和核心舱的设备柜和工作台。","cabin"],["station","回到天宫。现在可以自由飞行，重新拜访喜欢的地方。"]];function ud(i){return i>De?Number((i/De).toPrecision(3))+" 光年/s":i>Ks?Number((i/Ks).toPrecision(3)).toLocaleString("en-US")+" c":i<1?(i*1e3).toFixed(1)+" m/s":zn(i)+"/s"}const ws=at(),Sv=new Hn;function hd(i,t){return ws.copy(i).normalize().applyQuaternion(Sv.copy(t).invert()),{angle:Math.atan2(ws.x,ws.y),behind:ws.z>0,aligned:ws.z<-.988}}function fd(i){return i.route?i.route.p<.5?"加速":"减速":i.speed?"推进":"悬停"}function bv(i){const t=Rn(1024,154,()=>{});t.generateMipmaps=!1,t.minFilter=Fn;const e=t.image.getContext("2d"),n=new Ge;i.add(n);const r={transparent:!0,depthTest:!1,depthWrite:!1},s=new Oe(new Mn(1.12,.168),new Fe({...r,map:t}));s.position.set(0,.59,-1.62),s.renderOrder=8090;const o=new Oe(new cl(.023,.07,4),new Fe({...r,color:16761451}));o.renderOrder=8091,n.add(s,o);let a="",u=0;return function(p,l,d,f,g,_){if(n.visible=l.active&&!l.menu&&l.source!=="controller"&&(g>=0||!!d.route),!n.visible)return;n.position.copy(l.head),n.quaternion.copy(l.orientation);const{angle:m,behind:h,aligned:x}=hd(f.delta,l.orientation);if(o.visible=!x,o.rotation.z=-m,o.position.set(.53*Math.sin(m),.37*Math.cos(m),-1.35),p<u)return;u=p+.16;const v=(Math.round(Math.atan2(l.look.x,-l.look.z)*180/Math.PI)+360)%360,y=(g>=0?g+1+" / "+Wi.length+"   ":"")+f.name+(h?" · 身后":"")+"    "+v+"°   "+(_?"暂停":fd(d))+"  "+ud(_?0:d.speed),S=g>=0&&!d.route?Wi[g][1]:d.route?"距目标 "+zn(f.d):l.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"右捏飞行  ·  左捏选取  ·  翻掌导航",b=y+S;b!==a&&(a=b,e.clearRect(0,0,1024,154),e.fillStyle="#031423ce",e.beginPath(),e.roundRect(0,0,1024,154,36),e.fill(),e.textAlign="center",e.fillStyle="#9fffe7",e.font="600 43px system-ui",e.fillText(y,512,59,958),e.fillStyle="#e6f3ff",e.font="38px system-ui",e.fillText(S,512,119,960),t.needsUpdate=!0)}}function Ev(i){const t=2*Math.min(i,1-i);return t<=0?0:.5*Math.exp(2-2/t)}const Jr=i=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(i.kind),Tv=lt.voyager.p.clone().sub(lt.sun.p).setLength(17);class wv{anchor=lt.station;offset=at(0,0,this.anchor.r*this.anchor.view);heading=at(0,0,-1);speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}tick(t){lt.voyager.p.addScaledVector(Tv,t),this.route||Mv(t),this.locate()}locate(){let t=1/0;for(const e of tn){e.delta.subVectors(e.p,this.anchor.p).sub(this.offset),e.d=e.delta.length();let n=Jr(e)?e.d-e.r:e.d;e.id==="milky"&&e.d<e.r*.75||n<t&&(t=n,this.nearest=e)}if(this.cabin=lt.station.d<.014&&Math.abs(lt.station.delta.x)<.0017&&Math.abs(lt.station.delta.y)<.0017&&lt.station.delta.z>-.006,this.nearest.section===4&&this.nearest!==lt.hole&&(t=Math.max(t,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,t*.26)*this.throttle,this.nearest===lt.saturn){const e=lt.saturn,n=Math.abs(e.delta.x*-.188+e.delta.y*.927+e.delta.z*.325)/e.r,r=Math.hypot(e.delta.x,e.delta.y,e.delta.z)/e.r;r>1.14&&r<2.39&&(this.stepSpeed*=.061+.939*Be.smoothstep(n,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(t,e=!1){const n=Qi[e]?.[2]?.()??(e===!0?at(0,5e-5,.00169):at(0,0,t.r*t.view)),r=t.id==="moon"&&!e?t.orbit.angle:0;r&&n.applyAxisAngle(at(0,1,0),r);const s=t.d,o=Math.max(s,n.length()),a=Math.min(o,Math.max(5e-4,this.nearest.d*.19)),u=Math.min(o*.4,Math.max(this.nearest.r,t.r)*1.5+o*.12),c=t.delta.clone().multiplyScalar(.5).add(at(0,u,0)).addScaledVector(n,.5),p=(g,_)=>{const m=g.clone().normalize(),h=g.length();for(const x of tn){if(!Jr(x))continue;const v=_?at().subVectors(x.p,t.p).sub(n):x.delta.clone(),y=x.r*(x.id==="haumea"?1.4:1.002);if(v.addScaledVector(m,-Be.clamp(v.dot(m),0,h)).length()<y*.999999)return!1}return!0};for(let g=0;g<80&&!(p(c,!1)&&p(c.clone().sub(t.delta).sub(n),!0));g++){const _=1-2*(g*31%80)/80;c.setFromSphericalCoords(o*.88,Math.acos(_),g*2.4).addScaledVector(t.delta,.5).addScaledVector(n,.5)}const l=c.clone().sub(t.delta).sub(n),d=c.length()+l.length(),f=Math.log10(1+d/Math.min(a,n.length()));this.route={detail:e,yaw:r,target:t,end:n,mid:c,origin:this.anchor,from:this.offset.clone(),finalLeg:l,length:d,split:c.length()/(d||1),duration:Be.clamp(3.1+f*.36,3.1,10.5),p:0}}cruise(t){const e=this.route;e.p=Math.min(1,e.p+t/e.duration);const n=Ev(e.p),r=e.p<.5?n:1-n;r<e.split?(this.anchor=e.origin,this.offset.copy(e.from).addScaledVector(e.mid,r/e.split),this.heading.copy(e.mid).normalize()):(this.anchor=e.target,this.offset.copy(e.end).addScaledVector(e.finalLeg,(e.p>=.5?n:1-r)/(1-e.split||1)),this.heading.copy(e.finalLeg).normalize().negate());const s=2*Math.min(e.p,1-e.p);if(this.speed=s>0?4*n*e.length/(e.duration*s*s):0,this.locate(),e.p===1)return this.route=null,this.speed=0,e.target}move(t,e,n){if(t.lengthSq()===0){this.speed=0;return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const r=this.stepSpeed*(n?12:1)*Math.min(1,t.length()),s=t.normalize();this.heading.copy(s);let o=Math.min(r*e,De*2e7);for(const a of tn){if(!Jr(a))continue;const u=a.delta.dot(s);if(u<=0)continue;const c=a.r*(a.id==="hole"?1.18:a.id==="haumea"?1.4:1.002),p=a.delta.lengthSq()-u*u;p<c*c&&(o=Math.min(o,Math.max(0,u-Math.sqrt(c*c-p))))}this.offset.addScaledVector(s,o),this.cabin&&this.anchor===lt.station&&(this.offset.x=Be.clamp(this.offset.x,-.00108,.00108),this.offset.y=Be.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z)),this.speed=o/(e||1),this.locate()}}const Av=`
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
`,Rv={transparent:!0,depthWrite:!1,blending:Hs},Cv=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function Jo(i,t){return new Vn({...Rv,side:ze,forceSinglePass:!0,uniforms:{time:i},vertexShader:Cv+t+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function Pv(i,t){const e=Jo(t,`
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
    `),n=new we,r=[],s=[];for(const a of[-2,-1,1,2])for(let u=0;u<=800;u++){const c=r.length/3;for(let p=0;p<=3;p++){const l=c+p;u&&p&&s.push(l-5,l-4,l-1,l-1,l-4,l),r.push(u*Math.PI/400,p/3,a)}}n.setAttribute("position",new Yt(r,3)),n.setAttribute("polar",n.attributes.position),n.setIndex(s);const o=new Oe(n,e);return o.frustumCulled=!1,i.add(o),o}function Dv(i,t){const e=new Ge;i.add(e);const n=`
    void main(){
      float i=position.x,u=position.y,j=position.z;
      float cycle=time*(.078+.054*fract(i*.618))+i*.392;
      float age=fract(cycle),event=floor(cycle);
      float seed=event*2.17+i*73.2;
      float a=i*2.4+event*1.754;
      float major=1.-step(6.,i);
      float tilt=mix(1.26*sin(seed),.34+.086*sin(seed+3.),major);
      vec3 radial=vec3(cos(a)*cos(tilt),sin(a)*cos(tilt),sin(tilt));
      vec3 tangent=vec3(-sin(a),cos(a),0.);
      vec3 across=cross(radial,tangent);
      float strength=mix(.057+.14*fract(i*.37+event*.723),.32+.126*fract(seed*.72),major);
      float width=.053+.55*strength;
      float wave=6.28318*j+sin(u*8.-time*.8+seed);
      float rise=smoothstep(.02,.57,age);
      float life=smoothstep(.01,.19,age)*(1.-smoothstep(.59,1.,age));
      vec3 p;
  `,r=Jo(t,n+`
      float arch=sin(3.14159*u);
      float flow=u*20.-age*36.+wave;
      float twist=wave+u*10.+age*4.;
      float span=(u-.5)*2.*width;
      float h=arch*(.034+strength*(.61+.52*j)*rise);
      h*=1.-.83*smoothstep(.61,1.,age);
      h+=.008*sin(flow)+arch*.026*sin(twist);
      float angle=span*(.74+.28*j)+.011*cos(j*86.)+arch*.04*sin(seed+age*6.);
      p=(.994+h)*(cos(angle)*radial+sin(angle)*tangent)
        +across*(.021*cos(j*49.)+.08*arch*sin(twist)+.017*sin(flow));
      float heat=pow(.5+.5*cos(flow+.9*sin(u*16.)),4.);
      emission=mix(vec3(1.,.075,.004),vec3(1.,.79,.25),heat);
      opacity=life*(.081+.19*j+.21*heat);
    `),s="attribute float tail;"+n+`
      float launch=.14+.34*j;
      float t=max(0.,(age-launch)*1.86-tail*.115);
      float speed=.72+.7*fract(j*71.+i*.312);
      float h=strength*max(0.,t*(speed*3.6-3.48*t));
      float sweep=(u-.5)*2.;
      float drift=.31*sin(seed)+.16*sweep+.09*sin(t*5.+seed);
      float x=width*(.29*sweep+.23*sin(j*57.))+h*(drift+.28*sweep*t);
      float y=width*.18*cos(j*41.)+h*(.15*sin(j*17.)+.15*sin(seed+t*6.));
      p=radial*(.987+h)+tangent*x+across*y;
      float heat=.5+.5*sin(seed+u*19.+j*38.+age*5.);
      emission=mix(vec3(1.,.055,.008),vec3(1.,.51,.095),heat*heat);
      opacity=life*smoothstep(.006,.046,h)*(.09+.33*heat)*(1.-smoothstep(.47,1.,t))*(1.-tail);
      gl_PointSize=clamp((3.+heat*6.)*length(modelMatrix[0].xyz)*2.8/
        max(1.,-(modelViewMatrix*vec4(p,1.)).z),1.,26.);
    `,o=Jo(t,s),a=Jo(t,s);a.fragmentShader=a.fragmentShader.replace("vec4(emission,opacity)","vec4(emission,opacity*.45*pow(max(0.,1.-length(gl_PointCoord*2.-1.)),2.))");const u=[],c=[],p=[],l=[],d=[],f=[];for(let g=0;g<28;g++){const _=g<6?37:16;for(let h=0;h<_;h++)for(let x=0;x<=42;x++){const v=u.length/3;x&&c.push(v-1,v),u.push(g,x/42,h/_)}const m=g<6?1700:230;for(let h=0;h<m;h++){const x=h*.618033989%1;if(p.push(g,x,h/m),h%5===0)for(let v=0;v<6;v++){const y=l.length;v&&f.push(y-1,y),d.push(g,x,h/m),l.push(v/5)}}}for(const[g,_]of[[u,r],[p,a],[d,o]]){const m=new we;m.setAttribute("position",new Yt(g,3)),_===r&&m.setIndex(c),_===a&&m.setAttribute("tail",new un(new Float32Array(p.length/3),1)),_===o&&(m.setIndex(f),m.setAttribute("tail",new Yt(l,1)));const h=_===a?new ll(m,_):new oo(m,_);h.frustumCulled=!1,e.add(h)}return e}function bc(i){const t={value:1};return i.traverse(e=>{const n=e.material;!n||!n.depthTest||(n.onBeforeCompile=r=>{r.uniforms.kmPerUnit=t,r.fragmentShader=`uniform float kmPerUnit;
`+r.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),t}const Yn=Be.smoothstep,sc=at(),ri=at(),As=new Se,Sh=new Wt;function fu(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const oc=new Map;function Lv(i,t){const e=i*13+t;if(oc.has(e))return oc.get(e);const n=new Tr(1,i),r=n.attributes.position,s=at(),o=fu(71+t),a=[];for(let p=0;p<12;p++)a.push([at().setFromSphericalCoords(1,Math.acos(2*o()-1),o()*6.283),.08+o()*.32]);const u=[];for(let p=0;p<r.count;p++){s.fromBufferAttribute(r,p);const{x:l,y:d,z:f}=s;let g=1+.097*Math.sin(4*l+3*f+t)*Math.cos(2*d-1)+.067*Math.sin(6*d-5*f);g+=.028*Math.sin(12*l+4*f)*Math.cos(7*d+t)+.014*Math.cos(24*f+13*l);for(const[m,h]of a){const x=s.distanceTo(m)/h;x<1.28&&(g+=h*(.07*(1-Yn(Math.abs(x-1),0,.29))-.24*(1-Yn(x,.26,1))))}const _=Math.max(.26,.76+(g-1)*1.82+.08*Math.sin(22*d+10*f));u.push(_,_,_),r.setXYZ(p,...s.multiplyScalar(g))}n.setAttribute("color",new Yt(u,3)),n.deleteAttribute("normal");const c=av(n,1e-4);return c.computeVertexNormals(),oc.set(e,c),c}function dd(i,t,e,n){const r=[],s=new nn({vertexColors:!0,roughness:e?.55:.94,metalness:e?.14:.04,bumpMap:n,bumpScale:e?.12:.18});for(const o of[3,10])for(let a=0;a<3;a++){const u=new Ji(Lv(o,a),s,o===3?t:56);u.frustumCulled=!1,u.instanceMatrix.setUsage(ro),i.add(u),r.push(u)}return{clear(){for(const o of r)o.count=0},draw(o,a,u,c,p,l,d){const f=r[o%3+(p>l*.026?3:0)];if(f.count>=f.instanceMatrix.count)return;const g=o*.75487766%1;As.position.set(a,u,c),As.quaternion.copy(d),As.scale.set(p*(.76+.36*g),p*(.55+.45*(o*.317%1)),p*.92),As.updateMatrix(),f.setMatrixAt(f.count,As.matrix),Sh.setHex(e?[13753314,9149356,16771788,12506079][o%4]:[11835261,9538438,7628385,13678237][o%4]),f.setColorAt(f.count++,Sh.multiplyScalar(.66+.38*g))},flush(){for(const o of r)(o.visible=o.count>0)&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}}}function pd(i){return new Hn().setFromEuler(new kn(i()*6,i()*6,i()*6))}function Uv(i,t,e,n){const r=fu(129),s=new Ge,o=[],a=[],u=[],c=dd(s,590,!0,n);for(let l=0;l<41e3;l++){const d=r()*6.283,f=1.18+r()*1.12;if(f>1.93&&f<2.01||Math.sin(f*122)>.83&&r()<.8)continue;const g=at(f*Math.cos(d),f*Math.sin(d),(r()+r()-1)*.055);o.push(...g),a.push(.94,.87,.75),l<19200&&u.push({p:g,size:.0014+.013*r()**6,q:pd(r)})}const p=e(s,o,a,2.7);return i.add(s),()=>{ri.copy(t.delta).multiplyScalar(-1/t.r).applyAxisAngle(sc.set(0,0,1),-.2).applyAxisAngle(sc.set(1,0,0),1.24);const l=Math.hypot(ri.x,ri.y),d=Math.hypot(ri.z,Math.max(0,1.18-l,l-2.3)),f=1-Yn(d,.035,.45);if(s.visible=f>0,i.material.uniforms.strength.value=1-f*.98,!!s.visible){p.material.opacity=.84*f,s.rotation.z=Jn.time*.006,ri.applyAxisAngle(sc.set(0,0,1),-s.rotation.z),c.clear();for(let g=0;g<u.length;g++){const{p:_,size:m,q:h}=u[g],x=_.distanceToSquared(ri);if(x>.48||x>m*m*42e3)continue;const v=Math.sqrt(x),y=f*(1-Yn(v,.36,.69))*Yn(v/m,1.05,2.6);y>.01&&c.draw(g,_.x,_.y,_.z,m*y,v,h)}c.flush()}}}const Ec=lu(2.1),md=lu(3.28);function Iv(i){const t=Math.hypot(i.x,i.z);return Math.hypot(i.y,Math.max(0,Ec-t,t-md))}function Nv(i,t,e){const n=fu(837),r=[],s=[],o=new Ge;i.add(o);for(let f=0;f<16200;f++){const g=6.283*n(),_=(Ec+n()*(md-Ec))/cn;r.push(Math.cos(g)*_,(n()+n()-1)*.103,Math.sin(g)*_),s.push(.83,.68,.53)}const a=t(o,r,s,2.85),u=bc(o),c=[];function p(f,g){const _=new Ge,m=[],h=dd(_,240,!1,e);for(let v=0;v<520;v++){const y=at(n()*2-1,n()*2-1,n()*2-1);m.push({p:y,q:pd(n),r:.002+.039*n()**5})}i.add(_);const x=Math.min(1e3,1060/f);_.scale.setScalar(f*x),bc(_).value=1/x,c[g]={group:_,field:h,seeds:m,radius:f}}const l=[18e5,9e4,4200,210,11],d=f=>f-2*Math.floor((f+1)*.5);return(f,g)=>{const _=lt.sun,m=_.d/cn;if(o.visible=m<32,!o.visible){for(const v of c)v&&(v.group.visible=!1);return}const h=1260/Math.max(3,m);o.scale.setScalar(h),o.position.copy(_.delta).multiplyScalar(h/cn),u.value=cn/h;const x=Iv(_.delta);a.material.opacity=(.14+.57*f+.66*(1-Yn(x,13e4,19e5)))*(1-Yn(m,17,32));for(let v=0;v<l.length;v++){const y=l[v],S=(1-Yn(x,1e5+y*.09,32e4+y*.47))*(1-Yn(g/y,.35,2.5))*(1-f);if(S<=0){c[v]&&(c[v].group.visible=!1);continue}c[v]||p(y,v);const{field:b,group:w,seeds:R}=c[v];w.visible=!0,ri.copy(_.delta).divideScalar(y),b.clear();for(let M=0;M<R.length;M++){const{p:E,r:P,q:U}=R[M],B=d(ri.x+E.x),X=d(ri.y+E.y),N=d(ri.z+E.z),z=B*B+X*X+N*N;if(z>1)continue;const Y=Math.sqrt(z),V=(1-Yn(Y,.63,1))*Yn(Y/P,1.2,3.6),J=v===l.length-1?1:.48;V>.02&&b.draw(M,B,X,N,P*V*S*J,Y,U)}b.flush()}}}const Fv=new iu,ac=new Map,Ov={"8k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},Tc=new Map;function bh(i){for(const t of i||[])Tc.get(t)?.()}function $n(i){if(!ac.has(i)){const t=Ov[i],e="./maps/"+i,n=t?new qe:Fv.load(e);if(t){let r=!1,s=!1;const o=c=>{n.image&&n.dispose(),n.image=c,n.needsUpdate=!0},a=()=>{if(r=!0,!s)return;Tc.delete(n);const c=new Image;c.fetchPriority="low",c.onload=()=>o(c),c.src=e};Tc.set(n,a);const u=new Image;u.fetchPriority="high",u.onload=()=>{o(u),s=!0,r&&a()},u.onerror=()=>{s=!0,a()},u.src="./maps/preview/"+t+".webp"}n.colorSpace=ln,n.wrapS=br,n.anisotropy=4,ac.set(i,n)}return ac.get(i)}const Nn=i=>$n("2k_"+i+".jpg"),Zs=new Di(1,112,72),fo=new Mn(2,2),Bn={transparent:!0,depthWrite:!1,blending:Hs},Js={value:0};function Xe(i,t,e){const n=new Oe(t,e);return i.add(n),n}const zv=`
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
}`;function bi(i,t,e={}){return new Vn({uniforms:{time:Js,...i},vertexShader:zv,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${t}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...e})}const gd=Rn(256,256,i=>{const t=i.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([e,n])=>t.addColorStop(e,"rgba(255,255,255,"+n+")")),i.fillStyle=t,i.fillRect(0,0,256,256)});function Xi(i,t,e,n=1){const r=new Kc(new sl({...Bn,map:gd,color:t,opacity:n}));return r.scale.setScalar(e),i.add(r),r}function vl(i=837){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function si(i,t,e,n){const r=new we;r.setAttribute("position",new Yt(t,3)),r.setAttribute("color",new Yt(e,3));const s=new ll(r,new al({...Bn,vertexColors:!0,map:gd,size:n,sizeAttenuation:!1}));return i.add(s),s}function Bv(i){i.background=new Wt(132368);const t=new Ge;i.add(t);const e=Xe(t,Zs,new Fe({map:Nn("stars_milky_way"),side:en,depthWrite:!1,color:11255803}));e.scale.setScalar(4900),e.rotation.set(.16,1.1,-.48),e.renderOrder=-100;const n=vl(),r=[],s=[];for(let o=0;o<17500;o++){r.push(...at().setFromSphericalCoords(4250,Math.acos(2*n()-1),n()*6.283));let a=.15+Math.pow(n(),6)*1.8;s.push(a*(.55+n()*.55),a*.85,a*(.65+n()*.8))}si(t,r,s,3.25),si(t,r.slice(0,651),s.slice(0,651),7);for(const[o,a,u,c,p,l,d]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const f=Xe(t,fo,bi({pic:{value:$n(o+".jpg")},opacity:{value:d}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,Bn));f.position.set(a,u,c).setLength(3e3),f.lookAt(0,0,0),f.scale.set(p*3e3,l*3e3,1),f.renderOrder=-4}return t.renderOrder=-100,t.traverse(o=>{o.material&&(o.material.transparent=!1,o.material.depthTest=!1,o.material.depthWrite=!1)}),t}const _d=`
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
`;function kv(i){const t=[];for(const o of gl){const a=lt[o].orbit,u=Math.hypot(a.offset.x,a.offset.z)/cn;for(let c=0;c<192;c++)for(const p of[c,c+1]){const l=p*Math.PI/96;t.push(u*Math.cos(l),a.offset.y/cn,u*Math.sin(l))}}const e=new we;e.setAttribute("position",new Yt(t,3));const n=new oo(e,new so({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));i.add(n);const r=new co(.991,1.01,128),s=new Oe(r,new Fe({side:ze,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return s.rotation.x=-Math.PI/2,i.add(s),s}function Vv(i,t,e){const{id:n}=t,r=n==="earth",s={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let o;n==="tris"?o=Nn("mercury"):n==="jupiter"?o=$n("jupiter-opal.jpg"):r?o=e?Nn("earth_daymap"):$n("8k_earth_daymap.jpg"):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(n)?o=$n(n+".webp"):o=Nn({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[n]||n);const a=bi({polarNight:{value:!1},nearby:{value:0},moon:{value:n==="moon"},tris:{value:n==="tris"},day:{value:o},night:{value:r?Nn("earth_nightmap"):null},clouds:{value:r?e?Nn("earth_clouds"):$n("clouds.webp"):null},tint:{value:new Wt(s[n]||16777215)},earth:{value:r},saturn:{value:n==="saturn"},jupiter:{value:n==="jupiter"}},`
    ${_d}
    uniform bool moon,tris; uniform float nearby;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${Av}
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
    }`);a.transparent=!1,a.depthTest=!0,a.depthWrite=!0,a.blending=ai,i.userData.maps=[o,a.uniforms.night.value,a.uniforms.clouds.value].filter(Boolean);const u=Xe(i,Zs,a);u.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[n]??.75,n==="jupiter"&&(u.rotation.x=-.205,u.scale.y=.935),n==="haumea"&&u.scale.set(1.38,.65,.84),r&&(u.rotation.x=1.03,Xe(i,Zs,bi({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...Bn,side:en})).scale.setScalar(1.021));let c;if(["saturn","uranus","haumea"].includes(n)){const g=n==="saturn",_=g?1.18:1.72,m=g?2.3:1.86,h=new co(_,m,240,1),x=h.attributes.position;for(let y=0;y<x.count;y++)h.attributes.uv.setXY(y,(Math.hypot(x.getX(y),x.getY(y))-_)/(m-_),.5);const v=Xe(i,h,bi({rings:{value:$n("2k_saturn_ring_alpha.png")},strength:{value:g?1:.42}},`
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
      }`,{transparent:!0,side:ze,depthWrite:!1}));v.rotation.x=-1.24,g&&(c=Uv(v,t,si,Nn("moon"))),i.rotation.z=n==="uranus"?1.33:.2}const p=n==="tris"?qv(i):null,l=r?Pv(u,Js):null,d=u.rotation.x,f=u.rotation.y;i.userData.tick=()=>{if(a.uniforms.nearby.value=1-Be.smoothstep(t.d/t.r,1.035,1.68),u.rotation.y=f+Jn.time*(n==="jupiter"?.022:r?.014:n==="moon"?.003:.011),u.rotation.x=d,l&&(l.visible=t.d/t.r<7,a.uniforms.polarNight.value=i.userData.focus?.[1]>.8),i.userData.focus){const[g,_]=i.userData.focus;u.rotation.set((_-.5)*Math.PI,(.25-g)*Math.PI*2,0)}c?.(),p?.(Js.value)}}function Hv(i,t){const e=t.id==="sun",n={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[t.id]||16741912;Xi(i,n,6.8,1);const r=Xi(i,16768940,19,.59),s=e?$n("sun-detail.jpg"):Nn("sun");e&&(s.wrapT=Gs,i.userData.maps=[s]);const o=Xe(i,Zs,bi({closeUp:{value:0},pic:{value:s},tint:{value:new Wt(n)},solar:{value:e}},`
    uniform sampler2D pic;
    ${_d}
    uniform float closeUp;uniform vec3 tint;
    uniform bool solar;
    // Irregular umbra and radially stretched penumbral fibrils. Filter the
    // thin strands when the whole penumbra occupies only a handful of pixels.
    float spot(vec2 q,float seed,float pixel){
      float a=atan(q.y,q.x);
      float r=length(q);
      if(r>1.5)return 1.;
      float edge=.083*sin(a*3.+seed)+.053*sin(7.*a+seed*.7)+.035*cos(a*13.-time*.16);
      float f=rockNoise(vec3(q*5.,seed+time*.064));
      float rays=rockNoise(vec3(normalize(q+vec2(.0001))*27.,r*3.-time*.38));
      float band=(r+edge+.24*(f-.5))*(1.+.14*q.y);
      float fibril=(rays-.5)*(1.-smoothstep(.035,.25,pixel));
      float pen=.28+.19*band+fibril*.46;
      float core=smoothstep(.37-pixel,.51+pixel,band+.08*fibril);
      float light=mix(.014+.044*f,pen,core);
      return mix(light,1.,smoothstep(.84-pixel,1.14+pixel,band+.35*fibril));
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
        float pixel=length(fwidth(uv));
        for(int k=0;k<11;k++){
          float i=float(k);
          float cycle=time*(.041+.025*fract(.37*i))+i*.287;
          float age=fract(cycle);
          float life=smoothstep(.015,.24,age)*(1.-smoothstep(.69,1.,age));
          float seed=i*5.+floor(cycle);
          vec2 center=vec2(fract(.15+i*.141+floor(cycle)*.381),.49+.131*sin(seed));
          if(k==0)center=vec2(.25+.014*sin(seed),.503+.009*cos(seed));
          vec2 d=uv-center;
          d.x=fract(d.x+.5)-.5;
          if(dot(d,d)<.009){
            float radius=(k==0?.018:.009+.015*fract(i*.339+.61))*(.58+.42*life);
            float a=.51*sin(seed);
            vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*(d*vec2(1.87,1.))/radius;
            float px=min(.26,pixel/radius);
            float cluster=spot(p,seed,px)*spot((p-vec2(1.57,.37))/.63,seed+3.,px);
            cluster*=spot((p+vec2(.64,.82))/.38,seed+1.,px)*spot((p-vec2(2.01,-.37))/.31,seed+2.,px);
            dark*=mix(1.,cluster,life);
            // Paired flare ribbons brighten rapidly, separate and then decay.
            float t=(age-.46)*18.;
            float burst=smoothstep(-.23,.02,t)*exp(-max(t,0.)*1.32);
            vec2 v=p-vec2(.81,.06);
            float curl=v.y+.34*sin(v.x*3.+seed)+.12*sin(v.x*7.-time)+.27*(medium-.4);
            float ribbons=abs(abs(curl)-(.24+.23*clamp(t,0.,2.)));
            float kern=exp(-abs(v.x)*1.67);
            blaze+=burst*(exp(-ribbons*11.)*kern*(5.+grains*12.)+
              exp(-length(v)*1.32)*3.9+exp(-.57*length(v))*.61);
          }
        }
        vec3 c=mix(vec3(.43,.023,.001),vec3(1.5,.54,.042),smoothstep(.06,.73,flux));
        c+=vec3(.98,.77,.35)*(activity*.88+smoothstep(.65,1.,flux));
        c*=dark*(.38+.62*pow(mu,.67));
        c+=vec3(1.,.57,.21)*blaze+vec3(.32,.62,1.)*max(0.,blaze-1.07);
        c+=vec3(1.,.49,.12)*pow(1.-mu,11.)*(.48+medium);
        gl_FragColor=vec4(c,1.);
      }
      #include <colorspace_fragment>
    }`));if(!e){i.userData.tick=c=>{o.rotation.y=c*.005,r.visible=t.d>38*t.r};return}const a=Xe(i,fo,bi({pic:{value:Nn("sun")}},`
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
    }`,Bn)),u=Dv(i,Js);i.userData.tick=c=>{const p=t.d<t.r*19*Sc(t);r.visible=!p,o.material.uniforms.closeUp.value=1-Be.smoothstep(t.d/t.r,1.05,1.7),o.rotation.y=.14*Math.sin(Jn.time*.026)+Jn.time*.004,a.lookAt(0,0,0),a.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-(t.r*Sc(t)/t.d)**2))),u.visible=p,u.rotation.y=o.rotation.y}}function Gv(i){const t=Xe(i,fo,bi({noise:{value:Nn("sun")},sky:{value:Nn("stars_milky_way")}},`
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
    }`,{transparent:!0}));t.scale.setScalar(5),i.userData.tick=()=>t.lookAt(0,0,0)}function Wv(i){const t=new Ge,e=at(),n={value:0},r=vl(97241),s=new Se;i.add(t);function o(){for(const[a,u]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const c={pic:{value:$n(a+".jpg")},eye:{value:e},fade:n,tilt:{value:a==="m31"}},p=new Vn({...Bn,side:en,uniforms:c,vertexShader:`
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
        }`}),l=new Ji(fo,p,128);l.frustumCulled=!1;for(let d=0;d<l.count;d++){const f=d<25?24:d<65?64:195,g=(d<25?.31:d<65?.117:.042)*(.5+r()*.75);s.position.set(r()*f,r()*f,r()*f),s.rotation.z=r()*6.28,s.scale.set(g,g*u*(.38+.62*r()),f),s.updateMatrix(),l.setMatrixAt(d,s.matrix),l.setColorAt(d,new Wt().setHSL(r()<.52?.55+.16*r():.04+.08*r(),.51,.74))}t.add(l)}}return a=>{const u=lt.sun,c=Math.log1p(u.d/2e9),p=Be.smoothstep(c,.012,1.8);t.visible=p>0,t.visible&&(t.children.length||o(),e.copy(u.delta).multiplyScalar(-c*1.85/u.d),n.value=p*(.55+.43*a))}}function Xv(i,t){const e=vl(369),n=[],r=[];if(t.id==="milky"){for(let f=0;f<54e3;f++){const g=e()**.84,_=f%4*Math.PI/2+(g-.52)*5.6+(e()+e()-1)*(.57+.22/g)+.085*Math.sin(48*g+f%4),m=(e()+e()-1)*(.046+.2*Math.exp(-12*g));n.push(g*Math.cos(_),g*Math.sin(_),m);const h=new Wt(g<.21?16768933:e()<.09?16742297:e()<.33?13626111:7970810);r.push(...h.multiplyScalar(.35+e()*.8))}si(i,n,r,3.3),si(i,n.slice(0,21e3),r.slice(0,21e3),17).material.opacity=.085,Xi(i,16766626,.79,1.45),Xi(i,16772520,.24,1.3);const c=Xi(i,16757061,.092,2);c.position.x=.52;const p=Xe(i,new ji(.026,.0024,6,36),new Fe({color:16760131}));p.position.x=.52;const l=Rn(512,88,f=>{f.fillStyle="#ffdc88",f.font="bold 54px system-ui",f.textAlign="center",f.fillText("太阳 · 猎户臂",256,64)}),d=new Kc(new sl({map:l,transparent:!0,depthWrite:!1}));i.add(d),d.scale.set(.42,.073,1),d.position.set(.52,.111,.05),i.rotation.x=-.79,i.userData.tick=()=>{const f=lt.sun.d/De,g=Be.smoothstep(Math.log10(1+f),1.1,4.63);c.visible=p.visible=g>.34,d.visible=g>.52&&!i.userData.quiet;for(const _ of i.children)_.isPoints&&(_.material.opacity=(_.material.size>5?.19:1.7)*g);for(const _ of i.children)_.isSprite&&_!==d&&_!==c&&(_.visible=g>.12)};return}const s=$n(t.id+".jpg"),o=Xe(i,fo,bi({mixPhoto:{value:1},pic:{value:s},andromeda:{value:t.id==="m31"}},`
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
    }`,{...Bn,side:ze})),a={m31:1,heic0506a:.694,heic0602a:.782,opo0328a:.56}[t.id];o.scale.set(1.32,1.32*a,1);const u=()=>{const c=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});c.canvas.width=c.canvas.height=256,c.drawImage(s.image,0,0,256,256);const p=c.getImageData(0,0,256,256).data;for(let h=0;h<196e3;h++){const x=e(),v=e(),y=4*((x*256|0)+(v*256|0)*256),S=Math.hypot(x-.5,v-.5);S>.47||e()<Math.max(0,(S-.3)*5.9)||t.id==="m31"&&Math.abs((x-.5)*.83-(v-.5)*.56)>.19||p[y+1]<e()*265+15||(n.push((x-.5)*2.64,(.5-v)*2.64*a,(e()+e()-1)*.14),r.push(p[y]/255,p[y+1]/255,p[y+2]/220))}const l=si(i,n,r,3.2),d=si(i,n.slice(0,18e3),r.slice(0,18e3),20),f=si(i,n.slice(0,4200),r.slice(0,4200),7),g=new Tr(1,0),_=new Ji(g,new Fe,Math.min(1350,n.length/3)),m=new Se;for(let h=0;h<_.count;h++)m.position.fromArray(n,h*3),m.scale.setScalar(24e-5+.001*e()**6),m.updateMatrix(),_.setMatrixAt(h,m.matrix),_.setColorAt(h,new Wt().fromArray(r,h*3).multiplyScalar(2));i.add(_),i.userData.tick=()=>{const h=1-Be.smoothstep(t.d/t.r,.82,2.21);o.material.uniforms.mixPhoto.value=1-h,o.visible=h<1,l.material.opacity=.68+h*1.7,d.material.opacity=.045+.23*h,d.material.size=18+65*h,f.material.opacity=h*1.65,_.visible=h>.24}};s.image?u():s.onUpdate=()=>{s.onUpdate=null,u()}}function qv(i){const t={value:0},e={value:0},n=Xe(i,Zs,bi({amount:t,exterior:e},`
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
    }`,{...Bn,side:ze}));return n.material.forceSinglePass=!0,n.scale.setScalar(1.083),r=>{const s=lt.tri.obj?.userData.start;n.visible=s!=null&&r>s+1.1,e.value=Be.smoothstep(lt.tris.d/lt.tris.r,1.1,1.7),n.visible&&(t.value=Math.min(1,(r-s-1.1)/5.6))}}function Yv(i){const t=vl(417),e=Xi(i,2581724,3,.46);e.position.z=-.9;const n=new Ji(new pn(.04,.115,1,5),new nn({color:2373208,metalness:.5}),320),r=new Se,s=[],o=[];for(let S=0;S<320;S++){const b=(t()-.5)*9,w=-.85-t()*4,R=.24+t()**2*1.1;r.position.set(b,R*.5-.69,w),r.scale.set(.47,R,.47),r.updateMatrix(),n.setMatrixAt(S,r.matrix);for(let M=0;M<6;M++)s.push(b,R-.67-M*.031,w+.024),o.push(.05,.72,.98)}i.add(n),si(i,s,o,4);const a=new nn({color:1848393,metalness:.56,roughness:.31}),u=new Fe({color:4517604}),c=new Fe({color:16759654}),p=Xe(i,new pn(1.51,1.68,.14,48),a);p.position.y=-.53;const l=[];for(let S=0;S<3;S++){const b=dv([6291444,16757856,12295679][S],S);b.position.set((S-1)*.79,-.46,S===1?-.68:.36),b.scale.setScalar(S===1?1.92:1.82),i.add(b),l.push(b)}for(let S=0;S<9;S++){const b=Xe(i,new ji(.22+.144*S,.003,5,88),S%4?u:c);b.rotation.x=1.571,b.position.y=-.454}const d=Xe(i,new pn(.213,.34,.21,12),a);d.position.y=-.36;const f=Xe(i,new pn(.018,.107,.51,32,1,!0),new Fe({...Bn,color:3604479,opacity:.19}));f.position.y=.003;const g=new Ge;i.add(g),g.position.set(0,.19,.26);for(let S=0;S<4;S++){const b=Xe(g,new ji(.19+S*.035,.004,6,72),S%2?u:c);b.rotation.set(S*1.18,.8+S*.66,0),Xe(b,new Di(.018,10,8),c).position.x=.19+S*.035}const _=Xe(i,new Tr(.081,2),c);_.position.copy(g.position),Xi(_,16748604,.85,1.5);const m=Xe(_,new Tr(.133,1),new Fe({...Bn,color:5700844,wireframe:!0})),h=[],x=[];for(let S=0;S<64;S++){const b=S*2.4;for(let w=0;w<32;w++)for(const R of[w,w+1]){const M=R/32,E=.018+M*M*(1.4+Math.sin(b)*.84);h.push(E*Math.cos(b+M*2),M*4.6,E*Math.sin(b+M*2)),x.push(.31+M*.29,.81,1)}}const v=new we;v.setAttribute("position",new Yt(h,3)),v.setAttribute("color",new Yt(x,3));const y=new oo(v,new so({...Bn,vertexColors:!0}));i.add(y),y.position.set(0,.19,.26),i.userData.tick=S=>{const b=S-(i.userData.start??1/0),w=Be.smoothstep(b,0,2.2);l.forEach((R,M)=>{R.rotation.y=(1-M)*.74+.11*Math.sin(S*.91+M),R.userData.animate(S,w)}),g.rotation.set(S*.51,S*.62,S*.19),g.scale.setScalar(1+Math.sin(w*Math.PI)*.69-w*.77),_.rotation.y=S*.5,m.rotation.x=S,_.position.y=.19+2*w*w,_.scale.setScalar(1-w*.975),y.visible=w>0,y.scale.setScalar(.02+.98*w),y.rotation.y=S*.42,y.material.opacity=(.16+.7*Math.sin(w*Math.PI))*w}}function jv(i,t,e,n=i){const r=Bv(i),s=Wv(i),o=new Wa(16773852,3.45);o.position.set(-4,6,4);const a=new Wa(8960767,2);a.position.set(3,-4,-1),i.add(new su(13492223,6257579,1.17),o,a,t);const u=hv(),c=at();n.add(u);const p=cv();t.add(p),p.scale.setScalar(.39);const l=[-1,1].map(N=>{const z=Xi(p,4574975,.5,1);return z.position.set(N*.3,-.34,.26),z}),d=new we,f=new Float32Array(1080);d.setAttribute("position",new un(f,3).setUsage(ro));const g=new oo(d,new so({...Bn,color:10079999,opacity:.4}));g.frustumCulled=!1,i.add(g);const _=at(0,0,-1),m=new Ge;i.add(m);const h=kv(m),x=h.clone();i.add(x);let v=0;const y=at(),S=at(),b=Nv(i,si,Nn("moon"));function w(N){const z=new Ge;if(N.id==="station"){const Y=lv();let V;z.add(Y),z.userData.tick=()=>{Y.visible=!t.userData.cabin,!Y.visible&&!V&&(V=fv(),z.add(V)),V&&(V.visible=!Y.visible)}}else N.id==="voyager"?z.add(uv($n("record.jpg"))):N.id==="tri"?Yv(z):N.id==="hole"?Gv(z):N.id==="belt"?z.name="Main belt waypoint":N.section===4?Xv(z,N):N.kind==="恒星"?Hv(z,N):Vv(z,N,e);N.section<3&&(z.userData.kmPerUnit=bc(z)),N.obj=z,i.add(z)}const R=new Map;let M=!1;function E(N,z){let{d:Y,r:V,id:J}=N;const ht=v>0&&(gl.includes(J)||J==="moon"||J==="sun"),wt=!(v>.02&&!ht&&N.section<3)&&!(J==="milky"&&lt.sun.d<De*12)&&(ht||(V/Y>.0012||N.kind==="恒星"&&V/Y>14e-5)&&!(J==="milky"&&Y<V*.06));if(N.section===4&&J!=="hole"&&V/Y<.074||!wt){N.obj&&(N.obj.visible=!1);return}N.obj||w(N);const Rt=N.obj;if(Rt.visible=!0,V/Y>.06&&bh(Rt.userData.maps),Rt.userData.maps)for(const qt of Rt.userData.maps)R.set(qt,z);const Xt=Math.min(1e3,(1250+14*Math.log1p(Y))/Math.max(Y,V));Rt.position.copy(N.delta).multiplyScalar(Xt);const se=N.section<3?Sc(N):1;if(Rt.scale.setScalar(Xt*(J==="station"||J==="voyager"?.001:V*se)),J==="moon"&&x.visible&&Rt.scale.multiplyScalar(1.7),ht){const qt={sun:.21,jupiter:.16,saturn:.105,earth:.076,moon:.03,venus:.074,mercury:.047,mars:.059,neptune:.109,uranus:.111}[J];Rt.scale.lerp(y.setScalar(qt*m.scale.x),v),Rt.position.lerp(S.copy(N.delta).multiplyScalar(m.scale.x/cn),v),J==="moon"&&(S.subVectors(N.p,lt.earth.p),S.y=0,Rt.position.addScaledVector(S.normalize(),.177*m.scale.x*v))}Rt.userData.kmPerUnit&&(Rt.userData.kmPerUnit.value=Y/Math.max(1e-9,Rt.position.length()),N.angularRadius=Rt.scale.x*(J==="station"?V*1e3:1)/Rt.position.length()),Rt.userData.quiet=M,Rt.userData.tick?.(z)}let P=0,U;function B(N,z){U&&(U.userData.focus=null),N.obj||w(N),U=N.obj,U.userData.focus={typhoon:[.903,.605],aurora:[.865,.879],storm:[.647,.373]}[z],bh(N.obj.userData.maps)}function X(N,z,Y){u.visible=!t.userData.hideBody&&!N.menu&&(N.active||!t.userData.suit),u.visible&&u.userData.pose(N.active?N.head:t.position,N.active?N.look:t.getWorldDirection(c),N.active?z:null,Y)}return{draw:E,prepare:B,pose:X,update(N,z,Y,V,J,ht,wt,Rt=0){if(M=z.active&&z.source==="controller",X(z,Y,J),g.visible=ht>.012,g.visible){P=(P+V*(.14+ht*1.46))%1,g.quaternion.setFromUnitVectors(_,wt),g.material.opacity=ht*(z.active?.37:.68);for(let st=0;st<180;st++){const Ut=st*2.4,Pt=(st*.61803+P)%1,ne=1.4+st*.3781%1*4.5;for(let Re=0;Re<2;Re++){const D=st*6+Re*3;f[D]=Math.cos(Ut)*ne,f[D+1]=Math.sin(Ut)*ne,f[D+2]=Pt*19-15+Re*(.04+ht*1.85)}}d.attributes.position.needsUpdate=!0}for(const[st,Ut]of R)N-Ut>(e?4:12)&&(st.dispose(),R.delete(st));Js.value=N;const Xt=lt.sun.d/cn;s(ht),r.visible=!0;const se=lt.sun.d>De*9e4;if(r.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*Be.smoothstep(lt.sun.d/De,1e3,38e3)),r.userData.far!==se){r.userData.far=se,r.children[0].visible=!se;for(const st of r.children.slice(1))st.isPoints?st.material.opacity=se?.32:1:st.visible=!se}v=Be.smoothstep(Math.abs(lt.sun.delta.y)/cn,.32,2.9)*(1-Be.smoothstep(Xt,16,38));const qt=lt.earth,W=lt.moon.orbit.offset;if(x.visible=qt.d>48e3&&qt.d<42e4&&Math.abs(qt.delta.y)>29e3,x.visible){const st=(1250+14*Math.log1p(qt.d))/qt.d;x.position.copy(qt.delta),x.position.y+=W.y,x.position.multiplyScalar(st),x.scale.setScalar(Math.hypot(W.x,W.z)*st)}b(v,Rt),m.visible=v>.01,m.visible&&(m.scale.setScalar(1260/Math.max(Xt,3)),h.position.subVectors(lt.earth.p,lt.sun.p).divideScalar(cn),h.position.y+=lt.moon.orbit.offset.y/cn,h.scale.setScalar(.186),m.position.copy(lt.sun.delta).multiplyScalar(m.scale.x/cn));const Z=Math.min(1,t.aspect/1.26);p.position.set(-1.42*t.aspect,-.85+.026*Math.sin(N*1.4),-3.6),p.scale.setScalar(.39*Z),p.rotation.set(-.35-J*.44,.6,-.32+.045*Math.sin(N*.97)),p.visible=!z.active&&t.userData.suit&&!t.userData.cabin&&!J,l.forEach(st=>{st.scale.set(.38,.52+J*.82,1),st.material.opacity=.72+J*.95})}}}const $v=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((i,t)=>(t?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(e=>i+"-"+e));function Kv(){const i=new Ge,t=new Di(1,10,8),e=new nn({roughness:.68}),n=[0,1].map(()=>{const f=new Ji(t,e,32);return f.frustumCulled=!1,f.instanceMatrix.setUsage(ro),i.add(f),f}),r=new Wt,s=new Se,o=new L(0,1,0),a=new L,u=a.clone(),c=a.clone(),p=a.clone(),l=a.clone();function d(f,g,_,m){for(const x of n)x.visible=!1;for(const x of m||_){let b=function(w,R,M,E){s.scale.set(R,M,E),s.updateMatrix(),y.setMatrixAt(S,s.matrix),y.setColorAt(S++,r.setHex(w))};var h=b;const v=m?x.s:x;if(!m&&!v.hand)continue;const y=n[v.handedness==="left"?0:1];let S=0;if(v.hand){const w=E=>{const P=v.hand.get(E);return P&&f.getJointPose(P,g)?.transform.position},R=w("wrist"),M=w("middle-finger-phalanx-proximal");if(!R||!M)continue;p.copy(R),l.subVectors(M,p).normalize();for(const E of $v){a.copy(p);for(let P=0;P<E.length;P++){const U=w(E[P]);if(!U)break;u.copy(U);const B=P<2?.019:.0115;s.position.lerpVectors(a,u,.5),s.quaternion.setFromUnitVectors(o,c.subVectors(u,a).normalize()),b(P===E.length-1?6385798:14936559,B,a.distanceTo(u)*.5+.009,B),a.copy(u)}}}else{const w=v.gripSpace&&f.getPose(v.gripSpace,g)?.transform;if(!w)continue;s.position.copy(w.position),s.quaternion.copy(w.orientation),b(14476780,.05,.065,.052),l.set(0,.6,-.8).applyQuaternion(s.quaternion),p.copy(s.position).addScaledVector(l,-.053)}s.quaternion.setFromUnitVectors(o,l),s.position.copy(p).addScaledVector(l,-.065),b(15265268,.058,.105,.058),s.position.copy(p),b(3820381,.055,.026,.055),s.position.addScaledVector(l,-.024),b(13184033,.058,.015,.058),y.userData.wrist||(y.userData.wrist=new L),y.userData.wrist.copy(p),y.count=S,y.visible=!0,y.instanceMatrix.needsUpdate=y.instanceColor.needsUpdate=!0}}return{group:i,draw:d}}const Wo=new L,jr=new L,lc=new Hn;function Zv(i,t,e,n=0){if(lc.copy(i.quaternion).invert(),jr.subVectors(t,i.position).applyQuaternion(lc),Wo.copy(e).applyQuaternion(lc),Wo.z>=-.001||jr.z<=0)return 1/0;const r=-jr.z/Wo.z;return jr.addScaledVector(Wo,r),Math.abs(jr.x)<=i.scale.x/2+n&&Math.abs(jr.y)<=i.scale.y/2+n?r:1/0}function wc(i){return i.targetRayMode==="tracked-pointer"&&!i.hand&&(i.gamepad||i.gripSpace)&&!i.profiles?.some(t=>t.includes("hand-select")||t.includes("hand-track"))}function Jv(){const i=new Map;let t=null;function e(){i.clear(),t=null}function n(r,s,o,a,u=null,c=null){const p=[];for(const f of i.keys())a.includes(f)||i.delete(f);for(const f of a){if(!wc(f))continue;const g=s.getPose(f.targetRaySpace,o)?.transform;if(!g){i.delete(f);continue}const _=f.gripSpace&&s.getPose(f.gripSpace,o)?.transform||g,{position:m,orientation:h}=_;let x=i.get(f);x||(x={p:m,q:h,last:-1/0},i.set(f,x));const v=Math.hypot(m.x-x.p.x,m.y-x.p.y,m.z-x.p.z),y=Math.abs(h.x*x.q.x+h.y*x.q.y+h.z*x.q.z+h.w*x.q.w),S=c&&m.y>c.y-.49&&Math.hypot(m.x-c.x,m.z-c.z)>.12,b=r-x.last<2800||f===t&&S,w=b?v>.008||y<.9998:v>.035||y<.996,R=f.gamepad?.buttons||[],M=f.gamepad?.axes||[],E=f===u||R.some(U=>U.pressed||U.value>.15),P=E||R.some(U=>U.touched)||M.some(U=>Math.abs(U)>.18);if((w||P)&&(x.last=r,x.p=m,x.q=h),b||w||P){const U=R[0]?.pressed||f===u?5:R[5]?.pressed?4:f===t?3:E?2:1;p.push({s:f,ray:g,buttons:R,axes:M,priority:U})}}let l=null;for(const f of p)(!l||f.priority>l.priority||f.priority===l.priority&&f.s===t)&&(l=f);const d=t!==(l?.s??null);return t=l?.s??null,{pointer:l,active:p,changed:d}}return{sample:n,reset:e}}const Qv=1e3,tx=.73,ex=.075,nx=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],ix=i=>i&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&Number.isFinite(i.z);function rx(i,t,e){if(!t.hand||t.handedness!=="left"&&t.handedness!=="right")return null;let n;try{n=nx.map(R=>{const M=t.hand.get(R);return M?i.getJointPose?.(M,e)?.transform.position:null})}catch{return null}if(!n.every(ix))return null;const[r,s,o,a,u,c]=n,p=o.x-a.x,l=o.y-a.y,d=o.z-a.z,f=s.x-r.x,g=s.y-r.y,_=s.z-r.z,m=Math.hypot(p,l,d),h=Math.hypot(f,g,_);if(m<.025||m>.16||h<.025||h>.19)return null;const x=l*_-d*g,v=d*f-p*_,y=p*g-l*f,S=Math.hypot(x,v,y);if(S<m*h*.45)return null;const b=v/S*(t.handedness==="left"?-1:1),w=(R,M)=>{const E=R.x-M.x,P=R.y-M.y,U=R.z-M.z;return(E*f+P*g+U*_)/h>=h*.37};return{normalY:b,openFingers:w(u,s)&&w(c,o),point:{x:(r.x+s.x)/2,y:(r.y+s.y)/2,z:(r.z+s.z)/2}}}function sx(){let i=null,t=null,e=0,n=null;const r=()=>{i=null,t=null,n=null,e=0};function s(o,a,u,c,p){let l=null,d=null,f=!1;const g=p.position,_=p.matrix,m=-(_?.[8]??0),h=-(_?.[10]??1),x=Math.hypot(m,h);for(const y of c){const S=rx(a,y,u);if(!S)continue;f=!0;const{point:b,normalY:w,openFingers:R}=S,M=b.x-g.x,E=b.z-g.z,P=b.y-g.y,U=x<.2||(M*m+E*h)/x>.1,B=R&&w>=tx&&P>=-.67&&P<=.24&&U&&Math.hypot(M,E)<1.05;y.handedness===n&&!B&&(n=null),!(y.handedness===n||!B)&&(!l||y===i)&&(l=y,d=b)}if(!l)return i=null,t=null,{tracked:f,progress:0,anchor:null,open:!1};(i!==l||!t||o<e||Math.hypot(d.x-t.x,d.y-t.y,d.z-t.z)>ex)&&(i=l,t=d,e=o);const v=Math.max(0,Math.min(1,(o-e)/Qv));return v===1?(n=l.handedness,i=null,t=null,{tracked:f,progress:v,anchor:d,open:!0}):{tracked:f,progress:v,anchor:d,open:!1}}return{reset:r,sample:s}}function Eh(){let i=null,t=0,e=!1;return(n,r,s=!1)=>{(i!==n||r<t)&&(i=n,t=r,e=!1);const o=i==null?0:Math.min(1,(r-t)/1e3),a=i!=null&&!e&&(s||o===1);return a&&(e=!0),{progress:o,fire:a}}}function cc(i,t){return Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z)}function ox(i,t,e,n){const r=d=>{const f=t.hand.get(d);return f&&i.getJointPose(f,e)?.transform.position},s=r("thumb-tip"),o=r("index-finger-tip"),a=r("index-finger-metacarpal"),u=r("pinky-finger-metacarpal"),c=r("wrist"),p=r("middle-finger-phalanx-proximal"),l=c&&p?cc(c,p):a&&u?cc(a,u):0;return!!(s&&o&&l>.025&&cc(s,o)/l<(n?.46:.28))}const ax=/^zh/i.test(navigator.language),ei=i=>i.split("|")[ax?0:1]||i.split("|")[0],Rs=Math.PI*2,Th=i=>Math.abs(i)>.18?i:0;function lx(i,t,e,n,r){const[s,o,a]=r.colors,u=new i.Group,c=new i.PerspectiveCamera(60,1,.045,n.far);c.layers.mask=n.layers.mask,u.add(c),r.gloves&&u.add(r.gloves.group),u.renderOrder=1e4;const p=()=>new i.Vector3,l=p(),d=p(),f=p(),g=p(),_=p();let m;const h=new i.Quaternion,x=new i.Vector3(0,1,0),v=sx(),y=Eh(),S=Eh(),b=new Map,w=Jv();let R=null;const M={head:p(),look:p(),orientation:new i.Quaternion,rayOrigin:p(),rayDirection:p(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,begin:xe,draw:ue};M.openMenu=()=>{m&&kt(m)};let E,P=!1,U=0,B=!0,X=!1,N=!1,z=!1,Y=!1,V=!1,J=-1,ht=-1/0,wt,Rt,Xt,se=null,qt;const W=document.createElement("button");W.type="button",W.className="pico-enter";const Z=ei("进入全空间|Enter VR");W.textContent=Z,W.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${o};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${a};background:${s};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`,W.title=ei("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),W.setAttribute("aria-label",Z+" · "+W.title),W.onpointerdown=mt=>mt.stopPropagation(),W.onclick=async mt=>{if(mt.stopPropagation(),P||E)return;P=!0,W.textContent=ei("连接中…|Connecting…");let gt;try{if(gt=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:t.backend?.isWebGPUBackend?["webgpu"]:[]}),E=gt,E.supportedFrameRates?.includes(90)&&E.updateTargetFrameRate?.(90).catch(()=>{}),wt=t.xr.enabled,Rt=t.autoClear,E.addEventListener("end",Pt,{once:!0}),E.addEventListener("visibilitychange",Ut),E.addEventListener("selectstart",ne),t.xr.enabled=!0,t.xr.setReferenceSpaceType("local"),t.xr.setFramebufferScaleFactor(r.resolution??.72),await t.xr.setSession(E),t.xr.setFoveation?.(.65),E!==gt)return;Xt=t.xr.getReferenceSpace(),Xt.addEventListener?.("reset",Ut),B=!0,M.turn=0,U=0,e.add(u),M.active=!0,W.style.display="none",r.enter?.()}catch(Ft){console.warn("PICO XR",Ft),gt&&await gt.end().catch(()=>{}),W.style.display="block",W.textContent=ei("重试全空间|Retry VR")}finally{P=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(mt=>{mt&&document.body.append(W)}).catch(()=>{});function st(){b.clear(),M.x=M.y=M.drive=M.steer=M.thrust=0,M.action=M.pressed=M.grip=!1,N=!0,M.primaryHeld=X=Y=V=z=!1,se=null,y(null,0),S(null,0),v.reset()}function Ut(){w.reset(),R=null,st(),B=!0,M.menu=!1,M.source="head",r.release?.()}function Pt(){E.removeEventListener("visibilitychange",Ut),E.removeEventListener("selectstart",ne),Xt?.removeEventListener?.("reset",Ut),Xt=E=null,M.active=!1,Ut(),u.removeFromParent(),t.xr.enabled=wt,t.autoClear=Rt,W.textContent=Z,W.style.display="block",r.leave?.()}function ne(mt){const gt=mt.inputSource;if(!(!M.active||!Xt||E.visibilityState!=="visible")){if(wc(gt)){R=gt;return}gt.hand||M.source==="controller"||(se=mt.frame.getPose(gt.targetRaySpace,Xt)?.transform,z=!0)}}function Re(mt,gt,Ft){const rt=new i.Mesh(mt,new i.MeshBasicMaterial({color:gt,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:i.DoubleSide}));return rt.frustumCulled=!1,rt.renderOrder=1e4+Ft,u.add(rt),rt}function D(mt,gt,Ft,rt,$t){const Ee=document.createElement("canvas");Ee.width=mt,Ee.height=gt;const ti=Re(new i.PlaneGeometry(Ft,rt),16777215,$t),$e=new i.CanvasTexture(Ee);return $e.colorSpace=i.SRGBColorSpace,$e.generateMipmaps=!1,$e.minFilter=i.LinearFilter,ti.material.map=$e,{m:ti,c:Ee.getContext("2d"),map:$e}}function ge(mt,gt,Ft,rt,$t){mt.add(gt),gt.position.set(Ft,rt,$t)}const It=new i.Group,Nt=new i.Group;u.add(It,Nt),It.renderOrder=Nt.renderOrder=1e4;const Tt=Re(new i.CylinderGeometry(.085,.097,.04,r.sides??8),s,1);Tt.rotation.x=Math.PI/2,ge(It,Tt,0,0,0);const be=Re(new i.TorusGeometry(.083,.004,6,48),o,2);ge(It,be,0,0,.024);const Et=D(256,256,.145,.145,3);ge(It,Et.m,0,0,.027);const Ht=!!r.atlas,ce=Ht?912:640,he=Ht?560:0,C=1152+he,T=C*1.08/1152,k=ce*1.08/1152,j=D(C,ce,T,k,1);ge(Nt,j.m,0,0,0);const K=D(192,192,.058,.058,9),q=new i.Line(new i.BufferGeometry().setFromPoints([p(),p()]),new i.LineBasicMaterial({color:o,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));q.frustumCulled=!1,q.renderOrder=10008,u.add(q);const At=p(),it=p();M.placeCursor=mt=>{if(K.m.position.copy(At).addScaledVector(it,mt),K.m.scale.setScalar(Math.max(.55,mt*.53)),q.visible){const gt=q.geometry.attributes.position;gt.setXYZ(0,...At),gt.setXYZ(1,...K.m.position),gt.needsUpdate=!0}};const St=D(192,192,.14,.14,10),bt=D(192,192,.068,.068,8);It.visible=Nt.visible=K.m.visible=St.m.visible=bt.m.visible=!1;function nt(mt,gt){const Ft=mt.c;Ft.translate(gt/2,gt/2),Ft.scale(gt/100,gt/100),Ft.lineJoin=Ft.lineCap="round",Ft.lineWidth=4,Ft.strokeStyle=a,Ft.shadowColor=o,Ft.shadowBlur=14,Ft.stroke(new Path2D(r.icon)),mt.map.needsUpdate=!0}nt(Et,256),nt(bt,192);function pt(mt,gt){const Ft=Math.round(gt*60);if(mt.last===Ft)return;mt.last=Ft;const rt=mt.c;rt.clearRect(0,0,192,192),rt.beginPath(),rt.arc(96,96,76,0,Rs),rt.strokeStyle=s,rt.lineWidth=18,rt.stroke(),rt.strokeStyle=a,rt.lineWidth=5,rt.stroke(),rt.beginPath(),rt.arc(96,96,76,-Math.PI/2,Rs*gt-Math.PI/2),rt.strokeStyle=o,rt.lineWidth=14,rt.stroke(),mt===K&&(rt.beginPath(),rt.arc(96,96,14,0,Rs),rt.fillStyle=a,rt.fill(),rt.strokeStyle=s,rt.lineWidth=5,rt.stroke()),mt.map.needsUpdate=!0}const zt=Ht?9:3,ut=[...r.actions,...Array(zt-3).fill(["",()=>{}]),["回正|Recenter",()=>{M.turn=0,B=!0,Mt()}],["收起|Close",Mt],["退出全空间|Exit VR",()=>E?.end()]].map(([mt,gt],Ft)=>({text:ei(mt),run:gt,x:he+36+Ft%3*364,y:Ht?[106,246,520,660][Math.floor(Ft/3)]:Ft<3?116:372,w:352,h:Ht?122:136}));let jt="";function I(mt){const gt=r.page?.();if(gt)for(const[fe,[Te,Ke]]of gt.actions.entries())ut[fe].text=Te,ut[fe].run=Ke;const Ft=mt+M.source+(gt?.object?.id??"")+(gt?.range??"")+(gt?.title??"")+(gt?.hint??"")+ut.map(fe=>fe.text).join();if(jt===Ft)return;jt=Ft;const rt=j.c;rt.clearRect(0,0,C,ce);function $t(fe,Te,Ke,We,Sn,mn,hi){rt.beginPath(),rt.roundRect(fe,Te,Ke,We,Sn),rt.fillStyle=mn,rt.fill(),rt.lineWidth=4,rt.strokeStyle=hi,rt.stroke()}function Ee(fe,Te,Ke,We,Sn,mn){rt.fillStyle=Sn,rt.font="600 "+We+"px system-ui,sans-serif",rt.textAlign="center",rt.textBaseline="middle",rt.fillText(fe,Te,Ke,mn)}if($t(6,6,C-12,ce-12,r.sides===4?12:58,s,o),Ee(gt?.title||ei(r.title),he+576,61,46,a,1e3),Ht){$t(28,28,525,ce-56,34,"#102d40","#245062");const fe=gt.object;Ee(gt.article?"目标档案":"当前位置",290,87,32,o,438);const Te=gt.color,Ke=rt.createRadialGradient(256,173,7,293,224,109);Ke.addColorStop(0,"#ffffff"),Ke.addColorStop(.33,Te),Ke.addColorStop(1,"#061522"),rt.fillStyle=Ke,rt.beginPath(),rt.arc(290,219,90,0,Rs),rt.fill(),rt.strokeStyle=o,rt.lineWidth=3,rt.beginPath(),rt.ellipse(290,219,163,47,-.34,0,Rs),rt.stroke(),Ee(fe.name,290,366,55,a,468),Ee(fe.kind+"   ·   "+gt.range,290,429,32,o,466),rt.textAlign="left",rt.textBaseline="middle",rt.fillStyle=a,rt.font="34px system-ui,sans-serif";let We="",Sn=508;for(const mn of fe.info)rt.measureText(We+mn).width>446&&(rt.fillText(We,70,Sn),We="",Sn+=49),We+=mn;rt.fillText(We,70,Sn),Ee(M.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   右捏推进",290,828,30,o,452)}for(const[fe,Te]of ut.entries())Te.text&&($t(Te.x,Te.y,Te.w,Te.h,r.sides===4?8:36,fe===mt?o:s,fe===mt?a:o),Ee(Te.text,Te.x+Te.w/2,Te.y+Te.h/2,41,fe===mt?s:a,320));const ti={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[M.source];Ee(ei(ti)+"  ·  "+ei(M.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),he+543,ce/2,33,o,300),Ee(ei("移出 1 秒收起|Aim away 1 s to hide"),he+901,ce/2,29,o,358);const $e=gt?.hint||ei(M.source==="controller"&&r.controllerHint||r.hint);if(gt?.article)Ee("选择「飞往目标」启航   ·   从星图选择其他目的地",he+576,ce-72,31,o,1030);else if($e.length<=34)Ee($e,he+576,ce-72,31,a,1050);else{const fe=Math.ceil($e.length/2);Ee($e.slice(0,fe),he+576,ce-92,29,a,1050),Ee($e.slice(fe),he+576,ce-52,29,a,1050)}j.map.needsUpdate=!0}const et=new i.Quaternion,ot=p(),xt=p();function tt(mt,gt){if(et.copy(mt.quaternion).invert(),ot.copy(gt.position).sub(mt.position).applyQuaternion(et),xt.set(0,0,-1).applyQuaternion(gt.orientation).applyQuaternion(et),xt.z>=-.001||ot.z<=0)return-2;if(f.copy(ot).addScaledVector(xt,-ot.z/xt.z),mt===It)return f.lengthSq()<.0225?6:-2;const Ft=(f.x/T+.5)*C,rt=(.5-f.y/k)*ce;return Ft<0||rt<0||Ft>C||rt>ce?-2:ut.findIndex($t=>$t.text&&Ft>=$t.x&&Ft<=$t.x+$t.w&&rt>=$t.y&&rt<=$t.y+$t.h)}function $(mt,gt,Ft,rt,$t){mt.quaternion.copy(gt.orientation),mt.position.set(Ft,rt,$t).applyQuaternion(mt.quaternion).add(l)}function Mt(){M.menu=!1,N=!0,y(null,0),S(null,0),J=-1}function kt(mt){Mt(),M.menu=!0,r.menuOpen?.(),$(Nt,mt,0,0,-1.25),r.release?.()}function xe(mt,gt=t.xr.getFrame()){if(!M.active||!gt||!Xt)return!1;const Ft=gt.getViewerPose(Xt)?.transform;if(!Ft||E.visibilityState!=="visible")return Ut(),!1;l.copy(Ft.position),m=Ft,M.dt=U?Math.min(.05,Math.max(0,(mt-U)/1e3)):0,(mt-U>550||U>mt)&&(st(),r.release?.()),U=mt,B&&(g.copy(l),$(It,Ft,.87,-.56,-1.26),It.quaternion.setFromUnitVectors(d.set(0,0,1),f.subVectors(l,It.position).normalize()),B=!1);const rt=Array.from(E.inputSources),{pointer:$t,active:Ee,changed:ti}=w.sample(mt,gt,Xt,rt,R,l);r.gloves?.draw(gt,Xt,rt,$t?Ee:null);const $e=!!$t&&R===$t.s;R=null,ti&&(st(),N=!$t,r.release?.());let fe={},Te,Ke=!1,We=!1,Sn=!1,mn=!1,hi=!1,hs=!1,fs=0,ds=0,A=0;const F=M.menu?Nt:It;if($t){mn=!!$t.buttons[0]?.pressed||$e,hi=!!$t.buttons[5]?.pressed;const ie=rt.some(Ct=>wc(Ct)&&Ct.handedness==="left");for(const{s:Ct,buttons:Ae,axes:oe}of Ee)if(Sn||=!!Ae[4]?.pressed,hs||=!!Ae[1]?.pressed,oe.length>=2){const rn=Th(oe[oe.length-2]),Li=-Th(oe[oe.length-1]);Ct.handedness==="right"&&ie?A=rn:(fs=rn,ds=Li)}}else for(const ie of rt)if(ie.hand){const Ct=ox(gt,ie,Xt,b.get(ie));b.set(ie,Ct),ie.handedness==="left"?We||=Ct:Ke||=Ct}else ie.targetRayMode==="gaze"&&(Te=gt.getPose(ie.targetRaySpace,Xt)?.transform);We||Ke?v.reset():$t||(fe=v.sample(mt,gt,Xt,rt,Ft));const H=We||Ke||hi||mn||z,G=H&&!X,O=(We||hi)&&!M.primaryHeld;M.primaryHeld=We||hi,X=H,!H&&!hs&&!fs&&!ds&&(N=!1);const Q=Sn&&!Y;Y=Sn;const ft=$t?.ray||se||Te||Ft;M.source=$t?"controller":se?"select":Te?"gaze":"head";const vt=$t&&!M.menu?-2:tt(F,ft),_t=vt!==-2,Ot=(G||z)&&(!N||ti&&!!$t);se=null,z=!1;const Bt=y(!$t&&vt>=0?M.source+vt:null,mt,Ot);Q?M.menu?Mt():kt(Ft):M.menu?S(_t?null:"away",mt).fire?Mt():vt>=0&&($t?Ot:Bt.fire)&&(ht=mt,ut[vt].run(),vt<zt&&r.dismiss?.()&&Mt(),N=!0):fe.open?kt(Ft):Bt.fire&&kt(ft);const Lt=F===(M.menu?Nt:It)&&_t;if(J=Lt?vt:-1,It.visible=!M.menu&&!$t,Nt.visible=M.menu,be.scale.setScalar(1+.05*Math.sin(mt*.003)),Et.m.position.z=.031+.006*Math.sin(mt*.003),bt.m.visible=M.menu,M.menu&&(I(J),$(bt.m,Ft,0,0,-1.16),bt.m.rotateZ(.14*Math.sin(mt*.004)),bt.m.scale.setScalar(1+.1*Math.sin(mt*.005)+(mt-ht<230?.2:0))),M.trackingLabel=!M.menu&&!_t&&!fe.anchor&&!Q,q.visible=!!$t,At.copy(ft.position),it.set(0,0,-1).applyQuaternion(ft.orientation),K.m.visible=Lt||M.menu||!!$t,K.m.visible){const ie=Lt?f.applyQuaternion(F.quaternion).add(F.position).distanceTo(ft.position):M.menu?1.24:3;M.placeCursor(ie),K.m.quaternion.copy(Ft.orientation),pt(K,Lt?Bt.progress:0)}St.m.visible=!M.menu&&!!fe.anchor,St.m.visible&&(St.m.position.copy(fe.anchor),St.m.position.y+=.055,St.m.quaternion.copy(Ft.orientation),pt(St,fe.progress));const Kt=!M.menu&&!N&&!_t&&!fe.anchor&&!Q;Kt&&Math.abs(A)>.7&&!V&&(M.turn-=Math.sign(A)*Math.PI/6),V=Math.abs(A)>.42,n.getWorldDirection(_);const de=Math.atan2(-_.x,-_.z)+M.turn;h.setFromAxisAngle(x,de),u.quaternion.copy(h),u.position.copy(n.position).sub(f.copy(g).applyQuaternion(h)),M.orientation.copy(Ft.orientation).premultiply(h),M.head.copy(l).applyQuaternion(h).add(u.position),M.look.set(0,0,-1).applyQuaternion(M.orientation),M.rayOrigin.copy(At).applyQuaternion(h).add(u.position),M.rayDirection.copy(it).applyQuaternion(h),d.copy(it),M.aim=Math.atan2(d.x,-d.z)-M.turn,M.aim=Math.atan2(Math.sin(M.aim),Math.cos(M.aim)),M.elevation=d.y,M.action=Kt&&(We||hi||M.source==="select"),M.pressed=!mn&&Kt&&(O||M.source==="select"),M.grip=Kt&&hs,M.steer=Kt&&!mn?fs:0,M.thrust=Kt?mn?1:Ke?.65:ds:0;const Ce=Math.cos(M.aim),ye=Math.sin(M.aim);return M.x=M.steer*Ce+M.thrust*ye,M.y=M.thrust*Ce-M.steer*ye,M.drive=M.steer||(M.thrust?Math.sign(M.aim)*Math.min(1,Math.max(0,Math.abs(M.aim)-.09)*1.6):0),qt=t.getRenderTarget(),t.xr.enabled=!1,r.input?.(M),!0}function ue(){if(!M.active)return;if(u.updateMatrixWorld(!0),t.getRenderTarget()!==qt&&t.setRenderTarget(qt),t.xr.enabled=!0,t.autoClear=!0,!t.reversedDepthBuffer||!t.backend?.isWebGLBackend){t.render(e,c);return}const mt=t.xr,gt=mt.cameraAutoUpdate;mt.updateCamera(c);for(const Ft of mt.getCamera().cameras){const{near:rt,far:$t,projectionMatrix:Ee}=Ft;Ee.elements[10]=rt/($t-rt),Ee.elements[14]=rt*$t/($t-rt),Ft.projectionMatrixInverse.copy(Ee).invert()}mt.cameraAutoUpdate=!1;try{t.render(e,c)}finally{mt.cameraAutoUpdate=gt}}return M}const ct=i=>document.getElementById(i),Vt=new wv,xl=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),Ei=new id({logarithmicDepthBuffer:!0,antialias:!xl,powerPreference:"high-performance",alpha:!1});document.body.prepend(Ei.domElement);const Qs=Ei.domElement,li=new Lf,ae=new wn(60,1,.036,6e3);ae.rotation.order="YXZ";ae.userData.suit=!0;let Qo=Math.min(devicePixelRatio,xl?1:1.6);function yl(){Ei.xr.isPresenting||(Ei.setPixelRatio(Qo),Ei.setSize(innerWidth,innerHeight),ae.aspect=innerWidth/innerHeight,ae.fov=ae.aspect<1?82:60,ae.updateProjectionMatrix())}yl();window.addEventListener("resize",yl);const ss=new Ge;li.add(ss);const ta=jv(ss,ae,xl,li);li.background=ss.background;let Me=null;const cx=bv(li);let xr=!0,mr=null,Ml=!1,oi,Ya=!1,Qt=lt.station,$r=0;const ux={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},Sl=i=>ux[i.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][i.section],Vi=new Set;function os(){Vi.clear(),mr=null,Ml=!1}window.addEventListener("blur",os);document.addEventListener("visibilitychange",os);function as(i){const t=ct("power");t.value=String(i),t.style.setProperty("--level",(3+Number(t.value))/7*100+"%"),Vt.throttle=10**t.value,Vt.locate(),ct("factor").textContent="×"+Number(Vt.throttle.toPrecision(2))}ct("less").onclick=()=>as(Number(ct("power").value)-.5);ct("more").onclick=()=>as(Number(ct("power").value)+.5);ct("power").oninput=i=>as(i.target.value);Qs.onwheel=i=>as(Number(ct("power").value)-Math.sign(i.deltaY)*.18);Qs.onpointerdown=i=>{if(!ct("panel").hidden){Ai();return}mr=[i.clientX,i.clientY],Qs.setPointerCapture(i.pointerId)};Qs.onpointermove=i=>{mr&&(ae.rotation.y-=(i.clientX-mr[0])*.004,ae.rotation.x=Be.clamp(ae.rotation.x-(i.clientY-mr[1])*.004,-1.57079,1.57079),mr=[i.clientX,i.clientY])};Qs.onlostpointercapture=()=>mr=null;ct("fly").onpointerdown=i=>{Ml=!0,i.currentTarget.setPointerCapture(i.pointerId)};ct("fly").onlostpointercapture=()=>Ml=!1;window.onkeydown=i=>{if(i.code==="Escape"){Ai(),Ri();return}i.repeat||(i.code==="KeyM"&&(ct("panel").hidden?po():Ai()),i.code==="KeyH"&&(ct("hud").hidden=!ct("hud").hidden),i.code==="KeyF"&&(Ya=!Ya,Ed()),i.code==="KeyV"&&vd(),i.code==="Space"&&(Ri(),i.preventDefault()),i.code==="Home"&&Ci(lt.station),ct("panel").hidden&&Vi.add(i.code))};window.onkeyup=i=>Vi.delete(i.code);const du=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+i+"</svg>",pu={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function us(i,t,e,n=!1){const r=document.createElement("button");r.id=i,r.title=t,r.setAttribute("aria-label",t),r.innerHTML=du(pu[i]),r.onclick=e,r.classList.toggle("active",n),ct("tools").append(r)}function vd(){ae.userData.suit=!ae.userData.suit,ct("suit").classList.toggle("active",ae.userData.suit)}function xd(){xr=!xr,ct("labels").classList.toggle("active",xr)}us("labels","天体标注",xd,!0);us("suit","切换第一 / 第三人称 (V)",vd,!0);us("sound","太空氛围音",hx);us("settings","飞行设置",()=>{Rr('<small>SIMULATION</small><h2>飞行设置</h2><h3>天体运转倍率</h3><p>调节行星自转和公转。自动航行时锁定轨道，抵达后恢复。背包速度由主界面下方滑杆控制。</p><div class="quick">'+ld.map(e=>'<button data-rate="'+e+'">'+(e?"× "+e:"暂停")+"</button>").join("")+'</div><button class="secondary" id="body">切换第一人称身体显隐</button>');const i=document.querySelectorAll("[data-rate]"),t=e=>{Jn.rate=e,i.forEach(n=>n.classList.toggle("chosen",Number(n.dataset.rate)===e))};t(Jn.rate),i.forEach(e=>e.onclick=()=>t(Number(e.dataset.rate))),ct("body").onclick=()=>{ae.userData.hideBody=!ae.userData.hideBody,Ai()}});us("help","操作指南",dx);us("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>bl("当前浏览器不支持全屏")));ct("atlas").innerHTML=du(pu.map)+"星图导航";ct("atlas").onclick=po;ct("here").onclick=()=>Me?Rr("<small>"+Me.site.coords+"</small><h2>"+Me.site.name+"</h2><p>"+Me.site.info+"</p>"+mu(no(Qt))):gu(Qt);ct("stop").onclick=Ri;ct("close").onclick=Ai;let Je,fr,gr,Ls=!1;function hx(){if(!Je){Je=new AudioContext,fr=Je.createGain(),fr.gain.value=0,fr.connect(Je.destination);for(let r of[55,82.51,110.22,164.96,220.21,329.38]){const s=Je.createOscillator(),o=Je.createGain();s.frequency.value=r,s.connect(o),o.gain.value=3/r,o.connect(fr),s.start()}const i=Je.createBuffer(1,Je.sampleRate*2,Je.sampleRate),t=i.getChannelData(0);for(let r=0;r<t.length;r++)t[r]=Math.random()*2-1;const e=Je.createBufferSource(),n=Je.createBiquadFilter();n.frequency.value=490,e.loop=!0,e.buffer=i,gr=Je.createGain(),gr.gain.value=0,e.connect(n).connect(gr).connect(fr),e.start()}Ls=!Ls,Je.resume(),fr.gain.setTargetAtTime(Ls?.8:0,Je.currentTime,.18),ct("sound").classList.toggle("active",Ls)}function Rr(i){os(),ct("panel").hidden=!1,ct("content").innerHTML=i,ct("panel").scrollTop=0;for(const t of document.querySelectorAll("[data-stop]"))t.onclick=()=>ja(t.dataset.stop)}function Ai(){ct("panel").hidden=!0}function ja(i){if(i==="landing")return fx();if(i==="reset"){Ai(),Me.reset(),ae.rotation.set(0,0,0),Gt.turn=0;return}const[,t,e]=Qi[i];Ci(lt[t],e?i:!1)}function mu(i){return'<div class="quick">'+i.map(t=>'<button data-stop="'+t+'">'+Qi[t][0]+"</button>").join("")+"</div>"}function fx(){Rr('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><div class="lunarMap">'+vr.map((i,t)=>'<button data-pin="'+t+'" aria-label="'+i.name+'" style="left:'+(50+i.lon/3.6)+"%;top:"+(50-i.lat/1.8)+'%"></button>').join("")+"</div><p>选择着陆点，回到任务现场。月图按经纬度标记，地形和设备布局为模拟重建。</p>"+vr.map((i,t)=>'<button class="mission" data-site="'+i.id+'"><b>'+i.name+"</b>　"+i.kind+"<small>"+i.year+"　 ·　 "+i.coords+"</small></button>").join("")),document.querySelector(".back").onclick=po,vr.forEach((i,t)=>{document.querySelector('[data-pin="'+t+'"]').onclick=()=>Ac(i),document.querySelector('[data-site="'+i.id+'"]').onclick=()=>Ac(i)})}function Ac(i){Ci(lt.moon,i.id)}function yd(){Me&&(Me.dispose(),Me=null,ss.visible=!0,li.background=ss.background,eo="")}function po(){let i="<small>STAR ATLAS</small><h2>星图导航</h2>"+mu(["landing","cabin","system","earthMoon","rings","lab","arm","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[t,e]of Xa.entries()){i+="<h3>"+e+"</h3>";for(const n of tn.filter(r=>r.section===t))i+='<button class="row" data-id="'+n.id+'"><i class="orb" style="--dot:'+Sl(n)+'"></i>'+n.name+"<span>"+zn(n.d)+"</span> ›</button>"}Rr(i);for(const t of document.querySelectorAll(".row"))t.onclick=()=>gu(lt[t.dataset.id])}function gu(i){Rr('<button class="back">‹ 星图导航</button><small>'+i.kind+"</small><h2>"+i.name+"</h2><p>"+i.info+"</p>"+mu(no(i))+"<h3>距目标中心</h3>"+zn(i.d)+(Jr(i)?"<h3>参考半径</h3>"+zn(i.r):"")+'<button id="go" class="primary">'+du(pu.map)+"飞往"+i.name+'</button><button id="look" class="secondary">对准目标</button>'),document.querySelector(".back").onclick=po,ct("go").onclick=()=>Ci(i),ct("look").onclick=()=>{Ri(),yd(),Ai(),oi=i,ae.lookAt(i.delta),xr=!0,ct("labels").classList.add("active")}}function dx(){Rr(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发，全空间可从控制面板开始。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>右手捏合沿视线飞，左手捏合选取标注。翻掌或注视右下角徽记一秒打开导航。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),ct("home").onclick=()=>Ci(lt.station)}let wh;function bl(i){ct("message").textContent=i,ct("message").hidden=!1,clearTimeout(wh),wh=setTimeout(()=>ct("message").hidden=!0,4e3)}let xn=-1,ci=!1,to=0;function Md(){xn=-1,ci=!1,to=0,ct("journey").hidden=!0,ct("tour").hidden=!1}function _u(){ci=!ci,ct("pause").textContent=ci?"继续":"暂停"}function Qr(){if(xn+1===Wi.length){Ri();return}ci&&_u();const[i,t,e]=Wi[++xn],n=lt[i];ct("journey").hidden=!1,ct("tour").hidden=!0,ct("stage").textContent=xn+1+" / "+Wi.length+"　"+(Qi[e]?.[0]||(e===!0?"旅行者金唱片":n.name)),ct("caption").textContent=t,ct("skip").textContent=xn===Wi.length-1?"完成":"下一站",ct("pause").textContent="暂停",to=0,xn===0&&Qt===n&&n.d<.08&&!Vt.route&&!Vt.cabin?(ct("special").replaceChildren(),eo="",oi=n,to=4):Ci(n,e,!0)}ct("tour").onclick=Qr;ct("pause").onclick=_u;ct("leaveTour").onclick=Ri;ct("skip").onclick=Qr;function Ri(){Md(),Vt.route=null,Vt.speed=0,ct("path").hidden=!0}function Ci(i,t=!1,e=!1){e||Md(),yd(),Ai(),os(),oi=i,Vt.goto(i,t);const n=vr.find(r=>r.id===t);ta.prepare(i,t),n&&(i.obj.userData.focus=[.5+n.lon/360,.5+n.lat/180]),ct("path").hidden=e,ct("target").textContent="飞往 "+(n?.name||i.name),ct("special").replaceChildren(),eo=""}function Rc(i){if(i.id==="tri"){const t=i.obj.userData;t.start=t.start==null?$r:null,bl(t.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(i.id==="voyager"){if(Gt.active){Ci(i,!0);return}Rr('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),ct("zoom").onclick=()=>Ci(i,!0),ct("ping").onclick=()=>bd(ct("answer"))}}let Sd="";function bd(i){const t=n=>{Sd=n,i?i.textContent=n:bl(n)};t("上行信号已发送 · 等待模拟回波…");const e=zn(lt.voyager.d);if(Ls)for(const[n,r]of[[0,740],[.11,990],[1.45,1100],[1.58,830]]){const s=Je.createOscillator(),o=Je.createGain(),a=Je.currentTime+n;s.frequency.value=r,s.connect(o).connect(fr),o.gain.setValueAtTime(.07,a),o.gain.exponentialRampToValueAtTime(.001,a+.13),s.start(a),s.stop(a+.15)}setTimeout(()=>t("收到模拟遥测 · 日心速度 17 km/s · 相距 "+e),1450)}let Cc="",eo="";function Ed(){const i=Qt,t=Me?.site;if(t?(ct("region").textContent=t.year+"  /  "+t.kind+" · 任务重建",ct("place").textContent=t.name,ct("meta").textContent=t.coords+" · 高度 "+Me.altitude.toFixed(1)+" m"+(Ya?" · "+Cc:"")):(ct("region").textContent=Xa[i.section]+"  /  "+i.kind,ct("place").textContent=Vt.cabin?"天和核心舱":i.name,ct("meta").textContent=(i.id==="station"?"轨道高度 "+zn(lt.earth.d-lt.earth.r):Jr(i)?"距表面 "+zn(Math.max(0,i.d-i.r)):"距中心 "+zn(i.d))+(Ya?" · "+Cc:"")),!Vt.route){const e=xn<0&&!Vt.speed?t?.id||(Vt.cabin?"home":i.id):"";if(eo!==e){if(eo=e,ct("special").replaceChildren(),e)for(const n of no(i)){const r=document.createElement("button");r.textContent=Qi[n][0],r.onclick=()=>ja(n),ct("special").append(r)}if(e==="voyager"||e==="tri"){const n=document.createElement("button");if(n.textContent=e==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信",n.onclick=()=>Rc(i),ct("special").append(n),e==="tri"){const r=document.createElement("button");r.textContent="从轨道看",r.onclick=()=>ja("outside"),ct("special").append(r)}}}}}let In="main",vu=0,Pc=!1,vi=null,uc=0,ar=0;const Us=i=>()=>{In=i},Ah=i=>()=>{vu=tn.indexOf(i),In="info"},ni=i=>()=>{Pc=!0,i()},Ve=i=>i==="landing"?["月面着陆",Us("landing")]:[Qi[i][0],ni(()=>ja(i))],no=i=>({station:[Vt.cabin?"home":"cabin"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:Me?["landing","reset","orbit"]:["landing","moon","earthMoon"],tris:["lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"]})[i.id]||[];function px(){const i=tn[vu],t=l=>Array.from({length:9},(d,f)=>l[f]||["",()=>{}]),e=["主菜单",Us("main")],n=["星图导航",Us("groups")],r=["操作帮助",Us("help")],s=["飞行设置",Us("settings")],o=Me?Ve("orbit"):["本站介绍",Ah(Qt)],a=Qt.id==="tri"?[["展开 / 收回",ni(()=>Rc(Qt))],Ve("outside")]:Qt.id==="voyager"?[["近看唱片",ni(()=>Rc(Qt))],["模拟通信",()=>bd()]]:no(Qt).map(Ve),u=Gt.source==="controller",c=u?"面板内扳机确认 · 收起后扳机前进 · A / X 导航 · B / Y 查看":"翻掌一秒开星图 · 右捏飞行 · 左捏选取 · 注视按钮一秒确认",p=(l,d,f,g=!1)=>{const _=g?i:Me?.site||Qt;return{title:l,hint:d,actions:t(f),article:g,object:_,color:Sl(_.coords?lt.moon:_),range:_.coords||zn(_.d)}};if(In==="landing")return p("月面着陆  /  8 处任务现场","选择任务进入着陆点。经纬度按公开资料标注，地形与设备位置为模拟重建。",[...vr.map(l=>[l.name,ni(()=>Ac(l))]),e]);if(In==="groups")return p("星图导航   /   "+tn.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...Xa.map((l,d)=>[l,()=>{uc=d,ar=0,In="catalog"}]),Ve("system"),Ve("galaxy"),Ve("core"),e]);if(In==="catalog"){const l=tn.filter(d=>d.section===uc);return p(Xa[uc]+"  /  "+(1+ar/6)+" · "+Math.ceil(l.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...t(l.slice(ar,ar+6).map(d=>[d.name,Ah(d)])).slice(0,6),n,l.length>6?[ar?"上一页":"下一页",()=>{ar=ar?0:6}]:r,e])}return In==="info"?p(i.name+"  /  "+i.kind+"  ·  "+zn(i.d),i.info,[["飞往目标",ni(()=>Ci(i))],n,e,...i===Qt?a:no(i).map(Ve)],!0):In==="settings"?p("天体运转  ×"+Jn.rate+"    /    背包  ×"+Number(Vt.throttle.toPrecision(2)),"前两行调自转和公转，0 为暂停。底行单独调节背包推力。自动航行时锁定轨道，到站恢复。",[...ld.map(l=>[(l===Jn.rate?"✓ ":"")+(l?"运转 ×"+l:"暂停运转"),()=>Jn.rate=l]),["推力 ÷ 10",()=>as(Number(ct("power").value)-1)],["推力 × 10",()=>as(Number(ct("power").value)+1)],e]):In==="help"?p("操作帮助  /  "+(u?"手柄":"手势"),c+"。从星图选地点看介绍，抵达后再开面板进入近景。",[n,o,s,[ae.userData.hideBody?"显示身体":"隐藏身体",()=>ae.userData.hideBody=!ae.userData.hideBody],[xr?"关闭标注":"开启标注",xd],e,Ve("cabin"),Ve("rings"),Ve("lab")]):xn>=0?p("自动漫游  "+(xn+1)+" / "+Wi.length,Wi[xn][1],[[ci?"继续":"暂停",ni(_u)],["下一站",ni(Qr)],["自由飞行",ni(Ri)],n,o,r,...a]):Me?p("月面漫游  /  "+Me.site.kind+" · "+Me.site.year,"指向目的地推进，向上抬升，向下接近月面。"+c,[n,Ve("landing"),Ve("orbit"),Ve("reset"),r,s,["自动漫游",ni(Qr)],Ve("cabin"),Ve("system")]):p("星图导航  /  "+(Vt.cabin?"天和核心舱":Qt.name),Qt.id==="voyager"&&Sd||c,[n,o,r,a[0]||Ve("system"),a[1]||Ve("galaxy"),Qt.id==="milky"?Ve("arm"):Qt.id==="moon"?Ve("earthMoon"):Ve("landing"),[Vt.route?"停止航行":"自动漫游",ni(Vt.route?Ri:Qr)],s,[ae.userData.hideBody?"显示身体":"隐藏身体",()=>ae.userData.hideBody=!ae.userData.hideBody]])}const ea=Kv(),Gt=lx(rv,Ei,li,ae,{title:"星海漫游",atlas:!0,gloves:ea,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"右捏飞行 · 左捏选取",actions:[["星图",po],["速度",()=>{}],["互动",()=>{}]],page:px,menuOpen:()=>{In="main"},dismiss:()=>{const i=Pc;return Pc=!1,i},enter:()=>{Ai(),os(),In="main",ae.rotation.set(0,0,0),ct("hud").hidden=!0},leave:()=>{ct("hud").hidden=!1,yl()},release:os,resolution:.81}),Td=[];for(let i=-12;i<=12;i++){const t=document.createElement("i");i%3===0&&(t.className="major"),ct("ticks").append(t),Td.push(t)}for(const i of tn){const t=document.createElement("button");t.style.setProperty("--dot",Sl(i)),t.innerHTML="<i></i>"+i.name+"<small></small>",t.onclick=()=>gu(i),t.hidden=!0,i.tag=t,ct("markers").append(t)}function mx(i){const t=Rn(512,104,n=>{n.fillStyle="#05121ecc",n.beginPath(),n.roundRect(0,0,512,104,32),n.fill(),n.fillStyle=Sl(i),n.beginPath(),n.arc(47,52,12,0,Math.PI*2),n.fill(),n.fillStyle="white",n.font="600 57px system-ui",n.textBaseline="middle",n.fillText(i.name,84,52,411)}),e=new Oe(new Mn(1,1),new Fe({map:t,transparent:!0,depthTest:!1,depthWrite:!1}));e.scale.set(.68,.14,1),e.renderOrder=8e3,li.add(e),i.sprite=e}const Cs=at(),Rh=at(),vn=at(),lr=[],Ch=new Hn;function Ph(){const i=vi;lr.length=0,vi=null;let t=1/0,e=1/0;for(const r of tn)r.wasShown=r.show,r.show=!1;const n=Gt.active&&Gt.source==="controller";if(!Me&&n&&Gt.trackingLabel&&!Vt.cabin){for(const r of tn){if(!r.obj?.visible||r.id==="milky"&&lt.sun.d<De*18e3)continue;vn.subVectors(r.obj.position,Gt.rayOrigin);const s=r.obj.scale.x*(r.id==="station"||r.id==="voyager"?r.r*1e3:1),o=vn.dot(Gt.rayDirection),a=vn.lengthSq()-o*o;if(o<=0||a>s*s)continue;const u=o-Math.sqrt(s*s-a),c=u*r.d/r.obj.position.length();u>0&&c<e&&(vi=r,t=u,e=c)}vi&&(t=Math.min(3,t))}if(!Me&&!n&&xr&&!Vt.cabin&&!Vt.speed&&!Vt.route&&lt.voyager.d>.0025){const r=lt.sun.d>De*14e3,s=r?[oi,Qt,lt.hole,...tn]:[oi,Qt,lt.moon,lt.sun,lt.earth,...tn];Ch.copy(ae.quaternion).invert();for(const o of s)if(!(!o||o.show||!o.d||lr.length>=3)&&!(r&&o.id==="sun")&&!(o===Qt&&o.d/o.r<1.45)&&!(Qt===lt.station&&o!==Qt&&o.r/o.d<.04)&&!((Qt.id==="tri"||Qt.id==="voyager")&&o!==Qt)&&!(o===Qt&&Qt.id==="tri")&&!(Math.abs(lt.sun.delta.y)>14e5&&lt.sun.d<8e7&&o!==lt.sun)&&!(o!==Qt&&o!==oi&&(r&&o.section<4&&o.id!=="sun"||o.id==="milky"&&o.d<o.r*.7||o.d>De*1e3&&Qt.section<4&&!r||o.section===3&&o.id!=="voyager"&&lt.sun.d<Ko*60||o.section===2&&o.kind==="卫星"&&o.d>Ko*.3||o.d>Ko*6&&o.r/o.d<1e-6&&Qt.section<3&&o.id!=="voyager"||o.id==="station"&&o.d>1e4))&&(vn.copy(o.delta).normalize(),!tn.some(a=>a!==o&&Jr(a)&&a.obj?.visible&&a.d<o.d&&a.delta.dot(vn)>a.d*Math.sqrt(Math.max(0,1-(a.angularRadius??a.r/a.d)**2)))))if(Gt.active){if(o!==oi&&o!==Qt&&vn.dot(Gt.look)<.98||(o===Qt&&(vn.y+=.37),vn.normalize(),Gt.menu||vn.dot(Gt.look)<(o.wasShown?.28:.37))||lr.some(c=>c.dot(vn)>(o.wasShown?.976:.97)))continue;o.sprite||mx(o);const a=o.sprite;a.position.copy(vn).multiplyScalar(3).add(Gt.head),a.lookAt(Gt.head);const u=Zv(a,Gt.rayOrigin,Gt.rayDirection,o===i?.009:0);Gt.trackingLabel&&u<t&&(vi=o,t=u),o.show=!0,lr.push(vn.clone())}else{if(Cs.copy(vn).applyQuaternion(Ch),Cs.z>=0)continue;Cs.applyMatrix4(ae.projectionMatrix);let a=innerWidth*(.5+Cs.x*.5)+21,u=innerHeight*(.5-Cs.y*.5)-48;(o===Qt||o.d<o.r*5)&&(a+=Math.min(106,innerWidth*.095),u-=Math.min(innerHeight*.185,innerHeight*o.r/o.d*.45));const c=innerWidth<690?113:184;if(a<26||u<88||a>innerWidth-40||u>innerHeight-(innerWidth<690?219:165)||(a=Math.min(a,innerWidth-c),lr.some(d=>Math.abs(d.x-a)<202&&Math.abs(d.y-u)<55))||lr.length>=(innerWidth<690?3:6))continue;lr.push({x:a,y:u}),o.show=!0,o.tag.style.transform="translate("+a.toFixed(1)+"px,"+u.toFixed(1)+"px)";const p=o.tag.lastChild,l=zn(o.d);p.textContent!==l&&(p.textContent=l)}}vi&&Gt.placeCursor(t);for(const r of tn)r.sprite&&(r.sprite.visible=Gt.active&&r.show,r.sprite.material.color.setHex(r===vi?8781789:16777215)),Gt.active||(r.tag.hidden=!r.show)}let Dh=0,Lh=0,Uh=0,hc=0,Xo=0,fc=0;const gx=at(0,1,0),cr=at();function wd(){const i=Vt.speed;ct("speed").textContent=ud(ci?0:i);const t=oi||Qt,{angle:e,behind:n,aligned:r}=hd(t.delta,ae.quaternion),s=ct("pointer");s.hidden=!!Me||r||!xr,s.hidden||(s.style.left=50+30*Math.sin(e)+"%",s.style.top=49-24*Math.cos(e)+"%",s.firstElementChild.style.transform="rotate("+(e-Math.PI/2)+"rad)",s.lastElementChild.textContent=t.name+(n?" · 身后":"")),ct("state").textContent=Me?.descent?"着陆中":ci?"暂停":!Vt.route&&!i&&Qt.id==="voyager"?"跟飞":fd(Vt);const o=(-ae.rotation.y*180/Math.PI%360+360)%360;ct("bearing").textContent=String(Math.round(o)%360).padStart(3,"0")+"°",Td.forEach((a,u)=>a.style.left=50+(u-12-o%15/5)*5+"%"),Vt.route&&(document.querySelector("progress").value=Vt.route.p),Ed()}function Ad(i,t){if(Gt.active&&!Gt.begin(i,t))return;const e=Math.min(.05,Math.max(0,(i-Dh)/1e3));if(Dh=i,$r+=e,Xo++,i-hc>=1200){const o=Xo*1e3/(i-hc);Cc=Math.round(o)+" FPS",!Gt.active&&o<49&&Xo>10&&Qo>.8&&!document.hidden?++fc>=2&&(Qo=Math.max(.8,Qo*.85),yl(),fc=0):fc=0,hc=i,Xo=0}if(Gt.active){const o=Gt.aim-ae.rotation.y;Rh.copy(Gt.rayDirection),cr.copy(Rh).multiplyScalar(Gt.thrust).addScaledVector(vn.set(Math.cos(o),0,Math.sin(o)),Gt.steer),Ph(),Gt.pressed&&(vi||Gt.source==="controller")&&(vu=tn.indexOf(vi||Qt),cr.setScalar(0),Gt.openMenu(),In=Me?"main":"info")}else{const o=a=>Number(Vi.has("Key"+a));cr.set(o("D")-o("A"),0,o("S")-o("W")-Number(Ml)).applyQuaternion(ae.quaternion),cr.y+=o("E")-o("Q")}cr.lengthSq()&&(Vt.route||xn>=0)&&Ri();const n=!Gt.menu&&!ci&&ct("panel").hidden&&(Gt.active||!document.hidden);if(n&&!Me&&Vt.tick(e),n&&xn>=0&&!Vt.route&&(to-=e)<=0&&Qr(),Vt.route&&n){const{detail:o,yaw:a}=Vt.route,u=Vt.cruise(e);if(!Gt.active){const c=u||Vt.route.target,p=new Hn().setFromRotationMatrix(new pe().lookAt(at(),c.delta,gx));ae.quaternion.slerp(p,u?1:1-Math.exp(-e*9))}if(u){Qt=u,oi=u,xn>=0&&(to=u===lt.tri?11:5.8,u===lt.tri&&(u.obj.userData.start=$r)),ct("path").hidden=!0,ae.rotation.set(0,a,0),!Gt.active&&["system","earthMoon","rings","arm"].includes(o)&&ae.lookAt(Qt.delta);const c=vr.find(p=>p.id===o);c&&(Me=_v(li,Ei,c,xl),ss.visible=!1,li.background=new Wt(66054),Gt.active||(ae.rotation.x=c.china?-.063:.045),Gt.active||bl(c.kind+" · "+c.year+" 年任务现场"))}}else Me?(n&&Me.update(e,cr,Vt.throttle*(Gt.grip||Vi.has("ShiftLeft")||Vi.has("ShiftRight")?4:1)),Vt.speed=Me.speed):n&&Vt.move(cr,e,Gt.grip||Vi.has("ShiftLeft")||Vi.has("ShiftRight"));!Me&&!Vt.route&&Vt.speed>0&&Qt.d>Qt.r*5&&Qt!==Vt.nearest&&(Qt=Vt.nearest);const r=Number(n&&Vt.speed>0);gr&&gr.playing!==r&&(gr.playing=r,gr.gain.setTargetAtTime(r*.34,Je.currentTime,.09));const s=n?Vt.route?Math.sin(Vt.route.p*Math.PI)**2:r*(.26+.74*Math.min(1,Math.log1p(Vt.speed/Ks)*.25)):0;if(ea.group.visible=!ae.userData.hideBody&&!Gt.menu,ae.userData.cabin=Vt.cabin,Me)ta.pose(Gt,ea.group,r);else{ta.update($r,Gt,ea.group,e,r,s,Vt.heading,Vt.speed);for(const o of tn)ta.draw(o,$r)}!Gt.active&&i-Lh>45&&(Ph(),Lh=i),!Gt.active&&i-Uh>90&&(wd(),Uh=i),cx($r,Gt,Vt,oi||Qt,xn,ci),Gt.active?Gt.draw():Ei.render(li,ae)}wd();Ad(performance.now());ct("startup").hidden=!0;ct("hud").hidden=!1;Ei.setAnimationLoop(Ad);
