(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();function dd(){const i=new AudioContext,t=i.createGain(),e=i.createGain(),n=i.createDelay(2),r=i.createGain(),s=i.createBiquadFilter();e.gain.value=0,e.connect(i.destination),t.connect(e),n.delayTime.value=.63,s.frequency.value=1850,r.gain.value=.36,t.connect(n).connect(s).connect(r),r.connect(e),r.connect(n);function a(v,y,b,A,C,S="sine",E=v){const w=i.createOscillator(),L=i.createGain();w.type=S,w.frequency.setValueAtTime(v,y),w.frequency.exponentialRampToValueAtTime(E,y+A),L.gain.setValueAtTime(1e-5,y),L.gain.exponentialRampToValueAtTime(C,y+b),L.gain.exponentialRampToValueAtTime(1e-5,y+A),w.connect(L).connect(t),w.start(y),w.stop(y+A+.1)}const o=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]],u=v=>110*2**(v/12);let c=0,p=0;function l(){if(!(i.state!=="running"||document.hidden))for(p<i.currentTime&&(p=i.currentTime+.03);p<i.currentTime+1.8;){const v=o[c%4];for(const[y,b]of v.entries())for(const A of[.997,1.003])a(u(b)*A,p,1.9+y*.23,19,.051/(1+y*.63));for(let y=0;y<4;y++){const b=v[2+(y*2+c)%3]+(y===1?12:0),A=p+[.13,2.52,4.2,6.72][y];a(u(b),A,.085,6,.036),a(u(b)*2.005,A,.033,2.2,.008)}p+=8.4,c++}}const f=i.createBuffer(1,i.sampleRate*3,i.sampleRate),d=f.getChannelData(0);for(let v=0;v<d.length;v++)d[v]=Math.random()*2-1;const g=i.createBufferSource(),_=i.createBiquadFilter(),m=i.createGain();g.buffer=f,g.loop=!0,m.gain.value=0,g.connect(_).connect(m).connect(e),g.start();const h=i.createOscillator(),M=i.createGain();h.frequency.value=54.9,M.gain.value=0,h.connect(M).connect(e),h.start(),i.onstatechange=l,setInterval(l,750);let x=-1;return{enable(v){v&&(i.resume().then(l),l()),e.gain.setTargetAtTime(v?.85:0,i.currentTime,.09)},update(v,y){const b=i.currentTime;b-x<.06||(x=b,m.gain.setTargetAtTime(.54*v,b,.18),_.frequency.setTargetAtTime(135+v*1210,b,.2),M.gain.setTargetAtTime(y*.12,b,.32))},cue(v){const y=i.currentTime+.01;if(v==="launch"&&a(72,y,.14,2.35,.15,"sine",303),v==="click"&&a(660,y,.009,.24,.043,"sine",875),v==="touchdown"&&a(125,y,.023,.88,.16,"sine",40),v==="ping")for(const[b,A]of[[0,740],[.11,990],[1.45,1100],[1.58,830]])a(A,y+b,.013,.26,.094);if(v==="arrive")for(const[b,A]of[330,494,660].entries())a(A,y+b*.17,.058,2.3,.066)}}}const jo="180",Sh=0,lc=1,bh=2,bc=1,Eh=2,ii=3,Ri=0,nn=1,Xe=2,li=0,Sr=1,Vs=2,cc=3,uc=4,Th=5,qi=100,wh=101,Ah=102,Rh=103,Ch=104,Ph=200,Dh=201,Lh=202,Uh=203,to=204,eo=205,Ih=206,Nh=207,Fh=208,Oh=209,Bh=210,zh=211,kh=212,Vh=213,Hh=214,no=0,io=1,ro=2,Er=3,so=4,ao=5,oo=6,lo=7,Ec=0,Gh=1,Wh=2,bi=0,Xh=1,qh=2,Yh=3,jh=4,$h=5,Kh=6,Zh=7,Tc=300,Tr=301,wr=302,co=303,uo=304,ra=306,Qi=1e3,ji=1001,Hs=1002,Sn=1003,Jh=1004,Cs=1005,Cn=1006,qa=1007,$i=1008,ei=1009,wc=1010,Ac=1011,is=1012,$o=1013,tr=1014,Jn=1015,hs=1016,Ko=1017,Zo=1018,rs=1020,Rc=35902,Cc=35899,Pc=1021,Dc=1022,On=1023,ss=1026,as=1027,Jo=1028,Qo=1029,Lc=1030,tl=1031,el=1033,Ls=33776,Us=33777,Is=33778,Ns=33779,ho=35840,fo=35841,po=35842,mo=35843,go=36196,_o=37492,vo=37496,xo=37808,Mo=37809,yo=37810,So=37811,bo=37812,Eo=37813,To=37814,wo=37815,Ao=37816,Ro=37817,Co=37818,Po=37819,Do=37820,Lo=37821,Uo=36492,Io=36494,No=36495,Fo=36283,Oo=36284,Bo=36285,zo=36286,Qh=3200,tf=3201,Uc=0,ef=1,Si="",un="srgb",Ar="srgb-linear",Gs="linear",Se="srgb",mr=7680,hc=519,nf=512,rf=513,sf=514,Ic=515,af=516,of=517,lf=518,cf=519,ko=35044,sa=35048,fc="300 es",Qn=2e3,Ws=2001;class Cr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cu=1234567;const Fs=Math.PI/180,Xs=180/Math.PI;function Ei(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Nc(i,t){return(i%t+t)%t}function pd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function md(i,t,e){return i!==t?(e-i)/(t-i):0}function Os(i,t,e){return(1-e)*i+e*t}function gd(i,t,e,n){return Os(i,t,1-Math.exp(-e*n))}function _d(i,t=1){return t-Math.abs(Nc(i,t*2)-t)}function vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Md(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yd(i,t){return i+Math.random()*(t-i)}function Sd(i){return i*(.5-Math.random())}function bd(i){i!==void 0&&(cu=i);let t=cu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ed(i){return i*Fs}function Td(i){return i*Xs}function wd(i){return(i&i-1)===0&&i!==0}function Ad(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cd(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),u=a(e/2),c=s((t+n)/2),p=a((t+n)/2),l=s((t-n)/2),f=a((t-n)/2),d=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*p,u*l,u*f,o*c);break;case"YZY":i.set(u*f,o*p,u*l,o*c);break;case"ZXZ":i.set(u*l,u*f,o*p,o*c);break;case"XZX":i.set(o*p,u*g,u*d,o*c);break;case"YXY":i.set(u*d,o*p,u*g,o*c);break;case"ZYZ":i.set(u*g,u*d,o*p,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Me={DEG2RAD:Fs,RAD2DEG:Xs,generateUUID:Ei,clamp:oe,euclideanModulo:Nc,mapLinear:pd,inverseLerp:md,lerp:Os,damp:gd,pingpong:_d,smoothstep:vd,smootherstep:xd,randInt:Md,randFloat:yd,randFloatSpread:Sd,seededRandom:bd,degToRad:Ed,radToDeg:Td,isPowerOfTwo:wd,ceilPowerOfTwo:Ad,floorPowerOfTwo:Rd,setQuaternionFromProperEuler:Cd,normalize:be,denormalize:Kn};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Hn{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let u=n[r+0],c=n[r+1],p=n[r+2],l=n[r+3];const f=s[a+0],d=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=u,t[e+1]=c,t[e+2]=p,t[e+3]=l;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(l!==_||u!==f||c!==d||p!==g){let m=1-o;const h=u*f+c*d+p*g+l*_,M=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const y=Math.sqrt(x),b=Math.atan2(y,h*M);m=Math.sin(m*b)/y,o=Math.sin(o*b)/y}const v=o*M;if(u=u*m+f*v,c=c*m+d*v,p=p*m+g*v,l=l*m+_*v,m===1-o){const y=1/Math.sqrt(u*u+c*c+p*p+l*l);u*=y,c*=y,p*=y,l*=y}}t[e]=u,t[e+1]=c,t[e+2]=p,t[e+3]=l}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],u=n[r+1],c=n[r+2],p=n[r+3],l=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+p*l+u*d-c*f,t[e+1]=u*g+p*f+c*l-o*d,t[e+2]=c*g+p*d+o*f-u*l,t[e+3]=p*g-o*l-u*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,u=Math.sin,c=o(n/2),p=o(r/2),l=o(s/2),f=u(n/2),d=u(r/2),g=u(s/2);switch(a){case"XYZ":this._x=f*p*l+c*d*g,this._y=c*d*l-f*p*g,this._z=c*p*g+f*d*l,this._w=c*p*l-f*d*g;break;case"YXZ":this._x=f*p*l+c*d*g,this._y=c*d*l-f*p*g,this._z=c*p*g-f*d*l,this._w=c*p*l+f*d*g;break;case"ZXY":this._x=f*p*l-c*d*g,this._y=c*d*l+f*p*g,this._z=c*p*g+f*d*l,this._w=c*p*l-f*d*g;break;case"ZYX":this._x=f*p*l-c*d*g,this._y=c*d*l+f*p*g,this._z=c*p*g-f*d*l,this._w=c*p*l+f*d*g;break;case"YZX":this._x=f*p*l+c*d*g,this._y=c*d*l+f*p*g,this._z=c*p*g-f*d*l,this._w=c*p*l-f*d*g;break;case"XZY":this._x=f*p*l-c*d*g,this._y=c*d*l-f*p*g,this._z=c*p*g+f*d*l,this._w=c*p*l+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],u=e[9],c=e[2],p=e[6],l=e[10],f=n+o+l;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(p-u)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>l){const d=2*Math.sqrt(1+n-o-l);this._w=(p-u)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>l){const d=2*Math.sqrt(1+o-n-l);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(u+p)/d}else{const d=2*Math.sqrt(1+l-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(u+p)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,u=e._y,c=e._z,p=e._w;return this._x=n*p+a*o+r*c-s*u,this._y=r*p+a*u+s*o-n*c,this._z=s*p+a*c+n*u-r*o,this._w=a*p-n*o-r*u-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const u=1-o*o;if(u<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(u),p=Math.atan2(c,o),l=Math.sin((1-e)*p)/c,f=Math.sin(e*p)/c;return this._w=a*l+this._w*f,this._x=n*l+this._x*f,this._y=r*l+this._y*f,this._z=s*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,u=t.w,c=2*(a*r-o*n),p=2*(o*e-s*r),l=2*(s*n-a*e);return this.x=e+u*c+a*l-o*p,this.y=n+u*p+o*c-s*l,this.z=r+u*l+s*p-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,u=e.z;return this.x=r*u-s*o,this.y=s*a-n*u,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sl=new I,uu=new Hn;class Kt{constructor(t,e,n,r,s,a,o,u,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,u,c)}set(t,e,n,r,s,a,o,u,c){const p=this.elements;return p[0]=t,p[1]=r,p[2]=o,p[3]=e,p[4]=s,p[5]=u,p[6]=n,p[7]=a,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],u=n[6],c=n[1],p=n[4],l=n[7],f=n[2],d=n[5],g=n[8],_=r[0],m=r[3],h=r[6],M=r[1],x=r[4],v=r[7],y=r[2],b=r[5],A=r[8];return s[0]=a*_+o*M+u*y,s[3]=a*m+o*x+u*b,s[6]=a*h+o*v+u*A,s[1]=c*_+p*M+l*y,s[4]=c*m+p*x+l*b,s[7]=c*h+p*v+l*A,s[2]=f*_+d*M+g*y,s[5]=f*m+d*x+g*b,s[8]=f*h+d*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],u=t[6],c=t[7],p=t[8];return e*a*p-e*o*c-n*s*p+n*o*u+r*s*c-r*a*u}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],u=t[6],c=t[7],p=t[8],l=p*a-o*c,f=o*u-p*s,d=c*s-a*u,g=e*l+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=l*_,t[1]=(r*c-p*n)*_,t[2]=(o*n-r*a)*_,t[3]=f*_,t[4]=(p*e-r*u)*_,t[5]=(r*s-o*e)*_,t[6]=d*_,t[7]=(n*u-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const u=Math.cos(s),c=Math.sin(s);return this.set(n*u,n*c,-n*(u*a+c*o)+a+t,-r*c,r*u,-r*(-c*a+u*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(bl.makeScale(t,e)),this}rotate(t){return this.premultiply(bl.makeRotation(-t)),this}translate(t,e){return this.premultiply(bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const bl=new Kt;function uf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){const i=qs("canvas");return i.style.display="block",i}const hu={};function Ys(i){i in hu||(hu[i]=!0,console.warn(i))}function Pd(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const fu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){const i={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Se&&(r.r=Ti(r.r),r.g=Ti(r.g),r.b=Ti(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(r.r=es(r.r),r.g=es(r.g),r.b=es(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Si?Gs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ar]:{primaries:t,whitePoint:n,transfer:Gs,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}const de=Dd();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Lr;class ff{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lr===void 0&&(Lr=qs("canvas")),Lr.width=t.width,Lr.height=t.height;const r=Lr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ti(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ld=0;class nl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(El(r[a].image)):s.push(El(r[a]))}else s=El(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ff.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ud=0;const Tl=new I;class Ke extends Cr{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=ji,r=ji,s=Cn,a=$i,o=On,u=ei,c=Ke.DEFAULT_ANISOTROPY,p=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ei(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=u,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case Hs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case Hs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Tc;Ke.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,n=0,r=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const u=t.elements,c=u[0],p=u[4],l=u[8],f=u[1],d=u[5],g=u[9],_=u[2],m=u[6],h=u[10];if(Math.abs(p-f)<.01&&Math.abs(l-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(p+f)<.1&&Math.abs(l+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(d+1)/2,y=(h+1)/2,b=(p+f)/4,A=(l+_)/4,C=(g+m)/4;return x>v&&x>y?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=b/n,s=A/n):v>y?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=b/r,s=C/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=A/s,r=C/s),this.set(n,r,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(l-_)*(l-_)+(f-p)*(f-p));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(l-_)/M,this.z=(f-p)/M,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class df extends Cr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Ke(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new nl(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class er extends df{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fc extends Ke{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pf extends Ke{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nr{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(s,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),_a.subVectors(this.max,ms),Ur.subVectors(t.a,ms),Ir.subVectors(t.b,ms),Nr.subVectors(t.c,ms),Bi.subVectors(Ir,Ur),zi.subVectors(Nr,Ir),ar.subVectors(Ur,Nr);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ar.z,ar.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ar.z,0,-ar.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ar.y,ar.x,0];return!wl(e,Ur,Ir,Nr,_a)||(e=[1,0,0,0,1,0,0,0,1],!wl(e,Ur,Ir,Nr,_a))?!1:(va.crossVectors(Bi,zi),e=[va.x,va.y,va.z],wl(e,Ur,Ir,Nr,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const mi=[new I,new I,new I,new I,new I,new I,new I,new I],Wn=new I,ga=new nr,Ur=new I,Ir=new I,Nr=new I,Bi=new I,zi=new I,ar=new I,ms=new I,_a=new I,va=new I,or=new I;function wl(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){or.fromArray(i,s);const o=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),u=t.dot(or),c=e.dot(or),p=n.dot(or);if(Math.max(-Math.max(u,c,p),Math.min(u,c,p))>o)return!1}return!0}const Id=new nr,gs=new I,Al=new I;class ir{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Id.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);const e=gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(gs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(Al)),this.expandByPoint(gs.copy(t.center).sub(Al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const gi=new I,Rl=new I,xa=new I,ki=new I,Cl=new I,Ma=new I,Pl=new I;class il{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Rl.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(Rl);const s=t.distanceTo(e)*.5,a=-this.direction.dot(xa),o=ki.dot(this.direction),u=-ki.dot(xa),c=ki.lengthSq(),p=Math.abs(1-a*a);let l,f,d,g;if(p>0)if(l=a*u-o,f=a*o-u,g=s*p,l>=0)if(f>=-g)if(f<=g){const _=1/p;l*=_,f*=_,d=l*(l+a*f+2*o)+f*(a*l+f+2*u)+c}else f=s,l=Math.max(0,-(a*f+o)),d=-l*l+f*(f+2*u)+c;else f=-s,l=Math.max(0,-(a*f+o)),d=-l*l+f*(f+2*u)+c;else f<=-g?(l=Math.max(0,-(-a*s+o)),f=l>0?-s:Math.min(Math.max(-s,-u),s),d=-l*l+f*(f+2*u)+c):f<=g?(l=0,f=Math.min(Math.max(-s,-u),s),d=f*(f+2*u)+c):(l=Math.max(0,-(a*s+o)),f=l>0?s:Math.min(Math.max(-s,-u),s),d=-l*l+f*(f+2*u)+c);else f=a>0?-s:s,l=Math.max(0,-(a*f+o)),d=-l*l+f*(f+2*u)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,l),r&&r.copy(Rl).addScaledVector(xa,f),d}intersectSphere(t,e){gi.subVectors(t.center,this.origin);const n=gi.dot(this.direction),r=gi.dot(gi)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,u;const c=1/this.direction.x,p=1/this.direction.y,l=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),p>=0?(s=(t.min.y-f.y)*p,a=(t.max.y-f.y)*p):(s=(t.max.y-f.y)*p,a=(t.min.y-f.y)*p),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),l>=0?(o=(t.min.z-f.z)*l,u=(t.max.z-f.z)*l):(o=(t.max.z-f.z)*l,u=(t.min.z-f.z)*l),n>u||o>r)||((o>n||n!==n)&&(n=o),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,r,s){Cl.subVectors(e,t),Ma.subVectors(n,t),Pl.crossVectors(Cl,Ma);let a=this.direction.dot(Pl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ki.subVectors(this.origin,t);const u=o*this.direction.dot(Ma.crossVectors(ki,Ma));if(u<0)return null;const c=o*this.direction.dot(Cl.cross(ki));if(c<0||u+c>a)return null;const p=-o*ki.dot(Pl);return p<0?null:this.at(p/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,n,r,s,a,o,u,c,p,l,f,d,g,_,m){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,u,c,p,l,f,d,g,_,m)}set(t,e,n,r,s,a,o,u,c,p,l,f,d,g,_,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=u,h[2]=c,h[6]=p,h[10]=l,h[14]=f,h[3]=d,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Fr.setFromMatrixColumn(t,0).length(),s=1/Fr.setFromMatrixColumn(t,1).length(),a=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(r),c=Math.sin(r),p=Math.cos(s),l=Math.sin(s);if(t.order==="XYZ"){const f=a*p,d=a*l,g=o*p,_=o*l;e[0]=u*p,e[4]=-u*l,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-o*u,e[2]=_-f*c,e[6]=g+d*c,e[10]=a*u}else if(t.order==="YXZ"){const f=u*p,d=u*l,g=c*p,_=c*l;e[0]=f+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*l,e[5]=a*p,e[9]=-o,e[2]=d*o-g,e[6]=_+f*o,e[10]=a*u}else if(t.order==="ZXY"){const f=u*p,d=u*l,g=c*p,_=c*l;e[0]=f-_*o,e[4]=-a*l,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*p,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*u}else if(t.order==="ZYX"){const f=a*p,d=a*l,g=o*p,_=o*l;e[0]=u*p,e[4]=g*c-d,e[8]=f*c+_,e[1]=u*l,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*u,e[10]=a*u}else if(t.order==="YZX"){const f=a*u,d=a*c,g=o*u,_=o*c;e[0]=u*p,e[4]=_-f*l,e[8]=g*l+d,e[1]=l,e[5]=a*p,e[9]=-o*p,e[2]=-c*p,e[6]=d*l+g,e[10]=f-_*l}else if(t.order==="XZY"){const f=a*u,d=a*c,g=o*u,_=o*c;e[0]=u*p,e[4]=-l,e[8]=c*p,e[1]=f*l+_,e[5]=a*p,e[9]=d*l-g,e[2]=g*l-d,e[6]=o*p,e[10]=_*l+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nd,t,Fd)}lookAt(t,e,n){const r=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Vi.crossVectors(n,En),Vi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Vi.crossVectors(n,En)),Vi.normalize(),ya.crossVectors(En,Vi),r[0]=Vi.x,r[4]=ya.x,r[8]=En.x,r[1]=Vi.y,r[5]=ya.y,r[9]=En.y,r[2]=Vi.z,r[6]=ya.z,r[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],u=n[8],c=n[12],p=n[1],l=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],h=n[14],M=n[3],x=n[7],v=n[11],y=n[15],b=r[0],A=r[4],C=r[8],S=r[12],E=r[1],w=r[5],L=r[9],B=r[13],H=r[2],W=r[6],q=r[10],F=r[14],z=r[3],Z=r[7],st=r[11],lt=r[15];return s[0]=a*b+o*E+u*H+c*z,s[4]=a*A+o*w+u*W+c*Z,s[8]=a*C+o*L+u*q+c*st,s[12]=a*S+o*B+u*F+c*lt,s[1]=p*b+l*E+f*H+d*z,s[5]=p*A+l*w+f*W+d*Z,s[9]=p*C+l*L+f*q+d*st,s[13]=p*S+l*B+f*F+d*lt,s[2]=g*b+_*E+m*H+h*z,s[6]=g*A+_*w+m*W+h*Z,s[10]=g*C+_*L+m*q+h*st,s[14]=g*S+_*B+m*F+h*lt,s[3]=M*b+x*E+v*H+y*z,s[7]=M*A+x*w+v*W+y*Z,s[11]=M*C+x*L+v*q+y*st,s[15]=M*S+x*B+v*F+y*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],u=t[9],c=t[13],p=t[2],l=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],h=t[15];return g*(+s*u*l-r*c*l-s*o*f+n*c*f+r*o*d-n*u*d)+_*(+e*u*d-e*c*f+s*a*f-r*a*d+r*c*p-s*u*p)+m*(+e*c*l-e*o*d-s*a*l+n*a*d+s*o*p-n*c*p)+h*(-r*o*p-e*u*l+e*o*f+r*a*l-n*a*f+n*u*p)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],u=t[6],c=t[7],p=t[8],l=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],h=t[15],M=l*m*c-_*f*c+_*u*d-o*m*d-l*u*h+o*f*h,x=g*f*c-p*m*c-g*u*d+a*m*d+p*u*h-a*f*h,v=p*_*c-g*l*c+g*o*d-a*_*d-p*o*h+a*l*h,y=g*l*u-p*_*u-g*o*f+a*_*f+p*o*m-a*l*m,b=e*M+n*x+r*v+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=M*A,t[1]=(_*f*s-l*m*s-_*r*d+n*m*d+l*r*h-n*f*h)*A,t[2]=(o*m*s-_*u*s+_*r*c-n*m*c-o*r*h+n*u*h)*A,t[3]=(l*u*s-o*f*s-l*r*c+n*f*c+o*r*d-n*u*d)*A,t[4]=x*A,t[5]=(p*m*s-g*f*s+g*r*d-e*m*d-p*r*h+e*f*h)*A,t[6]=(g*u*s-a*m*s-g*r*c+e*m*c+a*r*h-e*u*h)*A,t[7]=(a*f*s-p*u*s+p*r*c-e*f*c-a*r*d+e*u*d)*A,t[8]=v*A,t[9]=(g*l*s-p*_*s-g*n*d+e*_*d+p*n*h-e*l*h)*A,t[10]=(a*_*s-g*o*s+g*n*c-e*_*c-a*n*h+e*o*h)*A,t[11]=(p*o*s-a*l*s-p*n*c+e*l*c+a*n*d-e*o*d)*A,t[12]=y*A,t[13]=(p*_*r-g*l*r+g*n*f-e*_*f-p*n*m+e*l*m)*A,t[14]=(g*o*r-a*_*r-g*n*u+e*_*u+a*n*m-e*o*m)*A,t[15]=(a*l*r-p*o*r+p*n*u-e*l*u-a*n*f+e*o*f)*A,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,u=t.z,c=s*a,p=s*o;return this.set(c*a+n,c*o-r*u,c*u+r*o,0,c*o+r*u,p*o+n,p*u-r*a,0,c*u-r*o,p*u+r*a,s*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,u=e._w,c=s+s,p=a+a,l=o+o,f=s*c,d=s*p,g=s*l,_=a*p,m=a*l,h=o*l,M=u*c,x=u*p,v=u*l,y=n.x,b=n.y,A=n.z;return r[0]=(1-(_+h))*y,r[1]=(d+v)*y,r[2]=(g-x)*y,r[3]=0,r[4]=(d-v)*b,r[5]=(1-(f+h))*b,r[6]=(m+M)*b,r[7]=0,r[8]=(g+x)*A,r[9]=(m-M)*A,r[10]=(1-(f+_))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Fr.set(r[0],r[1],r[2]).length();const a=Fr.set(r[4],r[5],r[6]).length(),o=Fr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Xn.copy(this);const c=1/s,p=1/a,l=1/o;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=p,Xn.elements[5]*=p,Xn.elements[6]*=p,Xn.elements[8]*=l,Xn.elements[9]*=l,Xn.elements[10]*=l,e.setFromRotationMatrix(Xn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Qn,u=!1){const c=this.elements,p=2*s/(e-t),l=2*s/(n-r),f=(e+t)/(e-t),d=(n+r)/(n-r);let g,_;if(u)g=s/(a-s),_=a*s/(a-s);else if(o===Qn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Ws)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=l,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Qn,u=!1){const c=this.elements,p=2/(e-t),l=2/(n-r),f=-(e+t)/(e-t),d=-(n+r)/(n-r);let g,_;if(u)g=1/(a-s),_=a/(a-s);else if(o===Qn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===Ws)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=l,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fr=new I,Xn=new Ee,Nd=new I(0,0,0),Fd=new I(1,1,1),Vi=new I,ya=new I,En=new I,pu=new Ee,mu=new Hn;class Vn{constructor(t=0,e=0,n=0,r=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],u=r[1],c=r[5],p=r[9],l=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-p,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class Oc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Od=0;const gu=new I,Or=new Hn,_i=new Ee,Sa=new I,_s=new I,Bd=new I,zd=new Hn,_u=new I(1,0,0),vu=new I(0,1,0),xu=new I(0,0,1),Mu={type:"added"},kd={type:"removed"},Br={type:"childadded",child:null},Dl={type:"childremoved",child:null};class Re extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new I,e=new Vn,n=new Hn,r=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Kt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sa.copy(t):Sa.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(_s,Sa,this.up):_i.lookAt(Sa,_s,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),Or.setFromRotationMatrix(_i),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),Br.child=t,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kd),Dl.child=t,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,Bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const u=o.shapes;if(Array.isArray(u))for(let c=0,p=u.length;c<p;c++){const l=u[c];s(t.shapes,l)}else s(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let u=0,c=this.material.length;u<c;u++)o.push(s(t.materials,this.material[u]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const u=this.animations[o];r.animations.push(s(t.animations,u))}}if(e){const o=a(t.geometries),u=a(t.materials),c=a(t.textures),p=a(t.images),l=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),l.length>0&&(n.shapes=l),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const u=[];for(const c in o){const p=o[c];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Re.DEFAULT_UP=new I(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new I,vi=new I,Ll=new I,xi=new I,zr=new I,kr=new I,yu=new I,Ul=new I,Il=new I,Nl=new I,Fl=new Be,Ol=new Be,Bl=new Be;class Rn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),qn.subVectors(t,e),r.cross(qn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){qn.subVectors(r,e),vi.subVectors(n,e),Ll.subVectors(t,e);const a=qn.dot(qn),o=qn.dot(vi),u=qn.dot(Ll),c=vi.dot(vi),p=vi.dot(Ll),l=a*c-o*o;if(l===0)return s.set(0,0,0),null;const f=1/l,d=(c*u-o*p)*f,g=(a*p-o*u)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,r,s,a,o,u){return this.getBarycoord(t,e,n,r,xi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,xi.x),u.addScaledVector(a,xi.y),u.addScaledVector(o,xi.z),u)}static getInterpolatedAttribute(t,e,n,r,s,a){return Fl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(t,e),Ol.fromBufferAttribute(t,n),Bl.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Fl,s.x),a.addScaledVector(Ol,s.y),a.addScaledVector(Bl,s.z),a}static isFrontFacing(t,e,n,r){return qn.subVectors(n,e),vi.subVectors(t,e),qn.cross(vi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),qn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Rn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;zr.subVectors(r,n),kr.subVectors(s,n),Ul.subVectors(t,n);const u=zr.dot(Ul),c=kr.dot(Ul);if(u<=0&&c<=0)return e.copy(n);Il.subVectors(t,r);const p=zr.dot(Il),l=kr.dot(Il);if(p>=0&&l<=p)return e.copy(r);const f=u*l-p*c;if(f<=0&&u>=0&&p<=0)return a=u/(u-p),e.copy(n).addScaledVector(zr,a);Nl.subVectors(t,s);const d=zr.dot(Nl),g=kr.dot(Nl);if(g>=0&&d<=g)return e.copy(s);const _=d*c-u*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(kr,o);const m=p*g-d*l;if(m<=0&&l-p>=0&&d-g>=0)return yu.subVectors(s,r),o=(l-p)/(l-p+(d-g)),e.copy(r).addScaledVector(yu,o);const h=1/(m+_+f);return a=_*h,o=f*h,e.copy(n).addScaledVector(zr,a).addScaledVector(kr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},ba={h:0,s:0,l:0};function zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=de.workingColorSpace){if(t=Nc(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=zl(a,s,t+1/3),this.g=zl(a,s,t),this.b=zl(a,s,t-1/3)}return de.colorSpaceToWorking(this,r),this}setStyle(t,e=un){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){const n=mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return de.workingToColorSpace(ln.copy(this),t),Math.round(oe(ln.r*255,0,255))*65536+Math.round(oe(ln.g*255,0,255))*256+Math.round(oe(ln.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(ln.copy(this),e);const n=ln.r,r=ln.g,s=ln.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let u,c;const p=(o+a)/2;if(o===a)u=0,c=0;else{const l=a-o;switch(c=p<=.5?l/(a+o):l/(2-a-o),a){case n:u=(r-s)/l+(r<s?6:0);break;case r:u=(s-n)/l+2;break;case s:u=(n-r)/l+4;break}u/=6}return t.h=u,t.s=c,t.l=p,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=un){de.workingToColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,r=ln.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(ba);const n=Os(Hi.h,ba.h,e),r=Os(Hi.s,ba.s,e),s=Os(Hi.l,ba.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Wt;Wt.NAMES=mf;let Vd=0;class Ui extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=Sr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=eo,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==to&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const u=s[o];delete u.metadata,a.push(u)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ze extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new I,Ea=new kt;let Hd=0;class _n{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ko,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),r=be(r,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ko&&(t.usage=this.usage),t}}class Bc extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zc extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Gd=0;const In=new Ee,kl=new Re,Vr=new I,Tn=new nr,vs=new nr,Qe=new I;class Ie extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uf(t)?zc:Bc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(Tn.min,vs.min),Tn.expandByPoint(Qe),Qe.addVectors(Tn.max,vs.max),Tn.expandByPoint(Qe)):(Tn.expandByPoint(vs.min),Tn.expandByPoint(vs.max))}Tn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Qe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Qe));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],u=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)Qe.fromBufferAttribute(o,c),u&&(Vr.fromBufferAttribute(t,c),Qe.add(Vr)),r=Math.max(r,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],u=[];for(let C=0;C<n.count;C++)o[C]=new I,u[C]=new I;const c=new I,p=new I,l=new I,f=new kt,d=new kt,g=new kt,_=new I,m=new I;function h(C,S,E){c.fromBufferAttribute(n,C),p.fromBufferAttribute(n,S),l.fromBufferAttribute(n,E),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,E),p.sub(c),l.sub(c),d.sub(f),g.sub(f);const w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(_.copy(p).multiplyScalar(g.y).addScaledVector(l,-d.y).multiplyScalar(w),m.copy(l).multiplyScalar(d.x).addScaledVector(p,-g.x).multiplyScalar(w),o[C].add(_),o[S].add(_),o[E].add(_),u[C].add(m),u[S].add(m),u[E].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const E=M[C],w=E.start,L=E.count;for(let B=w,H=w+L;B<H;B+=3)h(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const x=new I,v=new I,y=new I,b=new I;function A(C){y.fromBufferAttribute(r,C),b.copy(y);const S=o[C];x.copy(S),x.sub(y.multiplyScalar(y.dot(S))).normalize(),v.crossVectors(b,S);const w=v.dot(u[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,w)}for(let C=0,S=M.length;C<S;++C){const E=M[C],w=E.start,L=E.count;for(let B=w,H=w+L;B<H;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new I,s=new I,a=new I,o=new I,u=new I,c=new I,p=new I,l=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),p.subVectors(a,s),l.subVectors(r,s),p.cross(l),o.fromBufferAttribute(n,g),u.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(p),u.add(p),c.add(p),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,u.x,u.y,u.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),p.subVectors(a,s),l.subVectors(r,s),p.cross(l),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,u){const c=o.array,p=o.itemSize,l=o.normalized,f=new c.constructor(u.length*p);let d=0,g=0;for(let _=0,m=u.length;_<m;_++){o.isInterleavedBufferAttribute?d=u[_]*o.data.stride+o.offset:d=u[_]*p;for(let h=0;h<p;h++)f[g++]=c[d++]}return new _n(f,p,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,n=this.index.array,r=this.attributes;for(const o in r){const u=r[o],c=t(u,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const u=[],c=s[o];for(let p=0,l=c.length;p<l;p++){const f=c[p],d=t(f,n);u.push(d)}e.morphAttributes[o]=u}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,u=a.length;o<u;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const c in u)u[c]!==void 0&&(t[c]=u[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const u in n){const c=n[u];t.data.attributes[u]=c.toJSON(t.data)}const r={};let s=!1;for(const u in this.morphAttributes){const c=this.morphAttributes[u],p=[];for(let l=0,f=c.length;l<f;l++){const d=c[l];p.push(d.toJSON(t.data))}p.length>0&&(r[u]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const p=r[c];this.setAttribute(c,p.clone(e))}const s=t.morphAttributes;for(const c in s){const p=[],l=s[c];for(let f=0,d=l.length;f<d;f++)p.push(l[f].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,p=a.length;c<p;c++){const l=a[c];this.addGroup(l.start,l.count,l.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Su=new Ee,lr=new il,Ta=new ir,bu=new I,wa=new I,Aa=new I,Ra=new I,Vl=new I,Ca=new I,Eu=new I,Pa=new I;class ke extends Re{constructor(t=new Ie,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Ca.set(0,0,0);for(let u=0,c=s.length;u<c;u++){const p=o[u],l=s[u];p!==0&&(Vl.fromBufferAttribute(l,t),a?Ca.addScaledVector(Vl,p):Ca.addScaledVector(Vl.sub(e),p))}e.add(Ca)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),lr.copy(t.ray).recast(t.near),!(Ta.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Ta,bu)===null||lr.origin.distanceToSquared(bu)>(t.far-t.near)**2))&&(Su.copy(s).invert(),lr.copy(t.ray).applyMatrix4(Su),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,u=s.attributes.position,c=s.attributes.uv,p=s.attributes.uv1,l=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=a[m.materialIndex],M=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,y=x;v<y;v+=3){const b=o.getX(v),A=o.getX(v+1),C=o.getX(v+2);r=Da(this,h,t,n,c,p,l,b,A,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,h=_;m<h;m+=3){const M=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);r=Da(this,a,t,n,c,p,l,M,x,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=a[m.materialIndex],M=Math.max(m.start,d.start),x=Math.min(u.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,y=x;v<y;v+=3){const b=v,A=v+1,C=v+2;r=Da(this,h,t,n,c,p,l,b,A,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(u.count,d.start+d.count);for(let m=g,h=_;m<h;m+=3){const M=m,x=m+1,v=m+2;r=Da(this,a,t,n,c,p,l,M,x,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Wd(i,t,e,n,r,s,a,o){let u;if(t.side===nn?u=n.intersectTriangle(a,s,r,!0,o):u=n.intersectTriangle(r,s,a,t.side===Ri,o),u===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:i}}function Da(i,t,e,n,r,s,a,o,u,c){i.getVertexPosition(o,wa),i.getVertexPosition(u,Aa),i.getVertexPosition(c,Ra);const p=Wd(i,t,e,n,wa,Aa,Ra,Eu);if(p){const l=new I;Rn.getBarycoord(Eu,wa,Aa,Ra,l),r&&(p.uv=Rn.getInterpolatedAttribute(r,o,u,c,l,new kt)),s&&(p.uv1=Rn.getInterpolatedAttribute(s,o,u,c,l,new kt)),a&&(p.normal=Rn.getInterpolatedAttribute(a,o,u,c,l,new I),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const f={a:o,b:u,c,normal:new I,materialIndex:0};Rn.getNormal(wa,Aa,Ra,f.normal),p.face=f,p.barycoord=l}return p}class Ii extends Ie{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const u=[],c=[],p=[],l=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(p,3)),this.setAttribute("uv",new ne(l,2));function g(_,m,h,M,x,v,y,b,A,C,S){const E=v/A,w=y/C,L=v/2,B=y/2,H=b/2,W=A+1,q=C+1;let F=0,z=0;const Z=new I;for(let st=0;st<q;st++){const lt=st*w-B;for(let Ft=0;Ft<W;Ft++){const le=Ft*E-L;Z[_]=le*M,Z[m]=lt*x,Z[h]=H,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[h]=b>0?1:-1,p.push(Z.x,Z.y,Z.z),l.push(Ft/A),l.push(1-st/C),F+=1}}for(let st=0;st<C;st++)for(let lt=0;lt<A;lt++){const Ft=f+lt+W*st,le=f+lt+W*(st+1),Ht=f+(lt+1)+W*(st+1),ie=f+(lt+1)+W*st;u.push(Ft,le,ie),u.push(le,Ht,ie),z+=6}o.addGroup(d,z,S),d+=z,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function os(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function mn(i){const t={};for(let e=0;e<i.length;e++){const n=os(i[e]);for(const r in n)t[r]=n[r]}return t}function Xd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const _f={clone:os,merge:mn};var qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kc extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new I,Tu=new kt,wu=new kt;class An extends kc{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Tu,wu),e.subVectors(wu,Tu)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/u,e-=a.offsetY*n/c,r*=a.width/u,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hr=-90,Gr=1;class vf extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(Hr,Gr,t,e);r.layers=this.layers,this.add(r);const s=new An(Hr,Gr,t,e);s.layers=this.layers,this.add(s);const a=new An(Hr,Gr,t,e);a.layers=this.layers,this.add(a);const o=new An(Hr,Gr,t,e);o.layers=this.layers,this.add(o);const u=new An(Hr,Gr,t,e);u.layers=this.layers,this.add(u);const c=new An(Hr,Gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,u]=e;for(const c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,u,c,p]=this.children,l=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,u),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,p),t.setRenderTarget(l,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Vc extends Ke{constructor(t=[],e=Tr,n,r,s,a,o,u,c,p){super(t,e,n,r,s,a,o,u,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xf extends er{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Vc(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ii(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:li});s.uniforms.tEquirect.value=e;const a=new ke(r,s),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=Cn),new vf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class qe extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jd={type:"move"};class Ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,u=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),h=this._getHandJoint(c,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const p=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],f=p.position.distanceTo(l.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return o!==null&&(o.visible=r!==null),u!==null&&(u.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Mf extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class yf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ko,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const pn=new I;class js{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),r=be(r,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new js(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rl extends Ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Wr;const xs=new I,Xr=new I,qr=new I,Yr=new kt,Ms=new kt,Sf=new Ee,La=new I,ys=new I,Ua=new I,Au=new kt,Hl=new kt,Ru=new kt;class Hc extends Re{constructor(t=new rl){if(super(),this.isSprite=!0,this.type="Sprite",Wr===void 0){Wr=new Ie;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yf(e,5);Wr.setIndex([0,1,2,0,2,3]),Wr.setAttribute("position",new js(n,3,0,!1)),Wr.setAttribute("uv",new js(n,2,3,!1))}this.geometry=Wr,this.material=t,this.center=new kt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),Sf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-qr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;Ia(La.set(-.5,-.5,0),qr,a,Xr,r,s),Ia(ys.set(.5,-.5,0),qr,a,Xr,r,s),Ia(Ua.set(.5,.5,0),qr,a,Xr,r,s),Au.set(0,0),Hl.set(1,0),Ru.set(1,1);let o=t.ray.intersectTriangle(La,ys,Ua,!1,xs);if(o===null&&(Ia(ys.set(-.5,.5,0),qr,a,Xr,r,s),Hl.set(0,1),o=t.ray.intersectTriangle(La,Ua,ys,!1,xs),o===null))return;const u=t.ray.origin.distanceTo(xs);u<t.near||u>t.far||e.push({distance:u,point:xs.clone(),uv:Rn.getInterpolation(xs,La,ys,Ua,Au,Hl,Ru,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ia(i,t,e,n,r,s){Yr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Ms.x=s*Yr.x-r*Yr.y,Ms.y=r*Yr.x+s*Yr.y):Ms.copy(Yr),i.copy(t),i.x+=Ms.x,i.y+=Ms.y,i.applyMatrix4(Sf)}class Gc extends Ke{constructor(t=null,e=1,n=1,r,s,a,o,u,c=Sn,p=Sn,l,f){super(null,a,o,u,c,p,r,s,l,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dc extends _n{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const jr=new Ee,Cu=new Ee,Na=[],Pu=new nr,$d=new Ee,Ss=new ke,bs=new ir;class Ni extends ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,$d)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new nr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),Pu.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(Pu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),bs.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,jr),Cu.multiplyMatrices(n,jr),Ss.matrixWorld=Cu,Ss.raycast(t,Na);for(let a=0,o=Na.length;a<o;a++){const u=Na[a];u.instanceId=s,u.object=this,e.push(u)}Na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gc(new Float32Array(r*this.count),r,this.count,Jo,Jn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,u=r*t;s[u]=o,s.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gl=new I,Kd=new I,Zd=new Kt;class Xi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Gl.subVectors(n,e).cross(Kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Gl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zd.getNormalMatrix(t),r=this.coplanarPoint(Gl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cr=new ir,Jd=new kt(.5,.5),Fa=new I;class sl{constructor(t=new Xi,e=new Xi,n=new Xi,r=new Xi,s=new Xi,a=new Xi){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){const r=this.planes,s=t.elements,a=s[0],o=s[1],u=s[2],c=s[3],p=s[4],l=s[5],f=s[6],d=s[7],g=s[8],_=s[9],m=s[10],h=s[11],M=s[12],x=s[13],v=s[14],y=s[15];if(r[0].setComponents(c-a,d-p,h-g,y-M).normalize(),r[1].setComponents(c+a,d+p,h+g,y+M).normalize(),r[2].setComponents(c+o,d+l,h+_,y+x).normalize(),r[3].setComponents(c-o,d-l,h-_,y-x).normalize(),n)r[4].setComponents(u,f,m,v).normalize(),r[5].setComponents(c-u,d-f,h-m,y-v).normalize();else if(r[4].setComponents(c-u,d-f,h-m,y-v).normalize(),e===Qn)r[5].setComponents(c+u,d+f,h+m,y+v).normalize();else if(e===Ws)r[5].setComponents(u,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);const e=Jd.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Fa.x=r.normal.x>0?t.max.x:t.min.x,Fa.y=r.normal.y>0?t.max.y:t.min.y,Fa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class aa extends Ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Vo=new I,Ho=new I,Du=new Ee,Es=new il,Oa=new ir,Wl=new I,Lu=new I;class bf extends Re{constructor(t=new Ie,e=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Vo.fromBufferAttribute(e,r-1),Ho.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Vo.distanceTo(Ho);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),Oa.radius+=s,t.ray.intersectsSphere(Oa)===!1)return;Du.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Du);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=this.isLineSegments?2:1,p=n.index,f=n.attributes.position;if(p!==null){const d=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){const h=p.getX(_),M=p.getX(_+1),x=Ba(this,t,Es,u,h,M,_);x&&e.push(x)}if(this.isLineLoop){const _=p.getX(g-1),m=p.getX(d),h=Ba(this,t,Es,u,_,m,g-1);h&&e.push(h)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){const h=Ba(this,t,Es,u,_,_+1,_);h&&e.push(h)}if(this.isLineLoop){const _=Ba(this,t,Es,u,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ba(i,t,e,n,r,s,a){const o=i.geometry.attributes.position;if(Vo.fromBufferAttribute(o,r),Ho.fromBufferAttribute(o,s),e.distanceSqToSegment(Vo,Ho,Wl,Lu)>n)return;Wl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Wl);if(!(c<t.near||c>t.far))return{distance:c,point:Lu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Uu=new I,Iu=new I;class al extends bf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Uu.fromBufferAttribute(e,r),Iu.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Uu.distanceTo(Iu);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ol extends Ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nu=new Ee,pc=new il,za=new ir,ka=new I;class Wc extends Re{constructor(t=new Ie,e=new ol){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),za.radius+=s,t.ray.intersectsSphere(za)===!1)return;Nu.copy(r).invert(),pc.copy(t.ray).applyMatrix4(Nu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=n.index,l=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,_=d;g<_;g++){const m=c.getX(g);ka.fromBufferAttribute(l,m),Fu(ka,m,u,r,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,_=d;g<_;g++)ka.fromBufferAttribute(l,g),Fu(ka,g,u,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Fu(i,t,e,n,r,s,a){const o=pc.distanceSqToPoint(i);if(o<e){const u=new I;pc.closestPointToPoint(i,u),u.applyMatrix4(n);const c=r.ray.origin.distanceTo(u);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:u,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ef extends Ke{constructor(t,e,n,r,s,a,o,u,c){super(t,e,n,r,s,a,o,u,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xc extends Ke{constructor(t,e,n=tr,r,s,a,o=Sn,u=Sn,c,p=ss,l=1){if(p!==ss&&p!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:l};super(f,r,s,a,o,u,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qc extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class oa extends Ie{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],u=[],c=new I,p=new kt;a.push(0,0,0),o.push(0,0,1),u.push(.5,.5);for(let l=0,f=3;l<=e;l++,f+=3){const d=n+l/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),p.x=(a[f]/t+1)/2,p.y=(a[f+1]/t+1)/2,u.push(p.x,p.y)}for(let l=1;l<=e;l++)s.push(l,l+1,0);this.setIndex(s),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class gn extends Ie{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:u};const c=this;r=Math.floor(r),s=Math.floor(s);const p=[],l=[],f=[],d=[];let g=0;const _=[],m=n/2;let h=0;M(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(p),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function M(){const v=new I,y=new I;let b=0;const A=(e-t)/n;for(let C=0;C<=s;C++){const S=[],E=C/s,w=E*(e-t)+t;for(let L=0;L<=r;L++){const B=L/r,H=B*u+o,W=Math.sin(H),q=Math.cos(H);y.x=w*W,y.y=-E*n+m,y.z=w*q,l.push(y.x,y.y,y.z),v.set(W,A,q).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-E),S.push(g++)}_.push(S)}for(let C=0;C<r;C++)for(let S=0;S<s;S++){const E=_[S][C],w=_[S+1][C],L=_[S+1][C+1],B=_[S][C+1];(t>0||S!==0)&&(p.push(E,w,B),b+=3),(e>0||S!==s-1)&&(p.push(w,L,B),b+=3)}c.addGroup(h,b,0),h+=b}function x(v){const y=g,b=new kt,A=new I;let C=0;const S=v===!0?t:e,E=v===!0?1:-1;for(let L=1;L<=r;L++)l.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),g++;const w=g;for(let L=0;L<=r;L++){const H=L/r*u+o,W=Math.cos(H),q=Math.sin(H);A.x=S*q,A.y=m*E,A.z=S*W,l.push(A.x,A.y,A.z),f.push(0,E,0),b.x=W*.5+.5,b.y=q*.5*E+.5,d.push(b.x,b.y),g++}for(let L=0;L<r;L++){const B=y+L,H=w+L;v===!0?p.push(H,H+1,B):p.push(H+1,H,B),C+=3}c.addGroup(h,C,v===!0?1:2),h+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ll extends gn{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ll(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class la extends Ie{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],a=[];o(r),c(n),p(),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(s.slice(),3)),this.setAttribute("uv",new ne(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const x=new I,v=new I,y=new I;for(let b=0;b<e.length;b+=3)d(e[b+0],x),d(e[b+1],v),d(e[b+2],y),u(x,v,y,M)}function u(M,x,v,y){const b=y+1,A=[];for(let C=0;C<=b;C++){A[C]=[];const S=M.clone().lerp(v,C/b),E=x.clone().lerp(v,C/b),w=b-C;for(let L=0;L<=w;L++)L===0&&C===b?A[C][L]=S:A[C][L]=S.clone().lerp(E,L/w)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const E=Math.floor(S/2);S%2===0?(f(A[C][E+1]),f(A[C+1][E]),f(A[C][E])):(f(A[C][E+1]),f(A[C+1][E+1]),f(A[C+1][E]))}}function c(M){const x=new I;for(let v=0;v<s.length;v+=3)x.x=s[v+0],x.y=s[v+1],x.z=s[v+2],x.normalize().multiplyScalar(M),s[v+0]=x.x,s[v+1]=x.y,s[v+2]=x.z}function p(){const M=new I;for(let x=0;x<s.length;x+=3){M.x=s[x+0],M.y=s[x+1],M.z=s[x+2];const v=m(M)/2/Math.PI+.5,y=h(M)/Math.PI+.5;a.push(v,1-y)}g(),l()}function l(){for(let M=0;M<a.length;M+=6){const x=a[M+0],v=a[M+2],y=a[M+4],b=Math.max(x,v,y),A=Math.min(x,v,y);b>.9&&A<.1&&(x<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),y<.2&&(a[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function d(M,x){const v=M*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const M=new I,x=new I,v=new I,y=new I,b=new kt,A=new kt,C=new kt;for(let S=0,E=0;S<s.length;S+=9,E+=6){M.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),b.set(a[E+0],a[E+1]),A.set(a[E+2],a[E+3]),C.set(a[E+4],a[E+5]),y.copy(M).add(x).add(v).divideScalar(3);const w=m(y);_(b,E+0,M,w),_(A,E+2,x,w),_(C,E+4,v,w)}}function _(M,x,v,y){y<0&&M.x===1&&(a[x]=M.x-1),v.x===0&&v.z===0&&(a[x]=y/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function h(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new la(t.vertices,t.indices,t.radius,t.details)}}class cl extends la{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cl(t.radius,t.detail)}}class Rr extends la{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rr(t.radius,t.detail)}}class ca extends Ie{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=oe(r,0,Math.PI*2);const s=[],a=[],o=[],u=[],c=[],p=1/e,l=new I,f=new kt,d=new I,g=new I,_=new I;let m=0,h=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,h=t[M+1].y-t[M].y,d.x=h*1,d.y=-m,d.z=h*0,_.copy(d),d.normalize(),u.push(d.x,d.y,d.z);break;case t.length-1:u.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,h=t[M+1].y-t[M].y,d.x=h*1,d.y=-m,d.z=h*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),u.push(d.x,d.y,d.z),_.copy(g)}for(let M=0;M<=e;M++){const x=n+M*p*r,v=Math.sin(x),y=Math.cos(x);for(let b=0;b<=t.length-1;b++){l.x=t[b].x*v,l.y=t[b].y,l.z=t[b].x*y,a.push(l.x,l.y,l.z),f.x=M/e,f.y=b/(t.length-1),o.push(f.x,f.y);const A=u[3*b+0]*v,C=u[3*b+1],S=u[3*b+0]*y;c.push(A,C,S)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const v=x+M*t.length,y=v,b=v+t.length,A=v+t.length+1,C=v+1;s.push(y,b,C),s.push(A,C,b)}this.setIndex(s),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ca(t.points,t.segments,t.phiStart,t.phiLength)}}class bn extends Ie{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),u=Math.floor(r),c=o+1,p=u+1,l=t/o,f=e/u,d=[],g=[],_=[],m=[];for(let h=0;h<p;h++){const M=h*f-a;for(let x=0;x<c;x++){const v=x*l-s;g.push(v,-M,0),_.push(0,0,1),m.push(x/o),m.push(1-h/u)}}for(let h=0;h<u;h++)for(let M=0;M<o;M++){const x=M+c*h,v=M+c*(h+1),y=M+1+c*(h+1),b=M+1+c*h;d.push(x,v,b),d.push(v,y,b)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ua extends Ie{constructor(t=.5,e=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],u=[],c=[],p=[];let l=t;const f=(e-t)/r,d=new I,g=new kt;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const h=s+m/n*a;d.x=l*Math.cos(h),d.y=l*Math.sin(h),u.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,p.push(g.x,g.y)}l+=f}for(let _=0;_<r;_++){const m=_*(n+1);for(let h=0;h<n;h++){const M=h+m,x=M,v=M+n+1,y=M+n+2,b=M+1;o.push(x,v,b),o.push(v,y,b)}}this.setIndex(o),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Fi extends Ie{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const u=Math.min(a+o,Math.PI);let c=0;const p=[],l=new I,f=new I,d=[],g=[],_=[],m=[];for(let h=0;h<=n;h++){const M=[],x=h/n;let v=0;h===0&&a===0?v=.5/e:h===n&&u===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){const b=y/e;l.x=-t*Math.cos(r+b*s)*Math.sin(a+x*o),l.y=t*Math.cos(a+x*o),l.z=t*Math.sin(r+b*s)*Math.sin(a+x*o),g.push(l.x,l.y,l.z),f.copy(l).normalize(),_.push(f.x,f.y,f.z),m.push(b+v,1-x),M.push(c++)}p.push(M)}for(let h=0;h<n;h++)for(let M=0;M<e;M++){const x=p[h][M+1],v=p[h][M],y=p[h+1][M],b=p[h+1][M+1];(h!==0||a>0)&&d.push(x,v,b),(h!==n-1||u<Math.PI)&&d.push(v,y,b)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ci extends Ie{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],u=[],c=[],p=new I,l=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){const _=g/r*s,m=d/n*Math.PI*2;l.x=(t+e*Math.cos(m))*Math.cos(_),l.y=(t+e*Math.cos(m))*Math.sin(_),l.z=e*Math.sin(m),o.push(l.x,l.y,l.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),f.subVectors(l,p).normalize(),u.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){const _=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,h=(r+1)*(d-1)+g,M=(r+1)*d+g;a.push(_,m,M),a.push(m,h,M)}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class rn extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Tf extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wf extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ja={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Af{constructor(t,e,n){const r=this;let s=!1,a=0,o=0,u;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(p){o++,s===!1&&r.onStart!==void 0&&r.onStart(p,a,o),s=!0},this.itemEnd=function(p){a++,r.onProgress!==void 0&&r.onProgress(p,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,l){return c.push(p,l),this},this.removeHandler=function(p){const l=c.indexOf(p);return l!==-1&&c.splice(l,2),this},this.getHandler=function(p){for(let l=0,f=c.length;l<f;l+=2){const d=c[l],g=c[l+1];if(d.global&&(d.lastIndex=0),d.test(p))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Rf=new Af;class ul{constructor(t){this.manager=t!==void 0?t:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}ul.DEFAULT_MATERIAL_NAME="__DEFAULT";const $r=new WeakMap;class Cf extends ul{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ja.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let l=$r.get(a);l===void 0&&(l=[],$r.set(a,l)),l.push({onLoad:e,onError:r})}return a}const o=qs("img");function u(){p(),e&&e(this);const l=$r.get(this)||[];for(let f=0;f<l.length;f++){const d=l[f];d.onLoad&&d.onLoad(this)}$r.delete(this),s.manager.itemEnd(t)}function c(l){p(),r&&r(l),ja.remove(`image:${t}`);const f=$r.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(l)}$r.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function p(){o.removeEventListener("load",u,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",u,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ja.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class Yc extends ul{constructor(t){super(t)}load(t,e,n,r){const s=new Ke,a=new Cf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}}class jc extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $c extends jc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Xl=new Ee,Ou=new I,Bu=new I;class Qd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),Xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Kc extends kc{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,u=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=p*this.view.offsetY,u=o-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class tp extends Qd{constructor(){super(new Kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Go extends jc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new tp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Pf extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function zu(i,t,e,n){const r=ep(n);switch(e){case Pc:return i*t;case Jo:return i*t/r.components*r.byteLength;case Qo:return i*t/r.components*r.byteLength;case Lc:return i*t*2/r.components*r.byteLength;case tl:return i*t*2/r.components*r.byteLength;case Dc:return i*t*3/r.components*r.byteLength;case On:return i*t*4/r.components*r.byteLength;case el:return i*t*4/r.components*r.byteLength;case Ls:case Us:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Is:case Ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:case mo:return Math.max(i,16)*Math.max(t,8)/4;case ho:case po:return Math.max(i,8)*Math.max(t,8)/2;case go:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uo:case Io:case No:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fo:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bo:case zo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ep(i){switch(i){case ei:case wc:return{byteLength:1,components:1};case is:case Ac:case hs:return{byteLength:2,components:1};case Ko:case Zo:return{byteLength:2,components:4};case tr:case $o:case Jn:return{byteLength:4,components:1};case Rc:case Cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jo);function Df(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function np(i){const t=new WeakMap;function e(o,u){const c=o.array,p=o.usage,l=c.byteLength,f=i.createBuffer();i.bindBuffer(u,f),i.bufferData(u,c,p),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:l}}function n(o,u,c){const p=u.array,l=u.updateRanges;if(i.bindBuffer(c,o),l.length===0)i.bufferSubData(c,0,p);else{l.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<l.length;d++){const g=l[f],_=l[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,l[f]=_)}l.length=f+1;for(let d=0,g=l.length;d<g;d++){const _=l[d];i.bufferSubData(c,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const u=t.get(o);u&&(i.deleteBuffer(u.buffer),t.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const p=t.get(o);(!p||p.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,u));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,u),c.version=o.version}}return{get:r,remove:s,update:a}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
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
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,_p=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wp=`#define PI 3.141592653589793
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
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Up="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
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
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,em=`struct PhysicalMaterial {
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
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
}`,c0=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define DISTANCE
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
}`,h0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#define LAMBERT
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
}`,x0=`#define LAMBERT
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
}`,M0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,b0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,T0=`#define PHONG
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
}`,w0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,C0=`#define TOON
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
}`,P0=`uniform float size;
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
}`,D0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,U0=`uniform vec3 color;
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
}`,I0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:ip,alphahash_pars_fragment:rp,alphamap_fragment:sp,alphamap_pars_fragment:ap,alphatest_fragment:op,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:up,batching_pars_vertex:hp,batching_vertex:fp,begin_vertex:dp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:_p,clipping_planes_fragment:vp,clipping_planes_pars_fragment:xp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:yp,color_fragment:Sp,color_pars_fragment:bp,color_pars_vertex:Ep,color_vertex:Tp,common:wp,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Cp,displacementmap_vertex:Pp,emissivemap_fragment:Dp,emissivemap_pars_fragment:Lp,colorspace_fragment:Up,colorspace_pars_fragment:Ip,envmap_fragment:Np,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Op,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:$p,envmap_vertex:zp,fog_vertex:kp,fog_pars_vertex:Vp,fog_fragment:Hp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Xp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:Yp,lights_pars_begin:jp,lights_toon_fragment:Kp,lights_toon_pars_fragment:Zp,lights_phong_fragment:Jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:tm,lights_physical_pars_fragment:em,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:rm,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:um,map_particle_fragment:hm,map_particle_pars_fragment:fm,metalnessmap_fragment:dm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:_m,morphtarget_pars_vertex:vm,morphtarget_vertex:xm,normal_fragment_begin:Mm,normal_fragment_maps:ym,normal_pars_fragment:Sm,normal_pars_vertex:bm,normal_vertex:Em,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Pm,packing:Dm,premultiplied_alpha_fragment:Lm,project_vertex:Um,dithering_fragment:Im,dithering_pars_fragment:Nm,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:zm,shadowmap_vertex:km,shadowmask_pars_fragment:Vm,skinbase_vertex:Hm,skinning_pars_vertex:Gm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:Ym,tonemapping_fragment:jm,tonemapping_pars_fragment:$m,transmission_fragment:Km,transmission_pars_fragment:Zm,uv_pars_fragment:Jm,uv_pars_vertex:Qm,uv_vertex:t0,worldpos_vertex:e0,background_vert:n0,background_frag:i0,backgroundCube_vert:r0,backgroundCube_frag:s0,cube_vert:a0,cube_frag:o0,depth_vert:l0,depth_frag:c0,distanceRGBA_vert:u0,distanceRGBA_frag:h0,equirect_vert:f0,equirect_frag:d0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:_0,meshlambert_vert:v0,meshlambert_frag:x0,meshmatcap_vert:M0,meshmatcap_frag:y0,meshnormal_vert:S0,meshnormal_frag:b0,meshphong_vert:E0,meshphong_frag:T0,meshphysical_vert:w0,meshphysical_frag:A0,meshtoon_vert:R0,meshtoon_frag:C0,points_vert:P0,points_frag:D0,shadow_vert:L0,shadow_frag:U0,sprite_vert:I0,sprite_frag:N0},dt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},jn={basic:{uniforms:mn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:mn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:mn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:mn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:mn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:mn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:mn([dt.points,dt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:mn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:mn([dt.common,dt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:mn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:mn([dt.sprite,dt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:mn([dt.common,dt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:mn([dt.lights,dt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};jn.physical={uniforms:mn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Va={r:0,b:0,g:0},ur=new Vn,F0=new Ee;function O0(i,t,e,n,r,s,a){const o=new Wt(0);let u=s===!0?0:1,c,p,l=null,f=0,d=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const y=g(x);y===null?h(o,u):y&&y.isColor&&(h(y,1),v=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const y=g(v);y&&(y.isCubeTexture||y.mapping===ra)?(p===void 0&&(p=new ke(new Ii(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:os(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(b,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),ur.copy(v.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),p.material.uniforms.envMap.value=y,p.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler(ur)),p.material.toneMapped=de.getTransfer(y.colorSpace)!==Se,(l!==y||f!==y.version||d!==i.toneMapping)&&(p.material.needsUpdate=!0,l=y,f=y.version,d=i.toneMapping),p.layers.enableAll(),x.unshift(p,p.geometry,p.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ke(new bn(2,2),new Dn({name:"BackgroundMaterial",uniforms:os(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=de.getTransfer(y.colorSpace)!==Se,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(l!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function h(x,v){x.getRGB(Va,gf(i)),n.buffers.color.setClear(Va.r,Va.g,Va.b,v,a)}function M(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),u=v,h(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(x){u=x,h(o,u)},render:_,addToRenderList:m,dispose:M}}function B0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(E,w,L,B,H){let W=!1;const q=l(B,L,w);s!==q&&(s=q,c(s.object)),W=d(E,B,L,H),W&&g(E,B,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(E,w,L,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function u(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function p(E){return i.deleteVertexArray(E)}function l(E,w,L){const B=L.wireframe===!0;let H=n[E.id];H===void 0&&(H={},n[E.id]=H);let W=H[w.id];W===void 0&&(W={},H[w.id]=W);let q=W[B];return q===void 0&&(q=f(u()),W[B]=q),q}function f(E){const w=[],L=[],B=[];for(let H=0;H<e;H++)w[H]=0,L[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:B,object:E,attributes:{},index:null}}function d(E,w,L,B){const H=s.attributes,W=w.attributes;let q=0;const F=L.getAttributes();for(const z in F)if(F[z].location>=0){const st=H[z];let lt=W[z];if(lt===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(lt=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(lt=E.instanceColor)),st===void 0||st.attribute!==lt||lt&&st.data!==lt.data)return!0;q++}return s.attributesNum!==q||s.index!==B}function g(E,w,L,B){const H={},W=w.attributes;let q=0;const F=L.getAttributes();for(const z in F)if(F[z].location>=0){let st=W[z];st===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(st=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(st=E.instanceColor));const lt={};lt.attribute=st,st&&st.data&&(lt.data=st.data),H[z]=lt,q++}s.attributes=H,s.attributesNum=q,s.index=B}function _(){const E=s.newAttributes;for(let w=0,L=E.length;w<L;w++)E[w]=0}function m(E){h(E,0)}function h(E,w){const L=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;L[E]=1,B[E]===0&&(i.enableVertexAttribArray(E),B[E]=1),H[E]!==w&&(i.vertexAttribDivisor(E,w),H[E]=w)}function M(){const E=s.newAttributes,w=s.enabledAttributes;for(let L=0,B=w.length;L<B;L++)w[L]!==E[L]&&(i.disableVertexAttribArray(L),w[L]=0)}function x(E,w,L,B,H,W,q){q===!0?i.vertexAttribIPointer(E,w,L,H,W):i.vertexAttribPointer(E,w,L,B,H,W)}function v(E,w,L,B){_();const H=B.attributes,W=L.getAttributes(),q=w.defaultAttributeValues;for(const F in W){const z=W[F];if(z.location>=0){let Z=H[F];if(Z===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),Z!==void 0){const st=Z.normalized,lt=Z.itemSize,Ft=t.get(Z);if(Ft===void 0)continue;const le=Ft.buffer,Ht=Ft.type,ie=Ft.bytesPerElement,X=Ht===i.INT||Ht===i.UNSIGNED_INT||Z.gpuType===$o;if(Z.isInterleavedBufferAttribute){const $=Z.data,pt=$.stride,vt=Z.offset;if($.isInstancedInterleavedBuffer){for(let Tt=0;Tt<z.locationSize;Tt++)h(z.location+Tt,$.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Tt=0;Tt<z.locationSize;Tt++)m(z.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Tt=0;Tt<z.locationSize;Tt++)x(z.location+Tt,lt/z.locationSize,Ht,st,pt*ie,(vt+lt/z.locationSize*Tt)*ie,X)}else{if(Z.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)h(z.location+$,Z.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let $=0;$<z.locationSize;$++)m(z.location+$);i.bindBuffer(i.ARRAY_BUFFER,le);for(let $=0;$<z.locationSize;$++)x(z.location+$,lt/z.locationSize,Ht,st,lt*ie,lt/z.locationSize*$*ie,X)}}else if(q!==void 0){const st=q[F];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(z.location,st);break;case 3:i.vertexAttrib3fv(z.location,st);break;case 4:i.vertexAttrib4fv(z.location,st);break;default:i.vertexAttrib1fv(z.location,st)}}}}M()}function y(){C();for(const E in n){const w=n[E];for(const L in w){const B=w[L];for(const H in B)p(B[H].object),delete B[H];delete w[L]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;const w=n[E.id];for(const L in w){const B=w[L];for(const H in B)p(B[H].object),delete B[H];delete w[L]}delete n[E.id]}function A(E){for(const w in n){const L=n[w];if(L[E.id]===void 0)continue;const B=L[E.id];for(const H in B)p(B[H].object),delete B[H];delete L[E.id]}}function C(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function z0(i,t,e){let n;function r(c){n=c}function s(c,p){i.drawArrays(n,c,p),e.update(p,n,1)}function a(c,p,l){l!==0&&(i.drawArraysInstanced(n,c,p,l),e.update(p,n,l))}function o(c,p,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,p,0,l);let d=0;for(let g=0;g<l;g++)d+=p[g];e.update(d,n,1)}function u(c,p,l,f){if(l===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],p[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,p,0,f,0,l);let g=0;for(let _=0;_<l;_++)g+=p[_]*f[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function k0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==On&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ei&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Jn&&!C)}function u(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const p=u(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);const l=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:y,maxSamples:b}}function V0(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new Xi,o=new Kt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const d=l.length!==0||f||n!==0||r;return r=f,n=l.length,d},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(l,f){e=p(l,f,0)},this.setState=function(l,f,d){const g=l.clippingPlanes,_=l.clipIntersection,m=l.clipShadows,h=i.get(l);if(!r||g===null||g.length===0||s&&!m)s?p(null):c();else{const M=s?0:n,x=M*4;let v=h.clippingState||null;u.value=v,v=p(g,f,x,d);for(let y=0;y!==x;++y)v[y]=e[y];h.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(l,f,d,g){const _=l!==null?l.length:0;let m=null;if(_!==0){if(m=u.value,g!==!0||m===null){const h=d+_*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<h)&&(m=new Float32Array(h));for(let x=0,v=d;x!==_;++x,v+=4)a.copy(l[x]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}u.value=m,u.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function H0(i){let t=new WeakMap;function e(a,o){return o===co?a.mapping=Tr:o===uo&&(a.mapping=wr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===co||o===uo)if(t.has(a)){const u=t.get(a).texture;return e(u,a.mapping)}else{const u=a.image;if(u&&u.height>0){const c=new xf(u.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const u=t.get(o);u!==void 0&&(t.delete(o),u.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ts=4,ku=[.125,.215,.35,.446,.526,.582],_r=20,ql=new Kc,Vu=new Wt;let Yl=null,jl=0,$l=0,Kl=!1;const gr=(1+Math.sqrt(5))/2,Kr=1/gr,Hu=[new I(-gr,Kr,0),new I(gr,Kr,0),new I(-Kr,0,gr),new I(Kr,0,gr),new I(0,gr,-Kr),new I(0,gr,Kr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],G0=new I;class mc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=G0}=s;Yl=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(t,n,r,u,o),e>0&&this._blur(u,0,0,e),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yl,jl,$l),this._renderer.xr.enabled=Kl,t.scissorTest=!1,Ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tr||t.mapping===wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yl=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:hs,format:On,colorSpace:Ar,depthBuffer:!1},r=Gu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W0(s)),this._blurMaterial=X0(s,t,e)}return r}_compileMaterial(t){const e=new ke(this._lodPlanes[0],t);this._renderer.compile(e,ql)}_sceneToCubeUV(t,e,n,r,s){const u=new An(90,1,e,n),c=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,d=l.toneMapping;l.getClearColor(Vu),l.toneMapping=bi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));const _=new ze({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new ke(new Ii,_);let h=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,h=!0):(_.color.copy(Vu),h=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(u.up.set(0,c[x],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+p[x],s.y,s.z)):v===1?(u.up.set(0,0,c[x]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+p[x],s.z)):(u.up.set(0,c[x],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+p[x]));const y=this._cubeSize;Ha(r,v*y,x>2?y:0,y,y),l.setRenderTarget(r),h&&l.render(m,u),l.render(t,u)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=d,l.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Tr||t.mapping===wr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new ke(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const u=this._cubeSize;Ha(e,0,0,3*u,2*u),n.setRenderTarget(e),n.render(a,ql)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Hu[(r-s-1)%Hu.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const u=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,l=new ke(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*_r-1),_=s/g,m=isFinite(s)?1+Math.floor(p*_):_r;m>_r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_r}`);const h=[];let M=0;for(let A=0;A<_r;++A){const C=A/_,S=Math.exp(-C*C/2);h.push(S),A===0?M+=S:A<m&&(M+=2*S)}for(let A=0;A<h.length;A++)h[A]=h[A]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const v=this._sizeLods[r],y=3*v*(r>x-ts?r-x+ts:0),b=4*(this._cubeSize-v);Ha(e,y,b,3*v,2*v),u.setRenderTarget(e),u.render(l,ql)}}function W0(i){const t=[],e=[],n=[];let r=i;const s=i-ts+1+ku.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let u=1/o;a>i-ts?u=ku[a-i+ts-1]:a===0&&(u=0),n.push(u);const c=1/(o-2),p=-c,l=1+c,f=[p,p,l,p,l,l,p,p,l,l,p,l],d=6,g=6,_=3,m=2,h=1,M=new Float32Array(_*g*d),x=new Float32Array(m*g*d),v=new Float32Array(h*g*d);for(let b=0;b<d;b++){const A=b%3*2/3-1,C=b>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];M.set(S,_*g*b),x.set(f,m*g*b);const E=[b,b,b,b,b,b];v.set(E,h*g*b)}const y=new Ie;y.setAttribute("position",new _n(M,_)),y.setAttribute("uv",new _n(x,m)),y.setAttribute("faceIndex",new _n(v,h)),t.push(y),r>ts&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gu(i,t,e){const n=new er(i,t,e);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ha(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function X0(i,t,e){const n=new Float32Array(_r),r=new I(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Wu(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Xu(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function q0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const u=o.mapping,c=u===co||u===uo,p=u===Tr||u===wr;if(c||p){let l=t.get(o);const f=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new mc(i)),l=c?e.fromEquirectangular(o,l):e.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),l.texture;if(l!==void 0)return l.texture;{const d=o.image;return c&&d&&d.height>0||p&&d&&r(d)?(e===null&&(e=new mc(i)),l=c?e.fromEquirectangular(o):e.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),o.addEventListener("dispose",s),l.texture):null}}}return o}function r(o){let u=0;const c=6;for(let p=0;p<c;p++)o[p]!==void 0&&u++;return u===c}function s(o){const u=o.target;u.removeEventListener("dispose",s);const c=t.get(u);c!==void 0&&(t.delete(u),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Y0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function j0(i,t,e,n){const r={},s=new WeakMap;function a(l){const f=l.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(l,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function u(l){const f=l.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(l){const f=[],d=l.index,g=l.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let x=0,v=M.length;x<v;x+=3){const y=M[x+0],b=M[x+1],A=M[x+2];f.push(y,b,b,A,A,y)}}else if(g!==void 0){const M=g.array;_=g.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const y=x+0,b=x+1,A=x+2;f.push(y,b,b,A,A,y)}}else return;const m=new(uf(f)?zc:Bc)(f,1);m.version=_;const h=s.get(l);h&&t.remove(h),s.set(l,m)}function p(l){const f=s.get(l);if(f){const d=l.index;d!==null&&f.version<d.version&&c(l)}else c(l);return s.get(l)}return{get:o,update:u,getWireframeAttribute:p}}function $0(i,t,e){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function u(f,d){i.drawElements(n,d,s,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*a,g),e.update(d,n,g))}function p(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let h=0;h<g;h++)m+=d[h];e.update(m,n,1)}function l(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)c(f[h]/a,d[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,g);let h=0;for(let M=0;M<g;M++)h+=d[M]*_[M];e.update(h,n,1)}}this.setMode=r,this.setIndex=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=l}function K0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Z0(i,t,e){const n=new WeakMap,r=new Be;function s(a,o,u){const c=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=p!==void 0?p.length:0;let f=n.get(o);if(f===void 0||f.count!==l){let E=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",E)};var d=E;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let y=o.attributes.position.count*v,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const A=new Float32Array(y*b*4*l),C=new Fc(A,y,b,l);C.type=Jn,C.needsUpdate=!0;const S=v*4;for(let w=0;w<l;w++){const L=h[w],B=M[w],H=x[w],W=y*b*4*w;for(let q=0;q<L.count;q++){const F=q*S;g===!0&&(r.fromBufferAttribute(L,q),A[W+F+0]=r.x,A[W+F+1]=r.y,A[W+F+2]=r.z,A[W+F+3]=0),_===!0&&(r.fromBufferAttribute(B,q),A[W+F+4]=r.x,A[W+F+5]=r.y,A[W+F+6]=r.z,A[W+F+7]=0),m===!0&&(r.fromBufferAttribute(H,q),A[W+F+8]=r.x,A[W+F+9]=r.y,A[W+F+10]=r.z,A[W+F+11]=H.itemSize===4?r.w:1)}}f={count:l,texture:C,size:new kt(y,b)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",c)}u.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function J0(i,t,e,n){let r=new WeakMap;function s(u){const c=n.render.frame,p=u.geometry,l=t.get(u,p);if(r.get(l)!==c&&(t.update(l),r.set(l,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),r.get(u)!==c&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return l}function a(){r=new WeakMap}function o(u){const c=u.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Lf=new Ke,qu=new Xc(1,1),Uf=new Fc,If=new pf,Nf=new Vc,Yu=[],ju=[],$u=new Float32Array(16),Ku=new Float32Array(9),Zu=new Float32Array(4);function fs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Yu[r];if(s===void 0&&(s=new Float32Array(r),Yu[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hl(i,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Q0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function ig(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),Je(e,n)}}function rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Ku.set(n),i.uniformMatrix3fv(this.addr,!1,Ku),Je(e,n)}}function sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;$u.set(n),i.uniformMatrix4fv(this.addr,!1,$u),Je(e,n)}}function ag(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function ug(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function pg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(qu.compareFunction=Ic,s=qu):s=Lf,e.setTexture2D(t||s,r)}function mg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||If,r)}function gg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Nf,r)}function _g(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Uf,r)}function vg(i){switch(i){case 5126:return Q0;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return rg;case 35676:return sg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return ug;case 36294:return hg;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return _g}}function xg(i,t){i.uniform1fv(this.addr,t)}function Mg(i,t){const e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function yg(i,t){const e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function Sg(i,t){const e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function bg(i,t){const e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Eg(i,t){const e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tg(i,t){const e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wg(i,t){i.uniform1iv(this.addr,t)}function Ag(i,t){i.uniform2iv(this.addr,t)}function Rg(i,t){i.uniform3iv(this.addr,t)}function Cg(i,t){i.uniform4iv(this.addr,t)}function Pg(i,t){i.uniform1uiv(this.addr,t)}function Dg(i,t){i.uniform2uiv(this.addr,t)}function Lg(i,t){i.uniform3uiv(this.addr,t)}function Ug(i,t){i.uniform4uiv(this.addr,t)}function Ig(i,t,e){const n=this.cache,r=t.length,s=hl(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Lf,s[a])}function Ng(i,t,e){const n=this.cache,r=t.length,s=hl(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||If,s[a])}function Fg(i,t,e){const n=this.cache,r=t.length,s=hl(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Nf,s[a])}function Og(i,t,e){const n=this.cache,r=t.length,s=hl(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Uf,s[a])}function Bg(i){switch(i){case 5126:return xg;case 35664:return Mg;case 35665:return yg;case 35666:return Sg;case 35674:return bg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return wg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Dg;case 36295:return Lg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}class zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}}class kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bg(e.type)}}class Vg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const Zl=/(\w+)(\])?(\[|\.)?/g;function Ju(i,t){i.seq.push(t),i.map[t.id]=t}function Hg(i,t,e){const n=i.name,r=n.length;for(Zl.lastIndex=0;;){const s=Zl.exec(n),a=Zl.lastIndex;let o=s[1];const u=s[2]==="]",c=s[3];if(u&&(o=o|0),c===void 0||c==="["&&a+2===r){Ju(e,c===void 0?new zg(o,i,t):new kg(o,i,t));break}else{let l=e.map[o];l===void 0&&(l=new Vg(o),Ju(e,l)),e=l}}}class $a{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Hg(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],u=n[o.id];u.needsUpdate!==!1&&o.setValue(t,u.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function Qu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Gg=37297;let Wg=0;function Xg(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const th=new Kt;function qg(i){de._getMatrix(th,de.workingColorSpace,i);const t=`mat3( ${th.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Gs:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function eh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Xg(i.getShaderSource(t),o)}else return s}function Yg(i,t){const e=qg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jg(i,t){let e;switch(t){case Xh:e="Linear";break;case qh:e="Reinhard";break;case Yh:e="Cineon";break;case jh:e="ACESFilmic";break;case Kh:e="AgX";break;case Zh:e="Neutral";break;case $h:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ga=new I;function $g(){de.getLuminanceCoefficients(Ga);const i=Ga.x.toFixed(4),t=Ga.y.toFixed(4),e=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function Zg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ps(i){return i!==""}function nh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ih(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(Qg,e_)}const t_=new Map;function e_(i,t){let e=Zt[t];if(e===void 0){const n=t_.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}const n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(i){return i.replace(n_,i_)}function i_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function sh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function r_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function s_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Tr:case wr:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function a_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===wr&&(t="ENVMAP_MODE_REFRACTION"),t}function o_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:t="ENVMAP_BLENDING_MULTIPLY";break;case Gh:t="ENVMAP_BLENDING_MIX";break;case Wh:t="ENVMAP_BLENDING_ADD";break}return t}function l_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function c_(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const u=r_(e),c=s_(e),p=a_(e),l=o_(e),f=l_(e),d=Kg(e),g=Zg(s),_=r.createProgram();let m,h,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ps).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ps).join(`
`),h.length>0&&(h+=`
`)):(m=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),h=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==bi?jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),$g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ps).join(`
`)),a=gc(a),a=nh(a,e),a=ih(a,e),o=gc(o),o=nh(o,e),o=ih(o,e),a=rh(a),o=rh(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=M+m+a,v=M+h+o,y=Qu(r,r.VERTEX_SHADER,x),b=Qu(r,r.FRAGMENT_SHADER,v);r.attachShader(_,y),r.attachShader(_,b),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(w){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(_)||"",B=r.getShaderInfoLog(y)||"",H=r.getShaderInfoLog(b)||"",W=L.trim(),q=B.trim(),F=H.trim();let z=!0,Z=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,y,b);else{const st=eh(r,y,"vertex"),lt=eh(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+W+`
`+st+`
`+lt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(q===""||F==="")&&(Z=!1);Z&&(w.diagnostics={runnable:z,programLog:W,vertexShader:{log:q,prefix:m},fragmentShader:{log:F,prefix:h}})}r.deleteShader(y),r.deleteShader(b),C=new $a(r,_),S=Jg(r,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,Gg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=b,this}let u_=0;class h_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new f_(t),e.set(t,n)),n}}class f_{constructor(t){this.id=u_++,this.code=t,this.usedTimes=0}}function d_(i,t,e,n,r,s,a){const o=new Oc,u=new h_,c=new Set,p=[],l=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,E,w,L,B){const H=L.fog,W=B.geometry,q=S.isMeshStandardMaterial?L.environment:null,F=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),z=F&&F.mapping===ra?F.image.height:null,Z=g[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const st=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,lt=st!==void 0?st.length:0;let Ft=0;W.morphAttributes.position!==void 0&&(Ft=1),W.morphAttributes.normal!==void 0&&(Ft=2),W.morphAttributes.color!==void 0&&(Ft=3);let le,Ht,ie,X;if(Z){const ce=jn[Z];le=ce.vertexShader,Ht=ce.fragmentShader}else le=S.vertexShader,Ht=S.fragmentShader,u.update(S),ie=u.getVertexShaderID(S),X=u.getFragmentShaderID(S);const $=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),vt=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,wt=!!S.map,Te=!!S.matcap,D=!!F,me=!!S.aoMap,Bt=!!S.lightMap,Dt=!!S.bumpMap,bt=!!S.normalMap,re=!!S.displacementMap,Mt=!!S.emissiveMap,jt=!!S.metalnessMap,Ve=!!S.roughnessMap,Le=S.anisotropy>0,P=S.clearcoat>0,T=S.dispersion>0,k=S.iridescence>0,j=S.sheen>0,J=S.transmission>0,Y=Le&&!!S.anisotropyMap,Ct=P&&!!S.clearcoatMap,rt=P&&!!S.clearcoatNormalMap,St=P&&!!S.clearcoatRoughnessMap,At=k&&!!S.iridescenceMap,nt=k&&!!S.iridescenceThicknessMap,ht=j&&!!S.sheenColorMap,Lt=j&&!!S.sheenRoughnessMap,Pt=!!S.specularMap,ft=!!S.specularColorMap,qt=!!S.specularIntensityMap,U=J&&!!S.transmissionMap,Q=J&&!!S.thicknessMap,ct=!!S.gradientMap,gt=!!S.alphaMap,tt=S.alphaTest>0,K=!!S.alphaHash,Rt=!!S.extensions;let Xt=bi;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Xt=i.toneMapping);const pe={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:le,fragmentShader:Ht,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:vt,instancingColor:vt&&B.instanceColor!==null,instancingMorph:vt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ar,alphaToCoverage:!!S.alphaToCoverage,map:wt,matcap:Te,envMap:D,envMapMode:D&&F.mapping,envMapCubeUVHeight:z,aoMap:me,lightMap:Bt,bumpMap:Dt,normalMap:bt,displacementMap:f&&re,emissiveMap:Mt,normalMapObjectSpace:bt&&S.normalMapType===ef,normalMapTangentSpace:bt&&S.normalMapType===Uc,metalnessMap:jt,roughnessMap:Ve,anisotropy:Le,anisotropyMap:Y,clearcoat:P,clearcoatMap:Ct,clearcoatNormalMap:rt,clearcoatRoughnessMap:St,dispersion:T,iridescence:k,iridescenceMap:At,iridescenceThicknessMap:nt,sheen:j,sheenColorMap:ht,sheenRoughnessMap:Lt,specularMap:Pt,specularColorMap:ft,specularIntensityMap:qt,transmission:J,transmissionMap:U,thicknessMap:Q,gradientMap:ct,opaque:S.transparent===!1&&S.blending===Sr&&S.alphaToCoverage===!1,alphaMap:gt,alphaTest:tt,alphaHash:K,combine:S.combine,mapUv:wt&&_(S.map.channel),aoMapUv:me&&_(S.aoMap.channel),lightMapUv:Bt&&_(S.lightMap.channel),bumpMapUv:Dt&&_(S.bumpMap.channel),normalMapUv:bt&&_(S.normalMap.channel),displacementMapUv:re&&_(S.displacementMap.channel),emissiveMapUv:Mt&&_(S.emissiveMap.channel),metalnessMapUv:jt&&_(S.metalnessMap.channel),roughnessMapUv:Ve&&_(S.roughnessMap.channel),anisotropyMapUv:Y&&_(S.anisotropyMap.channel),clearcoatMapUv:Ct&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:rt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(S.sheenRoughnessMap.channel),specularMapUv:Pt&&_(S.specularMap.channel),specularColorMapUv:ft&&_(S.specularColorMap.channel),specularIntensityMapUv:qt&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:Q&&_(S.thicknessMap.channel),alphaMapUv:gt&&_(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(bt||Le),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(wt||gt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:pt,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Ft,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:wt&&S.map.isVideoTexture===!0&&de.getTransfer(S.map.colorSpace)===Se,decodeVideoTextureEmissive:Mt&&S.emissiveMap.isVideoTexture===!0&&de.getTransfer(S.emissiveMap.colorSpace)===Se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xe,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Rt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&S.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function h(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const w in S.defines)E.push(w),E.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(M(E,S),x(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function M(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function x(S,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const E=g[S.type];let w;if(E){const L=jn[E];w=_f.clone(L.uniforms)}else w=S.uniforms;return w}function y(S,E){let w;for(let L=0,B=p.length;L<B;L++){const H=p[L];if(H.cacheKey===E){w=H,++w.usedTimes;break}}return w===void 0&&(w=new c_(i,E,S,s),p.push(w)),w}function b(S){if(--S.usedTimes===0){const E=p.indexOf(S);p[E]=p[p.length-1],p.pop(),S.destroy()}}function A(S){u.remove(S)}function C(){u.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:A,programs:p,dispose:C}}function p_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,u){i.get(a)[o]=u}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function m_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function oh(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(l,f,d,g,_,m){let h=i[t];return h===void 0?(h={id:l.id,object:l,geometry:f,material:d,groupOrder:g,renderOrder:l.renderOrder,z:_,group:m},i[t]=h):(h.id=l.id,h.object=l,h.geometry=f,h.material=d,h.groupOrder=g,h.renderOrder=l.renderOrder,h.z=_,h.group=m),t++,h}function o(l,f,d,g,_,m){const h=a(l,f,d,g,_,m);d.transmission>0?n.push(h):d.transparent===!0?r.push(h):e.push(h)}function u(l,f,d,g,_,m){const h=a(l,f,d,g,_,m);d.transmission>0?n.unshift(h):d.transparent===!0?r.unshift(h):e.unshift(h)}function c(l,f){e.length>1&&e.sort(l||m_),n.length>1&&n.sort(f||ah),r.length>1&&r.sort(f||ah)}function p(){for(let l=t,f=i.length;l<f;l++){const d=i[l];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:u,finish:p,sort:c}}function g_(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new oh,i.set(n,[a])):r>=s.length?(a=new oh,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function __(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Wt};break;case"SpotLight":e={position:new I,direction:new I,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function v_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let x_=0;function M_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y_(i){const t=new __,e=v_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const r=new I,s=new Ee,a=new Ee;function o(c){let p=0,l=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,h=0,M=0,x=0,v=0,y=0,b=0,A=0;c.sort(M_);for(let S=0,E=c.length;S<E;S++){const w=c[S],L=w.color,B=w.intensity,H=w.distance,W=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)p+=L.r*B,l+=L.g*B,f+=L.b*B;else if(w.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(w.sh.coefficients[q],B);A++}else if(w.isDirectionalLight){const q=t.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const F=w.shadow,z=e.get(w);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=w.shadow.matrix,M++}n.directional[d]=q,d++}else if(w.isSpotLight){const q=t.get(w);q.position.setFromMatrixPosition(w.matrixWorld),q.color.copy(L).multiplyScalar(B),q.distance=H,q.coneCos=Math.cos(w.angle),q.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),q.decay=w.decay,n.spot[_]=q;const F=w.shadow;if(w.map&&(n.spotLightMap[y]=w.map,y++,F.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[_]=F.matrix,w.castShadow){const z=e.get(w);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=W,v++}_++}else if(w.isRectAreaLight){const q=t.get(w);q.color.copy(L).multiplyScalar(B),q.halfWidth.set(w.width*.5,0,0),q.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=q,m++}else if(w.isPointLight){const q=t.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity),q.distance=w.distance,q.decay=w.decay,w.castShadow){const F=w.shadow,z=e.get(w);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=w.shadow.matrix,x++}n.point[g]=q,g++}else if(w.isHemisphereLight){const q=t.get(w);q.skyColor.copy(w.color).multiplyScalar(B),q.groundColor.copy(w.groundColor).multiplyScalar(B),n.hemi[h]=q,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=l,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==h||C.numDirectionalShadows!==M||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==y||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=h,C.numDirectionalShadows=M,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=y,C.numLightProbes=A,n.version=x_++)}function u(c,p){let l=0,f=0,d=0,g=0,_=0;const m=p.matrixWorldInverse;for(let h=0,M=c.length;h<M;h++){const x=c[h];if(x.isDirectionalLight){const v=n.directional[l];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),l++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:u,state:n}}function lh(i){const t=new y_(i),e=[],n=[];function r(p){c.camera=p,e.length=0,n.length=0}function s(p){e.push(p)}function a(p){n.push(p)}function o(){t.setup(e)}function u(p){t.setupView(e,p)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:a}}function S_(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new lh(i),t.set(r,[o])):s>=a.length?(o=new lh(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`;function T_(i,t,e){let n=new sl;const r=new kt,s=new kt,a=new Be,o=new Tf({depthPacking:tf}),u=new wf,c={},p=e.maxTextureSize,l={[Ri]:nn,[nn]:Ri,[Xe]:Xe},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:b_,fragmentShader:E_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ie;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ke(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bc;let h=this.type;this.render=function(b,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),E=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),L=i.state;L.setBlending(li),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const B=h!==ii&&this.type===ii,H=h===ii&&this.type!==ii;for(let W=0,q=b.length;W<q;W++){const F=b[W],z=F.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const Z=z.getFrameExtents();if(r.multiply(Z),s.copy(z.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/Z.x),r.x=s.x*Z.x,z.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/Z.y),r.y=s.y*Z.y,z.mapSize.y=s.y)),z.map===null||B===!0||H===!0){const lt=this.type!==ii?{minFilter:Sn,magFilter:Sn}:{};z.map!==null&&z.map.dispose(),z.map=new er(r.x,r.y,lt),z.map.texture.name=F.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const st=z.getViewportCount();for(let lt=0;lt<st;lt++){const Ft=z.getViewport(lt);a.set(s.x*Ft.x,s.y*Ft.y,s.x*Ft.z,s.y*Ft.w),L.viewport(a),z.updateMatrices(F,lt),n=z.getFrustum(),v(A,C,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===ii&&M(z,C),z.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(S,E,w)};function M(b,A){const C=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new er(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,C,d,_,null)}function x(b,A,C,S){let E=null;const w=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)E=w;else if(E=C.isPointLight===!0?u:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=E.uuid,B=A.uuid;let H=c[L];H===void 0&&(H={},c[L]=H);let W=H[B];W===void 0&&(W=E.clone(),H[B]=W,A.addEventListener("dispose",y)),E=W}if(E.visible=A.visible,E.wireframe=A.wireframe,S===ii?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:l[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const L=i.properties.get(E);L.light=C}return E}function v(b,A,C,S,E){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===ii)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const B=t.update(b),H=b.material;if(Array.isArray(H)){const W=B.groups;for(let q=0,F=W.length;q<F;q++){const z=W[q],Z=H[z.materialIndex];if(Z&&Z.visible){const st=x(b,Z,S,E);b.onBeforeShadow(i,b,A,C,B,st,z),i.renderBufferDirect(C,null,B,st,b,z),b.onAfterShadow(i,b,A,C,B,st,z)}}}else if(H.visible){const W=x(b,H,S,E);b.onBeforeShadow(i,b,A,C,B,W,null),i.renderBufferDirect(C,null,B,W,b,null),b.onAfterShadow(i,b,A,C,B,W,null)}}const L=b.children;for(let B=0,H=L.length;B<H;B++)v(L[B],A,C,S,E)}function y(b){b.target.removeEventListener("dispose",y);for(const C in c){const S=c[C],E=b.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const w_={[no]:io,[ro]:oo,[so]:lo,[Er]:ao,[io]:no,[oo]:ro,[lo]:so,[ao]:Er};function A_(i,t){function e(){let U=!1;const Q=new Be;let ct=null;const gt=new Be(0,0,0,0);return{setMask:function(tt){ct!==tt&&!U&&(i.colorMask(tt,tt,tt,tt),ct=tt)},setLocked:function(tt){U=tt},setClear:function(tt,K,Rt,Xt,pe){pe===!0&&(tt*=Xt,K*=Xt,Rt*=Xt),Q.set(tt,K,Rt,Xt),gt.equals(Q)===!1&&(i.clearColor(tt,K,Rt,Xt),gt.copy(Q))},reset:function(){U=!1,ct=null,gt.set(-1,0,0,0)}}}function n(){let U=!1,Q=!1,ct=null,gt=null,tt=null;return{setReversed:function(K){if(Q!==K){const Rt=t.get("EXT_clip_control");K?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),Q=K;const Xt=tt;tt=null,this.setClear(Xt)}},getReversed:function(){return Q},setTest:function(K){K?$(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(K){ct!==K&&!U&&(i.depthMask(K),ct=K)},setFunc:function(K){if(Q&&(K=w_[K]),gt!==K){switch(K){case no:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case ro:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=K}},setLocked:function(K){U=K},setClear:function(K){tt!==K&&(Q&&(K=1-K),i.clearDepth(K),tt=K)},reset:function(){U=!1,ct=null,gt=null,tt=null,Q=!1}}}function r(){let U=!1,Q=null,ct=null,gt=null,tt=null,K=null,Rt=null,Xt=null,pe=null;return{setTest:function(ce){U||(ce?$(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(ce){Q!==ce&&!U&&(i.stencilMask(ce),Q=ce)},setFunc:function(ce,Gn,vn){(ct!==ce||gt!==Gn||tt!==vn)&&(i.stencilFunc(ce,Gn,vn),ct=ce,gt=Gn,tt=vn)},setOp:function(ce,Gn,vn){(K!==ce||Rt!==Gn||Xt!==vn)&&(i.stencilOp(ce,Gn,vn),K=ce,Rt=Gn,Xt=vn)},setLocked:function(ce){U=ce},setClear:function(ce){pe!==ce&&(i.clearStencil(ce),pe=ce)},reset:function(){U=!1,Q=null,ct=null,gt=null,tt=null,K=null,Rt=null,Xt=null,pe=null}}}const s=new e,a=new n,o=new r,u=new WeakMap,c=new WeakMap;let p={},l={},f=new WeakMap,d=[],g=null,_=!1,m=null,h=null,M=null,x=null,v=null,y=null,b=null,A=new Wt(0,0,0),C=0,S=!1,E=null,w=null,L=null,B=null,H=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,F=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),q=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),q=F>=2);let Z=null,st={};const lt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),le=new Be().fromArray(lt),Ht=new Be().fromArray(Ft);function ie(U,Q,ct,gt){const tt=new Uint8Array(4),K=i.createTexture();i.bindTexture(U,K),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<ct;Rt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(Q+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return K}const X={};X[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Er),Dt(!1),bt(lc),$(i.CULL_FACE),me(li);function $(U){p[U]!==!0&&(i.enable(U),p[U]=!0)}function pt(U){p[U]!==!1&&(i.disable(U),p[U]=!1)}function vt(U,Q){return l[U]!==Q?(i.bindFramebuffer(U,Q),l[U]=Q,U===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=Q),U===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Tt(U,Q){let ct=d,gt=!1;if(U){ct=f.get(Q),ct===void 0&&(ct=[],f.set(Q,ct));const tt=U.textures;if(ct.length!==tt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Rt=tt.length;K<Rt;K++)ct[K]=i.COLOR_ATTACHMENT0+K;ct.length=tt.length,gt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ct)}function wt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const Te={[qi]:i.FUNC_ADD,[wh]:i.FUNC_SUBTRACT,[Ah]:i.FUNC_REVERSE_SUBTRACT};Te[Rh]=i.MIN,Te[Ch]=i.MAX;const D={[Ph]:i.ZERO,[Dh]:i.ONE,[Lh]:i.SRC_COLOR,[to]:i.SRC_ALPHA,[Bh]:i.SRC_ALPHA_SATURATE,[Fh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Uh]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[Oh]:i.ONE_MINUS_DST_COLOR,[Nh]:i.ONE_MINUS_DST_ALPHA,[zh]:i.CONSTANT_COLOR,[kh]:i.ONE_MINUS_CONSTANT_COLOR,[Vh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function me(U,Q,ct,gt,tt,K,Rt,Xt,pe,ce){if(U===li){_===!0&&(pt(i.BLEND),_=!1);return}if(_===!1&&($(i.BLEND),_=!0),U!==Th){if(U!==m||ce!==S){if((h!==qi||v!==qi)&&(i.blendEquation(i.FUNC_ADD),h=qi,v=qi),ce)switch(U){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,x=null,y=null,b=null,A.set(0,0,0),C=0,m=U,S=ce}return}tt=tt||Q,K=K||ct,Rt=Rt||gt,(Q!==h||tt!==v)&&(i.blendEquationSeparate(Te[Q],Te[tt]),h=Q,v=tt),(ct!==M||gt!==x||K!==y||Rt!==b)&&(i.blendFuncSeparate(D[ct],D[gt],D[K],D[Rt]),M=ct,x=gt,y=K,b=Rt),(Xt.equals(A)===!1||pe!==C)&&(i.blendColor(Xt.r,Xt.g,Xt.b,pe),A.copy(Xt),C=pe),m=U,S=!1}function Bt(U,Q){U.side===Xe?pt(i.CULL_FACE):$(i.CULL_FACE);let ct=U.side===nn;Q&&(ct=!ct),Dt(ct),U.blending===Sr&&U.transparent===!1?me(li):me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const gt=U.stencilWrite;o.setTest(gt),gt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(U){E!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),E=U)}function bt(U){U!==Sh?($(i.CULL_FACE),U!==w&&(U===lc?i.cullFace(i.BACK):U===bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),w=U}function re(U){U!==L&&(q&&i.lineWidth(U),L=U)}function Mt(U,Q,ct){U?($(i.POLYGON_OFFSET_FILL),(B!==Q||H!==ct)&&(i.polygonOffset(Q,ct),B=Q,H=ct)):pt(i.POLYGON_OFFSET_FILL)}function jt(U){U?$(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function Ve(U){U===void 0&&(U=i.TEXTURE0+W-1),Z!==U&&(i.activeTexture(U),Z=U)}function Le(U,Q,ct){ct===void 0&&(Z===null?ct=i.TEXTURE0+W-1:ct=Z);let gt=st[ct];gt===void 0&&(gt={type:void 0,texture:void 0},st[ct]=gt),(gt.type!==U||gt.texture!==Q)&&(Z!==ct&&(i.activeTexture(ct),Z=ct),i.bindTexture(U,Q||X[U]),gt.type=U,gt.texture=Q)}function P(){const U=st[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(U){le.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),le.copy(U))}function Lt(U){Ht.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ht.copy(U))}function Pt(U,Q){let ct=c.get(Q);ct===void 0&&(ct=new WeakMap,c.set(Q,ct));let gt=ct.get(U);gt===void 0&&(gt=i.getUniformBlockIndex(Q,U.name),ct.set(U,gt))}function ft(U,Q){const gt=c.get(Q).get(U);u.get(Q)!==gt&&(i.uniformBlockBinding(Q,gt,U.__bindingPointIndex),u.set(Q,gt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},Z=null,st={},l={},f=new WeakMap,d=[],g=null,_=!1,m=null,h=null,M=null,x=null,v=null,y=null,b=null,A=new Wt(0,0,0),C=0,S=!1,E=null,w=null,L=null,B=null,H=null,le.set(0,0,i.canvas.width,i.canvas.height),Ht.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:$,disable:pt,bindFramebuffer:vt,drawBuffers:Tt,useProgram:wt,setBlending:me,setMaterial:Bt,setFlipSided:Dt,setCullFace:bt,setLineWidth:re,setPolygonOffset:Mt,setScissorTest:jt,activeTexture:Ve,bindTexture:Le,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:k,texImage2D:At,texImage3D:nt,updateUBOMapping:Pt,uniformBlockBinding:ft,texStorage2D:rt,texStorage3D:St,texSubImage2D:j,texSubImage3D:J,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ct,scissor:ht,viewport:Lt,reset:qt}}function R_(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,p=new WeakMap;let l;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):qs("canvas")}function _(P,T,k){let j=1;const J=Le(P);if((J.width>k||J.height>k)&&(j=k/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Y=Math.floor(j*J.width),Ct=Math.floor(j*J.height);l===void 0&&(l=g(Y,Ct));const rt=T?g(Y,Ct):l;return rt.width=Y,rt.height=Ct,rt.getContext("2d").drawImage(P,0,0,Y,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Ct+")."),rt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function m(P){return P.generateMipmaps}function h(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,T,k,j,J=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=T;if(T===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),T===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),T===i.RGBA){const Ct=J?Gs:de.getTransfer(j);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=Ct===Se?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(P,T){let k;return P?T===null||T===tr||T===rs?k=i.DEPTH24_STENCIL8:T===Jn?k=i.DEPTH32F_STENCIL8:T===is&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===tr||T===rs?k=i.DEPTH_COMPONENT24:T===Jn?k=i.DEPTH_COMPONENT32F:T===is&&(k=i.DEPTH_COMPONENT16),k}function y(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Sn&&P.minFilter!==Cn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function b(P){const T=P.target;T.removeEventListener("dispose",b),C(T),T.isVideoTexture&&p.delete(T)}function A(P){const T=P.target;T.removeEventListener("dispose",A),E(T)}function C(P){const T=n.get(P);if(T.__webglInit===void 0)return;const k=P.source,j=f.get(k);if(j){const J=j[T.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(P),Object.keys(j).length===0&&f.delete(k)}n.remove(P)}function S(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const k=P.source,j=f.get(k);delete j[T.__cacheKey],a.memory.textures--}function E(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let J=0;J<T.__webglFramebuffer[j].length;J++)i.deleteFramebuffer(T.__webglFramebuffer[j][J]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const k=P.textures;for(let j=0,J=k.length;j<J;j++){const Y=n.get(k[j]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(k[j])}n.remove(P)}let w=0;function L(){w=0}function B(){const P=w;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),w+=1,P}function H(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function W(P,T){const k=n.get(P);if(P.isVideoTexture&&jt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){const j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,P,T);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function q(P,T){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){X(k,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function F(P,T){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){X(k,P,T);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function z(P,T){const k=n.get(P);if(P.version>0&&k.__version!==P.version){$(k,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}const Z={[Qi]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[Hs]:i.MIRRORED_REPEAT},st={[Sn]:i.NEAREST,[Jh]:i.NEAREST_MIPMAP_NEAREST,[Cs]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},lt={[nf]:i.NEVER,[cf]:i.ALWAYS,[rf]:i.LESS,[Ic]:i.LEQUAL,[sf]:i.EQUAL,[lf]:i.GEQUAL,[af]:i.GREATER,[of]:i.NOTEQUAL};function Ft(P,T){if(T.type===Jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Cn||T.magFilter===qa||T.magFilter===Cs||T.magFilter===$i||T.minFilter===Cn||T.minFilter===qa||T.minFilter===Cs||T.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Z[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Z[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Z[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,st[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,st[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==Cs&&T.minFilter!==$i||T.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function le(P,T){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b));const j=T.source;let J=f.get(j);J===void 0&&(J={},f.set(j,J));const Y=H(T);if(Y!==P.__cacheKey){J[Y]===void 0&&(J[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[Y].usedTimes++;const Ct=J[P.__cacheKey];Ct!==void 0&&(J[P.__cacheKey].usedTimes--,Ct.usedTimes===0&&S(T)),P.__cacheKey=Y,P.__webglTexture=J[Y].texture}return k}function Ht(P,T,k){return Math.floor(Math.floor(P/k)/T)}function ie(P,T,k,j){const Y=P.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,j,T.data);else{Y.sort((nt,ht)=>nt.start-ht.start);let Ct=0;for(let nt=1;nt<Y.length;nt++){const ht=Y[Ct],Lt=Y[nt],Pt=ht.start+ht.count,ft=Ht(Lt.start,T.width,4),qt=Ht(ht.start,T.width,4);Lt.start<=Pt+1&&ft===qt&&Ht(Lt.start+Lt.count-1,T.width,4)===ft?ht.count=Math.max(ht.count,Lt.start+Lt.count-ht.start):(++Ct,Y[Ct]=Lt)}Y.length=Ct+1;const rt=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),At=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let nt=0,ht=Y.length;nt<ht;nt++){const Lt=Y[nt],Pt=Math.floor(Lt.start/4),ft=Math.ceil(Lt.count/4),qt=Pt%T.width,U=Math.floor(Pt/T.width),Q=ft,ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,qt,U,Q,ct,k,j,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function X(P,T,k){let j=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=i.TEXTURE_3D);const J=le(P,T),Y=T.source;e.bindTexture(j,P.__webglTexture,i.TEXTURE0+k);const Ct=n.get(Y);if(Y.version!==Ct.__version||J===!0){e.activeTexture(i.TEXTURE0+k);const rt=de.getPrimaries(de.workingColorSpace),St=T.colorSpace===Si?null:de.getPrimaries(T.colorSpace),At=T.colorSpace===Si||rt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let nt=_(T.image,!1,r.maxTextureSize);nt=Ve(T,nt);const ht=s.convert(T.format,T.colorSpace),Lt=s.convert(T.type);let Pt=x(T.internalFormat,ht,Lt,T.colorSpace,T.isVideoTexture);Ft(j,T);let ft;const qt=T.mipmaps,U=T.isVideoTexture!==!0,Q=Ct.__version===void 0||J===!0,ct=Y.dataReady,gt=y(T,nt);if(T.isDepthTexture)Pt=v(T.format===as,T.type),Q&&(U?e.texStorage2D(i.TEXTURE_2D,1,Pt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Pt,nt.width,nt.height,0,ht,Lt,null));else if(T.isDataTexture)if(qt.length>0){U&&Q&&e.texStorage2D(i.TEXTURE_2D,gt,Pt,qt[0].width,qt[0].height);for(let tt=0,K=qt.length;tt<K;tt++)ft=qt[tt],U?ct&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ft.width,ft.height,ht,Lt,ft.data):e.texImage2D(i.TEXTURE_2D,tt,Pt,ft.width,ft.height,0,ht,Lt,ft.data);T.generateMipmaps=!1}else U?(Q&&e.texStorage2D(i.TEXTURE_2D,gt,Pt,nt.width,nt.height),ct&&ie(T,nt,ht,Lt)):e.texImage2D(i.TEXTURE_2D,0,Pt,nt.width,nt.height,0,ht,Lt,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){U&&Q&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Pt,qt[0].width,qt[0].height,nt.depth);for(let tt=0,K=qt.length;tt<K;tt++)if(ft=qt[tt],T.format!==On)if(ht!==null)if(U){if(ct)if(T.layerUpdates.size>0){const Rt=zu(ft.width,ft.height,T.format,T.type);for(const Xt of T.layerUpdates){const pe=ft.data.subarray(Xt*Rt/ft.data.BYTES_PER_ELEMENT,(Xt+1)*Rt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Xt,ft.width,ft.height,1,ht,pe)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ft.width,ft.height,nt.depth,ht,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Pt,ft.width,ft.height,nt.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ft.width,ft.height,nt.depth,ht,Lt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Pt,ft.width,ft.height,nt.depth,0,ht,Lt,ft.data)}else{U&&Q&&e.texStorage2D(i.TEXTURE_2D,gt,Pt,qt[0].width,qt[0].height);for(let tt=0,K=qt.length;tt<K;tt++)ft=qt[tt],T.format!==On?ht!==null?U?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,ft.width,ft.height,ht,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Pt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ct&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ft.width,ft.height,ht,Lt,ft.data):e.texImage2D(i.TEXTURE_2D,tt,Pt,ft.width,ft.height,0,ht,Lt,ft.data)}else if(T.isDataArrayTexture)if(U){if(Q&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Pt,nt.width,nt.height,nt.depth),ct)if(T.layerUpdates.size>0){const tt=zu(nt.width,nt.height,T.format,T.type);for(const K of T.layerUpdates){const Rt=nt.data.subarray(K*tt/nt.data.BYTES_PER_ELEMENT,(K+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,ht,Lt,Rt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ht,Lt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,nt.width,nt.height,nt.depth,0,ht,Lt,nt.data);else if(T.isData3DTexture)U?(Q&&e.texStorage3D(i.TEXTURE_3D,gt,Pt,nt.width,nt.height,nt.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ht,Lt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,nt.width,nt.height,nt.depth,0,ht,Lt,nt.data);else if(T.isFramebufferTexture){if(Q)if(U)e.texStorage2D(i.TEXTURE_2D,gt,Pt,nt.width,nt.height);else{let tt=nt.width,K=nt.height;for(let Rt=0;Rt<gt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Pt,tt,K,0,ht,Lt,null),tt>>=1,K>>=1}}else if(qt.length>0){if(U&&Q){const tt=Le(qt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Pt,tt.width,tt.height)}for(let tt=0,K=qt.length;tt<K;tt++)ft=qt[tt],U?ct&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ht,Lt,ft):e.texImage2D(i.TEXTURE_2D,tt,Pt,ht,Lt,ft);T.generateMipmaps=!1}else if(U){if(Q){const tt=Le(nt);e.texStorage2D(i.TEXTURE_2D,gt,Pt,tt.width,tt.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Lt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Pt,ht,Lt,nt);m(T)&&h(j),Ct.__version=Y.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function $(P,T,k){if(T.image.length!==6)return;const j=le(P,T),J=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);const Y=n.get(J);if(J.version!==Y.__version||j===!0){e.activeTexture(i.TEXTURE0+k);const Ct=de.getPrimaries(de.workingColorSpace),rt=T.colorSpace===Si?null:de.getPrimaries(T.colorSpace),St=T.colorSpace===Si||Ct===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const At=T.isCompressedTexture||T.image[0].isCompressedTexture,nt=T.image[0]&&T.image[0].isDataTexture,ht=[];for(let K=0;K<6;K++)!At&&!nt?ht[K]=_(T.image[K],!0,r.maxCubemapSize):ht[K]=nt?T.image[K].image:T.image[K],ht[K]=Ve(T,ht[K]);const Lt=ht[0],Pt=s.convert(T.format,T.colorSpace),ft=s.convert(T.type),qt=x(T.internalFormat,Pt,ft,T.colorSpace),U=T.isVideoTexture!==!0,Q=Y.__version===void 0||j===!0,ct=J.dataReady;let gt=y(T,Lt);Ft(i.TEXTURE_CUBE_MAP,T);let tt;if(At){U&&Q&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,qt,Lt.width,Lt.height);for(let K=0;K<6;K++){tt=ht[K].mipmaps;for(let Rt=0;Rt<tt.length;Rt++){const Xt=tt[Rt];T.format!==On?Pt!==null?U?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt,0,0,Xt.width,Xt.height,Pt,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt,qt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt,0,0,Xt.width,Xt.height,Pt,ft,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt,qt,Xt.width,Xt.height,0,Pt,ft,Xt.data)}}}else{if(tt=T.mipmaps,U&&Q){tt.length>0&&gt++;const K=Le(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,qt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ht[K].width,ht[K].height,Pt,ft,ht[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qt,ht[K].width,ht[K].height,0,Pt,ft,ht[K].data);for(let Rt=0;Rt<tt.length;Rt++){const pe=tt[Rt].image[K].image;U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt+1,0,0,pe.width,pe.height,Pt,ft,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt+1,qt,pe.width,pe.height,0,Pt,ft,pe.data)}}else{U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Pt,ft,ht[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qt,Pt,ft,ht[K]);for(let Rt=0;Rt<tt.length;Rt++){const Xt=tt[Rt];U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt+1,0,0,Pt,ft,Xt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt+1,qt,Pt,ft,Xt.image[K])}}}m(T)&&h(i.TEXTURE_CUBE_MAP),Y.__version=J.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function pt(P,T,k,j,J,Y){const Ct=s.convert(k.format,k.colorSpace),rt=s.convert(k.type),St=x(k.internalFormat,Ct,rt,k.colorSpace),At=n.get(T),nt=n.get(k);if(nt.__renderTarget=T,!At.__hasExternalTextures){const ht=Math.max(1,T.width>>Y),Lt=Math.max(1,T.height>>Y);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,Y,St,ht,Lt,T.depth,0,Ct,rt,null):e.texImage2D(J,Y,St,ht,Lt,0,Ct,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,J,nt.__webglTexture,0,re(T)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,J,nt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(P,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const j=T.depthTexture,J=j&&j.isDepthTexture?j.type:null,Y=v(T.stencilBuffer,J),Ct=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=re(T);Mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,Y,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Y,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Y,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,P)}else{const j=T.textures;for(let J=0;J<j.length;J++){const Y=j[J],Ct=s.convert(Y.format,Y.colorSpace),rt=s.convert(Y.type),St=x(Y.internalFormat,Ct,rt,Y.colorSpace),At=re(T);k&&Mt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,St,T.width,T.height):Mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,St,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,St,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);const J=j.__webglTexture,Y=re(T);if(T.depthTexture.format===ss)Mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(T.depthTexture.format===as)Mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function wt(P){const T=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){const J=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),T.__depthDisposeCallback=J}T.__boundDepthTexture=j}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const j=P.texture.mipmaps;j&&j.length>0?Tt(T.__webglFramebuffer[0],P):Tt(T.__webglFramebuffer,P)}else if(k){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=i.createRenderbuffer(),vt(T.__webglDepthbuffer[j],P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}else{const j=P.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),vt(T.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(P,T,k){const j=n.get(P);T!==void 0&&pt(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&wt(P)}function D(P){const T=P.texture,k=n.get(P),j=n.get(T);P.addEventListener("dispose",A);const J=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Ct=J.length>1;if(Ct||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=T.version,a.memory.textures++),Y){k.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[rt]=[];for(let St=0;St<T.mipmaps.length;St++)k.__webglFramebuffer[rt][St]=i.createFramebuffer()}else k.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let rt=0;rt<T.mipmaps.length;rt++)k.__webglFramebuffer[rt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let rt=0,St=J.length;rt<St;rt++){const At=n.get(J[rt]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Mt(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let rt=0;rt<J.length;rt++){const St=J[rt];k.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[rt]);const At=s.convert(St.format,St.colorSpace),nt=s.convert(St.type),ht=x(St.internalFormat,At,nt,St.colorSpace,P.isXRRenderTarget===!0),Lt=re(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ht,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,k.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,T);for(let rt=0;rt<6;rt++)if(T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)pt(k.__webglFramebuffer[rt][St],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St);else pt(k.__webglFramebuffer[rt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(T)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let rt=0,St=J.length;rt<St;rt++){const At=J[rt],nt=n.get(At);let ht=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,nt.__webglTexture),Ft(ht,At),pt(k.__webglFramebuffer,P,At,i.COLOR_ATTACHMENT0+rt,ht,0),m(At)&&h(ht)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,j.__webglTexture),Ft(rt,T),T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)pt(k.__webglFramebuffer[St],P,T,i.COLOR_ATTACHMENT0,rt,St);else pt(k.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,rt,0);m(T)&&h(rt),e.unbindTexture()}P.depthBuffer&&wt(P)}function me(P){const T=P.textures;for(let k=0,j=T.length;k<j;k++){const J=T[k];if(m(J)){const Y=M(P),Ct=n.get(J).__webglTexture;e.bindTexture(Y,Ct),h(Y),e.unbindTexture()}}}const Bt=[],Dt=[];function bt(P){if(P.samples>0){if(Mt(P)===!1){const T=P.textures,k=P.width,j=P.height;let J=i.COLOR_BUFFER_BIT;const Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(P),rt=T.length>1;if(rt)for(let At=0;At<T.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);const St=P.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let At=0;At<T.length;At++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);const nt=n.get(T[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,k,j,0,0,k,j,J,i.NEAREST),u===!0&&(Bt.length=0,Dt.length=0,Bt.push(i.COLOR_ATTACHMENT0+At),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Bt.push(Y),Dt.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let At=0;At<T.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);const nt=n.get(T[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&u){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function re(P){return Math.min(r.maxSamples,P.samples)}function Mt(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function jt(P){const T=a.render.frame;p.get(P)!==T&&(p.set(P,T),P.update())}function Ve(P,T){const k=P.colorSpace,j=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Ar&&k!==Si&&(de.getTransfer(k)===Se?(j!==On||J!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}function Le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=q,this.setTexture3D=F,this.setTextureCube=z,this.rebindTextures=Te,this.setupRenderTarget=D,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Mt}function Ff(i,t){function e(n,r=Si){let s;const a=de.getTransfer(r);if(n===ei)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return i.BYTE;if(n===Ac)return i.SHORT;if(n===is)return i.UNSIGNED_SHORT;if(n===$o)return i.INT;if(n===tr)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===hs)return i.HALF_FLOAT;if(n===Pc)return i.ALPHA;if(n===Dc)return i.RGB;if(n===On)return i.RGBA;if(n===ss)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===Jo)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===Lc)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===Ls||n===Us||n===Is||n===Ns)if(a===Se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ls)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ls)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Is)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ns)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ho||n===fo||n===po||n===mo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===_o||n===vo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===go||n===_o)return a===Se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===vo)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xo||n===Mo||n===yo||n===So||n===bo||n===Eo||n===To||n===wo||n===Ao||n===Ro||n===Co||n===Po||n===Do||n===Lo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xo)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mo)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bo)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eo)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===To)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wo)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ao)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ro)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Co)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return a===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Io||n===No)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Uo)return a===Se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fo||n===Oo||n===Bo||n===zo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Oo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`;class D_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new qc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Dn({vertexShader:C_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L_ extends Cr{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",u=1,c=null,p=null,l=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new D_,h={},M=e.getContextAttributes();let x=null,v=null;const y=[],b=[],A=new kt;let C=null;const S=new An;S.viewport=new Be;const E=new An;E.viewport=new Be;const w=[S,E],L=new Pf;let B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let $=y[X];return $===void 0&&($=new Ya,y[X]=$),$.getTargetRaySpace()},this.getControllerGrip=function(X){let $=y[X];return $===void 0&&($=new Ya,y[X]=$),$.getGripSpace()},this.getHand=function(X){let $=y[X];return $===void 0&&($=new Ya,y[X]=$),$.getHandSpace()};function W(X){const $=b.indexOf(X.inputSource);if($===-1)return;const pt=y[$];pt!==void 0&&(pt.update(X.inputSource,X.frame,c||a),pt.dispatchEvent({type:X.type,data:X.inputSource}))}function q(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",F);for(let X=0;X<y.length;X++){const $=b[X];$!==null&&(b[X]=null,y[X].disconnect($))}B=null,H=null,m.reset();for(const X in h)delete h[X];t.setRenderTarget(x),d=null,f=null,l=null,r=null,v=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return l===null&&_&&(l=new XRWebGLBinding(r,e)),l},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(x=t.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",q),r.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,vt=null,Tt=null;M.depth&&(Tt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=M.stencil?as:ss,vt=M.stencil?rs:tr);const wt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:s};l=this.getBinding(),f=l.createProjectionLayer(wt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new er(f.textureWidth,f.textureHeight,{format:On,type:ei,depthTexture:new Xc(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,pt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new er(d.framebufferWidth,d.framebufferHeight,{format:On,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(u),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(X){for(let $=0;$<X.removed.length;$++){const pt=X.removed[$],vt=b.indexOf(pt);vt>=0&&(b[vt]=null,y[vt].disconnect(pt))}for(let $=0;$<X.added.length;$++){const pt=X.added[$];let vt=b.indexOf(pt);if(vt===-1){for(let wt=0;wt<y.length;wt++)if(wt>=b.length){b.push(pt),vt=wt;break}else if(b[wt]===null){b[wt]=pt,vt=wt;break}if(vt===-1)break}const Tt=y[vt];Tt&&Tt.connect(pt)}}const z=new I,Z=new I;function st(X,$,pt){z.setFromMatrixPosition($.matrixWorld),Z.setFromMatrixPosition(pt.matrixWorld);const vt=z.distanceTo(Z),Tt=$.projectionMatrix.elements,wt=pt.projectionMatrix.elements,Te=Tt[14]/(Tt[10]-1),D=Tt[14]/(Tt[10]+1),me=(Tt[9]+1)/Tt[5],Bt=(Tt[9]-1)/Tt[5],Dt=(Tt[8]-1)/Tt[0],bt=(wt[8]+1)/wt[0],re=Te*Dt,Mt=Te*bt,jt=vt/(-Dt+bt),Ve=jt*-Dt;if($.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ve),X.translateZ(jt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Tt[10]===-1)X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Le=Te+jt,P=D+jt,T=re-Ve,k=Mt+(vt-Ve),j=me*D/P*Le,J=Bt*D/P*Le;X.projectionMatrix.makePerspective(T,k,j,J,Le,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function lt(X,$){$===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices($.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let $=X.near,pt=X.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),L.near=E.near=S.near=$,L.far=E.far=S.far=pt,(B!==L.near||H!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,H=L.far),L.layers.mask=X.layers.mask|6,S.layers.mask=L.layers.mask&3,E.layers.mask=L.layers.mask&5;const vt=X.parent,Tt=L.cameras;lt(L,vt);for(let wt=0;wt<Tt.length;wt++)lt(Tt[wt],vt);Tt.length===2?st(L,S,E):L.projectionMatrix.copy(S.projectionMatrix),Ft(X,L,vt)};function Ft(X,$,pt){pt===null?X.matrix.copy($.matrixWorld):(X.matrix.copy(pt.matrixWorld),X.matrix.invert(),X.matrix.multiply($.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Xs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return u},this.setFoveation=function(X){u=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(X){return h[X]};let le=null;function Ht(X,$){if(p=$.getViewerPose(c||a),g=$,p!==null){const pt=p.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let vt=!1;pt.length!==L.cameras.length&&(L.cameras.length=0,vt=!0);for(let D=0;D<pt.length;D++){const me=pt[D];let Bt=null;if(d!==null)Bt=d.getViewport(me);else{const bt=l.getViewSubImage(f,me);Bt=bt.viewport,D===0&&(t.setRenderTargetTextures(v,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(v))}let Dt=w[D];Dt===void 0&&(Dt=new An,Dt.layers.enable(D),Dt.viewport=new Be,w[D]=Dt),Dt.matrix.fromArray(me.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(me.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),D===0&&(L.matrix.copy(Dt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),vt===!0&&L.cameras.push(Dt)}const Tt=r.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){l=n.getBinding();const D=l.getDepthInformation(pt[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(Tt&&Tt.includes("camera-access")&&_){t.state.unbindTexture(),l=n.getBinding();for(let D=0;D<pt.length;D++){const me=pt[D].camera;if(me){let Bt=h[me];Bt||(Bt=new qc,h[me]=Bt);const Dt=l.getCameraImage(me);Bt.sourceTexture=Dt}}}}for(let pt=0;pt<y.length;pt++){const vt=b[pt],Tt=y[pt];vt!==null&&Tt!==void 0&&Tt.update(vt,$,c||a)}le&&le(X,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}const ie=new Df;ie.setAnimationLoop(Ht),this.setAnimationLoop=function(X){le=X},this.dispose=function(){}}}const hr=new Vn,U_=new Ee;function I_(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,gf(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,M,x,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),l(m,h)):h.isMeshPhongMaterial?(s(m,h),p(m,h)):h.isMeshStandardMaterial?(s(m,h),f(m,h),h.isMeshPhysicalMaterial&&d(m,h,v)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),_(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?u(m,h,M,x):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===nn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===nn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const M=t.get(h),x=M.envMap,v=M.envMapRotation;x&&(m.envMap.value=x,hr.copy(v),hr.x*=-1,hr.y*=-1,hr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),m.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(hr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function u(m,h,M,x){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*M,m.scale.value=x*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function p(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function l(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function d(m,h,M){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===nn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const M=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function N_(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function c(M,x){let v=r[M.id];v===void 0&&(g(M),v=p(M),r[M.id]=v,M.addEventListener("dispose",m));const y=x.program;n.updateUBOMapping(M,y);const b=t.render.frame;s[M.id]!==b&&(f(M),s[M.id]=b)}function p(M){const x=l();M.__bindingPointIndex=x;const v=i.createBuffer(),y=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function l(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const x=r[M.id],v=M.uniforms,y=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,A=v.length;b<A;b++){const C=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,E=C.length;S<E;S++){const w=C[S];if(d(w,b,S,y)===!0){const L=w.__offset,B=Array.isArray(w.value)?w.value:[w.value];let H=0;for(let W=0;W<B.length;W++){const q=B[W],F=_(q);typeof q=="number"||typeof q=="boolean"?(w.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,L+H,w.__data)):q.isMatrix3?(w.__data[0]=q.elements[0],w.__data[1]=q.elements[1],w.__data[2]=q.elements[2],w.__data[3]=0,w.__data[4]=q.elements[3],w.__data[5]=q.elements[4],w.__data[6]=q.elements[5],w.__data[7]=0,w.__data[8]=q.elements[6],w.__data[9]=q.elements[7],w.__data[10]=q.elements[8],w.__data[11]=0):(q.toArray(w.__data,H),H+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,x,v,y){const b=M.value,A=x+"_"+v;if(y[A]===void 0)return typeof b=="number"||typeof b=="boolean"?y[A]=b:y[A]=b.clone(),!0;{const C=y[A];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return y[A]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(M){const x=M.uniforms;let v=0;const y=16;for(let A=0,C=x.length;A<C;A++){const S=Array.isArray(x[A])?x[A]:[x[A]];for(let E=0,w=S.length;E<w;E++){const L=S[E],B=Array.isArray(L.value)?L.value:[L.value];for(let H=0,W=B.length;H<W;H++){const q=B[H],F=_(q),z=v%y,Z=z%F.boundary,st=z+Z;v+=Z,st!==0&&y-st<F.storage&&(v+=y-st),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=F.storage}}}const b=v%y;return b>0&&(v+=y-b),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function h(){for(const M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:u,update:c,dispose:h}}class Of{constructor(t={}){const{canvas:e=hf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let y=!1;this._outputColorSpace=un;let b=0,A=0,C=null,S=-1,E=null;const w=new Be,L=new Be;let B=null;const H=new Wt(0);let W=0,q=e.width,F=e.height,z=1,Z=null,st=null;const lt=new Be(0,0,q,F),Ft=new Be(0,0,q,F);let le=!1;const Ht=new sl;let ie=!1,X=!1;const $=new Ee,pt=new I,vt=new Be,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Te(){return C===null?z:1}let D=n;function me(R,N){return e.getContext(R,N)}try{const R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jo}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),D===null){const N="webgl2";if(D=me(N,R),D===null)throw me(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Bt,Dt,bt,re,Mt,jt,Ve,Le,P,T,k,j,J,Y,Ct,rt,St,At,nt,ht,Lt,Pt,ft,qt;function U(){Bt=new Y0(D),Bt.init(),Pt=new Ff(D,Bt),Dt=new k0(D,Bt,t,Pt),bt=new A_(D,Bt),Dt.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),re=new K0(D),Mt=new p_,jt=new R_(D,Bt,bt,Mt,Dt,Pt,re),Ve=new H0(v),Le=new q0(v),P=new np(D),ft=new B0(D,P),T=new j0(D,P,re,ft),k=new J0(D,T,P,re),nt=new Z0(D,Dt,jt),rt=new V0(Mt),j=new d_(v,Ve,Le,Bt,Dt,ft,rt),J=new I_(v,Mt),Y=new g_,Ct=new S_(Bt),At=new O0(v,Ve,Le,bt,k,d,u),St=new T_(v,k,Dt),qt=new N_(D,re,Dt,bt),ht=new z0(D,Bt,re),Lt=new $0(D,Bt,re),re.programs=j.programs,v.capabilities=Dt,v.extensions=Bt,v.properties=Mt,v.renderLists=Y,v.shadowMap=St,v.state=bt,v.info=re}U();const Q=new L_(v,D);this.xr=Q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=Bt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Bt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(q,F,!1))},this.getSize=function(R){return R.set(q,F)},this.setSize=function(R,N,V=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,F=N,e.width=Math.floor(R*z),e.height=Math.floor(N*z),V===!0&&(e.style.width=R+"px",e.style.height=N+"px"),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set(q*z,F*z).floor()},this.setDrawingBufferSize=function(R,N,V){q=R,F=N,z=V,e.width=Math.floor(R*V),e.height=Math.floor(N*V),this.setViewport(0,0,R,N)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(lt)},this.setViewport=function(R,N,V,G){R.isVector4?lt.set(R.x,R.y,R.z,R.w):lt.set(R,N,V,G),bt.viewport(w.copy(lt).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(Ft)},this.setScissor=function(R,N,V,G){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,N,V,G),bt.scissor(L.copy(Ft).multiplyScalar(z).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(R){bt.setScissorTest(le=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){st=R},this.getClearColor=function(R){return R.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(R=!0,N=!0,V=!0){let G=0;if(R){let O=!1;if(C!==null){const et=C.texture.format;O=et===el||et===tl||et===Qo}if(O){const et=C.texture.type,mt=et===ei||et===tr||et===is||et===rs||et===Ko||et===Zo,Et=At.getClearColor(),_t=At.getClearAlpha(),Ot=Et.r,Gt=Et.g,Ut=Et.b;mt?(g[0]=Ot,g[1]=Gt,g[2]=Ut,g[3]=_t,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ot,_[1]=Gt,_[2]=Ut,_[3]=_t,D.clearBufferiv(D.COLOR,0,_))}else G|=D.COLOR_BUFFER_BIT}N&&(G|=D.DEPTH_BUFFER_BIT),V&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),At.dispose(),Y.dispose(),Ct.dispose(),Mt.dispose(),Ve.dispose(),Le.dispose(),k.dispose(),ft.dispose(),qt.dispose(),j.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",vn),Q.removeEventListener("sessionend",fi),Un.stop()};function ct(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const R=re.autoReset,N=St.enabled,V=St.autoUpdate,G=St.needsUpdate,O=St.type;U(),re.autoReset=R,St.enabled=N,St.autoUpdate=V,St.needsUpdate=G,St.type=O}function tt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function K(R){const N=R.target;N.removeEventListener("dispose",K),Rt(N)}function Rt(R){Xt(R),Mt.remove(R)}function Xt(R){const N=Mt.get(R).programs;N!==void 0&&(N.forEach(function(V){j.releaseProgram(V)}),R.isShaderMaterial&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,V,G,O,et){N===null&&(N=Tt);const mt=O.isMesh&&O.matrixWorld.determinant()<0,Et=di(R,N,V,G,O);bt.setMaterial(G,mt);let _t=V.index,Ot=1;if(G.wireframe===!0){if(_t=T.getWireframeAttribute(V),_t===void 0)return;Ot=2}const Gt=V.drawRange,Ut=V.attributes.position;let te=Gt.start*Ot,he=(Gt.start+Gt.count)*Ot;et!==null&&(te=Math.max(te,et.start*Ot),he=Math.min(he,(et.start+et.count)*Ot)),_t!==null?(te=Math.max(te,0),he=Math.min(he,_t.count)):Ut!=null&&(te=Math.max(te,0),he=Math.min(he,Ut.count));const _e=he-te;if(_e<0||_e===1/0)return;ft.setup(O,G,Et,V,_t);let ve,xe=ht;if(_t!==null&&(ve=P.get(_t),xe=Lt,xe.setIndex(ve)),O.isMesh)G.wireframe===!0?(bt.setLineWidth(G.wireframeLinewidth*Te()),xe.setMode(D.LINES)):xe.setMode(D.TRIANGLES);else if(O.isLine){let It=G.linewidth;It===void 0&&(It=1),bt.setLineWidth(It*Te()),O.isLineSegments?xe.setMode(D.LINES):O.isLineLoop?xe.setMode(D.LINE_LOOP):xe.setMode(D.LINE_STRIP)}else O.isPoints?xe.setMode(D.POINTS):O.isSprite&&xe.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))xe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const It=O._multiDrawStarts,Ae=O._multiDrawCounts,ee=O._multiDrawCount,an=_t?P.get(_t).bytesPerElement:1,pi=Mt.get(G).currentProgram.getUniforms();for(let dn=0;dn<ee;dn++)pi.setValue(D,"_gl_DrawID",dn),xe.render(It[dn]/an,Ae[dn])}else if(O.isInstancedMesh)xe.renderInstances(te,_e,O.count);else if(V.isInstancedBufferGeometry){const It=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ae=Math.min(V.instanceCount,It);xe.renderInstances(te,_e,Ae)}else xe.render(te,_e)};function pe(R,N,V){R.transparent===!0&&R.side===Xe&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,it(R,N,V),R.side=Ri,R.needsUpdate=!0,it(R,N,V),R.side=Xe):it(R,N,V)}this.compile=function(R,N,V=null){V===null&&(V=R),h=Ct.get(V),h.init(N),x.push(h),V.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(h.pushLight(O),O.castShadow&&h.pushShadow(O))}),R!==V&&R.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(h.pushLight(O),O.castShadow&&h.pushShadow(O))}),h.setupLights();const G=new Set;return R.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const et=O.material;if(et)if(Array.isArray(et))for(let mt=0;mt<et.length;mt++){const Et=et[mt];pe(Et,V,O),G.add(Et)}else pe(et,V,O),G.add(et)}),h=x.pop(),G},this.compileAsync=function(R,N,V=null){const G=this.compile(R,N,V);return new Promise(O=>{function et(){if(G.forEach(function(mt){Mt.get(mt).currentProgram.isReady()&&G.delete(mt)}),G.size===0){O(R);return}setTimeout(et,10)}Bt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let ce=null;function Gn(R){ce&&ce(R)}function vn(){Un.stop()}function fi(){Un.start()}const Un=new Df;Un.setAnimationLoop(Gn),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(R){ce=R,Q.setAnimationLoop(R),R===null?Un.stop():Un.start()},Q.addEventListener("sessionstart",vn),Q.addEventListener("sessionend",fi),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(N),N=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,N,C),h=Ct.get(R,x.length),h.init(N),x.push(h),$.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ht.setFromProjectionMatrix($,Qn,N.reversedDepth),X=this.localClippingEnabled,ie=rt.init(this.clippingPlanes,X),m=Y.get(R,M.length),m.init(),M.push(m),Q.enabled===!0&&Q.isPresenting===!0){const et=v.xr.getDepthSensingMesh();et!==null&&ps(et,N,-1/0,v.sortObjects)}ps(R,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Z,st),wt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,wt&&At.addToRenderList(m,R),this.info.render.frame++,ie===!0&&rt.beginShadows();const V=h.state.shadowsArray;St.render(V,R,N),ie===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,O=m.transmissive;if(h.setupLights(),N.isArrayCamera){const et=N.cameras;if(O.length>0)for(let mt=0,Et=et.length;mt<Et;mt++){const _t=et[mt];yt(G,O,R,_t)}wt&&At.render(R);for(let mt=0,Et=et.length;mt<Et;mt++){const _t=et[mt];ma(m,R,_t,_t.viewport)}}else O.length>0&&yt(G,O,R,N),wt&&At.render(R),ma(m,R,N);C!==null&&A===0&&(jt.updateMultisampleRenderTarget(C),jt.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(v,R,N),ft.resetDefaultState(),S=-1,E=null,x.pop(),x.length>0?(h=x[x.length-1],ie===!0&&rt.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ps(R,N,V,G){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLight)h.pushLight(R),R.castShadow&&h.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ht.intersectsSprite(R)){G&&vt.setFromMatrixPosition(R.matrixWorld).applyMatrix4($);const mt=k.update(R),Et=R.material;Et.visible&&m.push(R,mt,Et,V,vt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ht.intersectsObject(R))){const mt=k.update(R),Et=R.material;if(G&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),vt.copy(R.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),vt.copy(mt.boundingSphere.center)),vt.applyMatrix4(R.matrixWorld).applyMatrix4($)),Array.isArray(Et)){const _t=mt.groups;for(let Ot=0,Gt=_t.length;Ot<Gt;Ot++){const Ut=_t[Ot],te=Et[Ut.materialIndex];te&&te.visible&&m.push(R,mt,te,V,vt.z,Ut)}}else Et.visible&&m.push(R,mt,Et,V,vt.z,null)}}const et=R.children;for(let mt=0,Et=et.length;mt<Et;mt++)ps(et[mt],N,V,G)}function ma(R,N,V,G){const O=R.opaque,et=R.transmissive,mt=R.transparent;h.setupLightsView(V),ie===!0&&rt.setGlobalState(v.clippingPlanes,V),G&&bt.viewport(w.copy(G)),O.length>0&&xt(O,N,V),et.length>0&&xt(et,N,V),mt.length>0&&xt(mt,N,V),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function yt(R,N,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[G.id]===void 0&&(h.state.transmissionRenderTarget[G.id]=new er(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?hs:ei,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const et=h.state.transmissionRenderTarget[G.id],mt=G.viewport||w;et.setSize(mt.z*v.transmissionResolutionScale,mt.w*v.transmissionResolutionScale);const Et=v.getRenderTarget(),_t=v.getActiveCubeFace(),Ot=v.getActiveMipmapLevel();v.setRenderTarget(et),v.getClearColor(H),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),wt&&At.render(V);const Gt=v.toneMapping;v.toneMapping=bi;const Ut=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),h.setupLightsView(G),ie===!0&&rt.setGlobalState(v.clippingPlanes,G),xt(R,V,G),jt.updateMultisampleRenderTarget(et),jt.updateRenderTargetMipmap(et),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let he=0,_e=N.length;he<_e;he++){const ve=N[he],xe=ve.object,It=ve.geometry,Ae=ve.material,ee=ve.group;if(Ae.side===Xe&&xe.layers.test(G.layers)){const an=Ae.side;Ae.side=nn,Ae.needsUpdate=!0,Nt(xe,V,G,It,Ae,ee),Ae.side=an,Ae.needsUpdate=!0,te=!0}}te===!0&&(jt.updateMultisampleRenderTarget(et),jt.updateRenderTargetMipmap(et))}v.setRenderTarget(Et,_t,Ot),v.setClearColor(H,W),Ut!==void 0&&(G.viewport=Ut),v.toneMapping=Gt}function xt(R,N,V){const G=N.isScene===!0?N.overrideMaterial:null;for(let O=0,et=R.length;O<et;O++){const mt=R[O],Et=mt.object,_t=mt.geometry,Ot=mt.group;let Gt=mt.material;Gt.allowOverride===!0&&G!==null&&(Gt=G),Et.layers.test(V.layers)&&Nt(Et,N,V,_t,Gt,Ot)}}function Nt(R,N,V,G,O,et){R.onBeforeRender(v,N,V,G,O,et),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),O.onBeforeRender(v,N,V,G,R,et),O.transparent===!0&&O.side===Xe&&O.forceSinglePass===!1?(O.side=nn,O.needsUpdate=!0,v.renderBufferDirect(V,N,G,O,R,et),O.side=Ri,O.needsUpdate=!0,v.renderBufferDirect(V,N,G,O,R,et),O.side=Xe):v.renderBufferDirect(V,N,G,O,R,et),R.onAfterRender(v,N,V,G,O,et)}function it(R,N,V){N.isScene!==!0&&(N=Tt);const G=Mt.get(R),O=h.state.lights,et=h.state.shadowsArray,mt=O.state.version,Et=j.getParameters(R,O.state,et,N,V),_t=j.getProgramCacheKey(Et);let Ot=G.programs;G.environment=R.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(R.isMeshStandardMaterial?Le:Ve).get(R.envMap||G.environment),G.envMapRotation=G.environment!==null&&R.envMap===null?N.environmentRotation:R.envMapRotation,Ot===void 0&&(R.addEventListener("dispose",K),Ot=new Map,G.programs=Ot);let Gt=Ot.get(_t);if(Gt!==void 0){if(G.currentProgram===Gt&&G.lightsStateVersion===mt)return we(R,Et),Gt}else Et.uniforms=j.getUniforms(R),R.onBeforeCompile(Et,v),Gt=j.acquireProgram(Et,_t),Ot.set(_t,Gt),G.uniforms=Et.uniforms;const Ut=G.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ut.clippingPlanes=rt.uniform),we(R,Et),G.needsLights=ue(R),G.lightsStateVersion=mt,G.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Gt,G.uniformsList=null,Gt}function Yt(R){if(R.uniformsList===null){const N=R.currentProgram.getUniforms();R.uniformsList=$a.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function we(R,N){const V=Mt.get(R);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function di(R,N,V,G,O){N.isScene!==!0&&(N=Tt),jt.resetTextureUnits();const et=N.fog,mt=G.isMeshStandardMaterial?N.environment:null,Et=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ar,_t=(G.isMeshStandardMaterial?Le:Ve).get(G.envMap||mt),Ot=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Gt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ut=!!V.morphAttributes.position,te=!!V.morphAttributes.normal,he=!!V.morphAttributes.color;let _e=bi;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_e=v.toneMapping);const ve=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xe=ve!==void 0?ve.length:0,It=Mt.get(G),Ae=h.state.lights;if(ie===!0&&(X===!0||R!==E)){const He=R===E&&G.id===S;rt.setState(G,R,He)}let ee=!1;G.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Ae.state.version||It.outputColorSpace!==Et||O.isBatchedMesh&&It.batching===!1||!O.isBatchedMesh&&It.batching===!0||O.isBatchedMesh&&It.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&It.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&It.instancing===!1||!O.isInstancedMesh&&It.instancing===!0||O.isSkinnedMesh&&It.skinning===!1||!O.isSkinnedMesh&&It.skinning===!0||O.isInstancedMesh&&It.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&It.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&It.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&It.instancingMorph===!1&&O.morphTexture!==null||It.envMap!==_t||G.fog===!0&&It.fog!==et||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==rt.numPlanes||It.numIntersection!==rt.numIntersection)||It.vertexAlphas!==Ot||It.vertexTangents!==Gt||It.morphTargets!==Ut||It.morphNormals!==te||It.morphColors!==he||It.toneMapping!==_e||It.morphTargetsCount!==xe)&&(ee=!0):(ee=!0,It.__version=G.version);let an=It.currentProgram;ee===!0&&(an=it(G,N,O));let pi=!1,dn=!1,Oi=!1;const De=an.getUniforms(),Ce=It.uniforms;if(bt.useProgram(an.program)&&(pi=!0,dn=!0,Oi=!0),G.id!==S&&(S=G.id,dn=!0),pi||E!==R){bt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),De.setValue(D,"projectionMatrix",R.projectionMatrix),De.setValue(D,"viewMatrix",R.matrixWorldInverse);const sn=De.map.cameraPosition;sn!==void 0&&sn.setValue(D,pt.setFromMatrixPosition(R.matrixWorld)),Dt.logarithmicDepthBuffer&&De.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&De.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,dn=!0,Oi=!0)}if(O.isSkinnedMesh){De.setOptional(D,O,"bindMatrix"),De.setOptional(D,O,"bindMatrixInverse");const He=O.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),De.setValue(D,"boneTexture",He.boneTexture,jt))}O.isBatchedMesh&&(De.setOptional(D,O,"batchingTexture"),De.setValue(D,"batchingTexture",O._matricesTexture,jt),De.setOptional(D,O,"batchingIdTexture"),De.setValue(D,"batchingIdTexture",O._indirectTexture,jt),De.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&De.setValue(D,"batchingColorTexture",O._colorsTexture,jt));const Ye=V.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&nt.update(O,V,an),(dn||It.receiveShadow!==O.receiveShadow)&&(It.receiveShadow=O.receiveShadow,De.setValue(D,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ce.envMap.value=_t,Ce.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(Ce.envMapIntensity.value=N.environmentIntensity),dn&&(De.setValue(D,"toneMappingExposure",v.toneMappingExposure),It.needsLights&&fn(Ce,Oi),et&&G.fog===!0&&J.refreshFogUniforms(Ce,et),J.refreshMaterialUniforms(Ce,G,z,F,h.state.transmissionRenderTarget[R.id]),$a.upload(D,Yt(It),Ce,jt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&($a.upload(D,Yt(It),Ce,jt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&De.setValue(D,"center",O.center),De.setValue(D,"modelViewMatrix",O.modelViewMatrix),De.setValue(D,"normalMatrix",O.normalMatrix),De.setValue(D,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const He=G.uniformsGroups;for(let sn=0,Dr=He.length;sn<Dr;sn++){const sr=He[sn];qt.update(sr,an),qt.bind(sr,an)}}return an}function fn(R,N){R.ambientLightColor.needsUpdate=N,R.lightProbe.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function ue(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,N,V){const G=Mt.get(R);G.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Mt.get(R.texture).__webglTexture=N,Mt.get(R.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,N){const V=Mt.get(R);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const ge=D.createFramebuffer();this.setRenderTarget=function(R,N=0,V=0){C=R,b=N,A=V;let G=!0,O=null,et=!1,mt=!1;if(R){const _t=Mt.get(R);if(_t.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(D.FRAMEBUFFER,null),G=!1;else if(_t.__webglFramebuffer===void 0)jt.setupRenderTarget(R);else if(_t.__hasExternalTextures)jt.rebindTextures(R,Mt.get(R.texture).__webglTexture,Mt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ut=R.depthTexture;if(_t.__boundDepthTexture!==Ut){if(Ut!==null&&Mt.has(Ut)&&(R.width!==Ut.image.width||R.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(R)}}const Ot=R.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);const Gt=Mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[N])?O=Gt[N][V]:O=Gt[N],et=!0):R.samples>0&&jt.useMultisampledRTT(R)===!1?O=Mt.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[V]:O=Gt,w.copy(R.viewport),L.copy(R.scissor),B=R.scissorTest}else w.copy(lt).multiplyScalar(z).floor(),L.copy(Ft).multiplyScalar(z).floor(),B=le;if(V!==0&&(O=ge),bt.bindFramebuffer(D.FRAMEBUFFER,O)&&G&&bt.drawBuffers(R,O),bt.viewport(w),bt.scissor(L),bt.setScissorTest(B),et){const _t=Mt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,V)}else if(mt){const _t=N;for(let Ot=0;Ot<R.textures.length;Ot++){const Gt=Mt.get(R.textures[Ot]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ot,Gt.__webglTexture,V,_t)}}else if(R!==null&&V!==0){const _t=Mt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(R,N,V,G,O,et,mt,Et=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&mt!==void 0&&(_t=_t[mt]),_t){bt.bindFramebuffer(D.FRAMEBUFFER,_t);try{const Ot=R.textures[Et],Gt=Ot.format,Ut=Ot.type;if(!Dt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-G&&V>=0&&V<=R.height-O&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Et),D.readPixels(N,V,G,O,Pt.convert(Gt),Pt.convert(Ut),et))}finally{const Ot=C!==null?Mt.get(C).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(R,N,V,G,O,et,mt,Et=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&mt!==void 0&&(_t=_t[mt]),_t)if(N>=0&&N<=R.width-G&&V>=0&&V<=R.height-O){bt.bindFramebuffer(D.FRAMEBUFFER,_t);const Ot=R.textures[Et],Gt=Ot.format,Ut=Ot.type;if(!Dt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.bufferData(D.PIXEL_PACK_BUFFER,et.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Et),D.readPixels(N,V,G,O,Pt.convert(Gt),Pt.convert(Ut),0);const he=C!==null?Mt.get(C).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,he);const _e=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Pd(D,_e,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,et),D.deleteBuffer(te),D.deleteSync(_e),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,N=null,V=0){const G=Math.pow(2,-V),O=Math.floor(R.image.width*G),et=Math.floor(R.image.height*G),mt=N!==null?N.x:0,Et=N!==null?N.y:0;jt.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,mt,Et,O,et),bt.unbindTexture()};const Pe=D.createFramebuffer(),Oe=D.createFramebuffer();this.copyTextureToTexture=function(R,N,V=null,G=null,O=0,et=null){et===null&&(O!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=O,O=0):et=0);let mt,Et,_t,Ot,Gt,Ut,te,he,_e;const ve=R.isCompressedTexture?R.mipmaps[et]:R.image;if(V!==null)mt=V.max.x-V.min.x,Et=V.max.y-V.min.y,_t=V.isBox3?V.max.z-V.min.z:1,Ot=V.min.x,Gt=V.min.y,Ut=V.isBox3?V.min.z:0;else{const Ye=Math.pow(2,-O);mt=Math.floor(ve.width*Ye),Et=Math.floor(ve.height*Ye),R.isDataArrayTexture?_t=ve.depth:R.isData3DTexture?_t=Math.floor(ve.depth*Ye):_t=1,Ot=0,Gt=0,Ut=0}G!==null?(te=G.x,he=G.y,_e=G.z):(te=0,he=0,_e=0);const xe=Pt.convert(N.format),It=Pt.convert(N.type);let Ae;N.isData3DTexture?(jt.setTexture3D(N,0),Ae=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(jt.setTexture2DArray(N,0),Ae=D.TEXTURE_2D_ARRAY):(jt.setTexture2D(N,0),Ae=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const ee=D.getParameter(D.UNPACK_ROW_LENGTH),an=D.getParameter(D.UNPACK_IMAGE_HEIGHT),pi=D.getParameter(D.UNPACK_SKIP_PIXELS),dn=D.getParameter(D.UNPACK_SKIP_ROWS),Oi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ve.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ve.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);const De=R.isDataArrayTexture||R.isData3DTexture,Ce=N.isDataArrayTexture||N.isData3DTexture;if(R.isDepthTexture){const Ye=Mt.get(R),He=Mt.get(N),sn=Mt.get(Ye.__renderTarget),Dr=Mt.get(He.__renderTarget);bt.bindFramebuffer(D.READ_FRAMEBUFFER,sn.__webglFramebuffer),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Dr.__webglFramebuffer);for(let sr=0;sr<_t;sr++)De&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(R).__webglTexture,O,Ut+sr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(N).__webglTexture,et,_e+sr)),D.blitFramebuffer(Ot,Gt,mt,Et,te,he,mt,Et,D.DEPTH_BUFFER_BIT,D.NEAREST);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||R.isRenderTargetTexture||Mt.has(R)){const Ye=Mt.get(R),He=Mt.get(N);bt.bindFramebuffer(D.READ_FRAMEBUFFER,Pe),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Oe);for(let sn=0;sn<_t;sn++)De?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.__webglTexture,O,Ut+sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ye.__webglTexture,O),Ce?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.__webglTexture,et,_e+sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,He.__webglTexture,et),O!==0?D.blitFramebuffer(Ot,Gt,mt,Et,te,he,mt,Et,D.COLOR_BUFFER_BIT,D.NEAREST):Ce?D.copyTexSubImage3D(Ae,et,te,he,_e+sn,Ot,Gt,mt,Et):D.copyTexSubImage2D(Ae,et,te,he,Ot,Gt,mt,Et);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ce?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Ae,et,te,he,_e,mt,Et,_t,xe,It,ve.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Ae,et,te,he,_e,mt,Et,_t,xe,ve.data):D.texSubImage3D(Ae,et,te,he,_e,mt,Et,_t,xe,It,ve):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,et,te,he,mt,Et,xe,It,ve.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,et,te,he,ve.width,ve.height,xe,ve.data):D.texSubImage2D(D.TEXTURE_2D,et,te,he,mt,Et,xe,It,ve);D.pixelStorei(D.UNPACK_ROW_LENGTH,ee),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,an),D.pixelStorei(D.UNPACK_SKIP_PIXELS,pi),D.pixelStorei(D.UNPACK_SKIP_ROWS,dn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oi),et===0&&N.generateMipmaps&&D.generateMipmap(Ae),bt.unbindTexture()},this.initRenderTarget=function(R){Mt.get(R).__webglFramebuffer===void 0&&jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?jt.setTextureCube(R,0):R.isData3DTexture?jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?jt.setTexture2DArray(R,0):jt.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){b=0,A=0,C=null,bt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const F_=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:jh,AddEquation:qi,AddOperation:Wh,AdditiveBlending:Vs,AgXToneMapping:Kh,AlphaFormat:Pc,AlwaysCompare:cf,AlwaysDepth:io,AlwaysStencilFunc:hc,ArrayCamera:Pf,BackSide:nn,BasicDepthPacking:Qh,Box3:nr,BoxGeometry:Ii,BufferAttribute:_n,BufferGeometry:Ie,ByteType:wc,Cache:ja,Camera:kc,CanvasTexture:Ef,CineonToneMapping:Yh,CircleGeometry:oa,ClampToEdgeWrapping:ji,Color:Wt,ColorManagement:de,ConeGeometry:ll,ConstantAlphaFactor:Vh,ConstantColorFactor:zh,CubeCamera:vf,CubeReflectionMapping:Tr,CubeRefractionMapping:wr,CubeTexture:Vc,CubeUVReflectionMapping:ra,CullFaceBack:lc,CullFaceFront:bh,CullFaceNone:Sh,CustomBlending:Th,CustomToneMapping:$h,CylinderGeometry:gn,Data3DTexture:pf,DataArrayTexture:Fc,DataTexture:Gc,DefaultLoadingManager:Rf,DepthFormat:ss,DepthStencilFormat:as,DepthTexture:Xc,DirectionalLight:Go,DodecahedronGeometry:cl,DoubleSide:Xe,DstAlphaFactor:Ih,DstColorFactor:Fh,DynamicDrawUsage:sa,EqualCompare:sf,EqualDepth:so,EquirectangularReflectionMapping:co,EquirectangularRefractionMapping:uo,Euler:Vn,EventDispatcher:Cr,ExternalTexture:qc,Float32BufferAttribute:ne,FloatType:Jn,FrontSide:Ri,Frustum:sl,GLSL3:fc,GreaterCompare:af,GreaterDepth:oo,GreaterEqualCompare:lf,GreaterEqualDepth:ao,Group:qe,HalfFloatType:hs,HemisphereLight:$c,IcosahedronGeometry:Rr,ImageLoader:Cf,ImageUtils:ff,InstancedBufferAttribute:dc,InstancedMesh:Ni,IntType:$o,InterleavedBuffer:yf,InterleavedBufferAttribute:js,KeepStencilOp:mr,LatheGeometry:ca,Layers:Oc,LessCompare:rf,LessDepth:ro,LessEqualCompare:Ic,LessEqualDepth:Er,Light:jc,Line:bf,LineBasicMaterial:aa,LineSegments:al,LinearFilter:Cn,LinearMipmapLinearFilter:$i,LinearMipmapNearestFilter:qa,LinearSRGBColorSpace:Ar,LinearToneMapping:Xh,LinearTransfer:Gs,Loader:ul,LoadingManager:Af,Material:Ui,MathUtils:Me,Matrix3:Kt,Matrix4:Ee,MaxEquation:Ch,Mesh:ke,MeshBasicMaterial:ze,MeshDepthMaterial:Tf,MeshDistanceMaterial:wf,MeshStandardMaterial:rn,MinEquation:Rh,MirroredRepeatWrapping:Hs,MixOperation:Gh,MultiplyBlending:uc,MultiplyOperation:Ec,NearestFilter:Sn,NearestMipmapLinearFilter:Cs,NearestMipmapNearestFilter:Jh,NeutralToneMapping:Zh,NeverCompare:nf,NeverDepth:no,NoBlending:li,NoColorSpace:Si,NoToneMapping:bi,NormalBlending:Sr,NotEqualCompare:of,NotEqualDepth:lo,Object3D:Re,ObjectSpaceNormalMap:ef,OneFactor:Dh,OneMinusConstantAlphaFactor:Hh,OneMinusConstantColorFactor:kh,OneMinusDstAlphaFactor:Nh,OneMinusDstColorFactor:Oh,OneMinusSrcAlphaFactor:eo,OneMinusSrcColorFactor:Uh,OrthographicCamera:Kc,PCFShadowMap:bc,PCFSoftShadowMap:Eh,PMREMGenerator:mc,PerspectiveCamera:An,Plane:Xi,PlaneGeometry:bn,Points:Wc,PointsMaterial:ol,PolyhedronGeometry:la,Quaternion:Hn,RED_GREEN_RGTC2_Format:Bo,RED_RGTC1_Format:Fo,REVISION:jo,RGBADepthPacking:tf,RGBAFormat:On,RGBAIntegerFormat:el,RGBA_ASTC_10x10_Format:Po,RGBA_ASTC_10x5_Format:Ao,RGBA_ASTC_10x6_Format:Ro,RGBA_ASTC_10x8_Format:Co,RGBA_ASTC_12x10_Format:Do,RGBA_ASTC_12x12_Format:Lo,RGBA_ASTC_4x4_Format:xo,RGBA_ASTC_5x4_Format:Mo,RGBA_ASTC_5x5_Format:yo,RGBA_ASTC_6x5_Format:So,RGBA_ASTC_6x6_Format:bo,RGBA_ASTC_8x5_Format:Eo,RGBA_ASTC_8x6_Format:To,RGBA_ASTC_8x8_Format:wo,RGBA_BPTC_Format:Uo,RGBA_ETC2_EAC_Format:vo,RGBA_PVRTC_2BPPV1_Format:mo,RGBA_PVRTC_4BPPV1_Format:po,RGBA_S3TC_DXT1_Format:Us,RGBA_S3TC_DXT3_Format:Is,RGBA_S3TC_DXT5_Format:Ns,RGBFormat:Dc,RGB_BPTC_SIGNED_Format:Io,RGB_BPTC_UNSIGNED_Format:No,RGB_ETC1_Format:go,RGB_ETC2_Format:_o,RGB_PVRTC_2BPPV1_Format:fo,RGB_PVRTC_4BPPV1_Format:ho,RGB_S3TC_DXT1_Format:Ls,RGFormat:Lc,RGIntegerFormat:tl,Ray:il,RedFormat:Jo,RedIntegerFormat:Qo,ReinhardToneMapping:qh,RenderTarget:df,RepeatWrapping:Qi,ReverseSubtractEquation:Ah,RingGeometry:ua,SIGNED_RED_GREEN_RGTC2_Format:zo,SIGNED_RED_RGTC1_Format:Oo,SRGBColorSpace:un,SRGBTransfer:Se,Scene:Mf,ShaderChunk:Zt,ShaderLib:jn,ShaderMaterial:Dn,ShortType:Ac,Source:nl,Sphere:ir,SphereGeometry:Fi,Sprite:Hc,SpriteMaterial:rl,SrcAlphaFactor:to,SrcAlphaSaturateFactor:Bh,SrcColorFactor:Lh,StaticDrawUsage:ko,SubtractEquation:wh,SubtractiveBlending:cc,TangentSpaceNormalMap:Uc,Texture:Ke,TextureLoader:Yc,TorusGeometry:Ci,Triangle:Rn,UVMapping:Tc,Uint16BufferAttribute:Bc,Uint32BufferAttribute:zc,UniformsLib:dt,UniformsUtils:_f,UnsignedByteType:ei,UnsignedInt101111Type:Cc,UnsignedInt248Type:rs,UnsignedInt5999Type:Rc,UnsignedIntType:tr,UnsignedShort4444Type:Ko,UnsignedShort5551Type:Zo,UnsignedShortType:is,VSMShadowMap:ii,Vector2:kt,Vector3:I,Vector4:Be,WebGLCoordinateSystem:Qn,WebGLCubeRenderTarget:xf,WebGLRenderTarget:er,WebGLRenderer:Of,WebGLUtils:Ff,WebGPUCoordinateSystem:Ws,WebXRController:Ya,ZeroFactor:Ph,createCanvasElement:hf},Symbol.toStringTag,{value:"Module"})),ut=(...i)=>new I(...i),Ka=1495978707e-1,Ue=946073e7,$s=299792.458,hn=44e5,Jc=i=>hn*i**.43,$e=[],at={},Wo=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let ha=0;function ye(i,t,e,n,r,s,a=3.05){const o={id:i,name:t,kind:e,r:n,p:r,info:s,section:ha,view:a,delta:ut()};return $e.push(o),at[i]=o,r}ye("station","天宫空间站","空间站",.022,ut(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const Bf=ye("earth","地球","行星",6371,ut(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");ye("moon","月球","卫星",1737,Bf.clone().add(ut(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");ha++;const zf=ye("sun","太阳","恒星",696340,Bf.clone().add(ut(-.48,0,-1).setLength(hn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function Ln(i,t,e=0){return ut(Math.cos(t),e,Math.sin(t)).setLength(Jc(i)).add(zf)}ye("mercury","水星","行星",2440,Ln(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");ye("venus","金星","行星",6052,Ln(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");ye("mars","火星","行星",3390,Ln(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");ye("belt","小行星带","岩石群",.6,Ln(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const fl=ye("jupiter","木星","行星",69911,Ln(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),O_=ye("saturn","土星","行星",58232,Ln(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);ye("uranus","天王星","行星",25362,Ln(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");ye("neptune","海王星","行星",24622,Ln(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");ha++;function fa(i,t,e,n,r,s,a,o){ye(i,t,"卫星",e,ut(s,a,1).setLength(r).add(n),o)}fa("io","木卫一",1822,fl,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");fa("europa","木卫二",1561,fl,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");fa("ganymede","木卫三",2634,fl,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");fa("callisto","木卫四",2410,fl,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");fa("titan","土卫六",2575,O_,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");ye("ceres","谷神星","矮行星",470,Ln(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");ye("pluto","冥王星","矮行星",1188,Ln(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");ye("haumea","妊神星","矮行星",800,Ln(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");ye("makemake","鸟神星","矮行星",715,Ln(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");ye("eris","阋神星","矮行星",1163,Ln(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");ha++;ye("voyager","旅行者 1 号","探测器",.003,ut(.31,.52,-1).setLength($s*86400).add(zf),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const kf=ye("tris","三体星","行星",8440,ut(-.53,.13,-1).setLength(4.37*Ue),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");ye("tri","智子实验场","科幻场景",.012,kf.clone().add(ut(0,8480,0)),"在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[i,t,e,n,r,s]of[["alpha","南门二 A",85e4,-.55,.29,-1],["beta","南门二 B",6e5,.47,.3,-1],["proxima","比邻星",107e3,.17,.42,-1]])ye(i,t,"恒星",e,ut(n,r,s).multiplyScalar(e*17).add(kf),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");ye("sirius","天狼星","恒星",119e4,ut(.82,.47,-1).setLength(8.6*Ue),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");ye("vega","织女星","恒星",164e4,ut(-.19,.38,1).setLength(25*Ue),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");ha++;const Vf=ut(-26e3*Ue,0,0);ye("milky","银河系","棒旋星系",5e4*Ue,Vf,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);ye("hole","人马座 A*","超大质量黑洞",127e5,Vf,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",7);ye("m31","仙女座星系","M31",105e3*Ue,ut(.52,-.23,-1).setLength(25e5*Ue),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");ye("heic0506a","涡状星系","M51",38e3*Ue,ut(-.34,.26,-1).setLength(23e6*Ue),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");ye("opo0328a","草帽星系","M104",25e3*Ue,ut(.87,.12,.44).setLength(29e6*Ue),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");ye("heic0602a","风车星系","M101",85e3*Ue,ut(-.67,-.32,.98).setLength(21e6*Ue),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");function Bn(i){for(const[t,e]of[[Ue*1e6,"百万光年"],[Ue,"光年"],[$s*86400,"光日"],[Ka,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(i>=t*.99999||t===.001)return(i/t).toLocaleString("en-US",{maximumFractionDigits:i/t<10?2:1})+" "+e}function B_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,u=new Ie;let c=0;for(let p=0;p<i.length;++p){const l=i[p];let f=0;if(e!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in l.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(l.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in l.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(l.morphAttributes[d])}if(t){let d;if(e)d=l.index.count;else if(l.attributes.position!==void 0)d=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;u.addGroup(c,d,p),c+=d}}if(e){let p=0;const l=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)l.push(d.getX(g)+p);p+=i[f].attributes.position.count}u.setIndex(l)}for(const p in s){const l=ch(s[p]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;u.setAttribute(p,l)}for(const p in a){const l=a[p][0].length;if(l===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[p]=[];for(let f=0;f<l;++f){const d=[];for(let _=0;_<a[p].length;++_)d.push(a[p][_][f]);const g=ch(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;u.morphAttributes[p].push(g)}}return u}function ch(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){const p=i[c];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=p.gpuType),r!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=p.count*e}const a=new t(s),o=new _n(a,e,n);let u=0;for(let c=0;c<i.length;++c){const p=i[c];if(p.isInterleavedBufferAttribute){const l=u/e;for(let f=0,d=p.count;f<d;f++)for(let g=0;g<e;g++){const _=p.getComponent(f,g);o.setComponent(f+l,g,_)}}else a.set(p.array,u);u+=p.count*e}return r!==void 0&&(o.gpuType=r),o}function z_(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let a=0;const o=Object.keys(i.attributes),u={},c={},p=[],l=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let M=0,x=o.length;M<x;M++){const v=o[M],y=i.attributes[v];u[v]=new y.constructor(new y.array.constructor(y.count*y.itemSize),y.itemSize,y.normalized);const b=i.morphAttributes[v];b&&(c[v]||(c[v]=[]),b.forEach((A,C)=>{const S=new A.array.constructor(A.count*A.itemSize);c[v][C]=new A.constructor(S,A.itemSize,A.normalized)}))}const d=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=d*_;for(let M=0;M<s;M++){const x=n?n.getX(M):M;let v="";for(let y=0,b=o.length;y<b;y++){const A=o[y],C=i.getAttribute(A),S=C.itemSize;for(let E=0;E<S;E++)v+=`${~~(C[l[E]](x)*_+m)},`}if(v in e)p.push(e[v]);else{for(let y=0,b=o.length;y<b;y++){const A=o[y],C=i.getAttribute(A),S=i.morphAttributes[A],E=C.itemSize,w=u[A],L=c[A];for(let B=0;B<E;B++){const H=l[B],W=f[B];if(w[W](a,C[H](x)),S)for(let q=0,F=S.length;q<F;q++)L[q][W](a,S[q][H](x))}}e[v]=a,p.push(a),a++}}const h=i.clone();for(const M in i.attributes){const x=u[M];if(h.setAttribute(M,new x.constructor(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)),M in c)for(let v=0;v<c[M].length;v++){const y=c[M][v];h.morphAttributes[M][v]=new y.constructor(y.array.slice(0,a*y.itemSize),y.itemSize,y.normalized)}}return h.setIndex(p),h}const Ts=new I;function Nn(i,t,e,n,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),u=Math.PI/4;Ts.copy(t),Ts[n]=0,Ts.normalize();const c=.5*a/(a+o),p=1-Ts.angleTo(i)/u;return Math.sign(Ts[e])===1?p*c:o/(a+o)+c+c*(1-p)}class Qc extends Ii{constructor(t=1,e=1,n=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const u=new I,c=new I,p=new I(t,e,n).divideScalar(2).subScalar(s),l=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=l.length/6,_=new I,m=.5/a;for(let h=0,M=0;h<l.length;h+=3,M+=2)switch(u.fromArray(l,h),c.copy(u),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),l[h+0]=p.x*Math.sign(u.x)+c.x*s,l[h+1]=p.y*Math.sign(u.y)+c.y*s,l[h+2]=p.z*Math.sign(u.z)+c.z*s,f[h+0]=c.x,f[h+1]=c.y,f[h+2]=c.z,Math.floor(h/g)){case 0:_.set(1,0,0),d[M+0]=Nn(_,c,"z","y",s,n),d[M+1]=1-Nn(_,c,"y","z",s,e);break;case 1:_.set(-1,0,0),d[M+0]=1-Nn(_,c,"z","y",s,n),d[M+1]=1-Nn(_,c,"y","z",s,e);break;case 2:_.set(0,1,0),d[M+0]=1-Nn(_,c,"x","z",s,t),d[M+1]=Nn(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),d[M+0]=1-Nn(_,c,"x","z",s,t),d[M+1]=1-Nn(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),d[M+0]=1-Nn(_,c,"x","y",s,t),d[M+1]=1-Nn(_,c,"y","x",s,e);break;case 5:_.set(0,0,-1),d[M+0]=Nn(_,c,"x","y",s,t),d[M+1]=1-Nn(_,c,"y","x",s,e);break}}static fromJSON(t){return new Qc(t.width,t.height,t.depth,t.segments,t.radius)}}const Qt=15001320,$t=9543342,Fe=1516082,en=13144133,vr=14495780;function Pn(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const r=new Ef(n);return r.colorSpace=un,r.anisotropy=4,r}const Ks=i=>new ze({color:i});function hi(){const i=new Map,t=new qe;function e(c,p,l,f,d,g=0,_=0,m=0){const h=c.index?c.toNonIndexed():c;h.rotateX(g).rotateY(_).rotateZ(m).translate(l,f,d),i.has(p)||i.set(p,[]),i.get(p).push(h)}const n=(c,p,l,f,...d)=>e(new Ii(p,l,f),c,...d),r=(c,p,l,f,d,...g)=>e(new Qc(p,l,f,2,d),c,...g),s=(c,p,l,...f)=>e(new gn(p,p,l,24),c,...f),a=(c,p,l,f,...d)=>e(new Fi(1,24,16).scale(p,l,f),c,...d);function o(c,p,l,f){const d=ut(...l),g=ut(...f),_=g.clone().sub(d),m=new gn(p,p,_.length(),8);m.applyQuaternion(new Hn().setFromUnitVectors(ut(0,1),_.normalize())),e(m,c,...d.lerp(g,.5))}function u(){for(const[c,p]of i){const l=c.isMaterial?c:new rn({color:c,roughness:c===en?.31:.59,metalness:c===en?.45:.16});t.add(new ke(B_(p),l))}return t}return{put:e,box:n,pad:r,cyl:s,ball:a,rod:o,end:u}}const We=Math.PI/2;function tu(i,t,e,n){i.fillStyle="#eb2119",i.fillRect(t,e,n,n*2/3),i.fillStyle="#ffdf41";for(const[r,s,a]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){i.beginPath();for(let o=0;o<10;o++){let u=o*Math.PI/5-We,c=n*a*(o%2?.42:1);i.lineTo(t+r*n+Math.cos(u)*c,e+s*n+Math.sin(u)*c)}i.fill()}}function k_(){const{box:i,cyl:t,ball:e,rod:n,put:r,end:s}=hi(),a=new rn({map:Pn(256,512,l=>{l.fillStyle="#8590b7",l.fillRect(0,0,256,512);for(let f=0;f<12;f++)for(let d=0;d<40;d++)l.fillStyle=["#243874","#263992","#1b2861","#304783"][(f*17+d*3)%4],l.fillRect(f*21+2,d*12.7+2,20.4,11.8);l.fillStyle="#c7b68c";for(let f=1;f<5;f++)l.fillRect(0,f*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),o=new ze({map:Pn(512,128,l=>{l.fillStyle="#e5e5e4",l.fillRect(0,0,512,128),tu(l,8,11,156),l.fillStyle="#161c35",l.font="bold 59px sans-serif",l.fillText("中国空间站",189,72),l.font="21px sans-serif",l.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),u=Ks(6811647);function c(l,f,d,g=Qt){t(g,f,d,l,0,0,0,0,We);for(let _ of[-1,1])for(let m of[.07,.24,.46])t(m===.24?Fe:$t,f+.04,.085,l+_*(d/2-m),0,0,0,0,We);for(let _=0;_<12;_++){const m=_*Math.PI/6;i($t,d,.035,.045,l,f*Math.cos(m),f*Math.sin(m),m)}}c(0,1.74,4);for(const l of[-1,1]){c(l*6.25,1.63,8),c(l*11.12,1.36,1.8,en),c(l*13.1,1.03,2.3),c(l*15.1,.65,1.7,Fe),t(Fe,.4,5,l*17,0,0,0,0,We);for(let f=0;f<7;f++)i(f%3?Qt:$t,.88,.14,1.52,l*(2.8+f),1.56,0),i(f%2?13817563:Qt,.94,1.1,.13,l*(2.7+f),.07,1.6),i(en,.07,.07,1.2,l*(3+f),1.9,.3),n($t,.045,[l*(2.5+f),1.6,0],[l*(3+f),1.9,.3]);r(new bn(3.8,.95),o,l*6.1,.12,1.7);for(const f of[-1,1]){const d=l*17.3;for(let g=0;g<3;g++){let _=f*(3.94+5.8*g);i(a,4.15,5.68,.07,d,_,0);for(const m of[-1,1])i($t,.047,5.76,.095,d+m*2.08,_,0);i(en,4.2,.065,.1,d,_+f*2.87,0)}i($t,.15,18,.15,d,f*9.7,-.12),i(en,.46,1.3,.55,d,f*.6,0),e(u,.095,.095,.095,d,f*18.47,.11)}t($t,.23,2,l*9,2.2,0),e(Qt,.84,.22,.84,l*9,3.24,0,.61)}for(const[l,f,d,g]of[[-5.6,1.6,8,Qt],[-11,2.07,5.4,Qt],[-14.2,1.55,1.3,en],[-17,1.1,4,$t],[2.5,1,2,en],[4.4,1.26,2.3,Qt],[6.7,1.05,2.5,Fe],[8.4,.98,1,Qt]]){t(g,f,d,0,0,l,We);for(let _ of[-.47,-.39,.4,.47])t($t,f+.07,.105,0,0,l+d*_,We)}for(const l of[-1,1]){for(const f of[-17,4.5])i($t,7,.09,.12,l*3.8,0,f),i(a,4.6,1.77,.05,l*4.2,0,f,.5);for(let f=0;f<2;f++)i(a,4.3,.08,3.56,l*(4.6+f*4.46),0,-11);t($t,.22,12,l*6,0,-11,0,0,We),n(Qt,.15,[0,1,-4],[l*3,3,-6]),n(Qt,.15,[l*3,3,-6],[l*7,2,-7])}const p=s();return p.rotation.set(.4,-.51,.3,"ZYX"),p}function V_(){const{pad:i,cyl:t,ball:e,rod:n,box:r,end:s}=hi(),a=Ks(7928575),o=new ze({map:Pn(192,128,u=>tu(u,0,0,192))});i(Qt,.54,.64,.37,.14,0,.1,0),e(Qt,.26,.265,.265,0,.57,0),e(Fe,.255,.215,.24,0,.57,-.065),e(en,.249,.195,.24,0,.57,-.081),t($t,.235,.07,0,.36,0),i(Fe,.54,.7,.28,.055,0,.07,.21),i(Qt,.495,.65,.26,.05,0,.08,.265),i($t,.4,.27,.04,.015,0,.212,.399),r(o,.25,.16,.012,0,.225,.426);for(let u=0;u<5;u++)r(Fe,.29,.014,.012,0,-.055-u*.026,.401);for(const u of[-1,1]){e(Qt,.146,.155,.16,u*.29,.24,0),n(Qt,.115,[.31*u,.23,0],[.457*u,-.06,-.08]),n(vr,.119,[.34*u,.17,-.017],[.36*u,.13,-.028]),e($t,.111,.108,.11,.46*u,-.06,-.08),n(Qt,.104,[.46*u,-.06,-.08],[.59*u,-.15,-.305]),e(Qt,.09,.092,.145,u*.6,-.16,-.34),i(Qt,.24,.46,.25,.096,.148*u,-.336,0,0,0,u*.12),e($t,.116,.12,.12,u*.18,-.534,.025),i(Qt,.212,.37,.21,.067,.2*u,-.67,.135,-.55,0,u*.1),t(vr,.11,.045,u*.2,-.71,.16,-.55),i(Qt,.216,.19,.34,.045,u*.22,-.85,.17,-.5),i(Fe,.22,.05,.35,.015,u*.22,-.94,.202,-.5),t($t,.077,.53,.302*u,.04,.25),t(Fe,.085,.125,.302*u,-.187,.25),t(a,.089,.03,.302*u,-.237,.25),r(a,.048,.022,.03,.173*u,-.164,.405);for(let c=0;c<5;c++)t(12830407,.125,.018,u*.149,-.32-c*.035,0)}return s()}function H_(i){const{put:t,box:e,cyl:n,rod:r,end:s}=hi(),a=11765828,o=2435129;for(let l=0;l<24;l++){const f=l*Math.PI/12,d=Math.cos(f),g=Math.sin(f),_=m=>[m*d,.82+.523*m*m*.205-.852*m*g,.852*m*m*.205+.523*m*g];r($t,.009,_(.16),_(.9)),r($t,.009,_(.9),_(1.84)),l%6===3&&r($t,.025,_(1.8),[0,1.69,1.53]),e(l%3?a:o,.216,.39,.076,.93*d,.038,.93*g,0,We-f);for(let m=0;m<3;m++)e($t,.17,.015,.02,.975*d,.22-m*.06,.975*g,0,We-f);n($t,.006,.01,.224*d,.05+.224*g,1.119,We)}t(new Ci(1.84,.026,8,88),$t,0,1.183,.592,1.02-We);for(let l=0;l<4;l++)n(l%2?en:o,.094-l*.01,.085,0,1.747+l*.046,1.624+l*.073,1.02);for(let l of[-1,1]){for(let f=0;f<3;f++){const d=(g,_)=>[l*(.83+g*.21),.19*Math.sin(_*2.094),.19*Math.cos(_*2.094)];for(let g=0;g<11;g++)r($t,.012,d(g,f),d(g+1,f)),r(a,.011,d(g,f),d(g+1,f+1));e(o,.24,.23,.31,l*3.54,.27-f*.195,.24),n($t,.09,.17,l*3.54,.27-f*.195,.45,We),n(397353,.073,.018,l*3.54,.27-f*.195,.54,We)}for(let f=0;f<9;f++)e(f%2?$t:a,.14,.022,.012,l*.345,-.155+f*.048,1.077);for(let f=0;f<4;f++)r(f%2?$t:en,.007,[l*.46,.19-f*.027,1.02],[l*.675,-.26,.78])}for(let l=0;l<3;l++){const f=-2.98-l*.49;n(o,.189,.46,f,0,0,0,0,We);for(let d=0;d<10;d++)e($t,.442,.025,.55,f,0,0,d*.314)}for(let l=0;l<32;l++){const f=(d,g)=>[-.7-d*.262,.23+d*.127+g*.074,-d*.0625];r($t,.009,f(l,1),f(l+1,1)),r($t,.007,f(l,l%2),f(l+1,1-l%2))}const u=[];for(let l=0;l<24;l++)u.push(new kt(l*.08,(l*.08)**2*.205));t(new ca(u,72),new rn({color:Qt,side:Xe}),0,.82,0,1.02),n(Fe,.92,.67,0,.05,0),n(en,.96,.12,0,.36,0),n(en,.96,.08,0,-.28,0),e(Fe,.93,.55,.52,0,.04,.805),n(en,.232,.07,0,.05,1.08,We);const c=new oa(.214,64),p=c.attributes.uv;for(let l=0;l<p.count;l++)p.setXY(l,.238+(p.getX(l)-.5)*.456,.51+(p.getY(l)-.5)*.807);t(c,new ze({map:i}),0,.05,1.119);for(let l of[-1,1]){r(Qt,.032,[l*1.4,1.13,.54],[0,1.69,1.53]),r($t,.016,[l*.53,-.19,0],[l*4,-3.55,.5]);for(let f=0;f<3;f++)r($t,.018,[l*.8,.21*Math.cos(f*2),.19*Math.sin(f*2)],[l*3.14,0,0]);for(let f=0;f<12;f++)r($t,.013,[l*(.92+.18*f),-.13,0],[l*(1.13+.18*f),.13,0])}n(en,.115,.26,0,1.69,1.53,1.02);for(let l=0;l<15;l++)n(Fe,.21,.079,-2.73-.098*l,0,0,0,0,We);for(let l=0;l<3;l++)e(en,.31,.25,.56,2.82+l*.32,0,0);return r($t,.025,[-.7,.23,0],[-9.1,4.3,-2]),s()}function G_(){const{box:i,pad:t,cyl:e,ball:n,rod:r,end:s}=hi(),a=Ks(5369087);t(Qt,.46,.54,.31,.1,0,-.455,.1),t(Fe,.39,.2,.145,.04,0,-.36,-.075),t($t,.36,.165,.135,.023,0,-.36,-.097),t(Fe,.228,.15,.092,.019,0,-.335,-.14);for(let b=0;b<6;b++)i(a,.021,.006,.034,(b-2.5)*.031,-.257,-.15);for(const b of[-1,1]){e(Fe,.029,.038,b*.154,-.275,-.118),e(b===1?vr:a,.025,.012,b*.154,-.252,-.118),n(Qt,.115,.12,.12,b*.235,-.275,.049),r(Qt,.105,[b*.111,-.625,.06],[b*.174,-1.014,-.163]);for(let A=0;A<6;A++)e(A===4?vr:$t,.109,.015,b*(.14+A*.005),-.82-A*.03,-.045-A*.016,.52);n(Fe,.1,.123,.118,b*.175,-1.022,-.17),t(Qt,.215,.17,.162,.047,b*.174,-1.02,-.222,.24),r(Qt,.097,[b*.176,-1.06,-.163],[b*.21,-1.38,-.46]),e(vr,.1,.044,b*.202,-1.31,-.399,.74),t(Qt,.218,.204,.348,.063,b*.216,-1.445,-.525,.34),t(Fe,.227,.057,.354,.018,b*.216,-1.547,-.542,.34);for(let A=0;A<4;A++)i($t,.14,.014,.014,b*.216,-1.324-A*.008,-.54-A*.023)}const o=s(),u=new gn(1,1,1,16),c=new Ni(u,new rn({roughness:.7}),12);c.frustumCulled=!1,c.instanceMatrix.setUsage(sa),o.add(c);const p=[-1,1].map(b=>{const{pad:A,ball:C,end:S}=hi();A(Qt,.104,.083,.12,.037,0,0,0),A(Fe,.082,.013,.064,.006,0,.043,0);for(let w=0;w<4;w++)C(Qt,.014,.028,.052,.023*(w-1.5),-.006,-.078+.007*Math.abs(w-1.5));C(Qt,.026,.026,.047,-b*.05,-.01,-.024,.2,b*.5);const E=S();return o.add(E),E}),l=new Re,f=new Wt,d=ut(0,1),g=ut(),_=ut(),m=ut(),h=ut(),M=ut();let x=0;function v(b,A,C,S){l.position.lerpVectors(b,A,.5),l.quaternion.setFromUnitVectors(d,g.subVectors(A,b).normalize()),l.scale.set(C,b.distanceTo(A)+.012,C),l.updateMatrix(),c.setMatrixAt(x,l.matrix),c.setColorAt(x++,f.setHex(S))}o.userData.pose=(b,A,C,S)=>{o.position.copy(b),Math.hypot(A.x,A.z)>.15&&(o.rotation.y=Math.atan2(-A.x,-A.z));const E=Me.smoothstep(-A.y,.32,.99),w=.155+.25*E;o.position.x+=w*Math.sin(o.rotation.y),o.position.z+=w*Math.cos(o.rotation.y),o.rotation.x=.085+S*.045,o.rotation.order="YXZ",o.updateMatrixWorld(!0),x=0;for(let L=0;L<2;L++){const B=L===0?-1:1,H=C?.children[L];h.set(B*.235,-.27,.048),p[L].visible=!H?.visible,H?.visible?(_.copy(H.userData.wrist),o.worldToLocal(H.localToWorld(_))):(_.set((.42+.135*E)*B,-.6+S*.028,-.28+.125*E),p[L].position.copy(_),p[L].position.z-=.04,p[L].rotation.set(-.18,B*.32,B*-.46)),m.lerpVectors(h,_,.51);const W=Math.sqrt(Math.max(0,.31**2-.25*h.distanceToSquared(_)));m.y-=W*.88,m.x+=W*.46*B,v(h,m,.083,Qt),v(h,M.lerpVectors(h,m,.3),.085,$t),v(M.lerpVectors(h,m,.35),y.lerpVectors(h,m,.43),.086,vr),v(m,_,.069,Qt),v(M.lerpVectors(m,_,.79),_,.075,Fe),v(M.lerpVectors(m,_,.82),y.lerpVectors(m,_,.88),.076,vr)}c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0};const y=ut();return o}function W_(){const{box:i,put:t,rod:e,cyl:n,pad:r,end:s}=hi(),a=2118806,o=Ks(14875391),u=Ks(3931608),c=new ze({map:Pn(512,320,l=>{l.fillStyle="#062241",l.fillRect(0,0,512,320),l.fillStyle="#1484c1",l.fillRect(0,0,512,52),l.fillStyle="white",l.font="bold 27px sans-serif",l.fillText("天和  /  TIANGONG    ·    01",18,36);for(let f=0;f<6;f++){l.fillStyle=f%2?"#17456a":"#123657",l.fillRect(10,66+40*f,490,36),l.fillStyle="#62ffe3",l.font="23px monospace",l.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][f],24,92+40*f);for(let d=0;d<60;d++)l.fillRect(251+3.8*d,82+40*f+9*Math.sin(.26*d+f),3,3)}})}),p=new ze({map:Pn(512,100,l=>{l.fillStyle="#132d54",l.fillRect(0,0,512,100),tu(l,15,12,110),l.fillStyle="white",l.font="bold 42px sans-serif",l.fillText("天和   TIANHE",160,65)})});for(let l of[-1,1]){i(Qt,.08,3.28,18,l*1.74,0,-3),i(Qt,3.46,.08,18,0,l*1.61,-3);for(const f of[-1,1])i($t,.52,.54,18,l*1.49,f*1.37,-3,0,0,Math.PI/4),i(f>0?o:a,.14,.06,18,l*1.12,f*1.394,-3,0,0,-l*f*.6),e(a,.023,[l*1.19,f*1.11,6],[l*1.19,f*1.11,-12]);for(let f=0;f<10;f++){const d=5-f*1.69;for(let g=0;g<3;g++){const _=(g-1)*.76;i(f%3?Qt:14213607,.14,.727,1.61,l*1.59,_,d),i(g===1?a:$t,.04,.045,1.61,l*1.5,_+.303,d),i(Fe,.024,.22,.4,l*1.495,_+.1,d-.42);for(let m=0;m<5;m++)i(m===3?u:en,.03,.049,.035,l*1.469,_+.12,d-.55+m*.062);for(const m of[-1,1])i(a,.06,.22,.04,l*1.46,_-.08,d+.45+m*.13);i(a,.05,.035,.27,l*1.43,_-.18,d+.45)}i(13095897,2.16,.07,1.61,0,l*1.535,d);for(let g=0;g<6;g++)i($t,.012,.015,1.56,(g-2.5)*.33,l*1.49,d);if(f%3===1){r(13945787,.46,.59,.84,.068,l*1.28,-.64,d);for(const g of[-1,1])i(Qt,.48,.6,.045,l*1.28,-.64,d+.22*g)}if(f%3===2){i(Fe,.58,.39,.04,l*1.17,.04,d,0,-l*.82),t(new bn(.54,.35),c,l*1.15,.04,d+.022,0,-l*.82),i($t,.59,.03,.34,l*1.04,-.19,d+.126,0,-l*.82);for(let g=0;g<5;g++)i(Fe,.5,.012,.032,l*(1.067-g*.028),-.168,d+.1+g*.027,0,-l*.82)}for(let g=0;g<2;g++)e(g?a:en,.011,[l*1.27,1.04,d+.8],[l*1.42,.62+g*.08,d-.5])}}for(const l of[5.68,-3.2,-11.6]){for(const f of[-1,1])i(Qt,.64,3.2,.18,f*1.41,0,l),i(Qt,2.42,.57,.18,0,f*1.37,l);for(let f=0;f<4;f++)t(new Ci(1.05+f*.075,.061,8,56),[a,Qt,$t,Qt][f],0,0,l);for(let f=0;f<12;f++)n(Fe,.034,.12,1.136*Math.cos(f*.524),1.136*Math.sin(f*.524),l+.055,We);t(new bn(1.13,.219),p,0,1.285,l+.16)}return n($t,1.7,.08,0,0,-11.81,We),n(a,.7,.09,0,0,-11.7,We),n(Fe,.6,.1,0,0,-11.64,We),s()}function X_(i,t){const e=new qe,{put:n,ball:r,rod:s,end:a}=hi(),o=new rn({color:14805225,roughness:.32,metalness:.28,side:Xe}),u=new rn({color:[1787220,4078674,3355992][t],metalness:.27,roughness:.65,side:Xe}),c=new rn({color:11968888,metalness:.48,roughness:.4}),p=new ze({color:i});function l(_,m){n(new ca(_.map(([h,M])=>new kt(h,M)),48).scale(1,.96,.81),m,0,0,0)}l([[.001,.012],[.12,.016],[.115,.045],[.084,.206],[.067,.271],[.089,.323],[.065,.35],[.033,.355]],u),l([[.042,.335],[.126,.313],[.113,.337],[.063,.369],[.045,.375],[.027,.386]],o);for(const[_,m]of[[.116,.036],[.119,.318],[.074,.349],[.052,.365]])n(new Ci(_,.0025,6,48).scale(1,.81,1),c,0,m*.96,0,Math.PI/2);for(const _ of[-1,1]){const m=new bn(1,1,8,22),h=m.attributes.position;for(let v=0;v<h.count;v++){const y=h.getY(v)+.5,b=h.getX(v)+.5,A=.079+.046*(1-y)**2+.012*y**4,C=.13+b*1.29+.18*(1-y);h.setXYZ(v,_*A*Math.sin(C),.018+.299*y+.036*b*(1-y),A*.82*Math.cos(C))}m.computeVertexNormals(),n(m,o,0,0,0);const M=[_*.128,.215,.033],x=[_*.065,.236,.145];s(u,.025,[_*.091,.316,0],M),s(o,.019,M,x),r(o,.022,.013,.037,...x,0,-_*.54);for(let v=0;v<3;v++)s(c,.004,[_*(.048+v*.009),.237,.164],[_*(.03+v*.012),.248,.194]);s(c,.003,[_*.028,.042,.098],[_*.012,.29,.069])}r(c,.022,.029,.011,0,.292,.082),r(p,.013,.021,.007,0,.293,.091),e.add(a());const f=hi();f.ball(o,.074,.094,.071,0,0,0),f.ball(660774,.061,.064,.042,0,-.003,.044);for(const _ of[-1,1])f.ball(p,.016,.0035,.004,_*.025,.003,.082,0,0,_*.13),f.ball(c,.008,.039,.023,_*.071,-.002,.002),f.ball(o,.016,.041,.034,_*.063,.006,-.008,0,0,-_*.21);f.ball(c,.009,.031,.009,0,.063,.057),f.ball(p,.0035,.014,.005,0,.059,.066);const d=f.end();d.position.y=.417,e.add(d);const g=new Wt(i);return e.userData.animate=(_,m)=>{const h=_*.73+t*2.1;e.position.y=-.47+.003*Math.sin(h),d.rotation.set(.21-.41*m+.019*Math.sin(h),.08*Math.sin(h*.42),0),p.color.copy(g).multiplyScalar(.8+.12*Math.sin(h)+m*.65)},e}const Zi=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。沿着两排车辙回望，可以看到着陆器和放车坡道。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([i,t,e,n,r,s,a,o],u)=>({id:i,name:t,kind:e,lat:r,lon:s,year:n,relief:a,info:o,seed:362+u*31,china:i.startsWith("ce"),rover:u>=5,coords:Math.abs(r).toFixed(3)+"°"+(r<0?"S":"N")+"  "+Math.abs(s).toFixed(3)+"°"+(s<0?"W":"E")})),fe=Math.PI,Bs=Me.clamp,Ds=Me.smoothstep;function dl(i,t){i=Bs(i,-90,90),t=Bs(t,-180,180);const e=Math.imul(Math.round((i+90)*1e4),73856093)^Math.imul(Math.round((t+180)*1e4),19349663);return{id:"wild",custom:!0,name:"自由着陆点",kind:"月面探测",lat:i,lon:t,seed:e,relief:1.4+(e>>>0)%310/100,coords:Math.abs(i).toFixed(3)+"°"+(i<0?"S":"N")+"  "+Math.abs(t).toFixed(3)+"°"+(t<0?"W":"E"),info:"点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。"}}function Hf(i,t){const e=i.lat*fe/180,n=t.lat*fe/180,r=(t.lon-i.lon)*fe/180,s=Math.sin(r)*Math.cos(n),a=Math.cos(e)*Math.sin(n)-Math.sin(e)*Math.cos(n)*Math.cos(r),o=1737*Math.atan2(Math.hypot(a,s),Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(r)),u=(360+Math.atan2(s,a)*180/fe)%360,c=["北","东北","东","东南","南","西南","西","西北"][Math.round(u/45)%8];return{km:o,deg:u,text:o<.001?"当前地点":c+" "+Math.round(u)%360+"° · "+(o<1?Math.round(o*1e3)+" m":o.toFixed(1)+" km")}}const Ne=12040377,xn=1645602,cn=15591900,Mi=7502211;function q_(i,t){const{box:e,rod:n,ball:r,cyl:s,put:a,end:o}=hi(),u=Pn(256,256,h=>{h.fillStyle="#cd872a",h.fillRect(0,0,256,256);for(let M=0;M<3100;M++){const x=t()*256,v=t()*256,y=2+t()*28;h.fillStyle=t()<.5?"#ffea8366":"#5e210756",h.beginPath(),h.moveTo(x,v),h.lineTo(x+t()*y,v+t()*y),h.lineTo(x-y,v+3),h.fill()}});u.wrapS=u.wrapT=Qi,u.repeat.set(3,2);const c=new rn({map:u,bumpMap:u,bumpScale:.055,metalness:.24,roughness:.49}),p=new rn({map:Pn(512,256,h=>{h.fillStyle="#bac1cb",h.fillRect(0,0,512,256);for(let M=0;M<512;M+=32)for(let x=0;x<256;x+=32)h.fillStyle=t()<.5?"#152855":"#243970",h.fillRect(M+1,x+1,31,31),h.fillStyle="#779ade",h.fillRect(M+16,x,1,32)}),roughness:.38,side:Xe}),l=new ze({side:Xe,map:Pn(384,240,h=>{h.fillStyle=i.china?"#eb2020":"#b42131",h.fillRect(0,0,384,240);function M(x,v,y,b=0){h.beginPath();for(let A=0;A<10;A++){const C=A*fe/5+b,S=A%2?y*.39:y;h.lineTo(x+Math.sin(C)*S,v-Math.cos(C)*S)}h.fill()}if(i.china){h.fillStyle="#ffe950",M(64,60,36);for(const[x,v]of[[128,24],[154,48],[154,84],[128,108]])M(x,v,12,Math.atan2(64-x,v-60))}else{h.fillStyle="white";for(let x=1;x<13;x+=2)h.fillRect(0,240*x/13,384,240/13);h.fillStyle="#18386c",h.fillRect(0,0,159,130),h.fillStyle="white";for(let x=0;x<9;x++)for(let v=0;v<6-x%2;v++)M(13+26*v+13*(x%2),7+14.4*x,5.6)}})});function f(h,M,x,v){n(Ne,.022,[h,M-.77,x],[h,M,x]),a(new Fi(v,24,8,0,2*fe,0,1.25).scale(1,.43,1),cn,h,M,x,-2.36),r(Mi,v*.75,v*.08,v*.75,h,M+.09*v,x+.09*v,.79);for(let y=0;y<3;y++){const b=y*2*fe/3;n(xn,.009,[h+v*.79*Math.cos(b),M+v*.6*Math.sin(b),x-v*.6*Math.sin(b)],[h,M+v*.64,x+v*.64])}r(c,.055,.05,.055,h,M+v*.64,x+v*.64)}const d=i.china,g=d?1.05:2.08,_=d?1.32:2.35;a(new gn(g,g,d?1.04:1.72,8),c,0,_,0,0,fe/8);for(const h of[-1,1])for(const M of[-1,1]){const x=h*g*1.5,v=M*g*1.5;s(c,d?.24:.46,.1,x,.068,v),s(Mi,d?.13:.31,.07,x,.15,v),n(Ne,.068,[x,.18,v],[x*.42,_+.28,v*.42]),n(c,.105,[x*.8,_*.32,v*.8],[x*.5,_,v*.5]);for(const y of[0,1])n(xn,.045,[x,.19,v],[y?0:x*.55,_*.68,y?v*.55:0]);e(xn,.13,_*.67,.13,h*.65*g,_,M*.65*g)}if(a(new gn(.21*g,.43*g,_*.41,24),Mi,0,_*.49,0),d){e(Ne,1.92,.12,1.92,0,1.89,0);for(const h of[-1,1]){e(xn,1.56,.055,1.39,1.83*h,1.89,0,.25),e(p,1.49,.059,1.34,1.83*h,1.9,0,.25);for(const M of[-.55,.55])n(Ne,.026,[.8*h,1.21,M],[2*h,1.83,M]);n(Ne,.022,[.79*h,1.89,-.68],[.79*h,2.83,-.68]),e(Ne,.28,.075,3.82,.44*h,.73,2.64,.395);for(let M=0;M<21;M++)e(Mi,.31,.05,.035,.44*h,1.48-M*.068,1.02+M*.164,.395)}e(cn,.53,.48,.68,-.44,2.13,0),f(.45,2.68,-.13,.44),e(l,.53,.32,.01,0,1.64,.975)}else{a(new gn(1.85,2.17,.26,8),xn,0,3.26,0,0,fe/8),e(Mi,2.3,2.1,2.6,0,4.48,-.36),a(new gn(1.43,1.43,1.75,8),Ne,0,4.64,.74,fe/2,0,fe/8);for(const x of[-1,1]){e(xn,.99,1.53,1.75,1.37*x,4.46,-.69),r(x<0?c:Ne,.53,.74,.69,1.54*x,4.8,.35),e(xn,.8,.61,.14,x*.72,5.01,1.64,0,0,-x*.34),e(2046027,.61,.43,.15,x*.72,5.01,1.655,0,0,-x*.34),e(Mi,.62,.9,.66,x*.93,5.48,-.48);for(const v of[-.95,.56])s(xn,.11,.37,x*1.91,4.27,v);n(Ne,.021,[x*.72,5.43,0],[x*.72,6.98,0]),n(cn,.025,[x*.52,6.83,0],[x*.92,6.83,0]),n(Ne,.037,[x*.27,3.38,2.11],[x*.27,.28,3.58])}for(let x=0;x<6;x++)e(xn,.033,1.57,.045,-1.36+x*.54,2.38,1.93),e(Ne,.28,.114,.12,-.74+x*.296,5.56,1.42);for(const x of[-1,1]){for(let v=0;v<4;v++)e(Ne,.024,.91,.04,x*(1.2+v*.11),4.41,.96);n(cn,.024,[x*.54,3.51,2.39],[x*.54,4.06,2.39]),n(cn,.024,[x*.54,4.06,2.39],[x*.54,4.28,1.61]),n(Ne,.039,[x*.6,3.51,2.39],[x*.6,3.02,1.91])}e(xn,1.01,1.14,.14,0,4.05,1.675),e(cn,.93,1.06,.14,0,4.05,1.68),e(l,.56,.32,.025,0,4.17,1.77),e(Ne,1.34,.12,1.06,0,3.46,2.01);for(let x=0;x<10;x++)e(Ne,.53,.044,.095,0,.43+x*.305,3.5-x*.145);f(-.75,6.35,-.48,.57);const h=new bn(1.52,.94,32,6),M=h.attributes.position;for(let x=0;x<M.count;x++)M.setZ(x,.067*Math.sin(14*M.getX(x)+M.getY(x)*3)+.04*Math.cos(M.getX(x)*8));a(h,l,5.49,1.91,3),s(Ne,.022,2.48,4.72,1.24,3),e(Ne,1.57,.025,.025,5.49,2.39,3),e(cn,.85,.08,.63,-3.8,.41,5,.7);for(let x=0;x<10;x++)for(let v=0;v<6;v++)e(11720427,.06,.04,.062,-4.16+.08*x,.61-.062*v,4.85+.074*v,.7);for(const x of[-1,1])n(Ne,.026,[-3.8+x*.34,0,5.29],[-3.8+x*.34,.46,4.93])}if(i.id==="a12"){for(let x=0;x<3;x++){const v=x*fe*2/3,y=Math.cos(v),b=Math.sin(v);s(cn,.28,.09,8+y*1.9,.05,-7+b*1.9),n(cn,.05,[8+1.9*y,.1,-7+1.9*b],[8,1.48,-7]),n(cn,.038,[8+1.9*y,.1,-7+1.9*b],[8,.71,-7])}e(cn,1.05,.58,.92,8,1.04,-7),s(cn,.052,2.07,8,2.02,-7),f(8+.41,1.93,-7,.47),e(p,1.97,.08,1.06,8,3.04,-7,.75)}if(i.id==="a14"){for(const h of[-1,1])s(xn,.26,.134,6.4+.48*h,.263,5,0,0,fe/2),s(Ne,.17,.14,6.4+.48*h,.263,5,0,0,fe/2),n(Ne,.022,[6.4+.41*h,.34,5],[6.4+.28*h,.89,6.28]);e(Ne,.58,.04,.04,6.4,.89,6.28),e(cn,.94,.26,1.16,6.4,.52,5);for(let h=0;h<4;h++)s(Mi,.07,.72,6.08+h*.17,.91,4.57);e(c,.61,.34,.51,6.48,.79,5.11)}if(d||i.rover){const h=d?4:6.7,M=d?5.4:6.5,x=d?.58:.92,v=d?3:2;for(const y of[-1,1])for(let b=0;b<v;b++){const A=(b/(v-1)-.5)*(d?1.03:2.26),C=d?.165:.39;s(xn,C,.19,h+x*y,C,M+A,0,0,fe/2),s(d?c:Mi,C*.65,.2,h+x*y,C,M+A,0,0,fe/2);for(let S=0;S<18;S++){const E=S*fe/9;e(Ne,.205,.02,.024,h+x*y,C+C*Math.cos(E),M+A+C*Math.sin(E),E)}n(Ne,.032,[h+x*y,C,M+A],[h,.48,M+A*.61])}if(e(c,x*1.58,.36,d?1.38:2.65,h,.5,M),d){for(const y of[-1,1])e(p,.71,.038,1.28,h+.86*y,.72,M,0,0,.12*y),e(xn,.71,.025,1.29,h+.86*y,.687,M,0,0,.12*y);e(cn,.85,.055,1.29,h,.71,M),e(l,.39,.23,.01,h,.5,M+.695),s(Ne,.038,.72,h,1.03,M+.38),e(cn,.4,.16,.18,h,1.41,M+.38);for(const y of[-1,1])s(xn,.064,.11,h+y*.116,1.41,M+.51,fe/2);f(h-.2,1.12,M-.37,.24)}else{for(const y of[-1,1])e(cn,.55,.64,.1,h+y*.39,1,M-.34,-.21);f(h+.58,1.71,M+.9,.42),s(Mi,.023,2,h-.62,1.37,M+.94)}}const m=o();for(const h of m.children)h.castShadow=h.receiveShadow=!0;return m}function Y_(i){const t=hi();if(!i.china)for(let e=0;e<39;e++){const n=e/38,r=n<.47?n*10:4.7+(n-.47)*5,s=3.84+Math.sin(n*fe)*1.65+(e%2?.11:-.11)+Math.max(n-.48,0)*11,a=n<.47?-.33:-1.12;for(let o=0;o<9;o++)t.box(4802372,.023,.006,.119,r+(o-4)*.032*Math.cos(a),.006,s-(o-4)*.032*Math.sin(a),0,a)}if(i.rover||i.china){const e=i.china?4:6.7,n=i.china?5.4:6.5;for(let r=0;r<104;r++){const s=r/104,a=s*fe,o=e*.5;for(const u of[-1,1]){const c=o+u*(i.china?.58:.92);t.box(5460562,.185,.007,.038,o-c*Math.cos(a),.008,n-1+c*Math.sin(a),0,a)}}}return t.end()}function j_(i,t,e){const n=Array.from({length:37},()=>{const _=e()*fe*2,m=2+e()**2*28,h=22+m+e()*114;return[h*Math.sin(_),h*Math.cos(_),m]});if(t.custom){n.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9]);for(let _=0;_<22;_++){const m=e()*2*fe,h=1.9+5*e(),M=13+h+e()*47;n.push([Math.sin(m)*M,Math.cos(m)*M,h])}}function r(_,m){const h=Math.hypot(_,m);if(!t.custom&&h<14)return 0;let M=.28*Math.sin(_*.43+m*.16)*Math.sin(m*.25)+.082*Math.sin(_*1.18-m*1.31);M+=t.relief*.47*Math.sin(_*.082)*Math.cos(m*.046);for(const[b,A,C]of n){const S=((_-b)**2+(m-A)**2)/(C*C);S<2.25&&(M+=C*(.075*Math.exp(-12*(S-1)**2)-.24*(1-Ds(S,0,1))))}const x=Math.atan2(_,m),v=t.seed,y=1.7+.58*Math.sin(7*x+v)+.32*Math.cos(x*21)+.13*Math.cos(x*49+v)+.06*Math.cos(133*x);return M*(t.custom?Ds(h,2,6):Ds(h,14,32))+t.relief*y*3.7*Ds(h,75+17*Math.sin(8*x),212+16*Math.sin(19*x))}const s=new bn(520,520,244,244).rotateX(-fe/2),a=s.attributes.position,o=[];for(let _=0;_<a.count;_++){const m=a.getX(_),h=a.getZ(_),M=r(m,h);a.setY(_,M),s.attributes.uv.setXY(_,m/8,h/8);const x=(t.id==="a16"?1:.82)*(.89+.14*e()+.08*Math.sin(.43*m)*Math.cos(.25*h));o.push(x,x*.968,x*.95)}s.setAttribute("color",new ne(o,3)),s.computeVertexNormals();const u=Pn(768,768,(_,m,h)=>{const M=_.createImageData(m,h);for(let x=0;x<M.data.length;x+=4){const v=132+68*e()+31*e();M.data.set([v,v,v,255],x)}_.putImageData(M,0,0);for(let x=0;x<14e3;x++){const v=e()*m,y=e()*h,b=.4+e()**8*5;_.fillStyle="#25252859",_.beginPath(),_.ellipse(v+b*.61,y,b*1.24,b*.68,-.3,0,2*fe),_.fill(),_.fillStyle="#e3dfda6b",_.beginPath(),_.arc(v,y,b*.71,0,2*fe),_.fill()}});u.wrapT=u.wrapS=Qi;const c=new rn({vertexColors:!0,map:u,bumpMap:u,bumpScale:.026,roughness:1});if(t.id==="a17"){const _=new ke(new oa(1.2,29),new rn({map:u,color:11626561}));_.rotation.x=-fe/2,_.position.set(-5.6,.003,2.7),_.scale.y=.57,_.receiveShadow=!0,i.add(_)}const p=new ke(s,c);p.receiveShadow=!0,i.add(p);const l=new cl(1,1),f=new Ni(l,new rn({roughness:1,flatShading:!0}),3400),d=new Re,g=new Wt;for(let _=0;_<f.count;_++){const m=e()*fe*2,h=1+e()**2*103,M=Math.cos(m)*h,x=Math.sin(m)*h,v=.018+e()**7*(h<11?.14:h<21?.42:1.56);d.position.set(M,r(M,x)-v*.18,x),d.scale.set(v*(1+e()*.88),v*.77,v),d.rotation.set(e(),e()*6,e()*.7),d.updateMatrix(),f.setMatrixAt(_,d.matrix),f.setColorAt(_,g.setScalar(.082+e()*.27))}return f.castShadow=f.receiveShadow=!0,i.add(f),r}function $_(i,t,e,n){let r=e.seed;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=new qe;i.add(a);const o=j_(a,e,s);e.custom||a.add(q_(e,s),Y_(e));const u=new Go(16774631,3.48);u.position.set(-33,17,13),u.castShadow=!0;const c=u.shadow;c.mapSize.setScalar(n?1024:2048),Object.assign(c.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),c.camera.updateProjectionMatrix(),c.bias=-15e-5,c.normalBias=.023,c.autoUpdate=!1,c.needsUpdate=!0,t.shadowMap.enabled=!0,a.add(u,u.target,new $c(10859222,12893618,.39));const p=new qe;i.add(p);const l=[];for(let y=0;y<3e3;y++)l.push(...ut().setFromSphericalCoords(2700,Math.acos(s()),s()*fe*2));const f=new Ie;f.setAttribute("position",new ne(l,3)),p.add(new Wc(f,new ol({color:8489121,size:1.1,sizeAttenuation:!1})));const d=Math.asin(Math.cos(e.lat*fe/180)*Math.cos(e.lon*fe/180));if(d>0){const y=new Yc().load("./maps/2k_earth_daymap.jpg");y.colorSpace=un;const b=new ke(new Fi(28,48,32),new rn({map:y,emissiveMap:y,emissive:7638718}));b.position.set(.35*Math.cos(d),Math.sin(d),-.94*Math.cos(d)).setLength(1580),b.rotation.set(.46,-.74,-.3),p.add(b)}const g=ut(),_=ut(),m=e.custom?0:e.china?10.9:e.rover?17:14,h={site:e,location:e,altitude:0,speed:0,descent:0,eye:g,reset:M,update:x,dispose:v};function M(){h.descent=4,g.set(e.custom?0:e.china?1.8:e.rover?2.93:1.74,8,m+14),x(0,ut(),1)}function x(y,b,A){if(_.copy(g),b.lengthSq()&&(h.descent=0),h.descent){h.descent=Math.max(0,h.descent-y);const B=Ds(h.descent,0,4);g.z=m+14*B,g.y=1.64+(e.custom?22:6.36)*B}else{g.addScaledVector(b,y*Bs(A*1.9,.06,18)/Math.max(1,b.length()));const B=Math.hypot(g.x,g.z);B>108&&(g.x*=108/B,g.z*=108/B);const H=e.china?1.46:2.41;if(!e.custom&&g.y<(e.china?3.2:6.6)&&Math.hypot(g.x,g.z)<H){const W=Math.atan2(g.z,g.x);g.x=Math.cos(W)*H,g.z=Math.sin(W)*H}g.y=Bs(g.y,o(g.x,g.z)+1.64,52)}const C=e.lat*fe/180,S=Math.hypot(g.x,g.z-m)/1737e3,E=Math.atan2(g.x,m-g.z),w=Math.asin(Bs(Math.sin(C)*Math.cos(S)+Math.cos(C)*Math.sin(S)*Math.cos(E),-1,1)),L=e.lon+Math.atan2(Math.sin(E)*Math.sin(S)*Math.cos(C),Math.cos(S)-Math.sin(C)*Math.sin(w))*180/fe;h.location={lat:w*180/fe,lon:(L+540)%360-180},h.altitude=g.y-o(g.x,g.z),h.speed=y?_.distanceTo(g)/y/1e3:0,a.position.copy(g).negate(),a.updateMatrixWorld(),c.updateMatrices(u)}function v(){const y=new Set;for(const b of[a,p])b.removeFromParent(),b.traverse(A=>{A.geometry?.dispose(),A.material&&y.add(A.material)});for(const b of y)b.map?.dispose(),b.dispose();c.dispose(),t.shadowMap.enabled=!1}return M(),h}const ti={rate:1,time:0},Gf=[0,.25,1,4,12,36],Zs=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],Jl=ut(0,1,0),Wf=[];function pl(i,t,e){for(const[n,r]of i.entries()){const s=at[r],a=at[t].p,o=s.p.clone().sub(a);s.orbit={center:a,offset:o,angle:0,omega:2*Math.PI/e[n]},Wf.push(s)}}pl(Zs,"sun",[45,67,98,130,178,242,311,402]);pl(["station","moon"],"earth",[1/0,32]);pl(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);pl(["titan"],"saturn",[65]);const eu=["alpha","beta","proxima"].map(i=>at[i]),Xo=eu.reduce((i,t)=>i.add(t.p),ut()).divideScalar(3),K_=at.tris.p.clone().sub(Xo),Z_=at.tri.p.clone().sub(at.tris.p),J_=eu.map(i=>i.p.clone().sub(Xo));function Q_(i){const t=ti.time+=i*ti.rate;for(const e of Wf){const n=e.orbit;n.angle=t*n.omega,e.p.copy(n.offset).applyAxisAngle(Jl,n.angle).add(n.center)}for(const[e,n]of eu.entries())n.p.copy(J_[e]).applyAxisAngle(Jl,t*.022).add(Xo);at.tris.p.copy(K_).multiplyScalar(.93+.07*Math.cos(t*.05)).applyAxisAngle(Jl,t*.008).add(Xo),at.tri.p.copy(at.tris.p).add(Z_)}const rr={landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>ut(0,0,at.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>ut(0,0,at.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>ut(0,0,at.earth.r*1.36)],aurora:["极地极光","earth",()=>ut(0,0,at.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>ut(0,0,.003)],system:["俯瞰太阳系","sun",()=>ut(0,7.5,3.6).multiplyScalar(hn)],earthMoon:["地月公转","earth",()=>ut(0,89500,24e3)],rings:["穿入土星环","saturn",()=>ut(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*at.saturn.r).applyAxisAngle(ut(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>ut(-.21,.046,.085).multiplyScalar(at.heic0506a.r)],outside:["从轨道看","tris"],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],photon:["靠近光子环","hole",()=>ut(0,0,at.hole.r*4.23)],disk:["俯瞰吸积盘","hole",()=>ut(0,4.3,6.3).multiplyScalar(at.hole.r)],home:["返回舱外","station"]};for(const i of Zi)rr[i.id]=[i.name,"moon",()=>ut(0,0,at.moon.r*1.008)];for(const i of["sun","earth","moon","saturn","jupiter","tris"])rr[i]=["近看"+at[i].name,i,()=>ut(0,0,at[i].r*1.055)];function zs(i,t=e=>e.d){const e=(s,a,o)=>{const u=Math.max(0,Math.min(1,(s-a)/(o-a)));return 1-u*u*(3-2*u)};if(i===at.earth||i===at.moon){const s=i===at.earth,a=s?at.moon:at.earth;return 1-(s?.922:.72)*e(t(a),a.r*3.2,a.r*3.2+12500)}if(i!==at.sun)return 1;let n=0,r=1;for(const s of Zs){const a=at[s],o=e(t(a),Math.max(76e3,a.r*6),Math.max(76e4,a.r*18));o>n&&(n=o,r=Math.min(1,.015*Math.sqrt(hn*t(i))/i.r))}return 1-(1-r)*n}const Ki=[["station","从天宫出舱，沿太阳翼寻找地球的蓝色边缘。"],["moon","越过月海，看看远处的蓝色地球。"],["sun","注意日面上的黑子，以及边缘升起的日珥。"],["sun","向下看八大行星的轨道，地球外面的小圆环是月球的轨道。","system"],["mars","赤道附近的深色裂谷横贯数千公里。"],["belt","穿过火星和木星之间的岩石群。"],["jupiter","云带之间的橙色漩涡就是大红斑。"],["saturn","寻找土星环中的暗线，它叫卡西尼环缝。"],["saturn","进入环面，近处的冰岩和远处的细粒以不同速度掠过。","rings"],["voyager","追上旅行者 1 号，与它并肩飞行。"],["voyager","靠近金唱片，看看人类为星际来客留下的说明。",!0],["tris","光网沿三体星的山脊延伸，轨道实验场就在极地上空。"],["tri","观测者用光信号同步磁环，开始展开质子。"],["milky","金色信标指向猎户臂上的太阳，银心就在前方。"],["hole","背面的吸积盘被引力弯折，出现在黑洞上方。"],["m31","离开银河系，穿过仙女座星系的蓝色星环。"],["heic0506a","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","进入旋臂，向身后看也能看到近处的星团。","arm"],["opo0328a","从侧面看，草帽星系有一条狭长的尘埃带。"],["station","穿过圆形舱门，看看天和核心舱的设备柜和工作台。","cabin"],["station","回到天宫。现在可以自由飞行，重新拜访喜欢的地方。"]];function Xf(i){return i>Ue?Number((i/Ue).toPrecision(3))+" 光年/s":i>$s?Number((i/$s).toPrecision(3)).toLocaleString("en-US")+" c":i<1?(i*1e3).toFixed(1)+" m/s":Bn(i)+"/s"}const ws=ut(),tv=new Hn;function qf(i,t){return ws.copy(i).normalize().applyQuaternion(tv.copy(t).invert()),{angle:Math.atan2(ws.x,ws.y),behind:ws.z>0,aligned:ws.z<-.988}}function Yf(i){return i.route?i.route.p<.5?"加速":"减速":i.speed?"推进":"悬停"}function ev(i){const t=Pn(1024,154,()=>{});t.generateMipmaps=!1,t.minFilter=Cn;const e=t.image.getContext("2d"),n=new qe;i.add(n);const r={transparent:!0,depthTest:!1,depthWrite:!1},s=new ke(new bn(1.12,.168),new ze({...r,map:t}));s.position.set(0,.59,-1.62),s.renderOrder=8090;const a=new ke(new ll(.023,.07,4),new ze({...r,color:16761451}));a.renderOrder=8091,n.add(s,a);let o="",u=0;return function(p,l,f,d,g,_){if(n.visible=l.active&&!l.menu&&l.source!=="controller"&&(g>=0||!!f.route),!n.visible)return;n.position.copy(l.head),n.quaternion.copy(l.orientation);const{angle:m,behind:h,aligned:M}=qf(d.delta,l.orientation);if(a.visible=!M,a.rotation.z=-m,a.position.set(.53*Math.sin(m),.37*Math.cos(m),-1.35),p<u)return;u=p+.16;const x=(Math.round(Math.atan2(l.look.x,-l.look.z)*180/Math.PI)+360)%360,v=(g>=0?g+1+" / "+Ki.length+"   ":"")+d.name+(h?" · 身后":"")+"    "+x+"°   "+(_?"暂停":Yf(f))+"  "+Xf(_?0:f.speed),y=g>=0&&!f.route?Ki[g][1]:f.route?"距目标 "+Bn(d.d):l.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"右捏飞行  ·  左捏选取  ·  翻掌导航",b=v+y;b!==o&&(o=b,e.clearRect(0,0,1024,154),e.fillStyle="#031423ce",e.beginPath(),e.roundRect(0,0,1024,154,36),e.fill(),e.textAlign="center",e.fillStyle="#9fffe7",e.font="600 43px system-ui",e.fillText(v,512,59,958),e.fillStyle="#e6f3ff",e.font="38px system-ui",e.fillText(y,512,119,960),t.needsUpdate=!0)}}function nv(i){const t=2*Math.min(i,1-i);return t<=0?0:.5*Math.exp(2-2/t)}const xr=i=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(i.kind),iv=at.voyager.p.clone().sub(at.sun.p).setLength(17);class rv{anchor=at.station;offset=ut(0,0,this.anchor.r*this.anchor.view);heading=ut(0,0,-1);speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}tick(t){at.voyager.p.addScaledVector(iv,t),this.route||Q_(t),this.locate()}locate(){let t=1/0;for(const e of $e){e.delta.subVectors(e.p,this.anchor.p).sub(this.offset),e.d=e.delta.length();let n=xr(e)?e.d-e.r:e.d;e.id==="milky"&&e.d<e.r*.75||n<t&&(t=n,this.nearest=e)}if(this.cabin=at.station.d<.014&&Math.abs(at.station.delta.x)<.0017&&Math.abs(at.station.delta.y)<.0017&&at.station.delta.z>-.006,this.nearest.section===4&&this.nearest!==at.hole&&(t=Math.max(t,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,t*.26)*this.throttle,this.nearest===at.saturn){const e=at.saturn,n=Math.abs(e.delta.x*-.188+e.delta.y*.927+e.delta.z*.325)/e.r,r=Math.hypot(e.delta.x,e.delta.y,e.delta.z)/e.r;r>1.14&&r<2.39&&(this.stepSpeed*=.061+.939*Me.smoothstep(n,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(t,e=!1){const n=e?.custom?ut(0,0,t.r*1.008):rr[e]?.[2]?.()??(e===!0?ut(0,5e-5,.00169):ut(0,0,t.r*t.view)),r=t.id==="moon"&&!e?t.orbit.angle:0;r&&n.applyAxisAngle(ut(0,1,0),r);const s=t.d,a=Math.max(s,n.length()),o=Math.min(a,Math.max(5e-4,this.nearest.d*.19)),u=t.delta.clone().add(n),c=u.clone().multiplyScalar(.5),p=ut(),l=(C,S)=>{const E=C.clone().normalize(),w=C.length();for(const L of $e){if(!xr(L))continue;const B=S?ut().subVectors(L.p,t.p).sub(n):L.delta.clone(),H=L.r*(L.id==="haumea"?1.4:1.002);if(B.addScaledVector(E,-Me.clamp(B.dot(E),0,w)).length()<H*.999999)return!1}return!0},f=u.clone().normalize(),d=ut().crossVectors(f,Math.abs(f.y)<.9?ut(0,1,0):ut(1,0,0)).normalize();for(let C=0;C<256&&(p.subVectors(c,u),!(l(c,!1)&&l(p,!0)));C++){const S=a*.035*1.77**Math.floor(C/32);c.copy(u).multiplyScalar(.5).addScaledVector(d.clone().applyAxisAngle(f,C*2.4),S)}p.subVectors(c,u);const g=c.length(),_=p.length(),m=c.normalize(),h=p.normalize().negate();let M=Math.min(g,_)*.91;for(const C of $e)if(xr(C)){const S=C.delta.clone().addScaledVector(m,-g).length()-C.r*(C.id==="haumea"?1.4:1.002);M=Math.min(M,Math.max(0,S*.97))}const x=[0];for(let C=0;C<80;C++){const S=(C+.5)/80;x.push(x[C]+2*M/80*ut().lerpVectors(m,h,S).length())}const v=g-M,y=_-M,b=v+x[80]+y,A=Math.log10(1+b/Math.min(o,n.length()));this.route={detail:e,yaw:r,target:t,end:n,origin:this.anchor,from:this.offset.clone(),u:m,v:h,arc:x,cut:M,first:v,last:y,length:b,duration:Me.clamp(3.1+A*.36,3.1,10.5),p:0}}cruise(t){const e=this.route;e.p=Math.min(1,e.p+t/e.duration);const n=nv(e.p),r=(e.p<.5?n:1-n)*e.length,s=(e.p>=.5?n:1-n)*e.length;if(s<=e.last||e.p===1)this.anchor=e.target,this.offset.copy(e.end).addScaledVector(e.v,-s),this.heading.copy(e.v);else if(this.anchor=e.origin,this.offset.copy(e.from).addScaledVector(e.u,Math.min(r,e.first)),this.heading.copy(e.u),r>e.first){const o=r-e.first;let u=0;for(;u<79&&e.arc[u+1]<o;)u++;const c=(u+(o-e.arc[u])/(e.arc[u+1]-e.arc[u]||1))/80;this.offset.addScaledVector(e.u,e.cut*c*(2-c)).addScaledVector(e.v,e.cut*c*c),this.heading.lerp(e.v,c).normalize()}const a=2*Math.min(e.p,1-e.p);if(this.speed=a>0?4*n*e.length/(e.duration*a*a):0,this.locate(),e.p===1)return this.route=null,this.speed=0,e.target}move(t,e,n){if(t.lengthSq()===0){this.speed=0;return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const r=this.stepSpeed*(n?12:1)*Math.min(1,t.length()),s=t.normalize();this.heading.copy(s);let a=Math.min(r*e,Ue*2e7);for(const o of $e){if(!xr(o))continue;const u=o.delta.dot(s);if(u<=0)continue;const c=o.r*(o.id==="hole"?1.18:o.id==="haumea"?1.4:1.002),p=o.delta.lengthSq()-u*u;p<c*c&&(a=Math.min(a,Math.max(0,u-Math.sqrt(c*c-p))))}this.offset.addScaledVector(s,a),this.cabin&&this.anchor===at.station&&(this.offset.x=Me.clamp(this.offset.x,-.00108,.00108),this.offset.y=Me.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z)),this.speed=a/(e||1),this.locate()}}const sv=`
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
`,jf={transparent:!0,depthWrite:!1,blending:Vs},av=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function ov(i,t){return new Dn({...jf,side:Xe,forceSinglePass:!0,uniforms:{time:i},vertexShader:av+t+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function lv(i,t){const e=ov(t,`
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
    `),n=new Ie,r=[],s=[];for(const o of[-2,-1,1,2])for(let u=0;u<=800;u++){const c=r.length/3;for(let p=0;p<=3;p++){const l=c+p;u&&p&&s.push(l-5,l-4,l-1,l-1,l-4,l),r.push(u*Math.PI/400,p/3,o)}}n.setAttribute("position",new ne(r,3)),n.setAttribute("polar",n.attributes.position),n.setIndex(s);const a=new ke(n,e);return a.frustumCulled=!1,i.add(a),a}function cv(i,t){const e=new Uint8Array(262144);let n=295;for(let o=0;o<e.length;o++)e[o]=(n=Math.imul(n,1664525)+1013904223)>>>24;const r=new Gc(e,256,256);r.wrapS=r.wrapT=Qi,r.magFilter=r.minFilter=Cn,r.needsUpdate=!0;const s=new Dn({...jf,uniforms:{time:t,noise:{value:r}},vertexShader:`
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
    }`}),a=new Ni(new Ii(1,1,1),s,16);return a.frustumCulled=!1,i.add(a),a}function _c(i){const t={value:1};return i.traverse(e=>{const n=e.material;!n||!n.depthTest||(n.onBeforeCompile=r=>{r.uniforms.kmPerUnit=t,r.fragmentShader=`uniform float kmPerUnit;
`+r.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),t}const $n=Me.smoothstep,Ql=ut(),ri=ut(),As=new Re,uh=new Wt;function nu(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const tc=new Map;function uv(i,t){const e=i*13+t;if(tc.has(e))return tc.get(e);const n=new Rr(1,i),r=n.attributes.position,s=ut(),a=nu(71+t),o=[];for(let p=0;p<12;p++)o.push([ut().setFromSphericalCoords(1,Math.acos(2*a()-1),a()*6.283),.08+a()*.32]);const u=[];for(let p=0;p<r.count;p++){s.fromBufferAttribute(r,p);const{x:l,y:f,z:d}=s;let g=1+.097*Math.sin(4*l+3*d+t)*Math.cos(2*f-1)+.067*Math.sin(6*f-5*d);g+=.028*Math.sin(12*l+4*d)*Math.cos(7*f+t)+.014*Math.cos(24*d+13*l);for(const[m,h]of o){const M=s.distanceTo(m)/h;M<1.28&&(g+=h*(.07*(1-$n(Math.abs(M-1),0,.29))-.24*(1-$n(M,.26,1))))}const _=Math.max(.26,.76+(g-1)*1.82+.08*Math.sin(22*f+10*d));u.push(_,_,_),r.setXYZ(p,...s.multiplyScalar(g))}n.setAttribute("color",new ne(u,3)),n.deleteAttribute("normal");const c=z_(n,1e-4);return c.computeVertexNormals(),tc.set(e,c),c}function $f(i,t,e,n){const r=[],s=new rn({vertexColors:!0,roughness:e?.55:.94,metalness:e?.14:.04,bumpMap:n,bumpScale:e?.12:.18});for(const a of[3,10])for(let o=0;o<3;o++){const u=new Ni(uv(a,o),s,a===3?t:56);u.frustumCulled=!1,u.instanceMatrix.setUsage(sa),i.add(u),r.push(u)}return{clear(){for(const a of r)a.count=0},draw(a,o,u,c,p,l,f){const d=r[a%3+(p>l*.026?3:0)];if(d.count>=d.instanceMatrix.count)return;const g=a*.75487766%1;As.position.set(o,u,c),As.quaternion.copy(f),As.scale.set(p*(.76+.36*g),p*(.55+.45*(a*.317%1)),p*.92),As.updateMatrix(),d.setMatrixAt(d.count,As.matrix),uh.setHex(e?[13753314,9149356,16771788,12506079][a%4]:[11835261,9538438,7628385,13678237][a%4]),d.setColorAt(d.count++,uh.multiplyScalar(.66+.38*g))},flush(){for(const a of r)(a.visible=a.count>0)&&(a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0)}}}function Kf(i){return new Hn().setFromEuler(new Vn(i()*6,i()*6,i()*6))}function hv(i,t,e,n){const r=nu(129),s=new qe,a=[],o=[],u=[],c=$f(s,590,!0,n);for(let l=0;l<41e3;l++){const f=r()*6.283,d=1.18+r()*1.12;if(d>1.93&&d<2.01||Math.sin(d*122)>.83&&r()<.8)continue;const g=ut(d*Math.cos(f),d*Math.sin(f),(r()+r()-1)*.055);a.push(...g),o.push(.94,.87,.75),l<19200&&u.push({p:g,size:.0014+.013*r()**6,q:Kf(r)})}const p=e(s,a,o,2.7);return i.add(s),()=>{ri.copy(t.delta).multiplyScalar(-1/t.r).applyAxisAngle(Ql.set(0,0,1),-.2).applyAxisAngle(Ql.set(1,0,0),1.24);const l=Math.hypot(ri.x,ri.y),f=Math.hypot(ri.z,Math.max(0,1.18-l,l-2.3)),d=1-$n(f,.035,.45);if(s.visible=d>0,i.material.uniforms.strength.value=1-d*.98,!!s.visible){p.material.opacity=.84*d,s.rotation.z=ti.time*.006,ri.applyAxisAngle(Ql.set(0,0,1),-s.rotation.z),c.clear();for(let g=0;g<u.length;g++){const{p:_,size:m,q:h}=u[g],M=_.distanceToSquared(ri);if(M>.48||M>m*m*42e3)continue;const x=Math.sqrt(M),v=d*(1-$n(x,.36,.69))*$n(x/m,1.05,2.6);v>.01&&c.draw(g,_.x,_.y,_.z,m*v,x,h)}c.flush()}}}const vc=Jc(2.1),Zf=Jc(3.28);function fv(i){const t=Math.hypot(i.x,i.z);return Math.hypot(i.y,Math.max(0,vc-t,t-Zf))}function dv(i,t,e){const n=nu(837),r=[],s=[],a=new qe;i.add(a);for(let d=0;d<16200;d++){const g=6.283*n(),_=(vc+n()*(Zf-vc))/hn;r.push(Math.cos(g)*_,(n()+n()-1)*.103,Math.sin(g)*_),s.push(.83,.68,.53)}const o=t(a,r,s,2.85),u=_c(a),c=[];function p(d,g){const _=new qe,m=[],h=$f(_,240,!1,e);for(let x=0;x<520;x++){const v=ut(n()*2-1,n()*2-1,n()*2-1);m.push({p:v,q:Kf(n),r:.002+.039*n()**5})}i.add(_);const M=Math.min(1e3,1060/d);_.scale.setScalar(d*M),_c(_).value=1/M,c[g]={group:_,field:h,seeds:m,radius:d}}const l=[18e5,9e4,4200,210,11],f=d=>d-2*Math.floor((d+1)*.5);return(d,g)=>{const _=at.sun,m=_.d/hn;if(a.visible=m<32,!a.visible){for(const x of c)x&&(x.group.visible=!1);return}const h=1260/Math.max(3,m);a.scale.setScalar(h),a.position.copy(_.delta).multiplyScalar(h/hn),u.value=hn/h;const M=fv(_.delta);o.material.opacity=(.14+.57*d+.66*(1-$n(M,13e4,19e5)))*(1-$n(m,17,32));for(let x=0;x<l.length;x++){const v=l[x],y=(1-$n(M,1e5+v*.09,32e4+v*.47))*(1-$n(g/v,.35,2.5))*(1-d);if(y<=0){c[x]&&(c[x].group.visible=!1);continue}c[x]||p(v,x);const{field:b,group:A,seeds:C}=c[x];A.visible=!0,ri.copy(_.delta).divideScalar(v),b.clear();for(let S=0;S<C.length;S++){const{p:E,r:w,q:L}=C[S],B=f(ri.x+E.x),H=f(ri.y+E.y),W=f(ri.z+E.z),q=B*B+H*H+W*W;if(q>1)continue;const F=Math.sqrt(q),z=(1-$n(F,.63,1))*$n(F/w,1.2,3.6),Z=x===l.length-1?1:.48;z>.02&&b.draw(S,B,H,W,w*z*y*Z,F,L)}b.flush()}}}const pv=new Yc,ec=new Map,mv={"8k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},xc=new Map;function hh(i){for(const t of i||[])xc.get(t)?.()}function Zn(i){if(!ec.has(i)){const t=mv[i],e="./maps/"+i,n=t?new Ke:pv.load(e);if(t){let r=!1,s=!1;const a=c=>{n.image&&n.dispose(),n.image=c,n.needsUpdate=!0},o=()=>{if(r=!0,!s)return;xc.delete(n);const c=new Image;c.fetchPriority="low",c.onload=()=>a(c),c.src=e};xc.set(n,o);const u=new Image;u.fetchPriority="high",u.onload=()=>{a(u),s=!0,r&&o()},u.onerror=()=>{s=!0,o()},u.src="./maps/preview/"+t+".webp"}n.colorSpace=un,n.wrapS=Qi,n.anisotropy=4,ec.set(i,n)}return ec.get(i)}const Fn=i=>Zn("2k_"+i+".jpg"),Js=new Fi(1,112,72),da=new bn(2,2),zn={transparent:!0,depthWrite:!1,blending:Vs},Qs={value:0};function je(i,t,e){const n=new ke(t,e);return i.add(n),n}const gv=`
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
}`;function wi(i,t,e={}){return new Dn({uniforms:{time:Qs,...i},vertexShader:gv,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${t}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...e})}const Jf=Pn(256,256,i=>{const t=i.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([e,n])=>t.addColorStop(e,"rgba(255,255,255,"+n+")")),i.fillStyle=t,i.fillRect(0,0,256,256)});function Ji(i,t,e,n=1){const r=new Hc(new rl({...zn,map:Jf,color:t,opacity:n}));return r.scale.setScalar(e),i.add(r),r}function ml(i=837){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function si(i,t,e,n){const r=new Ie;r.setAttribute("position",new ne(t,3)),r.setAttribute("color",new ne(e,3));const s=new Wc(r,new ol({...zn,vertexColors:!0,map:Jf,size:n,sizeAttenuation:!1}));return i.add(s),s}function _v(i){i.background=new Wt(132368);const t=new qe;i.add(t);const e=je(t,Js,new ze({map:Fn("stars_milky_way"),side:nn,depthWrite:!1,color:11255803}));e.scale.setScalar(4900),e.rotation.set(.16,1.1,-.48),e.renderOrder=-100;const n=ml(),r=[],s=[];for(let a=0;a<17500;a++){r.push(...ut().setFromSphericalCoords(4250,Math.acos(2*n()-1),n()*6.283));let o=.15+Math.pow(n(),6)*1.8;s.push(o*(.55+n()*.55),o*.85,o*(.65+n()*.8))}si(t,r,s,3.25),si(t,r.slice(0,651),s.slice(0,651),7);for(const[a,o,u,c,p,l,f]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const d=je(t,da,wi({pic:{value:Zn(a+".jpg")},opacity:{value:f}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,zn));d.position.set(o,u,c).setLength(3e3),d.lookAt(0,0,0),d.scale.set(p*3e3,l*3e3,1),d.renderOrder=-4}return t.renderOrder=-100,t.traverse(a=>{a.material&&(a.material.transparent=!1,a.material.depthTest=!1,a.material.depthWrite=!1)}),t}const Qf=`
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
`;function vv(i){const t=[];for(const a of Zs){const o=at[a].orbit,u=Math.hypot(o.offset.x,o.offset.z)/hn;for(let c=0;c<192;c++)for(const p of[c,c+1]){const l=p*Math.PI/96;t.push(u*Math.cos(l),o.offset.y/hn,u*Math.sin(l))}}const e=new Ie;e.setAttribute("position",new ne(t,3));const n=new al(e,new aa({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));i.add(n);const r=new ua(.991,1.01,128),s=new ke(r,new ze({side:Xe,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return s.rotation.x=-Math.PI/2,i.add(s),s}function xv(i,t,e){const{id:n}=t,r=n==="earth",s={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let a;n==="tris"?a=Fn("mercury"):n==="jupiter"?a=Zn("jupiter-opal.jpg"):r?a=e?Fn("earth_daymap"):Zn("8k_earth_daymap.jpg"):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(n)?a=Zn(n+".webp"):a=Fn({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[n]||n);const o=wi({polarNight:{value:!1},nearby:{value:0},moon:{value:n==="moon"},tris:{value:n==="tris"},day:{value:a},night:{value:r?Fn("earth_nightmap"):null},clouds:{value:r?e?Fn("earth_clouds"):Zn("clouds.webp"):null},tint:{value:new Wt(s[n]||16777215)},earth:{value:r},saturn:{value:n==="saturn"},jupiter:{value:n==="jupiter"}},`
    ${Qf}
    uniform bool moon,tris; uniform float nearby;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${sv}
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
    }`);o.transparent=!1,o.depthTest=!0,o.depthWrite=!0,o.blending=li,i.userData.maps=[a,o.uniforms.night.value,o.uniforms.clouds.value].filter(Boolean);const u=je(i,Js,o);u.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[n]??.75,n==="jupiter"&&(u.rotation.x=-.205,u.scale.y=.935),n==="haumea"&&u.scale.set(1.38,.65,.84),r&&(u.rotation.x=1.03,je(i,Js,wi({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...zn,side:nn})).scale.setScalar(1.021));let c;if(["saturn","uranus","haumea"].includes(n)){const g=n==="saturn",_=g?1.18:1.72,m=g?2.3:1.86,h=new ua(_,m,240,1),M=h.attributes.position;for(let v=0;v<M.count;v++)h.attributes.uv.setXY(v,(Math.hypot(M.getX(v),M.getY(v))-_)/(m-_),.5);const x=je(i,h,wi({rings:{value:Zn("2k_saturn_ring_alpha.png")},strength:{value:g?1:.42}},`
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
      }`,{transparent:!0,side:Xe,depthWrite:!1}));x.rotation.x=-1.24,g&&(c=hv(x,t,si,Fn("moon"))),i.rotation.z=n==="uranus"?1.33:.2}const p=n==="tris"?Ev(i):null,l=r?lv(u,Qs):null,f=u.rotation.x,d=u.rotation.y;i.userData.tick=()=>{if(o.uniforms.nearby.value=1-Me.smoothstep(t.d/t.r,1.035,1.68),u.rotation.y=d+ti.time*(n==="jupiter"?.022:r?.014:n==="moon"?.003:.011),u.rotation.x=f,l&&(l.visible=t.d/t.r<7,o.uniforms.polarNight.value=i.userData.focus?.[1]>.8),i.userData.focus){const[g,_]=i.userData.focus;u.rotation.set((_-.5)*Math.PI,(.25-g)*Math.PI*2,0)}c?.(),p?.(Qs.value)}}function Mv(i,t){const e=t.id==="sun",n={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[t.id]||16741912;Ji(i,n,6.8,1);const r=Ji(i,16768940,19,.59),s=e?Zn("sun-detail.jpg"):Fn("sun");e&&(s.wrapT=Hs,i.userData.maps=[s]);const a=je(i,Js,wi({closeUp:{value:0},pic:{value:s},tint:{value:new Wt(n)},solar:{value:e}},`
    uniform sampler2D pic;
    ${Qf}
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
    }`));if(!e){i.userData.tick=c=>{a.rotation.y=c*.005,r.visible=t.d>38*t.r};return}const o=je(i,da,wi({pic:{value:Fn("sun")}},`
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
    }`,zn)),u=cv(i,Qs);i.userData.tick=c=>{const p=t.d<t.r*19*zs(t);r.visible=!p,a.material.uniforms.closeUp.value=1-Me.smoothstep(t.d/t.r,1.05,1.7),a.rotation.y=.14*Math.sin(ti.time*.026)+ti.time*.004,o.lookAt(0,0,0),o.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-(t.r*zs(t)/t.d)**2))),u.visible=p,u.rotation.y=a.rotation.y}}function yv(i){const t={value:.13},e=je(i,da,wi({noise:{value:Fn("sun")},sky:{value:Fn("stars_milky_way")},inclination:t},`
    uniform sampler2D noise,sky;
    uniform float inclination;
    float dust(float r,float a){
      float shift=time*1.15/pow(max(1.,r),1.5);
      vec2 v=vec2(a*.159155-shift*.066,.26+r*.087);
      float n=texture2D(noise,v).g;
      float eddy=texture2D(noise,vec2(v.x*3.+n*.052,fract(r*.35))).r;
      float spiral=r*94.+3.*sin(2.*a-shift)+n*3.+1.2*eddy;
      float lines=.5+.5*cos(spiral)*(1.-smoothstep(.4,3.,fwidth(spiral)));
      float fine=.5+.5*cos(spiral*2.71+2.*n)*(1.-smoothstep(.1,1.2,fwidth(spiral)));
      float breakup=.5+.5*sin(a*9.-shift*4.+2.*r+eddy*8.);
      return (.43+1.63*n+.68*eddy)*(.45+.41*lines+.21*fine+.36*breakup);
    }
    vec3 heat(float x){
      return vec3(1.,.32,.063)*x+vec3(.36,.56,.51)*x*x*.42+vec3(.05,.08,.14)*x*x*x;
    }
    void paintSurface(){
      vec2 p=(vUv-.5)*14.;
      p=mat2(.996,-.089,.089,.996)*p;
      float r=length(p),a=atan(p.y,p.x);
      float rim=max(.00001,r-1.);
      float bend=1.08/max(r,.42)+.35*log(1.+.48/rim);
      vec3 incoming=normalize(-E);
      vec3 axis=normalize(N);
      vec3 normal=normalize(cross(axis,cross(incoming,axis))+vec3(.00001));
      vec3 ray=incoming*cos(bend)-normal*sin(bend);
      vec2 uv=vec2(.5+atan(ray.z,ray.x)*.159155,.5+asin(clamp(ray.y,-1.,1.))*.31831);
      vec3 stars=texture2D(sky,uv).rgb;
      float hole=smoothstep(.995,1.006,r);
      float beam=clamp(1.-.46*p.x/max(r,.25),.43,1.55);
      float tilt=inclination;
      float y=p.y;
      float vertical=abs(y)/max(r,.001);
      float height=y>0.?1.:.52;
      float compression=height*(1.-.67*tilt)*(.48+.52*vertical);
      float radial=(r-1.)/max(.09,compression);
      float shell=1.14+max(0.,radial)*2.31;
      float glow=exp(-rim*2.6);
      vec3 col=stars*1.42+vec3(.085,.031,.009)*glow;
      // The rear image folds above the shadow, its underside below it.
      float arc=smoothstep(.045,.18,radial)*(1.-smoothstep(.26,1.14,radial));
      float farSide=arc*exp(-max(0.,radial-.16)*2.7)*(.6+.6*vertical);
      float emit=farSide*dust(shell,2.*a)*beam*(y>0.?2.5:1.36);
      float secondary=exp(-abs(rim-.038)*103.)*(.55+.45*cos(5.*a+time));
      emit+=secondary*beam*1.55;
      col+=heat(emit)+vec3(.86,.35,.105)*glow*.19;
      col*=hole;
      float ring=abs(r-1.);
      col+=vec3(1.,.65,.32)*beam*(1.85*exp(-ring*160.)+.29*exp(-ring*24.));
      // The approaching side is hotter. Near material crosses in front
      // of the silhouette, leaving the upper half of the shadow exposed.
      float shifted=y+.058*exp(-p.x*p.x*.55);
      float d=length(vec2(p.x,shifted/tilt));
      float diskR=max(1.27,d);
      float band=smoothstep(1.20,1.46,d)*(1.-smoothstep(4.35,6.8,d));
      // At high inclination the rear disk clears the shadow above it.
      // Mask by the projected radius, not a vertical strip through the disk.
      band*=1.-smoothstep(-.03,.075,shifted)*(1.-smoothstep(1.19,1.84,r));
      float direct=band*pow(1.5/diskR,1.38)*beam*dust(diskR,atan(shifted/tilt,p.x))*2.6;
      float haze=exp(-abs(shifted)*3.1)*exp(-abs(p.x)*.32);
      float edge=exp(-abs(shifted+tilt*sqrt(max(0.,1.76-p.x*p.x)))*22.);
      col=mix(col,vec3(0.),band*.91)+heat(direct);
      col+=vec3(1.,.41,.13)*(.088*haze*hole+.31*edge*exp(-abs(p.x)*.32));
      col+=vec3(1.,.58,.27)*exp(-abs(shifted+.16)*49.)*.22*(1.-smoothstep(.15,.52,tilt));
      col=vec3(1.)-exp(-col*1.1);
      gl_FragColor=vec4(col,1.-smoothstep(4.9,6.98,r));
      #include <colorspace_fragment>
    }`,{transparent:!0}));e.scale.setScalar(7),e.renderOrder=80,i.userData.tick=()=>{e.lookAt(0,0,0),t.value=Me.clamp(.108+.86*Math.abs(i.position.y)/i.position.length(),.095,.92)}}function Sv(i){const t=new qe,e=ut(),n={value:0},r=ml(97241),s=new Re;i.add(t);function a(){for(const[o,u]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const c={pic:{value:Zn(o+".jpg")},eye:{value:e},fade:n,tilt:{value:o==="m31"}},p=new Dn({...zn,side:nn,uniforms:c,vertexShader:`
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
        }`}),l=new Ni(da,p,128);l.frustumCulled=!1;for(let f=0;f<l.count;f++){const d=f<25?320:f<65?880:2400,g=(f<25?.055:f<65?.027:.014)*(.5+r()*.75);s.position.set(r()*d,r()*d,r()*d),s.rotation.z=r()*6.28,s.scale.set(g,g*u*(.38+.62*r()),d),s.updateMatrix(),l.setMatrixAt(f,s.matrix),l.setColorAt(f,new Wt().setHSL(r()<.52?.55+.16*r():.04+.08*r(),.51,.74))}t.add(l)}}return o=>{const u=at.sun,c=Math.log1p(u.d/2e9),p=Me.smoothstep(c,.012,1.8);t.visible=p>0,t.visible&&(t.children.length||a(),e.copy(u.delta).multiplyScalar(-c*1.14/u.d),n.value=p*(.59+.14*o))}}function bv(i,t){const e=ml(369),n=[],r=[];if(t.id==="milky"){for(let d=0;d<54e3;d++){const g=e()**.84,_=d%4*Math.PI/2+(g-.52)*5.6+(e()+e()-1)*(.57+.22/g)+.085*Math.sin(48*g+d%4),m=(e()+e()-1)*(.046+.2*Math.exp(-12*g));n.push(g*Math.cos(_),g*Math.sin(_),m);const h=new Wt(g<.21?16768933:e()<.09?16742297:e()<.33?13626111:7970810);r.push(...h.multiplyScalar(.35+e()*.8))}si(i,n,r,3.3),si(i,n.slice(0,21e3),r.slice(0,21e3),17).material.opacity=.085,Ji(i,16766626,.79,1.45),Ji(i,16772520,.24,1.3);const c=Ji(i,16757061,.092,2);c.position.x=.52;const p=je(i,new Ci(.026,.0024,6,36),new ze({color:16760131}));p.position.x=.52;const l=Pn(512,88,d=>{d.fillStyle="#ffdc88",d.font="bold 54px system-ui",d.textAlign="center",d.fillText("太阳 · 猎户臂",256,64)}),f=new Hc(new rl({map:l,transparent:!0,depthWrite:!1}));i.add(f),f.scale.set(.42,.073,1),f.position.set(.52,.111,.05),i.rotation.x=-.79,i.userData.tick=()=>{const d=at.sun.d/Ue,g=Me.smoothstep(Math.log10(1+d),1.1,4.63);c.visible=p.visible=g>.34,f.visible=g>.52&&!i.userData.quiet;for(const _ of i.children)_.isPoints&&(_.material.opacity=(_.material.size>5?.19:1.7)*g);for(const _ of i.children)_.isSprite&&_!==f&&_!==c&&(_.visible=g>.12)};return}const s=Zn(t.id+".jpg"),a=je(i,da,wi({mixPhoto:{value:1},pic:{value:s},andromeda:{value:t.id==="m31"}},`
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
    }`,{...zn,side:Xe})),o={m31:1,heic0506a:.694,heic0602a:.782,opo0328a:.56}[t.id];a.scale.set(1.32,1.32*o,1);const u=()=>{const c=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});c.canvas.width=c.canvas.height=256,c.drawImage(s.image,0,0,256,256);const p=c.getImageData(0,0,256,256).data;for(let h=0;h<196e3;h++){const M=e(),x=e(),v=4*((M*256|0)+(x*256|0)*256),y=Math.hypot(M-.5,x-.5);y>.47||e()<Math.max(0,(y-.3)*5.9)||t.id==="m31"&&Math.abs((M-.5)*.83-(x-.5)*.56)>.19||p[v+1]<e()*265+15||(n.push((M-.5)*2.64,(.5-x)*2.64*o,(e()+e()-1)*.14),r.push(p[v]/255,p[v+1]/255,p[v+2]/220))}const l=si(i,n,r,3.2),f=si(i,n.slice(0,18e3),r.slice(0,18e3),20),d=si(i,n.slice(0,4200),r.slice(0,4200),7),g=new Rr(1,0),_=new Ni(g,new ze,Math.min(1350,n.length/3)),m=new Re;for(let h=0;h<_.count;h++)m.position.fromArray(n,h*3),m.scale.setScalar(24e-5+.001*e()**6),m.updateMatrix(),_.setMatrixAt(h,m.matrix),_.setColorAt(h,new Wt().fromArray(r,h*3).multiplyScalar(2));i.add(_),i.userData.tick=()=>{const h=1-Me.smoothstep(t.d/t.r,.82,2.21);a.material.uniforms.mixPhoto.value=1-h,a.visible=h<1,l.material.opacity=.68+h*1.7,f.material.opacity=.045+.23*h,f.material.size=18+65*h,d.material.opacity=h*1.65,_.visible=h>.24}};s.image?u():s.onUpdate=()=>{s.onUpdate=null,u()}}function Ev(i){const t={value:0},e={value:0},n=je(i,Js,wi({amount:t,exterior:e},`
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
    }`,{...zn,side:Xe}));return n.material.forceSinglePass=!0,n.scale.setScalar(1.083),r=>{const s=at.tri.obj?.userData.start;n.visible=s!=null&&r>s+1.1,e.value=Me.smoothstep(at.tris.d/at.tris.r,1.1,1.7),n.visible&&(t.value=Math.min(1,(r-s-1.1)/5.6))}}function Tv(i){const t=ml(417),e=Ji(i,2581724,3,.46);e.position.z=-.9;const n=new Ni(new gn(.04,.115,1,5),new rn({color:2373208,metalness:.5}),320),r=new Re,s=[],a=[];for(let y=0;y<320;y++){const b=(t()-.5)*9,A=-.85-t()*4,C=.24+t()**2*1.1;r.position.set(b,C*.5-.69,A),r.scale.set(.47,C,.47),r.updateMatrix(),n.setMatrixAt(y,r.matrix);for(let S=0;S<6;S++)s.push(b,C-.67-S*.031,A+.024),a.push(.05,.72,.98)}i.add(n),si(i,s,a,4);const o=new rn({color:1848393,metalness:.56,roughness:.31}),u=new ze({color:4517604}),c=new ze({color:16759654}),p=je(i,new gn(1.51,1.68,.14,48),o);p.position.y=-.53;const l=[];for(let y=0;y<3;y++){const b=X_([6291444,16757856,12295679][y],y);b.position.set((y-1)*.79,-.46,y===1?-.68:.36),b.scale.setScalar(y===1?1.83:1.64),i.add(b),l.push(b)}for(let y=0;y<9;y++){const b=je(i,new Ci(.22+.144*y,.003,5,88),y%4?u:c);b.rotation.x=1.571,b.position.y=-.454}const f=je(i,new gn(.213,.34,.21,12),o);f.position.y=-.36;const d=je(i,new gn(.018,.107,.51,32,1,!0),new ze({...zn,color:3604479,opacity:.19}));d.position.y=.003;const g=new qe;i.add(g),g.position.set(0,.19,.26);for(let y=0;y<4;y++){const b=je(g,new Ci(.19+y*.035,.004,6,72),y%2?u:c);b.rotation.set(y*1.18,.8+y*.66,0),je(b,new Fi(.018,10,8),c).position.x=.19+y*.035}const _=je(i,new Rr(.081,2),c);_.position.copy(g.position),Ji(_,16748604,.85,1.5);const m=je(_,new Rr(.133,1),new ze({...zn,color:5700844,wireframe:!0})),h=[],M=[];for(let y=0;y<64;y++){const b=y*2.4;for(let A=0;A<32;A++)for(const C of[A,A+1]){const S=C/32,E=.018+S*S*(1.4+Math.sin(b)*.84);h.push(E*Math.cos(b+S*2),S*4.6,E*Math.sin(b+S*2)),M.push(.31+S*.29,.81,1)}}const x=new Ie;x.setAttribute("position",new ne(h,3)),x.setAttribute("color",new ne(M,3));const v=new al(x,new aa({...zn,vertexColors:!0}));i.add(v),v.position.set(0,.19,.26),i.userData.tick=y=>{const b=y-(i.userData.start??1/0),A=Me.smoothstep(b,0,2.2);l.forEach((C,S)=>{C.rotation.y=(1-S)*.74+.018*Math.sin(y*.38+S),C.userData.animate(y,A)}),g.rotation.set(y*.51,y*.62,y*.19),g.scale.setScalar(1+Math.sin(A*Math.PI)*.69-A*.77),_.rotation.y=y*.5,m.rotation.x=y,_.position.y=.19+2*A*A,_.scale.setScalar(1-A*.975),v.visible=A>0,v.scale.setScalar(.02+.98*A),v.rotation.y=y*.42,v.material.opacity=(.16+.7*Math.sin(A*Math.PI))*A}}function wv(i,t,e,n=i){const r=_v(i),s=Sv(i),a=new Go(16773852,3.45);a.position.set(-4,6,4);const o=new Go(8960767,2);o.position.set(3,-4,-1),i.add(new $c(13492223,6257579,1.17),a,o,t);const u=G_(),c=ut();n.add(u);const p=V_();t.add(p),p.scale.setScalar(.39);const l=[-1,1].map(F=>{const z=Ji(p,4574975,.5,1);return z.position.set(F*.3,-.34,.26),z}),f=new Ie,d=new Float32Array(1080);f.setAttribute("position",new _n(d,3).setUsage(sa));const g=new al(f,new aa({...zn,color:10079999,opacity:.4}));g.frustumCulled=!1,i.add(g);const _=ut(0,0,-1),m=new qe;i.add(m);const h=vv(m),M=h.clone();i.add(M);let x=0,v=0,y=null;const b=ut(),A=ut(),C=dv(i,si,Fn("moon"));function S(F){const z=new qe;if(F.id==="station"){const Z=k_();let st;z.add(Z),z.userData.tick=()=>{Z.visible=!t.userData.cabin,!Z.visible&&!st&&(st=W_(),z.add(st)),st&&(st.visible=!Z.visible)}}else F.id==="voyager"?z.add(H_(Zn("record.jpg"))):F.id==="tri"?Tv(z):F.id==="hole"?yv(z):F.id==="belt"?z.name="Main belt waypoint":F.section===4?bv(z,F):F.kind==="恒星"?Mv(z,F):xv(z,F,e);F.section<3&&(z.userData.kmPerUnit=_c(z)),F.obj=z,i.add(z)}const E=new Map;let w=!1;function L(F,z){let{d:Z,r:st,id:lt}=F;const Ft=x>0&&(Zs.includes(lt)||lt==="moon"||lt==="sun"),le=y?.target===F||!(x>.02&&!Ft&&F.section<3)&&!(lt==="milky"&&at.sun.d<Ue*12)&&(Ft||(st/Z>.0012||F.kind==="恒星"&&st/Z>14e-5)&&!(lt==="milky"&&Z<st*.06));if(F.section===4&&lt!=="hole"&&st/Z<.074||!le){F.obj&&(F.obj.visible=!1);return}F.obj||S(F);const Ht=F.obj;if(Ht.visible=!0,st/Z>.06&&hh(Ht.userData.maps),Ht.userData.maps)for(const $ of Ht.userData.maps)E.set($,z);const ie=Math.min(1e3,(1250+14*Math.log1p(Z))/Math.max(Z,st));Ht.position.copy(F.delta).multiplyScalar(ie);const X=F.section<3?zs(F):1;if(Ht.scale.setScalar(ie*(lt==="station"||lt==="voyager"?.001:st*X)),lt==="moon"&&Ht.scale.multiplyScalar(1+.7*v),Ft){const $={sun:.21,jupiter:.16,saturn:.105,earth:.076,moon:.03,venus:.074,mercury:.047,mars:.059,neptune:.109,uranus:.111}[lt];Ht.scale.lerp(b.setScalar($*m.scale.x),x),Ht.position.lerp(A.copy(F.delta).multiplyScalar(m.scale.x/hn),x),lt==="moon"&&(A.subVectors(F.p,at.earth.p),A.y=0,Ht.position.addScaledVector(A.normalize(),.177*m.scale.x*x))}if(y?.target===F&&y.disc){const $=y.disc,pt=Me.smoothstep(y.p,0,1),vt=Math.log($.initial/Z)/$.logDistance,Tt=Number.isFinite(vt)&&Math.abs($.logDistance)>.2?Me.clamp(vt,0,1):pt;$.last=Math.max($.last,.72*Tt+.28*pt),Ht.scale.setScalar(Ht.position.length()*$.start*Math.exp($.logAngle*$.last))}Ht.userData.kmPerUnit&&(Ht.userData.kmPerUnit.value=Z/Math.max(1e-9,Ht.position.length()),F.angularRadius=Ht.scale.x*(lt==="station"?st*1e3:1)/Ht.position.length()),Ht.userData.quiet=w,Ht.userData.tick?.(z)}let B=0,H;function W(F,z,Z){if(Z&&(Z.diagram=x,Z.moonBoost=v,F.section<3&&(Zs.includes(F.id)||F.id==="moon"||F.id==="sun")&&z!=="system")){const st=le=>ut().subVectors(le.p,F.p).sub(Z.end).length(),lt=F.obj?.visible&&F.angularRadius||zs(F)*F.r/F.d,Ft=zs(F,st)*F.r/Z.end.length();Z.disc={initial:F.d,start:lt,logAngle:Math.log(Ft/lt),logDistance:Math.log(F.d/Z.end.length()),last:0}}H&&(H.userData.focus=null),F.obj||S(F),H=F.obj,H.userData.focus={typhoon:[.903,.605],aurora:[.865,.879],storm:[.647,.373]}[z],hh(F.obj.userData.maps)}function q(F,z,Z){u.visible=!t.userData.hideBody&&!F.menu&&(F.active||!t.userData.suit),u.visible&&u.userData.pose(F.active?F.head:t.position,F.active?F.look:t.getWorldDirection(c),F.active?z:null,Z)}return{draw:L,prepare:W,pose:q,update(F,z,Z,st,lt,Ft,le,Ht=0,ie=null){if(y=ie,w=z.active&&z.source==="controller",q(z,Z,lt),g.visible=Ft>.012,g.visible){B=(B+st*(.14+Ft*1.46))%1,g.quaternion.setFromUnitVectors(_,le),g.material.opacity=Ft*(z.active?.37:.68);for(let wt=0;wt<180;wt++){const Te=wt*2.4,D=(wt*.61803+B)%1,me=1.4+wt*.3781%1*4.5;for(let Bt=0;Bt<2;Bt++){const Dt=wt*6+Bt*3;d[Dt]=Math.cos(Te)*me,d[Dt+1]=Math.sin(Te)*me,d[Dt+2]=D*19-15+Bt*(.04+Ft*1.85)}}f.attributes.position.needsUpdate=!0}for(const[wt,Te]of E)F-Te>(e?4:12)&&(wt.dispose(),E.delete(wt));Qs.value=F;const X=at.sun.d/hn;s(Ft),r.visible=!0;const $=at.sun.d>Ue*9e4;if(r.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*Me.smoothstep(at.sun.d/Ue,1e3,38e3)),r.userData.far!==$){r.userData.far=$,r.children[0].visible=!$;for(const wt of r.children.slice(1))wt.isPoints?wt.material.opacity=$?.32:1:wt.visible=!$}x=Me.smoothstep(Math.abs(at.sun.delta.y)/hn,.32,2.9)*(1-Me.smoothstep(X,16,38));const pt=at.earth,vt=at.moon.orbit.offset;if(v=Me.smoothstep(pt.d,48e3,79e3)*(1-Me.smoothstep(pt.d,25e4,42e4))*Me.smoothstep(Math.abs(pt.delta.y),29e3,7e4),y){const wt=Me.smoothstep(y.p,0,1);x=y.diagram*(1-wt)+(y.detail==="system"?wt:0),v=y.moonBoost*(1-wt)+(y.detail==="earthMoon"?wt:0)}if(M.visible=v>.01,M.visible){const wt=(1250+14*Math.log1p(pt.d))/pt.d;M.position.copy(pt.delta),M.position.y+=vt.y,M.position.multiplyScalar(wt),M.scale.setScalar(Math.hypot(vt.x,vt.z)*wt)}C(x,Ht),m.visible=x>.01,m.visible&&(m.scale.setScalar(1260/Math.max(X,3)),h.position.subVectors(at.earth.p,at.sun.p).divideScalar(hn),h.position.y+=at.moon.orbit.offset.y/hn,h.scale.setScalar(.186),m.position.copy(at.sun.delta).multiplyScalar(m.scale.x/hn));const Tt=Math.min(1,t.aspect/1.26);p.position.set(-1.42*t.aspect,-.85+.026*Math.sin(F*1.4),-3.6),p.scale.setScalar(.39*Tt),p.rotation.set(-.35-lt*.44,.6,-.32+.045*Math.sin(F*.97)),p.visible=!z.active&&t.userData.suit&&!t.userData.cabin&&!lt,l.forEach(wt=>{wt.scale.set(.38,.52+lt*.82,1),wt.material.opacity=.72+lt*.95})}}}const Av=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((i,t)=>(t?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(e=>i+"-"+e));function Rv(){const i=new qe,t=new Fi(1,10,8),e=new rn({roughness:.68}),n=[0,1].map(()=>{const d=new Ni(t,e,32);return d.frustumCulled=!1,d.instanceMatrix.setUsage(sa),i.add(d),d}),r=new Wt,s=new Re,a=new I(0,1,0),o=new I,u=o.clone(),c=o.clone(),p=o.clone(),l=o.clone();function f(d,g,_,m){for(const M of n)M.visible=!1;for(const M of m||_){let b=function(A,C,S,E){s.scale.set(C,S,E),s.updateMatrix(),v.setMatrixAt(y,s.matrix),v.setColorAt(y++,r.setHex(A))};var h=b;const x=m?M.s:M;if(!m&&!x.hand)continue;const v=n[x.handedness==="left"?0:1];let y=0;if(x.hand){const A=E=>{const w=x.hand.get(E);return w&&d.getJointPose(w,g)?.transform.position},C=A("wrist"),S=A("middle-finger-phalanx-proximal");if(!C||!S)continue;p.copy(C),l.subVectors(S,p).normalize();for(const E of Av){o.copy(p);for(let w=0;w<E.length;w++){const L=A(E[w]);if(!L)break;u.copy(L);const B=w<2?.019:.0115;s.position.lerpVectors(o,u,.5),s.quaternion.setFromUnitVectors(a,c.subVectors(u,o).normalize()),b(w===E.length-1?6385798:14936559,B,o.distanceTo(u)*.5+.009,B),o.copy(u)}}}else{const A=x.gripSpace&&d.getPose(x.gripSpace,g)?.transform;if(!A)continue;s.position.copy(A.position),s.quaternion.copy(A.orientation),b(14476780,.05,.065,.052),l.set(0,.6,-.8).applyQuaternion(s.quaternion),p.copy(s.position).addScaledVector(l,-.053)}s.quaternion.setFromUnitVectors(a,l),s.position.copy(p).addScaledVector(l,-.065),b(15265268,.058,.105,.058),s.position.copy(p),b(3820381,.055,.026,.055),s.position.addScaledVector(l,-.024),b(13184033,.058,.015,.058),v.userData.wrist||(v.userData.wrist=new I),v.userData.wrist.copy(p),v.count=y,v.visible=!0,v.instanceMatrix.needsUpdate=v.instanceColor.needsUpdate=!0}}return{group:i,draw:f}}const Wa=new I,Zr=new I,nc=new Hn;function Cv(i,t,e,n=0){if(nc.copy(i.quaternion).invert(),Zr.subVectors(t,i.position).applyQuaternion(nc),Wa.copy(e).applyQuaternion(nc),Wa.z>=-.001||Zr.z<=0)return 1/0;const r=-Zr.z/Wa.z;return Zr.addScaledVector(Wa,r),Math.abs(Zr.x)<=i.scale.x/2+n&&Math.abs(Zr.y)<=i.scale.y/2+n?r:1/0}function td(i){return i.targetRayMode==="tracked-pointer"&&!i.hand&&(i.gamepad||i.gripSpace)&&!i.profiles?.some(t=>t.includes("hand-select")||t.includes("hand-track"))}function Pv(){const i=new Map;let t=null;function e(){i.clear(),t=null}function n(r,s,a,o,u=null,c=null){const p=[];for(const d of i.keys())o.includes(d)||i.delete(d);for(const d of o){if(!td(d))continue;const g=s.getPose(d.targetRaySpace,a)?.transform;if(!g){i.delete(d);continue}const _=d.gripSpace&&s.getPose(d.gripSpace,a)?.transform||g,{position:m,orientation:h}=_;let M=i.get(d);M||(M={p:m,q:h,last:-1/0},i.set(d,M));const x=Math.hypot(m.x-M.p.x,m.y-M.p.y,m.z-M.p.z),v=Math.abs(h.x*M.q.x+h.y*M.q.y+h.z*M.q.z+h.w*M.q.w),y=c&&m.y>c.y-.49&&Math.hypot(m.x-c.x,m.z-c.z)>.12,b=r-M.last<2800||d===t&&y,A=b?x>.008||v<.9998:x>.035||v<.996,C=d.gamepad?.buttons||[],S=d.gamepad?.axes||[],E=d===u||C.some(L=>L.pressed||L.value>.15),w=E||C.some(L=>L.touched)||S.some(L=>Math.abs(L)>.18);if((A||w)&&(M.last=r,M.p=m,M.q=h),b||A||w){const L=C[0]?.pressed||d===u?5:C[5]?.pressed?4:d===t?3:E?2:1;p.push({s:d,ray:g,buttons:C,axes:S,priority:L})}}let l=null;for(const d of p)(!l||d.priority>l.priority||d.priority===l.priority&&d.s===t)&&(l=d);const f=t!==(l?.s??null);return t=l?.s??null,{pointer:l,active:p,changed:f}}return{sample:n,reset:e}}const Dv=1e3,Lv=.73,Uv=.075,Iv=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],Nv=i=>i&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&Number.isFinite(i.z);function Fv(i,t,e){if(!t.hand||t.handedness!=="left"&&t.handedness!=="right")return null;let n;try{n=Iv.map(C=>{const S=t.hand.get(C);return S?i.getJointPose?.(S,e)?.transform.position:null})}catch{return null}if(!n.every(Nv))return null;const[r,s,a,o,u,c]=n,p=a.x-o.x,l=a.y-o.y,f=a.z-o.z,d=s.x-r.x,g=s.y-r.y,_=s.z-r.z,m=Math.hypot(p,l,f),h=Math.hypot(d,g,_);if(m<.025||m>.16||h<.025||h>.19)return null;const M=l*_-f*g,x=f*d-p*_,v=p*g-l*d,y=Math.hypot(M,x,v);if(y<m*h*.45)return null;const b=x/y*(t.handedness==="left"?-1:1),A=(C,S)=>{const E=C.x-S.x,w=C.y-S.y,L=C.z-S.z;return(E*d+w*g+L*_)/h>=h*.37};return{normalY:b,openFingers:A(u,s)&&A(c,a),point:{x:(r.x+s.x)/2,y:(r.y+s.y)/2,z:(r.z+s.z)/2}}}function Ov(){let i=null,t=null,e=0,n=null;const r=()=>{i=null,t=null,n=null,e=0};function s(a,o,u,c,p){let l=null,f=null,d=!1;const g=p.position,_=p.matrix,m=-(_?.[8]??0),h=-(_?.[10]??1),M=Math.hypot(m,h);for(const v of c){const y=Fv(o,v,u);if(!y)continue;d=!0;const{point:b,normalY:A,openFingers:C}=y,S=b.x-g.x,E=b.z-g.z,w=b.y-g.y,L=M<.2||(S*m+E*h)/M>.1,B=C&&A>=Lv&&w>=-.67&&w<=.24&&L&&Math.hypot(S,E)<1.05;v.handedness===n&&!B&&(n=null),!(v.handedness===n||!B)&&(!l||v===i)&&(l=v,f=b)}if(!l)return i=null,t=null,{tracked:d,progress:0,anchor:null,open:!1};(i!==l||!t||a<e||Math.hypot(f.x-t.x,f.y-t.y,f.z-t.z)>Uv)&&(i=l,t=f,e=a);const x=Math.max(0,Math.min(1,(a-e)/Dv));return x===1?(n=l.handedness,i=null,t=null,{tracked:d,progress:x,anchor:f,open:!0}):{tracked:d,progress:x,anchor:f,open:!1}}return{reset:r,sample:s}}function fh(){let i=null,t=0,e=!1;return(n,r,s=!1)=>{(i!==n||r<t)&&(i=n,t=r,e=!1);const a=i==null?0:Math.min(1,(r-t)/1e3),o=i!=null&&!e&&(s||a===1);return o&&(e=!0),{progress:a,fire:o}}}function ic(i,t){return Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z)}function Bv(i,t,e,n){const r=f=>{const d=t.hand.get(f);return d&&i.getJointPose(d,e)?.transform.position},s=r("thumb-tip"),a=r("index-finger-tip"),o=r("index-finger-metacarpal"),u=r("pinky-finger-metacarpal"),c=r("wrist"),p=r("middle-finger-phalanx-proximal"),l=c&&p?ic(c,p):o&&u?ic(o,u):0;return!!(s&&a&&l>.025&&ic(s,a)/l<(n?.46:.28))}const zv=/^zh/i.test(navigator.language),ni=i=>i.split("|")[zv?0:1]||i.split("|")[0],Jr=Math.PI*2,dh=i=>Math.abs(i)>.18?i:0;function kv(i,t,e,n,r){const[s,a,o]=r.colors,u=new i.Group,c=new i.PerspectiveCamera(60,1,.045,n.far);c.layers.mask=n.layers.mask,u.add(c),r.gloves&&u.add(r.gloves.group),u.renderOrder=1e4;const p=()=>new i.Vector3,l=p(),f=p(),d=p(),g=p(),_=p();let m;const h=new i.Quaternion,M=new i.Vector3(0,1,0),x=new i.Quaternion,v=p().set(1,0,0),y=Ov(),b=fh(),A=fh(),C=new Map,S=Pv();let E=null;const w={head:p(),look:p(),orientation:new i.Quaternion,rayOrigin:p(),rayDirection:p(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,pitch:0,begin:ps,draw:ma};w.openMenu=()=>{m&&Un(m)};let L,B=!1,H=0,W=!0,q=!1,F=!1,z=!1,Z=!1,st=0,lt=0,Ft=-1,le=-1/0,Ht,ie,X,$=null,pt;const vt=document.createElement("button");vt.type="button",vt.className="pico-enter";const Tt=ni("进入全空间|Enter VR");vt.textContent=Tt,vt.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${a};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${o};background:${s};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`,vt.title=ni("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),vt.setAttribute("aria-label",Tt+" · "+vt.title),vt.onpointerdown=yt=>yt.stopPropagation(),vt.onclick=async yt=>{if(yt.stopPropagation(),B||L)return;B=!0,vt.textContent=ni("连接中…|Connecting…");let xt;try{if(xt=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:t.backend?.isWebGPUBackend?["webgpu"]:[]}),L=xt,L.supportedFrameRates?.includes(90)&&L.updateTargetFrameRate?.(90).catch(()=>{}),Ht=t.xr.enabled,ie=t.autoClear,L.addEventListener("end",D,{once:!0}),L.addEventListener("visibilitychange",Te),L.addEventListener("selectstart",me),t.xr.enabled=!0,t.xr.setReferenceSpaceType("local"),t.xr.setFramebufferScaleFactor(r.resolution??.72),await t.xr.setSession(L),t.xr.setFoveation?.(.65),L!==xt)return;X=t.xr.getReferenceSpace(),X.addEventListener?.("reset",Te),W=!0,w.turn=w.pitch=0,H=0,e.add(u),w.active=!0,vt.style.display="none",r.enter?.()}catch(Nt){console.warn("PICO XR",Nt),xt&&await xt.end().catch(()=>{}),vt.style.display="block",vt.textContent=ni("重试全空间|Retry VR")}finally{B=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(yt=>{yt&&document.body.append(vt)}).catch(()=>{});function wt(){C.clear(),w.x=w.y=w.drive=w.steer=w.thrust=0,w.action=w.pressed=w.grip=!1,F=!0,w.primaryHeld=q=Z=z=!1,st=lt=0,$=null,b(null,0),A(null,0),y.reset()}function Te(){S.reset(),E=null,wt(),W=!0,w.menu=!1,w.source="head",r.release?.()}function D(){L.removeEventListener("visibilitychange",Te),L.removeEventListener("selectstart",me),X?.removeEventListener?.("reset",Te),X=L=null,w.active=!1,Te(),u.removeFromParent(),t.xr.enabled=Ht,t.autoClear=ie,vt.textContent=Tt,vt.style.display="block",r.leave?.()}function me(yt){const xt=yt.inputSource;if(!(!w.active||!X||L.visibilityState!=="visible")){if(td(xt)){E=xt;return}xt.hand||w.source==="controller"||($=yt.frame.getPose(xt.targetRaySpace,X)?.transform,z=!0)}}function Bt(yt,xt,Nt){const it=new i.Mesh(yt,new i.MeshBasicMaterial({color:xt,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:i.DoubleSide}));return it.frustumCulled=!1,it.renderOrder=1e4+Nt,u.add(it),it}function Dt(yt,xt,Nt,it,Yt){const we=document.createElement("canvas");we.width=yt,we.height=xt;const di=Bt(new i.PlaneGeometry(Nt,it),16777215,Yt),fn=new i.CanvasTexture(we);return fn.colorSpace=i.SRGBColorSpace,fn.generateMipmaps=!1,fn.minFilter=i.LinearFilter,di.material.map=fn,{m:di,c:we.getContext("2d"),map:fn}}function bt(yt,xt,Nt,it,Yt){yt.add(xt),xt.position.set(Nt,it,Yt)}const re=new i.Group,Mt=new i.Group;u.add(re,Mt),re.renderOrder=Mt.renderOrder=1e4;const jt=Bt(new i.CylinderGeometry(.085,.097,.04,r.sides??8),s,1);jt.rotation.x=Math.PI/2,bt(re,jt,0,0,0);const Ve=Bt(new i.TorusGeometry(.083,.004,6,48),a,2);bt(re,Ve,0,0,.024);const Le=Dt(256,256,.145,.145,3);bt(re,Le.m,0,0,.027);const P=!!r.atlas,T=P?912:640,k=P?560:0,j=1152+k,J=j*1.08/1152,Y=T*1.08/1152,Ct=Dt(j,T,J,Y,1);bt(Mt,Ct.m,0,0,0);const rt=Dt(192,192,.058,.058,9),St=new i.Line(new i.BufferGeometry().setFromPoints([p(),p()]),new i.LineBasicMaterial({color:a,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));St.frustumCulled=!1,St.renderOrder=10008,u.add(St);const At=p(),nt=p();w.placeCursor=yt=>{if(rt.m.position.copy(At).addScaledVector(nt,yt),rt.m.scale.setScalar(Math.max(.55,yt*.53)),St.visible){const xt=St.geometry.attributes.position;xt.setXYZ(0,...At),xt.setXYZ(1,...rt.m.position),xt.needsUpdate=!0}};const ht=Dt(192,192,.14,.14,10),Lt=Dt(192,192,.068,.068,8);re.visible=Mt.visible=rt.m.visible=ht.m.visible=Lt.m.visible=!1;function Pt(yt,xt){const Nt=yt.c;Nt.translate(xt/2,xt/2),Nt.scale(xt/100,xt/100),Nt.lineJoin=Nt.lineCap="round",Nt.lineWidth=4,Nt.strokeStyle=o,Nt.shadowColor=a,Nt.shadowBlur=14,Nt.stroke(new Path2D(r.icon)),yt.map.needsUpdate=!0}Pt(Le,256),Pt(Lt,192);function ft(yt,xt){const Nt=Math.round(xt*60);if(yt.last===Nt)return;yt.last=Nt;const it=yt.c;it.clearRect(0,0,192,192),it.beginPath(),it.arc(96,96,76,0,Jr),it.strokeStyle=s,it.lineWidth=18,it.stroke(),it.strokeStyle=o,it.lineWidth=5,it.stroke(),it.beginPath(),it.arc(96,96,76,-Math.PI/2,Jr*xt-Math.PI/2),it.strokeStyle=a,it.lineWidth=14,it.stroke(),yt===rt&&(it.beginPath(),it.arc(96,96,14,0,Jr),it.fillStyle=o,it.fill(),it.strokeStyle=s,it.lineWidth=5,it.stroke()),yt.map.needsUpdate=!0}const qt=P?9:3,Q=[...r.actions,...Array(qt-3).fill(["",()=>{}]),["回正|Recenter",()=>{w.turn=w.pitch=0,W=!0,fi()}],["收起|Close",fi],["退出全空间|Exit VR",()=>L?.end()]].map(([yt,xt],Nt)=>({text:ni(yt),run:xt,x:k+36+Nt%3*364,y:P?[106,246,520,660][Math.floor(Nt/3)]:Nt<3?116:372,w:352,h:P?122:136}));let ct="",gt=!1;const tt=k+176,K=91;function Rt(yt){const xt=r.page?.();if(xt)for(const[ue,[ge,Pe]]of xt.actions.entries())Q[ue].text=ge,Q[ue].run=Pe;gt=!!xt?.chart,Lt.m.visible=!gt;const Nt=String(xt?.chart?.image.naturalWidth)+yt+w.source+(xt?.object?.id??"")+(xt?.range??"")+(xt?.title??"")+(xt?.hint??"")+Q.map(ue=>ue.text).join();if(ct===Nt)return;ct=Nt;const it=Ct.c;it.clearRect(0,0,j,T);function Yt(ue,ge,Pe,Oe,R,N,V){it.beginPath(),it.roundRect(ue,ge,Pe,Oe,R),it.fillStyle=N,it.fill(),it.lineWidth=4,it.strokeStyle=V,it.stroke()}function we(ue,ge,Pe,Oe,R,N){it.fillStyle=R,it.font="600 "+Oe+"px system-ui,sans-serif",it.textAlign="center",it.textBaseline="middle",it.fillText(ue,ge,Pe,N)}if(Yt(6,6,j-12,T-12,r.sides===4?12:58,s,a),we(xt?.title||ni(r.title),k+576,61,46,o,1e3),P){Yt(28,28,525,T-56,34,"#102d40","#245062");const ue=xt.object;we(xt.article?"目标档案":"当前位置",290,87,32,a,438);const ge=xt.color,Pe=it.createRadialGradient(256,173,7,293,224,109);Pe.addColorStop(0,"#ffffff"),Pe.addColorStop(.33,ge),Pe.addColorStop(1,"#061522"),it.fillStyle=Pe,it.beginPath(),it.arc(290,219,90,0,Jr),it.fill(),it.strokeStyle=a,it.lineWidth=3,it.beginPath(),it.ellipse(290,219,163,47,-.34,0,Jr),it.stroke(),we(ue.name,290,366,55,o,468),we(ue.kind+"   ·   "+xt.range,290,429,32,a,466),it.textAlign="left",it.textBaseline="middle",it.fillStyle=o,it.font="34px system-ui,sans-serif";let Oe="",R=508;for(const N of ue.info)it.measureText(Oe+N).width>446&&(it.fillText(Oe,70,R),Oe="",R+=49),Oe+=N;it.fillText(Oe,70,R),we(w.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   右捏推进",290,828,30,a,452)}if(xt?.chart){const{image:ue,sites:ge,point:Pe}=xt.chart;ue.naturalWidth&&it.drawImage(ue,tt,K,800,400);for(const Oe of[...ge,Pe])it.beginPath(),it.arc(tt+400+Oe.lon*800/360,K+200-Oe.lat*400/180,Oe===Pe?15:6,0,Jr),it.fillStyle=a,it.strokeStyle="#ffcc68",it.lineWidth=5,Oe===Pe?it.stroke():it.fill()}for(const[ue,ge]of Q.entries()){if(gt&&ue<6||!ge.text)continue;Yt(ge.x,ge.y,ge.w,ge.h,r.sides===4?8:36,ue===yt?a:s,ue===yt?o:a);const Pe=ge.text.split(`
`);we(Pe[0],ge.x+ge.w/2,ge.y+ge.h/2-(Pe[1]?21:0),41,ue===yt?s:o,320),Pe[1]&&we(Pe[1],ge.x+ge.w/2,ge.y+ge.h/2+25,28,ue===yt?s:a,329)}const di={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[w.source];gt||we(ni(di)+"  ·  "+ni(w.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),k+543,T/2,33,a,300),gt||we(ni("移出 1 秒收起|Aim away 1 s to hide"),k+901,T/2,29,a,358);const fn=xt?.hint||ni(w.source==="controller"&&r.controllerHint||r.hint);if(xt?.article)we("选择「飞往目标」启航   ·   从星图选择其他目的地",k+576,T-72,31,a,1030);else if(fn.length<=34)we(fn,k+576,T-72,31,o,1050);else{const ue=Math.ceil(fn.length/2);we(fn.slice(0,ue),k+576,T-92,29,o,1050),we(fn.slice(ue),k+576,T-52,29,o,1050)}Ct.map.needsUpdate=!0}const Xt=new i.Quaternion,pe=p(),ce=p();function Gn(yt,xt){if(Xt.copy(yt.quaternion).invert(),pe.copy(xt.position).sub(yt.position).applyQuaternion(Xt),ce.set(0,0,-1).applyQuaternion(xt.orientation).applyQuaternion(Xt),ce.z>=-.001||pe.z<=0)return-2;if(d.copy(pe).addScaledVector(ce,-pe.z/ce.z),yt===re)return d.lengthSq()<.0225?6:-2;const Nt=(d.x/J+.5)*j,it=(.5-d.y/Y)*T;return Nt<0||it<0||Nt>j||it>T?-2:gt&&it<512?(w.mapX=(Nt-tt)/800,w.mapY=(it-K)/400,w.mapX>=0&&w.mapX<=1&&w.mapY>=0&&w.mapY<=1?0:-1):Q.findIndex(Yt=>Yt.text&&Nt>=Yt.x&&Nt<=Yt.x+Yt.w&&it>=Yt.y&&it<=Yt.y+Yt.h)}function vn(yt,xt,Nt,it,Yt){yt.quaternion.copy(xt.orientation),yt.position.set(Nt,it,Yt).applyQuaternion(yt.quaternion).add(l)}function fi(){w.menu=!1,F=!0,b(null,0),A(null,0),Ft=-1}function Un(yt){fi(),w.menu=!0,r.menuOpen?.(),vn(Mt,yt,0,0,-1.25),r.release?.()}function ps(yt,xt=t.xr.getFrame()){if(!w.active||!xt||!X)return!1;const Nt=xt.getViewerPose(X)?.transform;if(!Nt||L.visibilityState!=="visible")return Te(),!1;l.copy(Nt.position),m=Nt,w.dt=H?Math.min(.05,Math.max(0,(yt-H)/1e3)):0,(yt-H>550||H>yt)&&(wt(),r.release?.()),H=yt,W&&(g.copy(l),vn(re,Nt,.87,-.56,-1.26),re.quaternion.setFromUnitVectors(f.set(0,0,1),d.subVectors(l,re.position).normalize()),W=!1);const it=Array.from(L.inputSources),{pointer:Yt,active:we,changed:di}=S.sample(yt,xt,X,it,E,l);r.gloves?.draw(xt,X,it,Yt?we:null);const fn=!!Yt&&E===Yt.s;E=null,di&&(wt(),F=!Yt,r.release?.());let ue={},ge,Pe=!1,Oe=!1,R=!1,N=!1,V=!1,G=!1,O=0,et=0,mt=0,Et=0;const _t=w.menu?Mt:re;if(Yt){N=!!Yt.buttons[0]?.pressed||fn,V=!!Yt.buttons[5]?.pressed;for(const{s:Ce,buttons:Ye,axes:He}of we)if(R||=!!Ye[4]?.pressed,G||=!!Ye[1]?.pressed,He.length>=2){const sn=dh(He[He.length-2]),Dr=-dh(He[He.length-1]);Ce.handedness==="right"?(mt=sn,Et=Dr):(O=sn,et=Dr)}}else for(const Ce of it)if(Ce.hand){const Ye=Bv(xt,Ce,X,C.get(Ce));C.set(Ce,Ye),Ce.handedness==="left"?Oe||=Ye:Pe||=Ye}else Ce.targetRayMode==="gaze"&&(ge=xt.getPose(Ce.targetRaySpace,X)?.transform);Oe||Pe?y.reset():Yt||(ue=y.sample(yt,xt,X,it,Nt));const Ot=Oe||Pe||V||N||z,Gt=Ot&&!q,Ut=(Oe||V)&&!w.primaryHeld;w.primaryHeld=Oe||V,q=Ot,!Ot&&!G&&!O&&!et&&(F=!1);const te=R&&!Z;Z=R;const he=Yt?.ray||$||ge||Nt;w.source=Yt?"controller":$?"select":ge?"gaze":"head";const _e=Yt&&!w.menu?-2:Gn(_t,he),ve=_e!==-2,xe=(Gt||z)&&(!F||di&&!!Yt);$=null,z=!1;const It=b(!Yt&&_e>=0?w.source+_e:null,yt,xe);te?w.menu?fi():Un(Nt):w.menu?A(ve?null:"away",yt).fire?fi():_e>=0&&(Yt?xe:It.fire)&&(r.feedback?.(),le=yt,Q[_e].run(),_e<qt&&r.dismiss?.()&&fi(),F=!0):ue.open?Un(Nt):It.fire&&Un(he);const Ae=_t===(w.menu?Mt:re)&&ve;if(Ft=Ae?_e:-1,re.visible=!w.menu&&!Yt,Mt.visible=w.menu,Ve.scale.setScalar(1+.05*Math.sin(yt*.003)),Le.m.position.z=.031+.006*Math.sin(yt*.003),Lt.m.visible=w.menu,w.menu&&(Rt(Ft),vn(Lt.m,Nt,0,0,-1.16),Lt.m.rotateZ(.14*Math.sin(yt*.004)),Lt.m.scale.setScalar(1+.1*Math.sin(yt*.005)+(yt-le<230?.2:0))),w.trackingLabel=!w.menu&&!ve&&!ue.anchor&&!te,St.visible=!!Yt,At.copy(he.position),nt.set(0,0,-1).applyQuaternion(he.orientation),rt.m.visible=Ae||w.menu||!!Yt,rt.m.visible){const Ce=Ae?d.applyQuaternion(_t.quaternion).add(_t.position).distanceTo(he.position):w.menu?1.24:3;w.placeCursor(Ce),rt.m.quaternion.copy(Nt.orientation),ft(rt,Ae?It.progress:0)}ht.m.visible=!w.menu&&!!ue.anchor,ht.m.visible&&(ht.m.position.copy(ue.anchor),ht.m.position.y+=.055,ht.m.quaternion.copy(Nt.orientation),ft(ht,ue.progress));const ee=!w.menu&&!F&&!ve&&!ue.anchor&&!te,an=Ce=>Math.sign(Ce)*Math.pow(Math.max(0,(Math.abs(Ce)-.18)/.82),1.45),pi=1-Math.exp(-w.dt*14);st=ee&&Yt?st+(an(mt)-st)*pi:0,lt=ee&&Yt?lt+(an(Et)-lt)*pi:0,w.turn-=st*w.dt*1.25,w.pitch=i.MathUtils.clamp(w.pitch+lt*w.dt*.91,-1.48,1.48),n.getWorldDirection(_);const dn=Math.atan2(-_.x,-_.z)+w.turn;h.setFromAxisAngle(M,dn).multiply(x.setFromAxisAngle(v,w.pitch)),u.quaternion.copy(h),u.position.copy(n.position).sub(d.copy(g).applyQuaternion(h)),w.orientation.copy(Nt.orientation).premultiply(h),w.head.copy(l).applyQuaternion(h).add(u.position),w.look.set(0,0,-1).applyQuaternion(w.orientation),w.rayOrigin.copy(At).applyQuaternion(h).add(u.position),w.rayDirection.copy(nt).applyQuaternion(h),f.copy(nt),w.aim=Math.atan2(f.x,-f.z)-w.turn,w.aim=Math.atan2(Math.sin(w.aim),Math.cos(w.aim)),w.elevation=f.y,w.action=ee&&(Oe||V||w.source==="select"),w.pressed=!N&&ee&&(Ut||w.source==="select"),w.grip=ee&&G,w.steer=ee&&!N?O:0,w.thrust=ee?N?1:Pe?.65:et:0;const Oi=Math.cos(w.aim),De=Math.sin(w.aim);return w.x=w.steer*Oi+w.thrust*De,w.y=w.thrust*Oi-w.steer*De,w.drive=w.steer||(w.thrust?Math.sign(w.aim)*Math.min(1,Math.max(0,Math.abs(w.aim)-.09)*1.6):0),pt=t.getRenderTarget(),t.xr.enabled=!1,r.input?.(w),!0}function ma(){if(!w.active)return;if(u.updateMatrixWorld(!0),t.getRenderTarget()!==pt&&t.setRenderTarget(pt),t.xr.enabled=!0,t.autoClear=!0,!t.reversedDepthBuffer||!t.backend?.isWebGLBackend){t.render(e,c);return}const yt=t.xr,xt=yt.cameraAutoUpdate;yt.updateCamera(c);for(const Nt of yt.getCamera().cameras){const{near:it,far:Yt,projectionMatrix:we}=Nt;we.elements[10]=it/(Yt-it),we.elements[14]=it*Yt/(Yt-it),Nt.projectionMatrixInverse.copy(we).invert()}yt.cameraAutoUpdate=!1;try{t.render(e,c)}finally{yt.cameraAutoUpdate=xt}}return w}const ot=i=>document.getElementById(i),zt=new rv,gl=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),Ai=new Of({logarithmicDepthBuffer:!0,antialias:!gl,powerPreference:"high-performance",alpha:!1});document.body.prepend(Ai.domElement);const ta=Ai.domElement,ci=new Mf,se=new An(60,1,.036,6e3);se.rotation.order="YXZ";se.userData.suit=!0;let Za=Math.min(devicePixelRatio,gl?1:1.6);function _l(){Ai.xr.isPresenting||(Ai.setPixelRatio(Za),Ai.setSize(innerWidth,innerHeight),se.aspect=innerWidth/innerHeight,se.fov=se.aspect<1?82:60,se.updateProjectionMatrix())}_l();window.addEventListener("resize",_l);const ls=new qe;ci.add(ls);const Ja=wv(ls,se,gl,ci);ci.background=ls.background;let ae=null;const Vv=ev(ci);let br=!0,Mr=null,vl=!1,oi,qo=!1,Jt=at.station,Qr=0;const Hv={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},xl=i=>Hv[i.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][i.section],Yi=new Set;function cs(){Yi.clear(),Mr=null,vl=!1}window.addEventListener("blur",cs);document.addEventListener("visibilitychange",cs);function us(i){const t=ot("power");t.value=String(i),t.style.setProperty("--level",(3+Number(t.value))/7*100+"%"),zt.throttle=10**t.value,zt.locate(),ot("factor").textContent="×"+Number(zt.throttle.toPrecision(2))}ot("less").onclick=()=>us(Number(ot("power").value)-.5);ot("more").onclick=()=>us(Number(ot("power").value)+.5);ot("power").oninput=i=>us(i.target.value);ta.onwheel=i=>us(Number(ot("power").value)-Math.sign(i.deltaY)*.18);ta.onpointerdown=i=>{if(!ot("panel").hidden){Pi();return}Mr=[i.clientX,i.clientY],ta.setPointerCapture(i.pointerId)};ta.onpointermove=i=>{Mr&&(se.rotation.y-=(i.clientX-Mr[0])*.004,se.rotation.x=Me.clamp(se.rotation.x-(i.clientY-Mr[1])*.004,-1.57079,1.57079),Mr=[i.clientX,i.clientY])};ta.onlostpointercapture=()=>Mr=null;ot("fly").onpointerdown=i=>{vl=!0,i.currentTarget.setPointerCapture(i.pointerId)};ot("fly").onlostpointercapture=()=>vl=!1;window.onkeydown=i=>{if(i.code==="Escape"){Pi(),Di();return}i.repeat||(i.code==="KeyM"&&(ot("panel").hidden?pa():Pi()),i.code==="KeyH"&&(ot("hud").hidden=!ot("hud").hidden),i.code==="KeyF"&&(qo=!qo,cd()),i.code==="KeyV"&&ed(),i.code==="Space"&&(Di(),i.preventDefault()),i.code==="Home"&&Li(at.station),ot("panel").hidden&&Yi.add(i.code))};window.onkeyup=i=>Yi.delete(i.code);const iu=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+i+"</svg>",ru={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function ds(i,t,e,n=!1){const r=document.createElement("button");r.id=i,r.title=t,r.setAttribute("aria-label",t),r.innerHTML=iu(ru[i]),r.onclick=e,r.classList.toggle("active",n),ot("tools").append(r)}function ed(){se.userData.suit=!se.userData.suit,ot("suit").classList.toggle("active",se.userData.suit)}function nd(){br=!br,ot("labels").classList.toggle("active",br)}ds("labels","天体标注",nd,!0);ds("suit","切换第一 / 第三人称 (V)",ed,!0);ds("sound","背景音乐与音效",id,!0);ds("settings","飞行设置",()=>{Pr('<small>SIMULATION</small><h2>飞行设置</h2><h3>天体运转倍率</h3><p>调节行星自转和公转。自动航行时锁定轨道，抵达后恢复。背包速度由主界面下方滑杆控制。</p><div class="quick">'+Gf.map(e=>'<button data-rate="'+e+'">'+(e?"× "+e:"暂停")+"</button>").join("")+'</div><button class="secondary" id="body">切换第一人称身体显隐</button>');const i=document.querySelectorAll("[data-rate]"),t=e=>{ti.rate=e,i.forEach(n=>n.classList.toggle("chosen",Number(n.dataset.rate)===e))};t(ti.rate),i.forEach(e=>e.onclick=()=>t(Number(e.dataset.rate))),ot("body").onclick=()=>{se.userData.hideBody=!se.userData.hideBody,Pi()}});ds("help","操作指南",Xv);ds("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>yl("当前浏览器不支持全屏")));ot("atlas").innerHTML=iu(ru.map)+"星图导航";ot("atlas").onclick=pa;ot("here").onclick=()=>ae?Pr("<small>"+ae.site.coords+"</small><h2>"+ae.site.name+"</h2><p>"+ae.site.info+"</p>"+su(ia(Jt))):au(Jt);ot("stop").onclick=Di;ot("close").onclick=Pi;let kn,yr=!0;function Ml(){!yr||!window.AudioContext||(kn||(kn=dd()),kn.enable(!0))}function id(){yr=!yr,yr?Ml():kn?.enable(!1),ot("sound").classList.toggle("active",yr)}window.addEventListener("pointerdown",i=>{i.target.closest("#sound")||Ml()},{capture:!0,once:!0});window.addEventListener("keydown",Ml,{once:!0});document.addEventListener("visibilitychange",()=>kn?.enable(!document.hidden&&yr));document.addEventListener("click",i=>{i.target.closest("button")&&kn?.cue("click")});function Pr(i){cs(),ot("panel").hidden=!1,ot("content").innerHTML=i,ot("panel").scrollTop=0;for(const t of document.querySelectorAll("[data-stop]"))t.onclick=()=>Yo(t.dataset.stop)}function Pi(){ot("panel").hidden=!0}function Yo(i){if(i==="landing")return Wv();if(i==="reset"){Pi(),ae.reset(),se.rotation.set(0,0,0),Vt.turn=Vt.pitch=0;return}const[,t,e]=rr[i];Li(at[t],e?i:!1)}function su(i){return'<div class="quick">'+i.map(t=>'<button data-stop="'+t+'">'+rr[t][0]+"</button>").join("")+"</div>"}let ai=dl(14,36);const rc=new Image;function Gv(){return rc.src||(rc.src="./maps/2k_moon.jpg"),{image:rc,point:ai,sites:Zi}}function rd(){ai=dl(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}function Wv(){Pr('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p><div class="lunarMap">'+Zi.map((e,n)=>'<button data-pin="'+n+'" aria-label="'+e.name+'" style="left:'+(50+e.lon/3.6)+"%;top:"+(50-e.lat/1.8)+'%"></button>').join("")+'</div><div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3><h3>'+(ae?"月面路标 · 按方位飞往任务现场":"历史任务 · 模拟重建")+"</h3>"+Zi.map((e,n)=>'<button class="mission" data-site="'+e.id+'"><b>'+e.name+"</b>　"+e.kind+"<small>"+(ae?Hf(ae.location,e).text:e.year+"　 ·　 "+e.coords)+"</small></button>").join("")),document.querySelector(".back").onclick=pa;const i=document.querySelector(".lunarMap");function t(){i.style.setProperty("--u",50+ai.lon/3.6+"%"),i.style.setProperty("--v",50-ai.lat/1.8+"%"),ot("coordinates").textContent="选址　"+ai.coords}t(),i.onclick=e=>{if(e.target!==i)return;const n=i.getBoundingClientRect();ai=dl(90-180*(e.clientY-n.top)/n.height,360*(e.clientX-n.left)/n.width-180),t()},ot("randomPoint").onclick=()=>{rd(),t()},ot("choosePoint").onclick=()=>ks(ai),Zi.forEach((e,n)=>{document.querySelector('[data-pin="'+n+'"]').onclick=()=>ks(e),document.querySelector('[data-site="'+e.id+'"]').onclick=()=>ks(e)})}function ks(i){Li(at.moon,i.custom?i:i.id)}function sd(){ae&&(ae.dispose(),ae=null,ls.visible=!0,ci.background=ls.background,na="")}function pa(){let i="<small>STAR ATLAS</small><h2>星图导航</h2>"+su(["landing","cabin","system","earthMoon","rings","lab","arm","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[t,e]of Wo.entries()){i+="<h3>"+e+"</h3>";for(const n of $e.filter(r=>r.section===t))i+='<button class="row" data-id="'+n.id+'"><i class="orb" style="--dot:'+xl(n)+'"></i>'+n.name+"<span>"+Bn(n.d)+"</span> ›</button>"}Pr(i);for(const t of document.querySelectorAll(".row"))t.onclick=()=>au(at[t.dataset.id])}function au(i){Pr('<button class="back">‹ 星图导航</button><small>'+i.kind+"</small><h2>"+i.name+"</h2><p>"+i.info+"</p>"+su(ia(i))+"<h3>距目标中心</h3>"+Bn(i.d)+(xr(i)?"<h3>参考半径</h3>"+Bn(i.r):"")+'<button id="go" class="primary">'+iu(ru.map)+"飞往"+i.name+'</button><button id="look" class="secondary">对准目标</button>'),document.querySelector(".back").onclick=pa,ot("go").onclick=()=>Li(i),ot("look").onclick=()=>{Di(),sd(),Pi(),oi=i,se.lookAt(i.delta),br=!0,ot("labels").classList.add("active")}}function Xv(){Pr(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发，全空间可从控制面板开始。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>右手捏合沿视线飞，左手捏合选取标注。翻掌或注视右下角徽记一秒打开导航。左摇杆移动，右摇杆连续转向和抬头低头。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),ot("home").onclick=()=>Li(at.station)}let ph;function yl(i){ot("message").textContent=i,ot("message").hidden=!1,clearTimeout(ph),ph=setTimeout(()=>ot("message").hidden=!0,4e3)}let yn=-1,ui=!1,ea=0;function ad(){yn=-1,ui=!1,ea=0,ot("journey").hidden=!0,ot("tour").hidden=!1}function ou(){ui=!ui,ot("pause").textContent=ui?"继续":"暂停"}function ns(){if(yn+1===Ki.length){Di();return}ui&&ou();const[i,t,e]=Ki[++yn],n=at[i];ot("journey").hidden=!1,ot("tour").hidden=!0,ot("stage").textContent=yn+1+" / "+Ki.length+"　"+(rr[e]?.[0]||(e===!0?"旅行者金唱片":n.name)),ot("caption").textContent=t,ot("skip").textContent=yn===Ki.length-1?"完成":"下一站",ot("pause").textContent="暂停",ea=0,yn===0&&Jt===n&&n.d<.08&&!zt.route&&!zt.cabin?(ot("special").replaceChildren(),na="",oi=n,ea=4):Li(n,e,!0)}ot("tour").onclick=ns;ot("pause").onclick=ou;ot("leaveTour").onclick=Di;ot("skip").onclick=ns;function Di(){ad(),zt.route=null,zt.speed=0,ot("path").hidden=!0}function Li(i,t=!1,e=!1){e||ad(),sd(),Pi(),cs(),oi=i,kn?.cue("launch"),zt.goto(i,t),zt.route.startYaw=se.rotation.y;const n=t?.custom?t:Zi.find(r=>r.id===t);Ja.prepare(i,t,zt.route),n&&(i.obj.userData.focus=[.5+n.lon/360,.5+n.lat/180]),ot("path").hidden=e,ot("target").textContent="飞往 "+(n?.name||i.name),ot("special").replaceChildren(),na=""}function Mc(i){if(i.id==="tri"){const t=i.obj.userData;t.start=t.start==null?Qr:null,yl(t.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(i.id==="voyager"){if(Vt.active){Li(i,!0);return}Pr('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),ot("zoom").onclick=()=>Li(i,!0),ot("ping").onclick=()=>ld(ot("answer"))}}let od="";function ld(i){const t=n=>{od=n,i?i.textContent=n:yl(n)};t("上行信号已发送 · 等待模拟回波…");const e=Bn(at.voyager.d);kn?.cue("ping"),setTimeout(()=>t("收到模拟遥测 · 日心速度 17 km/s · 相距 "+e),1450)}let yc="",na="";function cd(){const i=Jt,t=ae?.site;if(t?(ot("region").textContent=t.custom?"月球  /  自由探索":t.year+"  /  "+t.kind+" · 任务重建",ot("place").textContent=t.name,ot("meta").textContent=t.coords+" · 高度 "+ae.altitude.toFixed(1)+" m"+(qo?" · "+yc:"")):(ot("region").textContent=Wo[i.section]+"  /  "+i.kind,ot("place").textContent=zt.cabin?"天和核心舱":i.name,ot("meta").textContent=(i.id==="station"?"轨道高度 "+Bn(at.earth.d-at.earth.r):xr(i)?"距表面 "+Bn(Math.max(0,i.d-i.r)):"距中心 "+Bn(i.d))+(qo?" · "+yc:"")),!zt.route){const e=yn<0&&!zt.speed?t?.id||(zt.cabin?"home":i.id):"";if(na!==e){if(na=e,ot("special").replaceChildren(),e)for(const n of ia(i)){const r=document.createElement("button");r.textContent=t&&n==="landing"?"月面路标":rr[n][0],r.onclick=()=>Yo(n),ot("special").append(r)}if(e==="voyager"||e==="tri"){const n=document.createElement("button");if(n.textContent=e==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信",n.onclick=()=>Mc(i),ot("special").append(n),e==="tri"){const r=document.createElement("button");r.textContent="从轨道看",r.onclick=()=>Yo("outside"),ot("special").append(r)}}}}}let wn="main",lu=0,Sc=!1,yi=null,sc=0,fr=0;const Wi=i=>()=>{wn=i},mh=i=>()=>{lu=$e.indexOf(i),wn="info"},Yn=i=>()=>{Sc=!0,i()},tn=i=>i==="landing"?["月面着陆",Wi("landing")]:[rr[i][0],Yn(()=>Yo(i))],ia=i=>({station:[zt.cabin?"home":"cabin"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:ae?["landing","reset","orbit"]:["landing","moon","earthMoon"],hole:["photon","disk","core"],tris:["lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"]})[i.id]||[];function qv(){const i=$e[lu],t=l=>Array.from({length:9},(f,d)=>l[d]||["",()=>{}]),e=["主菜单",Wi("main")],n=["星图导航",Wi("groups")],r=["操作帮助",Wi("help")],s=["飞行设置",Wi("settings")],a=ae?tn("orbit"):["本站介绍",mh(Jt)],o=Jt.id==="tri"?[["展开 / 收回",Yn(()=>Mc(Jt))],tn("outside")]:Jt.id==="voyager"?[["近看唱片",Yn(()=>Mc(Jt))],["模拟通信",()=>ld()]]:ia(Jt).map(tn),u=Vt.source==="controller",c=u?"左摇杆移动 · 右摇杆转向和俯仰 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看":"翻掌一秒开星图 · 右捏飞行 · 左捏选取 · 注视按钮一秒确认",p=(l,f,d,g=!1)=>{const _=g?i:ae?.site||Jt;return{title:l,hint:f,actions:t(d),article:g,object:_,color:xl(_.coords?at.moon:_),range:_.coords||Bn(_.d)}};if(wn==="chart"){const l=Gv();return{...p("自由选址  /  "+ai.coords,"先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。",[["选址",()=>{ai=dl(90-Vt.mapY*180,Vt.mapX*360-180)}],null,null,null,null,null,["在此着陆",Yn(()=>ks(ai))],["随机选址",rd],["月面路标",Wi("landing")]]),chart:l}}if(wn==="landing")return p(ae?"月面路标  /  从当前位置出发":"月面着陆  /  8 处任务现场","选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。",[...Zi.map(l=>[l.name+(ae?`
`+Hf(ae.location,l).text:""),Yn(()=>ks(l))]),["自由选址",Wi("chart")]]);if(wn==="groups")return p("星图导航   /   "+$e.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...Wo.map((l,f)=>[l,()=>{sc=f,fr=0,wn="catalog"}]),tn("system"),tn("galaxy"),tn("core"),e]);if(wn==="catalog"){const l=$e.filter(f=>f.section===sc);return p(Wo[sc]+"  /  "+(1+fr/6)+" · "+Math.ceil(l.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...t(l.slice(fr,fr+6).map(f=>[f.name,mh(f)])).slice(0,6),n,l.length>6?[fr?"上一页":"下一页",()=>{fr=fr?0:6}]:r,e])}return wn==="info"?p(i.name+"  /  "+i.kind+"  ·  "+Bn(i.d),i.info,[["飞往目标",Yn(()=>Li(i))],n,e,...i===Jt?o:ia(i).map(tn)],!0):wn==="settings"?p("天体运转  ×"+ti.rate+"    /    背包  ×"+Number(zt.throttle.toPrecision(2)),"前两行调自转和公转，0 为暂停。底行单独调节背包推力。自动航行时锁定轨道，到站恢复。",[...Gf.map(l=>[(l===ti.rate?"✓ ":"")+(l?"运转 ×"+l:"暂停运转"),()=>ti.rate=l]),["推力 ÷ 10",()=>us(Number(ot("power").value)-1)],["推力 × 10",()=>us(Number(ot("power").value)+1)],e]):wn==="help"?p("操作帮助  /  "+(u?"手柄":"手势"),c+"。从星图选地点看介绍，抵达后再开面板进入近景。",[n,a,s,[se.userData.hideBody?"显示身体":"隐藏身体",()=>se.userData.hideBody=!se.userData.hideBody],[br?"关闭标注":"开启标注",nd],e,[yr?"关闭声音":"开启声音",id],tn("rings"),tn("lab")]):yn>=0?p("自动漫游  "+(yn+1)+" / "+Ki.length,Ki[yn][1],[[ui?"继续":"暂停",Yn(ou)],["下一站",Yn(ns)],["自由飞行",Yn(Di)],n,a,r,...o]):ae?p("月面漫游  /  "+ae.site.kind+" · "+(ae.site.year||"自由探索"),"指向目的地推进，向上抬升，向下接近月面。"+c,[n,["月面路标",Wi("landing")],tn("orbit"),tn("reset"),r,s,["自动漫游",Yn(ns)],tn("cabin"),tn("system")]):p("星图导航  /  "+(zt.cabin?"天和核心舱":Jt.name),Jt.id==="voyager"&&od||c,[n,a,r,o[0]||tn("system"),o[1]||tn("galaxy"),Jt.id==="milky"?tn("arm"):Jt.id==="moon"?tn("earthMoon"):tn("landing"),[zt.route?"停止航行":"自动漫游",Yn(zt.route?Di:ns)],s,[se.userData.hideBody?"显示身体":"隐藏身体",()=>se.userData.hideBody=!se.userData.hideBody]])}const Qa=Rv(),Vt=kv(F_,Ai,ci,se,{title:"星海漫游",atlas:!0,gloves:Qa,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"右捏飞行 · 左捏选取",actions:[["星图",pa],["速度",()=>{}],["互动",()=>{}]],page:qv,feedback:()=>kn?.cue("click"),menuOpen:()=>{wn="main"},dismiss:()=>{const i=Sc;return Sc=!1,i},enter:()=>{Ml(),Pi(),cs(),wn="main",se.rotation.set(0,0,0),ot("hud").hidden=!0},leave:()=>{ot("hud").hidden=!1,_l()},release:cs,resolution:.81}),ud=[];for(let i=-12;i<=12;i++){const t=document.createElement("i");i%3===0&&(t.className="major"),ot("ticks").append(t),ud.push(t)}for(const i of $e){const t=document.createElement("button");t.style.setProperty("--dot",xl(i)),t.innerHTML="<i></i>"+i.name+"<small></small>",t.onclick=()=>au(i),t.hidden=!0,i.tag=t,ot("markers").append(t)}function Yv(i){const t=Pn(512,104,n=>{n.fillStyle="#05121ecc",n.beginPath(),n.roundRect(0,0,512,104,32),n.fill(),n.fillStyle=xl(i),n.beginPath(),n.arc(47,52,12,0,Math.PI*2),n.fill(),n.fillStyle="white",n.font="600 57px system-ui",n.textBaseline="middle",n.fillText(i.name,84,52,411)}),e=new ke(new bn(1,1),new ze({map:t,transparent:!0,depthTest:!1,depthWrite:!1}));e.scale.set(.68,.14,1),e.renderOrder=8e3,ci.add(e),i.sprite=e}const Rs=ut(),gh=ut(),Mn=ut(),dr=[],_h=new Hn;function vh(){const i=yi;dr.length=0,yi=null;let t=1/0,e=1/0;for(const r of $e)r.wasShown=r.show,r.show=!1;const n=Vt.active&&Vt.source==="controller";if(!ae&&n&&Vt.trackingLabel&&!zt.cabin){for(const r of $e){if(!r.obj?.visible||r.id==="milky"&&at.sun.d<Ue*18e3)continue;Mn.subVectors(r.obj.position,Vt.rayOrigin);const s=r.obj.scale.x*(r.id==="station"||r.id==="voyager"?r.r*1e3:1),a=Mn.dot(Vt.rayDirection),o=Mn.lengthSq()-a*a;if(a<=0||o>s*s)continue;const u=a-Math.sqrt(s*s-o),c=u*r.d/r.obj.position.length();u>0&&c<e&&(yi=r,t=u,e=c)}yi&&(t=Math.min(3,t))}if(!ae&&!n&&br&&!zt.cabin&&!zt.speed&&!zt.route&&at.voyager.d>.0025){const r=at.sun.d>Ue*14e3,s=r?[oi,Jt,at.hole,...$e]:[oi,Jt,at.moon,at.sun,at.earth,...$e];_h.copy(se.quaternion).invert();for(const a of s)if(!(!a||a.show||!a.d||dr.length>=3)&&!(r&&a.id==="sun")&&!(a===Jt&&a.d/a.r<1.45)&&!(Jt===at.station&&a!==Jt&&a.r/a.d<.04)&&!((Jt.id==="tri"||Jt.id==="voyager")&&a!==Jt)&&!(a===Jt&&Jt.id==="tri")&&!(Math.abs(at.sun.delta.y)>14e5&&at.sun.d<8e7&&a!==at.sun)&&!(a!==Jt&&a!==oi&&(r&&a.section<4&&a.id!=="sun"||a.id==="milky"&&a.d<a.r*.7||a.d>Ue*1e3&&Jt.section<4&&!r||a.section===3&&a.id!=="voyager"&&at.sun.d<Ka*60||a.section===2&&a.kind==="卫星"&&a.d>Ka*.3||a.d>Ka*6&&a.r/a.d<1e-6&&Jt.section<3&&a.id!=="voyager"||a.id==="station"&&a.d>1e4))&&(Mn.copy(a.delta).normalize(),!$e.some(o=>o!==a&&xr(o)&&o.obj?.visible&&o.d<a.d&&o.delta.dot(Mn)>o.d*Math.sqrt(Math.max(0,1-(o.angularRadius??o.r/o.d)**2)))))if(Vt.active){if(a!==oi&&a!==Jt&&Mn.dot(Vt.look)<.98||(a===Jt&&(Mn.y+=.37),Mn.normalize(),Vt.menu||Mn.dot(Vt.look)<(a.wasShown?.28:.37))||dr.some(c=>c.dot(Mn)>(a.wasShown?.976:.97)))continue;a.sprite||Yv(a);const o=a.sprite;o.position.copy(Mn).multiplyScalar(3).add(Vt.head),o.lookAt(Vt.head);const u=Cv(o,Vt.rayOrigin,Vt.rayDirection,a===i?.009:0);Vt.trackingLabel&&u<t&&(yi=a,t=u),a.show=!0,dr.push(Mn.clone())}else{if(Rs.copy(Mn).applyQuaternion(_h),Rs.z>=0)continue;Rs.applyMatrix4(se.projectionMatrix);let o=innerWidth*(.5+Rs.x*.5)+21,u=innerHeight*(.5-Rs.y*.5)-48;(a===Jt||a.d<a.r*5)&&(o+=Math.min(106,innerWidth*.095),u-=Math.min(innerHeight*.185,innerHeight*a.r/a.d*.45));const c=innerWidth<690?113:184;if(o<26||u<88||o>innerWidth-40||u>innerHeight-(innerWidth<690?219:165)||(o=Math.min(o,innerWidth-c),dr.some(f=>Math.abs(f.x-o)<202&&Math.abs(f.y-u)<55))||dr.length>=(innerWidth<690?3:6))continue;dr.push({x:o,y:u}),a.show=!0,a.tag.style.transform="translate("+o.toFixed(1)+"px,"+u.toFixed(1)+"px)";const p=a.tag.lastChild,l=Bn(a.d);p.textContent!==l&&(p.textContent=l)}}yi&&Vt.placeCursor(t);for(const r of $e)r.sprite&&(r.sprite.visible=Vt.active&&r.show,r.sprite.material.color.setHex(r===yi?8781789:16777215)),Vt.active||(r.tag.hidden=!r.show)}let xh=0,Mh=0,yh=0,ac=0,Xa=0,oc=0;const jv=ut(0,1,0),pr=ut();function hd(){const i=zt.speed;ot("speed").textContent=Xf(ui?0:i);const t=oi||Jt,{angle:e,behind:n,aligned:r}=qf(t.delta,se.quaternion),s=ot("pointer");s.hidden=!!ae||r||!br,s.hidden||(s.style.left=50+30*Math.sin(e)+"%",s.style.top=49-24*Math.cos(e)+"%",s.firstElementChild.style.transform="rotate("+(e-Math.PI/2)+"rad)",s.lastElementChild.textContent=t.name+(n?" · 身后":"")),ot("state").textContent=ae?.descent?"着陆中":ui?"暂停":!zt.route&&!i&&Jt.id==="voyager"?"跟飞":Yf(zt);const a=(-se.rotation.y*180/Math.PI%360+360)%360;ot("bearing").textContent=String(Math.round(a)%360).padStart(3,"0")+"°",ud.forEach((o,u)=>o.style.left=50+(u-12-a%15/5)*5+"%"),zt.route&&(document.querySelector("progress").value=zt.route.p),cd()}function fd(i,t){if(Vt.active&&!Vt.begin(i,t))return;const e=Math.min(.05,Math.max(0,(i-xh)/1e3));if(xh=i,Qr+=e,Xa++,i-ac>=1200){const a=Xa*1e3/(i-ac);yc=Math.round(a)+" FPS",!Vt.active&&a<49&&Xa>10&&Za>.8&&!document.hidden?++oc>=2&&(Za=Math.max(.8,Za*.85),_l(),oc=0):oc=0,ac=i,Xa=0}if(Vt.active){const a=Vt.aim-se.rotation.y;gh.copy(Vt.rayDirection),pr.copy(gh).multiplyScalar(Vt.thrust).addScaledVector(Mn.set(Math.cos(a),0,Math.sin(a)),Vt.steer),vh(),Vt.pressed&&(yi||Vt.source==="controller")&&(lu=$e.indexOf(yi||Jt),pr.setScalar(0),Vt.openMenu(),wn=ae?"main":"info")}else{const a=o=>Number(Yi.has("Key"+o));pr.set(a("D")-a("A"),0,a("S")-a("W")-Number(vl)).applyQuaternion(se.quaternion),pr.y+=a("E")-a("Q")}pr.lengthSq()&&(zt.route||yn>=0)&&Di();const n=!Vt.menu&&!ui&&ot("panel").hidden&&(Vt.active||!document.hidden);if(n&&!ae&&zt.tick(e),n&&yn>=0&&!zt.route&&(ea-=e)<=0&&ns(),zt.route&&n){const a=zt.route,{detail:o,yaw:u,startYaw:c}=a,p=zt.cruise(e);if(Vt.active){const l=Math.atan2(Math.sin(u-c),Math.cos(u-c));se.rotation.set(0,c+l*Me.smoothstep(a.p,0,1),0)}if(!Vt.active){const l=p||zt.route.target,f=new Hn().setFromRotationMatrix(new Ee().lookAt(ut(),l.delta,jv));se.quaternion.slerp(f,p?1:1-Math.exp(-e*6))}if(p){kn?.cue("arrive"),Jt=p,oi=p,yn>=0&&(ea=p===at.tri?11:5.8,p===at.tri&&(p.obj.userData.start=Qr)),ot("path").hidden=!0;const l=o?.custom?o:Zi.find(f=>f.id===o);l&&(ae=$_(ci,Ai,l,gl),ls.visible=!1,ci.background=new Wt(66054),Vt.active||(se.rotation.x=l.custom?-.31:l.china?-.063:.045),Vt.active||yl(l.custom?"自由着陆 · 选择月面路标前往历史任务现场":l.kind+" · "+l.year+" 年任务现场"))}}else if(ae){const a=ae.descent;n&&ae.update(e,pr,zt.throttle*(Vt.grip||Yi.has("ShiftLeft")||Yi.has("ShiftRight")?4:1)),a&&!ae.descent&&ae.altitude<1.7&&kn?.cue("touchdown"),zt.speed=ae.speed}else n&&zt.move(pr,e,Vt.grip||Yi.has("ShiftLeft")||Yi.has("ShiftRight"));!ae&&!zt.route&&zt.speed>0&&Jt.d>Jt.r*5&&Jt!==zt.nearest&&(Jt=zt.nearest);const r=Number(n&&zt.speed>0),s=n?zt.route?Math.sin(zt.route.p*Math.PI)**2:r*(.26+.74*Math.min(1,Math.log1p(zt.speed/$s)*.25)):0;if(kn?.update(s,Me.smoothstep(at.hole.r/at.hole.d,.012,.22)),Qa.group.visible=!se.userData.hideBody&&!Vt.menu,se.userData.cabin=zt.cabin,ae)Ja.pose(Vt,Qa.group,r);else{Ja.update(Qr,Vt,Qa.group,e,r,s,zt.heading,zt.speed,zt.route);for(const a of $e)Ja.draw(a,Qr)}!Vt.active&&i-Mh>45&&(vh(),Mh=i),!Vt.active&&i-yh>90&&(hd(),yh=i),Vv(Qr,Vt,zt,oi||Jt,yn,ui),Vt.active?Vt.draw():Ai.render(ci,se)}hd();fd(performance.now());ot("startup").hidden=!0;ot("hud").hidden=!1;Ai.setAnimationLoop(fd);
