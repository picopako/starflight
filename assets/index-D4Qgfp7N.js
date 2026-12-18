(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();function Wd(){const i=new AudioContext,t=i.createGain(),e=i.createGain(),n=i.createDelay(2),r=i.createGain(),s=i.createBiquadFilter();e.gain.value=0,e.connect(i.destination),t.connect(e),n.delayTime.value=.63,s.frequency.value=1850,r.gain.value=.36,t.connect(n).connect(s).connect(r),r.connect(e),r.connect(n);function o(_,y,E,R,C,M="sine",b=_){const T=i.createOscillator(),D=i.createGain();T.type=M,T.frequency.setValueAtTime(_,y),T.frequency.exponentialRampToValueAtTime(b,y+R),D.gain.setValueAtTime(1e-5,y),D.gain.exponentialRampToValueAtTime(C,y+E),D.gain.exponentialRampToValueAtTime(1e-5,y+R),T.connect(D).connect(t),T.start(y),T.stop(y+R+.1)}const a=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]],c=_=>110*2**(_/12);let l=0,h=0;function u(){if(!(i.state!=="running"||document.hidden))for(h<i.currentTime&&(h=i.currentTime+.03);h<i.currentTime+1.8;){const _=a[l%4];for(const[y,E]of _.entries())for(const R of[.997,1.003])o(c(E)*R,h,1.9+y*.23,19,.051/(1+y*.63));for(let y=0;y<4;y++){const E=_[2+(y*2+l)%3]+(y===1?12:0),R=h+[.13,2.52,4.2,6.72][y];o(c(E),R,.085,6,.036),o(c(E)*2.005,R,.033,2.2,.008)}h+=8.4,l++}}const d=i.createBuffer(1,i.sampleRate*3,i.sampleRate),f=d.getChannelData(0);for(let _=0;_<f.length;_++)f[_]=Math.random()*2-1;const v=i.createBufferSource(),x=i.createBiquadFilter(),g=i.createGain();v.buffer=d,v.loop=!0,g.gain.value=0,v.connect(x).connect(g).connect(e),v.start();const p=i.createOscillator(),S=i.createGain();p.frequency.value=54.9,S.gain.value=0,p.connect(S).connect(e),p.start(),i.onstatechange=u,setInterval(u,750);let m=-1;return{enable(_){_&&(i.resume().then(u),u()),e.gain.setTargetAtTime(_?.85:0,i.currentTime,.09)},update(_,y){const E=i.currentTime;E-m<.06||(m=E,g.gain.setTargetAtTime(.54*_,E,.18),x.frequency.setTargetAtTime(135+_*1210,E,.2),S.gain.setTargetAtTime(y*.12,E,.32))},cue(_){const y=i.currentTime+.01;if(_==="launch"&&o(72,y,.14,2.35,.15,"sine",303),_==="click"&&o(660,y,.009,.24,.043,"sine",875),_==="touchdown"&&o(125,y,.023,.88,.16,"sine",40),_==="ping")for(const[E,R]of[[0,740],[.11,990],[1.45,1100],[1.58,830]])o(R,y+E,.013,.26,.094);if(_==="arrive")for(const[E,R]of[330,494,660].entries())o(R,y+E*.17,.058,2.3,.066)}}}const rl="180",qh=0,Tc=1,Yh=2,kc=1,jh=2,li=3,Fi=0,We=1,ke=2,di=0,Rr=1,Js=2,wc=3,Ac=4,Kh=5,Ji=100,$h=101,Jh=102,Zh=103,Qh=104,tf=200,ef=201,nf=202,rf=203,ha=204,fa=205,sf=206,of=207,af=208,lf=209,cf=210,uf=211,hf=212,ff=213,df=214,da=0,pa=1,ma=2,Dr=3,ga=4,va=5,_a=6,xa=7,Vc=0,pf=1,mf=2,Di=0,gf=1,vf=2,_f=3,xf=4,yf=5,Mf=6,Sf=7,Hc=300,Lr=301,Ur=302,ya=303,Ma=304,po=306,ir=1e3,Qi=1001,Zs=1002,wn=1003,bf=1004,Fs=1005,En=1006,ia=1007,tr=1008,ri=1009,Gc=1010,Wc=1011,cs=1012,sl=1013,rr=1014,ti=1015,Fr=1016,ol=1017,al=1018,us=1020,Xc=35902,qc=35899,Yc=1021,jc=1022,Un=1023,hs=1026,fs=1027,ll=1028,cl=1029,Kc=1030,ul=1031,hl=1033,Bs=33776,ks=33777,Vs=33778,Hs=33779,Sa=35840,ba=35841,Ea=35842,Ta=35843,wa=36196,Aa=37492,Ra=37496,Ca=37808,Pa=37809,Da=37810,La=37811,Ua=37812,Ia=37813,Na=37814,Fa=37815,Oa=37816,za=37817,Ba=37818,ka=37819,Va=37820,Ha=37821,Ga=36492,Wa=36494,Xa=36495,qa=36283,Ya=36284,ja=36285,Ka=36286,Ef=3200,Tf=3201,$c=0,wf=1,Ci="",an="srgb",Ir="srgb-linear",Qs="linear",Me="srgb",Mr=7680,Rc=519,Af=512,Rf=513,Cf=514,Jc=515,Pf=516,Df=517,Lf=518,Uf=519,$a=35044,mo=35048,Cc="300 es",ei=2e3,to=2001;class Or{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Lu=1234567;const Gs=Math.PI/180,eo=180/Math.PI;function Li(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Zc(i,t){return(i%t+t)%t}function Xd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function qd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ws(i,t,e){return(1-e)*i+e*t}function Yd(i,t,e,n){return Ws(i,t,1-Math.exp(-e*n))}function jd(i,t=1){return t-Math.abs(Zc(i,t*2)-t)}function Kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Jd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zd(i,t){return i+Math.random()*(t-i)}function Qd(i){return i*(.5-Math.random())}function tp(i){i!==void 0&&(Lu=i);let t=Lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ep(i){return i*Gs}function np(i){return i*eo}function ip(i){return(i&i-1)===0&&i!==0}function rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function op(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),v=o((n-t)/2);switch(r){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*v,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*v,a*l);break;case"ZYZ":i.set(c*v,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const pe={DEG2RAD:Gs,RAD2DEG:eo,generateUUID:Li,clamp:ne,euclideanModulo:Zc,mapLinear:Xd,inverseLerp:qd,lerp:Ws,damp:Yd,pingpong:jd,smoothstep:Kd,smootherstep:$d,randInt:Jd,randFloat:Zd,randFloatSpread:Qd,seededRandom:tp,degToRad:ep,radToDeg:np,isPowerOfTwo:ip,ceilPowerOfTwo:rp,floorPowerOfTwo:sp,setQuaternionFromProperEuler:op,normalize:Se,denormalize:Zn};class Mt{constructor(t=0,e=0){Mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fn{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3];const d=s[o+0],f=s[o+1],v=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==v){let g=1-a;const p=c*d+l*f+h*v+u*x,S=p>=0?1:-1,m=1-p*p;if(m>Number.EPSILON){const y=Math.sqrt(m),E=Math.atan2(y,p*S);g=Math.sin(g*E)/y,a=Math.sin(a*E)/y}const _=a*S;if(c=c*g+d*_,l=l*g+f*_,h=h*g+v*_,u=u*g+x*_,g===1-a){const y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],d=s[o+1],f=s[o+2],v=s[o+3];return t[e]=a*v+h*u+c*f-l*d,t[e+1]=c*v+h*d+l*u-a*f,t[e+2]=l*v+h*f+a*d-c*u,t[e+3]=h*v-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),d=c(n/2),f=c(r/2),v=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*v,this._y=l*f*u-d*h*v,this._z=l*h*v+d*f*u,this._w=l*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+l*f*v,this._y=l*f*u-d*h*v,this._z=l*h*v-d*f*u,this._w=l*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-l*f*v,this._y=l*f*u+d*h*v,this._z=l*h*v+d*f*u,this._w=l*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-l*f*v,this._y=l*f*u+d*h*v,this._z=l*h*v-d*f*u,this._w=l*h*u+d*f*v;break;case"YZX":this._x=d*h*u+l*f*v,this._y=l*f*u+d*h*v,this._z=l*h*v-d*f*u,this._w=l*h*u-d*f*v;break;case"XZY":this._x=d*h*u-l*f*v,this._y=l*f*u-d*h*v,this._z=l*h*v+d*f*u,this._w=l*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),h=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nl=new U,Uu=new Fn;class Zt{constructor(t,e,n,r,s,o,a,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],v=n[8],x=r[0],g=r[3],p=r[6],S=r[1],m=r[4],_=r[7],y=r[2],E=r[5],R=r[8];return s[0]=o*x+a*S+c*y,s[3]=o*g+a*m+c*E,s[6]=o*p+a*_+c*R,s[1]=l*x+h*S+u*y,s[4]=l*g+h*m+u*E,s[7]=l*p+h*_+u*R,s[2]=d*x+f*S+v*y,s[5]=d*g+f*m+v*E,s[8]=d*p+f*_+v*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,v=e*u+n*d+r*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return t[0]=u*x,t[1]=(r*l-h*n)*x,t[2]=(a*n-r*o)*x,t[3]=d*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fl.makeScale(t,e)),this}rotate(t){return this.premultiply(Fl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fl=new Zt;function If(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nf(){const i=no("canvas");return i.style.display="block",i}const Iu={};function io(i){i in Iu||(Iu[i]=!0,console.warn(i))}function ap(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Nu=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){const i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Me&&(r.r=Ui(r.r),r.g=Ui(r.g),r.b=Ui(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(r.r=ls(r.r),r.g=ls(r.g),r.b=ls(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ci?Qs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:t,whitePoint:n,transfer:Qs,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}const de=lp();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let kr;class Ff{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{kr===void 0&&(kr=no("canvas")),kr.width=t.width,kr.height=t.height;const r=kr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=kr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=no("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ui(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cp=0;class fl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ol(r[o].image)):s.push(Ol(r[o]))}else s=Ol(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ff.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let up=0;const zl=new U;class Xe extends Or{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=Qi,r=Qi,s=En,o=tr,a=Un,c=ri,l=Xe.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Li(),this.name="",this.source=new fl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ir:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Zs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ir:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Zs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Hc;Xe.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,r=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],v=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(v+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const m=(l+1)/2,_=(f+1)/2,y=(p+1)/2,E=(h+d)/4,R=(u+x)/4,C=(v+g)/4;return m>_&&m>y?m<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(m),r=E/n,s=R/n):_>y?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=E/r,s=C/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=R/s,r=C/s),this.set(n,r,s,e),this}let S=Math.sqrt((g-v)*(g-v)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-v)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Of extends Or{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Xe(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new fl(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sr extends Of{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Qc extends Xe{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zf extends Xe{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class or{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(s,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),Ao.subVectors(this.max,Ss),Vr.subVectors(t.a,Ss),Hr.subVectors(t.b,Ss),Gr.subVectors(t.c,Ss),Hi.subVectors(Hr,Vr),Gi.subVectors(Gr,Hr),hr.subVectors(Vr,Gr);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-hr.z,hr.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,hr.z,0,-hr.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-hr.y,hr.x,0];return!Bl(e,Vr,Hr,Gr,Ao)||(e=[1,0,0,0,1,0,0,0,1],!Bl(e,Vr,Hr,Gr,Ao))?!1:(Ro.crossVectors(Hi,Gi),e=[Ro.x,Ro.y,Ro.z],Bl(e,Vr,Hr,Gr,Ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Si=[new U,new U,new U,new U,new U,new U,new U,new U],Yn=new U,wo=new or,Vr=new U,Hr=new U,Gr=new U,Hi=new U,Gi=new U,hr=new U,Ss=new U,Ao=new U,Ro=new U,fr=new U;function Bl(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){fr.fromArray(i,s);const a=r.x*Math.abs(fr.x)+r.y*Math.abs(fr.y)+r.z*Math.abs(fr.z),c=t.dot(fr),l=e.dot(fr),h=n.dot(fr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const hp=new or,bs=new U,kl=new U;class ar{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):hp.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);const e=bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(bs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(kl)),this.expandByPoint(bs.copy(t.center).sub(kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const bi=new U,Vl=new U,Co=new U,Wi=new U,Hl=new U,Po=new U,Gl=new U;class dl{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Vl.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(Vl);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=Wi.dot(this.direction),c=-Wi.dot(Co),l=Wi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,v;if(h>0)if(u=o*c-a,d=o*a-c,v=s*h,u>=0)if(d>=-v)if(d<=v){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-v?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=v?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Vl).addScaledVector(Co,d),f}intersectSphere(t,e){bi.subVectors(t.center,this.origin);const n=bi.dot(this.direction),r=bi.dot(bi)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,r,s){Hl.subVectors(e,t),Po.subVectors(n,t),Gl.crossVectors(Hl,Po);let o=this.direction.dot(Gl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,t);const c=a*this.direction.dot(Po.crossVectors(Wi,Po));if(c<0)return null;const l=a*this.direction.dot(Hl.cross(Wi));if(l<0||c+l>o)return null;const h=-a*Wi.dot(Gl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,r,s,o,a,c,l,h,u,d,f,v,x,g){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,h,u,d,f,v,x,g)}set(t,e,n,r,s,o,a,c,l,h,u,d,f,v,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Wr.setFromMatrixColumn(t,0).length(),s=1/Wr.setFromMatrixColumn(t,1).length(),o=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,v=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+v*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=v+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,v=l*h,x=l*u;e[0]=d+x*a,e[4]=v*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-v,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,v=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=v+f*a,e[1]=f+v*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,v=a*h,x=a*u;e[0]=c*h,e[4]=v*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,v=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=v*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+v,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*c,f=o*l,v=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,dp)}lookAt(t,e,n){const r=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Xi.crossVectors(n,An),Xi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Xi.crossVectors(n,An)),Xi.normalize(),Do.crossVectors(An,Xi),r[0]=Xi.x,r[4]=Do.x,r[8]=An.x,r[1]=Xi.y,r[5]=Do.y,r[9]=An.y,r[2]=Xi.z,r[6]=Do.z,r[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],v=n[2],x=n[6],g=n[10],p=n[14],S=n[3],m=n[7],_=n[11],y=n[15],E=r[0],R=r[4],C=r[8],M=r[12],b=r[1],T=r[5],D=r[9],z=r[13],W=r[2],G=r[6],X=r[10],F=r[14],k=r[3],J=r[7],rt=r[11],lt=r[15];return s[0]=o*E+a*b+c*W+l*k,s[4]=o*R+a*T+c*G+l*J,s[8]=o*C+a*D+c*X+l*rt,s[12]=o*M+a*z+c*F+l*lt,s[1]=h*E+u*b+d*W+f*k,s[5]=h*R+u*T+d*G+f*J,s[9]=h*C+u*D+d*X+f*rt,s[13]=h*M+u*z+d*F+f*lt,s[2]=v*E+x*b+g*W+p*k,s[6]=v*R+x*T+g*G+p*J,s[10]=v*C+x*D+g*X+p*rt,s[14]=v*M+x*z+g*F+p*lt,s[3]=S*E+m*b+_*W+y*k,s[7]=S*R+m*T+_*G+y*J,s[11]=S*C+m*D+_*X+y*rt,s[15]=S*M+m*z+_*F+y*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],x=t[7],g=t[11],p=t[15];return v*(+s*c*u-r*l*u-s*a*d+n*l*d+r*a*f-n*c*f)+x*(+e*c*f-e*l*d+s*o*d-r*o*f+r*l*h-s*c*h)+g*(+e*l*u-e*a*f-s*o*u+n*o*f+s*a*h-n*l*h)+p*(-r*a*h-e*c*u+e*a*d+r*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],x=t[13],g=t[14],p=t[15],S=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,m=v*d*l-h*g*l-v*c*f+o*g*f+h*c*p-o*d*p,_=h*x*l-v*u*l+v*a*f-o*x*f-h*a*p+o*u*p,y=v*u*c-h*x*c-v*a*d+o*x*d+h*a*g-o*u*g,E=e*S+n*m+r*_+s*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=S*R,t[1]=(x*d*s-u*g*s-x*r*f+n*g*f+u*r*p-n*d*p)*R,t[2]=(a*g*s-x*c*s+x*r*l-n*g*l-a*r*p+n*c*p)*R,t[3]=(u*c*s-a*d*s-u*r*l+n*d*l+a*r*f-n*c*f)*R,t[4]=m*R,t[5]=(h*g*s-v*d*s+v*r*f-e*g*f-h*r*p+e*d*p)*R,t[6]=(v*c*s-o*g*s-v*r*l+e*g*l+o*r*p-e*c*p)*R,t[7]=(o*d*s-h*c*s+h*r*l-e*d*l-o*r*f+e*c*f)*R,t[8]=_*R,t[9]=(v*u*s-h*x*s-v*n*f+e*x*f+h*n*p-e*u*p)*R,t[10]=(o*x*s-v*a*s+v*n*l-e*x*l-o*n*p+e*a*p)*R,t[11]=(h*a*s-o*u*s-h*n*l+e*u*l+o*n*f-e*a*f)*R,t[12]=y*R,t[13]=(h*x*r-v*u*r+v*n*d-e*x*d-h*n*g+e*u*g)*R,t[14]=(v*a*r-o*x*r-v*n*c+e*x*c+o*n*g-e*a*g)*R,t[15]=(o*u*r-h*a*r+h*n*c-e*u*c-o*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,v=s*u,x=o*h,g=o*u,p=a*u,S=c*l,m=c*h,_=c*u,y=n.x,E=n.y,R=n.z;return r[0]=(1-(x+p))*y,r[1]=(f+_)*y,r[2]=(v-m)*y,r[3]=0,r[4]=(f-_)*E,r[5]=(1-(d+p))*E,r[6]=(g+S)*E,r[7]=0,r[8]=(v+m)*R,r[9]=(g-S)*R,r[10]=(1-(d+x))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Wr.set(r[0],r[1],r[2]).length();const o=Wr.set(r[4],r[5],r[6]).length(),a=Wr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],jn.copy(this);const l=1/s,h=1/o,u=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=ei,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(n-r),d=(e+t)/(e-t),f=(n+r)/(n-r);let v,x;if(c)v=s/(o-s),x=o*s/(o-s);else if(a===ei)v=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===to)v=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=ei,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-r),d=-(e+t)/(e-t),f=-(n+r)/(n-r);let v,x;if(c)v=1/(o-s),x=o/(o-s);else if(a===ei)v=-2/(o-s),x=-(o+s)/(o-s);else if(a===to)v=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Wr=new U,jn=new _e,fp=new U(0,0,0),dp=new U(1,1,1),Xi=new U,Do=new U,An=new U,Ou=new _e,zu=new Fn;class Xn{constructor(t=0,e=0,n=0,r=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class tu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pp=0;const Bu=new U,Xr=new Fn,Ei=new _e,Lo=new U,Es=new U,mp=new U,gp=new Fn,ku=new U(1,0,0),Vu=new U(0,1,0),Hu=new U(0,0,1),Gu={type:"added"},vp={type:"removed"},qr={type:"childadded",child:null},Wl={type:"childremoved",child:null};class Te extends Or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new U,e=new Xn,n=new Fn,r=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _e},normalMatrix:{value:new Zt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(ku,t)}rotateY(t){return this.rotateOnAxis(Vu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ku,t)}translateY(t){return this.translateOnAxis(Vu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lo.copy(t):Lo.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Es,Lo,this.up):Ei.lookAt(Lo,Es,this.up),this.quaternion.setFromRotationMatrix(Ei),r&&(Ei.extractRotation(r.matrixWorld),Xr.setFromRotationMatrix(Ei),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gu),qr.child=t,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vp),Wl.child=t,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gu),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Te.DEFAULT_UP=new U(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new U,Ti=new U,Xl=new U,wi=new U,Yr=new U,jr=new U,Wu=new U,ql=new U,Yl=new U,jl=new U,Kl=new Ne,$l=new Ne,Jl=new Ne;class Ln{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Kn.subVectors(t,e),r.cross(Kn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Kn.subVectors(r,e),Ti.subVectors(n,e),Xl.subVectors(t,e);const o=Kn.dot(Kn),a=Kn.dot(Ti),c=Kn.dot(Xl),l=Ti.dot(Ti),h=Ti.dot(Xl),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,v=(o*h-a*c)*d;return s.set(1-f-v,v,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Kl.setScalar(0),$l.setScalar(0),Jl.setScalar(0),Kl.fromBufferAttribute(t,e),$l.fromBufferAttribute(t,n),Jl.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Kl,s.x),o.addScaledVector($l,s.y),o.addScaledVector(Jl,s.z),o}static isFrontFacing(t,e,n,r){return Kn.subVectors(n,e),Ti.subVectors(t,e),Kn.cross(Ti).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Kn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Ln.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Yr.subVectors(r,n),jr.subVectors(s,n),ql.subVectors(t,n);const c=Yr.dot(ql),l=jr.dot(ql);if(c<=0&&l<=0)return e.copy(n);Yl.subVectors(t,r);const h=Yr.dot(Yl),u=jr.dot(Yl);if(h>=0&&u<=h)return e.copy(r);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Yr,o);jl.subVectors(t,s);const f=Yr.dot(jl),v=jr.dot(jl);if(v>=0&&f<=v)return e.copy(s);const x=f*l-c*v;if(x<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(n).addScaledVector(jr,a);const g=h*v-f*u;if(g<=0&&u-h>=0&&f-v>=0)return Wu.subVectors(s,r),a=(u-h)/(u-h+(f-v)),e.copy(r).addScaledVector(Wu,a);const p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Yr,o).addScaledVector(jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=de.workingColorSpace){if(t=Zc(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Zl(o,s,t+1/3),this.g=Zl(o,s,t),this.b=Zl(o,s,t-1/3)}return de.colorSpaceToWorking(this,r),this}setStyle(t,e=an){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const n=Bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return de.workingToColorSpace(rn.copy(this),t),Math.round(ne(rn.r*255,0,255))*65536+Math.round(ne(rn.g*255,0,255))*256+Math.round(ne(rn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(rn.copy(this),e);const n=rn.r,r=rn.g,s=rn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=an){de.workingToColorSpace(rn.copy(this),t);const e=rn.r,n=rn.g,r=rn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(Uo);const n=Ws(qi.h,Uo.h,e),r=Ws(qi.s,Uo.s,e),s=Ws(qi.l,Uo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Yt;Yt.NAMES=Bf;let _p=0;class Bi extends Or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Rr,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=fa,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ie extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pi=xp();function xp(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function yp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ne(i,-65504,65504),Pi.floatView[0]=i;const t=Pi.uint32View[0],e=t>>23&511;return Pi.baseTable[e]+((t&8388607)>>Pi.shiftTable[e])}function Mp(i){const t=i>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[t]+(i&1023)]+Pi.exponentTable[t],Pi.floatView[0]}class kf{static toHalfFloat(t){return yp(t)}static fromHalfFloat(t){return Mp(t)}}const Be=new U,Io=new Mt;let Sp=0;class gn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$a,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),r=Se(r,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$a&&(t.usage=this.usage),t}}class eu extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nu extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let bp=0;const Bn=new _e,Ql=new Te,Kr=new U,Rn=new or,Ts=new or,Je=new U;class Re extends Or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(If(t)?nu:eu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Ts.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Rn.min,Ts.min),Rn.expandByPoint(Je),Je.addVectors(Rn.max,Ts.max),Rn.expandByPoint(Je)):(Rn.expandByPoint(Ts.min),Rn.expandByPoint(Ts.max))}Rn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Je.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Je));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Je.fromBufferAttribute(a,l),c&&(Kr.fromBufferAttribute(t,l),Je.add(Kr)),r=Math.max(r,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new U,c[C]=new U;const l=new U,h=new U,u=new U,d=new Mt,f=new Mt,v=new Mt,x=new U,g=new U;function p(C,M,b){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,M),v.fromBufferAttribute(s,b),h.sub(l),u.sub(l),f.sub(d),v.sub(d);const T=1/(f.x*v.y-v.x*f.y);isFinite(T)&&(x.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(T),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(T),a[C].add(x),a[M].add(x),a[b].add(x),c[C].add(g),c[M].add(g),c[b].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,M=S.length;C<M;++C){const b=S[C],T=b.start,D=b.count;for(let z=T,W=T+D;z<W;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const m=new U,_=new U,y=new U,E=new U;function R(C){y.fromBufferAttribute(r,C),E.copy(y);const M=a[C];m.copy(M),m.sub(y.multiplyScalar(y.dot(M))).normalize(),_.crossVectors(E,M);const T=_.dot(c[C])<0?-1:1;o.setXYZW(C,m.x,m.y,m.z,T)}for(let C=0,M=S.length;C<M;++C){const b=S[C],T=b.start,D=b.count;for(let z=T,W=T+D;z<W;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new U,s=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,v=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[v++]=l[f++]}return new gn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xu=new _e,dr=new dl,No=new ar,qu=new U,Fo=new U,Oo=new U,zo=new U,tc=new U,Bo=new U,Yu=new U,ko=new U;class Fe extends Te{constructor(t=new Re,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Bo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(tc.fromBufferAttribute(u,t),o?Bo.addScaledVector(tc,h):Bo.addScaledVector(tc.sub(e),h))}e.add(Bo)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),dr.copy(t.ray).recast(t.near),!(No.containsPoint(dr.origin)===!1&&(dr.intersectSphere(No,qu)===null||dr.origin.distanceToSquared(qu)>(t.far-t.near)**2))&&(Xu.copy(s).invert(),dr.copy(t.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,dr)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=d.length;v<x;v++){const g=d[v],p=o[g.materialIndex],S=Math.max(g.start,f.start),m=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=S,y=m;_<y;_+=3){const E=a.getX(_),R=a.getX(_+1),C=a.getX(_+2);r=Vo(this,p,t,n,l,h,u,E,R,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{const v=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=v,p=x;g<p;g+=3){const S=a.getX(g),m=a.getX(g+1),_=a.getX(g+2);r=Vo(this,o,t,n,l,h,u,S,m,_),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,x=d.length;v<x;v++){const g=d[v],p=o[g.materialIndex],S=Math.max(g.start,f.start),m=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=S,y=m;_<y;_+=3){const E=_,R=_+1,C=_+2;r=Vo(this,p,t,n,l,h,u,E,R,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{const v=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=v,p=x;g<p;g+=3){const S=g,m=g+1,_=g+2;r=Vo(this,o,t,n,l,h,u,S,m,_),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}}function Ep(i,t,e,n,r,s,o,a){let c;if(t.side===We?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===Fi,a),c===null)return null;ko.copy(a),ko.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ko);return l<e.near||l>e.far?null:{distance:l,point:ko.clone(),object:i}}function Vo(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Fo),i.getVertexPosition(c,Oo),i.getVertexPosition(l,zo);const h=Ep(i,t,e,n,Fo,Oo,zo,Yu);if(h){const u=new U;Ln.getBarycoord(Yu,Fo,Oo,zo,u),r&&(h.uv=Ln.getInterpolatedAttribute(r,a,c,l,u,new Mt)),s&&(h.uv1=Ln.getInterpolatedAttribute(s,a,c,l,u,new Mt)),o&&(h.normal=Ln.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new U,materialIndex:0};Ln.getNormal(Fo,Oo,zo,d.normal),h.face=d,h.barycoord=u}return h}class ki extends Re{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,n,e,t,o,s,0),v("z","y","x",1,-1,n,e,-t,o,s,1),v("x","z","y",1,1,t,n,e,r,o,2),v("x","z","y",1,-1,t,n,-e,r,o,3),v("x","y","z",1,-1,t,e,n,r,s,4),v("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function v(x,g,p,S,m,_,y,E,R,C,M){const b=_/R,T=y/C,D=_/2,z=y/2,W=E/2,G=R+1,X=C+1;let F=0,k=0;const J=new U;for(let rt=0;rt<X;rt++){const lt=rt*T-z;for(let zt=0;zt<G;zt++){const le=zt*b-D;J[x]=le*S,J[g]=lt*m,J[p]=W,l.push(J.x,J.y,J.z),J[x]=0,J[g]=0,J[p]=E>0?1:-1,h.push(J.x,J.y,J.z),u.push(zt/R),u.push(1-rt/C),F+=1}}for(let rt=0;rt<C;rt++)for(let lt=0;lt<R;lt++){const zt=d+lt+G*rt,le=d+lt+G*(rt+1),Xt=d+(lt+1)+G*(rt+1),ie=d+(lt+1)+G*rt;c.push(zt,le,ie),c.push(le,Xt,ie),k+=6}a.addGroup(f,k,M),f+=k,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ki(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function pn(i){const t={};for(let e=0;e<i.length;e++){const n=ds(i[e]);for(const r in n)t[r]=n[r]}return t}function Tp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Hf={clone:ds,merge:pn};var wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class iu extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yi=new U,ju=new Mt,Ku=new Mt;class Dn extends iu{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,ju,Ku),e.subVectors(Ku,ju)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $r=-90,Jr=1;class Gf extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Dn($r,Jr,t,e);r.layers=this.layers,this.add(r);const s=new Dn($r,Jr,t,e);s.layers=this.layers,this.add(s);const o=new Dn($r,Jr,t,e);o.layers=this.layers,this.add(o);const a=new Dn($r,Jr,t,e);a.layers=this.layers,this.add(a);const c=new Dn($r,Jr,t,e);c.layers=this.layers,this.add(c);const l=new Dn($r,Jr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===to)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class ru extends Xe{constructor(t=[],e=Lr,n,r,s,o,a,c,l,h){super(t,e,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wf extends sr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ru(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ki(5,5,5),s=new Nn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:di});s.uniforms.tEquirect.value=e;const o=new Fe(r,s),a=e.minFilter;return e.minFilter===tr&&(e.minFilter=En),new Gf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class Ve extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rp={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;l.inputState.pinching&&d>f+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Xf extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class qf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$a,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new U;class ro{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),r=Se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),r=Se(r,this.array),s=Se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ro(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class pl extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zr;const ws=new U,Qr=new U,ts=new U,es=new Mt,As=new Mt,Yf=new _e,Ho=new U,Rs=new U,Go=new U,$u=new Mt,ec=new Mt,Ju=new Mt;class su extends Te{constructor(t=new pl){if(super(),this.isSprite=!0,this.type="Sprite",Zr===void 0){Zr=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qf(e,5);Zr.setIndex([0,1,2,0,2,3]),Zr.setAttribute("position",new ro(n,3,0,!1)),Zr.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=Zr,this.material=t,this.center=new Mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),Yf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-ts.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;Wo(Ho.set(-.5,-.5,0),ts,o,Qr,r,s),Wo(Rs.set(.5,-.5,0),ts,o,Qr,r,s),Wo(Go.set(.5,.5,0),ts,o,Qr,r,s),$u.set(0,0),ec.set(1,0),Ju.set(1,1);let a=t.ray.intersectTriangle(Ho,Rs,Go,!1,ws);if(a===null&&(Wo(Rs.set(-.5,.5,0),ts,o,Qr,r,s),ec.set(0,1),a=t.ray.intersectTriangle(Ho,Go,Rs,!1,ws),a===null))return;const c=t.ray.origin.distanceTo(ws);c<t.near||c>t.far||e.push({distance:c,point:ws.clone(),uv:Ln.getInterpolation(ws,Ho,Rs,Go,$u,ec,Ju,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Wo(i,t,e,n,r,s){es.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(As.x=s*es.x-r*es.y,As.y=r*es.x+s*es.y):As.copy(es),i.copy(t),i.x+=As.x,i.y+=As.y,i.applyMatrix4(Yf)}class ml extends Xe{constructor(t=null,e=1,n=1,r,s,o,a,c,l=wn,h=wn,u,d){super(null,o,a,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pc extends gn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ns=new _e,Zu=new _e,Xo=[],Qu=new or,Cp=new _e,Cs=new Fe,Ps=new ar;class Vi extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Cp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new or),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Qu.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(Qu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Ps.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),t.ray.intersectsSphere(Ps)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ns),Zu.multiplyMatrices(n,ns),Cs.matrixWorld=Zu,Cs.raycast(t,Xo);for(let o=0,a=Xo.length;o<a;o++){const c=Xo[o];c.instanceId=s,c.object=this,e.push(c)}Xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ml(new Float32Array(r*this.count),r,this.count,ll,ti));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const nc=new U,Pp=new U,Dp=new Zt;class $i{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=nc.subVectors(n,e).cross(Pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(nc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Dp.getNormalMatrix(t),r=this.coplanarPoint(nc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pr=new ar,Lp=new Mt(.5,.5),qo=new U;class gl{constructor(t=new $i,e=new $i,n=new $i,r=new $i,s=new $i,o=new $i){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],v=s[8],x=s[9],g=s[10],p=s[11],S=s[12],m=s[13],_=s[14],y=s[15];if(r[0].setComponents(l-o,f-h,p-v,y-S).normalize(),r[1].setComponents(l+o,f+h,p+v,y+S).normalize(),r[2].setComponents(l+a,f+u,p+x,y+m).normalize(),r[3].setComponents(l-a,f-u,p-x,y-m).normalize(),n)r[4].setComponents(c,d,g,_).normalize(),r[5].setComponents(l-c,f-d,p-g,y-_).normalize();else if(r[4].setComponents(l-c,f-d,p-g,y-_).normalize(),e===ei)r[5].setComponents(l+c,f+d,p+g,y+_).normalize();else if(e===to)r[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);const e=Lp.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(qo.x=r.normal.x>0?t.max.x:t.min.x,qo.y=r.normal.y>0?t.max.y:t.min.y,qo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class go extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ja=new U,Za=new U,th=new _e,Ds=new dl,Yo=new ar,ic=new U,eh=new U;class jf extends Te{constructor(t=new Re,e=new go){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Ja.fromBufferAttribute(e,r-1),Za.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Ja.distanceTo(Za);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),Yo.radius+=s,t.ray.intersectsSphere(Yo)===!1)return;th.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(th);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let x=f,g=v-1;x<g;x+=l){const p=h.getX(x),S=h.getX(x+1),m=jo(this,t,Ds,c,p,S,x);m&&e.push(m)}if(this.isLineLoop){const x=h.getX(v-1),g=h.getX(f),p=jo(this,t,Ds,c,x,g,v-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let x=f,g=v-1;x<g;x+=l){const p=jo(this,t,Ds,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=jo(this,t,Ds,c,v-1,f,v-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function jo(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(Ja.fromBufferAttribute(a,r),Za.fromBufferAttribute(a,s),e.distanceSqToSegment(Ja,Za,ic,eh)>n)return;ic.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ic);if(!(l<t.near||l>t.far))return{distance:l,point:eh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const nh=new U,ih=new U;class vl extends jf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)nh.fromBufferAttribute(e,r),ih.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+nh.distanceTo(ih);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _l extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const rh=new _e,Dc=new dl,Ko=new ar,$o=new U;class ou extends Te{constructor(t=new Re,e=new _l){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),Ko.radius+=s,t.ray.intersectsSphere(Ko)===!1)return;rh.copy(r).invert(),Dc.copy(t.ray).applyMatrix4(rh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let v=d,x=f;v<x;v++){const g=l.getX(v);$o.fromBufferAttribute(u,g),sh($o,g,c,r,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let v=d,x=f;v<x;v++)$o.fromBufferAttribute(u,v),sh($o,v,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function sh(i,t,e,n,r,s,o){const a=Dc.distanceSqToPoint(i);if(a<e){const c=new U;Dc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Kf extends Xe{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class au extends Xe{constructor(t,e,n=rr,r,s,o,a=wn,c=wn,l,h=hs,u=1){if(h!==hs&&h!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class lu extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class vo extends Re{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new U,h=new Mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*r;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class mn extends Re{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],d=[],f=[];let v=0;const x=[],g=n/2;let p=0;S(),o===!1&&(t>0&&m(!0),e>0&&m(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function S(){const _=new U,y=new U;let E=0;const R=(e-t)/n;for(let C=0;C<=s;C++){const M=[],b=C/s,T=b*(e-t)+t;for(let D=0;D<=r;D++){const z=D/r,W=z*c+a,G=Math.sin(W),X=Math.cos(W);y.x=T*G,y.y=-b*n+g,y.z=T*X,u.push(y.x,y.y,y.z),_.set(G,R,X).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-b),M.push(v++)}x.push(M)}for(let C=0;C<r;C++)for(let M=0;M<s;M++){const b=x[M][C],T=x[M+1][C],D=x[M+1][C+1],z=x[M][C+1];(t>0||M!==0)&&(h.push(b,T,z),E+=3),(e>0||M!==s-1)&&(h.push(T,D,z),E+=3)}l.addGroup(p,E,0),p+=E}function m(_){const y=v,E=new Mt,R=new U;let C=0;const M=_===!0?t:e,b=_===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),v++;const T=v;for(let D=0;D<=r;D++){const W=D/r*c+a,G=Math.cos(W),X=Math.sin(W);R.x=M*X,R.y=g*b,R.z=M*G,u.push(R.x,R.y,R.z),d.push(0,b,0),E.x=G*.5+.5,E.y=X*.5*b+.5,f.push(E.x,E.y),v++}for(let D=0;D<r;D++){const z=y+D,W=T+D;_===!0?h.push(W,W+1,z):h.push(W+1,W,z),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xl extends mn{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new xl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _o extends Re{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(s.slice(),3)),this.setAttribute("uv",new Jt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const m=new U,_=new U,y=new U;for(let E=0;E<e.length;E+=3)f(e[E+0],m),f(e[E+1],_),f(e[E+2],y),c(m,_,y,S)}function c(S,m,_,y){const E=y+1,R=[];for(let C=0;C<=E;C++){R[C]=[];const M=S.clone().lerp(_,C/E),b=m.clone().lerp(_,C/E),T=E-C;for(let D=0;D<=T;D++)D===0&&C===E?R[C][D]=M:R[C][D]=M.clone().lerp(b,D/T)}for(let C=0;C<E;C++)for(let M=0;M<2*(E-C)-1;M++){const b=Math.floor(M/2);M%2===0?(d(R[C][b+1]),d(R[C+1][b]),d(R[C][b])):(d(R[C][b+1]),d(R[C+1][b+1]),d(R[C+1][b]))}}function l(S){const m=new U;for(let _=0;_<s.length;_+=3)m.x=s[_+0],m.y=s[_+1],m.z=s[_+2],m.normalize().multiplyScalar(S),s[_+0]=m.x,s[_+1]=m.y,s[_+2]=m.z}function h(){const S=new U;for(let m=0;m<s.length;m+=3){S.x=s[m+0],S.y=s[m+1],S.z=s[m+2];const _=g(S)/2/Math.PI+.5,y=p(S)/Math.PI+.5;o.push(_,1-y)}v(),u()}function u(){for(let S=0;S<o.length;S+=6){const m=o[S+0],_=o[S+2],y=o[S+4],E=Math.max(m,_,y),R=Math.min(m,_,y);E>.9&&R<.1&&(m<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),y<.2&&(o[S+4]+=1))}}function d(S){s.push(S.x,S.y,S.z)}function f(S,m){const _=S*3;m.x=t[_+0],m.y=t[_+1],m.z=t[_+2]}function v(){const S=new U,m=new U,_=new U,y=new U,E=new Mt,R=new Mt,C=new Mt;for(let M=0,b=0;M<s.length;M+=9,b+=6){S.set(s[M+0],s[M+1],s[M+2]),m.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),E.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),y.copy(S).add(m).add(_).divideScalar(3);const T=g(y);x(E,b+0,S,T),x(R,b+2,m,T),x(C,b+4,_,T)}}function x(S,m,_,y){y<0&&S.x===1&&(o[m]=S.x-1),_.x===0&&_.z===0&&(o[m]=y/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _o(t.vertices,t.indices,t.radius,t.details)}}class yl extends _o{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yl(t.radius,t.detail)}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const h=n[r],d=n[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new Mt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,r=[],s=[],o=[],a=new U,c=new _e;for(let f=0;f<=t;f++){const v=f/t;r[f]=this.getTangentAt(v,new U)}s[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(ne(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,v))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(ne(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let v=1;v<=t;v++)s[v].applyMatrix4(c.makeRotationAxis(r[v],f*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class cu extends _i{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Mt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class $f extends cu{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function uu(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const Jo=new U,rc=new uu,sc=new uu,oc=new uu;class hu extends _i{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new U){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Jo.subVectors(r[0],r[1]).add(r[0]),l=Jo);const u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Jo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),v<1e-4&&(v=x),g<1e-4&&(g=x),rc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,v,x,g),sc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,v,x,g),oc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,v,x,g)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),sc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),oc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(rc.calc(c),sc.calc(c),oc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new U().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function oh(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function Up(i,t){const e=1-i;return e*e*t}function Ip(i,t){return 2*(1-i)*i*t}function Np(i,t){return i*i*t}function Xs(i,t,e,n){return Up(i,t)+Ip(i,e)+Np(i,n)}function Fp(i,t){const e=1-i;return e*e*e*t}function Op(i,t){const e=1-i;return 3*e*e*i*t}function zp(i,t){return 3*(1-i)*i*i*t}function Bp(i,t){return i*i*i*t}function qs(i,t,e,n,r){return Fp(i,t)+Op(i,e)+zp(i,n)+Bp(i,r)}class Jf extends _i{constructor(t=new Mt,e=new Mt,n=new Mt,r=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Mt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(qs(t,r.x,s.x,o.x,a.x),qs(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zf extends _i{constructor(t=new U,e=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new U){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(qs(t,r.x,s.x,o.x,a.x),qs(t,r.y,s.y,o.y,a.y),qs(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qf extends _i{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class td extends _i{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ed extends _i{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Xs(t,r.x,s.x,o.x),Xs(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fu extends _i{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Xs(t,r.x,s.x,o.x),Xs(t,r.y,s.y,o.y),Xs(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nd extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(oh(a,c.x,l.x,h.x,u.x),oh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new Mt().fromArray(r))}return this}}var kp=Object.freeze({__proto__:null,ArcCurve:$f,CatmullRomCurve3:hu,CubicBezierCurve:Jf,CubicBezierCurve3:Zf,EllipseCurve:cu,LineCurve:Qf,LineCurve3:td,QuadraticBezierCurve:ed,QuadraticBezierCurve3:fu,SplineCurve:nd});class Nr extends _o{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Nr(t.radius,t.detail)}}class xo extends Re{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=ne(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/e,u=new U,d=new Mt,f=new U,v=new U,x=new U;let g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(v)}for(let S=0;S<=e;S++){const m=n+S*h*r,_=Math.sin(m),y=Math.cos(m);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*y,o.push(u.x,u.y,u.z),d.x=S/e,d.y=E/(t.length-1),a.push(d.x,d.y);const R=c[3*E+0]*_,C=c[3*E+1],M=c[3*E+0]*y;l.push(R,C,M)}}for(let S=0;S<e;S++)for(let m=0;m<t.length-1;m++){const _=m+S*t.length,y=_,E=_+t.length,R=_+t.length+1,C=_+1;s.push(y,E,C),s.push(R,C,E)}this.setIndex(s),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xo(t.points,t.segments,t.phiStart,t.phiLength)}}class un extends Re{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=t/a,d=e/c,f=[],v=[],x=[],g=[];for(let p=0;p<h;p++){const S=p*d-o;for(let m=0;m<l;m++){const _=m*u-s;v.push(_,-S,0),x.push(0,0,1),g.push(m/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const m=S+l*p,_=S+l*(p+1),y=S+1+l*(p+1),E=S+1+l*p;f.push(m,_,E),f.push(_,y,E)}this.setIndex(f),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}class yo extends Re{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/r,f=new U,v=new Mt;for(let x=0;x<=r;x++){for(let g=0;g<=n;g++){const p=s+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,h.push(v.x,v.y)}u+=d}for(let x=0;x<r;x++){const g=x*(n+1);for(let p=0;p<n;p++){const S=p+g,m=S,_=S+n+1,y=S+n+2,E=S+1;a.push(m,_,E),a.push(_,y,E)}}this.setIndex(a),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class si extends Re{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new U,d=new U,f=[],v=[],x=[],g=[];for(let p=0;p<=n;p++){const S=[],m=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){const E=y/e;u.x=-t*Math.cos(r+E*s)*Math.sin(o+m*a),u.y=t*Math.cos(o+m*a),u.z=t*Math.sin(r+E*s)*Math.sin(o+m*a),v.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(E+_,1-m),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const m=h[p][S+1],_=h[p][S],y=h[p+1][S],E=h[p+1][S+1];(p!==0||o>0)&&f.push(m,_,E),(p!==n-1||c<Math.PI)&&f.push(_,y,E)}this.setIndex(f),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mi extends Re{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let v=0;v<=r;v++){const x=v/r*s,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(v/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=r;v++){const x=(r+1)*f+v-1,g=(r+1)*(f-1)+v-1,p=(r+1)*(f-1)+v,S=(r+1)*f+v;o.push(x,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ml extends Re{constructor(t=new fu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,c=new U,l=new Mt;let h=new U;const u=[],d=[],f=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function x(){for(let m=0;m<e;m++)g(m);g(s===!1?e:0),S(),p()}function g(m){h=t.getPointAt(m/e,h);const _=o.normals[m],y=o.binormals[m];for(let E=0;E<=r;E++){const R=E/r*Math.PI*2,C=Math.sin(R),M=-Math.cos(R);c.x=M*_.x+C*y.x,c.y=M*_.y+C*y.y,c.z=M*_.z+C*y.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let m=1;m<=e;m++)for(let _=1;_<=r;_++){const y=(r+1)*(m-1)+(_-1),E=(r+1)*m+(_-1),R=(r+1)*m+_,C=(r+1)*(m-1)+_;v.push(y,E,C),v.push(E,R,C)}}function S(){for(let m=0;m<=e;m++)for(let _=0;_<=r;_++)l.x=m/e,l.y=_/r,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ml(new kp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Qe extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class id extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rd extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const sa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class sd{constructor(t,e,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],v=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const od=new sd;class Sl{constructor(t){this.manager=t!==void 0?t:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";const is=new WeakMap;class ad extends Sl{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=sa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=is.get(o);u===void 0&&(u=[],is.set(o,u)),u.push({onLoad:e,onError:r})}return o}const a=no("img");function c(){h(),e&&e(this);const u=is.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}is.delete(this),s.manager.itemEnd(t)}function l(u){h(),r&&r(u),sa.remove(`image:${t}`);const d=is.get(this)||[];for(let f=0;f<d.length;f++){const v=d[f];v.onError&&v.onError(u)}is.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),sa.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class du extends Sl{constructor(t){super(t)}load(t,e,n,r){const s=new Xe,o=new ad(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}}class pu extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class mu extends pu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ac=new _e,ah=new U,lh=new U;class Vp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gl,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(ah),lh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lh),e.updateMatrixWorld(),ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class gu extends iu{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Hp extends Vp{constructor(){super(new gu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qa extends pu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Hp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ld extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function ch(i,t,e,n){const r=Gp(n);switch(e){case Yc:return i*t;case ll:return i*t/r.components*r.byteLength;case cl:return i*t/r.components*r.byteLength;case Kc:return i*t*2/r.components*r.byteLength;case ul:return i*t*2/r.components*r.byteLength;case jc:return i*t*3/r.components*r.byteLength;case Un:return i*t*4/r.components*r.byteLength;case hl:return i*t*4/r.components*r.byteLength;case Bs:case ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vs:case Hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case Sa:case Ea:return Math.max(i,8)*Math.max(t,8)/2;case wa:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ga:case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ja:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gp(i){switch(i){case ri:case Gc:return{byteLength:1,components:1};case cs:case Wc:case Fr:return{byteLength:2,components:1};case ol:case al:return{byteLength:2,components:4};case rr:case sl:case ti:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rl);function cd(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Wp(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],x=u[f];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,Zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gm=`vec3 transformedNormal = objectNormal;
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
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pm=`#ifdef USE_FOG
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
#endif`,Lm=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fm=`uniform bool receiveShadow;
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
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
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
#endif`,Gm=`struct PhysicalMaterial {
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
}`,Wm=`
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t0=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d0=`#ifdef USE_NORMALMAP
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
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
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
#endif`,_0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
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
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C0=`float getShadowMask() {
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
}`,P0=`#ifdef USE_SKINNING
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
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const W0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j0=`varying vec3 vWorldDirection;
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
}`,$0=`#include <common>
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
}`,J0=`#if DEPTH_PACKING == 3200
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
}`,Z0=`#define DISTANCE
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
}`,Q0=`#define DISTANCE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`uniform float scale;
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
}`,ig=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,hg=`#define NORMAL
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
}`,dg=`#define PHONG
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
}`,pg=`#define STANDARD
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
}`,mg=`#define STANDARD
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
}`,gg=`#define TOON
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
}`,yg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Xp,alphahash_pars_fragment:qp,alphamap_fragment:Yp,alphamap_pars_fragment:jp,alphatest_fragment:Kp,alphatest_pars_fragment:$p,aomap_fragment:Jp,aomap_pars_fragment:Zp,batching_pars_vertex:Qp,batching_vertex:tm,begin_vertex:em,beginnormal_vertex:nm,bsdfs:im,iridescence_fragment:rm,bumpmap_pars_fragment:sm,clipping_planes_fragment:om,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:lm,clipping_planes_vertex:cm,color_fragment:um,color_pars_fragment:hm,color_pars_vertex:fm,color_vertex:dm,common:pm,cube_uv_reflection_fragment:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:vm,displacementmap_vertex:_m,emissivemap_fragment:xm,emissivemap_pars_fragment:ym,colorspace_fragment:Mm,colorspace_pars_fragment:Sm,envmap_fragment:bm,envmap_common_pars_fragment:Em,envmap_pars_fragment:Tm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Om,envmap_vertex:Am,fog_vertex:Rm,fog_pars_vertex:Cm,fog_fragment:Pm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Um,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Nm,lights_pars_begin:Fm,lights_toon_fragment:zm,lights_toon_pars_fragment:Bm,lights_phong_fragment:km,lights_phong_pars_fragment:Vm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Wm,lights_fragment_maps:Xm,lights_fragment_end:qm,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:$m,map_fragment:Jm,map_pars_fragment:Zm,map_particle_fragment:Qm,map_particle_pars_fragment:t0,metalnessmap_fragment:e0,metalnessmap_pars_fragment:n0,morphinstance_vertex:i0,morphcolor_vertex:r0,morphnormal_vertex:s0,morphtarget_pars_vertex:o0,morphtarget_vertex:a0,normal_fragment_begin:l0,normal_fragment_maps:c0,normal_pars_fragment:u0,normal_pars_vertex:h0,normal_vertex:f0,normalmap_pars_fragment:d0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:v0,opaque_fragment:_0,packing:x0,premultiplied_alpha_fragment:y0,project_vertex:M0,dithering_fragment:S0,dithering_pars_fragment:b0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:A0,shadowmap_vertex:R0,shadowmask_pars_fragment:C0,skinbase_vertex:P0,skinning_pars_vertex:D0,skinning_vertex:L0,skinnormal_vertex:U0,specularmap_fragment:I0,specularmap_pars_fragment:N0,tonemapping_fragment:F0,tonemapping_pars_fragment:O0,transmission_fragment:z0,transmission_pars_fragment:B0,uv_pars_fragment:k0,uv_pars_vertex:V0,uv_vertex:H0,worldpos_vertex:G0,background_vert:W0,background_frag:X0,backgroundCube_vert:q0,backgroundCube_frag:Y0,cube_vert:j0,cube_frag:K0,depth_vert:$0,depth_frag:J0,distanceRGBA_vert:Z0,distanceRGBA_frag:Q0,equirect_vert:tg,equirect_frag:eg,linedashed_vert:ng,linedashed_frag:ig,meshbasic_vert:rg,meshbasic_frag:sg,meshlambert_vert:og,meshlambert_frag:ag,meshmatcap_vert:lg,meshmatcap_frag:cg,meshnormal_vert:ug,meshnormal_frag:hg,meshphong_vert:fg,meshphong_frag:dg,meshphysical_vert:pg,meshphysical_frag:mg,meshtoon_vert:gg,meshtoon_frag:vg,points_vert:_g,points_frag:xg,shadow_vert:yg,shadow_frag:Mg,sprite_vert:Sg,sprite_frag:bg},pt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},$n={basic:{uniforms:pn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:pn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:pn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:pn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:pn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:pn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:pn([pt.points,pt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:pn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:pn([pt.common,pt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:pn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:pn([pt.sprite,pt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:pn([pt.common,pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:pn([pt.lights,pt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};$n.physical={uniforms:pn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Zo={r:0,b:0,g:0},mr=new Xn,Eg=new _e;function Tg(i,t,e,n,r,s,o){const a=new Yt(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function v(m){let _=m.isScene===!0?m.background:null;return _&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_}function x(m){let _=!1;const y=v(m);y===null?p(a,c):y&&y.isColor&&(p(y,1),_=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(m,_){const y=v(_);y&&(y.isCubeTexture||y.mapping===po)?(h===void 0&&(h=new Fe(new ki(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:ds($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),mr.copy(_.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(mr)),h.material.toneMapped=de.getTransfer(y.colorSpace)!==Me,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Fe(new un(2,2),new Nn({name:"BackgroundMaterial",uniforms:ds($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=de.getTransfer(y.colorSpace)!==Me,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function p(m,_){m.getRGB(Zo,Vf(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,_,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,_=1){a.set(m),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,p(a,c)},render:x,addToRenderList:g,dispose:S}}function wg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(b,T,D,z,W){let G=!1;const X=u(z,D,T);s!==X&&(s=X,l(s.object)),G=f(b,z,D,W),G&&v(b,z,D,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(b,T,D,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,T,D){const z=D.wireframe===!0;let W=n[b.id];W===void 0&&(W={},n[b.id]=W);let G=W[T.id];G===void 0&&(G={},W[T.id]=G);let X=G[z];return X===void 0&&(X=d(c()),G[z]=X),X}function d(b){const T=[],D=[],z=[];for(let W=0;W<e;W++)T[W]=0,D[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:z,object:b,attributes:{},index:null}}function f(b,T,D,z){const W=s.attributes,G=T.attributes;let X=0;const F=D.getAttributes();for(const k in F)if(F[k].location>=0){const rt=W[k];let lt=G[k];if(lt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor)),rt===void 0||rt.attribute!==lt||lt&&rt.data!==lt.data)return!0;X++}return s.attributesNum!==X||s.index!==z}function v(b,T,D,z){const W={},G=T.attributes;let X=0;const F=D.getAttributes();for(const k in F)if(F[k].location>=0){let rt=G[k];rt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor));const lt={};lt.attribute=rt,rt&&rt.data&&(lt.data=rt.data),W[k]=lt,X++}s.attributes=W,s.attributesNum=X,s.index=z}function x(){const b=s.newAttributes;for(let T=0,D=b.length;T<D;T++)b[T]=0}function g(b){p(b,0)}function p(b,T){const D=s.newAttributes,z=s.enabledAttributes,W=s.attributeDivisors;D[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),W[b]!==T&&(i.vertexAttribDivisor(b,T),W[b]=T)}function S(){const b=s.newAttributes,T=s.enabledAttributes;for(let D=0,z=T.length;D<z;D++)T[D]!==b[D]&&(i.disableVertexAttribArray(D),T[D]=0)}function m(b,T,D,z,W,G,X){X===!0?i.vertexAttribIPointer(b,T,D,W,G):i.vertexAttribPointer(b,T,D,z,W,G)}function _(b,T,D,z){x();const W=z.attributes,G=D.getAttributes(),X=T.defaultAttributeValues;for(const F in G){const k=G[F];if(k.location>=0){let J=W[F];if(J===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){const rt=J.normalized,lt=J.itemSize,zt=t.get(J);if(zt===void 0)continue;const le=zt.buffer,Xt=zt.type,ie=zt.bytesPerElement,q=Xt===i.INT||Xt===i.UNSIGNED_INT||J.gpuType===sl;if(J.isInterleavedBufferAttribute){const K=J.data,mt=K.stride,_t=J.offset;if(K.isInstancedInterleavedBuffer){for(let At=0;At<k.locationSize;At++)p(k.location+At,K.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let At=0;At<k.locationSize;At++)g(k.location+At);i.bindBuffer(i.ARRAY_BUFFER,le);for(let At=0;At<k.locationSize;At++)m(k.location+At,lt/k.locationSize,Xt,rt,mt*ie,(_t+lt/k.locationSize*At)*ie,q)}else{if(J.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)p(k.location+K,J.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let K=0;K<k.locationSize;K++)g(k.location+K);i.bindBuffer(i.ARRAY_BUFFER,le);for(let K=0;K<k.locationSize;K++)m(k.location+K,lt/k.locationSize,Xt,rt,lt*ie,lt/k.locationSize*K*ie,q)}}else if(X!==void 0){const rt=X[F];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(k.location,rt);break;case 3:i.vertexAttrib3fv(k.location,rt);break;case 4:i.vertexAttrib4fv(k.location,rt);break;default:i.vertexAttrib1fv(k.location,rt)}}}}S()}function y(){C();for(const b in n){const T=n[b];for(const D in T){const z=T[D];for(const W in z)h(z[W].object),delete z[W];delete T[D]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const T=n[b.id];for(const D in T){const z=T[D];for(const W in z)h(z[W].object),delete z[W];delete T[D]}delete n[b.id]}function R(b){for(const T in n){const D=n[T];if(D[b.id]===void 0)continue;const z=D[b.id];for(const W in z)h(z[W].object),delete z[W];delete D[b.id]}}function C(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function Ag(i,t,e){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<l.length;v++)o(l[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let v=0;for(let x=0;x<u;x++)v+=h[x]*d[x];e.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Un&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const C=R===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ri&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ti&&!C)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=v>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:y,maxSamples:E}}function Cg(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new $i,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!r||v===null||v.length===0||s&&!g)s?h(null):l();else{const S=s?0:n,m=S*4;let _=p.clippingState||null;c.value=_,_=h(v,d,m,f);for(let y=0;y!==m;++y)_[y]=e[y];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,v){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=c.value,v!==!0||g===null){const p=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let m=0,_=f;m!==x;++m,_+=4)o.copy(u[m]).applyMatrix4(S,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Pg(i){let t=new WeakMap;function e(o,a){return a===ya?o.mapping=Lr:a===Ma&&(o.mapping=Ur),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ya||a===Ma)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Wf(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const as=4,uh=[.125,.215,.35,.446,.526,.582],br=20,lc=new gu,hh=new Yt;let cc=null,uc=0,hc=0,fc=!1;const Sr=(1+Math.sqrt(5))/2,rs=1/Sr,fh=[new U(-Sr,rs,0),new U(Sr,rs,0),new U(-rs,0,Sr),new U(rs,0,Sr),new U(0,Sr,-rs),new U(0,Sr,rs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Dg=new U;class Lc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=Dg}=s;cc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cc,uc,hc),this._renderer.xr.enabled=fc,t.scissorTest=!1,Qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Lr||t.mapping===Ur?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Fr,format:Un,colorSpace:Ir,depthBuffer:!1},r=dh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lg(s)),this._blurMaterial=Ug(s,t,e)}return r}_compileMaterial(t){const e=new Fe(this._lodPlanes[0],t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,n,r,s){const c=new Dn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(hh),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const x=new Ie({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new Fe(new ki,x);let p=!1;const S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(hh),p=!0);for(let m=0;m<6;m++){const _=m%3;_===0?(c.up.set(0,l[m],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[m],s.y,s.z)):_===1?(c.up.set(0,0,l[m]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[m],s.z)):(c.up.set(0,l[m],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[m]));const y=this._cubeSize;Qo(r,_*y,m>2?y:0,y,y),u.setRenderTarget(r),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Lr||t.mapping===Ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Qo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,lc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=fh[(r-s-1)%fh.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Fe(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*br-1),x=s/v,g=isFinite(s)?1+Math.floor(h*x):br;g>br&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${br}`);const p=[];let S=0;for(let R=0;R<br;++R){const C=R/x,M=Math.exp(-C*C/2);p.push(M),R===0?S+=M:R<g&&(S+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:m}=this;d.dTheta.value=v,d.mipInt.value=m-n;const _=this._sizeLods[r],y=3*_*(r>m-as?r-m+as:0),E=4*(this._cubeSize-_);Qo(e,y,E,3*_,2*_),c.setRenderTarget(e),c.render(u,lc)}}function Lg(i){const t=[],e=[],n=[];let r=i;const s=i-as+1+uh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-as?c=uh[o-i+as-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,x=3,g=2,p=1,S=new Float32Array(x*v*f),m=new Float32Array(g*v*f),_=new Float32Array(p*v*f);for(let E=0;E<f;E++){const R=E%3*2/3-1,C=E>2?0:-1,M=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];S.set(M,x*v*E),m.set(d,g*v*E);const b=[E,E,E,E,E,E];_.set(b,p*v*E)}const y=new Re;y.setAttribute("position",new gn(S,x)),y.setAttribute("uv",new gn(m,g)),y.setAttribute("faceIndex",new gn(_,p)),t.push(y),r>as&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dh(i,t,e){const n=new sr(i,t,e);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qo(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Ug(i,t,e){const n=new Float32Array(br),r=new U(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vu(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function ph(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vu(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function mh(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function vu(){return`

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
	`}function Ig(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ya||c===Ma,h=c===Lr||c===Ur;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Lc(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new Lc(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ng(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&io("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Fg(i,t,e,n){const r={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,v=u.attributes.position;let x=0;if(f!==null){const S=f.array;x=f.version;for(let m=0,_=S.length;m<_;m+=3){const y=S[m+0],E=S[m+1],R=S[m+2];d.push(y,E,E,R,R,y)}}else if(v!==void 0){const S=v.array;x=v.version;for(let m=0,_=S.length/3-1;m<_;m+=3){const y=m+0,E=m+1,R=m+2;d.push(y,E,E,R,R,y)}}else return;const g=new(If(d)?nu:eu)(d,1);g.version=x;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Og(i,t,e){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*o),e.update(f,n,1)}function l(d,f,v){v!==0&&(i.drawElementsInstanced(n,f,s,d*o,v),e.update(f,n,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,v);let g=0;for(let p=0;p<v;p++)g+=f[p];e.update(g,n,1)}function u(d,f,v,x){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,v);let p=0;for(let S=0;S<v;S++)p+=f[S]*x[S];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Bg(i,t,e){const n=new WeakMap,r=new Ne;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],m=a.morphAttributes.color||[];let _=0;v===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let y=a.attributes.position.count*_,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const R=new Float32Array(y*E*4*u),C=new Qc(R,y,E,u);C.type=ti,C.needsUpdate=!0;const M=_*4;for(let T=0;T<u;T++){const D=p[T],z=S[T],W=m[T],G=y*E*4*T;for(let X=0;X<D.count;X++){const F=X*M;v===!0&&(r.fromBufferAttribute(D,X),R[G+F+0]=r.x,R[G+F+1]=r.y,R[G+F+2]=r.z,R[G+F+3]=0),x===!0&&(r.fromBufferAttribute(z,X),R[G+F+4]=r.x,R[G+F+5]=r.y,R[G+F+6]=r.z,R[G+F+7]=0),g===!0&&(r.fromBufferAttribute(W,X),R[G+F+8]=r.x,R[G+F+9]=r.y,R[G+F+10]=r.z,R[G+F+11]=W.itemSize===4?r.w:1)}}d={count:u,texture:C,size:new Mt(y,E)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let v=0;for(let g=0;g<l.length;g++)v+=l[g];const x=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function kg(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const ud=new Xe,gh=new au(1,1),hd=new Qc,fd=new zf,dd=new ru,vh=[],_h=[],xh=new Float32Array(16),yh=new Float32Array(9),Mh=new Float32Array(4);function _s(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=vh[r];if(s===void 0&&(s=new Float32Array(r),vh[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bl(i,t){let e=_h[t];e===void 0&&(e=new Int32Array(t),_h[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function Gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function Wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function Xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Mh.set(n),i.uniformMatrix2fv(this.addr,!1,Mh),Ye(e,n)}}function qg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;yh.set(n),i.uniformMatrix3fv(this.addr,!1,yh),Ye(e,n)}}function Yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;xh.set(n),i.uniformMatrix4fv(this.addr,!1,xh),Ye(e,n)}}function jg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function $g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function Jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function Zg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function t1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function e1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function n1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(gh.compareFunction=Jc,s=gh):s=ud,e.setTexture2D(t||s,r)}function i1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||fd,r)}function r1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||dd,r)}function s1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||hd,r)}function o1(i){switch(i){case 5126:return Vg;case 35664:return Hg;case 35665:return Gg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return jg;case 35667:case 35671:return Kg;case 35668:case 35672:return $g;case 35669:case 35673:return Jg;case 5125:return Zg;case 36294:return Qg;case 36295:return t1;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return s1}}function a1(i,t){i.uniform1fv(this.addr,t)}function l1(i,t){const e=_s(t,this.size,2);i.uniform2fv(this.addr,e)}function c1(i,t){const e=_s(t,this.size,3);i.uniform3fv(this.addr,e)}function u1(i,t){const e=_s(t,this.size,4);i.uniform4fv(this.addr,e)}function h1(i,t){const e=_s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function f1(i,t){const e=_s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function d1(i,t){const e=_s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function p1(i,t){i.uniform1iv(this.addr,t)}function m1(i,t){i.uniform2iv(this.addr,t)}function g1(i,t){i.uniform3iv(this.addr,t)}function v1(i,t){i.uniform4iv(this.addr,t)}function _1(i,t){i.uniform1uiv(this.addr,t)}function x1(i,t){i.uniform2uiv(this.addr,t)}function y1(i,t){i.uniform3uiv(this.addr,t)}function M1(i,t){i.uniform4uiv(this.addr,t)}function S1(i,t,e){const n=this.cache,r=t.length,s=bl(e,r);qe(n,s)||(i.uniform1iv(this.addr,s),Ye(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||ud,s[o])}function b1(i,t,e){const n=this.cache,r=t.length,s=bl(e,r);qe(n,s)||(i.uniform1iv(this.addr,s),Ye(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||fd,s[o])}function E1(i,t,e){const n=this.cache,r=t.length,s=bl(e,r);qe(n,s)||(i.uniform1iv(this.addr,s),Ye(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||dd,s[o])}function T1(i,t,e){const n=this.cache,r=t.length,s=bl(e,r);qe(n,s)||(i.uniform1iv(this.addr,s),Ye(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||hd,s[o])}function w1(i){switch(i){case 5126:return a1;case 35664:return l1;case 35665:return c1;case 35666:return u1;case 35674:return h1;case 35675:return f1;case 35676:return d1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return v1;case 5125:return _1;case 36294:return x1;case 36295:return y1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return T1}}class A1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o1(e.type)}}class R1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w1(e.type)}}class C1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const dc=/(\w+)(\])?(\[|\.)?/g;function Sh(i,t){i.seq.push(t),i.map[t.id]=t}function P1(i,t,e){const n=i.name,r=n.length;for(dc.lastIndex=0;;){const s=dc.exec(n),o=dc.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Sh(e,l===void 0?new A1(a,i,t):new R1(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new C1(a),Sh(e,u)),e=u}}}class oa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);P1(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function bh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const D1=37297;let L1=0;function U1(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Eh=new Zt;function I1(i){de._getMatrix(Eh,de.workingColorSpace,i);const t=`mat3( ${Eh.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Qs:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Th(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+U1(i.getShaderSource(t),a)}else return s}function N1(i,t){const e=I1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F1(i,t){let e;switch(t){case gf:e="Linear";break;case vf:e="Reinhard";break;case _f:e="Cineon";break;case xf:e="ACESFilmic";break;case Mf:e="AgX";break;case Sf:e="Neutral";break;case yf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ta=new U;function O1(){de.getLuminanceCoefficients(ta);const i=ta.x.toFixed(4),t=ta.y.toFixed(4),e=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function B1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Os(i){return i!==""}function wh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ah(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const V1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(V1,G1)}const H1=new Map;function G1(i,t){let e=te[t];if(e===void 0){const n=H1.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uc(e)}const W1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(i){return i.replace(W1,X1)}function X1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ch(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function q1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function Y1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Lr:case Ur:t="ENVMAP_TYPE_CUBE";break;case po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ur&&(t="ENVMAP_MODE_REFRACTION"),t}function K1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vc:t="ENVMAP_BLENDING_MULTIPLY";break;case pf:t="ENVMAP_BLENDING_MIX";break;case mf:t="ENVMAP_BLENDING_ADD";break}return t}function $1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function J1(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=q1(e),l=Y1(e),h=j1(e),u=K1(e),d=$1(e),f=z1(e),v=B1(s),x=r.createProgram();let g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Os).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Os).join(`
`),p.length>0&&(p+=`
`)):(g=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),p=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?te.tonemapping_pars_fragment:"",e.toneMapping!==Di?F1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,N1("linearToOutputTexel",e.outputColorSpace),O1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Os).join(`
`)),o=Uc(o),o=wh(o,e),o=Ah(o,e),a=Uc(a),a=wh(a,e),a=Ah(a,e),o=Rh(o),a=Rh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const m=S+g+o,_=S+p+a,y=bh(r,r.VERTEX_SHADER,m),E=bh(r,r.FRAGMENT_SHADER,_);r.attachShader(x,y),r.attachShader(x,E),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(T){if(i.debug.checkShaderErrors){const D=r.getProgramInfoLog(x)||"",z=r.getShaderInfoLog(y)||"",W=r.getShaderInfoLog(E)||"",G=D.trim(),X=z.trim(),F=W.trim();let k=!0,J=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,y,E);else{const rt=Th(r,y,"vertex"),lt=Th(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+G+`
`+rt+`
`+lt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(X===""||F==="")&&(J=!1);J&&(T.diagnostics={runnable:k,programLog:G,vertexShader:{log:X,prefix:g},fragmentShader:{log:F,prefix:p}})}r.deleteShader(y),r.deleteShader(E),C=new oa(r,x),M=k1(r,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,D1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=E,this}let Z1=0;class Q1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tv(t),e.set(t,n)),n}}class tv{constructor(t){this.id=Z1++,this.code=t,this.usedTimes=0}}function ev(i,t,e,n,r,s,o){const a=new tu,c=new Q1,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,T,D,z){const W=D.fog,G=z.geometry,X=M.isMeshStandardMaterial?D.environment:null,F=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),k=F&&F.mapping===po?F.image.height:null,J=v[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,lt=rt!==void 0?rt.length:0;let zt=0;G.morphAttributes.position!==void 0&&(zt=1),G.morphAttributes.normal!==void 0&&(zt=2),G.morphAttributes.color!==void 0&&(zt=3);let le,Xt,ie,q;if(J){const ce=$n[J];le=ce.vertexShader,Xt=ce.fragmentShader}else le=M.vertexShader,Xt=M.fragmentShader,c.update(M),ie=c.getVertexShaderID(M),q=c.getFragmentShaderID(M);const K=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),_t=z.isInstancedMesh===!0,At=z.isBatchedMesh===!0,Rt=!!M.map,be=!!M.matcap,L=!!F,ge=!!M.aoMap,kt=!!M.lightMap,It=!!M.bumpMap,wt=!!M.normalMap,re=!!M.displacementMap,St=!!M.emissiveMap,$t=!!M.metalnessMap,Oe=!!M.roughnessMap,Ce=M.anisotropy>0,P=M.clearcoat>0,w=M.dispersion>0,B=M.iridescence>0,j=M.sheen>0,Q=M.transmission>0,Y=Ce&&!!M.anisotropyMap,Pt=P&&!!M.clearcoatMap,ot=P&&!!M.clearcoatNormalMap,Et=P&&!!M.clearcoatRoughnessMap,Ct=B&&!!M.iridescenceMap,st=B&&!!M.iridescenceThicknessMap,ft=j&&!!M.sheenColorMap,Ft=j&&!!M.sheenRoughnessMap,Dt=!!M.specularMap,dt=!!M.specularColorMap,Kt=!!M.specularIntensityMap,N=Q&&!!M.transmissionMap,et=Q&&!!M.thicknessMap,ct=!!M.gradientMap,vt=!!M.alphaMap,nt=M.alphaTest>0,$=!!M.alphaHash,bt=!!M.extensions;let qt=Di;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(qt=i.toneMapping);const ve={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:le,fragmentShader:Xt,defines:M.defines,customVertexShaderID:ie,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:At,batchingColor:At&&z._colorsTexture!==null,instancing:_t,instancingColor:_t&&z.instanceColor!==null,instancingMorph:_t&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ir,alphaToCoverage:!!M.alphaToCoverage,map:Rt,matcap:be,envMap:L,envMapMode:L&&F.mapping,envMapCubeUVHeight:k,aoMap:ge,lightMap:kt,bumpMap:It,normalMap:wt,displacementMap:d&&re,emissiveMap:St,normalMapObjectSpace:wt&&M.normalMapType===wf,normalMapTangentSpace:wt&&M.normalMapType===$c,metalnessMap:$t,roughnessMap:Oe,anisotropy:Ce,anisotropyMap:Y,clearcoat:P,clearcoatMap:Pt,clearcoatNormalMap:ot,clearcoatRoughnessMap:Et,dispersion:w,iridescence:B,iridescenceMap:Ct,iridescenceThicknessMap:st,sheen:j,sheenColorMap:ft,sheenRoughnessMap:Ft,specularMap:Dt,specularColorMap:dt,specularIntensityMap:Kt,transmission:Q,transmissionMap:N,thicknessMap:et,gradientMap:ct,opaque:M.transparent===!1&&M.blending===Rr&&M.alphaToCoverage===!1,alphaMap:vt,alphaTest:nt,alphaHash:$,combine:M.combine,mapUv:Rt&&x(M.map.channel),aoMapUv:ge&&x(M.aoMap.channel),lightMapUv:kt&&x(M.lightMap.channel),bumpMapUv:It&&x(M.bumpMap.channel),normalMapUv:wt&&x(M.normalMap.channel),displacementMapUv:re&&x(M.displacementMap.channel),emissiveMapUv:St&&x(M.emissiveMap.channel),metalnessMapUv:$t&&x(M.metalnessMap.channel),roughnessMapUv:Oe&&x(M.roughnessMap.channel),anisotropyMapUv:Y&&x(M.anisotropyMap.channel),clearcoatMapUv:Pt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(M.sheenRoughnessMap.channel),specularMapUv:Dt&&x(M.specularMap.channel),specularColorMapUv:dt&&x(M.specularColorMap.channel),specularIntensityMapUv:Kt&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:et&&x(M.thicknessMap.channel),alphaMapUv:vt&&x(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(wt||Ce),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Rt||vt),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:zt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:Rt&&M.map.isVideoTexture===!0&&de.getTransfer(M.map.colorSpace)===Me,decodeVideoTextureEmissive:St&&M.emissiveMap.isVideoTexture===!0&&de.getTransfer(M.emissiveMap.colorSpace)===Me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ke,flipSided:M.side===We,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:bt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&M.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const T in M.defines)b.push(T),b.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(S(b,M),m(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function m(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const b=v[M.type];let T;if(b){const D=$n[b];T=Hf.clone(D.uniforms)}else T=M.uniforms;return T}function y(M,b){let T;for(let D=0,z=h.length;D<z;D++){const W=h[D];if(W.cacheKey===b){T=W,++T.usedTimes;break}}return T===void 0&&(T=new J1(i,b,M,s),h.push(T)),T}function E(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:y,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:C}}function nv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ph(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dh(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(u,d,f,v,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,v,x,g){const p=o(u,d,f,v,x,g);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):e.push(p)}function c(u,d,f,v,x,g){const p=o(u,d,f,v,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||iv),n.length>1&&n.sort(d||Ph),r.length>1&&r.sort(d||Ph)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function rv(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Dh,i.set(n,[o])):r>=s.length?(o=new Dh,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Yt};break;case"SpotLight":e={position:new U,direction:new U,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function ov(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let av=0;function lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cv(i){const t=new sv,e=ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const r=new U,s=new _e,o=new _e;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,v=0,x=0,g=0,p=0,S=0,m=0,_=0,y=0,E=0,R=0;l.sort(lv);for(let M=0,b=l.length;M<b;M++){const T=l[M],D=T.color,z=T.intensity,W=T.distance,G=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=D.r*z,u+=D.g*z,d+=D.b*z;else if(T.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(T.sh.coefficients[X],z);R++}else if(T.isDirectionalLight){const X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const F=T.shadow,k=e.get(T);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=T.shadow.matrix,S++}n.directional[f]=X,f++}else if(T.isSpotLight){const X=t.get(T);X.position.setFromMatrixPosition(T.matrixWorld),X.color.copy(D).multiplyScalar(z),X.distance=W,X.coneCos=Math.cos(T.angle),X.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),X.decay=T.decay,n.spot[x]=X;const F=T.shadow;if(T.map&&(n.spotLightMap[y]=T.map,y++,F.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[x]=F.matrix,T.castShadow){const k=e.get(T);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=G,_++}x++}else if(T.isRectAreaLight){const X=t.get(T);X.color.copy(D).multiplyScalar(z),X.halfWidth.set(T.width*.5,0,0),X.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=X,g++}else if(T.isPointLight){const X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),X.distance=T.distance,X.decay=T.decay,T.castShadow){const F=T.shadow,k=e.get(T);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=G,n.pointShadowMatrix[v]=T.shadow.matrix,m++}n.point[v]=X,v++}else if(T.isHemisphereLight){const X=t.get(T);X.skyColor.copy(T.color).multiplyScalar(z),X.groundColor.copy(T.groundColor).multiplyScalar(z),n.hemi[p]=X,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==v||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==m||C.numSpotShadows!==_||C.numSpotMaps!==y||C.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=_+y-E,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,C.directionalLength=f,C.pointLength=v,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=m,C.numSpotShadows=_,C.numSpotMaps=y,C.numLightProbes=R,n.version=av++)}function c(l,h){let u=0,d=0,f=0,v=0,x=0;const g=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const m=l[p];if(m.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),u++}else if(m.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),f++}else if(m.isRectAreaLight){const _=n.rectArea[v];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(m.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(m.width*.5,0,0),_.halfHeight.set(0,m.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),v++}else if(m.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),d++}else if(m.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(m.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Lh(i){const t=new cv(i),e=[],n=[];function r(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function uv(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Lh(i),t.set(r,[a])):s>=o.length?(a=new Lh(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`;function dv(i,t,e){let n=new gl;const r=new Mt,s=new Mt,o=new Ne,a=new id({depthPacking:Tf}),c=new rd,l={},h=e.maxTextureSize,u={[Fi]:We,[We]:Fi,[ke]:ke},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:hv,fragmentShader:fv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new Re;v.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Fe(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let p=this.type;this.render=function(E,R,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const M=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(di),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=p!==li&&this.type===li,W=p===li&&this.type!==li;for(let G=0,X=E.length;G<X;G++){const F=E[G],k=F.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const J=k.getFrameExtents();if(r.multiply(J),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/J.x),r.x=s.x*J.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/J.y),r.y=s.y*J.y,k.mapSize.y=s.y)),k.map===null||z===!0||W===!0){const lt=this.type!==li?{minFilter:wn,magFilter:wn}:{};k.map!==null&&k.map.dispose(),k.map=new sr(r.x,r.y,lt),k.map.texture.name=F.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const rt=k.getViewportCount();for(let lt=0;lt<rt;lt++){const zt=k.getViewport(lt);o.set(s.x*zt.x,s.y*zt.y,s.x*zt.z,s.y*zt.w),D.viewport(o),k.updateMatrices(F,lt),n=k.getFrustum(),_(R,C,k.camera,F,this.type)}k.isPointLightShadow!==!0&&this.type===li&&S(k,C),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,T)};function S(E,R){const C=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new sr(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,C,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,C,f,x,null)}function m(E,R,C,M){let b=null;const T=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)b=T;else if(b=C.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const D=b.uuid,z=R.uuid;let W=l[D];W===void 0&&(W={},l[D]=W);let G=W[z];G===void 0&&(G=b.clone(),W[z]=G,R.addEventListener("dispose",y)),b=G}if(b.visible=R.visible,b.wireframe=R.wireframe,M===li?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=i.properties.get(b);D.light=C}return b}function _(E,R,C,M,b){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===li)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const z=t.update(E),W=E.material;if(Array.isArray(W)){const G=z.groups;for(let X=0,F=G.length;X<F;X++){const k=G[X],J=W[k.materialIndex];if(J&&J.visible){const rt=m(E,J,M,b);E.onBeforeShadow(i,E,R,C,z,rt,k),i.renderBufferDirect(C,null,z,rt,E,k),E.onAfterShadow(i,E,R,C,z,rt,k)}}}else if(W.visible){const G=m(E,W,M,b);E.onBeforeShadow(i,E,R,C,z,G,null),i.renderBufferDirect(C,null,z,G,E,null),E.onAfterShadow(i,E,R,C,z,G,null)}}const D=E.children;for(let z=0,W=D.length;z<W;z++)_(D[z],R,C,M,b)}function y(E){E.target.removeEventListener("dispose",y);for(const C in l){const M=l[C],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const pv={[da]:pa,[ma]:_a,[ga]:xa,[Dr]:va,[pa]:da,[_a]:ma,[xa]:ga,[va]:Dr};function mv(i,t){function e(){let N=!1;const et=new Ne;let ct=null;const vt=new Ne(0,0,0,0);return{setMask:function(nt){ct!==nt&&!N&&(i.colorMask(nt,nt,nt,nt),ct=nt)},setLocked:function(nt){N=nt},setClear:function(nt,$,bt,qt,ve){ve===!0&&(nt*=qt,$*=qt,bt*=qt),et.set(nt,$,bt,qt),vt.equals(et)===!1&&(i.clearColor(nt,$,bt,qt),vt.copy(et))},reset:function(){N=!1,ct=null,vt.set(-1,0,0,0)}}}function n(){let N=!1,et=!1,ct=null,vt=null,nt=null;return{setReversed:function($){if(et!==$){const bt=t.get("EXT_clip_control");$?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),et=$;const qt=nt;nt=null,this.setClear(qt)}},getReversed:function(){return et},setTest:function($){$?K(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function($){ct!==$&&!N&&(i.depthMask($),ct=$)},setFunc:function($){if(et&&($=pv[$]),vt!==$){switch($){case da:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=$}},setLocked:function($){N=$},setClear:function($){nt!==$&&(et&&($=1-$),i.clearDepth($),nt=$)},reset:function(){N=!1,ct=null,vt=null,nt=null,et=!1}}}function r(){let N=!1,et=null,ct=null,vt=null,nt=null,$=null,bt=null,qt=null,ve=null;return{setTest:function(ce){N||(ce?K(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(ce){et!==ce&&!N&&(i.stencilMask(ce),et=ce)},setFunc:function(ce,qn,_n){(ct!==ce||vt!==qn||nt!==_n)&&(i.stencilFunc(ce,qn,_n),ct=ce,vt=qn,nt=_n)},setOp:function(ce,qn,_n){($!==ce||bt!==qn||qt!==_n)&&(i.stencilOp(ce,qn,_n),$=ce,bt=qn,qt=_n)},setLocked:function(ce){N=ce},setClear:function(ce){ve!==ce&&(i.clearStencil(ce),ve=ce)},reset:function(){N=!1,et=null,ct=null,vt=null,nt=null,$=null,bt=null,qt=null,ve=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],v=null,x=!1,g=null,p=null,S=null,m=null,_=null,y=null,E=null,R=new Yt(0,0,0),C=0,M=!1,b=null,T=null,D=null,z=null,W=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,F=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=F>=2);let J=null,rt={};const lt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),le=new Ne().fromArray(lt),Xt=new Ne().fromArray(zt);function ie(N,et,ct,vt){const nt=new Uint8Array(4),$=i.createTexture();i.bindTexture(N,$),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<ct;bt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(et+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return $}const q={};q[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Dr),It(!1),wt(Tc),K(i.CULL_FACE),ge(di);function K(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function mt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function _t(N,et){return u[N]!==et?(i.bindFramebuffer(N,et),u[N]=et,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=et),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=et),!0):!1}function At(N,et){let ct=f,vt=!1;if(N){ct=d.get(et),ct===void 0&&(ct=[],d.set(et,ct));const nt=N.textures;if(ct.length!==nt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let $=0,bt=nt.length;$<bt;$++)ct[$]=i.COLOR_ATTACHMENT0+$;ct.length=nt.length,vt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ct)}function Rt(N){return v!==N?(i.useProgram(N),v=N,!0):!1}const be={[Ji]:i.FUNC_ADD,[$h]:i.FUNC_SUBTRACT,[Jh]:i.FUNC_REVERSE_SUBTRACT};be[Zh]=i.MIN,be[Qh]=i.MAX;const L={[tf]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[ha]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[sf]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[hf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(N,et,ct,vt,nt,$,bt,qt,ve,ce){if(N===di){x===!0&&(mt(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),N!==Kh){if(N!==g||ce!==M){if((p!==Ji||_!==Ji)&&(i.blendEquation(i.FUNC_ADD),p=Ji,_=Ji),ce)switch(N){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,m=null,y=null,E=null,R.set(0,0,0),C=0,g=N,M=ce}return}nt=nt||et,$=$||ct,bt=bt||vt,(et!==p||nt!==_)&&(i.blendEquationSeparate(be[et],be[nt]),p=et,_=nt),(ct!==S||vt!==m||$!==y||bt!==E)&&(i.blendFuncSeparate(L[ct],L[vt],L[$],L[bt]),S=ct,m=vt,y=$,E=bt),(qt.equals(R)===!1||ve!==C)&&(i.blendColor(qt.r,qt.g,qt.b,ve),R.copy(qt),C=ve),g=N,M=!1}function kt(N,et){N.side===ke?mt(i.CULL_FACE):K(i.CULL_FACE);let ct=N.side===We;et&&(ct=!ct),It(ct),N.blending===Rr&&N.transparent===!1?ge(di):ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const vt=N.stencilWrite;a.setTest(vt),vt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),St(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function wt(N){N!==qh?(K(i.CULL_FACE),N!==T&&(N===Tc?i.cullFace(i.BACK):N===Yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),T=N}function re(N){N!==D&&(X&&i.lineWidth(N),D=N)}function St(N,et,ct){N?(K(i.POLYGON_OFFSET_FILL),(z!==et||W!==ct)&&(i.polygonOffset(et,ct),z=et,W=ct)):mt(i.POLYGON_OFFSET_FILL)}function $t(N){N?K(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function Oe(N){N===void 0&&(N=i.TEXTURE0+G-1),J!==N&&(i.activeTexture(N),J=N)}function Ce(N,et,ct){ct===void 0&&(J===null?ct=i.TEXTURE0+G-1:ct=J);let vt=rt[ct];vt===void 0&&(vt={type:void 0,texture:void 0},rt[ct]=vt),(vt.type!==N||vt.texture!==et)&&(J!==ct&&(i.activeTexture(ct),J=ct),i.bindTexture(N,et||q[N]),vt.type=N,vt.texture=et)}function P(){const N=rt[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(N){le.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),le.copy(N))}function Ft(N){Xt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Xt.copy(N))}function Dt(N,et){let ct=l.get(et);ct===void 0&&(ct=new WeakMap,l.set(et,ct));let vt=ct.get(N);vt===void 0&&(vt=i.getUniformBlockIndex(et,N.name),ct.set(N,vt))}function dt(N,et){const vt=l.get(et).get(N);c.get(et)!==vt&&(i.uniformBlockBinding(et,vt,N.__bindingPointIndex),c.set(et,vt))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,rt={},u={},d=new WeakMap,f=[],v=null,x=!1,g=null,p=null,S=null,m=null,_=null,y=null,E=null,R=new Yt(0,0,0),C=0,M=!1,b=null,T=null,D=null,z=null,W=null,le.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:mt,bindFramebuffer:_t,drawBuffers:At,useProgram:Rt,setBlending:ge,setMaterial:kt,setFlipSided:It,setCullFace:wt,setLineWidth:re,setPolygonOffset:St,setScissorTest:$t,activeTexture:Oe,bindTexture:Ce,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:B,texImage2D:Ct,texImage3D:st,updateUBOMapping:Dt,uniformBlockBinding:dt,texStorage2D:ot,texStorage3D:Et,texSubImage2D:j,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:Pt,scissor:ft,viewport:Ft,reset:Kt}}function gv(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,w){return f?new OffscreenCanvas(P,w):no("canvas")}function x(P,w,B){let j=1;const Q=Ce(P);if((Q.width>B||Q.height>B)&&(j=B/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Y=Math.floor(j*Q.width),Pt=Math.floor(j*Q.height);u===void 0&&(u=v(Y,Pt));const ot=w?v(Y,Pt):u;return ot.width=Y,ot.height=Pt,ot.getContext("2d").drawImage(P,0,0,Y,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Pt+")."),ot}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function m(P,w,B,j,Q=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=w;if(w===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),w===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),w===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),w===i.RGBA){const Pt=Q?Qs:de.getTransfer(j);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=Pt===Me?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(P,w){let B;return P?w===null||w===rr||w===us?B=i.DEPTH24_STENCIL8:w===ti?B=i.DEPTH32F_STENCIL8:w===cs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===rr||w===us?B=i.DEPTH_COMPONENT24:w===ti?B=i.DEPTH_COMPONENT32F:w===cs&&(B=i.DEPTH_COMPONENT16),B}function y(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==wn&&P.minFilter!==En?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){const w=P.target;w.removeEventListener("dispose",E),C(w),w.isVideoTexture&&h.delete(w)}function R(P){const w=P.target;w.removeEventListener("dispose",R),b(w)}function C(P){const w=n.get(P);if(w.__webglInit===void 0)return;const B=P.source,j=d.get(B);if(j){const Q=j[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(P),Object.keys(j).length===0&&d.delete(B)}n.remove(P)}function M(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const B=P.source,j=d.get(B);delete j[w.__cacheKey],o.memory.textures--}function b(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let Q=0;Q<w.__webglFramebuffer[j].length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[j][Q]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const B=P.textures;for(let j=0,Q=B.length;j<Q;j++){const Y=n.get(B[j]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(B[j])}n.remove(P)}let T=0;function D(){T=0}function z(){const P=T;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),T+=1,P}function W(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function G(P,w){const B=n.get(P);if(P.isVideoTexture&&$t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){const j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,P,w);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}function X(P,w){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){q(B,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)}function F(P,w){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){q(B,P,w);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)}function k(P,w){const B=n.get(P);if(P.version>0&&B.__version!==P.version){K(B,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)}const J={[ir]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[Zs]:i.MIRRORED_REPEAT},rt={[wn]:i.NEAREST,[bf]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[ia]:i.LINEAR_MIPMAP_NEAREST,[tr]:i.LINEAR_MIPMAP_LINEAR},lt={[Af]:i.NEVER,[Uf]:i.ALWAYS,[Rf]:i.LESS,[Jc]:i.LEQUAL,[Cf]:i.EQUAL,[Lf]:i.GEQUAL,[Pf]:i.GREATER,[Df]:i.NOTEQUAL};function zt(P,w){if(w.type===ti&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===En||w.magFilter===ia||w.magFilter===Fs||w.magFilter===tr||w.minFilter===En||w.minFilter===ia||w.minFilter===Fs||w.minFilter===tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,J[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,J[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,J[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,rt[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,rt[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===wn||w.minFilter!==Fs&&w.minFilter!==tr||w.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function le(P,w){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));const j=w.source;let Q=d.get(j);Q===void 0&&(Q={},d.set(j,Q));const Y=W(w);if(Y!==P.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[Y].usedTimes++;const Pt=Q[P.__cacheKey];Pt!==void 0&&(Q[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&M(w)),P.__cacheKey=Y,P.__webglTexture=Q[Y].texture}return B}function Xt(P,w,B){return Math.floor(Math.floor(P/B)/w)}function ie(P,w,B,j){const Y=P.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,B,j,w.data);else{Y.sort((st,ft)=>st.start-ft.start);let Pt=0;for(let st=1;st<Y.length;st++){const ft=Y[Pt],Ft=Y[st],Dt=ft.start+ft.count,dt=Xt(Ft.start,w.width,4),Kt=Xt(ft.start,w.width,4);Ft.start<=Dt+1&&dt===Kt&&Xt(Ft.start+Ft.count-1,w.width,4)===dt?ft.count=Math.max(ft.count,Ft.start+Ft.count-ft.start):(++Pt,Y[Pt]=Ft)}Y.length=Pt+1;const ot=i.getParameter(i.UNPACK_ROW_LENGTH),Et=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let st=0,ft=Y.length;st<ft;st++){const Ft=Y[st],Dt=Math.floor(Ft.start/4),dt=Math.ceil(Ft.count/4),Kt=Dt%w.width,N=Math.floor(Dt/w.width),et=dt,ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Kt,N,et,ct,B,j,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function q(P,w,B){let j=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=i.TEXTURE_3D);const Q=le(P,w),Y=w.source;e.bindTexture(j,P.__webglTexture,i.TEXTURE0+B);const Pt=n.get(Y);if(Y.version!==Pt.__version||Q===!0){e.activeTexture(i.TEXTURE0+B);const ot=de.getPrimaries(de.workingColorSpace),Et=w.colorSpace===Ci?null:de.getPrimaries(w.colorSpace),Ct=w.colorSpace===Ci||ot===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let st=x(w.image,!1,r.maxTextureSize);st=Oe(w,st);const ft=s.convert(w.format,w.colorSpace),Ft=s.convert(w.type);let Dt=m(w.internalFormat,ft,Ft,w.colorSpace,w.isVideoTexture);zt(j,w);let dt;const Kt=w.mipmaps,N=w.isVideoTexture!==!0,et=Pt.__version===void 0||Q===!0,ct=Y.dataReady,vt=y(w,st);if(w.isDepthTexture)Dt=_(w.format===fs,w.type),et&&(N?e.texStorage2D(i.TEXTURE_2D,1,Dt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Dt,st.width,st.height,0,ft,Ft,null));else if(w.isDataTexture)if(Kt.length>0){N&&et&&e.texStorage2D(i.TEXTURE_2D,vt,Dt,Kt[0].width,Kt[0].height);for(let nt=0,$=Kt.length;nt<$;nt++)dt=Kt[nt],N?ct&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,ft,Ft,dt.data):e.texImage2D(i.TEXTURE_2D,nt,Dt,dt.width,dt.height,0,ft,Ft,dt.data);w.generateMipmaps=!1}else N?(et&&e.texStorage2D(i.TEXTURE_2D,vt,Dt,st.width,st.height),ct&&ie(w,st,ft,Ft)):e.texImage2D(i.TEXTURE_2D,0,Dt,st.width,st.height,0,ft,Ft,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Dt,Kt[0].width,Kt[0].height,st.depth);for(let nt=0,$=Kt.length;nt<$;nt++)if(dt=Kt[nt],w.format!==Un)if(ft!==null)if(N){if(ct)if(w.layerUpdates.size>0){const bt=ch(dt.width,dt.height,w.format,w.type);for(const qt of w.layerUpdates){const ve=dt.data.subarray(qt*bt/dt.data.BYTES_PER_ELEMENT,(qt+1)*bt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,qt,dt.width,dt.height,1,ft,ve)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,st.depth,ft,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Dt,dt.width,dt.height,st.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,st.depth,ft,Ft,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Dt,dt.width,dt.height,st.depth,0,ft,Ft,dt.data)}else{N&&et&&e.texStorage2D(i.TEXTURE_2D,vt,Dt,Kt[0].width,Kt[0].height);for(let nt=0,$=Kt.length;nt<$;nt++)dt=Kt[nt],w.format!==Un?ft!==null?N?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,ft,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Dt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ct&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,ft,Ft,dt.data):e.texImage2D(i.TEXTURE_2D,nt,Dt,dt.width,dt.height,0,ft,Ft,dt.data)}else if(w.isDataArrayTexture)if(N){if(et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Dt,st.width,st.height,st.depth),ct)if(w.layerUpdates.size>0){const nt=ch(st.width,st.height,w.format,w.type);for(const $ of w.layerUpdates){const bt=st.data.subarray($*nt/st.data.BYTES_PER_ELEMENT,($+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,st.width,st.height,1,ft,Ft,bt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ft,Ft,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,st.width,st.height,st.depth,0,ft,Ft,st.data);else if(w.isData3DTexture)N?(et&&e.texStorage3D(i.TEXTURE_3D,vt,Dt,st.width,st.height,st.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ft,Ft,st.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,st.width,st.height,st.depth,0,ft,Ft,st.data);else if(w.isFramebufferTexture){if(et)if(N)e.texStorage2D(i.TEXTURE_2D,vt,Dt,st.width,st.height);else{let nt=st.width,$=st.height;for(let bt=0;bt<vt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Dt,nt,$,0,ft,Ft,null),nt>>=1,$>>=1}}else if(Kt.length>0){if(N&&et){const nt=Ce(Kt[0]);e.texStorage2D(i.TEXTURE_2D,vt,Dt,nt.width,nt.height)}for(let nt=0,$=Kt.length;nt<$;nt++)dt=Kt[nt],N?ct&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ft,Ft,dt):e.texImage2D(i.TEXTURE_2D,nt,Dt,ft,Ft,dt);w.generateMipmaps=!1}else if(N){if(et){const nt=Ce(st);e.texStorage2D(i.TEXTURE_2D,vt,Dt,nt.width,nt.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Ft,st)}else e.texImage2D(i.TEXTURE_2D,0,Dt,ft,Ft,st);g(w)&&p(j),Pt.__version=Y.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function K(P,w,B){if(w.image.length!==6)return;const j=le(P,w),Q=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);const Y=n.get(Q);if(Q.version!==Y.__version||j===!0){e.activeTexture(i.TEXTURE0+B);const Pt=de.getPrimaries(de.workingColorSpace),ot=w.colorSpace===Ci?null:de.getPrimaries(w.colorSpace),Et=w.colorSpace===Ci||Pt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Ct=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,ft=[];for(let $=0;$<6;$++)!Ct&&!st?ft[$]=x(w.image[$],!0,r.maxCubemapSize):ft[$]=st?w.image[$].image:w.image[$],ft[$]=Oe(w,ft[$]);const Ft=ft[0],Dt=s.convert(w.format,w.colorSpace),dt=s.convert(w.type),Kt=m(w.internalFormat,Dt,dt,w.colorSpace),N=w.isVideoTexture!==!0,et=Y.__version===void 0||j===!0,ct=Q.dataReady;let vt=y(w,Ft);zt(i.TEXTURE_CUBE_MAP,w);let nt;if(Ct){N&&et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Kt,Ft.width,Ft.height);for(let $=0;$<6;$++){nt=ft[$].mipmaps;for(let bt=0;bt<nt.length;bt++){const qt=nt[bt];w.format!==Un?Dt!==null?N?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,bt,0,0,qt.width,qt.height,Dt,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,bt,Kt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,bt,0,0,qt.width,qt.height,Dt,dt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,bt,Kt,qt.width,qt.height,0,Dt,dt,qt.data)}}}else{if(nt=w.mipmaps,N&&et){nt.length>0&&vt++;const $=Ce(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Kt,$.width,$.height)}for(let $=0;$<6;$++)if(st){N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ft[$].width,ft[$].height,Dt,dt,ft[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Kt,ft[$].width,ft[$].height,0,Dt,dt,ft[$].data);for(let bt=0;bt<nt.length;bt++){const ve=nt[bt].image[$].image;N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,bt+1,0,0,ve.width,ve.height,Dt,dt,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,bt+1,Kt,ve.width,ve.height,0,Dt,dt,ve.data)}}else{N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Dt,dt,ft[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Kt,Dt,dt,ft[$]);for(let bt=0;bt<nt.length;bt++){const qt=nt[bt];N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,bt+1,0,0,Dt,dt,qt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,bt+1,Kt,Dt,dt,qt.image[$])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function mt(P,w,B,j,Q,Y){const Pt=s.convert(B.format,B.colorSpace),ot=s.convert(B.type),Et=m(B.internalFormat,Pt,ot,B.colorSpace),Ct=n.get(w),st=n.get(B);if(st.__renderTarget=w,!Ct.__hasExternalTextures){const ft=Math.max(1,w.width>>Y),Ft=Math.max(1,w.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,Et,ft,Ft,w.depth,0,Pt,ot,null):e.texImage2D(Q,Y,Et,ft,Ft,0,Pt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),St(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Q,st.__webglTexture,0,re(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Q,st.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(P,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const j=w.depthTexture,Q=j&&j.isDepthTexture?j.type:null,Y=_(w.stencilBuffer,Q),Pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=re(w);St(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Y,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Y,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Y,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,P)}else{const j=w.textures;for(let Q=0;Q<j.length;Q++){const Y=j[Q],Pt=s.convert(Y.format,Y.colorSpace),ot=s.convert(Y.type),Et=m(Y.internalFormat,Pt,ot,Y.colorSpace),Ct=re(w);B&&St(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,Et,w.width,w.height):St(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,Et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Et,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);const Q=j.__webglTexture,Y=re(w);if(w.depthTexture.format===hs)St(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(w.depthTexture.format===fs)St(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Rt(P){const w=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=j}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const j=P.texture.mipmaps;j&&j.length>0?At(w.__webglFramebuffer[0],P):At(w.__webglFramebuffer,P)}else if(B){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=i.createRenderbuffer(),_t(w.__webglDepthbuffer[j],P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else{const j=P.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),_t(w.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(P,w,B){const j=n.get(P);w!==void 0&&mt(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Rt(P)}function L(P){const w=P.texture,B=n.get(P),j=n.get(w);P.addEventListener("dispose",R);const Q=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Pt=Q.length>1;if(Pt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=w.version,o.memory.textures++),Y){B.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[ot]=[];for(let Et=0;Et<w.mipmaps.length;Et++)B.__webglFramebuffer[ot][Et]=i.createFramebuffer()}else B.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let ot=0;ot<w.mipmaps.length;ot++)B.__webglFramebuffer[ot]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ot=0,Et=Q.length;ot<Et;ot++){const Ct=n.get(Q[ot]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&St(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){const Et=Q[ot];B.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ot]);const Ct=s.convert(Et.format,Et.colorSpace),st=s.convert(Et.type),ft=m(Et.internalFormat,Ct,st,Et.colorSpace,P.isXRRenderTarget===!0),Ft=re(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,ft,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,B.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),zt(i.TEXTURE_CUBE_MAP,w);for(let ot=0;ot<6;ot++)if(w.mipmaps&&w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)mt(B.__webglFramebuffer[ot][Et],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et);else mt(B.__webglFramebuffer[ot],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ot=0,Et=Q.length;ot<Et;ot++){const Ct=Q[ot],st=n.get(Ct);let ft=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,st.__webglTexture),zt(ft,Ct),mt(B.__webglFramebuffer,P,Ct,i.COLOR_ATTACHMENT0+ot,ft,0),g(Ct)&&p(ft)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ot=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,j.__webglTexture),zt(ot,w),w.mipmaps&&w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)mt(B.__webglFramebuffer[Et],P,w,i.COLOR_ATTACHMENT0,ot,Et);else mt(B.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ot,0);g(w)&&p(ot),e.unbindTexture()}P.depthBuffer&&Rt(P)}function ge(P){const w=P.textures;for(let B=0,j=w.length;B<j;B++){const Q=w[B];if(g(Q)){const Y=S(P),Pt=n.get(Q).__webglTexture;e.bindTexture(Y,Pt),p(Y),e.unbindTexture()}}}const kt=[],It=[];function wt(P){if(P.samples>0){if(St(P)===!1){const w=P.textures,B=P.width,j=P.height;let Q=i.COLOR_BUFFER_BIT;const Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(P),ot=w.length>1;if(ot)for(let Ct=0;Ct<w.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Et=P.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ct=0;Ct<w.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ct]);const st=n.get(w[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,B,j,0,0,B,j,Q,i.NEAREST),c===!0&&(kt.length=0,It.length=0,kt.push(i.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(kt.push(Y),It.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,It)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Ct=0;Ct<w.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ct]);const st=n.get(w[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function re(P){return Math.min(r.maxSamples,P.samples)}function St(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $t(P){const w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Oe(P,w){const B=P.colorSpace,j=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Ir&&B!==Ci&&(de.getTransfer(B)===Me?(j!==Un||Q!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function Ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=X,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=be,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=St}function pd(i,t){function e(n,r=Ci){let s;const o=de.getTransfer(r);if(n===ri)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===rr)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Fr)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===jc)return i.RGB;if(n===Un)return i.RGBA;if(n===hs)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===Kc)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Bs||n===ks||n===Vs||n===Hs)if(o===Me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Bs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Bs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ks)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sa||n===ba||n===Ea||n===Ta)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Sa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Aa||n===Ra)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===wa||n===Aa)return o===Me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ra)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ca||n===Pa||n===Da||n===La||n===Ua||n===Ia||n===Na||n===Fa||n===Oa||n===za||n===Ba||n===ka||n===Va||n===Ha)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ca)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Na)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===za)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ba)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ka)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Va)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ga||n===Wa||n===Xa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ga)return o===Me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qa||n===Ya||n===ja||n===Ka)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===qa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_v=`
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

}`;class xv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new lu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Nn({vertexShader:vv,fragmentShader:_v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yv extends Or{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,v=null;const x=typeof XRWebGLBinding<"u",g=new xv,p={},S=e.getContextAttributes();let m=null,_=null;const y=[],E=[],R=new Mt;let C=null;const M=new Dn;M.viewport=new Ne;const b=new Dn;b.viewport=new Ne;const T=[M,b],D=new ld;let z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=y[q];return K===void 0&&(K=new ra,y[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=y[q];return K===void 0&&(K=new ra,y[q]=K),K.getGripSpace()},this.getHand=function(q){let K=y[q];return K===void 0&&(K=new ra,y[q]=K),K.getHandSpace()};function G(q){const K=E.indexOf(q.inputSource);if(K===-1)return;const mt=y[K];mt!==void 0&&(mt.update(q.inputSource,q.frame,l||o),mt.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",F);for(let q=0;q<y.length;q++){const K=E[q];K!==null&&(E[q]=null,y[q].disconnect(K))}z=null,W=null,g.reset();for(const q in p)delete p[q];t.setRenderTarget(m),f=null,d=null,u=null,r=null,_=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(m=t.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",X),r.addEventListener("inputsourceschange",F),S.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,_t=null,At=null;S.depth&&(At=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=S.stencil?fs:hs,_t=S.stencil?us:rr);const Rt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Rt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new sr(d.textureWidth,d.textureHeight,{format:Un,type:ri,depthTexture:new au(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const mt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,mt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new sr(f.framebufferWidth,f.framebufferHeight,{format:Un,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(q){for(let K=0;K<q.removed.length;K++){const mt=q.removed[K],_t=E.indexOf(mt);_t>=0&&(E[_t]=null,y[_t].disconnect(mt))}for(let K=0;K<q.added.length;K++){const mt=q.added[K];let _t=E.indexOf(mt);if(_t===-1){for(let Rt=0;Rt<y.length;Rt++)if(Rt>=E.length){E.push(mt),_t=Rt;break}else if(E[Rt]===null){E[Rt]=mt,_t=Rt;break}if(_t===-1)break}const At=y[_t];At&&At.connect(mt)}}const k=new U,J=new U;function rt(q,K,mt){k.setFromMatrixPosition(K.matrixWorld),J.setFromMatrixPosition(mt.matrixWorld);const _t=k.distanceTo(J),At=K.projectionMatrix.elements,Rt=mt.projectionMatrix.elements,be=At[14]/(At[10]-1),L=At[14]/(At[10]+1),ge=(At[9]+1)/At[5],kt=(At[9]-1)/At[5],It=(At[8]-1)/At[0],wt=(Rt[8]+1)/Rt[0],re=be*It,St=be*wt,$t=_t/(-It+wt),Oe=$t*-It;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Oe),q.translateZ($t),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),At[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Ce=be+$t,P=L+$t,w=re-Oe,B=St+(_t-Oe),j=ge*L/P*Ce,Q=kt*L/P*Ce;q.projectionMatrix.makePerspective(w,B,j,Q,Ce,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function lt(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let K=q.near,mt=q.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),D.near=b.near=M.near=K,D.far=b.far=M.far=mt,(z!==D.near||W!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,W=D.far),D.layers.mask=q.layers.mask|6,M.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;const _t=q.parent,At=D.cameras;lt(D,_t);for(let Rt=0;Rt<At.length;Rt++)lt(At[Rt],_t);At.length===2?rt(D,M,b):D.projectionMatrix.copy(M.projectionMatrix),zt(q,D,_t)};function zt(q,K,mt){mt===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(mt.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=eo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(q){return p[q]};let le=null;function Xt(q,K){if(h=K.getViewerPose(l||o),v=K,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let _t=!1;mt.length!==D.cameras.length&&(D.cameras.length=0,_t=!0);for(let L=0;L<mt.length;L++){const ge=mt[L];let kt=null;if(f!==null)kt=f.getViewport(ge);else{const wt=u.getViewSubImage(d,ge);kt=wt.viewport,L===0&&(t.setRenderTargetTextures(_,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(_))}let It=T[L];It===void 0&&(It=new Dn,It.layers.enable(L),It.viewport=new Ne,T[L]=It),It.matrix.fromArray(ge.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(ge.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(kt.x,kt.y,kt.width,kt.height),L===0&&(D.matrix.copy(It.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),_t===!0&&D.cameras.push(It)}const At=r.enabledFeatures;if(At&&At.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const L=u.getDepthInformation(mt[0]);L&&L.isValid&&L.texture&&g.init(L,r.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<mt.length;L++){const ge=mt[L].camera;if(ge){let kt=p[ge];kt||(kt=new lu,p[ge]=kt);const It=u.getCameraImage(ge);kt.sourceTexture=It}}}}for(let mt=0;mt<y.length;mt++){const _t=E[mt],At=y[mt];_t!==null&&At!==void 0&&At.update(_t,K,l||o)}le&&le(q,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}const ie=new cd;ie.setAnimationLoop(Xt),this.setAnimationLoop=function(q){le=q},this.dispose=function(){}}}const gr=new Xn,Mv=new _e;function Sv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Vf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,S,m,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),v(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,S,m):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===We&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===We&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=t.get(p),m=S.envMap,_=S.envMapRotation;m&&(g.envMap.value=m,gr.copy(_),gr.x*=-1,gr.y*=-1,gr.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),g.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(gr)),g.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,m){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=m*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function bv(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,m){const _=m.program;n.uniformBlockBinding(S,_)}function l(S,m){let _=r[S.id];_===void 0&&(v(S),_=h(S),r[S.id]=_,S.addEventListener("dispose",g));const y=m.program;n.updateUBOMapping(S,y);const E=t.render.frame;s[S.id]!==E&&(d(S),s[S.id]=E)}function h(S){const m=u();S.__bindingPointIndex=m;const _=i.createBuffer(),y=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,m,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const m=r[S.id],_=S.uniforms,y=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let E=0,R=_.length;E<R;E++){const C=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,b=C.length;M<b;M++){const T=C[M];if(f(T,E,M,y)===!0){const D=T.__offset,z=Array.isArray(T.value)?T.value:[T.value];let W=0;for(let G=0;G<z.length;G++){const X=z[G],F=x(X);typeof X=="number"||typeof X=="boolean"?(T.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,D+W,T.__data)):X.isMatrix3?(T.__data[0]=X.elements[0],T.__data[1]=X.elements[1],T.__data[2]=X.elements[2],T.__data[3]=0,T.__data[4]=X.elements[3],T.__data[5]=X.elements[4],T.__data[6]=X.elements[5],T.__data[7]=0,T.__data[8]=X.elements[6],T.__data[9]=X.elements[7],T.__data[10]=X.elements[8],T.__data[11]=0):(X.toArray(T.__data,W),W+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,m,_,y){const E=S.value,R=m+"_"+_;if(y[R]===void 0)return typeof E=="number"||typeof E=="boolean"?y[R]=E:y[R]=E.clone(),!0;{const C=y[R];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return y[R]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function v(S){const m=S.uniforms;let _=0;const y=16;for(let R=0,C=m.length;R<C;R++){const M=Array.isArray(m[R])?m[R]:[m[R]];for(let b=0,T=M.length;b<T;b++){const D=M[b],z=Array.isArray(D.value)?D.value:[D.value];for(let W=0,G=z.length;W<G;W++){const X=z[W],F=x(X),k=_%y,J=k%F.boundary,rt=k+J;_+=J,rt!==0&&y-rt<F.storage&&(_+=y-rt),D.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=F.storage}}}const E=_%y;return E>0&&(_+=y-E),S.__size=_,S.__cache={},this}function x(S){const m={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(m.boundary=4,m.storage=4):S.isVector2?(m.boundary=8,m.storage=8):S.isVector3||S.isColor?(m.boundary=16,m.storage=12):S.isVector4?(m.boundary=16,m.storage=16):S.isMatrix3?(m.boundary=48,m.storage=48):S.isMatrix4?(m.boundary=64,m.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),m}function g(S){const m=S.target;m.removeEventListener("dispose",g);const _=o.indexOf(m.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[m.id]),delete r[m.id],delete s[m.id]}function p(){for(const S in r)i.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class md{constructor(t={}){const{canvas:e=Nf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const v=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const S=[],m=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let y=!1;this._outputColorSpace=an;let E=0,R=0,C=null,M=-1,b=null;const T=new Ne,D=new Ne;let z=null;const W=new Yt(0);let G=0,X=e.width,F=e.height,k=1,J=null,rt=null;const lt=new Ne(0,0,X,F),zt=new Ne(0,0,X,F);let le=!1;const Xt=new gl;let ie=!1,q=!1;const K=new _e,mt=new U,_t=new Ne,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function be(){return C===null?k:1}let L=n;function ge(A,I){return e.getContext(A,I)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rl}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),L===null){const I="webgl2";if(L=ge(I,A),L===null)throw ge(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let kt,It,wt,re,St,$t,Oe,Ce,P,w,B,j,Q,Y,Pt,ot,Et,Ct,st,ft,Ft,Dt,dt,Kt;function N(){kt=new Ng(L),kt.init(),Dt=new pd(L,kt),It=new Rg(L,kt,t,Dt),wt=new mv(L,kt),It.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),re=new zg(L),St=new nv,$t=new gv(L,kt,wt,St,It,Dt,re),Oe=new Pg(_),Ce=new Ig(_),P=new Wp(L),dt=new wg(L,P),w=new Fg(L,P,re,dt),B=new kg(L,w,P,re),st=new Bg(L,It,$t),ot=new Cg(St),j=new ev(_,Oe,Ce,kt,It,dt,ot),Q=new Sv(_,St),Y=new rv,Pt=new uv(kt),Ct=new Tg(_,Oe,Ce,wt,B,f,c),Et=new dv(_,B,It),Kt=new bv(L,re,It,wt),ft=new Ag(L,kt,re),Ft=new Og(L,kt,re),re.programs=j.programs,_.capabilities=It,_.extensions=kt,_.properties=St,_.renderLists=Y,_.shadowMap=Et,_.state=wt,_.info=re}N();const et=new yv(_,L);this.xr=et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=kt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=kt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(X,F,!1))},this.getSize=function(A){return A.set(X,F)},this.setSize=function(A,I,V=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,F=I,e.width=Math.floor(A*k),e.height=Math.floor(I*k),V===!0&&(e.style.width=A+"px",e.style.height=I+"px"),this.setViewport(0,0,A,I)},this.getDrawingBufferSize=function(A){return A.set(X*k,F*k).floor()},this.setDrawingBufferSize=function(A,I,V){X=A,F=I,k=V,e.width=Math.floor(A*V),e.height=Math.floor(I*V),this.setViewport(0,0,A,I)},this.getCurrentViewport=function(A){return A.copy(T)},this.getViewport=function(A){return A.copy(lt)},this.setViewport=function(A,I,V,H){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,I,V,H),wt.viewport(T.copy(lt).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(zt)},this.setScissor=function(A,I,V,H){A.isVector4?zt.set(A.x,A.y,A.z,A.w):zt.set(A,I,V,H),wt.scissor(D.copy(zt).multiplyScalar(k).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(A){wt.setScissorTest(le=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(A=!0,I=!0,V=!0){let H=0;if(A){let O=!1;if(C!==null){const Z=C.texture.format;O=Z===hl||Z===ul||Z===cl}if(O){const Z=C.texture.type,ht=Z===ri||Z===rr||Z===cs||Z===us||Z===ol||Z===al,Tt=Ct.getClearColor(),yt=Ct.getClearAlpha(),Bt=Tt.r,Gt=Tt.g,Ot=Tt.b;ht?(v[0]=Bt,v[1]=Gt,v[2]=Ot,v[3]=yt,L.clearBufferuiv(L.COLOR,0,v)):(x[0]=Bt,x[1]=Gt,x[2]=Ot,x[3]=yt,L.clearBufferiv(L.COLOR,0,x))}else H|=L.COLOR_BUFFER_BIT}I&&(H|=L.DEPTH_BUFFER_BIT),V&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Ct.dispose(),Y.dispose(),Pt.dispose(),St.dispose(),Oe.dispose(),Ce.dispose(),B.dispose(),dt.dispose(),Kt.dispose(),j.dispose(),et.dispose(),et.removeEventListener("sessionstart",_n),et.removeEventListener("sessionend",ur),zn.stop()};function ct(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const A=re.autoReset,I=Et.enabled,V=Et.autoUpdate,H=Et.needsUpdate,O=Et.type;N(),re.autoReset=A,Et.enabled=I,Et.autoUpdate=V,Et.needsUpdate=H,Et.type=O}function nt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $(A){const I=A.target;I.removeEventListener("dispose",$),bt(I)}function bt(A){qt(A),St.remove(A)}function qt(A){const I=St.get(A).programs;I!==void 0&&(I.forEach(function(V){j.releaseProgram(V)}),A.isShaderMaterial&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,I,V,H,O,Z){I===null&&(I=At);const ht=O.isMesh&&O.matrixWorld.determinant()<0,Tt=Lt(A,I,V,H,O);wt.setMaterial(H,ht);let yt=V.index,Bt=1;if(H.wireframe===!0){if(yt=w.getWireframeAttribute(V),yt===void 0)return;Bt=2}const Gt=V.drawRange,Ot=V.attributes.position;let Qt=Gt.start*Bt,ue=(Gt.start+Gt.count)*Bt;Z!==null&&(Qt=Math.max(Qt,Z.start*Bt),ue=Math.min(ue,(Z.start+Z.count)*Bt)),yt!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,yt.count)):Ot!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,Ot.count));const De=ue-Qt;if(De<0||De===1/0)return;dt.setup(O,H,Tt,V,yt);let we,me=ft;if(yt!==null&&(we=P.get(yt),me=Ft,me.setIndex(we)),O.isMesh)H.wireframe===!0?(wt.setLineWidth(H.wireframeLinewidth*be()),me.setMode(L.LINES)):me.setMode(L.TRIANGLES);else if(O.isLine){let Nt=H.linewidth;Nt===void 0&&(Nt=1),wt.setLineWidth(Nt*be()),O.isLineSegments?me.setMode(L.LINES):O.isLineLoop?me.setMode(L.LINE_LOOP):me.setMode(L.LINE_STRIP)}else O.isPoints?me.setMode(L.POINTS):O.isSprite&&me.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))me.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Nt=O._multiDrawStarts,he=O._multiDrawCounts,oe=O._multiDrawCount,en=yt?P.get(yt).bytesPerElement:1,oi=St.get(H).currentProgram.getUniforms();for(let je=0;je<oe;je++)oi.setValue(L,"_gl_DrawID",je),me.render(Nt[je]/en,he[je])}else if(O.isInstancedMesh)me.renderInstances(Qt,De,O.count);else if(V.isInstancedBufferGeometry){const Nt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,he=Math.min(V.instanceCount,Nt);me.renderInstances(Qt,De,he)}else me.render(Qt,De)};function ve(A,I,V){A.transparent===!0&&A.side===ke&&A.forceSinglePass===!1?(A.side=We,A.needsUpdate=!0,Br(A,I,V),A.side=Fi,A.needsUpdate=!0,Br(A,I,V),A.side=ke):Br(A,I,V)}this.compile=function(A,I,V=null){V===null&&(V=A),p=Pt.get(V),p.init(I),m.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==V&&A.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const H=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const Z=O.material;if(Z)if(Array.isArray(Z))for(let ht=0;ht<Z.length;ht++){const Tt=Z[ht];ve(Tt,V,O),H.add(Tt)}else ve(Z,V,O),H.add(Z)}),p=m.pop(),H},this.compileAsync=function(A,I,V=null){const H=this.compile(A,I,V);return new Promise(O=>{function Z(){if(H.forEach(function(ht){St.get(ht).currentProgram.isReady()&&H.delete(ht)}),H.size===0){O(A);return}setTimeout(Z,10)}kt.get("KHR_parallel_shader_compile")!==null?Z():setTimeout(Z,10)})};let ce=null;function qn(A){ce&&ce(A)}function _n(){zn.stop()}function ur(){zn.start()}const zn=new cd;zn.setAnimationLoop(qn),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(A){ce=A,et.setAnimationLoop(A),A===null?zn.stop():zn.start()},et.addEventListener("sessionstart",_n),et.addEventListener("sessionend",ur),this.render=function(A,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(I),I=et.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,I,C),p=Pt.get(A,m.length),p.init(I),m.push(p),K.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Xt.setFromProjectionMatrix(K,ei,I.reversedDepth),q=this.localClippingEnabled,ie=ot.init(this.clippingPlanes,q),g=Y.get(A,S.length),g.init(),S.push(g),et.enabled===!0&&et.isPresenting===!0){const Z=_.xr.getDepthSensingMesh();Z!==null&&ys(Z,I,-1/0,_.sortObjects)}ys(A,I,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(J,rt),Rt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Rt&&Ct.addToRenderList(g,A),this.info.render.frame++,ie===!0&&ot.beginShadows();const V=p.state.shadowsArray;Et.render(V,A,I),ie===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,O=g.transmissive;if(p.setupLights(),I.isArrayCamera){const Z=I.cameras;if(O.length>0)for(let ht=0,Tt=Z.length;ht<Tt;ht++){const yt=Z[ht];xi(H,O,A,yt)}Rt&&Ct.render(A);for(let ht=0,Tt=Z.length;ht<Tt;ht++){const yt=Z[ht];zr(g,A,yt,yt.viewport)}}else O.length>0&&xi(H,O,A,I),Rt&&Ct.render(A),zr(g,A,I);C!==null&&R===0&&($t.updateMultisampleRenderTarget(C),$t.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(_,A,I),dt.resetDefaultState(),M=-1,b=null,m.pop(),m.length>0?(p=m[m.length-1],ie===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function ys(A,I,V,H){if(A.visible===!1)return;if(A.layers.test(I.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(I);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Xt.intersectsSprite(A)){H&&_t.setFromMatrixPosition(A.matrixWorld).applyMatrix4(K);const ht=B.update(A),Tt=A.material;Tt.visible&&g.push(A,ht,Tt,V,_t.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Xt.intersectsObject(A))){const ht=B.update(A),Tt=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),_t.copy(A.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),_t.copy(ht.boundingSphere.center)),_t.applyMatrix4(A.matrixWorld).applyMatrix4(K)),Array.isArray(Tt)){const yt=ht.groups;for(let Bt=0,Gt=yt.length;Bt<Gt;Bt++){const Ot=yt[Bt],Qt=Tt[Ot.materialIndex];Qt&&Qt.visible&&g.push(A,ht,Qt,V,_t.z,Ot)}}else Tt.visible&&g.push(A,ht,Tt,V,_t.z,null)}}const Z=A.children;for(let ht=0,Tt=Z.length;ht<Tt;ht++)ys(Z[ht],I,V,H)}function zr(A,I,V,H){const O=A.opaque,Z=A.transmissive,ht=A.transparent;p.setupLightsView(V),ie===!0&&ot.setGlobalState(_.clippingPlanes,V),H&&wt.viewport(T.copy(H)),O.length>0&&yi(O,I,V),Z.length>0&&yi(Z,I,V),ht.length>0&&yi(ht,I,V),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function xi(A,I,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new sr(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Fr:ri,minFilter:tr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const Z=p.state.transmissionRenderTarget[H.id],ht=H.viewport||T;Z.setSize(ht.z*_.transmissionResolutionScale,ht.w*_.transmissionResolutionScale);const Tt=_.getRenderTarget(),yt=_.getActiveCubeFace(),Bt=_.getActiveMipmapLevel();_.setRenderTarget(Z),_.getClearColor(W),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),Rt&&Ct.render(V);const Gt=_.toneMapping;_.toneMapping=Di;const Ot=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ie===!0&&ot.setGlobalState(_.clippingPlanes,H),yi(A,V,H),$t.updateMultisampleRenderTarget(Z),$t.updateRenderTargetMipmap(Z),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let ue=0,De=I.length;ue<De;ue++){const we=I[ue],me=we.object,Nt=we.geometry,he=we.material,oe=we.group;if(he.side===ke&&me.layers.test(H.layers)){const en=he.side;he.side=We,he.needsUpdate=!0,To(me,V,H,Nt,he,oe),he.side=en,he.needsUpdate=!0,Qt=!0}}Qt===!0&&($t.updateMultisampleRenderTarget(Z),$t.updateRenderTargetMipmap(Z))}_.setRenderTarget(Tt,yt,Bt),_.setClearColor(W,G),Ot!==void 0&&(H.viewport=Ot),_.toneMapping=Gt}function yi(A,I,V){const H=I.isScene===!0?I.overrideMaterial:null;for(let O=0,Z=A.length;O<Z;O++){const ht=A[O],Tt=ht.object,yt=ht.geometry,Bt=ht.group;let Gt=ht.material;Gt.allowOverride===!0&&H!==null&&(Gt=H),Tt.layers.test(V.layers)&&To(Tt,I,V,yt,Gt,Bt)}}function To(A,I,V,H,O,Z){A.onBeforeRender(_,I,V,H,O,Z),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(_,I,V,H,A,Z),O.transparent===!0&&O.side===ke&&O.forceSinglePass===!1?(O.side=We,O.needsUpdate=!0,_.renderBufferDirect(V,I,H,O,A,Z),O.side=Fi,O.needsUpdate=!0,_.renderBufferDirect(V,I,H,O,A,Z),O.side=ke):_.renderBufferDirect(V,I,H,O,A,Z),A.onAfterRender(_,I,V,H,O,Z)}function Br(A,I,V){I.isScene!==!0&&(I=At);const H=St.get(A),O=p.state.lights,Z=p.state.shadowsArray,ht=O.state.version,Tt=j.getParameters(A,O.state,Z,I,V),yt=j.getProgramCacheKey(Tt);let Bt=H.programs;H.environment=A.isMeshStandardMaterial?I.environment:null,H.fog=I.fog,H.envMap=(A.isMeshStandardMaterial?Ce:Oe).get(A.envMap||H.environment),H.envMapRotation=H.environment!==null&&A.envMap===null?I.environmentRotation:A.envMapRotation,Bt===void 0&&(A.addEventListener("dispose",$),Bt=new Map,H.programs=Bt);let Gt=Bt.get(yt);if(Gt!==void 0){if(H.currentProgram===Gt&&H.lightsStateVersion===ht)return xt(A,Tt),Gt}else Tt.uniforms=j.getUniforms(A),A.onBeforeCompile(Tt,_),Gt=j.acquireProgram(Tt,yt),Bt.set(yt,Gt),H.uniforms=Tt.uniforms;const Ot=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=ot.uniform),xt(A,Tt),H.needsLights=jt(A),H.lightsStateVersion=ht,H.needsLights&&(Ot.ambientLightColor.value=O.state.ambient,Ot.lightProbe.value=O.state.probe,Ot.directionalLights.value=O.state.directional,Ot.directionalLightShadows.value=O.state.directionalShadow,Ot.spotLights.value=O.state.spot,Ot.spotLightShadows.value=O.state.spotShadow,Ot.rectAreaLights.value=O.state.rectArea,Ot.ltc_1.value=O.state.rectAreaLTC1,Ot.ltc_2.value=O.state.rectAreaLTC2,Ot.pointLights.value=O.state.point,Ot.pointLightShadows.value=O.state.pointShadow,Ot.hemisphereLights.value=O.state.hemi,Ot.directionalShadowMap.value=O.state.directionalShadowMap,Ot.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ot.spotShadowMap.value=O.state.spotShadowMap,Ot.spotLightMatrix.value=O.state.spotLightMatrix,Ot.spotLightMap.value=O.state.spotLightMap,Ot.pointShadowMap.value=O.state.pointShadowMap,Ot.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Gt,H.uniformsList=null,Gt}function gt(A){if(A.uniformsList===null){const I=A.currentProgram.getUniforms();A.uniformsList=oa.seqWithValue(I.seq,A.uniforms)}return A.uniformsList}function xt(A,I){const V=St.get(A);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function Lt(A,I,V,H,O){I.isScene!==!0&&(I=At),$t.resetTextureUnits();const Z=I.fog,ht=H.isMeshStandardMaterial?I.environment:null,Tt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ir,yt=(H.isMeshStandardMaterial?Ce:Oe).get(H.envMap||ht),Bt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Gt=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ot=!!V.morphAttributes.position,Qt=!!V.morphAttributes.normal,ue=!!V.morphAttributes.color;let De=Di;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(De=_.toneMapping);const we=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,me=we!==void 0?we.length:0,Nt=St.get(H),he=p.state.lights;if(ie===!0&&(q===!0||A!==b)){const Ke=A===b&&H.id===M;ot.setState(H,A,Ke)}let oe=!1;H.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==he.state.version||Nt.outputColorSpace!==Tt||O.isBatchedMesh&&Nt.batching===!1||!O.isBatchedMesh&&Nt.batching===!0||O.isBatchedMesh&&Nt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Nt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Nt.instancing===!1||!O.isInstancedMesh&&Nt.instancing===!0||O.isSkinnedMesh&&Nt.skinning===!1||!O.isSkinnedMesh&&Nt.skinning===!0||O.isInstancedMesh&&Nt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Nt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Nt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Nt.instancingMorph===!1&&O.morphTexture!==null||Nt.envMap!==yt||H.fog===!0&&Nt.fog!==Z||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ot.numPlanes||Nt.numIntersection!==ot.numIntersection)||Nt.vertexAlphas!==Bt||Nt.vertexTangents!==Gt||Nt.morphTargets!==Ot||Nt.morphNormals!==Qt||Nt.morphColors!==ue||Nt.toneMapping!==De||Nt.morphTargetsCount!==me)&&(oe=!0):(oe=!0,Nt.__version=H.version);let en=Nt.currentProgram;oe===!0&&(en=Br(H,I,O));let oi=!1,je=!1,xn=!1;const Ae=en.getUniforms(),fn=Nt.uniforms;if(wt.useProgram(en.program)&&(oi=!0,je=!0,xn=!0),H.id!==M&&(M=H.id,je=!0),oi||b!==A){wt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ae.setValue(L,"projectionMatrix",A.projectionMatrix),Ae.setValue(L,"viewMatrix",A.matrixWorldInverse);const tn=Ae.map.cameraPosition;tn!==void 0&&tn.setValue(L,mt.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&Ae.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ae.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,je=!0,xn=!0)}if(O.isSkinnedMesh){Ae.setOptional(L,O,"bindMatrix"),Ae.setOptional(L,O,"bindMatrixInverse");const Ke=O.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Ae.setValue(L,"boneTexture",Ke.boneTexture,$t))}O.isBatchedMesh&&(Ae.setOptional(L,O,"batchingTexture"),Ae.setValue(L,"batchingTexture",O._matricesTexture,$t),Ae.setOptional(L,O,"batchingIdTexture"),Ae.setValue(L,"batchingIdTexture",O._indirectTexture,$t),Ae.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Ae.setValue(L,"batchingColorTexture",O._colorsTexture,$t));const yn=V.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&st.update(O,V,en),(je||Nt.receiveShadow!==O.receiveShadow)&&(Nt.receiveShadow=O.receiveShadow,Ae.setValue(L,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(fn.envMap.value=yt,fn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&I.environment!==null&&(fn.envMapIntensity.value=I.environmentIntensity),je&&(Ae.setValue(L,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&it(fn,xn),Z&&H.fog===!0&&Q.refreshFogUniforms(fn,Z),Q.refreshMaterialUniforms(fn,H,k,F,p.state.transmissionRenderTarget[A.id]),oa.upload(L,gt(Nt),fn,$t)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(oa.upload(L,gt(Nt),fn,$t),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ae.setValue(L,"center",O.center),Ae.setValue(L,"modelViewMatrix",O.modelViewMatrix),Ae.setValue(L,"normalMatrix",O.normalMatrix),Ae.setValue(L,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ke=H.uniformsGroups;for(let tn=0,$e=Ke.length;tn<$e;tn++){const Mn=Ke[tn];Kt.update(Mn,en),Kt.bind(Mn,en)}}return en}function it(A,I){A.ambientLightColor.needsUpdate=I,A.lightProbe.needsUpdate=I,A.directionalLights.needsUpdate=I,A.directionalLightShadows.needsUpdate=I,A.pointLights.needsUpdate=I,A.pointLightShadows.needsUpdate=I,A.spotLights.needsUpdate=I,A.spotLightShadows.needsUpdate=I,A.rectAreaLights.needsUpdate=I,A.hemisphereLights.needsUpdate=I}function jt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,I,V){const H=St.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),St.get(A.texture).__webglTexture=I,St.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,I){const V=St.get(A);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0};const ye=L.createFramebuffer();this.setRenderTarget=function(A,I=0,V=0){C=A,E=I,R=V;let H=!0,O=null,Z=!1,ht=!1;if(A){const yt=St.get(A);if(yt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(L.FRAMEBUFFER,null),H=!1;else if(yt.__webglFramebuffer===void 0)$t.setupRenderTarget(A);else if(yt.__hasExternalTextures)$t.rebindTextures(A,St.get(A.texture).__webglTexture,St.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ot=A.depthTexture;if(yt.__boundDepthTexture!==Ot){if(Ot!==null&&St.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(A)}}const Bt=A.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(ht=!0);const Gt=St.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[I])?O=Gt[I][V]:O=Gt[I],Z=!0):A.samples>0&&$t.useMultisampledRTT(A)===!1?O=St.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[V]:O=Gt,T.copy(A.viewport),D.copy(A.scissor),z=A.scissorTest}else T.copy(lt).multiplyScalar(k).floor(),D.copy(zt).multiplyScalar(k).floor(),z=le;if(V!==0&&(O=ye),wt.bindFramebuffer(L.FRAMEBUFFER,O)&&H&&wt.drawBuffers(A,O),wt.viewport(T),wt.scissor(D),wt.setScissorTest(z),Z){const yt=St.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,yt.__webglTexture,V)}else if(ht){const yt=I;for(let Bt=0;Bt<A.textures.length;Bt++){const Gt=St.get(A.textures[Bt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Bt,Gt.__webglTexture,V,yt)}}else if(A!==null&&V!==0){const yt=St.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yt.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(A,I,V,H,O,Z,ht,Tt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=St.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ht!==void 0&&(yt=yt[ht]),yt){wt.bindFramebuffer(L.FRAMEBUFFER,yt);try{const Bt=A.textures[Tt],Gt=Bt.format,Ot=Bt.type;if(!It.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=A.width-H&&V>=0&&V<=A.height-O&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Tt),L.readPixels(I,V,H,O,Dt.convert(Gt),Dt.convert(Ot),Z))}finally{const Bt=C!==null?St.get(C).__webglFramebuffer:null;wt.bindFramebuffer(L.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,I,V,H,O,Z,ht,Tt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=St.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ht!==void 0&&(yt=yt[ht]),yt)if(I>=0&&I<=A.width-H&&V>=0&&V<=A.height-O){wt.bindFramebuffer(L.FRAMEBUFFER,yt);const Bt=A.textures[Tt],Gt=Bt.format,Ot=Bt.type;if(!It.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Qt),L.bufferData(L.PIXEL_PACK_BUFFER,Z.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Tt),L.readPixels(I,V,H,O,Dt.convert(Gt),Dt.convert(Ot),0);const ue=C!==null?St.get(C).__webglFramebuffer:null;wt.bindFramebuffer(L.FRAMEBUFFER,ue);const De=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ap(L,De,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Qt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Z),L.deleteBuffer(Qt),L.deleteSync(De),Z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,I=null,V=0){const H=Math.pow(2,-V),O=Math.floor(A.image.width*H),Z=Math.floor(A.image.height*H),ht=I!==null?I.x:0,Tt=I!==null?I.y:0;$t.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,ht,Tt,O,Z),wt.unbindTexture()};const Mi=L.createFramebuffer(),hn=L.createFramebuffer();this.copyTextureToTexture=function(A,I,V=null,H=null,O=0,Z=null){Z===null&&(O!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Z=O,O=0):Z=0);let ht,Tt,yt,Bt,Gt,Ot,Qt,ue,De;const we=A.isCompressedTexture?A.mipmaps[Z]:A.image;if(V!==null)ht=V.max.x-V.min.x,Tt=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,Bt=V.min.x,Gt=V.min.y,Ot=V.isBox3?V.min.z:0;else{const yn=Math.pow(2,-O);ht=Math.floor(we.width*yn),Tt=Math.floor(we.height*yn),A.isDataArrayTexture?yt=we.depth:A.isData3DTexture?yt=Math.floor(we.depth*yn):yt=1,Bt=0,Gt=0,Ot=0}H!==null?(Qt=H.x,ue=H.y,De=H.z):(Qt=0,ue=0,De=0);const me=Dt.convert(I.format),Nt=Dt.convert(I.type);let he;I.isData3DTexture?($t.setTexture3D(I,0),he=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?($t.setTexture2DArray(I,0),he=L.TEXTURE_2D_ARRAY):($t.setTexture2D(I,0),he=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);const oe=L.getParameter(L.UNPACK_ROW_LENGTH),en=L.getParameter(L.UNPACK_IMAGE_HEIGHT),oi=L.getParameter(L.UNPACK_SKIP_PIXELS),je=L.getParameter(L.UNPACK_SKIP_ROWS),xn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,we.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,we.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Bt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ot);const Ae=A.isDataArrayTexture||A.isData3DTexture,fn=I.isDataArrayTexture||I.isData3DTexture;if(A.isDepthTexture){const yn=St.get(A),Ke=St.get(I),tn=St.get(yn.__renderTarget),$e=St.get(Ke.__renderTarget);wt.bindFramebuffer(L.READ_FRAMEBUFFER,tn.__webglFramebuffer),wt.bindFramebuffer(L.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let Mn=0;Mn<yt;Mn++)Ae&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(A).__webglTexture,O,Ot+Mn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(I).__webglTexture,Z,De+Mn)),L.blitFramebuffer(Bt,Gt,ht,Tt,Qt,ue,ht,Tt,L.DEPTH_BUFFER_BIT,L.NEAREST);wt.bindFramebuffer(L.READ_FRAMEBUFFER,null),wt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||St.has(A)){const yn=St.get(A),Ke=St.get(I);wt.bindFramebuffer(L.READ_FRAMEBUFFER,Mi),wt.bindFramebuffer(L.DRAW_FRAMEBUFFER,hn);for(let tn=0;tn<yt;tn++)Ae?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yn.__webglTexture,O,Ot+tn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yn.__webglTexture,O),fn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ke.__webglTexture,Z,De+tn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ke.__webglTexture,Z),O!==0?L.blitFramebuffer(Bt,Gt,ht,Tt,Qt,ue,ht,Tt,L.COLOR_BUFFER_BIT,L.NEAREST):fn?L.copyTexSubImage3D(he,Z,Qt,ue,De+tn,Bt,Gt,ht,Tt):L.copyTexSubImage2D(he,Z,Qt,ue,Bt,Gt,ht,Tt);wt.bindFramebuffer(L.READ_FRAMEBUFFER,null),wt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else fn?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(he,Z,Qt,ue,De,ht,Tt,yt,me,Nt,we.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(he,Z,Qt,ue,De,ht,Tt,yt,me,we.data):L.texSubImage3D(he,Z,Qt,ue,De,ht,Tt,yt,me,Nt,we):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Z,Qt,ue,ht,Tt,me,Nt,we.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Z,Qt,ue,we.width,we.height,me,we.data):L.texSubImage2D(L.TEXTURE_2D,Z,Qt,ue,ht,Tt,me,Nt,we);L.pixelStorei(L.UNPACK_ROW_LENGTH,oe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,en),L.pixelStorei(L.UNPACK_SKIP_PIXELS,oi),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,xn),Z===0&&I.generateMipmaps&&L.generateMipmap(he),wt.unbindTexture()},this.initRenderTarget=function(A){St.get(A).__webglFramebuffer===void 0&&$t.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$t.setTextureCube(A,0):A.isData3DTexture?$t.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$t.setTexture2DArray(A,0):$t.setTexture2D(A,0),wt.unbindTexture()},this.resetState=function(){E=0,R=0,C=null,wt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const Ev=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:xf,AddEquation:Ji,AddOperation:mf,AdditiveBlending:Js,AgXToneMapping:Mf,AlphaFormat:Yc,AlwaysCompare:Uf,AlwaysDepth:pa,AlwaysStencilFunc:Rc,ArcCurve:$f,ArrayCamera:ld,BackSide:We,BasicDepthPacking:Ef,Box3:or,BoxGeometry:ki,BufferAttribute:gn,BufferGeometry:Re,ByteType:Gc,Cache:sa,Camera:iu,CanvasTexture:Kf,CatmullRomCurve3:hu,CineonToneMapping:_f,CircleGeometry:vo,ClampToEdgeWrapping:Qi,Color:Yt,ColorManagement:de,ConeGeometry:xl,ConstantAlphaFactor:ff,ConstantColorFactor:uf,CubeCamera:Gf,CubeReflectionMapping:Lr,CubeRefractionMapping:Ur,CubeTexture:ru,CubeUVReflectionMapping:po,CubicBezierCurve:Jf,CubicBezierCurve3:Zf,CullFaceBack:Tc,CullFaceFront:Yh,CullFaceNone:qh,Curve:_i,CustomBlending:Kh,CustomToneMapping:yf,CylinderGeometry:mn,Data3DTexture:zf,DataArrayTexture:Qc,DataTexture:ml,DataUtils:kf,DefaultLoadingManager:od,DepthFormat:hs,DepthStencilFormat:fs,DepthTexture:au,DirectionalLight:Qa,DodecahedronGeometry:yl,DoubleSide:ke,DstAlphaFactor:sf,DstColorFactor:af,DynamicDrawUsage:mo,EllipseCurve:cu,EqualCompare:Cf,EqualDepth:ga,EquirectangularReflectionMapping:ya,EquirectangularRefractionMapping:Ma,Euler:Xn,EventDispatcher:Or,ExternalTexture:lu,Float32BufferAttribute:Jt,FloatType:ti,FrontSide:Fi,Frustum:gl,GLSL3:Cc,GreaterCompare:Pf,GreaterDepth:_a,GreaterEqualCompare:Lf,GreaterEqualDepth:va,Group:Ve,HalfFloatType:Fr,HemisphereLight:mu,IcosahedronGeometry:Nr,ImageLoader:ad,ImageUtils:Ff,InstancedBufferAttribute:Pc,InstancedMesh:Vi,IntType:sl,InterleavedBuffer:qf,InterleavedBufferAttribute:ro,KeepStencilOp:Mr,LatheGeometry:xo,Layers:tu,LessCompare:Rf,LessDepth:ma,LessEqualCompare:Jc,LessEqualDepth:Dr,Light:pu,Line:jf,LineBasicMaterial:go,LineCurve:Qf,LineCurve3:td,LineSegments:vl,LinearFilter:En,LinearMipmapLinearFilter:tr,LinearMipmapNearestFilter:ia,LinearSRGBColorSpace:Ir,LinearToneMapping:gf,LinearTransfer:Qs,Loader:Sl,LoadingManager:sd,Material:Bi,MathUtils:pe,Matrix3:Zt,Matrix4:_e,MaxEquation:Qh,Mesh:Fe,MeshBasicMaterial:Ie,MeshDepthMaterial:id,MeshDistanceMaterial:rd,MeshStandardMaterial:Qe,MinEquation:Zh,MirroredRepeatWrapping:Zs,MixOperation:pf,MultiplyBlending:Ac,MultiplyOperation:Vc,NearestFilter:wn,NearestMipmapLinearFilter:Fs,NearestMipmapNearestFilter:bf,NeutralToneMapping:Sf,NeverCompare:Af,NeverDepth:da,NoBlending:di,NoColorSpace:Ci,NoToneMapping:Di,NormalBlending:Rr,NotEqualCompare:Df,NotEqualDepth:xa,Object3D:Te,ObjectSpaceNormalMap:wf,OneFactor:ef,OneMinusConstantAlphaFactor:df,OneMinusConstantColorFactor:hf,OneMinusDstAlphaFactor:of,OneMinusDstColorFactor:lf,OneMinusSrcAlphaFactor:fa,OneMinusSrcColorFactor:rf,OrthographicCamera:gu,PCFShadowMap:kc,PCFSoftShadowMap:jh,PMREMGenerator:Lc,PerspectiveCamera:Dn,Plane:$i,PlaneGeometry:un,Points:ou,PointsMaterial:_l,PolyhedronGeometry:_o,QuadraticBezierCurve:ed,QuadraticBezierCurve3:fu,Quaternion:Fn,RED_GREEN_RGTC2_Format:ja,RED_RGTC1_Format:qa,REVISION:rl,RGBADepthPacking:Tf,RGBAFormat:Un,RGBAIntegerFormat:hl,RGBA_ASTC_10x10_Format:ka,RGBA_ASTC_10x5_Format:Oa,RGBA_ASTC_10x6_Format:za,RGBA_ASTC_10x8_Format:Ba,RGBA_ASTC_12x10_Format:Va,RGBA_ASTC_12x12_Format:Ha,RGBA_ASTC_4x4_Format:Ca,RGBA_ASTC_5x4_Format:Pa,RGBA_ASTC_5x5_Format:Da,RGBA_ASTC_6x5_Format:La,RGBA_ASTC_6x6_Format:Ua,RGBA_ASTC_8x5_Format:Ia,RGBA_ASTC_8x6_Format:Na,RGBA_ASTC_8x8_Format:Fa,RGBA_BPTC_Format:Ga,RGBA_ETC2_EAC_Format:Ra,RGBA_PVRTC_2BPPV1_Format:Ta,RGBA_PVRTC_4BPPV1_Format:Ea,RGBA_S3TC_DXT1_Format:ks,RGBA_S3TC_DXT3_Format:Vs,RGBA_S3TC_DXT5_Format:Hs,RGBFormat:jc,RGB_BPTC_SIGNED_Format:Wa,RGB_BPTC_UNSIGNED_Format:Xa,RGB_ETC1_Format:wa,RGB_ETC2_Format:Aa,RGB_PVRTC_2BPPV1_Format:ba,RGB_PVRTC_4BPPV1_Format:Sa,RGB_S3TC_DXT1_Format:Bs,RGFormat:Kc,RGIntegerFormat:ul,Ray:dl,RedFormat:ll,RedIntegerFormat:cl,ReinhardToneMapping:vf,RenderTarget:Of,RepeatWrapping:ir,ReverseSubtractEquation:Jh,RingGeometry:yo,SIGNED_RED_GREEN_RGTC2_Format:Ka,SIGNED_RED_RGTC1_Format:Ya,SRGBColorSpace:an,SRGBTransfer:Me,Scene:Xf,ShaderChunk:te,ShaderLib:$n,ShaderMaterial:Nn,ShortType:Wc,Source:fl,Sphere:ar,SphereGeometry:si,SplineCurve:nd,Sprite:su,SpriteMaterial:pl,SrcAlphaFactor:ha,SrcAlphaSaturateFactor:cf,SrcColorFactor:nf,StaticDrawUsage:$a,SubtractEquation:$h,SubtractiveBlending:wc,TangentSpaceNormalMap:$c,Texture:Xe,TextureLoader:du,TorusGeometry:mi,Triangle:Ln,TubeGeometry:Ml,UVMapping:Hc,Uint16BufferAttribute:eu,Uint32BufferAttribute:nu,UniformsLib:pt,UniformsUtils:Hf,UnsignedByteType:ri,UnsignedInt101111Type:qc,UnsignedInt248Type:us,UnsignedInt5999Type:Xc,UnsignedIntType:rr,UnsignedShort4444Type:ol,UnsignedShort5551Type:al,UnsignedShortType:cs,VSMShadowMap:li,Vector2:Mt,Vector3:U,Vector4:Ne,WebGLCoordinateSystem:ei,WebGLCubeRenderTarget:Wf,WebGLRenderTarget:sr,WebGLRenderer:md,WebGLUtils:pd,WebGPUCoordinateSystem:to,WebXRController:ra,ZeroFactor:tf,createCanvasElement:Nf},Symbol.toStringTag,{value:"Module"})),ut=(...i)=>new U(...i),aa=1495978707e-1,Pe=946073e7,so=299792.458,cn=44e5,_u=i=>cn*i**.43,Ge=[],at={},tl=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let Mo=0;function xe(i,t,e,n,r,s,o=3.05){const a={id:i,name:t,kind:e,r:n,p:r,info:s,section:Mo,view:o,delta:ut()};return Ge.push(a),at[i]=a,r}xe("station","天宫空间站","空间站",.022,ut(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const gd=xe("earth","地球","行星",6371,ut(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");xe("moon","月球","卫星",1737,gd.clone().add(ut(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");Mo++;const vd=xe("sun","太阳","恒星",696340,gd.clone().add(ut(-.48,0,-1).setLength(cn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function On(i,t,e=0){return ut(Math.cos(t),e,Math.sin(t)).setLength(_u(i)).add(vd)}xe("mercury","水星","行星",2440,On(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");xe("venus","金星","行星",6052,On(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");xe("mars","火星","行星",3390,On(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");xe("belt","小行星带","岩石群",.6,On(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const El=xe("jupiter","木星","行星",69911,On(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),Tv=xe("saturn","土星","行星",58232,On(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);xe("uranus","天王星","行星",25362,On(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");xe("neptune","海王星","行星",24622,On(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");Mo++;function So(i,t,e,n,r,s,o,a){xe(i,t,"卫星",e,ut(s,o,1).setLength(r).add(n),a)}So("io","木卫一",1822,El,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");So("europa","木卫二",1561,El,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");So("ganymede","木卫三",2634,El,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");So("callisto","木卫四",2410,El,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");So("titan","土卫六",2575,Tv,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");xe("ceres","谷神星","矮行星",470,On(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");xe("pluto","冥王星","矮行星",1188,On(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");xe("haumea","妊神星","矮行星",800,On(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");xe("makemake","鸟神星","矮行星",715,On(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");xe("eris","阋神星","矮行星",1163,On(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");Mo++;xe("voyager","旅行者 1 号","探测器",.003,ut(.31,.52,-1).setLength(so*86400).add(vd),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const _d=xe("tris","三体星","行星",8440,ut(-.53,.13,-1).setLength(4.37*Pe),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");xe("tri","智子实验场","科幻场景",.012,_d.clone().add(ut(0,8480,0)),"在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[i,t,e,n,r,s]of[["alpha","南门二 A",85e4,-.55,.29,-1],["beta","南门二 B",6e5,.47,.3,-1],["proxima","比邻星",107e3,.17,.42,-1]])xe(i,t,"恒星",e,ut(n,r,s).multiplyScalar(e*17).add(_d),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");xe("sirius","天狼星","恒星",119e4,ut(.82,.47,-1).setLength(8.6*Pe),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");xe("vega","织女星","恒星",164e4,ut(-.19,.38,1).setLength(25*Pe),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");Mo++;const xd=ut(-26e3*Pe,0,0);xe("milky","银河系","棒旋星系",5e4*Pe,xd,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);xe("hole","人马座 A*","超大质量黑洞",127e5,xd,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",9.1);xe("m31","仙女座星系","M31",105e3*Pe,ut(.52,-.23,-1).setLength(25e5*Pe),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");xe("heic0506a","涡状星系","M51",38e3*Pe,ut(-.34,.26,-1).setLength(23e6*Pe),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");xe("opo0328a","草帽星系","M104",25e3*Pe,ut(.87,.12,.44).setLength(29e6*Pe),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");xe("heic0602a","风车星系","M101",85e3*Pe,ut(-.67,-.32,.98).setLength(21e6*Pe),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");function Hn(i){for(const[t,e]of[[Pe*1e6,"百万光年"],[Pe,"光年"],[so*86400,"光日"],[aa,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(i>=t*.99999||t===.001)return(i/t).toLocaleString("en-US",{maximumFractionDigits:i/t<10?2:1})+" "+e}function wv(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Re;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let v=0;v<f.count;++v)u.push(f.getX(v)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in s){const u=Uh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const v=Uh(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(v)}}return c}function Uh(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new gn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let v=0;v<e;v++){const x=h.getComponent(d,v);a.setComponent(d+u,v,x)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}function Av(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let o=0;const a=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let S=0,m=a.length;S<m;S++){const _=a[S],y=i.attributes[_];c[_]=new y.constructor(new y.array.constructor(y.count*y.itemSize),y.itemSize,y.normalized);const E=i.morphAttributes[_];E&&(l[_]||(l[_]=[]),E.forEach((R,C)=>{const M=new R.array.constructor(R.count*R.itemSize);l[_][C]=new R.constructor(M,R.itemSize,R.normalized)}))}const f=t*.5,v=Math.log10(1/t),x=Math.pow(10,v),g=f*x;for(let S=0;S<s;S++){const m=n?n.getX(S):S;let _="";for(let y=0,E=a.length;y<E;y++){const R=a[y],C=i.getAttribute(R),M=C.itemSize;for(let b=0;b<M;b++)_+=`${~~(C[u[b]](m)*x+g)},`}if(_ in e)h.push(e[_]);else{for(let y=0,E=a.length;y<E;y++){const R=a[y],C=i.getAttribute(R),M=i.morphAttributes[R],b=C.itemSize,T=c[R],D=l[R];for(let z=0;z<b;z++){const W=u[z],G=d[z];if(T[G](o,C[W](m)),M)for(let X=0,F=M.length;X<F;X++)D[X][G](o,M[X][W](m))}}e[_]=o,h.push(o),o++}}const p=i.clone();for(const S in i.attributes){const m=c[S];if(p.setAttribute(S,new m.constructor(m.array.slice(0,o*m.itemSize),m.itemSize,m.normalized)),S in l)for(let _=0;_<l[S].length;_++){const y=l[S][_];p.morphAttributes[S][_]=new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)}}return p.setIndex(h),p}const Ls=new U;function kn(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Ls.copy(t),Ls[n]=0,Ls.normalize();const l=.5*o/(o+a),h=1-Ls.angleTo(i)/c;return Math.sign(Ls[e])===1?h*l:a/(o+a)+l+l*(1-h)}class xu extends ki{constructor(t=1,e=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new U,l=new U,h=new U(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,v=u.length/6,x=new U,g=.5/o;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/v)){case 0:x.set(1,0,0),f[S+0]=kn(x,l,"z","y",s,n),f[S+1]=1-kn(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),f[S+0]=1-kn(x,l,"z","y",s,n),f[S+1]=1-kn(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),f[S+0]=1-kn(x,l,"x","z",s,t),f[S+1]=kn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),f[S+0]=1-kn(x,l,"x","z",s,t),f[S+1]=1-kn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),f[S+0]=1-kn(x,l,"x","y",s,t),f[S+1]=1-kn(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),f[S+0]=kn(x,l,"x","y",s,t),f[S+1]=1-kn(x,l,"y","x",s,e);break}}static fromJSON(t){return new xu(t.width,t.height,t.depth,t.segments,t.radius)}}const Wt=15001320,Ht=9543342,Ue=1516082,ln=13144133,Er=14495780;function vn(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const r=new Kf(n);return r.colorSpace=an,r.anisotropy=4,r}const oo=i=>new Ie({color:i});function gi(){const i=new Map,t=new Ve;function e(l,h,u,d,f,v=0,x=0,g=0){const p=l.index?l.toNonIndexed():l;p.rotateX(v).rotateY(x).rotateZ(g).translate(u,d,f),i.has(h)||i.set(h,[]),i.get(h).push(p)}const n=(l,h,u,d,...f)=>e(new ki(h,u,d),l,...f),r=(l,h,u,d,f,...v)=>e(new xu(h,u,d,2,f),l,...v),s=(l,h,u,...d)=>e(new mn(h,h,u,24),l,...d),o=(l,h,u,d,...f)=>e(new si(1,24,16).scale(h,u,d),l,...f);function a(l,h,u,d){const f=ut(...u),v=ut(...d),x=v.clone().sub(f),g=new mn(h,h,x.length(),8);g.applyQuaternion(new Fn().setFromUnitVectors(ut(0,1),x.normalize())),e(g,l,...f.lerp(v,.5))}function c(){for(const[l,h]of i){const u=l.isMaterial?l:new Qe({color:l,roughness:l===ln?.31:.59,metalness:l===ln?.45:.16});t.add(new Fe(wv(h),u))}return t}return{put:e,box:n,pad:r,cyl:s,ball:o,rod:a,end:c}}const Ee=Math.PI/2;function yu(i,t,e,n){i.fillStyle="#eb2119",i.fillRect(t,e,n,n*2/3),i.fillStyle="#ffdf41";for(const[r,s,o]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){i.beginPath();for(let a=0;a<10;a++){let c=a*Math.PI/5-Ee,l=n*o*(a%2?.42:1);i.lineTo(t+r*n+Math.cos(c)*l,e+s*n+Math.sin(c)*l)}i.fill()}}function Rv(){const{box:i,cyl:t,ball:e,rod:n,put:r,end:s}=gi(),o=new Qe({map:vn(256,512,u=>{u.fillStyle="#8590b7",u.fillRect(0,0,256,512);for(let d=0;d<12;d++)for(let f=0;f<40;f++)u.fillStyle=["#243874","#263992","#1b2861","#304783"][(d*17+f*3)%4],u.fillRect(d*21+2,f*12.7+2,20.4,11.8);u.fillStyle="#c7b68c";for(let d=1;d<5;d++)u.fillRect(0,d*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),a=new Ie({map:vn(512,128,u=>{u.fillStyle="#e5e5e4",u.fillRect(0,0,512,128),yu(u,8,11,156),u.fillStyle="#161c35",u.font="bold 59px sans-serif",u.fillText("中国空间站",189,72),u.font="21px sans-serif",u.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),c=oo(6811647);function l(u,d,f,v=Wt){t(v,d,f,u,0,0,0,0,Ee);for(let x of[-1,1])for(let g of[.07,.24,.46])t(g===.24?Ue:Ht,d+.04,.085,u+x*(f/2-g),0,0,0,0,Ee);for(let x=0;x<12;x++){const g=x*Math.PI/6;i(Ht,f,.035,.045,u,d*Math.cos(g),d*Math.sin(g),g)}}l(0,1.74,4);for(const u of[-1,1]){l(u*6.25,1.63,8),l(u*11.12,1.36,1.8,ln),l(u*13.1,1.03,2.3),l(u*15.1,.65,1.7,Ue),t(Ue,.4,5,u*17,0,0,0,0,Ee);for(let d=0;d<7;d++)i(d%3?Wt:Ht,.88,.14,1.52,u*(2.8+d),1.56,0),i(d%2?13817563:Wt,.94,1.1,.13,u*(2.7+d),.07,1.6),i(ln,.07,.07,1.2,u*(3+d),1.9,.3),n(Ht,.045,[u*(2.5+d),1.6,0],[u*(3+d),1.9,.3]);r(new un(3.8,.95),a,u*6.1,.12,1.7);for(const d of[-1,1]){const f=u*17.3;for(let v=0;v<3;v++){let x=d*(3.94+5.8*v);i(o,4.15,5.68,.07,f,x,0);for(const g of[-1,1])i(Ht,.047,5.76,.095,f+g*2.08,x,0);i(ln,4.2,.065,.1,f,x+d*2.87,0)}i(Ht,.15,18,.15,f,d*9.7,-.12),i(ln,.46,1.3,.55,f,d*.6,0),e(c,.095,.095,.095,f,d*18.47,.11)}t(Ht,.23,2,u*9,2.2,0),e(Wt,.84,.22,.84,u*9,3.24,0,.61)}for(const[u,d,f,v]of[[-5.6,1.6,8,Wt],[-11,2.07,5.4,Wt],[-14.2,1.55,1.3,ln],[-17,1.1,4,Ht],[2.5,1,2,ln],[4.4,1.26,2.3,Wt],[6.7,1.05,2.5,Ue],[8.4,.98,1,Wt]]){t(v,d,f,0,0,u,Ee);for(let x of[-.47,-.39,.4,.47])t(Ht,d+.07,.105,0,0,u+f*x,Ee)}for(const u of[-1,1]){for(const d of[-17,4.5])i(Ht,7,.09,.12,u*3.8,0,d),i(o,4.6,1.77,.05,u*4.2,0,d,.5);for(let d=0;d<2;d++)i(o,4.3,.08,3.56,u*(4.6+d*4.46),0,-11);t(Ht,.22,12,u*6,0,-11,0,0,Ee),n(Wt,.15,[0,1,-4],[u*3,3,-6]),n(Wt,.15,[u*3,3,-6],[u*7,2,-7])}const h=s();return h.rotation.set(.4,-.51,.3,"ZYX"),h}function Cv(){const{pad:i,cyl:t,ball:e,rod:n,box:r,end:s}=gi(),o=oo(7928575),a=new Ie({map:vn(192,128,c=>yu(c,0,0,192))});i(Wt,.54,.64,.37,.14,0,.1,0),e(Wt,.26,.265,.265,0,.57,0),e(Ue,.255,.215,.24,0,.57,-.065),e(ln,.249,.195,.24,0,.57,-.081),t(Ht,.235,.07,0,.36,0),i(Ue,.54,.7,.28,.055,0,.07,.21),i(Wt,.495,.65,.26,.05,0,.08,.265),i(Ht,.4,.27,.04,.015,0,.212,.399),r(a,.25,.16,.012,0,.225,.426);for(let c=0;c<5;c++)r(Ue,.29,.014,.012,0,-.055-c*.026,.401);for(const c of[-1,1]){e(Wt,.146,.155,.16,c*.29,.24,0),n(Wt,.115,[.31*c,.23,0],[.457*c,-.06,-.08]),n(Er,.119,[.34*c,.17,-.017],[.36*c,.13,-.028]),e(Ht,.111,.108,.11,.46*c,-.06,-.08),n(Wt,.104,[.46*c,-.06,-.08],[.59*c,-.15,-.305]),e(Wt,.09,.092,.145,c*.6,-.16,-.34),i(Wt,.24,.46,.25,.096,.148*c,-.336,0,0,0,c*.12),e(Ht,.116,.12,.12,c*.18,-.534,.025),i(Wt,.212,.37,.21,.067,.2*c,-.67,.135,-.55,0,c*.1),t(Er,.11,.045,c*.2,-.71,.16,-.55),i(Wt,.216,.19,.34,.045,c*.22,-.85,.17,-.5),i(Ue,.22,.05,.35,.015,c*.22,-.94,.202,-.5),t(Ht,.077,.53,.302*c,.04,.25),t(Ue,.085,.125,.302*c,-.187,.25),t(o,.089,.03,.302*c,-.237,.25),r(o,.048,.022,.03,.173*c,-.164,.405);for(let l=0;l<5;l++)t(12830407,.125,.018,c*.149,-.32-l*.035,0)}return s()}function Pv(i){const{put:t,box:e,cyl:n,rod:r,end:s}=gi(),o=11765828,a=2435129;for(let u=0;u<24;u++){const d=u*Math.PI/12,f=Math.cos(d),v=Math.sin(d),x=g=>[g*f,.82+.523*g*g*.205-.852*g*v,.852*g*g*.205+.523*g*v];r(Ht,.009,x(.16),x(.9)),r(Ht,.009,x(.9),x(1.84)),u%6===3&&r(Ht,.025,x(1.8),[0,1.69,1.53]),e(u%3?o:a,.216,.39,.076,.93*f,.038,.93*v,0,Ee-d);for(let g=0;g<3;g++)e(Ht,.17,.015,.02,.975*f,.22-g*.06,.975*v,0,Ee-d);n(Ht,.006,.01,.224*f,.05+.224*v,1.119,Ee)}t(new mi(1.84,.026,8,88),Ht,0,1.183,.592,1.02-Ee);for(let u=0;u<4;u++)n(u%2?ln:a,.094-u*.01,.085,0,1.747+u*.046,1.624+u*.073,1.02);for(let u of[-1,1]){for(let d=0;d<3;d++){const f=(v,x)=>[u*(.83+v*.21),.19*Math.sin(x*2.094),.19*Math.cos(x*2.094)];for(let v=0;v<11;v++)r(Ht,.012,f(v,d),f(v+1,d)),r(o,.011,f(v,d),f(v+1,d+1));e(a,.24,.23,.31,u*3.54,.27-d*.195,.24),n(Ht,.09,.17,u*3.54,.27-d*.195,.45,Ee),n(397353,.073,.018,u*3.54,.27-d*.195,.54,Ee)}for(let d=0;d<9;d++)e(d%2?Ht:o,.14,.022,.012,u*.345,-.155+d*.048,1.077);for(let d=0;d<4;d++)r(d%2?Ht:ln,.007,[u*.46,.19-d*.027,1.02],[u*.675,-.26,.78])}for(let u=0;u<3;u++){const d=-2.98-u*.49;n(a,.189,.46,d,0,0,0,0,Ee);for(let f=0;f<10;f++)e(Ht,.442,.025,.55,d,0,0,f*.314)}for(let u=0;u<32;u++){const d=(f,v)=>[-.7-f*.262,.23+f*.127+v*.074,-f*.0625];r(Ht,.009,d(u,1),d(u+1,1)),r(Ht,.007,d(u,u%2),d(u+1,1-u%2))}const c=[];for(let u=0;u<24;u++)c.push(new Mt(u*.08,(u*.08)**2*.205));t(new xo(c,72),new Qe({color:Wt,side:ke}),0,.82,0,1.02),n(Ue,.92,.67,0,.05,0),n(ln,.96,.12,0,.36,0),n(ln,.96,.08,0,-.28,0),e(Ue,.93,.55,.52,0,.04,.805),n(ln,.232,.07,0,.05,1.08,Ee);const l=new vo(.214,64),h=l.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,.238+(h.getX(u)-.5)*.456,.51+(h.getY(u)-.5)*.807);t(l,new Ie({map:i}),0,.05,1.119);for(let u of[-1,1]){r(Wt,.032,[u*1.4,1.13,.54],[0,1.69,1.53]),r(Ht,.016,[u*.53,-.19,0],[u*4,-3.55,.5]);for(let d=0;d<3;d++)r(Ht,.018,[u*.8,.21*Math.cos(d*2),.19*Math.sin(d*2)],[u*3.14,0,0]);for(let d=0;d<12;d++)r(Ht,.013,[u*(.92+.18*d),-.13,0],[u*(1.13+.18*d),.13,0])}n(ln,.115,.26,0,1.69,1.53,1.02);for(let u=0;u<15;u++)n(Ue,.21,.079,-2.73-.098*u,0,0,0,0,Ee);for(let u=0;u<3;u++)e(ln,.31,.25,.56,2.82+u*.32,0,0);return r(Ht,.025,[-.7,.23,0],[-9.1,4.3,-2]),s()}function Dv(){const{box:i,pad:t,cyl:e,ball:n,rod:r,end:s}=gi(),o=oo(5369087);t(Wt,.46,.54,.31,.1,0,-.455,.1),t(Ht,.43,.58,.24,.046,0,-.45,.31);for(const C of[-1,1])e(Wt,.079,.49,.236*C,-.47,.32),e(Ue,.06,.062,.236*C,-.742,.32);t(Ue,.39,.2,.145,.04,0,-.36,-.075),t(Ht,.36,.165,.135,.023,0,-.36,-.097),t(Ue,.228,.15,.092,.019,0,-.335,-.14);for(let C=0;C<6;C++)i(o,.021,.006,.034,(C-2.5)*.031,-.257,-.15);for(const C of[-1,1]){e(Ue,.029,.038,C*.154,-.275,-.118),e(C===1?Er:o,.025,.012,C*.154,-.252,-.118),n(Wt,.115,.12,.12,C*.235,-.275,.049),r(Wt,.105,[C*.111,-.625,.06],[C*.174,-1.014,-.163]);for(let M=0;M<6;M++)e(M===4?Er:Ht,.109,.015,C*(.14+M*.005),-.82-M*.03,-.045-M*.016,.52);n(Ue,.1,.123,.118,C*.175,-1.022,-.17),t(Wt,.215,.17,.162,.047,C*.174,-1.02,-.222,.24),r(Wt,.097,[C*.176,-1.06,-.163],[C*.21,-1.38,-.46]),e(Er,.1,.044,C*.202,-1.31,-.399,.74),t(Wt,.218,.204,.348,.063,C*.216,-1.445,-.525,.34),t(Ue,.227,.057,.354,.018,C*.216,-1.547,-.542,.34);for(let M=0;M<4;M++)i(Ht,.14,.014,.014,C*.216,-1.324-M*.008,-.54-M*.023)}const a=s(),c=new mn(1,1,1,16),l=new Vi(c,new Qe({roughness:.7}),12);l.frustumCulled=!1,l.instanceMatrix.setUsage(mo),a.add(l);const h=[-1,1].map(C=>{const{pad:M,ball:b,end:T}=gi();M(Wt,.104,.083,.12,.037,0,0,0),M(Ue,.082,.013,.064,.006,0,.043,0);for(let z=0;z<4;z++)b(Wt,.014,.028,.052,.023*(z-1.5),-.006,-.078+.007*Math.abs(z-1.5));b(Wt,.026,.026,.047,-C*.05,-.01,-.024,.2,C*.5);const D=T();return a.add(D),D}),u=new Te,d=new Yt,f=ut(0,1),v=ut(),x=ut(),g=ut(),p=ut(),S=ut();let m=0;function _(C,M,b,T){u.position.lerpVectors(C,M,.5),u.quaternion.setFromUnitVectors(f,v.subVectors(M,C).normalize()),u.scale.set(b,C.distanceTo(M)+.012,b),u.updateMatrix(),l.setMatrixAt(m,u.matrix),l.setColorAt(m++,d.setHex(T))}const y=ut(),E=new Fn;a.userData.pose=(C,M,b,T,D)=>{D?a.quaternion.copy(D):Math.hypot(M.x,M.z)>.15?a.rotation.set(0,Math.atan2(-M.x,-M.z),0,"YXZ"):a.rotation.x=0;const z=v.copy(M).applyQuaternion(E.copy(a.quaternion).invert()),W=pe.smoothstep(-z.y,.32,.99);y.set(0,0,.155+.25*W).applyQuaternion(a.quaternion),a.position.copy(C).add(y),a.rotateX(.085+T*.045),a.updateMatrixWorld(!0),m=0;for(let G=0;G<2;G++){const X=G===0?-1:1,F=b?.children[G];p.set(X*.235,-.27,.048),h[G].visible=!F?.visible,F?.visible?(x.copy(F.userData.wrist),a.worldToLocal(F.localToWorld(x))):(x.set((.42+.135*W)*X,-.6+T*.028,-.28+.125*W),h[G].position.copy(x),h[G].position.z-=.04,h[G].rotation.set(-.18,X*.32,X*-.46)),g.lerpVectors(p,x,.51);const k=Math.sqrt(Math.max(0,.31**2-.25*p.distanceToSquared(x)));g.y-=k*.88,g.x+=k*.46*X,_(p,g,.083,Wt),_(p,S.lerpVectors(p,g,.3),.085,Ht),_(S.lerpVectors(p,g,.35),R.lerpVectors(p,g,.43),.086,Er),_(g,x,.069,Wt),_(S.lerpVectors(g,x,.79),x,.075,Ue),_(S.lerpVectors(g,x,.82),R.lerpVectors(g,x,.88),.076,Er)}l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=!0};const R=ut();return a}function Lv(i){const t=vn(2048,2048,n=>{function r(l,h,u,d,f){n.fillStyle=f,n.fillRect(l,h,u,d)}function s(l,h,u,d,f){n.fillStyle=f,n.font="bold "+d+"px system-ui",n.fillText(l,h,u)}function o(l,h,u,d){for(let f=0;f<d;f++){r(l,h+9*f,u,6,"#63717e"),r(l,h+9*f,u,2,"#2a3544");for(let v=32;v<u;v+=44)r(l+v,h+9*f,4,6,"#acb9bf")}}function a(l,h,u,d){r(l,h,u,d,"#71808c"),r(l+2,h+3,u-4,d-5,"#faf9f5");const f=n.createLinearGradient(0,h,0,h+d);for(const[v,x]of[[0,"#aebbc5"],[.05,"#f5f5ef"],[.88,"#dfe4e6"],[1,"#a9b5c2"]])f.addColorStop(v,x);r(l+4,h+6,u-8,d-9,f);for(const v of[l+12,l+u-12])for(const x of[h+13,h+d-14])n.beginPath(),n.arc(v,x,4,0,Math.PI*2),n.fillStyle="#869298",n.fill(),r(v-2,x-1,5,2,"#40505b")}const c=["环境控制","热控系统","在轨维护","空间材料","生物培养","科学载荷","应急设备","通信系统","饮水装置","医监医保","食品储存","乘组用品"];for(let l=0;l<16;l++){if(n.save(),n.translate(l%4*512,Math.floor(l/4)*512),r(0,0,512,512,"#647684"),l<12){a(2,2,508,508);const h=l===6?"#c43d29":l>7?"#167d84":"#215b96";if(r(21,23,470,52,h),s("TH  "+(l+1).toString().padStart(2,"0")+"   /   "+c[l],31,60,28,"white"),l%3===0)for(let u=0;u<3;u++)a(19,88+u*121,306,115),o(45,114+u*121,110,6),r(188,133+u*121,85,20,"#536778"),r(192,136+u*121,77,9,"#aec4d3");else if(l%3===1){r(32,96,291,337,"#8a959e");for(let u=0;u<4;u++)for(let d=0;d<3;d++){const f=44+u*69,v=116+d*102;r(f,v,55,69,"#1e3043"),r(f+9,v+14,38,14,d===2?"#e6a13b":"#68ecc6"),s("K"+(d*4+u+1),f+9,v+55,18,"#dcecf6")}}else{a(19,91,306,346),r(55,130,214,172,"#f6f6ef"),s("操作规程",73,165,22,h);for(let u=0;u<8;u++)r(75,179+u*14,164-u%3*20,4,"#94a2ad");o(60,337,211,7)}a(337,91,154,348),o(359,122,106,9);for(let u=0;u<2;u++){const d=263+u*102;r(355,d,118,50,"#4a5a69"),r(363,d+8,102,16,"#adbabe"),s(u?"备用":"电源",396,d-8,17,"#314763")}for(let u=0;u<53;u++)r(346+u*2.4,456,u%3===0?3:1,25,"#354656");s("CSS  /  "+(l+21)+"B",31,485,18,"#536377")}else if(l<14){for(let h=0;h<3;h++){a(2+h*170,2,168,508);for(const u of[41,370])o(20+h*170,u,131,11);r(32+h*170,223,106,56,"#a0acb8"),r(44+h*170,234,82,23,"#4d5e6d"),r(44+h*170,247,82,16,"#dbe3e5")}if(l===13)for(let h=0;h<32;h++)r(0,h*16,512,7,"#72879d70")}else if(l===14){r(0,0,512,512,"#dddace");for(let h=0;h<512;h+=12)r(h,0,1,512,"#c9c6ba"),r(0,h,512,2,"#e9e6d8");r(74,105,364,306,"#f6f4ed"),r(82,113,348,290,"#2d5481"),r(88,121,336,273,"#f6f4ed"),s("天和   /   TIANHE",116,190,32,"#1e4774"),s("在轨物资",116,273,56,"#1e4774");for(let h=0;h<69;h++)r(118+h*4,300,h%3===0?5:2,60,"#26394d")}else{r(0,0,512,512,"#d1dae2");for(let h=0;h<6;h++)for(let u=0;u<14;u++){const d=u*36+5,f=h*79+24;r(d,f,32,66,"#1d2c3a"),r(d+2,f+2,28,56,"#455361"),s(String.fromCharCode(65+(h*14+u)%26),d+7,f+36,18,"white")}}n.restore()}}),e=new Ie({map:t});return(n,r,s,...o)=>{const a=new un(r,s),c=a.attributes.uv;for(let l=0;l<c.count;l++)c.setXY(l,(n%4+.008+.984*c.getX(l))/4,(3-Math.floor(n/4)+.008+.984*c.getY(l))/4);i(a,e,...o)}}function Uv(){const{box:i,put:t,rod:e,cyl:n,pad:r,end:s}=gi(),o=2118806,a=oo(14875391),c=oo(3931608),l=new Ie({map:vn(512,320,m=>{m.fillStyle="#062241",m.fillRect(0,0,512,320),m.fillStyle="#1484c1",m.fillRect(0,0,512,52),m.fillStyle="white",m.font="bold 27px sans-serif",m.fillText("天和  /  TIANGONG    ·    01",18,36);for(let _=0;_<6;_++){m.fillStyle=_%2?"#17456a":"#123657",m.fillRect(10,66+40*_,490,36),m.fillStyle="#62ffe3",m.font="23px monospace",m.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][_],24,92+40*_);for(let y=0;y<60;y++)m.fillRect(251+3.8*y,82+40*_+9*Math.sin(.26*y+_),3,3)}})}),h=new Ie({map:vn(512,100,m=>{m.fillStyle="#132d54",m.fillRect(0,0,512,100),yu(m,15,12,110),m.fillStyle="white",m.font="bold 42px sans-serif",m.fillText("天和   TIANHE",160,65)})}),u=Lv(t),d=14840878,f=5990523,v=14210503,x=new Ie({map:vn(768,480,m=>{m.fillStyle="#092438",m.fillRect(0,0,768,480),m.fillStyle="#17799e",m.fillRect(0,0,768,60),m.font="bold 30px sans-serif",m.fillStyle="#fff",m.fillText("轨道跟踪     /     TIANHE     +  410 km",26,42);for(let _=0;_<23;_++)for(let y=0;y<11;y++)m.fillStyle="#16526c",m.fillRect(22+32*_,80+32*y,30,30);for(let _=0;_<720;_++){const y=240-126*Math.sin(_*.012);m.fillStyle="#ffca60",m.fillRect(22+_,y,4,5),m.fillStyle="#7bdcd0",m.fillRect(22+_,240-126*Math.sin(_*.012+1.7),3,4)}m.fillStyle="white",m.fillRect(367,337,19,19),m.fillText("遥测正常        7.67 km/s       41.5°",26,460)})}),g=(m,_,...y)=>t(new Ml(new hu(y.map(E=>ut(...E))),22,_,6,!1),m,0,0,0);for(const m of[-1,1]){i(f,.08,3.28,18,m*1.74,0,-3),i(f,3.46,.08,18,0,m*1.61,-3);for(const _ of[-1,1]){i(Ht,.52,.54,18,m*1.49,_*1.37,-3,0,0,Math.PI/4);for(let y=0;y<3;y++){const E=m*(1.19+y*.064),R=_*(1.14-y*.054);e([o,Wt,f][y],.023,[E,R,6],[E,R,-12])}}for(let _=0;_<10;_++){const y=5-_*1.69,E=_<2?0:_<5?1:2,R=_===1&&m===1||_===3&&m>0||_===6&&m<0||_===9,C=m<0?_===2||_===8:_===4||_===6;for(let M=0;M<3;M++){const b=(M-1)*.76;for(let T=0;T<2;T++){const D=y+(T-.5)*.807;i(Wt,.14,.738,.795,m*1.59,b,D),u(4*E+(_+M+2*T+(m===1?1:0))%4,.783,.722,m*1.517,b,D,0,-m*Ee);for(const z of[-1,1])i(Ht,.084,.037,.035,m*1.476,b+z*.095,D+.29);i(o,.04,.224,.04,m*1.424,b,D+.29)}if(M===1){i(Ht,.11,.235,.38,m*1.462,b+.095,y-.4),i(Ue,.04,.2,.34,m*1.392,b+.095,y-.4);for(let T=0;T<4;T++)i(T===3?c:d,.033,.029,.043,m*1.363,b+.155,y-.5+T*.068),n(Ht,.02,.04,m*1.355,b+.058,y-.5+T*.068,0,0,Ee)}}i(13095897,2.16,.07,1.61,0,m*1.535,y),u(m>0?12:13,2.14,1.626,0,m*1.496,y,m*Ee);for(const M of[-1,1]){i(M>0?a:o,.158,.06,1.59,m*1.07,M*1.394,y,0,0,-m*M*.6),i(Wt,.115,.1,.065,m*1.19,M*1.15,y-.58),e(o,.023,[m*.88,M*1.356,y-.5],[m*.88,M*1.356,y+.5]);for(const b of[-1,1])e(Ht,.025,[m*.88,M*1.355,y+b*.49],[m*.88,M*1.5,y+b*.49])}if(R)for(let M=0;M<(_===3?2:1);M++){const b=-.78+M*.625;r(v,.39,.6,.8,.055,m*1.298,b,y),u(14,.63,.44,m*1.1,b,y,0,-m*Ee),u(14,.304,.38,m*1.3,b,y+.401);for(const T of[-1,1])i(Wt,.42,.61,.055,m*1.298,b,y+.265*T);i(o,.032,.08,.38,m*1.081,b+.22,y)}if(m<0&&_===3){r(Wt,.415,.77,1.18,.044,-1.303,-.23,y),i(1520715,.061,.56,1.03,-1.091,-.21,y),i(a,.23,.034,1.03,-1.015,.065,y);for(const M of[-1,1])i(Ht,.25,.61,.033,-1.01,-.216,y+M*.517);for(let M=0;M<5;M++){const b=y+(M-2)*.187;n(o,.079,.115,-.976,-.419,b);for(let T=0;T<4;T++){const D=T*1.571+M,z=[-.977+Math.cos(D)*.05,-.175+.067*Math.sin(M*3+T),b+.07*Math.sin(D)];e(7316295,.007,[-.976,-.36,b],z),t(new si(1,8,5).scale(.055,.014,.033),T%2?9357407:5746025,...z,0,D,.53)}}i(Wt,.258,.063,1.08,-1.01,-.51,y),i(o,.026,.039,1.07,-.884,-.356,y)}if(C){const M=-m*.83;i(Ue,.62,.423,.046,m*1.192,.102,y,0,M),t(new un(.58,.373),m>0?x:l,m*1.173,.105,y+.019,0,M),i(Ht,.61,.034,.362,m*1.051,-.124,y+.13,0,M),u(15,.551,.22,m*1.042,-.104,y+.131,-Ee,M),g(Ue,.012,[m*1.29,-.12,y+.2],[m*1.305,-.38,y+.42],[m*1.22,-.48,y+.21],[m*1.397,.06,y-.42])}if(_%3!==0)for(let M=0;M<3;M++)g([f,Wt,d][M],.014,[m*1.32,1.07,y+.805],[m*(1.21+M*.05),.89-M*.08,y+.29],[m*(1.22+M*.06),.72-M*.084,y-.17],[m*1.45,.906-M*.074,y-.58]);if(_===2&&m>0||_===7&&m<0){r(Wt,.19,.63,.88,.028,m*1.395,.2,y);for(let M=0;M<3;M++){const b=y+.235*(M-1);n(f,.085,.17,m*1.276,.26,b,0,0,Ee),n([o,d,Ht][M],.078,.1,m*1.181,.26,b,0,0,Ee),g(M===1?o:v,.033,[m*1.13,.26,b],[m*1.03,.18,b],[m*1.07,-.33-M*.07,b-.18],[m*1.43,-.57,b-.22])}}if(_===7&&m<0){r(6390955,.31,1.72,1.27,.117,-1.316,-.104,y),r(Wt,.18,.38,.79,.08,-1.17,.467,y);for(let M=0;M<7;M++)r(12964315,.18,.149,.83,.045,-1.15,.169-M*.157,y);for(const M of[-1,1])i(o,.04,1.3,.062,-1.042,-.246,y+M*.313),i(d,.039,.095,.113,-1.02,-.15,y+M*.313)}if(_===4&&m<0||_===7&&m>0){r(Wt,.55,.063,.98,.019,m*1.236,-.36,y);for(let M=0;M<4;M++){const b=y+(M-1.5)*.207;n(Ht,.074,.24,m*1.21,-.2,b),n(M%2?o:d,.078,.039,m*1.21,-.065,b),n(Wt,.075,.097,m*1.21,-.195,b)}e(o,.015,[m*1.103,-.17,y-.46],[m*1.103,-.17,y+.46])}}}for(const m of[5.68,-3.2,-11.6]){for(const _ of[-1,1])i(Wt,.64,3.2,.18,_*1.41,0,m),i(Wt,2.42,.57,.18,0,_*1.37,m);for(let _=0;_<4;_++)t(new mi(1.05+_*.075,.061,8,56),[o,Wt,Ht,Wt][_],0,0,m);for(let _=0;_<24;_++){const y=_*Math.PI/12,E=Math.cos(y),R=Math.sin(y);n(f,.035,.17,1.136*E,1.136*R,m+.063,Ee),n(Wt,.019,.025,1.136*E,1.136*R,m+.154,Ee),_%3===1&&(i(Ht,.095,.139,.151,1.024*E,1.024*R,m+.071,0,0,y),i(d,.058,.109,.074,1.017*E,1.017*R,m+.175,0,0,y))}for(const _ of[-1,1]){t(new mi(.932,.028,6,19,.66),o,0,0,m+.216,0,0,_===1?-.33:Math.PI-.33);for(const y of[-.297,.297])e(Ht,.022,[.89*_,y,m+.216],[1.06*_,y,m+.08]);for(let y=0;y<3;y++)i(y===2?c:a,.065,.09,.04,_*(1.07+y*.093),.74,m+.11)}t(new un(1.13,.219),h,0,1.285,m+.16)}n(Ht,1.7,.08,0,0,-11.81,Ee),n(o,.7,.09,0,0,-11.7,Ee),n(Ue,.6,.1,0,0,-11.64,Ee),t(new un(.78,.48),x,0,0,-11.565);for(let m=0;m<2;m++){const _=m?-5.61:.54;for(const y of[-1,1]){const E=y*.24;i(f,.32,.078,.52,E,-1.442,_),g(o,.034,[E-.13,-1.4,_],[E-.12,-1.27,_],[E+.12,-1.27,_],[E+.13,-1.4,_])}}const p=s(),S=new Fe(new si(.014,8,6),c);return p.add(S),p.userData.tick=m=>{const _=m*.052%1*720;S.position.set((_-362)*.78/768,.126*Math.sin(_*.012),-11.549)},p}function Iv(i,t){const e=new Ve,{put:n,ball:r,rod:s,end:o}=gi(),a=new Qe({color:14805225,roughness:.32,metalness:.28,side:ke}),c=new Qe({color:[1787220,4078674,3355992][t],metalness:.27,roughness:.65,side:ke}),l=new Qe({color:11968888,metalness:.48,roughness:.4}),h=new Ie({color:i});function u(x,g){n(new xo(x.map(([p,S])=>new Mt(p,S)),48).scale(1,.96,.81),g,0,0,0)}u([[.001,.012],[.12,.016],[.115,.045],[.084,.206],[.067,.271],[.089,.323],[.065,.35],[.033,.355]],c),u([[.042,.335],[.126,.313],[.113,.337],[.063,.369],[.045,.375],[.027,.386]],a);for(const[x,g]of[[.116,.036],[.119,.318],[.074,.349],[.052,.365]])n(new mi(x,.0025,6,48).scale(1,.81,1),l,0,g*.96,0,Math.PI/2);for(const x of[-1,1]){const g=new un(1,1,8,22),p=g.attributes.position;for(let _=0;_<p.count;_++){const y=p.getY(_)+.5,E=p.getX(_)+.5,R=.079+.046*(1-y)**2+.012*y**4,C=.13+E*1.29+.18*(1-y);p.setXYZ(_,x*R*Math.sin(C),.018+.299*y+.036*E*(1-y),R*.82*Math.cos(C))}g.computeVertexNormals(),n(g,a,0,0,0);const S=[x*.128,.215,.033],m=[x*.065,.236,.145];s(c,.025,[x*.091,.316,0],S),s(a,.019,S,m),r(a,.022,.013,.037,...m,0,-x*.54);for(let _=0;_<3;_++)s(l,.004,[x*(.048+_*.009),.237,.164],[x*(.03+_*.012),.248,.194]);s(l,.003,[x*.028,.042,.098],[x*.012,.29,.069])}r(l,.022,.029,.011,0,.292,.082),r(h,.013,.021,.007,0,.293,.091),e.add(o());const d=gi();d.ball(a,.074,.094,.071,0,0,0),d.ball(660774,.061,.064,.042,0,-.003,.044);for(const x of[-1,1])d.ball(h,.016,.0035,.004,x*.025,.003,.082,0,0,x*.13),d.ball(l,.008,.039,.023,x*.071,-.002,.002),d.ball(a,.016,.041,.034,x*.063,.006,-.008,0,0,-x*.21);d.ball(l,.009,.031,.009,0,.063,.057),d.ball(h,.0035,.014,.005,0,.059,.066);const f=d.end();f.position.y=.417,e.add(f);const v=new Yt(i);return e.userData.animate=(x,g)=>{const p=x*.73+t*2.1;e.position.y=-.47+.003*Math.sin(p),f.rotation.set(.21-.41*g+.019*Math.sin(p),.08*Math.sin(p*.42),0),h.color.copy(v).multiplyScalar(.8+.12*Math.sin(p)+g*.65)},e}const er=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。沿着两排车辙回望，可以看到着陆器和放车坡道。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([i,t,e,n,r,s,o,a],c)=>({id:i,name:t,kind:e,lat:r,lon:s,year:n,relief:o,info:a,seed:362+c*31,china:i.startsWith("ce"),rover:c>=5,coords:Math.abs(r).toFixed(3)+"°"+(r<0?"S":"N")+"  "+Math.abs(s).toFixed(3)+"°"+(s<0?"W":"E")})),fe=Math.PI,Ys=pe.clamp,zs=pe.smoothstep;function Tl(i,t){i=Ys(i,-90,90),t=Ys(t,-180,180);const e=Math.imul(Math.round((i+90)*1e4),73856093)^Math.imul(Math.round((t+180)*1e4),19349663);return{id:"wild",custom:!0,name:"自由着陆点",kind:"月面探测",lat:i,lon:t,seed:e,relief:1.4+(e>>>0)%310/100,coords:Math.abs(i).toFixed(3)+"°"+(i<0?"S":"N")+"  "+Math.abs(t).toFixed(3)+"°"+(t<0?"W":"E"),info:"点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。"}}function yd(i,t){const e=i.lat*fe/180,n=t.lat*fe/180,r=(t.lon-i.lon)*fe/180,s=Math.sin(r)*Math.cos(n),o=Math.cos(e)*Math.sin(n)-Math.sin(e)*Math.cos(n)*Math.cos(r),a=1737*Math.atan2(Math.hypot(o,s),Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(r)),c=(360+Math.atan2(s,o)*180/fe)%360,l=["北","东北","东","东南","南","西南","西","西北"][Math.round(c/45)%8];return{km:a,deg:c,text:a<.001?"当前地点":l+" "+Math.round(c)%360+"° · "+(a<1?Math.round(a*1e3)+" m":a.toFixed(1)+" km")}}const Le=12040377,Sn=1645602,sn=15591900,Ai=7502211;function Nv(i,t){const{box:e,rod:n,ball:r,cyl:s,put:o,end:a}=gi(),c=vn(256,256,p=>{p.fillStyle="#cd872a",p.fillRect(0,0,256,256);for(let S=0;S<3100;S++){const m=t()*256,_=t()*256,y=2+t()*28;p.fillStyle=t()<.5?"#ffea8366":"#5e210756",p.beginPath(),p.moveTo(m,_),p.lineTo(m+t()*y,_+t()*y),p.lineTo(m-y,_+3),p.fill()}});c.wrapS=c.wrapT=ir,c.repeat.set(3,2);const l=new Qe({map:c,bumpMap:c,bumpScale:.055,metalness:.24,roughness:.49}),h=new Qe({map:vn(512,256,p=>{p.fillStyle="#bac1cb",p.fillRect(0,0,512,256);for(let S=0;S<512;S+=32)for(let m=0;m<256;m+=32)p.fillStyle=t()<.5?"#152855":"#243970",p.fillRect(S+1,m+1,31,31),p.fillStyle="#779ade",p.fillRect(S+16,m,1,32)}),roughness:.38,side:ke}),u=new Ie({side:ke,map:vn(384,240,p=>{p.fillStyle=i.china?"#eb2020":"#b42131",p.fillRect(0,0,384,240);function S(m,_,y,E=0){p.beginPath();for(let R=0;R<10;R++){const C=R*fe/5+E,M=R%2?y*.39:y;p.lineTo(m+Math.sin(C)*M,_-Math.cos(C)*M)}p.fill()}if(i.china){p.fillStyle="#ffe950",S(64,60,36);for(const[m,_]of[[128,24],[154,48],[154,84],[128,108]])S(m,_,12,Math.atan2(64-m,_-60))}else{p.fillStyle="white";for(let m=1;m<13;m+=2)p.fillRect(0,240*m/13,384,240/13);p.fillStyle="#18386c",p.fillRect(0,0,159,130),p.fillStyle="white";for(let m=0;m<9;m++)for(let _=0;_<6-m%2;_++)S(13+26*_+13*(m%2),7+14.4*m,5.6)}})});function d(p,S,m,_){n(Le,.022,[p,S-.77,m],[p,S,m]),o(new si(_,24,8,0,2*fe,0,1.25).scale(1,.43,1),sn,p,S,m,-2.36),r(Ai,_*.75,_*.08,_*.75,p,S+.09*_,m+.09*_,.79);for(let y=0;y<3;y++){const E=y*2*fe/3;n(Sn,.009,[p+_*.79*Math.cos(E),S+_*.6*Math.sin(E),m-_*.6*Math.sin(E)],[p,S+_*.64,m+_*.64])}r(l,.055,.05,.055,p,S+_*.64,m+_*.64)}const f=i.china,v=f?1.05:2.08,x=f?1.32:2.35;o(new mn(v,v,f?1.04:1.72,8),l,0,x,0,0,fe/8);for(const p of[-1,1])for(const S of[-1,1]){const m=p*v*1.5,_=S*v*1.5;s(l,f?.24:.46,.1,m,.068,_),s(Ai,f?.13:.31,.07,m,.15,_),n(Le,.068,[m,.18,_],[m*.42,x+.28,_*.42]),n(l,.105,[m*.8,x*.32,_*.8],[m*.5,x,_*.5]);for(const y of[0,1])n(Sn,.045,[m,.19,_],[y?0:m*.55,x*.68,y?_*.55:0]);e(Sn,.13,x*.67,.13,p*.65*v,x,S*.65*v)}if(o(new mn(.21*v,.43*v,x*.41,24),Ai,0,x*.49,0),f){e(Le,1.92,.12,1.92,0,1.89,0);for(const p of[-1,1]){e(Sn,1.56,.055,1.39,1.83*p,1.89,0,.25),e(h,1.49,.059,1.34,1.83*p,1.9,0,.25);for(const S of[-.55,.55])n(Le,.026,[.8*p,1.21,S],[2*p,1.83,S]);n(Le,.022,[.79*p,1.89,-.68],[.79*p,2.83,-.68]),e(Le,.28,.075,3.82,.44*p,.73,2.64,.395);for(let S=0;S<21;S++)e(Ai,.31,.05,.035,.44*p,1.48-S*.068,1.02+S*.164,.395)}e(sn,.53,.48,.68,-.44,2.13,0),d(.45,2.68,-.13,.44),e(u,.53,.32,.01,0,1.64,.975)}else{o(new mn(1.85,2.17,.26,8),Sn,0,3.26,0,0,fe/8),e(Ai,2.3,2.1,2.6,0,4.48,-.36),o(new mn(1.43,1.43,1.75,8),Le,0,4.64,.74,fe/2,0,fe/8);for(const m of[-1,1]){e(Sn,.99,1.53,1.75,1.37*m,4.46,-.69),r(m<0?l:Le,.53,.74,.69,1.54*m,4.8,.35),e(Sn,.8,.61,.14,m*.72,5.01,1.64,0,0,-m*.34),e(2046027,.61,.43,.15,m*.72,5.01,1.655,0,0,-m*.34),e(Ai,.62,.9,.66,m*.93,5.48,-.48);for(const _ of[-.95,.56])s(Sn,.11,.37,m*1.91,4.27,_);n(Le,.021,[m*.72,5.43,0],[m*.72,6.98,0]),n(sn,.025,[m*.52,6.83,0],[m*.92,6.83,0]),n(Le,.037,[m*.27,3.38,2.11],[m*.27,.28,3.58])}for(let m=0;m<6;m++)e(Sn,.033,1.57,.045,-1.36+m*.54,2.38,1.93),e(Le,.28,.114,.12,-.74+m*.296,5.56,1.42);for(const m of[-1,1]){for(let _=0;_<4;_++)e(Le,.024,.91,.04,m*(1.2+_*.11),4.41,.96);n(sn,.024,[m*.54,3.51,2.39],[m*.54,4.06,2.39]),n(sn,.024,[m*.54,4.06,2.39],[m*.54,4.28,1.61]),n(Le,.039,[m*.6,3.51,2.39],[m*.6,3.02,1.91])}e(Sn,1.01,1.14,.14,0,4.05,1.675),e(sn,.93,1.06,.14,0,4.05,1.68),e(u,.56,.32,.025,0,4.17,1.77),e(Le,1.34,.12,1.06,0,3.46,2.01);for(let m=0;m<10;m++)e(Le,.53,.044,.095,0,.43+m*.305,3.5-m*.145);d(-.75,6.35,-.48,.57);const p=new un(1.52,.94,32,6),S=p.attributes.position;for(let m=0;m<S.count;m++)S.setZ(m,.067*Math.sin(14*S.getX(m)+S.getY(m)*3)+.04*Math.cos(S.getX(m)*8));o(p,u,5.49,1.91,3),s(Le,.022,2.48,4.72,1.24,3),e(Le,1.57,.025,.025,5.49,2.39,3),e(sn,.85,.08,.63,-3.8,.41,5,.7);for(let m=0;m<10;m++)for(let _=0;_<6;_++)e(11720427,.06,.04,.062,-4.16+.08*m,.61-.062*_,4.85+.074*_,.7);for(const m of[-1,1])n(Le,.026,[-3.8+m*.34,0,5.29],[-3.8+m*.34,.46,4.93])}if(i.id==="a12"){for(let m=0;m<3;m++){const _=m*fe*2/3,y=Math.cos(_),E=Math.sin(_);s(sn,.28,.09,8+y*1.9,.05,-7+E*1.9),n(sn,.05,[8+1.9*y,.1,-7+1.9*E],[8,1.48,-7]),n(sn,.038,[8+1.9*y,.1,-7+1.9*E],[8,.71,-7])}e(sn,1.05,.58,.92,8,1.04,-7),s(sn,.052,2.07,8,2.02,-7),d(8+.41,1.93,-7,.47),e(h,1.97,.08,1.06,8,3.04,-7,.75)}if(i.id==="a14"){for(const p of[-1,1])s(Sn,.26,.134,6.4+.48*p,.263,5,0,0,fe/2),s(Le,.17,.14,6.4+.48*p,.263,5,0,0,fe/2),n(Le,.022,[6.4+.41*p,.34,5],[6.4+.28*p,.89,6.28]);e(Le,.58,.04,.04,6.4,.89,6.28),e(sn,.94,.26,1.16,6.4,.52,5);for(let p=0;p<4;p++)s(Ai,.07,.72,6.08+p*.17,.91,4.57);e(l,.61,.34,.51,6.48,.79,5.11)}if(f||i.rover){const p=f?4:6.7,S=f?5.4:6.5,m=f?.58:.92,_=f?3:2;for(const y of[-1,1])for(let E=0;E<_;E++){const R=(E/(_-1)-.5)*(f?1.03:2.26),C=f?.165:.39;s(Sn,C,.19,p+m*y,C,S+R,0,0,fe/2),s(f?l:Ai,C*.65,.2,p+m*y,C,S+R,0,0,fe/2);for(let M=0;M<18;M++){const b=M*fe/9;e(Le,.205,.02,.024,p+m*y,C+C*Math.cos(b),S+R+C*Math.sin(b),b)}n(Le,.032,[p+m*y,C,S+R],[p,.48,S+R*.61])}if(e(l,m*1.58,.36,f?1.38:2.65,p,.5,S),f){for(const y of[-1,1])e(h,.71,.038,1.28,p+.86*y,.72,S,0,0,.12*y),e(Sn,.71,.025,1.29,p+.86*y,.687,S,0,0,.12*y);e(sn,.85,.055,1.29,p,.71,S),e(u,.39,.23,.01,p,.5,S+.695),s(Le,.038,.72,p,1.03,S+.38),e(sn,.4,.16,.18,p,1.41,S+.38);for(const y of[-1,1])s(Sn,.064,.11,p+y*.116,1.41,S+.51,fe/2);d(p-.2,1.12,S-.37,.24)}else{for(const y of[-1,1])e(sn,.55,.64,.1,p+y*.39,1,S-.34,-.21);d(p+.58,1.71,S+.9,.42),s(Ai,.023,2,p-.62,1.37,S+.94)}}const g=a();for(const p of g.children)p.castShadow=p.receiveShadow=!0;return g}function Fv(i){const t=gi();if(!i.china)for(let e=0;e<39;e++){const n=e/38,r=n<.47?n*10:4.7+(n-.47)*5,s=3.84+Math.sin(n*fe)*1.65+(e%2?.11:-.11)+Math.max(n-.48,0)*11,o=n<.47?-.33:-1.12;for(let a=0;a<9;a++)t.box(4802372,.023,.006,.119,r+(a-4)*.032*Math.cos(o),.006,s-(a-4)*.032*Math.sin(o),0,o)}if(i.rover||i.china){const e=i.china?4:6.7,n=i.china?5.4:6.5;for(let r=0;r<104;r++){const s=r/104,o=s*fe,a=e*.5;for(const c of[-1,1]){const l=a+c*(i.china?.58:.92);t.box(5460562,.185,.007,.038,a-l*Math.cos(o),.008,n-1+l*Math.sin(o),0,o)}}}return t.end()}function Ov(i,t,e){const n=Array.from({length:37},()=>{const x=e()*fe*2,g=2+e()**2*28,p=22+g+e()*114;return[p*Math.sin(x),p*Math.cos(x),g]});if(t.custom){n.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9]);for(let x=0;x<22;x++){const g=e()*2*fe,p=1.9+5*e(),S=13+p+e()*47;n.push([Math.sin(g)*S,Math.cos(g)*S,p])}}function r(x,g){const p=Math.hypot(x,g);if(!t.custom&&p<14)return 0;let S=.28*Math.sin(x*.43+g*.16)*Math.sin(g*.25)+.082*Math.sin(x*1.18-g*1.31);S+=t.relief*.47*Math.sin(x*.082)*Math.cos(g*.046);for(const[E,R,C]of n){const M=((x-E)**2+(g-R)**2)/(C*C);M<2.25&&(S+=C*(.075*Math.exp(-12*(M-1)**2)-.24*(1-zs(M,0,1))))}const m=Math.atan2(x,g),_=t.seed,y=1.7+.58*Math.sin(7*m+_)+.32*Math.cos(m*21)+.13*Math.cos(m*49+_)+.06*Math.cos(133*m);return S*(t.custom?zs(p,2,6):zs(p,14,32))+t.relief*y*3.7*zs(p,75+17*Math.sin(8*m),212+16*Math.sin(19*m))}const s=new un(520,520,244,244).rotateX(-fe/2),o=s.attributes.position,a=[];for(let x=0;x<o.count;x++){const g=o.getX(x),p=o.getZ(x),S=r(g,p);o.setY(x,S),s.attributes.uv.setXY(x,g/8,p/8);const m=(t.id==="a16"?1:.82)*(.89+.14*e()+.08*Math.sin(.43*g)*Math.cos(.25*p));a.push(m,m*.968,m*.95)}s.setAttribute("color",new Jt(a,3)),s.computeVertexNormals();const c=vn(768,768,(x,g,p)=>{const S=x.createImageData(g,p);for(let m=0;m<S.data.length;m+=4){const _=132+68*e()+31*e();S.data.set([_,_,_,255],m)}x.putImageData(S,0,0);for(let m=0;m<14e3;m++){const _=e()*g,y=e()*p,E=.4+e()**8*5;x.fillStyle="#25252859",x.beginPath(),x.ellipse(_+E*.61,y,E*1.24,E*.68,-.3,0,2*fe),x.fill(),x.fillStyle="#e3dfda6b",x.beginPath(),x.arc(_,y,E*.71,0,2*fe),x.fill()}});c.wrapT=c.wrapS=ir;const l=new Qe({vertexColors:!0,map:c,bumpMap:c,bumpScale:.026,roughness:1});if(t.id==="a17"){const x=new Fe(new vo(1.2,29),new Qe({map:c,color:11626561}));x.rotation.x=-fe/2,x.position.set(-5.6,.003,2.7),x.scale.y=.57,x.receiveShadow=!0,i.add(x)}const h=new Fe(s,l);h.receiveShadow=!0,i.add(h);const u=new yl(1,1),d=new Vi(u,new Qe({roughness:1,flatShading:!0}),3400),f=new Te,v=new Yt;for(let x=0;x<d.count;x++){const g=e()*fe*2,p=1+e()**2*103,S=Math.cos(g)*p,m=Math.sin(g)*p,_=.018+e()**7*(p<11?.14:p<21?.42:1.56);f.position.set(S,r(S,m)-_*.18,m),f.scale.set(_*(1+e()*.88),_*.77,_),f.rotation.set(e(),e()*6,e()*.7),f.updateMatrix(),d.setMatrixAt(x,f.matrix),d.setColorAt(x,v.setScalar(.082+e()*.27))}return d.castShadow=d.receiveShadow=!0,i.add(d),r}function zv(i,t,e,n){let r=e.seed;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=new Ve;i.add(o);const a=Ov(o,e,s);e.custom||o.add(Nv(e,s),Fv(e));const c=new Qa(16774631,3.48);c.position.set(-33,17,13),c.castShadow=!0;const l=c.shadow;l.mapSize.setScalar(n?1024:2048),Object.assign(l.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),l.camera.updateProjectionMatrix(),l.bias=-15e-5,l.normalBias=.023,l.autoUpdate=!1,l.needsUpdate=!0,t.shadowMap.enabled=!0,o.add(c,c.target,new mu(10859222,12893618,.39));const h=new Ve;i.add(h);const u=[];for(let y=0;y<3e3;y++)u.push(...ut().setFromSphericalCoords(2700,Math.acos(s()),s()*fe*2));const d=new Re;d.setAttribute("position",new Jt(u,3)),h.add(new ou(d,new _l({color:8489121,size:1.1,sizeAttenuation:!1})));const f=Math.asin(Math.cos(e.lat*fe/180)*Math.cos(e.lon*fe/180));if(f>0){const y=new du().load("./maps/2k_earth_daymap.jpg");y.colorSpace=an;const E=new Fe(new si(28,48,32),new Qe({map:y,emissiveMap:y,emissive:7638718}));E.position.set(.35*Math.cos(f),Math.sin(f),-.94*Math.cos(f)).setLength(1580),E.rotation.set(.46,-.74,-.3),h.add(E)}const v=ut(),x=ut(),g=e.custom?0:e.china?10.9:e.rover?17:14,p={site:e,location:e,altitude:0,speed:0,descent:0,eye:v,reset:S,update:m,dispose:_};function S(){p.descent=4,v.set(e.custom?0:e.china?1.8:e.rover?2.93:1.74,8,g+14),m(0,ut(),1)}function m(y,E,R){if(x.copy(v),E.lengthSq()&&(p.descent=0),p.descent){p.descent=Math.max(0,p.descent-y);const z=zs(p.descent,0,4);v.z=g+14*z,v.y=1.64+(e.custom?22:6.36)*z}else{v.addScaledVector(E,y*Ys(R*1.9,.06,18)/Math.max(1,E.length()));const z=Math.hypot(v.x,v.z);z>108&&(v.x*=108/z,v.z*=108/z);const W=e.china?1.46:2.41;if(!e.custom&&v.y<(e.china?3.2:6.6)&&Math.hypot(v.x,v.z)<W){const G=Math.atan2(v.z,v.x);v.x=Math.cos(G)*W,v.z=Math.sin(G)*W}v.y=Ys(v.y,a(v.x,v.z)+1.64,52)}const C=e.lat*fe/180,M=Math.hypot(v.x,v.z-g)/1737e3,b=Math.atan2(v.x,g-v.z),T=Math.asin(Ys(Math.sin(C)*Math.cos(M)+Math.cos(C)*Math.sin(M)*Math.cos(b),-1,1)),D=e.lon+Math.atan2(Math.sin(b)*Math.sin(M)*Math.cos(C),Math.cos(M)-Math.sin(C)*Math.sin(T))*180/fe;p.location={lat:T*180/fe,lon:(D+540)%360-180},p.altitude=v.y-a(v.x,v.z),p.speed=y?x.distanceTo(v)/y/1e3:0,o.position.copy(v).negate(),o.updateMatrixWorld(),l.updateMatrices(c)}function _(){const y=new Set;for(const E of[o,h])E.removeFromParent(),E.traverse(R=>{R.geometry?.dispose(),R.material&&y.add(R.material)});for(const E of y)E.map?.dispose(),E.dispose();l.dispose(),t.shadowMap.enabled=!1}return S(),p}const Tn={rate:1,time:0};let pc=1;const bn={get value(){return Tn.rate||pc},get label(){return Number(this.value.toPrecision(4))+"×"},get fraction(){return(Math.log10(this.value)+2)/4},set(i){Tn.rate=pc=10**(Math.max(0,Math.min(1,i))*4-2)},nudge(i){this.set(this.fraction+i/400)},pause(){Tn.rate=Tn.rate?0:pc}},ao=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],mc=ut(0,1,0),Md=[];function wl(i,t,e){for(const[n,r]of i.entries()){const s=at[r],o=at[t].p,a=s.p.clone().sub(o);s.orbit={center:o,offset:a,angle:0,omega:2*Math.PI/e[n]},Md.push(s)}}wl(ao,"sun",[45,67,98,130,178,242,311,402]);wl(["station","moon"],"earth",[1/0,32]);wl(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);wl(["titan"],"saturn",[65]);const Mu=["alpha","beta","proxima"].map(i=>at[i]),el=Mu.reduce((i,t)=>i.add(t.p),ut()).divideScalar(3),Bv=at.tris.p.clone().sub(el),kv=at.tri.p.clone().sub(at.tris.p),Vv=Mu.map(i=>i.p.clone().sub(el));function Hv(i){const t=Tn.time+=i*Tn.rate;for(const e of Md){const n=e.orbit;n.angle=t*n.omega,e.p.copy(n.offset).applyAxisAngle(mc,n.angle).add(n.center)}for(const[e,n]of Mu.entries())n.p.copy(Vv[e]).applyAxisAngle(mc,t*.022).add(el);at.tris.p.copy(Bv).multiplyScalar(.93+.07*Math.cos(t*.05)).applyAxisAngle(mc,t*.008).add(el),at.tri.p.copy(at.tris.p).add(kv)}const lr={landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>ut(0,0,at.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>ut(0,0,at.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>ut(0,0,at.earth.r*1.36)],aurora:["极地极光","earth",()=>ut(0,0,at.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>ut(0,0,.003)],system:["俯瞰太阳系","sun",()=>ut(0,7.5,3.6).multiplyScalar(cn)],earthMoon:["地月公转","earth",()=>ut(0,89500,24e3)],rings:["穿入土星环","saturn",()=>ut(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*at.saturn.r).applyAxisAngle(ut(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>ut(-.21,.046,.085).multiplyScalar(at.heic0506a.r)],outside:["从轨道看","tris"],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],photon:["靠近光子环","hole",()=>ut(0,0,at.hole.r*5.1)],disk:["俯瞰吸积盘","hole",()=>ut(0,4.3,6.3).multiplyScalar(at.hole.r)],home:["返回舱外","station"]};for(const i of er)lr[i.id]=[i.name,"moon",()=>ut(0,0,at.moon.r*1.008)];for(const i of["sun","earth","moon","saturn","jupiter","tris"])lr[i]=["近看"+at[i].name,i,()=>ut(0,0,at[i].r*1.055)];function js(i,t=e=>e.d){const e=(s,o,a)=>{const c=Math.max(0,Math.min(1,(s-o)/(a-o)));return 1-c*c*(3-2*c)};if(i===at.earth||i===at.moon){const s=i===at.earth,o=s?at.moon:at.earth;return 1-(s?.922:.72)*e(t(o),o.r*3.2,o.r*3.2+12500)}if(i!==at.sun)return 1;let n=0,r=1;for(const s of ao){const o=at[s],a=e(t(o),Math.max(76e3,o.r*6),Math.max(76e4,o.r*18));a>n&&(n=a,r=Math.min(1,.015*Math.sqrt(cn*t(i))/i.r))}return 1-(1-r)*n}const ni=[["station","从天宫出舱，沿太阳翼寻找地球的蓝色边缘。"],["moon","越过月海，看看远处的蓝色地球。"],["sun","注意日面上的黑子，以及边缘升起的日珥。"],["sun","向下看八大行星的轨道，地球外面的小圆环是月球的轨道。","system"],["mars","赤道附近的深色裂谷横贯数千公里。"],["belt","穿过火星和木星之间的岩石群。"],["jupiter","云带之间的橙色漩涡就是大红斑。"],["saturn","寻找土星环中的暗线，它叫卡西尼环缝。"],["saturn","进入环面，近处的冰岩和远处的细粒以不同速度掠过。","rings"],["voyager","追上旅行者 1 号，与它并肩飞行。"],["voyager","靠近金唱片，看看人类为星际来客留下的说明。",!0],["tris","光网沿三体星的山脊延伸，轨道实验场就在极地上空。"],["tri","观测者用光信号同步磁环，开始展开质子。"],["milky","金色信标指向猎户臂上的太阳，银心就在前方。"],["hole","吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。"],["m31","离开银河系，穿过仙女座星系的蓝色星环。"],["heic0506a","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","进入旋臂，向身后看也能看到近处的星团。","arm"],["opo0328a","从侧面看，草帽星系有一条狭长的尘埃带。"],["station","左边是植物培养架，右侧是管线接头。穿过舱门可到生活区。","cabin"],["station","回到天宫。现在可以自由飞行，重新拜访喜欢的地方。"]],ps=[["天宫出舱","欢迎登上星际航班。我们从离地几百公里的天宫出发。"],["月海与地球","第一段航程跨过地月之间的黑暗。月海是凝固的熔岩平原。"],["太阳活动区","接下来靠近太阳。暗色的黑子周围，磁场正在积蓄能量。"],["俯瞰太阳系","我们正离开黄道面，把整个太阳系收入眼底。"],["火星峡谷","下一站是火星。红色的尘埃下藏着一条巨大的伤痕。"],["小行星带","前方是太阳系早期遗留下来的岩石。留意从两侧掠过的碎块。"],["木星风暴","接下来会看到一场持续了数百年的风暴。"],["土星环缝","远看像一整张唱片的土星环，由无数条细环组成。"],["穿越冰环","现在降低高度，看看组成光环的冰粒和岩块。"],["追上旅行者","我们正追赶一艘在 1977 年离开地球的飞船。"],["金唱片","随船出发的还有地球上的声音、音乐与问候。"],["三体星","航线进入虚构世界。三颗太阳在这里轮流照亮天空。"],["智子实验场","请留意中央的发光球。它即将展开，覆盖整片天空。"],["寻找太阳","回望银河系。刚刚启程的地方，已经小到只剩一个光点。"],["银心黑洞","我们正驶向人马座 A*。留意星光如何绕过中央的阴影。"],["仙女座星系","从仙女座出发的光，要走约两百五十万年才能到达地球。"],["涡状星系","下一站是一对相互牵引的星系。看一看它们相接的地方。"],["深入旋臂","现在穿进旋臂，明亮的蓝色区域聚集着年轻的恒星。"],["草帽星系","沿着近乎侧面的方向接近星系，尘埃带会遮住部分星光。"],["天和核心舱","返航时我们会进入天宫，看看航天员日常生活的地方。"],["返回天宫","旅程即将结束。你可以随时从行程目录重访任何一站。"]];function Sd(i){return i>Pe?Number((i/Pe).toPrecision(3))+" 光年/s":i>so?Number((i/so).toPrecision(3)).toLocaleString("en-US")+" c":i<1?(i*1e3).toFixed(1)+" m/s":Hn(i)+"/s"}const Us=ut(),Gv=new Fn;function bd(i,t){return Us.copy(i).normalize().applyQuaternion(Gv.copy(t).invert()),{angle:Math.atan2(Us.x,Us.y),behind:Us.z>0,aligned:Us.z<-.988}}function Ed(i){return i.route?i.route.p<.5?"加速":"减速":i.speed?"推进":"悬停"}function Wv(i){const t=vn(1024,232,()=>{});t.generateMipmaps=!1,t.minFilter=En;const e=t.image.getContext("2d"),n=new Ve;i.add(n);const r={transparent:!0,depthTest:!1,depthWrite:!1},s=new Fe(new un(1.12,.254),new Ie({...r,map:t}));s.position.set(0,-.355,-1.62),s.renderOrder=8090;const o=new Fe(new xl(.023,.07,4),new Ie({...r,color:16761451}));o.renderOrder=8091,n.add(s,o);let a="",c=0;return function(h,u,d,f,v,x){if(n.visible=u.active&&!u.menu&&(v>=0||u.source!=="controller"&&!!d.route),!n.visible)return;n.position.copy(u.head),n.quaternion.copy(u.orientation);const{angle:g,behind:p,aligned:S}=bd(f.delta,u.orientation);if(s.scale.setScalar(v>=0?1.22:1),o.visible=!S&&v<0,o.rotation.z=-g,o.position.set(.53*Math.sin(g),.37*Math.cos(g),-1.35),h<c)return;c=h+.16;const m=(Math.round(Math.atan2(u.look.x,-u.look.z)*180/Math.PI)+360)%360,_=v>=0?"星际漫游   "+String(v+1).padStart(2,"0")+" / "+ni.length+"     "+ps[v][0]+"   ·   "+(x?"已暂停":d.route?"前往途中":"到站观景"):f.name+(p?" · 身后":"")+"    "+m+"°   "+(x?"暂停":Ed(d))+"  "+Sd(x?0:d.speed),y=v>=0?x?"在控制面选择继续或换站，推进即可自由飞行":d.route?ps[v][1]:ni[v][1]:d.route?"距目标 "+Hn(f.d):u.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"右捏飞行  ·  左捏选取  ·  翻掌导航",E=_+y;if(E===a)return;a=E,e.clearRect(0,0,1024,232),e.font="500 46px system-ui";const R=e.measureText(y).width>944,C=R?0:28;if(e.fillStyle="#031423e3",e.beginPath(),e.roundRect(0,C,1024,232-2*C,32),e.fill(),e.textAlign="center",e.fillStyle="#9fffe7",e.font="600 39px system-ui",e.fillText(_,512,C+56,954),e.fillStyle="#f5fbff",e.font="500 46px system-ui",R){let M=Math.ceil(y.length/2);for(let b=M-3;b<=M+3;b++)if("。！？，、".includes(y[b])){M=b+1;break}"。！？，、".includes(y[M])&&M++,e.fillText(y.slice(0,M),512,127,952),e.fillText(y.slice(M),512,188,952)}else e.fillText(y,512,155,952);t.needsUpdate=!0}}function Xv(i){const t=2*Math.min(i,1-i);return t<=0?0:.5*Math.exp(2-2/t)}const Tr=i=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(i.kind),qv=at.voyager.p.clone().sub(at.sun.p).setLength(17);class Yv{anchor=at.station;offset=ut(0,0,this.anchor.r*this.anchor.view);heading=ut(0,0,-1);speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}tick(t){at.voyager.p.addScaledVector(qv,t),this.route||Hv(t),this.locate()}locate(){let t=1/0;for(const e of Ge){e.delta.subVectors(e.p,this.anchor.p).sub(this.offset),e.d=e.delta.length();let n=Tr(e)?e.d-e.r:e.d;e.id==="milky"&&e.d<e.r*.75||n<t&&(t=n,this.nearest=e)}if(this.cabin=at.station.d<.014&&Math.abs(at.station.delta.x)<.0017&&Math.abs(at.station.delta.y)<.0017&&at.station.delta.z>-.006,this.nearest.section===4&&this.nearest!==at.hole&&(t=Math.max(t,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,t*.26)*this.throttle,this.nearest===at.saturn){const e=at.saturn,n=Math.abs(e.delta.x*-.188+e.delta.y*.927+e.delta.z*.325)/e.r,r=Math.hypot(e.delta.x,e.delta.y,e.delta.z)/e.r;r>1.14&&r<2.39&&(this.stepSpeed*=.061+.939*pe.smoothstep(n,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(t,e=!1){const n=e?.custom?ut(0,0,t.r*1.008):lr[e]?.[2]?.()??(e===!0?ut(0,5e-5,.00169):ut(0,0,t.r*t.view)),r=t.id==="moon"&&!e?t.orbit.angle:0;r&&n.applyAxisAngle(ut(0,1,0),r);const s=t.d,o=Math.max(s,n.length()),a=Math.min(o,Math.max(5e-4,this.nearest.d*.19)),c=t.delta.clone().add(n),l=c.clone().multiplyScalar(.5),h=ut(),u=(C,M)=>{const b=C.clone().normalize(),T=C.length();for(const D of Ge){if(!Tr(D))continue;const z=M?ut().subVectors(D.p,t.p).sub(n):D.delta.clone(),W=D.r*(D.id==="haumea"?1.4:1.002);if(z.addScaledVector(b,-pe.clamp(z.dot(b),0,T)).length()<W*.999999)return!1}return!0},d=c.clone().normalize(),f=ut().crossVectors(d,Math.abs(d.y)<.9?ut(0,1,0):ut(1,0,0)).normalize();for(let C=0;C<256&&(h.subVectors(l,c),!(u(l,!1)&&u(h,!0)));C++){const M=o*.035*1.77**Math.floor(C/32);l.copy(c).multiplyScalar(.5).addScaledVector(f.clone().applyAxisAngle(d,C*2.4),M)}h.subVectors(l,c);const v=l.length(),x=h.length(),g=l.normalize(),p=h.normalize().negate();let S=Math.min(v,x)*.91;for(const C of Ge)if(Tr(C)){const M=C.delta.clone().addScaledVector(g,-v).length()-C.r*(C.id==="haumea"?1.4:1.002);S=Math.min(S,Math.max(0,M*.97))}const m=[0];for(let C=0;C<80;C++){const M=(C+.5)/80;m.push(m[C]+2*S/80*ut().lerpVectors(g,p,M).length())}const _=v-S,y=x-S,E=_+m[80]+y,R=Math.log10(1+E/Math.min(a,n.length()));this.route={detail:e,yaw:r,target:t,end:n,origin:this.anchor,from:this.offset.clone(),u:g,v:p,arc:m,cut:S,first:_,last:y,length:E,duration:pe.clamp(3.1+R*.36,3.1,10.5),p:0}}cruise(t){const e=this.route;e.p=Math.min(1,e.p+t/e.duration);const n=Xv(e.p),r=(e.p<.5?n:1-n)*e.length,s=(e.p>=.5?n:1-n)*e.length;if(s<=e.last||e.p===1)this.anchor=e.target,this.offset.copy(e.end).addScaledVector(e.v,-s),this.heading.copy(e.v);else if(this.anchor=e.origin,this.offset.copy(e.from).addScaledVector(e.u,Math.min(r,e.first)),this.heading.copy(e.u),r>e.first){const a=r-e.first;let c=0;for(;c<79&&e.arc[c+1]<a;)c++;const l=(c+(a-e.arc[c])/(e.arc[c+1]-e.arc[c]||1))/80;this.offset.addScaledVector(e.u,e.cut*l*(2-l)).addScaledVector(e.v,e.cut*l*l),this.heading.lerp(e.v,l).normalize()}const o=2*Math.min(e.p,1-e.p);if(this.speed=o>0?4*n*e.length/(e.duration*o*o):0,this.locate(),e.p===1)return this.route=null,this.speed=0,e.target}move(t,e,n){if(t.lengthSq()===0){this.speed=0;return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const r=this.stepSpeed*(n?12:1)*Math.min(1,t.length()),s=t.normalize();this.heading.copy(s);let o=Math.min(r*e,Pe*2e7);for(const a of Ge){if(!Tr(a))continue;const c=a.delta.dot(s);if(c<=0)continue;const l=a.r*(a.id==="hole"?1.18:a.id==="haumea"?1.4:1.002),h=a.delta.lengthSq()-c*c;h<l*l&&(o=Math.min(o,Math.max(0,c-Math.sqrt(l*l-h))))}if(this.offset.addScaledVector(s,o),this.cabin&&this.anchor===at.station){this.offset.x=pe.clamp(this.offset.x,-735e-6,735e-6),this.offset.y=pe.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z);const a=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568)),l=(75e-5+6e-4*pe.smoothstep(a,24e-5,95e-5))/Math.hypot(this.offset.x,this.offset.y);l<1&&(this.offset.x*=l,this.offset.y*=l)}this.speed=o/(e||1),this.locate()}}const jv=Math.sqrt(27)/2;function Kv(i=768,t=512){const e=new Uint16Array(i*t*4),n=kf.toHalfFloat,r=4*Math.PI/(t-1),s=r/4;for(let a=0;a<i;a++){const c=2*a/(i-1)-1,l=jv*Math.exp(4*c*Math.abs(c));let h=0,u=1,d=4*Math.PI,f=0,v=0;for(let x=0;x<t;x++){const g=x*r;if(e[(x*i+a)*4]=n(h),!(g>=d))for(let p=0;p<4;p++){const S=1.5*h*h/l-h,m=h+s*u/2,_=u+s*S/2,y=1.5*m*m/l-m,E=h+s*_/2,R=u+s*y/2,C=1.5*E*E/l-E,M=h+s*R,b=u+s*C,T=1.5*M*M/l-M,D=h;h+=s*(u+2*_+2*R+b)/6,u+=s*(S+2*y+2*C+T)/6;const z=Math.atan2(h*Math.sqrt(Math.max(0,1-h/l)),u);for(;v<t&&v*Math.PI/2/(t-1)<=z;){const W=(v*Math.PI/2/(t-1)-f)/Math.max(1e-10,z-f);e[(v*i+a)*4+1]=n(g+s*(p+W)),v++}if(f=z,h<0||h>l){h=h<0?0:l,d=g+s*(p+(h-D)/Math.max(1e-10,Math.abs(u*s))*Math.sign(u));break}}}for(let x=0;x<t;x++)e[(x*i+a)*4+2]=n(d)}const o=new ml(e,i,t,Un,Fr);return o.minFilter=o.magFilter=En,o.needsUpdate=!0,o}const $v=`
  uniform sampler2D paths,sky,noise;
  uniform vec3 origin;
  uniform float unit;
  const float pi=3.141592654;
  const float critical=2.598076211;
  vec3 lookup(float x,float y){
    vec2 size=vec2(textureSize(paths,0));
    return textureLod(paths,(vec2(x,y)*(size-1.)+.5)/size,0.).rgb;
  }
  vec3 background(vec3 dir){
    vec3 ray=vec3(-dir.z,.84*dir.x+.543*dir.y,.543*dir.x-.84*dir.y);
    ray.xy=mat2(.969,.247,-.247,.969)*ray.xy;
    ray.xz=mat2(.916,.401,-.401,.916)*ray.xz;
    vec2 uv=vec2(.5+atan(ray.z,ray.x)/(2.*pi),.5+asin(clamp(ray.y,-1.,1.))/pi);
    vec3 stars=textureLod(sky,uv,0.).rgb;
    float fog=exp(-abs(ray.y)*11.);
    return stars*(3.+fog*55.)*vec3(.9,.91,1.)+.002*fog;
  }
  vec3 ring(vec3 point,float r,float beam,float lod){
    float phase=time*.54/pow(max(.7,r*.55),1.5);
    float a=atan(point.z,point.x);
    vec2 uv=vec2(a/(2.*pi)-phase*.16,r*.084);
    float cloud=textureLod(noise,uv,lod+1.).g;
    float strands=textureLod(noise,vec2(uv.x*2.,r*.64+cloud*.044),lod).r;
    float grain=textureLod(noise,vec2(uv.x*6.,r*1.75+.06*strands),lod).g;
    float phaseR=r*83.+7.*cloud+sin(a*3.-phase)*2.6+1.3*strands;
    float detail=1.-smoothstep(.2,2.5,lod);
    float stream=.86+.25*detail*sin(phaseR)+.15*detail*cos(phaseR*2.32);
    float inner=smoothstep(1.21,1.47,r);
    float veins=textureLod(noise,vec2(uv.x*4.,r*.184+cloud*.083),lod).g;
    stream*=.34+2.1*veins+detail*.44*grain;
    float outer=1.-smoothstep(2.72,4.85,r);
    float hot=pow(2.34/max(1.54,r),1.53);
    float flux=inner*outer*hot*beam*stream*(.28+1.85*cloud+.56*strands+1.1*grain);
    vec3 color=mix(vec3(1.,.43,.18),vec3(1.,.90,.75),smoothstep(.05,1.45,flux));
    return color*flux*1.88;
  }
  void paintSurface(){
    // Each fragment launches a ray from its actual eye position. The world disk
    // has a fixed normal, even when flying across it or looking backwards.
    vec3 eye=(cameraPosition-origin)/unit;
    float d=length(eye);
    vec3 axis=eye/d,ray=normalize(-E);
    float c=clamp(dot(-axis,ray),-1.,1.);
    vec3 proj=ray+axis*c;
    float sn=length(proj);
    if((c<0.&&d>12.)||sn*d>12.)discard;
    vec3 tangent=proj/max(sn,.000001);
    float b=max(.05,critical*d*sn*inversesqrt(1.-1./(d*critical)));
    float lb=log(b/critical);
    float x=.5+.25*sign(lb)*sqrt(abs(lb));
    vec3 path=lookup(x,acos(abs(c))*2./pi);
    float start=c>=0.?path.g:path.b-path.g;
    float limit=path.b-start;
    vec3 normal=normalize(vec3(-.615,.79,.086));
    float side=dot(axis,normal);
    float across=dot(tangent,normal);
    float angle=atan(abs(side),-sign(side)*across);
    vec3 crossing=cos(angle)*axis+sin(angle)*tangent;
    float beam=clamp(1.+.28*dot(cross(tangent,axis),normal),.64,1.38);
    float rim=b/critical;
    float width=max(.001,fwidth(rim));
    float escape=smoothstep(1.-width*.55,1.+width*.55,rim);
    vec3 skyRay=cos(limit)*axis+sin(limit)*tangent;
    vec3 col=background(skyRay)*escape;
    float lod=clamp(log2(max(1.,width*118.)),0.,3.);
    for(int j=0;j<3;j++){
      if(angle>=limit)break;
      float q=lookup(x,(start+angle)/(4.*pi)).r;
      float r=rim/max(.0001,q);
      if(r>1.21&&r<4.85)col+=ring(crossing,r,beam,lod+float(j)*.64);
      crossing=-crossing;
      angle+=pi;
    }
    float photon=abs(rim-1.);
    vec3 warm=vec3(1.,.76,.47);
    col+=warm*(.07*exp(-photon*4.)+.75*exp(-photon/max(width,.004)));
    // Compact optical glow around the high-luminance band, without a
    // fullscreen postprocess for each eye.
    float height=abs(dot(proj,normal)+side*.32)*d;
    float haze=exp(-height*3.6)+.2*exp(-height*1.4);
    col+=warm*beam*.18*haze*exp(-.48*rim);
    col+=warm*(exp(-abs(rim-1.22)*5.)*.13+.54*haze*exp(-.82*rim))*smoothstep(.35,1.7,rim);
    col=vec3(1.)-exp(-1.16*col);
    gl_FragColor=vec4(col,1.-smoothstep(7.9,11.9,c>0.?d*sn:d));
    #include <colorspace_fragment>
  }`,Jv=`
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
`,Td={transparent:!0,depthWrite:!1,blending:Js},Zv=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function Qv(i,t){return new Nn({...Td,side:ke,forceSinglePass:!0,uniforms:{time:i},vertexShader:Zv+t+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function t_(i,t){const e=Qv(t,`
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
    `),n=new Re,r=[],s=[];for(const a of[-2,-1,1,2])for(let c=0;c<=800;c++){const l=r.length/3;for(let h=0;h<=3;h++){const u=l+h;c&&h&&s.push(u-5,u-4,u-1,u-1,u-4,u),r.push(c*Math.PI/400,h/3,a)}}n.setAttribute("position",new Jt(r,3)),n.setAttribute("polar",n.attributes.position),n.setIndex(s);const o=new Fe(n,e);return o.frustumCulled=!1,i.add(o),o}function e_(i,t){const e=new Uint8Array(262144);let n=295;for(let a=0;a<e.length;a++)e[a]=(n=Math.imul(n,1664525)+1013904223)>>>24;const r=new ml(e,256,256);r.wrapS=r.wrapT=ir,r.magFilter=r.minFilter=En,r.needsUpdate=!0;const s=new Nn({...Td,uniforms:{time:t,noise:{value:r}},vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    uniform float time;
    varying vec3 entry,localEye;
    varying float age,seed;
    void main(){
      float i=float(gl_InstanceID);
      float t=time*(.101+.034*fract(i*.642))+i*.38197;
      age=fract(t);
      seed=i*72.71+floor(t)*4.84;
      float a=i*2.39996+floor(t)*1.76;
      float tilt=i<6.?.33+.11*sin(seed):1.28*cos(seed);
      vec3 rise=vec3(cos(a)*cos(tilt),sin(a)*cos(tilt),sin(tilt));
      vec3 tangent=vec3(-sin(a),cos(a),0.);
      mat3 basis=mat3(tangent,rise,cross(tangent,rise));
      float size=(i<4.?.93:.49)*(.75+.38*fract(seed*.18));
      vec3 halfSize=vec3(.54,.385,.245)*size;
      vec3 center=rise*(.945+halfSize.y);
      vec3 eye=-(modelViewMatrix[3].xyz*mat3(modelViewMatrix))/dot(modelViewMatrix[0].xyz,modelViewMatrix[0].xyz);
      localEye=((eye-center)*basis)/halfSize;
      entry=position*2.;
      vec3 p=center+basis*(entry*halfSize);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    uniform sampler2D noise;
    varying vec3 entry,localEye;
    varying float age,seed;
    vec3 smoke(vec3 p){
      vec2 q=p.xy+vec2(p.z*.62,p.z*.89);
      vec3 f=texture2D(noise,(q+.5)/256.).rgb*.51;
      q=mat2(1.62,-1.33,1.33,1.62)*q;
      f+=texture2D(noise,(q+.5)/256.).gbr*.27;
      f+=texture2D(noise,(q*2.25+.5)/256.).bgr*.145;
      return f+texture2D(noise,(q*5.6+.5)/256.).rgb*.075;
    }
    void main(){
      vec3 ray=normalize(entry-localEye);
      vec3 leave=(sign(ray)-entry)/(ray+vec3(.000001));
      float stepSize=min(leave.x,min(leave.y,leave.z))/9.;
      float build=smoothstep(.0,.24,age);
      float blast=smoothstep(.195,.46,age);
      float fall=smoothstep(.48,1.,age);
      float top=.1+.2*build+.49*blast-.67*fall;
      float span=.24+.23*blast+.16*fall;
      float kick=.39*sin(seed+.7);
      float life=build*(1.-smoothstep(.62,1.,age));
      vec3 color=vec3(0.);
      for(int k=0;k<9;k++){
        vec3 p=entry+ray*stepSize*(float(k)+.5);
        p.y=p.y*.5+.5;
        vec3 n=smoke(vec3(p.x*8.+seed,p.y*11.-age*8.,p.z*3.)+age*vec3(1.,0.,-2.));
        float x=p.x-kick*p.y+.34*(n.x-.5)+.082*sin(9.*p.y+seed+age*6.);
        float y=p.y+.218*(n.y-.5);
        float z=p.z+.41*(n.z-.5)+.11*sin(p.y*9.+seed);
        float dist=length(vec2(x/span,(y-.055)/top));
        float shell=abs(dist-1.);
        float wave=(1.-smoothstep(.026,.35,shell))*(.72+.38*sin(5.*x+seed+age*8.));
        float crest=length(vec2(x/(.62*span),(y-top)/.193));
        float cap=(1.-smoothstep(.26,1.26,crest))*blast*(1.-fall);
        float jet=(1.-smoothstep(.035,.31,abs(x)))*(1.-smoothstep(.03,top+.03,y));
        float energy=(wave*(.48+.52*y)+cap*.75+jet*(.19+1.48*exp(-abs(age-.28)*16.)));
        energy*=(1.-smoothstep(.73,.998,abs(p.x)))*max(0.,.76-z*z*1.62)*smoothstep(.01,.1,p.y)*(1.-smoothstep(.82,.995,p.y));
        float glow=energy*(.25+1.55*smoothstep(.24,.77,n.z))*(1.-.46*fall);
        color+=vec3(1.,.115,.011)*glow+vec3(.32,.46,.078)*glow*glow;
        color+=vec3(1.,.85,.41)*smoothstep(.81,1.45,glow);
      }
      gl_FragColor=vec4(color*stepSize*1.68,life);
      #include <logdepthbuf_fragment>
    }`}),o=new Vi(new ki(1,1,1),s,16);return o.frustumCulled=!1,i.add(o),o}function Ic(i){const t={value:1};return i.traverse(e=>{const n=e.material;!n||!n.depthTest||(n.onBeforeCompile=r=>{r.uniforms.kmPerUnit=t,r.fragmentShader=`uniform float kmPerUnit;
`+r.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),t}const Jn=pe.smoothstep,gc=ut(),ci=ut(),Is=new Te,Ih=new Yt;function Su(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const vc=new Map;function n_(i,t){const e=i*13+t;if(vc.has(e))return vc.get(e);const n=new Nr(1,i),r=n.attributes.position,s=ut(),o=Su(71+t),a=[];for(let h=0;h<12;h++)a.push([ut().setFromSphericalCoords(1,Math.acos(2*o()-1),o()*6.283),.08+o()*.32]);const c=[];for(let h=0;h<r.count;h++){s.fromBufferAttribute(r,h);const{x:u,y:d,z:f}=s;let v=1+.097*Math.sin(4*u+3*f+t)*Math.cos(2*d-1)+.067*Math.sin(6*d-5*f);v+=.028*Math.sin(12*u+4*f)*Math.cos(7*d+t)+.014*Math.cos(24*f+13*u);for(const[g,p]of a){const S=s.distanceTo(g)/p;S<1.28&&(v+=p*(.07*(1-Jn(Math.abs(S-1),0,.29))-.24*(1-Jn(S,.26,1))))}const x=Math.max(.26,.76+(v-1)*1.82+.08*Math.sin(22*d+10*f));c.push(x,x,x),r.setXYZ(h,...s.multiplyScalar(v))}n.setAttribute("color",new Jt(c,3)),n.deleteAttribute("normal");const l=Av(n,1e-4);return l.computeVertexNormals(),vc.set(e,l),l}function wd(i,t,e,n){const r=[],s=new Qe({vertexColors:!0,roughness:e?.55:.94,metalness:e?.14:.04,bumpMap:n,bumpScale:e?.12:.18});for(const o of[3,10])for(let a=0;a<3;a++){const c=new Vi(n_(o,a),s,o===3?t:56);c.frustumCulled=!1,c.instanceMatrix.setUsage(mo),i.add(c),r.push(c)}return{clear(){for(const o of r)o.count=0},draw(o,a,c,l,h,u,d){const f=r[o%3+(h>u*.026?3:0)];if(f.count>=f.instanceMatrix.count)return;const v=o*.75487766%1;Is.position.set(a,c,l),Is.quaternion.copy(d),Is.scale.set(h*(.76+.36*v),h*(.55+.45*(o*.317%1)),h*.92),Is.updateMatrix(),f.setMatrixAt(f.count,Is.matrix),Ih.setHex(e?[13753314,9149356,16771788,12506079][o%4]:[11835261,9538438,7628385,13678237][o%4]),f.setColorAt(f.count++,Ih.multiplyScalar(.66+.38*v))},flush(){for(const o of r)(o.visible=o.count>0)&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}}}function Ad(i){return new Fn().setFromEuler(new Xn(i()*6,i()*6,i()*6))}function i_(i,t,e,n){const r=Su(129),s=new Ve,o=[],a=[],c=[],l=wd(s,590,!0,n);for(let u=0;u<41e3;u++){const d=r()*6.283,f=1.18+r()*1.12;if(f>1.93&&f<2.01||Math.sin(f*122)>.83&&r()<.8)continue;const v=ut(f*Math.cos(d),f*Math.sin(d),(r()+r()-1)*.055);o.push(...v),a.push(.94,.87,.75),u<19200&&c.push({p:v,size:.0014+.013*r()**6,q:Ad(r)})}const h=e(s,o,a,2.7);return i.add(s),()=>{ci.copy(t.delta).multiplyScalar(-1/t.r).applyAxisAngle(gc.set(0,0,1),-.2).applyAxisAngle(gc.set(1,0,0),1.24);const u=Math.hypot(ci.x,ci.y),d=Math.hypot(ci.z,Math.max(0,1.18-u,u-2.3)),f=1-Jn(d,.035,.45);if(s.visible=f>0,i.material.uniforms.strength.value=1-f*.98,!!s.visible){h.material.opacity=.84*f,s.rotation.z=Tn.time*.006,ci.applyAxisAngle(gc.set(0,0,1),-s.rotation.z),l.clear();for(let v=0;v<c.length;v++){const{p:x,size:g,q:p}=c[v],S=x.distanceToSquared(ci);if(S>.48||S>g*g*42e3)continue;const m=Math.sqrt(S),_=f*(1-Jn(m,.36,.69))*Jn(m/g,1.05,2.6);_>.01&&l.draw(v,x.x,x.y,x.z,g*_,m,p)}l.flush()}}}const Nc=_u(2.1),Rd=_u(3.28);function r_(i){const t=Math.hypot(i.x,i.z);return Math.hypot(i.y,Math.max(0,Nc-t,t-Rd))}function s_(i,t,e){const n=Su(837),r=[],s=[],o=new Ve;i.add(o);for(let f=0;f<16200;f++){const v=6.283*n(),x=(Nc+n()*(Rd-Nc))/cn;r.push(Math.cos(v)*x,(n()+n()-1)*.103,Math.sin(v)*x),s.push(.83,.68,.53)}const a=t(o,r,s,2.85),c=Ic(o),l=[];function h(f,v){const x=new Ve,g=[],p=wd(x,240,!1,e);for(let m=0;m<520;m++){const _=ut(n()*2-1,n()*2-1,n()*2-1);g.push({p:_,q:Ad(n),r:.002+.039*n()**5})}i.add(x);const S=Math.min(1e3,1060/f);x.scale.setScalar(f*S),Ic(x).value=1/S,l[v]={group:x,field:p,seeds:g,radius:f}}const u=[18e5,9e4,4200,210,11],d=f=>f-2*Math.floor((f+1)*.5);return(f,v)=>{const x=at.sun,g=x.d/cn;if(o.visible=g<32,!o.visible){for(const m of l)m&&(m.group.visible=!1);return}const p=1260/Math.max(3,g);o.scale.setScalar(p),o.position.copy(x.delta).multiplyScalar(p/cn),c.value=cn/p;const S=r_(x.delta);a.material.opacity=(.14+.57*f+.66*(1-Jn(S,13e4,19e5)))*(1-Jn(g,17,32));for(let m=0;m<u.length;m++){const _=u[m],y=(1-Jn(S,1e5+_*.09,32e4+_*.47))*(1-Jn(v/_,.35,2.5))*(1-f);if(y<=0){l[m]&&(l[m].group.visible=!1);continue}l[m]||h(_,m);const{field:E,group:R,seeds:C}=l[m];R.visible=!0,ci.copy(x.delta).divideScalar(_),E.clear();for(let M=0;M<C.length;M++){const{p:b,r:T,q:D}=C[M],z=d(ci.x+b.x),W=d(ci.y+b.y),G=d(ci.z+b.z),X=z*z+W*W+G*G;if(X>1)continue;const F=Math.sqrt(X),k=(1-Jn(F,.63,1))*Jn(F/T,1.2,3.6),J=m===u.length-1?1:.48;k>.02&&E.draw(M,z,W,G,T*k*y*J,F,D)}E.flush()}}}const o_=new du,_c=new Map,a_={"8k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},Fc=new Map;function Nh(i){for(const t of i||[])Fc.get(t)?.()}function Qn(i){if(!_c.has(i)){const t=a_[i],e="./maps/"+i,n=t?new Xe:o_.load(e);if(t){let r=!1,s=!1;const o=l=>{n.image&&n.dispose(),n.image=l,n.needsUpdate=!0},a=()=>{if(r=!0,!s)return;Fc.delete(n);const l=new Image;l.fetchPriority="low",l.onload=()=>o(l),l.src=e};Fc.set(n,a);const c=new Image;c.fetchPriority="high",c.onload=()=>{o(c),s=!0,r&&a()},c.onerror=()=>{s=!0,a()},c.src="./maps/preview/"+t+".webp"}n.colorSpace=an,n.wrapS=ir,n.anisotropy=4,_c.set(i,n)}return _c.get(i)}const Vn=i=>Qn("2k_"+i+".jpg"),ms=new si(1,112,72),Al=new un(2,2),Gn={transparent:!0,depthWrite:!1,blending:Js},lo={value:0};function He(i,t,e){const n=new Fe(t,e);return i.add(n),n}const l_=`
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
}`;function Ii(i,t,e={}){return new Nn({uniforms:{time:lo,...i},vertexShader:l_,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${t}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...e})}const Cd=vn(256,256,i=>{const t=i.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([e,n])=>t.addColorStop(e,"rgba(255,255,255,"+n+")")),i.fillStyle=t,i.fillRect(0,0,256,256)});function nr(i,t,e,n=1){const r=new su(new pl({...Gn,map:Cd,color:t,opacity:n}));return r.scale.setScalar(e),i.add(r),r}function Rl(i=837){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function ui(i,t,e,n){const r=new Re;r.setAttribute("position",new Jt(t,3)),r.setAttribute("color",new Jt(e,3));const s=new ou(r,new _l({...Gn,vertexColors:!0,map:Cd,size:n,sizeAttenuation:!1}));return i.add(s),s}function c_(i){i.background=new Yt(132368);const t=new Ve;i.add(t);const e=He(t,ms,new Ie({map:Vn("stars_milky_way"),side:We,depthWrite:!1,color:11255803}));e.scale.setScalar(4900),e.rotation.set(.16,1.1,-.48),e.renderOrder=-100;const n=Rl(),r=[],s=[];for(let o=0;o<17500;o++){r.push(...ut().setFromSphericalCoords(4250,Math.acos(2*n()-1),n()*6.283));let a=.15+Math.pow(n(),6)*1.8;s.push(a*(.55+n()*.55),a*.85,a*(.65+n()*.8))}ui(t,r,s,3.25),ui(t,r.slice(0,651),s.slice(0,651),7);for(const[o,a,c,l,h,u,d]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const f=He(t,Al,Ii({pic:{value:Qn(o+".jpg")},opacity:{value:d}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,Gn));f.position.set(a,c,l).setLength(3e3),f.lookAt(0,0,0),f.scale.set(h*3e3,u*3e3,1),f.renderOrder=-4}return t.renderOrder=-100,t.traverse(o=>{o.material&&(o.material.transparent=!1,o.material.depthTest=!1,o.material.depthWrite=!1)}),t}const Pd=`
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
`;function u_(i){const t=[];for(const o of ao){const a=at[o].orbit,c=Math.hypot(a.offset.x,a.offset.z)/cn;for(let l=0;l<192;l++)for(const h of[l,l+1]){const u=h*Math.PI/96;t.push(c*Math.cos(u),a.offset.y/cn,c*Math.sin(u))}}const e=new Re;e.setAttribute("position",new Jt(t,3));const n=new vl(e,new go({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));i.add(n);const r=new yo(.991,1.01,128),s=new Fe(r,new Ie({side:ke,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return s.rotation.x=-Math.PI/2,i.add(s),s}function h_(i,t,e){const{id:n}=t,r=n==="earth",s={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let o;n==="tris"?o=Vn("mercury"):n==="jupiter"?o=Qn("jupiter-opal.jpg"):r?o=e?Vn("earth_daymap"):Qn("8k_earth_daymap.jpg"):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(n)?o=Qn(n+".webp"):o=Vn({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[n]||n);const a=Ii({polarNight:{value:!1},nearby:{value:0},moon:{value:n==="moon"},tris:{value:n==="tris"},day:{value:o},night:{value:r?Vn("earth_nightmap"):null},clouds:{value:r?e?Vn("earth_clouds"):Qn("clouds.webp"):null},tint:{value:new Yt(s[n]||16777215)},earth:{value:r},saturn:{value:n==="saturn"},jupiter:{value:n==="jupiter"}},`
    ${Pd}
    uniform bool moon,tris; uniform float nearby;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${Jv}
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
    }`);a.transparent=!1,a.depthTest=!0,a.depthWrite=!0,a.blending=di,i.userData.maps=[o,a.uniforms.night.value,a.uniforms.clouds.value].filter(Boolean);const c=He(i,ms,a);c.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[n]??.75,n==="jupiter"&&(c.rotation.x=-.205,c.scale.y=.935),n==="haumea"&&c.scale.set(1.38,.65,.84),r&&(c.rotation.x=1.03,He(i,ms,Ii({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...Gn,side:We})).scale.setScalar(1.021));let l;if(["saturn","uranus","haumea"].includes(n)){const v=n==="saturn",x=v?1.18:1.72,g=v?2.3:1.86,p=new yo(x,g,240,1),S=p.attributes.position;for(let _=0;_<S.count;_++)p.attributes.uv.setXY(_,(Math.hypot(S.getX(_),S.getY(_))-x)/(g-x),.5);const m=He(i,p,Ii({rings:{value:Qn("2k_saturn_ring_alpha.png")},strength:{value:v?1:.42}},`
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
      }`,{transparent:!0,side:ke,depthWrite:!1}));m.rotation.x=-1.24,v&&(l=i_(m,t,ui,Vn("moon"))),i.rotation.z=n==="uranus"?1.33:.2}const h=n==="tris"?g_(i):null,u=r?t_(c,lo):null,d=c.rotation.x,f=c.rotation.y;i.userData.tick=()=>{if(a.uniforms.nearby.value=1-pe.smoothstep(t.d/t.r,1.035,1.68),c.rotation.y=f+Tn.time*(n==="jupiter"?.022:r?.014:n==="moon"?.003:.011),c.rotation.x=d,u&&(u.visible=t.d/t.r<7,a.uniforms.polarNight.value=i.userData.focus?.[1]>.8),i.userData.focus){const[v,x]=i.userData.focus;c.rotation.set((x-.5)*Math.PI,(.25-v)*Math.PI*2,0)}l?.(),h?.(lo.value)}}function f_(i,t){const e=t.id==="sun",n={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[t.id]||16741912;nr(i,n,6.8,1);const r=nr(i,16768940,19,.59),s=e?Qn("sun-detail.jpg"):Vn("sun");e&&(s.wrapT=Zs,i.userData.maps=[s]);const o=He(i,ms,Ii({closeUp:{value:0},pic:{value:s},tint:{value:new Yt(n)},solar:{value:e}},`
    uniform sampler2D pic;
    ${Pd}
    uniform float closeUp;uniform vec3 tint;
    uniform bool solar;
    // Irregular umbra and radially stretched penumbral fibrils. Filter the
    // thin strands when the whole penumbra occupies only a handful of pixels.
    float spot(vec2 q,float seed,float pixel){
      float a=atan(q.y,q.x);
      float r=length(q);
      if(r>1.5)return 1.;
      float edge=.064*sin(a*3.+seed)+.043*sin(7.*a+seed*.7)+.03*cos(a*13.-time*.16);
      float f=rockNoise(vec3(q*5.,seed+time*.064));
      vec2 spoke=normalize(q+.025*(f-.5)+vec2(.0001));
      float rays=rockNoise(vec3(spoke*65.,r*8.-time*.13));
      rays=mix(rays,rockNoise(vec3(spoke*139.,r*11.-time*.21)),.4);
      float band=(r+edge+.16*(f-.5))*(1.+.14*q.y);
      float fibril=(rays-.5)*(1.-smoothstep(.035,.25,pixel));
      float pen=.052+.27*band+fibril*.51;
      float core=smoothstep(.42-pixel,.54+pixel,band+.18*fibril);
      float light=mix(.004+.011*f,pen,core);
      return mix(light,1.,smoothstep(.89-pixel,1.07+pixel,band+.27*fibril));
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
          vec2 cell=uv*vec2(8240.,4120.);
          cell+=vec2(rockNoise(q3*445.+time*.12),rockNoise(q3*621.-time*.09))*.84;
          cell+=vec2(medium,grains)*.38;
          float nearest=3.,second=3.;
          for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
            vec2 b=vec2(float(i),float(j)),id=floor(cell)+b;
            vec2 v=vec2(hash3(vec3(id,0.)),hash3(vec3(id,3.)));
            float r=length(b+.5+.82*(v-.5)+.065*sin(time*.57+v*18.)-fract(cell));
            second=min(second,max(nearest,r));nearest=min(nearest,r);
          }
          float plasma=turbulence(q3*204.+3.*medium+time*.15);
          float granule=smoothstep(.0,.36,second-nearest+.44*(plasma-.48)+.16*(grains-.5));
          float ridge=abs(turbulence(q3*712.+plasma*4.)-.53);
          flux=mix(flux,.03+.24*granule+.48*plasma+.24*ridge+.21*grains,closeUp);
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
          if(k==0)center=vec2(.25+.003*sin(seed),.503+.001*cos(seed));
          vec2 d=uv-center;
          d.x=fract(d.x+.5)-.5;
          if(dot(d,d)<.009){
            float radius=(k==0?.0085:.007+.008*fract(i*.339+.61))*(.58+.42*life);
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
            float braid=rockNoise(vec3(v*6.,seed+time*.6));
            float curl=v.y+.27*sin(v.x*2.+seed)+.19*sin(v.x*4.+seed)+.26*(braid-.5)+.08*(grains-.4);
            float ribbons=abs(abs(curl)-(.24+.23*clamp(t,0.,2.)));
            float kern=exp(-abs(v.x)*.94);
            blaze+=burst*(exp(-ribbons*12.)*kern*(7.+braid*18.)+
              exp(-length(v)*1.41)*1.35+exp(-.68*length(v))*.81);
          }
        }
        vec3 c=mix(vec3(.43,.023,.001),vec3(1.5,.54,.042),smoothstep(.06,.73,flux));
        c+=vec3(.98,.77,.35)*(activity*.88+smoothstep(.65,1.,flux));
        c=mix(c,vec3(1.28,.78,.24)*(.29+.95*flux)*(.59+flux),closeUp*.76);
        c*=dark*(.38+.62*pow(mu,.67));
        c+=vec3(1.,.57,.21)*blaze+vec3(.32,.62,1.)*max(0.,blaze-1.07);
        c+=vec3(1.,.49,.12)*pow(1.-mu,11.)*(.48+medium);
        gl_FragColor=vec4(c,1.);
      }
      #include <colorspace_fragment>
    }`));if(!e){i.userData.tick=l=>{o.rotation.y=l*.005,r.visible=t.d>38*t.r};return}const a=He(i,Al,Ii({pic:{value:Vn("sun")}},`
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
    }`,Gn)),c=e_(i,lo);i.userData.tick=l=>{const h=t.d<t.r*19*js(t);r.visible=!h,o.material.uniforms.closeUp.value=1-pe.smoothstep(t.d/t.r,1.05,1.7),o.rotation.y=.14*Math.sin(Tn.time*.026)+Tn.time*.004,a.lookAt(0,0,0),a.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-(t.r*js(t)/t.d)**2))),c.visible=h,c.rotation.y=o.rotation.y}}function d_(i){const t={value:1},e=He(i,ms,Ii({paths:{value:Kv()},noise:{value:Vn("sun")},sky:{value:Vn("stars_milky_way")},origin:{value:i.position},unit:t},$v,{transparent:!0,side:We,depthWrite:!1}));e.scale.setScalar(12.1),e.renderOrder=80,i.userData.tick=()=>{t.value=i.scale.x}}function p_(i){const t=new Ve,e=ut(),n={value:0},r=Rl(97241),s=new Te;i.add(t);function o(){for(const[a,c]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const l={pic:{value:Qn(a+".jpg")},eye:{value:e},fade:n,tilt:{value:a==="m31"}},h=new Nn({...Gn,side:We,uniforms:l,vertexShader:`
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
          visibility=(1.-smoothstep(.35,.50,d))*smoothstep(.13,.265,d);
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
          gl_FragColor=vec4(c*tint*1.38,fade*visibility*mask*smoothstep(.002,.045,lum));
          #include <colorspace_fragment>
          #include <logdepthbuf_fragment>
        }`}),u=new Vi(Al,h,128);u.frustumCulled=!1;for(let d=0;d<u.count;d++){const f=d<25?320:d<65?880:2400,v=(d<25?.055:d<65?.027:.014)*(.5+r()*.75);s.position.set(r()*f,r()*f,r()*f),s.rotation.z=r()*6.28,s.scale.set(v,v*c*(.38+.62*r()),f),s.updateMatrix(),u.setMatrixAt(d,s.matrix),u.setColorAt(d,new Yt().setHSL(r()<.52?.55+.16*r():.04+.08*r(),.51,.74))}t.add(u)}}return a=>{const c=at.sun,l=Math.log1p(c.d/2e9),h=pe.smoothstep(l,.012,1.8);t.visible=h>0,t.visible&&(t.children.length||o(),e.copy(c.delta).multiplyScalar(-l*1.14/c.d),n.value=h*(.59+.14*a))}}function m_(i,t){const e=Rl(369),n=[],r=[];if(t.id==="milky"){for(let f=0;f<54e3;f++){const v=e()**.84,x=f%4*Math.PI/2+(v-.52)*5.6+(e()+e()-1)*(.57+.22/v)+.085*Math.sin(48*v+f%4),g=(e()+e()-1)*(.046+.2*Math.exp(-12*v));n.push(v*Math.cos(x),v*Math.sin(x),g);const p=new Yt(v<.21?16768933:e()<.09?16742297:e()<.33?13626111:7970810);r.push(...p.multiplyScalar(.35+e()*.8))}ui(i,n,r,3.3),ui(i,n.slice(0,21e3),r.slice(0,21e3),17).material.opacity=.085,nr(i,16766626,.79,1.45),nr(i,16772520,.24,1.3);const l=nr(i,16757061,.092,2);l.position.x=.52;const h=He(i,new mi(.026,.0024,6,36),new Ie({color:16760131}));h.position.x=.52;const u=vn(512,88,f=>{f.fillStyle="#ffdc88",f.font="bold 54px system-ui",f.textAlign="center",f.fillText("太阳 · 猎户臂",256,64)}),d=new su(new pl({map:u,transparent:!0,depthWrite:!1}));i.add(d),d.scale.set(.42,.073,1),d.position.set(.52,.111,.05),i.rotation.x=-.79,i.userData.tick=()=>{const f=at.sun.d/Pe,v=pe.smoothstep(Math.log10(1+f),1.1,4.63);l.visible=h.visible=v>.34,d.visible=v>.52&&!i.userData.quiet;for(const x of i.children)x.isPoints&&(x.material.opacity=(x.material.size>5?.19:1.7)*v);for(const x of i.children)x.isSprite&&x!==d&&x!==l&&(x.visible=v>.12)};return}const s=Qn(t.id+".jpg"),o=He(i,Al,Ii({mixPhoto:{value:1},pic:{value:s},andromeda:{value:t.id==="m31"}},`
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
    }`,{...Gn,side:ke})),a={m31:1,heic0506a:.694,heic0602a:.782,opo0328a:.56}[t.id];o.scale.set(1.32,1.32*a,1);const c=()=>{const l=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});l.canvas.width=l.canvas.height=256,l.drawImage(s.image,0,0,256,256);const h=l.getImageData(0,0,256,256).data;for(let p=0;p<196e3;p++){const S=e(),m=e(),_=4*((S*256|0)+(m*256|0)*256),y=Math.hypot(S-.5,m-.5);y>.47||e()<Math.max(0,(y-.3)*5.9)||t.id==="m31"&&Math.abs((S-.5)*.83-(m-.5)*.56)>.19||h[_+1]<e()*265+15||(n.push((S-.5)*2.64,(.5-m)*2.64*a,(e()+e()-1)*.14),r.push(h[_]/255,h[_+1]/255,h[_+2]/220))}const u=ui(i,n,r,3.2),d=ui(i,n.slice(0,18e3),r.slice(0,18e3),20),f=ui(i,n.slice(0,4200),r.slice(0,4200),7),v=new Nr(1,0),x=new Vi(v,new Ie,Math.min(1350,n.length/3)),g=new Te;for(let p=0;p<x.count;p++)g.position.fromArray(n,p*3),g.scale.setScalar(24e-5+.001*e()**6),g.updateMatrix(),x.setMatrixAt(p,g.matrix),x.setColorAt(p,new Yt().fromArray(r,p*3).multiplyScalar(2));i.add(x),i.userData.tick=()=>{const p=1-pe.smoothstep(t.d/t.r,.82,2.21);o.material.uniforms.mixPhoto.value=1-p,o.visible=p<1,u.material.opacity=.68+p*1.7,d.material.opacity=.045+.23*p,d.material.size=18+65*p,f.material.opacity=p*1.65,x.visible=p>.24}};s.image?c():s.onUpdate=()=>{s.onUpdate=null,c()}}function g_(i){const t={value:0},e={value:0},n=He(i,ms,Ii({amount:t,exterior:e},`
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
    }`,{...Gn,side:ke}));return n.material.forceSinglePass=!0,n.scale.setScalar(1.083),r=>{const s=at.tri.obj?.userData.start;n.visible=s!=null&&r>s+1.1,e.value=pe.smoothstep(at.tris.d/at.tris.r,1.1,1.7),n.visible&&(t.value=Math.min(1,(r-s-1.1)/5.6))}}function v_(i){const t=Rl(417),e=nr(i,2581724,3,.46);e.position.z=-.9;const n=new Vi(new mn(.04,.115,1,5),new Qe({color:2373208,metalness:.5}),320),r=new Te,s=[],o=[];for(let y=0;y<320;y++){const E=(t()-.5)*9,R=-.85-t()*4,C=.24+t()**2*1.1;r.position.set(E,C*.5-.69,R),r.scale.set(.47,C,.47),r.updateMatrix(),n.setMatrixAt(y,r.matrix);for(let M=0;M<6;M++)s.push(E,C-.67-M*.031,R+.024),o.push(.05,.72,.98)}i.add(n),ui(i,s,o,4);const a=new Qe({color:1848393,metalness:.56,roughness:.31}),c=new Ie({color:4517604}),l=new Ie({color:16759654}),h=He(i,new mn(1.51,1.68,.14,48),a);h.position.y=-.53;const u=[];for(let y=0;y<3;y++){const E=Iv([6291444,16757856,12295679][y],y);E.position.set((y-1)*.79,-.46,y===1?-.68:.36),E.scale.setScalar(y===1?1.83:1.64),i.add(E),u.push(E)}for(let y=0;y<9;y++){const E=He(i,new mi(.22+.144*y,.003,5,88),y%4?c:l);E.rotation.x=1.571,E.position.y=-.454}const d=He(i,new mn(.213,.34,.21,12),a);d.position.y=-.36;const f=He(i,new mn(.018,.107,.51,32,1,!0),new Ie({...Gn,color:3604479,opacity:.19}));f.position.y=.003;const v=new Ve;i.add(v),v.position.set(0,.19,.26);for(let y=0;y<4;y++){const E=He(v,new mi(.19+y*.035,.004,6,72),y%2?c:l);E.rotation.set(y*1.18,.8+y*.66,0),He(E,new si(.018,10,8),l).position.x=.19+y*.035}const x=He(i,new Nr(.081,2),l);x.position.copy(v.position),nr(x,16748604,.85,1.5);const g=He(x,new Nr(.133,1),new Ie({...Gn,color:5700844,wireframe:!0})),p=[],S=[];for(let y=0;y<64;y++){const E=y*2.4;for(let R=0;R<32;R++)for(const C of[R,R+1]){const M=C/32,b=.018+M*M*(1.4+Math.sin(E)*.84);p.push(b*Math.cos(E+M*2),M*4.6,b*Math.sin(E+M*2)),S.push(.31+M*.29,.81,1)}}const m=new Re;m.setAttribute("position",new Jt(p,3)),m.setAttribute("color",new Jt(S,3));const _=new vl(m,new go({...Gn,vertexColors:!0}));i.add(_),_.position.set(0,.19,.26),i.userData.tick=y=>{const E=y-(i.userData.start??1/0),R=pe.smoothstep(E,0,2.2);u.forEach((C,M)=>{C.rotation.y=(1-M)*.74+.018*Math.sin(y*.38+M),C.userData.animate(y,R)}),v.rotation.set(y*.51,y*.62,y*.19),v.scale.setScalar(1+Math.sin(R*Math.PI)*.69-R*.77),x.rotation.y=y*.5,g.rotation.x=y,x.position.y=.19+2*R*R,x.scale.setScalar(1-R*.975),_.visible=R>0,_.scale.setScalar(.02+.98*R),_.rotation.y=y*.42,_.material.opacity=(.16+.7*Math.sin(R*Math.PI))*R}}function __(i,t,e,n=i){const r=c_(i),s=p_(i),o=new Qa(16773852,3.45);o.position.set(-4,6,4);const a=new Qa(8960767,2);a.position.set(3,-4,-1),i.add(new mu(13492223,6257579,1.17),o,a,t);const c=Dv(),l=ut();n.add(c);const h=Cv();t.add(h),h.scale.setScalar(.39);const u=[-1,1].map(F=>{const k=nr(h,4574975,.5,1);return k.position.set(F*.3,-.34,.26),k}),d=new Re,f=new Float32Array(1080);d.setAttribute("position",new gn(f,3).setUsage(mo));const v=new vl(d,new go({...Gn,color:10079999,opacity:.4}));v.frustumCulled=!1,i.add(v);const x=ut(0,0,-1),g=new Ve;i.add(g);const p=u_(g),S=p.clone();i.add(S);let m=0,_=0,y=null;const E=ut(),R=ut(),C=s_(i,ui,Vn("moon"));function M(F){const k=new Ve;if(F.id==="station"){const J=Rv();let rt;k.add(J),k.userData.tick=lt=>{J.visible=!t.userData.cabin,!J.visible&&!rt&&(rt=Uv(),k.add(rt)),rt&&(rt.visible=!J.visible),rt?.visible&&rt.userData.tick(lt)}}else F.id==="voyager"?k.add(Pv(Qn("record.jpg"))):F.id==="tri"?v_(k):F.id==="hole"?d_(k):F.id==="belt"?k.name="Main belt waypoint":F.section===4?m_(k,F):F.kind==="恒星"?f_(k,F):h_(k,F,e);F.section<3&&(k.userData.kmPerUnit=Ic(k)),F.obj=k,i.add(k)}const b=new Map;let T=!1;function D(F,k){let{d:J,r:rt,id:lt}=F;const zt=m>0&&(ao.includes(lt)||lt==="moon"||lt==="sun"),le=y?.target===F||!(m>.02&&!zt&&F.section<3)&&!(lt==="milky"&&at.sun.d<Pe*12)&&(zt||(rt/J>.0012||F.kind==="恒星"&&rt/J>14e-5)&&!(lt==="milky"&&J<rt*.06));if(F.section===4&&lt!=="hole"&&rt/J<.074||!le){F.obj&&(F.obj.visible=!1);return}F.obj||M(F);const Xt=F.obj;if(Xt.visible=!0,rt/J>.06&&Nh(Xt.userData.maps),Xt.userData.maps)for(const K of Xt.userData.maps)b.set(K,k);const ie=Math.min(1e3,(1250+14*Math.log1p(J))/Math.max(J,rt));Xt.position.copy(F.delta).multiplyScalar(ie);const q=F.section<3?js(F):1;if(Xt.scale.setScalar(ie*(lt==="station"||lt==="voyager"?.001:rt*q)),lt==="moon"&&Xt.scale.multiplyScalar(1+.7*_),zt){const K={sun:.21,jupiter:.16,saturn:.105,earth:.076,moon:.03,venus:.074,mercury:.047,mars:.059,neptune:.109,uranus:.111}[lt];Xt.scale.lerp(E.setScalar(K*g.scale.x),m),Xt.position.lerp(R.copy(F.delta).multiplyScalar(g.scale.x/cn),m),lt==="moon"&&(R.subVectors(F.p,at.earth.p),R.y=0,Xt.position.addScaledVector(R.normalize(),.177*g.scale.x*m))}if(y?.target===F&&y.disc){const K=y.disc,mt=pe.smoothstep(y.p,0,1),_t=Math.log(K.initial/J)/K.logDistance,At=Number.isFinite(_t)&&Math.abs(K.logDistance)>.2?pe.clamp(_t,0,1):mt;K.last=Math.max(K.last,.72*At+.28*mt),Xt.scale.setScalar(Xt.position.length()*K.start*Math.exp(K.logAngle*K.last))}Xt.userData.kmPerUnit&&(Xt.userData.kmPerUnit.value=J/Math.max(1e-9,Xt.position.length()),F.angularRadius=Xt.scale.x*(lt==="station"?rt*1e3:1)/Xt.position.length()),Xt.userData.quiet=T,Xt.userData.tick?.(k)}let z=0,W;function G(F,k,J){if(J&&(J.diagram=m,J.moonBoost=_,F.section<3&&(ao.includes(F.id)||F.id==="moon"||F.id==="sun")&&k!=="system")){const rt=le=>ut().subVectors(le.p,F.p).sub(J.end).length(),lt=F.obj?.visible&&F.angularRadius||js(F)*F.r/F.d,zt=js(F,rt)*F.r/J.end.length();J.disc={initial:F.d,start:lt,logAngle:Math.log(zt/lt),logDistance:Math.log(F.d/J.end.length()),last:0}}W&&(W.userData.focus=null),F.obj||M(F),W=F.obj,W.userData.focus={typhoon:[.903,.605],aurora:[.865,.879],storm:[.647,.373]}[k],Nh(F.obj.userData.maps)}function X(F,k,J){c.visible=!t.userData.hideBody&&!F.menu&&(F.active||!t.userData.suit),c.visible&&c.userData.pose(F.active?F.head:t.position,F.active?F.look:t.getWorldDirection(l),F.active?k:null,J,F.active?F.suitRotation:null)}return{draw:D,prepare:G,pose:X,update(F,k,J,rt,lt,zt,le,Xt=0,ie=null){if(y=ie,T=k.active&&k.source==="controller",X(k,J,lt),v.visible=zt>.012,v.visible){z=(z+rt*(.14+zt*1.46))%1,v.quaternion.setFromUnitVectors(x,le),v.material.opacity=zt*(k.active?.37:.68);for(let Rt=0;Rt<180;Rt++){const be=Rt*2.4,L=(Rt*.61803+z)%1,ge=1.4+Rt*.3781%1*4.5;for(let kt=0;kt<2;kt++){const It=Rt*6+kt*3;f[It]=Math.cos(be)*ge,f[It+1]=Math.sin(be)*ge,f[It+2]=L*19-15+kt*(.04+zt*1.85)}}d.attributes.position.needsUpdate=!0}for(const[Rt,be]of b)F-be>(e?4:12)&&(Rt.dispose(),b.delete(Rt));lo.value=F;const q=at.sun.d/cn;s(zt),r.visible=!0;const K=at.sun.d>Pe*9e4;if(r.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*pe.smoothstep(at.sun.d/Pe,1e3,38e3)),r.userData.far!==K){r.userData.far=K,r.children[0].visible=!K;for(const Rt of r.children.slice(1))Rt.isPoints?Rt.material.opacity=K?.32:1:Rt.visible=!K}m=pe.smoothstep(Math.abs(at.sun.delta.y)/cn,.32,2.9)*(1-pe.smoothstep(q,16,38));const mt=at.earth,_t=at.moon.orbit.offset;if(_=pe.smoothstep(mt.d,48e3,79e3)*(1-pe.smoothstep(mt.d,25e4,42e4))*pe.smoothstep(Math.abs(mt.delta.y),29e3,7e4),y){const Rt=pe.smoothstep(y.p,0,1);m=y.diagram*(1-Rt)+(y.detail==="system"?Rt:0),_=y.moonBoost*(1-Rt)+(y.detail==="earthMoon"?Rt:0)}if(S.visible=_>.01,S.visible){const Rt=(1250+14*Math.log1p(mt.d))/mt.d;S.position.copy(mt.delta),S.position.y+=_t.y,S.position.multiplyScalar(Rt),S.scale.setScalar(Math.hypot(_t.x,_t.z)*Rt)}C(m,Xt),g.visible=m>.01,g.visible&&(g.scale.setScalar(1260/Math.max(q,3)),p.position.subVectors(at.earth.p,at.sun.p).divideScalar(cn),p.position.y+=at.moon.orbit.offset.y/cn,p.scale.setScalar(.186),g.position.copy(at.sun.delta).multiplyScalar(g.scale.x/cn));const At=Math.min(1,t.aspect/1.26);h.position.set(-1.42*t.aspect,-.85+.026*Math.sin(F*1.4),-3.6),h.scale.setScalar(.39*At),h.rotation.set(-.35-lt*.44,.6,-.32+.045*Math.sin(F*.97)),h.visible=!k.active&&t.userData.suit&&!t.userData.cabin&&!lt,u.forEach(Rt=>{Rt.scale.set(.38,.52+lt*.82,1),Rt.material.opacity=.72+lt*.95})}}}const x_=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((i,t)=>(t?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(e=>i+"-"+e));function y_(){const i=new Ve,t=new si(1,10,8),e=new Qe({roughness:.68}),n=[0,1].map(()=>{const f=new Vi(t,e,32);return f.frustumCulled=!1,f.instanceMatrix.setUsage(mo),i.add(f),f}),r=new Yt,s=new Te,o=new U(0,1,0),a=new U,c=a.clone(),l=a.clone(),h=a.clone(),u=a.clone();function d(f,v,x,g){for(const S of n)S.visible=!1;for(const S of g||x){let E=function(R,C,M,b){s.scale.set(C,M,b),s.updateMatrix(),_.setMatrixAt(y,s.matrix),_.setColorAt(y++,r.setHex(R))};var p=E;const m=g?S.s:S;if(!g&&!m.hand)continue;const _=n[m.handedness==="left"?0:1];let y=0;if(m.hand){const R=b=>{const T=m.hand.get(b);return T&&f.getJointPose(T,v)?.transform.position},C=R("wrist"),M=R("middle-finger-phalanx-proximal");if(!C||!M)continue;h.copy(C),u.subVectors(M,h).normalize();for(const b of x_){a.copy(h);for(let T=0;T<b.length;T++){const D=R(b[T]);if(!D)break;c.copy(D);const z=T<2?.019:.0115;s.position.lerpVectors(a,c,.5),s.quaternion.setFromUnitVectors(o,l.subVectors(c,a).normalize()),E(T===b.length-1?6385798:14936559,z,a.distanceTo(c)*.5+.009,z),a.copy(c)}}}else{const R=m.gripSpace&&f.getPose(m.gripSpace,v)?.transform;if(!R)continue;s.position.copy(R.position),s.quaternion.copy(R.orientation),E(14476780,.05,.065,.052),u.set(0,.6,-.8).applyQuaternion(s.quaternion),h.copy(s.position).addScaledVector(u,-.053)}s.quaternion.setFromUnitVectors(o,u),s.position.copy(h).addScaledVector(u,-.065),E(15265268,.058,.105,.058),s.position.copy(h),E(3820381,.055,.026,.055),s.position.addScaledVector(u,-.024),E(13184033,.058,.015,.058),_.userData.wrist||(_.userData.wrist=new U),_.userData.wrist.copy(h),_.count=y,_.visible=!0,_.instanceMatrix.needsUpdate=_.instanceColor.needsUpdate=!0}}return{group:i,draw:d}}const ea=new U,ss=new U,xc=new Fn;function M_(i,t,e,n=0){if(xc.copy(i.quaternion).invert(),ss.subVectors(t,i.position).applyQuaternion(xc),ea.copy(e).applyQuaternion(xc),ea.z>=-.001||ss.z<=0)return 1/0;const r=-ss.z/ea.z;return ss.addScaledVector(ea,r),Math.abs(ss.x)<=i.scale.x/2+n&&Math.abs(ss.y)<=i.scale.y/2+n?r:1/0}function Dd(i){return i.targetRayMode==="tracked-pointer"&&!i.hand&&(i.gamepad||i.gripSpace)&&!i.profiles?.some(t=>t.includes("hand-select")||t.includes("hand-track"))}function S_(){const i=new Map;let t=null;function e(){i.clear(),t=null}function n(r,s,o,a,c=null,l=null){const h=[];for(const f of i.keys())a.includes(f)||i.delete(f);for(const f of a){if(!Dd(f))continue;const v=s.getPose(f.targetRaySpace,o)?.transform;if(!v){i.delete(f);continue}const x=f.gripSpace&&s.getPose(f.gripSpace,o)?.transform||v,{position:g,orientation:p}=x;let S=i.get(f);S||(S={p:g,q:p,last:-1/0},i.set(f,S));const m=Math.hypot(g.x-S.p.x,g.y-S.p.y,g.z-S.p.z),_=Math.abs(p.x*S.q.x+p.y*S.q.y+p.z*S.q.z+p.w*S.q.w),y=l&&g.y>l.y-.49&&Math.hypot(g.x-l.x,g.z-l.z)>.12,E=r-S.last<2800||f===t&&y,R=E?m>.008||_<.9998:m>.035||_<.996,C=f.gamepad?.buttons||[],M=f.gamepad?.axes||[],b=f===c||C.some(D=>D.pressed||D.value>.15),T=b||C.some(D=>D.touched)||M.some(D=>Math.abs(D)>.18);if((R||T)&&(S.last=r,S.p=g,S.q=p),E||R||T){const D=C[0]?.pressed||f===c?5:C[5]?.pressed?4:f===t?3:b?2:1;h.push({s:f,ray:v,buttons:C,axes:M,priority:D})}}let u=null;for(const f of h)(!u||f.priority>u.priority||f.priority===u.priority&&f.s===t)&&(u=f);const d=t!==(u?.s??null);return t=u?.s??null,{pointer:u,active:h,changed:d}}return{sample:n,reset:e}}const b_=1e3,E_=.73,T_=.075,w_=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],A_=i=>i&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&Number.isFinite(i.z);function R_(i,t,e){if(!t.hand||t.handedness!=="left"&&t.handedness!=="right")return null;let n;try{n=w_.map(C=>{const M=t.hand.get(C);return M?i.getJointPose?.(M,e)?.transform.position:null})}catch{return null}if(!n.every(A_))return null;const[r,s,o,a,c,l]=n,h=o.x-a.x,u=o.y-a.y,d=o.z-a.z,f=s.x-r.x,v=s.y-r.y,x=s.z-r.z,g=Math.hypot(h,u,d),p=Math.hypot(f,v,x);if(g<.025||g>.16||p<.025||p>.19)return null;const S=u*x-d*v,m=d*f-h*x,_=h*v-u*f,y=Math.hypot(S,m,_);if(y<g*p*.45)return null;const E=m/y*(t.handedness==="left"?-1:1),R=(C,M)=>{const b=C.x-M.x,T=C.y-M.y,D=C.z-M.z;return(b*f+T*v+D*x)/p>=p*.37};return{normalY:E,openFingers:R(c,s)&&R(l,o),point:{x:(r.x+s.x)/2,y:(r.y+s.y)/2,z:(r.z+s.z)/2}}}function C_(){let i=null,t=null,e=0,n=null;const r=()=>{i=null,t=null,n=null,e=0};function s(o,a,c,l,h){let u=null,d=null,f=!1;const v=h.position,x=h.matrix,g=-(x?.[8]??0),p=-(x?.[10]??1),S=Math.hypot(g,p);for(const _ of l){const y=R_(a,_,c);if(!y)continue;f=!0;const{point:E,normalY:R,openFingers:C}=y,M=E.x-v.x,b=E.z-v.z,T=E.y-v.y,D=S<.2||(M*g+b*p)/S>.1,z=C&&R>=E_&&T>=-.67&&T<=.24&&D&&Math.hypot(M,b)<1.05;_.handedness===n&&!z&&(n=null),!(_.handedness===n||!z)&&(!u||_===i)&&(u=_,d=E)}if(!u)return i=null,t=null,{tracked:f,progress:0,anchor:null,open:!1};(i!==u||!t||o<e||Math.hypot(d.x-t.x,d.y-t.y,d.z-t.z)>T_)&&(i=u,t=d,e=o);const m=Math.max(0,Math.min(1,(o-e)/b_));return m===1?(n=u.handedness,i=null,t=null,{tracked:f,progress:m,anchor:d,open:!0}):{tracked:f,progress:m,anchor:d,open:!1}}return{reset:r,sample:s}}function Fh(){let i=null,t=0,e=!1;return(n,r,s=!1)=>{(i!==n||r<t)&&(i=n,t=r,e=!1);const o=i==null?0:Math.min(1,(r-t)/1e3),a=i!=null&&!e&&(s||o===1);return a&&(e=!0),{progress:o,fire:a}}}function yc(i,t){return Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z)}function P_(i,t,e,n){const r=d=>{const f=t.hand.get(d);return f&&i.getJointPose(f,e)?.transform.position},s=r("thumb-tip"),o=r("index-finger-tip"),a=r("index-finger-metacarpal"),c=r("pinky-finger-metacarpal"),l=r("wrist"),h=r("middle-finger-phalanx-proximal"),u=l&&h?yc(l,h):a&&c?yc(a,c):0;return!!(s&&o&&u>.025&&yc(s,o)/u<(n?.46:.28))}const D_=/^zh/i.test(navigator.language),ai=i=>i.split("|")[D_?0:1]||i.split("|")[0],vr=Math.PI*2,Oh=i=>Math.abs(i)>.18?i:0;function L_(i,t,e,n,r){const[s,o,a]=r.colors,c=new i.Group,l=new i.PerspectiveCamera(60,1,.045,n.far);l.layers.mask=n.layers.mask,c.add(l),r.gloves&&c.add(r.gloves.group),c.renderOrder=1e4;const h=()=>new i.Vector3,u=h(),d=h(),f=h(),v=h(),x=h();let g;const p=new i.Quaternion,S=new i.Vector3(0,1,0),m=new i.Quaternion,_=h().set(1,0,0),y=C_(),E=Fh(),R=Fh(),C=new Map,M=S_();let b=null;const T={head:h(),look:h(),suitRotation:p,stickFlight:!1,orientation:new i.Quaternion,rayOrigin:h(),rayDirection:h(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,pitch:0,begin:To,draw:Br};T.openMenu=()=>{g&&yi(g)};let D,z=!1,W=0,G=!0,X=!1,F=!1,k=!1,J=!1,rt=0,lt=0,zt=-1,le=-1/0,Xt,ie,q,K=null,mt;const _t=document.createElement("button");_t.type="button",_t.className="pico-enter";const At=ai("进入全空间|Enter VR");_t.textContent=At,_t.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${o};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${a};background:${s};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`,_t.title=ai("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),_t.setAttribute("aria-label",At+" · "+_t.title),_t.onpointerdown=gt=>gt.stopPropagation(),_t.onclick=async gt=>{if(gt.stopPropagation(),z||D)return;z=!0,_t.textContent=ai("连接中…|Connecting…");let xt;try{if(xt=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:t.backend?.isWebGPUBackend?["webgpu"]:[]}),D=xt,D.supportedFrameRates?.includes(90)&&D.updateTargetFrameRate?.(90).catch(()=>{}),Xt=t.xr.enabled,ie=t.autoClear,D.addEventListener("end",L,{once:!0}),D.addEventListener("visibilitychange",be),D.addEventListener("selectstart",ge),t.xr.enabled=!0,t.xr.setReferenceSpaceType("local"),t.xr.setFramebufferScaleFactor(r.resolution??.72),await t.xr.setSession(D),t.xr.setFoveation?.(.65),D!==xt)return;q=t.xr.getReferenceSpace(),q.addEventListener?.("reset",be),G=!0,T.turn=T.pitch=0,W=0,e.add(c),T.active=!0,_t.style.display="none",r.enter?.()}catch(Lt){console.warn("PICO XR",Lt),xt&&await xt.end().catch(()=>{}),_t.style.display="block",_t.textContent=ai("重试全空间|Retry VR")}finally{z=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(gt=>{gt&&document.body.append(_t)}).catch(()=>{});function Rt(){C.clear(),T.x=T.y=T.drive=T.steer=T.thrust=0,T.action=T.pressed=T.grip=!1,F=!0,T.primaryHeld=X=J=k=!1,rt=lt=0,K=null,E(null,0),R(null,0),y.reset()}function be(){M.reset(),b=null,Rt(),G=!0,T.menu=!1,T.source="head",r.release?.()}function L(){D.removeEventListener("visibilitychange",be),D.removeEventListener("selectstart",ge),q?.removeEventListener?.("reset",be),q=D=null,T.active=!1,be(),c.removeFromParent(),t.xr.enabled=Xt,t.autoClear=ie,_t.textContent=At,_t.style.display="block",r.leave?.()}function ge(gt){const xt=gt.inputSource;if(!(!T.active||!q||D.visibilityState!=="visible")){if(Dd(xt)){b=xt;return}xt.hand||T.source==="controller"||(K=gt.frame.getPose(xt.targetRaySpace,q)?.transform,k=!0)}}function kt(gt,xt,Lt){const it=new i.Mesh(gt,new i.MeshBasicMaterial({color:xt,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:i.DoubleSide}));return it.frustumCulled=!1,it.renderOrder=1e4+Lt,c.add(it),it}function It(gt,xt,Lt,it,jt){const ye=document.createElement("canvas");ye.width=gt,ye.height=xt;const Mi=kt(new i.PlaneGeometry(Lt,it),16777215,jt),hn=new i.CanvasTexture(ye);return hn.colorSpace=i.SRGBColorSpace,hn.generateMipmaps=!1,hn.minFilter=i.LinearFilter,Mi.material.map=hn,{m:Mi,c:ye.getContext("2d"),map:hn}}function wt(gt,xt,Lt,it,jt){gt.add(xt),xt.position.set(Lt,it,jt)}const re=new i.Group,St=new i.Group;c.add(re,St),re.renderOrder=St.renderOrder=1e4;const $t=kt(new i.CylinderGeometry(.085,.097,.04,r.sides??8),s,1);$t.rotation.x=Math.PI/2,wt(re,$t,0,0,0);const Oe=kt(new i.TorusGeometry(.083,.004,6,48),o,2);wt(re,Oe,0,0,.024);const Ce=It(256,256,.145,.145,3);wt(re,Ce.m,0,0,.027);const P=!!r.atlas,w=P?912:640,B=P?560:0,j=1152+B,Q=j*1.08/1152,Y=w*1.08/1152,Pt=It(j,w,Q,Y,1);wt(St,Pt.m,0,0,0);const ot=It(192,192,.058,.058,9),Et=new i.Line(new i.BufferGeometry().setFromPoints([h(),h()]),new i.LineBasicMaterial({color:o,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));Et.frustumCulled=!1,Et.renderOrder=10008,c.add(Et);const Ct=h(),st=h();T.placeCursor=gt=>{if(ot.m.position.copy(Ct).addScaledVector(st,gt),ot.m.scale.setScalar(Math.max(.55,gt*.53)),Et.visible){const xt=Et.geometry.attributes.position;xt.setXYZ(0,...Ct),xt.setXYZ(1,...ot.m.position),xt.needsUpdate=!0}};const ft=It(192,192,.14,.14,10),Ft=It(192,192,.068,.068,8);re.visible=St.visible=ot.m.visible=ft.m.visible=Ft.m.visible=!1;function Dt(gt,xt){const Lt=gt.c;Lt.translate(xt/2,xt/2),Lt.scale(xt/100,xt/100),Lt.lineJoin=Lt.lineCap="round",Lt.lineWidth=4,Lt.strokeStyle=a,Lt.shadowColor=o,Lt.shadowBlur=14,Lt.stroke(new Path2D(r.icon)),gt.map.needsUpdate=!0}Dt(Ce,256),Dt(Ft,192);function dt(gt,xt){const Lt=Math.round(xt*60);if(gt.last===Lt)return;gt.last=Lt;const it=gt.c;it.clearRect(0,0,192,192),it.beginPath(),it.arc(96,96,76,0,vr),it.strokeStyle=s,it.lineWidth=18,it.stroke(),it.strokeStyle=a,it.lineWidth=5,it.stroke(),it.beginPath(),it.arc(96,96,76,-Math.PI/2,vr*xt-Math.PI/2),it.strokeStyle=o,it.lineWidth=14,it.stroke(),gt===ot&&(it.beginPath(),it.arc(96,96,14,0,vr),it.fillStyle=a,it.fill(),it.strokeStyle=s,it.lineWidth=5,it.stroke()),gt.map.needsUpdate=!0}const Kt=P?9:3,et=[...r.actions,...Array(Kt-3).fill(["",()=>{}]),["回正|Recenter",()=>{T.turn=T.pitch=0,G=!0,xi()}],["收起|Close",xi],["退出全空间|Exit VR",()=>D?.end()]].map(([gt,xt],Lt)=>({text:ai(gt),run:xt,x:B+36+Lt%3*364,y:P?[106,246,520,660][Math.floor(Lt/3)]:Lt<3?116:372,w:352,h:P?122:136}));let ct="",vt=!1,nt=!1,$=!1;const bt=B+212,qt=728,ve=B+176,ce=91;function qn(gt){const xt=r.page?.();if(xt)for(const[A,[I,V]]of xt.actions.entries())et[A].text=I,et[A].run=V;vt=!!xt?.chart,nt=xt?.slider!=null,Ft.m.visible=!vt;const Lt=String(xt?.chart?.image.naturalWidth)+gt+T.source+(xt?.object?.id??"")+(xt?.range??"")+(xt?.title??"")+(xt?.hint??"")+et.map(A=>A.text).join();if(ct===Lt)return;ct=Lt;const it=Pt.c;it.clearRect(0,0,j,w);function jt(A,I,V,H,O,Z,ht){it.beginPath(),it.roundRect(A,I,V,H,O),it.fillStyle=Z,it.fill(),it.lineWidth=4,it.strokeStyle=ht,it.stroke()}function ye(A,I,V,H,O,Z){it.fillStyle=O,it.font="600 "+H+"px system-ui,sans-serif",it.textAlign="center",it.textBaseline="middle",it.fillText(A,I,V,Z)}if(jt(6,6,j-12,w-12,r.sides===4?12:58,s,o),ye(xt?.title||ai(r.title),B+576,61,46,a,1e3),P){jt(28,28,525,w-56,34,"#102d40","#245062");const A=xt.object;ye(xt.article?"目标档案":"当前位置",290,87,32,o,438);const I=xt.color,V=it.createRadialGradient(256,173,7,293,224,109);V.addColorStop(0,"#ffffff"),V.addColorStop(.33,I),V.addColorStop(1,"#061522"),it.fillStyle=V,it.beginPath(),it.arc(290,219,90,0,vr),it.fill(),it.strokeStyle=o,it.lineWidth=3,it.beginPath(),it.ellipse(290,219,163,47,-.34,0,vr),it.stroke(),ye(A.name,290,366,55,a,468),ye(A.kind+"   ·   "+xt.range,290,429,32,o,466),it.textAlign="left",it.textBaseline="middle",it.fillStyle=a,it.font="34px system-ui,sans-serif";let H="",O=508;for(const Z of A.info)it.measureText(H+Z).width>446&&(it.fillText(H,70,O),H="",O+=49),H+=Z;it.fillText(H,70,O),ye(T.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   右捏推进",290,828,30,o,452)}if(xt?.chart){const{image:A,sites:I,point:V}=xt.chart;A.naturalWidth&&it.drawImage(A,ve,ce,800,400);for(const H of[...I,V])it.beginPath(),it.arc(ve+400+H.lon*800/360,ce+200-H.lat*400/180,H===V?15:6,0,vr),it.fillStyle=o,it.strokeStyle="#ffcc68",it.lineWidth=5,H===V?it.stroke():it.fill()}if(nt){for(const[I,V]of[[0,B+36],[2,B+980]])jt(V,106,136,122,28,I===gt?o:s,o),ye(et[I].text,V+68,167,55,I===gt?s:a,110);jt(bt,146,qt,9,5,"#244d61","#244d61");const A=xt.slider*qt;it.fillStyle=o,it.fillRect(bt,146,A,9),it.beginPath(),it.arc(bt+A,150,gt===1?21:16,0,vr),it.fill();for(const[I,V]of["0.01×","0.1×","1×","10×","100×"].entries())ye(V,bt+I*qt/4,205,27,a,105)}for(const[A,I]of et.entries()){if(nt&&A<3||vt&&A<6||!I.text)continue;jt(I.x,I.y,I.w,I.h,r.sides===4?8:36,A===gt?o:s,A===gt?a:o);const V=I.text.split(`
`);ye(V[0],I.x+I.w/2,I.y+I.h/2-(V[1]?21:0),41,A===gt?s:a,320),V[1]&&ye(V[1],I.x+I.w/2,I.y+I.h/2+25,28,A===gt?s:o,329)}const Mi={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[T.source];vt||ye(ai(Mi)+"  ·  "+ai(T.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),B+543,w/2,33,o,300),vt||ye(ai("移出 1 秒收起|Aim away 1 s to hide"),B+901,w/2,29,o,358);const hn=xt?.hint||ai(T.source==="controller"&&r.controllerHint||r.hint);if(xt?.article)ye("选择「飞往目标」启航   ·   从星图选择其他目的地",B+576,w-72,31,o,1030);else if(hn.length<=34)ye(hn,B+576,w-72,31,a,1050);else{const A=Math.ceil(hn.length/2);ye(hn.slice(0,A),B+576,w-92,29,a,1050),ye(hn.slice(A),B+576,w-52,29,a,1050)}Pt.map.needsUpdate=!0}const _n=new i.Quaternion,ur=h(),zn=h();function ys(gt,xt){if(_n.copy(gt.quaternion).invert(),ur.copy(xt.position).sub(gt.position).applyQuaternion(_n),zn.set(0,0,-1).applyQuaternion(xt.orientation).applyQuaternion(_n),zn.z>=-.001||ur.z<=0)return-2;if(f.copy(ur).addScaledVector(zn,-ur.z/zn.z),gt===re)return f.lengthSq()<.0225?6:-2;const Lt=(f.x/Q+.5)*j,it=(.5-f.y/Y)*w;return Lt<0||it<0||Lt>j||it>w?-2:nt&&($||it>=106&&it<=228)?(T.fraction=Math.max(0,Math.min(1,(Lt-bt)/qt)),$||Lt>=bt-32&&Lt<=bt+qt+32?1:Lt>=B+36&&Lt<=B+172?0:Lt>=B+980&&Lt<=B+1116?2:-1):vt&&it<512?(T.mapX=(Lt-ve)/800,T.mapY=(it-ce)/400,T.mapX>=0&&T.mapX<=1&&T.mapY>=0&&T.mapY<=1?0:-1):et.findIndex(jt=>jt.text&&Lt>=jt.x&&Lt<=jt.x+jt.w&&it>=jt.y&&it<=jt.y+jt.h)}function zr(gt,xt,Lt,it,jt){gt.quaternion.copy(xt.orientation),gt.position.set(Lt,it,jt).applyQuaternion(gt.quaternion).add(u)}function xi(){T.menu=!1,$=!1,F=!0,E(null,0),R(null,0),zt=-1}function yi(gt){xi(),T.menu=!0,r.menuOpen?.(),zr(St,gt,0,0,-1.25),r.release?.()}function To(gt,xt=t.xr.getFrame()){if(!T.active||!xt||!q)return!1;const Lt=xt.getViewerPose(q)?.transform;if(!Lt||D.visibilityState!=="visible")return be(),!1;u.copy(Lt.position),g=Lt,T.dt=W?Math.min(.05,Math.max(0,(gt-W)/1e3)):0,(gt-W>550||W>gt)&&(Rt(),r.release?.()),W=gt,G&&(v.copy(u),zr(re,Lt,.87,-.56,-1.26),re.quaternion.setFromUnitVectors(d.set(0,0,1),f.subVectors(u,re.position).normalize()),G=!1);const it=Array.from(D.inputSources),{pointer:jt,active:ye,changed:Mi}=M.sample(gt,xt,q,it,b,u);r.gloves?.draw(xt,q,it,jt?ye:null);const hn=!!jt&&b===jt.s;b=null,Mi&&(Rt(),F=!jt,r.release?.());let A={},I,V=!1,H=!1,O=!1,Z=!1,ht=!1,Tt=!1,yt=0,Bt=0,Gt=0,Ot=0;const Qt=T.menu?St:re;if(jt){Z=!!jt.buttons[0]?.pressed||hn,ht=!!jt.buttons[5]?.pressed;for(const{s:$e,buttons:Mn,axes:Ms}of ye)if(O||=!!Mn[4]?.pressed,Tt||=!!Mn[1]?.pressed,Ms.length>=2){const Pu=Oh(Ms[Ms.length-2]),Du=-Oh(Ms[Ms.length-1]);$e.handedness==="right"?(Gt=Pu,Ot=Du):(yt=Pu,Bt=Du)}}else for(const $e of it)if($e.hand){const Mn=P_(xt,$e,q,C.get($e));C.set($e,Mn),$e.handedness==="left"?H||=Mn:V||=Mn}else $e.targetRayMode==="gaze"&&(I=xt.getPose($e.targetRaySpace,q)?.transform);H||V?y.reset():jt||(A=y.sample(gt,xt,q,it,Lt));const ue=H||V||ht||Z||k,De=ue&&!X,we=(H||ht)&&!T.primaryHeld;T.primaryHeld=H||ht,X=ue,!ue&&!Tt&&!yt&&!Bt&&(F=!1);const me=O&&!J;J=O;const Nt=jt?.ray||K||I||Lt;T.source=jt?"controller":K?"select":I?"gaze":"head",ue||($=!1);const he=jt&&!T.menu?-2:ys(Qt,Nt),oe=he!==-2,en=(De||k)&&(!F||Mi&&!!jt);K=null,k=!1;const oi=E(!jt&&he>=0?T.source+he:null,gt,en);me?T.menu?xi():yi(Lt):T.menu?R(oe?null:"away",gt).fire?xi():$&&he===1?et[1].run():he>=0&&(jt?en:oi.fire)&&($=nt&&he===1&&ue,r.feedback?.(),le=gt,et[he].run(),he<Kt&&r.dismiss?.()&&xi(),F=!0):A.open?yi(Lt):oi.fire&&yi(Nt);const je=Qt===(T.menu?St:re)&&oe;if(zt=je?he:-1,re.visible=!T.menu&&!jt,St.visible=T.menu,Oe.scale.setScalar(1+.05*Math.sin(gt*.003)),Ce.m.position.z=.031+.006*Math.sin(gt*.003),Ft.m.visible=T.menu,T.menu&&(qn(zt),zr(Ft.m,Lt,0,0,-1.16),Ft.m.rotateZ(.14*Math.sin(gt*.004)),Ft.m.scale.setScalar(1+.1*Math.sin(gt*.005)+(gt-le<230?.2:0))),T.trackingLabel=!T.menu&&!oe&&!A.anchor&&!me,Et.visible=!!jt,Ct.copy(Nt.position),st.set(0,0,-1).applyQuaternion(Nt.orientation),ot.m.visible=je||T.menu||!!jt,ot.m.visible){const $e=je?f.applyQuaternion(Qt.quaternion).add(Qt.position).distanceTo(Nt.position):T.menu?1.24:3;T.placeCursor($e),ot.m.quaternion.copy(Lt.orientation),dt(ot,je?oi.progress:0)}ft.m.visible=!T.menu&&!!A.anchor,ft.m.visible&&(ft.m.position.copy(A.anchor),ft.m.position.y+=.055,ft.m.quaternion.copy(Lt.orientation),dt(ft,A.progress));const xn=!T.menu&&!F&&!oe&&!A.anchor&&!me,Ae=$e=>Math.sign($e)*Math.pow(Math.max(0,(Math.abs($e)-.18)/.82),1.45),fn=1-Math.exp(-T.dt*14);rt=xn&&jt?rt+(Ae(Gt)-rt)*fn:0,lt=xn&&jt?lt+(Ae(Ot)-lt)*fn:0,T.turn-=rt*T.dt*1.25,T.pitch=i.MathUtils.clamp(T.pitch+lt*T.dt*.91,-1.48,1.48),n.getWorldDirection(x);const yn=Math.atan2(-x.x,-x.z)+T.turn;p.setFromAxisAngle(S,yn).multiply(m.setFromAxisAngle(_,T.pitch)),c.quaternion.copy(p),c.position.copy(n.position).sub(f.copy(v).applyQuaternion(p)),T.orientation.copy(Lt.orientation).premultiply(p),T.head.copy(u).applyQuaternion(p).add(c.position),T.look.set(0,0,-1).applyQuaternion(T.orientation),T.rayOrigin.copy(Ct).applyQuaternion(p).add(c.position),T.rayDirection.copy(st).applyQuaternion(p),d.copy(st),T.aim=Math.atan2(d.x,-d.z)-T.turn,T.aim=Math.atan2(Math.sin(T.aim),Math.cos(T.aim)),T.elevation=d.y,T.action=xn&&(H||ht||T.source==="select"),T.pressed=!Z&&xn&&(we||T.source==="select"),T.grip=xn&&Tt,T.stickFlight=xn&&!!jt&&!Z,T.steer=xn&&!Z?yt:0,T.thrust=xn?Z?1:V?.65:Bt:0;const Ke=Math.cos(T.aim),tn=Math.sin(T.aim);return T.x=T.steer*Ke+T.thrust*tn,T.y=T.thrust*Ke-T.steer*tn,T.drive=T.steer||(T.thrust?Math.sign(T.aim)*Math.min(1,Math.max(0,Math.abs(T.aim)-.09)*1.6):0),mt=t.getRenderTarget(),t.xr.enabled=!1,r.input?.(T),!0}function Br(){if(!T.active)return;if(c.updateMatrixWorld(!0),t.getRenderTarget()!==mt&&t.setRenderTarget(mt),t.xr.enabled=!0,t.autoClear=!0,!t.reversedDepthBuffer||!t.backend?.isWebGLBackend){t.render(e,l);return}const gt=t.xr,xt=gt.cameraAutoUpdate;gt.updateCamera(l);for(const Lt of gt.getCamera().cameras){const{near:it,far:jt,projectionMatrix:ye}=Lt;ye.elements[10]=it/(jt-it),ye.elements[14]=it*jt/(jt-it),Lt.projectionMatrixInverse.copy(ye).invert()}gt.cameraAutoUpdate=!1;try{t.render(e,l)}finally{gt.cameraAutoUpdate=xt}}return T}const tt=i=>document.getElementById(i),Vt=new Yv,Cl=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),Ni=new md({logarithmicDepthBuffer:!0,antialias:!Cl,powerPreference:"high-performance",alpha:!1});document.body.prepend(Ni.domElement);const co=Ni.domElement,pi=new Xf,se=new Dn(60,1,.036,6e3);se.rotation.order="YXZ";se.userData.suit=!0;let la=Math.min(devicePixelRatio,Cl?1:1.6);function Pl(){Ni.xr.isPresenting||(Ni.setPixelRatio(la),Ni.setSize(innerWidth,innerHeight),se.aspect=innerWidth/innerHeight,se.fov=se.aspect<1?82:60,se.updateProjectionMatrix())}Pl();window.addEventListener("resize",Pl);const gs=new Ve;pi.add(gs);const ca=__(gs,se,Cl,pi);pi.background=gs.background;let ae=null;const U_=Wv(pi);let Cr=!0,wr=null,Dl=!1,fi,nl=!1,ee=at.station,os=0;const I_={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},Ll=i=>I_[i.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][i.section],Zi=new Set;function vs(){Zi.clear(),wr=null,Dl=!1}window.addEventListener("blur",vs);document.addEventListener("visibilitychange",vs);function Pr(i){const t=tt("power");t.value=String(i),t.style.setProperty("--level",(3+Number(t.value))/7*100+"%"),Vt.throttle=10**t.value,Vt.locate(),tt("factor").textContent="×"+Number(Vt.throttle.toPrecision(2))}tt("less").onclick=()=>Pr(Number(tt("power").value)-.5);tt("more").onclick=()=>Pr(Number(tt("power").value)+.5);tt("power").oninput=i=>Pr(i.target.value);co.onwheel=i=>Pr(Number(tt("power").value)-Math.sign(i.deltaY)*.18);co.onpointerdown=i=>{if(!tt("panel").hidden){vi();return}wr=[i.clientX,i.clientY],co.setPointerCapture(i.pointerId)};co.onpointermove=i=>{wr&&(se.rotation.y-=(i.clientX-wr[0])*.004,se.rotation.x=pe.clamp(se.rotation.x-(i.clientY-wr[1])*.004,-1.57079,1.57079),wr=[i.clientX,i.clientY])};co.onlostpointercapture=()=>wr=null;tt("fly").onpointerdown=i=>{Dl=!0,i.currentTarget.setPointerCapture(i.pointerId)};tt("fly").onlostpointercapture=()=>Dl=!1;window.onkeydown=i=>{if(i.code==="Escape"){vi(),Oi();return}i.target.id==="orbitRate"||i.repeat||(i.code==="KeyM"&&(tt("panel").hidden?bo():vi()),i.code==="KeyH"&&(tt("hud").hidden=!tt("hud").hidden),i.code==="KeyF"&&(nl=!nl,kd()),i.code==="KeyV"&&Ld(),i.code==="Space"&&(Oi(),i.preventDefault()),i.code==="Home"&&zi(at.station),tt("panel").hidden&&Zi.add(i.code))};window.onkeyup=i=>Zi.delete(i.code);const bu=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+i+"</svg>",Eu={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function xs(i,t,e,n=!1){const r=document.createElement("button");r.id=i,r.title=t,r.setAttribute("aria-label",t),r.innerHTML=bu(Eu[i]),r.onclick=e,r.classList.toggle("active",n),tt("tools").append(r)}function Ld(){se.userData.suit=!se.userData.suit,tt("suit").classList.toggle("active",se.userData.suit)}function Ud(){Cr=!Cr,tt("labels").classList.toggle("active",Cr)}xs("labels","天体标注",Ud,!0);xs("suit","切换第一 / 第三人称 (V)",Ld,!0);xs("sound","背景音乐与音效",Id,!0);xs("settings","飞行设置",()=>{cr(`<small>SIMULATION</small><h2>飞行设置</h2>
    <div class="rateHead"><h3>自转与公转</h3><output id="rateValue" for="orbitRate"></output></div>
    <div class="rateRow"><button id="slower" aria-label="降低倍率">−</button>
    <div><input type="range" id="orbitRate" aria-label="自转与公转倍率" min="0" max="1" step="any">
    <div class="rateScale"><span>0.01×</span><span>1×</span><span>100×</span></div></div>
    <button id="faster" aria-label="提高倍率">+</button></div>
    <div class="quick"><button data-rate="0" id="freeze"></button><button id="normalRate">恢复 1×</button></div>
    <p>自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。</p>
    <button class="secondary" id="body">切换第一人称身体显隐</button>`);const i=tt("orbitRate");function t(){i.value=bn.fraction,i.style.setProperty("--level",i.value*100+"%"),tt("rateValue").value=(Tn.rate?"":"已暂停 · ")+bn.label,i.setAttribute("aria-valuetext",tt("rateValue").value),tt("freeze").textContent=Tn.rate?"暂停运转":"继续运转"}i.oninput=()=>{bn.set(+i.value),t()},tt("freeze").onclick=()=>{bn.pause(),t()},tt("normalRate").onclick=()=>{bn.set(.5),t()},tt("slower").onclick=()=>{bn.nudge(-1),t()},tt("faster").onclick=()=>{bn.nudge(1),t()},t(),tt("body").onclick=()=>{se.userData.hideBody=!se.userData.hideBody,vi()}});xs("help","操作指南",O_);xs("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Il("当前浏览器不支持全屏")));tt("atlas").innerHTML=bu(Eu.map)+"星图导航";tt("atlas").onclick=bo;tt("here").onclick=()=>ae?cr("<small>"+ae.site.coords+"</small><h2>"+ae.site.name+"</h2><p>"+ae.site.info+"</p>"+Tu(fo(ee))):wu(ee);tt("stop").onclick=Oi;tt("close").onclick=vi;let Wn,Ar=!0;function Ul(){!Ar||!window.AudioContext||(Wn||(Wn=Wd()),Wn.enable(!0))}function Id(){Ar=!Ar,Ar?Ul():Wn?.enable(!1),tt("sound").classList.toggle("active",Ar)}window.addEventListener("pointerdown",i=>{i.target.closest("#sound")||Ul()},{capture:!0,once:!0});window.addEventListener("keydown",Ul,{once:!0});document.addEventListener("visibilitychange",()=>Wn?.enable(!document.hidden&&Ar));document.addEventListener("click",i=>{i.target.closest("button")&&Wn?.cue("click")});function cr(i){vs(),tt("panel").hidden=!1,tt("content").innerHTML=i,tt("panel").scrollTop=0;for(const t of document.querySelectorAll("[data-stop]"))t.onclick=()=>il(t.dataset.stop)}function vi(){tt("panel").hidden=!0}function il(i){if(i==="landing")return F_();if(i==="reset"){vi(),ae.reset(),se.rotation.set(0,0,0),Ut.turn=Ut.pitch=0;return}const[,t,e]=lr[i];zi(at[t],e?i:!1)}function Tu(i){return'<div class="quick">'+i.map(t=>'<button data-stop="'+t+'">'+lr[t][0]+"</button>").join("")+"</div>"}let hi=Tl(14,36);const Mc=new Image;function N_(){return Mc.src||(Mc.src="./maps/2k_moon.jpg"),{image:Mc,point:hi,sites:er}}function Nd(){hi=Tl(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}function F_(){cr('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p><div class="lunarMap">'+er.map((e,n)=>'<button data-pin="'+n+'" aria-label="'+e.name+'" style="left:'+(50+e.lon/3.6)+"%;top:"+(50-e.lat/1.8)+'%"></button>').join("")+'</div><div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3><h3>'+(ae?"月面路标 · 按方位飞往任务现场":"历史任务 · 模拟重建")+"</h3>"+er.map((e,n)=>'<button class="mission" data-site="'+e.id+'"><b>'+e.name+"</b>　"+e.kind+"<small>"+(ae?yd(ae.location,e).text:e.year+"　 ·　 "+e.coords)+"</small></button>").join("")),document.querySelector(".back").onclick=bo;const i=document.querySelector(".lunarMap");function t(){i.style.setProperty("--u",50+hi.lon/3.6+"%"),i.style.setProperty("--v",50-hi.lat/1.8+"%"),tt("coordinates").textContent="选址　"+hi.coords}t(),i.onclick=e=>{if(e.target!==i)return;const n=i.getBoundingClientRect();hi=Tl(90-180*(e.clientY-n.top)/n.height,360*(e.clientX-n.left)/n.width-180),t()},tt("randomPoint").onclick=()=>{Nd(),t()},tt("choosePoint").onclick=()=>Ks(hi),er.forEach((e,n)=>{document.querySelector('[data-pin="'+n+'"]').onclick=()=>Ks(e),document.querySelector('[data-site="'+e.id+'"]').onclick=()=>Ks(e)})}function Ks(i){zi(at.moon,i.custom?i:i.id)}function Fd(){ae&&(ae.dispose(),ae=null,gs.visible=!0,pi.background=gs.background,ho="")}function bo(){let i='<small>STAR ATLAS</small><h2>星图导航</h2><button class="secondary" id="guidebook">星际漫游 · 行程目录</button>'+Tu(["landing","cabin","system","earthMoon","rings","lab","arm","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[t,e]of tl.entries()){i+="<h3>"+e+"</h3>";for(const n of Ge.filter(r=>r.section===t))i+='<button class="row" data-id="'+n.id+'"><i class="orb" style="--dot:'+Ll(n)+'"></i>'+n.name+"<span>"+Hn(n.d)+"</span> ›</button>"}cr(i),tt("guidebook").onclick=Au;for(const t of document.querySelectorAll(".row"))t.onclick=()=>wu(at[t.dataset.id])}function wu(i){cr('<button class="back">‹ 星图导航</button><small>'+i.kind+"</small><h2>"+i.name+"</h2><p>"+i.info+"</p>"+Tu(fo(i))+"<h3>距目标中心</h3>"+Hn(i.d)+(Tr(i)?"<h3>参考半径</h3>"+Hn(i.r):"")+'<button id="go" class="primary">'+bu(Eu.map)+"飞往"+i.name+'</button><button id="look" class="secondary">对准目标</button>'),document.querySelector(".back").onclick=bo,tt("go").onclick=()=>zi(i),tt("look").onclick=()=>{Oi(),Fd(),vi(),fi=i,se.lookAt(i.delta),Cr=!0,tt("labels").classList.add("active")}}function O_(){cr(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发，全空间可从控制面板开始。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>右手捏合沿视线飞，左手捏合选取标注。翻掌或注视右下角徽记一秒打开导航。左摇杆沿身体方向移动，右摇杆带动整套航天服转向与俯仰。可以单独转头观察。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),tt("home").onclick=()=>zi(at.station)}let zh;function Il(i){tt("message").textContent=i,tt("message").hidden=!1,clearTimeout(zh),zh=setTimeout(()=>tt("message").hidden=!0,4e3)}let ze=-1,ii=!1,uo=0,In=0,_r=0;try{In=Number(localStorage.getItem("starflight.stop"))||0}catch{}(!Number.isInteger(In)||!ni[In])&&(In=0);function Bh(i){In=i;try{localStorage.setItem("starflight.stop",String(i))}catch{}}function $s(i){vi(),ze=i-1,Eo()}function Au(){cr('<small>STARFLIGHT   /   21 STOPS</small><h2>星际漫游</h2><button class="primary" id="resumeTour">继续第 '+(In+1)+" 站 · "+ps[In][0]+"</button>"+ps.map(([i],t)=>'<button class="row" data-leg="'+t+'">'+String(t+1).padStart(2,"0")+"　"+i+"<span>›</span></button>").join("")),tt("resumeTour").onclick=()=>$s(In);for(const i of document.querySelectorAll("[data-leg]"))i.onclick=()=>$s(+i.dataset.leg)}function Od(){ze=-1,ii=!1,uo=0,tt("journey").hidden=!0,tt("tour").hidden=!1}function Ru(){ii=!ii,tt("pause").textContent=ii?"继续":"暂停"}function Eo(){if(ze+1===ni.length){Bh(0),Oi();return}ii&&Ru();const[i,t,e]=ni[++ze];Bh(ze);const n=at[i];tt("journey").hidden=!1,tt("tour").hidden=!0,tt("stage").textContent=ze+1+" / "+ni.length+"　"+(lr[e]?.[0]||(e===!0?"旅行者金唱片":n.name)),tt("caption").textContent=ps[ze][1],tt("skip").textContent=ze===ni.length-1?"完成":"下一站",tt("pause").textContent="暂停",uo=0,ze===0&&ee===n&&n.d<.08&&!Vt.route&&!Vt.cabin?(tt("special").replaceChildren(),ho="",fi=n,uo=6,tt("caption").textContent=t):zi(n,e,!0)}tt("tour").onclick=()=>In?Au():Eo();tt("legs").onclick=Au;tt("pause").onclick=Ru;tt("leaveTour").onclick=Oi;tt("skip").onclick=Eo;function Oi(){Od(),Vt.route=null,Vt.speed=0,tt("path").hidden=!0}function zi(i,t=!1,e=!1){e||Od(),Fd(),vi(),vs(),fi=i,Wn?.cue("launch"),Vt.goto(i,t);const n=Vt.route;Ut.active&&(e||t==="disk"||i.id==="hole")&&(se.rotation.y+=Ut.turn,Ut.turn=0,n.yaw=Math.atan2(n.end.x,n.end.z),n.pitchDelta=-Math.asin(n.end.y/n.end.length())-Ut.pitch),n.startYaw=se.rotation.y;const r=t?.custom?t:er.find(s=>s.id===t);ca.prepare(i,t,Vt.route),r&&(i.obj.userData.focus=[.5+r.lon/360,.5+r.lat/180]),tt("path").hidden=e,tt("target").textContent="飞往 "+(r?.name||i.name),tt("special").replaceChildren(),ho=""}function Oc(i){if(i.id==="tri"){const t=i.obj.userData;t.start=t.start==null?os:null,Il(t.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(i.id==="voyager"){if(Ut.active){zi(i,!0);return}cr('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),tt("zoom").onclick=()=>zi(i,!0),tt("ping").onclick=()=>Bd(tt("answer"))}}let zd="";function Bd(i){const t=n=>{zd=n,i?i.textContent=n:Il(n)};t("上行信号已发送 · 等待模拟回波…");const e=Hn(at.voyager.d);Wn?.cue("ping"),setTimeout(()=>t("收到模拟遥测 · 日心速度 17 km/s · 相距 "+e),1450)}let zc="",ho="";function kd(){const i=ee,t=ae?.site;if(t?(tt("region").textContent=t.custom?"月球  /  自由探索":t.year+"  /  "+t.kind+" · 任务重建",tt("place").textContent=t.name,tt("meta").textContent=t.coords+" · 高度 "+ae.altitude.toFixed(1)+" m"+(nl?" · "+zc:"")):(tt("region").textContent=tl[i.section]+"  /  "+i.kind,tt("place").textContent=Vt.cabin?"天和核心舱":i.name,tt("meta").textContent=(i.id==="station"?"轨道高度 "+Hn(at.earth.d-at.earth.r):Tr(i)?"距表面 "+Hn(Math.max(0,i.d-i.r)):"距中心 "+Hn(i.d))+(nl?" · "+zc:"")),!Vt.route){const e=ze<0&&!Vt.speed?t?.id||(Vt.cabin?"home":i.id):"";if(ho!==e){if(ho=e,tt("special").replaceChildren(),e)for(const n of fo(i)){const r=document.createElement("button");r.textContent=t&&n==="landing"?"月面路标":lr[n][0],r.onclick=()=>il(n),tt("special").append(r)}if(e==="voyager"||e==="tri"){const n=document.createElement("button");if(n.textContent=e==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信",n.onclick=()=>Oc(i),tt("special").append(n),e==="tri"){const r=document.createElement("button");r.textContent="从轨道看",r.onclick=()=>il("outside"),tt("special").append(r)}}}}}let on="main",Cu=0,Bc=!1,Ri=null,Sc=0,xr=0;const Ki=i=>()=>{on=i},kh=i=>()=>{Cu=Ge.indexOf(i),on="info"},Pn=i=>()=>{Bc=!0,i()},Ze=i=>i==="landing"?["月面着陆",Ki("landing")]:[lr[i][0],Pn(()=>il(i))],fo=i=>({station:[Vt.cabin?"home":"cabin"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:ae?["landing","reset","orbit"]:["landing","moon","earthMoon"],hole:["photon","disk","core"],tris:["lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"]})[i.id]||[];function z_(){const i=Ge[Cu],t=d=>Array.from({length:9},(f,v)=>d[v]||["",()=>{}]),e=["主菜单",Ki("main")],n=["星图导航",Ki("groups")],r=["操作帮助",Ki("help")],s=["飞行设置",Ki("settings")],o=ae?Ze("orbit"):["本站介绍",kh(ee)],a=ee.id==="tri"?[["展开 / 收回",Pn(()=>Oc(ee))],Ze("outside")]:ee.id==="voyager"?[["近看唱片",Pn(()=>Oc(ee))],["模拟通信",()=>Bd()]]:fo(ee).map(Ze),c=Ut.source==="controller",l=c?"左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看":"翻掌一秒开星图 · 右捏飞行 · 左捏选取 · 注视按钮一秒确认",h=(d,f,v,x=!1)=>{const g=x?i:ae?.site||ee;return{title:d,hint:f,actions:t(v),article:x,object:g,color:Ll(g.coords?at.moon:g),range:g.coords||Hn(g.d)}},u=["自动漫游",()=>{_r=Math.floor(In/5),on="journey"}];if(on==="journey"){const d=_r*5,v=ps.slice(d,d+5).map(([x],g)=>[d+g+1+" · "+x,Pn(()=>$s(d+g))]);for(;v.length<5;)v.push(["",()=>{}]);return h("星际漫游  /  行程目录   "+(_r+1)+" / 5","任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。",[[In?"继续第 "+(In+1)+" 站":"从天宫出发",Pn(()=>$s(In))],...v,["上一页",()=>_r=(_r+4)%5],e,["下一页",()=>_r=(_r+1)%5]])}if(on==="chart"){const d=N_();return{...h("自由选址  /  "+hi.coords,"先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。",[["选址",()=>{hi=Tl(90-Ut.mapY*180,Ut.mapX*360-180)}],null,null,null,null,null,["在此着陆",Pn(()=>Ks(hi))],["随机选址",Nd],["月面路标",Ki("landing")]]),chart:d}}if(on==="landing")return h(ae?"月面路标  /  从当前位置出发":"月面着陆  /  8 处任务现场","选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。",[...er.map(d=>[d.name+(ae?`
`+yd(ae.location,d).text:""),Pn(()=>Ks(d))]),["自由选址",Ki("chart")]]);if(on==="groups")return h("星图导航   /   "+Ge.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...tl.map((d,f)=>[d,()=>{Sc=f,xr=0,on="catalog"}]),Ze("system"),Ze("galaxy"),Ze("core"),e]);if(on==="catalog"){const d=Ge.filter(f=>f.section===Sc);return h(tl[Sc]+"  /  "+(1+xr/6)+" · "+Math.ceil(d.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...t(d.slice(xr,xr+6).map(f=>[f.name,kh(f)])).slice(0,6),n,d.length>6?[xr?"上一页":"下一页",()=>{xr=xr?0:6}]:r,e])}return on==="info"?h(i.name+"  /  "+i.kind+"  ·  "+Hn(i.d),i.info,[["飞往目标",Pn(()=>zi(i))],n,e,...i===ee?a:fo(i).map(Ze)],!0):on==="settings"?{...h("自转与公转   "+(Tn.rate?"":"暂停 · ")+bn.label,"按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。",[["−",()=>bn.nudge(-1)],["滑杆",()=>bn.set(Ut.fraction)],["+",()=>bn.nudge(1)],[Tn.rate?"暂停运转":"继续运转",()=>bn.pause()],["恢复 1×",()=>bn.set(.5)],e,["推力 ÷ 10",()=>Pr(Number(tt("power").value)-1)],["背包 ×"+Number(Vt.throttle.toPrecision(2))+`
重置为 1×`,()=>Pr(0)],["推力 × 10",()=>Pr(Number(tt("power").value)+1)]]),slider:bn.fraction}:on==="help"?h("操作帮助  /  "+(c?"手柄":"手势"),l+"。从星图选地点看介绍，抵达后再开面板进入近景。",[n,o,s,[se.userData.hideBody?"显示身体":"隐藏身体",()=>se.userData.hideBody=!se.userData.hideBody],[Cr?"关闭标注":"开启标注",Ud],e,[Ar?"关闭声音":"开启声音",Id],Ze("rings"),Ze("lab")]):ze>=0?h("自动漫游  "+(ze+1)+" / "+ni.length,ni[ze][1],[[ii?"继续":"暂停",Pn(Ru)],[ze===ni.length-1?"完成":"下一站",Pn(Eo)],["自由飞行",Pn(Oi)],["行程目录",u[1]],["重游本站",Pn(()=>$s(ze))],s,n,o,r]):ae?h("月面漫游  /  "+ae.site.kind+" · "+(ae.site.year||"自由探索"),"指向目的地推进，向上抬升，向下接近月面。"+l,[n,["月面路标",Ki("landing")],Ze("orbit"),Ze("reset"),r,s,u,Ze("cabin"),Ze("system")]):h("星图导航  /  "+(Vt.cabin?"天和核心舱":ee.name),ee.id==="voyager"&&zd||l,[n,o,r,a[0]||Ze("system"),a[1]||Ze("galaxy"),ee.id==="milky"?Ze("arm"):ee.id==="moon"?Ze("earthMoon"):Ze("landing"),Vt.route?["停止航行",Pn(Oi)]:u,s,[se.userData.hideBody?"显示身体":"隐藏身体",()=>se.userData.hideBody=!se.userData.hideBody]])}const ua=y_(),Ut=L_(Ev,Ni,pi,se,{title:"星海漫游",atlas:!0,gloves:ua,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"右捏飞行 · 左捏选取",actions:[["星图",bo],["速度",()=>{}],["互动",()=>{}]],page:z_,feedback:()=>Wn?.cue("click"),menuOpen:()=>{on="main"},dismiss:()=>{const i=Bc;return Bc=!1,i},enter:()=>{Ul(),vi(),vs(),on="main",se.rotation.set(0,0,0),tt("hud").hidden=!0},leave:()=>{tt("hud").hidden=!1,Pl()},release:vs,resolution:.81}),Vd=[];for(let i=-12;i<=12;i++){const t=document.createElement("i");i%3===0&&(t.className="major"),tt("ticks").append(t),Vd.push(t)}for(const i of Ge){const t=document.createElement("button");t.style.setProperty("--dot",Ll(i)),t.innerHTML="<i></i>"+i.name+"<small></small>",t.onclick=()=>wu(i),t.hidden=!0,i.tag=t,tt("markers").append(t)}function B_(i){const t=vn(512,104,n=>{n.fillStyle="#05121ecc",n.beginPath(),n.roundRect(0,0,512,104,32),n.fill(),n.fillStyle=Ll(i),n.beginPath(),n.arc(47,52,12,0,Math.PI*2),n.fill(),n.fillStyle="white",n.font="600 57px system-ui",n.textBaseline="middle",n.fillText(i.name,84,52,411)}),e=new Fe(new un(1,1),new Ie({map:t,transparent:!0,depthTest:!1,depthWrite:!1}));e.scale.set(.68,.14,1),e.renderOrder=8e3,pi.add(e),i.sprite=e}const Ns=ut(),Cn=ut(),yr=[],Vh=new Fn;function Hh(){const i=Ri;yr.length=0,Ri=null;let t=1/0,e=1/0;for(const r of Ge)r.wasShown=r.show,r.show=!1;const n=Ut.active&&Ut.source==="controller";if(!ae&&n&&Ut.trackingLabel&&!Vt.cabin){for(const r of Ge){if(!r.obj?.visible||r.id==="milky"&&at.sun.d<Pe*18e3)continue;Cn.subVectors(r.obj.position,Ut.rayOrigin);const s=r.obj.scale.x*(r.id==="station"||r.id==="voyager"?r.r*1e3:1),o=Cn.dot(Ut.rayDirection),a=Cn.lengthSq()-o*o;if(o<=0||a>s*s)continue;const c=o-Math.sqrt(s*s-a),l=c*r.d/r.obj.position.length();c>0&&l<e&&(Ri=r,t=c,e=l)}Ri&&(t=Math.min(3,t))}if(ze<0&&!ae&&!n&&Cr&&!Vt.cabin&&!Vt.speed&&!Vt.route&&at.voyager.d>.0025){const r=at.sun.d>Pe*14e3,s=r?[fi,ee,at.hole,...Ge]:[fi,ee,at.moon,at.sun,at.earth,...Ge];Vh.copy(se.quaternion).invert();for(const o of s)if(!(!o||o.show||!o.d||yr.length>=3)&&!(r&&o.id==="sun")&&!(o===ee&&o.d/o.r<1.45)&&!(ee===at.station&&o!==ee&&o.r/o.d<.04)&&!((ee.id==="tri"||ee.id==="voyager")&&o!==ee)&&!(o===ee&&ee.id==="tri")&&!(Math.abs(at.sun.delta.y)>14e5&&at.sun.d<8e7&&o!==at.sun)&&!(o!==ee&&o!==fi&&(r&&o.section<4&&o.id!=="sun"||o.id==="milky"&&o.d<o.r*.7||o.d>Pe*1e3&&ee.section<4&&!r||o.section===3&&o.id!=="voyager"&&at.sun.d<aa*60||o.section===2&&o.kind==="卫星"&&o.d>aa*.3||o.d>aa*6&&o.r/o.d<1e-6&&ee.section<3&&o.id!=="voyager"||o.id==="station"&&o.d>1e4))&&(Cn.copy(o.delta).normalize(),!Ge.some(a=>a!==o&&Tr(a)&&a.obj?.visible&&a.d<o.d&&a.delta.dot(Cn)>a.d*Math.sqrt(Math.max(0,1-(a.angularRadius??a.r/a.d)**2)))))if(Ut.active){if(o!==fi&&o!==ee&&Cn.dot(Ut.look)<.98||(o===ee&&(Cn.y+=.37),Cn.normalize(),Ut.menu||Cn.dot(Ut.look)<(o.wasShown?.28:.37))||yr.some(l=>l.dot(Cn)>(o.wasShown?.976:.97)))continue;o.sprite||B_(o);const a=o.sprite;a.position.copy(Cn).multiplyScalar(3).add(Ut.head),a.lookAt(Ut.head);const c=M_(a,Ut.rayOrigin,Ut.rayDirection,o===i?.009:0);Ut.trackingLabel&&c<t&&(Ri=o,t=c),o.show=!0,yr.push(Cn.clone())}else{if(Ns.copy(Cn).applyQuaternion(Vh),Ns.z>=0)continue;Ns.applyMatrix4(se.projectionMatrix);let a=innerWidth*(.5+Ns.x*.5)+21,c=innerHeight*(.5-Ns.y*.5)-48;(o===ee||o.d<o.r*5)&&(a+=Math.min(106,innerWidth*.095),c-=Math.min(innerHeight*.185,innerHeight*o.r/o.d*.45));const l=innerWidth<690?113:184;if(a<26||c<88||a>innerWidth-40||c>innerHeight-(innerWidth<690?219:165)||(a=Math.min(a,innerWidth-l),yr.some(d=>Math.abs(d.x-a)<202&&Math.abs(d.y-c)<55))||yr.length>=(innerWidth<690?3:6))continue;yr.push({x:a,y:c}),o.show=!0,o.tag.style.transform="translate("+a.toFixed(1)+"px,"+c.toFixed(1)+"px)";const h=o.tag.lastChild,u=Hn(o.d);h.textContent!==u&&(h.textContent=u)}}Ri&&Ut.placeCursor(t);for(const r of Ge)r.sprite&&(r.sprite.visible=Ut.active&&r.show,r.sprite.material.color.setHex(r===Ri?8781789:16777215)),Ut.active||(r.tag.hidden=!r.show)}let Gh=0,Wh=0,Xh=0,bc=0,na=0,Ec=0;const k_=ut(0,1,0),ji=ut();function Hd(){const i=Vt.speed;tt("speed").textContent=Sd(ii?0:i);const t=fi||ee,{angle:e,behind:n,aligned:r}=bd(t.delta,se.quaternion),s=tt("pointer");s.hidden=!!ae||r||!Cr,s.hidden||(s.style.left=50+30*Math.sin(e)+"%",s.style.top=49-24*Math.cos(e)+"%",s.firstElementChild.style.transform="rotate("+(e-Math.PI/2)+"rad)",s.lastElementChild.textContent=t.name+(n?" · 身后":"")),tt("state").textContent=ae?.descent?"着陆中":ii?"暂停":!Vt.route&&!i&&ee.id==="voyager"?"跟飞":Ed(Vt);const o=(-se.rotation.y*180/Math.PI%360+360)%360;tt("bearing").textContent=String(Math.round(o)%360).padStart(3,"0")+"°",Vd.forEach((a,c)=>a.style.left=50+(c-12-o%15/5)*5+"%"),Vt.route&&(document.querySelector("progress").value=Vt.route.p),kd()}function Gd(i,t){if(Ut.active&&!Ut.begin(i,t))return;const e=Math.min(.05,Math.max(0,(i-Gh)/1e3));if(Gh=i,os+=e,na++,i-bc>=1200){const a=na*1e3/(i-bc);zc=Math.round(a)+" FPS",!Ut.active&&a<49&&na>10&&la>.8&&!document.hidden?++Ec>=2&&(la=Math.max(.8,la*.85),Pl(),Ec=0):Ec=0,bc=i,na=0}if(Ut.active)Ut.stickFlight?ji.set(Ut.steer,0,-Ut.thrust).applyQuaternion(Ut.suitRotation):ji.copy(Ut.rayDirection).multiplyScalar(Ut.thrust),Hh(),Ut.pressed&&(Ri||Ut.source==="controller")&&(Cu=Ge.indexOf(Ri||ee),ji.setScalar(0),Ut.openMenu(),on=ae?"main":"info");else{const a=c=>Number(Zi.has("Key"+c));ji.set(a("D")-a("A"),0,a("S")-a("W")-Number(Dl)).applyQuaternion(se.quaternion),ji.y+=a("E")-a("Q")}ji.lengthSq()&&(Vt.route||ze>=0)&&Oi();const n=!Ut.menu&&!ii&&tt("panel").hidden&&(Ut.active||!document.hidden),r=Ut.active?Ut.menu&&on==="settings":!tt("panel").hidden&&!!tt("orbitRate");if(!ae&&(n||r&&!ii&&!Vt.route)&&Vt.tick(e),n&&ze>=0&&!Vt.route&&(uo-=e)<=0&&Eo(),Vt.route&&n){const a=Vt.route,{detail:c,yaw:l,startYaw:h}=a,u=a.p,d=Vt.cruise(e);if(Ut.active){a.pitchDelta&&(Ut.pitch+=a.pitchDelta*(pe.smoothstep(a.p,0,1)-pe.smoothstep(u,0,1)));const f=Math.atan2(Math.sin(l-h),Math.cos(l-h));se.rotation.set(0,h+f*pe.smoothstep(a.p,0,1),0)}if(!Ut.active){const f=d||Vt.route.target,v=new Fn().setFromRotationMatrix(new _e().lookAt(ut(),f.delta,k_));se.quaternion.slerp(v,d?1:1-Math.exp(-e*6))}if(d){Wn?.cue("arrive"),ee=d,fi=d,ze>=0&&(tt("caption").textContent=ni[ze][1],uo=d===at.tri?11:7,d===at.tri&&(d.obj.userData.start=os)),tt("path").hidden=!0;const f=c?.custom?c:er.find(v=>v.id===c);f&&(ae=zv(pi,Ni,f,Cl),gs.visible=!1,pi.background=new Yt(66054),Ut.active||(se.rotation.x=f.custom?-.31:f.china?-.063:.045),Ut.active||Il(f.custom?"自由着陆 · 选择月面路标前往历史任务现场":f.kind+" · "+f.year+" 年任务现场"))}}else if(ae){const a=ae.descent;n&&ae.update(e,ji,Vt.throttle*(Ut.grip||Zi.has("ShiftLeft")||Zi.has("ShiftRight")?4:1)),a&&!ae.descent&&ae.altitude<1.7&&Wn?.cue("touchdown"),Vt.speed=ae.speed}else n&&Vt.move(ji,e,Ut.grip||Zi.has("ShiftLeft")||Zi.has("ShiftRight"));!ae&&!Vt.route&&Vt.speed>0&&ee.d>ee.r*5&&ee!==Vt.nearest&&(ee=Vt.nearest);const s=Number(n&&Vt.speed>0),o=n?Vt.route?Math.sin(Vt.route.p*Math.PI)**2:s*(.26+.74*Math.min(1,Math.log1p(Vt.speed/so)*.25)):0;if(Wn?.update(o,pe.smoothstep(at.hole.r/at.hole.d,.012,.22)),ua.group.visible=!se.userData.hideBody&&!Ut.menu,se.userData.cabin=Vt.cabin,ae)ca.pose(Ut,ua.group,s);else{ca.update(os,Ut,ua.group,e,s,o,Vt.heading,Vt.speed,Vt.route);for(const a of Ge)ca.draw(a,os)}!Ut.active&&i-Wh>45&&(Hh(),Wh=i),!Ut.active&&i-Xh>90&&(Hd(),Xh=i),U_(os,Ut,Vt,fi||ee,ze,ii),Ut.active?Ut.draw():Ni.render(pi,se)}Hd();Gd(performance.now());tt("startup").hidden=!0;tt("hud").hidden=!1;Ni.setAnimationLoop(Gd);
